import { Briefcase, Calendar, Users, Trophy, Award } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "NGO Volunteer Intern",
      company: "Top Trove Foundation",
      period: "June 2024 – July 2024",
      type: "Volunteer",
      achievements: [
        "Led community-driven initiatives, including feeding 100+ street animals and planting 50+ trees",
        "Coordinated with a team of 10+ volunteers for daily food distribution and medical aid",
        "Promoted environmental sustainability through hands-on conservation efforts"
      ]
    },
    {
      title: "AI & Cloud Virtual Internship",
      company: "Edunet Foundation (IBM Initiative)",
      period: "June 2024 – July 2024",
      type: "Technical",
      achievements: [
        "Trained and deployed AI-driven chatbot on IBM Cloud, automating 75%+ of user queries",
        "Built NLP-based intent recognition with 90% accuracy in understanding client queries",
        "Enhanced customer interaction speed by 50% using NLP and IBM Watson AI",
        "Implemented error-handling mechanisms, reducing failure rates by 30%"
      ]
    }
  ];

  const extraCurriculars = [
    {
      title: "Sponsorship Head",
      organization: "College Events & MUN Conferences",
      period: "Jan 2022 – Present",
      icon: <Users className="w-5 h-5" />,
      achievements: [
        "Directed sponsorship efforts for 3 consecutive years",
        "Secured partnerships with 25+ brands raising ₹1,50,000+ in funding",
        "Increased event revenue by 40% year-over-year",
        "Managed logistics for 5+ major events with 2,000+ attendees each"
      ]
    },
    {
      title: "Competitive Programming",
      organization: "College-Level Competitions",
      period: "Aug 2022 – Present",
      icon: <Trophy className="w-5 h-5" />,
      achievements: [
        "Specialized in data structures and optimization challenges",
        "Regular participation in online coding competitions",
        "Focus on algorithmic problem-solving"
      ]
    },
    {
      title: "Research Presentations",
      organization: "AI/ML Poster Competitions",
      period: "Ongoing",
      icon: <Award className="w-5 h-5" />,
      achievements: [
        "Designed and presented 5+ data-driven AI/ML research posters",
        "Showcased technical insights in various academic forums",
        "Focus on practical applications of machine learning"
      ]
    }
  ];

  const certifications = [
    {
      name: "Google Data Analytics Professional Certificate",
      issuer: "Google",
      icon: "📊"
    },
    {
      name: "Data Structures & Algorithms (Python, C)",
      issuer: "Udemy",
      icon: "💻"
    },
    {
      name: "PHP LinkedIn Learning",
      issuer: "LinkedIn Learning",
      icon: "🌐"
    },
    {
      name: "SQL Fundamentals",
      issuer: "Various Platforms",
      icon: "🗄️"
    }
  ];

  return (
    <section id="experience" className="section-padding bg-muted/20">
      <div className="container-width">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            Experience & Achievements
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Professional journey, leadership roles, and continuous learning
          </p>
        </div>

        {/* Professional Experience */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <Briefcase className="w-7 h-7 text-primary" />
            Professional Experience
          </h3>
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="glass p-8 rounded-2xl hover-lift animate-fadeIn"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h4 className="text-xl font-semibold text-primary mb-1">
                      {exp.title}
                    </h4>
                    <p className="text-lg font-medium mb-2">{exp.company}</p>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{exp.period}</span>
                  </div>
                </div>
                
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-muted-foreground">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Extra Curricular Activities */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8">Extra Curricular Activities</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {extraCurriculars.map((activity, index) => (
              <div
                key={index}
                className="glass p-6 rounded-2xl hover-lift animate-fadeIn"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className="p-2 bg-gradient-hero rounded-lg text-white">
                    {activity.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-primary mb-1">
                      {activity.title}
                    </h4>
                    <p className="text-sm text-muted-foreground mb-1">
                      {activity.organization}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {activity.period}
                    </p>
                  </div>
                </div>
                
                <ul className="space-y-2">
                  {activity.achievements.map((achievement, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 flex-shrink-0"></div>
                      <span className="text-sm text-muted-foreground">{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-2xl font-bold mb-8">Certifications & Training</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="glass p-6 rounded-2xl text-center hover-lift animate-fadeIn"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-3xl mb-3">{cert.icon}</div>
                <h4 className="font-semibold mb-2">{cert.name}</h4>
                <p className="text-sm text-muted-foreground">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;