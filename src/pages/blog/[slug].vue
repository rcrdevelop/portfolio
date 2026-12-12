<template>
  <main id="main" v-if="post">
    <div class="pbar" aria-hidden="true"><div class="pbar__fill"></div></div>

    <div class="wrap">
      <header class="phd">
        <div class="phd__crumb mono fd">
          <router-link to="/blog">Blog</router-link> / {{ post.category }}
        </div>
        <h1 class="h1-lg fd" style="animation-delay: 0.1s">{{ post.title }}</h1>
        <p class="lede fd" style="animation-delay: 0.2s">{{ post.excerpt }}</p>
        <div class="phd__by fd" style="animation-delay: 0.3s">
          <img
            :src="photoSrc('ricardo', 160)"
            alt=""
            class="phd__av"
            width="48"
            height="48"
          />
          <div>
            <div class="phd__name">{{ SITE.name }}</div>
            <div class="phd__date"
              >{{ post.date }} · {{ post.readMin }} min de lectura</div
            >
          </div>
          <span class="phd__cat mono">{{ post.category }}</span>
        </div>
      </header>

      <div class="pcover"
        ><PostCover :slug="post.slug" :label="post.title"
      /></div>

      <div class="pbody">
        <aside class="toc pbody__toc" aria-label="En este artículo">
          <div class="pbody__toc-h mono">EN ESTE ARTÍCULO</div>
          <a
            v-for="h in headings"
            :key="h.id"
            :href="`#${h.id}`"
            :class="{ 'is-active': h.id === active }"
            :aria-current="h.id === active ? 'location' : undefined"
            >{{ h.text }}</a
          >
          <div class="pbody__toc-h mono" style="margin-top: 28px"
            >COMPARTIR</div
          >
          <div class="pshare">
            <button type="button" class="btn btn--ghost" @click="copyLink">
              {{ linkCopied ? "¡Enlace copiado!" : "Copiar enlace" }}
            </button>
            <a
              class="btn btn--ghost"
              :href="whatsappHref"
              target="_blank"
              rel="noopener"
              >WhatsApp</a
            >
            <a class="btn btn--ghost" :href="shareHref">Correo</a>
          </div>
        </aside>

        <article class="pbody__art">
          <template v-for="(b, i) in post.blocks" :key="i">
            <p v-if="b.type === 'lead'" class="plead">{{ b.text }}</p>
            <h2 v-else-if="b.type === 'h2'" :id="b.id" class="ph2">{{
              b.text
            }}</h2>
            <p v-else-if="b.type === 'p'" class="pp">{{ b.text }}</p>
            <div v-else-if="b.type === 'callout'" class="pcall">
              <div class="pcall__l mono">IDEA CLAVE</div>
              <div class="pcall__t">{{ b.text }}</div>
            </div>
            <div v-else-if="b.type === 'code'" class="pcode">
              <div class="pcode__bar mono">
                <span>{{ b.file }}</span>
                <button
                  type="button"
                  class="pcode__copy"
                  @click="copy(b.code || '', i)"
                >
                  {{ copied === i ? "¡Copiado!" : "Copiar" }}
                </button>
              </div>
              <pre><code>{{ b.code }}</code></pre>
            </div>
            <ul v-else-if="b.type === 'list'" class="plist">
              <li v-for="it in b.items" :key="it">{{ it }}</li>
            </ul>
            <blockquote v-else-if="b.type === 'quote'" class="pquote">{{
              b.text
            }}</blockquote>
          </template>

          <div class="ptags">
            <span v-for="t in post.tags" :key="t" class="chip">#{{ t }}</span>
          </div>

          <div class="pauthor">
            <img
              :src="photoSrc('ricardo', 160)"
              alt=""
              width="84"
              height="84"
            />
            <div>
              <div class="pauthor__n">Escrito por {{ SITE.name }}</div>
              <p
                >Desarrollador fullstack freelance con 6+ años de experiencia y
                el backend como especialidad.</p
              >
              <router-link to="/about">Conocer más →</router-link>
            </div>
          </div>
        </article>
      </div>

      <section v-if="related.length" class="prel">
        <h2 class="h2-xl">Sigue leyendo</h2>
        <div class="prel__grid">
          <component
            :is="r.published ? 'router-link' : 'div'"
            v-for="r in related"
            :key="r.slug"
            v-bind="r.published ? { to: `/blog/${r.slug}` } : {}"
            class="tile prel__card"
          >
            <div class="mono prel__c">{{ r.category.toUpperCase() }}</div>
            <div class="prel__t">{{ r.title }}</div>
          </component>
        </div>
      </section>

      <CtaBand
        title="¿Esto aplica a tu proyecto? Hablemos."
        label="Escríbeme"
      />
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import PostCover from "@/components/PostCover.vue";
import CtaBand from "@/components/CtaBand.vue";
import { OG_IMAGE, isoDate, personLd, usePageMeta } from "@/composables/seo";
import { SITE, photoSrc } from "@/config/site";
import { findPost, visiblePosts } from "@/data/blog";

