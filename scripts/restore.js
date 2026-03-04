import { execSync } from "child_process";

// Find the commit closest to Mar 03 13:39:12
try {
  // List all commits with timestamps to find the right one
  const log = execSync(
    'git log --all --oneline --format="%H %ai %s" --after="2026-03-03T13:38:00" --before="2026-03-03T13:40:00"',
    { encoding: "utf-8", cwd: "/vercel/share/v0-project" }
  ).trim();

  console.log("Commits near Mar 03 13:39:");
  console.log(log || "(none found in that range)");

  if (!log) {
    // Widen the search
    const wider = execSync(
      'git log --all --oneline --format="%H %ai %s" --after="2026-03-03T13:30:00" --before="2026-03-03T13:50:00"',
      { encoding: "utf-8", cwd: "/vercel/share/v0-project" }
    ).trim();
    console.log("\nWidened search (13:30-13:50):");
    console.log(wider || "(none found)");

    if (!wider) {
      const allLog = execSync(
        'git log --all --oneline --format="%H %ai %s" -30',
        { encoding: "utf-8", cwd: "/vercel/share/v0-project" }
      ).trim();
      console.log("\nLast 30 commits:");
      console.log(allLog);
    }
  }

  // If we found a commit, reset to it
  const lines = log.split("\n").filter(Boolean);
  if (lines.length > 0) {
    const hash = lines[0].split(" ")[0];
    console.log("\nRestoring to commit:", hash);
    execSync(`git checkout ${hash} -- .`, {
      encoding: "utf-8",
      cwd: "/vercel/share/v0-project",
    });
    console.log("Restore complete!");
  }
} catch (err) {
  console.error("Error:", err.message);

  // Fallback: try using git reflog
  try {
    const reflog = execSync('git reflog --format="%H %ai %s" -30', {
      encoding: "utf-8",
      cwd: "/vercel/share/v0-project",
    }).trim();
    console.log("\nReflog (last 30):");
    console.log(reflog);
  } catch (e2) {
    console.error("Git not available:", e2.message);
  }
}
