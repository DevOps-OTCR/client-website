import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, Target, Lightbulb, TrendingUp, Linkedin, Mail, Code2, Layers, Database, Workflow } from "lucide-react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Headshots (256px webp). A partner without `image` shows their initials.
import kavyaImg from "@/assets/kavya.webp";
import everettImg from "@/assets/everett.webp";
import rileyImg from "@/assets/riley.webp";
import kaleyImg from "@/assets/kaley.webp";
import vittoriaImg from "@/assets/vittoria.webp";
import arnavImg from "@/assets/arnav.webp";
import img2546 from "@/assets/IMG_2546.webp";

const About = () => {
  type Leader = {
    name: string;
    role: string;
    bio: string;
    education: string;
    linkedin?: string;
    email?: string;
    image?: string;
    objectPosition?: string;
  };

  // SP27 partner team, as announced in #announcements on 2026-12-28.
  const leadership: Leader[] = [
    {
      name: "Kavya Uppal",
      role: "Managing Partner",
      bio: "",
      education: "University of Illinois at Urbana-Champaign",
      email: "kuppa6@illinois.edu",
      linkedin: "https://www.linkedin.com/in/kavya-uppal/",
      image: kavyaImg,
    },
    {
      name: "Everett Liu",
      role: "Managing Partner",
      bio: "",
      education: "University of Illinois at Urbana-Champaign",
      email: "eliu14@illinois.edu",
      linkedin: "https://www.linkedin.com/in/everett-liu/",
      image: everettImg,
    },
    {
      name: "Riley Latimer",
      role: "Project Development Partner",
      bio: "",
      education: "University of Illinois at Urbana-Champaign",
      email: "rileyk1@illinois.edu",
      linkedin: "https://www.linkedin.com/in/riley-latimer-uiuc/",
      image: rileyImg,
    },
    {
      name: "Kaley Kingman",
      role: "Social Partner",
      bio: "",
      education: "University of Illinois at Urbana-Champaign",
      email: "kikik2@illinois.edu",
      linkedin: "https://www.linkedin.com/in/kaley-kingman/",
      image: kaleyImg,
    },
    {
      name: "Vittoria Gallina",
      role: "Professional Relations Partner",
      bio: "",
      education: "University of Illinois at Urbana-Champaign",
      email: "vg32@illinois.edu",
      linkedin: "https://www.linkedin.com/in/vittoria-gallina/",
      image: vittoriaImg,
    },
    {
      name: "Arnav Nagaich",
      role: "Tech Partner",
      bio: "",
      education: "University of Illinois at Urbana-Champaign",
      email: "nagaich2@illinois.edu",
      linkedin: "https://www.linkedin.com/in/arnav-nagaich-76400b2b2/",
      image: arnavImg,
    },
  ];

  const initials = (name: string) =>
    name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-subtle">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              About <span className="text-primary">OTCR Consulting</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              At OTCR Consulting, we are more than just a student-run organization — we are a powerhouse of ambition, strategy, and impact.
            </p>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-4 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What We Do
            </h2>
            <p className="text-xl text-muted-foreground max-w-5xl mx-auto">
              Based out of the University of Illinois Urbana-Champaign, we bring together top talent from across disciplines to deliver bold, data-driven solutions to clients. Whether we're helping a startup scale or a Fortune 500 rethink its strategy, we build with intent and execute with impact.
            </p>
          </div>

          <div className="flex justify-center mb-10">
            <img
              src={img2546}
              alt="OTCR lively"
              className="image-modern w-full max-w-2xl"
              style={{ maxHeight: 400 }}
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 shadow-medium hover:shadow-strong transition-all duration-300">
              <CardContent className="space-y-4">
                <div className="flex justify-center">
                  <div className="p-4 bg-gradient-primary rounded-full">
                    <Target size={32} className="text-primary-foreground" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground">Strategic Planning</h3>
                <p className="text-muted-foreground">
                  Comprehensive market analysis and strategic roadmap development
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 shadow-medium hover:shadow-strong transition-all duration-300">
              <CardContent className="space-y-4">
                <div className="flex justify-center">
                  <div className="p-4 bg-gradient-primary rounded-full">
                    <TrendingUp size={32} className="text-primary-foreground" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground">Growth Optimization</h3>
                <p className="text-muted-foreground">
                  Data-driven approaches to accelerate business growth and expansion
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 shadow-medium hover:shadow-strong transition-all duration-300">
              <CardContent className="space-y-4">
                <div className="flex justify-center">
                  <div className="p-4 bg-gradient-primary rounded-full">
                    <Lightbulb size={32} className="text-primary-foreground" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground">Innovation Consulting</h3>
                <p className="text-muted-foreground">
                  Digital transformation and innovation strategy implementation
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 shadow-medium hover:shadow-strong transition-all duration-300">
              <CardContent className="space-y-4">
                <div className="flex justify-center">
                  <div className="p-4 bg-gradient-primary rounded-full">
                    <Users size={32} className="text-primary-foreground" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground">Operational Excellence</h3>
                <p className="text-muted-foreground">
                  Process optimization and organizational efficiency improvements
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 shadow-medium hover:shadow-strong transition-all duration-300">
              <CardContent className="space-y-4">
                <div className="flex justify-center">
                  <div className="p-4 bg-gradient-primary rounded-full">
                    <Code2 size={32} className="text-primary-foreground" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground">Technology Consulting</h3>
                <p className="text-muted-foreground">
                  Technical strategy and delivery for technology clients, from architecture and system design to full-stack implementation
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 shadow-medium hover:shadow-strong transition-all duration-300">
              <CardContent className="space-y-4">
                <div className="flex justify-center">
                  <div className="p-4 bg-gradient-primary rounded-full">
                    <Layers size={32} className="text-primary-foreground" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground">Product Engineering</h3>
                <p className="text-muted-foreground">
                  Designing and maintaining the internal platforms OTCR runs on, from project dashboards to recruiting and knowledge systems
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 shadow-medium hover:shadow-strong transition-all duration-300">
              <CardContent className="space-y-4">
                <div className="flex justify-center">
                  <div className="p-4 bg-gradient-primary rounded-full">
                    <Database size={32} className="text-primary-foreground" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground">Data &amp; AI Solutions</h3>
                <p className="text-muted-foreground">
                  Applied data and AI engagements, including retrieval-based tools that turn firm and client knowledge into searchable insight
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center p-6 shadow-medium hover:shadow-strong transition-all duration-300">
              <CardContent className="space-y-4">
                <div className="flex justify-center">
                  <div className="p-4 bg-gradient-primary rounded-full">
                    <Workflow size={32} className="text-primary-foreground" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground">Automation &amp; Integration</h3>
                <p className="text-muted-foreground">
                  Connecting systems and automating workflows across the tools teams already rely on day to day
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Leadership Team
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Meet the minds driving the momentum — our leadership team brings vision, hustle, and heart to every step of the OTCR journey.
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-8">
            {leadership.map((leader) => (
              <Card key={leader.name} className="w-full md:w-[calc(50%_-_1rem)] lg:w-[calc(33.333%_-_1.333rem)] xl:w-[calc(25%_-_1.5rem)] p-6 shadow-medium hover:shadow-strong transition-all duration-300 border border-primary/20 hover:border-primary/40">
                <CardContent className="space-y-4">
                  <div className="w-full grid place-items-center mb-4">
                    <div className="w-24 h-24 rounded-full overflow-hidden shrink-0">
                      {leader.image ? (
                        <img
                          src={leader.image}
                          alt={leader.name}
                          className="w-full h-full block object-cover"
                          style={{ objectPosition: leader.objectPosition ?? "50% 50%" }}
                          loading="lazy"
                        />
                      ) : (
                        <div
                          className="w-full h-full grid place-items-center bg-[#13294B] text-white text-2xl font-semibold tracking-wide"
                          aria-hidden="true"
                        >
                          {initials(leader.name)}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-foreground text-center">{leader.name}</h3>
                  <div className="flex justify-center">
                    <Badge variant="secondary">{leader.role}</Badge>
                  </div>
                  
                  {leader.bio && (
                    <p className="text-sm text-muted-foreground text-center">{leader.bio}</p>
                  )}
                  
                  {(leader.linkedin || leader.email) && (
                  <div className="flex justify-center space-x-3 pt-2 border-t border-border">
                    {leader.linkedin && (
                      <a 
                        href={leader.linkedin} 
                        className="text-muted-foreground hover:text-primary transition-colors duration-300"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Linkedin size={18} />
                      </a>
                    )}
                    {leader.email && (
                      <a 
                        href={`mailto:${leader.email}`} 
                        className="text-muted-foreground hover:text-primary transition-colors duration-300"
                      >
                        <Mail size={18} />
                      </a>
                    )}
                  </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Join Our Team or Partner With Us
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Whether you're a talented student looking to gain consulting experience or a 
            business seeking strategic guidance, we'd love to connect.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="accent" size="lg" asChild>
              <Link to="/contact">Partner With Us</Link>
            </Button>
            <Button variant="outline" size="lg" className="text-white border-white hover:bg-white hover:text-primary" asChild>
              <Link to="/contact">Join Our Team</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
