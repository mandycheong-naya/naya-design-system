# Admin Portal page layouts

Whole desktop pages to start from. Every page has the same sidebar, so the later examples keep it short. Design at 1280 px wide.

## Dashboard

For the first page. Numbers for the chosen period, then the queues that wait, each with a way in.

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
  <main class="naya-admin__main">
    <header class="naya-pagehead">
      <div class="naya-pagehead__main"><h1 class="naya-pagehead__title">Overview</h1><p class="naya-subtitle">Everything that happened this month</p></div>
      <div class="naya-pagehead__actions"><select class="naya-input naya-input--compact" aria-label="Period"><option>November</option><option>October</option></select></div>
    </header>
    <section class="naya-group">
      <div class="naya-section"><h2 class="naya-section__title">November</h2></div>
      <div class="naya-stats">
        <div class="naya-card"><div class="naya-stat__label">Payments received</div><div class="naya-stat__value">12,480.00</div><p class="naya-stat__note">After refunds</p></div>
        <div class="naya-card"><div class="naya-stat__label">Sent home</div><div class="naya-stat__value">8,210.00</div><p class="naya-stat__note">36 transfers</p></div>
        <div class="naya-card"><div class="naya-stat__label">People added</div><div class="naya-stat__value">24</div><p class="naya-stat__note">6 more than October</p></div>
        <div class="naya-card"><div class="naya-stat__label">Cases opened</div><div class="naya-stat__value">3</div><p class="naya-stat__note">1 still open</p></div>
      </div>
    </section>
    <section class="naya-group">
      <div class="naya-section"><h2 class="naya-section__title">Work queues</h2></div>
      <div class="naya-card naya-card--list">
        <div class="naya-row"><span class="naya-row__main"><b>7</b> records waiting for review</span><span class="naya-pill naya-pill--warning">Needs you</span><a class="naya-btn naya-btn--sm naya-btn--secondary" href="#" aria-label="Open reviews">Open</a></div>
        <div class="naya-row"><span class="naya-row__main"><b>1</b> payment to confirm</span><span class="naya-pill naya-pill--warning">Needs you</span><a class="naya-btn naya-btn--sm naya-btn--secondary" href="#" aria-label="Open payments">Open</a></div>
        <div class="naya-row"><span class="naya-row__main"><b>0</b> cases to investigate</span><a class="naya-btn naya-btn--sm naya-btn--secondary" href="#" aria-label="Open cases">Open</a></div>
      </div>
    </section>
  </main>
