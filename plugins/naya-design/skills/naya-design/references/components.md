# Components

Plain HTML and CSS. They work in any framework, need no JavaScript, and hold no business rules. Put the class `naya` on the element that wraps the screen, then paste a snippet and change the text.

Icons: `<svg class="naya-icon" aria-hidden="true"><use href="icons.svg#house"/></svg>`. Point `href` at your copy of `icons.svg`. In React, use `lucide-react` with the same names.

Every component here is shared by the Worker App and the Admin Portal, unless it is marked `For: Worker App`. What only the Admin Portal needs is in [admin-components.md](admin-components.md).

The showcase website is built from this page. Each heading becomes a page there, with a live preview of every example.

## Buttons

Category: Actions

One primary button on a screen. Large (`--lg`) is for the main action of a page, the default size is for buttons inside a card, and small (`--sm`) is for a button in a row. Add `--block` for full width.

### Large, for the main action

```html
<button class="naya-btn naya-btn--lg naya-btn--block">Large primary</button>
<button class="naya-btn naya-btn--lg naya-btn--secondary naya-btn--block">Large secondary</button>
```

### Medium, inside a card

```html
<button class="naya-btn naya-btn--block">Primary</button>
<button class="naya-btn naya-btn--soft naya-btn--block">Soft</button>
<button class="naya-btn naya-btn--secondary naya-btn--block">Secondary</button>
<button class="naya-btn naya-btn--warning naya-btn--block">Warning</button>
<button class="naya-btn naya-btn--danger naya-btn--block">Danger</button>
```

### Small, in a row

```html
<div>
  <button class="naya-btn naya-btn--sm">Primary</button>
  <button class="naya-btn naya-btn--sm naya-btn--soft">Soft</button>
  <button class="naya-btn naya-btn--sm naya-btn--secondary">Secondary</button>
</div>
```

### With an icon

```html
<button class="naya-btn naya-btn--lg naya-btn--block"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#send"/></svg> Send</button>
```

### Loading

Set `aria-busy="true"` and say what is happening.

```html
<button class="naya-btn naya-btn--lg naya-btn--block" aria-busy="true"><svg class="naya-icon naya-spinner" aria-hidden="true"><use href="icons.svg#loader-circle"/></svg> Saving…</button>
```

### Disabled

```html
<button class="naya-btn naya-btn--lg naya-btn--block" disabled>Continue</button>
```

## Links and icon buttons

Category: Actions

A text link is for a small second action. An icon button always needs an `aria-label`.

### Text link

```html
<button class="naya-link">See all</button>
```

### Icon button

```html
<div>
  <button class="naya-iconbtn" aria-label="Back"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#chevron-left"/></svg></button>
  <button class="naya-iconbtn" aria-label="Search"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#search"/></svg></button>
</div>
```

## Quick actions

Category: Actions
For: Worker App

Three or four shortcuts in one card.

```html
<div class="naya-card naya-quick">
  <button class="naya-quick__item"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#briefcase"/></svg></span>Action one</button>
  <button class="naya-quick__item"><span class="naya-tile naya-tile--success"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#send"/></svg></span>Action two</button>
  <button class="naya-quick__item"><span class="naya-tile naya-tile--warning"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#file-text"/></svg></span>Action three</button>
</div>
```

## Text fields

Category: Forms

Add `naya-field--caps` for small capital labels on short sign-in forms.

### Default

```html
<label class="naya-field"><span class="naya-field__label">Label</span><input class="naya-input" placeholder="Placeholder"></label>
```

### Capital label and hint

```html
<label class="naya-field naya-field--caps"><span class="naya-field__label">Capital label</span><input class="naya-input" value="Typed text"><span class="naya-field__hint">A short hint.</span></label>
```

### Error

Set `aria-invalid="true"`, and say what is wrong and how to fix it.

```html
<label class="naya-field"><span class="naya-field__label">With an error</span><input class="naya-input" aria-invalid="true" aria-describedby="e1" value="Wrong value"><span class="naya-field__error" id="e1">Say what is wrong and how to fix it.</span></label>
```

### Locked

```html
<label class="naya-field"><span class="naya-field__label">Locked</span><input class="naya-input" readonly value="Cannot be changed"></label>
```

