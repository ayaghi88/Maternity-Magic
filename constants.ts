import { PhotoStyle } from './types';

export const DEFAULT_PROMPT = "A professional, elegant maternity photoshoot, soft natural lighting, ethereal atmosphere, high resolution, 8k, photorealistic, wearing a flowing pastel gown, in a blooming garden.";

export const STYLES: PhotoStyle[] = [
  {
    id: 'ethereal',
    name: 'Ethereal Garden',
    description: 'Soft pastel colors, blooming flowers, dreamy lighting, flowing fabric.',
    previewColor: 'bg-rose-100'
  },
  {
    id: 'arabian',
    name: 'Arabian Glass',
    description: 'Arabian themed maternity photoshoot. The subject is emerging from inside an ornate picture frame with shattered glass shards floating all around. Wearing a stunning high heel shoe, looking as though the subject kicked through the glass and is climbing out of the frame. Rich gold and turquoise fabrics, exotic lighting.',
    previewColor: 'bg-amber-400'
  },
  {
    id: 'outfit',
    name: 'Reference Outfit',
    description: 'Use the outfit from the reference photo to create a maternity photoshoot. Maintain the exact clothing style, color, and texture while enhancing the lighting and studio environment.',
    previewColor: 'bg-blue-100'
  },
  {
    id: 'studio',
    name: 'Classic Studio',
    description: 'Black and white or high contrast, dramatic rim lighting, minimalist background.',
    previewColor: 'bg-stone-200'
  },
  {
    id: 'boho',
    name: 'Bohemian Nature',
    description: 'Warm earth tones, golden hour sunlight, tall grass, natural textures.',
    previewColor: 'bg-amber-100'
  },
  {
    id: 'modern',
    name: 'Modern Chic',
    description: 'Clean lines, urban architecture, soft architectural lighting, fashion forward.',
    previewColor: 'bg-slate-200'
  }
];