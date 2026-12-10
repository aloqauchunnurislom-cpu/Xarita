import type { TranslationTopic } from "@/content/practice/types";
import type { MapGraph } from "./types";
import { stationNumber } from "./view";

/** How a translation topic is signed: the map station's number and title, or (B2, no line yet) its own. */
export function topicSign(graph: MapGraph, topics: TranslationTopic[], topic: TranslationTopic): { number: string; title: string; lang?: string; subtitle?: string } {
  const node = topic.station ? graph.nodes.get(topic.station) : undefined;
  if (node) return { number: stationNumber(graph, node.id), title: node.title, lang: graph.contentLang };
  const own = topics.filter((x) => x.level === topic.level);
  return { number: `${own.indexOf(topic) + 1}`, title: topic.title ?? topic.id, lang: graph.contentLang, subtitle: topic.titleUz };
}
