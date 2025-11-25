# PollApp - Next.js Polling Application

A modern, full-featured polling application built with Next.js, TypeScript, Tailwind CSS, and Shadcn UI components.

## 🏗️ Project Structure

```
alx-polly/
├── app/                          # Next.js App Router
│   ├── auth/                     # Authentication routes
│   │   ├── login/               # User login page
│   │   └── register/            # User registration page
│   ├── polls/                   # Poll management routes
│   │   ├── page.tsx            # Polls dashboard
│   │   ├── create/             # Create new poll
│   │   ├── [id]/               # Individual poll view
│   │   │   ├── page.tsx        # Poll detail & voting
│   │   │   └── results/        # Poll results page
│   │   └── page.tsx            # Main polls page
│   ├── profile/                 # User profile management
│   │   └── page.tsx            # User profile page
│   ├── context/                 # React context providers
│   │   └── AuthContext.tsx     # Authentication context
│   ├── components/              # App-specific components
│   │   └── ProtectedRoute.tsx  # Route protection component
│   ├── globals.css              # Global styles
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Home page
├── components/                   # Reusable UI components
│   ├── ui/                      # Shadcn UI components
│   │   ├── badge.tsx           # Badge component
│   │   ├── button.tsx          # Button component
│   │   ├── card.tsx            # Card component
│   │   ├── dialog.tsx          # Dialog/modal component
│   │   ├── input.tsx           # Input component
│   │   ├── label.tsx           # Label component
│   │   ├── select.tsx          # Select component
│   │   ├── spinner.tsx         # Loading spinner
│   │   └── textarea.tsx        # Textarea component
│   └── navigation.tsx           # Navigation component
├── lib/                         # Utility libraries
│   └── supabase.ts             # Supabase client configuration
├── public/                      # Static assets
├── package.json                 # Dependencies and scripts
├── tsconfig.json                # TypeScript configuration
├── tailwind.config.js           # Tailwind CSS configuration
└── next.config.ts               # Next.js configuration
```

## ✨ Features

### 🔐 Authentication
- **User Registration & Login**: Secure authentication using Supabase
- **Protected Routes**: Automatic redirection for unauthenticated users
- **User Context**: Global authentication state management

### 📊 Poll Management
- **Create Polls**: Dynamic form with customizable options
- **Poll Dashboard**: Overview of all available polls
- **Individual Poll Views**: Detailed poll information and voting
- **Real-time Results**: Live voting results and statistics
- **Poll Status**: Active/Inactive poll management

### 👤 User Features
- **User Profiles**: Editable profile information
- **Personal Dashboard**: User's created polls and statistics
- **Voting History**: Track user participation

### 🎨 UI/UX
- **Modern Design**: Clean, responsive interface using Tailwind CSS
- **Shadcn Components**: Professional, accessible UI components
- **Dark Mode Support**: Built-in dark/light theme support
- **Responsive Layout**: Mobile-first responsive design
- **Interactive Elements**: Hover effects, transitions, and animations

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account (for authentication)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd alx-polly
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env.local` file with your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🛠️ Technology Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **UI Components**: Shadcn UI, Radix UI
- **Authentication**: Supabase Auth
- **Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React
- **State Management**: React Context + Hooks

## 📱 Available Routes

- `/` - Landing page
- `/auth/login` - User login
- `/auth/register` - User registration
- `/polls` - Polls dashboard
- `/polls/create` - Create new poll
- `/polls/[id]` - View individual poll
- `/polls/[id]/results` - Poll results
- `/profile` - User profile (protected)

## 🔧 Component Architecture

### Core Components
- **ProtectedRoute**: Wraps protected pages with authentication
- **Navigation**: Main navigation bar with user menu
- **AuthContext**: Global authentication state management

### UI Components
- **Badge**: Status indicators and labels
- **Button**: Interactive buttons with variants
- **Card**: Content containers with headers
- **Dialog**: Modal dialogs and overlays
- **Input**: Form input fields
- **Select**: Dropdown selection components
- **Spinner**: Loading indicators

## 🎯 Future Enhancements

- **Real-time Updates**: WebSocket integration for live results
- **Advanced Analytics**: Charts and detailed statistics
- **Poll Templates**: Pre-built poll templates
- **Social Sharing**: Share polls on social media
- **Email Notifications**: Poll reminders and updates
- **Mobile App**: React Native mobile application
- **API Integration**: RESTful API for external integrations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Shadcn UI](https://ui.shadcn.com/) for beautiful UI components
- [Supabase](https://supabase.com/) for backend services
- [Tailwind CSS](https://tailwindcss.com/) for utility-first CSS
- [Next.js](https://nextjs.org/) for the React framework
