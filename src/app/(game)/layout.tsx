import { Hud } from "@/components/game/Hud";
import { HydrationGate } from "@/components/game/HydrationGate";

export default function GameLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-midnight-950">
      <a href="#main" className="sr-only-focusable fixed left-2 top-2 z-50 bg-gold-300 px-3 py-2 font-heading text-ink">
        Skip to content
      </a>
      <Hud />
      <HydrationGate>
        <main id="main">{children}</main>
      </HydrationGate>
    </div>
  );
}