### Compact, inside a card

```html
<label class="naya-field"><span class="naya-field__label">Compact</span><input class="naya-input naya-input--compact" placeholder="Placeholder"></label>
```

### Long text

```html
<label class="naya-field"><span class="naya-field__label">Message</span><textarea class="naya-input" placeholder="Write here"></textarea></label>
```

## Select and search

Category: Forms



### Select

```html
<label class="naya-field"><span class="naya-field__label">Choose one</span><select class="naya-input"><option>First option</option><option>Second option</option></select></label>
```

### Search

```html
<div class="naya-search"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#search"/></svg><input class="naya-input" type="search" aria-label="Search" placeholder="Search"></div>
```

## Checkbox and slider

Category: Forms



### Checkbox

```html
<label class="naya-check"><input type="checkbox"><span>Text the person agrees to.</span></label>
```

### Slider

```html
<input class="naya-slider" type="range" aria-label="Amount" value="30">
```

## Choice cards

Category: Forms

For two to four options that need a short explanation.

```html
<label class="naya-choice"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#house"/></svg></span><span class="naya-row__main"><b class="naya-row__title">First choice</b><span class="naya-row__text">What it means</span></span><input type="radio" name="choice" checked></label>
<label class="naya-choice"><span class="naya-tile naya-tile--warning"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#wallet"/></svg></span><span class="naya-row__main"><b class="naya-row__title">Second choice</b><span class="naya-row__text">What it means</span></span><input type="radio" name="choice"></label>
```

## File upload

Category: Forms

Set `data-state="done"` once the file is uploaded.

### Empty

```html
<label class="naya-upload"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#upload"/></svg></span><span class="naya-row__main"><b class="naya-row__title">Add a file</b><span class="naya-row__text">Photo or PDF</span></span><input type="file" aria-label="Add a file"></label>
```

### Uploaded

```html
<label class="naya-upload" data-state="done"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#check"/></svg></span><span class="naya-row__main"><b class="naya-row__title">Uploaded</b></span><input type="file" aria-label="Replace the file"></label>
```

## Summary card

Category: Cards and lists
For: Worker App

One main number on blue, details below. Use at most one on a screen. The details and the action are optional.

### Full

```html
<section class="naya-summary">
  <div class="naya-summary__top">
    <div class="naya-overline">Label</div>
    <div class="naya-amount">1,234.00</div>
    <p class="naya-summary__note">Short note about the number</p>
  </div>
  <div class="naya-summary__details">
    <div>Detail one<b>Value</b></div>
    <div>Detail two<b>Value</b></div>
  </div>
  <button class="naya-summary__action"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#upload"/></svg> Related action</button>
</section>
```

### Number only

```html
<section class="naya-summary">
  <div class="naya-summary__top">
    <div class="naya-overline">Label</div>
    <div class="naya-amount">1,234.00</div>
    <p class="naya-summary__note">Short note about the number</p>
  </div>
</section>
```

## Cards

Category: Cards and lists

`naya-card` is the default. Add `naya-card--roomy` for more padding, `naya-card--list` around rows, or `naya-card--feature` for the soft blue and green background.

### Default

```html
<section class="naya-card">
  <h3 class="naya-card__title">Question or title</h3>
  <p class="naya-card__text">One line that explains it.</p>
  <div class="naya-card__actions">
    <button class="naya-btn naya-btn--soft naya-btn--block">Main answer</button>
    <button class="naya-btn naya-btn--warning naya-btn--block">Partly</button>
    <button class="naya-btn naya-btn--danger naya-btn--block">No</button>
  </div>
</section>
```

### Feature

```html
<section class="naya-card naya-card--feature naya-card__row">
  <span class="naya-tile naya-tile--solid"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#shield-check"/></svg></span>
  <div class="naya-card__main"><h3 class="naya-card__title">Feature name</h3><p class="naya-card__text">What it does in one line</p></div>
  <span class="naya-pill naya-pill--success">Active</span>
</section>
```

### Roomy

```html
<section class="naya-card naya-card--roomy">
  <h3 class="naya-card__title">Title</h3>
  <p class="naya-card__text">More padding for text to read.</p>
</section>
```

## List rows

