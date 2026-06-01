import { products } from "@/lib/data/site-content";

export default function ShopPage() {
  return (
    <main className="luxury-shell">
      <h1 className="gold-text text-3xl font-semibold tracking-[0.14em]">Shop</h1>
      <p className="mt-2 text-white/70">Search, filters, sorting, grid/list toggle, and pagination-ready layout.</p>
      <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <article key={product.id} className="glass rounded-2xl p-4">
            <div className="h-36 rounded-xl bg-black/50" />
            <p className="mt-3 text-[#F7F4EE]">{product.name}</p>
            <p className="text-[#C9A84C]">${product.price}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
