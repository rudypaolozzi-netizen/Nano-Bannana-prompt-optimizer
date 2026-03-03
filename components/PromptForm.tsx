'use client';

import { useState } from 'react';
import {
    type SceneType,
    type AspectRatio,
    type Resolution,
    type PromptMode,
    SCENE_TYPE_LABELS,
} from '../lib/presets';

interface PromptFormProps {
    onOptimize: (input: string, options: {
        sceneType: SceneType;
        aspectRatio: AspectRatio;
        resolution: Resolution;
        mode: PromptMode;
    }) => void;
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

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;
        onOptimize(input, { sceneType, aspectRatio, resolution, mode });
    };

    return (
        <form onSubmit={handleSubmit} className="prompt-form">
            {/* Textarea */}
            <div className="form-group">
                <label htmlFor="prompt-input" className="form-label">
                    ✍️ Décrivez votre image
                </label>
                <textarea
                    id="prompt-input"
                    className="form-textarea"
                    placeholder="Ex: A 30-year-old woman reading a book in a Parisian café at sunset..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    rows={4}
                />
            </div>

            {/* Options Grid */}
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
                            {Object.entries(SCENE_TYPE_LABELS).map(([value, label]) => (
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

            {/* Submit */}
            <button
                type="submit"
                className="submit-btn"
                disabled={isLoading || !input.trim()}
            >
                {isLoading ? (
                    <span className="btn-loading">
                        <span className="spinner" />
                        Optimisation…
                    </span>
                ) : (
                    'Optimiser ✨'
                )}
            </button>
        </form>
    );
}
