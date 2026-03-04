// Nano Banana 2 — Presets extracted from SKILL.md + SKILL(prompt nano banna 2).md

export type SceneType = 'portrait' | 'selfie' | 'product' | 'landscape' | 'neon-text' | 'character' | 'custom';
export type AspectRatio = '1:1' | '4:5' | '16:9' | '9:16';
export type Resolution = '2K' | '4K';
export type PromptMode = 'dense' | 'dual';

export interface OptimizerOptions {
    sceneType: SceneType;
    aspectRatio: AspectRatio;
    resolution: Resolution;
    mode: PromptMode;
}

export interface OpticsPreset {
    lens: string;
    aperture: string;
    iso: string;
    extra: string;
}

export interface OptimizedResult {
    positive: string;
    negative: string;
    params: {
        aspectRatio: string;
        resolution: string;
        style: string;
    };
    characterPoses?: CharacterPose[];
}

// --- Optical Mathematics per scene type (from SKILL(prompt).md §3) ---
export const OPTICS: Record<SceneType, OpticsPreset> = {
    portrait: {
        lens: '85mm',
        aperture: 'f/1.8',
        iso: 'ISO 200',
        extra: 'slight lens vignetting, natural bokeh background',
    },
    selfie: {
        lens: '28mm equivalent',
        aperture: 'f/2.2',
        iso: 'ISO 400',
        extra: 'wide-angle perspective, natural skin texture, slight arm extension visible',
    },
    product: {
        lens: '100mm macro',
        aperture: 'f/8',
        iso: 'ISO 100',
        extra: 'precise focus stacking, neutral grey studio sweep',
    },
    landscape: {
        lens: '35mm',
        aperture: 'f/5.6',
        iso: 'ISO 640',
        extra: 'foreground sharp, mid-ground in soft focus, distant elements hazy',
    },
    'neon-text': {
        lens: '50mm',
        aperture: 'f/2.0',
        iso: 'ISO 400',
        extra: 'wet reflections on pavement, slight chromatic aberration',
    },
    character: {
        lens: '85mm',
        aperture: 'f/4.0',
        iso: 'ISO 200',
        extra: 'uniform studio lighting, consistent across all panels',
    },
    custom: {
        lens: '50mm',
        aperture: 'f/4.0',
        iso: 'ISO 320',
        extra: 'natural depth of field',
    },
};

// --- Human imperfections (from SKILL(prompt).md §3 — mandatory for portraits) ---
export const HUMAN_IMPERFECTIONS = [
    'visible pores on nose and cheeks',
    'subtle skin texture',
    'natural imperfections',
    'mild redness on cheeks',
    'slight asymmetry in eyebrows',
    'natural under-eye circles',
    'unguided hair strands',
];

// --- Negative commands to embed IN the positive prompt (§3) ---
export const INLINE_NEGATIVE_COMMANDS = [
    'Do not beautify or alter facial features.',
    'No makeup styling.',
    'Unretouched skin.',
];

// --- Product / Object replacements (§4) ---
export const PRODUCT_DETAILS = [
    'material texture with micro-scratches',
    'subsurface scattering through translucent surfaces',
    'fingerprint smudges, slight edge wear',
    'photorealistic surface physics',
];

// --- Landscape details (§4) ---
export const LANDSCAPE_DETAILS = [
    'foreground sharp, mid-ground in soft focus, distant mountains hazy',
    'overcast diffused light, no harsh shadows, cool white balance 6500K',
    'Leica Q2 documentary style',
];

// --- Neon / Text details (§4) ---
export const NEON_TEXT_DETAILS = [
    'slightly flickering neon glow',
    'wet reflection on pavement',
    'dramatic cinematic color grading',
];

// --- Universal Negative Prompt Stack (full — from SKILL(prompt).md §5) ---
export const UNIVERSAL_NEGATIVE_PROMPT =
    'plastic skin, skin smoothing, airbrushed texture, beauty filters, ' +
    'anatomy normalization, body proportion averaging, dataset-average face, ' +
    'editorial fashion proportions, stylized realism, CGI, 3D render, ' +
    'illustration, cartoon, overexposed, heavy lens flare, studio backdrop, ' +
    'perfectly symmetrical lighting, professional retouching, heavy makeup, ' +
    'wide-angle distortion, depth flattening, mirror reflections, watermark, ' +
    'low resolution, blurry, extra fingers, deformed hands';

// --- Style labels per scene type ---
export const STYLE_LABELS: Record<SceneType, string> = {
    portrait: 'Documentary realism / Candid street photography',
    selfie: 'Smartphone selfie / High-quality front camera aesthetic',
    product: 'Commercial product photography / Studio macro',
    landscape: 'Documentary landscape / Leica Q2 style',
    'neon-text': 'Cinematic neon / Urban night photography',
    character: 'Marketing character sheet / Studio poses grid',
    custom: 'Photorealistic',
};

// --- Scene type labels for UI ---
export const SCENE_TYPE_LABELS: Record<SceneType, string> = {
    portrait: '👤 Portrait',
    selfie: '🤳 Selfie',
    product: '📦 Produit',
    landscape: '🏞️ Paysage',
    'neon-text': '💡 Texte / Néon',
    character: '🧑‍🎨 Personnage',
    custom: '🎨 Personnalisé',
};

// --- Character Sheet Types & Constants ---

export interface CharacterPose {
    id: string;
    label: string;
    description: string;
}

export const DEFAULT_CHARACTER_POSES: CharacterPose[] = [
    {
        id: 'pose-1',
        label: 'PROFIL GAUCHE',
        description: '90° gauche, regard droit, posture droite',
    },
    {
        id: 'pose-2',
        label: 'FACE',
        description: 'de face, en entier, de la tête au pied, tête de trois quart, regard par-dessus l\'épaule droite',
    },
    {
        id: 'pose-3',
        label: 'ASSIS',
        description: 'Assis sur un tabouret haut invisible, bras sur les genoux',
    },
    {
        id: 'pose-4',
        label: 'COUCHÉ',
        description: 'Allongé sur le côté, appuyé sur le coude, désinvolte',
    },
    {
        id: 'pose-5',
        label: 'SAUT',
        description: 'Saut figé en l\'air, jambes pliées, bras écartés, joie',
    },
    {
        id: 'pose-6',
        label: 'ACCROUPI',
        description: 'Accroupi, coudes sur les genoux, mains jointes, regard fort',
    },
];

export const CHARACTER_INLINE_INSTRUCTIONS = [
    'Consistent character identity across all 6 cells: same face, same outfit, same hairstyle, same body proportions.',
    'Identical studio lighting in every cell.',
    'Thin grey lines separating each cell.',
    'Uniform neutral grey studio background in all cells.',
    'Character designed for marketing campaign use — high quality, suitable for posters and cutout.',
    'Clothing should be clearly defined and easily identifiable for future outfit changes.',
];

export const CHARACTER_NEGATIVE_PROMPT =
    'background clutter, inconsistent character, different faces between panels, ' +
    'style variation between panels, different hairstyles, different outfits, ' +
    'busy background, patterned background, colored background, ' +
    'plastic skin, skin smoothing, airbrushed texture, beauty filters, ' +
    'CGI, 3D render, illustration, cartoon, overexposed, heavy lens flare, ' +
    'watermark, low resolution, blurry, extra fingers, deformed hands, ' +
    'inconsistent lighting between panels, different body proportions';
