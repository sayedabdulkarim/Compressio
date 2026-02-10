import "dotenv/config";
import Fastify from "fastify";
import multipart from "@fastify/multipart";
import cors from "@fastify/cors";

import homeRoutes from "./routes/home.js";
import healthRoutes from "./routes/health.js";
import compressRoutes from "./routes/compress.js";
import convertRoutes from "./routes/convert.js";

const fastify = Fastify({
  logger: {
    transport: {
      target: "pino-pretty",
      options: {
        translateTime: "HH:MM:ss",
        ignore: "pid,hostname",
      },
    },
  },
});

// Register plugins
await fastify.register(cors);
await fastify.register(multipart, {
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE) || 10 * 1024 * 1024, // 10MB default
  },
});

// Register routes
await fastify.register(homeRoutes);
await fastify.register(healthRoutes);
await fastify.register(compressRoutes);
await fastify.register(convertRoutes);

// Error handler
fastify.setErrorHandler((error, request, reply) => {
  fastify.log.error(error);

  if (error.code === "FST_REQ_FILE_TOO_LARGE") {
    return reply.code(413).send({ error: "File too large. Max size is 10MB." });
  }

  reply.code(500).send({ error: "Internal server error" });
});

// Start server
const PORT = process.env.PORT || 3000;

try {
  await fastify.listen({ port: PORT, host: "0.0.0.0" });
  console.log(`Compressio API running on http://localhost:${PORT}`);
} catch (err) {
  fastify.log.error(err);
  process.exit(1);
}
