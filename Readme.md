# 🌟 Portfolio Website

A modern, responsive portfolio website built with cutting-edge web technologies. Features a stunning animated starfield background, smooth dark/light theme switching, and a fully responsive design that showcases projects, skills, and professional experience.

![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.18-38B2AC?logo=tailwind-css&logoColor=white)
![TypeScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)

## 👋 About Me

Hi! I'm **Subodh Kedare**, a Software Engineer with strong backend expertise and a product mindset. I specialize in building scalable web applications, high-reliability communication systems, and internal platforms using modern technologies like Node.js, React, and cloud services.

### What I Do

- 🔧 **Web Engineering** - Building scalable, production-grade web applications and backend systems with a focus on performance, reliability, and real-world usage at scale
- 🎨 **Product UI & Internal Tools** - Developing clean, intuitive internal dashboards and user-facing interfaces that enable teams to self-serve and improve operational efficiency
- 🚀 **Technical Ownership & Delivery** - Owning projects end-to-end from system design to production support, working in agile teams and collaborating with PMs, QAs, and stakeholders

This portfolio website showcases my work, skills, and projects. Feel free to explore and reach out if you'd like to connect!

## ✨ Features

- 🎨 **Modern UI/UX Design** - Clean, professional interface with smooth animations and transitions
- 🌙 **Dark/Light Theme Toggle** - Seamless theme switching with persistent user preference
- ⭐ **Animated Starfield Background** - Dynamic starfield with meteor animations that adapt to screen size
- 📱 **Fully Responsive** - Optimized for all devices (mobile, tablet, desktop)
- 🚀 **Fast Performance** - Built with Vite for lightning-fast development and optimized production builds
- 🎭 **Smooth Animations** - Fade-in animations, hover effects, and interactive elements
- 🧭 **Smooth Navigation** - Single-page application with smooth scroll navigation
- 🎯 **Component-Based Architecture** - Modular, reusable React components
- ♿ **Accessible** - Built with accessibility best practices

## 🛠️ Tech Stack

### Core Technologies
- **React 19.2.0** - Latest React with modern hooks and features
- **Vite 7.2.4** - Next-generation frontend build tool for blazing-fast development
- **React Router DOM 7.11.0** - Client-side routing for seamless navigation

### Styling & UI
- **Tailwind CSS 4.1.18** - Utility-first CSS framework with custom theme configuration
- **Radix UI** - Accessible component primitives for toast notifications
- **Lucide React** - Beautiful, customizable icon library
- **CSS Custom Properties** - Dynamic theming with HSL color system

### Development Tools
- **ESLint** - Code linting with React-specific rules
- **PostCSS** - CSS processing and optimization
- **Path Aliases** - Clean imports with `@/` alias configuration

## 📁 Project Structure

```
porfolio-website/
├── public/
│   └── projects/          # Project showcase images
├── src/
│   ├── components/        # Reusable React components
│   │   ├── AboutSection.jsx
│   │   ├── ContactSection.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroSection.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectSection.jsx
│   │   ├── SkillSection.jsx
│   │   ├── StarBackground.jsx
│   │   └── ThemeToggle.jsx
│   ├── hooks/            # Custom React hooks
│   │   └── use-toast.jsx
│   ├── lib/              # Utility functions
│   │   └── utils.js
│   ├── Pages/            # Page components
│   │   ├── Home.jsx
│   │   └── NotFound.jsx
│   ├── App.jsx           # Main app component with routing
│   ├── main.jsx          # Application entry point
│   └── index.css         # Global styles and Tailwind configuration
├── vite.config.js        # Vite configuration
├── package.json          # Dependencies and scripts
└── README.md            # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/porfolio-website.git
   cd porfolio-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

### Build for Production

```bash
npm run build
```

The optimized production build will be generated in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Key Features Explained

### Theme System
- **Persistent Theme**: User's theme preference is saved in localStorage
- **Smooth Transitions**: CSS transitions for seamless theme switching
- **HSL Color System**: Modern color system with CSS custom properties for easy customization

### Starfield Animation
- **Dynamic Generation**: Stars and meteors are generated based on viewport size
- **Performance Optimized**: Uses CSS animations for smooth 60fps performance
- **Responsive**: Adapts to window resizing automatically

### Component Architecture
- **Modular Design**: Each section is a self-contained component
- **Reusable Utilities**: Shared utilities for className merging and styling
- **Type Safety**: Ready for TypeScript migration

## 📦 Available Scripts

- `npm run dev` - Start development server with hot module replacement
- `npm run build` - Build for production with optimizations
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint to check code quality

## 🎯 Sections

1. **Hero Section** - Eye-catching introduction with animated text
2. **About Section** - Professional background and experience
3. **Skills Section** - Technical skills and expertise
4. **Projects Section** - Showcase of featured projects with links
5. **Contact Section** - Get in touch form and social links
6. **Footer** - Additional links and information

## 🔧 Configuration

### Vite Configuration
- React plugin for JSX transformation
- Tailwind CSS plugin integration
- Path alias `@/` pointing to `src/` directory

### Tailwind CSS
- Custom theme with dark/light mode support
- Custom animations (fade-in, float, pulse, meteor)
- Utility classes for common patterns (cosmic-button, card-hover, etc.)

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Subodh Kedare**

Software Engineer passionate about building scalable systems and creating impactful web experiences. Experienced in full-stack development with expertise in React, Node.js, and cloud technologies.

- 🌐 **Portfolio**: [Live Demo](https://subodhkedare.netlify.app/)
- 💻 **GitHub**: [@subodhskedare](https://github.com/subodhskedare)
- 📧 **Connect**: Feel free to reach out through the contact section on my portfolio!

### Why This Project?

This portfolio website was built to showcase my skills, projects, and professional journey. It represents my commitment to modern web development practices, clean code architecture, and creating beautiful, performant user experiences. Every component was crafted with attention to detail, from the animated starfield background to the responsive design that works seamlessly across all devices.

## 🙏 Acknowledgments

- Built with [Vite](https://vitejs.dev/) for amazing developer experience
- Styled with [Tailwind CSS](https://tailwindcss.com/) for rapid UI development
- Icons from [Lucide](https://lucide.dev/)
- UI components from [Radix UI](https://www.radix-ui.com/)

---

⭐ **Star this repo if you find it helpful!**
