import Link from 'next/link'
import Breadcrumbs from '@/app/components/Breadcrumbs'

const links = [
  { href: '/', label: 'หน้าแรก' },
  { href: '/places', label: 'ค้นหาสถานที่' },
  { href: '/about', label: 'เกี่ยวกับมหาวิทยาลัย' },
  { href: '/admin/places', label: 'ระบบหลังบ้าน' },
]

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-900/5 text-slate-800 font-sans antialiased selection:bg-rose-900 selection:text-white">
      {/* Announcement Bar ด้านบนสุด */}
      <div className="bg-gradient-to-r from-rose-950 via-rose-900 to-amber-900 text-amber-100 text-xs py-2 px-6 shadow-inner">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="bg-amber-500/20 text-amber-300 font-bold px-2 py-0.5 rounded text-[10px] tracking-wider uppercase">
              KKU Smart Campus
            </span>
            <span>ระบบค้นหาตำแหน่งอาคารและสิ่งอำนวยความสะดวก มหาวิทยาลัยขอนแก่น</span>
          </div>
          <div className="hidden sm:flex gap-4 text-[11px] opacity-80">
            <span>☎ Hotline: 043-009700</span>
            <span>📍 ขอนแก่น, ประเทศไทย</span>
          </div>
        </div>
      </div>

      {/* Header สไตล์ มข. */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/90 border-b border-rose-950/10 shadow-md">
        <nav aria-label="เมนูหลัก" className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          {/* โลโก้ มข. + ชื่อมหาวิทยาลัย */}
          <Link href="/" className="flex items-center gap-3.5 group">
            {/* ตราสัญลักษณ์ มข. (พระธาตุขามแก่น SVG Styled) */}
            <div className="relative w-11 h-11 rounded-2xl bg-gradient-to-br from-rose-900 via-rose-800 to-amber-800 p-0.5 shadow-md shadow-rose-900/30 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center p-1.5 overflow-hidden">
                <svg viewBox="0 0 100 120" className="w-full h-full text-rose-900 fill-current">
                  {/* ยอดพระธาตุ */}
                  <path d="M50 5 L60 25 L40 25 Z" className="fill-amber-500" />
                  <path d="M45 25 L55 25 L58 45 L42 45 Z" />
                  {/* องค์พระธาตุขามแก่น */}
                  <path d="M40 45 L60 45 L65 75 L35 75 Z" className="fill-rose-800" />
                  {/* ฐานพระธาตุ */}
                  <path d="M30 75 L70 75 L75 95 L25 95 Z" />
                  <rect x="20" y="95" width="60" height="12" rx="3" className="fill-amber-600" />
                </svg>
              </div>
            </div>

            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tight text-rose-950 leading-none group-hover:text-rose-800 transition-colors">
                มหาวิทยาลัยขอนแก่น
              </span>
              <span className="text-[10px] font-bold tracking-widest text-amber-700 uppercase mt-1">
                KHON KAEN UNIVERSITY
              </span>
            </div>
          </Link>

          {/* เมนูนำทาง */}
          <ul className="flex items-center gap-1 md:gap-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-slate-700 hover:text-rose-900 hover:bg-rose-50/80 transition-all duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* Breadcrumbs */}
      <div className="mx-auto max-w-7xl px-6 pt-3">
        <Breadcrumbs />
      </div>

      {/* Content Main */}
      <div className="mx-auto max-w-7xl px-6 pb-20">{children}</div>

      {/* Footer สไตล์ มข. */}
      <footer className="border-t border-rose-900/10 bg-slate-900 text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-6 grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded bg-rose-800 text-white text-xs font-bold flex items-center justify-center">
                KKU
              </div>
              <h3 className="font-bold text-white text-base">มหาวิทยาลัยขอนแก่น</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              123 หมู่ 16 ถ.มิตรภาพ ต.ในเมือง อ.เมือง จ.ขอนแก่น 40002<br />
              ศูนย์รวมข้อมูลแผนที่และตำแหน่งอาคารเรียน บริการนักศึกษาและบุคลากร
            </p>
          </div>

          <div className="text-xs space-y-2">
            <h4 className="font-bold text-amber-400 uppercase tracking-wider mb-3">ลิงก์ที่เกี่ยวข้อง</h4>
            <p><a href="https://www.kku.ac.th" target="_blank" className="hover:text-white transition">เว็บไซต์หลัก มข. (kku.ac.th)</a></p>
            <p><Link href="/places" className="hover:text-white transition">ค้นหาห้องเรียน / สำนักงาน</Link></p>
            <p><Link href="/admin/places" className="hover:text-white transition">เข้าสู่ระบบจัดการข้อมูล (Admin)</Link></p>
          </div>

          <div className="text-xs text-slate-400 space-y-2">
            <h4 className="font-bold text-amber-400 uppercase tracking-wider mb-3">เกี่ยวกับระบบ</h4>
            <p>KKU Campus Smart Guide System v2.5</p>
            <p className="pt-4 text-[11px] text-slate-500">© 2026 KHON KAEN UNIVERSITY. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}