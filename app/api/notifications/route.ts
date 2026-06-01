import { NextResponse } from "next/server";
import { defaultNotifications } from "@/lib/data/site-content";

export async function GET() {
  return NextResponse.json({ notifications: defaultNotifications });
}