const route = useRoute();
const router = useRouter();
const slug = String((route.params as Record<string, unknown>).slug ?? "");
const post = findPost(slug);

if (!post) {
  void router.replace("/blog");
}

usePageMeta(post?.title ?? "Blog", post?.excerpt ?? "", `/blog/${slug}`, {
  noindex: !post?.published,
  type: "article",
  published: post ? isoDate(post.date) : undefined,
  jsonLd: post
    ? [
        {
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: isoDate(post.date),
          inLanguage: "es",
          image: OG_IMAGE,
          keywords: post.tags.join(", "),
          mainEntityOfPage: `${SITE.url}/blog/${slug}`,
          author: { ...personLd }
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Inicio",
              item: SITE.url
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Blog",
              item: `${SITE.url}/blog`
            },
            {
              "@type": "ListItem",
              position: 3,
              name: post.title,
              item: `${SITE.url}/blog/${slug}`
            }
          ]
        }
      ]
    : undefined
});

const headings = computed(() =>
  (post?.blocks ?? [])
    .filter(b => b.type === "h2")
    .map(b => ({ id: b.id!, text: b.text! }))
);
const related = computed(() =>
  visiblePosts()
    .filter(p => p.slug !== slug)
    .slice(0, 3)
);
const shareHref = computed(
  () =>
    `mailto:?subject=${encodeURIComponent(post?.title ?? "")}&body=${encodeURIComponent(`${SITE.url}/blog/${slug}`)}`
);

const postUrl = `${SITE.url}/blog/${slug}`;
const whatsappHref = computed(
  () =>
    `https://wa.me/?text=${encodeURIComponent(`${post?.title ?? ""} ${postUrl}`)}`
);
const linkCopied = ref(false);
async function copyLink() {
  try {
    await navigator.clipboard.writeText(
      import.meta.env.DEV ? window.location.href : postUrl
    );
    linkCopied.value = true;
    setTimeout(() => (linkCopied.value = false), 1800);
  } catch {
    linkCopied.value = false;
  }
}

// Resalta en el índice la sección que se está leyendo.
const active = ref("");
function updateActive() {
  const hs = headings.value;
  let cur = hs[0]?.id ?? "";
  for (const h of hs) {
    const el = document.getElementById(h.id);
    if (el && el.getBoundingClientRect().top <= 160) cur = h.id;
  }
  if (
    window.innerHeight + window.scrollY >= document.body.scrollHeight - 4 &&
    hs.length
  ) {
    cur = hs[hs.length - 1]!.id;
  }
  active.value = cur;
}
onMounted(() => {
  updateActive();
  window.addEventListener("scroll", updateActive, { passive: true });
});
onBeforeUnmount(() => window.removeEventListener("scroll", updateActive));

const copied = ref<number | null>(null);
async function copy(code: string, i: number) {
  try {
    await navigator.clipboard.writeText(code);
    copied.value = i;
    setTimeout(() => (copied.value = null), 1800);
  } catch {
    copied.value = null;
  }
}
</script>

<style scoped lang="scss">
@keyframes prog {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}
.pbar {
  position: sticky;
  top: 0;
  z-index: 50;
  height: 4px;
  background: #1a1a24;
}
.pbar__fill {
  height: 4px;
  background: var(--ac);
  transform-origin: left;
  transform: scaleX(0);
}
@supports (animation-timeline: scroll()) {
  .pbar__fill {
    animation: prog linear both;
    animation-timeline: scroll(root);
  }
}
@media (prefers-reduced-motion: reduce) {
  .pbar__fill {
    animation: none;
    transform: scaleX(1);
  }
}

.phd {
  max-width: 860px;
  margin: 0 auto;
  padding-top: 32px;
  padding-bottom: 36px;
}
.phd__crumb {
  font-size: 13px;
  color: var(--muted);
}
.phd__crumb a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: var(--ac);
}
.phd__by {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
  margin-top: 28px;
}
.phd__av {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  object-position: 50% 30%;
  border: 2px solid var(--ac);
}
.phd__name {
  color: #fff;
  font-weight: 700;
  font-size: 15px;
}
.phd__date {
  color: var(--muted);
  font-size: 14px;
}
.phd__cat {
  margin-left: auto;
  font-size: 12px;
  padding: 7px 14px;
  border-radius: 999px;
  border: 1px solid var(--ac);
  color: var(--ac);
}

