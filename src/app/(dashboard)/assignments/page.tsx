import type { Metadata } from "next";
import { PageTitle } from "@/components/PageTitle";

export const metadata: Metadata = {
  title: "Assignments",
};


export default function AssignmentsPage() {
  return (
    <PageTitle title="Assignments" description="Create and track assignments" />
  );
}
