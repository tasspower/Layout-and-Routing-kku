'use client'

import { useState, useEffect } from 'react'
import { places as initialPlaces, Place } from '@/data/places'

export default function AdminPlaceManagement() {
  const [placesList, setPlacesList] = useState<Place[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [editingSlug, setEditingSlug] = useState<string | null>(null)

  const [formData, setFormData] = useState<Place>({
    slug: '',
    name: '',
    summary: '',
    building: '',
    openHours: '',
    facilities: [],
  })
  const [facilitiesText, setFacilitiesText] = useState('')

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
      localStorage.setItem('campus_places', JSON.stringify(initialPlaces))
    }
  }, [])

  const savePlaces = (newList: Place[]) => {
    setPlacesList(newList)
    localStorage.setItem('campus_places', JSON.stringify(newList))
  }

  // ฟังก์ชันแปลง Slug ให้เป็นรูปแบบ URL ที่ถูกต้องอัตโนมัติ (อังกฤษ, ตัวเลข, -)
  const sanitizeSlug = (rawInput: string, fallbackName: string) => {
    let str = rawInput.trim()
    
    // ถ้าผู้ใช้เผลอก๊อบ URL ลิ้งก์มาใส่ ให้ตัดเอาแค่คำท้ายสุด
    if (str.startsWith('http://') || str.startsWith('https://')) {
      try {
        const url = new URL(str)
        str = url.pathname.split('/').filter(Boolean).pop() || 'place'
      } catch {
        str = 'place'
      }
    }

    // แปลงให้เป็นตัวพิมพ์เล็ก และลบตัวอักษรพิเศษ/ภาษาไทยออก ให้เหลือเฉพาะ a-z 0-9 และ -
    let clean = str.toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '')

    // ถ้าไม่มีภาษาอังกฤษเลย ให้ตั้งชื่อแบบรันไอดีให้อัตโนมัติป้องกัน URL พัง
    if (!clean) {
      clean = `place-${Date.now().toString().slice(-4)}`
    }
    return clean
  }

  const handleOpenAdd = () => {
    setEditingSlug(null)
    setFormData({
      slug: '',
      name: '',
      summary: '',
      building: '',
      openHours: '',
      facilities: [],
    })
    setFacilitiesText('')
    setIsOpen(true)
  }

  const handleOpenEdit = (place: Place) => {
    setEditingSlug(place.slug)
    setFormData(place)
    setFacilitiesText(place.facilities ? place.facilities.join(', ') : '')
    setIsOpen(true)
  }

  const handleDelete = (slug: string) => {
    if (confirm('คุณต้องการลบสถานที่นี้ใช่หรือไม่?')) {
      const updatedList = placesList.filter((item) => item.slug !== slug)
      savePlaces(updatedList)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const facilitiesArray = facilitiesText
      .split(',')
      .map((item) => item.trim())
      .filter((item) => item !== '')

    // คลีน Slug ให้เป็น URL ที่ถูกต้องเสมอ
    const validSlug = editingSlug 
      ? formData.slug 
      : sanitizeSlug(formData.slug || formData.name, formData.name)

    const newPlaceData = { 
      ...formData, 
      slug: validSlug,
      facilities: facilitiesArray 
    }

    let updatedList: Place[]
    if (editingSlug) {
      updatedList = placesList.map((item) =>
        item.slug === editingSlug ? newPlaceData : item
      )
    } else {
      updatedList = [...placesList, newPlaceData]
    }

    savePlaces(updatedList)
    setIsOpen(false)
  }

  return (
    <main className="max-w-6xl mx-auto pb-10">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            จัดการสถานที่
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            ระบบบริหารจัดการข้อมูลสถานที่และบริการภายในมหาวิทยาลัย
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="bg-emerald-800 hover:bg-emerald-900 text-white px-5 py-2.5 rounded-xl font-medium text-sm shadow-lg shadow-emerald-900/20 transition-all hover:scale-105"
        >
          + เพิ่มสถานที่ใหม่
        </button>
      </div>

      {/* ตารางแบบกันขอบพัง และบีบข้อความยาวๆ ให้อยู่ในแถว */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xl overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[650px]">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-200/80 text-xs text-slate-500 uppercase tracking-wider">
              <th className="p-5 font-bold min-w-[150px]">ชื่อสถานที่</th>
              <th className="p-5 font-bold max-w-[200px]">SLUG (URL)</th>
              <th className="p-5 font-bold min-w-[120px]">อาคาร</th>
              <th className="p-5 font-bold text-center min-w-[140px]">การจัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
            {placesList.map((place) => (
              <tr key={place.slug} className="hover:bg-emerald-50/30 transition-colors">
                <td className="p-5 font-bold text-slate-900 whitespace-nowrap">{place.name}</td>
                <td className="p-5 font-mono text-xs text-emerald-800 max-w-[200px] truncate" title={place.slug}>
                  {place.slug}
                </td>
                <td className="p-5 text-slate-600 whitespace-nowrap">{place.building || '-'}</td>
                <td className="p-5 text-center whitespace-nowrap space-x-2">
                  <button
                    onClick={() => handleOpenEdit(place)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-100 text-emerald-800 hover:bg-emerald-200 transition-colors"
                  >
                    แก้ไข
                  </button>
                  <button
                    onClick={() => handleDelete(place.slug)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-100 text-rose-700 hover:bg-rose-200 transition-colors"
                  >
                    ลบ
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl border border-slate-100">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              {editingSlug ? 'แก้ไขข้อมูลสถานที่' : 'เพิ่มสถานที่ใหม่'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
                  ชื่อสถานที่
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  placeholder="เช่น ห้องสมุดกลาง"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
                  URL Slug <span className="text-rose-500 font-normal">(ภาษาอังกฤษเท่านั้น เช่น gym, library)</span>
                </label>
                <input
                  type="text"
                  disabled={!!editingSlug}
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-600 disabled:bg-slate-100 disabled:text-slate-400"
                  placeholder="เช่น relax-room"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
                  คำอธิบายย่อ
                </label>
                <textarea
                  required
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  rows={2}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
                    อาคาร / ชั้น
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.building}
                    onChange={(e) => setFormData({ ...formData, building: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
                    เวลาทำการ
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.openHours}
                    onChange={(e) => setFormData({ ...formData, openHours: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
                  สิ่งอำนวยความสะดวก (คั่นด้วย ,)
                </label>
                <input
                  type="text"
                  value={facilitiesText}
                  onChange={(e) => setFacilitiesText(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  placeholder="Wi-Fi, ปลั๊กไฟ, ห้องแอร์"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-5 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-sm font-medium bg-emerald-800 text-white hover:bg-emerald-900 shadow-lg shadow-emerald-900/20"
                >
                  บันทึกข้อมูล
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  )
}