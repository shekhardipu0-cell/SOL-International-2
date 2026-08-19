import raw from "./products.json";

export type Product = {
  name: string;
  cas: string;
  hs: string;
  note: string;
};

export type CategoryKey = "apis" | "excipients" | "nutra" | "industrial";

export const categoryMeta: Record<
  CategoryKey,
  { label: string; tag: string; blurb: string }
> = {
  apis: {
    label: "Active Pharmaceutical Ingredients",
    tag: "API",
    blurb: "Bulk APIs for tablet, capsule and injectable formulation lines — antibiotics, cardiovasculars, analgesics and more.",
  },
  excipients: {
    label: "Excipients",
    tag: "EXCIPIENT",
    blurb: "Binders, stabilisers, coating agents and functional excipients for solid, liquid and topical dosage forms.",
  },
  nutra: {
    label: "Nutraceuticals",
    tag: "NUTRA",
    blurb: "Vitamins, amino acids and standardised plant extracts for supplement and fortified-nutrition production.",
  },
  industrial: {
    label: "Industrial & Inorganic Salts",
    tag: "IND",
    blurb: "Inorganic salts and specialty compounds used across pharmaceutical, food and industrial processing.",
  },
};

export const products: Record<CategoryKey, Product[]> = raw as Record<CategoryKey, Product[]>;

export const totalProductCount = Object.values(products).reduce(
  (sum, list) => sum + list.length,
  0
);
