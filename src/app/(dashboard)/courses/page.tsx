import type { Metadata } from "next";
import { PageTitle } from "@/components/PageTitle";

export const metadata: Metadata = {
  title: "Courses",
};

export default function CoursesPage() {
  return (
    <PageTitle title="Courses" description="Manage courses and enrollments" />
  );
}
