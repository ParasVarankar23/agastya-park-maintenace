import { NextResponse } from "next/server";

import { connectDB } from "@/lib/mongodb";

import Receipt from "@/models/Receipt";

export async function GET(
    request,
    {params}
){

    try{

        await connectDB();

        const receipt=
            await Receipt.findOne({

                receiptNo:
                    params.receiptNo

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