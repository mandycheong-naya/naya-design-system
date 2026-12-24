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
- `references/principles.md`: what makes a screen look good, with a good and a bad example of each principle and its review question. Read it before you design, and again for the design review.
- `references/principles/`: those examples as pictures, good on the left and bad on the right. Look at them if you can open images.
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
2. Read the design principles and look at the closest reference screens. Decide what the one main thing on the screen is before you place anything.
3. Build with the components. In a project that has its own components, such as a React app, keep them and apply the tokens and measurements instead.
4. For a standalone page, include the contents of `assets/naya.css` and the symbols you need from `assets/icons.svg`, and load Inter.
5. If no component fits, combine existing ones and use only existing tokens. Say that the piece is new, so the team can decide whether to add it to the design system.
6. Do the design review below. Do not show the design before it passes.

## Design review

Do this every time, for a whole screen, a single component or a small change, and before you present anything. Correct tokens and components are not proof that a design looks good.

1. **Look.** Render the design at 390 px wide, from top to bottom, and open the picture. Reading the code is not enough, because most of these faults only show on the rendered screen.
2. **Question.** Answer the review question of every principle in `references/principles.md` from the picture. Name what you see, such as "the amount leads", not only "yes". Compare with the closest reference screen: does this look like the same product? Then go through the checklist.
3. **Correct.** Fix every fault you find. Take something away first, then move it, then resize it. Add something only as the last choice.
4. **Look again.** Render and answer the questions again, because a fix can cause a new fault. Repeat until every principle passes.
5. **Report.** When you present the design, say in a line or two what the review changed and anything you left open. If it changed nothing, say that.

If you cannot render, go through the same questions on the code, work out sizes and positions from the values, and tell the person that you have not seen the design.

If the person asks for something that breaks a principle, do what they ask and say which principle it affects. If an existing screen already has a fault outside what you were asked to change, leave it and mention it.

## Rules

- Blue is for actions. Green, amber and red are for status. Never make a green main button.
- One large primary button and at most one summary card on a screen.
- White cards on the light grey surface, 16 px side margins, 20 px between sections.
- Inter for everything, including large amounts and numbers. No second font.
- Outline icons from the Lucide set, one style throughout. No emoji as icons.
- Light mode only. Neither app has a dark mode.
- Do not copy features from one country's screens into another's. The reference screens show style, not requirements.

## Checklist

The principles cover how the screen looks. This covers the rest.

- Every colour, radius, shadow and size comes from a token.
- Touch targets are at least 44 px high, apart from chips and small row buttons.
- Status is shown in words as well as colour.
- The longest translation fits without cutting off. Indonesian and Tagalog run longer than English.
- Empty, loading, error and disabled states are covered where they can happen.
- Focus is visible, icon-only buttons have an `aria-label`, and inputs have labels.
