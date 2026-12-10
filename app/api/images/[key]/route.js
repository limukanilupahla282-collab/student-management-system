
import { NextResponse } from "next/server";
import { getStore } from "@netlify/blobs";
import { auth } from "@/auth";

const contentTypes = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
};

export async function GET(request, { params }) {
  try {
    // Only authenticated users can view student images.
    const session = await auth();

    if (!session?.user) {
      return new NextResponse("Unauthorized", { status: 401 });
    }

    const { key } = await params;

    // Validate the image key.
    if (!/^[a-f0-9-]{36}\.(jpg|png|webp|gif)$/i.test(key)) {
      return new NextResponse("Invalid image key", { status: 400 });
    }

    const extension = key.split(".").pop().toLowerCase();
    const store = getStore("student-images");

    const image = await store.get(key, {
      type: "arrayBuffer",
      consistency: "strong",
    });

    if (!image) {
      return new NextResponse("Image not found", { status: 404 });
    }

    return new Response(image, {
      headers: {
        "Content-Type": contentTypes[extension],
        "Cache-Control": "private, max-age=3600",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Image retrieval error:", error);

    return new NextResponse("Failed to retrieve image", {
      status: 500,
    });
  }
}
