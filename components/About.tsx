import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-wider uppercase font-['Share_Tech_Mono']">LET ME <span className="text-cyan-400 text-glow">INTRODUCE</span> MYSELF</h2>
      </div>
      <div className="flex flex-col lg:flex-row items-center justify-center gap-16">
        <div className="lg:w-1/3 flex justify-center">
            <div className="relative group">
                <img 
                    src="https://i.imgur.com/G3GvjCD.png" 
                    alt="Tan Nguyen"
                    className="rounded-full w-64 h-64 md:w-80 md:h-80 object-cover border-4 border-cyan-500/50 transition-all duration-500 group-hover:border-cyan-400"
                />
                 <div className="absolute inset-0 rounded-full border-4 border-cyan-500/80 shadow-2xl shadow-cyan-500/40 opacity-70 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
            </div>
        </div>
        <div className="lg:w-2/3 cyber-card p-8 rounded-lg">
          <div className="text-lg text-gray-300 space-y-5 text-justify leading-relaxed">
            <p>
              With over 10 years in Information Technology, I specialize in IT support, manual testing, and automation testing, consistently delivering high-quality results. I am passionate about leveraging my expertise to drive team success in challenging environments.
            </p>
            <p>
              My experience spans various domains including <span className="font-semibold text-cyan-300">Data Pipelines, ERP, E-commerce,</span> and <span className="font-semibold text-cyan-300">Healthcare</span>. I have extensive expertise in testing Client/Server, Web-based, and Mobile applications.
            </p>
            <p>
              I thrive on building high-performance systems and intuitive user experiences. My key areas of interest include data pipeline testing, automation frameworks, and applying AI to enhance testing approaches for summary, test case design, and ensuring consistency.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;