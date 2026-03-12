import { createContext, type ActionDispatch } from "react";
import type { InitialState } from "../typescript/interface/product.interface";
import type { ActionType } from "../typescript/types/product.type";
type contextType = {
    state: InitialState
    dispatch: ActionDispatch<[action: ActionType]>

}

export const CreateProductContext = createContext<contextType | undefined>(undefined)