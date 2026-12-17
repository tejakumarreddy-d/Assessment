const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const lines = [];

rl.on("line", (line) => {
  const trimmed = line.trim();
  if (trimmed !== "") {
    lines.push(trimmed);
  }

  // Wait until we have L, N, and all N photo lines
  if (lines.length >= 2) {
    const N = parseInt(lines[1], 10);
    if (lines.length === N + 2) {
      const L = parseInt(lines[0], 10);

      console.log("\nOutput:"); // Adds a blank line + header before results

      for (let i = 0; i < N; i++) {
        const [W, H] = lines[i + 2].split(/\s+/).map(Number);

        if (W < L || H < L) {
          console.log("UPLOAD ANOTHER");
        } else if (W === H) {
          console.log("ACCEPTED");
        } else {
          console.log("CROP IT");
        }
      }

      rl.close();
    }
  }
});