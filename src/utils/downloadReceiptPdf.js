import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export async function downloadReceiptAsPdf(element, fileName = "receipt") {
  if (!element) {
    throw new Error("Receipt element not available for PDF generation.");
  }

  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    allowTaint: true,
    backgroundColor: "#ffffff",
  });

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const imgProps = pdf.getImageProperties(imgData);

  let imgWidth = pageWidth;
  let imgHeight = (imgProps.height * pageWidth) / imgProps.width;
  const marginTop = 10;

  if (imgHeight > pageHeight - marginTop * 2) {
    const ratio = (pageHeight - marginTop * 2) / imgHeight;
    imgWidth = imgWidth * ratio;
    imgHeight = imgHeight * ratio;
  }

  const xOffset = (pageWidth - imgWidth) / 2;
  pdf.addImage(imgData, "PNG", xOffset, marginTop, imgWidth, imgHeight);
  pdf.save(`${fileName}.pdf`);
}
