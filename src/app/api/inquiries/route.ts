import { NextResponse } from "next/server";

// POST - create a new inquiry
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message, preferredDate } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // In production, save to database. For now, return success.
    return NextResponse.json({
      success: true,
      inquiry: {
        id: Date.now(),
        name,
        email,
        phone,
        subject,
        message,
        preferredDate,
        status: "new",
        createdAt: new Date().toISOString(),
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to create inquiry" }, { status: 500 });
  }
}

// GET - list inquiries (admin)
export async function GET() {
  // In production, fetch from database
  return NextResponse.json({ inquiries: [] });
}
