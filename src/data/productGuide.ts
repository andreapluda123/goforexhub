// Tipi della guida mostrata dopo il pagamento. Il contenuto vive in productGuideSmc.ts.
export type GuideStep = { t: string; d: string };
export type GuideRow = { a: string; b: string; c?: string };
export type GuideSection = {
  id: string;
  title: string;
  intro?: string[];
  steps?: GuideStep[];
  bullets?: string[];
  rowHeads?: [string, string, string?];
  rows?: GuideRow[];
  note?: string;
  collapsed?: boolean; // sezione ripiegabile (consultazione): impostazioni e problemi
};

export type GuideCopy = {
  tocTitle: string;
  quickTitle: string;
  quick: string[];
  sections: GuideSection[];
  disclaimerTitle: string;
  disclaimer: string[];
};
