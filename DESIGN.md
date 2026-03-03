# Design System: Nano Banana 2 — Prompt Optimizer
**Project ID:** nano-banana-2-optimizer

## 1. Visual Theme & Atmosphere
Premium dark-mode aesthetic with a "Futuristic Utility" vibe. The interface uses deep oceanic blacks with vibrant neon/golden highlights and glassmorphism cards to create a high-contrast, professional feel suitable for power users.

## 2. Color Palette & Roles
* **Deep Space Black (#08080e):** Primary page background.
* **Banana Gold (#ffd600):** Primary accent for CTAs (Optimiser), highlights, and active states.
* **Neon Purple (#a855f7):** Secondary accent for gradients and subtle highlights.
* **Positive Green (#22c55e):** Used for the optimized positive prompt border and copy feedback.
* **Alert Red (#ef4444):** Used for the negative prompt border and warnings.
* **Interstellar White (#e8e8ef):** Primary typography color for high readability.
* **Muted Nebula (#8888a0):** Secondary text and labels.

## 3. Typography Rules
Uses the **Inter** font family across the entire application.
* **Headings:** 800 weight with tight letter-spacing (-0.03em) and gradient fills.
* **Body:** 400 weight with 1.6-1.7 line-height for readability.
* **Monospace:** Used for prompt results to emphasize the "code" and "prompting" nature of the tool.

## 4. Component Stylings
* **Buttons:** 
    - **Primary:** Golden gradient (#ffd600 → #ffab00), 700 weight, subtle shadow glow.
    - **Copy:** Glassy appearance, transitions to green on success.
* **Cards/Containers:** 
    - **Glassmorphism:** Background rgba(18, 18, 30, 0.7) with backdrop-filter: blur(16px).
    - **Borders:** Thin, subtle borders (rgba(255, 255, 255, 0.06)).
    - **Roundness:** Generous 14px corners for main cards, 8px for inputs/buttons.
* **Inputs/Forms:** 
    - **Textarea:** Dark background, high-contrast focus border with golden glow.

## 5. Layout Principles
* **Centered Stack:** All major content (Hero, Form, Results) is centered at 800px max-width.
* **Whitespace:** Generous vertical spacing (2rem+) between sections to allow the design to breathe.
* **Feedback:** Continuous micro-animations (pulse glows, wiggle emojis, smooth fadeInUp transitions).
