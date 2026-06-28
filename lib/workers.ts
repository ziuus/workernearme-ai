import { Worker } from "../types/worker";

export const MOCK_WORKERS: Worker[] = [
  {
    id: "w1",
    name: "Ramesh K.",
    category: "Farm Worker",
    skills: ["Coconut climbing", "Land clearing", "Weeding", "Basic farming"],
    location: "Kuttiady",
    distanceKm: 2.4,
    availability: "Mornings, Weekdays",
    rating: 4.5,
    expectedRate: "₹600-800/day",
    phoneMasked: "+91 98765-XX123",
    verificationStatus: "Demo Verified",
  },
  {
    id: "w2",
    name: "Suresh M.",
    category: "Electrician",
    skills: ["Wiring", "Fan repair", "Switch installation", "Circuit troubleshooting"],
    location: "Vadakara",
    distanceKm: 8.1,
    availability: "Full day, any day",
    rating: 4.8,
    expectedRate: "₹800-1200/day",
    phoneMasked: "+91 98765-XX456",
    verificationStatus: "Demo Verified",
  },
  {
    id: "w3",
    name: "Vijayan P.",
    category: "Land Cleaning",
    skills: ["Land clearing", "Bush cutting", "JCB assist", "Waste removal"],
    location: "Kuttiady",
    distanceKm: 3.2,
    availability: "Weekdays, Full day",
    rating: 4.3,
    expectedRate: "₹700-900/day",
    phoneMasked: "+91 98765-XX789",
    verificationStatus: "Demo Verified",
  },
  {
    id: "w4",
    name: "Sajeev T.",
    category: "Hotel Helper",
    skills: ["Kitchen assistance", "Cleaning", "Serving", "Event setup"],
    location: "Kozhikode",
    distanceKm: 18.5,
    availability: "Evenings, Weekends",
    rating: 4.2,
    expectedRate: "₹500-700/day",
    phoneMasked: "+91 98765-XX234",
    verificationStatus: "Pending Verification",
  },
  {
    id: "w5",
    name: "Raju K.",
    category: "Plumber",
    skills: ["Pipe repair", "Tap installation", "Drain cleaning", "Leak fixing"],
    location: "Perambra",
    distanceKm: 12.3,
    availability: "Full day, any day",
    rating: 4.6,
    expectedRate: "₹800-1100/day",
    phoneMasked: "+91 98765-XX567",
    verificationStatus: "Demo Verified",
  },
  {
    id: "w6",
    name: "Shihab P.",
    category: "Construction Helper",
    skills: ["Mason assist", "Cement mixing", "Material carrying", "Demolition"],
    location: "Thottilpalam",
    distanceKm: 6.7,
    availability: "Weekdays, Full day",
    rating: 4.1,
    expectedRate: "₹600-800/day",
    phoneMasked: "+91 98765-XX890",
    verificationStatus: "Pending Verification",
  },
  {
    id: "w7",
    name: "Babu M.",
    category: "Painter",
    skills: ["Wall painting", "Whitewash", "Putty work", "Color mixing"],
    location: "Nadapuram",
    distanceKm: 9.8,
    availability: "Mornings, Weekdays",
    rating: 4.4,
    expectedRate: "₹700-1000/day",
    phoneMasked: "+91 98765-XX111",
    verificationStatus: "Demo Verified",
  },
  {
    id: "w8",
    name: "Jose K.",
    category: "Carpenter",
    skills: ["Furniture repair", "Door fitting", "Shelf installation", "Basic woodwork"],
    location: "Koyilandy",
    distanceKm: 15.2,
    availability: "Full day, any day",
    rating: 4.7,
    expectedRate: "₹900-1300/day",
    phoneMasked: "+91 98765-XX222",
    verificationStatus: "Demo Verified",
  },
  {
    id: "w9",
    name: "Praveen K.",
    category: "Loading/Unloading",
    skills: ["Heavy lifting", "Truck loading", "Warehouse stacking", "Inventory assist"],
    location: "Vadakara",
    distanceKm: 5.3,
    availability: "Mornings, Evenings",
    rating: 4.0,
    expectedRate: "₹500-700/day",
    phoneMasked: "+91 98765-XX333",
    verificationStatus: "Pending Verification",
  },
  {
    id: "w10",
    name: "Ashraf K.",
    category: "Farm Worker",
    skills: ["Coconut climbing", "Land clearing", "Harvesting", "Spraying"],
    location: "Perambra",
    distanceKm: 11.7,
    availability: "Mornings, Weekdays",
    rating: 4.4,
    expectedRate: "₹600-800/day",
    phoneMasked: "+91 98765-XX444",
    verificationStatus: "Demo Verified",
  },
  {
    id: "w11",
    name: "Manoj K.",
    category: "Electrician",
    skills: ["House wiring", "Light installation", "AC assist", "Generator repair"],
    location: "Koyilandy",
    distanceKm: 14.0,
    availability: "Full day, any day",
    rating: 4.3,
    expectedRate: "₹800-1200/day",
    phoneMasked: "+91 98765-XX555",
    verificationStatus: "Pending Verification",
  },
  {
    id: "w12",
    name: "Deepu P.",
    category: "Hotel Helper",
    skills: ["Serving", "Kitchen prep", "Cleaning", "Buffet setup"],
    location: "Nadapuram",
    distanceKm: 8.9,
    availability: "Weekends, Evenings",
    rating: 4.0,
    expectedRate: "₹500-700/day",
    phoneMasked: "+91 98765-XX666",
    verificationStatus: "Pending Verification",
  },
];

