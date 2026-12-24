# Design principles on a desktop page

The eight principles, their faults to avoid and their review questions are in [principles.md](principles.md), and apply to the Admin Portal as they are. This page only adds what each one means on a desktop page, with a good and a bad example of the same content. Never copy from a bad example.

The pictures show the good example above the bad one.

## One clear focus

The page title says where you are, and the work that waits says what to do. On a dashboard all number cards are equal and quiet. On a queue, the late row is the only one that is tinted. There is one primary button on the page, or one in each row that needs someone.

Picture: `principles/admin-one-clear-focus.png`

### Do

The late row leads. The others wait their turn.

```html
<div class="naya-table"><table>
  <thead><tr><th>Name</th><th>Submitted</th><th>Status</th></tr></thead>
  <tbody>
    <tr data-tone="late"><td><a class="naya-table__open naya-row__title" href="#">Person one</a><span class="naya-row__text">Reference 1001</span></td><td data-label="Submitted"><span class="naya-due"><b>22 Nov, 9:00</b><span><em>Overdue by 1 day</em></span></span></td><td data-label="Status"><span class="naya-pill naya-pill--danger">Overdue</span></td></tr>
    <tr data-tone="soon"><td><a class="naya-table__open naya-row__title" href="#">Person two</a><span class="naya-row__text">Reference 1002</span></td><td data-label="Submitted"><span class="naya-due"><b>23 Nov, 15:49</b><span><em>Due in 5 hours</em></span></span></td><td data-label="Status"><span class="naya-pill naya-pill--warning">Waiting</span></td></tr>
    <tr data-tone="new"><td><a class="naya-table__open naya-row__title" href="#">Person three</a><span class="naya-row__text">Reference 1003</span></td><td data-label="Submitted"><span class="naya-due"><b>24 Nov, 9:00</b><span><em>Due in 22 hours</em></span></span></td><td data-label="Status"><span class="naya-pill naya-pill--warning">Waiting</span></td></tr>
  </tbody>
</table></div>
```

### Don't

Every row is coloured and has its own blue button, so nothing is urgent.

```html
<div class="naya-table"><table>
  <thead><tr><th>Name</th><th>Submitted</th><th>Status</th><th>Action</th></tr></thead>
  <tbody>
    <tr style="background:#fdedee"><td><b class="naya-row__title">Person one</b><span class="naya-row__text">Reference 1001</span></td><td><span class="naya-due"><b>22 Nov, 9:00</b><span>Overdue by 1 day</span></span></td><td><span class="naya-pill naya-pill--danger">Overdue</span></td><td><button class="naya-btn naya-btn--sm">Review now</button></td></tr>
    <tr style="background:#fff6e0"><td><b class="naya-row__title">Person two</b><span class="naya-row__text">Reference 1002</span></td><td><span class="naya-due"><b>23 Nov, 15:49</b><span>Due in 5 hours</span></span></td><td><span class="naya-pill naya-pill--warning">Waiting</span></td><td><button class="naya-btn naya-btn--sm">Review now</button></td></tr>
    <tr style="background:#e5f0ff"><td><b class="naya-row__title">Person three</b><span class="naya-row__text">Reference 1003</span></td><td><span class="naya-due"><b>24 Nov, 9:00</b><span>Due in 22 hours</span></span></td><td><span class="naya-pill naya-pill--warning">Waiting</span></td><td><button class="naya-btn naya-btn--sm">Review now</button></td></tr>
  </tbody>
</table></div>
```

## Everything lines up

The title, tabs, filters, table and pagination share one left edge, and the table and filters end at the same right edge. In a table, words start at the left of the column and numbers end at the right, headings included. Every number card has the same size and the same lines.

Picture: `principles/admin-everything-lines-up.png`

### Do

Digits stand under digits, so amounts can be compared at a glance.

```html
<div class="naya-table"><table>
  <thead><tr><th>Partner</th><th class="naya-table__num">Base</th><th class="naya-table__num">Fee</th></tr></thead>
  <tbody>
    <tr><td><b class="naya-row__title">Partner one</b></td><td class="naya-table__num" data-label="Base">3,000.00</td><td class="naya-table__num" data-label="Fee">300.00</td></tr>
    <tr><td><b class="naya-row__title">Partner two</b></td><td class="naya-table__num" data-label="Base">1,200.00</td><td class="naya-table__num" data-label="Fee">120.00</td></tr>
    <tr><td><b class="naya-row__title">Partner three</b></td><td class="naya-table__num" data-label="Base">12,450.00</td><td class="naya-table__num" data-label="Fee">1,245.00</td></tr>
  </tbody>
</table></div>
```

