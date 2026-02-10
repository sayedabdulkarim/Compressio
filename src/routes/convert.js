import { convertFormat } from "../utils/imageProcessor.js";

export default async function convertRoutes(fastify) {
  fastify.post("/api/convert", async (request, reply) => {
    const data = await request.file();

    if (!data) {
      return reply.code(400).send({ error: "No image file uploaded. Use field name 'image'." });
    }

    const format = request.query.format;
    if (!format) {
      return reply
        .code(400)
        .send({ error: "Missing 'format' query param. Supported: jpeg, png, webp, avif" });
    }

    const buffer = await data.toBuffer();
    const quality = parseInt(request.query.quality) || 80;

    const result = await convertFormat(buffer, format, { quality });

    const mimeType = `image/${result.format}`;
    const filename = `converted.${result.format}`;

    reply
      .header("Content-Type", mimeType)
      .header("Content-Disposition", `attachment; filename="${filename}"`)
      .header("X-Original-Size", result.originalSize)
      .header("X-Converted-Size", result.convertedSize)
      .send(result.buffer);
  });
}
