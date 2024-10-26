export type Guitar = {
    id: number
    name: string
    image: string
    description: string
    price: number
}
//? heredar elementos de otro type es (Guitar &)
export type CartItem = Guitar & {
    quantity: number
    // image: string
}

// ? otra forma seria 
// export type CartItem = Pick<Guitar, 'id' | 'name' | 'price' > & {
//     quantity: number
//     image: string
// }

// ? para quitar atributos 
// export type CartItem = Omit<Guitar, 'id' | 'name' | 'price' > & {
//     quantity : number
// }

export type GuitarID = Guitar['id']


