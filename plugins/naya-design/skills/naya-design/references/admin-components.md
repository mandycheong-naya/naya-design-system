# Admin Portal components

What a desktop page needs on top of the shared components. Everything in [components.md](components.md) that is not marked `For: Worker App` works here unchanged: buttons, links, text fields, select and search, checkboxes, choice cards, file upload, cards, list rows, section headers, icon tiles, tabs, chips, pills, notices, progress and empty states. Use those first. Never make an admin version of one of them.

Put `naya` on `<body>` and `naya-admin` on the element around the sidebar and the page. The parts answer to the width of that element.

## Sidebar

Category: Navigation

The main navigation. One line of text for each page, in the order people work. A count shows how many items wait for someone, and disappears at zero. `aria-current="page"` marks the open page. Below 900 px it becomes a row above the page that scrolls sideways.

```html
<div class="naya-admin">
  <aside class="naya-sidebar">
    <div class="naya-sidebar__brand"><img src="naya-logo.png" alt="NAYA"><b>Admin</b></div>
    <nav class="naya-sidebar__nav" aria-label="Main">
      <a class="naya-sidebar__item" href="#" aria-current="page">Overview</a>
      <a class="naya-sidebar__item" href="#">Reviews <span class="naya-count" aria-label="7 waiting">7</span></a>
      <a class="naya-sidebar__item" href="#">Records</a>
      <a class="naya-sidebar__item" href="#">Reports</a>
      <a class="naya-sidebar__item" href="#">Settings</a>
    </nav>
    <div class="naya-sidebar__foot">name@company.com</div>
  </aside>
  <main class="naya-admin__main"><p class="naya-muted">Page content</p></main>
</div>
```

## Page header

Category: Navigation

The page's name, one line on what to do here, and at most two controls that act on the whole page. Every page has exactly one.

### With a period

```html
<header class="naya-pagehead">
  <div class="naya-pagehead__main"><h1 class="naya-pagehead__title">Overview</h1><p class="naya-subtitle">Everything that happened this month</p></div>
  <div class="naya-pagehead__actions"><select class="naya-input naya-input--compact" aria-label="Period"><option>November</option><option>October</option></select></div>
</header>
```

### With an action

```html
<header class="naya-pagehead">
  <div class="naya-pagehead__main"><h1 class="naya-pagehead__title">Records</h1><p class="naya-subtitle">Everyone on the platform</p></div>
  <div class="naya-pagehead__actions"><button class="naya-btn"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#plus"/></svg> Add a record</button></div>
</header>
```

## Tabs with counts

Category: Navigation

The shared inline tabs with a count in them, to split one list by state, such as waiting and decided. A pill beside the tabs may say how many are late.

```html
<div class="naya-filters">
  <div class="naya-tabs naya-tabs--inline" role="tablist" aria-label="State">
    <button class="naya-tabs__item" role="tab" aria-selected="true">Waiting <span class="naya-count">8</span></button>
    <button class="naya-tabs__item" role="tab" aria-selected="false">Decided</button>
  </div>
  <span class="naya-pill naya-pill--danger">4 overdue</span>
</div>
```

## Dashboard numbers

Category: Dashboards

One number in each card, with a label above and one short note below. Three or four in a row, all the same size. Group them under a section header that says which period they cover. The blue summary card belongs to the Worker App, so do not use it here.

```html
<section class="naya-group">
  <div class="naya-section"><h2 class="naya-section__title">November</h2></div>
  <div class="naya-stats">
    <div class="naya-card"><div class="naya-stat__label">Payments received</div><div class="naya-stat__value">12,480.00</div><p class="naya-stat__note">After refunds</p></div>
    <div class="naya-card"><div class="naya-stat__label">People added</div><div class="naya-stat__value">24</div><p class="naya-stat__note">6 more than October</p></div>
    <div class="naya-card"><div class="naya-stat__label">Cases opened</div><div class="naya-stat__value">3</div><p class="naya-stat__note">1 still open</p></div>
  </div>
</section>
```

## Work queue

Category: Dashboards

What waits for someone, as one list of shared rows, with the button that opens each queue. The number comes first. Show amber only on a queue that has something in it.

```html
<section class="naya-group">
  <div class="naya-section"><h2 class="naya-section__title">Work queues</h2></div>
  <div class="naya-card naya-card--list">
    <div class="naya-row"><span class="naya-row__main"><b>7</b> records waiting for review</span><span class="naya-pill naya-pill--warning">Needs you</span><a class="naya-btn naya-btn--sm naya-btn--secondary" href="#" aria-label="Open reviews">Open</a></div>
    <div class="naya-row"><span class="naya-row__main"><b>1</b> payment to confirm</span><span class="naya-pill naya-pill--warning">Needs you</span><a class="naya-btn naya-btn--sm naya-btn--secondary" href="#" aria-label="Open payments">Open</a></div>
    <div class="naya-row"><span class="naya-row__main"><b>0</b> cases to investigate</span><a class="naya-btn naya-btn--sm naya-btn--secondary" href="#" aria-label="Open cases">Open</a></div>
  </div>
</section>
```

