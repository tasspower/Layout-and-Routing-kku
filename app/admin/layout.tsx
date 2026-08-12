import Link from 'next/link'

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-slate-100 text-slate-900">
      <aside className="w-64 bg-slate-900 text-white p-6">
        <h2 className="text-2xl font-bold mb-8 text-emerald-400">Backoffice</h2>
        <ul className="space-y-4">
          <li>
            <Link href="/admin/places" className="hover:text-emerald-300 font-medium">จัดการสถานที่</Link>
          </li>
          <li className="pt-8 border-t border-slate-700">
            <Link href="/" className="hover:text-emerald-300 text-sm">← กลับหน้าเว็บไซต์หลัก</Link>
          </li>
        </ul>
      </aside>
      <main className="flex-1 p-10">
        {children}
      </main>
    </div>
  );
}