</div>
```

## Review queue

For work with a deadline. Tabs split what waits from what is decided, the legend explains the marks, and the oldest row comes first. A row opens the review dialog.

```html
<div class="naya-admin">
  <aside class="naya-sidebar">
    <div class="naya-sidebar__brand"><img src="naya-logo.png" alt="NAYA"><b>Admin</b></div>
    <nav class="naya-sidebar__nav" aria-label="Main">
      <a class="naya-sidebar__item" href="#">Overview</a>
      <a class="naya-sidebar__item" href="#" aria-current="page">Reviews <span class="naya-count" aria-label="7 waiting">7</span></a>
      <a class="naya-sidebar__item" href="#">Records</a>
      <a class="naya-sidebar__item" href="#">Reports</a>
      <a class="naya-sidebar__item" href="#">Settings</a>
    </nav>
    <div class="naya-sidebar__foot">name@company.com</div>
  </aside>
  <main class="naya-admin__main">
    <header class="naya-pagehead">
      <div class="naya-pagehead__main"><h1 class="naya-pagehead__title">Reviews</h1><p class="naya-subtitle">Check each record against its document. Select a row to review it.</p></div>
    </header>
    <section class="naya-group">
      <div class="naya-filters">
        <div class="naya-tabs naya-tabs--inline" role="tablist" aria-label="State"><button class="naya-tabs__item" role="tab" aria-selected="true">Waiting <span class="naya-count">4</span></button><button class="naya-tabs__item" role="tab" aria-selected="false">Decided</button></div>
        <span class="naya-pill naya-pill--danger">1 overdue</span>
      </div>
      <ul class="naya-legend"><li>Oldest first, answer within 24 hours</li><li data-tone="new">New</li><li data-tone="soon">Due soon</li><li data-tone="late">Overdue</li></ul>
      <div class="naya-table"><table>
        <thead><tr><th>Name</th><th>Company</th><th>Submitted</th><th>Status</th></tr></thead>
        <tbody>
          <tr data-tone="late"><td><a class="naya-table__open naya-row__title" href="#">Person one</a><span class="naya-row__text">Reference 1001</span></td><td data-label="Company">First company</td><td data-label="Submitted"><span class="naya-due"><b>22 Nov, 9:00</b><span>2 days ago, <em>overdue by 1 day</em></span></span></td><td data-label="Status"><span class="naya-pill naya-pill--danger">Overdue</span></td></tr>
          <tr data-tone="soon"><td><a class="naya-table__open naya-row__title" href="#">Person two</a><span class="naya-row__text">Reference 1002</span></td><td data-label="Company">Second company</td><td data-label="Submitted"><span class="naya-due"><b>23 Nov, 15:49</b><span>19 hours ago, <em>due in 5 hours</em></span></span></td><td data-label="Status"><span class="naya-pill naya-pill--warning">Waiting</span></td></tr>
          <tr data-tone="new"><td><a class="naya-table__open naya-row__title" href="#">Person three</a><span class="naya-row__text">Reference 1003</span></td><td data-label="Company">First company</td><td data-label="Submitted"><span class="naya-due"><b>24 Nov, 9:00</b><span>2 hours ago, <em>due in 22 hours</em></span></span></td><td data-label="Status"><span class="naya-pill naya-pill--warning">Waiting</span></td></tr>
          <tr data-tone="new"><td><a class="naya-table__open naya-row__title" href="#">Person four</a><span class="naya-row__text">Reference 1004</span></td><td data-label="Company">Third company</td><td data-label="Submitted"><span class="naya-due"><b>24 Nov, 9:20</b><span>2 hours ago, <em>due in 22 hours</em></span></span></td><td data-label="Status"><span class="naya-pill naya-pill--warning">Waiting</span></td></tr>
        </tbody>
      </table></div>
    </section>
  </main>
