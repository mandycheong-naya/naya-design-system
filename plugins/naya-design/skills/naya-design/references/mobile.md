# Mobile guidelines: Worker App

For the app workers use on their phone, in any country. The person is often in a hurry, does one thing at a time, and may be new to apps. Shared colour, type, shape and icon rules are in [foundations.md](foundations.md).

## Layout

- Design at 390 px wide. Content sits 16 px from each side.
- 20 px between sections, 8 px between stacked buttons, 12 px between an icon and its text.
- Main tabs: blue app header, content, bottom navigation. Other screens: white top bar with a back button.
- The phone's status bar (time and battery) continues the header: one gradient behind both on a main tab, white above a white top bar. Never a separate shade.
- Order on a main tab: the one thing the person needs now, then shortcuts, then lists.

## Components

- One large primary button (54 px) and at most one summary card on a screen.
- Lists of rows, never tables. A list that needs columns to make sense needs a detail screen instead.
- Dialogs are 358 px wide. A longer choice opens as a bottom sheet.
- Touch targets are at least 44 px high, apart from chips and small row buttons.

## Start from

`patterns.md` for whole screens, `components.md` for the parts, and the `ind-` screens and the `ph-` ones without `admin` in `screens/`.
