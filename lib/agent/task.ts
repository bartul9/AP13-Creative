import { generateText, Output } from "ai";
import { z } from "zod";
import { taskInstructions } from "@/lib/agent/knowledge";
import { AGENT_MODEL } from "@/lib/agent/guard";

export const taskRunSchema = z.object({
  source: z.string().max(20),
  steps: z.array(z.string().max(48)).length(3),
  result: z.string().max(60),
  draft: z.string().max(700),
});
export type TaskRun = z.infer<typeof taskRunSchema>;

/** The agent really works a visitor's task: its steps, the result line and the draft itself. */
export async function runTask(task: string): Promise<TaskRun> {
  const { output } = await generateText({
    model: AGENT_MODEL,
    instructions: taskInstructions(),
    prompt: `Task: ${task}`,
    output: Output.object({ schema: taskRunSchema }),
    maxOutputTokens: 500,
    temperature: 0.5,
  });
  return output;
}
