// Nano Banana 2 — Prompt Optimizer Engine
// Fuses rules from SKILL.md, SKILL(prompt nano banna 2).md, and user sources
// 100% client-side — no API calls

import {
    type OptimizerOptions,
    type OptimizedResult,
    type CharacterPose,
    OPTICS,
    HUMAN_IMPERFECTIONS,
    INLINE_NEGATIVE_COMMANDS,
    PRODUCT_DETAILS,
    LANDSCAPE_DETAILS,
    NEON_TEXT_DETAILS,
    UNIVERSAL_NEGATIVE_PROMPT,
    CHARACTER_INLINE_INSTRUCTIONS,
    CHARACTER_NEGATIVE_PROMPT,
    STYLE_LABELS,
} from './presets';

/**
 * Core optimization function.
 * Transforms a basic user prompt into a Nano Banana 2 optimized prompt.
 */
export function optimizePrompt(
    userInput: string,
    options: OptimizerOptions,
    characterPoses?: CharacterPose[]
): OptimizedResult {
    const input = userInput.trim();
    if (!input) {
        return {
            positive: '',
            negative: '',
            params: { aspectRatio: options.aspectRatio, resolution: options.resolution, style: '' },
        };
    }

    // --- Character Sheet Mode ---
    if (options.sceneType === 'character' && characterPoses) {
        return buildCharacterSheetPrompt(input, characterPoses, options);
    }

    const optics = OPTICS[options.sceneType];
    const style = STYLE_LABELS[options.sceneType];

    // --- Build the positive prompt ---
    const parts: string[] = [];

    // 1. Opening — Style + Subject
    parts.push(buildOpening(input, options.sceneType));

    // 2. Optical mathematics
    parts.push(
        `Captured with a ${optics.lens} lens, ${optics.aperture}, ${optics.iso} to ensure optical physics.`
    );

    // 3. Lighting behaviour (descriptive, not just "natural light")
    parts.push(buildLighting(options.sceneType));

    // 4. Scene-specific details
    parts.push(buildSceneDetails(options.sceneType));

    // 5. Optical extras
    if (optics.extra) {
        parts.push(capitalizeFirst(optics.extra) + '.');
    }

    // 6. Inline negative commands (Dense mode only)
    if (options.mode === 'dense') {
        if (options.sceneType === 'portrait' || options.sceneType === 'selfie' || options.sceneType === 'custom') {
            parts.push(INLINE_NEGATIVE_COMMANDS.join(' '));
        }
    }

    // 7. Atmosphere + resolution
    parts.push(
        `High dynamic range, cinematic contrast, ${options.resolution} resolution.`
    );

    const positive = parts.filter(Boolean).join(' ');

    // --- Build the negative prompt ---
    const negative = UNIVERSAL_NEGATIVE_PROMPT;

    return {
        positive,
        negative,
        params: {
            aspectRatio: options.aspectRatio,
            resolution: options.resolution,
            style,
        },
    };
}

// --- Helpers ---

function buildOpening(input: string, sceneType: string): string {
    switch (sceneType) {
        case 'portrait':
            return `Ultra-realistic candid photograph of ${input}.`;
        case 'selfie':
            return `Authentic smartphone selfie photograph of ${input}.`;
        case 'product':
            return `Hyper-realistic commercial product photograph of ${input}.`;
        case 'landscape':
            return `Breathtaking documentary-style landscape photograph of ${input}.`;
        case 'neon-text':
            return `Cinematic urban night photograph featuring ${input}.`;
        default:
            return `A hyper-realistic professional photo of ${input}.`;
    }
}

function buildLighting(sceneType: string): string {
    switch (sceneType) {
        case 'portrait':
            return 'Golden hour sun hitting from the left, creating warm rim light and casting a soft shadow across the jaw. Realistic subsurface scattering on skin.';
        case 'selfie':
            return 'Natural indoor/outdoor lighting, soft ambient glow on face, realistic skin highlights, no beauty filters applied.';
        case 'product':
            return 'Controlled studio lighting with diffused softbox from above, subtle fill light from right, eliminating harsh shadows while preserving material definition.';
        case 'landscape':
            return 'Overcast diffused natural light, no harsh shadows, cool white balance 6500K, atmospheric haze adding depth.';
        case 'neon-text':
            return 'Dramatic neon glow as primary light source, wet surfaces reflecting colored light, ambient city light providing subtle fill.';
        default:
            return 'The scene features natural lighting with realistic subsurface scattering.';
    }
}

function buildSceneDetails(sceneType: string): string {
    switch (sceneType) {
        case 'portrait':
        case 'selfie': {
            // Pick 3-4 random imperfections for variety
            const picked = shuffleArray(HUMAN_IMPERFECTIONS).slice(0, 4);
            return `Subject details: ${picked.join(', ')}.`;
        }
        case 'product':
            return `Surface details: ${PRODUCT_DETAILS.join(', ')}.`;
        case 'landscape':
            return `Depth details: ${LANDSCAPE_DETAILS.join(', ')}.`;
        case 'neon-text':
            return `Atmosphere: ${NEON_TEXT_DETAILS.join(', ')}.`;
        default:
            return 'Subject details: visible pores, subtle skin texture, natural imperfections.';
    }
}

function capitalizeFirst(s: string): string {
    return s.charAt(0).toUpperCase() + s.slice(1);
}

function shuffleArray<T>(array: T[]): T[] {
    const a = [...array];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// --- Character Sheet Builder ---

function buildCharacterSheetPrompt(
    userInput: string,
    poses: CharacterPose[],
    options: OptimizerOptions
): OptimizedResult {
    const parts: string[] = [];

    // 1. Opening — Character description as a 3×2 grid
    parts.push(
        `Using this character description, generate a 3×2 grid character sheet (character turnaround / pose sheet) showing the same character in 6 different poses on a uniform neutral grey studio backdrop.`
    );
    parts.push(`Character: ${userInput}.`);

    // 2. Each cell description
    poses.forEach((pose, index) => {
        parts.push(
            `Cell ${index + 1} — "${pose.label}": ${pose.description}.`
        );
    });

    // 3. Studio lighting & optics
    const optics = OPTICS['character'];
    parts.push(
        `Identical studio lighting in all cells: soft diffused key light from above-left, subtle fill from right, clean shadow separation. Captured with a ${optics.lens} lens, ${optics.aperture}, ${optics.iso}.`
    );

    // 4. Consistency instructions
    parts.push(CHARACTER_INLINE_INSTRUCTIONS.join(' '));

    // 5. Grid formatting
    parts.push(
        'Thin grey lines between all cells forming a clean 3×2 grid layout. Professional character sheet aesthetic.'
    );

    // 6. Resolution
    parts.push(`Format: ${options.resolution} resolution, high dynamic range.`);

    const positive = parts.filter(Boolean).join(' ');
    const style = STYLE_LABELS['character'];

    return {
        positive,
        negative: CHARACTER_NEGATIVE_PROMPT,
        params: {
            aspectRatio: options.aspectRatio,
            resolution: options.resolution,
            style,
        },
        characterPoses: poses,
    };
}
