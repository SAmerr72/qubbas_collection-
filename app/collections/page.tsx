import { collections, products } from "@/lib/data/site-content";

export default function CollectionsPage() {
  return (
    <main className="luxury-shell space-y-6">
      <h1 className="gold-text text-3xl font-semibold tracking-[0.14em]">Collections</h1>
      {collections.map((collection) => (
        <section key={collection.id} className="glass rounded-2xl p-5">
          <div className="h-32 rounded-xl bg-black/45" />
          <h2 className="mt-4 text-xl text-[#F7F4EE]">{collection.name}</h2>
          <p className="mt-1 text-white/70">{collection.description}</p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {products
              .filter((product) => product.collection === collection.name)
              .map((product) => (
                <article key={product.id} className="rounded-xl border border-white/10 p-3">
                  <p className="text-sm text-[#F7F4EE]">{product.name}</p>
                  <p className="text-sm text-[#C9A84C]">${product.price}</p>
                </article>
              ))}
          </div>
        </section>
      ))}
    </main>
  );
}
