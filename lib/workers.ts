import type { Worker } from "../types/worker";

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

// An illustrative distance/rating must never turn an unrelated demo profile
// into a relevant trade recommendation. Rank only after finding evidence.
function normalize(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

const CATEGORY_ALIASES = new Map<string, string>([
  ["electrician", "electrical"], ["electrical", "electrical"], ["electrical work", "electrical"],
  ["plumber", "plumbing"], ["plumbing", "plumbing"], ["plumbing work", "plumbing"],
  ["painter", "painting"], ["painting", "painting"], ["painting work", "painting"],
  ["carpenter", "carpentry"], ["carpentry", "carpentry"],
  ["farm worker", "farming"], ["farm", "farming"], ["farming", "farming"],
  ["land cleaning", "land cleaning"], ["land clearing", "land cleaning"],
  ["loading unloading", "loading unloading"], ["loading", "loading unloading"], ["unloading", "loading unloading"],
]);

function canonicalCategory(value: string): string {
  const key = normalize(value);
  return CATEGORY_ALIASES.get(key) ?? key;
}

const GENERIC_SKILLS = new Set([
  "basic physical fitness", "physical fitness", "physical stamina", "outdoor work",
  "safety compliance", "teamwork", "general labor", "general work", "repair", "work", "worker", "helper", "basic",
]);

function includesPhrase(text: string, phrase: string): boolean {
  return !!text && !!phrase && (' ' + text + ' ').includes(' ' + phrase + ' ');
}

function assessMatch(worker: Worker, category: string, skills: string[], location: string) {
  const requestedCategory = canonicalCategory(category);
  const categoryMatch = !!requestedCategory && requestedCategory === canonicalCategory(worker.category);
  const requestedSkills = [...new Set(skills.map(normalize))].filter((s) => s && !GENERIC_SKILLS.has(s));
  const workerSkills = worker.skills.map(normalize).filter((s) => s && !GENERIC_SKILLS.has(s));
  const matchingSkills = requestedSkills.filter((skill) =>
    workerSkills.some((candidate) => includesPhrase(candidate, skill) || includesPhrase(skill, candidate))
  );
  const requestedArea = normalize(location);
  const sameArea = !!requestedArea && requestedArea === normalize(worker.location);
  return { categoryMatch, matchingSkills, sameArea };
}

export function findMatchingWorkers(
  category: string,
  skills: string[],
  location: string,
): Worker[] {
  return MOCK_WORKERS.flatMap((worker) => {
    const match = assessMatch(worker, category, skills, location);
    if (!match.categoryMatch && match.matchingSkills.length === 0) return [];
    const score = (match.categoryMatch ? 10 : 0) + match.matchingSkills.length * 3 +
      (match.sameArea ? 5 : 0) + (worker.verificationStatus === "Demo Verified" ? 2 : 0);
    return [{ worker, score }];
  }).sort((a, b) => b.score - a.score || a.worker.id.localeCompare(b.worker.id))
    .slice(0, 3).map(({ worker }) => worker);
}

export function generateMatchReason(worker: Worker, category: string, skills: string[], location: string): string {
  const match = assessMatch(worker, category, skills, location);
  const parts: string[] = [];
  if (match.categoryMatch) parts.push("Category match: " + worker.category);
  if (match.matchingSkills.length > 0) {
    const n = match.matchingSkills.length;
    parts.push(n + " skill" + (n === 1 ? "" : "s") + " match");
  }
  parts.push(match.sameArea ? "Same area: " + worker.location : "Demo location: " + worker.location);
  return parts.join(" · ");
}
