import React from 'react';

const blogs = [
    {
        "id": 1,
        "title": "The Future of AI in Web Development",
        "author": "Elena Rodriguez",
        "publish_date": "2026-04-15",
        "category": "Technology",
        "tags": ["AI", "Web Development", "Future Trends"],
        "excerpt": "Exploring how artificial intelligence is shaping the way we build and interact with modern websites."
    },
    {
        "id": 2,
        "title": "Backpacking Through Southeast Asia: A Beginner's Guide",
        "author": "Marcus Chen",
        "publish_date": "2026-04-10",
        "category": "Travel",
        "tags": ["Travel Tips", "Southeast Asia", "Backpacking"],
        "excerpt": "Everything you need to know to plan your first budget-friendly adventure across Southeast Asia."
    },
    {
        "id": 3,
        "title": "5 Quick and Easy Weeknight Dinners",
        "author": "Sarah Jenkins",
        "publish_date": "2026-04-05",
        "category": "Food",
        "tags": ["Recipes", "Dinner", "Quick Meals"],
        "excerpt": "Short on time? Try these five delicious and nutritious meals that you can make in under 30 minutes."
    },
    {
        "id": 4,
        "title": "Minimalism: Decluttering Your Home and Mind",
        "author": "David Alistair",
        "publish_date": "2026-03-28",
        "category": "Lifestyle",
        "tags": ["Minimalism", "Mental Health", "Organization"],
        "excerpt": "A practical approach to reducing physical clutter to achieve better mental clarity and focus."
    },
    {
        "id": 5,
        "title": "Investing 101: Building Wealth in Your 20s",
        "author": "Priya Patel",
        "publish_date": "2026-03-22",
        "category": "Finance",
        "tags": ["Personal Finance", "Investing", "Wealth Building"],
        "excerpt": "A straightforward guide to understanding stocks, bonds, and compound interest for young adults."
    },
    {
        "id": 6,
        "title": "The Importance of Sleep for Mental Well-being",
        "author": "Dr. Aris Thorne",
        "publish_date": "2026-03-15",
        "category": "Health",
        "tags": ["Sleep", "Mental Health", "Wellness"],
        "excerpt": "Deep dive into the science of sleep and how getting enough rest directly impacts your emotional resilience."
    },
    {
        "id": 7,
        "title": "Understanding Quantum Computing",
        "author": "Elena Rodriguez",
        "publish_date": "2026-03-08",
        "category": "Technology",
        "tags": ["Quantum Computing", "Science", "Tech Demystified"],
        "excerpt": "Breaking down the complex world of qubits and quantum entanglement into simple, easy-to-understand terms."
    },
    {
        "id": 8,
        "title": "Mastering the Pomodoro Technique",
        "author": "Liam O'Connor",
        "publish_date": "2026-03-01",
        "category": "Productivity",
        "tags": ["Time Management", "Focus", "Pomodoro"],
        "excerpt": "How to use 25-minute intervals to skyrocket your daily productivity and avoid burnout."
    },
    {
        "id": 9,
        "title": "How to Start a Freelance Writing Career",
        "author": "Maya Johnson",
        "publish_date": "2026-02-20",
        "category": "Business",
        "tags": ["Freelancing", "Writing", "Career Advice"],
        "excerpt": "Actionable steps for building a portfolio, finding clients, and turning your writing skills into a business."
    },
    {
        "id": 10,
        "title": "Sustainable Living: Simple Swaps for Everyday Life",
        "author": "Chloe Evans",
        "publish_date": "2026-02-12",
        "category": "Environment",
        "tags": ["Sustainability", "Eco-Friendly", "Green Living"],
        "excerpt": "Easy and affordable ways to reduce your carbon footprint and live a more environmentally conscious lifestyle."
    }
]

const BlogDetails = async ({ params }) => {
    const { blogid } = await params;

    const blog = blogs.find(blog => blog.id === parseInt(blogid));
    console.log("params", blog);

    return (
        <div>
            <h1>Blog Details</h1>

            {blog &&
                <div>
                    <h1 className='text-3xl font-bold mt-10'>{blog.title}</h1>
                    <p className='text-2xl'>{blog.excerpt} </p>
                </div>}
        </div>
    );
};

export default BlogDetails;