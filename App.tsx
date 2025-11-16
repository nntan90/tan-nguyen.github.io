import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Blogs, { BlogPost } from './components/Blogs';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BlogPostDetail from './components/BlogPostDetail';

export type Page = 'home' | 'about' | 'experience' | 'skills' | 'blogs';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const handlePageChange = (page: Page) => {
    setCurrentPage(page);
    setSelectedPost(null); // Reset post when changing main page
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    if (currentPage === 'blogs' && selectedPost) {
      return <BlogPostDetail post={selectedPost} onGoBack={() => setSelectedPost(null)} />;
    }

    switch (currentPage) {
      case 'home':
        return <Hero setCurrentPage={handlePageChange} />;
      case 'about':
        return <About />;
      case 'experience':
        return <Experience />;
      case 'skills':
        return <Skills />;
      case 'blogs':
        return <Blogs onPostSelect={setSelectedPost} />;
      default:
        return <Hero setCurrentPage={handlePageChange} />;
    }
  };

  return (
    <div className="text-gray-200 min-h-screen font-sans tracking-wide">
      <div className="relative z-10">
        <Header currentPage={currentPage} setCurrentPage={handlePageChange} />
        <main className="container mx-auto px-4 sm:px-8 md:px-12 py-16">
          {renderPage()}
        </main>
        <Contact />
        <Footer />
      </div>
    </div>
  );
};

export default App;
