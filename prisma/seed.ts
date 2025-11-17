import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create categories
  const airMax = await prisma.category.upsert({
    where: { slug: 'air-max' },
    update: {},
    create: {
      name: 'Air Max',
      slug: 'air-max',
      description: 'Revolutionary Air cushioning technology'
    }
  })

  const airJordan = await prisma.category.upsert({
    where: { slug: 'air-jordan' },
    update: {},
    create: {
      name: 'Air Jordan',
      slug: 'air-jordan',
      description: 'Iconic basketball sneakers'
    }
  })

  const dunk = await prisma.category.upsert({
    where: { slug: 'dunk' },
    update: {},
    create: {
      name: 'Dunk',
      slug: 'dunk',
      description: 'Classic skate and street style'
    }
  })

  const airForce = await prisma.category.upsert({
    where: { slug: 'air-force' },
    update: {},
    create: {
      name: 'Air Force',
      slug: 'air-force',
      description: 'Timeless basketball classics'
    }
  })

  // Create products
  const products = [
    {
      name: 'Air Max 270',
      slug: 'air-max-270',
      description: 'The Air Max 270 delivers visible Max Air cushioning in a sleek, modern design. Inspired by the Air Max 93 and Air Max 180, it features the largest heel Air unit yet for maximum comfort.',
      price: 150.00,
      originalPrice: 180.00,
      sku: 'AO1023-001',
      inStock: true,
      featured: true,
      categoryId: airMax.id,
      images: [
        { url: '/api/placeholder/800/600', alt: 'Air Max 270 - Front view', position: 0 },
        { url: '/api/placeholder/800/600', alt: 'Air Max 270 - Side view', position: 1 },
        { url: '/api/placeholder/800/600', alt: 'Air Max 270 - Back view', position: 2 },
        { url: '/api/placeholder/800/600', alt: 'Air Max 270 - Detail view', position: 3 }
      ],
      variants: [
        { size: '7', color: 'Black/White', colorCode: '#000000', inStock: true },
        { size: '8', color: 'Black/White', colorCode: '#000000', inStock: true },
        { size: '9', color: 'Black/White', colorCode: '#000000', inStock: true },
        { size: '10', color: 'Black/White', colorCode: '#000000', inStock: true },
        { size: '11', color: 'Black/White', colorCode: '#000000', inStock: false }
      ]
    },
    {
      name: 'Air Jordan 1 Retro',
      slug: 'air-jordan-1-retro',
      description: 'The Air Jordan 1 Retro brings back the classic silhouette that started it all. Featuring premium leather construction and the iconic Wings logo.',
      price: 170.00,
      originalPrice: null,
      sku: '555088-134',
      inStock: true,
      featured: true,
      categoryId: airJordan.id,
      images: [
        { url: '/api/placeholder/800/600', alt: 'Air Jordan 1 - Front view', position: 0 },
        { url: '/api/placeholder/800/600', alt: 'Air Jordan 1 - Side view', position: 1 },
        { url: '/api/placeholder/800/600', alt: 'Air Jordan 1 - Back view', position: 2 },
        { url: '/api/placeholder/800/600', alt: 'Air Jordan 1 - Detail view', position: 3 }
      ],
      variants: [
        { size: '7', color: 'Chicago Red', colorCode: '#DC143C', inStock: true },
        { size: '8', color: 'Chicago Red', colorCode: '#DC143C', inStock: true },
        { size: '9', color: 'Chicago Red', colorCode: '#DC143C', inStock: true },
        { size: '10', color: 'Chicago Red', colorCode: '#DC143C', inStock: true },
        { size: '11', color: 'Chicago Red', colorCode: '#DC143C', inStock: true }
      ]
    },
    {
      name: 'Nike Dunk Low',
      slug: 'nike-dunk-low',
      description: 'The Nike Dunk Low combines classic skate style with modern comfort. Features a leather upper and pivot circle outsole for traction.',
      price: 100.00,
      originalPrice: null,
      sku: 'DD1391-100',
      inStock: true,
      featured: false,
      categoryId: dunk.id,
      images: [
        { url: '/api/placeholder/800/600', alt: 'Nike Dunk Low - Front view', position: 0 },
        { url: '/api/placeholder/800/600', alt: 'Nike Dunk Low - Side view', position: 1 },
        { url: '/api/placeholder/800/600', alt: 'Nike Dunk Low - Back view', position: 2 },
        { url: '/api/placeholder/800/600', alt: 'Nike Dunk Low - Detail view', position: 3 }
      ],
      variants: [
        { size: '7', color: 'Panda', colorCode: '#FFFFFF', inStock: true },
        { size: '8', color: 'Panda', colorCode: '#FFFFFF', inStock: true },
        { size: '9', color: 'Panda', colorCode: '#FFFFFF', inStock: false },
        { size: '10', color: 'Panda', colorCode: '#FFFFFF', inStock: true },
        { size: '11', color: 'Panda', colorCode: '#FFFFFF', inStock: true }
      ]
    },
    {
      name: 'Air Force 1',
      slug: 'air-force-1',
      description: 'The Air Force 1 is the original basketball shoe that became a streetwear icon. Features a leather upper and Air-Sole unit.',
      price: 90.00,
      originalPrice: 120.00,
      sku: '315122-111',
      inStock: true,
      featured: false,
      categoryId: airForce.id,
      images: [
        { url: '/api/placeholder/800/600', alt: 'Air Force 1 - Front view', position: 0 },
        { url: '/api/placeholder/800/600', alt: 'Air Force 1 - Side view', position: 1 },
        { url: '/api/placeholder/800/600', alt: 'Air Force 1 - Back view', position: 2 },
        { url: '/api/placeholder/800/600', alt: 'Air Force 1 - Detail view', position: 3 }
      ],
      variants: [
        { size: '7', color: 'White', colorCode: '#FFFFFF', inStock: true },
        { size: '8', color: 'White', colorCode: '#FFFFFF', inStock: true },
        { size: '9', color: 'White', colorCode: '#FFFFFF', inStock: true },
        { size: '10', color: 'White', colorCode: '#FFFFFF', inStock: true },
        { size: '11', color: 'White', colorCode: '#FFFFFF', inStock: true }
      ]
    }
  ]

  for (const productData of products) {
    const { images, variants, ...productInfo } = productData
    
    const product = await prisma.product.upsert({
      where: { sku: productInfo.sku },
      update: productInfo,
      create: {
        ...productInfo,
        releaseDate: new Date()
      }
    })

    // Create images
    for (const imageData of images) {
      await prisma.productImage.upsert({
        where: { 
          productId_position: {
            productId: product.id,
            position: imageData.position
          }
        },
        update: imageData,
        create: {
          ...imageData,
          productId: product.id
        }
      })
    }

    // Create variants
    for (const variantData of variants) {
      await prisma.productVariant.upsert({
        where: {
          productId_size_color: {
            productId: product.id,
            size: variantData.size,
            color: variantData.color
          }
        },
        update: variantData,
        create: {
          ...variantData,
          productId: product.id
        }
      })
    }
  }

  // Create sample reviews
  const sampleReviews = [
    {
      rating: 5,
      comment: 'Amazing comfort and style! The Air cushioning is incredible.',
      userName: 'John D.',
      userEmail: 'john@example.com'
    },
    {
      rating: 4,
      comment: 'Great looking shoes, very comfortable for daily wear.',
      userName: 'Sarah M.',
      userEmail: 'sarah@example.com'
    },
    {
      rating: 5,
      comment: 'Perfect fit and excellent quality. Highly recommend!',
      userName: 'Mike R.',
      userEmail: 'mike@example.com'
    }
  ]

  const allProducts = await prisma.product.findMany()
  
  for (const product of allProducts) {
    for (const reviewData of sampleReviews) {
      await prisma.review.create({
        data: {
          ...reviewData,
          productId: product.id
        }
      })
    }
  }

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })