/**
 * All editable site content lives here.
 * Items marked PLACEHOLDER must be replaced with real details before launch.
 */

export const site = {
  name: "PDI Pro",
  city: "Hyderabad",
  // PLACEHOLDER: WhatsApp number with country code, digits only.
  whatsapp: "919000000000",
  // PLACEHOLDER: display phone + email.
  phoneDisplay: "+91 90000 00000",
  email: "hello@pdipro.in",
  areas: ["Gachibowli", "Kondapur", "Madhapur", "Banjara Hills", "Kukatpally", "LB Nagar", "Secunderabad", "Uppal"],
  social: { instagram: "#", linkedin: "#", youtube: "#" },
};

export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const defaultWaMessage = `Hi PDI Pro, I'd like to book a pre-delivery inspection in ${site.city}.`;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/sample-report", label: "Sample report" },
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// PLACEHOLDER: real working hours.
export const hours = "Every day, 8 am to 8 pm";

// PLACEHOLDER figures from the design: replace with real numbers.
export const stats = [
  { icon: "user", value: "1000+", label: "Cars Inspected" },
  { icon: "shield", value: "98%", label: "Issues Detected Early" },
  { icon: "building", value: "100%", label: "Client Satisfaction" },
] as const;

export const steps = [
  { title: "Book Your PDI", text: "Schedule online or via call." },
  { title: "We Inspect", text: "Our experts perform a detailed 150+ point check." },
  { title: "Get a Report", text: "Receive a comprehensive report with photos." },
  { title: "Drive Confidently", text: "Take delivery only when you're 100% sure." },
];

export const services = [
  {
    img: "/assets/part-engine.png",
    title: "Mechanical Check",
    text: "Engine, transmission, fluids, belts and mounts.",
    checks: ["Oil, coolant & brake fluid levels", "Leaks at gaskets & hoses", "Belts, mounts & idle quality", "Gear shifts & clutch bite"],
  },
  {
    img: "/assets/part-battery.png",
    title: "Electrical & Electronics",
    text: "OBD scan, battery, wiring, sensors, infotainment.",
    checks: ["OBD scan for stored codes", "Battery date & health", "Every light, sensor & camera", "Infotainment, USB & speakers"],
  },
  {
    img: "/assets/part-door.png",
    title: "Exterior Inspection",
    text: "Paint depth, panel gaps, glass and seals.",
    checks: ["Paint thickness, every panel", "Panel gaps & repaint signs", "Glass date codes & chips", "Door seals & rubber beading"],
  },
  {
    img: "/assets/part-seat.png",
    title: "Interior Inspection",
    text: "Seats, trims, AC, controls and every switch.",
    checks: ["Seat stitching & adjusters", "AC cooling & blower speeds", "Roof liner & trim fit", "Every switch & window"],
  },
  {
    img: "/assets/part-brake.png",
    title: "Safety & Compliance",
    text: "Brakes, tyres, lights, airbags and belts.",
    checks: ["Brake pads & disc surface", "DOT date on all 5 tyres", "Airbag & ABS warnings", "Seat belts & child locks"],
  },
];

/** Scrolls past in the "150+" band: a sample of the real checklist. */
export const checkpointTicker = [
  "Paint thickness",
  "OBD fault codes",
  "Tyre DOT date",
  "Panel gaps",
  "Battery date",
  "VIN & odometer",
  "AC cooling",
  "Brake pads",
  "Glass codes",
  "Wheel alignment",
  "Airbag light",
  "Underbody rust",
  "Door seals",
  "Fluid levels",
  "Infotainment",
  "Spare & toolkit",
];

export type PartKey = "interior" | "electronics" | "body" | "engine" | "brakes" | "tyres";

