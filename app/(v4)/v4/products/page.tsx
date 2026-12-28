import { products } from '@/v4/data/products'
import { ProductList } from '@/v4/features/products/components/product-list'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Products | Portfolio 2026',
  description: 'A showcase of SaaS products, enterprise systems, and technical experiments.',
}

export default function ProductsPage() {
  return (
    <div className="container mx-auto max-w-7xl py-20 px-4 md:px-6">
      <div className="flex flex-col gap-4 mb-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Products</h1>
        <p className="text-xl text-muted-foreground max-w-3xl">
          A collection of production-grade SaaS products, complex enterprise systems, and engineering
          experiments focused on scalability and user value.
        </p>
      </div>

      <ProductList initialProducts={products} />
    </div>
  )
}
