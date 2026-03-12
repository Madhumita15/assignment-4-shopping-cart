import  { useEffect, useReducer, type ReactNode } from 'react'
import { CreateProductContext } from './CreateProductContext'
import { intialstate, reducerFn } from '../reducer/productReducer'
import axios, { AxiosError } from 'axios'
import type { DummyJsonError } from '../typescript/interface/product.interface'

const ProductProvider = ({children}:{children: ReactNode}) => {
    const [state, dispatch] = useReducer(reducerFn, intialstate,
        ()=> {
            const storeData = localStorage.getItem("cartItem")
            if(storeData && storeData !== undefined){
                return {...intialstate, cart: JSON.parse(storeData)}
            }
            return intialstate 
        }
    )
   

    useEffect(()=> {
        const fetchData = async()=>{
            dispatch({type: 'PRODUCT_LOADING'})
            try {
                const response = await axios.get('https://dummyjson.com/products')
                dispatch({type: "PRODUCT_SUCCESS", payload: response?.data?.products})
                
            } catch (error) {
                const err = error  as AxiosError<DummyJsonError>
                dispatch({type: 'PRODUCT_FAILED', payload: err?.response?.data?.message || "something went wrong"})
                
            }

        }
        fetchData()
    }, [])

    useEffect(()=>{
        localStorage.setItem("cartItem", JSON.stringify(state.cart))
    }, [state.cart])
  return <CreateProductContext value={{state, dispatch}}>{children}</CreateProductContext>
}

export default ProductProvider