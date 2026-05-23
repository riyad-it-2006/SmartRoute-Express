import { 
  ParcelDetails, 
  ServiceDetail, 
  WorkflowStep, 
  Feature, 
  PricingPlan, 
  Testimonial, 
  FAQ 
} from './types';

export const MOCK_PARCELS: Record<string, ParcelDetails> = {
  "SR-2026-X": {
    id: "SR-2026-X",
    sender: "Aura Commerce Ltd.",
    recipient: "Dr. Sarah Jenkins",
    origin: "Metro Distribution Hub A, Chicago",
    destination: "Residential Block 12, Chicago North",
    weight: "2.4 kg",
    type: "Fragile Electronics",
    estimatedDelivery: "Today, by 4:00 PM",
    currentStatus: "Out for Delivery",
    steps: [
      {
        status: "Package Picked",
        location: "Sender's Warehouse (Chicago West)",
        time: "May 22, 2026 - 09:30 AM",
        completed: true,
        current: false,
        description: "Parcel collected from merchants hub and inspected."
      },
      {
        status: "Warehouse Sorting",
        location: "SmartRoute Central Sorting Center",
        time: "May 22, 2026 - 02:45 PM",
        completed: true,
        current: false,
        description: "Auto-routed via smart conveyor belts and scanned into regional container."
      },
      {
        status: "In Transit",
        location: "En Route to Regional Hub B",
        time: "May 23, 2026 - 01:15 AM",
        completed: true,
        current: false,
        description: "Truck departed Chicago Hub B with high-priority next-day items."
      },
      {
        status: "Out for Delivery",
        location: "North Side Delivery Van (Rider #810)",
        time: "May 23, 2026 - 08:30 AM",
        completed: true,
        current: true,
        description: "Rider is currently on the optimized delivery route heading to your area."
      },
      {
        status: "Delivered",
        location: "Residential Block 12 Reception",
        time: "Pending",
        completed: false,
        current: false,
        description: "Will be signed for upon secure handover."
      }
    ]
  },
  "SR-829-FAST": {
    id: "SR-829-FAST",
    sender: "Luxe Furnishings Inc.",
    recipient: "Apex Developers HQ",
    origin: "Industrial Park, Houston",
    destination: "Enterprise Towers, Austin",
    weight: "45.0 kg",
    type: "Executive Furniture Pieces",
    estimatedDelivery: "May 24, 2026",
    currentStatus: "In Transit",
    steps: [
      {
        status: "Package Picked",
        location: "Houston Central Port Area",
        time: "May 22, 2026 - 03:00 PM",
        completed: true,
        current: false,
        description: "Assembled onto heavy-cargo pallets and barcode matched."
      },
      {
        status: "Warehouse Sorting",
        location: "Houston SmartRoute Sorting Hub",
        time: "May 23, 2026 - 02:00 AM",
        completed: true,
        current: false,
        description: "Grouped by destination zip code using our automatic size-sorters."
      },
      {
        status: "In Transit",
        location: "Interstate 35 Express Hub",
        time: "May 23, 2026 - 11:45 AM",
        completed: true,
        current: true,
        description: "Secure freight liner en route to our Austin Distribution Hub."
      },
      {
        status: "Out for Delivery",
        location: "Pending Austin Hub Dispatch",
        time: "Scheduled for May 24 - 09:00 AM",
        completed: false,
        current: false,
        description: "To be loaded onto active route vans."
      },
      {
        status: "Delivered",
        location: "Austin Enterprise Towers Delivery Bay",
        time: "Pending",
        completed: false,
        current: false,
        description: "Recipient digital signature required."
      }
    ]
  },
  "SR-404-DELIVERED": {
    id: "SR-404-DELIVERED",
    sender: "BioPharma Group",
    recipient: "St. Jude Clinic",
    origin: "PharmaLab East, Cincinnati",
    destination: "West-End Medical Building",
    weight: "1.2 kg",
    type: "Critical Temperature Cold-Chain Supply",
    estimatedDelivery: "Delivered (May 22, 2:15 PM)",
    currentStatus: "Delivered",
    steps: [
      {
        status: "Package Picked",
        location: "Cincinnati Laboratories",
        time: "May 21, 2026 - 10:00 AM",
        completed: true,
        current: false,
        description: "Securely scanned. Temperature sensor calibrated at -4°C."
      },
      {
        status: "Warehouse Sorting",
        location: "Cold-Chain Depo Alpha",
        time: "May 21, 2026 - 12:30 PM",
        completed: true,
        current: false,
        description: "Placed under thermal insulation container standard active cooling."
      },
      {
        status: "In Transit",
        location: "Transit Route Cargo Express",
        time: "May 21, 2026 - 04:00 PM",
        completed: true,
        current: false,
        description: "Constant monitoring maintained; temperature status within safety bounds."
      },
      {
        status: "Out for Delivery",
        location: "Pharma Courier Unit 3",
        time: "May 22, 2026 - 11:00 AM",
        completed: true,
        current: false,
        description: "Dispatched in local active cold-storage express bike."
      },
      {
        status: "Delivered",
        location: "St. Jude Clinic Medical Reception",
        time: "May 22, 2026 - 02:15 PM",
        completed: true,
        current: true,
        description: "Handed over safely. Temperature certified safe. Signed by Nurse M. Carter."
      }
    ]
  }
};

