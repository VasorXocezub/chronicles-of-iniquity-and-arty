import type { Metadata, Viewport } from "next";
import { Caveat, Cinzel, Cinzel_Decorative, Cormorant_Garamond, IM_Fell_English, Pinyon_Script } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/game/Providers";
import { ChristmasLock } from "@/components/game/ChristmasLock";

const cinzelDeco = Cinzel_Decorative({
  variable: "--font-cinzel-deco",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  display: "swap",
});
const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});
const fell = IM_Fell_English({
  variable: "--font-fell",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const script = Pinyon_Script({
  variable: "--font-script",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const hand = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Chronicles of Iniquity & Arty — A Very Unwise Christmas Quest",
  description:
    "Two adventurers. Two distant worlds. One friendship that probably shouldn't be left unsupervised.",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0c1526",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cinzelDeco.variable} ${cinzel.variable} ${cormorant.variable} ${fell.variable} ${script.variable} ${hand.variable} h-full`}
    >
      <body className="min-h-full bg-midnight-950 text-cream antialiased">
        <Providers>
          <ChristmasLock>{children}</ChristmasLock>
        </Providers>
      </body>
    </html>
  );
}
