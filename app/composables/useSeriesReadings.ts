export async function useSeriesReadings() {
  const { data } = await useAsyncData('series-readings', () =>
    queryCollection('seriesReadings').first(),
  )

  function readingFor(tmdbId?: number | null) {
    if (!tmdbId) return ''
    const hit = data.value?.readings?.find((item) => item.tmdbId === tmdbId)
    return hit?.reading?.trim() || ''
  }

  return { readingFor }
}
