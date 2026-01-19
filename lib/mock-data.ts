export interface Comment {
  id: string;
  author: string;
  text: string;
  date: string;
  likes: number;
}

export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  content: string;
  image: string;
  date: string;
  author?: string;
  likes: number;
  rating: number;
  category: string;
  comments: Comment[];
  isUrgent?: boolean;
}

export interface GalleryImage {
  id: string;
  title: string;
  image: string;
  date: string;
  description: string;
}

export interface SocialLink {
  id: string;
  name: string;
  platform: string;
  url: string;
  icon: string;
  followers?: string;
}

export const newsArticles: NewsArticle[] = [
  {
    id: "1",
    title: "آخر التطورات السياسية في السودان",
    description: "تحديثات مهمة حول الأوضاع السياسية الحالية",
    content: "تشهد الساحة السياسية السودانية تطورات متسارعة في الفترة الأخيرة. حيث يتابع المواطنون السوداني بقلق الأحداث الجارية وتأثيراتها على الحياة اليومية.",
    image: "https://via.placeholder.com/400x300?text=السياسة",
    date: "2024-01-18",
    author: "محرر الأخبار",
    likes: 245,
    rating: 4.5,
    category: "سياسة",
    isUrgent: true,
    comments: [
      { id: "1", author: "أحمد", text: "خبر مهم جداً", date: "2024-01-18", likes: 12 },
      { id: "2", author: "فاطمة", text: "شكراً على التحديث", date: "2024-01-18", likes: 8 },
    ],
  },
  {
    id: "2",
    title: "أخبار اقتصادية هامة من السودان",
    description: "تحديثات اقتصادية مهمة تؤثر على المواطنين",
    content: "يشهد الاقتصاد السوداني تحديات عديدة في الفترة الحالية. وتركز صحيفة الشرق الدولية على تغطية أهم الأخبار الاقتصادية.",
    image: "https://via.placeholder.com/400x300?text=الاقتصاد",
    date: "2024-01-17",
    author: "محرر الاقتصاد",
    likes: 189,
    rating: 4.2,
    category: "اقتصاد",
    isUrgent: false,
    comments: [
      { id: "1", author: "علي", text: "معلومات قيمة", date: "2024-01-17", likes: 5 },
    ],
  },
  {
    id: "3",
    title: "أحداث رياضية مثيرة هذا الأسبوع",
    description: "تغطية شاملة للأحداث الرياضية",
    content: "يشهد عالم الرياضة السودانية أحداثاً مثيرة هذا الأسبوع. حيث تتنافس الفرق المختلفة على البطولات المحلية والإقليمية.",
    image: "https://via.placeholder.com/400x300?text=الرياضة",
    date: "2024-01-16",
    author: "محرر الرياضة",
    likes: 156,
    rating: 4.7,
    category: "رياضة",
    isUrgent: false,
    comments: [],
  },
  {
    id: "4",
    title: "فعاليات ثقافية وفنية متنوعة",
    description: "احتفالات ثقافية وفنية في العاصمة",
    content: "تشهد العاصمة الخرطوم فعاليات ثقافية وفنية متنوعة تجذب آلاف الزوار. حيث تعكس هذه الفعاليات الثراء الثقافي السوداني.",
    image: "https://via.placeholder.com/400x300?text=الثقافة",
    date: "2024-01-15",
    author: "محرر الثقافة",
    likes: 203,
    rating: 4.4,
    category: "ثقافة",
    isUrgent: false,
    comments: [
      { id: "1", author: "سارة", text: "فعاليات رائعة جداً", date: "2024-01-15", likes: 15 },
    ],
  },
  {
    id: "5",
    title: "أخبار صحية وطبية مهمة",
    description: "نصائح صحية وأخبار طبية حديثة",
    content: "يقدم قسم الصحة في صحيفة الشرق الدولية أحدث المعلومات الطبية والصحية. لمساعدة المواطنين على الحفاظ على صحتهم.",
    image: "https://via.placeholder.com/400x300?text=الصحة",
    date: "2024-01-14",
    author: "محرر الصحة",
    likes: 178,
    rating: 4.3,
    category: "صحة",
    isUrgent: false,
    comments: [],
  },
];

export const galleryImages: GalleryImage[] = [
  {
    id: "1",
    title: "صور من ولاية الخرطوم",
    image: "https://via.placeholder.com/300x300?text=الخرطوم",
    date: "2024-01-18",
    description: "مشاهد من العاصمة الخرطوم",
  },
  {
    id: "2",
    title: "صور من ولاية بورتسودان",
    image: "https://via.placeholder.com/300x300?text=بورتسودان",
    date: "2024-01-17",
    description: "مشاهد من مدينة بورتسودان الساحلية",
  },
  {
    id: "3",
    title: "صور من الأحداث الثقافية",
    image: "https://via.placeholder.com/300x300?text=الثقافة",
    date: "2024-01-16",
    description: "صور من الفعاليات الثقافية المختلفة",
  },
  {
    id: "4",
    title: "صور من الأحداث الرياضية",
    image: "https://via.placeholder.com/300x300?text=الرياضة",
    date: "2024-01-15",
    description: "صور من البطولات والمباريات الرياضية",
  },
];

export const socialLinks: SocialLink[] = [
  {
    id: "1",
    name: "صحيفة الشرق الدولية - الرقمية",
    platform: "Facebook",
    url: "https://www.facebook.com/GabasSudanElectronicNewspaper",
    icon: "facebook",
    followers: "155K",
  },
  {
    id: "2",
    name: "elsharq.electronic.newspaper",
    platform: "Instagram",
    url: "https://www.instagram.com/elsharq.electronic.newspaper",
    icon: "instagram",
    followers: "45K",
  },
  {
    id: "3",
    name: "AlshrqShyf21101",
    platform: "Twitter",
    url: "https://x.com/AlshrqShyf21101",
    icon: "twitter",
    followers: "28K",
  },
  {
    id: "4",
    name: "elsharg2030",
    platform: "TikTok",
    url: "https://tiktok.com/@elsharg2030",
    icon: "tiktok",
    followers: "12K",
  },
];

export const aboutInfo = {
  name: "صحيفة الشرق الدولية - الرقمية",
  description: "صحيفة إلكترونية سودانية متخصصة في تغطية الأخبار",
  location: "Port Sudan, Sudan",
  phone: "+249 91 071 8012",
  email: "gabas.Sudan@gmail.com",
  website: "el-sharq-int-dgt.com",
  founded: "2024",
  description_long: "صحيفة الشرق الدولية - الرقمية هي منصة إعلامية حديثة تسعى لتقديم محتوى إخباري عالي الجودة.",
};