/** Hotspot anchors are % of the model car photo (report-car.jpg). `side` is where the label sits. */
export const parts: Record<PartKey, { label: string; icon: string; x: number; y: number; side: "l" | "r"; checks: string[] }> = {
  interior: { label: "Interior", icon: "seat", x: 48, y: 20, side: "r", checks: ["Seats, trims & roof liner", "AC cooling & blower speeds", "Infotainment, speakers & USB"] },
  electronics: { label: "Electronics", icon: "chip", x: 34, y: 27, side: "l", checks: ["OBD scan for fault codes", "Battery health & date", "Lights, sensors & cameras"] },
  body: { label: "Body & Paint", icon: "car", x: 21, y: 46, side: "l", checks: ["Paint thickness on every panel", "Panel gaps & repaint signs", "Glass, mirrors & seals"] },
  engine: { label: "Engine", icon: "engine", x: 72, y: 34, side: "r", checks: ["Oil, coolant & brake fluid", "Leaks at gaskets & hoses", "Belts, mounts & idle quality"] },
  brakes: { label: "Brakes", icon: "brake", x: 48, y: 71, side: "r", checks: ["Pad thickness & disc surface", "Handbrake hold", "ABS warning on start-up"] },
  tyres: { label: "Tyres", icon: "tyre", x: 12, y: 68, side: "l", checks: ["DOT date on all 5 tyres", "Tread, pressure & sidewalls", "Alloy scratches & wheel nuts"] },
};

export const features = [
  { icon: "badge", title: "Certified Experts", text: "Experienced automotive inspectors" },
  { icon: "scan", title: "Advanced Tools", text: "Industry-grade diagnostic equipment" },
  { icon: "report", title: "Detailed Reports", text: "Photo & video evidence" },
  { icon: "camera", title: "Unbiased Inspection", text: "We work for you, not the dealer" },
];

// PLACEHOLDER reviews from the design: replace with real customer reviews before launch.
export const reviews = [
  { quote: "Found multiple issues that the dealer missed. Really saved me from future problems!", name: "Rohit S.", city: "Hyderabad", car: "Hyundai Creta", find: "Stored OBD code" },
  { quote: "Very professional and detailed report. Highly recommended!", name: "Ananya K.", city: "Hyderabad", car: "Tata Nexon EV", find: "Tyres 11 months old" },
  { quote: "The 3D inspection report made it so easy to understand.", name: "Vikram M.", city: "Hyderabad", car: "Mahindra XUV700", find: "Panel gap, tailgate" },
  { quote: "They checked the paint on every panel and caught a repainted bumper. Dealer fixed it before delivery.", name: "Sneha R.", city: "Hyderabad", car: "Kia Seltos", find: "Repainted bumper" },
  { quote: "Booked on WhatsApp in the morning, inspector was at the showroom by noon.", name: "Arjun P.", city: "Hyderabad", car: "Maruti Grand Vitara", find: "All clear" },
];

export const plans = [
  {
    name: "Essential",
    price: 999,
    blurb: "The basics, covered.",
    features: ["80-point visual check", "Tyre date & tread check", "Odometer & VIN match", "Digital report on WhatsApp"],
    featured: false,
  },
  {
    name: "Complete",
    price: 1499,
    blurb: "What most buyers choose.",
    features: ["Full 150+ point inspection", "OBD scan for fault codes", "Paint thickness on every panel", "Photo report in 2 hours", "Call with the inspector"],
    featured: true,
  },
  {
    name: "Premium",
    price: 2499,
    blurb: "For high-value cars.",
    features: ["Everything in Complete", "Video walk-round report", "Inspector stays for delivery", "Help raising issues with the dealer"],
    featured: false,
  },
];

export const faqs = [
  {
    q: "Will the dealer allow an inspection?",
    a: "Yes. It's your car and you're entitled to inspect it before signing the delivery note. We'll send you a short message to forward to your sales advisor.",
  },
  { q: "How long does the inspection take?", a: "60 to 90 minutes at the dealership. Your photo report reaches you on WhatsApp within about two hours." },
  {
    q: "What happens if you find a problem?",
    a: "Every issue is photographed and graded. Ask the dealer to fix it, replace the part, or offer a different car, before you sign.",
  },
  { q: "Which brands do you cover?", a: `All passenger car brands, petrol, diesel, CNG and EV, at any dealership across ${site.city}.` },
  { q: "Are you connected to any dealer?", a: "No. We don't sell cars or take referral fees. We're paid only by you." },
];
