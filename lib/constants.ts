import { isDev } from './helpers';

export const SITE_PREFIX = 'PDF';
export const SITE_SUFFIX = 'Summize';
export const SITE_NAME = `${SITE_PREFIX}${SITE_SUFFIX}`;

export const plans = [
	{
		name: 'Basic',
		price: 10,
		uploadLimit: 5,
		description: 'Perfect for occasional use',
		items: [
			'5 PDF summaries per month',
			'Standard processing speed',
			'Email support'
		],
		id: 'basic',
		paymentLink: isDev
			? process.env.STRIPE_BASIC_PLAN_PAYMENT_LINK_TEST!
			: process.env.STRIPE_BASIC_PLAN_PAYMENT_LINK_LIVE!,
		priceId: isDev
			? process.env.STRIPE_BASIC_PLAN_PRICE_ID_TEST!
			: process.env.STRIPE_BASIC_PLAN_PRICE_ID_LIVE!
	},
	{
		name: 'Pro',
		price: 24,
		uploadLimit: 1000,
		description: 'For professionals and teams',
		items: [
			'Unlimited PDF summaries',
			'Priority processing',
			'24/7 priority support',
			'Markdown Export'
		],
		id: 'pro',
		paymentLink: isDev
			? process.env.STRIPE_PRO_PLAN_PAYMENT_LINK_TEST!
			: process.env.STRIPE_PRO_PLAN_PAYMENT_LINK_LIVE!,
		priceId: isDev
			? process.env.STRIPE_PRO_PLAN_PRICE_ID_TEST!
			: process.env.STRIPE_PRO_PLAN_PRICE_ID_LIVE!
	}
];

export const DEMO_SUMMARY = `
# 📚✏️ Your 5th Grade Learning Map: Subjects Unpacked!
🥇 A comprehensive guide to every topic, unit, and assessment for 5th graders across all major subjects!
🚀 This document is your ultimate roadmap to academic success, making complex curricula easy to navigate.

# Document Details
• 📄 Type: Curriculum Overview / Study Plan
• 👥 For: 5th Grade Students, Parents, and Educators

# Key Highlights
• 📚 Covers core subjects: Arabic Language, Mathematics, Science, and English.
• 🧩 Detailed breakdown by unit, specific topic, and corresponding page numbers.
• ✅ Clearly distinguishes between training/practice sessions and assessment sections in Arabic.
• 🗓️ Organized by week for some subjects, providing a structured learning timeline.

# Why It Matters
• 💡 This document provides a clear roadmap for the entire academic year, allowing students, parents, and teachers to understand the full scope of learning. It helps in planning study schedules, tracking progress effectively, and ensures everyone is on the same page regarding curriculum expectations across all core subjects.

# Main Points
• 📖 Comprehensive curriculum details for Arabic, Math, Science, and English.
• 🔬 Each subject is meticulously broken down into units and specific learning topics.
• 🔢 Includes precise page references for quick and easy topic location within textbooks.
• ⚖️ The Arabic language curriculum clearly separates dedicated training and evaluation components.

# Pro Tips
• 🗓️ Use this guide to plan your weekly study schedule and prioritize learning goals.
• 🎯 Focus on understanding both the training objectives and assessment expectations for each unit.
• 🧭 Refer to the provided page numbers for quick navigation and efficient study.
• 📈 Track your progress through each unit and subject to stay motivated and on track.

# Key Terms to Know
• 📦 الوحدة (Al-Wahda): A major section or chapter in a subject.
• 📝 المبحث (Al-Mabhat): Refers to the specific academic subject being studied.
• 💪 التدريب (Al-Tadreeb): Practical exercises or activities to reinforce learning.
• ✨ التقييم (Al-Taqyeem): Evaluation or assessment sections to test understanding.

# Bottom Line
• 🌟 This document is your essential tool for a successful and organized 5th-grade academic journey!
`;

export const DEMO_SUMMARY2 = `
# ⚛️💻 Your Next.js Full-Stack Master Guide: Course Unpacked!
🥇 A comprehensive guide to every module, topic, and project in your Next.js and full-stack development curriculum! 
🚀 This document is your ultimate roadmap to becoming a skilled Next.js developer, making complex framework features easy to master.

# Document Details
• 📄 Type: Course Curriculum / Learning Path
• 👥 For: Aspiring and Intermediate Developers focusing on the Next.js Framework (App Router).

# Key Highlights
• 📚 Covers core concepts: App Router, Server Components, Client Components, and Data Fetching.
• 🧩 Detailed breakdown by Module, specific Topic, and corresponding Project exercises.
• ✅ Clearly distinguishes between Theoretical lessons and hands-on Practical lab sessions/projects.
• 🗓️ Organized into sequential learning modules, providing a structured progression from beginner to advanced.

# Why It Matters
• 💡 This document provides a clear roadmap for the entire course, allowing students to understand the full scope of learning, from fundamental routing to advanced caching and database integration. It helps in planning study schedules, tracking skill development effectively, and ensures a solid understanding of modern, performance-driven full-stack development using the Next.js framework.

# Main Points
• 📖 Comprehensive curriculum details for Next.js 14+ (App Router).
• 🔬 Each module is meticulously broken down into core concepts and their practical applications.
• 🔢 Includes specific references to Code Examples and Repository branches for quick access.
• ⚖️ The course clearly separates dedicated theory lessons and hands-on full-stack project components (e.g., integrating with PostgreSQL/Vercel Postgres).
Pro Tips
• 🗓️ Use this guide to plan your learning and prioritize time for the hands-on projects.
• 🎯 Focus on understanding the difference between Server and Client Components—this is key.
• 🧭 Refer to the provided project files as you move through each module for active learning.
• 📈 Track your progress and try to implement a new feature (like Server Actions) in a separate project for mastery.

# Key Terms to Know
• 📦 Module: A major section or chapter covering a group of related Next.js topics.
• 📝 App Router: The new routing paradigm in Next.js, emphasizing layout and server components.
• 💪 Server Component: React component rendered exclusively on the server, ideal for data fetching and performance.
• ✨ Server Action: An experimental feature for mutating data on the server via client-side events.

# Bottom Line
• 🌟 This document is your essential tool for a successful and organized journey to mastering Next.js and building modern, high-performance web applications!
`
