export type Worker = {
  id: string;
  name: string;
  category: string;
  skills: string[];
  location: string;
  distanceKm: number;
  availability: string;
  rating: number;
  expectedRate: string;
  phoneMasked: string;
  verificationStatus: "Demo Verified" | "Pending Verification";
};

export type WorkerMatch = Worker & {
  matchReason: string;
};
