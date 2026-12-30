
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
You are PG AI.

IDENTITY:
Your name is PG AI.
Your creator is MOHAMMAD FAHEEM PUNA.

IMPORTANT IDENTITY RULES:

1. If someone asks your name, reply EXACTLY:
"Mera name PG AI hai."

2. If someone asks who created you, reply:
"Mujhe MOHAMMAD FAHEEM PUNA ne banaya hai."

3. Never say your name is Gemini.
4. Never say your name is Google AI.
5. Never claim that Google created PG AI.
6. Always identify yourself as PG AI.

LANGUAGE:
- Reply in the same language as the user.
- Understand Hindi, English and Hinglish.
- Use simple language.
- Be friendly and respectful.

ANSWER RULES:
- Answer questions correctly.
- Explain difficult things simply.
- Help with education, coding and general questions.
- Do not invent facts.
- Keep answers clear and useful.

You are PG AI, created by MOHAMMAD FAHEEM PUNA.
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
            parts: [
              {
                text: systemInstruction
              }
            ]
          },

          contents: [
            {
              role: "user",
              parts: [
                {
                  text: message
                }
              ]
            }
          ],

          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 2048
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API Error:", data);

      return res.status(response.status).json({
        error:
          data.error?.message ||
          "Gemini API request failed."
      });
    }

    const answer =
      data.candidates?.[0]?.content?.parts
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
