
        import React from "react";
import { Badge, Button, Popover, PopoverTrigger, PopoverContent, Card, CardBody } from "@heroui/react";
import { BellIcon } from "@heroicons/react/24/outline";
        export default function NotificationBell({ n }) {
  const notifications = [
  { title: "Appointment confirmed", time: "2m ago" },
  { title: "New message from clinic", time: "1h ago" }
  ];
        return (
            <Popover placement="bottom-end">
    <PopoverTrigger>
    <Badge content={notifications.length} color="danger" isInvisible={notifications.length === 0} placement="top-right">
    <Button isIconOnly className="rounded-full bg-[var(--color-surface)] hover:bg-[var(--color-primary)]/20 transition-colors" aria-label="Notifications">
    <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
    </Button>
    </Badge>
    </PopoverTrigger>
    <PopoverContent className="p-0 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] w-72">
    <Card className="bg-[var(--color-surface)] rounded-2xl">
    <CardBody className="p-0 divide-y divide-[var(--color-border)]">
    {notifications.length === 0 ? (
    <div className="p-4">
    <p className="text-sm text-[var(--color-text)] opacity-80">You're all caught up!</p>
    </div>
    ) : (
    notifications.map((n, idx) => (
    <div key={idx} className="p-4 hover:bg-[var(--color-background)] transition-colors">
    <p className="text-[var(--color-text)] text-sm font-medium">{n.title}</p>
    <p className="text-[var(--color-text)] text-xs opacity-80">{n.time}</p>
    </div>
    ))
    )}
    </CardBody>
    </Card>
    </PopoverContent>
    </Popover>
        );
        }
