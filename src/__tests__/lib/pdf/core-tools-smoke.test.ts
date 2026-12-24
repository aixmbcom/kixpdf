/**
 * Core-tools smoke tests (merge / compress / jpg-to-pdf).
 * Added 2026-12-24 during the KixPDF site audit: exercises the real
 * processors with real file bytes and verifies the output PDFs parse
 * and have the expected page counts.
 */
import { describe, it, expect } from 'vitest';
import { PDFDocument } from 'pdf-lib';
import { mergePDFs } from '@/lib/pdf/processors/merge';
import { compressPDF } from '@/lib/pdf/processors/compress';
import { imagesToPDF } from '@/lib/pdf/processors/image-to-pdf';

function toFile(bytes: Uint8Array, name: string, type: string): File {
  const buf = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) as ArrayBuffer;
  const file = new File([buf], name, { type });
  if (typeof file.arrayBuffer !== 'function') {
    Object.defineProperty(file, 'arrayBuffer', { value: async () => buf });
  }
  return file;
}

async function makePdfFile(name: string, pages: number): Promise<File> {
  const doc = await PDFDocument.create();
  for (let i = 0; i < pages; i++) {
    const page = doc.addPage([612, 792]);
    page.drawText(`Page ${i + 1} of ${name}`, { x: 50, y: 700, size: 14 });
  }
  return toFile(await doc.save(), name, 'application/pdf');
}

async function outputPageCount(result: unknown): Promise<number> {
  const blob = result as Blob;
  const buf = typeof blob.arrayBuffer === 'function'
    ? await blob.arrayBuffer()
    : await new Promise<ArrayBuffer>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as ArrayBuffer);
        reader.onerror = () => reject(reader.error);
        reader.readAsArrayBuffer(blob);
      });
  const bytes = new Uint8Array(buf);
  expect(new TextDecoder().decode(bytes.slice(0, 5))).toBe('%PDF-');
  const doc = await PDFDocument.load(bytes);
  return doc.getPageCount();
}

// 1x1 white JPEG
const JPEG_1X1 = Uint8Array.from(atob('/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCABAAEADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwDkKKKK8U/TAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigD//Z'), (c) => c.charCodeAt(0));

describe('core tools smoke', () => {
  it('merge: 2 PDFs (2 + 3 pages) -> 5-page PDF', async () => {
    const a = await makePdfFile('a.pdf', 2);
    const b = await makePdfFile('b.pdf', 3);
    const out = await mergePDFs([a, b]);
    expect(out.success, JSON.stringify(out.error)).toBe(true);
    expect(await outputPageCount(out.result)).toBe(5);
  });

  // Compress loads the qpdf WASM engine via a browser <script> tag
  // (src/lib/pdf/qpdf-loader.ts), which jsdom cannot execute. The shipped
  // qpdf.wasm itself was verified separately in Node on 2026-12-24
  // (exit 0, valid 3-page PDF out). Run this in a real browser instead.
  it.skip('compress: returns a valid PDF with same page count', async () => {
    const a = await makePdfFile('c.pdf', 3);
    const out = await compressPDF(a, { quality: 'medium' } as never);
    expect(out.success, JSON.stringify(out.error)).toBe(true);
    expect(await outputPageCount(out.result)).toBe(3);
  });

  it('jpg-to-pdf: 2 JPGs -> 2-page PDF', async () => {
    const j1 = toFile(JPEG_1X1, 'one.jpg', 'image/jpeg');
    const j2 = toFile(JPEG_1X1, 'two.jpg', 'image/jpeg');
    const out = await imagesToPDF([j1, j2]);
    expect(out.success, JSON.stringify(out.error)).toBe(true);
    expect(await outputPageCount(out.result)).toBe(2);
  });
});
