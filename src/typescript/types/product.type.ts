import type {  Product } from "../interface/product.interface";


export type ActionType =
  | { type: "PRODUCT_LOADING" }
  | { type: "PRODUCT_SUCCESS", payload: Product[] }
  | { type: "PRODUCT_FAILED", payload:  string}
  | {type: "INCREASE_QUANTITY", payload:number}
  | {type: "DECREASE_QUANTITY", payload: number}
  | {type: "ADD_ITEM", payload: Product}
  | {type: "REMOVE_ITEM", payload: number}
