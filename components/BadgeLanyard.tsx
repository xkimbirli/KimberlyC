"use client";

import { useEffect, useState } from "react";
import Lanyard from "./Lanyard";

type Props = { first: string; last: string; photo: string; fontFamily: string };

// Draws the ID card as an image, so you don't need to make card-front.png yourself
async function drawCard({ first, last, photo, fontFamily }: Props) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1440; // same shape as the portrait card
  const ctx = canvas.getContext("2d")!;
  const font = `italic 400 170px ${fontFamily}`;

  const img = new Image();
  img.src = photo;
  await Promise.all([
    document.fonts.load(font).catch(() => {}),
    img.decode().catch(() => {}),
  ]);

  ctx.fillStyle = "#e9e8e3";
  ctx.fillRect(0, 0, 1024, 1440);

  // Name (starts below the strap hole)
  ctx.fillStyle = "#171717";
  ctx.font = font;
  ctx.fillText(first, 80, 310, 864);
  ctx.fillText(last, 80, 465, 864);

  // Photo, cropped from the top
  const x = 80, y = 530, w = 884, h = 680;
  ctx.fillStyle = "#d4d4d4";
  ctx.fillRect(x, y, w, h);
  if (img.naturalWidth) {
    const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const sw = w / scale;
    ctx.drawImage(img, (img.naturalWidth - sw) / 2, 0, sw, h / scale, x, y, w, h);
  }

  // Barcode
  ctx.fillStyle = "#111111";
  for (let bx = x; bx < x + w - 24; bx += 32) {
    ctx.fillRect(bx, 1260, 8, 110);
    ctx.fillRect(bx + 16, 1260, 4, 110);
  }

  return canvas.toDataURL("image/png");
}

export default function BadgeLanyard({ first, last, photo, fontFamily }: Props) {
  const [card, setCard] = useState("");
  const [wide, setWide] = useState(false);

  // Card hangs on the left on wide screens, in the middle on phones
  useEffect(() => {
    const query = window.matchMedia("(min-width: 640px)");
    const update = () => setWide(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    let active = true;
    drawCard({ first, last, photo, fontFamily }).then((url) => {
      if (active) setCard(url);
    });
    return () => {
      active = false;
    };
  }, [first, last, photo, fontFamily]);

  return (
    <div role="img" aria-label={`ID badge of ${first} ${last}`} className="absolute inset-x-0 top-0 z-10 h-[calc(100svh-4.5rem)] min-h-[500px]">
      {card && (
        <Lanyard
          frontImage={card}
          backImage={card}
          strapImage={undefined} // or "/band.png" if you have one in /public
          style={undefined}
          strapColor="#111111"
          finish="glossy"
          size={0.6}
          anchor={wide ? "left" : "center"}
          strapLength={0.5}
        />
      )}
    </div>
  );
}