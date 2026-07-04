# Bozorak Frontend - Authentication Module

A modern, production-ready authentication module for the Bozorak marketplace built with Next.js 15+, TypeScript, Tailwind CSS, and shadcn/ui.

## Features

- **Multi-language Support**: English, Russian, and Tajik with next-intl
- **Dark/Light Mode**: Theme persistence with next-themes
- **Authentication Flow**:
  - User Registration with validation
  - Email Verification with OTP
  - Login with JWT tokens
  - Forgot Password
  - Reset Password
  - Profile Management
- **Premium UI**: Modern design inspired by Linear, Stripe, Shopify, and Vercel
- **Form Validation**: Client-side validation with react-hook-form and zod
- **State Management**: Zustand for auth, user, theme, and language state
- **Toast Notifications**: User feedback with sonner
- **Responsive Design**: Mobile-first approach

## Tech Stack

- **Framework**: Next.js 15+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui (Radix UI primitives)
- **Forms**: react-hook-form + zod
- **State**: Zustand
- **Internationalization**: next-intl
- **Theme**: next-themes
- **Icons**: lucide-react
- **HTTP Client**: Native fetch with custom API client

## Project Structure

```
src/
├── app/
│   └── [locale]/
│       ├── layout.tsx          # Root layout with providers
│       ├── page.tsx            # Home page
│       ├── register/page.tsx   # Registration page
│       ├── verify-email/page.tsx # Email verification page
│       ├── login/page.tsx      # Login page
│       ├── forgot-password/page.tsx # Forgot password page
│       ├── reset-password/page.tsx  # Reset password page
│       └── profile/page.tsx    # Profile page
├── components/
│   ├── auth/                   # Auth-specific components
│   ├── providers/              # Context providers
│   ├── theme-switcher.tsx      # Theme toggle component
│   ├── language-switcher.tsx   # Language switcher component
│   └── ui/                     # shadcn/ui components
├── hooks/                      # Custom React hooks
├── lib/                        # Utility functions
├── messages/                   # Translation files (en, ru, tj)
├── services/                   # API service layer
│   ├── api.ts                  # Base API client
│   └── authService.ts          # Authentication service
├── store/                      # Zustand stores
│   ├── authStore.ts            # Authentication state
│   ├── userStore.ts            # User state
│   ├── themeStore.ts           # Theme state
│   └── languageStore.ts        # Language state
├── i18n.ts                     # i18n configuration
├── middleware.ts               # Next.js middleware for i18n
└── app/globals.css             # Global styles
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## API Integration

The frontend is configured to work with the provided backend API endpoints:

- `POST /accounts/register/` - Register new user
- `POST /accounts/login/` - Login user
- `POST /accounts/logout/` - Logout user
- `POST /accounts/verify-email/` - Verify email with OTP
- `POST /accounts/forgot-password/` - Request password reset
- `POST /accounts/forgot-password/confirm/` - Reset password
- `GET /accounts/profile/` - Get user profile
- `PATCH /accounts/profile/` - Update user profile
- `POST /accounts/change-password/` - Change password

## Authentication Flow

1. **Registration**: User fills registration form → Backend creates account → OTP sent to email
2. **Email Verification**: User enters OTP → Backend verifies → User can login
3. **Login**: User enters credentials → Backend returns JWT tokens → Tokens stored in Zustand
4. **Profile**: User can view and update profile information
5. **Password Reset**: User requests reset → OTP sent → User resets password

## State Management

### Auth Store
```typescript
const { accessToken, refreshToken, isAuthenticated, setTokens, clearTokens } = useAuthStore()
```

### User Store
```typescript
const { user, isLoading, setUser, clearUser, updateUser } = useUserStore()
```

### Theme Store
```typescript
const { theme, setTheme } = useThemeStore()
```

### Language Store
```typescript
const { language, setLanguage } = useLanguageStore()
```

## Translations

Translation files are located in `src/messages/`:
- `en.json` - English
- `ru.json` - Russian
- `tj.json` - Tajik

To add new translations:
1. Update the respective JSON file
2. Use the `useTranslations` hook in components:
```typescript
const t = useTranslations('auth.register')
```

## Styling

The project uses Tailwind CSS with custom theme variables defined in `src/app/globals.css`. The design system includes:

- Custom color palette for light/dark modes
- Consistent spacing and typography
- Gradient backgrounds
- Modern card designs
- Smooth animations and transitions

## Components

All UI components are built with shadcn/ui and located in `src/components/ui/`:
- Button
- Input
- Card
- Label
- Select
- Checkbox
- Toast
- And more...

## Form Validation

Forms use react-hook-form with zod schemas for validation:
```typescript
const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
})
```

## Build for Production

```bash
npm run build
npm start
```

## Linting

```bash
npm run lint
```

## Notes

- The frontend expects the backend to run on `http://127.0.0.1:8000` by default
- JWT tokens are stored in Zustand with persistence
- CSRF tokens are handled automatically by the API client
- All API calls include proper error handling with toast notifications
- The design is responsive and works on all screen sizes

## Future Enhancements

- Add loading skeletons for better UX
- Implement error boundaries
- Add unit and integration tests
- Implement rate limiting on API calls
- Add social login options
- Implement 2FA
- Add email change functionality
- Implement account deletion
