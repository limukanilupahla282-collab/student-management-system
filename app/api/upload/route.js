
import { NextResponse } from "next/server";
import { getStore } from "@netlify/blobs";
import { randomUUID } from "crypto";
import { auth } from "@/auth";

const allowedTypes = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export async function POST(request) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        { message: "Unauthorized." },
        { status: 401 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("image");

    if (!file || typeof file.arrayBuffer !== "function") {
      return NextResponse.json(
        { message: "Please select an image." },
        { status: 400 }
      );
    }

    const extension = allowedTypes[file.type];

    if (!extension) {
      return NextResponse.json(
        { message: "Unsupported image format." },
        { status: 400 }
      );
    }

    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json(
        { message: "Image must not exceed 5MB." },
        { status: 400 }
      );
    }

    const bytes = Buffer.from(await file.arrayBuffer());

    const signatures = {
      jpg: [[0xff, 0xd8, 0xff]],
      png: [[0x89, 0x50, 0x4e, 0x47]],
      webp: [[0x52, 0x49, 0x46, 0x46]],
      gif: [[0x47, 0x49, 0x46, 0x38]],
    };

    const validSignature = signatures[extension].some(
      (signature) =>
        signature.every((byte, index) => bytes[index] === byte)
    );

    if (!validSignature) {
      return NextResponse.json(
        { message: "Invalid image file." },
        { status: 400 }
      );
    }

    const imageId = randomUUID();
    const key = `${imageId}.${extension}`;

    const store = getStore("student-images");

    await store.set(key, bytes, {
      metadata: {
        contentType: file.type,
      },
    });

    return NextResponse.json(
      {
        message: "Image uploaded successfully.",
        image: `/api/images/${key}`,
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
