import type { Student, StudentStatus } from "@/types/student";

interface StudentsTableProps {
  students: Student[];
}

// One colour style per status. Record<StudentStatus, string> makes TypeScript
// check that every status has a style, so a new status can't be forgotten here.
const statusStyles: Record<StudentStatus, string> = {
  active: "bg-green-100 text-green-800",
  inactive: "bg-zinc-100 text-zinc-700",
  graduated: "bg-blue-100 text-blue-800",
};

export function StudentsTable({ students }: StudentsTableProps) {
  return (
    <div className="mt-6 overflow-x-auto rounded-lg border border-zinc-200">
      <table className="w-full whitespace-nowrap text-left text-sm">
        <thead className="bg-zinc-50 text-zinc-600">
          <tr>
            <th scope="col" className="px-4 py-3 font-medium">
              Name
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Email
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Course
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Year
            </th>
            <th scope="col" className="px-4 py-3 font-medium">
              Status
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200">
          {students.map((student) => (
            <tr key={student.id}>
              <td className="px-4 py-3 font-medium">{student.name}</td>
              <td className="px-4 py-3 text-zinc-600">{student.email}</td>
              <td className="px-4 py-3">{student.course}</td>
              <td className="px-4 py-3">{student.year}</td>
              <td className="px-4 py-3">
                <span
                  className={`rounded-full px-2 py-1 text-xs font-medium capitalize ${statusStyles[student.status]}`}
                >
                  {student.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