export const SERVICES: ServiceDetail[] = [
  {
    id: "next-day",
    title: "Next-Day Delivery",
    description: "Dedicated next-day logistics specifically designed to boost eCommerce conversions and repeat buyers scaling your store.",
    detailedDescription: "Empower your eCommerce store with absolute delivery reliability. Our intelligent local network guarantees items picked up up to 9:00 PM are arrived safe on the customer doorstep early next afternoon. Includes flexible delivery retry options.",
    features: ["Late night pickup till 9:00 PM", "99.2% speed SLA consistency", "API integration for Shopify/WooCommerce", "SMS customer notifications"],
    icon: "Truck"
  },
  {
    id: "corp-logistics",
    title: "Corporate Logistics",
    description: "Tailored enterprise logistical flows, schedule-based office shuttles, and critical contract-paper handovers.",
    detailedDescription: "Designed for modern enterprises. We manage everything from daily cross-branch documents to large-scale marketing supplies and office hardware relocations. Each corporate client gets a dedicated logistics consultant.",
    features: ["Dedicated courier dedicated to your account", "Full end-of-month invoicing options", "NDA protected sensitive documents", "Tailored recurring schedules"],
    icon: "Building"
  },
  {
    id: "warehouse-solutions",
    title: "Warehouse Solutions",
    description: "Flexible, secure micro-fulfillment spaces and bulk warehousing tailored for rising stars in retail and builders.",
    detailedDescription: "No warehouse? No problem. Use our secure, temperature-controlled smart centers. We receive your stock, sort it automatically, and pack/ship dynamically upon order placement with native inventory tracking.",
    features: ["Micro-fulfillment units from 10 sqm", "Cold-chain and security bays", "Real-time stock level synchronization", "Pack & Label dispatch service"],
    icon: "Package"
  },
  {
    id: "express-courier",
    title: "Express Courier",
    description: "Hyperlocal bike courier deliveries arriving within 90 minutes across major city limits and corporate lanes.",
    detailedDescription: "For your ultra-urgent requirements. Biomedical samples, original legal contracts, or last-minute wedding dresses delivered in real-time. Full active rider coordinate mapping is visible to both sender and recipient.",
    features: ["90-minute guaranteed local dispatch", "Active rider coordinate live-tracking", "Sealed-tight waterproof bags", "Instant pick-to-drop photo proof"],
    icon: "Zap"
  },
  {
    id: "cash-on-delivery",
    title: "Cash on Delivery",
    description: "Reliable COD options that ease buyer anxiety and automatically unlock new sales demographics for local retail.",
    detailedDescription: "Maximize local reach and buyer trust. We collect accurate payment up-front via cash or instant mobile wallet during handover, with automated daily bank transfer remittals matching your cash flows.",
    features: ["Lowest COD card-swipe rates", "Instant mobile banking payment options", "Daily payment remittals to bank", "Zero-friction buyer returns management"],
    icon: "Coins"
  },
  {
    id: "int-shipping",
    title: "International Shipping",
    description: "Globally integrated border clearing channels, seamless air/ocean freight forwarding, and import tariff handlings.",
    detailedDescription: "Crossing borders made easy. We handle export documentation, clearing customs, tariffs, and duty-paid sorting across 150+ countries via partnerships with leading global carriers.",
    features: ["Duty-Paid (DDP) transparent checkout support", "Global customs brokerage clearance", "Air/Sea freight partnerships", "Universal global tracking API"],
    icon: "Globe"
  }
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: "01",
    title: "Book Shipment",
    description: "Input shipment specifics online or request via ERP API in 10 seconds.",
    icon: "ClipboardCheck"
  },
  {
    number: "02",
    title: "Secure Pickup",
    description: "SmartRoute courier arrives at your location with digital scanners and packaging material.",
    icon: "MapPin"
  },
  {
    number: "03",
    title: "Warehouse Sorting",
    description: "Automated conveyor belts scan RFID badges and route packages to optimal destination tracks.",
    icon: "Boxes"
  },
  {
    number: "04",
    title: "Transit",
    description: "Optimal AI routing directs trucks around traffic, delivering with record energy efficiency.",
    icon: "Navigation"
  },
  {
    number: "05",
    title: "Delivered Securely",
    description: "Recipient signs or receives instant photo proof. State of-the-art success certified.",
    icon: "CheckCircle2"
  }
];

