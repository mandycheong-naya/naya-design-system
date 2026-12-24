# Design principles

Using the right tokens and components is not enough. A screen can follow all of them and still look crowded, uneven or decorated. These eight principles say what makes a NAYA screen look good. They describe the look NAYA already has and add no new style.

They apply to the Worker App and the Admin Portal alike. The examples here are phone screens. For a desktop page, read [admin-principles.md](admin-principles.md) as well.

Each principle has a rule, the faults to avoid, one question for the design review, and a good and a bad example. The bad examples use inline styles to show the fault, so never copy from them. The pictures show the good example on the left and the bad one on the right.

If a screen breaks a principle, take something away before you add or restyle anything.

## One clear focus

Category: Visual hierarchy and composition

Each screen has one thing the person came for. Give it the most size, weight or colour, put it first, and let everything else step back. Order the rest by how soon the person needs it. Use three levels of text at most in one card: the main line, the supporting line and a label.

**Avoid**

- Two or more large primary buttons, or a second summary card.
- Several headings or numbers at the same large size.
- Bold on everything, so nothing stands out.
- The main action below less important content that could follow it.

**Review question:** Look at the picture for one second. Is it obvious what comes first, and is that the thing the person came for?

Picture: `principles/one-clear-focus.png`

### Do

One number leads. The details are quieter, and one button is the next step.

```html
<section class="naya-summary">
  <div class="naya-summary__top">
    <div class="naya-overline">This month</div>
    <div class="naya-amount">1,234.00</div>
    <p class="naya-summary__note">Arrives on 7 December</p>
  </div>
</section>
<div class="naya-card naya-card--list">
  <a class="naya-row" href="#"><span class="naya-row__main"><b class="naya-row__title">Payslip</b><span class="naya-row__text">Ready to read</span></span><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#chevron-right"/></svg></a>
  <a class="naya-row" href="#"><span class="naya-row__main"><b class="naya-row__title">Payment account</b><span class="naya-row__text">Ending 4021</span></span><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#chevron-right"/></svg></a>
</div>
<button class="naya-btn naya-btn--lg naya-btn--block">Confirm I got it</button>
```

### Don't

Four loud things ask for attention at once, so none of them leads.

```html
<section class="naya-card"><h3 style="font-size:22px;font-weight:700;color:var(--naya-color-primary)">This month 1,234.00</h3><b>Arrives on 7 December</b></section>
<section class="naya-card"><h3 style="font-size:22px;font-weight:700;color:var(--naya-color-primary)">Payslip</h3><b>Ready to read</b></section>
<section class="naya-card"><h3 style="font-size:22px;font-weight:700;color:var(--naya-color-primary)">Payment account</h3><b>Ending 4021</b></section>
<button class="naya-btn naya-btn--lg naya-btn--block">Confirm I got it</button>
<button class="naya-btn naya-btn--lg naya-btn--block">Read the payslip</button>
```

## Everything lines up

Category: Alignment, spacing and proportions

Text shares one left edge, values share one right edge, and the same kind of thing has the same size everywhere on the screen. Use the spacing steps only: 16 px at the sides, 20 px between sections, 12 px between an icon and its text, 8 px between stacked buttons. Things that belong together sit closer than things that do not.

**Avoid**

- Mixing centred and left-aligned text in one list or card. Centre only an empty state or a result.
- Gaps chosen by eye, such as 9 px here and 23 px there.
- Icon tiles, buttons or cards of the same kind in different sizes.
- Columns that wrap differently, so their values no longer sit on one line.

**Review question:** Draw a line down the left edge of the text and the right edge of the values. Does everything sit on it, and are equal things equally spaced?

Picture: `principles/everything-lines-up.png`

### Do

One left edge, one right edge, equal rows.

```html
<div class="naya-card naya-card--list">
  <div class="naya-row"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#wallet"/></svg></span><span class="naya-row__main"><b class="naya-row__title">Basic pay</b><span class="naya-row__text">Every month</span></span><span class="naya-row__value">1,000.00</span></div>
  <div class="naya-row"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#coins"/></svg></span><span class="naya-row__main"><b class="naya-row__title">Allowance</b><span class="naya-row__text">Food and travel</span></span><span class="naya-row__value">184.00</span></div>
  <div class="naya-row"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#clock"/></svg></span><span class="naya-row__main"><b class="naya-row__title">Overtime</b><span class="naya-row__text">4 hours</span></span><span class="naya-row__value">50.00</span></div>
</div>
```

