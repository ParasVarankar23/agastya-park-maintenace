import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Admin from "@/models/Admin";
import { comparePassword } from "@/lib/hash";
import { generateToken } from "@/lib/jwt";

export async function POST(request) {
    try {
        await connectDB();

        const { email, password } = await request.json();

        if (!email || !password) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Email and Password are required."
                },
                { status: 400 }
            );
        }

        const admin = await Admin.findOne({ email });

        if (!admin) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid email or password."
                },
                { status: 401 }
            );
        }

        const isMatch = await comparePassword(password, admin.password);

        if (!isMatch) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid email or password."
                },
                { status: 401 }
            );
        }

        const token = generateToken({
            id: admin._id,
            email: admin.email,
            role: admin.role
        });

        const response = NextResponse.json({
            success: true,
            message: "Login Successful",
            admin: {
                id: admin._id,
                name: admin.name,
                email: admin.email
            }
        });

        response.cookies.set("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 60 * 60 * 24 * 7,
            path: "/"
        });

        return response;

    } catch (error) {

        return NextResponse.json(
            {
                success: false,
                message: error.message
            },
            {
                status: 500
            }
        );

    }
}