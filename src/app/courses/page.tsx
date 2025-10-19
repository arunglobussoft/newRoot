"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { courses, courseCategories } from "@/lib/placeholder-data";

export default function CoursesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("all");

  const categories = [
    { value: "all", label: "All Categories" },
    { value: courseCategories.webDev, label: courseCategories.webDev },
    { value: courseCategories.manual, label: courseCategories.manual },
    { value: courseCategories.automation, label: courseCategories.automation },
    { value: courseCategories.pythonStack, label: courseCategories.pythonStack },
    { value: courseCategories.mernStack, label: courseCategories.mernStack },
  ];

  const filteredCourses = courses.filter(course => {
    const matchesCategory = category === 'all' || course.category === category;
    const matchesSearch = searchTerm === '' || course.title.toLowerCase().includes(searchTerm.toLowerCase()) || course.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
      <div className="text-center space-y-4 mb-12">
        <h1 className="font-headline text-4xl md:text-5xl font-bold">Course Catalog</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Explore our expert-led courses and find the perfect one to advance your IT career.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input 
                type="search"
                placeholder="Search for courses..."
                className="pl-10 w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
        <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-full md:w-[240px]">
                <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
                {categories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
                ))}
            </SelectContent>
        </Select>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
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
                <p className="text-muted-foreground text-sm">{course.description}</p>
              </CardContent>
              <CardFooter>
                <Button asChild className="w-full bg-accent hover:bg-accent/90">
                  <Link href={`/courses/${course.id}`}>
                    View Details <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))
        ) : (
          <div className="col-span-full text-center py-16">
            <h3 className="text-2xl font-semibold text-muted-foreground">No courses found</h3>
            <p className="text-muted-foreground mt-2">Try adjusting your search or filter criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
}