## Data table

Category: Data

For comparing many records. The first column names the record, with one supporting line at most. Numbers are right-aligned with `naya-table__num`, on the heading too. Give each cell a `data-label` with its column name: below 600 px each row stacks and shows it.

### Rows that open a record

`naya-table__open` on the link in the first cell makes the whole row open it, with the keyboard too.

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

### Rows with a deadline

`data-tone` marks how soon a row needs someone: `new`, `soon` or `late`. Only a late row is tinted. The date column always says the same in words, and a legend above the table explains the marks.

```html
<ul class="naya-legend"><li>Oldest first</li><li data-tone="new">New</li><li data-tone="soon">Due soon</li><li data-tone="late">Overdue</li></ul>
<div class="naya-table"><table>
  <thead><tr><th>Name</th><th>Company</th><th>Submitted</th></tr></thead>
  <tbody>
    <tr data-tone="late"><td><a class="naya-table__open naya-row__title" href="#">Person one</a><span class="naya-row__text">Reference 1001</span></td><td data-label="Company">First company</td><td data-label="Submitted"><span class="naya-due"><b>22 Nov, 9:00</b><span>2 days ago, <em>overdue by 1 day</em></span></span></td></tr>
    <tr data-tone="soon"><td><a class="naya-table__open naya-row__title" href="#">Person two</a><span class="naya-row__text">Reference 1002</span></td><td data-label="Company">Second company</td><td data-label="Submitted"><span class="naya-due"><b>23 Nov, 15:49</b><span>19 hours ago, <em>due in 5 hours</em></span></span></td></tr>
    <tr data-tone="new"><td><a class="naya-table__open naya-row__title" href="#">Person three</a><span class="naya-row__text">Reference 1003</span></td><td data-label="Company">First company</td><td data-label="Submitted"><span class="naya-due"><b>24 Nov, 9:00</b><span>2 hours ago, <em>due in 22 hours</em></span></span></td></tr>
  </tbody>
</table></div>
```

### Numbers with a total and a row action

A row has one small button at most. Only a row that needs someone gets the blue one.

```html
<div class="naya-table"><table>
  <thead><tr><th>Partner</th><th class="naya-table__num">Base</th><th class="naya-table__num">Fee</th><th>Status</th><th><span class="naya-muted">Action</span></th></tr></thead>
  <tbody>
    <tr><th scope="row"><b class="naya-row__title">Partner one</b></th><td class="naya-table__num" data-label="Base">3,000.00</td><td class="naya-table__num" data-label="Fee">300.00</td><td data-label="Status"><span class="naya-pill naya-pill--info">Paid, to confirm</span></td><td><button class="naya-btn naya-btn--sm">Confirm</button></td></tr>
    <tr><th scope="row"><b class="naya-row__title">Partner two</b></th><td class="naya-table__num" data-label="Base">1,200.00</td><td class="naya-table__num" data-label="Fee">120.00</td><td data-label="Status"><span class="naya-pill naya-pill--warning">Due</span></td><td><button class="naya-btn naya-btn--sm naya-btn--secondary">Remind</button></td></tr>
  </tbody>
  <tfoot><tr><th scope="row">Total</th><td class="naya-table__num" data-label="Base">4,200.00</td><td class="naya-table__num" data-label="Fee">420.00</td><td></td><td></td></tr></tfoot>
</table></div>
```

### Nothing to show

Use the shared empty state in place of the table. Say why it is empty.

```html
<div class="naya-card naya-empty"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#file-text"/></svg></span><h3 class="naya-empty__title">Nothing is waiting</h3><p class="naya-empty__text">New records appear here when they are submitted.</p></div>
```

## Filters

Category: Data

One line above the table: search first, then up to three selects. They act at once, without an Apply button. Always offer "All" as the first choice.

```html
<div class="naya-filters">
  <label class="naya-search"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#search"/></svg><input class="naya-input naya-input--compact" type="search" placeholder="Find a person or company" aria-label="Find a person or company"></label>
  <select class="naya-input naya-input--compact" aria-label="Company"><option>All companies</option><option>First company</option></select>
  <select class="naya-input naya-input--compact" aria-label="Status"><option>All statuses</option><option>Active</option></select>
</div>
```

## Pagination

Category: Data

Below a table with more than ten rows. Say what is showing, then the pages, then the number of rows on a page. `aria-current="page"` marks the open one.

