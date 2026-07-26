import { PDFDocument, StandardFonts } from "pdf-lib";

export async function generatePDF(receipt, qrCode) {

    const pdfDoc = await PDFDocument.create();

    const page = pdfDoc.addPage([595, 842]);

    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

    page.drawText("AGASTYA PARK CO-OPERATIVE HOUSING SOCIETY LTD.", {

        x: 40,

        y: 800,

        size: 18,

        font,

    });

    page.drawText(`Receipt No : ${receipt.receiptNo}`, {

        x: 40,

        y: 760,

        size: 12,

        font,

    });

    page.drawText(`Member : ${receipt.memberName}`, {

        x: 40,

        y: 735,

        size: 12,

        font,

    });

    page.drawText(`Flat No : ${receipt.flatNo}`, {

        x: 40,

        y: 710,

        size: 12,

        font,

    });

    page.drawText(`Amount : ₹${receipt.amount}`, {

        x: 40,

        y: 685,

        size: 12,

        font,

    });

    page.drawText(`Amount In Words`, {

        x: 40,

        y: 660,

        size: 12,

        font,

    });

    page.drawText(receipt.amountWords, {

        x: 40,

        y: 640,

        size: 11,

        font,

    });

    page.drawText(`Payment Mode : ${receipt.paymentMode}`, {

        x: 40,

        y: 610,

        size: 12,

        font,

    });

    page.drawText(`Maintenance : ${receipt.maintenanceMonth}`, {

        x: 40,

        y: 585,

        size: 12,

        font,

    });

    page.drawText(`Transaction : ${receipt.transactionId || "-"}`, {

        x: 40,

        y: 560,

        size: 12,

        font,

    });

    page.drawText(`Remarks : ${receipt.remarks || "-"}`, {

        x: 40,

        y: 535,

        size: 12,

        font,

    });

    // QR image will be added in the enhanced version.
    // Logo, stamp, and signature will also be added later.

    const pdfBytes = await pdfDoc.save();

    return Buffer.from(pdfBytes);

}