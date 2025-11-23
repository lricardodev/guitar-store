export type Guitar = {
  id: number;
  name: string;
  image: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  brand: string;
  images: string[]; // Array of image paths for gallery
};

//? heredar elementos de otro type es (Guitar &)
export type CartItem = Guitar & {
  quantity: number;
  // image: string
};

// ? otra forma seria
// export type CartItem = Pick<Guitar, 'id' | 'name' | 'price' > & {
//     quantity: number
//     image: string
// }

// ? para quitar atributos
// export type CartItem = Omit<Guitar, 'id' | 'name' | 'price' > & {
//     quantity : number
// }

export type GuitarID = Guitar["id"];

// Filter and Sort Types
export type SortOption = "price-asc" | "price-desc" | "name-asc" | "name-desc";

export type FilterState = {
  searchQuery: string;
  priceRange: [number, number];
  selectedCategories: string[];
  sortBy: SortOption;
};
