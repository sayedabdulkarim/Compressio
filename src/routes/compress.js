import { compressImage } from "../utils/imageProcessor.js";

export default async function compressRoutes(fastify) {
  fastify.post("/api/compress", async (request, reply) => {
    const data = await request.file();

    if (!data) {
      return reply.code(400).send({ error: "No image file uploaded. Use field name 'image'." });
    }

    const buffer = await data.toBuffer();
    const quality = parseInt(request.query.quality) || 80;
    const width = parseInt(request.query.width) || undefined;
    const height = parseInt(request.query.height) || undefined;

    const result = await compressImage(buffer, { quality, width, height });

    const mimeType = `image/${result.format}`;
    const filename = `compressed.${result.format}`;

    reply
      .header("Content-Type", mimeType)
      .header("Content-Disposition", `attachment; filename="${filename}"`)
      .header("X-Original-Size", result.originalSize)
      .header("X-Compressed-Size", result.compressedSize)
      .header("X-Compression-Ratio", `${result.ratio}%`)
      .send(result.buffer);
  });
}
