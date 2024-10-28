import { db } from "../data/db";
import { CartItem, Guitar } from "../types";

export type CartActions =
  | { type: "add-to-cart"; payload: { item: Guitar } }
  | { type: "remove-cart"; payload: { id: Guitar["id"] } }
  | { type: "decrease-quantity"; payload: { id: Guitar["id"] } }
  | { type: "increase-quantity"; payload: { id: Guitar["id"] } }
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
  let updateCart: CartItem[] = [];
  switch (action.type) {
    case "add-to-cart":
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

    case "remove-cart":
      const cart = state.cart.filter((item) => item.id !== action.payload.id);
      return { ...state, cart };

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

    default:
      return state;
  }
};