.pcover {
  max-width: 1000px;
  margin: 0 auto 24px;
  aspect-ratio: 16 / 7;
  border-radius: 22px;
  overflow: hidden;
  border: 1px solid #3d3d50;
}
.pbody {
  display: flex;
  flex-wrap: wrap;
  gap: 56px;
  justify-content: center;
  align-items: flex-start;
  padding-top: 24px;
  padding-bottom: 72px;
}
.pbody__toc {
  flex: 0 1 260px;
  min-width: 220px;
  position: sticky;
  top: 24px;
}
.pbody__toc-h {
  font-size: 12px;
  letter-spacing: 2px;
  color: var(--muted);
  margin-bottom: 12px;
}
.pshare {
  display: flex;
  flex-direction: column;
  gap: 10px;
  align-items: flex-start;
}
.pshare .btn {
  padding: 11px 18px;
}
.pbody__art {
  flex: 1 1 560px;
  max-width: 720px;
  min-width: 0;
}
@media (max-width: 859px) {
  .pbody__toc {
    position: static;
  }
}

.plead {
  font-size: 21px;
  line-height: 1.7;
  color: var(--ink);
  margin: 0 0 18px;
}
.ph2 {
  font-family: var(--f-serif);
  font-size: 34px;
  letter-spacing: -0.8px;
  color: #fff;
  margin: 48px 0 14px;
  scroll-margin-top: 24px;
}
.pp {
  font-size: 18px;
  line-height: 1.8;
  color: var(--body);
  margin: 0 0 18px;
}
.pcall {
  border: 1px solid var(--ac);
  background: #101a33;
  border-radius: 16px;
  padding: 22px 24px;
  margin: 26px 0;
}
.pcall__l {
  font-size: 12px;
  letter-spacing: 2px;
  color: var(--ac);
  margin-bottom: 8px;
}
.pcall__t {
  font-size: 18px;
  line-height: 1.65;
  color: #fff;
}
.pcode {
  background: #0d1117;
  border: 1px solid #2a2f3a;
  border-radius: 14px;
  margin: 24px 0;
  overflow: hidden;
}
.pcode__bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 16px;
  border-bottom: 1px solid #2a2f3a;
  font-size: 12px;
  color: var(--muted);
}
.pcode__copy {
  background: none;
  border: 0;
  color: var(--ac);
  font: inherit;
  cursor: pointer;
  min-height: 44px;
  padding: 0 10px;
}
.pcode pre {
  margin: 0;
  padding: 20px;
  font-family: var(--f-mono);
  font-size: 14px;
  line-height: 1.8;
  color: #e6edf3;
  overflow-x: auto;
}
.plist {
  margin: 0 0 18px;
  padding-left: 24px;
  font-size: 18px;
  line-height: 1.8;
  color: var(--body);
}
.plist li {
  margin-bottom: 8px;
}
.pquote {
  margin: 32px 0;
  padding: 6px 0 6px 26px;
  border-left: 4px solid var(--ac);
  font-family: var(--f-serif);
  font-style: italic;
  font-size: 28px;
  line-height: 1.4;
  color: #fff;
}
.ptags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 28px;
}
.pauthor {
  display: flex;
  flex-wrap: wrap;
  gap: 22px;
  align-items: center;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 20px;
  padding: 26px;
  margin-top: 44px;
}
.pauthor img {
  width: 84px;
  height: 84px;
  border-radius: 50%;
  object-fit: cover;
  object-position: 50% 30%;
  border: 3px solid var(--ac);
}
.pauthor__n {
  font-family: var(--f-serif);
  font-size: 24px;
  font-weight: 900;
  color: #fff;
}
.pauthor p {
  font-size: 15px;
  line-height: 1.6;
  color: var(--body);
  margin: 6px 0 10px;
}
.pauthor a {
  color: var(--ac);
  font-weight: 700;
  font-size: 15px;
}
.prel {
  padding-bottom: 72px;
}
.prel__grid {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  margin-top: 24px;
}
.prel__card {
  display: block;
  flex: 1 1 280px;
  min-width: 0;
  border-radius: 18px;
  padding: 24px;
}
.prel__c {
  font-size: 12px;
  color: var(--ac);
}
.prel__t {
  font-family: var(--f-serif);
  font-size: 22px;
  line-height: 1.25;
  font-weight: 700;
  color: #fff;
  margin-top: 10px;
}
</style>
