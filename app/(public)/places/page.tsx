'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { places as initialPlaces, Place } from '@/data/places'

export default function PlacesPage() {
  const [placesList, setPlacesList] = useState<Place[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedBuilding, setSelectedBuilding] = useState('ทั้งหมด')

  useEffect(() => {
    const savedPlaces = localStorage.getItem('campus_places')
    if (savedPlaces) {
      try {
        setPlacesList(JSON.parse(savedPlaces))
      } catch {
        setPlacesList(initialPlaces)
      }
    } else {
      setPlacesList(initialPlaces)
    }
  }, [])

  // รายชื่ออาคารทั้งหมดสำหรับทำตัวกรอง
  const buildings = ['ทั้งหมด', ...Array.from(new Set(placesList.map((p) => p.building).filter(Boolean)))]

  // ค้นหาและกรองสถานที่
  const filteredPlaces = placesList.filter((place) => {
    const matchesSearch =
      place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      place.building.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesBuilding =
      selectedBuilding === 'ทั้งหมด' || place.building === selectedBuilding

    return matchesSearch && matchesBuilding
  })

  return (
    <main className="pt-4 space-y-8">
      {/* Title & Search Bar */}
      <div className="bg-gradient-to-r from-rose-950 to-rose-900 rounded-3xl p-8 text-white shadow-xl">
        <span className="text-xs font-bold tracking-widest text-amber-400 uppercase bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
          KKU Directory
        </span>
        <h1 className="text-3xl md:text-4xl font-black mt-3">ค้นหาสถานที่ภายใน มข.</h1>
        <p className="text-rose-200 text-sm mt-1">พิมพ์ชื่อสถานที่ อาคาร หรือบริการที่ต้องการค้นหา</p>

        {/* Input Search */}
        <div className="mt-6 relative max-w-2xl">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="🔍 ค้นหาเช่น ห้องสมุด, โรงอาหาร, ฟิตเนส..."
            className="w-full px-5 py-3.5 rounded-2xl bg-white text-slate-900 placeholder-slate-400 text-sm font-medium focus:outline-none focus:ring-4 focus:ring-amber-400/50 shadow-lg"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-3.5 text-xs text-slate-400 hover:text-slate-600 bg-slate-100 px-2 py-1 rounded-lg"
            >
              ล้าง
            </button>
          )}
        </div>
      </div>

      {/* Filter Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2 whitespace-nowrap">
          กรองตามอาคาร:
        </span>
        {buildings.map((building) => (
          <button
            key={building}
            onClick={() => setSelectedBuilding(building)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              selectedBuilding === building
                ? 'bg-rose-900 text-white shadow-md shadow-rose-900/20'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-rose-50 hover:text-rose-900'
            }`}
          >
            {building}
          </button>
        ))}
      </div>

      {/* Places Cards Grid */}
      {filteredPlaces.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-slate-300">
          <p className="text-4xl">🔍</p>
          <h3 className="text-lg font-bold text-slate-700 mt-2">ไม่พบสถานที่ตรงกับคำค้นหา</h3>
          <p className="text-xs text-slate-400 mt-1">ลองเปลี่ยนคำค้นหา หรือเลือกหมวดหมู่อื่น</p>
        </div>
      ) : (
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPlaces.map((place) => (
            <li key={place.slug}>
              <article className="group h-full rounded-3xl border border-slate-200/80 bg-white p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden relative">
                <div className="absolute top-0 right-0 w-28 h-28 bg-rose-900/5 rounded-bl-full pointer-events-none group-hover:bg-rose-900/10 transition-colors" />

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-bold text-rose-900 bg-rose-50 px-2.5 py-1 rounded-md border border-rose-100">
                      📍 {place.building || 'อาคาร มข.'}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-800 group-hover:text-rose-900 transition-colors">
                    {place.name}
                  </h2>
                  <p className="mt-2.5 text-slate-600 text-sm leading-relaxed line-clamp-3">
                    {place.summary}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">
                    ✨ {place.facilities ? place.facilities.length : 0} สิ่งอำนวยความสะดวก
                  </span>
                  <Link
                    href={`/places/${place.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-rose-900 group-hover:text-rose-700 transition-colors"
                  >
                    ดูรายละเอียด <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}