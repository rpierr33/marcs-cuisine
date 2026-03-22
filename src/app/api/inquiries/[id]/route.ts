import { NextResponse } from "next/server";

// PATCH - update inquiry status
export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const body = await request.json();
    const { status, adminNotes } = body;

    // In production, update database
    return NextResponse.json({
      success: true,
      inquiry: { id: params.id, status, adminNotes, updatedAt: new Date().toISOString() },
    });
  } catch {
    return NextResponse.json({ error: "Failed to update inquiry" }, { status: 500 });
  }
}
