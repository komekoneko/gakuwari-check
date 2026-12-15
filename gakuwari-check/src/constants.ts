import type { Judgement } from "./types/index";

const judgementLabel: Record<Judgement, string> = {
  available: "○",
  conditional: "△",
  unavailable: "×",
  free: "無料"
};

export const judgementText: Record<Judgement, string> = {
  available: "使える",
  conditional: "条件付き",
  unavailable: "使えない",
  free: "入場無料"
};

export default judgementLabel;
