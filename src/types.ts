export interface ExamCategory {
  id: string; // e.g. "jee-main"
  name: string; // e.g. "JEE Main"
  fullName: string; // e.g. "Joint Entrance Examination - Main"
  icon: string; // Lucide icon name
  description: string;
  badge: string; // e.g. "Most Popular"
  subjectStreams: string[]; // e.g. ["Physics", "Chemistry", "Mathematics"]
  bundlePrice: number; // e.g. 349 (Pricing is now at the Exam Category level)
}

export interface SolutionPDF {
  id: string; // e.g. "jee-phy-2026"
  examId: string; // references ExamCategory.id
  title: string;
  subject: string;
  categoryFolder: "pyq" | "mock" | "book" | "tips"; // 'pyq' | 'mock' | 'book' | 'tips'
  yearRange: string; // e.g. "2020 - 2026"
  rating: number; // e.g. 4.9
  reviewCount: number;
  pages: number;
  size: string; // e.g. "4.2 MB"
  description: string;
  highlights: string[];
  isFeatured?: boolean;
  securePdfUrl?: string; // Secure backup Cloudinary/Gdrive path
  // Dynamic secure mockup content pages (prevents direct standard pdf linking while offering high-fidelity solution pages)
  samplePages: string[]; 
  solutionPages: string[]; // Content that unlocks post-purchase
}

export interface PurchasedProduct {
  productId: string;
  purchaseDate: string;
  transactionId: string;
}

export interface UserLibrary {
  purchasedIds: string[]; // List of solution PDF ids
  sessionEmail: string;
  sessionPhone: string;
}
