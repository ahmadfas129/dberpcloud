const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting database seed...');

    // Create admin user
    // Password: @Abc123456
    const adminPasswordHash = await bcrypt.hash('@Abc123456', 10);

    const admin = await prisma.user.upsert({
        where: { email: 'admin@dberpcloud.com' },
        update: {},
        create: {
            name: 'Admin User',
            email: 'admin@dberpcloud.com',
            passwordHash: adminPasswordHash,
            role: 'ADMIN',
            verified: true,
        },
    });

    console.log('✅ Created admin user:', admin.email);

    // Create languages
    const languages = [
        { code: 'en', name: 'English' },
        { code: 'es', name: 'Español' },
        { code: 'fr', name: 'Français' },
        { code: 'de', name: 'Deutsch' },
        { code: 'ar', name: 'العربية' },
        { code: 'zh', name: '中文' },
        { code: 'ja', name: '日本語' },
        { code: 'ko', name: '한국어' },
        { code: 'hi', name: 'हिन्दी' },
        { code: 'ur', name: 'اردو' },
        { code: 'pt', name: 'Português' },
        { code: 'ru', name: 'Русский' },
        { code: 'it', name: 'Italiano' },
        { code: 'tr', name: 'Türkçe' },
        { code: 'id', name: 'Bahasa Indonesia' },
        { code: 'th', name: 'ไทย' },
        { code: 'vi', name: 'Tiếng Việt' },
        { code: 'bn', name: 'বাংলা' },
        { code: 'fa', name: 'فارسی' },
        { code: 'ms', name: 'Bahasa Melayu' },
    ];

    for (const lang of languages) {
        await prisma.language.upsert({
            where: { code: lang.code },
            update: {},
            create: lang,
        });
    }

    console.log(`✅ Created ${languages.length} languages`);

    // Create sample pricing plans
    const pricingPlans = [
        {
            name: 'Free',
            price: 0,
            features: JSON.stringify([
                '100 API calls per day',
                'Basic market data',
                'Email support',
            ]),
            order: 1,
        },
        {
            name: 'Professional',
            price: 29.99,
            features: JSON.stringify([
                '10,000 API calls per day',
                'Real-time data',
                'Historical data access',
                'Priority email support',
                'Advanced charts',
            ]),
            order: 2,
        },
        {
            name: 'Enterprise',
            price: 99.99,
            features: JSON.stringify([
                'Unlimited API calls',
                'Real-time data',
                'Full historical data',
                '24/7 phone support',
                'Custom integrations',
                'Dedicated account manager',
            ]),
            order: 3,
        },
    ];

    for (const plan of pricingPlans) {
        await prisma.pricingPlan.create({
            data: plan,
        });
    }

    console.log(`✅ Created ${pricingPlans.length} pricing plans`);

    // Create a sample blog post
    await prisma.blogPost.create({
        data: {
            slug: 'welcome-to-dberpcloud',
            title: 'Welcome to DBERP Cloud Financial Platform',
            excerpt: 'Your comprehensive financial data platform is now live. Access real-time market data, company financials, and more.',
            content: `# Welcome to DBERP Cloud

We're excited to launch our comprehensive financial data platform. Get access to:

- Real-time stock quotes
- Cryptocurrency prices
- Forex rates
- Company financial statements
- Market news and analysis
- And much more!

Start exploring the platform today and unlock the power of financial data.`,
            author: 'DBERP Cloud Team',
            published: true,
        },
    });

    console.log('✅ Created sample blog post');

    console.log('🎉 Database seeding completed!');
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error('❌ Seed error:', e);
        await prisma.$disconnect();
        process.exit(1);
    });
