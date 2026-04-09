// src/inngest/functions.ts
import { createAgent, openai } from "@inngest/agent-kit"
import { inngest } from "./client"

export const codeAgent = inngest.createFunction(
  { id: "code-agent", triggers: { event: "code-agent/codeAgent.run" } },
  async ({ event, step }) => {
    const summarizerAgent = createAgent({
      name: "Summarizer",
      description: "You summarize long professional docs",
      system:
        "You are an expert summarizer that can summarize professional docs into one sentence.",
      model: openai({
        model: "gemma4:e4b",
        apiKey: "ollama",
        baseUrl: "http://100.105.154.6:11434/v1",
      }),
    })

    const { output } = await summarizerAgent.run(
      `Summarize the below text: ${event.data.message}`
    )

    return { output }
  }
)
