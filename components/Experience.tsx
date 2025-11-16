import React, { useEffect, useRef } from 'react';

const experiences = [
  {
    role: "QC Leader",
    company: "FPT Software",
    duration: "March 2024 - Present",
    description: "Leading QA for a large-scale data pipeline and migration project for a top Japanese airline.",
  },
  {
    role: "QA/QC Leader",
    company: "Laidon Company",
    duration: "March 2023 - March 2024",
    description: "Led a team of QA/QC engineers, designing and implementing quality control procedures for 10+ customers.",
  },
  {
    role: "QA/QC Leader",
    company: "Baspro Company",
    duration: "October 2020 - March 2023",
    description: "Managed quality for an ecosystem of e-commerce platforms including Sell Connect and Fulfilment Operation System.",
  },
  {
    role: "QA/QC Engineer",
    company: "TMA Solutions",
    duration: "May 2016 - October 2020",
    description: "Worked on projects like Vibrent Health and Iron Mountain, performing functional and regression testing.",
  },
  {
    role: "IT Support",
    company: "VNG Corp Company",
    duration: "Feb 2012 - Apr 2016",
    description: "Supported end-users with networking, troubleshooting, installation, and maintenance services.",
  },
];

const Experience: React.FC = () => {
    const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                    }
                });
            },
            {
                threshold: 0.1,
            }
        );

        const currentItems = itemsRef.current;
        currentItems.forEach((item) => {
            if (item) {
                observer.observe(item);
            }
        });

        return () => {
            currentItems.forEach((item) => {
                if (item) {
                    observer.unobserve(item);
                }
            });
        };
    }, []);

    return (
        <section id="experience" className="py-20">
            <div className="text-center mb-20">
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-wider uppercase font-['Share_Tech_Mono']">
                    Work <span className="text-cyan-400 text-glow">Experience</span>
                </h2>
            </div>

            <div className="timeline-container relative max-w-5xl mx-auto px-4">
                {experiences.map((exp, index) => (
                    <div
                        key={index}
                        ref={(el) => {
                            itemsRef.current[index] = el;
                        }}
                        className="timeline-item relative mb-12"
                    >
                        <div className={`w-full flex ${index % 2 === 0 ? 'justify-start' : 'md:justify-end'}`}>
                            <div className="w-full md:w-[calc(50%-1.5rem)]">
                                <div className="cyber-card p-6 rounded-lg shadow-lg relative">
                                    <div className={`hidden md:block absolute top-6 h-0.5 w-6 bg-cyan-400 ${index % 2 === 0 ? '-right-6' : '-left-6'}`}></div>
                                    <h3 className="text-xl font-bold text-cyan-300 mb-2">{exp.role}</h3>
                                    <p className="font-semibold text-gray-300 mb-2">{exp.company}</p>
                                    <p className="text-sm text-gray-500 mb-3 font-['Share_Tech_Mono']">{exp.duration}</p>
                                    <p className="text-gray-400 text-sm leading-relaxed">{exp.description}</p>
                                </div>
                            </div>
                        </div>
                        <div className="timeline-node"></div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Experience;