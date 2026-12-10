
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

// Check administrator authentication
async function checkAuthentication() {
  const session = await auth();

  if (!session?.user?.id) {
    return NextResponse.json(
      { message: "Unauthorized. Please log in first." },
      { status: 401 }
    );
  }

  return null;
}

// CREATE: Register a new student
export async function POST(request) {
  try {
    const authError = await checkAuthentication();
    if (authError) return authError;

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

    const { firstName, surname, age, email, image } = body;

    if (
      typeof firstName !== "string" ||
      !firstName.trim() ||
      typeof surname !== "string" ||
      !surname.trim() ||
      age === undefined ||
      age === null ||
      typeof email !== "string" ||
      !email.trim()
    ) {
      return NextResponse.json(
        { message: "All fields are required and must be valid." },
        { status: 400 }
      );
    }

    const studentAge = Number(age);

    if (!Number.isInteger(studentAge) || studentAge <= 0) {
      return NextResponse.json(
        { message: "Age must be a valid positive whole number." },
        { status: 400 }
      );
    }

    const studentEmail = email.trim().toLowerCase();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(studentEmail)) {
      return NextResponse.json(
        { message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Only accept images stored in the local uploads folder
    // Accept images stored in Netlify Blobs or legacy uploads
if (
  image !== undefined &&
  image !== null &&
  image !== "" &&
  (
    typeof image !== "string" ||
    !(
      /^\/api\/images\/[a-f0-9-]{36}\.(jpg|png|webp|gif)$/i.test(image) ||
      /^\/uploads\/[a-zA-Z0-9._-]+$/.test(image)
    )
  )
) {
  return NextResponse.json(
    { message: "Invalid student image path." },
    { status: 400 }
  );
}

    const student = await prisma.student.create({
      data: {
        firstName: firstName.trim(),
        surname: surname.trim(),
        age: studentAge,
        email: studentEmail,
        image: image || null,
      },
    });

    return NextResponse.json(
      {
        message: "Student registered successfully!",
        student,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Create student error:", error);

    if (error.code === "P2002") {
      return NextResponse.json(
        { message: "This email address is already registered." },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { message: "Failed to register student." },
      { status: 500 }
    );
  }
}

// READ: Get all registered students
export async function GET() {
  try {
    const authError = await checkAuthentication();
    if (authError) return authError;

    const students = await prisma.student.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json({
      message: "Students retrieved successfully!",
      students,
    });

  } catch (error) {
    console.error("Get students error:", error);

    return NextResponse.json(
      { message: "Failed to retrieve students." },
      { status: 500 }
    );
  }
}
