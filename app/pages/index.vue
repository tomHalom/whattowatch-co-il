<script setup lang="ts">
const { public: pub } = useRuntimeConfig()

const { data: months } = await useAsyncData('home-months', () =>
  queryCollection('netflixMonthly').order('slug', 'DESC').all(),
)

const current = computed(() => months.value?.[0])
const archive = computed(() => months.value?.slice(1) ?? [])

// דף הבית מציג תמיד את החודש העדכני ביותר — אין "חודש הבא" אפשרי,
// רק "חודש קודם" שמצביע לחודש הראשון בארכיון (אם קיים).
const prevMonth = computed(() => archive.value[0] ?? null)
const nextMonth = computed(() => null)

// ─── Modal state ────────────────────────────────────────────────
const selectedSeries = ref<null | (typeof current.value extends null | undefined ? never : (typeof current.value)['series'][number])>(null)

function openModal(item: NonNullable<typeof selectedSeries.value>) {
  selectedSeries.value = item
}
function closeModal() {
  selectedSeries.value = null
}

const genres = [
  { slug: 'drama',       label: 'דרמה',       icon: '🎭' },
  { slug: 'thriller',    label: 'מתח',         icon: '😱' },
  { slug: 'comedy',      label: 'קומדיה',      icon: '😂' },
  { slug: 'action',      label: 'אקשן',        icon: '💥' },
  { slug: 'romance',     label: 'רומנטי',      icon: '❤️' },
  { slug: 'documentary', label: 'דוקומנטרי',   icon: '🎞️' },
  { slug: 'kids',        label: 'ילדים',       icon: '🧒' },
  { slug: 'anime',       label: 'אנימה',       icon: '⚔️' },
  { slug: 'israeli',     label: 'ישראלי',      icon: '🇮🇱' },
  { slug: 'christmas',   label: 'חג המולד',   icon: '🎄' },
  { slug: 'winter',      label: 'יום חורף',    icon: '🍜' },
]

useHead({
  title: `מה לראות ב${current.value?.monthLabel ?? 'נטפליקס'}`,
  meta: [
    {
      name: 'description',
      content: `עשר סדרות בנטפליקס ל${current.value?.monthLabel ?? 'החודש'}. מדריך, טריילר ותקציר לכל אחת.`,
    },
    { property: 'og:title', content: `מה לראות ב${current.value?.monthLabel ?? 'נטפליקס'}` },
    { property: 'og:description', content: `עשר סדרות בנטפליקס ל${current.value?.monthLabel ?? 'החודש'}. מדריך, טריילר ותקציר לכל אחת.` },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: pub.siteUrl },
    { property: 'og:image', content: `${pub.siteUrl}/og-cover.png` },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:image', content: `${pub.siteUrl}/og-cover.png` },
  ],
  link: [{ rel: 'canonical', href: pub.siteUrl }],
})

if (current.value) {
  useJsonLd(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: `10 הסדרות הכי מומלצות בנטפליקס — ${current.value!.monthLabel} ${current.value!.year}`,
      itemListElement: current.value!.series.map((s) => ({
        '@type': 'ListItem',
        position: s.rank,
        name: s.nameHe || s.name,
        url: `${pub.siteUrl}/providers/netflix/series/${slugify(s.name, s.tmdbId)}`,
      })),
    }),
    'home-itemlist',
  )
}
</script>

