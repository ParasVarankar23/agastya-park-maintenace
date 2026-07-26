import { NextResponse } from "next/server";
import { verifyToken } from "@/lib/jwt";
import { connectDB } from "@/lib/connectDB";
import Admin from "@/models/Admin";

export async function GET(request) {

    try {

        await connectDB();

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

        const decoded = verifyToken(token);

        const admin = await Admin.findById(decoded.id).select("-password");

        if (!admin) {

            return NextResponse.json(
                {
                    success: false,
                    message: "Admin not found"
                },
                {
                    status: 404
                }
            );

        }

        return NextResponse.json({
            success: true,
            admin
        });

    } catch (error) {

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

}