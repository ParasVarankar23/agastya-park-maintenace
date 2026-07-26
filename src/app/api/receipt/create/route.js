import { NextResponse } from "next/server";

import { connectDB } from "@/lib/connectDB";
import { verifyToken } from "@/lib/jwt";

import Receipt from "@/models/Receipt";

import { generateReceiptNo } from "@/utils/generateReceiptNo";
import { amountToWords } from "@/utils/amountToWords";
import { generateQRCode } from "@/utils/qrCode";
import { generatePDF } from "@/utils/pdfGenerator";
import { uploadPDF } from "@/utils/cloudinary";
import { sendEmail } from "@/utils/mailer";

export async function POST(request) {
    try {

        // ===========================
        // DATABASE
        // ===========================

        await connectDB();

        // ===========================
        // AUTHENTICATION
        // ===========================

        const token = request.cookies.get("token")?.value;

        if (!token) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Unauthorized"
                },
                {
                    status: 401
                }
            );
        }

        verifyToken(token);

        // ===========================
        // REQUEST BODY
        // ===========================

        const body = await request.json();

        const {
            memberName,
            flatNo,
            mobile,
            email,
            paymentFor,
            maintenanceMonth,
            amount,
            paymentMode,
            transactionId,
            chequeNo,
            remarks,
        } = body;

        // ===========================
        // VALIDATION
        // ===========================

        if (
            !memberName ||
            !flatNo ||
            !amount ||
            !paymentFor ||
            !maintenanceMonth ||
            !paymentMode
        ) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Please fill all required fields."
                },
                {
                    status: 400
                }
            );
        }

        // ===========================
        // RECEIPT NUMBER
        // ===========================

        const receiptData = await generateReceiptNo();

        // ===========================
        // AMOUNT IN WORDS
        // ===========================

        const amountWords = amountToWords(Number(amount));

        // ===========================
        // SAVE RECEIPT
        // ===========================

        const receipt = await Receipt.create({

            receiptNo: receiptData.receiptNo,

            year: receiptData.year,

            sequence: receiptData.sequence,

            memberName,

            flatNo,

            mobile,

            email,

            paymentFor,

            maintenanceMonth,

            amount,

            amountWords,

            paymentMode,

            transactionId,

            chequeNo,

            remarks,

            pdfUrl: "",

            emailStatus: false,

        });

        // ===========================
        // QR CODE
        // ===========================

        const qrCode = await generateQRCode(
            `${process.env.NEXT_PUBLIC_APP_URL}/verify/${receipt.receiptNo}`
        );

        // ===========================
        // PDF
        // ===========================

        const pdfBuffer = await generatePDF(
            receipt,
            qrCode
        );

        // ===========================
        // CLOUDINARY
        // ===========================

        const upload = await uploadPDF(
            pdfBuffer,
            receipt.receiptNo
        );

        receipt.pdfUrl = upload.secure_url;

        // ===========================
        // EMAIL
        // ===========================

        if (email) {

            await sendEmail({

                to: email,

                subject: `Maintenance Receipt - ${receipt.receiptNo}`,

                html: `
                    <h2>Agastya Park CHS</h2>

                    <p>Hello ${memberName},</p>

                    <p>Your maintenance receipt has been generated successfully.</p>

                    <p><strong>Receipt No :</strong> ${receipt.receiptNo}</p>

                    <p><strong>Amount :</strong> ₹${amount}</p>

                    <p>Thank You.</p>
                `,

                attachments: [
                    {
                        filename: `${receipt.receiptNo}.pdf`,
                        content: pdfBuffer,
                    },
                ],

            });

            receipt.emailStatus = true;

        }

        await receipt.save();

        // ===========================
        // RESPONSE
        // ===========================

        return NextResponse.json(
            {
                success: true,
                message: "Receipt Created Successfully",
                receipt,
            },
            {
                status: 201,
            }
        );

    } catch (error) {

        console.error(error);

        return NextResponse.json(
            {
                success: false,
                message: error.message,
            },
            {
                status: 500,
            }
        );

    }
}