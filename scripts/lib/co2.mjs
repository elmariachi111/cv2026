// Latest atmospheric CO2 reading for the footer, fetched once at build time.
// Source: NOAA GML weekly means at Mauna Loa (plain text, no CORS, so the
// browser can't read it directly). Columns: yr mo dy decimal ppm ...; a
// missing week is -999.99. Any failure returns null and the footer hides it.
// CO2_PPM (and optionally CO2_DATE, yyyy-mm-dd) override the fetch.

const URL = 'https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_weekly_mlo.txt'

export function parseWeekly(text) {
  let latest = null
  for (const line of text.split('\n')) {
    if (!line.trim() || line.startsWith('#')) continue
    const [yr, mo, dy, , ppm] = line.trim().split(/\s+/).map(Number)
    if (!(ppm > 0)) continue
    const date = `${yr}-${String(mo).padStart(2, '0')}-${String(dy).padStart(2, '0')}`
    latest = { ppm, date }
  }
  return latest
}

export async function latestCo2({ timeoutMs = 8000 } = {}) {
  if (process.env.CO2_PPM) {
    return { ppm: Number(process.env.CO2_PPM), date: process.env.CO2_DATE || '' }
  }
  try {
    const res = await fetch(URL, { signal: AbortSignal.timeout(timeoutMs) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const latest = parseWeekly(await res.text())
    if (!latest) throw new Error('no readings')
    return latest
  } catch (err) {
    console.warn(`[co2] no reading, footer hides it (${err.message ?? err})`)
    return null
  }
}
