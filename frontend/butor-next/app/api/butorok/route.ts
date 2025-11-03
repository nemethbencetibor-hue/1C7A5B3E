import { NextResponse } from "next/server";
import butorok from "@/data/butorok.json";
// GET végpont
export async function GET() {
return NextResponse.json(butorok);
}