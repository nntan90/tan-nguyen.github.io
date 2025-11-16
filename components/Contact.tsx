import React from 'react';
import { GithubIcon, LinkedInIcon, MailIcon } from './icons';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 text-center">
      <h2 className="text-4xl md:text-5xl font-extrabold font-['Share_Tech_Mono'] uppercase tracking-wider">Find Me <span className="text-cyan-400 text-glow">On</span></h2>
      <p className="text-gray-400 text-lg mt-4 mb-10">Feel free to <span className="text-cyan-300 font-semibold">connect</span> with me</p>
      <div className="flex justify-center space-x-8">
        <a href="mailto:nguyenngoctan1990@gmail.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1">
          <MailIcon className="w-12 h-12" />
        </a>
        <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1">
          <LinkedInIcon className="w-12 h-12" />
        </a>
        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-all duration-300 transform hover:scale-110 hover:-translate-y-1">
          <GithubIcon className="w-12 h-12" />
        </a>
      </div>
    </section>
  );
};

export default Contact;