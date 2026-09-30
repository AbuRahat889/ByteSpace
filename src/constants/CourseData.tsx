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

export type CourseModule = {
  number: number;
  title: string;
  body: string;
};

export type Review = {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  role: string;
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
  includes: {
    icon: React.ReactNode;
    text: string;
  }[];
  keyPoints: string[];
  snapshots: string[];
  description: string[];
  lessons: LessonItem[];
  reviews: Review[];
  modules: CourseModule[];
  progress: { value: number };
  ratingBreakdown: Record<1 | 2 | 3 | 4 | 5, number>;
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
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M20 6H12L10 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V8C22 6.9 21.1 6 20 6ZM20 18H4V6H9.17L11.17 8H20V18ZM18 12H6V10H18V12ZM14 16H6V14H14V16Z"
            fill="#003BE2"
          />
        </svg>
      ),
      text: "Learning Resources",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M15 8V16H5V8H15ZM16 6H4C3.45 6 3 6.45 3 7V17C3 17.55 3.45 18 4 18H16C16.55 18 17 17.55 17 17V13.5L21 17.5V6.5L17 10.5V7C17 6.45 16.55 6 16 6Z"
            fill="#003BE2"
          />
        </svg>
      ),
      text: "Quality Lesson Videos",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path d="M18 12H14V13.5H18V12Z" fill="#003BE2" />
          <path d="M18 15H14V16.5H18V15Z" fill="#003BE2" />
          <path
            d="M20 7H15V4C15 2.9 14.1 2 13 2H11C9.9 2 9 2.9 9 4V7H4C2.9 7 2 7.9 2 9V20C2 21.1 2.9 22 4 22H20C21.1 22 22 21.1 22 20V9C22 7.9 21.1 7 20 7ZM11 4H13V9H11V4ZM20 20H4V9H9C9 10.1 9.9 11 11 11H13C14.1 11 15 10.1 15 9H20V20Z"
            fill="#003BE2"
          />
          <path
            d="M9 15C9.82843 15 10.5 14.3284 10.5 13.5C10.5 12.6716 9.82843 12 9 12C8.17157 12 7.5 12.6716 7.5 13.5C7.5 14.3284 8.17157 15 9 15Z"
            fill="#003BE2"
          />
          <path
            d="M11.08 16.18C10.44 15.9 9.74 15.75 9 15.75C8.26 15.75 7.56 15.9 6.92 16.18C6.36 16.42 6 16.96 6 17.57V18H12V17.57C12 16.96 11.64 16.42 11.08 16.18Z"
            fill="#003BE2"
          />
        </svg>
      ),
      text: "Certificate of Completion",
    },
    {
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
        >
          <path
            d="M11 14H9C9 9.03 13.03 5 18 5V7C14.13 7 11 10.13 11 14ZM18 11V9C15.24 9 13 11.24 13 14H15C15 12.34 16.34 11 18 11ZM7 4C7 2.89 6.11 2 5 2C3.89 2 3 2.89 3 4C3 5.11 3.89 6 5 6C6.11 6 7 5.11 7 4ZM11.45 4.5H9.45C9.21 5.92 7.99 7 6.5 7H3.5C2.67 7 2 7.67 2 8.5V11H8V8.74C9.86 8.15 11.25 6.51 11.45 4.5ZM19 17C20.11 17 21 16.11 21 15C21 13.89 20.11 13 19 13C17.89 13 17 13.89 17 15C17 16.11 17.89 17 19 17ZM20.5 18H17.5C16.01 18 14.79 16.92 14.55 15.5H12.55C12.75 17.51 14.14 19.15 16 19.74V22H22V19.5C22 18.67 21.33 18 20.5 18Z"
            fill="#003BE2"
          />
        </svg>
      ),
      text: "Private Consultation",
    },
  ],
  keyPoints: [
    "Foundational concepts",
    "Practical techniques you can use immediately",
    "Guided projects and useful examples",
    "A final project to add to your portfolio",
  ],
  snapshots: [
    "https://images.unsplash.com/photo-1555066931-4365d14bab8c",
    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
  ],
  description: [
    "This course combines clear explanations with practical exercises so you can build useful skills at your own pace.",
    "Follow the lessons from the fundamentals through a guided project, with examples that make each idea easier to apply.",
    "As you progress through the course, you'll ascend to higher levels of expertise, delving into the nuances of design principles that drive impactful creations. Uncover the secrets behind effective visual communication, exploring color theory, typography, and layout strategies that elevate your digital assets to new heights. Engage in hands-on exercises that reinforce your understanding, allowing you to apply these principles in practical scenarios.",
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
  modules: [
    {
      number: 1,
      title: "Foundations and course overview",
      body: "Understand the core ideas, tools, and workflow used throughout the course.",
    },
    {
      number: 2,
      title: "Building practical skills",
      body: "Apply the fundamentals through guided exercises and useful project examples.",
    },
    {
      number: 3,
      title: "Project development",
      body: "Bring the techniques together in a focused project you can continue developing.",
    },
  ],
  progress: { value: 35 },
  ratingBreakdown: { 5: 38, 4: 14, 3: 5, 2: 1, 1: 1 },
  reviews: [
    {
      id: "review-1",
      name: "Sarah M.",
      avatar: "https://randomuser.me/api/portraits/women/65.jpg",
      rating: 5,
      date: "2 weeks ago",
      role: "Verified learner",
      comment:
        "Incredibly clear and well-paced. I could apply the lessons immediately.",
    },
    {
      id: "review-2",
      name: "James L.",
      avatar: "https://randomuser.me/api/portraits/men/46.jpg",
      rating: 4,
      date: "1 month ago",
      role: "Verified learner",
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
