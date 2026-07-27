import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/mongodb";
import { Student } from "@/lib/models/Student";
import { isAuthed } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Public: register a student
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, plan, experience, goal } = body || {};

    if (!name || !email || !phone || !plan) {
      return NextResponse.json(
        { error: "Name, email, phone and plan are required." },
        { status: 400 }
      );
    }

    await dbConnect();
    const doc = await Student.create({
      name,
      email,
      phone,
      plan,
      experience,
      goal,
    });

    return NextResponse.json({ ok: true, id: doc._id }, { status: 201 });
  } catch (err: any) {
    if (err?.name === "ValidationError") {
      return NextResponse.json({ error: err.message }, { status: 400 });
    }
    console.error("POST /api/students", err);
    return NextResponse.json(
      { error: "Could not save registration. Please try again." },
      { status: 500 }
    );
  }
}

// Protected: list registered students (admin only)
export async function GET() {
  if (!isAuthed()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    await dbConnect();
    const students = await Student.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({ students });
  } catch (err) {
    console.error("GET /api/students", err);
    return NextResponse.json(
      { error: "Could not load students." },
      { status: 500 }
    );
  }
}
