# Polify

A cross-platform application built with pnpm and Turborepo, featuring web, mobile, desktop, and API components.

## Architecture

This monorepo contains the following applications and packages:

### Applications

- `web`: Next.js web application
- `docs`: Next.js documentation site  
- `mobile`: React Native mobile app built with Expo
- `desktop`: Tauri desktop application with React/Vite frontend
- `api`: NestJS API server with Prisma ORM

### Shared Packages

- `@repo/ui`: Shared React component library
- `@repo/eslint-config`: ESLint configurations for different app types
- `@repo/typescript-config`: TypeScript configurations for different environments

## Development

### Prerequisites

- Node.js 18+
- pnpm 9.0.0+
- Rust (for desktop app)

### Quick Setup

**One-command setup** (recommended):

**macOS/Linux:**
```bash
git clone <your-repo-url>
cd Polify
./setup.sh
```

**Windows:**
```cmd
git clone <your-repo-url>
cd Polify
setup.bat
```

The setup script will:
- Check Node.js version (requires 18+)
- Install pnpm if not present
- Install all dependencies
- Run linting checks
- Display available commands

**Quick run** (after setup):
```bash
# macOS/Linux
./run.sh

# Windows
run.bat
```

### Manual Setup

If you prefer manual setup:

Install dependencies:

```bash
pnpm install
```

### Development Scripts

Start all applications in development mode:

```bash
pnpm dev
```

Start individual applications:

```bash
# Web app (http://localhost:3000)
pnpm dev:web

# Documentation (http://localhost:3001)  
pnpm dev:docs

# Mobile app (Expo DevTools)
pnpm dev:mobile

# Desktop app (Tauri)
pnpm dev:desktop

# API server (http://localhost:3000)
pnpm dev:api
```

### Building

Build all applications:

```bash
pnpm build
```

Build individual applications:

```bash
pnpm build:web
pnpm build:docs
pnpm build:mobile
pnpm build:desktop
pnpm build:api
```

### Code Quality

Run linting across all packages:

```bash
pnpm lint
```

Run type checking:

```bash
pnpm check-types
```

Format code:

```bash
pnpm format
```

## Project Structure

```
apps/
├── web/          # Next.js web application
├── docs/         # Next.js documentation
├── mobile/       # React Native mobile app (Expo)
├── desktop/      # Tauri desktop application
└── api/          # NestJS API server

packages/
├── ui/                    # Shared React components
├── eslint-config/         # Shared ESLint configurations
└── typescript-config/     # Shared TypeScript configurations
```

## Technologies

- **Monorepo**: Turborepo + pnpm workspaces
- **Web/Docs**: Next.js 15 + React 19
- **Mobile**: React Native + Expo
- **Desktop**: Tauri + React + Vite
- **API**: NestJS + Prisma + PostgreSQL
- **Styling**: Tailwind CSS + NativeWind (mobile)
- **Type Safety**: TypeScript across all packages
- **Code Quality**: ESLint + Prettier

