
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { unlink } from "fs/promises";
import path from "path";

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

// Validate student ID
function validateStudentId(id) {
  const studentId = Number(id);

  if (!Number.isSafeInteger(studentId) || studentId <= 0) {
    return null;
  }

  return studentId;
}

// Delete an uploaded student photo safely
async function deleteStudentPhoto(image) {
  try {
    if (
      typeof image !== "string" ||
      !/^\/uploads\/[a-zA-Z0-9._-]+$/.test(image)
    ) {
      return;
    }

    const filename = path.basename(image);

    const uploadDirectory = path.join(
      process.cwd(),
      "public",
      "uploads"
    );

    const imagePath = path.join(uploadDirectory, filename);

    await unlink(imagePath);
  } catch (error) {
    if (error.code !== "ENOENT") {
      console.error("Failed to delete student photo:", error);
    }
  }
}

// Validate student data
function validateStudentData(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Invalid request data." };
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
    return { error: "All fields are required and must be valid." };
  }

  const studentAge = Number(age);

  if (!Number.isSafeInteger(studentAge) || studentAge <= 0) {
    return {
      error: "Age must be a valid positive whole number.",
    };
  }

  const studentEmail = email.trim().toLowerCase();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(studentEmail)) {
    return { error: "Please enter a valid email address." };
  }

  if (
    image !== undefined &&
    image !== null &&
    image !== "" &&
    (
      typeof image !== "string" ||
      !/^\/uploads\/[a-zA-Z0-9._-]+$/.test(image)
    )
  ) {
    return { error: "Invalid profile photo." };
  }

  return {
    data: {
      firstName: firstName.trim(),
      surname: surname.trim(),
      age: studentAge,
      email: studentEmail,
      image: image || null,
    },
  };
}

// READ: Get one student by ID
export async function GET(request, { params }) {
  try {
    const authError = await checkAuthentication();
    if (authError) return authError;

    const { id } = await params;
    const studentId = validateStudentId(id);

    if (!studentId) {
      return NextResponse.json(
        { message: "Invalid student ID." },
        { status: 400 }
      );
    }

    const student = await prisma.student.findUnique({
      where: { id: studentId },
    });

    if (!student) {
      return NextResponse.json(
        { message: "Student not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ student });
  } catch (error) {
    console.error("Get student error:", error);

    return NextResponse.json(
      { message: "Failed to retrieve student." },
      { status: 500 }
    );
  }
}

// UPDATE: Edit an existing student
export async function PUT(request, { params }) {
  try {
    const authError = await checkAuthentication();
    if (authError) return authError;

    const { id } = await params;
    const studentId = validateStudentId(id);

    if (!studentId) {
      return NextResponse.json(
        { message: "Invalid student ID." },
        { status: 400 }
      );
    }

    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { message: "Invalid request data." },
        { status: 400 }
      );
    }

    const validation = validateStudentData(body);

    if (validation.error) {
      return NextResponse.json(
        { message: validation.error },
        { status: 400 }
      );
    }

    const existingStudent = await prisma.student.findUnique({
      where: { id: studentId },
    });

    if (!existingStudent) {
      return NextResponse.json(
        { message: "Student not found." },
        { status: 404 }
      );
    }

    const student = await prisma.student.update({
      where: { id: studentId },
      data: validation.data,
    });

    // Delete the previous photo only after a successful update
    if (
      existingStudent.image &&
      existingStudent.image !== student.image
    ) {
      await deleteStudentPhoto(existingStudent.image);
    }

    return NextResponse.json({
      message: "Student updated successfully!",
      student,
    });
  } catch (error) {
    console.error("Update student error:", error);

    if (error.code === "P2002") {
      return NextResponse.json(
        { message: "This email address is already registered." },
        { status: 409 }
      );
    }

    if (error.code === "P2025") {
      return NextResponse.json(
        { message: "Student not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Failed to update student." },
      { status: 500 }
    );
  }
}

// DELETE: Remove a student
export async function DELETE(request, { params }) {
  try {
    const authError = await checkAuthentication();
    if (authError) return authError;

    const { id } = await params;
    const studentId = validateStudentId(id);

    if (!studentId) {
      return NextResponse.json(
        { message: "Invalid student ID." },
        { status: 400 }
      );
    }

    const existingStudent = await prisma.student.findUnique({
      where: { id: studentId },
    });

    if (!existingStudent) {
      return NextResponse.json(
        { message: "Student not found." },
        { status: 404 }
      );
    }

    const student = await prisma.student.delete({
      where: { id: studentId },
    });

    // Delete photo after successful database deletion
    if (existingStudent.image) {
      await deleteStudentPhoto(existingStudent.image);
    }

    return NextResponse.json({
      message: "Student deleted successfully!",
      student,
    });
  } catch (error) {
    console.error("Delete student error:", error);

    if (error.code === "P2025") {
      return NextResponse.json(
        { message: "Student not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Failed to delete student." },
      { status: 500 }
    );
  }
}
