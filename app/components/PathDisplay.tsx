'use client';

import { usePathname } from 'next/navigation';

export function PathDisplay() {
  const pathname = usePathname();

  return (
    <div className="fixed top-4 left-4 right-4 z-50 flex justify-center">
      <div className="rounded-lg bg-black/80 text-white px-4 py-2 text-sm font-mono backdrop-blur-sm">
        Path: <span className="text-blue-400">{pathname}</span>
      </div>
    </div>
  );
}
