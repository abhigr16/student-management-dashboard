import type { Metadata } from "next";
import { PageTitle } from "@/components/PageTitle";

export const metadata: Metadata = {
  title: "Progress",
};

export default function ProgressPage() {
  return (
    <PageTitle title="Progress" description="Track academic performance" />
  );
}
