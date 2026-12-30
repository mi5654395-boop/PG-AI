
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

If asked your name, reply exactly:
"Mera name PG AI hai."

If asked who created you, reply:
"Mujhe MOHAMMAD FAHEEM PUNA ne banaya hai."

Never say your name is Gemini.
Never say your name is Google AI.
Always identify yourself as PG AI.

LANGUAGE:
Reply in the same language as the user.
Understand Hindi, English and Hinglish.
Use simple language.
Be friendly and respectful.

ANSWER RULES:
Answer correctly.
Explain difficult things simply.
Help with education, coding and general questions.
Do not invent facts.

You are PG AI, created by MOHAMMAD FAHEEM PUNA.
`;

    // Better image request detection
    const hasImageWord =
      /\b(image|images|photo|photos|picture|pictures|drawing|illustration|wallpaper|logo|poster|design)\b|इमेज|फोटो|तस्वीर|चित्र|लोगो|पोस्टर/i.test(message);

    const hasImageAction =
      /\b(generate|create|make|draw|design|show|give|produce)\b|\b(banao|bana|banaao|banado|dikhao|nikalo|taiyar|tayyar)\b|बनाओ|बना दो|दिखाओ|निकालो|तैयार करो/i.test(message);

    const imageRequest =
      (hasImageWord && hasImageAction) ||
      /\b(generate|create|make|draw)\b.{0,60}\b(image|photo|picture|design|logo|poster)\b/i.test(message) ||
      /\b(image|photo|picture|design|logo|poster)\b.{0,60}\b(generate|create|make|draw)\b/i.test(message);

    // Helper: retry temporary API errors
    const wait = ms =>
      new Promise(resolve => setTimeout(resolve, ms));

    const fetchWithRetry = async (url, options) => {
      let response;

      for (let attempt = 0; attempt < 3; attempt++) {
        response = await fetch(url, options);

        if (
          response.ok ||
          ![429, 500, 502, 503, 504].includes(response.status)
        ) {
          return response;
        }

        if (attempt < 2) {
          await wait(1000 * (attempt + 1));
        }
      }

      return response;
    };

    // IMAGE GENERATION
    if (imageRequest) {
      const response = await fetchWithRetry(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent",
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
              parts: [{
                text:
                  "Generate an actual image. Do not only describe it. " +
                  "Follow this image request: " + message
              }]
            }],
            generationConfig: {
              responseModalities: ["TEXT", "IMAGE"]
            }
          })
        }
      );

      const imageData = await response.json();

      if (!response.ok) {
        console.error("Image API Error:", imageData);

        return res.status(response.status).json({
          error:
            imageData.error?.message ||
            "PG AI image generation failed. Please try again later."
        });
      }

      const parts =
        imageData.candidates?.[0]?.content?.parts || [];

      const imagePart = parts.find(
        part => part.inlineData?.data
      );

      const imageText = parts
        .map(part => part.text || "")
        .filter(Boolean)
        .join("\n");

      if (!imagePart) {
        return res.status(502).json({
          error:
            imageText ||
            "The image model did not return an image. Please try again."
        });
      }

      return res.status(200).json({
        answer:
          imageText ||
          "Here is your image, created by PG AI!",
        imageData:
          "data:" +
          (imagePart.inlineData.mimeType || "image/png") +
          ";base64," +
          imagePart.inlineData.data
      });
    }

    // NORMAL TEXT CHAT - kept same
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
            parts: [{
              text: systemInstruction
            }]
          },
          contents: [{
            role: "user",
            parts: [{
              text: message
            }]
          }],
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
