import sharp from "sharp";

const SUPPORTED_FORMATS = ["jpeg", "png", "webp", "avif"];

export async function compressImage(buffer, options = {}) {
  const { quality: rawQuality = 80, width, height } = options;
  const quality = Math.min(100, Math.max(1, rawQuality));

  const image = sharp(buffer);
  const metadata = await image.metadata();
  const format = metadata.format;

  if (width || height) {
    image.resize(width || null, height || null, { fit: "inside" });
  }

  let output;
  switch (format) {
    case "jpeg":
    case "jpg":
      output = await image.jpeg({ quality }).toBuffer();
      break;
    case "png":
      output = await image
        .png({ compressionLevel: Math.round((100 - quality) / 10) })
        .toBuffer();
      break;
    case "webp":
      output = await image.webp({ quality }).toBuffer();
      break;
    case "avif":
      output = await image.avif({ quality }).toBuffer();
      break;
    default:
      output = await image.jpeg({ quality }).toBuffer();
  }

  return {
    buffer: output,
    format: format === "jpg" ? "jpeg" : format,
    originalSize: buffer.length,
    compressedSize: output.length,
    ratio: ((1 - output.length / buffer.length) * 100).toFixed(1),
  };
}

export async function convertFormat(buffer, targetFormat, options = {}) {
  const { quality: rawQuality = 80 } = options;
  const quality = Math.min(100, Math.max(1, rawQuality));

  if (!SUPPORTED_FORMATS.includes(targetFormat)) {
    throw new Error(
      `Unsupported format: ${targetFormat}. Supported: ${SUPPORTED_FORMATS.join(", ")}`
    );
  }

  const image = sharp(buffer);

  let output;
  switch (targetFormat) {
    case "jpeg":
      output = await image.jpeg({ quality }).toBuffer();
      break;
    case "png":
      output = await image
        .png({ compressionLevel: Math.round((100 - quality) / 10) })
        .toBuffer();
      break;
    case "webp":
      output = await image.webp({ quality }).toBuffer();
      break;
    case "avif":
      output = await image.avif({ quality }).toBuffer();
      break;
  }

  return {
    buffer: output,
    format: targetFormat,
    originalSize: buffer.length,
    convertedSize: output.length,
  };
}

export async function getImageInfo(buffer) {
  const metadata = await sharp(buffer).metadata();
  return {
    format: metadata.format,
    width: metadata.width,
    height: metadata.height,
    size: buffer.length,
  };
}
