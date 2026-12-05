"use client";
import { useState } from "react";
import Image from "next/image";

const shots = [
  { src: "/img/kit.webp", w: 862, h: 1147 },
  { src: "/img/arm.webp", w: 491, h: 494 },
  { src: "/img/stand.webp", w: 562, h: 561 },
];

export default function Gallery({ alt }) {
  const [i, setI] = useState(0);
  const s = shots[i];
  return (
    <div className="gal">
      <div className="thumbs">
        {shots.map((x, k) => (
          <button key={x.src} className={"light" + (k === i ? " on" : "")} onClick={() => setI(k)} aria-label={`${alt} ${k + 1}`}>
            <Image src={x.src} width={x.w} height={x.h} alt="" />
          </button>
        ))}
      </div>
      <div className="mainimg light">
        <Image key={s.src} src={s.src} width={s.w} height={s.h} alt={alt} priority className="mainphoto" />
      </div>
    </div>
  );
}
