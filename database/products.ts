export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  isNew: boolean;
  isFeatured: boolean;
  colors: string[];
  sizes: string[];
}

export const products: Product[] = [
  {
    id: "1",
    name: "Vintage Silk Bikini Set",
    price: 45.99,
    description: "Adorable vintage-inspired silk bikini set in soft blush pink. Perfect for summer days and beach getaways. Features adjustable straps and tie-back design.",
    image: "/images/item-1.jpg",
    category: "swimwear",
    isNew: true,
    isFeatured: true,
    colors: ["blush", "cream"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: "2",
    name: "Sage Green Cropped Top",
    price: 28.50,
    description: "Cute cropped top in beautiful sage green. Made from soft cotton blend fabric. Perfect for pairing with high-waisted jeans or skirts.",
    image: "/images/item-2.jpg",
    category: "tops",
    isNew: false,
    isFeatured: true,
    colors: ["sage", "cream"],
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: "3",
    name: "Floral Midi Dress",
    price: 62.00,
    description: "Dreamy floral midi dress with delicate print. Features a cinched waist and flowing skirt. Perfect for brunch dates or garden parties.",
    image: "/images/item-3.jpg",
    category: "dresses",
    isNew: true,
    isFeatured: false,
    colors: ["blush", "sage"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: "4",
    name: "High-Waisted Denim Shorts",
    price: 34.99,
    description: "Classic high-waisted denim shorts in light wash. Vintage-inspired fit with frayed hem details. A summer essential for any wardrobe.",
    image: "/images/item-4.jpg",
    category: "bottoms",
    isNew: false,
    isFeatured: true,
    colors: ["light blue"],
    sizes: ["24", "25", "26", "27", "28", "29", "30"]
  },
  {
    id: "5",
    name: "Cream Knit Cardigan",
    price: 48.75,
    description: "Cozy cream-colored knit cardigan with pearl buttons. Perfect layering piece for transitional weather. Features ribbed trim and relaxed fit.",
    image: "/images/item-5.jpg",
    category: "outerwear",
    isNew: false,
    isFeatured: false,
    colors: ["cream", "sage"],
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: "6",
    name: "Lace Trim Camisole",
    price: 22.99,
    description: "Delicate lace-trim camisole in soft blush. Features adjustable straps and subtle sheen. Perfect for layering or wearing alone.",
    image: "/images/item-6.jpg",
    category: "tops",
    isNew: true,
    isFeatured: false,
    colors: ["blush", "cream", "sage"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: "7",
    name: "Printed Wrap Skirt",
    price: 39.50,
    description: "Flowy wrap skirt with beautiful botanical print. Features tie closure and midi length. Perfect for creating feminine, effortless looks.",
    image: "/images/item-7.jpg",
    category: "bottoms",
    isNew: true,
    isFeatured: true,
    colors: ["sage", "blush"],
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: "8",
    name: "Vintage Band Tee",
    price: 26.00,
    description: "Authentic vintage band t-shirt with soft, worn-in feel. Features classic graphics and relaxed fit. A perfect casual staple.",
    image: "/images/item-8.jpg",
    category: "tops",
    isNew: false,
    isFeatured: false,
    colors: ["neutral"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: "9",
    name: "Ruffled Halter Top",
    price: 31.25,
    description: "Sweet halter top with ruffle details. Features tie-back closure and flattering silhouette. Perfect for summer styling.",
    image: "/images/item-9.jpg",
    category: "tops",
    isNew: true,
    isFeatured: false,
    colors: ["blush", "cream"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: "10",
    name: "Pleated Tennis Skirt",
    price: 42.00,
    description: "Cute pleated tennis skirt in classic white. Features built-in shorts and comfortable waistband. Perfect for active or casual wear.",
    image: "/images/item-10.jpg",
    category: "bottoms",
    isNew: false,
    isFeatured: true,
    colors: ["white", "sage"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: "11",
    name: "Embroidered Peasant Blouse",
    price: 54.99,
    description: "Beautiful peasant blouse with intricate embroidery. Features bell sleeves and flowing fit. Perfect for boho-chic styling.",
    image: "/images/item-11.jpg",
    category: "tops",
    isNew: false,
    isFeatured: false,
    colors: ["cream", "sage"],
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: "12",
    name: "Silk Slip Dress",
    price: 68.50,
    description: "Luxurious silk slip dress with delicate straps. Features bias-cut silhouette and midi length. Perfect for special occasions or date nights.",
    image: "/images/item-12.jpg",
    category: "dresses",
    isNew: true,
    isFeatured: true,
    colors: ["blush", "sage", "cream"],
    sizes: ["XS", "S", "M", "L"]
  }
];

// Helper functions for filtering products
export const getFeaturedProducts = (): Product[] => {
  return products.filter(product => product.isFeatured);
};

export const getNewArrivals = (): Product[] => {
  return products.filter(product => product.isNew);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category === category);
};

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};
