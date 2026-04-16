import { PDFDocument } from 'pdf-lib';

interface CropResult {
  buffer: Uint8Array;
  platform: string;
}

// Standard label sizes in points (1 point = 1/72 inch)
const LABEL_SIZES = {
  meesho: { width: 596, height: 258 },    // 4x2 inches
  flipkart: { width: 612, height: 342 },   // 4.25x2.375 inches
  amazon: { width: 604, height: 252 },    // 4.2x1.75 inches
  default: { width: 612, height: 324 },   // 4.25x2.25 inches (common thermal)
};

// Platform detection based on content analysis
function detectPlatform(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes('meesho')) return 'meesho';
  if (lower.includes('flipkart')) return 'flipkart';
  if (lower.includes('amazon')) return 'amazon';
  return 'default';
}

// Find the label region in the PDF
async function findLabelRegion(pdfDoc: PDFDocument): Promise<{ x: number; y: number; width: number; height: number }> {
  const pages = pdfDoc.getPages();
  const firstPage = pages[0];
  const { height } = firstPage.getSize();

  // Get text content to detect platform
  let textContent = '';
  try {
    const text = await pdfDoc.getText();
    textContent = text;
  } catch (e) {
    // If text extraction fails, use default region
    textContent = '';
  }

  const platform = detectPlatform(textContent);
  const labelSize = LABEL_SIZES[platform as keyof typeof LABEL_SIZES] || LABEL_SIZES.default;

  // Calculate center position
  const pageWidth = firstPage.getWidth();
  const pageHeight = height;

  // Crop to standard thermal label size
  // Most shipping labels are centered on the page
  const cropX = (pageWidth - labelSize.width) / 2;
  const cropY = (pageHeight - labelSize.height) / 2;

  return {
    x: Math.max(0, cropX),
    y: Math.max(0, cropY),
    width: labelSize.width,
    height: labelSize.height,
  };
}

export async function cropPdf(arrayBuffer: ArrayBuffer, platform: string = 'auto'): Promise<CropResult> {
  const pdfDoc = await PDFDocument.load(arrayBuffer);
  const pages = pdfDoc.getPages();

  if (pages.length === 0) {
    throw new Error('PDF has no pages');
  }

  // If platform is specified, use that size
  let targetSize = LABEL_SIZES[platform as keyof typeof LABEL_SIZES];
  if (!targetSize) {
    // Detect or use auto
    targetSize = LABEL_SIZES.default;
  }

  // For each page, crop to the label region
  for (const page of pages) {
    const { height } = page.getSize();
    const pageWidth = page.getWidth();

    // Calculate center crop region
    const cropX = (pageWidth - targetSize.width) / 2;
    const cropY = (pageHeight - targetSize.height) / 2;

    // Set the page crop box
    page.setCropBox(cropX, cropY, cropX + targetSize.width, cropY + targetSize.height);
  }

  const buffer = await pdfDoc.save();
  return {
    buffer,
    platform: platform === 'auto' ? detectPlatform(await pdfDoc.getText()) : platform,
  };
}