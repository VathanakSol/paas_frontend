# Frontend - Subscription Management Platform

A modern subscription and team management platform built with Next.js 15, featuring user authentication, subscription plans, team management, and dashboard functionality.

## Features

- **Authentication System** - Secure user login and registration
- **Dashboard** - Comprehensive user dashboard with analytics
- **Subscription Management** - Handle subscription plans and billing
- **Team Management** - Create and manage teams with role-based access
- **User Management** - Admin tools for user administration
- **Invoice System** - Generate and manage invoices
- **Responsive Design** - Mobile-first approach with TailwindCSS and DaisyUI

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS 4 + DaisyUI 5
- **State Management**: Redux Toolkit
- **Icons**: Heroicons
- **Runtime**: React 19

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Dashboard pages
│   ├── management/        # Management interface
│   ├── plans/             # Subscription plans
│   └── subscription/      # Subscription management
├── components/            # Reusable React components
│   ├── auth/             # Authentication components
│   ├── dashboard/        # Dashboard components
│   ├── ui/               # UI components
│   └── ...               # Feature-specific components
├── lib/                  # Utility libraries
│   ├── api/              # API utilities
│   ├── hooks/            # Custom React hooks
│   ├── store/            # Redux store configuration
│   ├── types/            # TypeScript type definitions
│   └── utils/            # Helper utilities
└── public/               # Static assets
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Set up environment variables:

```bash
cp .env.example .env
```

Edit `.env` and configure:
```env
NEXT_PUBLIC_API_URL=your_api_url_here
```

### Development

Start the development server:

```bash
# Standard development server
npm run dev

# With Turbopack (faster)
npm run dev-fast

# Legacy mode (without Turbopack)
npm run dev-legacy
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

### Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run dev-fast` - Start development server with Turbopack on port 3000
- `npm run dev-legacy` - Start development server without Turbopack
- `npm run build` - Build for production with Turbopack
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test-api` - Test API endpoints

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | Yes |

## Development Guidelines

### Code Style
- TypeScript for type safety
- ESLint for code quality
- Component-based architecture
- Custom hooks for reusable logic

### State Management
- Redux Toolkit for global state
- Local state for component-specific data
- Custom hooks for complex state logic

### Styling
- TailwindCSS for utility-first styling
- DaisyUI for pre-built components
- Responsive design principles
- Dark/light theme support

## Deployment

### Vercel (Recommended)
The easiest way to deploy is using the [Vercel Platform](https://vercel.com/new):

1. Connect your repository
2. Configure environment variables
3. Deploy automatically on push

### Other Platforms
Build the application:

```bash
npm run build
npm run start
```

## API Integration

The application expects a backend API. Configure the API URL in your environment variables and ensure the following endpoints are available:

- Authentication endpoints
- User management
- Subscription management
- Team management
- Invoice generation

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is private and proprietary.

## Support

For support and questions, please contact the development team.
