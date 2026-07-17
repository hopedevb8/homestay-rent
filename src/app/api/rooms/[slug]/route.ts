import { NextResponse } from "next/server";
import { getApiBaseUrl } from "@/lib/rooms-api";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;

  try {
    const response = await fetch(`${getApiBaseUrl()}/rooms/${slug}`, {
      cache: "no-store",
    });
    const data = await response.json().catch(() => null);

    if (!response.ok) {
      return NextResponse.json(
        {
          message: response.status === 404 ? "Room not found." : "Unable to load room.",
        },
        { status: response.status },
      );
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { message: "Unable to load room." },
      { status: 503 },
    );
  }
}
