export type CartItem = {
    productId: string;
    name: string;
    price: number;
    quantity: number;
    lineTotal: number;
}

export type Order = {
    items: CartItem[];
    subtotal: number;
}