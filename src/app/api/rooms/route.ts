import { NextResponse } from "next/server";
import { getApiBaseUrl } from "@/lib/rooms-api";

export async function GET() {
  try {
    const response = await fetch(`${getApiBaseUrl()}/rooms`, {
      cache: "no-store",
    });
    const data = await response.json().catch(() => null);

    if (!response.ok) {
      return NextResponse.json(
        { message: "Unable to load rooms." },
        { status: response.status },
      );
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { message: "Unable to load rooms." },
      { status: 503 },
    );
  }
}