### Don't

Centred, left and right in one table. The eye has to search for each amount.

```html
<div class="naya-table"><table>
  <thead><tr><th>Partner</th><th style="text-align:center">Base</th><th>Fee</th></tr></thead>
  <tbody>
    <tr><td style="padding-left:20px"><b class="naya-row__title">Partner one</b></td><td style="text-align:center">3,000.00</td><td style="text-align:left">300.00</td></tr>
    <tr><td style="padding-left:34px"><b class="naya-row__title">Partner two</b></td><td style="text-align:center">1,200.00</td><td style="text-align:right">120.00</td></tr>
    <tr><td style="padding-left:12px"><b class="naya-row__title">Partner three</b></td><td style="text-align:center">12,450.00</td><td style="text-align:center">1,245.00</td></tr>
  </tbody>
</table></div>
```

## Colour and icons have a job

Blue is a link, a button, the open page or a count. Green, amber and red appear only in pills, deadlines and notices. A table needs no icons: its headings already say what each column is. In the sidebar, words alone are enough.

Picture: `principles/admin-colour-and-icons-have-a-job.png`

### Do

The only colour is the status.

```html
<div class="naya-table"><table>
  <thead><tr><th>Name</th><th>Company</th><th>Status</th></tr></thead>
  <tbody>
    <tr><td><a class="naya-table__open naya-row__title" href="#">Person one</a><span class="naya-row__text">Reference 1001</span></td><td data-label="Company">First company</td><td data-label="Status"><span class="naya-pill naya-pill--success">Active</span></td></tr>
    <tr><td><a class="naya-table__open naya-row__title" href="#">Person two</a><span class="naya-row__text">Reference 1002</span></td><td data-label="Company">Second company</td><td data-label="Status"><span class="naya-pill naya-pill--warning">Waiting</span></td></tr>
    <tr><td><a class="naya-table__open naya-row__title" href="#">Person three</a><span class="naya-row__text">Reference 1003</span></td><td data-label="Company">First company</td><td data-label="Status"><span class="naya-pill naya-pill--success">Active</span></td></tr>
  </tbody>
</table></div>
```

### Don't

Icons in every cell and colours that mean nothing hide the one that does.

```html
<div class="naya-table"><table>
  <thead><tr><th>Name</th><th>Company</th><th>Status</th></tr></thead>
  <tbody>
    <tr><td><span style="display:flex;align-items:center;gap:10px"><span class="naya-tile naya-tile--danger"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#user"/></svg></span><b class="naya-row__title" style="color:#7a3ff2">Person one</b></span></td><td><span style="display:flex;align-items:center;gap:8px;color:#7a3ff2"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#file-text"/></svg>First company</span></td><td><span class="naya-pill naya-pill--success">Active</span></td></tr>
    <tr><td><span style="display:flex;align-items:center;gap:10px"><span class="naya-tile naya-tile--success"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#user"/></svg></span><b class="naya-row__title" style="color:#168049">Person two</b></span></td><td><span style="display:flex;align-items:center;gap:8px;color:#168049"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#building-2"/></svg>Second company</span></td><td><span class="naya-pill naya-pill--warning">Waiting</span></td></tr>
    <tr><td><span style="display:flex;align-items:center;gap:10px"><span class="naya-tile naya-tile--warning"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#user"/></svg></span><b class="naya-row__title" style="color:#c9303c">Person three</b></span></td><td><span style="display:flex;align-items:center;gap:8px;color:#c9303c"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#map-pin"/></svg>First company</span></td><td><span class="naya-pill naya-pill--success">Active</span></td></tr>
  </tbody>
</table></div>
```

## The right amount on each screen

A desktop has room for more, but not for everything. Show the four to six columns people use to find and compare, and put the rest in the record. Use pages for more than ten rows. Never shrink the text, or let a table scroll sideways at 1280 px, to fit another column.

Picture: `principles/admin-the-right-amount-on-each-screen.png`

### Do

Four columns to find the record. The rest is one click away.