export const FEATURES: Feature[] = [
  {
    id: "fast",
    title: "Lightning Fast Delivery",
    description: "Optimized scheduling algorithms enable packages to navigate local traffic hotspots instantly, arriving faster.",
    icon: "Flame"
  },
  {
    id: "tracking",
    title: "End-to-End Live Tracking",
    description: "High-precision GPS telemetry gives customers granular status reports, down to active rider coordinates.",
    icon: "Compass"
  },
  {
    id: "secure",
    title: "Guaranteed Secure Handling",
    description: "Rest easy with robust, tamper-proof security cases, fully insured shipments, and zero product loss rates.",
    icon: "ShieldAlert"
  },
  {
    id: "support",
    title: "24/7 Human-First Support",
    description: "No robotic walls here. Connect with dedicated local hub specialists in 30 seconds via phone, web, or chat.",
    icon: "Headphones"
  },
  {
    id: "pricing",
    title: "Highly Smart Pricing",
    description: "Save up to 22% compared to standard couriers with dynamically structured rates tailored to your real scale.",
    icon: "TrendingUp"
  },
  {
    id: "route",
    title: "Smart Route Optimization",
    description: "Green-tech routing reduces fuel waste, ensuring carbon-offset shipments with faster regional transit speeds.",
    icon: "Lightbulb"
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Starter Plan",
    price: "$49",
    period: "month",
    description: "Ideal for fresh startups, home businesses, and individuals testing out next-day and local shipping.",
    limits: [
      "Up to 30 packages / mo",
      "Next-Day Local Delivery Only",
      "Standard courier pickup"
    ],
    features: [
      "Basic tracking status reports",
      "Standard client portal",
      "Email & Chat support (9am - 6pm)",
      "Zero-contract subscription"
    ],
    popular: false,
    ctaText: "Get Started Now"
  },
  {
    name: "Business Plan",
    price: "$199",
    period: "month",
    description: "Designed for rapidly scaling eCommerce store owners and local physical retailers with high demands.",
    limits: [
      "Up to 250 packages / mo",
      "Nationwide Air Logistics Hubs",
      "Dedicated, scheduled daily collection"
    ],
    features: [
      "Real-time SMS status reports to clients",
      "Shopify & WooCommerce automated plugins",
      "Priority customer help center access (24/7)",
      "COD collections and instant remittals",
      "Free transit insurance up to $150 per package"
    ],
    popular: true,
    ctaText: "Scale with SmartRoute"
  },
  {
    name: "Enterprise Solutions",
    price: "Custom",
    period: "quote",
    description: "Optimized for large corporate operations, multi-city warehouse centers, and massive freight requirements.",
    limits: [
      "Unlimited packages & freight shipping",
      "Worldwide Air/Ocean forwarding",
      "Custom integrated cargo fleet allocation"
    ],
    features: [
      "Dedicated Enterprise account manager",
      "Custom REST API integrations & webhooks",
      "Shared cold-chain storage and full pick/pack",
      "Tailored Service Level Agreements (SLAs)",
      "Custom monthly invoicing & physical proofing"
    ],
    popular: false,
    ctaText: "Consult Our Experts"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "user-1",
    name: "Julian Rivera",
    role: "Founding Director",
    company: "Aura Outfitters eCommerce",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
    rating: 5,
    review: "Switching to SmartRoute Express increased our customer retention by a massive 15%. Deliveries hit the customer door like clockwork next afternoon, and physical customer complaints on tracking simply vanished."
  },
  {
    id: "user-2",
    name: "Elena Rostova",
    role: "Office Administration Head",
    company: "Vanguard Tech Partners",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150&h=150",
    rating: 5,
    review: "The document-shuttle service they provide across our Chicago offices is incredibly efficient. Our confidential papers are transported in specialized locked boxes, and the riders are deeply professional and always on time."
  },
  {
    id: "user-3",
    name: "Marcus Vance",
    role: "Operations Coordinator",
    company: "FreshFields Artisan Grocer",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150",
    rating: 5,
    review: "We ship fresh gourmet boxes. Temperature management was our biggest headache until we onboarded SmartRoute's active Cold-Chain supply. Safe, cold transit, transparent live telemetry. Recommend highly!"
  }
];

