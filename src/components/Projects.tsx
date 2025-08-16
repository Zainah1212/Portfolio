import { ExternalLink } from 'lucide-react';
import genaiPreview from '@/assets/genai-preview.jpg';
import travelPreview from '@/assets/travel-preview.jpg';

const Projects = () => {

  const projects = [
    {
      id: 1,
      title: "GenAI Classroom Project",
      description: "An educational AI tutor platform built with modern web technologies to provide personalized learning experiences.",
      technologies: ["React", "AI/ML", "Web Development"],
      liveLink: "https://zainah1212.github.io/edu-Tutor/",
      hasLiveDemo: true,
      category: "AI/ML",
      image: genaiPreview
    },
    {
      id: 2,
      title: "AI Travel Itinerary Generator",
      description: "Engineered a city-based AI itinerary planner that customizes travel plans based on time, mood, and preferences using GPT-4. Full-stack architecture with React frontend and FastAPI backend.",
      technologies: ["React", "FastAPI", "GPT-4", "Qloo API", "TailwindCSS"],
      liveLink: "https://travel-iternary-project-sywn.vercel.app/",
      hasLiveDemo: true,
      category: "Full-Stack",
      features: [
        "GPT-4 powered intelligent itinerary generation",
        "Qloo API integration for personalized activity suggestions",
        "Mobile-responsive UI with TailwindCSS",
        "Real-time customization based on user preferences",
        "Scalable modular architecture"
      ],
      image: travelPreview
    }
  ];

  const openProject = (project: typeof projects[0]) => {
    if (project.hasLiveDemo && project.liveLink) {
      window.open(project.liveLink, '_blank');
    }
  };


  return (
    <section id="projects" className="section-padding bg-background">
        <div className="container-width">
          <div className="text-center mb-16 animate-fadeIn">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
              Featured Projects
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Innovative solutions built with cutting-edge technologies
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="group glass rounded-2xl overflow-hidden hover-lift cursor-pointer transition-smooth animate-fadeIn"
                style={{ animationDelay: `${index * 0.2}s` }}
                onClick={() => openProject(project)}
              >
                <div className="aspect-video bg-gradient-card relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-hero opacity-60 group-hover:opacity-40 transition-opacity"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ExternalLink className="w-12 h-12 text-white group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="skill-badge px-3 py-1 text-sm font-medium">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-6 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="skill-badge px-3 py-1 rounded-full text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                  <div className="text-sm text-muted-foreground">
                      Live Demo Available
                    </div>
                    
                    <div className="flex gap-2">
                      {project.hasLiveDemo && (
                        <ExternalLink className="w-5 h-5 text-primary" />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
  );
};

export default Projects;