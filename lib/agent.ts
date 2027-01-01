import type { FindWorkerResult, JoinWorkerResult } from "../types/agent";
import { findMatchingWorkers, generateMatchReason } from "./workers";

// ──────────────── Mock fallback: Find Worker ────────────────

function mockFindWorker(input: string): FindWorkerResult {
  const lower = input.toLowerCase();

  const isCleaning = /clean|cleaning|sweep|wash|overgrown|coconut|land|garden|yard|bush|cutting/i.test(lower);
  const isElectrical = /electrician|electrical|wiring|light|fan|switch|power|circuit|plug/i.test(lower);
  const isHelper = /helper|hotel|restaurant|weekend|hospitality|kitchen|waiter|staff|serving/i.test(lower);
  const isLoading = /unload|loading|load|materials|delivery|cargo|heavy|transport|shifting/i.test(lower);
  const isPlumbing = /plumber|plumbing|pipe|tap|drain|leak|faucet|water|sink|bathroom/i.test(lower);
  const isPainting = /paint|painting|wall|color|brush|roller|interior|exterior|whitewash/i.test(lower);
  const isCarpentry = /carpenter|carpentry|wood|furniture|door|shelf|cabinet|repair/i.test(lower);
  const isFarm = /farm|farming|agriculture|plough|harvest|plant|coconut climb|field/i.test(lower);

  let category = "General Labor";
  let jobTitle = "General Worker Needed";
  let urgency: "Low" | "Medium" | "High" = "Medium";
  let skills: string[] = ["Basic physical fitness"];
  let workerCount = "1";
  let duration = "Half day (4 hours)";
  let location = extractLocation(lower) || "your area";

  if (isCleaning || isFarm) {
    category = "Land Cleaning";
    jobTitle = "Land Cleaning Worker";
    skills = ["Land clearing", "Bush cutting", "Physical stamina", "Outdoor work"];
    workerCount = "2";
    duration = "Full day (6-8 hours)";
  } else if (isElectrical) {
    category = "Electrical";
    jobTitle = "Electrician";
    urgency = "High";
    skills = ["House wiring", "Switch installation", "Circuit troubleshooting", "Safety compliance"];
    workerCount = "1";
    duration = "2-4 hours";
  } else if (isHelper) {
    category = "Hotel Helper";
    jobTitle = "Hotel Helper / Support Staff";
    urgency = "High";
    skills = ["Kitchen assistance", "Serving", "Cleaning", "Event setup"];
    workerCount = "1";
    duration = "Full day (8 hours)";
  } else if (isLoading) {
    category = "Loading/Unloading";
    jobTitle = "Loading / Unloading Worker";
    urgency = "High";
    skills = ["Heavy lifting", "Truck loading", "Warehouse stacking", "Teamwork"];
    workerCount = "2";
    duration = "Half day (3-4 hours)";
  } else if (isPlumbing) {
    category = "Plumbing";
    jobTitle = "Plumber";
    urgency = "High";
    skills = ["Pipe repair", "Tap installation", "Drain cleaning", "Leak detection"];
    workerCount = "1";
    duration = "2-3 hours";
  } else if (isPainting) {
    category = "Painting";
    jobTitle = "Painter";
    skills = ["Wall painting", "Putty work", "Color mixing", "Surface prep"];
    workerCount = "1-2";
    duration = "1-2 days";
  } else if (isCarpentry) {
    category = "Carpentry";
    jobTitle = "Carpenter";
    skills = ["Furniture repair", "Door fitting", "Shelf installation", "Basic woodwork"];
    workerCount = "1";
    duration = "Half day (4 hours)";
  }

  if (/tomorrow|today|urgent|asap|immediately/i.test(lower) || isElectrical || isPlumbing) {
    urgency = "High";
  }

  const countMatch = lower.match(/(\d+)\s*(worker|person|helper|people|man|men)/i);
  if (countMatch) workerCount = countMatch[1];

  // Match workers from dataset
  const matched = findMatchingWorkers(category, skills, location);
  const matchedWorkers = matched.map((w) => ({
    ...w,
    matchReason: generateMatchReason(w, category, skills, location),
  }));

  return {
    jobTitle,
    category,
    urgency,
    location,
    locationNeeded: true,
    skillsRequired: skills,
    workerCount,
    estimatedDuration: duration,
    followUpQuestions: generateFollowUps(category),
    safetyChecklist: generateSafety(category),
    generatedWhatsAppMessage: generateWhatsApp(jobTitle, category, urgency, workerCount, duration, skills, location),
    explanationOfReasoning: `${category} job detected. Urgency: ${urgency}. ${location ? `Area: ${location}. ` : ""}${matchedWorkers.length} matching workers found in the demo dataset.`,
    matchedWorkers,
  };
}

