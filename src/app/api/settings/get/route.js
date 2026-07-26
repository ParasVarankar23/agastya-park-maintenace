import { NextResponse } from "next/server";

import { connectDB } from "@/lib/connectDB";
import Setting from "@/models/Setting";

export async function GET() {

    try {

        await connectDB();

        let setting = await Setting.findOne();

        if (!setting) {

            setting = await Setting.create({

                societyName: "Agastya Park Cooperative Housing Society Ltd.",

                registrationNumber: "",

                address: "",

                phone: "",

                email: "",

                logo: "",

                stamp: "",

                signature: ""

            });

        }

        return NextResponse.json({

            success: true,

            setting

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