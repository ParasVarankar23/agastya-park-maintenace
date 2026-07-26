import { NextResponse } from "next/server";

import { connectDB } from "@/lib/connectDB";
import Setting from "@/models/Setting";

export async function PUT(request) {

    try {

        await connectDB();

        const body = await request.json();

        let setting = await Setting.findOne();

        if (!setting) {

            setting = await Setting.create(body);

        } else {

            Object.assign(setting, body);

            await setting.save();

        }

        return NextResponse.json({

            success: true,

            message: "Settings Updated Successfully",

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