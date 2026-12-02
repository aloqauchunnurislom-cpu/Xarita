import type { StationLesson } from "../types.ts";
import { bul } from "./bul.ts";
import { funksiya } from "./funksiya.ts";
import { isbot } from "./isbot.ts";
import { mantiq } from "./mantiq.ts";
import { mashqlar1 } from "./mashqlar-1.ts";
import { mashqlar2 } from "./mashqlar-2.ts";
import { predikat } from "./predikat.ts";
import { qoshimcha } from "./qoshimcha.ts";
import { sxema } from "./sxema.ts";
import { toplam } from "./toplam.ts";

const own: Record<string, StationLesson> = {
  ...mantiq,
  ...predikat,
  ...isbot,
  ...bul,
  ...sxema,
  ...toplam,
  ...funksiya,
  ...qoshimcha,
};

/** Problems from the course's own exercise lists (2026-12-02), added after each lesson's own problems. */
const extra = { ...mashqlar1, ...mashqlar2 };

/** Diskret tuzilmalar — one lesson per module station (D-01 … D-32); reviews get reviewLesson(). */
export const diskret: Record<string, StationLesson> = Object.fromEntries(
  Object.entries(own).map(([id, l]) => {
    const more = extra[id];
    if (!more?.length) return [id, l];
    return [id, { ...l, practice: { ...l.practice, solve: [...(l.practice?.solve ?? []), ...more] } }];
  }),
);
