import type { Action, Job } from "./mocks/demo";
export type View = {
  job: Job;
  go: (path: string) => void;
  page: string;
  act: (action: Action, path?: string) => void;
};

export const ownerPages = [
  "owner",
  "job",
  "quote",
  "assign",
  "calendar",
  "stock",
  "movement",
  "exceptions",
  "dispatch",
];
