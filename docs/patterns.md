# Mobile layout patterns

How the components fit together on a phone. Design at 390 px wide, with 16 px at each side and 20 px between sections. The page content goes in `naya-page`, which sets both.

## Main tab

For the tabs in the bottom navigation. App header, the one thing the person needs now, shortcuts, then lists.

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
<main class="naya-page">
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
  </section>
  <div class="naya-card naya-quick">
    <button class="naya-quick__item"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#briefcase"/></svg></span>Action one</button>
    <button class="naya-quick__item"><span class="naya-tile naya-tile--success"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#send"/></svg></span>Action two</button>
    <button class="naya-quick__item"><span class="naya-tile naya-tile--warning"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#file-text"/></svg></span>Action three</button>
  </div>
  <div class="naya-section"><h2 class="naya-section__title">Recent</h2><a class="naya-link" href="#">See all</a></div>
  <div class="naya-card naya-card--list">
    <a class="naya-row" href="#"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#file-text"/></svg></span><span class="naya-row__main"><b class="naya-row__title">First item</b><span class="naya-row__text">Supporting text</span></span><span class="naya-pill naya-pill--info">In progress</span></a>
    <a class="naya-row" href="#"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#check"/></svg></span><span class="naya-row__main"><b class="naya-row__title">Second item</b><span class="naya-row__text">Supporting text</span></span><span class="naya-pill naya-pill--success">Done</span></a>
  </div>
</main>
<nav class="naya-nav" aria-label="Main">
  <a class="naya-nav__item" href="#" aria-current="page"><span class="naya-nav__icon"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#house"/></svg></span>Home</a>
  <a class="naya-nav__item" href="#"><span class="naya-nav__icon"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#wallet"/></svg></span>Second</a>
  <a class="naya-nav__item naya-nav__item--main" href="#"><span class="naya-nav__icon"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#briefcase"/></svg></span>Main</a>
  <a class="naya-nav__item" href="#"><span class="naya-nav__icon"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#file-text"/></svg></span>Fourth</a>
  <a class="naya-nav__item" href="#"><span class="naya-nav__icon"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#user"/></svg></span>Account</a>
</nav>
```

## Detail screen

Opened from a list. White top bar with a back button, then cards. No app header.

```html
<header class="naya-topbar">
  <button class="naya-iconbtn" aria-label="Back"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#chevron-left"/></svg></button>
  <h1 class="naya-topbar__title">Screen title</h1>
</header>
<main class="naya-page">
  <section class="naya-card">
    <h2 class="naya-card__title">Where it stands</h2>
    <p class="naya-card__text">One line that explains it.</p>
    <ol class="naya-steps" style="margin-top:16px">
      <li class="naya-steps__item" data-state="done"><span class="naya-steps__dot"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#check"/></svg></span>Done</li>
      <li class="naya-steps__item" data-state="current" aria-current="step"><span class="naya-steps__dot"></span>Now</li>
      <li class="naya-steps__item"><span class="naya-steps__dot"></span>Next</li>
    </ol>
  </section>
  <div class="naya-card naya-card--list">
    <a class="naya-row" href="#"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#calendar"/></svg></span><span class="naya-row__main"><b class="naya-row__title">Detail one</b><span class="naya-row__text">Value</span></span></a>
    <a class="naya-row" href="#"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#building-2"/></svg></span><span class="naya-row__main"><b class="naya-row__title">Detail two</b><span class="naya-row__text">Value</span></span></a>
    <a class="naya-row" href="#"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#id-card"/></svg></span><span class="naya-row__main"><b class="naya-row__title">Detail three</b><span class="naya-row__text">Value</span></span></a>
  </div>
  <button class="naya-btn naya-btn--lg naya-btn--block">Main action</button>
</main>
```

## Form

One topic on each screen. Step bar, title, fields, then one large button.

```html
<header class="naya-topbar">
  <button class="naya-iconbtn" aria-label="Back"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#chevron-left"/></svg></button>
  <h1 class="naya-topbar__title">Form name</h1>
</header>
<main class="naya-page">
  <div class="naya-stepbar" role="img" aria-label="Step 1 of 3"><i data-state="done"></i><i></i><i></i></div>
  <div><h2 class="naya-title">What we need</h2><p class="naya-subtitle">Why we ask for it, in one line.</p></div>
  <label class="naya-field"><span class="naya-field__label">Label</span><input class="naya-input" placeholder="Placeholder"></label>
  <label class="naya-field"><span class="naya-field__label">Choose one</span><select class="naya-input"><option>First option</option><option>Second option</option></select></label>
  <label class="naya-upload"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#upload"/></svg></span><span class="naya-row__main"><b class="naya-row__title">Add a file</b><span class="naya-row__text">Photo or PDF</span></span><input type="file" aria-label="Add a file"></label>
  <button class="naya-btn naya-btn--lg naya-btn--block">Continue</button>
