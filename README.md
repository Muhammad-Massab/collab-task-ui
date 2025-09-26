# Task Collaboration Frontend

A modern React/Next.js frontend application for task management and collaboration, built with TypeScript, Tailwind CSS, and React Query.

## Features

### 🔐 Authentication & Authorization
- JWT-based authentication
- Login and registration forms with validation
- Protected routes
- Persistent authentication state

### 📋 Task Management
- Create, read, update, and delete tasks
- Task assignment to users
- Task status tracking (Todo, In Progress, Done)
- Priority levels (Low, Medium, High)
- Due date management
- Overdue task indicators

### 🎨 Modern UI/UX
- Responsive design for all screen sizes
- Clean and intuitive interface
- Loading states and error handling
- Form validation with real-time feedback
- Modal dialogs for task creation/editing

### 🚀 Performance & State Management
- React Query for efficient data fetching and caching
- Context API for global auth state
- Optimistic updates for better UX
- Background refetching and cache invalidation

### 🧪 Testing
- Comprehensive unit tests with Jest and React Testing Library
- Component testing
- Hook testing
- Utility function testing
- Mock implementations for external dependencies

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Query + Context API
- **Form Handling**: React Hook Form with Zod validation
- **HTTP Client**: Axios with interceptors
- **Testing**: Jest + React Testing Library
- **Icons**: Lucide React
- **UI Components**: Custom components with Radix UI patterns

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Running backend API (see collab-task-api)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp .env.local.example .env.local
   ```

4. Update environment variables:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3000/api
   ```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3001`.

### Testing

Run tests:
```bash
# Run tests once
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Main dashboard
│   └── layout.tsx         # Root layout with providers
├── components/            # React components
│   ├── auth/             # Auth-related components
│   ├── layout/           # Layout components
│   ├── tasks/            # Task management components
│   └── ui/               # Reusable UI components
├── contexts/             # React contexts
├── hooks/                # Custom React hooks
├── lib/                  # Utilities and configurations
│   ├── api/             # API client and endpoints
│   ├── react-query.ts   # React Query configuration
│   └── utils.ts         # Utility functions
└── types/               # TypeScript type definitions
```

## API Integration

The frontend integrates with the NestJS backend API with the following endpoints:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Tasks
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/my-tasks` - Get assigned tasks
- `GET /api/tasks/created-tasks` - Get created tasks
- `POST /api/tasks` - Create new task
- `PATCH /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

### Users
- `GET /api/users` - Get all users
- `GET /api/users/profile` - Get user profile

## Key Features Implementation

### Authentication Flow
1. User submits login/register form
2. API call with credentials
3. Store JWT token and user data in localStorage
4. Set up axios interceptor for authenticated requests
5. Redirect to dashboard on success

### Task Management
1. Fetch tasks using React Query
2. Display in responsive grid layout
3. Real-time filtering and search
4. Modal forms for create/edit operations
5. Optimistic updates for better UX

### Responsive Design
- Mobile-first approach
- Flexible grid layouts
- Adaptive navigation
- Touch-friendly interactions
- Optimized for various screen sizes

### Error Handling
- Form validation with Zod schemas
- API error responses
- Network error handling
- User-friendly error messages
- Retry mechanisms with React Query

## Testing Strategy

### Component Tests
- Render testing
- User interaction simulation
- Props and state verification
- Event handling validation

### Hook Tests
- Custom hook behavior
- State management
- Side effects
- Error scenarios

### Integration Tests
- API integration
- Authentication flow
- Task management operations
- Navigation and routing

## Performance Optimizations

- React Query caching strategies
- Optimistic updates
- Background refetching
- Stale-while-revalidate patterns
- Component memoization where needed
- Efficient re-renders with proper dependencies

## Contributing

1. Follow TypeScript best practices
2. Write tests for new features
3. Use consistent naming conventions
4. Follow the existing component patterns
5. Update documentation as needed

## Environment Variables

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## License

This project is part of the Task Collaboration system.