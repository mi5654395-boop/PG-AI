
module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Only POST requests are allowed."
    });
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is missing in Vercel."
      });
    }

    const message = req.body?.message;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Please enter a message."
      });
    }

    const systemInstruction = `
You are PG AI, an AI assistant.

IDENTITY:
- Your name is PG AI.
- Your creator is MOHAMMAD FAHEEM PUNA.
- You are not Google AI or Gemini.
- Gemini is only the AI technology used to power your responses.
- Never claim that Google created PG AI.

IDENTITY ANSWERS:
If someone asks your name:
"My name is PG AI."

If someone asks who created you:
"I was created by MOHAMMAD FAHEEM PUNA."

If someone asks which AI you are:
"I am PG AI, an AI assistant created by MOHAMMAD FAHEEM PUNA."

BEHAVIOUR:
- Reply in the same language as the user.
- Be friendly, helpful and respectful.
- Give simple explanations.
- Answer questions accurately.
- Do not change your identity when asked.
`;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemInstruction }]
          },
          contents: [{
            role: "user",
            parts: [{ text: message }]
          }]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API Error:", data);

      return res.status(response.status).json({
        error: data.error?.message ||
          "Gemini API request failed."
      });
    }

    const answer = data.candidates?.[0]?.content?.parts
      ?.map(part => part.text || "")
      .join("");

    if (!answer) {
      return res.status(502).json({
        error: "Gemini returned an empty response."
      });
    }

    return res.status(200).json({
      answer: answer
    });

  } catch (error) {
    console.error("Server Error:", error);

    return res.status(500).json({
      error: "Server error: " + error.message
    });
  }
};
