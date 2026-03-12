import type { InitialState } from "../typescript/interface/product.interface";
import type { ActionType } from "../typescript/types/product.type";

export const intialstate: InitialState = {
  loading: false,
  list: [],
  cart: [],
  error: null,
};

export const reducerFn = (state = intialstate, action: ActionType) => {
  switch (action.type) {
    case "PRODUCT_LOADING":
      return { ...state, loading: true };
    case "PRODUCT_SUCCESS":
      return { ...state, loading: false, list: action?.payload };

    case "ADD_ITEM":
      {
        const existingProduct = state.cart.find(
        (item) => item.id === action.payload.id,
      );
      if (existingProduct) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: (item.quantity ?? 0) + 1 }
              : item,
          ),
        };
      } else {
        return {
          ...state,
          cart: [...state.cart, { ...action.payload, quantity: 1 }],
        };
      }
      }
      

    case "REMOVE_ITEM":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload),
      };

    case "INCREASE_QUANTITY":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: (item.quantity ?? 0) + 1 }
            : item,
        ),
      };

    case "DECREASE_QUANTITY":
      return {
        ...state,
        cart: state.cart
          .map((item) =>
            item.id === action.payload
              ? { ...item, quantity: (item.quantity ?? 0) - 1 }
              : item,
          )
          .filter((item) => (item.quantity ?? 0) > 0),
      };

    case "PRODUCT_FAILED":
      return { ...state, loading: false, error: action?.payload };

    default:
      return state;
  }
};
