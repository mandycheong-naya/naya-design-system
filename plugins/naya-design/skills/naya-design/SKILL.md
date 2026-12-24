---
name: naya-design
description: Use for any NAYA worker app UI in any country (Indonesia, Philippines or a new one) - designing, building, restyling or reviewing a screen, component, mockup or prototype, or picking NAYA colours, type, spacing or icons.
---

# NAYA design

Shared look for every NAYA worker app. The reference is the IND Worker App; the PH Worker App already follows it. This skill covers how things look. It holds no country's features, rules, currency or wording.

## Files

Paths are relative to this skill's folder.

- `assets/naya.css`: tokens and components in one file. This is the source of every value.
- `assets/icons.svg`: icon sprite (Lucide).
- `assets/tokens.json`: every token with its use.
- `assets/shadcn-theme.css`: maps the tokens to the variable names of Tailwind and shadcn/ui projects.
- `assets/naya-logo.png`: the colour logo, for white and light backgrounds.
- `assets/naya-logo-white.png`: the all-white logo, for the brand blue and its gradients. Never put the colour logo on blue, and do not box it in white.
- `references/components.md`: a copy-ready example of each component. Read it before writing any markup.
- `references/patterns.md`: whole-screen layouts to start from (main tab, detail, form, settings, empty, end of a flow).
- `references/foundations.md`: colour, type, spacing and layout rules, and known differences between the two apps. Read it when you design a new screen or review one.
- `references/screens/`: real screens, shown with the current font and colours. Open the closest one or two before you design.
  - `ph-home.png`: header, summary card, steps, quick actions, list
  - `ind-money.png`: summary card, feature card, section headers
  - `ph-salary.png`: a detail screen with a ring, a slider and many numbers
  - `ph-shield.png`: a long detail screen
  - `ph-account.png`: profile and grouped settings
  - `ind-form.png`: a form with locked fields
  - `ph-sign-up.png`: the first step of a form
  - `ph-verify.png`: a form step with an upload
  - `ind-notifications.png`: a feed with filter chips
  - `ind-consent.png`: consent with a checkbox
  - `ind-empty-state.png`: a screen with nothing in it yet

## Steps

1. Find out which app and which screen. Keep its features, content, order, wording and flow exactly as they are, unless you were asked to change them.
2. Look at the closest reference screens.
3. Build with the components. In a project that has its own components, such as a React app, keep them and apply the tokens and measurements instead.
4. For a standalone page, include the contents of `assets/naya.css` and the symbols you need from `assets/icons.svg`, and load Inter.
5. If no component fits, combine existing ones and use only existing tokens. Say that the piece is new, so the team can decide whether to add it to the design system.
6. Look at the rendered result at 390 px wide, then go through the checklist.

## Rules

- Blue is for actions. Green, amber and red are for status. Never make a green main button.
- One large primary button and at most one summary card on a screen.
- White cards on the light grey surface, 16 px side margins, 20 px between sections.
- Inter for everything, including large amounts and numbers. No second font.
- Outline icons from the Lucide set, one style throughout. No emoji as icons.
- Light mode only. Neither app has a dark mode.
- Do not copy features from one country's screens into another's. The reference screens show style, not requirements.

## Checklist

- Every colour, radius, shadow and size comes from a token.
- Touch targets are at least 44 px high, apart from chips and small row buttons.
- Status is shown in words as well as colour.
- The longest translation fits without cutting off. Indonesian and Tagalog run longer than English.
- Empty, loading, error and disabled states are covered where they can happen.
- Focus is visible, icon-only buttons have an `aria-label`, and inputs have labels.
