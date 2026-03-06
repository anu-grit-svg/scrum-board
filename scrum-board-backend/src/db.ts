import fs from "fs";
import path from "path";

const DB_PATH = path.join(__dirname, "data.json");

export type Member = {
  id: string;
  name: string;
  category: string;
};

export type AssignmentStatus = "new" | "doing" | "done";

export type Assignment = {
  id: string;
  title: string;
  description: string;
  category: string;
  status: AssignmentStatus;
  assignedTo: string | null;
  timestamp: string;
  startedAt?: string | null;
  completedAt?: string | null;
};

export type DB = {
  members: Member[];
  assignments: Assignment[];
};

export function readDB(): DB {
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw) as DB;
}

export function writeDB(db: DB): void {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
}