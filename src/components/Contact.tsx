import { Mail, Phone, MapPin, Github, Linkedin, Download } from 'lucide-react';
const Contact = () => {
  return <section id="contact" className="section-padding bg-background relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 right-10 w-64 h-64 bg-purple/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-coral/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container-width relative z-10">
        <div className="text-center mb-16 animate-fadeIn">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gradient">
            Let's Work Together
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to bring your next project to life? Let's discuss how we can create something amazing together.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="animate-slideInLeft">
            <h3 className="text-3xl font-bold mb-8">Get In Touch</h3>
            
            <div className="space-y-6">
              <a href="mailto:zainahmalak2005@gmail.com" className="flex items-center gap-4 glass p-6 rounded-2xl hover-lift transition-smooth group">
                <div className="p-3 bg-gradient-hero rounded-full text-white group-hover:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-muted-foreground">zainahmalak2005@gmail.com</p>
                </div>
              </a>

              <a href="tel:+917003018253" className="flex items-center gap-4 glass p-6 rounded-2xl hover-lift transition-smooth group">
                <div className="p-3 bg-gradient-hero rounded-full text-white group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-medium">Phone</p>
                  <p className="text-muted-foreground">+91 7003018253</p>
                </div>
              </a>

              <div className="flex items-center gap-4 glass p-6 rounded-2xl">
                <div className="p-3 bg-gradient-hero rounded-full text-white">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-medium">Location</p>
                  <p className="text-muted-foreground">West Bengal, India</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              
              
            </div>
          </div>

          <div className="animate-slideInRight space-y-8">
            <div className="glass p-8 rounded-2xl">
              <h4 className="text-2xl font-bold mb-6 text-gradient">
                Ready to Collaborate?
              </h4>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <p className="text-muted-foreground">
                    <span className="font-medium text-foreground">AI/ML Projects:</span> 
                    From ideation to deployment, I can help build intelligent solutions that solve real problems.
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <p className="text-muted-foreground">
                    <span className="font-medium text-foreground">Full-Stack Development:</span> 
                    Modern web applications with seamless user experiences and robust backends.
                  </p>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <p className="text-muted-foreground">
                    <span className="font-medium text-foreground">Consulting & Mentoring:</span> 
                    Guidance on AI implementation, career development, and technical problem-solving.
                  </p>
                </div>
              </div>

              
            </div>

            
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border text-center">
          
        </div>
      </div>
    </section>;
};
export default Contact;