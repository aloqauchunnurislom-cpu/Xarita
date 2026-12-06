import type { StationLesson } from "../types.ts";
import { asoslar } from "./asoslar.ts";
import { terminal } from "./terminal.ts";
import { matn } from "./matn.ts";
import { ruxsat } from "./ruxsat.ts";
import { tizim } from "./tizim.ts";
import { tarmoq } from "./tarmoq.ts";
import { xizmat } from "./xizmat.ts";
import { skript } from "./skript.ts";
import { buyruqFayl } from "./buyruq-fayl.ts";
import { buyruqTizim } from "./buyruq-tizim.ts";
import { buyruqTarmoq } from "./buyruq-tarmoq.ts";

/** Linux — one lesson per module station (LX-01 … LX-57); reviews get reviewLesson(). Built from the user's guide. */
export const linux: Record<string, StationLesson> = {
  ...asoslar,
  ...terminal,
  ...matn,
  ...ruxsat,
  ...tizim,
  ...tarmoq,
  ...xizmat,
  ...skript,
  // command stations LX-47 … LX-57 (2026-12-06)
  ...buyruqFayl,
  ...buyruqTizim,
  ...buyruqTarmoq,
};
