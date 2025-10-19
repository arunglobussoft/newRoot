
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { courses } from "@/lib/placeholder-data";
import { Badge } from "@/components/ui/badge";

export default function DashboardPage() {
  return (
    <div className="bg-muted/40 min-h-screen">
      <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
        <div className="space-y-8">
            <Card className="bg-gradient-to-r from-primary/80 to-primary text-primary-foreground">
                <CardContent className="p-6 flex items-center justify-between">
                    <div>
                        <h2 className="font-headline text-3xl font-bold">Welcome to Your Dashboard</h2>
                        <p className="mt-1">Explore courses and manage your learning journey.</p>
                    </div>
                    <Button asChild variant="secondary">
                        <Link href="/courses">Explore All Courses</Link>
                    </Button>
                </CardContent>
            </Card>

            <div>
              <h2 className="font-headline text-2xl font-semibold mb-6">Available Courses</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {courses.map((course) => (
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
            </div>
        </div>
      </div>
    </div>
  );
}
