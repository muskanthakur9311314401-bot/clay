import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";
import categoryVases from "@/assets/category-vases.jpg";
import categoryWallart from "@/assets/category-wallart.jpg";
import categorySculpture from "@/assets/category-sculpture.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: "vases" | "wall-art" | "sculptural";
  mood: "minimalist" | "raw" | "bold";
  image: string;
  description: string;
  dimensions: string;
  weight: string;
  material: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Vessel of Stillness",
    price: 185,
    category: "vases",
    mood: "minimalist",
    image: categoryVases,
    description: "A trio of organic forms celebrating the beauty of imperfection.",
    dimensions: "H 22cm × W 14cm",
    weight: "0.8 kg",
    material: "Stoneware clay, matte terracotta glaze",
  },
  {
    id: "2",
    name: "Ochre Wave Bowl",
    price: 145,
    category: "sculptural",
    mood: "bold",
    image: product2,
    description: "Flowing lines meet warm ochre tones in this sculptural bowl.",
    dimensions: "H 12cm × W 20cm",
    weight: "0.6 kg",
    material: "Earthenware, ochre wash glaze",
  },
  {
    id: "3",
    name: "Horizon Cylinder",
    price: 220,
    category: "vases",
    mood: "minimalist",
    image: product3,
    description: "Inspired by desert horizons, layered earth tones rise and settle.",
    dimensions: "H 35cm × W 10cm",
    weight: "1.2 kg",
    material: "Stoneware, multi-layer earth pigment",
  },
  {
    id: "4",
    name: "Tidal Plate",
    price: 280,
    category: "wall-art",
    mood: "bold",
    image: product4,
    description: "Abstract blue currents on raw clay, a meditation on water and earth.",
    dimensions: "Ø 32cm",
    weight: "1.5 kg",
    material: "Porcelain clay, cobalt oxide wash",
  },
  {
    id: "5",
    name: "Flame Drop",
    price: 120,
    category: "sculptural",
    mood: "raw",
    image: product5,
    description: "A small but striking sculptural form, shaped like a frozen flame.",
    dimensions: "H 15cm × W 12cm",
    weight: "0.4 kg",
    material: "Terracotta, raw unglazed finish",
  },
  {
    id: "6",
    name: "Earth Cups Trio",
    price: 95,
    category: "sculptural",
    mood: "raw",
    image: product6,
    description: "Three cups sharing one story — earth, ash, and warmth combined.",
    dimensions: "H 8cm × W 9cm each",
    weight: "0.3 kg each",
    material: "Stoneware, ash glaze accent",
  },
  {
    id: "7",
    name: "Cellular Relief",
    price: 350,
    category: "wall-art",
    mood: "bold",
    image: categoryWallart,
    description: "Organic cellular pattern hand-pressed into terracotta, a living wall piece.",
    dimensions: "Ø 45cm",
    weight: "3.2 kg",
    material: "Terracotta, raw surface texture",
  },
  {
    id: "8",
    name: "Rising Form",
    price: 420,
    category: "sculptural",
    mood: "minimalist",
    image: categorySculpture,
    description: "An abstract sculptural object that captures upward movement in clay.",
    dimensions: "H 38cm × W 18cm",
    weight: "2.1 kg",
    material: "Stoneware, cream matte glaze",
  },
];
