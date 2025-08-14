<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import type { Product } from './types/Product';
import { collection, documentId, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from './config/firebase';
import ProductCard from './components/ProductCard.vue';
import OrderSummary from './components/OrderSummary.vue';

const logoUrl = "https://firebasestorage.googleapis.com/v0/b/aterra-designs.firebasestorage.app/o/Time%20Traveler%27s%20Gift%20Shop%20Logo.png?alt=media&token=8ac57b00-7779-4e3e-95e3-12c314319507";

const loading = ref(true);
const products = ref<Product[]>([]);
const selectedCategory = ref<string>('All');

const categories = computed(() => {
  const set = new Set<string>();
  products.value.forEach(product => product.category && set.add(product.category));

  return ['All', ...Array.from(set).sort((a, b) => a.localeCompare(b))];
});

const filteredProducts = computed(() => selectedCategory.value === 'All' ? products.value : products.value.filter(product => product.category === selectedCategory.value));

onMounted(async () => {
  const productsRef = collection(db, 'products');
  const q = query(productsRef, orderBy(documentId()));
  const snapshot = await getDocs(q);
  
  products.value = snapshot.docs.map(doc => {
    const data = doc.data() as any;

    return {
      id: doc.id,
      imageUrl: data.imageUrl,
      name: data.name,
      description: data.description,
      price: Number(data.price),
      stock: Number(data.stock),
      category: data.category,
    } as Product;
  });

  loading.value = false;
})
</script>

<template>
  <main class="container">
    <header class="page-header">
      <div class="brand">
        <img
          class="logo"
          :src="logoUrl"
          alt="Time Traveler's Gift Shop logo"
          width="40"
          height="40"
          loading="eager"
          decoding="async"
          fetchpriority="high"
        />
        <div>
          <h1 class="page-title">Time Traveler's Gift Shop</h1>
          <p class="page-subtitle">Browse items and add to the cart to submit an order!</p>
        </div>
      </div>
    </header>

    <div class="filter-row">
      <label class="filter-label" for="categorySelect">Category</label>
      <select id="categorySelect" class="select" v-model="selectedCategory">
        <option v-for="category in categories" :key="category" :value="category">
          {{ category }}
        </option>
      </select>
    </div>

    <section v-if="!loading" class="grid">
      <ProductCard v-for="product in filteredProducts" :key="product.id" :product="product" />
    </section>
    <p v-else class="loading">Loading products...</p>

    <OrderSummary :products="products" />
  </main>
</template>

<style scoped>
:root {
  --bg: #f6f7f9;
  --panel: #ffffff;
  --text: #111827;
  --muted: #6b7280;
  --line: #e5e7eb;
  --focus: #2563eb;
  --primary: #111827;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
  color: var(--text);
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

.page-header {
  display: flex;
  flex-direction: column;
  gap: .25rem;
}

.brand {
  display: flex;
  align-items: center;
  gap: .6rem;
}

.logo {
  width: 40px;
  height: 40px;
  object-fit: contain;
  border-radius: 8px;
}

.page-title {
  margin: 0;
  font-size: clamp(1.25rem, 2.5vw, 1.75rem);
}

.page-subtitle {
  margin: 0;
  color: var(--muted);
  font-size: .95rem;
}

.filter-row {
  display: flex;
  align-items: center;
  gap: .5rem;
}

.filter-label {
  font-weight: 600;
}

.select {
  padding: .45rem .6rem;
  border: 1px solid var(--line);
  border-radius: .5rem;
  background: var(--panel);
}

.select:focus {
  outline: 2px solid var(--focus);
  outline-offset: 2px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(1, minmax(0, 1fr));
  gap: 1rem;
}

.loading { color: var(--muted); }

@media (min-width: 640px) {
  .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (min-width: 1024px) {
  .container {
    grid-template-columns: 3fr 1fr;
    align-items: start;
  }

  .grid {
    grid-column: 1 / 2;
  }
}
</style>