# HealthCare Pro - Patient Management System

A professional healthcare management system built with React, TypeScript, Redux, and Firebase. Manage patients, track appointments, and view analytics with a beautiful, responsive interface.

## Tech Stack

- **Frontend**: React 19, TypeScript, Next.js 16
- **State Management**: Redux Toolkit
- **Authentication & Database**: Firebase
- **UI Components**: shadcn/ui, Tailwind CSS
- **Charts**: Recharts
- **Form Handling**: React Hook Form
- **Notifications**: React Hot Toast

## Features

### Authentication
- User registration and login with Firebase
- Secure session management
- Protected routes for authenticated users

### Dashboard
- Real-time metrics display (total patients, active patients, appointments, revenue)
- Overview cards with healthcare icons
- Quick navigation to key features

### Patient Management
- Add, edit, and delete patient records
- Store comprehensive patient information (name, email, phone, DOB, medical history)
- Mark patients as active or inactive
- Search and filter patients

### Multiple View Modes
- Grid view for visual patient browsing
- List view for detailed tabular data
- Toggle between views with a single click

### Analytics
- 30-day analytics dashboard
- Appointment trends visualization
- New patients tracking
- Revenue analytics
- Multiple chart types (line, bar, combined)
- Summary metrics at a glance

### UI/UX
- Responsive design (mobile, tablet, desktop)
- Collapsible sidebar navigation
- Toast notifications for user feedback
- Clean, professional color scheme
- Smooth transitions and animations

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Firebase
Create a `.env.local` file in the root directory and add your Firebase credentials:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                          # Next.js app directory
│   ├── auth/                    # Authentication pages
│   │   ├── login/
│   │   └── register/
│   ├── dashboard/               # Dashboard pages
│   │   ├── page.tsx            # Main dashboard
│   │   ├── patients/           # Patient management
│   │   └── analytics/          # Analytics page
│   └── page.tsx                # Home redirect page
├── features/
│   ├── auth/                    # Auth components
│   │   └── components/
│   ├── dashboard/              # Dashboard components
│   │   └── components/
│   ├── patients/               # Patient management components
│   │   └── components/
│   └── analytics/              # Analytics components
├── lib/
│   ├── redux/                  # Redux store & slices
│   │   ├── slices/
│   │   └── store.ts
│   ├── services/               # API & business logic
│   │   ├── authService.ts
│   │   ├── patientsService.ts
│   │   ├── notificationService.ts
│   │   └── firebase.ts
│   ├── hooks/                  # Custom hooks
│   │   └── useRedux.ts
│   └── types/                  # TypeScript types
├── components/
│   ├── ui/                     # shadcn/ui components
│   ├── Providers.tsx           # Redux & other providers
│   └── ProtectedRoute.tsx      # Route protection wrapper
└── globals.css                 # Global styles
```

## Redux State Management

The app uses Redux Toolkit for predictable state management:

### Slices
- **authSlice**: User authentication state
- **patientsSlice**: Patient data and filters
- **analyticsSlice**: Analytics data and metrics
- **uiSlice**: UI state (sidebar, view mode, notifications)

## Key Services

### authService
- `register()` - Create new user account
- `login()` - Sign in with email and password
- `logout()` - Sign out user
- `getCurrentUser()` - Get current authenticated user
- `onAuthStateChanged()` - Listen to auth changes

### patientsService
- `getPatients()` - Fetch all patients for user
- `addPatient()` - Create new patient record
- `updatePatient()` - Update existing patient
- `deletePatient()` - Delete patient record
- `searchPatients()` - Search patients by name or email

### notificationService
- `success()` - Show success toast
- `error()` - Show error toast
- `info()` - Show info toast
- `loading()` - Show loading indicator
- `dismiss()` - Dismiss a toast

## User Flows

### 1. Registration & Login
Users create an account or log in with email/password, which authenticates them with Firebase.

### 2. Dashboard Access
After authentication, users are redirected to the dashboard where they can see key metrics.

### 3. Patient Management
Users can:
- Add new patients with comprehensive details
- View all patients in grid or list format
- Search and filter patients
- Edit patient information
- Delete patient records

### 4. Analytics
Users can view:
- 30-day appointment trends
- New patient registrations
- Revenue analytics
- Summary metrics

## Security Features

- Firebase Authentication for secure login
- Protected routes that redirect unauthenticated users to login
- Row-level security (RLS) in Firestore for patient data
- Password validation and error handling
- Secure session management

## Future Enhancements

- Appointment scheduling system
- Email notifications
- Patient appointment history
- Medical records storage
- Doctor/staff management
- Prescription tracking
- Insurance information
- Custom date range analytics
- Export reports to PDF
- Multi-language support
- Dark mode

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is private and confidential.

## Support

For issues or questions, please contact the development team.

