import type { ReactNode } from "react";

export default function DashboardLayout({ children }: { children: ReactNode }) {
    return (
        <div className="flex min-h-screen">
            <aside className="w-64 bg-zinc-900 p-4 text-white">sidebar</aside>
            <main className="flex-1 p-6">{children}</main>
        </div>
    );
}   