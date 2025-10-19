import Link from "next/link";
import { Github, Twitter, Linkedin } from "lucide-react";
import { CodeRootLogo } from "./code-root-logo";
import { courseCategories } from "@/lib/placeholder-data";

export function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2" prefetch={false}>
                {/* <CodeRootLogo className="h-20 w-20 text-primary" /> */}
                <span className="font-headline text-xl font-semibold">Code Root</span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm">
              Code Root offers expert-led courses in software development and testing to help you land your next role in tech.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-headline font-semibold">Courses</h4>
            <ul className="space-y-1">
              <li><Link href={`/courses?category=${courseCategories.webDev}`} className="text-sm text-muted-foreground hover:text-primary">Web Development</Link></li>
              <li><Link href={`/courses?category=${courseCategories.manual}`} className="text-sm text-muted-foreground hover:text-primary">Manual Testing</Link></li>
              <li><Link href={`/courses?category=${courseCategories.automation}`} className="text-sm text-muted-foreground hover:text-primary">Automation Testing</Link></li>
              <li><Link href={`/courses?category=${courseCategories.pythonStack}`} className="text-sm text-muted-foreground hover:text-primary">Python Full Stack</Link></li>
              <li><Link href={`/courses?category=${courseCategories.mernStack}`} className="text-sm text-muted-foreground hover:text-primary">MERN Full Stack</Link></li>
              <li><Link href="/courses" className="text-sm text-muted-foreground hover:text-primary">All Courses</Link></li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-headline font-semibold">Services</h4>
            <ul className="space-y-1">
              <li><Link href="/services" className="text-sm text-muted-foreground hover:text-primary">College Training</Link></li>
              <li><Link href="/services" className="text-sm text-muted-foreground hover:text-primary">Corporate Training</Link></li>
              <li><Link href="/services" className="text-sm text-muted-foreground hover:text-primary">Internship &amp; Projects</Link></li>
              <li><Link href="/services" className="text-sm text-muted-foreground hover:text-primary">Individual Training</Link></li>
              <li><Link href="/services" className="text-sm text-muted-foreground hover:text-primary">Hire from Us</Link></li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-headline font-semibold">Company</h4>
            <ul className="space-y-1">
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary">About Us</Link></li>
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary">Contact Us</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Blog</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hovertext-primary">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between border-t pt-6 sm:flex-row">
            <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Code Root. All rights reserved.</p>
            <div className="flex items-center gap-4 mt-4 sm:mt-0">
                <Link href="#" className="text-muted-foreground hover:text-primary" aria-label="Github">
                    <Github className="w-5 h-5"/>
                </Link>
                <Link href="#" className="text-muted-foreground hover:text-primary" aria-label="Twitter">
                    <Twitter className="w-5 h-5"/>
                </Link>
                <Link href="#" className="text-muted-foreground hover:text-primary" aria-label="LinkedIn">
                    <Linkedin className="w-5 h-5"/>
                </Link>
            </div>
        </div>
      </div>
    </footer>
  );
}
