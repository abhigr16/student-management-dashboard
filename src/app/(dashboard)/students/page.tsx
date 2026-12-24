import type { Metadata } from "next";
import { PageTitle } from "@/components/PageTitle";
import { StudentsTable } from "@/components/students/StudentsTable";
import { students } from "@/data/students";

export const metadata: Metadata = {
  title: "Students",
};

export default function StudentsPage() {
  return (
    <>
      <PageTitle title="Students" description="Manage student records" />
      <StudentsTable students={students} />
    </>
  );
}
