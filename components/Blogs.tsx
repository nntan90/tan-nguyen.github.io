import React from 'react';

export type BlogPost = {
    id: number;
    category: string;
    title: string;
    description: string;
    readTime: string;
    content: string[];
};

const blogPosts: BlogPost[] = [
    {
        id: 1,
        category: "Testing",
        title: "Understanding End-to-End Testing",
        description: "A deep dive into the principles of E2E testing, its importance in the SDLC, and how it differs from other testing types.",
        readTime: "5 min read",
        content: [
            "End-to-end (E2E) testing is a methodology used to test whether the flow of an application is performing as designed from start to finish. The purpose of carrying out E2E tests is to identify system dependencies and to ensure that the right information is passed between various system components and systems.",
            "It involves testing the complete application environment in a situation that mimics real-world use, such as interacting with a database, using network communications, or interacting with other hardware, applications, or systems if appropriate.",
            "Unlike unit testing, which tests individual components or modules in isolation, E2E testing validates the entire system, including its integration with external interfaces. This ensures that all integrated pieces work together as expected."
        ],
    },
    {
        id: 2,
        category: "Automation",
        title: "Client Vs Server Side Rendering in Test Automation",
        description: "Difference between different rendering techniques and the impact on test automation strategies and tool selection.",
        readTime: "4 min read",
        content: [
            "Client-Side Rendering (CSR) and Server-Side Rendering (SSR) are two common approaches to rendering web pages. In CSR, the browser downloads a minimal HTML page, and JavaScript is used to fetch data and render the content on the client side. This is typical for Single Page Applications (SPAs).",
            "In SSR, the server generates the full HTML for a page in response to the browser's request. When the browser receives the HTML, it can be parsed and displayed immediately.",
            "For test automation, CSR can present challenges. Testers need to handle asynchronous operations and wait for elements to be rendered on the page, often requiring explicit waits or more sophisticated synchronization mechanisms. SSR pages are generally more straightforward to test as the content is present in the initial page load, though it may be less dynamic."
        ],
    },
    {
        id: 3,
        category: "Career",
        title: "Core Concepts You Need To Know About QA",
        description: "Learning some of the fundamental concepts of QA and top questions asked in interviews for QA/QC roles.",
        readTime: "10 min read",
        content: [
            "Quality Assurance (QA) is a broad field, but some core concepts are universal. The first is understanding the Software Development Life Cycle (SDLC) and where testing fits in. Whether it's Waterfall, Agile, or DevOps, a QA engineer's role changes but is always crucial.",
            "Key concepts include understanding different test levels (unit, integration, system, acceptance), test types (functional, non-functional), and test design techniques (equivalence partitioning, boundary value analysis).",
            "Common interview questions often revolve around your experience with test automation frameworks, your approach to writing a test plan, how you handle bug reporting and triage, and how you would test a specific item, like a login page or a simple object like a pencil."
        ],
    },
    {
        id: 4,
        category: "Tech",
        title: "Understanding Promises in Javascript",
        description: "Learning about Promises in Javascript, a key concept for handling asynchronous operations.",
        readTime: "3 min read",
        content: [
            "A Promise in JavaScript is an object representing the eventual completion or failure of an asynchronous operation. Essentially, it's a placeholder for a value you expect to receive in the future.",
            "A Promise can be in one of three states: pending (the initial state), fulfilled (meaning the operation completed successfully), or rejected (meaning the operation failed).",
            "Promises are a cornerstone of modern JavaScript for dealing with async code, providing a cleaner and more manageable alternative to traditional callback functions, helping to avoid 'callback hell'."
        ],
    },
    {
        id: 5,
        category: "Life",
        title: "My Journey into Tech",
        description: "Sharing my personal story of how I started in IT support and grew into a QA/QC leadership role.",
        readTime: "12 min read",
        content: [
            "My career didn't start in software quality. It began on the front lines of IT Support, where I learned the fundamentals of troubleshooting and the importance of a stable system from the end-user's perspective. This experience was invaluable.",
            "The transition to QA felt natural. I was already identifying issues and thinking about how to prevent them. I started with manual testing, learning the discipline and attention to detail required to be effective. From there, I was drawn to the power of automation, teaching myself scripting and frameworks to improve efficiency and coverage.",
            "Moving into a leadership role was the next step. It allowed me to combine my technical skills with my passion for mentoring and building high-performing teams. Every step has been a learning experience, and I'm excited for what's next."
        ],
    },
    {
        id: 6,
        category: "Automation",
        title: "Javascript Concepts - Part 2",
        description: "Learning some of the fundamental concepts of Javascript and questions asked in javascript interview...",
        readTime: "11 min read",
        content: [
            "Beyond Promises, understanding concepts like closures, scope, and the 'this' keyword is crucial for any JavaScript developer. A closure is the combination of a function bundled together with references to its surrounding state (the lexical environment). In other words, a closure gives you access to an outer function’s scope from an inner function.",
            "The 'this' keyword in JavaScript is a bit tricky as its value is determined by how a function is called. In an arrow function, 'this' retains the value of the enclosing lexical context's 'this'.",
            "These concepts are often the subject of technical interviews because they demonstrate a deep understanding of how the language works under the hood, which is essential for writing robust and bug-free code."
        ],
    }
];

interface BlogsProps {
    onPostSelect: (post: BlogPost) => void;
}

const Blogs: React.FC<BlogsProps> = ({ onPostSelect }) => {
    return (
        <section id="blogs" className="py-20">
            <div className="text-center mb-16">
                 <h1 className="text-5xl md:text-6xl font-black mb-4 tracking-wider uppercase font-['Share_Tech_Mono']">
                    Explore <span className="text-cyan-400 text-glow">Learn</span> Build 🚀
                </h1>
                <p className="text-lg text-gray-400 max-w-2xl mx-auto">Sharing my experience, daily life, and the things I'm learning in the world of tech.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {blogPosts.map((post) => (
                    <div key={post.id} className="cyber-card rounded-lg p-6 flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-2 glow-on-hover">
                        <div>
                            <span className="inline-block bg-cyan-600/30 text-cyan-300 text-sm font-semibold px-3 py-1 rounded-full mb-4">
                                {post.category}
                            </span>
                            <h3 className="text-xl font-bold text-gray-100 mb-2">{post.title}</h3>
                            <p className="text-gray-400 mb-4">{post.description}</p>
                        </div>
                        <div className="flex justify-between items-center mt-4">
                            <button onClick={() => onPostSelect(post)} className="text-cyan-400 hover:text-cyan-300 font-bold group">
                                Read More <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">&rarr;</span>
                            </button>
                            <span className="text-gray-500 text-sm">{post.readTime}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Blogs;
