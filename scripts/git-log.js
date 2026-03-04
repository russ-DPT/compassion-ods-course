import { execSync } from "child_process";

try {
  // Get all commits with full details
  const log = execSync(
    'git log --all --format="%H|%ai|%s" --date=iso',
    { encoding: "utf-8", cwd: "/vercel/share/v0-project" }
  );
  
  const lines = log.trim().split("\n");
  console.log("=== GIT COMMIT HISTORY ===\n");
  console.log(`Total commits: ${lines.length}\n`);
  
  lines.forEach((line, i) => {
    const [hash, date, message] = line.split("|");
    console.log(`[${i + 1}] ${date}`);
    console.log(`    Commit: ${hash.substring(0, 10)}`);
    console.log(`    Message: ${message}`);
    console.log("");
  });

  // Also show branches
  console.log("\n=== BRANCHES ===");
  const branches = execSync("git branch -a", { encoding: "utf-8", cwd: "/vercel/share/v0-project" });
  console.log(branches);
  
} catch (err) {
  console.error("Git error:", err.message);
  
  // Fallback: try to find .git directory
  try {
    const fs = await import("fs");
    const gitExists = fs.existsSync("/vercel/share/v0-project/.git");
    console.log(".git directory exists:", gitExists);
    
    if (gitExists) {
      const head = fs.readFileSync("/vercel/share/v0-project/.git/HEAD", "utf-8");
      console.log("HEAD:", head.trim());
      
      // Read packed-refs if available
      const packedRefsPath = "/vercel/share/v0-project/.git/packed-refs";
      if (fs.existsSync(packedRefsPath)) {
        const refs = fs.readFileSync(packedRefsPath, "utf-8");
        console.log("\nPacked refs:\n", refs);
      }
      
      // List refs directory
      const refsPath = "/vercel/share/v0-project/.git/refs";
      if (fs.existsSync(refsPath)) {
        function listDir(dir, prefix = "") {
          const entries = fs.readdirSync(dir, { withFileTypes: true });
          for (const e of entries) {
            const full = dir + "/" + e.name;
            if (e.isDirectory()) {
              listDir(full, prefix + e.name + "/");
            } else {
              const content = fs.readFileSync(full, "utf-8").trim();
              console.log(`  ${prefix}${e.name}: ${content}`);
            }
          }
        }
        console.log("\nRefs:");
        listDir(refsPath);
      }
    }
  } catch (fsErr) {
    console.error("Fallback error:", fsErr.message);
  }
}
