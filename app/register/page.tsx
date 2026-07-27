import type { Metadata } from "next";
import { Suspense } from "react";
import RegisterForm from "./RegisterForm";

export const metadata: Metadata = {
  title: "Enroll in the Full-Stack Program",
  description:
    "Register for the dishacloud Full-Stack Program. One complete package — classes plus a real internship. Choose the 4+2 or 6+6 month plan.",
};

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterForm />
    </Suspense>
  );
}
