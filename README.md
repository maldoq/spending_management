# Spend.In - Business Expense Management Platform

A modern, responsive business expense management dashboard built with React, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Dashboard Interface**: Clean, intuitive design with real-time data visualization
- **Expense Tracking**: Comprehensive transaction history and categorization
- **Financial Analytics**: Interactive charts and spending statistics
- **Responsive Design**: Optimized for desktop and mobile devices
- **Type Safety**: Full TypeScript implementation for robust development
- **Component Library**: Built with Radix UI and shadcn/ui components

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS, CSS Variables
- **UI Components**: Radix UI, shadcn/ui
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Fonts**: Plus Jakarta Sans, Space Grotesk

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd spend-in-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:5173](http://localhost:5173)

## 🏗️ Project Structure

```
src/
├── components/           # Reusable UI components
│   └── ui/              # shadcn/ui components
├── screens/             # Main application screens
│   └── HeroSection/     # Landing page with dashboard
├── types/               # TypeScript type definitions
├── constants/           # Application constants
├── hooks/               # Custom React hooks
├── utils/               # Utility functions
└── lib/                 # Library configurations
```

## 🎨 Design System

### Colors
- **Primary**: Purple (#7c5cfc) - Main brand color
- **Secondary**: Gray scale for text and backgrounds
- **Success**: Green (#7fb519) - Positive indicators
- **Warning**: Orange (#dba32a) - Caution states
- **Error**: Red (#ff4423) - Error states

### Typography
- **Headings**: Plus Jakarta Sans (Bold)
- **Body**: Plus Jakarta Sans (Regular/Medium)
- **Brand**: Space Grotesk (Bold)

### Spacing
- Consistent 8px grid system
- Responsive breakpoints for mobile-first design

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## 🎯 Key Components

### Dashboard Features
- **Spending Statistics**: Interactive chart with monthly data
- **Balance Overview**: Current balance with quick actions
- **Transaction History**: Detailed transaction list with filtering
- **Category Breakdown**: Visual spending categorization
- **Navigation**: Intuitive sidebar with main menu and preferences

### UI Components
- Custom Avatar component with fallback
- Responsive Button variants
- Card layouts for content organization
- Input fields with proper styling
- Navigation menu with dropdown support

## 🔒 Security & Best Practices

- TypeScript for type safety
- Component isolation and reusability
- Consistent naming conventions
- Proper error handling
- Accessible UI components

## 🚀 Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your preferred hosting service:
   - Vercel
   - Netlify
   - AWS S3
   - GitHub Pages

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspiration from modern fintech applications
- Icons provided by Lucide React
- UI components built with Radix UI primitives
- Styling powered by Tailwind CSS

---

**Built with ❤️ by the Spend.In team**