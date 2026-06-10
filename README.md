# Personal Portfolio

A modern, animated personal portfolio website built with React, Vite, and Tailwind CSS featuring smooth SVG animations and Framer Motion effects.

## Features

- ✨ **SVG Animations** - Custom animated SVG graphics with Framer Motion
- 🎨 **Modern Design** - Gradient backgrounds and smooth transitions
- 📱 **Responsive** - Mobile-first design that works on all devices
- ⚡ **Fast** - Built with Vite for optimal performance
- 🎯 **Smooth Animations** - Page scroll animations and interactive elements
- 🎨 **Tailwind CSS** - Utility-first CSS for rapid styling

## Sections

- **Hero** - Eye-catching landing section with animated SVG
- **About** - Personal introduction and expertise
- **Projects** - Showcase of featured work with hover effects
- **Skills** - Technical skills organized by category
- **Contact** - Contact form and social links

## Tech Stack

- **React 18** - UI library
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for smooth motion effects
- **SVG** - Scalable vector graphics for animations

## Getting Started

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The portfolio will open in your browser at `http://localhost:3000`.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   └── Contact.jsx
│   ├── animations/
│   │   └── svgAnimations.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Customization

### Update Your Information

Edit each component to add your personal information:

- **Hero.jsx** - Update the headline and description
- **About.jsx** - Add your bio and expertise
- **Projects.jsx** - Replace with your actual projects
- **Skills.jsx** - List your technical skills
- **Contact.jsx** - Update your email and social links

### Add More SVG Animations

Use the utilities in `src/animations/svgAnimations.jsx` to create custom animated SVGs. The `FloatingShape` component creates a floating animation, and `AnimatedSVG` provides entry animations.

### Customize Colors

Edit `tailwind.config.js` to customize the color scheme to match your brand.

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import repository on Vercel
3. Deploy automatically

### Netlify

1. Push your code to GitHub
2. Connect repository on Netlify
3. Set build command: `npm run build`
4. Set publish directory: `dist`

### GitHub Pages

```bash
npm run build
# Deploy the dist folder to GitHub Pages
```

## Performance Tips

- Keep SVG animations simple for better performance
- Use `whileInView` to animate elements only when visible
- Optimize images before adding to portfolio
- Test on mobile devices regularly

## Customizing Animations

The portfolio uses **Framer Motion** for animations. Common animation patterns:

```jsx
// Fade and slide animation
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
  Content
</motion.div>

// Hover scale effect
<motion.div
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
>
  Interactive element
</motion.div>

// Staggered animations
<motion.div
  variants={containerVariants}
  initial="hidden"
  animate="visible"
>
  {items.map((item) => (
    <motion.div key={item.id} variants={itemVariants}>
      {item.content}
    </motion.div>
  ))}
</motion.div>
```

## Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [SVG Animations](https://developer.mozilla.org/en-US/docs/Web/SVG)

## License

MIT License - feel free to use this project as a template for your own portfolio!

## Support

For issues or questions, feel free to open an issue on GitHub.