</div>
```

## Record list

For finding one record among many. Search and filters sit right above the table, and the pages right below it.

```html
<div class="naya-admin">
  <aside class="naya-sidebar">
    <div class="naya-sidebar__brand"><img src="naya-logo.png" alt="NAYA"><b>Admin</b></div>
    <nav class="naya-sidebar__nav" aria-label="Main">
      <a class="naya-sidebar__item" href="#">Overview</a>
      <a class="naya-sidebar__item" href="#">Reviews <span class="naya-count" aria-label="7 waiting">7</span></a>
      <a class="naya-sidebar__item" href="#" aria-current="page">Records</a>
      <a class="naya-sidebar__item" href="#">Reports</a>
      <a class="naya-sidebar__item" href="#">Settings</a>
    </nav>
    <div class="naya-sidebar__foot">name@company.com</div>
  </aside>
  <main class="naya-admin__main">
    <header class="naya-pagehead">
      <div class="naya-pagehead__main"><h1 class="naya-pagehead__title">Records</h1><p class="naya-subtitle">Everyone on the platform</p></div>
      <div class="naya-pagehead__actions"><button class="naya-btn naya-btn--secondary">Copy as CSV</button></div>
    </header>
    <section class="naya-group">
      <div class="naya-filters">
        <label class="naya-search"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#search"/></svg><input class="naya-input naya-input--compact" type="search" placeholder="Find a person or company" aria-label="Find a person or company"></label>
        <select class="naya-input naya-input--compact" aria-label="Company"><option>All companies</option><option>First company</option></select>
        <select class="naya-input naya-input--compact" aria-label="Status"><option>All statuses</option><option>Active</option></select>
      </div>
      <div class="naya-table"><table>
        <thead><tr><th>Name</th><th>Company</th><th class="naya-table__num">Amount</th><th>Status</th></tr></thead>
        <tbody>
          <tr><td><a class="naya-table__open naya-row__title" href="#">Person one</a><span class="naya-row__text">Reference 1001</span></td><td data-label="Company">First company</td><td class="naya-table__num" data-label="Amount">1,234.00</td><td data-label="Status"><span class="naya-pill naya-pill--success">Active</span></td></tr>
          <tr><td><a class="naya-table__open naya-row__title" href="#">Person two</a><span class="naya-row__text">Reference 1002</span></td><td data-label="Company">Second company</td><td class="naya-table__num" data-label="Amount">980.00</td><td data-label="Status"><span class="naya-pill naya-pill--warning">Waiting</span></td></tr>
          <tr><td><a class="naya-table__open naya-row__title" href="#">Person three</a><span class="naya-row__text">Reference 1003</span></td><td data-label="Company">First company</td><td class="naya-table__num" data-label="Amount">2,010.00</td><td data-label="Status"><span class="naya-pill naya-pill--success">Active</span></td></tr>
          <tr><td><a class="naya-table__open naya-row__title" href="#">Person four</a><span class="naya-row__text">Reference 1004</span></td><td data-label="Company">Third company</td><td class="naya-table__num" data-label="Amount">1,500.00</td><td data-label="Status"><span class="naya-pill naya-pill--danger">Needs changes</span></td></tr>
          <tr><td><a class="naya-table__open naya-row__title" href="#">Person five</a><span class="naya-row__text">Reference 1005</span></td><td data-label="Company">Second company</td><td class="naya-table__num" data-label="Amount">760.00</td><td data-label="Status"><span class="naya-pill naya-pill--success">Active</span></td></tr>
        </tbody>
      </table></div>
      <div class="naya-pagination">
        <span>Showing 1–5 of 14 records</span>
        <nav class="naya-pagination__pages" aria-label="Pages"><button class="naya-btn naya-btn--sm naya-btn--secondary" disabled>Previous</button><button class="naya-btn naya-btn--sm naya-btn--secondary" aria-label="Page 1" aria-current="page">1</button><button class="naya-btn naya-btn--sm naya-btn--secondary" aria-label="Page 2">2</button><button class="naya-btn naya-btn--sm naya-btn--secondary" aria-label="Page 3">3</button><button class="naya-btn naya-btn--sm naya-btn--secondary">Next</button></nav>
      </div>
    </section>
  </main>
