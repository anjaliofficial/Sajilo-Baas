import { NextRequest, NextResponse } from "next/server";
import { toBearerAuthHeader } from "@/lib/auth-header";

const RAW_API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5050";
const API_BASE = RAW_API_BASE.endsWith("/api")
  ? RAW_API_BASE.slice(0, -4)
  : RAW_API_BASE;

export async function GET(req: NextRequest) {
  const authHeader = toBearerAuthHeader(
    req.cookies.get("token")?.value,
    req.headers.get("authorization"),
  );

  if (!authHeader) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const url = new URL(req.url);
    const query = url.searchParams.toString();

    const res = await fetch(
      `${API_BASE}/api/bookings/customer/my${query ? `?${query}` : ""}`,
      {
        method: "GET",
        headers: {
          Authorization: authHeader,
          "Content-Type": "application/json",
        },
      },
    );

    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch (error) {
    console.error("Error fetching customer bookings:", error);
    return NextResponse.json(
      { message: "Failed to fetch bookings" },
      { status: 500 },
    );
  }
}
