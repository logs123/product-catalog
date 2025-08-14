<script setup lang="ts">
import { computed } from 'vue';
import type { Product } from '../types/Product';
import { useCartStore } from '../stores/cart';

const cart = useCartStore();
const props = defineProps<{ product: Product }>();

const quantity = computed({
    get: () => cart.quantities[props.product.id] ?? 0,
    set: (val: number) => cart.setQuantity(props.product.id, Number(val) || 0, props.product.stock),
});

const outOfStock = computed(() => props.product.stock <= 0);
</script>

<template>
<article class="card" :aria-disabled="outOfStock ? 'true' : 'false'">
    <div class="img-wrap" :class="{ out: outOfStock }">
        <img
            :src="product.imageUrl"
            :alt="product.name"
            loading="lazy"
        />
        <span v-if="outOfStock" class="badge" role="status" aria-live="polite">Out of Stock</span>
    </div>

    <div class="body">
        <header class="head">
        <h3 class="title">{{ product.name }}</h3>
        <p v-if="product.category" class="category">{{ product.category }}</p>
        </header>

        <p v-if="product.description" class="desc">{{ product.description }}</p>

        <div class="meta">
        <span class="price">${{ product.price.toFixed(2) }}</span>
        <span class="stock" :aria-label="'Stock: ' + product.stock">Stock: {{ product.stock }}</span>
        </div>

        <div class="qty-row">
        <label class="qty-label" :for="`qty-${product.id}`">Qty</label>
        <input
            class="qty-input"
            :id="`qty-${product.id}`"
            type="number"
            inputmode="numeric"
            v-model.number="quantity"
            :min="0"
            :max="product.stock"
            :disabled="outOfStock"
            aria-describedby="qtyHelp"
        />
        <small id="qtyHelp" class="sr-only">Enter quantity between 0 and {{ product.stock }}</small>
        </div>
    </div>
</article>
</template>

<style scoped>
.card {
    display: flex;
    flex-direction: column;
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    overflow: hidden;
    transition: box-shadow .2s ease;
}

.card:hover {
    box-shadow: 0 4px 18px rgba(0,0,0,.08);
}

.img-wrap {
    position: relative;
    aspect-ratio: 4/3;
    background: #f6f7f9;
    display: flex;
    align-items: center;
    justify-content: center;
}

.img-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.img-wrap.out {
    filter: grayscale(60%);
}

.badge {
    position: absolute;
    top: .5rem;
    left: .5rem;
    background: #111827;
    color: #fff;
    padding: .25rem .5rem;
    border-radius: .5rem;
    font-size: .75rem;
}

.body {
    padding: .8rem .9rem 1rem;
    display: flex;
    flex-direction: column;
    gap: .6rem;
}

.head {
    display: flex;
    justify-content: space-between;
    gap: .5rem;
    align-items: baseline;
}

.title {
    margin: 0;
    font-size: 1.05rem;
    line-height: 1.2;
}

.category {
    margin: 0;
    color: #6b7280;
    font-size: .85rem;
}

.desc {
    margin: 0;
    color: #4b5563;
    font-size: .92rem;
}

.meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.price { 
    font-weight: 700;
}

.stock {
    color: #6b7280;
    font-size: .85rem;
}

.qty-row {
    display: flex;
    align-items: center;
    gap: .5rem;
}

.qty-label {
    font-weight: 600;
}

.qty-input {
    width: 5.5rem;
    padding: .4rem .5rem;
    border: 1px solid #d1d5db;
    border-radius: .5rem;
    font-size: 1rem;
}

.qty-input:focus {
    outline: 2px solid #2563eb;
    outline-offset: 2px;
}

.qty-input:disabled {
    background: #f3f4f6;
    color: #6b7280;
}

.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0,0,0,0);
    white-space: nowrap;
    border: 0;
}
</style>