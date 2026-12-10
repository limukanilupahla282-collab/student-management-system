
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { auth } from "@/auth";
import { timingSafeEqual } from "crypto";

function isValidSetupSecret(providedSecret, actualSecret) {
  if (
    typeof providedSecret !== "string" ||
    typeof actualSecret !== "string" ||
    !providedSecret ||
    !actualSecret
  ) {
    return false;
  }

  const provided = Buffer.from(providedSecret);
  const actual = Buffer.from(actualSecret);

  return (
    provided.length === actual.length &&
    timingSafeEqual(provided, actual)
  );
}

export async function POST(request) {
  try {
    // Read request data safely
    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { message: "Invalid request data." },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { message: "Invalid request data." },
        { status: 400 }
      );
    }

    const { name, email, password, setupSecret } = body;

    // Validate required fields and data types
    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !email.trim() ||
      typeof password !== "string"
    ) {
      return NextResponse.json(
        { message: "All fields are required." },
        { status: 400 }
      );
    }

    const adminName = name.trim();
    const adminEmail = email.trim().toLowerCase();

    // Validate administrator name
    if (adminName.length > 100) {
      return NextResponse.json(
        { message: "Name must not exceed 100 characters." },
        { status: 400 }
      );
    }

    // Validate email
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      adminEmail.length > 254 ||
      !emailPattern.test(adminEmail)
    ) {
      return NextResponse.json(
        { message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Validate password
    if (
      password.length < 8 ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      return NextResponse.json(
        {
          message:
            "Password must be at least 8 characters and no more than 72 bytes.",
        },
        { status: 400 }
      );
    }

    // Check current administrator session
    const session = await auth();

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create administrator with protection against simultaneous
    // first-administrator registration requests.
    const admin = await prisma.$transaction(
      async (tx) => {
        // PostgreSQL transaction-level advisory lock
        await tx.$queryRaw`
          SELECT pg_advisory_xact_lock(721845921) IS NULL AS locked
        `;

        const adminCount = await tx.admin.count();

        if (adminCount === 0) {
          const validSecret = isValidSetupSecret(
            setupSecret,
            process.env.ADMIN_SETUP_SECRET
          );

          if (!validSecret) {
            throw new Error("INVALID_SETUP_SECRET");
          }
        } else if (!session?.user?.id) {
          throw new Error("ADMIN_AUTHENTICATION_REQUIRED");
        }

        // Check whether email already exists
        const existingAdmin = await tx.admin.findUnique({
          where: { email: adminEmail },
        });

        if (existingAdmin) {
          throw new Error("ADMIN_EMAIL_EXISTS");
        }

        // Create administrator
        return await tx.admin.create({
          data: {
            name: adminName,
            email: adminEmail,
            password: hashedPassword,
          },
          select: {
            id: true,
            name: true,
            email: true,
            createdAt: true,
          },
        });
      },
      {
        maxWait: 10000,
        timeout: 15000,
      }
    );

    return NextResponse.json(
      {
        message: "Administrator registered successfully!",
        admin,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Admin registration error:", error);

    if (
      error.code === "P2002" ||
      error.message === "ADMIN_EMAIL_EXISTS"
    ) {
      return NextResponse.json(
        { message: "This email address is already registered." },
        { status: 409 }
      );
    }

    if (error.message === "INVALID_SETUP_SECRET") {
      return NextResponse.json(
        { message: "Invalid administrator setup key." },
        { status: 403 }
      );
    }

    if (error.message === "ADMIN_AUTHENTICATION_REQUIRED") {
      return NextResponse.json(
        {
          message:
            "Only logged-in administrators can register new admins.",
        },
        { status: 401 }
      );
    }

    return NextResponse.json(
      { message: "Failed to register administrator." },
      { status: 500 }
    );
  }
}
