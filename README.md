# Job Portal

One integrated app built from three source repositories:

1. **[design5](https://github.com/shravyashetty04/design5)** — Job Portal: browse jobs, save favorites, track applications, digest, proof
2. **[readiness-booster](https://github.com/shravyashetty04/readiness-booster)** — Readiness: analyze job descriptions, get preparation plans, practice, assessments, history
3. **[Ai_Resume](https://github.com/shravyashetty04/Ai_Resume)** — AI Resume Builder: build resumes with templates, ATS score, preview, export

Single navigation: **Jobs** | **Readiness** | **Resume** across the whole app.

## 🚀 Features

### Job Portal (design5)
- Browse and search job listings
- Save favorite jobs
- Track application status
- Job digest and recommendations
- Application proof tracking

### Readiness Booster
- Job description analysis
- Skill extraction and categorization
- Interview round predictions
- 7-day personalized preparation plan
- Practice problems and assessments
- Resource library
- History tracking

### AI Resume Builder (Ai_Resume)
- Multiple resume templates (Classic, Modern, Minimal)
- Real-time preview and live editing
- ATS score and improvement tips
- Color customization and template picker
- Builder, Preview, and Proof pages
- Export and proof submission flow

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **UI Components**: shadcn/ui (Radix UI)
- **Styling**: Tailwind CSS
- **State Management**: React Query (TanStack Query)
- **Forms**: React Hook Form with Zod validation
- **Icons**: Lucide React

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Job_Portal
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:8080`

## 📁 Project Structure

```
src/
├── components/          # Shared UI components (shadcn/ui)
│   ├── ui/             # Reusable UI components
│   ├── layout/          # Layout components (AppShell)
│   └── jobs/            # Job-specific components
├── pages/               # Job Portal pages
│   ├── Index.tsx        # Job listings
│   ├── Dashboard.tsx    # User dashboard
│   ├── Saved.tsx        # Saved jobs
│   └── ...
├── readiness/           # Readiness Booster module
│   ├── pages/           # Readiness pages
│   ├── layouts/        # Readiness layouts
│   └── lib/            # Readiness utilities
├── hooks/              # Shared React hooks
├── lib/                # Shared utilities
└── App.tsx             # Main app with routing
```

## 🗺️ Routes

### Job Portal Routes
- `/` - Job listings (homepage)
- `/jobs` - Job listings
- `/jobs/dashboard` - User dashboard
- `/jobs/saved` - Saved jobs
- `/jobs/digest` - Job digest
- `/jobs/settings` - Settings
- `/jobs/proof` - Application proof

### Readiness Booster Routes
- `/readiness` - Landing page
- `/readiness/dashboard` - Main dashboard
- `/readiness/dashboard/practice` - Practice problems
- `/readiness/dashboard/assessments` - Assessments
- `/readiness/dashboard/resources` - Resources
- `/readiness/dashboard/profile` - Profile
- `/readiness/results` - Analysis results
- `/readiness/history` - History
- `/readiness/proof` - Proof page

### AI Resume Builder Routes
- `/resume` - Resume home / Start building
- `/resume/builder` - Resume builder
- `/resume/preview` - Resume preview
- `/resume/proof` - Proof page

## 🧪 Testing

Run tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

## 🏗️ Building for Production

Build the project:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode

## 🔧 Configuration

- `vite.config.ts` - Vite configuration
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.ts` - Tailwind CSS configuration
- `components.json` - shadcn/ui configuration
- `eslint.config.js` - ESLint configuration

## 📄 License

This project is private and proprietary.

## 👥 Contributing

This is a unified project combining three separate repositories. When making changes:

1. Ensure changes don't break other modules (Jobs, Readiness, Resume)
2. Update routes if adding new pages
3. Follow the existing code structure and patterns

## 🙏 Source repositories

This project integrates three applications into one:
- [design5](https://github.com/shravyashetty04/design5) — Job Portal
- [readiness-booster](https://github.com/shravyashetty04/readiness-booster) — Readiness Booster
- [Ai_Resume](https://github.com/shravyashetty04/Ai_Resume) — AI Resume Builder
