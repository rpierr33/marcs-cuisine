import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customerName, customerEmail, items, subtotal, tax, tip, total, fulfillmentType, specialInstructions, address, customerPhone } = body;

    if (!customerName || !customerEmail || !items) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    return NextResponse.json({
      success: true,
      order: {
        id: Date.now(),
        customerName,
        customerEmail,
        customerPhone,
        items,
        subtotal,
        tax,
        tip,
        total,
        fulfillmentType,
        specialInstructions,
        address,
        status: "pending",
        createdAt: new Date().toISOString(),
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ orders: [] });
}
