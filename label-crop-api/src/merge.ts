import { PDFDocument } from 'pdf-lib';

export async function mergePdfs(arrays: ArrayBuffer[]): Promise<Uint8Array> {
  const mergedPdf = await PDFDocument.create();

  for (const array of arrays) {
    const pdfDoc = await PDFDocument.load(array);
    const pages = await mergedPdf.copyPages(pdfDoc, pdfDoc.getPageIndices());
    pages.forEach(page => mergedPdf.addPage(page));
  }

  return await mergedPdf.save();
}