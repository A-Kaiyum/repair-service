import React, { useState } from "react";
import { Laptop, Monitor, Printer, Wrench, ShieldCheck, BadgeCheck, Clock, Ticket, ShoppingCart, ChevronRight, MapPin, Phone, Mail, Settings2, CreditCard, Truck, Search, Zap, Wifi, Usb, BatteryCharging, Keyboard, ScreenShare, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectContent, SelectValue, SelectItem } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const DEVICE_TYPES = [
  { key: "laptop", label: "Laptop", icon: Laptop },
  { key: "desktop", label: "Desktop", icon: Settings2 },
  { key: "printer", label: "Printer", icon: Printer },
  { key: "monitor", label: "Monitor", icon: Monitor },
];

const BRANDS = ["Apple", "HP", "Dell", "ASUS", "Lenovo", "Acer", "MSI", "Samsung"];

const PRICE_TABLE = [
  { service: "Laptop Screen Replacement", range: "$95-$280", eta: "2-48 hrs" },
  { service: "Laptop Keyboard Replacement", range: "$40-$120", eta: "2-24 hrs" },
  { service: "Battery Replacement", range: "$50-$150", eta: "1-24 hrs" },
  { service: "Adapter Replacement", range: "$20-$60", eta: "In stock / 1 hr" },
  { service: "USB/HDMI/Power Port Repair", range: "$40-$140", eta: "4-48 hrs" },
  { service: "Wi-Fi/Bluetooth Troubleshooting", range: "$30-$90", eta: "1-6 hrs" },
  { service: "Printer Paper Feed / Rollers", range: "$35-$120", eta: "2-24 hrs" },
  { service: "Monitor Power/Backlight Fix", range: "$70-$180", eta: "4-72 hrs" },
];

const PARTS = [
  { id: 1, name: "Laptop Battery", fits: "Lenovo, Dell (select models)", price: 79 },
  { id: 2, name: "65W Adapter", fits: "HP, Dell, Acer", price: 29 },
  { id: 3, name: "Backlit Keyboard", fits: "ASUS VivoBook", price: 59 },
];

const TRUST_POINTS = [
  { icon: ShieldCheck, title: "L3 Certified Experts", desc: "Complex board-level repairs handled in-house." },
  { icon: BadgeCheck, title: "Genuine/Grade-A Parts", desc: "High quality parts with warranty." },
  { icon: Clock, title: "Fast Turnaround", desc: "Same-day options on common fixes." },
  { icon: Truck, title: "Pickup & Delivery", desc: "Doorstep convenience in service areas." },
];

const ISSUES = [
  { key: "screen", label: "Display", icon: ScreenShare },
  { key: "keyboard", label: "Keyboard", icon: Keyboard },
  { key: "battery", label: "Battery", icon: BatteryCharging },
  { key: "adapter", label: "Adapter", icon: Zap },
  { key: "ports", label: "Ports", icon: Usb },
  { key: "wifi", label: "Wi-Fi / Bluetooth", icon: Wifi },
];

function SectionHeader({ eyebrow, title, desc }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{eyebrow}</div>}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight">{title}</h2>
      {desc && <p className="mt-3 text-muted-foreground">{desc}</p>}
    </div>
  );
}

function BrandPill({ name }) {
  return <Badge variant="secondary" className="px-3 py-1 rounded-full">{name}</Badge>;
}

