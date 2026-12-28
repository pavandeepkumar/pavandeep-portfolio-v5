import { getProductBySlug, products } from '@/v4/data/products'
import { ProductDetail } from '@/v4/features/products/components/product-detail'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product) return { title: 'Product Not Found' }

  return {
    title: `${product.name} | Portfolio 2026`,
    description: product.tagline,
    openGraph: {
      title: product.name,
      description: product.tagline,
      images: [product.thumbnail],
    },
  }
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params
  const product = getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  return (
    <div className="container mx-auto max-w-7xl px-4 md:px-6">
      <ProductDetail product={product} />
    </div>
  )
}