export const FAQS: FAQ[] = [
  {
    question: "How does the Next-Day eCommerce Delivery guarantee operate?",
    answer: "Our riders collect packaged orders directly from your business or warehouse up to 9:00 PM. The packages are automatically organized at our main regional hub overnight, then loaded onto delivery vans early morning to arrive at the buyers doorstep the next afternoon.",
    category: "Services"
  },
  {
    question: "Do you offer COD (Cash on Delivery) support? When is cash remitted?",
    answer: "Yes, we support premium Cash on Delivery. When our couriers deliver the item, the customer can pay safely via cash, credit card tap, or instant mobile scanning. Collected funds are direct-settled and remitted to your nominated business bank account every single afternoon.",
    category: "Billing"
  },
  {
    question: "What items can I ship using the SmartRoute Express courier?",
    answer: "We carry documents, retail orders, fragile items, microelectronics, health products, and warehouse cargo. However, we cannot carry hazardous materials, illegal substances, live animals, or items exceeding airline cargo limits.",
    category: "Safety"
  },
  {
    question: "How does the real-time AI smart-route optimization work?",
    answer: "Our proprietary dispatcher tracks active regional congestion patterns, weather anomalies, and courier density dynamically. It generates real-time vector adjustments sent to the driver's phone console, saving fuel, eliminating standard layout traffic traps, and speeding deliveries up.",
    category: "Technology"
  },
  {
    question: "Can I cancel or dynamically redirect a shipment that is already in transit?",
    answer: "Absolutely. Through your dedicated client portal or active tracking console, you can select 'Dynamic Redirection' to change the destination address or schedule an alternative pickup/handover slot while the rider is actively on the road.",
    category: "Services"
  }
];
