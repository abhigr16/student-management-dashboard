import { NavLinks } from "@/components/layout/NavLinks";

export function Sidebar() {
    return (
        <aside className="w-64 bg-zinc-900 p-4 text-white">
            <p className="mb-6 text-xl font-bold">EduDash</p>
            <NavLinks />
        </aside>
    );
}