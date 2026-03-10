import { CheckIcon } from "@heroicons/react/24/outline";
import { Badge, Button, Card, CardBody, CardFooter, CardHeader } from "@heroui/react";
import React from "react";
import { Link } from "react-router-dom";

export default function Confirmation() {
    const items = [
      { title: "Appointment confirmed for Apr 12, 10:00 AM", type: "success", time: "2m ago" },
      { title: "New message: Pre-visit questionnaire", type: "primary", time: "1h ago" },
      { title: "Reminder: Bring insurance details", type: "warning", time: "Yesterday" }
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section>
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)]">
      <CardHeader className="p-6 flex items-center gap-3">
      <div className="w-9 h-9 rounded-xl bg-[var(--color-accent)]/20 flex items-center justify-center">
      <CheckIcon className="w-5 h-5 text-[var(--color-accent)]" />
      </div>
      <div>
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Request submitted</h3>
      <p className="text-[var(--color-text)] text-sm opacity-80">We’ve received your request and will confirm shortly.</p>
      </div>
      <Badge className="ml-auto" color="success">Success</Badge>
      </CardHeader>
      <CardBody className="px-6 pb-2">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
      <p className="text-[var(--color-text)] text-sm opacity-70">Reference</p>
      <p className="text-[var(--color-text)] text-sm font-medium">REQ-2026-0310</p>
      </div>
      <div>
      <p className="text-[var(--color-text)] text-sm opacity-70">Submitted</p>
      <p className="text-[var(--color-text)] text-sm font-medium">Today</p>
      </div>
      </div>
      </CardBody>
      <CardFooter className="p-6 flex gap-3">
      <Link to="/">
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Back to home</Button>
      </Link>
      <Link to="/request-appointment">
      <Button variant="bordered" className="rounded-full text-[var(--color-text)] border-[var(--color-border)]">New request</Button>
      </Link>
      </CardFooter>
      </Card>
      </section>

  <section>
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="p-4 flex items-center justify-between">
      <h4 className="text-[var(--color-text)] text-base font-semibold">Recent Notifications</h4>
      <Button size="sm" variant="bordered" className="rounded-full text-[var(--color-text)] border-[var(--color-border)]">Mark all read</Button>
      </CardHeader>
      <CardBody className="p-0 divide-y divide-[var(--color-border)]">
      {items.map((it, idx) => (
      <div key={idx} className="p-4 flex items-start gap-3 hover:bg-[var(--color-background)] transition-colors">
      <Badge color={it.type === 'success' ? 'success' : it.type === 'warning' ? 'warning' : 'primary'}>
      <span className="text-[var(--color-text)] text-xs font-semibold">{it.type}</span>
      </Badge>
      <div className="flex-1">
      <p className="text-[var(--color-text)] text-sm font-medium">{it.title}</p>
      <p className="text-[var(--color-text)] text-xs opacity-70">{it.time}</p>
      </div>
      <Button size="sm" variant="light" className="rounded-full text-[var(--color-text)]">View</Button>
      </div>
      ))}
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
