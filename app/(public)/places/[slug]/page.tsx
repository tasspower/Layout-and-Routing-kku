import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { findPlace, places } from '@/data/places'

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return places.map((place) => ({ slug: place.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const place = findPlace(slug)

  if (!place) return { title: 'ไม่พบสถานที่' }

  return {
    title: `${place.name} | Campus Guide`,
    description: place.summary,
  }
}

export default async function PlacePage({ params }: Props) {
  const { slug } = await params
  const place = findPlace(slug)

  if (!place) notFound()

  return (
    <main className="max-w-4xl mx-auto pt-4">
      <article className="rounded-3xl border border-slate-200/80 bg-white p-8 md:p-12 shadow-2xl shadow-emerald-950/[0.04]">
        {/* Banner Title */}
        <div className="border-b border-slate-100 pb-8">
          <span className="text-xs font-bold tracking-widest text-emerald-700 uppercase bg-emerald-100/80 px-3 py-1 rounded-full">
            CAMPUS LOCATION
          </span>
          <h1 className="mt-4 text-4xl md:text-5xl font-black text-slate-900 tracking-tight">
            {place.name}
          </h1>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed">
            {place.summary}
          </p>
        </div>

        {/* Info Grid */}
        <dl className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="p-5 rounded-2xl bg-stone-50 border border-slate-100">
            <dt className="text-xs font-semibold text-slate-400 uppercase tracking-wider">ตำแหน่ง / อาคาร</dt>
            <dd className="mt-2 text-base font-semibold text-slate-800">{place.building}</dd>
          </div>
          <div className="p-5 rounded-2xl bg-stone-50 border border-slate-100">
            <dt className="text-xs font-semibold text-slate-400 uppercase tracking-wider">เวลาทำการ</dt>
            <dd className="mt-2 text-base font-semibold text-slate-800">{place.openHours}</dd>
          </div>
        </dl>

        {/* Facilities */}
        <div className="mt-10">
          <h2 className="text-xl font-bold text-slate-900 mb-4">สิ่งอำนวยความสะดวก</h2>
          <div className="flex flex-wrap gap-2.5">
            {place.facilities.map((facility) => (
              <span
                key={facility}
                className="px-4 py-2 rounded-xl bg-emerald-50 text-emerald-900 text-sm font-medium border border-emerald-100"
              >
                ✓ {facility}
              </span>
            ))}
          </div>
        </div>
      </article>
    </main>
  )
}