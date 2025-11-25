# PollApp - Next.js Polling Application

A modern, responsive polling application built with Next.js 15, TypeScript, and Tailwind CSS. Create polls, participate in voting, and manage your polling experience with a beautiful UI powered by Shadcn components.

## Features

- **User Authentication**: Secure login and registration system
- **Poll Creation**: Create custom polls with multiple options
- **Poll Dashboard**: View and manage all polls in one place
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Built with Shadcn UI components and Tailwind CSS
- **TypeScript**: Full type safety throughout the application

## Project Structure

```
alx-polly/
├── app/                          # Next.js app directory
│   ├── auth/                     # Authentication pages
│   │   ├── login/               # User login page
│   │   └── register/            # User registration page
│   ├── polls/                   # Poll-related pages
│   │   ├── page.tsx            # Polls dashboard
│   │   └── create/             # Create new poll page
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout with navigation
│   └── page.tsx                # Root page (redirects to /polls)
├── components/                  # Reusable UI components
│   ├── ui/                     # Shadcn UI components
│   │   ├── button.tsx         # Button component
│   │   ├── card.tsx           # Card component
│   │   ├── input.tsx          # Input component
│   │   ├── label.tsx          # Label component
│   │   └── textarea.tsx       # Textarea component
│   └── navigation.tsx         # Main navigation component
├── lib/                        # Utility functions
│   └── utils.ts               # Class name utilities
├── public/                     # Static assets
├── package.json               # Dependencies and scripts
└── README.md                  # Project documentation
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Dumbuya1475/alx-polly
cd alx-polly
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI
- **Icons**: Lucide React
- **State Management**: React hooks (ready for expansion)

## Key Components

### Authentication System
- Login and registration forms
- Password visibility toggle
- Form validation ready
- Responsive design for all devices

### Poll Management
- **Dashboard**: View all polls with statistics
- **Create Poll**: Form with dynamic option management
- **Poll Options**: Add/remove poll options dynamically
- **Settings**: Configure poll visibility and voting limits

### Navigation
- Responsive navigation bar
- Authentication state management
- Easy access to key features

## Future Enhancements

- [ ] Real-time voting updates
- [ ] User profile management
- [ ] Poll sharing and embedding
- [ ] Advanced analytics and charts
- [ ] Email notifications
- [ ] API integration for backend services
- [ ] Database integration
- [ ] User roles and permissions

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository.
