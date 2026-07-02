import { NextRequest, NextResponse } from "next/server";
import { toBearerAuthHeader } from "@/lib/auth-header";

const RAW_API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:5050";
const API_BASE = RAW_API_BASE.endsWith("/api")
  ? RAW_API_BASE.slice(0, -4)
  : RAW_API_BASE;

async function forward(req: NextRequest, path: string[]) {
  const authHeader = toBearerAuthHeader(
    req.cookies.get("token")?.value,
    req.headers.get("authorization"),
  );

  const query = req.nextUrl.search;
  const backendPath = path.join("/");
  const target = `${API_BASE}/api/notifications/${backendPath}${query}`;

  const bodyText =
    req.method === "GET" || req.method === "HEAD" ? undefined : await req.text();

  const backendRes = await fetch(target, {
    method: req.method,
    headers: {
      ...(authHeader ? { Authorization: authHeader } : {}),
      ...(bodyText ? { "Content-Type": req.headers.get("content-type") || "application/json" } : {}),
    },
    body: bodyText,
    cache: "no-store",
  });

  const raw = await backendRes.text();
  const contentType = backendRes.headers.get("content-type") || "application/json";

  return new NextResponse(raw, {
    status: backendRes.status,
    headers: {
      "Content-Type": contentType,
    },
  });
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  const { path } = await context.params;
  return forward(req, path);
}

export async function POST(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  const { path } = await context.params;
  return forward(req, path);
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  const { path } = await context.params;
  return forward(req, path);
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  const { path } = await context.params;
  return forward(req, path);
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ path: string[] }> },
) {
  const { path } = await context.params;
  return forward(req, path);
}
