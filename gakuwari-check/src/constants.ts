import type { Judgement } from "./types/index";

const judgementLabel: Record<Judgement, string> = {
  available: "○",
  conditional: "△",
  unavailable: "×",
};

export const judgementText: Record<Judgement, string> = {
  available: "使える",
  conditional: "条件付き",
  unavailable: "使えない",
};

export default judgementLabel;
