import { NextResponse } from "next/server";
import { connectDB } from "@/lib/connectDB";
import Admin from "@/models/Admin";
import { hashPassword } from "@/lib/hash";

export async function POST(request) {
    try {

        await connectDB();

        const { name, email, password } = await request.json();

        // Validation
        if (!name || !email || !password) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Name, Email and Password are required."
                },
                {
                    status: 400
                }
            );
        }

        // Check if admin already exists with same email
        const existingAdmin = await Admin.findOne({ email });

        if (existingAdmin) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Admin already exists with this email."
                },
                {
                    status: 400
                }
            );
        }

        // Hash Password
        const hashedPassword = await hashPassword(password);

        // Create Admin
        const admin = await Admin.create({
            name,
            email,
            password: hashedPassword,
            role: "admin",
            isActive: true,
        });

        return NextResponse.json(
            {
                success: true,
                message: "Admin created successfully.",
                admin: {
                    id: admin._id,
                    name: admin.name,
                    email: admin.email,
                },
            },
            {
                status: 201,
            }
        );

    } catch (error) {

        console.error(error);

        return NextResponse.json(
            {
                success: false,
                message: error.message,
            },
            {
                status: 500,
            }
        );

    }
}