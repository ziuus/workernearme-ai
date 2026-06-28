import { NextRequest, NextResponse } from "next/server";
import { analyzeJobRequest } from "../../../lib/agent";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body || typeof body.input !== "string" || body.input.trim().length === 0) {
      return NextResponse.json(
        { error: "Please describe the job you need help with." },
        { status: 400 }
      );
    }

    const result = await analyzeJobRequest(body.input.trim());
    return NextResponse.json(result);
  } catch (error) {
    console.error("/api/find error:", error instanceof Error ? error.message : "Unknown error");
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
