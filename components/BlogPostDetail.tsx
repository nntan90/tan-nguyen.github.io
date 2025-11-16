import React from 'react';
import { BlogPost } from './Blogs';

interface BlogPostDetailProps {
    post: BlogPost;
    onGoBack: () => void;
}

const BlogPostDetail: React.FC<BlogPostDetailProps> = ({ post, onGoBack }) => {
    return (
        <section className="py-20">
            <div className="max-w-4xl mx-auto">
                <button 
                    onClick={onGoBack} 
                    className="text-cyan-400 hover:text-cyan-300 font-bold group mb-8 flex items-center"
                >
                    <span className="inline-block transition-transform group-hover:-translate-x-1 motion-reduce:transform-none">&larr;</span> Go Back
                </button>

                <div className="cyber-card rounded-lg p-8 md:p-12">
                    <span className="inline-block bg-cyan-600/30 text-cyan-300 text-sm font-semibold px-3 py-1 rounded-full mb-4">
                        {post.category}
                    </span>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-100 mb-4 font-['Share_Tech_Mono']">{post.title}</h1>
                    <div className="text-gray-500 text-sm mb-6">
                        <span>{post.readTime}</span>
                    </div>

                    <div className="border-t border-cyan-500/20 my-6"></div>
                    
                    <div className="text-gray-300 leading-relaxed space-y-6 text-lg">
                        {post.content.map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BlogPostDetail;
