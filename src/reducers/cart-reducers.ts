import { db } from "../data/db";
import { CartItem, FilterState, Guitar, SortOption } from "../types";

export type CartActions =
  | { type: "add-to-cart"; payload: { item: Guitar } }
  | { type: "remove-cart"; payload: { id: Guitar["id"] } }
  | { type: "decrease-quantity"; payload: { id: Guitar["id"] } }
  | { type: "increase-quantity"; payload: { id: Guitar["id"] } }
  | { type: "clear-cart" }
  | { type: "set-search"; payload: { query: string } }
  | { type: "set-price-range"; payload: { range: [number, number] } }
  | { type: "toggle-category"; payload: { category: string } }
  | { type: "set-sort"; payload: { sortBy: SortOption } }
  | { type: "clear-filters" };

export type CartState = {
  data: Guitar[];
  cart: CartItem[];
  filters: FilterState;
};

// Get min and max prices from database
const prices = db.map(g => g.price);
const minPrice = Math.min(...prices);
const maxPrice = Math.max(...prices);

export const initialState: CartState = {
  data: db,
  cart: [],
  filters: {
    searchQuery: "",
    priceRange: [minPrice, maxPrice],
    selectedCategories: [],
    sortBy: "name-asc",
  },
};

const MIN_ITEMS = 1;
const MAX_ITEMS = 5;

// Helper function to filter and sort guitars
export const getFilteredGuitars = (state: CartState): Guitar[] => {
  let filtered = [...state.data];

  // Apply search filter
  if (state.filters.searchQuery) {
    const query = state.filters.searchQuery.toLowerCase();
    filtered = filtered.filter(
      (guitar) =>
        guitar.name.toLowerCase().includes(query) ||
        guitar.description.toLowerCase().includes(query) ||
        guitar.brand.toLowerCase().includes(query)
    );
  }

  // Apply price range filter
  filtered = filtered.filter(
    (guitar) =>
      guitar.price >= state.filters.priceRange[0] &&
      guitar.price <= state.filters.priceRange[1]
  );

  // Apply category filter
  if (state.filters.selectedCategories.length > 0) {
    filtered = filtered.filter((guitar) =>
      state.filters.selectedCategories.includes(guitar.category)
    );
  }

  // Apply sorting
  switch (state.filters.sortBy) {
    case "price-asc":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "name-asc":
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "name-desc":
      filtered.sort((a, b) => b.name.localeCompare(a.name));
      break;
  }

  return filtered;
};

export const cartReducer = (
  state: CartState,
  action: CartActions
): CartState => {
  let updateCart: CartItem[] = [];
  switch (action.type) {
    case "add-to-cart": {
      const itemExists = state.cart.find(
        (guitar) => guitar.id === action.payload.item.id
      );

      if (itemExists) {
        updateCart = state.cart.map((item) => {
          if (item.id === action.payload.item.id) {
            if (item.quantity < MAX_ITEMS) {
              return { ...item, quantity: item.quantity + 1 };
            } else {
              return item;
            }
          } else {
            return item;
          }
        });
      } else {
        const newItem: CartItem = { ...action.payload.item, quantity: 1 };
        updateCart = [...state.cart, newItem];
      }
      return { ...state, cart: updateCart };
    }

    case "remove-cart": {
      const cart = state.cart.filter((item) => item.id !== action.payload.id);
      return { ...state, cart };
    }

    case "decrease-quantity":
      updateCart = state.cart.map((item) => {
        if (item.id === action.payload.id && item.quantity > MIN_ITEMS) {
          return {
            ...item,
            quantity: item.quantity - 1,
          };
        }
        return item;
      });
      return { ...state, cart: updateCart };

    case "increase-quantity":
      updateCart = state.cart.map((item) => {
        if (item.id === action.payload.id && item.quantity < MAX_ITEMS) {
          return {
            ...item,
            quantity: item.quantity + 1,
          };
        }
        return item;
      });
      return { ...state, cart: updateCart };

    case "clear-cart":
      return { ...state, cart: [] };

    case "set-search":
      return {
        ...state,
        filters: { ...state.filters, searchQuery: action.payload.query },
      };

    case "set-price-range":
      return {
        ...state,
        filters: { ...state.filters, priceRange: action.payload.range },
      };

    case "toggle-category": {
      const categories = state.filters.selectedCategories.includes(
        action.payload.category
      )
        ? state.filters.selectedCategories.filter(
          (c) => c !== action.payload.category
        )
        : [...state.filters.selectedCategories, action.payload.category];
      return {
        ...state,
        filters: { ...state.filters, selectedCategories: categories },
      };
    }

    case "set-sort": {
      return {
        ...state,
        filters: { ...state.filters, sortBy: action.payload.sortBy },
      };
    }

    case "clear-filters": {
      return {
        ...state,
        filters: {
          searchQuery: "",
          priceRange: [minPrice, maxPrice],
          selectedCategories: [],
          sortBy: "name-asc",
        },
      };
    }

    default:
      return state;
  }
};
