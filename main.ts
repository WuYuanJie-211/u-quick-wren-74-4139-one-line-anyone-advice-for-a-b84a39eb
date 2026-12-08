import { writeFileSync } from "node:fs";

const entry = "Reach out to one old coworker each week for coffee, since quiet check-ins keep real connections warm.";

if (entry.length < 1 || entry.length > 120 || entry.trim() === "") {
  throw new Error("Entry must contain 1 to 120 non-whitespace characters.");
}

writeFileSync("/output/entry.txt", entry, "utf8");
