import { db } from "../data/db";
import { CartItem, Guitar } from "../types";

export type CartActions =
  | { type: "add-to-cart"; payload: { item: Guitar } }
  | { type: "remove-Cart"; payload: { id: Guitar["id"] } }
  | { type: "decrease-quanity"; payload: { id: Guitar["id"] } }
  | { type: "increase-quanity"; payload: { id: Guitar["id"] } }
  | { type: "clear-cart" };

export type CartState = {
  data: Guitar[];
  cart: CartItem[];
};

export const initialState: CartState = {
  data: db,
  cart: [],
};

const MIN_ITEMS = 1;
const MAX_ITEMS = 5;

export const cartReducer = (
  state: CartState = initialState,
  action: CartActions
) => {
  switch (action.type) {
    case "add-to-cart":
      const itemExists = state.cart.find(
        (guitar) => guitar.id === action.payload.item.id
      );
      let updateCart: CartItem[] = [];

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
    case "remove-Cart":
      return { ...state };
    case "decrease-quanity":
      return { ...state };
    case "increase-quanity":
      return { ...state };
    case "clear-cart":
      return { ...state };
    default:
      return state;
  }
};
