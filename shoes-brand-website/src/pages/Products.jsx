import { useState } from 'react'
import { Star, Filter, Grid, List } from 'lucide-react'

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('name')
  const [viewMode, setViewMode] = useState('grid')

  const products = [
    {
      id: 1,
      name: "Air Runner Pro",
      price: 129.99,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
      rating: 4.8,
      category: "running",
      description: "Professional running shoes with advanced cushioning technology."
    },
    {
      id: 2,
      name: "Urban Classic",
      price: 89.99,
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400",
      rating: 4.6,
      category: "casual",
      description: "Stylish casual sneakers perfect for everyday wear."
    },
    {
      id: 3,
      name: "Elite Sport",
      price: 149.99,
      image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400",
      rating: 4.9,
      category: "sports",
      description: "High-performance sports shoes for athletes."
    },
    {
      id: 4,
      name: "Business Walker",
      price: 199.99,
      image: "https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=400",
      rating: 4.7,
      category: "formal",
      description: "Elegant formal shoes for business professionals."
    },
    {
      id: 5,
      name: "Trail Explorer",
      price: 159.99,
      image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=400",
      rating: 4.5,
      category: "running",
      description: "Durable trail running shoes for outdoor adventures."
    },
    {
      id: 6,
      name: "Comfort Plus",
      price: 79.99,
      image: "https://images.unsplash.com/photo-1560472355-536de3962603?w=400",
      rating: 4.4,
      category: "casual",
      description: "Ultra-comfortable casual shoes for all-day wear."
    }
  ]

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'running', label: 'Running' },
    { value: 'casual', label: 'Casual' },
    { value: 'sports', label: 'Sports' },
    { value: 'formal', label: 'Formal' }
  ]

  const filteredProducts = products.filter(product => 
    selectedCategory === 'all' || product.category === selectedCategory
  )

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price
      case 'price-high':
        return b.price - a.price
      case 'rating':
        return b.rating - a.rating
      default:
        return a.name.localeCompare(b.name)
    }
  })

  return (
    <div className="products-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Our Products</h1>
          <p className="page-description">
            Explore our complete collection of premium footwear
          </p>
        </div>

        <div className="products-controls">
          <div className="filters">
            <div className="filter-group">
              <label htmlFor="category">Category:</label>
              <select 
                id="category"
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="filter-select"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label htmlFor="sort">Sort by:</label>
              <select 
                id="sort"
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="filter-select"
              >
                <option value="name">Name</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>

          <div className="view-controls">
            <button 
              className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              <Grid size={20} />
            </button>
            <button 
              className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
              onClick={() => setViewMode('list')}
            >
              <List size={20} />
            </button>
          </div>
        </div>

        <div className={`products-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
          {sortedProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <div className="product-overlay">
                  <button className="btn btn-primary">Add to Cart</button>
                </div>
              </div>
              <div className="product-info">
                <span className="product-category">
                  {categories.find(cat => cat.value === product.category)?.label}
                </span>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={16} 
                        fill={i < Math.floor(product.rating) ? "#ffd700" : "none"}
                        color="#ffd700"
                      />
                    ))}
                  </div>
                  <span className="rating-text">({product.rating})</span>
                </div>
                <div className="product-price">${product.price}</div>
              </div>
            </div>
          ))}
        </div>

        {sortedProducts.length === 0 && (
          <div className="no-products">
            <Filter size={48} />
            <h3>No products found</h3>
            <p>Try adjusting your filters to see more products.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Products