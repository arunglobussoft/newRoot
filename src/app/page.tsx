
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ArrowRight, Bot, Target, Users, Zap, Eye, Goal } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { placeholderImages, courses, teamMembers } from "@/lib/placeholder-data";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export default function Home() {
  const heroImage = placeholderImages.find(img => img.id === "hero");
  const aboutImage = placeholderImages.find(img => img.id === "about-us");

  const featuredCourses = courses.slice(0, 4);

  const whyUsFeatures = [
    {
      icon: <Zap className="w-8 h-8 text-accent" />,
      title: "Cutting-Edge Curriculum",
      description: "Our curriculum is curated by industry experts to provide you with the most current and in-demand skills."
    },
    {
      icon: <Target className="w-8 h-8 text-accent" />,
      title: "Practical, Hands-On Learning",
      description: "Gain practical experience through real-world projects that prepare you for on-the-job challenges in your career."
    },
    {
      icon: <Users className="w-8 h-8 text-accent" />,
      title: "Expert Instructors",
      description: "Learn from seasoned professionals who bring years of real-world experience from leading tech companies."
    },
    {
      icon: <Bot className="w-8 h-8 text-accent" />,
      title: "AI-Powered Tools",
      "description": "Leverage our AI-powered tools to gain a competitive edge and accelerate your overall learning journey."
    }
  ];

  return (
    <div className="flex flex-col">
      <section className="relative w-full py-20 md:py-32 bg-background overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 z-10 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 text-center md:text-left">
              <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter">
                Advance Your Tech Career.
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto md:mx-0">
                Code Root provides career-focused training in software development and quality assurance. Our expert-led courses are designed to equip you with the practical skills needed to excel in the tech industry.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <Button asChild size="lg">
                  <Link href="/courses">
                    Explore Courses <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/contact">
                    Get in Touch
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative h-64 md:h-auto">
              {heroImage && 
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  width={600}
                  height={400}
                  className="rounded-lg shadow-2xl object-cover mx-auto"
                  data-ai-hint={heroImage.imageHint}
                />
              }
            </div>
          </div>
        </div>
      </section>

      <section id="featured-courses" className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Featured Courses</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Get started with our most popular courses and kickstart your journey in tech.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
             {featuredCourses.map((course) => (
                  <Card key={course.id} className="flex flex-col overflow-hidden hover:shadow-xl transition-shadow duration-300">
                    {course.image && (
                      <div className="relative">
                        <Image
                          src={course.image.imageUrl}
                          alt={course.image.description}
                          width={400}
                          height={225}
                          className="w-full h-48 object-cover"
                          data-ai-hint={course.image.imageHint}
                        />
                        <Badge variant="default" className="absolute top-2 right-2 bg-primary/80 backdrop-blur-sm">{course.category}</Badge>
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="font-headline text-xl h-14">{course.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-muted-foreground text-sm line-clamp-3">{course.description}</p>
                    </CardContent>
                    <CardFooter>
                      <Button asChild className="w-full bg-accent hover:bg-accent/90">
                        <Link href={`/courses/${course.id}`}>
                          View Details <ArrowRight className="ml-2 w-4 h-4" />
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
          </div>
           <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link href="/courses">
                View All Courses <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section id="why-us" className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-headline text-3xl md:text-4xl font-bold">Why Choose Code Root?</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We provide the tools and support you need to succeed in the competitive tech landscape.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyUsFeatures.map((feature, index) => (
              <div key={index} className="text-center p-4">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4 mx-auto">
                  {feature.icon}
                </div>
                <h3 className="font-headline text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about-us" className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-last md:order-first">
            {aboutImage && (
                <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                width={600}
                height={400}
                className="rounded-lg shadow-xl"
                data-ai-hint={aboutImage.imageHint}
                />
            )}
            </div>
            <div>
            <h2 className="font-headline text-3xl md:text-4xl font-bold mb-4">About Code Root</h2>
            <p className="text-muted-foreground mb-4">
                Code Root was founded with a simple mission: to bridge the gap between aspiring IT professionals and their dream careers. We saw a need for high-quality, practical, and affordable online education that directly addresses the skills employers are looking for.
            </p>
            <p className="text-muted-foreground">
                Our team of industry experts and passionate educators is dedicated to creating courses that are not only informative but also engaging and career-focused. We believe in learning by doing, and our curriculum is packed with real-world projects and hands-on exercises.
            </p>
            </div>
        </div>
        </div>
      </section>

      <section id="meet-the-team" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
              <h2 className="font-headline text-3xl md:text-4xl font-bold">Meet Our Team</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              The passionate individuals dedicated to your success.
              </p>
          </div>
          <div className="grid sm:grid-cols-1 md:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
              <Card key={index} className="text-center">
                  <CardContent className="pt-6">
                  {member.image && (
                      <Avatar className="w-32 h-32 mx-auto mb-4">
                      <AvatarImage src={member.image.imageUrl} alt={member.name} data-ai-hint={member.image.imageHint} />
                      <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                  )}
                  <h3 className="font-headline text-xl font-semibold">{member.name}</h3>
                  <p className="text-primary">{member.title}</p>
                  </CardContent>
              </Card>
              ))}
          </div>
          </div>
      </section>

      <section id="mission-vision" className="py-16 md:py-24 bg-card">
          <div className="container mx-auto px-4 md:px-6">
              <div className="text-center space-y-4 mb-12">
                  <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Guiding Principles</h2>
                  <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  The core beliefs that drive our commitment to student success.
                  </p>
              </div>
              <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
                  <div className="flex gap-6">
                  <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                      <Goal className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                      <h3 className="font-headline text-2xl font-semibold mb-2">Our Mission</h3>
                      <p className="text-muted-foreground">
                      To empower individuals with the practical skills and confidence needed to excel in the tech industry. We are committed to providing accessible, high-quality education that bridges the gap between ambition and opportunity.
                      </p>
                  </div>
                  </div>
                  <div className="flex gap-6">
                  <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                      <Eye className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                      <h3 className="font-headline text-2xl font-semibold mb-2">Our Vision</h3>
                      <p className="text-muted-foreground">
                      To be the leading online platform for career-focused IT training, recognized for our cutting-edge curriculum and unwavering dedication to student success in a world powered by technology.
                      </p>
                  </div>
                  </div>
              </div>
          </div>
      </section>

    </div>
  );
}
