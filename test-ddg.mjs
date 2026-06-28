import { DuckDuckGoSearch } from "@langchain/community/tools/duckduckgo_search";

async function run() {
  try {
    const tool = new DuckDuckGoSearch();
    const res = await tool.invoke("Apple stock price today");
    console.log("Success:", res.substring(0, 100));
  } catch (e) {
    console.error("Error:", e);
  }
}

run();