### Don't

Three rows with three sets of gaps, tile sizes and alignments.

```html
<div class="naya-card naya-card--list">
  <div class="naya-row" style="gap:6px"><span class="naya-tile" style="width:52px;height:52px"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#wallet"/></svg></span><span class="naya-row__main"><b class="naya-row__title">Basic pay</b><span class="naya-row__text">Every month</span></span><span class="naya-row__value" style="margin-right:22px">1,000.00</span></div>
  <div class="naya-row" style="gap:23px;padding:22px 0 9px 14px"><span class="naya-tile" style="width:32px;height:32px"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#coins"/></svg></span><span class="naya-row__main" style="text-align:center"><b class="naya-row__title">Allowance</b><span class="naya-row__text">Food and travel</span></span><span class="naya-row__value">184.00</span></div>
  <div class="naya-row" style="gap:16px;padding:7px 0 19px"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#clock"/></svg></span><span class="naya-row__main"><b class="naya-row__title" style="font-size:17px">Overtime</b><span class="naya-row__text">4 hours</span></span><span class="naya-row__value" style="align-self:flex-end;margin-right:9px">50.00</span></div>
</div>
```

## Colour and icons have a job

Category: Purposeful use of colour and iconography

Blue says "you can act on this". Green, amber and red say how something stands. Everything else stays neutral. An icon stays only if it helps someone find or recognise the thing faster than the words alone, and it must show what the words say. Quick actions are the one place where tile colours only tell shortcuts apart.

**Avoid**

- A different colour for each row, only to look lively.
- Green, amber or red on something that has no status.
- Blue text that is not a link, or a green main button.
- An icon in front of every line, or an icon that does not match its words.
- The same icon for two different things on one screen.

**Review question:** Point at each colour and each icon and say its job in a few words. Can you, for every one?

Picture: `principles/colour-and-icons-have-a-job.png`

### Do

Tiles stay blue, and the only other colour is a real status.

```html
<div class="naya-card naya-card--list">
  <div class="naya-row"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#file-text"/></svg></span><span class="naya-row__main"><b class="naya-row__title">Contract</b><span class="naya-row__text">Signed on 3 March</span></span><span class="naya-pill naya-pill--success">Done</span></div>
  <div class="naya-row"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#id-card"/></svg></span><span class="naya-row__main"><b class="naya-row__title">ID card</b><span class="naya-row__text">Send a new photo</span></span><span class="naya-pill naya-pill--warning">Needs you</span></div>
  <div class="naya-row"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#house"/></svg></span><span class="naya-row__main"><b class="naya-row__title">Home address</b><span class="naya-row__text">Added on 4 March</span></span><span class="naya-pill naya-pill--success">Done</span></div>
</div>
```

### Don't

Red says "problem" on a finished contract, green says "done" on something that needs work, and purple says nothing.

```html
<div class="naya-card naya-card--list">
  <div class="naya-row"><span class="naya-tile naya-tile--danger"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#file-text"/></svg></span><span class="naya-row__main"><b class="naya-row__title">Contract</b><span class="naya-row__text">Signed on 3 March</span></span><span class="naya-pill naya-pill--info">Done</span></div>
  <div class="naya-row"><span class="naya-tile naya-tile--success"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#id-card"/></svg></span><span class="naya-row__main"><b class="naya-row__title">ID card</b><span class="naya-row__text">Send a new photo</span></span><span class="naya-pill naya-pill--success">Needs you</span></div>
  <div class="naya-row"><span class="naya-tile" style="background:#f0e6ff;color:#7a3ff2"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#house"/></svg></span><span class="naya-row__main"><b class="naya-row__title" style="color:#7a3ff2">Home address</b><span class="naya-row__text">Added on 4 March</span></span><span class="naya-pill naya-pill--danger">Done</span></div>
</div>
```

### Do

One icon, for the action. The words carry the rest.

