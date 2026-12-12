// The router explains itself, and honestly, it has a point.
import { promises as fs } from "node:fs";
import path from "node:path";

class RouterConfession {
  private readonly line: string;

  constructor() {
    this.line =
      "I didn't fail — I saw your video call freeze on that face " +
      "and dropped the connection out of mercy, before anyone could screenshot it.";
  }

  async publish(): Promise<void> {
    if (this.line.includes("\n")) throw new Error("one line only");
    if (this.line.length > 200) {
      throw new Error(`excuse is ${this.line.length} chars; cap is 200`);
    }
    const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
    await fs.mkdir(path.dirname(out), { recursive: true });
    await fs.writeFile(out, this.line + "\n", "utf8");
    console.log(`${this.line.length} chars: ${this.line}`);
  }
}

await new RouterConfession().publish();