<template>
  <div>
    <!-- ── Modal ──────────────────────────────────────────────────────── -->
    <SeriesModal
      :series="selectedSeries"
      @close="closeModal"
    />

    <!-- ── Hero ──────────────────────────────────────────────────────── -->
    <section v-if="current" class="hero-watermark relative overflow-hidden border-b border-charcoal-line bg-charcoal-deep">
      <div class="mx-auto max-w-5xl px-4 py-12 md:py-16">
        <p class="font-utility text-xs text-sunset-gold">
          {{ $t('home.heroPrefix') }} — {{ current.monthLabel }} {{ current.year }}
        </p>
        <h1 class="mt-3 font-display text-3xl font-black leading-tight text-milk-parchment md:text-5xl max-w-2xl">
          מה לראות ב{{ current.monthLabel }}
        </h1>
        <p class="mt-3 max-w-xl text-mist-grey leading-relaxed">
          עשר סדרות נדירות בנטפליקס לחודש הזה.
        </p>
        <NuxtLink
          to="/#picks"
          class="mt-6 inline-block rounded-full bg-sunset-gold px-6 py-2.5 font-semibold text-charcoal-night hover:bg-amber-400 transition-colors"
        >
          {{ $t('home.heroCta') }}
        </NuxtLink>
      </div>
    </section>

    <!-- ── Month navigation ─────────────────────────────────────────── -->
    <div v-if="current" class="mx-auto max-w-5xl px-4 pt-6">
      <MonthNav :prev-month="prevMonth" :next-month="nextMonth" />
    </div>

    <!-- ── Editorial badge + editor's note ────────────────────────────── -->
    <div v-if="current" class="mx-auto max-w-5xl px-4 pt-8">
      <ContentRenderer :value="current" class="month-guide" />
    </div>

    <!-- ── Top 10 grid ─────────────────────────────────────────────── -->
    <div v-if="current" id="picks" class="mx-auto max-w-5xl scroll-mt-20 px-4 py-8">
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <SeriesCard
          v-for="item in current.series"
          :key="item.tmdbId + item.name"
          :rank="item.rank"
          :name="item.name"
          :name-he="item.nameHe"
          :overview="item.overview"
          :poster-path="item.posterPath"
          :vote-average="item.voteAverage"
          :genres="item.genres"
          :trailer-youtube-id="item.trailerYoutubeId"
          :editor-review="item.editorReview"
          :tmdb-id="item.tmdbId"
          :is-new="!current.isFallback && isNewThisMonth(item.firstAirDate, current.slug)"
          @open-modal="openModal(item)"
        />
      </div>
    </div>

    <p v-else class="mx-auto max-w-5xl px-4 py-16 text-center text-mist-grey">
      המדריך החודשי עדיין לא פורסם. שווה לחזור בתחילת החודש.
    </p>

    <!-- ── Ad slot ─────────────────────────────────────────────────── -->
    <div class="mx-auto max-w-5xl px-4">
      <AdSlot slot-id="home-mid" />
    </div>

    <!-- ── Genre navigation ────────────────────────────────────────── -->
    <section id="genres" class="mx-auto max-w-5xl px-4 mt-4 pb-12">
      <h2 class="font-display text-2xl font-bold text-milk-parchment">
        לפי ז'אנר
      </h2>
      <div class="mt-5 flex flex-wrap gap-3">
        <NuxtLink
          v-for="g in genres"
          :key="g.slug"
          :to="`/netflix/genre/${g.slug}`"
          class="flex items-center gap-2 rounded-lg border bg-charcoal-deep px-4 py-2.5 text-sm transition-all duration-200"
          :class="g.slug === 'christmas' || g.slug === 'winter'
            ? 'border-sunset-gold font-bold text-milk-parchment hover:bg-sunset-gold hover:text-charcoal-night'
            : 'border-charcoal-line text-mist-grey hover:border-sunset-gold hover:text-sunset-gold'"
        >
          <span aria-hidden="true">{{ g.icon }}</span>
          <span>{{ g.label }}</span>
        </NuxtLink>
      </div>
    </section>

    <!-- ── Archive ─────────────────────────────────────────────────── -->
    <section v-if="archive.length" class="border-t border-charcoal-line mx-auto max-w-5xl px-4 py-10">
      <h2 class="font-display text-2xl font-bold text-milk-parchment">
        {{ $t('home.archiveTitle') }}
      </h2>
      <MonthPicker class="mt-4" :months="archive" />
    </section>
  </div>
</template>

<style scoped>
.hero-watermark::before {
  content: "";
  position: absolute;
  left: 1rem;
  top: 50%;
  width: min(18rem, 48vw);
  height: 4.75rem;
  transform: translateY(-50%);
  pointer-events: none;
  opacity: 0.14;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 520 120'%3E%3Ctext x='0' y='102' font-family='Arial Black, Impact, sans-serif' font-size='100' font-weight='900' fill='%23E8A33D'%3ETOP10%3C/text%3E%3C/svg%3E") left center / contain no-repeat;
}
@media (max-width: 767px) {
  .hero-watermark::before {
    top: 0.85rem;
    width: 5.5rem;
    height: 1.7rem;
    opacity: 0.16;
    transform: none;
  }
}
</style>
