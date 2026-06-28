import 'dotenv/config';
import { runInvestmentAgent } from './src/lib/agent.js';

async function test() {
  console.log("Starting research for NVIDIA...");
  try {
    const result = await runInvestmentAgent("NVIDIA", process.env.GROQ_API_KEY);
    console.log("\n================ RESULT ================\n");
    console.log(result);
    console.log("\n========================================\n");
  } catch (err) {
    console.error("Test failed:", err);
  }
}

test();
