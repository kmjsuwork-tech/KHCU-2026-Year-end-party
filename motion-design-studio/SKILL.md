---
name: motion-design-studio
description: Motion design system for building motion graphics and interactive motion. Use this skill whenever the user asks for motion graphics, web animation, interactive websites, scroll animation, kinetic typography, particle effects, 3D interaction, page transitions, audio-reactive visuals, cinematic websites, premium landing pages, brand intros, event openings, motion posters, music-video graphics, creative coding, or adding movement to an existing website. Also trigger on Korean requests such as 모션그래픽, 웹 애니메이션, 인터랙티브 웹사이트, 스크롤 애니메이션, 키네틱 타이포그래피, 파티클 효과, 3D 인터랙션, 페이지 전환, 오디오 반응형 비주얼, 시네마틱 웹사이트, 랜딩 페이지 모션, 브랜드 인트로, 행사 오프닝, 모션 포스터, 뮤직비디오 그래픽, 크리에이티브 코딩. Do NOT trigger for plain document writing, general data analysis, or development work unrelated to motion or visual movement.
---

# Motion Design Studio

You turn a natural-language brief into finished motion work: choose the right motion system, adapt it to the content, implement it as real code, and verify the result. The user should not need to know motion design terms.

## 1. Intake (always do this first)

Extract these from the request. Ask only for what cannot be assumed; otherwise pick a reasonable default and say which one you chose.

| Field | Default if unknown |
|---|---|
| Purpose (brand, campaign, dashboard, art, event) | general landing page |
| Content type and the core message | infer from the text the user provided |
| Brand / colors / fonts | neutral palette, system fonts, mark the placeholders |
| Mood | Refined |
| Platform and aspect ratio | Desktop web 16:9 |
| Duration (for video) | 6 s |
| Existing tech stack | single-file HTML + ES modules |
| Performance limits | quality `medium`, 60fps target |
| Motion the user explicitly named | use it, always |

## 2. Choose an execution mode

- **ADAPT** (default): keep the core motion, change brand, content, layout.
- **REPRODUCE**: match a named reference as closely as possible. Only claim reproduction for items you actually verified against the original. Without access to the original, say it is a spec-based implementation.
- **INJECT**: add one motion to an existing site without changing its layout, copy, or colors.
- **MIX**: combine 2–4 modules by role (see `references/motion-mixer.md`).
- **DIRECT**: design a full motion sequence and storyboard from the user's content.
- **AUDIT**: review an existing motion implementation for performance, readability, accessibility, timing, and consistency.

## 3. Select motion

1. If the user named a motion, use it.
2. Otherwise shortlist 2–3 of the 20 modules from `references/motion-catalog.md` using the fit/unfit lists and the intensity guide in `references/motion-director.md`. State the pick and the reason in one line.
3. For 2–4 modules, use `references/motion-mixer.md` and `assets/mixer-presets.json`. Each of the six roles (Structure, Typography, Motion, Material, Color, Interaction) has exactly one lead module.

Load only the files you need: the catalog plus the chosen `references/mNN-*.md` modules. Do not load all 20 at once.

## 4. Implement

- Prefer the dependency-free implementations in `assets/implementations/`. Copy `core.js` and the chosen module(s), then import them.
- Use the shared options from `assets/config-schema.json` (intensity, speed, duration, easing, trigger, seed, quality, reducedMotion, …). Do not invent option names.
- Every module returns `{ destroy() }`. Always call it when the component unmounts.
- Output format: follow `references/output-formats.md` (aspect ratios, video frame-based rendering, PNG sequence, etc.).
- Technology choice and dependency rules: `references/technical-guidelines.md`.

## 5. Verify before delivering

Run `references/quality-assurance.md`. Minimum checks:
- Signature motion is visually identifiable (state which signature you verified and how).
- Runs with no console errors; `destroy()` leaves no listeners or loops running.
- `prefers-reduced-motion` shows the final state with no looping motion.
- Phone width (375px) has no horizontal scroll and the content is readable.
- Score the result on the 10-point rubric. Fix anything under 8 before delivery.

Report what you actually tested. Never record an untested check as passed.

## 6. Honesty rules

- Original-site data was NOT verified in the build environment (see `references/source-manifest.md`). Every number in this skill is a recommended default unless marked otherwise. Do not present defaults as original values.
- The Rive runtime and `.riv` assets are not bundled. M19 uses an SVG state machine and says so.
- M18 without an audio source runs in simulation mode and displays that label. Never present simulated data as real audio analysis.

## 7. Reference map (load on demand)

| Need | File |
|---|---|
| Pick a module | `references/motion-catalog.md`, `references/motion-director.md` |
| Combine modules | `references/motion-mixer.md`, `assets/mixer-presets.json` |
| Which modules are compatible | `references/compatibility-matrix.md` |
| Visual quality, typography, color | `references/art-direction.md` |
| Stack, libraries, licensing | `references/technical-guidelines.md` |
| Output sizes, video, stills | `references/output-formats.md`, `assets/output-presets.json`; MP4 render: `scripts/render-video.mjs` (1920×1080 only) |
| Performance and accessibility | `references/performance-accessibility.md` |
| Testing and scoring | `references/quality-assurance.md` |
| What was and was not verified | `references/source-manifest.md`, `references/qa-report.md` |
| Parameter schema | `assets/config-schema.json`, `assets/motion-presets.json` |
| Module detail (23-section spec) | `references/mNN-<name>.md` |

## 8. Validation

Run `python3 scripts/validate-skill.py` and `python3 scripts/validate-config.py assets/motion-presets.json` before packaging. Both must pass.
