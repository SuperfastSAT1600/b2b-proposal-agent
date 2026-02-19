import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export interface PdfExportOptions {
  title?: string;
  quality?: number; // 1-4, default 2
}

export async function generatePdf(
  slideElements: HTMLElement[],
  options: PdfExportOptions = {},
): Promise<Blob> {
  const quality = options.quality || 2;
  const slideWidth = 254; // mm (10 inches)
  const slideHeight = 142.875; // mm (5.625 inches)

  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: [slideWidth, slideHeight],
  });

  if (options.title) {
    pdf.setProperties({ title: options.title });
  }

  for (let i = 0; i < slideElements.length; i++) {
    if (i > 0) {
      pdf.addPage([slideWidth, slideHeight], 'landscape');
    }

    const canvas = await html2canvas(slideElements[i], {
      scale: quality,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      logging: false,
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    pdf.addImage(imgData, 'JPEG', 0, 0, slideWidth, slideHeight);
  }

  return pdf.output('blob');
}
