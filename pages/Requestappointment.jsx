import ServiceTypeSelect from "../components/ServiceTypeSelect";
import { Badge, Button, Card, CardBody, CardHeader, Checkbox, DatePicker, Input, Select, SelectItem, Textarea, TimeInput } from "@heroui/react";
import React, { useState } from "react";

export default function Requestappointment() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [service, setService] = useState("");
    const [notes, setNotes] = useState("");
    const [agree, setAgree] = useState(false);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="rounded-2xl">
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="p-4">
      <h2 className="text-[var(--color-text)] text-lg font-semibold">Request an Appointment</h2>
      </CardHeader>
      <CardBody className="p-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Input
      label="Full name"
      labelPlacement="outside"
      value={name}
      onValueChange={setName}
      classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60", label: "text-[var(--color-text)]" }}
      placeholder="Jane Doe"
      />
      <Input
      label="Phone"
      labelPlacement="outside"
      value={phone}
      onValueChange={setPhone}
      classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60", label: "text-[var(--color-text)]" }}
      placeholder="(555) 123-4567"
      />
      <Input
      label="Email"
      labelPlacement="outside"
      value={email}
      onValueChange={setEmail}
      type="email"
      classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60", label: "text-[var(--color-text)]" }}
      placeholder="you@example.com"
      />
      <ServiceTypeSelect selected={service} onSelect={setService} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <DatePicker label="Preferred date" className="rounded-xl" />
      <TimeInput label="Preferred time" className="rounded-xl" />
      </div>

      <Textarea
      label="Notes (optional)"
      labelPlacement="outside"
      value={notes}
      onValueChange={setNotes}
      minRows={3}
      classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60", label: "text-[var(--color-text)]" }}
      placeholder="Tell us anything we should know before your visit"
      />

      <div className="flex items-start gap-2">
      <Checkbox isSelected={agree} onValueChange={setAgree}>
      <span className="text-sm text-[var(--color-text)]">I agree to be contacted regarding this request</span>
      </Checkbox>
      </div>

      <div className="flex gap-3 pt-2">
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Submit request</Button>
      <Button variant="bordered" className="rounded-full text-[var(--color-text)] border-[var(--color-border)]">Cancel</Button>
      </div>
      </div>

      <div className="lg:col-span-1 space-y-4">
      <div className="rounded-2xl p-4 bg-[var(--color-background)] border border-[var(--color-border)]">
      <h4 className="text-[var(--color-text)] text-sm font-semibold mb-3">Helpful tips</h4>
      <ul className="list-disc pl-5 space-y-1">
      <li className="text-[var(--color-text)] text-sm opacity-90">Bring a valid ID and insurance card.</li>
      <li className="text-[var(--color-text)] text-sm opacity-90">Arrive 10 minutes early.</li>
      <li className="text-[var(--color-text)] text-sm opacity-90">Use notes to share symptoms.</li>
      </ul>
      </div>
      </div>
      </div>
      </CardBody>
      </Card>
      </section>
  <section>
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
      <h3 className="text-[var(--color-text)] text-base font-semibold">Downtown Family Clinic</h3>
      <Badge color="success">Open today</Badge>
      </div>
      <Button size="sm" variant="bordered" className="rounded-full text-[var(--color-text)] border-[var(--color-border)]">View on map</Button>
      </CardHeader>
      <CardBody className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="space-y-2">
      <p className="text-[var(--color-text)] text-sm opacity-70">Address</p>
      <p className="text-[var(--color-text)] text-sm">123 Main St, Suite 200</p>
      <p className="text-[var(--color-text)] text-sm">Springfield, CA 98765</p>
      </div>
      <div className="space-y-2">
      <p className="text-[var(--color-text)] text-sm opacity-70">Hours</p>
      <p className="text-[var(--color-text)] text-sm">Mon–Fri: 8:00 AM – 5:00 PM</p>
      <p className="text-[var(--color-text)] text-sm">Sat: 9:00 AM – 1:00 PM</p>
      </div>
      <div className="space-y-3">
      <p className="text-[var(--color-text)] text-sm opacity-70">Contact</p>
      <p className="text-[var(--color-text)] text-sm">(555) 987-6543</p>
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] w-fit">Call clinic</Button>
      </div>
      </CardBody>
      </Card>
      </section>

      </div>
    </div>
  );
}
