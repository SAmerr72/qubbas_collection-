import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/data/site-content";

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.id === slug);

  if (!product) notFound();

  return (
    <main className="luxury-shell">
      <Link href="/shop" className="text-sm text-[#C9A84C]">
        ← Back to Shop
      </Link>
      <section className="mt-4 grid gap-6 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="glass h-96 rounded-2xl" />
          <div className="grid grid-cols-4 gap-3">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="glass h-20 rounded-xl" />
            ))}
          </div>
        </div>
        <article className="glass rounded-2xl p-5">
          <h1 className="text-3xl text-[#F7F4EE]">{product.name}</h1>
          <p className="mt-2 text-[#C9A84C] text-2xl">${product.price}</p>
          <p className="mt-4 text-white/70">{product.description}</p>
          <div className="mt-5 flex gap-3">
            <Button>Add to Cart</Button>
            <Button variant="ghost">Add to Wishlist</Button>
          </div>
          <p className="mt-6 text-sm text-white/60">Size Selection · Quantity Selector · Wishlist · Shipping · Reviews · 360° Ready.</p>
        </article>
      </section>
    </main>
  );
}
