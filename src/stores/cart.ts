import { defineStore } from 'pinia';
import type { Product } from '../types/Product';
import type { CartItem } from '../types/CartItem';

export const useCartStore = defineStore('cart', {
    state: () => ({
        quantities: {} as Record<string, number>,
    }),
    getters: {
        items: state => (products: Product[]): CartItem[] => {
            return products.map(product => {
                const quantity = Math.max(0, Math.min(state.quantities[product.id] ?? 0, product.stock));

                return {
                    productId: product.id,
                    name: product.name,
                    price: product.price,
                    quantity,
                    lineTotal: +(quantity * product.price).toFixed(2),
                };
            }).filter(item => item.quantity > 0);
        },
        subtotal() {
            return (products: Product[]) => this.items(products).reduce((sum, index) => sum + index.lineTotal, 0);
        },
    },
    actions: {
        setQuantity(productId: string, quantity: number, max: number) {
            const q = Math.max(0, Math.min(quantity, max));
            this.quantities[productId] = q;
        },
        remove(productId: string) {
            delete this.quantities[productId];
        },
        clear() {
            this.quantities = {};
        },
    },
});