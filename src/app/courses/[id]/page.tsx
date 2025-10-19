
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Clock, BarChart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { courses } from "@/lib/placeholder-data";

export default function CourseDetailPage({ params }: { params: { id: string } }) {
  const course = courses.find((c) => c.id === params.id);

  if (!course) {
    notFound();
  }

  const features = [
    { icon: <BookOpen className="w-5 h-5" />, text: "Beginner Friendly" },
    { icon: <Clock className="w-5 h-5" />, text: "Approx. 20 hours" },
    { icon: <BarChart className="w-5 h-5" />, text: "Practical Skills" },
  ];

  return (
    <div className="bg-muted/40">
      <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            {course.image && (
              <div className="relative">
                <Image
                  src={course.image.imageUrl}
                  alt={course.image.description}
                  width={800}
                  height={450}
                  className="w-full h-auto object-cover rounded-lg shadow-lg"
                  data-ai-hint={course.image.imageHint}
                />
              </div>
            )}
            <div>
              <h1 className="font-headline text-4xl font-bold mb-4">{course.title}</h1>
              <p className="text-lg text-muted-foreground">{course.description}</p>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-2xl">What You'll Learn</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                    <li>Core concepts of {course.category} from the ground up.</li>
                    <li>Hands-on experience with real-world project scenarios.</li>
                    <li>Industry best practices and modern tooling.</li>
                    <li>How to prepare for technical interviews and job applications.</li>
                </ul>
              </CardContent>
            </Card>

          </div>
          <div className="sticky top-24 self-start">
            <Card className="overflow-hidden">
                <CardHeader className="bg-card">
                    <CardTitle className="font-headline text-2xl">Course Details</CardTitle>
                    <Badge variant="secondary" className="w-fit">{course.category}</Badge>
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                    <div className="space-y-3">
                        {features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-3 text-muted-foreground">
                            {feature.icon}
                            <span>{feature.text}</span>
                        </div>
                        ))}
                    </div>

                    <Button asChild size="lg" className="w-full bg-accent hover:bg-accent/90">
                        <Link href="/contact">
                            Enroll Now <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                    </Button>
                </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
