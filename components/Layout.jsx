
        import React from "react";
import SidebarNav from "./SidebarNav";
import HeaderBar from "./HeaderBar";
        export default function Layout({ children }) {
        return (
            <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">
    <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
    <div className="hidden lg:block sticky top-4 h-[calc(100vh-2rem)]">
    <SidebarNav />
    </div>

    <div className="flex flex-col gap-4">
    <div className="sticky top-4 z-40">
    <HeaderBar />
    </div>
    <main className="rounded-2xl min-h-[60vh]">
    {children}
    </main>
    </div>
    </div>
    </div>
        );
        }
