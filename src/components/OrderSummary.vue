<script setup lang="ts">
import type { Product } from '../types/Product';
import { useCartStore } from '../stores/cart';
import { computed } from 'vue';
import type { Order } from '../types/CartItem';

const cart = useCartStore()
const props = defineProps<{ products: Product[] }>();

const items = computed(() => cart.items(props.products));

const subtotal = computed(() => +items.value.reduce((s, i) => s + i.lineTotal, 0).toFixed(2));

function removeItem(productId: string) {
    cart.remove(productId);
}

function submitOrder() {
    const order: Order = {
        items: items.value,
        subtotal: subtotal.value,
    };
    console.log('Order Submitted:', order);
}
</script>

<template>
<aside class="summary" aria-label="Order Summary">
    <h2 class="summary-title">Order Summary</h2>

    <ul v-if="items.length" class="summary-list">
        <li v-for="item in items" :key="item.productId" class="summary-row">
            <div class="summary-left">
                <strong class="item-name">{{ item.name }}</strong>
                <small class="item-meta">${{ item.price.toFixed(2) }} × {{ item.quantity }}</small>
            </div>

            <div class="summary-right">
                <span class="line-total">${{ item.lineTotal.toFixed(2) }}</span>
                <button
                    type="button"
                    class="remove-btn"
                    :aria-label="`Remove ${item.name} from cart`"
                    title="Remove"
                    @click="removeItem(item.productId)"
                >
                    ×
                </button>
            </div>
        </li>
    </ul>
    <p v-else class="empty">No items selected.</p>

    <div class="subtotal">
        <span>Subtotal</span>
        <strong>${{ subtotal.toFixed(2) }}</strong>
    </div>

    <button
        class="submit-btn"
        :disabled="!items.length"
        @click="submitOrder"
    >
        Submit Order
    </button>
</aside>
</template>

<style scoped>
.summary {
    position: sticky;
    top: 1rem;
    align-self: start;
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: .75rem;
}

.summary-title {
    margin: 0;
    font-size: 1.1rem;
}

.summary-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: .5rem;
}

.summary-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: .5rem;
}

.summary-left {
    display: flex;
    flex-direction: column;
}

.item-name {
    font-weight: 600;
}

.item-meta {
    color: #6b7280;
}

.summary-right {
    display: flex;
    align-items: center;
    gap: .5rem;
}

.line-total {
    min-width: 4.5rem;
    text-align: right;
    display: inline-block;
}

.remove-btn {
    line-height: 1;
    font-size: 1rem;
    width: 1.85rem;
    height: 1.85rem;
    border-radius: .45rem;
    border: 1px solid #d1d5db;
    background: #fff;
    cursor: pointer;
}

.remove-btn:hover, .remove-btn:focus {
    background: #111827;
    color: #fff;
    border-color: #111827;
    outline: none;
}

.empty {
    color: #6b7280;
}

.subtotal {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-top: 1px dashed #e5e7eb;
    padding-top: .5rem;
    margin-top: .25rem;
}

.submit-btn {
    padding: .6rem .9rem;
    border-radius: .6rem;
    border: 1px solid #111827;
    background: #111827;
    color: #fff; font-weight: 600;
    cursor: pointer;
}

.submit-btn:disabled {
    opacity: .5;
    cursor: not-allowed;
}
</style>