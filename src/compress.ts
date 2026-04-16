import { PDFDocument } from 'pdf-lib';

export async function compressPdf(arrayBuffer: ArrayBuffer): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.load(arrayBuffer);

  // Save with compression
  // pdf-lib doesn't have built-in compression, but we can:
  // 1. Remove unused objects
  // 2. Flatten transparency groups
  // 3. Use object stream compression

  const options = {
    useObjectStreams: true,
    addDefaultPage: false,
    preserveEditability: false,
  };

  return await pdfDoc.save(options);
}