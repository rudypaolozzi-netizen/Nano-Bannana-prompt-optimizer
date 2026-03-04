'use client';

import { useState } from 'react';
import PromptForm from '../components/PromptForm';
import ResultDisplay from '../components/ResultDisplay';
import Footer from '../components/Footer';
import { optimizePrompt } from '../lib/optimizer';
import type { OptimizerOptions, OptimizedResult, CharacterPose } from '../lib/presets';
import type { PromptMode } from '../lib/presets';

export default function Home() {
  const [result, setResult] = useState<OptimizedResult | null>(null);
  const [currentMode, setCurrentMode] = useState<PromptMode>('dense');
  const [isLoading, setIsLoading] = useState(false);

  const handleOptimize = (
    input: string,
    options: OptimizerOptions,
    characterPoses?: CharacterPose[]
  ) => {
    setIsLoading(true);
    setCurrentMode(options.mode);

    // Simulate a small delay for UX feel
    setTimeout(() => {
      const optimized = optimizePrompt(input, options, characterPoses);
      setResult(optimized);
      setIsLoading(false);
    }, 600);
  };

  return (
    <main className="main">
      {/* Hero */}
      <section className="hero">
        <div className="hero-glow" />
        <h1 className="hero-title">
          <span className="hero-emoji">🍌</span>
          Nano Banana 2
          <span className="hero-subtitle">Prompt Optimizer</span>
        </h1>
        <p className="hero-desc">
          Transformez une idée simple en prompt ultra-optimisé pour la génération
          d&apos;images avec <strong>Gemini</strong> / <strong>Antigravity</strong>.
          <br />
          100 % gratuit. Aucune API requise.
        </p>
      </section>

      {/* Features pills */}
      <div className="features">
        <span className="pill">📷 Mathématiques optiques</span>
        <span className="pill">🧍 Imperfections réalistes</span>
        <span className="pill">🚫 Negative prompt intégré</span>
        <span className="pill">📐 Ratios &amp; résolutions</span>
        <span className="pill pill-accent">🧑‍🎨 Character Sheet</span>
      </div>

      {/* Form */}
      <PromptForm onOptimize={handleOptimize} isLoading={isLoading} />

      {/* Result */}
      <ResultDisplay result={result} mode={currentMode} />

      {/* Footer */}
      <Footer />
    </main>
  );
}