// ──────────────── Mock fallback: Join Worker ────────────────

function mockJoinWorker(input: string): JoinWorkerResult {
  const lower = input.toLowerCase();

  const categories: string[] = [];
  const skills: string[] = [];

  if (/coconut climb|climb|tree climb|picking/i.test(lower)) {
    categories.push("Farm Worker");
    skills.push("Coconut climbing", "Picking", "Tree maintenance");
  }
  if (/farm|land|clearing|clean|field|garden|plant|harvest|weed/i.test(lower)) {
    if (!categories.includes("Farm Worker")) categories.push("Farm Worker");
    skills.push("Land clearing", "Farming", "Outdoor work");
  }
  if (/electric|wiring|light|fan|switch|circuit|electrical/i.test(lower)) {
    categories.push("Electrician");
    skills.push("Wiring", "Electrical repair", "Installation");
  }
  if (/plumb|pipe|tap|drain|leak|faucet|water|plumbing/i.test(lower)) {
    categories.push("Plumber");
    skills.push("Pipe repair", "Plumbing", "Leak fixing");
  }
  if (/hotel|restaurant|cater|kitchen|waiter|serve|cooking|helper/i.test(lower)) {
    categories.push("Hotel Helper");
    skills.push("Kitchen assistance", "Serving", "Cleaning");
  }
  if (/paint|painting|wall|color|whitewash|brush|roller/i.test(lower)) {
    categories.push("Painter");
    skills.push("Wall painting", "Painting", "Color mixing");
  }
  if (/carpenter|carpentry|wood|furniture|door|shelf|repair|woodwork/i.test(lower)) {
    categories.push("Carpenter");
    skills.push("Carpentry", "Furniture work", "Woodwork");
  }
  if (/load|unload|heavy|lifting|material|transport|delivery|loading/i.test(lower)) {
    categories.push("Loading/Unloading");
    skills.push("Heavy lifting", "Loading/unloading", "Material handling");
  }
  if (/construction|build|mason|cement|brick|tile|roof|helper/i.test(lower)) {
    categories.push("Construction Helper");
    skills.push("Construction", "Material carrying", "Site work");
  }

  if (categories.length === 0) {
    categories.push("General Labor");
    skills.push("Physical work", "Flexible");
  }

  const uniqueSkills = Array.from(new Set(skills));
  const serviceArea = extractLocation(lower) || "Local area";
  const availability = extractAvailability(lower);
  const nameMatch = input.match(/i am\s+([a-z]+)/i) || input.match(/i'm\s+([a-z]+)/i);
  const workerName = nameMatch ? nameMatch[1] : "Your Name";

  return {
    profileTitle: `${categories[0]} - ${serviceArea}`,
    workerName,
    categories,
    skills: uniqueSkills,
    serviceArea,
    availability,
    experienceSummary: `Worker with experience in ${categories.join(", ")}. Based in ${serviceArea}.`,
    expectedRateSuggestion: "₹500-800/day (typical for your area and category)",
    profileStrength: categories.length >= 2 && uniqueSkills.length >= 3 ? "Good" : "Basic",
    improvementTips: generateTips(uniqueSkills, serviceArea),
    verificationChecklist: [
      "Upload a clear profile photo",
      "Add a working phone number",
      "Share 2-3 reference contacts",
      "Confirm your available days and times",
      "List specific tools or equipment you own",
    ],
    generatedProfileBio: `I am a ${categories.join(" and ")} worker based in ${serviceArea}. I have experience in ${uniqueSkills.slice(0, 3).join(", ")}. Available ${availability.toLowerCase()}. Ready to take up work in and around ${serviceArea}.`,
    explanationOfReasoning: `Detected ${categories.length} work categor${categories.length > 1 ? "ies" : "y"} and ${uniqueSkills.length} unique skills. Service area identified as ${serviceArea}. Profile strength: ${categories.length >= 2 && uniqueSkills.length >= 3 ? "Good" : "Basic"}.`,
  };
}

// ──────────────── Helpers ────────────────

function extractLocation(text: string): string {
  const locations = ["kuttiady", "vadakara", "kozhikode", "perambra", "thottilpalam", "nadapuram", "koyilandy", "calicut", "kerala"];
  for (const loc of locations) {
    if (text.toLowerCase().includes(loc)) {
      return loc.charAt(0).toUpperCase() + loc.slice(1);
    }
  }
  return "";
}

function extractAvailability(text: string): string {
  if (/morning/i.test(text)) return "Mornings";
  if (/evening/i.test(text)) return "Evenings";
  if (/weekend/i.test(text)) return "Weekends";
  if (/full day|any time|always|available/i.test(text)) return "Full day, any day";
  if (/weekday|week day/i.test(text)) return "Weekdays";
  return "Flexible";
}

function generateTips(skills: string[], location: string): string[] {
  const tips: string[] = [];
  if (skills.length < 3) tips.push("Add more specific skills to attract better job matches");
  if (!location) tips.push("Specify your exact service area for better job discovery");
  tips.push("Keep your availability updated regularly");
  tips.push("Add a short bio describing your experience");
  tips.push("List any tools or equipment you own");
  return tips;
}

function generateFollowUps(category: string): string[] {
  const base = ["What date and time works best?"];
  base.push("Do you provide tools/equipment?");
  if (category === "Electrical" || category === "Plumbing") {
    base.push("Is the power/water supply turned off?");
  }
  if (category === "Land Cleaning") {
    base.push("Is waste disposal needed?");
  }
  base.push("What is your budget per worker?");
  return base;
}

function generateSafety(category: string): string[] {
  const base = ["Agree on payment terms upfront", "Keep emergency contacts handy"];
  if (category === "Electrical") {
    base.push("Ensure power is switched off before work");
    base.push("Use insulated tools");
  } else if (category === "Land Cleaning" || category === "Farm Worker") {
    base.push("Wear gloves and protective gear");
    base.push("Stay hydrated during outdoor work");
  } else if (category === "Construction Helper") {
    base.push("Wear helmet and safety boots");
  } else {
    base.push("Confirm safe working conditions");
  }
  return base;
}

function generateWhatsApp(
  title: string, category: string, urgency: string, count: string,
  duration: string, skills: string[], location: string
): string {
  const tag = urgency === "High" ? "URGENT" : "HIRING";
  return `${tag} - ${title}

Category: ${category}
Location: ${location || "Your area"}
Workers needed: ${count}
Duration: ${duration}

Skills: ${skills.join(", ")}

Interested? Reply with your name, location, and availability.

Confirm wages before starting work.`;
}

// ──────────────── ASI:ONE integration ────────────────

async function callASI(systemPrompt: string, userPrompt: string): Promise<string | null> {
  const apiKey = process.env.ASI_ONE_API_KEY;
  if (!apiKey) return null;

  try {
    const response = await fetch("https://api.asi1.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + apiKey,
      },
      body: JSON.stringify({
        model: "asi1",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        max_tokens: 2000,
        temperature: 0.3,
      }),
    });

    if (!response.ok) {
      console.warn("ASI:ONE API returned status", response.status);
      return null;
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;
    if (!content) {
      console.warn("ASI:ONE returned empty content");
      return null;
    }

    const cleaned = content.trim().replace(/^```json\s*/i, "").replace(/```\s*$/i, "").trim();
    return cleaned;
  } catch (error) {
    console.warn("ASI:ONE request failed:", error instanceof Error ? error.message : "Unknown");
    return null;
  }
}

