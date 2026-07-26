import { NextResponse } from "next/server";

import { connectDB } from "@/lib/connectDB";

import Receipt from "@/models/Receipt";

export async function GET(
    request,
    { params }
){

    try{

        await connectDB();

        const resolvedParams = await params;
        const receiptNo = String(resolvedParams.receiptNo || "").trim();

    const receipt = await Receipt.findOne({

        receiptNo,

    });

        if(!receipt){

            return NextResponse.json({

                success:false,

                message:"Receipt Not Found"

            },{status:404});

        }

        return NextResponse.json({

            success:true,

            receipt

        });

    }

    catch(error){

        return NextResponse.json({

            success:false,

            message:error.message

        },{status:500});

    }

}