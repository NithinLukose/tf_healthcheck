import { NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { runHealthCheck } from "@/lib/healthcheck";
import { getAllServices, insertService } from "@/lib/services";

export async function GET() {
  try {
    const services = getAllServices();
    return NextResponse.json(services);
  } catch (error) {
    console.error("Failed to fetch services:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  const id = randomUUID();
  try {
    const { name, url } = await request.json();
    const service = await runHealthCheck(id, name, url);
    insertService(service);
    return NextResponse.json(service, { status: 201 });
  } catch (error: any) {
    if (error?.code === "SQLITE_CONSTRAINT_UNIQUE") {
      return NextResponse.json(
        { error: "A service with this URL already exists" },
        { status: 409 },
      );
    }
    console.error("Failed to create service:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
