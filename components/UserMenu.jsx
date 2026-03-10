
        import React from "react";
import { Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Avatar, Button } from "@heroui/react";
import { UserCircleIcon, Cog6ToothIcon } from "@heroicons/react/24/outline";
        export default function UserMenu() {
        return (
            <Dropdown>
    <DropdownTrigger>
    <Button className="rounded-full bg-[var(--color-surface)] hover:bg-[var(--color-primary)]/20 transition-colors px-2">
    <div className="flex items-center gap-2">
    <Avatar name="EM" className="w-7 h-7 text-[var(--color-text)]" />
    <span className="text-[var(--color-text)] text-sm font-medium hidden sm:inline">Emma</span>
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="User menu" className="rounded-2xl bg-[var(--color-surface)] text-[var(--color-text)] min-w-[200px]">
    <DropdownItem key="profile" startContent={<UserCircleIcon className="w-4 h-4 text-[var(--color-text)]" />}>Profile</DropdownItem>
    <DropdownItem key="settings" startContent={<Cog6ToothIcon className="w-4 h-4 text-[var(--color-text)]" />}>Settings</DropdownItem>
    <DropdownItem key="logout" color="danger">Logout</DropdownItem>
    </DropdownMenu>
    </Dropdown>
        );
        }