function BookingForm() {
  const [device, setDevice] = useState("laptop");
  const [brand, setBrand] = useState("Apple");
  const [model, setModel] = useState("");
  const [issues, setIssues] = useState([]);
  const [note, setNote] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [time, setTime] = useState("");

  function toggleIssue(k) {
    setIssues((prev) => (prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]));
  }

  function submit() {
    const fakeTicket = Math.random().toString(36).slice(2, 8).toUpperCase();
    alert(`Ticket created: #${fakeTicket}\nWe'll email/SMS your confirmation.`);
  }

  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle>Book Service</CardTitle>
        <CardDescription>Free diagnostics. You approve before we start.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <Label>Device</Label>
              <Select value={device} onValueChange={setDevice}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {DEVICE_TYPES.map((d) => (
                    <SelectItem key={d.key} value={d.key}>{d.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Brand</Label>
              <Select value={brand} onValueChange={setBrand}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {BRANDS.map((b) => (
                    <SelectItem key={b} value={b}>{b}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="model">Model</Label>
              <Input id="model" placeholder="e.g., MacBook Pro 14 2021" value={model} onChange={(e) => setModel(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="time">Preferred Time</Label>
              <Input id="time" type="datetime-local" value={time} onChange={(e) => setTime(e.target.value)} className="mt-1" />
            </div>
          </div>

          <div>
            <Label>Problem Category</Label>
            <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2">
              {ISSUES.map((it) => {
                const IssueIcon = it.icon;
                return (
                  <button
                    type="button"
                    key={it.key}
                    onClick={() => toggleIssue(it.key)}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-sm transition ${issues.includes(it.key) ? "border-primary ring-2 ring-primary/20" : "hover:border-foreground/30"}`}
                  >
                    <IssueIcon className="h-4 w-4" /> {it.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <Label htmlFor="note">Describe the issue (optional)</Label>
            <Textarea id="note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Any symptoms, spills, drops, passwords, etc." className="mt-1" />
          </div>

          <div className="grid sm:grid-cols-3 gap-3">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1" />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1" />
            </div>
          </div>

          <div className="flex items-center justify-between mt-1">
            <div className="text-xs text-muted-foreground">By booking you agree to receive updates via SMS/Email.</div>
            <Button onClick={submit}>Create Ticket</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function TrackForm() {
  const [id, setId] = useState("");
  function submit() {
    if (!id) return;
    alert(`Tracking ticket #${id}\nExample timeline: Received -> Diagnosing -> Awaiting approval...`);
  }
  return (
    <Card className="shadow-sm">
      <CardHeader>
        <CardTitle>Track Repair</CardTitle>
        <CardDescription>Enter your Ticket ID to see live status & notes.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row gap-2">
          <Input placeholder="Enter Ticket ID" value={id} onChange={(e) => setId(e.target.value.toUpperCase())} />
          <Button onClick={submit}>Track</Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default function HomePage() {
  const [navOpen, setNavOpen] = useState(false);

  const ServiceCard = ({ icon: Icon, title, items }) => (
    <Card className="hover:shadow-md transition border-muted">
      <CardHeader className="space-y-1">
        <div className="flex items-center gap-2">
          <div className="rounded-2xl p-2 border"><Icon className="h-5 w-5" /></div>
          <CardTitle className="text-lg">{title}</CardTitle>
        </div>
        <CardDescription>Most common fixes we perform</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="grid gap-2 text-sm">
          {items.map((it) => (
            <li key={it} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> {it}</li>
          ))}
        </ul>
        <Button variant="ghost" className="mt-3">View Services <ChevronRight className="ml-1 h-4 w-4" /></Button>
      </CardContent>
    </Card>
  );

  return (
    <main className="font-sans">
      <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Wrench className="h-6 w-6" />
            <span className="font-bold tracking-tight">ProTech Repairs</span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#services" className="hover:underline">Services</a>
            <a href="#pricing" className="hover:underline">Pricing</a>
            <a href="#book" className="hover:underline">Book</a>
            <a href="#track" className="hover:underline">Track</a>
            <a href="#store" className="hover:underline">Parts Store</a>
            <a href="#about" className="hover:underline">About</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>

          <div className="flex items-center gap-2">
            <Button className="hidden sm:inline-flex">Book Service</Button>
            <Button variant="outline" className="hidden sm:inline-flex"><ShoppingCart className="h-4 w-4" /></Button>
            <Button variant="ghost" className="md:hidden" onClick={() => setNavOpen((s) => !s)}>
              <Settings2 className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {navOpen && (
          <div className="md:hidden border-t">
            <div className="mx-auto max-w-7xl px-4 py-3 grid gap-2">
              {[["Services", "#services"], ["Pricing", "#pricing"], ["Book", "#book"], ["Track", "#track"], ["Parts Store", "#store"], ["About", "#about"], ["Contact", "#contact"]].map(([label, href]) => (
                <a key={label} href={href} className="py-2">{label}</a>
              ))}
            </div>
          </div>
        )}
      </header>

      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:py-20 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Fast, Expert Repair for Laptops, Desktops, Printers & Monitors
            </h1>
            <p className="mt-4 text-muted-foreground max-w-xl">
              Apple, HP, Dell, ASUS, Lenovo, Acer & more. Book online—track status live.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild><a href="#book">Book Service</a></Button>
              <Button variant="outline" asChild><a href="#pricing">Get Price Idea</a></Button>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {BRANDS.slice(0, 6).map((b) => (<BrandPill key={b} name={b} />))}
            </div>
            <div className="mt-4 text-xs text-muted-foreground flex items-center gap-2">
              <ShieldCheck className="h-4 w-4" /> L3 experts · Genuine parts · Warranty on repairs
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {DEVICE_TYPES.map((d) => {
              const DeviceIcon = d.icon;
              return (
                <a key={d.key} href="#services" className="group rounded-2xl border p-5 hover:shadow-md transition flex flex-col items-start gap-4">
                  <div className="rounded-2xl p-3 border">
                    <DeviceIcon className="h-6 w-6" />
                  </div>
                  <div className="font-semibold">{d.label}</div>
                  <div className="text-xs text-muted-foreground">Diagnostics, repair & upgrades</div>
                  <span className="mt-auto inline-flex items-center text-sm">Explore <ChevronRight className="h-4 w-4" /></span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader eyebrow="How it works" title="Book online and track every step" />
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Ticket, title: "Book & get Ticket ID", desc: "Simple form, instant confirmation" },
              { icon: Search, title: "Diagnostics & estimate", desc: "Approve before we start" },
              { icon: Wrench, title: "Repair by L3 experts", desc: "Genuine/Grade-A parts" },
              { icon: CreditCard, title: "Pickup, pay & smile", desc: "Doorstep options available" }
            ].map((s, i) => {
              const StepIcon = s.icon;
              return (
                <Card key={i}>
                  <CardHeader>
                    <div className="flex items-center gap-2"><StepIcon className="h-5 w-5" /><CardTitle className="text-base">{s.title}</CardTitle></div>
                    <CardDescription>{s.desc}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section id="services" className="py-14">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader eyebrow="Services" title="Repairs for every device" desc="From screen and keyboard to ports and connectivity—done right, fast." />
          <div className="mt-8 grid md:grid-cols-2 gap-4">
            <ServiceCard icon={Laptop} title="Laptop Repair" items={["Display screen change", "Keyboard replacement", "Battery & adapter", "Ports (USB/HDMI/Power)", "Wi-Fi & Bluetooth", "Thermal service & cleaning"]} />
            <ServiceCard icon={Settings2} title="Desktop Repair" items={["Diagnostics", "PSU/Motherboard", "Storage/Memory upgrades", "OS & driver issues"]} />
            <ServiceCard icon={Printer} title="Printer Repair" items={["Paper jam / rollers", "Connectivity", "Cartridge issues", "Calibration"]} />
            <ServiceCard icon={Monitor} title="Monitor Repair" items={["No power", "Flicker", "Color / backlight", "Inputs / signal"]} />
          </div>
        </div>
      </section>

      <section className="py-10 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-wrap items-center gap-2 justify-center">
            {BRANDS.map((b) => (
              <span key={b} className="text-sm sm:text-base px-3 py-1 rounded-full border bg-background">{b}</span>
            ))}
            <span className="text-sm sm:text-base px-3 py-1 rounded-full border bg-background">and more</span>
          </div>
        </div>
      </section>

      <section id="pricing" className="py-14">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader eyebrow="Price ideas" title="Transparent ranges before you book" desc="Final cost confirmed after diagnostics; varies by brand/model & parts availability." />
          <div className="mt-8 overflow-hidden rounded-2xl border">
            <table className="w-full text-sm">
              <thead className="bg-muted/50">
                <tr>
                  <th className="text-left p-3">Service</th>
                  <th className="text-left p-3">Typical Range</th>
                  <th className="text-left p-3">ETA</th>
                </tr>
              </thead>
              <tbody>
                {PRICE_TABLE.map((row) => (
                  <tr key={row.service} className="border-t">
                    <td className="p-3">{row.service}</td>
                    <td className="p-3">{row.range}</td>
                    <td className="p-3">{row.eta}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="book" className="py-14 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader title="Book a service or track your repair" />
          <div className="mt-8 grid lg:grid-cols-2 gap-6">
            <BookingForm />
            <div id="track">
              <TrackForm />
              <Card className="mt-4">
                <CardHeader>
                  <CardTitle className="text-base">Status timeline</CardTitle>
                  <CardDescription>Typical steps you'll see while tracking</CardDescription>
                </CardHeader>
                <CardContent>
                  <ol className="grid gap-3 text-sm">
                    {["Received", "Diagnosing", "Awaiting approval", "In progress", "Quality check", "Ready", "Delivered"].map((s, i) => (
                      <li key={s} className="flex items-center gap-2">
                        <span className="grid h-6 w-6 place-items-center rounded-full border text-xs">{i + 1}</span> {s}
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section id="store" className="py-14">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader eyebrow="Parts store" title="Batteries, adapters, keyboards & more" desc="Guaranteed compatibility or easy returns." />
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PARTS.map((p) => (
              <Card key={p.id}>
                <CardHeader>
                  <CardTitle className="text-base">{p.name}</CardTitle>
                  <CardDescription>Fits: {p.fits}</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-between">
                  <div className="font-semibold">${p.price}</div>
                  <Button variant="outline"><ShoppingCart className="h-4 w-4 mr-1" /> Add</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="py-14 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader title="Why choose us" />
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TRUST_POINTS.map((tp) => {
              const TrustIcon = tp.icon;
              return (
                <Card key={tp.title}>
                  <CardHeader>
                    <div className="flex items-center gap-2"><TrustIcon className="h-5 w-5" /><CardTitle className="text-base">{tp.title}</CardTitle></div>
                    <CardDescription>{tp.desc}</CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>

          <div className="mt-10 grid lg:grid-cols-3 gap-4">
            {["Brilliant same-day screen fix. Live tracking was super helpful.", "Battery swap done in 2 hours and they returned my laptop at home.", "Honest estimate, no surprises. Will use again."].map((q, i) => (
              <Card key={i}>
                <CardContent className="pt-6 text-sm italic">&ldquo;{q}&rdquo;</CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-14">
        <div className="mx-auto max-w-7xl px-4">
          <SectionHeader title="Visit us or get in touch" />
          <div className="mt-8 grid md:grid-cols-3 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2"><MapPin className="h-4 w-4" /> Address</CardTitle>
                <CardDescription>123 Service Street, Tech District</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2"><Phone className="h-4 w-4" /> Phone</CardTitle>
                <CardDescription>+1 (555) 123-4567</CardDescription>
              </CardHeader>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2"><Mail className="h-4 w-4" /> Email</CardTitle>
                <CardDescription>support@protechrepairs.example</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-8 grid md:grid-cols-3 gap-6 text-sm">
          <div>
            <div className="flex items-center gap-2 font-semibold"><Wrench className="h-4 w-4" /> ProTech Repairs</div>
            <p className="mt-2 text-muted-foreground">Expert repairs with transparent pricing and live tracking.</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-2">
              <div className="font-semibold">Company</div>
              <a href="#about" className="hover:underline">About</a>
              <a href="#services" className="hover:underline">Services</a>
              <a href="#pricing" className="hover:underline">Pricing</a>
            </div>
            <div className="grid gap-2">
              <div className="font-semibold">Support</div>
              <a href="#book" className="hover:underline">Book</a>
              <a href="#track" className="hover:underline">Track</a>
              <a href="#contact" className="hover:underline">Contact</a>
            </div>
          </div>
          <div className="text-muted-foreground">
            <div>&copy; {new Date().getFullYear()} ProTech Repairs. All rights reserved.</div>
            <div className="mt-2 text-xs">ESD-safe lab · Warranty on parts & labor · GDPR compliant</div>
          </div>
        </div>
      </footer>
    </main>
  );
}