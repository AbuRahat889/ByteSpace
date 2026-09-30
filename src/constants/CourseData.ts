export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export type CourseType = {
  id: string;
  title: string;
  creator: string;
  image: string;
  categories: string[];
  featured?: boolean;
  level: CourseLevel;
  lessonCount: number;
  duration: string;
  comments: number;
  rating: number;
  price: number;
  students: string; // e.g. "26+"
};

export type LessonItem = {
  id: string;
  number: number;
  title: string;
  duration: string;
  locked?: boolean;
};

export type Review = {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
};

export type CourseDetail = CourseType & {
  subtitle: string;
  reviewCount: number;
  creatorName: string;
  creatorAvatar: string;
  creatorBio: string;
  totalLessons: number;
  totalDuration: string;
  videoThumbnail: string;
  includes: string[];
  keyPoints: string[];
  snapshots: string[];
  description: string[];
  lessons: LessonItem[];
  reviews: Review[];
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
  lessonCount: 17,
  duration: "2 hours 16 mins",
  comments: 59,
  rating: 4.5,
  price: 25,
  students: "26+",
};

const detailBase = {
  subtitle: "Learn practical skills with expert guidance and real projects.",
  reviewCount: 59,
  creatorName: "purepearl studio",
  creatorAvatar: "https://randomuser.me/api/portraits/women/44.jpg",
  creatorBio:
    "Build confidence through clear lessons, practical exercises, and guidance from an experienced creator.",
  totalLessons: 17,
  totalDuration: "2 hours 16 mins",
  videoThumbnail: "",
  includes: [
    "Learning Resources",
    "Quality Lesson Videos",
    "Certificate of Completion",
    "Private Consultation",
  ],
  keyPoints: [
    "Foundational concepts",
    "Practical techniques you can use immediately",
    "Guided projects and useful examples",
    "A final project to add to your portfolio",
  ],
  snapshots: [],
  description: [
    "This course combines clear explanations with practical exercises so you can build useful skills at your own pace.",
    "Follow the lessons from the fundamentals through a guided project, with examples that make each idea easier to apply.",
  ],
  lessons: Array.from({ length: 7 }, (_, index) => ({
    id: `lesson-${index + 1}`,
    number: index + 1,
    title: [
      "Introduction and course overview",
      "Core concepts and tools",
      "Building your first project",
      "Refining your workflow",
      "Common mistakes to avoid",
      "Practical project walkthrough",
      "Final project and next steps",
    ][index],
    duration: `${12 + index * 3} mins`,
    locked: index > 2,
  })),
  reviews: [
    {
      id: "review-1",
      name: "Sarah M.",
      avatar: "https://randomuser.me/api/portraits/women/65.jpg",
      rating: 5,
      date: "2 weeks ago",
      comment:
        "Incredibly clear and well-paced. I could apply the lessons immediately.",
    },
    {
      id: "review-2",
      name: "James L.",
      avatar: "https://randomuser.me/api/portraits/men/46.jpg",
      rating: 4,
      date: "1 month ago",
      comment:
        "A great mix of theory and hands-on practice with useful examples.",
    },
  ],
};

export const courses: CourseDetail[] = [
  {
    ...detailBase,
    ...base,
    id: "figma-basic",
    title: "Learn Figma from Basic",
    image:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=800&q=80",
    categories: ["UI/UX Design", "Graphic Design"],
    featured: true,
    videoThumbnail:
      "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=80",
  },
  {
    ...detailBase,
    ...base,
    id: "digital-asset",
    title: "Build Digital Asset",
    image:
      "https://images.unsplash.com/photo-1553484771-371a605b060b?auto=format&fit=crop&w=800&q=80",
    categories: ["Graphic Design", "Digital Illustration"],
    featured: true,
    videoThumbnail:
      "https://images.unsplash.com/photo-1553484771-371a605b060b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    ...detailBase,
    ...base,
    id: "big-data",
    title: "The Power of Big Data",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    categories: ["Data Science", "Web Development"],
    featured: true,
    videoThumbnail:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
  },
  {
    ...detailBase,
    ...base,
    id: "productivity",
    title: "Balancing Productivity and Life",
    image:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=800&q=80",
    categories: ["Productivity", "Freelance & Entrepreneurship"],
    featured: true,
    videoThumbnail:
      "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80",
  },
  {
    ...detailBase,
    ...base,
    id: "money",
    title: "Mastering Money Management",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80",
    categories: ["Freelance & Entrepreneurship", "Productivity"],
    featured: true,
    videoThumbnail:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    ...detailBase,
    ...base,
    id: "startup",
    title: "From Idea to Startup Success",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=800&q=80",
    categories: ["Freelance & Entrepreneurship", "Marketing"],
    featured: true,
    videoThumbnail:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80",
  },
  {
    ...detailBase,
    ...base,
    id: "sketching",
    title: "Sketching for Beginners",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80",
    categories: ["Drawing & Painting", "Digital Illustration"],
    featured: true,
    videoThumbnail:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80",
  },
  {
    ...detailBase,
    ...base,
    id: "motion",
    title: "Motion Design with After Effects",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80",
    categories: ["Animation", "Film & Video"],
    level: "Intermediate",
    featured: true,
    videoThumbnail:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80",
  },
  {
    ...detailBase,
    ...base,
    id: "social",
    title: "Grow Your Brand on Social Media",
    image:
      "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80",
    categories: ["Social Media", "Marketing", "Creative Marketing"],
  },
  {
    ...detailBase,
    ...base,
    id: "photo",
    title: "Portrait Photography Essentials",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
    categories: ["Photography"],
    featured: true,
    videoThumbnail:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80",
  },
  {
    ...detailBase,
    ...base,
    id: "react",
    title: "Build Websites with React",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80",
    categories: ["Web Development"],
    level: "Advanced",
    videoThumbnail:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80",
  },
  {
    ...detailBase,
    ...base,
    id: "beats",
    title: "Make Your First Beat",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80",
    categories: ["Music"],
    videoThumbnail:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80",
  },
];

export function getCourseBySlug(slug: string) {
  return courses.find((course) => course.id === slug);
}
