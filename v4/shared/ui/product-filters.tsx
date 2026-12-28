'use client'

import { useUIStore } from '@/v4/shared/hooks/use-ui-store'
import { Button } from '@/v4/components/ui/button'
import { Input } from '@/v4/components/ui/input'
import { Badge } from '@/v4/components/ui/badge'
import { Search, X, Grid3x3, List } from 'lucide-react'

interface ProductFiltersProps {
  categories: { value: string; label: string; count: number }[]
  statuses: { value: string; label: string; count: number }[]
}

export function ProductFilters({ categories, statuses }: ProductFiltersProps) {
  const {
    selectedCategory,
    setSelectedCategory,
    selectedStatus,
    setSelectedStatus,
    searchQuery,
    setSearchQuery,
    viewMode,
    setViewMode,
    resetFilters,
  } = useUIStore()

  const hasActiveFilters = selectedCategory || selectedStatus || searchQuery

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 pr-10"
        />
        {searchQuery && (
          <Button
            size="icon"
            variant="ghost"
            className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2"
            onClick={() => setSearchQuery('')}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Filters Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            <span className="text-sm font-medium text-muted-foreground">Category:</span>
            <Badge
              variant={selectedCategory === null ? 'default' : 'outline'}
              className="cursor-pointer"
              onClick={() => setSelectedCategory(null)}
            >
              All
            </Badge>
            {categories.map((cat) => (
              <Badge
                key={cat.value}
                variant={selectedCategory === cat.value ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => setSelectedCategory(cat.value)}
              >
                {cat.label} ({cat.count})
              </Badge>
            ))}
          </div>

          {/* Status Filter */}
          <div className="flex flex-wrap gap-2">
            <span className="text-sm font-medium text-muted-foreground">Status:</span>
            <Badge
              variant={selectedStatus === null ? 'default' : 'outline'}
              className="cursor-pointer"
              onClick={() => setSelectedStatus(null)}
            >
              All
            </Badge>
            {statuses.map((status) => (
              <Badge
                key={status.value}
                variant={selectedStatus === status.value ? 'default' : 'outline'}
                className="cursor-pointer"
                onClick={() => setSelectedStatus(status.value)}
              >
                {status.label} ({status.count})
              </Badge>
            ))}
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="flex items-center gap-2">
          <Button
            size="icon"
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            onClick={() => setViewMode('grid')}
          >
            <Grid3x3 className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant={viewMode === 'list' ? 'default' : 'outline'}
            onClick={() => setViewMode('list')}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Active Filters */}
      {hasActiveFilters && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          {selectedCategory && (
            <Badge variant="secondary" className="gap-1">
              {categories.find((c) => c.value === selectedCategory)?.label}
              <X className="h-3 w-3 cursor-pointer" onClick={() => setSelectedCategory(null)} />
            </Badge>
          )}
          {selectedStatus && (
            <Badge variant="secondary" className="gap-1">
              {statuses.find((s) => s.value === selectedStatus)?.label}
              <X className="h-3 w-3 cursor-pointer" onClick={() => setSelectedStatus(null)} />
            </Badge>
          )}
          {searchQuery && (
            <Badge variant="secondary" className="gap-1">
              Search: {searchQuery}
              <X className="h-3 w-3 cursor-pointer" onClick={() => setSearchQuery('')} />
            </Badge>
          )}
          <Button size="sm" variant="ghost" onClick={resetFilters}>
            Clear all
          </Button>
        </div>
      )}
    </div>
  )
}
