/**
 * The placement test of «Darajani aniqlash» (2026-12-08, learner-side audit: the page was only a self-assessment).
 * Six questions per line of the main map, one key station each, from easy to hard; every sentence is new (checked
 * with the practice collections by validate:practice: T1–T6, level words). The first option is the right one — the
 * test shuffles them. `station` is the map station the question comes from: a wrong answer links to its lesson.
 */

export interface PlacementItem {
  /** the line of the main map: 0 «A1 · 1-qism», 1 «A1 · 2-qism», 2 «A2», 3 «B1» */
  line: number;
  station: string;
  prompt: string;
  uz: string;
  options: [string, string, string];
  explain: string;
}

const p = (line: number, station: string, prompt: string, uz: string, options: [string, string, string], explain: string): PlacementItem => ({ line, station, prompt, uz, options, explain });

export const englishPlacement: PlacementItem[] = [
  // ── line 1: A1, part 1
  p(0, "A1-01", "My grandparents ___ from Khiva.", "Buvim bilan bobom Xivadan.", ["are", "is", "am"], "Koʻplik (my grandparents) bilan — are."),
  p(0, "A1-03", "Aziz has got ___ umbrella.", "Azizning soyaboni bor.", ["an", "a", "—"], "Unli tovush (umbrella) oldidan — an."),
  p(0, "A1-06", "___ boots are new.", "Bu etiklar yangi.", ["These", "This", "That"], "Koʻplik (boots) va yaqin narsa — these."),
  p(0, "A1-07", "___ cat is black and white.", "Sardorning mushugi oq-qora.", ["Sardor's", "Sardors", "Sardor"], "Egalik — ism + 's: Sardor's cat."),
  p(0, "A1-09", "___ an old piano in my grandmother's flat.", "Buvimning kvartirasida eski pianino bor.", ["There is", "There are", "Has"], "Birlikda «bor» — there is."),
  p(0, "A1-12", "___ your sister got a bike?", "Opangizning velosipedi bormi?", ["Has", "Have", "Does"], "U (your sister) bilan — has … got."),

  // ── line 2: A1, part 2
  p(1, "A1-19", "My grandmother ___ tea with milk.", "Buvim sutli choy ichadi.", ["drinks", "drink", "drinking"], "He / she bilan Present Simple feʼliga -s qoʻshiladi."),
  p(1, "A1-22", "___ your cousins play basketball?", "Amakivachchalaringiz basketbol oʻynaydimi?", ["Do", "Does", "Are"], "They (your cousins) savolida — do."),
  p(1, "A1-27", "Their wedding is ___ June.", "Ularning toʻyi iyun oyida.", ["in", "on", "at"], "Oy nomi bilan — in."),
  p(1, "A1-28", "Where's Lola? — She ___ her homework upstairs.", "Lola qayerda? — U tepada uy vazifasini qilyapti.", ["is doing", "does", "doing"], "Hozir, shu daqiqada — am / is / are + -ing."),
  p(1, "A1-31", "Sorry, I ___ your message.", "Kechirasiz, xabaringizni koʻrmadim.", ["didn't see", "didn't saw", "not saw"], "Oʻtgan zamon inkori — didn't + feʼlning oddiy shakli."),
  p(1, "A1-32", "Football is ___ than chess for me.", "Men uchun futbol shaxmatdan qiziqarliroq.", ["more interesting", "interestinger", "most interesting"], "Uzun sifat (in-te-res-ting) — more + sifat: more interesting."),

  // ── line 3: A2
  p(2, "A2-04", "Somebody took my bag while I ___ on the beach.", "Plyajda uxlayotganimda kimdir sumkamni olib ketdi.", ["was sleeping", "am sleeping", "sleeping"], "Boshqa voqea sodir boʻlgan paytdagi davomli ish — Past Continuous: was / were + -ing."),
  p(2, "A2-17", "Dilnoza has worked at the bank ___ 2019.", "Dilnoza 2019-yildan beri bankda ishlaydi.", ["since", "for", "from"], "Boshlangan nuqta (yil) bilan — since."),
  p(2, "A2-18", "I ___ your brother at the market yesterday.", "Kecha akangizni bozorda koʻrdim.", ["saw", "have seen", "see"], "Tugagan vaqt (yesterday) bilan — Past Simple."),
  p(2, "A2-30", "If Dilnoza ___ the exam, her parents will buy her a laptop.", "Dilnoza imtihondan oʻtsa, ota-onasi unga noutbuk sotib oladi.", ["passes", "will pass", "passed"], "if qismida kelajak uchun ham Present Simple."),
  p(2, "A2-32", "When I was little, I ___ climb trees in the park.", "Kichkinaligimda bogʻda daraxtlarga chiqardim.", ["used to", "use to", "was used to"], "Oʻtmishdagi odat — used to + feʼl."),
  p(2, "A2-33", "That's the man ___ fixed our roof.", "Bu tomimizni tuzatgan odam.", ["who", "which", "where"], "Odam haqida — who."),

  // ── line 4: B1
  p(3, "B1-02", "When the guests arrived, Malika ___ the cake already.", "Mehmonlar kelganida, Malika tortni allaqachon pishirib boʻlgan edi.", ["had baked", "has baked", "bakes"], "Oʻtmishdagi boshqa voqeadan oldin — Past Perfect: had + V3."),
  p(3, "B1-06", "The windows in our school ___ every Friday.", "Maktabimizning derazalari har juma yuviladi.", ["are cleaned", "clean", "are cleaning"], "Ishni kim qilishi muhim emas — majhul nisbat: are + V3."),
  p(3, "B1-10", "If my grandfather ___ younger, he would travel round the world.", "Bobom yoshroq boʻlganida, dunyo boʻylab sayohat qilardi.", ["were", "is", "would be"], "Xayoliy shart — if + Past Simple (to be: were)."),
  p(3, "B1-14", "Kamola didn't eat anything all day. She ___ be hungry.", "Kamola kun boʻyi hech narsa yemadi. U och boʻlsa kerak.", ["must", "can't", "mustn't"], "Dalilga tayangan ishonchli taxmin — must be."),
  p(3, "B1-24", "The receptionist asked me where I ___.", "Qabulxona xodimi mendan qayerda yashashimni soʻradi.", ["lived", "did I live", "do I live"], "Bilvosita savolda soʻz tartibi oddiy gapdagidek: where I lived."),
  p(3, "B1-29", "If the museum ___ open, we would have gone inside.", "Muzey ochiq boʻlganida, ichkariga kirgan boʻlardik.", ["had been", "was", "has been"], "Oʻtmishdagi xayoliy shart — if + Past Perfect, would have + V3."),
];

/** A line counts as known with at least this many right answers out of six. */
export const PLACEMENT_KNOWN = 5;
