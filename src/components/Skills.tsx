import { Code, Brain, BarChart3, Database, BookOpen } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code className="w-6 h-6" />,
      skills: ["Python", "Java", "SQL", "C", "MATLAB", "HTML", "CSS", "React"]
    },
    {
      title: "Machine Learning & AI",
      icon: <Brain className="w-6 h-6" />,
      skills: ["TensorFlow", "Keras", "Scikit-Learn", "Deep Learning", "OpenCV", "NLP"]
    },
    {
      title: "Data Processing & Visualization",
      icon: <BarChart3 className="w-6 h-6" />,
      skills: ["Pandas", "NumPy", "Matplotlib", "Seaborn"]
    },
    {
      title: "Databases & Tools",
      icon: <Database className="w-6 h-6" />,
      skills: ["MySQL", "Excel"]
    },
    {
      title: "Core Subjects",
      icon: <BookOpen className="w-6 h-6" />,
      skills: ["DBMS", "DSA", "Operating System"]
    }
  ];

  return (
    <section id="skills" className="section-padding bg-muted/20">
      <div className="container-width">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            Skills & Expertise
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit built through continuous learning and hands-on experience
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="glass p-8 rounded-2xl hover-lift animate-fadeIn"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-gradient-hero rounded-lg text-white">
                  {category.icon}
                </div>
                <h3 className="text-xl font-semibold">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="skill-badge px-3 py-1 rounded-full text-sm font-medium transition-smooth hover:scale-105"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="glass p-8 rounded-2xl inline-block">
            <h3 className="text-2xl font-bold mb-4 text-gradient">Always Learning</h3>
            <p className="text-muted-foreground max-w-lg">
              Technology evolves rapidly, and so do I. Currently exploring advanced AI techniques, 
              cloud computing, and modern web development frameworks.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;