</main>
```

## Settings

Profile first, then rows grouped by topic.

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
<main class="naya-page">
  <div class="naya-section"><h2 class="naya-section__title">Profile</h2></div>
  <div class="naya-card naya-card--list">
    <a class="naya-row" href="#"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#user"/></svg></span><span class="naya-row__main"><b class="naya-row__title">Personal details</b><span class="naya-row__text">Supporting text</span></span><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#chevron-right"/></svg></a>
    <a class="naya-row" href="#"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#wallet"/></svg></span><span class="naya-row__main"><b class="naya-row__title">Payment account</b><span class="naya-row__text">Supporting text</span></span><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#chevron-right"/></svg></a>
  </div>
  <div class="naya-section"><h2 class="naya-section__title">App</h2></div>
  <div class="naya-card naya-card--list">
    <a class="naya-row" href="#"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#bell"/></svg></span><span class="naya-row__main"><b class="naya-row__title">Notifications</b><span class="naya-row__text">Supporting text</span></span><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#chevron-right"/></svg></a>
    <a class="naya-row" href="#"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#globe"/></svg></span><span class="naya-row__main"><b class="naya-row__title">Language</b><span class="naya-row__text">Supporting text</span></span><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#chevron-right"/></svg></a>
    <a class="naya-row" href="#"><span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#lock"/></svg></span><span class="naya-row__main"><b class="naya-row__title">Security</b><span class="naya-row__text">Supporting text</span></span><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#chevron-right"/></svg></a>
  </div>
  <button class="naya-btn naya-btn--lg naya-btn--secondary naya-btn--block"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#log-out"/></svg> Log out</button>
</main>
<nav class="naya-nav" aria-label="Main">
  <a class="naya-nav__item" href="#"><span class="naya-nav__icon"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#house"/></svg></span>Home</a>
  <a class="naya-nav__item" href="#"><span class="naya-nav__icon"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#wallet"/></svg></span>Second</a>
  <a class="naya-nav__item naya-nav__item--main" href="#"><span class="naya-nav__icon"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#briefcase"/></svg></span>Main</a>
  <a class="naya-nav__item" href="#"><span class="naya-nav__icon"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#file-text"/></svg></span>Fourth</a>
  <a class="naya-nav__item" href="#" aria-current="page"><span class="naya-nav__icon"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#user"/></svg></span>Account</a>
</nav>
```

## Nothing here yet

The same top bar or header, with one card that says what to do next.

```html
<header class="naya-topbar"><h1 class="naya-topbar__title">Screen title</h1></header>
<main class="naya-page">
  <section class="naya-card naya-empty">
    <span class="naya-tile"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#shield-check"/></svg></span>
    <h2 class="naya-empty__title">Nothing here yet</h2>
    <p class="naya-empty__text">When this will fill up, in one or two lines.</p>
    <button class="naya-btn">Next step</button>
  </section>
</main>
<nav class="naya-nav" aria-label="Main">
  <a class="naya-nav__item" href="#" aria-current="page"><span class="naya-nav__icon"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#house"/></svg></span>Home</a>
  <a class="naya-nav__item" href="#"><span class="naya-nav__icon"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#wallet"/></svg></span>Second</a>
  <a class="naya-nav__item naya-nav__item--main" href="#"><span class="naya-nav__icon"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#briefcase"/></svg></span>Main</a>
  <a class="naya-nav__item" href="#"><span class="naya-nav__icon"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#file-text"/></svg></span>Fourth</a>
  <a class="naya-nav__item" href="#"><span class="naya-nav__icon"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#user"/></svg></span>Account</a>
</nav>
```

## End of a flow

Say it worked, say what happens next, and give one way forward.

```html
<main class="naya-page">
  <div class="naya-result"><svg class="naya-icon" aria-hidden="true"><use href="icons.svg#check"/></svg></div>
  <div style="text-align:center"><h1 class="naya-title">All done</h1><p class="naya-subtitle">What happens next, in one line.</p></div>
  <button class="naya-btn naya-btn--lg naya-btn--block">Continue</button>
  <button class="naya-btn naya-btn--lg naya-btn--secondary naya-btn--block">Do it later</button>
</main>
```
