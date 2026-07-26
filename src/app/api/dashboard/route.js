import { NextResponse } from "next/server";

import { connectDB } from "@/lib/connectDB";
import Receipt from "@/models/Receipt";

export async function GET() {

    try {

        await connectDB();

        const totalReceipts = await Receipt.countDocuments();

        const totalCollection = await Receipt.aggregate([
            {
                $group: {
                    _id: null,
                    total: {
                        $sum: "$amount"
                    }
                }
            }
        ]);

        const today = new Date();

        today.setHours(0,0,0,0);

        const todayCollection = await Receipt.aggregate([
            {
                $match:{
                    createdAt:{
                        $gte:today
                    }
                }
            },
            {
                $group:{
                    _id:null,
                    total:{
                        $sum:"$amount"
                    }
                }
            }
        ]);

        const latestReceipts = await Receipt
            .find()
            .sort({createdAt:-1})
            .limit(5);

        return NextResponse.json({

            success:true,

            totalReceipts,

            totalCollection:
                totalCollection[0]?.total || 0,

            todayCollection:
                todayCollection[0]?.total || 0,

            latestReceipts

        });

    }

    catch(error){

        return NextResponse.json({

            success:false,

            message:error.message

        },{status:500});

    }

}