type AIResponse = {
  response: string
  error?: string
  usage?: Record<string, any>
}

export async function generateAIResponse(
  message: string,
  systemPrompt = "You are a helpful assistant.",
  maxTokens = 50
): Promise<string> {
  try {
    const response = await fetch("https://summer-fog-2bfb.r11137307.workers.dev", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        system_prompt: systemPrompt,
        max_tokens: maxTokens
      }),
    })

    const data = (await response.json()) as AIResponse

    if (!response.ok) {
      throw new Error(data.error || "AI request failed")
    }

    return data.response

  } catch (error) {
    console.error("AI Error:", error)
    throw error
  }
}