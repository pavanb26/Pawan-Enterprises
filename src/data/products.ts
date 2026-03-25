export type Product = {
  id: string;
  name: string;
  brand: string;
  description: string;
  benefits: string[];
  packSize: string;
  category: string;
  image: string;
};

export const products: Product[] = [
  {
    id: "white-cement",
    name: "White Cement",
    brand: "Birla White",
    description: "Premium quality white cement for smooth and durable wall finishes. Ideal for wall putty, tile joints, and decorative plaster.",
    benefits: ["Superior whiteness", "High bonding strength", "Weather resistant", "Smooth finish"],
    packSize: "25 kg",
    category: "Wall Products",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=450&fit=crop",
  },
  {
    id: "wall-putty",
    name: "Wall Putty",
    brand: "Birla White",
    description: "White cement-based putty for interior and exterior walls. Provides a smooth base for paint application.",
    benefits: ["Excellent coverage", "Water resistant", "Crack resistant", "Paint-friendly surface"],
    packSize: "20 kg",
    category: "Wall Products",
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=600&h=450&fit=crop",
  },
  {
    id: "acrylic-primer",
    name: "Acrylic Primer",
    brand: "Asian Paints",
    description: "Water-based acrylic primer for interior and exterior walls. Ensures strong adhesion and long-lasting paint finish.",
    benefits: ["Excellent adhesion", "Alkali resistant", "Easy application", "Quick drying"],
    packSize: "20 L",
    category: "Wall Products",
    image: "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=600&h=450&fit=crop",
  },
  {
    id: "texture-paint",
    name: "Texture Paint",
    brand: "Pentora Paints",
    description: "Premium texture paint for creating beautiful decorative wall finishes. Available in multiple patterns and colors.",
    benefits: ["Designer finishes", "Durable coating", "Hide wall imperfections", "Low VOC"],
    packSize: "25 kg",
    category: "Wall Products",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=450&fit=crop",
  },
  {
    id: "tile-adhesive",
    name: "Tile Adhesive",
    brand: "JointSeal",
    description: "High-performance polymer-modified tile adhesive for fixing ceramic, vitrified, and natural stone tiles on floors and walls.",
    benefits: ["Strong bonding", "Water resistant", "No tile hollowness", "Easy to mix"],
    packSize: "30 kg",
    category: "Tile Solutions",
    image: "https://images.unsplash.com/photo-1523413363574-c30aa1c2a516?w=600&h=450&fit=crop",
  },
  {
    id: "tile-adhesive-ap",
    name: "SmartCare Tile Adhesive",
    brand: "Asian Paints",
    description: "Cement-based tile adhesive engineered for superior bonding with all types of tiles, including large-format porcelain.",
    benefits: ["High grab", "Flexible bond", "Water proof", "Anti-slip"],
    packSize: "30 kg",
    category: "Tile Solutions",
    image: "https://images.unsplash.com/photo-1615971677499-5467cbab01c0?w=600&h=450&fit=crop",
  },
  {
    id: "tile-grout",
    name: "Tile Grout",
    brand: "JointSeal",
    description: "Premium quality tile grout for filling tile joints. Available in multiple colors with anti-fungal properties.",
    benefits: ["Stain resistant", "Anti-fungal", "Color options", "Water resistant"],
    packSize: "5 kg",
    category: "Tile Solutions",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&h=450&fit=crop",
  },
  {
    id: "waterproof-chemical",
    name: "Waterproofing Chemical",
    brand: "Pentora Paints",
    description: "Advanced liquid waterproofing solution for terraces, bathrooms, and basements. Forms a durable membrane against water seepage.",
    benefits: ["Flexible membrane", "UV resistant", "Easy to apply", "10-year protection"],
    packSize: "20 L",
    category: "Waterproofing",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&h=450&fit=crop",
  },
];

export const categories = ["Wall Products", "Tile Solutions", "Waterproofing"] as const;
