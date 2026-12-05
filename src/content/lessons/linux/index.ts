import type { StationLesson } from "../types.ts";
import { asoslar } from "./asoslar.ts";
import { terminal } from "./terminal.ts";
import { matn } from "./matn.ts";
import { ruxsat } from "./ruxsat.ts";
import { tizim } from "./tizim.ts";
import { tarmoq } from "./tarmoq.ts";
import { xizmat } from "./xizmat.ts";
import { skript } from "./skript.ts";

/** Linux — one lesson per module station (LX-01 … LX-46); reviews get reviewLesson(). Built from the user's guide. */
export const linux: Record<string, StationLesson> = {
  ...asoslar,
  ...terminal,
  ...matn,
  ...ruxsat,
  ...tizim,
  ...tarmoq,
  ...xizmat,
  ...skript,
};
