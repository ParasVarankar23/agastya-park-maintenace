import { NextResponse } from "next/server";

import { connectDB } from "@/lib/connectDB";
import Receipt from "@/models/Receipt";

export async function GET(request, { params }) {

    try {

        await connectDB();

        const resolvedParams = await params;
        const receipt = await Receipt.findOne({

            receiptNo: resolvedParams.receiptNo

        });

        if (!receipt) {

            return NextResponse.json({

                success: false,

                message: "Receipt Not Found"

            }, {

                status: 404

            });

        }

        if (!receipt.pdfUrl) {

            return NextResponse.json({

                success: false,

                message: "PDF Not Available"

            }, {

                status: 404

            });

        }

        return NextResponse.json({

            success: true,

            downloadUrl: receipt.pdfUrl

        });

    }

    catch (error) {

        return NextResponse.json({

            success: false,

            message: error.message

        }, {

            status: 500

        });

    }

}