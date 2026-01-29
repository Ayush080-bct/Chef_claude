import Fastify from "fastify";
import dotenv from "dotenv";
import cors from "@fastify/cors";

dotenv.config();

const fastify = Fastify({ logger: true });

await fastify.register(cors, {
  origin: "http://localhost:5173"
});
fastify.get("/", async () => {
  return { status: "API is running" };
});

fastify.post("/api/recipe", async (req, reply) => {
  try {
    const { ingredients } = req.body;

    if (!ingredients || !Array.isArray(ingredients) || ingredients.length < 3) {
      return reply.status(400).send({
        error: "Please provide at least 3 ingredients"
      });
    }

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",

          messages: [
            {
              role: "system",
              content: "You are a professional chef AI."
            },
            {
              role: "user",
              content: `Create a recipe using these ingredients: ${ingredients.join(", ")}`
            }
          ],
          temperature: 0.7
        })
      }
    );

    if (!response.ok) {
  const errText = await response.text(); // get real Groq error
  throw new Error(errText);
}


    const data = await response.json();

    return {
      recipe: data.choices[0].message.content
    };

  } catch (error) {
    fastify.log.error(error);
    reply.status(500).send({
      error: "Failed to generate recipe"
    });
  }
});

fastify.listen({ port: 3000 }, () => {
  fastify.log.info("Server running on http://localhost:3000");
});
