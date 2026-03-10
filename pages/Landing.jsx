import { Button, Card, CardBody, CardHeader, Checkbox, Chip, Input, Tab, Tabs } from "@heroui/react";
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Landing() {
    const [activeTab, setActiveTab] = useState("login");
    const [loginEmail, setLoginEmail] = useState("");
    const [loginPassword, setLoginPassword] = useState("");
    const [signupName, setSignupName] = useState("");
    const [signupEmail, setSignupEmail] = useState("");
    const [signupPassword, setSignupPassword] = useState("");
    const [agree, setAgree] = useState(false);
    const handleLogin = () => {
      // Placeholder login handler
      console.log({ loginEmail, loginPassword });
    };
    const handleSignup = () => {
      if (!agree) return;
      console.log({ signupName, signupEmail, signupPassword });
    };
    const services = ["General Checkup", "Pediatrics", "Dermatology", "Dentistry", "Cardiology", "Orthopedics"];
    const [selected, setSelected] = useState(services[0]);
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6">
          <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)]">
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.15) 0, transparent 40%), radial-gradient(circle at 80% 0%, rgba(255,255,255,0.12) 0, transparent 35%)' }} />
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 sm:py-20 lg:py-24">
      <div className="max-w-3xl space-y-6">
      <Chip variant="flat" className="rounded-full bg-[var(--color-background)]/20 text-[var(--color-text)] w-fit">Trusted local care</Chip>
      <h1 className="text-[var(--color-text)] text-4xl md:text-5xl font-extrabold leading-tight">Book your clinic appointment online</h1>
      <p className="text-[var(--color-text)]/90 text-base md:text-lg">Fast, convenient, and secure. Choose a service, pick a time, and we’ll confirm your visit.</p>
      <div className="flex flex-col sm:flex-row gap-4 pt-4">
      <Link to="/request-appointment">
      <Button size="md" className="rounded-full bg-[var(--color-background)] text-[var(--color-primary)] font-semibold px-8 hover:bg-[var(--color-surface)] transition-all duration-200 hover:scale-105 active:scale-95">Request appointment</Button>
      </Link>
      <Link to="/confirmation">
      <Button size="md" variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)] px-8 hover:bg-[var(--color-background)]/10 transition-all duration-200">Check status</Button>
      </Link>
      </div>
      </div>
      </div>
      </section>

  <section className="rounded-2xl">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6">
      <Tabs
      variant="solid"
      onSelectionChange={(key) => setActiveTab(String(key))}
      classNames={{
      tabList: "bg-[var(--color-background)] rounded-xl p-1",
      cursor: "bg-[var(--color-primary)] rounded-lg",
      tab: "rounded-lg text-[var(--color-text)]",
      tabContent: "group-data-[selected=true]:text-[var(--color-text)]"
      }}
      >
      <Tab key="login" title="Log in">
      <div className="grid grid-cols-1 gap-4 pt-4">
      <Input
      label="Email"
      labelPlacement="outside"
      value={loginEmail}
      onValueChange={setLoginEmail}
      type="email"
      classNames={{
      inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
      label: "text-[var(--color-text)]"
      }}
      placeholder="you@example.com"
      />
      <Input
      label="Password"
      labelPlacement="outside"
      value={loginPassword}
      onValueChange={setLoginPassword}
      type="password"
      classNames={{
      inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
      label: "text-[var(--color-text)]"
      }}
      placeholder="••••••••"
      />
      <Button onPress={handleLogin} className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Log in</Button>
      </div>
      </Tab>
      <Tab key="signup" title="Sign up">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
      <Input
      label="Full name"
      labelPlacement="outside"
      value={signupName}
      onValueChange={setSignupName}
      classNames={{
      inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
      label: "text-[var(--color-text)]"
      }}
      placeholder="Jane Doe"
      />
      <Input
      label="Email"
      labelPlacement="outside"
      value={signupEmail}
      onValueChange={setSignupEmail}
      type="email"
      classNames={{
      inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
      label: "text-[var(--color-text)]"
      }}
      placeholder="you@example.com"
      />
      <Input
      label="Password"
      labelPlacement="outside"
      value={signupPassword}
      onValueChange={setSignupPassword}
      type="password"
      classNames={{
      inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
      label: "text-[var(--color-text)]"
      }}
      placeholder="Create a password"
      />
      <div className="flex items-start gap-2 pt-1">
      <Checkbox isSelected={agree} onValueChange={setAgree}>
      <span className="text-[var(--color-text)] text-sm">I agree to the terms</span>
      </Checkbox>
      </div>
      <div className="md:col-span-2">
      <Button onPress={handleSignup} className="w-full rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Create account</Button>
      </div>
      </div>
      </Tab>
      </Tabs>
      </CardBody>
      </Card>
      </section>
          );

  <section>
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardHeader className="p-4 flex items-center justify-between">
      <h3 className="text-[var(--color-text)] text-base font-semibold">Popular Services</h3>
      <Link to="/request-appointment">
      <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Request now</Button>
      </Link>
      </CardHeader>
      <CardBody className="p-4">
      <div className="flex flex-wrap gap-3">
      {services.map((s) => (
      <Chip
      key={s}
      onClick={() => setSelected(s)}
      className={`rounded-full px-4 py-2 cursor-pointer ${selected === s ? 'bg-[var(--color-primary)] text-[var(--color-text)]' : 'bg-[var(--color-background)] text-[var(--color-text)] border border-[var(--color-border)]'}`}
      variant={selected === s ? 'solid' : 'flat'}
      >
      {s}
      </Chip>
      ))}
      </div>
      </CardBody>
      </Card>
      </section>
      </div>
    </div>
  );
}
