import { Button } from '@/components/ui/button'
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export default function Home() {
  return (
    <main className='container mx-auto px-4 py-8'>
      <div className='flex min-h-screen flex-col items-center justify-center'>
        {/* Hero Section */}
        <div className='mb-12 space-y-6 text-center'>
          <h1 className='text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl dark:text-gray-100'>
            NextJS 15 Starter
          </h1>
          <p className='max-w-2xl text-xl text-gray-600 dark:text-gray-300'>
            A modern, production-ready starter template with TypeScript,
            Tailwind CSS, Prisma, and all the tools you need to build amazing
            applications.
          </p>
          <div className='flex justify-center gap-4'>
            <Button size='lg'>Get Started</Button>
            <Button variant='outline' size='lg'>
              Learn More
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className='grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3'>
          <Card>
            <CardHeader>
              <CardTitle className='flex items-center gap-2'>
                ⚡ NextJS 15
              </CardTitle>
              <CardDescription>
                Latest React framework with App Router, Server Components, and
                modern features
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className='flex items-center gap-2'>
                🎨 Tailwind CSS
              </CardTitle>
              <CardDescription>
                Utility-first CSS framework with dark mode support and custom
                design system
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className='flex items-center gap-2'>
                🗃️ Prisma ORM
              </CardTitle>
              <CardDescription>
                Type-safe database access with PostgreSQL and automated
                migrations
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className='flex items-center gap-2'>
                📦 shadcn/ui
              </CardTitle>
              <CardDescription>
                Beautiful, accessible components built with Radix UI and
                Tailwind CSS
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className='flex items-center gap-2'>
                🚀 Bun Runtime
              </CardTitle>
              <CardDescription>
                Ultra-fast JavaScript runtime with built-in bundler and package
                manager
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className='flex items-center gap-2'>
                🔧 Developer Tools
              </CardTitle>
              <CardDescription>
                ESLint, Prettier, TypeScript, and modern development workflow
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Tech Stack */}
        <div className='mt-16 text-center'>
          <h2 className='mb-8 text-2xl font-semibold text-gray-900 dark:text-gray-100'>
            Built with Modern Technology
          </h2>
          <div className='flex flex-wrap justify-center gap-4 text-sm text-gray-600 dark:text-gray-400'>
            <span className='rounded-full bg-gray-100 px-3 py-1 dark:bg-gray-800'>
              React 19
            </span>
            <span className='rounded-full bg-gray-100 px-3 py-1 dark:bg-gray-800'>
              NextJS 15
            </span>
            <span className='rounded-full bg-gray-100 px-3 py-1 dark:bg-gray-800'>
              TypeScript
            </span>
            <span className='rounded-full bg-gray-100 px-3 py-1 dark:bg-gray-800'>
              Tailwind CSS
            </span>
            <span className='rounded-full bg-gray-100 px-3 py-1 dark:bg-gray-800'>
              Prisma
            </span>
            <span className='rounded-full bg-gray-100 px-3 py-1 dark:bg-gray-800'>
              PostgreSQL
            </span>
            <span className='rounded-full bg-gray-100 px-3 py-1 dark:bg-gray-800'>
              Bun
            </span>
          </div>
        </div>
      </div>
    </main>
  )
}
