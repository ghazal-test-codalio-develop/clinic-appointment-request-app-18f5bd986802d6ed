
        import React from "react";
import { Card, CardHeader, CardBody, CardFooter, Badge, Button } from "@heroui/react";
import { CalendarIcon, ClockIcon, MapIcon } from "@heroicons/react/24/outline";
        export default function AppointmentSummaryCard({ date, time, location }) {
        return (
            <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
    <CardHeader className="flex items-center justify-between p-4">
    <h3 className="text-[var(--color-text)] text-base font-semibold">Appointment Summary</h3>
    <Badge color="success">Scheduled</Badge>
    </CardHeader>
    <CardBody className="p-4 space-y-3">
    <div className="flex items-center gap-3">
    <CalendarIcon className="w-5 h-5 text-[var(--color-text)]" />
    <p className="text-sm text-[var(--color-text)]">{date || "TBD"}</p>
    </div>
    <div className="flex items-center gap-3">
    <ClockIcon className="w-5 h-5 text-[var(--color-text)]" />
    <p className="text-sm text-[var(--color-text)]">{time || "TBD"}</p>
    </div>
    <div className="flex items-center gap-3">
    <MapIcon className="w-5 h-5 text-[var(--color-text)]" />
    <p className="text-sm text-[var(--color-text)]">{location || "Main Clinic"}</p>
    </div>
    </CardBody>
    <CardFooter className="p-4 flex gap-2 justify-end">
    <Button variant="bordered" className="rounded-full text-[var(--color-text)] border-[var(--color-border)]">Edit</Button>
    <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Confirm</Button>
    </CardFooter>
    </Card>
        );
        }
