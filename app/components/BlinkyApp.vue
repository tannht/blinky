<script setup>
import VI_PAGE from "~/lib/blinky/i18n/vi-page.js";
import { SEO_BASE, seoFor, jsonLdFor } from "~/lib/blinky/seo.js";

const props = defineProps({ locale: { type: String, default: "en" } });
const vi = props.locale === "vi";
const t = (s) => (vi && VI_PAGE[s]) || s;
const seo = seoFor(props.locale);
const otherHref = vi ? "/" : "/vi/";

useHead({
  htmlAttrs: { lang: props.locale },
  title: seo.title,
  meta: [
    { name: "description", content: seo.description },
    { name: "keywords", content: seo.keywords },
    { property: "og:url", content: seo.url },
    { property: "og:locale", content: seo.ogLocale },
    { property: "og:locale:alternate", content: seo.ogLocaleAlt },
    { property: "og:title", content: seo.title },
    { property: "og:description", content: seo.description },
    { property: "og:image:alt", content: seo.imageAlt },
    { name: "twitter:title", content: seo.title },
    { name: "twitter:description", content: seo.description },
    { name: "twitter:image:alt", content: seo.imageAlt },
  ],
  link: [
    { rel: "canonical", href: seo.url },
    { rel: "alternate", hreflang: "en", href: SEO_BASE.en },
    { rel: "alternate", hreflang: "vi", href: SEO_BASE.vi },
    { rel: "alternate", hreflang: "x-default", href: SEO_BASE.en },
  ],
  script: [{ type: "application/ld+json", innerHTML: JSON.stringify(jsonLdFor(props.locale)) }],
});

const config = useRuntimeConfig();
let cleanup = null;

onMounted(async () => {
  await nextTick();
  const { initLocale } = await import("~/lib/blinky/i18n.js");
  await initLocale(props.locale); // before app.js: its module-level tables read the locale
  const { mountApp } = await import("~/lib/blinky/app.js");
  cleanup = mountApp({
    lofiUrl: config.public.lofiUrl,
    boardsApiUrl: config.public.boardsApiUrl,
    googleClientId: config.public.googleClientId,
  });
});

onBeforeUnmount(() => {
  cleanup?.();
  cleanup = null;
});
</script>

