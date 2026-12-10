"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Camera, Download, Share2, X } from "lucide-react";
import { useState } from "react";
import { createPortal } from "react-dom";
import { sound } from "@/lib/audio";

/* Photo mode: snap the current scene with both heroes, in a storybook frame with the date. */

function svgToImage(
  svg: SVGSVGElement,
  w: number,
  h: number,
): Promise<HTMLImageElement> {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("width", String(w));
  clone.setAttribute("height", String(h));
  clone.removeAttribute("class");
  const src =
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(new XMLSerializer().serializeToString(clone));
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function fontOf(selector: string, fallback: string) {
  const el = document.querySelector(selector);
  return el ? getComputedStyle(el).fontFamily : fallback;
}

async function snap(chapterLabel: string): Promise<Blob> {
  const wrap = document.querySelector<HTMLElement>(
    '[data-testid="scene-wrap"]',
  );
  if (!wrap) throw new Error("no scene");
  const box = wrap.getBoundingClientRect();
  const scenes = wrap.querySelectorAll<SVGSVGElement>(":scope > div > svg");
  const scene = scenes[scenes.length - 1];
  const S = 2; // sharpness
  const pad = Math.round(Math.min(box.width, box.height) * 0.06);
  const banner = Math.round(Math.max(64, box.height * 0.13));
  const W = Math.round(box.width) + pad * 2;
  const H = Math.round(box.height) + pad * 2 + banner;
  const c = document.createElement("canvas");
  c.width = W * S;
  c.height = H * S;
  const g = c.getContext("2d")!;
  g.scale(S, S);
  await document.fonts.ready;

  // parchment page
  const paper = g.createLinearGradient(0, 0, W, H);
  paper.addColorStop(0, "#f6eedb");
  paper.addColorStop(1, "#e3cfa2");
  g.fillStyle = paper;
  g.fillRect(0, 0, W, H);

  // the scene
  g.save();
  g.beginPath();
  g.rect(pad, pad, box.width, box.height);
  g.clip();
  g.fillStyle = "#0c1526";
  g.fillRect(pad, pad, box.width, box.height);
  if (scene)
    g.drawImage(
      await svgToImage(scene, Math.round(box.width), Math.round(box.height)),
      pad,
      pad,
      box.width,
      box.height,
    );
  for (const hero of ["iniquity", "arty"] as const) {
    const fig = document.querySelector<SVGSVGElement>(
      `[data-testid="figure-${hero}"]`,
    );
    if (!fig) continue;
    const r = fig.getBoundingClientRect();
    if (!r.width) continue;
    const img = await svgToImage(
      fig,
      Math.round(r.width),
      Math.round(r.height),
    );
    const x = pad + r.left - box.left;
    const y = pad + r.top - box.top;
    g.save();
    if (hero === "arty") {
      g.translate(x + r.width, y);
      g.scale(-1, 1);
      g.drawImage(img, 0, 0, r.width, r.height);
    } else g.drawImage(img, x, y, r.width, r.height);
    g.restore();
  }
  g.restore();

  // gold frame
  g.strokeStyle = "#7d5f1f";
  g.lineWidth = 3;
  g.strokeRect(pad - 4, pad - 4, box.width + 8, box.height + 8);
  g.strokeStyle = "#c9a24a";
  g.lineWidth = 2;
  g.strokeRect(pad - 9, pad - 9, box.width + 18, box.height + 18);
  g.strokeStyle = "rgba(125,95,31,.6)";
  g.lineWidth = 1.5;
  g.strokeRect(8, 8, W - 16, H - 16);
  for (const [cx, cy] of [
    [pad - 9, pad - 9],
    [pad + box.width + 9, pad - 9],
    [pad - 9, pad + box.height + 9],
    [pad + box.width + 9, pad + box.height + 9],
  ]) {
    g.save();
    g.translate(cx, cy);
    g.rotate(Math.PI / 4);
    g.fillStyle = "#f5e4b3";
    g.strokeStyle = "#7d5f1f";
    g.fillRect(-6, -6, 12, 12);
    g.strokeRect(-6, -6, 12, 12);
    g.restore();
  }

  // caption: title and date
  const display = fontOf(".font-display", "serif");
  const serif = getComputedStyle(document.body).fontFamily;
  const date = new Date().toLocaleDateString(undefined, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  const mid = pad + box.height + pad / 2 + banner / 2;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = "#6e2a35";
  g.font = `800 ${Math.round(banner * 0.34)}px ${display}`;
  g.fillText("Iniquity & Arty", W / 2, mid - banner * 0.17);
  g.fillStyle = "#4a3a24";
  g.font = `italic 500 ${Math.round(banner * 0.22)}px ${serif}`;
  g.fillText(`${chapterLabel} · ${date}`, W / 2, mid + banner * 0.2);

  return new Promise((resolve, reject) =>
    c.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("no blob"))),
      "image/png",
    ),
  );
}

