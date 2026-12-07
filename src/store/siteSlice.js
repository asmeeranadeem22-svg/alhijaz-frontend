import { createSlice } from '@reduxjs/toolkit';
import { categories as productCategories } from '../data/products';
import { photoFor } from '../data/productPhotos';
import { settings, categoryCards, categoryOrder, extraCategories, moveItems, mergeCategories } from '../data/content';

// products.js ki categories + nayi categories (jaise Tissue) ko jod kar
// har category ko naam, main tasveer aur text dena
function buildCategories() {
  // 1) Saari categories, har item ko pehle us ki asal category ke hisaab se tasveer do
  const all = [...productCategories, ...extraCategories].map((c) => ({
    ...c,
    items: c.items.map((it) => ({ ...it, image: photoFor(c.id, it) })),
  }));
  const byId = Object.fromEntries(all.map((c) => [c.id, c]));

  // 2) Kuch items doosri category mein le jao (jaise coffee lids → paper cups)
  for (const rule of moveItems) {
    const from = byId[rule.from];
    const to = byId[rule.to];
    if (!from || !to) continue;
    const moving = from.items.filter((it) => it.name.toLowerCase().includes(rule.match.toLowerCase()));
    from.items = from.items.filter((it) => !moving.includes(it));
    to.items = [...to.items, ...moving];
  }

  // 3) Poori category doosri mein mila do (jaise black → PP Food Containers)
  for (const [fromId, toId] of Object.entries(mergeCategories)) {
    if (!byId[fromId] || !byId[toId]) continue;
    byId[toId].items = [...byId[toId].items, ...byId[fromId].items];
    delete byId[fromId];
  }

  // 4) Tarteeb (order) lagao aur card ki details do
  const left = Object.values(byId);
  const ordered = [
    ...categoryOrder.map((id) => byId[id]).filter(Boolean),
    ...left.filter((c) => !categoryOrder.includes(c.id)), // jo order mein nahi, wo aakhir mein
  ];
  return ordered.map((c) => ({
    slug: c.id,
    name: categoryCards[c.id]?.name || c.title,
    image: categoryCards[c.id]?.image || null,
    description: categoryCards[c.id]?.description || '',
    unit: c.unit,
    items: c.items,
  }));
}

// "site" khaana: company details + categories (har category ke andar items)
const siteSlice = createSlice({
  name: 'site',
  initialState: { settings, categories: buildCategories() },
  reducers: {},
});

export default siteSlice.reducer;