
        import React from "react";
import { Select, SelectItem } from "@heroui/react";

const services = [
  { value: "general", label: "General Checkup" },
  { value: "dentistry", label: "Dentistry" },
  { value: "pediatrics", label: "Pediatrics" },
  { value: "dermatology", label: "Dermatology" },
  { value: "cardiology", label: "Cardiology" }
];
        export default function ServiceTypeSelect({ selected, onSelect }) {
        return (
            <div className="w-full">
    <Select
    label="Service Type"
    labelPlacement="outside"
    selectedKeys={selected ? [selected] : []}
    onSelectionChange={(keys) => onSelect && onSelect(Array.from(keys)[0] || "")}
    classNames={{
    trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12",
    popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl",
    label: "text-[var(--color-text)]"
    }}
    >
    {services.map((s) => (
    <SelectItem key={s.value} className="text-[var(--color-text)]">{s.label}</SelectItem>
    ))}
    </Select>
    </div>
        );
        }
