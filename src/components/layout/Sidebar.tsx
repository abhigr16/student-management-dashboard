import Link from "next/link";

interface NavItem {
    label: string;
    href: string;
}

const navItems: NavItem[] = [
    { label: "Dashboard", href: "/" },
    { label: "Students", href: "/students" },
    { label: "Courses", href: "/courses" },
    { label: "Assignments", href: "/assignments" },
    { label: "Progress", href: "/progress" }
];

export function Sidebar() {
    return (
        <aside className="w-64 bg-zinc-900 p-4 text-white">
            <p className="mb-6 text-xl font-bold">EduDash</p>
            <nav className="flex flex-col gap-1">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className="rounded px-3 py-2 hover:bg-zinc-800"
                    >
                        {item.label}
                    </Link>
                ))}
            </nav>
        </aside>
    );
}