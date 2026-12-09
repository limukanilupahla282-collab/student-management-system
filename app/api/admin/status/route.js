
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function GET() {
  try {
    const adminCount = await prisma.admin.count();
    const session = await auth();

    return NextResponse.json(
      {
        setupRequired: adminCount === 0,
        isAuthenticated: Boolean(session?.user?.id),
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Admin status error:", error);

    return NextResponse.json(
      { message: "Could not check administrator status." },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}