</div>
```

## Report

For numbers by day or by partner. The period is in the page header, numbers line up on the right, and the total is the last row.

```html
<div class="naya-admin">
  <aside class="naya-sidebar">
    <div class="naya-sidebar__brand"><img src="naya-logo.png" alt="NAYA"><b>Admin</b></div>
    <nav class="naya-sidebar__nav" aria-label="Main">
      <a class="naya-sidebar__item" href="#">Overview</a>
      <a class="naya-sidebar__item" href="#">Reviews <span class="naya-count" aria-label="7 waiting">7</span></a>
      <a class="naya-sidebar__item" href="#">Records</a>
      <a class="naya-sidebar__item" href="#" aria-current="page">Reports</a>
      <a class="naya-sidebar__item" href="#">Settings</a>
    </nav>
    <div class="naya-sidebar__foot">name@company.com</div>
  </aside>
  <main class="naya-admin__main">
    <header class="naya-pagehead">
      <div class="naya-pagehead__main"><h1 class="naya-pagehead__title">Reconciliation</h1><p class="naya-subtitle">All money received and refunded, by day</p></div>
      <div class="naya-pagehead__actions"><select class="naya-input naya-input--compact" aria-label="Period"><option>November</option><option>October</option></select><button class="naya-btn naya-btn--secondary">Copy as CSV</button></div>
    </header>
    <div class="naya-table"><table>
        <thead><tr><th>Date</th><th class="naya-table__num">Received</th><th class="naya-table__num">Refunded</th><th class="naya-table__num">Net</th><th>Check</th></tr></thead>
        <tbody>
          <tr><th scope="row"><b class="naya-row__title">20 November</b></th><td class="naya-table__num" data-label="Received">1,240.00</td><td class="naya-table__num" data-label="Refunded">0.00</td><td class="naya-table__num" data-label="Net">1,240.00</td><td data-label="Check"><span class="naya-pill naya-pill--success">Matched</span></td></tr>
          <tr><th scope="row"><b class="naya-row__title">12 November</b></th><td class="naya-table__num" data-label="Received">860.00</td><td class="naya-table__num" data-label="Refunded">120.00</td><td class="naya-table__num" data-label="Net">740.00</td><td data-label="Check"><span class="naya-pill naya-pill--success">Matched</span></td></tr>
          <tr><th scope="row"><b class="naya-row__title">5 November</b></th><td class="naya-table__num" data-label="Received">2,300.00</td><td class="naya-table__num" data-label="Refunded">0.00</td><td class="naya-table__num" data-label="Net">2,300.00</td><td data-label="Check"><span class="naya-pill naya-pill--success">Matched</span></td></tr>
        </tbody>
        <tfoot><tr><th scope="row">Month total</th><td class="naya-table__num" data-label="Received">4,400.00</td><td class="naya-table__num" data-label="Refunded">120.00</td><td class="naya-table__num" data-label="Net">4,280.00</td><td></td></tr></tfoot>
    </table></div>
  </main>
</div>
```

## Settings form

For changing one thing at a time. The form is one card, no wider than it needs to be, with its actions at the bottom right.

```html
<div class="naya-admin">
  <aside class="naya-sidebar">
    <div class="naya-sidebar__brand"><img src="naya-logo.png" alt="NAYA"><b>Admin</b></div>
    <nav class="naya-sidebar__nav" aria-label="Main">
      <a class="naya-sidebar__item" href="#">Overview</a>
      <a class="naya-sidebar__item" href="#">Reviews <span class="naya-count" aria-label="7 waiting">7</span></a>
      <a class="naya-sidebar__item" href="#">Records</a>
      <a class="naya-sidebar__item" href="#">Reports</a>
      <a class="naya-sidebar__item" href="#" aria-current="page">Settings</a>
    </nav>
    <div class="naya-sidebar__foot">name@company.com</div>
  </aside>
  <main class="naya-admin__main">
    <header class="naya-pagehead">
      <div class="naya-pagehead__main"><h1 class="naya-pagehead__title">Company</h1><p class="naya-subtitle">Shown to partners and on receipts</p></div>
    </header>
    <form class="naya-card naya-card--roomy naya-form" style="max-width:720px">
      <label class="naya-field"><span class="naya-field__label">Company name</span><input class="naya-input naya-input--compact" value="First company"></label>
      <label class="naya-field"><span class="naya-field__label">Registration number</span><input class="naya-input naya-input--compact" value="A-20931-7" readonly></label>
      <label class="naya-field"><span class="naya-field__label">Email</span><input class="naya-input naya-input--compact" type="email" value="name@company.com"></label>
      <label class="naya-field"><span class="naya-field__label">Phone</span><input class="naya-input naya-input--compact" type="tel" placeholder="With country code"></label>
      <label class="naya-field naya-form__wide"><span class="naya-field__label">Address</span><textarea class="naya-input"></textarea></label>
      <div class="naya-form__actions"><button type="button" class="naya-btn naya-btn--secondary">Cancel</button><button class="naya-btn">Save</button></div>
    </form>
  </main>
</div>
```
