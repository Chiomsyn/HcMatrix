````markdown
# HCMatrix HR Platform

This project is a frontend implementation of the HCMatrix HR Platform based on the provided Figma design.

The application was built with performance, scalability, and maintainability in mind, following modern frontend best practices.

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- TanStack Query (React Query)
- Axios
- shadcn/ui
- Recharts (for data visualization)

## Installation & Setup

### Clone the Repository

```bash
git clone https://github.com/Chiomsyn/HcMatrix.git
cd hcmatrix-frontend
```
````

### Install Dependencies (Using pnpm)

```bash
pnpm install
```

If you don't have pnpm installed:

```bash
npm install -g pnpm
```

### Environment Variables

Create a `.env.local` file in the root:

```env
NEXT_PUBLIC_API_URL=https://your-api-url.com
```

### Run Development Server

```bash
pnpm dev
```

Visit:

```
http://localhost:3000
```

## Project Structure

```
src/
  app/
  _components/
  contexts/
  providers/
  lib/
```

## Architecture Decisions

- API logic separated inside `/lib/api`
- React Query handles all server-state management
- Components are modular and reusable
- Responsive layout built mobile-first using Tailwind
- Clean separation between UI and business logic

## API Integration

- Axios instance configured with interceptors
- Authentication token handling implemented
- React Query used for:
  - Data fetching
  - Caching
  - Loading states
  - Error handling
  - Automatic refetching

## Responsiveness

The application is fully responsive and optimized for:

- Mobile
- Tablet
- Desktop

Built using Tailwind's breakpoint system:

- `sm`
- `md`
- `lg`
- `xl`

## Deployment

The project is deployed on:

- Vercel

Live URL:

```
https://https://hc-matrix-pied.vercel.app/
```

## Key Considerations

- Clean, readable, and maintainable code
- Scalable folder structure
- Reusable UI components
- Consistent spacing & design system
- Performance-optimized rendering
- Type-safe API responses

## Author

Chioma Ezeamama
Frontend Developer

```

```
