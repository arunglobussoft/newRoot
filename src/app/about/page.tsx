
import Image from "next/image";
import { placeholderImages, teamMembers } from "@/lib/placeholder-data";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Eye, Goal } from "lucide-react";

export default function AboutPage() {
    const aboutImage = placeholderImages.find(img => img.id === "about-us");

    return (
        <div>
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