```html
<section class="naya-card">
  <h3 class="naya-card__title">Add your contract</h3>
  <p class="naya-card__text">A clear photo of every page. We check it within two days.</p>
  <div class="naya-card__actions"><button class="naya-btn naya-btn--block"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#upload"/></svg> Choose a photo</button></div>
</section>
```

### Don't

An icon on every line. Some do not even match the words, and none helps.

```html
<section class="naya-card">
  <h3 class="naya-card__title" style="display:flex;align-items:center;gap:8px"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#briefcase"/></svg>Add your contract<svg class="naya-icon" aria-hidden="true"><use href="icons.svg#info"/></svg></h3>
  <p class="naya-card__text" style="display:flex;align-items:center;gap:8px"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#camera"/></svg>A clear photo of every page.</p>
  <p class="naya-card__text" style="display:flex;align-items:center;gap:8px"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#graduation-cap"/></svg>We check it within two days.</p>
  <div class="naya-card__actions"><button class="naya-btn naya-btn--block"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#upload"/></svg> Choose a photo <svg class="naya-icon" aria-hidden="true"><use href="icons.svg#chevron-right"/></svg></button></div>
</section>
```

## The right amount on each screen

Category: Visual density

Show what the person needs for the next step, and put the rest one tap away. A card explains one thing. Keep body text at 14 px and supporting text at 12 px: if it only fits when it is smaller, there is too much of it. The opposite is a fault too. A card with one short line and a lot of empty space should be a row or a line of text.

**Avoid**

- Text below 11 px, or padding squeezed under the spacing steps to fit more in.
- Every field of a record on the first screen.
- More than one line of supporting text in a row.
- The same fact twice, such as a status in the text and again in a pill.
- Large empty cards that push the content off the screen.

**Review question:** Cover each item in turn. Would the person miss it on this screen? Then check that nothing was made smaller to fit.

Picture: `principles/the-right-amount-on-each-screen.png`

### Do

The three facts that matter now, and a way to the rest.

```html
<div class="naya-section"><h2 class="naya-section__title">Your job</h2><a class="naya-link" href="#">See all details</a></div>
<div class="naya-card naya-card--list">
  <div class="naya-row"><span class="naya-row__main"><b class="naya-row__title">Start date</b><span class="naya-row__text">5 January</span></span></div>
  <div class="naya-row"><span class="naya-row__main"><b class="naya-row__title">Pay day</b><span class="naya-row__text">The 7th of each month</span></span></div>
  <div class="naya-row"><span class="naya-row__main"><b class="naya-row__title">Rest day</b><span class="naya-row__text">Sunday</span></span></div>
</div>
```

### Don't

Everything on record, made small enough to fit.

```html
<div class="naya-section"><h2 class="naya-section__title">Your job</h2><span class="naya-pill naya-pill--success">Active</span></div>
<section class="naya-card" style="padding:8px">
  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px 6px;font-size:9px;line-height:1.25">
    <div>Status<br><b>Active</b></div>
    <div>Start date<br><b>5 Jan 2027</b></div>
    <div>End date<br><b>4 Jan 2029</b></div>
    <div>Pay day<br><b>The 7th</b></div>
    <div>Rest day<br><b>Sunday</b></div>
    <div>Job number<br><b>A-20931-7</b></div>
    <div>Type<br><b>Full time</b></div>
    <div>Notice<br><b>1 month</b></div>
    <div>Signed on<br><b>3 Mar 2026</b></div>
    <div>Created<br><b>1 Mar 2026</b></div>
    <div>Last change<br><b>9 Mar 2026</b></div>
    <div>Version<br><b>4</b></div>
  </div>
  <p style="margin-top:6px;font-size:9px;line-height:1.25">Your job is active. It started on 5 January 2027 and ends on 4 January 2029. Changes can take up to two days to appear here.</p>
  <div style="display:flex;gap:4px;margin-top:6px"><button class="naya-btn naya-btn--sm naya-btn--soft">Edit</button><button class="naya-btn naya-btn--sm naya-btn--secondary">Share</button><button class="naya-btn naya-btn--sm naya-btn--secondary">Print</button></div>
</section>
```

## No decoration for its own sake