Category: Cards and lists

A row that opens another screen ends with a chevron. A row that shows a state ends with a pill or a value.

```html
<div class="naya-card naya-card--list">
  <a class="naya-row" href="#">
    <span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#user"/></svg></span>
    <span class="naya-row__main"><b class="naya-row__title">Row that opens a screen</b><span class="naya-row__text">Supporting text</span></span>
    <svg class="naya-icon" aria-hidden="true"><use href="icons.svg#chevron-right"/></svg>
  </a>
  <div class="naya-row">
    <span class="naya-row__main"><b class="naya-row__title">Row with a status</b><span class="naya-row__text">Supporting text</span></span>
    <span class="naya-pill naya-pill--info">In progress</span>
  </div>
  <div class="naya-row">
    <span class="naya-row__main"><b class="naya-row__title">Row with a value</b><span class="naya-row__text">Supporting text</span></span>
    <span class="naya-row__value">1,234.00</span>
  </div>
</div>
```

## Section header

Category: Cards and lists

Starts each group of content on a screen.

```html
<div class="naya-section"><h2 class="naya-section__title">Section title</h2><a class="naya-link" href="#">See all</a></div>
```

## Icon tiles and avatar

Category: Cards and lists

Tiles are round next to text, and square with soft corners in quick actions.

### Tiles

```html
<div class="naya-card__row">
  <span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#user"/></svg></span>
  <span class="naya-tile naya-tile--success"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#check"/></svg></span>
  <span class="naya-tile naya-tile--warning"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#clock"/></svg></span>
  <span class="naya-tile naya-tile--danger"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#triangle-alert"/></svg></span>
  <span class="naya-tile naya-tile--solid"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#shield-check"/></svg></span>
</div>
```

### Avatar

```html
<span class="naya-avatar">AB</span>
```

## App header

Category: Navigation
For: Worker App

Blue header for the main tabs. Use the top bar on every other screen.

```html
<header class="naya-hero">
  <span class="naya-avatar">AB</span>
  <div class="naya-hero__main"><small class="naya-hero__hello">Welcome back</small><b class="naya-hero__name">First name</b></div>
  <div class="naya-tabs naya-tabs--inline" role="group" aria-label="Language">
    <button class="naya-tabs__item" aria-pressed="false">L1</button>
    <button class="naya-tabs__item" aria-pressed="true">L2</button>
  </div>
  <button class="naya-iconbtn" aria-label="Notifications, new"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#bell"/></svg><span class="naya-iconbtn__dot"></span></button>
</header>
```

## Top bar

Category: Navigation
For: Worker App

For every screen that is not a main tab.

```html
<header class="naya-topbar">
  <button class="naya-iconbtn" aria-label="Back"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#chevron-left"/></svg></button>
  <h1 class="naya-topbar__title">Screen title</h1>
  <button class="naya-iconbtn" aria-label="Save"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#bookmark"/></svg></button>
</header>
```

## Bottom navigation

Category: Navigation
For: Worker App

Four or five items. The raised centre item is for the app's most important tab, and each country chooses its own items.

```html
<nav class="naya-nav" aria-label="Main">
  <a class="naya-nav__item" href="#" aria-current="page"><span class="naya-nav__icon"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#house"/></svg></span>Home</a>
  <a class="naya-nav__item" href="#"><span class="naya-nav__icon"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#wallet"/></svg></span>Second</a>
  <a class="naya-nav__item naya-nav__item--main" href="#"><span class="naya-nav__icon"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#briefcase"/></svg></span>Main</a>
  <a class="naya-nav__item" href="#"><span class="naya-nav__icon"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#file-text"/></svg></span>Fourth</a>
  <a class="naya-nav__item" href="#"><span class="naya-nav__icon"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#user"/></svg></span>Account</a>
</nav>
```

## Tabs and chips

Category: Navigation

Tabs switch the content below. Chips filter a list.

### Tabs

```html
<div class="naya-tabs" role="tablist">
  <button class="naya-tabs__item" role="tab" aria-selected="true">First</button>
  <button class="naya-tabs__item" role="tab" aria-selected="false">Second</button>
  <button class="naya-tabs__item" role="tab" aria-selected="false">Third</button>
</div>
```

