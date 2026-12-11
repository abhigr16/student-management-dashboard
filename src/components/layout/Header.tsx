import { MobileNav } from "@/components/layout/MobileNav";
export function Header() {
    return (
        <header className="flex h-16 items-center border-b border-zinc-200 px-6">
            <MobileNav />
            <div className="flex items-center gap-3 ml-auto">
                <span className="text-sm font-medium">Admin</span>
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-900 text-sm font-semibold text-white">
                    A
                </div>
            </div>
        </header>
    );
}