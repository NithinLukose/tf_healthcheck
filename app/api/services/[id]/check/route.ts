import { NextResponse } from "next/server";
import { runHealthCheck } from "@/lib/healthcheck";
import { getServiceById, updateServiceHealth } from "@/lib/services";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const service = getServiceById(id);
    if (!service) {
      return NextResponse.json(
        { message: "Service not found", success: false },
        { status: 404 },
      );
    }
    const result = await runHealthCheck(service.id, service.name, service.url);

    const changes = updateServiceHealth(result);

    if (changes === 0) {
      return NextResponse.json(
        { error: "Service was deleted during health check" },
        { status: 404 },
      );
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("Failed to check service health:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
