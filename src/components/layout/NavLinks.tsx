"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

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

export function NavLinks() {
    const pathname = usePathname();

    return (
        <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    className={`rounded px-3 py-2 ${pathname === item.href ? "bg-zinc-700 font-semibold" : "hover:bg-zinc-800"
                        }`}
                >
                    {item.label}
                </Link>
            ))}
        </nav>
    );
}