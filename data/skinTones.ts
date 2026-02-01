export interface SkinTone {
  id: string;
  label: string;
  color: string;
  description: string;
}

export const SKIN_TONES: SkinTone[] = [
  {
    id: "fair",
    label: "Fair",
    color: "#FFE5D9",
    description: "Very light, porcelain",
  },
  {
    id: "light",
    label: "Light",
    color: "#FCD5C5",
    description: "Light with warm undertones",
  },
  {
    id: "medium",
    label: "Medium",
    color: "#E8C4A2",
    description: "Moderate, beige",
  },
  {
    id: "olive",
    label: "Olive",
    color: "#C9A86C",
    description: "Warm with green undertones",
  },
  {
    id: "tan",
    label: "Tan",
    color: "#A67B5B",
    description: "Golden brown",
  },
  {
    id: "deep",
    label: "Deep",
    color: "#6B4423",
    description: "Rich, dark brown",
  },
];
