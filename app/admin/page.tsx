import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAuthed } from "@/lib/auth";
import { dbConnect } from "@/lib/mongodb";
import { Student } from "@/lib/models/Student";
import AdminDashboard, { type StudentRow } from "./AdminDashboard";

export const metadata: Metadata = {
  title: "Admin dashboard",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!isAuthed()) redirect("/login");

  let students: StudentRow[] = [];
  let dbError = false;

  try {
    await dbConnect();
    const docs = await Student.find().sort({ createdAt: -1 }).lean();
    students = docs.map((d: any) => ({
      id: String(d._id),
      name: d.name,
      email: d.email,
      phone: d.phone,
      plan: d.plan,
      experience: d.experience,
      goal: d.goal || "",
      status: d.status || "New",
      createdAt: d.createdAt ? new Date(d.createdAt).toISOString() : "",
    }));
  } catch {
    dbError = true;
  }

  return <AdminDashboard students={students} dbError={dbError} />;
}
