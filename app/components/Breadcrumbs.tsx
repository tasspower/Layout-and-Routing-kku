"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Breadcrumbs() {
  const pathname = usePathname();
  const paths = pathname.split("/").filter((path) => path);

  return (
    <nav className="flex py-4 mx-auto max-w-6xl px-5" aria-label="Breadcrumb">
      <ol role="list" className="flex items-center space-x-4">
        <li>
          <div>
            <Link href="/" className="text-slate-400 hover:text-emerald-700 text-sm">
              หน้าแรก
            </Link>
          </div>
        </li>
        {paths.map((path, index) => {
          const href = `/${paths.slice(0, index + 1).join("/")}`;
          const isLast = index === paths.length - 1;
          
          return (
            <li key={path}>
              <div className="flex items-center">
                <span className="text-slate-300 text-sm">/</span>
                <Link
                  href={href}
                  className={`ml-4 text-sm font-medium capitalize ${
                    isLast ? "text-emerald-800 font-bold" : "text-slate-500 hover:text-emerald-700"
                  }`}
                >
                  {path}
                </Link>
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}