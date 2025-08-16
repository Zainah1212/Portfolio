import { ArrowDown } from 'lucide-react';
const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  return <section className="min-h-screen flex items-center justify-center gradient-hero relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden bg-slate-800">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-coral/20 rounded-full blur-3xl animate-float" style={{
        animationDelay: '2s'
      }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-foreground/5 rounded-full blur-2xl animate-float" style={{
        animationDelay: '4s'
      }}></div>
      </div>

      <div className="container-width section-padding text-center relative z-10 bg-slate-950">
        <div className="animate-fadeIn">
          <h1 className="text-6xl text-white mb-6 leading-tight md:text-5xl font-medium">
            Zainah Malak
            <br />
            <span className="text-white/90">Ahmed</span>
          </h1>
          
          <div className="text-xl md:text-2xl text-white/80 mb-8 max-w-4xl mx-auto leading-relaxed">
            <span className="inline-block">AI & ML Engineer</span>
            <span className="mx-4 text-coral">|</span>
            <span className="inline-block">Full-Stack Developer</span>
            <span className="mx-4 text-coral">|</span>
            <span className="inline-block">Problem Solver</span>
          </div>
          
          <p className="text-lg md:text-xl text-white/70 mb-12 max-w-3xl mx-auto">
            Building intelligent solutions with AI, ML, and modern web technologies. 
            Passionate about creating impactful applications that solve real-world problems.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button onClick={scrollToProjects} className="group glass px-8 py-4 rounded-full border border-white/20 hover:border-white/40 transition-smooth hover-lift text-white font-semibold">
              View My Work
              <ArrowDown className="ml-2 w-5 h-5 inline-block group-hover:translate-y-1 transition-transform" />
            </button>
            
            <a href="#contact" className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 transition-smooth border border-white/30 text-white font-semibold hover-lift">
              Get In Touch
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>;
};
export default Hero;