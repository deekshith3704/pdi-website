/** Guides / blog. Add a guide by adding an entry here; the list and article pages pick it up. */

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "tip"; text: string };

export type Guide = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  minutes: number;
  icon: string;
  /** Optional cover photo (1536 x 1024). Guides without one show their icon. */
  cover?: string;
  body: Block[];
};

export const guides: Guide[] = [
  {
    slug: "new-car-delivery-checklist",
    title: "The new car delivery checklist: what to check before you sign",
    summary: "Documents, identity, paint, tyres, electrics and accessories. A step-by-step list for delivery day.",
    category: "Checklist",
    minutes: 6,
    icon: "report",
    cover: "/assets/guide-checklist.jpg",
    body: [
      { type: "p", text: "Delivery day is exciting, and that is exactly when details get missed. Once you sign the delivery note, anything wrong with the car is much harder to get fixed. Work through this list first, in good light, before any paperwork." },
      { type: "h2", text: "1. Documents and identity" },
      {
        type: "ul",
        items: [
          "Check the VIN (chassis number) on the car matches the invoice, insurance and Form 21/22.",
          "Check the engine number matches too.",
          "Look at the manufacturing month on the VIN plate. A car built many months ago has spent a long time in storage.",
          "Make sure you get the invoice, insurance copy, warranty booklet, owner's manual, and both keys.",
        ],
      },
      { type: "h2", text: "2. Odometer" },
      { type: "p", text: "A new car normally shows a small number of kilometres from transport and the dealer's own checks. A much higher reading can mean it was used as a demo or test-drive car. Ask if anything looks unusual." },
      { type: "h2", text: "3. Paint and body" },
      {
        type: "ul",
        items: [
          "Walk around the car outdoors or under bright light. Showroom spotlights hide a lot.",
          "Look along each panel at a low angle for dents, ripples and swirl marks.",
          "Compare the colour of neighbouring panels. A slight mismatch can mean a repaint.",
          "Check panel gaps are even around doors, bonnet and boot.",
          "Look for overspray on rubber seals, trims and glass edges.",
        ],
      },
      { type: "tip", text: "A paint thickness gauge removes the guesswork: a repainted panel reads much thicker than factory paint. It's one of the main reasons to book a professional inspection." },
      { type: "h2", text: "4. Tyres and wheels" },
      {
        type: "ul",
        items: [
          "Read the DOT date code on all five tyres, including the spare (see our tyre DOT guide).",
          "Check for scrapes on the alloys and cuts on the sidewalls.",
          "Make sure all wheel nuts and the locking-nut key are there.",
        ],
      },
      { type: "h2", text: "5. Inside the car" },
      {
        type: "ul",
        items: [
          "Start the car and make sure no warning lights stay on.",
          "Test the AC on full cold, every window, mirror and seat adjuster.",
          "Try the infotainment, speakers, USB ports, reversing camera and sensors.",
          "Check seats, roof liner and trims for marks or loose fittings.",
        ],
      },
      { type: "h2", text: "6. Accessories and extras" },
      { type: "p", text: "Check every accessory on your booking form is fitted, plus the toolkit, jack, spare wheel and floor mats. If something is pending, get it written on the delivery note." },
      { type: "h2", text: "If you find something" },
      { type: "p", text: "Photograph it, show your sales advisor, and agree in writing how it will be fixed before you sign. Small issues are usually sorted quickly. For anything serious, you can ask for a different car." },
    ],
  },
  {
    slug: "how-to-read-tyre-dot-date",
    title: "How to read the DOT date on your new car's tyres",
    summary: "Four digits on the sidewall tell you exactly when each tyre was made. Here is how to read them, and what is normal for a new car.",
    category: "Tyres",
    minutes: 3,
    icon: "tyre",
    cover: "/assets/guide-tyre.jpg",
    body: [
      { type: "p", text: "Tyres age even when they are not used. Rubber slowly hardens over time, so it's worth knowing how old the tyres on your new car are." },
      { type: "h2", text: "Where to find it" },
      { type: "p", text: "Look on the tyre sidewall for the letters DOT followed by a string of characters. The date is the last four digits, often inside an oval. It may only be printed on one side of the tyre, so check the inner side too." },
      { type: "h2", text: "How to read it" },
      { type: "p", text: "The first two digits are the week, the last two are the year. So 3225 means the 32nd week of 2025 (around early August 2025), and 0526 means the 5th week of 2026." },
      { type: "h2", text: "What is normal on a new car" },
      {
        type: "ul",
        items: [
          "Tyres are fitted at the factory, so they are usually a few weeks to a few months older than the car.",
          "All five tyres (including the spare) should have similar dates.",
          "One tyre much older than the rest can mean it was swapped at some point. Ask why.",
        ],
      },
      { type: "tip", text: "Compare the tyre dates with the car's manufacturing month on the VIN plate. If the tyres are much older than the car, ask the dealer about it before delivery." },
      { type: "h2", text: "Also check" },
      { type: "ul", items: ["Tread depth is even across all tyres.", "No cuts, bulges or scuffs on the sidewalls.", "The spare is the right size and properly inflated."] },
    ],
  },
  {
    slug: "can-the-dealer-refuse-a-pdi",
    title: "Can the dealer refuse a pre-delivery inspection?",
    summary: "Your rights as a buyer, how to ask for an inspection, and what to do if the showroom pushes back.",
    category: "Buying tips",
    minutes: 4,
    icon: "shield",
    body: [
      { type: "p", text: "It's your car and your money. Checking it before you accept delivery is a normal, reasonable request, and most dealers in Hyderabad are used to it." },
      { type: "h2", text: "When to inspect" },
      { type: "p", text: "The best time is after the car has been prepared for delivery but before you pay the balance or sign the delivery note. Once those are done, the dealer has much less reason to act quickly on anything that's found." },
      { type: "h2", text: "How to ask" },
      {
        type: "ol",
        items: [
          "Tell your sales advisor a few days ahead that you'd like the car inspected before delivery.",
          "Ask them to keep the car, both keys and the documents ready.",
          "Agree a time slot, ideally in daylight or in a well-lit delivery bay.",
        ],
      },
      { type: "tip", text: "We send you a short message you can forward to your sales advisor, so the car is ready when our inspector arrives." },
      { type: "h2", text: "If the showroom says no" },
      {
        type: "ul",
        items: [
          "Ask politely for the reason, and ask for it in writing or on WhatsApp.",
          "Offer to do the inspection in their delivery bay, with their staff present.",
          "Escalate to the showroom or general manager. A refusal to let a buyer look at their own car is rare and worth questioning.",
          "Remember you can choose not to accept delivery until you're satisfied.",
        ],
      },
      { type: "p", text: "In our experience, once a dealer knows the inspection is independent and done respectfully, it goes smoothly. Many sales advisors prefer it: problems found before delivery are easier for them to fix too." },
    ],
  },
  {
    slug: "ev-pre-delivery-inspection",
    title: "Buying an EV? What to check at delivery",
    summary: "Battery charge, chargers, cables and software. The extra checks an electric car needs before you sign.",
    category: "Electric cars",
    minutes: 5,
    icon: "bolt",
    cover: "/assets/guide-ev.jpg",
    body: [
      { type: "p", text: "An electric car needs everything a petrol car does at delivery: paint, panels, tyres, interior and documents. On top of that, there are a few EV-specific things worth checking." },
      { type: "h2", text: "Battery and charge" },
      {
        type: "ul",
        items: [
          "Note the state of charge and the estimated range shown on the dashboard.",
          "Where the car or the brand's app shows battery health, check it reads as expected for a new car.",
          "Make sure there are no battery, charging or high-voltage warning messages.",
          "Check the 12 V battery too. EVs still have one, and a weak one can stop the car from starting.",
        ],
      },
      { type: "h2", text: "Charging equipment" },
      {
        type: "ul",
        items: [
          "Confirm the portable charger and any wall-box listed on your booking are included.",
          "Inspect cables and plugs for cuts, bent pins or damage.",
          "Check the charging port flap opens and closes properly and the port is clean.",
          "If possible, plug in and confirm the car starts charging.",
        ],
      },
      { type: "h2", text: "Software and connected features" },
      {
        type: "ul",
        items: [
          "Ask whether the car has the latest software update.",
          "Make sure the brand's app can be linked to your account and the car shows up.",
          "Test the screens, cameras and driver-assist features.",
        ],
      },
      { type: "tip", text: "EVs are heavy and can wear tyres faster, so tyre date and condition matter. Check all four (and the puncture kit, as many EVs have no spare)." },
      { type: "h2", text: "Paperwork" },
      { type: "p", text: "Keep the battery warranty terms with your documents, and check the battery and motor serial numbers where the brand lists them on the paperwork." },
    ],
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
