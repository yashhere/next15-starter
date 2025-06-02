# NextJS 15 Starter Template

A modern, production-ready starter template built with the latest technologies for rapid development of web applications.

## 🚀 Features

- **NextJS 15** - Latest React framework with App Router and Server Components
- **React 19** - Latest React with concurrent features and improved performance
- **TypeScript** - Full type safety throughout the application
- **Tailwind CSS** - Utility-first CSS framework with dark mode support
- **shadcn/ui** - Beautiful, accessible components built with Radix UI
- **Prisma ORM** - Type-safe database access with PostgreSQL
- **Bun** - Ultra-fast JavaScript runtime and package manager
- **ESLint & Prettier** - Code linting and formatting
- **Dark Mode** - Built-in theme switching capability

## 📦 Tech Stack

- **Frontend**: NextJS 15, React 19, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui, Radix UI
- **Database**: PostgreSQL with Prisma ORM
- **Runtime**: Bun
- **Styling**: Tailwind CSS with CSS variables for theming
- **Development**: ESLint, Prettier, TypeScript

## 🛠️ Getting Started

### Prerequisites

- [Bun](https://bun.sh/) installed on your machine
- [PostgreSQL](https://www.postgresql.org/) database (local or cloud)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd next15-starter
   ```

2. **Install dependencies**
   ```bash
   bun install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update the `.env` file with your database connection string:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/your_database_name"
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma client
   bun run db:generate
   
   # Run database migrations
   bun run db:migrate
   
   # Seed the database (optional)
   bun run db:seed
   ```

5. **Start the development server**
   ```bash
   bun run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Available Scripts

- `bun run dev` - Start development server
- `bun run build` - Build for production
- `bun run start` - Start production server
- `bun run lint` - Run ESLint
- `bun run type-check` - Run TypeScript type checking
- `bun run db:generate` - Generate Prisma client
- `bun run db:migrate` - Run database migrations
- `bun run db:studio` - Open Prisma Studio
- `bun run db:seed` - Seed the database
- `bun run db:reset` - Reset the database

## 🗂️ Project Structure

```
├── prisma/                 # Database schema and migrations
│   ├── schema.prisma      # Prisma schema definition
│   └── seed.ts           # Database seeding script
├── public/                # Static assets
├── src/
│   ├── app/              # Next.js 15 App Router
│   │   ├── globals.css   # Global styles
│   │   ├── layout.tsx    # Root layout
│   │   └── page.tsx      # Home page
│   ├── components/       # Reusable components
│   │   ├── ui/          # shadcn/ui components
│   │   └── theme-provider.tsx
│   ├── lib/             # Utility functions and configurations
│   │   ├── prisma.ts    # Prisma client setup
│   │   └── utils.ts     # Utility functions
│   └── types/           # TypeScript type definitions
├── .env.example         # Environment variables template
├── tailwind.config.ts   # Tailwind CSS configuration
├── tsconfig.json        # TypeScript configuration
└── eslint.config.mjs    # ESLint configuration
```

## 🎨 Customization

### Adding New Components

This project uses [shadcn/ui](https://ui.shadcn.com/) for components. To add new components:

```bash
bunx shadcn@latest add button
bunx shadcn@latest add card
bunx shadcn@latest add input
```

### Database Schema

Modify the Prisma schema in `prisma/schema.prisma`, then run:

```bash
bun run db:migrate
bun run db:generate
```

### Styling

- Global styles: `src/app/globals.css`
- Tailwind config: `tailwind.config.ts`
- Component styles: Use Tailwind classes
- Dark mode: Handled by `next-themes`

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/database_name"

# Optional: Add other environment variables as needed
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
```

### Database Setup

1. **PostgreSQL**: Ensure you have a PostgreSQL database running
2. **Prisma**: The schema is already configured for basic user management
3. **Migrations**: Run `bun run db:migrate` to apply schema changes

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy automatically on every push

### Other Platforms

This is a standard Next.js application and can be deployed to:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS
- Google Cloud Platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - The React framework
- [Tailwind CSS](https://tailwindcss.com/) - For styling
- [shadcn/ui](https://ui.shadcn.com/) - For UI components
- [Prisma](https://www.prisma.io/) - For database management
- [Bun](https://bun.sh/) - For the JavaScript runtime