export function PhotoMode({ chapterLabel }: { chapterLabel: string }) {
  const [shot, setShot] = useState<{ url: string; blob: Blob } | null>(null);
  const [busy, setBusy] = useState(false);
  const [flash, setFlash] = useState(0);
  const fileName = `iniquity-and-arty-${new Date().toISOString().slice(0, 10)}.png`;

  const take = async () => {
    if (busy) return;
    setBusy(true);
    sound.play("click");
    setFlash((f) => f + 1);
    try {
      const blob = await snap(chapterLabel);
      setShot({ url: URL.createObjectURL(blob), blob });
    } catch (e) {
      console.warn("[photo] could not take photo", e);
    } finally {
      setBusy(false);
    }
  };
  const close = () => {
    if (shot) URL.revokeObjectURL(shot.url);
    setShot(null);
  };
  const file = shot
    ? new File([shot.blob], fileName, { type: "image/png" })
    : null;
  const canShare =
    !!file &&
    typeof navigator !== "undefined" &&
    !!navigator.canShare?.({ files: [file] });

  return (
    <>
      <button
        type="button"
        onClick={take}
        disabled={busy}
        aria-label="Photo mode: take a picture of this scene"
        className="pointer-events-auto mt-2 inline-flex items-center gap-1.5 rounded-full border border-gold-500/70 bg-midnight-900/70 px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.25em] text-gold-200 backdrop-blur-sm hover:border-gold-200 hover:text-gold-100"
      >
        <Camera className="h-3.5 w-3.5" /> {busy ? "Snap…" : "Photo"}
      </button>

      {typeof document !== "undefined" &&
        createPortal(
          <>
            <AnimatePresence>
              {flash > 0 && (
                <motion.div
                  key={flash}
                  className="pointer-events-none fixed inset-0 z-[60] bg-white"
                  initial={{ opacity: 0.8 }}
                  animate={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                />
              )}
            </AnimatePresence>

            <AnimatePresence>
              {shot && (
                <motion.div
                  className="pointer-events-auto fixed inset-0 z-[55] flex flex-col items-center justify-center gap-4 bg-midnight-950/90 p-4 backdrop-blur-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  role="dialog"
                  aria-modal="true"
                  aria-label="Your photo"
                  onClick={close}
                >
                  <motion.img
                    src={shot.url}
                    alt="A storybook photo of Iniquity and Arty in this scene"
                    initial={{ scale: 0.9, rotate: -2 }}
                    animate={{ scale: 1, rotate: -1 }}
                    className="max-h-[70vh] max-w-full shadow-[0_20px_60px_rgba(0,0,0,.7)]"
                    onClick={(e) => e.stopPropagation()}
                  />
                  <div
                    className="flex flex-wrap items-center justify-center gap-3"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a
                      href={shot.url}
                      download={fileName}
                      onClick={() => sound.play("chime")}
                      className="inline-flex items-center gap-2 border border-gold-200/80 bg-gradient-to-b from-gold-300 via-gold-500 to-gold-700 px-6 py-3 font-heading text-sm uppercase tracking-[0.18em] text-ink"
                    >
                      <Download className="h-4 w-4" /> Save photo
                    </a>
                    {canShare && (
                      <button
                        type="button"
                        onClick={() =>
                          navigator
                            .share({ files: [file!], title: "Iniquity & Arty" })
                            .catch(() => {})
                        }
                        className="inline-flex items-center gap-2 border border-gold-500/60 bg-midnight-900/80 px-6 py-3 font-heading text-sm uppercase tracking-[0.18em] text-gold-200"
                      >
                        <Share2 className="h-4 w-4" /> Share
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={close}
                      className="inline-flex items-center gap-2 px-4 py-3 font-heading text-sm uppercase tracking-[0.18em] text-gold-200/80 hover:text-gold-100"
                    >
                      <X className="h-4 w-4" /> Close
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </>,
          document.body,
        )}
    </>
  );
}