function safeParse<T>(json: string, fallback: T): T {
  try {
    const parsed = JSON.parse(json) as Partial<T>;
    return { ...fallback, ...parsed };
  } catch {
    return fallback;
  }
}

// ──────────────── Public API ────────────────

export async function analyzeJobRequest(input: string): Promise<FindWorkerResult> {
  const systemPrompt = `You are WorkerNearMe AI, an AI assistant for local worker discovery. Convert the user's natural language job request into a practical structured worker-finding plan. Return only valid JSON. Do not include markdown. Do not include explanations outside JSON. The JSON must match the exact schema requested.`;

  const userPrompt = `Convert this job request into structured JSON: "${input}"

The JSON must match this exact schema:
{
  "jobTitle": "string",
  "category": "string",
  "urgency": "Low | Medium | High",
  "location": "string",
  "locationNeeded": true,
  "skillsRequired": ["string"],
  "workerCount": "string",
  "estimatedDuration": "string",
  "followUpQuestions": ["string"],
  "safetyChecklist": ["string"],
  "generatedWhatsAppMessage": "string",
  "explanationOfReasoning": "string"
}

Return ONLY valid JSON. No markdown. No other text.`;

  const rawJson = await callASI(systemPrompt, userPrompt);

  if (rawJson) {
    const fallback = mockFindWorker(input);
    const parsed = safeParse<FindWorkerResult>(rawJson, fallback);

    // Ensure the urgency is valid
    const validUrgency: Array<"Low" | "Medium" | "High"> = ["Low", "Medium", "High"];
    const urgency = validUrgency.includes(parsed.urgency as "Low" | "Medium" | "High")
      ? (parsed.urgency as "Low" | "Medium" | "High")
      : "Medium";

    const category = typeof parsed.category === "string" && parsed.category.trim() ? parsed.category.trim() : fallback.category;
    const skillsRequired = Array.isArray(parsed.skillsRequired)
      ? parsed.skillsRequired.filter((skill): skill is string => typeof skill === "string" && !!skill.trim())
      : [];
    const location = typeof parsed.location === "string" ? parsed.location.trim() : fallback.location;
    const matched = findMatchingWorkers(category, skillsRequired, location);
    const matchedWorkers = matched.map((w) => ({
      ...w,
      matchReason: generateMatchReason(w, category, skillsRequired, location),
    }));

    return {
      ...fallback,
      ...parsed,
      category,
      skillsRequired,
      location,
      urgency,
      explanationOfReasoning: `${category} job classified. Urgency: ${urgency}. ${matchedWorkers.length} matching workers found in the demo dataset.`,
      matchedWorkers,
    };
  }

  return mockFindWorker(input);
}

