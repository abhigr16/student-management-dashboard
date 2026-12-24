export type StudentStatus = "active" | "inactive" | "graduated";

export interface Student {
  id: number;
  name: string;
  email: string;
  course: string;
  year: number;
  status: StudentStatus;
}
