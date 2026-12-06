import { generateText, Output } from "ai";
import { z } from "zod";
import { taskInstructions } from "@/lib/agent/knowledge";
import { AGENT_MODEL, guard } from "@/lib/agent/guard";

export const maxDuration = 30;

const schema = z.object({
  source: z.string().max(20),
  steps: z.array(z.string().max(48)).length(3),
  result: z.string().max(60),
  draft: z.string().max(700),
});
export type TaskRun = z.infer<typeof schema>;

/** The hero demo: the agent really works the visitor's task and returns its steps, result and draft. */
export async function POST(req: Request) {
  const refused = guard(req);
  if (refused) return refused;
  let task = "";
  try {
    task = String(((await req.json()) as { task?: unknown }).task ?? "").trim();
  } catch {}
  if (!task || task.length > 200) return Response.json({ error: "Bad request." }, { status: 400 });

  try {
    const { output } = await generateText({
      model: AGENT_MODEL,
      instructions: taskInstructions(),
      prompt: `Task: ${task}`,
      output: Output.object({ schema }),
      maxOutputTokens: 500,
      temperature: 0.5,
    });
    return Response.json(output);
  } catch {
    return Response.json({ error: "The live agent is offline right now." }, { status: 502 });
  }
}