export function findMatchingWorkers(
  category: string,
  skills: string[],
  location: string,
): Worker[] {
  const categoryKeywords = category.toLowerCase().split(/[\s/&,]+/);
  const skillLower = skills.map((s) => s.toLowerCase());

  const scored = MOCK_WORKERS.map((worker) => {
    let score = 0;

    // Category match (highest weight)
    const workerCatLower = worker.category.toLowerCase();
    for (const kw of categoryKeywords) {
      if (workerCatLower.includes(kw)) {
        score += 10;
      }
    }
    for (const sk of skillLower) {
      if (workerCatLower.includes(sk)) {
        score += 5;
      }
    }

    // Skill overlap
    const workerSkillsLower = worker.skills.map((s) => s.toLowerCase());
    for (const ws of workerSkillsLower) {
      for (const sk of skillLower) {
        if (ws.includes(sk) || sk.includes(ws)) {
          score += 3;
        }
      }
    }

    // Location relevance - closer is better
    const locationLower = location.toLowerCase();
    const workerLocLower = worker.location.toLowerCase();
    if (workerLocLower.includes(locationLower) || locationLower.includes(workerLocLower)) {
      score += 5;
    }
    if (worker.distanceKm < 5) score += 3;
    else if (worker.distanceKm < 10) score += 2;
    else if (worker.distanceKm < 20) score += 1;

    // Verification bonus
    if (worker.verificationStatus === "Demo Verified") score += 2;

    return { worker, score };
  });

  const sorted = scored.sort((a, b) => b.score - a.score);
  return sorted.slice(0, 3).map((s) => s.worker);
}

export function generateMatchReason(worker: Worker, category: string, skills: string[], location: string): string {
  const parts: string[] = [];

  const catMatch = worker.category.toLowerCase().includes(category.toLowerCase());
  if (catMatch) {
    parts.push(`Category match: ${worker.category}`);
  }

  const matchingSkills = skills.filter((s) =>
    worker.skills.some((ws) => ws.toLowerCase().includes(s.toLowerCase()))
  );
  if (matchingSkills.length > 0) {
    parts.push(`${matchingSkills.length} skill${matchingSkills.length > 1 ? "s" : ""} match`);
  }

  const locationLower = location.toLowerCase();
  const workerLocLower = worker.location.toLowerCase();
  if (workerLocLower.includes(locationLower) || locationLower.includes(workerLocLower)) {
    parts.push(`Same area (${worker.distanceKm} km away)`);
  } else {
    parts.push(`${worker.distanceKm} km from your area`);
  }

  return parts.join(" · ");
}
