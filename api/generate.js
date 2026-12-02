export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Method not allowed"
        });
    }

    try {
        const { name, relationship, feelings, style } = req.body || {};

        if (!name || !relationship || !feelings) {
            return res.status(400).json({
                error: "Please fill in all required fields."
            });
        }

        const apiKey = process.env.GEMINI_API_KEY;

        if (!apiKey) {
            return res.status(500).json({
                error: "Gemini API key is not configured."
            });
        }

        const prompt = `
Create a beautiful personalized birthday wish.

Birthday Person: ${name}
Relationship: ${relationship}
Feelings: ${feelings}
Wish Style: ${style}

Write a heartfelt, creative and personalized birthday wish.
Use suitable emojis.
Write the wish in English.
Do not include unnecessary explanations.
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
                    contents: [{
                        parts: [{
                            text: prompt
                        }]
                    }]
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error("Gemini API error:", data);
            return res.status(500).json({
                error: "Gemini AI could not generate the wish."
            });
        }

        const wish =
            data.candidates?.[0]?.content?.parts
                ?.map(part => part.text || "")
                .join("")
                .trim();

        if (!wish) {
            return res.status(500).json({
                error: "No birthday wish was generated."
            });
        }

        return res.status(200).json({ wish });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            error: "Something went wrong. Please try again."
        });
    }
}
