import { ChatGroq } from "@langchain/groq";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { SystemMessage } from "@langchain/core/messages";

const systemPrompt = `You are a highly critical and skeptical AI Investment Research Agent. 
Your task is to take a company name, research its current financial status, fundamentals, and recent history.
Based on your research, you must decide whether to 'INVEST' or 'PASS'.

CRITICAL INSTRUCTIONS:
1. You are EXTREMELY picky. You should default to 'PASS' unless the company shows overwhelming evidence of strong financial health, market dominance, and profitability.
2. If you cannot find recent financial data or the search returns generic info, you MUST decide 'PASS' due to lack of conviction.
3. If the company has a history of unprofitability, declining user growth, controversies, or heavy debt, you MUST decide 'PASS'.
4. Do not just say "Invest" because a company is famous. Evaluate its business model.
5. Your final output MUST end with your decision in the EXACT format: 'DECISION: INVEST' or 'DECISION: PASS'.
6. Format your reasoning beautifully with bullet points or paragraphs.`;

export async function runInvestmentAgent(companyName: string, apiKey: string) {
  try {
    const llm = new ChatGroq({
      apiKey: apiKey,
      model: "llama-3.3-70b-versatile", // Use a capable model
      temperature: 0.2,
    });

    // Define a custom robust search tool that won't fail easily like DuckDuckGo
    const searchWeb = tool(
      async ({ query }) => {
        try {
           // We use wikipedia api as a free, unblocked alternative for company info
           const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query)}`);
           if (!res.ok) return `Could not find specific recent news for ${query}. Use your internal knowledge to evaluate the company.`;
           const data = await res.json();
           return data.extract || "No summary available.";
        } catch (e) {
           return "Search currently unavailable. Please rely on your internal knowledge for the analysis.";
        }
      },
      {
        name: "search_company_info",
        description: "Search for basic company information and summary.",
        schema: z.object({ query: z.string() })
      }
    );

    const tools = [searchWeb];
    const agent = createReactAgent({
      llm,
      tools,
      messageModifier: new SystemMessage(systemPrompt)
    });

    const result = await agent.invoke({
      messages: [{ role: "user", content: `Please research ${companyName} and decide whether to invest or pass.` }],
    });

    const finalMessage = result.messages[result.messages.length - 1];
    return finalMessage.content as string;
  } catch (error: any) {
    console.error("Agent error:", error);
    throw new Error(error.message || "Failed to run agent");
  }
}
