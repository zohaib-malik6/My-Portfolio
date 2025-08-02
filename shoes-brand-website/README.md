# SoleStyle - Shoe Brand Website

A modern, responsive website for a premium shoe brand built with React.js and Vite. Features a clean design, smooth animations, and a beautiful user interface perfect for showcasing footwear products.

![SoleStyle Website](https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=400&fit=crop)

## ✨ Features

- **Modern Design**: Clean, professional layout with gradient accents
- **Responsive**: Fully responsive design that works on all devices
- **Fast Performance**: Built with Vite for lightning-fast development and builds
- **Interactive UI**: Smooth hover effects and transitions
- **Product Showcase**: Beautiful product grids with filtering and sorting
- **Contact Forms**: Functional contact form with validation
- **SEO Friendly**: Semantic HTML structure for better search engine visibility

## 🛠️ Technologies Used

- **React.js** - Frontend framework
- **Vite** - Build tool and development server
- **React Router** - Client-side routing
- **Lucide React** - Beautiful icon library
- **CSS3** - Modern styling with flexbox and grid
- **JavaScript ES6+** - Modern JavaScript features

## 🚀 Getting Started

### Prerequisites

Make sure you have Node.js installed on your machine (version 14 or higher).

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd shoes-brand-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

### Building for Production

To create a production build:

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## 📁 Project Structure

```
shoes-brand-website/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable components
│   │   ├── Header.jsx     # Navigation header
│   │   └── Footer.jsx     # Site footer
│   ├── pages/             # Page components
│   │   ├── Home.jsx       # Homepage
│   │   ├── Products.jsx   # Products listing
│   │   ├── About.jsx      # About page
│   │   └── Contact.jsx    # Contact page
│   ├── App.jsx            # Main app component
│   ├── App.css            # Global styles
│   └── main.jsx           # App entry point
├── package.json           # Dependencies and scripts
└── README.md             # Project documentation
```

## 🎨 Design Features

### Color Scheme
- **Primary Gradient**: Purple to blue gradient (#667eea to #764ba2)
- **Accent Color**: Gold (#ffd700) for highlights
- **Text**: Dark gray (#333) for headings, lighter gray (#666) for body text
- **Background**: Clean white with subtle gray sections

### Typography
- **Font Family**: Inter, system fonts fallback
- **Hierarchy**: Clear heading sizes and weights
- **Readability**: Optimal line height and spacing

### Layout
- **Grid System**: CSS Grid for complex layouts
- **Flexbox**: For component alignment and spacing
- **Responsive**: Mobile-first approach with breakpoints at 768px and 480px

## 📱 Pages Overview

### Homepage
- Hero section with call-to-action
- Features showcase
- Featured products grid
- Newsletter signup

### Products
- Product filtering by category
- Sorting options (name, price, rating)
- Grid/list view toggle
- Product cards with hover effects

### About
- Company story and mission
- Statistics and achievements
- Team member profiles
- Company values

### Contact
- Contact form with validation
- Contact information cards
- Store location map
- FAQ section

## 🔧 Customization

### Adding New Products
Edit the `products` array in `src/pages/Products.jsx`:

```javascript
const products = [
  {
    id: 1,
    name: "Product Name",
    price: 99.99,
    image: "image-url",
    rating: 4.5,
    category: "category",
    description: "Product description"
  },
  // Add more products...
];
```

### Modifying Colors
Update the CSS custom properties in `src/App.css`:

```css
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --accent-color: #ffd700;
  /* Add more variables... */
}
```

### Adding New Pages
1. Create a new component in `src/pages/`
2. Add the route in `src/App.jsx`
3. Update navigation in `src/components/Header.jsx`

## 📈 Performance Optimizations

- **Image Optimization**: Using Unsplash URLs with size parameters
- **Lazy Loading**: Components are loaded on demand
- **CSS Optimization**: Efficient selectors and minimal reflows
- **Bundle Splitting**: Vite automatically splits code for optimal loading

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help, please open an issue or contact the development team.

---

**SoleStyle** - Step into excellence with premium footwear ✨