```html
<div class="naya-table"><table>
  <thead><tr><th>Name</th><th>Company</th><th class="naya-table__num">Amount</th><th>Status</th></tr></thead>
  <tbody>
    <tr><td><a class="naya-table__open naya-row__title" href="#">Person one</a><span class="naya-row__text">Reference 1001</span></td><td data-label="Company">First company</td><td class="naya-table__num" data-label="Amount">1,234.00</td><td data-label="Status"><span class="naya-pill naya-pill--success">Active</span></td></tr>
    <tr><td><a class="naya-table__open naya-row__title" href="#">Person two</a><span class="naya-row__text">Reference 1002</span></td><td data-label="Company">Second company</td><td class="naya-table__num" data-label="Amount">980.00</td><td data-label="Status"><span class="naya-pill naya-pill--warning">Waiting</span></td></tr>
    <tr><td><a class="naya-table__open naya-row__title" href="#">Person three</a><span class="naya-row__text">Reference 1003</span></td><td data-label="Company">First company</td><td class="naya-table__num" data-label="Amount">2,010.00</td><td data-label="Status"><span class="naya-pill naya-pill--success">Active</span></td></tr>
  </tbody>
</table></div>
```

### Don't

Eleven columns in tiny text. Everything is there and nothing can be found.

```html
<div class="naya-table"><table style="font-size:9px;line-height:1.2">
  <thead><tr><th style="padding:4px;font-size:9px">Name</th><th style="padding:4px;font-size:9px">Ref.</th><th style="padding:4px;font-size:9px">Company</th><th style="padding:4px;font-size:9px">Type</th><th style="padding:4px;font-size:9px">Start</th><th style="padding:4px;font-size:9px">End</th><th style="padding:4px;font-size:9px">Amount</th><th style="padding:4px;font-size:9px">Fee</th><th style="padding:4px;font-size:9px">Created</th><th style="padding:4px;font-size:9px">Changed</th><th style="padding:4px;font-size:9px">Status</th></tr></thead>
  <tbody>
    <tr><td style="padding:4px">Person one</td><td style="padding:4px">1001</td><td style="padding:4px">First company</td><td style="padding:4px">Full time</td><td style="padding:4px">1 Dec 2026</td><td style="padding:4px">30 Nov 2028</td><td style="padding:4px">1,234.00</td><td style="padding:4px">98.00</td><td style="padding:4px">2 Nov 2026</td><td style="padding:4px">9 Nov 2026</td><td style="padding:4px">Active</td></tr>
    <tr><td style="padding:4px">Person two</td><td style="padding:4px">1002</td><td style="padding:4px">Second company</td><td style="padding:4px">Full time</td><td style="padding:4px">1 Dec 2026</td><td style="padding:4px">30 Nov 2028</td><td style="padding:4px">980.00</td><td style="padding:4px">98.00</td><td style="padding:4px">2 Nov 2026</td><td style="padding:4px">9 Nov 2026</td><td style="padding:4px">Waiting</td></tr>
    <tr><td style="padding:4px">Person three</td><td style="padding:4px">1003</td><td style="padding:4px">First company</td><td style="padding:4px">Full time</td><td style="padding:4px">1 Dec 2026</td><td style="padding:4px">30 Nov 2028</td><td style="padding:4px">2,010.00</td><td style="padding:4px">98.00</td><td style="padding:4px">2 Nov 2026</td><td style="padding:4px">9 Nov 2026</td><td style="padding:4px">Active</td></tr>
  </tbody>
</table></div>
```

## No decoration for its own sake

A desktop page has none. No gradients, rings, illustrations or coloured card tops, and no chart that repeats a number already on the card. The space around the content is enough.

Picture: `principles/admin-no-decoration-for-its-own-sake.png`

### Do

Plain number cards. The numbers are the design.

```html
<div class="naya-stats">
  <div class="naya-card"><div class="naya-stat__label">Payments received</div><div class="naya-stat__value">12,480.00</div><p class="naya-stat__note">After refunds</p></div>
  <div class="naya-card"><div class="naya-stat__label">People added</div><div class="naya-stat__value">24</div><p class="naya-stat__note">6 more than October</p></div>
  <div class="naya-card"><div class="naya-stat__label">Cases opened</div><div class="naya-stat__value">3</div><p class="naya-stat__note">1 still open</p></div>
</div>
```

### Don't

Gradients, stripes and circles, and the numbers are harder to read.

