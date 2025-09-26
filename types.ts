
export interface Product {
  id: number;
  type: 'image' | 'audio' | 'video' | 'slide' | 'quiz' | 'assistant';
  title: string;
  summary: string;
  features: string[];
  media: { type: 'image' | 'video'; src: string }[];
  cta: { text: string; link: string };
}

export interface Course {
  id: number;
  title: string;
  goals: string[];
  syllabus: { chapter: string; content: string }[];
  price: string;
  duration: string;
  mode: 'Online (Live)' | 'Tự học (Video)';
  scheduleSample: string;
  registerLink: string;
}

export interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  cover: string;
  contentHTML: string;
  tags: string[];
  date: string;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface GalleryItem {
  id: number;
  src: string;
  caption: string;
  type: 'image' | 'audio' | 'video' | 'slide' | 'quiz';
  quizData?: QuizQuestion[];
}

export interface QuizQuestion {
    question: string;
    options: string[];
    correctAnswer: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FaqCategory {
  category: string;
  items: FaqItem[];
}
