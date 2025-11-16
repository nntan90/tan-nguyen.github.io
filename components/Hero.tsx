import React, { useState, useEffect } from 'react';
import { Page } from '../App';

interface HeroProps {
    setCurrentPage: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ setCurrentPage }) => {
    const [typedName, setTypedName] = useState('');
    const [typedTitle, setTypedTitle] = useState('');
    const [typedDescription, setTypedDescription] = useState('');
    const [typingState, setTypingState] = useState<'name' | 'title' | 'description' | 'done'>('name');

    const fullName = "TAN NGUYEN";
    const fullTitle = "QA/QC Engineer";
    const fullDescription = "A passionate and detail-oriented QA/QC Engineer with over 10 years of experience in delivering high-quality software solutions.";

    useEffect(() => {
        const typeSequence = async () => {
            await new Promise(resolve => setTimeout(resolve, 500));
            setTypingState('name');
            for (let i = 0; i <= fullName.length; i++) {
                setTypedName(fullName.substring(0, i));
                await new Promise(resolve => setTimeout(resolve, 150));
            }
            await new Promise(resolve => setTimeout(resolve, 500));

            setTypingState('title');
            for (let i = 0; i <= fullTitle.length; i++) {
                setTypedTitle(fullTitle.substring(0, i));
                await new Promise(resolve => setTimeout(resolve, 100));
            }
            await new Promise(resolve => setTimeout(resolve, 500));
            
            setTypingState('description');
            for (let i = 0; i <= fullDescription.length; i++) {
                setTypedDescription(fullDescription.substring(0, i));
                await new Promise(resolve => setTimeout(resolve, 25));
            }
            setTypingState('done');
        };

        typeSequence();
    }, []);

    return (
        <section id="home" className="min-h-[85vh] flex flex-col justify-center items-start text-left py-20">
            <h1 className="text-xl md:text-2xl text-cyan-300 mb-4 font-['Share_Tech_Mono']">Hi There! I'm</h1>
            <h2 
                className="text-5xl md:text-7xl font-black mb-2 h-20 md:h-24 tracking-wider glitch"
                data-text={typedName}
            >
                {typedName}
                {typingState === 'name' && <span className="blinking-cursor">|</span>}
            </h2>
            <h3 className="text-2xl md:text-4xl font-bold text-gray-300 h-10 md:h-12 font-['Share_Tech_Mono'] uppercase">
                {typedTitle}
                {typingState === 'title' && <span className="blinking-cursor">|</span>}
            </h3>
            <p className="mt-8 text-gray-400 max-w-3xl text-lg h-24">
                {typedDescription}
                {typingState !== 'name' && typingState !== 'title' && <span className="blinking-cursor">|</span>}
            </p>
            <button 
                onClick={() => setCurrentPage('about')}
                className="mt-12 px-8 py-4 bg-cyan-600/80 border border-cyan-500 text-white font-bold text-lg rounded-md transition-all duration-300 shadow-lg shadow-cyan-500/20 hover:bg-cyan-700/90 hover:shadow-2xl hover:shadow-cyan-500/40 transform hover:-translate-y-1"
            >
                Get In Touch
            </button>
        </section>
    );
};

export default Hero;