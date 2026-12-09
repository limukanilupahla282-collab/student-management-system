
import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import crypto from "crypto";
import { auth } from "@/auth";

// Check the actual file signature
function isValidImage(buffer, mimeType) {
  switch (mimeType) {
    case "image/jpeg":
      return (
        buffer.length >= 3 &&
        buffer[0] === 0xff &&
        buffer[1] === 0xd8 &&
        buffer[2] === 0xff
      );

    case "image/png":
      return (
        buffer.length >= 8 &&
        buffer.subarray(0, 8).equals(
          Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])
        )
      );

    case "image/gif":
      return (
        buffer.subarray(0, 6).toString("ascii") === "GIF87a" ||
        buffer.subarray(0, 6).toString("ascii") === "GIF89a"
      );

    case "image/webp":
      return (
        buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
        buffer.subarray(8, 12).toString("ascii") === "WEBP"
      );

    default:
      return false;
  }
}

export async function POST(request) {
  try {
    // Check administrator authentication
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { message: "Unauthorized. Please log in first." },
        { status: 401 }
      );
    }

    // Read uploaded form data
    let formData;

    try {
      formData = await request.formData();
    } catch {
      return NextResponse.json(
        { message: "Invalid upload request." },
        { status: 400 }
      );
    }

    const file = formData.get("image");

    // Check whether an image was provided
    if (!file || typeof file === "string" || typeof file.arrayBuffer !== "function") {
      return NextResponse.json(
        { message: "Please select an image." },
        { status: 400 }
      );
    }

    // Allowed image types
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ];

    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { message: "Only JPEG, PNG, WebP and GIF images are allowed." },
        { status: 400 }
      );
    }

    // Check file size
    if (file.size === 0 || file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { message: "Image must be greater than 0 bytes and smaller than 5MB." },
        { status: 400 }
      );
    }

    // Read file contents
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Verify actual image format
    if (!isValidImage(buffer, file.type)) {
      return NextResponse.json(
        { message: "The uploaded file is not a valid image." },
        { status: 400 }
      );
    }

    // Generate a unique filename
    const extension = {
      "image/jpeg": ".jpg",
      "image/png": ".png",
      "image/webp": ".webp",
      "image/gif": ".gif",
    }[file.type];

    const filename = `${crypto.randomUUID()}${extension}`;

    // Create uploads folder if it doesn't exist
    const uploadDirectory = path.join(
      process.cwd(),
      "public",
      "uploads"
    );

    await mkdir(uploadDirectory, { recursive: true });

    // Save image
    await writeFile(
      path.join(uploadDirectory, filename),
      buffer,
      { flag: "wx" }
    );

    return NextResponse.json(
      {
        message: "Image uploaded successfully.",
        image: `/uploads/${filename}`,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Image upload error:", error);

    return NextResponse.json(
      { message: "Failed to upload image." },
      { status: 500 }
    );
  }
}
