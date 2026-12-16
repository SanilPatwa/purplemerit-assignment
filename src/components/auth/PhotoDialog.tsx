"use client";

import { Image as ImageIcon, TriangleAlert } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Button, Modal } from "../ui";

const CIRCLE = 0.744; // circle diameter as a share of the crop square
const OUTPUT = 320; // saved photo size in pixels

export function PhotoDialog({
  file,
  onSave,
  onCancel,
}: {
  file: File;
  onSave: (dataUrl: string) => void;
  onCancel: () => void;
}) {
  const [attempt, setAttempt] = useState(0);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [failed, setFailed] = useState(false);
  const [zoom, setZoom] = useState(1.3);
  const [offset, setOffset] = useState({ x: 0, y: 0 }); // shares of the crop square
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    let live = true;
    img.onload = () => live && setImage(img);
    img.onerror = () => live && setFailed(true);
    img.src = url;
    return () => {
      live = false;
      URL.revokeObjectURL(url);
    };
  }, [file, attempt]);

  /** Image size as shares of the square. At zoom 1 its short side fills the circle. */
  function sizeAt(z: number) {
    if (!image) return { w: 0, h: 0 };
    const short = Math.min(image.naturalWidth, image.naturalHeight);
    return { w: (image.naturalWidth / short) * CIRCLE * z, h: (image.naturalHeight / short) * CIRCLE * z };
  }
  const { w, h } = sizeAt(zoom);

  /** Keeps the circle fully covered by the image. */
  function clamp(x: number, y: number, z = zoom) {
    const size = sizeAt(z);
    const mx = (size.w - CIRCLE) / 2;
    const my = (size.h - CIRCLE) / 2;
    return { x: Math.min(mx, Math.max(-mx, x)), y: Math.min(my, Math.max(-my, y)) };
  }

  function move(e: PointerEvent) {
    if (!drag.current || !box.current) return;
    const side = box.current.clientWidth;
    setOffset(clamp(offset.x + (e.clientX - drag.current.x) / side, offset.y + (e.clientY - drag.current.y) / side));
    drag.current = { x: e.clientX, y: e.clientY };
  }

  function save() {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = OUTPUT;
    const ctx = canvas.getContext("2d");
    if (!image || !ctx) return setFailed(true);
    const scale = OUTPUT / CIRCLE;
    const left = OUTPUT / 2 + (offset.x - w / 2) * scale;
    const top = OUTPUT / 2 + (offset.y - h / 2) * scale;
    ctx.drawImage(image, left, top, w * scale, h * scale);
    onSave(canvas.toDataURL("image/jpeg", 0.88));
  }

  function retry() {
    setFailed(false);
    setImage(null);
    setAttempt(attempt + 1);
  }

  const title = failed ? "Upload failed" : "Crop your photo";

  return (
    <Modal label={title} onClose={onCancel} soft className="max-w-[440px] !rounded-[20px] p-8 font-inter">
      <h2 className="text-center text-[22px] leading-[27px] font-bold text-text">{title}</h2>
      <p className="mx-auto mt-5 max-w-[376px] text-center text-[13px] leading-4 text-body">
        {failed ? "Check your connection and try again." : "For best results, use a PNG or JPG image at least 300 × 300px."}
      </p>
      {failed ? (
        <div className="mt-5 flex aspect-square w-full flex-col items-center justify-center rounded-[12px] bg-sand">
          <span className="flex size-14 items-center justify-center rounded-full bg-white">
            <TriangleAlert size={24} strokeWidth={1.6} />
          </span>
          <p className="mt-4 text-[14px] font-medium">Upload failed</p>
        </div>
      ) : (
        <>
          <div
            ref={box}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              drag.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerMove={move}
            onPointerUp={() => (drag.current = null)}
            onPointerCancel={() => (drag.current = null)}
            className="relative mt-5 aspect-square w-full cursor-grab touch-none overflow-hidden rounded-[12px] bg-zinc-800 active:cursor-grabbing"
          >
            {image && (
              // eslint-disable-next-line @next/next/no-img-element -- local file preview
              <img
                src={image.src}
                alt="Your upload, being cropped"
                draggable={false}
                className="absolute max-w-none select-none"
                style={{
                  width: `${w * 100}%`,
                  height: `${h * 100}%`,
                  left: `${(0.5 + offset.x - w / 2) * 100}%`,
                  top: `${(0.5 + offset.y - h / 2) * 100}%`,
                }}
              />
            )}
            <div
              className="pointer-events-none absolute inset-0 m-auto rounded-full border-2 border-white shadow-[0_0_0_999px_rgba(0,0,0,0.3)]"
              style={{ width: `${CIRCLE * 100}%`, height: `${CIRCLE * 100}%` }}
            />
          </div>
          <div className="mt-5 flex items-center gap-3 text-ink">
            <ImageIcon size={14} />
            <input
              type="range"
              aria-label="Zoom"
              min={1}
              max={3}
              step={0.01}
              value={zoom}
              onChange={(e) => {
                const z = Number(e.target.value);
                setZoom(z);
                setOffset(clamp(offset.x, offset.y, z));
              }}
              className="h-1 flex-1 cursor-pointer accent-zinc-400"
            />
            <ImageIcon size={20} />
          </div>
        </>
      )}
      <div className="mt-5 flex items-center">
        <button type="button" onClick={onCancel} className="h-12 flex-1 text-[14px] font-medium text-body">
          Cancel
        </button>
        <Button className="h-12 w-[206px] !rounded-[8px] text-[16px] !font-medium" disabled={!failed && !image} onClick={failed ? retry : save}>
          {failed ? "Try Again" : "Save Photo"}
        </Button>
      </div>
    </Modal>
  );
}
