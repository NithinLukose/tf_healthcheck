import { NextResponse } from "next/server";
import { deleteService } from "@/lib/services";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    deleteService(id);
    return NextResponse.json({
      message: "Service deleted successfully",
      success: true,
    });
  } catch (error) {
    console.error("Failed to delete service:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
