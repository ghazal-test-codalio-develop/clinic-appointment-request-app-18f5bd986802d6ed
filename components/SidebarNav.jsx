
        import React from "react";
import { Card, Button, Badge } from "@heroui/react";
import { NavLink, useLocation } from "react-router-dom";
import { HomeIcon, CalendarIcon, CheckIcon } from "@heroicons/react/24/outline";
        export default function SidebarNav() {
        return (
            <aside className="h-full w-full">
    <Card className="h-full w-full rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-primary p-4">
    <div className="flex items-center gap-2 mb-6">
    <div className="w-9 h-9 rounded-xl bg-[var(--color-primary)]/20 flex items-center justify-center">
    <HomeIcon className="w-5 h-5 text-[var(--color-primary)]" />
    </div>
    <h2 className="text-[var(--color-text)] text-lg font-semibold">Clinic Appointment</h2>
    <Badge content="New" color="success" className="ml-auto" />
    </div>

    <nav className="flex flex-col gap-1">
    <NavLink to="/" activeClassName="bg-[var(--color-primary)]/15 border-[var(--color-primary)] text-[var(--color-primary)]" className="group rounded-xl px-3 py-2 border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-colors">
    <div className="flex items-center gap-3">
    <HomeIcon className="w-5 h-5 text-[var(--color-text)] group-[.active]:text-[var(--color-primary)]" />
    <span className="text-sm font-medium text-[var(--color-text)] group-[.active]:text-[var(--color-primary)]">Home</span>
    </div>
    </NavLink>

    <NavLink to="/request-appointment" activeClassName="bg-[var(--color-primary)]/15 border-[var(--color-primary)] text-[var(--color-primary)]" className="group rounded-xl px-3 py-2 border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-colors">
    <div className="flex items-center gap-3">
    <CalendarIcon className="w-5 h-5 text-[var(--color-text)] group-[.active]:text-[var(--color-primary)]" />
    <span className="text-sm font-medium text-[var(--color-text)] group-[.active]:text-[var(--color-primary)]">Request Appointment</span>
    </div>
    </NavLink>

    <NavLink to="/confirmation" activeClassName="bg-[var(--color-primary)]/15 border-[var(--color-primary)] text-[var(--color-primary)]" className="group rounded-xl px-3 py-2 border border-[var(--color-border)] hover:border-[var(--color-primary)] transition-colors">
    <div className="flex items-center gap-3">
    <CheckIcon className="w-5 h-5 text-[var(--color-text)] group-[.active]:text-[var(--color-primary)]" />
    <span className="text-sm font-medium text-[var(--color-text)] group-[.active]:text-[var(--color-primary)]">Confirmation</span>
    </div>
    </NavLink>
    </nav>

    <div className="mt-6 p-3 rounded-xl bg-[var(--color-background)] border border-[var(--color-border)]">
    <p className="text-xs text-[var(--color-text)] opacity-80">Tip: You can switch themes anytime using the toggle in the header.</p>
    </div>
    </Card>
    </aside>
        );
        }
