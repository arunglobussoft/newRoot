
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Building, School, Briefcase, GraduationCap, User, Users, Rocket, Network } from "lucide-react";

const services = [
  {
    icon: <School className="w-12 h-12 text-accent" />,
    title: "College Training",
    description: "We partner with educational institutions to provide specialized IT training programs. Our curriculum is designed to bridge the gap between academic knowledge and industry demands, preparing students for successful careers in tech.",
    features: [
      {
        icon: <GraduationCap className="w-5 h-5 text-primary" />,
        text: "Job-ready skills development"
      },
      {
        icon: <Briefcase className="w-5 h-5 text-primary" />,
        text: "Internship and placement assistance"
      }
    ]
  },
  {
    icon: <Building className="w-12 h-12 text-accent" />,
    title: "Corporate Training",
    description: "Upskill your workforce with our customized corporate training solutions. We offer a range of courses in the latest technologies to help your team stay competitive and drive innovation within your organization.",
    features: [
      {
        icon: <Briefcase className="w-5 h-5 text-primary" />,
        text: "Tailored curriculum for business needs"
      },
      {
        icon: <GraduationCap className="w-5 h-5 text-primary" />,
        text: "Expert-led upskilling programs"
      }
    ]
  },
  {
    icon: <Briefcase className="w-12 h-12 text-accent" />,
    title: "Internship & Projects",
    description: "Gain real-world experience through our internship programs and hands-on projects. Build a strong portfolio and kickstart your career in the tech industry.",
    features: [
      {
        icon: <Rocket className="w-5 h-5 text-primary" />,
        text: "Real-world project experience"
      },
      {
        icon: <Network className="w-5 h-5 text-primary" />,
        text: "Connections with industry partners"
      }
    ]
  },
  {
    icon: <User className="w-12 h-12 text-accent" />,
    title: "Individual Training",
    description: "Personalized training programs for individuals looking to start or advance their career in IT. Get one-on-one mentorship and a learning path tailored to your goals.",
    features: [
      {
        icon: <GraduationCap className="w-5 h-5 text-primary" />,
        text: "Customized learning curriculum"
      },
      {
        icon: <Briefcase className="w-5 h-5 text-primary" />,
        text: "Flexible scheduling and support"
      }
    ]
  },
  {
    icon: <School className="w-12 h-12 text-accent" />,
    title: "School Training",
    description: "Introducing the next generation to technology. We offer foundational coding and IT workshops for school students to spark their interest in technology from a young age.",
    features: [
      {
        icon: <GraduationCap className="w-5 h-5 text-primary" />,
        text: "Engaging and age-appropriate content"
      },
      {
        icon: <Briefcase className="w-5 h-5 text-primary" />,
        text: "Introduction to future career paths"
      }
    ]
  },
  {
    icon: <Users className="w-12 h-12 text-accent" />,
    title: "Hire from Us",
    description: "Access a pool of pre-screened and job-ready candidates. Our graduates are equipped with practical skills and are ready to contribute to your team from day one.",
    features: [
      {
        icon: <GraduationCap className="w-5 h-5 text-primary" />,
        text: "Verified and skilled talent pool"
      },
      {
        icon: <Briefcase className="w-5 h-5 text-primary" />,
        text: "Streamlined hiring process"
      }
    ]
  }
];

export default function ServicesPage() {
  return (
    <div className="bg-muted/40">
      <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
        <div className="text-center space-y-4 mb-12">
          <h1 className="font-headline text-4xl md:text-5xl font-bold">Our Services</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Empowering students and professionals with cutting-edge IT training and placement solutions.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="flex flex-col hover:shadow-lg transition-shadow">
              <CardHeader className="items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">
                  {service.icon}
                </div>
                <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground text-center">{service.description}</p>
                {service.features && (
                    <div className="space-y-4 pt-6 mt-6 border-t">
                        <ul className="space-y-3">
                          {service.features.map((feature, fIndex) => (
                            <li key={fIndex} className="flex items-center gap-3">
                              {feature.icon}
                              <span className="text-muted-foreground">{feature.text}</span>
                            </li>
                          ))}
                        </ul>
                    </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
