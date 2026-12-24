---
name: naya-design
description: Use for any NAYA UI in any country - the Worker App on phones, or the Admin Portal (back office, dashboard, data tables) on desktop. Covers designing, building, restyling or reviewing a screen, page, component, mockup or prototype, and picking NAYA colours, type, spacing or icons.
---

# NAYA design

One look for every NAYA product: the Worker App that workers use on their phone, and the Admin Portal that staff use on a desktop. They share the brand, tokens, principles and most components, and differ in layout. The references are the IND and PH Worker Apps and the PH Admin Portal. This skill covers how things look. It holds no country's features, rules, currency or wording.

## Choose the product first

| | Worker App | Admin Portal |
|---|---|---|
| Choose it for | Workers, a phone, a mobile screen, home, sign-up, salary, profile | Staff, operations, back office, a portal, desktop, a dashboard, a data table, a review queue |
| Guidelines | `references/mobile.md` | `references/desktop.md` |
| Whole screens to start from | `references/patterns.md` | `references/admin-patterns.md` |
| Components | `references/components.md` | `references/components.md` without those marked `For: Worker App`, and `references/admin-components.md` |
| Good and bad examples | `references/principles.md` | The same principles, with desktop examples in `references/admin-principles.md` |
| Reference screens | `ind-` and `ph-` | `ph-admin-` |
| Review at | 390 px wide | 1280 px wide, then 768 and 390 px |

Decide by who uses the screen, not by the size of the window. The Admin Portal on a phone is still the Admin Portal. If the request, the project's code or its existing screens do not make it clear, ask. If you cannot ask, choose the closest one and say which you chose. Never mix the two on one screen.

Read only the column you chose, and the shared files.

## Files

Paths are relative to this skill's folder.

- `assets/naya.css`: tokens and components in one file. This is the source of every value.
- `assets/icons.svg`: icon sprite (Lucide).
- `assets/tokens.json`: every token with its use.
- `assets/shadcn-theme.css`: maps the tokens to the variable names of Tailwind and shadcn/ui projects.
- `assets/naya-logo.png`: the colour logo, for white and light backgrounds.
- `assets/naya-logo-white.png`: the all-white logo, for the brand blue and its gradients. Never put the colour logo on blue, and do not box it in white.
- `references/components.md`: a copy-ready example of each shared component, and of the Worker App's own. Read it before writing any markup.
- `references/admin-components.md`: what the Admin Portal adds, such as the sidebar, data table, filters, pagination, dashboard numbers, forms and review dialog.
- `references/mobile.md` and `references/desktop.md`: layout, sizes and choice of components for each product.
- `references/patterns.md`: whole phone screens to start from (main tab, detail, form, settings, empty, end of a flow).
- `references/admin-patterns.md`: whole desktop pages to start from (dashboard, review queue, record list, report, settings form).
- `references/principles.md`: what makes a screen look good, with a good and a bad example of each principle and its review question. Read it before you design, and again for the design review.
- `references/admin-principles.md`: what each principle means on a desktop page, with examples.
- `references/principles/`: those examples as pictures. Phone examples show good on the left and bad on the right, `admin-` ones show good above bad. Look at them if you can open images.
- `references/foundations.md`: colour, type, spacing, shape and icon rules for both products, and known differences between the two worker apps. Read it when you design a new screen or review one.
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
  - `ph-admin-overview.png`: dashboard numbers and work queues
  - `ph-admin-review-queue.png`: a table with deadlines, tabs and a legend
  - `ph-admin-records.png`: search, a filter, tabs with counts and a table
  - `ph-admin-report.png`: numbers by day with a total
  - `ph-admin-review.png`: a dialog with a document beside its details
  - `ph-admin-form.png`: a dialog with a form and a history

## Steps

1. Choose the product as above, then find out which screen it is. Keep its features, content, order, wording and flow exactly as they are, unless you were asked to change them.
2. Read the product's guidelines and the design principles, and look at the closest reference screens. Decide what the one main thing on the screen is before you place anything.
3. Build with the components. In a project that has its own components, such as a React app, keep them and apply the tokens and measurements instead.
4. For a standalone page, include the contents of `assets/naya.css` and the symbols you need from `assets/icons.svg`, and load Inter.
5. If no component fits, combine existing ones and use only existing tokens. Say that the piece is new, so the team can decide whether to add it to the design system.
6. Do the design review below. Do not show the design before it passes.

## Design review

Do this every time, for a whole screen, a single component or a small change, and before you present anything. Correct tokens and components are not proof that a design looks good.

1. **Look.** Render the design at the widths of its product, 390 px for the Worker App and 1280 px for the Admin Portal, from top to bottom, and open the picture. Reading the code is not enough, because most of these faults only show on the rendered screen.
2. **Question.** Answer the review question of every principle in `references/principles.md` from the picture. Name what you see, such as "the amount leads", not only "yes". Compare with the closest reference screen: does this look like the same product? Then go through the checklist.
3. **Correct.** Fix every fault you find. Take something away first, then move it, then resize it. Add something only as the last choice.
4. **Look again.** Render and answer the questions again, because a fix can cause a new fault. Repeat until every principle passes.
5. **Report.** When you present the design, say in a line or two what the review changed and anything you left open. If it changed nothing, say that.

If you cannot render, go through the same questions on the code, work out sizes and positions from the values, and tell the person that you have not seen the design.

If the person asks for something that breaks a principle, do what they ask and say which principle it affects. If an existing screen already has a fault outside what you were asked to change, leave it and mention it.

## Rules

- Blue is for actions. Green, amber and red are for status. Never make a green main button.
- One primary button on a screen or in a dialog.
- White cards on the light grey surface, with the margins and gaps of the product's guidelines.
- A blue header, summary card and bottom navigation are for the Worker App. A sidebar, data tables and pagination are for the Admin Portal.
- Inter for everything, including large amounts and numbers. No second font.
- Outline icons from the Lucide set, one style throughout. No emoji as icons.
- Light mode only. No NAYA product has a dark mode.
- Do not copy features from one country's screens into another's. The reference screens show style, not requirements.

## Checklist

The principles cover how the screen looks. This covers the rest.

- Every colour, radius, shadow and size comes from a token.
- Touch targets are at least 44 px high, apart from chips and small buttons in rows, tables and pagination.
- In the Admin Portal, everything works with the keyboard, tables have real headings, and nothing is lost at 768 and 390 px.
- Status is shown in words as well as colour.
- The longest translation fits without cutting off. Indonesian and Tagalog run longer than English.
- Empty, loading, error and disabled states are covered where they can happen.
- Focus is visible, icon-only buttons have an `aria-label`, and inputs have labels.