export async function analyzeWorkerProfile(input: string): Promise<JoinWorkerResult> {
  const systemPrompt = `You are WorkerNearMe AI, an AI assistant that helps local workers join a work discovery platform. Convert the worker's natural language self-description into a clean, trustworthy worker profile. Return only valid JSON. Do not include markdown. Do not include explanations outside JSON. The JSON must match the exact schema requested.`;

  const userPrompt = `Convert this worker self-description into structured JSON: "${input}"

The JSON must match this exact schema:
{
  "profileTitle": "string",
  "workerName": "string",
  "categories": ["string"],
  "skills": ["string"],
  "serviceArea": "string",
  "availability": "string",
  "experienceSummary": "string",
  "expectedRateSuggestion": "string",
  "profileStrength": "Basic | Good | Strong",
  "improvementTips": ["string"],
  "verificationChecklist": ["string"],
  "generatedProfileBio": "string",
  "explanationOfReasoning": "string"
}

Return ONLY valid JSON. No markdown. No other text.`;

  const rawJson = await callASI(systemPrompt, userPrompt);

  if (rawJson) {
    const fallback = mockJoinWorker(input);
    const parsed = safeParse<JoinWorkerResult>(rawJson, fallback);

    const validStrength: Array<"Basic" | "Good" | "Strong"> = ["Basic", "Good", "Strong"];
    const profileStrength = validStrength.includes(parsed.profileStrength as "Basic" | "Good" | "Strong")
      ? (parsed.profileStrength as "Basic" | "Good" | "Strong")
      : "Basic";

    return {
      ...fallback,
      ...parsed,
      profileStrength,
    };
  }

  return mockJoinWorker(input);
}