### Inline tabs

```html
<div class="naya-tabs naya-tabs--inline" role="tablist">
  <button class="naya-tabs__item" role="tab" aria-selected="true">One</button>
  <button class="naya-tabs__item" role="tab" aria-selected="false">Two</button>
</div>
```

### Filter chips

```html
<div class="naya-chips" role="group" aria-label="Filter">
  <button class="naya-chip" aria-pressed="true">All</button>
  <button class="naya-chip" aria-pressed="false">Filter one</button>
  <button class="naya-chip" aria-pressed="false">Filter two</button>
</div>
```

## Pills

Category: Status and feedback

For status only. A pill is never a button.

```html
<div>
  <span class="naya-pill">Neutral</span>
  <span class="naya-pill naya-pill--info">Info</span>
  <span class="naya-pill naya-pill--success">Success</span>
  <span class="naya-pill naya-pill--warning">Warning</span>
  <span class="naya-pill naya-pill--danger">Danger</span>
</div>
```

## Notices

Category: Status and feedback

One short message inside a screen or card.

```html
<p class="naya-notice">Helpful information.</p>
<p class="naya-notice naya-notice--success">Something went well.</p>
<p class="naya-notice naya-notice--warning">Something needs attention.</p>
<p class="naya-notice naya-notice--danger">Something is wrong.</p>
```

## Progress

Category: Status and feedback

Set `--value` from 0 to 100.

### Bar

```html
<div class="naya-progress" role="progressbar" aria-label="Progress" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" style="--value:60"></div>
```

### Ring

```html
<div class="naya-ring" style="--value:60"><div class="naya-ring__inner"><b>13</b>days</div></div>
```

### Form steps

```html
<div class="naya-stepbar" role="img" aria-label="Step 1 of 3"><i data-state="done"></i><i></i><i></i></div>
```

### Milestones

```html
<div class="naya-card">
  <ol class="naya-steps">
    <li class="naya-steps__item" data-state="done"><span class="naya-steps__dot"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#check"/></svg></span>Done</li>
    <li class="naya-steps__item" data-state="current" aria-current="step"><span class="naya-steps__dot"></span>Now</li>
    <li class="naya-steps__item"><span class="naya-steps__dot"></span>Next</li>
  </ol>
</div>
```

## Empty state

Category: Status and feedback

Say what is missing, why, and what to do next.

### Empty

```html
<section class="naya-card naya-empty">
  <span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#shield-check"/></svg></span>
  <h2 class="naya-empty__title">Nothing here yet</h2>
  <p class="naya-empty__text">When this will fill up, in one or two lines.</p>
  <button class="naya-btn">Next step</button>
</section>
```

### Loading

While a card is waiting for its content.

```html
<section class="naya-card naya-empty" aria-busy="true">
  <span class="naya-tile"><svg class="naya-icon naya-spinner" aria-hidden="true"><use href="icons.svg#loader-circle"/></svg></span>
  <p class="naya-empty__text">Loading…</p>
</section>
```

## Result

Category: Status and feedback
For: Worker App

For the end of a flow, above a title and a large button.

```html
<div class="naya-result"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#check"/></svg></div>
```

## Dialog and bottom sheet

Category: Status and feedback

Use a native `<dialog>` and open it with `showModal()`. Add `naya-dialog--sheet` for a sheet at the bottom.

### Dialog

```html
<dialog class="naya-dialog">
  <h2 class="naya-dialog__title">Confirm this?</h2>
  <p class="naya-subtitle">What happens next.</p>
  <div class="naya-card__actions">
    <button class="naya-btn naya-btn--block">Yes, continue</button>
    <button class="naya-btn naya-btn--secondary naya-btn--block">Cancel</button>
  </div>
</dialog>
```

### Bottom sheet

```html
<dialog class="naya-dialog naya-dialog--sheet">
  <h2 class="naya-dialog__title">Confirm this?</h2>
  <p class="naya-subtitle">What happens next.</p>
  <div class="naya-card__actions">
    <button class="naya-btn naya-btn--block">Yes, continue</button>
    <button class="naya-btn naya-btn--secondary naya-btn--block">Cancel</button>
  </div>
</dialog>
```
