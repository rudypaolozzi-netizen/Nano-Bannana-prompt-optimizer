'use client';

import { useState } from 'react';
import {
    type SceneType,
    type AspectRatio,
    type Resolution,
    type PromptMode,
    type CharacterPose,
    SCENE_TYPE_LABELS,
    DEFAULT_CHARACTER_POSES,
} from '../lib/presets';

interface PromptFormProps {
    onOptimize: (input: string, options: {
        sceneType: SceneType;
        aspectRatio: AspectRatio;
        resolution: Resolution;
        mode: PromptMode;
    }, characterPoses?: CharacterPose[]) => void;
    isLoading: boolean;
}

const ASPECT_RATIOS: { value: AspectRatio; label: string }[] = [
    { value: '1:1', label: '1:1 — Carré' },
    { value: '4:5', label: '4:5 — Instagram' },
    { value: '16:9', label: '16:9 — Paysage' },
    { value: '9:16', label: '9:16 — Story / Reel' },
];

const RESOLUTIONS: { value: Resolution; label: string }[] = [
    { value: '2K', label: '2K' },
    { value: '4K', label: '4K — Max' },
];

export default function PromptForm({ onOptimize, isLoading }: PromptFormProps) {
    const [input, setInput] = useState('');
    const [sceneType, setSceneType] = useState<SceneType>('portrait');
    const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
    const [resolution, setResolution] = useState<Resolution>('4K');
    const [mode, setMode] = useState<PromptMode>('dense');

    // Character mode state
    const [characterMode, setCharacterMode] = useState(false);
    const [poses, setPoses] = useState<CharacterPose[]>(
        DEFAULT_CHARACTER_POSES.map((p) => ({ ...p }))
    );

    // Saved normal-mode values so we can restore them on toggle-off
    const [savedSceneType, setSavedSceneType] = useState<SceneType>('portrait');
    const [savedAspectRatio, setSavedAspectRatio] = useState<AspectRatio>('16:9');
    const [savedResolution, setSavedResolution] = useState<Resolution>('4K');

    const toggleCharacterMode = () => {
        if (!characterMode) {
            // Save current options then lock for character sheet
            setSavedSceneType(sceneType);
            setSavedAspectRatio(aspectRatio);
            setSavedResolution(resolution);
            setSceneType('character');
            setAspectRatio('16:9');
            setResolution('4K');
            setMode('dense');
        } else {
            // Restore previous options
            setSceneType(savedSceneType);
            setAspectRatio(savedAspectRatio);
            setResolution(savedResolution);
        }
        setCharacterMode(!characterMode);
    };

    const updatePoseDescription = (index: number, value: string) => {
        setPoses((prev) => {
            const next = [...prev];
            next[index] = { ...next[index], description: value };
            return next;
        });
    };

    const resetPoses = () => {
        setPoses(DEFAULT_CHARACTER_POSES.map((p) => ({ ...p })));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;
        const options = { sceneType, aspectRatio, resolution, mode };
        if (characterMode) {
            onOptimize(input, options, poses);
        } else {
            onOptimize(input, options);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="prompt-form">
            {/* Character Mode Toggle */}
            <div className="form-group">
                <button
                    type="button"
                    className={`character-toggle ${characterMode ? 'active' : ''}`}
                    onClick={toggleCharacterMode}
                >
                    <span className="character-toggle-icon">🧑‍🎨</span>
                    <span className="character-toggle-text">
                        {characterMode ? 'Mode Personnage activé' : 'Mode Personnage'}
                    </span>
                    <span className="character-toggle-hint">
                        Character Sheet 3×2
                    </span>
                </button>
            </div>

            {/* Textarea */}
            <div className="form-group">
                <label htmlFor="prompt-input" className="form-label">
                    {characterMode
                        ? '🧑‍🎨 Décrivez votre personnage (visage, tenue, style...)'
                        : '✍️ Décrivez votre image'}
                </label>
                <textarea
                    id="prompt-input"
                    className="form-textarea"
                    placeholder={
                        characterMode
                            ? 'Ex: A confident 28-year-old woman with short red hair, wearing a dark blue blazer, white sneakers, and minimal gold jewelry...'
                            : 'Ex: A 30-year-old woman reading a book in a Parisian café at sunset...'
                    }
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    rows={4}
                />
            </div>

            {/* Pose Editor (character mode only) */}
            {characterMode && (
                <div className="pose-editor">
                    <div className="pose-editor-header">
                        <h3 className="pose-editor-title">🎭 Poses du personnage</h3>
                        <button
                            type="button"
                            className="pose-reset-btn"
                            onClick={resetPoses}
                        >
                            ↺ Réinitialiser
                        </button>
                    </div>
                    <p className="pose-editor-hint">
                        Modifiez les descriptions pour personnaliser chaque pose de la grille 3×2.
                    </p>
                    <div className="pose-list">
                        {poses.map((pose, index) => (
                            <div key={pose.id} className="pose-item">
                                <span className="pose-label-badge">
                                    <span className="pose-number">{index + 1}</span>
                                    {pose.label}
                                </span>
                                <input
                                    type="text"
                                    className="pose-input"
                                    title={`Description de la pose ${pose.label}`}
                                    value={pose.description}
                                    onChange={(e) =>
                                        updatePoseDescription(index, e.target.value)
                                    }
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Options Grid (hidden in character mode — values are locked) */}
            {!characterMode && (
                <div className="form-options-grid">
                    {/* Scene Type */}
                    <div className="form-group">
                        <label htmlFor="scene-type" className="form-label">🎬 Type de scène</label>
                        <div className="select-wrapper">
                            <select
                                id="scene-type"
                                className="form-select"
                                value={sceneType}
                                onChange={(e) => setSceneType(e.target.value as SceneType)}
                            >
                                {Object.entries(SCENE_TYPE_LABELS)
                                    .filter(([value]) => value !== 'character')
                                    .map(([value, label]) => (
                                        <option key={value} value={value}>{label}</option>
                                    ))}
                            </select>
                        </div>
                    </div>

                    {/* Aspect Ratio */}
                    <div className="form-group">
                        <label htmlFor="aspect-ratio" className="form-label">📐 Ratio</label>
                        <div className="select-wrapper">
                            <select
                                id="aspect-ratio"
                                className="form-select"
                                value={aspectRatio}
                                onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
                            >
                                {ASPECT_RATIOS.map((r) => (
                                    <option key={r.value} value={r.value}>{r.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Resolution */}
                    <div className="form-group">
                        <label htmlFor="resolution" className="form-label">📏 Résolution</label>
                        <div className="select-wrapper">
                            <select
                                id="resolution"
                                className="form-select"
                                value={resolution}
                                onChange={(e) => setResolution(e.target.value as Resolution)}
                            >
                                {RESOLUTIONS.map((r) => (
                                    <option key={r.value} value={r.value}>{r.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Mode Toggle */}
                    <div className="form-group">
                        <label className="form-label">📝 Mode</label>
                        <div className="mode-toggle">
                            <button
                                type="button"
                                className={`mode-btn ${mode === 'dense' ? 'active' : ''}`}
                                onClick={() => setMode('dense')}
                            >
                                Dense Narrative
                            </button>
                            <button
                                type="button"
                                className={`mode-btn ${mode === 'dual' ? 'active' : ''}`}
                                onClick={() => setMode('dual')}
                            >
                                Dual Block
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Locked options indicator (character mode) */}
            {characterMode && (
                <div className="character-locked-options">
                    <span className="locked-pill">📐 16:9</span>
                    <span className="locked-pill">📏 4K</span>
                    <span className="locked-pill">🎬 Studio</span>
                    <span className="locked-pill">📝 Dense</span>
                </div>
            )}

            {/* Submit */}
            <button
                type="submit"
                className={`submit-btn ${characterMode ? 'character-submit' : ''}`}
                disabled={isLoading || !input.trim()}
            >
                {isLoading ? (
                    <span className="btn-loading">
                        <span className="spinner" />
                        Optimisation…
                    </span>
                ) : characterMode ? (
                    '🧑‍🎨 Générer Character Sheet ✨'
                ) : (
                    'Optimiser ✨'
                )}
            </button>
        </form>
    );
}
