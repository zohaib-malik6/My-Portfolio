import { useState } from 'react'
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you for your message! We\'ll get back to you soon.')
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      details: '+1 (555) 123-4567',
      subtitle: 'Mon-Fri 9AM-6PM PST'
    },
    {
      icon: Mail,
      title: 'Email',
      details: 'info@solestyle.com',
      subtitle: 'We reply within 24 hours'
    },
    {
      icon: MapPin,
      title: 'Address',
      details: '123 Fashion Street',
      subtitle: 'Style City, SC 12345'
    },
    {
      icon: Clock,
      title: 'Store Hours',
      details: 'Mon-Sat: 10AM-8PM',
      subtitle: 'Sunday: 12PM-6PM'
    }
  ]

  return (
    <div className="contact-page">
      <div className="container">
        <div className="page-header">
          <h1 className="page-title">Contact Us</h1>
          <p className="page-description">
            Have a question or need help? We'd love to hear from you.
          </p>
        </div>

        <div className="contact-content">
          {/* Contact Form */}
          <div className="contact-form-section">
            <h2 className="section-title">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="subject">Subject *</label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="form-input"
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="product">Product Question</option>
                  <option value="order">Order Support</option>
                  <option value="return">Returns & Exchanges</option>
                  <option value="wholesale">Wholesale Inquiry</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="form-input"
                  placeholder="Tell us how we can help you..."
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary">
                <Send size={20} />
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="contact-info-section">
            <h2 className="section-title">Get in Touch</h2>
            <div className="contact-info-grid">
              {contactInfo.map((info, index) => (
                <div key={index} className="contact-info-card">
                  <div className="contact-icon">
                    <info.icon size={24} />
                  </div>
                  <div className="contact-details">
                    <h3>{info.title}</h3>
                    <p className="contact-main">{info.details}</p>
                    <p className="contact-sub">{info.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="map-section">
              <h3>Visit Our Store</h3>
              <div className="map-placeholder">
                <img 
                  src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=600&h=400" 
                  alt="Store location map" 
                  className="map-image"
                />
                <div className="map-overlay">
                  <div className="map-info">
                    <h4>SoleStyle Flagship Store</h4>
                    <p>123 Fashion Street, Style City</p>
                    <button className="btn btn-outline">Get Directions</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <section className="faq-section">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>What is your return policy?</h3>
              <p>
                We offer a 30-day return policy for unworn shoes in original packaging. 
                Returns are free for defective items.
              </p>
            </div>
            <div className="faq-item">
              <h3>Do you offer international shipping?</h3>
              <p>
                Yes, we ship to over 50 countries worldwide. Shipping costs and delivery 
                times vary by location.
              </p>
            </div>
            <div className="faq-item">
              <h3>How do I find my shoe size?</h3>
              <p>
                We provide a detailed size guide on each product page. You can also visit 
                our store for professional fitting.
              </p>
            </div>
            <div className="faq-item">
              <h3>Do you offer wholesale pricing?</h3>
              <p>
                Yes, we work with retailers and offer wholesale pricing for bulk orders. 
                Contact us for more information.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default Contact