```html
<div class="naya-stats">
  <div class="naya-card" style="overflow:hidden;color:#fff;background:linear-gradient(120deg,#0660dc,#2cc06e);border-top:5px solid #2cc06e"><i style="position:absolute;right:12px;top:10px;width:64px;height:64px;border-radius:50%;background:rgba(255,255,255,.22)"></i><div class="naya-stat__label">Payments received</div><div class="naya-stat__value">12,480.00</div><p class="naya-stat__note">After refunds</p></div>
  <div class="naya-card" style="overflow:hidden;color:#fff;background:linear-gradient(120deg,#7a3ff2,#0660dc);border-top:5px solid #ffb020"><i style="position:absolute;right:12px;top:10px;width:64px;height:64px;border-radius:50%;background:rgba(255,255,255,.22)"></i><div class="naya-stat__label">People added</div><div class="naya-stat__value">24</div><p class="naya-stat__note">6 more than October</p></div>
  <div class="naya-card" style="overflow:hidden;color:#fff;background:linear-gradient(120deg,#ef4f5a,#ffb020);border-top:5px solid #0660dc"><i style="position:absolute;right:12px;top:10px;width:64px;height:64px;border-radius:50%;background:rgba(255,255,255,.22)"></i><div class="naya-stat__label">Cases opened</div><div class="naya-stat__value">3</div><p class="naya-stat__note">1 still open</p></div>
</div>
```

## One icon, shown once

Number cards, tables and page headers have no icon, so there is nothing to repeat. An icon may appear once in a button, the search field or an empty state. The logo is in the sidebar and nowhere else on the page.

Picture: `principles/admin-one-icon-shown-once.png`

### Do

Label, number, note.

```html
<div class="naya-stats">
  <div class="naya-card"><div class="naya-stat__label">Payments received</div><div class="naya-stat__value">12,480.00</div><p class="naya-stat__note">After refunds</p></div>
  <div class="naya-card"><div class="naya-stat__label">People added</div><div class="naya-stat__value">24</div><p class="naya-stat__note">6 more than October</p></div>
  <div class="naya-card"><div class="naya-stat__label">Cases opened</div><div class="naya-stat__value">3</div><p class="naya-stat__note">1 still open</p></div>
</div>
```

### Don't

The icon is in a tile, and again behind the number.

```html
<div class="naya-stats">
  <div class="naya-card" style="overflow:hidden"><span class="naya-tile" style="margin-bottom:8px"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#coins"/></svg></span><svg class="naya-icon" aria-hidden="true" style="position:absolute;right:12px;top:20px;width:88px;height:88px;opacity:.13;color:var(--naya-color-primary)"><use href="icons.svg#coins"/></svg><div class="naya-stat__label">Payments received</div><div class="naya-stat__value">12,480.00</div><p class="naya-stat__note">After refunds</p></div>
  <div class="naya-card" style="overflow:hidden"><span class="naya-tile" style="margin-bottom:8px"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#user"/></svg></span><svg class="naya-icon" aria-hidden="true" style="position:absolute;right:12px;top:20px;width:88px;height:88px;opacity:.13;color:var(--naya-color-primary)"><use href="icons.svg#user"/></svg><div class="naya-stat__label">People added</div><div class="naya-stat__value">24</div><p class="naya-stat__note">6 more than October</p></div>
  <div class="naya-card" style="overflow:hidden"><span class="naya-tile" style="margin-bottom:8px"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#shield"/></svg></span><svg class="naya-icon" aria-hidden="true" style="position:absolute;right:12px;top:20px;width:88px;height:88px;opacity:.13;color:var(--naya-color-primary)"><use href="icons.svg#shield"/></svg><div class="naya-stat__label">Cases opened</div><div class="naya-stat__value">3</div><p class="naya-stat__note">1 still open</p></div>
</div>
```

## Nothing cut off by accident

Names, amounts and dates are shown in full: a long name wraps, an amount or date never does. Check the page at 768 and 390 px, where columns are lost first. A table that is still too wide scrolls inside its own card, never with the page.

Picture: `principles/admin-nothing-cut-off-by-accident.png`

### Do

The long name wraps and the amount stays whole.

