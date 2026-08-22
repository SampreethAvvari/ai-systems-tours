/** One mock screen state shown during a tour step. */
export type Screen =
  | { kind: "table"; title: string; headers: string[]; rows: (string | { text: string; tone: "good" | "bad" | "warn" | "dim" })[][] }
  | { kind: "report"; title: string; subtitle?: string; sections: { name: string; score?: number; max?: number; tone?: "good" | "bad" | "warn"; note: string }[] }
  | { kind: "search"; query: string; answer: string; citations: { doc: string; snippet: string }[] }
  | { kind: "upload"; filename: string; stage: string; progress: number; verdict?: { label: string; tone: "good" | "bad" | "warn"; details: { name: string; value: string; tone?: "good" | "bad" | "warn" }[] } }
  | { kind: "cards"; title: string; cards: { name: string; lines: string[]; highlight?: boolean; badge?: string }[] }
  | { kind: "bars"; title: string; unit?: string; bars: { label: string; value: number; max: number; tone?: "good" | "bad" | "warn" }[] }
  | { kind: "terminal"; title: string; lines: string[] }
  | { kind: "chat"; messages: { from: "user" | "agent"; text: string }[] };

export type TourStep = {
  title: string;
  body: string;
  screen: Screen;
};

export type Tour = {
  slug: string;
  name: string;
  kicker: string;
  accent: string;
  accentRgb: string;
  pitch: string;
  problem: string;
  metrics: { label: string; value: string; sub?: string }[];
  concepts: string[];
  stack: string[];
  steps: TourStep[];
  architecture: { lane: string; items: string[] }[];
  outcome: string;
  links?: { label: string; url: string }[];
};
