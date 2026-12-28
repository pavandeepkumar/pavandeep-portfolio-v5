'use client'

import { useUIStore } from '@/v4/shared/hooks/use-ui-store'
import { Product } from '@/v4/shared/types'
import { ProductCard } from '@/v4/shared/ui/product-card'
import { ProductFilters } from '@/v4/shared/ui/product-filters'
import { useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface ProductListProps {
  initialProducts: Product[]
}

export function ProductList({ initialProducts }: ProductListProps) {
  const { selectedCategory, selectedStatus, searchQuery, viewMode } = useUIStore()

  const filteredProducts = useMemo(() => {
    return initialProducts.filter((product) => {
      const matchesCategory = !selectedCategory || product.category === selectedCategory
      const matchesStatus = !selectedStatus || product.status === selectedStatus
      const matchesSearch =
        !searchQuery ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.techStack.some((t) => t.name.toLowerCase().includes(searchQuery.toLowerCase()))

      return matchesCategory && matchesStatus && matchesSearch
    })
  }, [initialProducts, selectedCategory, selectedStatus, searchQuery])

  // Extract metadata for filters
  const categories = useMemo(() => {
    const counts: Record<string, number> = {}
    initialProducts.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1
    })
    return Object.entries(counts).map(([value, count]) => ({
      value,
      label: value.charAt(0).toUpperCase() + value.slice(1).replace('-', ' '),
      count,
    }))
  }, [initialProducts])

  const statuses = useMemo(() => {
    const counts: Record<string, number> = {}
    initialProducts.forEach((p) => {
      counts[p.status] = (counts[p.status] || 0) + 1
    })
    return Object.entries(counts).map(([value, count]) => ({
      value,
      label: value.charAt(0).toUpperCase() + value.slice(1).replace('-', ' '),
      count,
    }))
  }, [initialProducts])

  return (
    <div className="space-y-8">
      <ProductFilters categories={categories} statuses={statuses} />

      {filteredProducts.length > 0 ? (
        <div
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : 'flex flex-col gap-6'
          }
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed rounded-2xl">
          <p className="text-xl font-medium text-muted-foreground">No products found</p>
          <p className="text-sm text-muted-foreground mt-2">Try adjusting your filters or search query</p>
        </div>
      )}
    </div>
  )
}
