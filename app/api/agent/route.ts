import { convertToModelMessages, createUIMessageStreamResponse, isStepCount, streamText, toUIMessageStream, tool, type UIMessage } from "ai";
import { z } from "zod";
import { agentInstructions, SECTION_IDS } from "@/lib/agent/knowledge";
import { AGENT_MODEL, guard } from "@/lib/agent/guard";
import { runTask } from "@/lib/agent/task";

export const maxDuration = 30;

/** The page tools only move the visitor's own page; the browser carries them out from the tool input. */
const tools = {
  run_task: tool({
    description:
      "Do a business task the visitor hands you (reply to an email, turn a document into an order, qualify a lead, summarise a report...). It runs in the live demo at the top of the page: your steps, the result waiting for their Approve, and the draft you wrote.",
    inputSchema: z.object({ task: z.string().max(200).describe("the task in the visitor's words, cleaned up") }),
    execute: async ({ task }) => runTask(task),
  }),
  show_section: tool({
    description: "Scroll the visitor's page to a section and light it up.",
    inputSchema: z.object({ section: z.enum(SECTION_IDS) }),
    execute: async ({ section }) => ({ shown: section }),
  }),
  set_estimate: tool({
    description: "Fill the cost calculator on the page with the visitor's numbers.",
    inputSchema: z.object({
      people: z.number().int().min(1).max(50),
      hours: z.number().int().min(1).max(20).describe("hours per person per week on the task"),
      rate: z.number().int().min(15).max(150).describe("loaded hourly cost in EUR"),
    }),
    execute: async (i) => ({ yearlyEur: i.people * i.hours * i.rate * 48 }),
  }),
  prepare_message: tool({
    description: "Draft the visitor's message into the contact form. The visitor checks it and presses Send themselves.",
    inputSchema: z.object({
      message: z.string().max(600).describe("first person, as the visitor, 2-4 sentences: their task, team, what they want"),
      name: z.string().max(80).optional(),
      email: z.string().max(120).optional(),
      company: z.string().max(120).optional(),
    }),
    execute: async () => ({ prepared: true, sent: false }),
  }),
};

export type AgentTools = typeof tools;

export async function POST(req: Request) {
  const refused = guard(req);
  if (refused) return refused;

  let body: { messages?: UIMessage[]; section?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Bad request." }, { status: 400 });
  }
  const messages = (body.messages ?? []).slice(-12);
  const last = messages.at(-1);
  const lastText = last?.parts.map((p) => (p.type === "text" ? p.text : "")).join("") ?? "";
  if (!last || last.role !== "user" || lastText.length > 800) return Response.json({ error: "Bad request." }, { status: 400 });

  const result = streamText({
    model: AGENT_MODEL,
    instructions: agentInstructions(body.section),
    messages: await convertToModelMessages(messages),
    tools,
    stopWhen: isStepCount(3),
    maxRetries: 1,
    maxOutputTokens: 400,
    temperature: 0.4,
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({
      stream: result.stream,
      onError: () => "The live agent is offline right now. Write to Luka at projects@ap13.dev.",
    }),
  });
}
