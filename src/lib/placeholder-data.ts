
import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

// Helper to get image by ID
const getImage = (id: string): ImagePlaceholder | undefined => PlaceHolderImages.find(img => img.id === id);

export const courseCategories = {
  webDev: "Web Development",
  manual: "Manual Testing",
  automation: "Automation Testing",
  pythonStack: "Python Full Stack",
  mernStack: "MERN Full Stack",
};

export const courses = [
  {
    id: "dev-01",
    title: "JavaScript for Beginners",
    category: courseCategories.webDev,
    description: "Master the fundamentals of JavaScript, the language of the web.",
    image: getImage("course-js-101"),
  },
  {
    id: "dev-02",
    title: "Advanced React & State Management",
    category: courseCategories.webDev,
    description: "Deep dive into React, hooks, context, and modern state management libraries.",
    image: getImage("course-react-adv"),
  },
  {
    id: "python-01",
    title: "Python Full Stack Development",
    category: courseCategories.pythonStack,
    description: "Build robust and scalable web applications using Python with Django.",
    image: getImage("course-python-backend"),
  },
  {
    id: "manual-01",
    title: "QA Fundamentals & Theory",
    category: courseCategories.manual,
    description: "Learn the core principles of software quality assurance and testing.",
    image: getImage("course-qa-fundamental"),
  },
  {
    id: "manual-02",
    title: "Effective Test Planning & Design",
    category: courseCategories.manual,
    description: "Create structured test plans, cases, and strategies for any project.",
    image: getImage("course-test-planning"),
  },
  {
    id: "auto-01",
    title: "Selenium WebDriver Mastery",
    category: courseCategories.automation,
    description: "Automate web browser testing with the industry-standard Selenium.",
    image: getImage("course-selenium-mastery"),
  },
  {
    id: "auto-02",
    title: "End-to-End Testing with Cypress",
    category: courseCategories.automation,
    description: "Build and run fast, easy, and reliable tests for anything that runs in a browser.",
    image: getImage("course-cypress-e2e"),
  },
  {
    id: "mern-01",
    title: "MERN Full Stack Development",
    category: courseCategories.mernStack,
    description: "Master the MERN stack (MongoDB, Express, React, Node.js) to build modern web applications.",
    image: getImage("course-api-testing"),
  },
];

export const teamMembers = [
    {
      name: "Abhilash",
      title: "Lead React Developer & Trainer",
      image: getImage("team-member-1"),
    },
    {
      name: "Arun Kumar",
      title: "Lead Node.js Developer & Trainer",
      image: getImage("team-member-2"),
    },
    {
      name: "John",
      title: "Lead Node.js Developer & Trainer",
      image: getImage("team-member-3"),
    },
];

export const dashboardCourses = [
  {
    ...courses[0],
    progress: 75,
  },
  {
    ...courses[4],
    progress: 40,
  },
  {
    ...courses[6],
    progress: 15,
  },
];

export const placeholderImages = PlaceHolderImages;
