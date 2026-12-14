import type { Metadata } from "next";
import { PageTitle } from "@/components/PageTitle";

export const metadata: Metadata = {
  title: "Students",
};

export default function StudentsPage() {
  return <PageTitle title="Students" description="Manage student records" />;
}
