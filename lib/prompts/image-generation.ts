/**
 * Build a DALL-E 3 prompt optimized for B2B proposal slides.
 * Produces clean, professional imagery suitable for business presentations.
 */

interface SlideForImage {
  title: string;
  keyMessage: string;
  bodyContent: string[];
  visual: { description: string };
}

function sanitize(text: string, maxLen = 200): string {
  return text.replace(/[\n\r\t]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

export function buildImagePrompt(slide: SlideForImage): string {
  const visualDesc = sanitize(slide.visual.description, 300);
  const context = [sanitize(slide.title), sanitize(slide.keyMessage)]
    .filter(Boolean)
    .join('. ');

  return [
    'Professional B2B presentation slide illustration.',
    'Clean, modern, minimalistic corporate design.',
    'Subtle indigo (#6C63FF) and white color palette.',
    'No text, no words, no letters, no numbers in the image.',
    'High quality, photorealistic or clean vector style.',
    '',
    'Subject: ' + visualDesc,
    'Context: ' + context,
    '',
    'Style: Suitable for a professional business proposal slide.',
    'Aspect ratio: landscape 16:9.',
  ].join('\n');
}

/**
 * Returns a size parameter appropriate for DALL-E 3.
 * Using 1792x1024 for landscape (closest to 16:9).
 */
export function getImageSize(): '1792x1024' {
  return '1792x1024';
}
