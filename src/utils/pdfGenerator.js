import fs from "fs/promises";
import path from "path";
import { PDFDocument, StandardFonts } from "pdf-lib";
import { formatDate } from "@/utils/dateFormatter";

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

    page.drawText(`Receipt No : ${receipt.receiptNo}`, {

        x: 40,

        y: 760,

        size: 12,

        font,

    });

    page.drawText(`Issue Date : ${formatDate(new Date(receipt.createdAt || Date.now()))}`, {

        x: 300,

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

    page.drawText(`Payment For : ${receipt.paymentFor || "-"}`, {

        x: 300,

        y: 735,

        size: 12,

        font,

    });

    page.drawText(`Maintenance : ${receipt.maintenanceMonth}`, {

        x: 300,

        y: 710,

        size: 12,

        font,

    });

    page.drawText(`Mobile : ${receipt.mobile || "-"}`, {

        x: 40,

        y: 685,

        size: 12,

        font,

    });

    page.drawText(`Email : ${receipt.email || "-"}`, {

        x: 300,

        y: 685,

        size: 12,

        font,

    });

    page.drawText(`Amount : Rs.${receipt.amount}`, {

        x: 40,

        y: 650,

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

    // Draw the stamp image
    try {
        const stampPath = path.join(process.cwd(), "public", "stamp.jpeg");
        const stampBytes = await fs.readFile(stampPath);
        const stampImage = await pdfDoc.embedJpg(stampBytes);
        const stampDims = stampImage.scale(0.25);

        page.drawImage(stampImage, {
            x: 420,
            y: 520,
            width: stampDims.width,
            height: stampDims.height,
        });
    } catch (error) {
        console.error("Failed to embed stamp image:", error.message);
    }

    page.drawText("Paras Varankar", {

        x: 40,

        y: 500,

        size: 12,

        font,

    });

    page.drawText("Secretary Signature", {

        x: 40,

        y: 485,

        size: 10,

        font,

    });

    const pdfBytes = await pdfDoc.save();

    return Buffer.from(pdfBytes);

}