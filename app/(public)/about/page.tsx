export default function AboutPage() {
  return (
    <main className="max-w-2xl mx-auto py-8">
      <div className="relative rounded-3xl bg-slate-900/80 border border-white/15 p-8 sm:p-10 backdrop-blur-2xl shadow-2xl text-center space-y-8">
        
        {/* Profile Avatar */}
        <div className="relative w-28 h-28 mx-auto rounded-3xl bg-gradient-to-tr from-rose-900 to-amber-500 p-1 shadow-2xl">
          <div className="w-full h-full bg-slate-950 rounded-[22px] flex items-center justify-center text-4xl">
            👨‍💻
          </div>
        </div>

        <div>
          <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-amber-400 bg-amber-400/10 border border-amber-400/20 px-3.5 py-1 rounded-full uppercase">
            DEVELOPER PROFILE
          </span>
          <h1 className="text-3xl font-black text-white mt-4 tracking-tight">
            [ นาย ณัฐพัชร ศิริวราพัฒน์ ]
          </h1>
          <p className="text-rose-300 font-mono text-sm mt-1">
            Student ID: [ 673450035-6]
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 text-left font-mono text-xs pt-4 border-t border-white/10">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <span className="text-slate-500 block mb-1">FACULTY / DEPARTMENT</span>
            <span className="text-slate-200 font-bold">[ สหวิทยการ มข / สาขาวิชาวิทยาการคอมพิวเตอร์]</span>
          </div>
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
            <span className="text-slate-500 block mb-1">INSTITUTION</span>
            <span className="text-slate-200 font-bold">Khon Kaen University</span>
          </div>
        </div>
      </div>
    </main>
  )
}