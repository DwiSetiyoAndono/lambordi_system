'use client';

import { useSidebar } from '@/contexts/sidebar-context';
import { AISidebar } from '@/components/ai-sidebar';
import { cn } from '@/lib/utils';

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const { isOpen } = useSidebar();

  return (
    <div className={cn("relative min-h-screen", isOpen && "overflow-hidden h-screen")}>
      <div className="min-h-screen">
        {children}
      </div>
      <AISidebar />
    </div>
  );
}
