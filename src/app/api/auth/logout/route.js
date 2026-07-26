import { NextResponse } from "next/server";

export async function POST() {

    const response = NextResponse.json({
        success: true,
        message: "Logout Successful"
    });

    response.cookies.set("token", "", {
        httpOnly: false,
        expires: new Date(0),
        path: "/"
    });

    return response;
}