Category: Unnecessary decorative elements

If something can be removed and the screen says the same, remove it. NAYA already has its decoration, and it is enough: the thin rings in the blue app header, the blue bar beside a section title, the soft gradient of a feature card, and the blue of the summary card. Use each only in its own component and do not add others.

**Avoid**

- Blobs, waves, dots, sparkles, confetti, glows or blurred shapes.
- A gradient, a coloured stripe or an extra outline on a normal card.
- Illustrations or emoji that only fill space.
- The header rings copied onto a card, a button or a page background.

**Review question:** For each shape that is not text, an icon, a control or a card: which approved component does it come from? If none, remove it.

Picture: `principles/no-decoration-for-its-own-sake.png`

### Do

The feature card as it is. Its soft gradient is enough.

```html
<section class="naya-card naya-card--feature naya-card__row">
  <span class="naya-tile naya-tile--solid"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#shield-check"/></svg></span>
  <div class="naya-card__main"><h3 class="naya-card__title">You are covered</h3><p class="naya-card__text">Until 4 January 2029</p></div>
</section>
```

### Don't

Blobs, a glow, a stripe and sparkles, and the message is no clearer.

```html
<section class="naya-card naya-card--feature naya-card__row" style="overflow:hidden;border-left:6px solid #2cc06e;box-shadow:0 0 28px rgba(6,96,220,.45)">
  <i style="position:absolute;right:46px;top:8px;width:64px;height:64px;border-radius:50%;background:rgba(44,192,110,.35);filter:blur(6px)"></i>
  <i style="position:absolute;right:14px;bottom:10px;width:46px;height:46px;border-radius:50%;background:rgba(6,96,220,.25)"></i>
  <i style="position:absolute;left:88px;bottom:4px;width:90px;height:10px;border-radius:9px;background:rgba(6,96,220,.18)"></i>
  <span class="naya-tile naya-tile--solid"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#shield-check"/></svg></span>
  <div class="naya-card__main" style="position:relative"><h3 class="naya-card__title">You are covered ✨🎉</h3><p class="naya-card__text">Until 4 January 2029 ✨</p></div>
</section>
```

## One icon, shown once

Category: Duplicated foreground and background icons

An icon appears once for each thing, in the foreground, in its tile or button. Never repeat it as a large faded shape behind the content. The copy adds no meaning, sits behind the text and makes it harder to read.

**Avoid**

- A large pale copy of the icon behind the card, also called a watermark or ghost icon.
- The same icon in the tile and again beside the title or in the pill.
- A logo repeated in the background.

**Review question:** Is any icon, logo or drawing on the screen twice for the same thing, at any size or opacity?

Picture: `principles/one-icon-shown-once.png`

### Do

One shield, in its tile.

```html
<section class="naya-card naya-card--feature naya-card__row">
  <span class="naya-tile naya-tile--solid"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#shield-check"/></svg></span>
  <div class="naya-card__main"><h3 class="naya-card__title">You are covered</h3><p class="naya-card__text">Until 4 January 2029</p></div>
</section>
```

### Don't

The same shield again, large and faded behind the text.

```html
<section class="naya-card naya-card--feature naya-card__row" style="overflow:hidden">
  <svg class="naya-icon" aria-hidden="true" style="position:absolute;right:16px;top:6px;width:64px;height:64px;opacity:.16;color:var(--naya-color-primary)"><use href="icons.svg#shield-check"/></svg>
  <span class="naya-tile naya-tile--solid"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#shield-check"/></svg></span>
  <div class="naya-card__main"><h3 class="naya-card__title">You are covered</h3><p class="naya-card__text">Until 4 January 2029</p></div>
</section>
```

## Nothing cut off by accident

Category: Cropped decorative graphics

Every icon, picture and drawing is shown whole, with space around it. The rings of the blue app header are the only graphic that runs past an edge, and they do so because they are drawn as a pattern. A photo may be cropped inside its frame, as long as its subject stays whole. A list may continue below the screen, because it scrolls.

**Avoid**

- An icon or drawing half outside its card.
- A shape pushed past the corner with a negative position.
- A badge, focus outline or shadow cut by the card around it.
- A long word, amount or button label cut at the edge.

