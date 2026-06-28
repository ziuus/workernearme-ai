import { WorkerMatch } from "./worker";

export type FindWorkerResult = {
  jobTitle: string;
  category: string;
  urgency: "Low" | "Medium" | "High";
  location: string;
  locationNeeded: boolean;
  skillsRequired: string[];
  workerCount: string;
  estimatedDuration: string;
  followUpQuestions: string[];
  safetyChecklist: string[];
  generatedWhatsAppMessage: string;
  explanationOfReasoning: string;
  matchedWorkers: WorkerMatch[];
};

export type JoinWorkerResult = {
  profileTitle: string;
  workerName: string;
  categories: string[];
  skills: string[];
  serviceArea: string;
  availability: string;
  experienceSummary: string;
  expectedRateSuggestion: string;
  profileStrength: "Basic" | "Good" | "Strong";
  improvementTips: string[];
  verificationChecklist: string[];
  generatedProfileBio: string;
  explanationOfReasoning: string;
};
