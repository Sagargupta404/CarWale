import { NextResponse } from "next/server";
import ConnectDB from "@/lib/ConnectDB";
import TestDrive from "@/models/TestDrive";
export async function POST(req) {
  try {
    await ConnectDB();
    const body = await req.json();

const newBooking = new TestDrive(body);
    await newBooking.save();
     return NextResponse.json(
      { success: true, message: "Test drive booked successfully!", booking: newBooking },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function GET() {
  try {
    await ConnectDB();
    const bookings = await TestDrive.find();
    return NextResponse.json({ success: true, bookings }, { status: 200 });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
