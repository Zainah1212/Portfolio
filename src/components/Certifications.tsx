import { ExternalLink, Award } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      id: 1,
      title: "Google Data Analytics Professional Certificate",
      issuer: "Google",
      description: "Comprehensive data analytics training covering data collection, analysis, and visualization.",
      technologies: ["Data Analytics", "SQL", "Tableau", "R"],
      link: null,
      category: "Analytics"
    },
    {
      id: 2,
      title: "PHP Programming",
      issuer: "LinkedIn Learning",
      description: "Complete PHP programming course covering web development fundamentals.",
      technologies: ["PHP", "Web Development"],
      link: "https://www.linkedin.com/learning/certificates/cad52f6dcd915b939fdf3985fb317a810887a5d175f6461059ba17feab96e4d0?trk=share_certificate",
      category: "Programming"
    },
    {
      id: 3,
      title: "HTML Essential Training",
      issuer: "LinkedIn Learning", 
      description: "Fundamental HTML skills for modern web development.",
      technologies: ["HTML", "Web Development"],
      link: "https://www.linkedin.com/learning/certificates/2dc99c2c84ff8ffc4598e891dea6a36d6e115cc3b6ce8614ad399e48e0be4198?trk=share_certificate",
      category: "Programming"
    },
    {
      id: 4,
      title: "SQL Essential Training",
      issuer: "LinkedIn Learning",
      description: "Comprehensive SQL training for database management and queries.",
      technologies: ["SQL", "Database Management"],
      link: "https://www.linkedin.com/learning/certificates/39d720c92c175cbf94cfe4c343d553350061c9cc888d010161e6a68f1fbf7c46?trk=share_certificate",
      category: "Database"
    },
    {
      id: 5,
      title: "Generative AI Fundamentals",
      issuer: "LinkedIn Learning",
      description: "Understanding the fundamentals of generative AI and its applications.",
      technologies: ["AI/ML", "Generative AI"],
      link: "https://www.linkedin.com/learning/certificates/9a2babbbec51ad2e8ce220848091d3c47d13bf4edd88befd48b47d89ef6385d9?trk=share_certificate",
      category: "AI/ML"
    },
    {
      id: 6,
      title: "Data Structures & Algorithms",
      issuer: "Udemy",
      description: "Comprehensive course on DSA using Python and C programming languages.",
      technologies: ["Python", "C", "Data Structures", "Algorithms"],
      link: "https://www.udemy.com/certificate/UC-7e48226c-1f99-41da-b93e-ca207b84c20d/",
      category: "Programming"
    }
  ];

  const openCertification = (cert: typeof certifications[0]) => {
    if (cert.link) {
      window.open(cert.link, '_blank');
    }
  };

  return (
    <section id="certifications" className="section-padding bg-muted/20">
      <div className="container-width">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            Certifications & Training
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Continuous learning through professional certifications and specialized training programs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={cert.id}
              className={`group glass rounded-2xl overflow-hidden hover-lift transition-smooth animate-fadeIn ${
                cert.link ? 'cursor-pointer' : ''
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => openCertification(cert)}
            >
              <div className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-gradient-hero rounded-lg text-white">
                    <Award className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="skill-badge px-3 py-1 text-sm font-medium">
                        {cert.category}
                      </span>
                      {cert.link && (
                        <ExternalLink className="w-4 h-4 text-primary group-hover:scale-110 transition-transform" />
                      )}
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {cert.title}
                </h3>
                
                <p className="text-primary/80 font-medium mb-3">
                  {cert.issuer}
                </p>
                
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {cert.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {cert.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="skill-badge px-2 py-1 rounded-full text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">
                    {cert.link ? 'View Certificate' : 'Completed'}
                  </span>
                  {cert.link && (
                    <div className="text-primary font-medium">
                      Click to view →
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;