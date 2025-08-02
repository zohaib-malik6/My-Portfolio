import { Award, Users, Globe, Heart } from 'lucide-react'

const About = () => {
  const stats = [
    { icon: Users, value: '10,000+', label: 'Happy Customers' },
    { icon: Globe, value: '50+', label: 'Countries Served' },
    { icon: Award, value: '15+', label: 'Years Experience' },
    { icon: Heart, value: '99%', label: 'Customer Satisfaction' }
  ]

  const teamMembers = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300',
      bio: 'Passionate about creating comfortable and stylish footwear for everyone.'
    },
    {
      name: 'Michael Chen',
      role: 'Head of Design',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300',
      bio: 'Award-winning designer with 10+ years in footwear innovation.'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Quality Manager',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300',
      bio: 'Ensures every pair meets our highest standards of quality and durability.'
    }
  ]

  return (
    <div className="about-page">
      <div className="container">
        {/* Hero Section */}
        <section className="about-hero">
          <div className="about-hero-content">
            <h1 className="page-title">About SoleStyle</h1>
            <p className="hero-text">
              For over 15 years, SoleStyle has been crafting premium footwear that combines 
              comfort, style, and durability. Our mission is to help you step confidently 
              into every day with shoes that not only look great but feel amazing too.
            </p>
          </div>
          <div className="hero-image">
            <img 
              src="https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600" 
              alt="Shoe crafting process" 
            />
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon">
                  <stat.icon size={32} />
                </div>
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Story Section */}
        <section className="story-section">
          <div className="story-content">
            <h2 className="section-title">Our Story</h2>
            <div className="story-text">
              <p>
                SoleStyle was born from a simple belief: everyone deserves shoes that make them 
                feel confident and comfortable. Founded in 2009 by Sarah Johnson, a former athlete 
                who struggled to find shoes that met her high standards for both performance and style.
              </p>
              <p>
                What started as a small workshop has grown into a global brand, but our core values 
                remain unchanged. We're committed to using sustainable materials, fair labor practices, 
                and innovative design to create footwear that stands the test of time.
              </p>
              <p>
                Today, SoleStyle serves customers in over 50 countries, but we still maintain the 
                personal touch and attention to detail that made us who we are. Every pair of shoes 
                is a testament to our dedication to quality and our passion for helping people 
                put their best foot forward.
              </p>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="values-section">
          <h2 className="section-title">Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <h3>Quality First</h3>
              <p>
                We use only the finest materials and employ skilled craftspeople to ensure 
                every pair meets our exacting standards.
              </p>
            </div>
            <div className="value-card">
              <h3>Sustainability</h3>
              <p>
                Environmental responsibility is at the heart of our business. We're committed 
                to reducing our footprint while creating lasting products.
              </p>
            </div>
            <div className="value-card">
              <h3>Innovation</h3>
              <p>
                We continuously invest in research and development to bring you the latest 
                in comfort technology and design trends.
              </p>
            </div>
            <div className="value-card">
              <h3>Community</h3>
              <p>
                We believe in giving back to the communities that support us and creating 
                positive change in the world.
              </p>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="team-section">
          <h2 className="section-title">Meet Our Team</h2>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-info">
                  <h3 className="team-name">{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-bio">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export default About