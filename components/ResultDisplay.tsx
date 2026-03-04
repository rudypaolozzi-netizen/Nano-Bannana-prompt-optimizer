'use client';

import type { OptimizedResult } from '../lib/presets';
import CopyButton from './CopyButton';

interface ResultDisplayProps {
    result: OptimizedResult | null;
    mode: 'dense' | 'dual';
}

export default function ResultDisplay({ result, mode }: ResultDisplayProps) {
    if (!result || !result.positive) return null;

    const isCharacterSheet = !!(result.characterPoses && result.characterPoses.length > 0);

    return (
        <div className="result-container">
            <div className="result-header">
                <h2 className="result-title">
                    {isCharacterSheet
                        ? '🧑‍🎨 Character Sheet — Nano Banana 2'
                        : '📋 Prompt Optimisé — Nano Banana 2'}
                </h2>
            </div>

            {/* Character Pose Preview Grid */}
            {isCharacterSheet && result.characterPoses && (
                <div className="pose-grid-preview">
                    <h3 className="pose-grid-title">🎭 Aperçu des poses</h3>
                    <div className="pose-grid">
                        {result.characterPoses.map((pose, index) => (
                            <div key={pose.id} className="pose-preview-cell">
                                <span className="pose-preview-number">{index + 1}</span>
                                <span className="pose-preview-label">{pose.label}</span>
                                <span className="pose-preview-desc">{pose.description}</span>
                            </div>
                        ))}
                    </div>
                    <p className="pose-change-hint">
                        💡 Vous souhaitez changer une pose ? Modifiez-la dans le formulaire ci-dessus et relancez l&apos;optimisation.
                    </p>
                </div>
            )}

            {/* Positive Prompt */}
            <div className="result-block positive">
                <div className="result-block-header">
                    <span className="result-badge positive-badge">🟢 POSITIVE PROMPT</span>
                    <CopyButton text={result.positive} label="Copier" />
                </div>
                <p className="result-subtext">Coller dans Gemini / Antigravity / AI Studio</p>
                <pre className="result-code">{result.positive}</pre>
            </div>

            {/* Negative Prompt */}
            {(mode === 'dual' || true) && (
                <div className="result-block negative">
                    <div className="result-block-header">
                        <span className="result-badge negative-badge">🔴 NEGATIVE PROMPT</span>
                        <CopyButton text={result.negative} label="Copier" />
                    </div>
                    <p className="result-subtext">Si champ negative prompt disponible</p>
                    <pre className="result-code">{result.negative}</pre>
                </div>
            )}

            {/* Parameters */}
            <div className="result-params">
                <h3 className="params-title">💡 Paramètres suggérés</h3>
                <div className="params-grid">
                    <div className="param-item">
                        <span className="param-label">Aspect ratio</span>
                        <span className="param-value">{result.params.aspectRatio}</span>
                    </div>
                    <div className="param-item">
                        <span className="param-label">Résolution</span>
                        <span className="param-value">{result.params.resolution}</span>
                    </div>
                    <div className="param-item">
                        <span className="param-label">Style</span>
                        <span className="param-value">{result.params.style}</span>
                    </div>
                </div>
            </div>

            {/* Links */}
            <div className="result-links">
                <h3 className="links-title">🔗 Où coller ce prompt (gratuit)</h3>
                <div className="links-grid">
                    <a href="https://gemini.google.com" target="_blank" rel="noopener noreferrer" className="link-card">
                        <span className="link-icon">🌟</span>
                        <span className="link-name">Gemini</span>
                        <span className="link-desc">Onglet &quot;Créer une image&quot;</span>
                    </a>
                    <a href="https://app.antigravity.ai" target="_blank" rel="noopener noreferrer" className="link-card">
                        <span className="link-icon">🚀</span>
                        <span className="link-name">Antigravity</span>
                        <span className="link-desc">Interface Gemini Flash</span>
                    </a>
                    <a href="https://aistudio.google.com" target="_blank" rel="noopener noreferrer" className="link-card">
                        <span className="link-icon">🧪</span>
                        <span className="link-name">AI Studio</span>
                        <span className="link-desc">Accès direct Gemini</span>
                    </a>
                </div>
            </div>
        </div>
    );
}
