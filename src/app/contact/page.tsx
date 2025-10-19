
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin } from "lucide-react";
import { ContactForm } from "@/components/shared/contact-form";

export default function ContactPage() {
  return (
    <div className="bg-muted/40">
        <div className="container mx-auto px-4 py-12 md:px-6 md:py-16">
        <div className="text-center space-y-4 mb-12">
            <h1 className="font-headline text-4xl md:text-5xl font-bold">Get in Touch</h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Have questions about our courses or enrollment? We're here to help.
            </p>
        </div>

        <Card className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 md:divide-x">
                <div className="p-6 md:p-8">
                    <CardHeader className="p-0 mb-6">
                        <CardTitle className="font-headline text-2xl">Contact Information</CardTitle>
                        <CardDescription>You can also reach us directly through the channels below.</CardDescription>
                    </CardHeader>
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                                <Mail className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-semibold">Email</h3>
                                <a href="mailto:hello@drcoding.com" className="text-muted-foreground hover:text-primary">hello@drcoding.com</a>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                                <Phone className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-semibold">Phone</h3>
                                <span className="text-muted-foreground">(123) 456-7890</span>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                             <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                                <MapPin className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-semibold">Office Address</h3>
                                <span className="text-muted-foreground">123 Innovation Drive<br/>Tech City, TX 12345</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-6 md:p-8 border-t md:border-t-0">
                     <CardHeader className="p-0 mb-6">
                        <CardTitle className="font-headline text-2xl">Send us a Message</CardTitle>
                        <CardDescription>Fill out the form and our team will get back to you within 24 hours.</CardDescription>
                    </CardHeader>
                    <ContactForm />
                </div>
            </div>
        </Card>
        </div>
    </div>
  );
}