```html
<div class="naya-pagination">
  <span>Showing 11–20 of 48 records</span>
  <nav class="naya-pagination__pages" aria-label="Pages">
    <button class="naya-btn naya-btn--sm naya-btn--secondary">Previous</button>
    <button class="naya-btn naya-btn--sm naya-btn--secondary" aria-label="Page 1">1</button>
    <button class="naya-btn naya-btn--sm naya-btn--secondary" aria-label="Page 2" aria-current="page">2</button>
    <button class="naya-btn naya-btn--sm naya-btn--secondary" aria-label="Page 3">3</button>
    <span>…</span>
    <button class="naya-btn naya-btn--sm naya-btn--secondary" aria-label="Page 5">5</button>
    <button class="naya-btn naya-btn--sm naya-btn--secondary">Next</button>
  </nav>
</div>
```

## Record details

Category: Data

Label and value pairs of one record, and its history below or beside them.

### Details

```html
<dl class="naya-details">
  <dt>Full name</dt><dd>Person one</dd>
  <dt>Company</dt><dd>First company</dd>
  <dt>Start date</dt><dd>1 December 2026</dd>
  <dt>Contact</dt><dd>name@company.com</dd>
</dl>
```

### History

```html
<ol class="naya-timeline">
  <li><b>16 November</b>Case opened</li>
  <li><b>19 November</b>Checked by the team</li>
  <li><b>23 November</b>Company contacted</li>
</ol>
```

## Form

Category: Forms and dialogs

Shared compact fields in a grid: two columns when there is room, one when there is not. `naya-form__wide` gives a long field the full width. Actions sit at the bottom right with the main one last. A destructive action stands apart on the left, with `naya-form__apart`.

```html
<form class="naya-card naya-card--roomy naya-form">
  <label class="naya-field"><span class="naya-field__label">Company name</span><input class="naya-input naya-input--compact" value="First company"></label>
  <label class="naya-field"><span class="naya-field__label">Type</span><select class="naya-input naya-input--compact"><option>Partner</option></select></label>
  <label class="naya-field"><span class="naya-field__label">Email</span><input class="naya-input naya-input--compact" type="email" value="name@" aria-invalid="true"><span class="naya-field__error">Enter a full email address.</span></label>
  <label class="naya-field"><span class="naya-field__label">Phone</span><input class="naya-input naya-input--compact" type="tel"></label>
  <label class="naya-field naya-form__wide"><span class="naya-field__label">Note</span><textarea class="naya-input"></textarea><span class="naya-field__hint">Only your team sees this.</span></label>
  <div class="naya-form__actions"><button type="button" class="naya-btn naya-btn--danger naya-form__apart">Remove</button><button type="button" class="naya-btn naya-btn--secondary">Cancel</button><button class="naya-btn">Save</button></div>
</form>
```

## Admin dialogs

Category: Forms and dialogs

The shared dialog, wider and with a head, body and foot. It keeps the list behind it, so people can go through a queue. For a short yes or no question, use the shared dialog as it is.

### Review a record

`naya-dialog--review` puts the source document beside the details to check. Mark the words to check in the document.

```html
<dialog class="naya-dialog naya-dialog--review" aria-labelledby="review-title">
  <div class="naya-dialog__head"><div><h2 class="naya-dialog__title" id="review-title">Person two</h2><p class="naya-row__text">Reference 1002, Second company</p></div><button class="naya-iconbtn" aria-label="Close"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#x"/></svg></button></div>
  <div class="naya-dialog__body">
    <div class="naya-split">
      <div class="naya-document" tabindex="0" role="region" aria-label="Document"><p>This agreement is between <mark>Second company</mark> and <mark>Person two</mark>.</p><p>It starts on <mark>1 December 2026</mark> and ends on <mark>30 November 2028</mark>.</p></div>
      <dl class="naya-details"><dt>Full name</dt><dd>Person two</dd><dt>Company</dt><dd>Second company</dd><dt>Start date</dt><dd>1 December 2026</dd><dt>End date</dt><dd>30 November 2028</dd></dl>
    </div>
  </div>
  <div class="naya-dialog__foot"><button class="naya-btn naya-btn--danger naya-form__apart">Reject</button><button class="naya-btn naya-btn--secondary">Ask for changes</button><button class="naya-btn">Approve</button></div>
</dialog>
```

### Edit in a dialog

```html
<dialog class="naya-dialog naya-dialog--form" aria-labelledby="edit-title">
  <div class="naya-dialog__head"><div><h2 class="naya-dialog__title" id="edit-title">Update the case</h2><p class="naya-row__text">Reference 2001</p></div><button class="naya-iconbtn" aria-label="Close"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#x"/></svg></button></div>
  <form class="naya-form">
    <label class="naya-field"><span class="naya-field__label">Status</span><select class="naya-input naya-input--compact"><option>Contacting the company</option></select></label>
    <label class="naya-field"><span class="naya-field__label">Amount received</span><input class="naya-input naya-input--compact" inputmode="decimal" placeholder="0.00"></label>
    <div class="naya-form__actions"><button type="button" class="naya-btn naya-btn--secondary">Cancel</button><button class="naya-btn">Save update</button></div>
  </form>
</dialog>
```
