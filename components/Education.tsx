
import React from 'react';

const education = [
    {
        course: "Fullstack Selenium in Java (Basic to Advance)",
        institution: "Automation FC",
        year: "2020",
    },
    {
        course: "Fresher Tester Certificate",
        institution: "TVN Testing",
        year: "2016",
    },
    {
        course: "CCNA & MCSA Certificates",
        institution: "Computer Science Center, VNU-HCM",
        year: "2014",
    },
    {
        course: "Bachelor's Degree, IT Networking",
        institution: "University of Industry – HCM City",
        year: "2012",
    },
];

const Education: React.FC = () => {
    return (
        <section id="education" className="py-20">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-bold">EDUCATION <span className="text-indigo-400">HISTORY</span></h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {education.map((edu, index) => (
                    <div key={index} className="bg-gray-800/50 p-6 rounded-lg shadow-md border border-gray-700 flex items-center space-x-4">
                        <div className="bg-indigo-600/30 text-indigo-300 p-4 rounded-full">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v11.494m-5.45-6.892L12 12l5.45-2.639M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold text-indigo-300">{edu.course}</h3>
                            <p className="text-gray-400">{edu.institution}</p>
                            <p className="text-gray-500 text-sm">{edu.year}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Education;
