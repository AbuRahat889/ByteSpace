export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export type CourseType = {
  id: string;
  title: string;
  creator: string;
  image: string;
  categories: string[];
  featured?: boolean;
  level: CourseLevel;
  lessons: number;
  duration: string;
  comments: number;
  rating: number;
  price: number;
  students: string; // e.g. "26+"
};

export const FEATURED = "Featured";

export const categories: string[] = [
  FEATURED,
  "Music",
  "Drawing & Painting",
  "Marketing",
  "Animation",
  "Social Media",
  "UI/UX Design",
  "Creative Marketing",
  "Digital Illustration",
  "Film & Video",
  "Crafts",
  "Freelance & Entrepreneurship",
  "Graphic Design",
  "Photography",
  "Productivity",
  "Web Development",
  "Data Science",
  "Cooking",
  // revealed by "+ More"
  "Writing",
  "Fashion Design",
  "Interior Design",
  "Game Design",
  "Podcasting",
];

const base = {
  creator: "purepearl studio",
  level: "Beginner" as CourseLevel,
  lessons: 17,
  duration: "2 hours 16 mins",
  comments: 59,
  rating: 4.5,
  price: 25,
  students: "26+",
};

export const courses: CourseType[] = [
  {
    ...base,
    id: "figma-basic",
    title: "Learn Figma from Basic",
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=800&q=80",
    categories: ["UI/UX Design", "Graphic Design"],
    featured: true,
  },
  {
    ...base,
    id: "digital-asset",
    title: "Build Digital Asset",
    image:
      "https://images.unsplash.com/photo-1553484771-371a605b060b?auto=format&fit=crop&w=800&q=80",
    categories: ["Graphic Design", "Digital Illustration"],
    featured: true,
  },
  {
    ...base,
    id: "big-data",
    title: "The Power of Big Data",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    categories: ["Data Science", "Web Development"],
    featured: true,
  },
  {
    ...base,
    id: "productivity",
    title: "Balancing Productivity and Life",
    image:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80",
    categories: ["Productivity", "Freelance & Entrepreneurship"],
    featured: true,
  },
  {
    ...base,
    id: "money",
    title: "Mastering Money Management",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
    categories: ["Freelance & Entrepreneurship", "Productivity"],
    featured: true,
  },
  {
    ...base,
    id: "startup",
    title: "From Idea to Startup Success",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=800&q=80",
    categories: ["Freelance & Entrepreneurship", "Marketing"],
    featured: true,
  },
  {
    ...base,
    id: "sketching",
    title: "Sketching for Beginners",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80",
    categories: ["Drawing & Painting", "Digital Illustration"],
    featured: true,
  },
  {
    ...base,
    id: "motion",
    title: "Motion Design with After Effects",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80",
    categories: ["Animation", "Film & Video"],
    level: "Intermediate",
    featured: true,
  },
  {
    ...base,
    id: "social",
    title: "Grow Your Brand on Social Media",
    image:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80",
    categories: ["Social Media", "Marketing", "Creative Marketing"],
  },
  {
    ...base,
    id: "photo",
    title: "Portrait Photography Essentials",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
    categories: ["Photography"],
    featured: true,
  },
  {
    ...base,
    id: "react",
    title: "Build Websites with React",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80",
    categories: ["Web Development"],
    level: "Advanced",
  },
  {
    ...base,
    id: "beats",
    title: "Make Your First Beat",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80",
    categories: ["Music"],
  },
];
