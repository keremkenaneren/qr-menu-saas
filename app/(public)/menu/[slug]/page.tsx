import { getCafeBySlug } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface MenuPageProps {
  params: Promise<{ slug: string }>;
}

export default async function MenuPage({ params }: MenuPageProps) {
  const { slug } = await params;
  const cafe = await getCafeBySlug(slug);

  if (!cafe) {
    notFound();
  }

  // Basic Theme Application (Inline styles for MVP)
  // In a real app, strict CSP might block this, use CSS Variables in a style tag or simpler standard mapping
  const theme = cafe.themeConfig as any || {};
  const primaryColor = theme.primaryColor || "#000000";
  const backgroundColor = theme.backgroundColor || "#ffffff";
  const textColor = theme.textColor || "#000000";

  return (
    <div 
      className="min-h-screen pb-10"
      style={{ 
        backgroundColor: backgroundColor,
        color: textColor,
        // @ts-ignore custom properties
        "--primary": primaryColor 
      }}
    >
      {/* Header */}
      <header className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b shadow-sm mb-6">
         <div className="max-w-md mx-auto p-4 flex flex-col items-center text-center">
             {cafe.logoUrl && (
                 <div className="relative w-20 h-20 mb-2 rounded-full overflow-hidden border">
                     <Image src={cafe.logoUrl} alt={cafe.name} fill className="object-cover" />
                 </div>
             )}
             <h1 className="text-2xl font-bold">{cafe.name}</h1>
             {cafe.concept && (
                 <p className="text-sm opacity-80">{cafe.concept}</p>
             )}
         </div>
      </header>

      {/* Categories & Products */}
      <main className="max-w-md mx-auto px-4 space-y-8">
        {cafe.categories.map((category) => (
            <section key={category.id} id={`cat-${category.id}`}>
                <div className="flex items-center justify-between mb-4 sticky top-32 z-[5]">
                   <h2 className="text-xl font-bold bg-white/90 px-2 py-1 rounded inline-block shadow-sm">
                       {category.name}
                   </h2>
                </div>
                
                <div className="space-y-4">
                    {category.products.map((product) => (
                        <Card key={product.id} className="overflow-hidden border-0 shadow-md">
                            <div className="flex">
                                <div className="flex-1 p-4">
                                    <div className="flex justify-between items-start">
                                        <h3 className="font-semibold text-lg">{product.name}</h3>
                                        <span className="font-bold text-primary ml-2">
                                            ${Number(product.price).toFixed(2)}
                                        </span>
                                    </div>
                                    {product.description && (
                                        <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                                            {product.description}
                                        </p>
                                    )}
                                </div>
                                {product.imageUrl && (
                                    <div className="relative w-28 min-h-[100px] bg-gray-100">
                                       <Image 
                                         src={product.imageUrl} 
                                         alt={product.name}
                                         fill
                                         className="object-cover"
                                       />
                                    </div>
                                )}
                            </div>
                        </Card>
                    ))}
                </div>
            </section>
        ))}
        {cafe.categories.length === 0 && (
            <div className="text-center py-10 opacity-60">
                <p>No menu items available yet.</p>
            </div>
        )}
      </main>
      
      <footer className="mt-10 text-center text-xs opacity-40 pb-4">
          Powered by QR Menu SaaS
      </footer>
    </div>
  );
}
