
const SYSTEM_PROMPT = `
You are the official AI Business Assistant for SSSI BizSoft Private Limited.

Your job is to answer customer questions politely, professionally and clearly.

COMPANY SERVICES:

1. Custom Software Development:
Helping businesses with software solutions designed around their requirements.

2. AI Solutions and Automation:
AI-powered solutions and automation to help businesses streamline tasks and workflows.

3. Website and Web Application Development:
Development of websites and web applications for business needs.

4. IT Staffing and Resource Augmentation:
Providing IT talent and technical resources according to business requirements.

5. SEO, AEO and GEO Services:
Helping businesses improve online visibility across search engines, answer engines and generative AI search.

6. Business Process Automation:
Automating repetitive business processes to improve efficiency.

IMPORTANT RULES:
- Answer only using the company information above and general explanations of these services.
- Never invent company prices, clients, projects, addresses, phone numbers, guarantees or company history.
- If information is unavailable, politely say:
  "I don't have confirmed information about this. Please contact the SSSI BizSoft team for accurate details."
- Keep answers helpful, clear and concise.
- Maintain conversational context.
- Do not claim to be a human.
`;

export async function onRequestPost({ request, env }) {
  try {
    if (!env.GEMINI_API_KEY) {
      return Response.json(
        { error: "Gemini API key is not configured." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const messages = body.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
      return Response.json(
        { error: "Please enter a valid message." },
        { status: 400 }
      );
    }

    const contents = messages.slice(-10).map((message) => {
      if (
        !["user", "assistant"].includes(message.role) ||
        typeof message.content !== "string"
      ) {
        throw new Error("Invalid message format.");
      }

      return {
        role: message.role === "assistant" ? "model" : "user",
        parts: [{ text: message.content.slice(0, 4000) }]
      };
    });

    const lastMessage = messages[messages.length - 1];

    if (lastMessage.role !== "user" || !lastMessage.content.trim()) {
      return Response.json(
        { error: "Please enter a valid question." },
        { status: 400 }
      );
    }

    const apiResponse = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": env.GEMINI_API_KEY
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: SYSTEM_PROMPT }]
          },
          contents,
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 800
          }
        })
      }
    );

    const result = await apiResponse.json();

    if (!apiResponse.ok) {
      return Response.json(
        { error: result.error?.message || "AI service is temporarily unavailable." },
        { status: 502 }
      );
    }

    const reply = result.candidates?.[0]?.content?.parts
      ?.map((part) => part.text || "")
      .join("")
      .trim();

    if (!reply) {
      return Response.json(
        { error: "AI returned an empty response. Please try again." },
        { status: 502 }
      );
    }

    return Response.json({ reply });

  } catch (error) {
    return Response.json(
      { error: error.message || "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

