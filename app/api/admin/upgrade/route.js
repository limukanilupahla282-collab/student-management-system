
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function POST() {
  try {
    // 1. Check the logged-in user
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { message: "Please sign in first." },
        { status: 401 }
      );
    }

    // 2. Only ordinary users can upgrade
    if (session.user.role !== "USER") {
      return NextResponse.json(
        { message: "Your account is not eligible for this upgrade." },
        { status: 403 }
      );
    }

    const userId = Number(session.user.id);

    if (!Number.isSafeInteger(userId) || userId <= 0) {
      return NextResponse.json(
        { message: "Invalid user account." },
        { status: 400 }
      );
    }

    // 3. Find the existing user
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return NextResponse.json(
        { message: "User account not found." },
        { status: 404 }
      );
    }

    // 4. Check for existing administrator access
    const existingAdmin = await prisma.admin.findFirst({
      where: {
        OR: [
          { userId: user.id },
          { email: user.email },
        ],
      },
    });

    if (existingAdmin) {
      return NextResponse.json(
        { message: "This account already has administrator access." },
        { status: 409 }
      );
    }

    // 5. Create the linked administrator account
    const admin = await prisma.admin.create({
      data: {
        name: user.name,
        email: user.email,
        password: user.password,
        userId: user.id,
      },
      select: {
        id: true,
        name: true,
        email: true,
        userId: true,
      },
    });

    return NextResponse.json(
      {
        message: "Your account has been upgraded successfully!",
        admin,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Administrator upgrade error:", error);

    if (error.code === "P2002") {
      return NextResponse.json(
        { message: "This account already has administrator access." },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { message: "Could not upgrade your account. Please try again." },
      { status: 500 }
    );
  }
}
