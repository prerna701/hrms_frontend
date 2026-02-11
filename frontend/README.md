# HRMS Frontend

A modern, responsive Human Resource Management System built with React, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modular Layout System**: Reusable `AuthLayout` component with consistent background and right section across all auth pages
- **Dark Mode Support**: Seamless light/dark theme switching with localStorage persistence
- **Responsive Design**: Mobile-first approach with beautiful UI on all screen sizes
- **Form Validation**: Comprehensive client-side validation with error handling
- **Animated UI**: Smooth transitions, gradient overlays, and backdrop filters
- **Type-Safe**: Built with TypeScript for better developer experience
- **Modern Stack**: React 18, Vite, Tailwind CSS, React Router

## 📁 Project Structure

```
frontend/
├── src/
│   ├── layouts/
│   │   └── AuthLayout.tsx          # Reusable layout with bg image & right section
│   ├── pages/
│   │   ├── LoginPage.tsx           # Login form
│   │   ├── SignupPage.tsx          # Registration form with validation
│   │   └── ForgotPasswordPage.tsx  # Password reset form
│   ├── App.tsx                     # Main app with routing
│   ├── main.tsx                    # Entry point
│   └── index.css                   # Global styles
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── postcss.config.js
```

## 🎨 Layout Architecture

The `AuthLayout` component provides:
- **Fixed Background**: Same background image across all pages with blur effect
- **Animated Right Section**: Gradient overlays, backdrop filters, and floating shapes
- **Dynamic Left Section**: Changes based on the page (Login, Signup, etc.)
- **Dark Mode Toggle**: Persistent theme switching

### How to Use the Layout

```tsx
import AuthLayout from '../layouts/AuthLayout';

const YourPage = () => {
  return (
    <AuthLayout title="Your Title" subtitle="Your Subtitle">
      {/* Your form content here */}
    </AuthLayout>
  );
};
```

## 🛠️ Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## 🎯 Available Pages

- `/login` - User login page
- `/signup` - User registration page
- `/forgot-password` - Password reset page

## 🎨 Styling Features

- **Tailwind CSS**: Utility-first CSS framework
- **Dark Mode**: Class-based dark mode with smooth transitions
- **Custom Animations**: Gradient shifts, floating elements, fade-ins
- **Backdrop Filters**: Glassmorphism effects on the right section
- **Google Fonts**: Inter font family for modern typography

## 🔧 Configuration

### Tailwind Config
- Dark mode: `class` strategy
- Custom colors and animations
- Extended backdrop blur utilities

### TypeScript Config
- Strict mode enabled
- Path aliases configured (`@/`, `@components/`, `@pages/`, etc.)
- Modern ES2020 target

### Vite Config
- React plugin
- Path aliases matching TypeScript
- Dev server on port 3000

## 📦 Dependencies

### Core
- `react` - UI library
- `react-dom` - React DOM rendering
- `react-router-dom` - Client-side routing
- `lucide-react` - Icon library

### Dev Dependencies
- `vite` - Build tool
- `typescript` - Type checking
- `tailwindcss` - CSS framework
- `@vitejs/plugin-react` - Vite React plugin

## 🎨 Design Principles

1. **Consistency**: Same background and right section across all auth pages
2. **Modularity**: Reusable components and layouts
3. **Accessibility**: Proper labels, ARIA attributes, and keyboard navigation
4. **Performance**: Optimized animations and lazy loading
5. **User Experience**: Smooth transitions and helpful error messages

## 🌟 Key Components

### AuthLayout
- Manages dark mode state
- Provides consistent background with overlay
- Animated right section with gradient and backdrop filters
- Accepts children for dynamic left section content

### LoginPage
- Email and password inputs
- Remember me checkbox
- Social login buttons (Google, GitHub)
- Navigation to signup and forgot password

### SignupPage
- Full name, email, phone, department fields
- Password confirmation
- Terms and conditions checkbox
- Comprehensive form validation

### ForgotPasswordPage
- Email input for password reset
- Success state with confirmation message
- Back to login navigation

## 🚀 Future Enhancements

- [ ] Add dashboard layout
- [ ] Implement employee management pages
- [ ] Add leave management system
- [ ] Integrate with backend API
- [ ] Add unit tests
- [ ] Implement role-based access control

## 📝 License

This project is part of the HRMS system.

---

Built with ❤️ using React, TypeScript, and Tailwind CSS
