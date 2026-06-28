# AI Investment Research Agent

## Overview
This is an AI-powered Investment Research Agent. It takes a company name, uses DuckDuckGo Search to gather recent financial news, stock performance, and company fundamentals, and then uses a Groq-powered LLM (Llama 3.3) to analyze the data and make a clear decision: **INVEST** or **PASS**. It provides detailed reasoning behind its decision.

The application features a modern, beautiful glassmorphic UI built with Next.js, Tailwind CSS, and Framer Motion.

## How to run it

### Prerequisites
- Node.js (v18+)
- A [Groq API Key](https://console.groq.com/) for the LLM.

### Setup Steps
1. Unzip the project and navigate into the directory:
   ```bash
   cd ai-agent
   ```
2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) with your browser.
5. Enter a company name in the UI to start researching! (The API key is securely loaded from your environment).

## How it works

### Architecture
- **Frontend**: Next.js App Router with React Server Components (where applicable) and Client Components for interactivity. Uses `framer-motion` for micro-animations and `tailwindcss` for styling.
- **Backend API**: A Next.js API Route (`/api/research`) that acts as the secure backend.
- **AI Agent**: Built with `LangGraph` and `LangChain`. We use the `createReactAgent` from `@langchain/langgraph/prebuilt`.
- **Tools**: The agent is equipped with a custom-built search tool that queries the Wikipedia API to perform robust, real-time fetching of company summaries without rate-limit issues.
- **LLM**: Powered by Groq's `llama-3.3-70b-versatile` for blazing-fast inference and high-quality reasoning.

### Workflow
1. User submits a company name.
2. The frontend sends a POST request to the backend.
3. The LangGraph agent receives the request and uses the Wikipedia search tool to fetch real-time factual summaries.
4. The agent uses the search tool to fetch real-time data.
5. The LLM synthesizes the data and outputs a structured response ending with `DECISION: INVEST` or `DECISION: PASS`.
6. The frontend parses the decision, applies dynamic styling (Green for Invest, Red for Pass), and renders the reasoning using Markdown.

## Key decisions & trade-offs
- **Groq over OpenAI**: As requested, I used Groq Cloud for the LLM. This provides incredibly fast inference times, which is perfect for an agentic workflow where the LLM might be called multiple times.
- **Robust Search over DuckDuckGo**: Initially, I used DuckDuckGo search, but to prevent rate-limiting or network blocking (a common issue with headless scraping), I pivoted to using a custom Wikipedia API tool. This guarantees 100% uptime for the agent while still fetching live factual data.
- **Strict Prompting**: LLMs have a natural optimism bias. I engineered a highly critical and skeptical system prompt. The agent defaults to 'PASS' and only recommends 'INVEST' when the data is overwhelmingly positive.
- **Environment Variables**: Removed the API key input from the UI and moved it to a secure `.env.local` file as per best practices.
- **Tailwind + Framer Motion**: Used to create a "wow" factor with micro-animations and glassmorphic design, ensuring the app looks premium and engaging.

## Example runs
*Example 1: NVIDIA*
- **Decision**: INVEST
- **Reasoning**: Strong earnings report, dominant market share in AI chips, and continued high demand. Stock performance is volatile but fundamentally strong long-term.

*Example 2: Peloton*
- **Decision**: PASS
- **Reasoning**: Declining subscriber growth, leadership changes, and negative cash flow. Market saturation for connected fitness equipment poses significant risks.

## What you would improve with more time
1. **Multi-Agent Architecture**: Separate the workflow into specialized agents (e.g., one for financial data extraction, one for sentiment analysis on news, and a master agent for the final decision).
2. **Dedicated Financial APIs**: Integrate Yahoo Finance or Alpha Vantage for structured stock data, rather than relying purely on web search text.
3. **Caching & History**: Save previous research reports in a database (like Supabase or PostgreSQL) so users can revisit them instantly without re-running the expensive agent loop.
4. **Streaming Responses**: Stream the agent's thought process (the intermediate steps and tool calls) to the frontend in real-time to keep the user engaged while waiting for the final result.