```html
<div class="naya-table"><table>
  <thead><tr><th>Company</th><th class="naya-table__num">Amount</th><th>Status</th></tr></thead>
  <tbody>
    <tr><td><a class="naya-table__open naya-row__title" href="#">Second International Manpower and Services Company</a><span class="naya-row__text">Reference 1002</span></td><td class="naya-table__num" data-label="Amount">1,012,450.00</td><td data-label="Status"><span class="naya-pill naya-pill--warning">Waiting</span></td></tr>
    <tr><td><a class="naya-table__open naya-row__title" href="#">First company</a><span class="naya-row__text">Reference 1001</span></td><td class="naya-table__num" data-label="Amount">980.00</td><td data-label="Status"><span class="naya-pill naya-pill--success">Active</span></td></tr>
  </tbody>
</table></div>
```

### Don't

The name, the amount and the status all end in the middle.

```html
<div class="naya-table" style="overflow:hidden"><table style="width:112%;table-layout:fixed">
  <thead><tr><th style="width:24%">Company</th><th style="width:9%;overflow:hidden">Amount</th><th style="width:44%">Note</th><th>Status</th></tr></thead>
  <tbody>
    <tr><td style="overflow:hidden;white-space:nowrap"><b>Second International Manpower and Services Company</b></td><td style="overflow:hidden;white-space:nowrap">1,012,450.00</td><td>Waiting for the signed document</td><td><span class="naya-pill naya-pill--warning">Waiting for reply</span></td></tr>
    <tr><td style="overflow:hidden;white-space:nowrap"><b>First company</b></td><td style="overflow:hidden;white-space:nowrap">980.00</td><td>Waiting for the signed document</td><td><span class="naya-pill naya-pill--success">Active and checked</span></td></tr>
  </tbody>
</table></div>
```

## Few cards, one shadow

A table is one card. Its title, filters and pagination sit on the page, not in cards of their own. Number cards are the only place where several cards stand in a row. The details of a record need no boxes: labels and values are enough.

Picture: `principles/admin-few-cards-one-shadow.png`

### Do

One card for the table. Filters and pages sit on the page itself.

```html
<div class="naya-group">
  <div class="naya-filters"><label class="naya-search"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#search"/></svg><input class="naya-input naya-input--compact" type="search" placeholder="Find a person" aria-label="Find a person"></label><select class="naya-input naya-input--compact" aria-label="Status"><option>All statuses</option></select></div>
<div class="naya-table"><table>
  <thead><tr><th>Name</th><th>Company</th><th>Status</th></tr></thead>
  <tbody>
    <tr><td><a class="naya-table__open naya-row__title" href="#">Person one</a></td><td data-label="Company">First company</td><td data-label="Status"><span class="naya-pill naya-pill--success">Active</span></td></tr>
    <tr><td><a class="naya-table__open naya-row__title" href="#">Person two</a></td><td data-label="Company">Second company</td><td data-label="Status"><span class="naya-pill naya-pill--warning">Waiting</span></td></tr>
  </tbody>
</table></div>
  <div class="naya-pagination"><span>Showing 1–2 of 14 people</span><nav class="naya-pagination__pages" aria-label="Pages"><button class="naya-btn naya-btn--sm naya-btn--secondary">Next</button></nav></div>
</div>
```

### Don't

A box around each part, and a box around the boxes.

```html
<div class="naya-card" style="box-shadow:var(--naya-shadow-pop)">
  <div class="naya-card" style="box-shadow:0 8px 20px rgba(6,96,220,.25)"><div class="naya-filters"><label class="naya-search"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#search"/></svg><input class="naya-input naya-input--compact" type="search" placeholder="Find a person" aria-label="Find a person"></label></div></div>
  <div class="naya-card" style="margin-top:12px;border:1px solid var(--naya-color-border);box-shadow:0 8px 18px rgba(0,0,0,.22)"><div class="naya-card__row"><b class="naya-card__main">Person one</b><span class="naya-card" style="padding:6px 12px">First company</span><span class="naya-pill naya-pill--success">Active</span></div></div>
  <div class="naya-card" style="margin-top:12px;border:1px solid var(--naya-color-border);box-shadow:0 8px 18px rgba(0,0,0,.22)"><div class="naya-card__row"><b class="naya-card__main">Person two</b><span class="naya-card" style="padding:6px 12px">Second company</span><span class="naya-pill naya-pill--warning">Waiting</span></div></div>
  <div class="naya-card" style="margin-top:12px;box-shadow:var(--naya-shadow-elevated)">Showing 1–2 of 14 people</div>
</div>
```
