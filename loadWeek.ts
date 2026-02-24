import type { WeekGuide } from "./types";
import fs from "node:fs";
import path from "node:path";

export function loadLatestWeek(): WeekGuide {
  const dir = path.join(process.cwd(), "data/weeks");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json")).sort();
  if (!files.length) throw new Error("No week files found in data/weeks");
  const latest = files[files.length - 1];
  const raw = fs.readFileSync(path.join(dir, latest), "utf-8");
  return JSON.parse(raw) as WeekGuide;
}
