export interface Product{
    id: number,
    description: string,
    title: string,
    price: number
    thumbnail: string
    rating: number
    quantity?:number

}

export interface InitialState{
    loading: boolean
    list: Product[],
    cart: Product[],
    error: string | null
}

export  interface DummyJsonError{
        message: string
    }