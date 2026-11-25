/**
 * AI assistants a prompt can be opened in with one click. Each link opens the
 * assistant in a new tab with the prompt already typed in; nothing is sent
 * from this site (there is still no AI call here — the learner presses send).
 *
 * When built-in AI arrives, it can be added as one more entry.
 */
export interface AiAssistant {
  id: string;
  /** Product name, shown as is (not translated). */
  name: string;
  url: (prompt: string) => string;
}

export const aiAssistants: AiAssistant[] = [
  { id: "chatgpt", name: "ChatGPT", url: (p) => `https://chatgpt.com/?q=${encodeURIComponent(p)}` },
  { id: "claude", name: "Claude", url: (p) => `https://claude.ai/new?q=${encodeURIComponent(p)}` },
];
