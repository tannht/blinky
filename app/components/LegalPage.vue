<script setup>
// Shared layout for /privacy/, /terms/ and their /vi/ versions; content lives in lib/blinky/legal.js.
import { legalDoc, legalPath } from "~/lib/blinky/legal.js";

const props = defineProps({ doc: { type: String, required: true }, locale: { type: String, default: "en" } });
const vi = props.locale === "vi";
const d = legalDoc(props.doc, props.locale);
const ORIGIN = "https://blinky.io.vn";
const url = (l) => ORIGIN + legalPath(props.doc, l);
const other = props.doc === "privacy" ? "terms" : "privacy";

useHead({
  htmlAttrs: { lang: props.locale },
  title: `${d.title} — Blinky`,
  meta: [
    { name: "description", content: d.description },
    { property: "og:url", content: url(props.locale) },
    { property: "og:locale", content: vi ? "vi_VN" : "en_US" },
    { property: "og:title", content: `${d.title} — Blinky` },
    { property: "og:description", content: d.description },
  ],
  link: [
    { rel: "canonical", href: url(props.locale) },
    { rel: "alternate", hreflang: "en", href: url("en") },
    { rel: "alternate", hreflang: "vi", href: url("vi") },
    { rel: "alternate", hreflang: "x-default", href: url("en") },
  ],
});
</script>

<template>
  <div class="legal">
    <header class="legal__bar wrap">
      <a class="legal__brand" :href="vi ? '/vi/' : '/'"><img src="/favicon.svg" alt="" width="28" height="28" />Blinky</a>
      <a class="lang-switch" :href="legalPath(doc, vi ? 'en' : 'vi')" :hreflang="vi ? 'en' : 'vi'" :lang="vi ? 'en' : 'vi'">{{ vi ? "EN" : "VI" }}</a>
    </header>
    <main class="legal__main wrap">
      <h1>{{ d.title }}</h1>
      <p class="legal__meta">{{ vi ? "Cập nhật lần cuối" : "Last updated" }}: {{ d.updated }} · {{ vi ? "Áp dụng cho" : "Applies to" }} https://blinky.io.vn, {{ vi ? "do metoolzy.com vận hành" : "operated by metoolzy.com" }}.</p>
      <p>{{ d.intro }}</p>
      <section v-for="[h, html] in d.sections" :key="h">
        <h2>{{ h }}</h2>
        <div v-html="html" />
      </section>
      <p class="legal__end">
        <a :href="vi ? '/vi/' : '/'">← {{ vi ? "Về Blinky" : "Back to Blinky" }}</a> ·
        <a :href="legalPath(other, locale)">{{ legalDoc(other, locale).title }}</a>
      </p>
    </main>
  </div>
</template>
