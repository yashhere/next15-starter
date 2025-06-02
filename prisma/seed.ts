import { PrismaClient } from '@/generated/prisma'

const prisma = new PrismaClient()

async function main() {
  // Create sample users
  const user1 = await prisma.user.upsert({
    where: { email: 'john@example.com' },
    update: {},
    create: {
      email: 'john@example.com',
      name: 'John Doe',
      posts: {
        create: [
          {
            title: 'Getting Started with Next.js 15',
            content: 'This is a comprehensive guide to Next.js 15...',
            published: true,
          },
          {
            title: 'Building Modern Web Apps',
            content: 'Learn how to build scalable web applications...',
            published: false,
          },
        ],
      },
    },
  })

  const user2 = await prisma.user.upsert({
    where: { email: 'jane@example.com' },
    update: {},
    create: {
      email: 'jane@example.com',
      name: 'Jane Smith',
      posts: {
        create: [
          {
            title: 'TypeScript Best Practices',
            content: 'Essential TypeScript patterns for modern development...',
            published: true,
          },
        ],
      },
    },
  })

  // Create categories
  await prisma.category.upsert({
    where: { name: 'Technology' },
    update: {},
    create: {
      name: 'Technology',
      description: 'Posts about technology and programming',
    },
  })

  await prisma.category.upsert({
    where: { name: 'Web Development' },
    update: {},
    create: {
      name: 'Web Development',
      description: 'Frontend and backend development topics',
    },
  })

  console.log('Database seeded successfully!')
  console.log({ user1, user2 })
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async e => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
