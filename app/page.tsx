import Link from 'next/link'
import { places } from '@/data/places'

export default function HomePage() {
  return (
    <main className="space-y-16 pt-4">
      {/* 1. HERO BANNER ยิ่งใหญ่สไตล์ มข. */}
      <section className="relative rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-rose-950 via-rose-900 to-amber-950 text-white p-8 md:p-16 border border-rose-800/30">
        {/* Background Decorative Graphic */}
        <div className="absolute -right-10 -bottom-10 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-12 top-12 opacity-10 hidden lg:block">
          {/* ตราสัญลักษณ์ มข. จางๆ ด้านหลัง */}
          <svg width="280" height="320" viewBox="0 0 100 120" fill="currentColor">
            <path d="M50 5 L60 25 L40 25 Z" />
            <path d="M45 25 L55 25 L58 45 L42 45 Z" />
            <path d="M40 45 L60 45 L65 75 L35 75 Z" />
            <path d="M30 75 L70 75 L75 95 L25 95 Z" />
            <rect x="20" y="95" width="60" height="12" rx="3" />
          </svg>
        </div>

        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold tracking-wider uppercase mb-6 backdrop-blur-md">
            🎓 Welcome to Khon Kaen University
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none">
            สำรวจพื้นที่และบริการ <br />
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 bg-clip-text text-transparent">
              มหาวิทยาลัยขอนแก่น
            </span>
          </h1>
          <p className="mt-6 text-slate-200 text-base sm:text-lg leading-relaxed font-light">
            ค้นหาอาคารเรียน ห้องสมุด ศูนย์อาหาร ฟิตเนส และจุดบริการนักศึกษาครบครันด้วยระบบแผนที่นำทางอัจฉริยะ
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/places"
              className="bg-amber-500 hover:bg-amber-400 text-rose-950 font-bold px-7 py-3.5 rounded-2xl shadow-lg shadow-amber-500/20 transition-all hover:scale-105 flex items-center gap-2"
            >
              🔍 ค้นหาสถานที่ทั้งหมด
            </Link>
            <Link
              href="/admin/places"
              className="bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3.5 rounded-2xl backdrop-blur-md border border-white/20 transition-all"
            >
              ⚙️ จัดการข้อมูล (สำหรับเจ้าหน้าที่)
            </Link>
          </div>
        </div>
      </section>

      {/* 2. STATS BAR (สถิติมหาวิทยาลัย) */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'อาคารและคณะวิชา', count: '50+', icon: '🏛️' },
          { label: 'พื้นที่บริการอ่านหนังสือ', count: '24 ชม.', icon: '📚' },
          { label: 'โรงอาหาร & คาเฟ่', count: '15+ แห่ง', icon: '🍲' },
          { label: 'พื้นที่สีเขียว & กีฬา', count: '5,500 ไร่', icon: '🌳' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl p-6 border border-rose-900/10 shadow-sm hover:shadow-md transition">
            <div className="text-3xl mb-2">{stat.icon}</div>
            <div className="text-2xl font-black text-rose-950">{stat.count}</div>
            <div className="text-xs font-medium text-slate-500 mt-1">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* 3. FEATURED PLACES (สถานที่แนะนำ) */}
      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <div>
            <span className="text-xs font-bold text-amber-700 uppercase tracking-widest">Recommended</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-1">สถานที่ยอดนิยมใน มข.</h2>
          </div>
          <Link href="/places" className="text-sm font-bold text-rose-900 hover:underline">
            ดูทั้งหมด →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {places.slice(0, 3).map((place) => (
            <div
              key={place.slug}
              className="group bg-white rounded-3xl p-6 border border-slate-200/80 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <span className="inline-block px-3 py-1 bg-rose-50 text-rose-900 text-xs font-bold rounded-lg mb-3">
                  {place.building || 'อาคาร มข.'}
                </span>
                <h3 className="text-xl font-bold text-slate-900 group-hover:text-rose-900 transition-colors">
                  {place.name}
                </h3>
                <p className="text-slate-600 text-sm mt-2 line-clamp-2">
                  {place.summary}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center text-xs">
                <span className="text-slate-400">⏰ {place.openHours}</span>
                <Link
                  href={`/places/${place.slug}`}
                  className="font-bold text-rose-900 hover:text-rose-700"
                >
                  รายละเอียด →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}