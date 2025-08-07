# Harel 2030 - SOX Management Dashboard

A comprehensive SOX (Sarbanes-Oxley) compliance management dashboard built with React, TypeScript, and Tailwind CSS. Features full bilingual support (English/Hebrew) with RTL layout capabilities.

## ✨ Features

- **Multi-language Support**: Full English and Hebrew translations with RTL layout
- **Modern Dashboard**: Clean, responsive design with multiple layout options
- **Control Management**: Track and manage IT General Controls and Business Controls
- **Testing Calendar**: Schedule and monitor compliance testing activities
- **Risk Assessment**: Comprehensive risk analysis and monitoring
- **Compliance Reporting**: Generate and download compliance reports
- **Real-time Monitoring**: Live dashboard with alerts and notifications

## 🚀 Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **Internationalization**: react-i18next
- **Build Tool**: Vite
- **UI Components**: Radix UI primitives

## 🌍 Internationalization

The application supports:
- **English (LTR)**: Default left-to-right layout
- **Hebrew (RTL)**: Right-to-left layout with proper text alignment
- **Dynamic Language Switching**: Switch languages via the navigation bar

## 📦 Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd sox-management-dashboard
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:5173](http://localhost:5173) in your browser

## 🔧 Available Scripts

- \`npm run dev\` - Start development server
- \`npm run build\` - Build for production
- \`npm run preview\` - Preview production build

## 📁 Project Structure

\`\`\`
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components
│   ├── EnhancedSidebar.tsx
│   ├── EnhancedNavigation.tsx
│   └── ...
├── locales/            # Translation files
│   ├── en.json        # English translations
│   └── he.json        # Hebrew translations
├── styles/            # Global styles
├── i18n.ts           # Internationalization config
└── main.tsx          # Application entry point
\`\`\`

## 🎨 Components

- **EnhancedSidebar**: Main navigation with controls overview
- **HeroPanel**: Key metrics and compliance charts
- **SummaryCards**: Quick overview cards
- **TestingCalendar**: Testing schedule management
- **EnhancedEntriesTable**: Control entries management
- **ResizableContent**: Flexible layout panels

## 🌐 Language Support

Switch between languages using the globe icon in the navigation bar:
- 🌐 **English**: Full LTR support
- 🌐 **עברית**: Complete RTL support with proper alignment

## 📄 License

This project is private and proprietary to Harel 2030.

## 👥 Contributors

- Built for Harel 2030 SOX compliance management