<template>
  <div>
    <svg class="sprite" aria-hidden="true" focusable="false" width="0" height="0">
      <defs>
        <symbol id="i-chip" viewBox="0 0 24 24"><rect x="6.5" y="6.5" width="11" height="11" rx="2" /><path d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3" /></symbol>
        <symbol id="i-rotate" viewBox="0 0 24 24"><path d="M20 12a8 8 0 1 1-2.6-5.9" /><path d="M20 4v4.5h-4.5" /></symbol>
        <symbol id="i-labels" viewBox="0 0 24 24"><path d="M4 6.5h9.2l6.8 5.5-6.8 5.5H4z" /><circle cx="8.2" cy="12" r="1.3" fill="currentColor" stroke="none" /></symbol>
        <symbol id="i-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="7.5" /><circle cx="12" cy="12" r="2.2" /><path d="M12 2v4M12 18v4M2 12h4M18 12h4" /></symbol>
        <symbol id="i-assemble" viewBox="0 0 24 24"><rect x="7" y="3.2" width="10" height="6.6" rx="1.4" /><path d="M12 12.4v4.4M9.7 14.7l2.3 2.3 2.3-2.3" /><path d="M3.5 20.6h17" /><path d="M7.5 20.6v-1.8M16.5 20.6v-1.8" /></symbol>
        <symbol id="i-lab" viewBox="0 0 24 24"><path d="M9.5 3.5h5M10.5 3.5v5.3l-4.9 8.8a1.9 1.9 0 0 0 1.7 2.9h9.4a1.9 1.9 0 0 0 1.7-2.9l-4.9-8.8V3.5" /><path d="M8.1 15h7.8" /></symbol>
        <symbol id="i-wire" viewBox="0 0 24 24"><circle cx="5" cy="6.5" r="2" /><circle cx="19" cy="17.5" r="2" /><path d="M7 6.5h5.5a3.5 3.5 0 0 1 3.5 3.5v0a3.5 3.5 0 0 1-3.5 3.5h-1a3.5 3.5 0 0 0-3.5 3.5v.5H17" /></symbol>
        <symbol id="i-play" viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5L8 5.5z" /></symbol>
        <symbol id="i-expand" viewBox="0 0 24 24"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" /></symbol>
        <symbol id="i-flag" viewBox="0 0 24 24"><path d="M6 21V4M6 4.5h11l-2.2 4 2.2 4H6" /></symbol>
        <symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></symbol>
        <symbol id="i-left" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6" /></symbol>
        <symbol id="i-right" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></symbol>
        <symbol id="i-up" viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6" /></symbol>
        <symbol id="i-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></symbol>
        <symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></symbol>
        <symbol id="i-warn" viewBox="0 0 24 24"><path d="M12 4 2.8 19.5h18.4L12 4z" /><path d="M12 10v4.5M12 17.1v.4" /></symbol>
        <symbol id="i-bulb" viewBox="0 0 24 24"><path d="M9.3 17.5h5.4M10.3 20.5h3.4" /><path d="M12 3.5a6 6 0 0 0-3.6 10.8c.5.4.8 1 .9 1.7h5.4c.1-.7.4-1.3.9-1.7A6 6 0 0 0 12 3.5z" /></symbol>
        <symbol id="i-cursor" viewBox="0 0 24 24"><path d="M6 4l12 7.2-5.2 1.4L10.4 18 6 4z" /></symbol>
        <symbol id="i-board" viewBox="0 0 64 44"><rect x="6" y="8" width="52" height="28" rx="3" /><rect x="26" y="15" width="14" height="14" rx="1.5" /><path d="M12 13h8M12 31h8M46 13h6M46 31h6M12 22h6" /><circle cx="50" cy="22" r="2" /></symbol>
        <symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2.2M12 19.3v2.2M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6" /></symbol>
        <symbol id="i-moon" viewBox="0 0 24 24"><path d="M20.4 14.8A8.5 8.5 0 0 1 9.2 3.6a8.5 8.5 0 1 0 11.2 11.2z" /></symbol>
      </defs>
    </svg>

    <a class="skip" href="#lesson">{{ t('Skip to the lesson') }}</a>

    <header id="top" class="top">
      <a class="brand" href="#sec-stage" data-scroll :aria-label="t('Blinky — back to top')">
        <img class="brand__mark brand__logo" src="/favicon.svg" alt="" width="28" height="28" />
        <span class="brand__name">Blinky</span>
        <span id="brand-badge" class="brand__badge" aria-live="polite" />
      </a>
      <nav class="nav" :aria-label="t('Sections')">
        <a href="#sec-stage" data-scroll data-spy="sec-stage" class="nav__boards">{{ t('Boards') }}</a>
        <a href="#lab" data-scroll data-spy="lab" :aria-label="t('Workbench')"><span class="nav__long">{{ t('Workbench') }}</span><span class="nav__short" aria-hidden="true">{{ t('Bench') }}</span></a>
        <a href="#lesson" data-scroll data-spy="lesson">{{ t('Lesson') }}</a>
        <a href="#quiz" data-scroll data-spy="quiz">{{ t('Practice') }}</a>
        <a href="#compare" data-scroll data-spy="compare">{{ t('Compare') }}</a>
        <a class="lang-switch" :href="otherHref" :hreflang="vi ? 'en' : 'vi'" :lang="vi ? 'en' : 'vi'" :aria-label="vi ? 'English' : 'Tiếng Việt'">{{ vi ? "EN" : "VI" }}</a>
        <button id="btn-theme" type="button" class="theme-btn" data-action="toggle-theme" aria-pressed="false" :aria-label="t('Switch to light mode')" :title="t('Switch to light mode')">
          <svg class="ico theme-btn__sun" aria-hidden="true"><use href="#i-sun" /></svg>
          <svg class="ico theme-btn__moon" aria-hidden="true"><use href="#i-moon" /></svg>
        </button>
        <!-- Google sign-in (lab/drive.js); app.js shows it only when a client ID is configured -->
        <div class="auth" hidden>
          <button id="btn-auth" type="button" class="auth__btn" aria-haspopup="true" aria-expanded="false">
            <svg class="auth__g" viewBox="0 0 18 18" aria-hidden="true"><path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92a8.78 8.78 0 0 0 2.68-6.62z"/><path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z"/><path fill="#FBBC05" d="M3.97 10.72A5.4 5.4 0 0 1 3.68 9c0-.6.1-1.18.29-1.72V4.95H.96A9 9 0 0 0 0 9c0 1.45.35 2.83.96 4.05l3.01-2.33z"/><path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z"/></svg>
            <img class="auth__pic" alt="" width="22" height="22" referrerpolicy="no-referrer" hidden />
            <span class="auth__name">{{ t('Sign in') }}</span>
          </button>
          <div class="auth__menu" role="menu" hidden>
            <p class="auth__email"></p>
            <p class="auth__note">{{ t('Your workbench saves to your own Google Drive.') }}</p>
            <button type="button" class="auth__out" role="menuitem">{{ t('Sign out') }}</button>
          </div>
        </div>
      </nav>
    </header>

    <main>
      <!-- Stage: full-bleed 3D hardware studio -->
      <section id="sec-stage" class="stage" :aria-label="t('Interactive 3D model of the board')">
        <div id="view" class="stage__view">
          <div id="viewer" class="viewer" />
          <div class="stage__scrim" aria-hidden="true" />
          <div id="markers" class="markers" hidden />
          <div id="tip" class="tip" role="tooltip" aria-hidden="true" />
          <div id="loader" class="loader" role="status" aria-live="polite">
            <span class="loader__ring" aria-hidden="true" />
            <span class="loader__text">{{ t('Building the board…') }}</span>
          </div>
          <p id="zoomhint" class="toast" aria-hidden="true" v-html="t('To zoom, scroll while holding <kbd>Ctrl</kbd> or pinch on the trackpad')" />
          <p id="toast" class="toast toast--low" role="status" aria-live="polite" />
          <p id="scene-error" class="scene__error" hidden />
        </div>

        <!-- LEFT: vertical 8-board switcher -->
        <nav id="rail" class="rail frost" :aria-label="t('Choose a board')">
          <div class="rail__head">
            <span>{{ t('Boards') }}</span>
            <span class="mono">8</span>
          </div>
          <ul id="rail-list" class="rail__list" />
        </nav>

        <!-- RIGHT: active board HUD + inspector / labels / quiz -->
        <div id="info" class="info">
          <div id="head" class="head frost">
            <p class="head__meta"><span id="head-meta">&nbsp;</span><span id="head-count" class="head__count" aria-hidden="true" /></p>
            <h1 id="head-name" class="head__name">Blinky</h1>
            <p id="head-tagline" class="head__tagline">{{ t('Boards every robot builder meets — interactive in 3D') }}</p>
            <div class="head__actions">
              <button id="btn-lab" type="button" class="btn btn--sm" data-action="open-lab">
                <svg class="ico" aria-hidden="true"><use href="#i-lab" /></svg><span>{{ t('Open on the workbench') }}</span>
              </button>
              <p id="head-level" class="level" :title="t('Difficulty level')" hidden />
            </div>
            <p class="head__intro">{{ t('Inspect every chip and pin in 3D, wire circuits on the bench, or take the board apart and solder it back.') }}</p>
          </div>
          <aside id="legend" class="sub frost legend" :aria-label="t('Part labels')" hidden />
          <aside id="partcard" class="sub frost partcard" :aria-label="t('Board part')" tabindex="-1" hidden />
          <div id="quizpanel" class="sub frost quiz" role="group" :aria-label="t('Find the part quiz')" tabindex="-1" hidden />
        </div>

        <!-- BOTTOM-CENTER: single compact floating control capsule -->
        <div id="dock" class="dock">
          <div id="toolbar" class="toolbar frost" role="toolbar" :aria-label="t('View controls')">
            <div class="seg" role="group" :aria-label="t('Camera view')">
              <button type="button" class="seg__btn" data-view="iso" aria-pressed="true" :title="t('Three-quarter view')">3/4</button>
              <button type="button" class="seg__btn" data-view="top" aria-pressed="false">{{ t('Top') }}</button>
              <button type="button" class="seg__btn" data-view="bottom" aria-pressed="false">{{ t('Bottom') }}</button>
              <button type="button" class="seg__btn" data-view="front" aria-pressed="false">{{ t('Front') }}</button>
            </div>
            <span class="toolbar__sep" aria-hidden="true" />
            <div class="toolbar__group">
              <button id="btn-rotate" type="button" class="tgl" data-action="toggle-rotate" aria-pressed="false">
                <svg class="ico" aria-hidden="true"><use href="#i-rotate" /></svg><span>{{ t('Rotate') }}</span>
              </button>
              <button id="btn-labels" type="button" class="tgl" data-action="toggle-labels" aria-pressed="false">
                <svg class="ico" aria-hidden="true"><use href="#i-labels" /></svg><span>{{ t('Labels') }}</span>
              </button>
            </div>
            <span class="toolbar__sep" aria-hidden="true" />
            <div class="toolbar__cta">
              <button id="btn-quiz" type="button" class="btn btn--sm btn--ghost" data-action="quiz-toggle" aria-pressed="false">
                <svg class="ico" aria-hidden="true"><use href="#i-target" /></svg><span>{{ t('Find the part') }}</span>
              </button>
              <button id="btn-asm" type="button" class="btn btn--sm btn--accent" data-action="asm-toggle" aria-pressed="false">
                <svg class="ico" aria-hidden="true"><use href="#i-assemble" /></svg><span id="btn-asm-label">{{ t('Assemble it') }}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- Workbench -->
      <section id="lab" class="section labsec" aria-labelledby="lab-title">
        <div class="wrap wrap--wide">
          <div class="sec-top">
            <header class="sec-head">
              <h2 id="lab-title">{{ t('Wire it up on the workbench') }}</h2>
              <p class="lead">{{ t('Put a board on the bench, add sensors, motors and displays, run jumper wires from pin to pin and press Run. Guided missions walk you through real circuits; Free build lets you wire anything.') }}</p>
            </header>
            <ul class="feats" :aria-label="t('What you can do on the workbench')">
              <li><svg class="ico" aria-hidden="true"><use href="#i-flag" /></svg><div><h3>{{ t('Missions') }}</h3><p>{{ t('Step-by-step builds — blink an LED, read a sensor, drive a motor.') }}</p></div></li>
              <li><svg class="ico" aria-hidden="true"><use href="#i-wire" /></svg><div><h3>{{ t('Real wiring') }}</h3><p>{{ t('Click a pin, click another: the bench checks every connection before power-up.') }}</p></div></li>
              <li><svg class="ico" aria-hidden="true"><use href="#i-expand" /></svg><div><h3>{{ t('Room to work') }}</h3><p v-html="t('Press <b>Full screen</b> in the workbench toolbar to give the bench the whole display.')" /></div></li>
            </ul>
          </div>
          <div class="lab__frame">
            <div id="lab-root" />
            <p id="lab-note" class="lab__note" hidden>{{ t('The workbench is still being set up. The boards, lessons and quiz are ready in the meantime.') }}</p>
          </div>
        </div>
      </section>

      <!-- Lesson -->
      <section id="lesson" class="section lesson" aria-labelledby="lesson-title">
        <div class="wrap">
          <header class="sec-head">
            <h2 id="lesson-title">{{ t('Meet the board') }}</h2>
          </header>
          <div id="lesson-body" class="lesson__body">
            <p class="muted">{{ t('Loading the lesson…') }}</p>
          </div>
        </div>
      </section>

      <!-- Practice -->
      <section id="quiz" class="section practice" aria-labelledby="quiz-title">
        <div class="wrap">
          <header class="sec-head">
            <h2 id="quiz-title">{{ t('Practice with your own hands') }}</h2>
            <p class="lead">{{ t('Reading about a board is one thing; finding the parts yourself is what makes it stick. Both exercises run on the 3D model at the top of the page and work for every board.') }}</p>
          </header>
          <div class="cards">
            <article class="pcard" aria-labelledby="pcard-quiz">
              <div class="pcard__top">
                <span class="pcard__ico"><svg class="ico" aria-hidden="true"><use href="#i-target" /></svg></span>
                <span class="pcard__meta">{{ t('Quiz · ~1 min') }}</span>
              </div>
              <h3 id="pcard-quiz">{{ t('Find the part') }}</h3>
              <p class="pcard__text">{{ t('We name a part — you find it on the model and click it. Rotate the board, zoom in and flip it over, just like the real thing.') }}</p>
              <ol class="steps">
                <li><span class="steps__n">1</span><p v-html="t('<b>Read the question.</b> “Find the microcontroller — the brain of the board.”')" /></li>
                <li><span class="steps__n">2</span><p v-html="t('<b>Click the part.</b> Not sure? Take a hint, or skip and see the answer.')" /></li>
                <li><span class="steps__n">3</span><p v-html="t('<b>See your score.</b> Only first-try answers without a hint count.')" /></li>
              </ol>
              <div class="pcard__cta">
                <button id="quiz-start" type="button" class="btn" data-action="quiz-start">
                  <svg class="ico" aria-hidden="true"><use href="#i-target" /></svg><span id="quiz-start-label">{{ t('Start the quiz') }}</span>
                </button>
                <p id="quiz-info" class="pcard__info" />
              </div>
            </article>

            <article id="sec-assemble" class="pcard pcard--accent" aria-labelledby="pcard-asm">
              <div class="pcard__top">
                <span class="pcard__ico"><svg class="ico" aria-hidden="true"><use href="#i-assemble" /></svg></span>
                <span class="pcard__meta">{{ t('Assembly · ~3–5 min') }}</span>
              </div>
              <h3 id="pcard-asm">{{ t('Take it apart, put it back together') }}</h3>
              <p class="pcard__text">{{ t('The board comes apart into a tray of parts on the bench. Put every chip, connector and header back where it belongs and solder it down.') }}</p>
              <ol class="steps">
                <li><span class="steps__n">1</span><p v-html="t('<b>Pick a part from the tray.</b> Chips, connectors, headers, buttons.')" /></li>
                <li><span class="steps__n">2</span><p v-html="t('<b>Place it on its footprint.</b> The pads on the bare board show where it goes.')" /></li>
                <li><span class="steps__n">3</span><p v-html="t('<b>Solder it in.</b> When the last joint is done, the board is whole again.')" /></li>
              </ol>
              <div class="pcard__cta">
                <button id="asm-start" type="button" class="btn btn--accent" data-action="asm-start">
                  <svg class="ico" aria-hidden="true"><use href="#i-assemble" /></svg><span id="asm-start-label">{{ t('Assemble it') }}</span>
                </button>
                <p id="asm-info" class="pcard__info" />
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- Compare -->
      <section id="compare" class="section compare" aria-labelledby="compare-title">
        <div class="wrap">
          <header class="sec-head">
            <h2 id="compare-title">{{ t('All boards, side by side') }}</h2>
            <p class="lead">{{ t('The numbers that decide which board fits a project. Click a row to put that board on the bench — the lesson switches to it too.') }}</p>
          </header>
          <div id="compare-wrap" class="table-wrap" role="region" aria-labelledby="compare-title" tabindex="0">
            <table id="compare-table" class="ctable" />
          </div>
          <p class="table-note">{{ t('Prices are typical street prices and vary by seller. “Logic” is the voltage of the I/O pins — never feed 5 V into a 3.3 V board.') }}</p>
        </div>
      </section>
    </main>

    <footer class="foot">
      <div class="wrap foot__in">
        <div class="foot__brand">
          <a class="brand" href="#sec-stage" data-scroll :aria-label="t('Blinky — back to top')">
            <img class="brand__mark brand__logo" src="/favicon.svg" alt="" width="28" height="28" />
            <span class="brand__name">Blinky</span>
          </a>
          <p>{{ t('Every model is built procedurally in your browser: geometry, traces, silkscreen and markings are drawn by code — no ready-made 3D files, no photos.') }}</p>
        </div>
        <nav class="foot__nav" :aria-label="t('Footer')">
          <a href="#sec-stage" data-scroll>{{ t('Boards') }}</a>
          <a href="#lab" data-scroll>{{ t('Workbench') }}</a>
          <a href="#lesson" data-scroll>{{ t('Lesson') }}</a>
          <a href="#quiz" data-scroll>{{ t('Practice') }}</a>
          <a href="#compare" data-scroll>{{ t('Compare') }}</a>
        </nav>
        <div class="foot__end">
          <a class="foot__top" href="#sec-stage" data-scroll><svg class="ico" aria-hidden="true"><use href="#i-up" /></svg><span>{{ t('Back to top') }}</span></a>
          <p class="foot__meta">three.js · WebGL</p>
          <p class="foot__meta">Powered by <a href="https://metoolzy.com/" target="_blank" rel="noopener">Metoolzy</a> · <a href="https://aurion.io.vn/" target="_blank" rel="noopener" title="Aurion — system-wide audio enhancer for Mac &amp; Windows">Aurion</a> · <a href="https://vault2fa.io.vn/" target="_blank" rel="noopener" title="Vault2FA — 2FA authenticator in your browser">Vault2FA</a></p>
          <p class="foot__meta"><a :href="vi ? '/vi/privacy/' : '/privacy/'">{{ t('Privacy') }}</a> · <a :href="vi ? '/vi/terms/' : '/terms/'">{{ t('Terms') }}</a> · © 2026 Metoolzy</p>
        </div>
      </div>
    </footer>

    <!-- v-html: with JS on, the browser parses <noscript> content as text, so child nodes would fail hydration -->
    <noscript v-html="`<p class='noscript'>${t('The 3D models and the interactive lesson need JavaScript enabled.')}</p>`" />
  </div>
</template>
