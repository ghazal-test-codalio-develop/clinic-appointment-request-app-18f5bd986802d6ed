
        import React, { useEffect, useState } from "react";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Input, Switch, Button, Tooltip } from "@heroui/react";
import { MagnifyingGlassIcon, SunIcon, MoonIcon } from "@heroicons/react/24/outline";
import NotificationBell from "./NotificationBell";
import UserMenu from "./UserMenu";
        export default function HeaderBar() {
  const [search, setSearch] = useState("");
  const [isDark, setIsDark] = useState(() => {
  if (typeof document === "undefined") return true;
  return document.documentElement.getAttribute('data-theme') !== 'light';
  });

  useEffect(() => {
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleTheme = (val) => setIsDark(val);
        return (
            <Navbar maxWidth="xl" className="backdrop-blur-md bg-[var(--color-background)]/80 text-[var(--color-text)] border border-[var(--color-border)] rounded-2xl shadow-primary px-4">
    <NavbarContent justify="start">
    <NavbarBrand>
    <span className="text-[var(--color-text)] text-sm sm:text-base font-semibold">Clinic Appointment Request App</span>
    </NavbarBrand>
    </NavbarContent>
    <NavbarContent justify="center" className="hidden md:flex min-w-[300px]">
    <Input
    label="Search"
    labelPlacement="outside"
    value={search}
    onValueChange={setSearch}
    size="sm"
    classNames={{
    base: "w-full",
    inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
    label: "text-[var(--color-text)]"
    }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
    placeholder="Search services or clinics..."
    />
    </NavbarContent>
    <NavbarContent justify="end" className="gap-2">
    <NavbarItem>
    <Tooltip content={<span className="text-[var(--color-text)]">Toggle theme</span>}>

    <Switch
    isSelected={isDark}
    onValueChange={toggleTheme}
    size="sm"
    color="secondary"
    thumbIcon={({ isSelected, className }) =>
    isSelected ? <SunIcon className={`${className} text-[var(--color-text)]`} /> : <MoonIcon className={`${className} text-[var(--color-text)]`} />
    }
    />
    </Tooltip>
    </NavbarItem>
    <NavbarItem>
    <NotificationBell />
    </NavbarItem>
    <NavbarItem>
    <UserMenu />
    </NavbarItem>
    </NavbarContent>
    </Navbar>
        );
        }
