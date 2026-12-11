import { NavLinks } from "@/components/layout/NavLinks";

export function Sidebar() {
    return (
        <aside className="hidden w-64 shrink-0 bg-zinc-900 p-4 text-white md:block">
            <p className="mb-6 text-xl font-bold">EduDash</p>
            <NavLinks />
        </aside>
    );
}