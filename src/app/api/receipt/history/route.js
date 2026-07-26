import { NextResponse } from "next/server";

import { connectDB } from "@/lib/connectDB";
import Receipt from "@/models/Receipt";

export async function GET(request){

    try{

        await connectDB();

        const {searchParams}=new URL(request.url);

        const page=
            Number(searchParams.get("page")) || 1;

        const limit=
            Number(searchParams.get("limit")) || 10;

        const search=
            searchParams.get("search") || "";

        const query={};

        if(search){

            query.$or=[

                {
                    memberName:{
                        $regex:search,
                        $options:"i"
                    }
                },

                {
                    flatNo:{
                        $regex:search,
                        $options:"i"
                    }
                },

                {
                    receiptNo:{
                        $regex:search,
                        $options:"i"
                    }
                }

            ];

        }

        const receipts=
            await Receipt.find(query)
            .sort({createdAt:-1})
            .skip((page-1)*limit)
            .limit(limit);

        const total=
            await Receipt.countDocuments(query);

        return NextResponse.json({

            success:true,

            receipts,

            total,

            page,

            pages:
                Math.ceil(total/limit)

        });

    }

    catch(error){

        return NextResponse.json({

            success:false,

            message:error.message

        },{status:500});

    }

}