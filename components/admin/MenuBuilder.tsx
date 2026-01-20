'use client';

import { useState } from 'react';
import { createCategory, createProduct, deleteCategory, deleteProduct, toggleProductActive } from '@/lib/actions/menu-actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash, Eye, EyeOff } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

// Types (Mocking Prisma types since generation failed locally)
type ProductType = {
  id: string;
  name: string;
  description: string | null;
  price: any;
  isActive: boolean;
  categoryId: string;
};

type CategoryType = {
  id: string;
  name: string;
  products: ProductType[];
};

type MenuBuilderProps = {
  categories: CategoryType[];
};

export default function MenuBuilder({ categories }: MenuBuilderProps) {
  const [newCatName, setNewCatName] = useState('');

  return (
    <div className="space-y-8">
      {/* Add Category Section */}
      <div className="flex gap-4">
        <form 
          action={async (formData) => {
             await createCategory(formData);
             setNewCatName('');
          }} 
          className="flex w-full max-w-sm items-center space-x-2"
        >
          <Input 
             type="text" 
             name="name" 
             placeholder="New Category Name (e.g. Starters)" 
             value={newCatName}
             onChange={(e) => setNewCatName(e.target.value)}
             required
          />
          <Button type="submit">
            <Plus className="mr-2 h-4 w-4" /> Add Category
          </Button>
        </form>
      </div>

      {/* Categories List */}
      <div className="grid gap-6">
        {categories.map((category) => (
          <Card key={category.id}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-slate-50 dark:bg-slate-900/50">
              <CardTitle className="text-xl font-bold">{category.name}</CardTitle>
              <form action={() => deleteCategory(category.id)}>
                 <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10">
                   <Trash className="h-4 w-4" />
                 </Button>
              </form>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              {/* Products List */}
              <div className="space-y-4">
                {category.products.map((product) => (
                   <div key={product.id} className="flex items-center justify-between p-3 border rounded-lg bg-white dark:bg-slate-950">
                      <div className="flex-1">
                         <div className="flex items-center gap-2">
                             <span className="font-semibold">{product.name}</span>
                             {!product.isActive && <Badge variant="secondary">Inactive</Badge>}
                         </div>
                         <div className="text-sm text-muted-foreground mr-4">
                             {product.description}
                         </div>
                         <div className="text-sm font-bold mt-1">
                             ${Number(product.price).toFixed(2)}
                         </div>
                      </div>
                      <div className="flex items-center gap-1">
                         <form action={() => toggleProductActive(product.id, product.isActive)}>
                            <Button variant="ghost" size="icon" title={product.isActive ? "Hide" : "Show"}>
                               {product.isActive ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4 text-muted-foreground" />}
                            </Button>
                         </form>
                         <form action={() => deleteProduct(product.id)}>
                            <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10">
                               <Trash className="h-4 w-4" />
                            </Button>
                         </form>
                      </div>
                   </div>
                ))}
              </div>

              {/* Add Product Button (Dialog) */}
              <Dialog>
                <DialogTrigger asChild>
                   <Button variant="outline" className="w-full border-dashed">
                      <Plus className="mr-2 h-4 w-4" /> Add Item to {category.name}
                   </Button>
                </DialogTrigger>
                <DialogContent>
                   <DialogHeader>
                      <DialogTitle>Add New Item</DialogTitle>
                   </DialogHeader>
                   <form 
                     action={async (formData) => {
                        // We need to close dialog or reset form, but simple action defaults:
                        await createProduct(category.id, formData);
                        // In a real app we'd use state to close dialog
                     }}
                     className="space-y-4"
                   >
                     <div className="space-y-2">
                        <Label>Name</Label>
                        <Input name="name" required placeholder="e.g. Cheese Burger" />
                     </div>
                     <div className="space-y-2">
                        <Label>Price ($)</Label>
                        <Input name="price" type="number" step="0.01" required placeholder="9.99" />
                     </div>
                     <div className="space-y-2">
                        <Label>Description</Label>
                        <Textarea name="description" placeholder="Juicy beef patty..." />
                     </div>
                     <Button type="submit" className="w-full">Create Item</Button>
                   </form>
                </DialogContent>
              </Dialog>

            </CardContent>
          </Card>
        ))}
        {categories.length === 0 && (
             <div className="text-center py-10 opacity-50 border-2 border-dashed rounded-lg">
                 No categories yet. Add one above to get started.
             </div>
        )}
      </div>
    </div>
  );
}
