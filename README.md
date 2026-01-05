# AyurGrade Web

A Next.js recruitment platform connecting candidates with opportunities and recruiters with talent.

## Features

- **Dual User Types**: Separate signup flows for Candidates and Recruiters
- **Authentication**: Complete auth system with JWT tokens
- **API Integration**: Connected to AyurGradeTech API
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Type Safety**: Built with TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd ayurgrade-web
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.local.example .env.local
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── components/        # Reusable UI components
├── contexts/          # React context providers
├── hooks/             # Custom React hooks
├── lib/
│   └── api/          # API client and services
├── pages/            # Next.js pages and routes
└── styles/           # Global styles
```

## Available Routes

- `/` - Home page
- `/signup` - Choose account type (Candidate/Recruiter)
- `/signup/candidate` - Candidate registration
- `/signup/recruiter` - Recruiter registration
- `/login` - User authentication

## User Types

### Candidates
- School Students
- College Students
- Freshers
- Professionals

### Recruiters
- Companies
- HR Managers
- Talent Acquisition

## API Endpoints

The application integrates with the AyurGradeTech API:

- `POST /api/auth/signup` - User registration
- `POST /api/auth/signin` - User login
- `POST /api/auth/signout` - User logout
- `POST /api/auth/refresh` - Token refresh
- `GET /api/auth/profile` - Get user profile
- `POST /api/auth/google` - Google OAuth (coming soon)

## Technology Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI
- **HTTP Client**: Axios
- **State Management**: React Context
- **Code Quality**: Biome

## Development

### Build for production:
```bash
npm run build
```

### Run linting:
```bash
npm run lint
```

### Format code:
```bash
npm run format
```

## Environment Variables

Create a `.env.local` file with:

```env
NEXT_PUBLIC_API_BASE_URL=https://ayurgradetech-api.onrender.com
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is proprietary and confidential.
