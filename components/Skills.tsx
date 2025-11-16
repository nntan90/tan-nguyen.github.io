import React from 'react';
import { SeleniumIcon, JavaIcon, JavaScriptIcon, GitIcon, PostmanIcon, JiraIcon, MySqlIcon, AzureDevOpsIcon, CucumberIcon, TestNGIcon, MavenIcon, JenkinsIcon, SwaggerIcon, JmeterIcon, K6Icon, ManualTestingIcon } from './icons';

const skills = {
    "Automation Testing": [
        { name: "Selenium", icon: <SeleniumIcon /> },
        { name: "Cucumber", icon: <CucumberIcon /> },
        { name: "TestNG", icon: <TestNGIcon /> },
        { name: "Maven", icon: <MavenIcon /> },
        { name: "Jenkins", icon: <JenkinsIcon /> },
    ],
    "Programming": [
        { name: "Java", icon: <JavaIcon /> },
        { name: "Javascript", icon: <JavaScriptIcon /> },
    ],
    "API & Performance": [
        { name: "Postman", icon: <PostmanIcon /> },
        { name: "Swagger UI", icon: <SwaggerIcon /> },
        { name: "Jmeter", icon: <JmeterIcon /> },
        { name: "K6", icon: <K6Icon /> },
    ],
    "Tools & Others": [
        { name: "Git", icon: <GitIcon /> },
        { name: "SQL (MySQL, Postgres)", icon: <MySqlIcon /> },
        { name: "Jira", icon: <JiraIcon /> },
        { name: "Azure DevOps", icon: <AzureDevOpsIcon /> },
        { name: "Manual Testing", icon: <ManualTestingIcon /> },
    ]
};

const SkillCard: React.FC<{ name: string; icon: React.ReactNode | null }> = ({ name, icon }) => (
    <div className="cyber-card flex items-center justify-center space-x-3 rounded-lg p-4 transition-all duration-300 transform hover:-translate-y-1 glow-on-hover">
        {icon && <div className="w-6 h-6 flex-shrink-0 flex items-center justify-center">{icon}</div>}
        <span className="text-gray-200 font-medium text-center">{name}</span>
    </div>
);

const Skills: React.FC = () => {
    return (
        <section id="skills" className="py-20">
            <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-wider uppercase font-['Share_Tech_Mono']">Professional <span className="text-cyan-400 text-glow">Skillset</span></h2>
            </div>
            <div className="space-y-12">
                {Object.entries(skills).map(([category, skillList]) => (
                    <div key={category}>
                        <h3 className="text-2xl font-bold text-cyan-300 mb-6 text-center font-['Share_Tech_Mono'] tracking-widest">{category}</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 max-w-5xl mx-auto">
                            {skillList.map((skill, index) => (
                                <SkillCard key={index} name={skill.name} icon={skill.icon} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;