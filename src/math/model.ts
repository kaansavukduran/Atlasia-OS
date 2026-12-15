// Public contract for chronological lessons. No HTML in text fields.
export type Source = [string, string]; // label and verified https URL
export type Topic = {
  id: string; // unique stable Turkish ASCII slug (lowercase a-z, 0-9 and hyphens)
  title: string; // Turkish, <=50 characters, searchable name of the concept
  year: number; // chronological sort key of the cited milestone, negative for BCE
  when: string; // e.g. "Yaklaşık MÖ 300", "1614", "1859 · hâlâ açık"
  level: 1 | 2 | 3 | 4; // 1 elementary, 2 middle/high school, 3 undergraduate, 4 graduate/research
  history: string; // what happened, to whom, where possible how, why. No invented priority
  ask: string; // tangible problem to understand before formalism
  idea: string; // build intuition, define symbols and technical terms, ideally 2-4 sentences
  worked: string[]; // 2-5 short steps, a complete worked example or proof, first principles to a concrete answer
  lab: {
    knob: string; // label for editable integer value n, e.g. "İkiye katlama sayısı"
    min: number;
    max: number;
    start: number;
    try: string; // specific thing to try, e.g. “Katlama sayısını bir artır. Sonuç nasıl değişti?”
    run: (n: number) => {
      result: string; // short, prominent live calculation <=55 chars
      why: string; // meaningful explanation of this result
      art: string; // SVG CONTENTS ONLY, viewBox="0 0 480 200" on cream #fff4db. Helpers in ./draw
    };
  };
  explore: [[number, string], [number, string], [number, string]]; // three observations tied to actual lab values
  terms: [string, string, string][]; // Turkish label, plain-language definition, English in this context
  uses: string; // concrete engineering/scientific connection or limitation/proof nuance
  sources: Source[]; // e.g. [["MacTutor · ...","https://..."]]
  link?: number; // relevant legacy lesson id 0..488, if known
  status?: "Açık" | "Çözüldü" | "Bağımsız" | "Kısmi sonuç";
  events?: [string, string][]; // timeline of important problem milestones, e.g. ["1995","..."]
};
