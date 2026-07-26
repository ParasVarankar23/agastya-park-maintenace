import { NextResponse } from "next/server";

import { connectDB } from "@/lib/connectDB";
import { verifyToken } from "@/lib/jwt";
import Receipt from "@/models/Receipt";

export async function DELETE(request, { params }) {
  try {
    await connectDB();

    const token = request.cookies.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    verifyToken(token);

    const resolvedParams = await params;
    const { receiptNo } = resolvedParams;

    const receipt = await Receipt.findOneAndDelete({ receiptNo });

    if (!receipt) {
      return NextResponse.json(
        {
          success: false,
          message: "Receipt not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Receipt deleted successfully.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}
