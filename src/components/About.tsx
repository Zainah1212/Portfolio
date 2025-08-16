import { GraduationCap, MapPin } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-width">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="animate-slideInLeft">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gradient">
              About Me
            </h2>
            
            <div className="space-y-6 text-lg leading-relaxed">
              <p className="text-muted-foreground">
                I'm a passionate AI & ML Engineer and Full-Stack Developer currently pursuing my B.Tech 
                in Computer Science with specialization in AI & ML from the University of Engineering 
                and Management, Kolkata. With a strong foundation in both theoretical concepts and 
                practical implementation, I love building intelligent solutions that make a difference.
              </p>
              
              <p className="text-muted-foreground">
                My journey in technology spans from developing AI-powered applications to creating 
                seamless full-stack experiences. I specialize in leveraging cutting-edge technologies 
                like TensorFlow, React, and various AI frameworks to solve complex problems and create 
                innovative solutions.
              </p>
              
              <p className="text-muted-foreground">
                Beyond coding, I'm actively involved in community service, event management, and 
                competitive programming. I believe in continuous learning and sharing knowledge 
                with the community.
              </p>
            </div>
          </div>
          
          <div className="animate-slideInRight space-y-8">
            <div className="glass p-8 rounded-2xl hover-lift">
              <div className="flex items-start gap-4 mb-4">
                <GraduationCap className="w-6 h-6 text-primary mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Education</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="font-medium">B.Tech in AI & ML</p>
                      <p className="text-muted-foreground">University of Engineering and Management, Kolkata</p>
                      <p className="text-sm text-primary">8.4 SGPA • Expected May 2026</p>
                    </div>
                    
                    <div>
                      <p className="font-medium">ISC (81%)</p>
                      <p className="text-muted-foreground">Jewish Girls' School, West Bengal</p>
                      <p className="text-sm text-primary">April 2022</p>
                    </div>
                    
                    <div>
                      <p className="font-medium">ICSE (75%)</p>
                      <p className="text-muted-foreground">Jewish Girls' School, West Bengal</p>
                      <p className="text-sm text-primary">April 2020</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="glass p-8 rounded-2xl hover-lift">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-primary mt-1" />
                <div>
                  <h3 className="text-xl font-semibold mb-2">Location</h3>
                  <p className="text-muted-foreground">West Bengal, India</p>
                  <p className="text-sm text-primary">Open to remote opportunities</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;