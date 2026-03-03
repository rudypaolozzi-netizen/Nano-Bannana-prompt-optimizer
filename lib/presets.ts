// Nano Banana 2 — Presets extracted from SKILL.md + SKILL(prompt nano banna 2).md

export type SceneType = 'portrait' | 'selfie' | 'product' | 'landscape' | 'neon-text' | 'custom';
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
    custom: 'Photorealistic',
};

// --- Scene type labels for UI ---
export const SCENE_TYPE_LABELS: Record<SceneType, string> = {
    portrait: '👤 Portrait',
    selfie: '🤳 Selfie',
    product: '📦 Produit',
    landscape: '🏞️ Paysage',
    'neon-text': '💡 Texte / Néon',
    custom: '🎨 Personnalisé',
};