**Review question:** Follow the four edges of the screen and of each card. Is anything cut there, apart from the header rings?

Picture: `principles/nothing-cut-off-by-accident.png`

### Do

The whole blue area belongs to the number.

```html
<section class="naya-summary">
  <div class="naya-summary__top">
    <div class="naya-overline">This month</div>
    <div class="naya-amount">1,234.00</div>
    <p class="naya-summary__note">Arrives on 7 December</p>
  </div>
</section>
```

### Don't

A wallet and a coin, both cut by the card. It looks like a mistake.

```html
<section class="naya-summary">
  <div class="naya-summary__top" style="position:relative;overflow:hidden">
    <svg class="naya-icon" aria-hidden="true" style="position:absolute;right:-34px;bottom:-38px;width:140px;height:140px;opacity:.3"><use href="icons.svg#wallet"/></svg>
    <svg class="naya-icon" aria-hidden="true" style="position:absolute;right:70px;top:-26px;width:58px;height:58px;opacity:.3"><use href="icons.svg#coins"/></svg>
    <div class="naya-overline">This month</div>
    <div class="naya-amount">1,234.00</div>
    <p class="naya-summary__note">Arrives on 7 December</p>
  </div>
</section>
```

## Few cards, one shadow

Category: Excessive cards, shadows and competing elements

A card groups things that belong together, so three rows about one subject are one card with dividers. Cards never sit inside cards. Every card has the same soft shadow, and only the primary button and the centre navigation button are raised above it. A heading or a short line of text needs no card at all.

**Avoid**

- A separate card for each row of one list.
- A card, or a box with its own border and shadow, inside a card.
- Stronger or coloured shadows to make something stand out.
- Several banners, badges or notices competing on one screen. Keep the most important one.

**Review question:** Remove the edges of each card in your mind. If the content still groups by itself, the card was not needed. Do all the shadows match?

Picture: `principles/few-cards-one-shadow.png`

### Do

One subject, one card, thin dividers.

```html
<div class="naya-section"><h2 class="naya-section__title">Documents</h2></div>
<div class="naya-card naya-card--list">
  <a class="naya-row" href="#"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#file-text"/></svg></span><span class="naya-row__main"><b class="naya-row__title">Contract</b><span class="naya-row__text">Signed</span></span><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#chevron-right"/></svg></a>
  <a class="naya-row" href="#"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#id-card"/></svg></span><span class="naya-row__main"><b class="naya-row__title">ID card</b><span class="naya-row__text">Checked</span></span><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#chevron-right"/></svg></a>
  <a class="naya-row" href="#"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#wallet"/></svg></span><span class="naya-row__main"><b class="naya-row__title">Payment account</b><span class="naya-row__text">Ending 4021</span></span><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#chevron-right"/></svg></a>
</div>
```

### Don't

Boxes in boxes, three kinds of shadow, and a banner and badges on top.

```html
<section class="naya-card" style="box-shadow:var(--naya-shadow-pop)">
  <p class="naya-notice naya-notice--warning" style="box-shadow:0 6px 14px rgba(138,90,0,.25)">New documents are here!</p>
  <div class="naya-card" style="margin-top:12px;border:1px solid var(--naya-color-border);box-shadow:0 10px 24px rgba(6,96,220,.28)"><div class="naya-card__row"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#file-text"/></svg></span><b class="naya-card__main">Contract</b><span class="naya-pill naya-pill--info">New</span></div></div>
  <div class="naya-card" style="margin-top:12px;border:1px solid var(--naya-color-border);box-shadow:0 8px 20px rgba(0,0,0,.3)"><div class="naya-card__row"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#id-card"/></svg></span><b class="naya-card__main">ID card</b><span class="naya-pill naya-pill--success">New</span></div></div>
  <div class="naya-card" style="margin-top:12px;border:1px solid var(--naya-color-border);box-shadow:var(--naya-shadow-elevated)"><div class="naya-card" style="border:1px solid var(--naya-color-border)"><div class="naya-card__row"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#wallet"/></svg></span><b class="naya-card__main">Payment account</b><span class="naya-pill naya-pill--danger">3</span></div></div></div>
</section>
```
