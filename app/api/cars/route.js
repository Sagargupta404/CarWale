import { NextResponse } from "next/server";
import carsData from "@/data/cars.json"; // import json file

export async function GET() {
  return NextResponse.json(carsData);
}
