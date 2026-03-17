# GymWorks Frontend

The modern frontend for the GymWorks management system, built with Next.js, React, and Tailwind CSS.

## 🚀 Resources

- **Project Tracking:** [Jira Workspace](https://jira.marcospaulo.dev.br)
- **Documentation:** [Technical Docs](https://docs.marcospaulo.dev.br)

## 🛠 Tech Stack

- **Framework:** [Next.js 16 (App Router)](https://nextjs.org/)
- **Library:** [React 19](https://react.dev/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **Package Manager:** [pnpm](https://pnpm.io/)

## 📦 Getting Started

### Prerequisites

- Node.js (Latest LTS recommended)
- pnpm installed (`npm install -g pnpm`)

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd gymworks-frontend
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Start the development server:
   ```bash
   pnpm dev
   ```

The application will be available at `http://localhost:3000`.

## 📂 Project Structure

```text
src/
├── app/          # Next.js App Router (pages, layouts, globals.css)
├── components/   # Reusable UI components (to be created)
├── hooks/        # Custom React hooks (to be created)
├── lib/          # Utility functions and configurations (to be created)
└── public/       # Static assets (images, icons)
```

## 📜 Available Scripts

- `pnpm dev`: Runs the app in development mode.
- `pnpm build`: Builds the app for production.
- `pnpm start`: Starts the production server.
- `pnpm lint`: Runs ESLint to check for code quality issues.

## 🎫 Workflow & Tickets

When working on a new feature or bug fix:

1. Ensure there is a corresponding ticket in [Jira](https://jira.marcospaulo.dev.br).
2. Reference the ticket ID (e.g., `GW-123`) in your branch names and commit messages.
3. Consult the [Documentation](https://docs.marcospaulo.dev.br) for architectural guidelines and design systems.

---

Built with ❤️ by the GymWorks Team.
