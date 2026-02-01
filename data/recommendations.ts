export interface Recommendations {
  [skinTone: string]: {
    [occasion: string]: string[];
  };
}

export const RECOMMENDATIONS: Recommendations = {
  fair: {
    everyday: ["dusty_rose", "soft_pink", "nude_beige"],
    office: ["nude_beige", "mauve", "soft_pink"],
    party: ["classic_red", "berry", "coral"],
    wedding: ["champagne", "dusty_rose", "soft_pink"],
    date: ["dusty_rose", "berry", "classic_red"],
    festival: ["coral", "lavender", "mint"],
  },
  light: {
    everyday: ["peach", "dusty_rose", "nude_pink"],
    office: ["nude_pink", "mauve", "taupe"],
    party: ["coral", "classic_red", "burgundy"],
    wedding: ["champagne", "dusty_rose", "nude_pink"],
    date: ["coral", "dusty_rose", "berry"],
    festival: ["coral", "turquoise", "lavender"],
  },
  medium: {
    everyday: ["coral", "dusty_rose", "nude_caramel"],
    office: ["nude_caramel", "mauve", "berry"],
    party: ["coral", "classic_red", "plum"],
    wedding: ["rose_gold", "dusty_rose", "champagne"],
    date: ["coral", "berry", "classic_red"],
    festival: ["coral", "orange", "fuchsia"],
  },
  olive: {
    everyday: ["terracotta", "coral", "nude_olive"],
    office: ["burgundy", "plum", "nude_olive"],
    party: ["classic_red", "burgundy", "coral"],
    wedding: ["burgundy", "rose_gold", "champagne"],
    date: ["burgundy", "coral", "berry"],
    festival: ["orange", "coral", "gold"],
  },
  tan: {
    everyday: ["coral", "terracotta", "nude_tan"],
    office: ["burgundy", "plum", "nude_tan"],
    party: ["classic_red", "coral", "burgundy"],
    wedding: ["burgundy", "gold", "rose_gold"],
    date: ["coral", "classic_red", "burgundy"],
    festival: ["orange", "fuchsia", "gold"],
  },
  deep: {
    everyday: ["coral", "orange", "nude_espresso"],
    office: ["burgundy", "plum", "nude_espresso"],
    party: ["classic_red", "orange", "gold"],
    wedding: ["burgundy", "gold", "classic_red"],
    date: ["classic_red", "coral", "burgundy"],
    festival: ["orange", "gold", "fuchsia"],
  },
};
