import type { Judgement } from "./types/index";

const judgementLabel: Record<Judgement, string> = {
  available: "○",
  conditional: "△",
  unavailable: "×",
};

export default judgementLabel;