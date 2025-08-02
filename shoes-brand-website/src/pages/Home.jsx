import { Link } from 'react-router-dom'
import { Star, ArrowRight, Truck, Shield, RefreshCw } from 'lucide-react'

const Home = () => {
  const featuredProducts = [
    {
      id: 1,
      name: "Air Runner Pro",
      price: 129.99,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
      rating: 4.8,
      category: "Running"
    },
    {
      id: 2,
      name: "Urban Classic",
      price: 89.99,
      image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400",
      rating: 4.6,
      category: "Casual"
    },
    {
      id: 3,
      name: "Elite Sport",
      price: 149.99,
      image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400",
      rating: 4.9,
      category: "Sports"
    }
  ]

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Step Into <span className="highlight">Excellence</span>
            </h1>
            <p className="hero-description">
              Discover our premium collection of shoes designed for comfort, style, and performance. 
              From casual sneakers to professional footwear, find your perfect match.
            </p>
            <div className="hero-buttons">
              <Link to="/products" className="btn btn-primary">
                Shop Now
                <ArrowRight size={20} />
              </Link>
              <Link to="/about" className="btn btn-secondary">
                Learn More
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <img 
              src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600" 
              alt="Featured Shoes" 
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <Truck size={32} />
              </div>
              <h3>Free Shipping</h3>
              <p>Free shipping on orders over $75</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <Shield size={32} />
              </div>
              <h3>Quality Guarantee</h3>
              <p>Premium materials and craftsmanship</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <RefreshCw size={32} />
              </div>
              <h3>Easy Returns</h3>
              <p>30-day hassle-free returns</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
            <p className="section-description">
              Discover our most popular shoes loved by customers worldwide
            </p>
          </div>

          <div className="products-grid">
            {featuredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <div className="product-overlay">
                    <button className="btn btn-primary">Quick View</button>
                  </div>
                </div>
                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3 className="product-name">{product.name}</h3>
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

          <div className="section-footer">
            <Link to="/products" className="btn btn-outline">
              View All Products
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter">
        <div className="container">
          <div className="newsletter-content">
            <h2 className="newsletter-title">Stay in Style</h2>
            <p className="newsletter-description">
              Subscribe to our newsletter for exclusive offers and the latest shoe trends
            </p>
            <div className="newsletter-form">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="newsletter-input"
              />
              <button className="btn btn-primary">Subscribe</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home