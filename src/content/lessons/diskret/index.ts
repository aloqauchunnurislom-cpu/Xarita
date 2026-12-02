import type { StationLesson } from "../types.ts";
import { bul } from "./bul.ts";
import { funksiya } from "./funksiya.ts";
import { isbot } from "./isbot.ts";
import { mantiq } from "./mantiq.ts";
import { predikat } from "./predikat.ts";
import { qoshimcha } from "./qoshimcha.ts";
import { sxema } from "./sxema.ts";
import { toplam } from "./toplam.ts";

/** Diskret tuzilmalar — one lesson per module station (D-01 … D-32); reviews get reviewLesson(). */
export const diskret: Record<string, StationLesson> = {
  ...mantiq,
  ...predikat,
  ...isbot,
  ...bul,
  ...sxema,
  ...toplam,
  ...funksiya,
  ...qoshimcha,
};
