import { FaCode } from 'react-icons/fa6'
import { SiCodechef, SiCodeforces, SiHackerrank, SiLeetcode } from 'react-icons/si'

export const skillGroups = [
  { name: 'Languages', items: ['C', 'C++', 'Java', 'JavaScript', 'TypeScript', 'Python', 'HTML5', 'CSS3'] },
  { name: 'Frameworks & Libraries', items: ['React', 'Next.js', 'Node.js', 'Express', 'Flutter', 'Tailwind CSS', 'Framer Motion'] },
  { name: 'Databases', items: ['MongoDB', 'MySQL', 'PostgreSQL'] },
  { name: 'Tools & Platforms', items: ['Git', 'GitHub', 'Docker', 'Linux', 'Arduino', 'Postman', 'Figma', 'AWS'] },
]

export const profiles = [
  { name: 'Codeforces', username: 'Shahriarc224', url: 'https://codeforces.com/profile/Shahriarc224', icon: SiCodeforces },
  { name: 'HackerRank', username: 'shahriarc224', url: 'https://www.hackerrank.com/profile/shahriarc224', icon: SiHackerrank },
  { name: 'LeetCode', username: 'Shahriarc224', url: 'https://leetcode.com/u/Shahriarc224/', icon: SiLeetcode },
  { name: 'CodeChef', username: 'shahriarc224', url: 'https://www.codechef.com/users/shahriarc224', icon: SiCodechef },
  { name: 'Beecrowd', username: '936511', url: 'https://judge.beecrowd.com/en/profile/936511', icon: FaCode },
]

export const journeyEntries = [
  { title: 'Add your milestone', organization: 'Organization or institution', date: 'YEAR — YEAR', description: 'Replace this placeholder with a short description of your experience or achievement.' },
  { title: 'Add your milestone', organization: 'Organization or institution', date: 'YEAR — YEAR', description: 'Add another milestone here. Keep the title, organization, date range, and description concise.' },
  { title: 'Add your milestone', organization: 'Organization or institution', date: 'YEAR — PRESENT', description: 'Use this entry for a current activity, or remove it from the journeyEntries array.' },
]

export const socials = [
  { label: 'Facebook', href: 'https://www.facebook.com/shahriar.chowdhury.641274' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/md-shahriar-chowdhury-129778305/' },
  { label: 'Instagram', href: 'https://www.instagram.com/shahriar_tahin/' },
  { label: 'Pinterest', href: 'https://pin.it/4dYGp0Qfl' },
  { label: 'GitHub', href: 'https://github.com/shahriarc224' },
  { label: 'Reddit', href: 'https://www.reddit.com/user/sam_c224/?screen_view_count=1&ext-referrer=SEO' },
]

export type PortfolioProject = {
  title: string
  category: string
  description: string
  liveUrl?: string
  sourceUrl?: string
  videoUrl?: string
  screenshots?: [string?, string?]
  technologies?: string[]
}

export const projects: PortfolioProject[] = []

export const achievements = [
  {
    title: '5th International Robo Tech Olympiad',
    description: 'Awarded 2nd Runner-up in the Project Showcase (Senior Category) at the 5th International Robo Tech Olympiad 2025.',
    status: '2nd Runner-up',
    category: 'Project Showcase · Senior',
    year: '2025',
    images: [
      { src: '/Images/Achivements/5th%20international%20robo%20tech%20olympiad/508382310_1907151686730408_4338042875749306411_n.jpg', alt: 'Team members with their 2nd Runner-up awards at the 5th International Robo Tech Olympiad' },
      { src: '/Images/Achivements/5th%20international%20robo%20tech%20olympiad/2nd%20runner%20up%20in%205th%20international%20robotech%20olympiad.jpg', alt: 'Award poster for 2nd Runner-up in Project Showcase Senior' },
    ],
  },
  {
    title: 'National Robotics Championship 2025',
    description: 'Placed 3rd Runner-up in the Project Showcase at the National Robotics Championship 2025.',
    status: '3rd Runner-up',
    category: 'Project Showcase',
    year: '2025',
    images: [
      { src: '/Images/Achivements/NRC-2025/IMG_9707.jpg', alt: 'Team receiving the 3rd Runner-up award at the National Robotics Championship 2025' },
      { src: '/Images/Achivements/NRC-2025/3rd%20runner%20up%20in%20international%20robotics%20championship%202025%0A.jpg', alt: 'Team holding the National Robotics Championship 2025 third runner-up award' },
    ],
  },
]

export const newsArticle = {
  title: 'আন্তর্জাতিক রোবোটেক অলিম্পিয়াডে বিইউবিটি শিক্ষার্থীদের সাফল্য',
  date: 'June 21, 2025',
  paragraphs: [
    'পঞ্চম আন্তর্জাতিক রোবোটেক অলিম্পিয়াড ২০২৫-এ সাফল্য অর্জন করেছে বাংলাদেশ ইউনিভার্সিটি অব বিজনেস অ্যান্ড টেকনোলজির (বিইউবিটি) শিক্ষার্থীরা। গত ২১ জুন উত্তরা ইউনিভার্সিটি ক্যাম্পাসে অনুষ্ঠিত এ প্রতিযোগিতায় দেশ-বিদেশের মোট সত্তরটি শিক্ষাপ্রতিষ্ঠানের দেড়শোর বেশি দল অংশগ্রহণ করে, যেখানে মোট ১২ ক্যাটাগরিতে প্রতিযোগিতা অনুষ্ঠিত হয়।',
    'বিইউবিটির প্রতিনিধিত্বকারী দল ‘টিম বিইউবিটি’ আইডিয়া কম্পিটিশন ও প্রজেক্ট শোকেস, এই দুটি ক্যাটাগরিতে রানার আপ হয়। আইডিয়া কম্পিটিশন বিভাগে বিইউবিটির টিমের সদস্য ছিলেন আবু হুরাইরা আনসারী তানভীর, রাকিবুল হাসান বিজয়, শাখাওয়াত হোসেন এবং আসিফ আল আমিন। অপরদিকে প্রজেক্ট শোকেস বিভাগে টিম বিইউবিটির সদস্যরা ছিলেন শাখাওয়াত হোসেন, সাকিব চৌধুরী, শাহরিয়ার চৌধুরী, সাব্বির হোসেন এবং সাজেদুল ইসলাম।',
    'বিজয়ী দুটি দল সদস্যরা বিইউবিটির উপাচার্য প্রফেসর ড. এ বি এম শওকত আলীর সাথে সৌজন্য সাক্ষাৎ করে। উপাচার্য শিক্ষার্থীদের এ সাফল্যে আন্তরিক অভিনন্দন ও শুভেচ্ছা জানিয়ে বলেন, এই অর্জন আমাদের শিক্ষা ও প্রযুক্তি চর্চার মানকে এগিয়ে নেবে এবং আশা করি ভবিষ্যতে তারা আরও বড় মঞ্চে বাংলাদেশের মুখ উজ্জ্বল করবে।',
  ],
  publications: [
    { name: 'Somokal', image: '/Images/Achivements/Media%20/Somokal.png', alt: 'Somokal news article about BUBT students at the Robo Tech Olympiad', href: 'https://samakal.com/education/article/301784' },
    { name: 'Aker Potrika', image: '/Images/Achivements/Media%20/Ajker%20Potrika.png', alt: 'Ajker Potrika news article about BUBT students at the Robo Tech Olympiad', href: 'https://www.ajkerpatrika.com/education/campus/ajporgtyihtp9' },
  ],
}

export const newsletters = [
  { src: '/Images/Achivements/News-letter/WhatsApp%20Image%202026-11-04%20at%206.24.07%20PM.jpeg', alt: 'Newsletter feature 1' },
  { src: '/Images/Achivements/News-letter/WhatsApp%20Image%202026-11-04%20at%206.24.07%20PM%20(1).jpeg', alt: 'Newsletter feature 2' },
  { src: '/Images/Achivements/News-letter/WhatsApp%20Image%202026-11-04%20at%206.24.07%20PM%20(2).jpeg', alt: 'Newsletter feature 3' },
  { src: '/Images/Achivements/News-letter/WhatsApp%20Image%202026-11-04%20at%206.24.07%20PM%20(3).jpeg', alt: 'Newsletter feature 4' },
  { src: '/Images/Achivements/News-letter/WhatsApp%20Image%202026-11-04%20at%206.24.07%20PM%20(4).jpeg', alt: 'Newsletter feature 5' },
  { src: '/Images/Achivements/News-letter/WhatsApp%20Image%202026-11-04%20at%206.24.07%20PM%20(5).jpeg', alt: 'Newsletter feature 6' },
]

export const organizedEvents = [
  {
    title: 'Robotori STEAM Workshop',
    role: 'WORKSHOP',
    description: 'A workshop gathering centered around robotics and STEAM.',
    src: '/Images/Achivements/Volunteer/Robotori%20Steaming%20with%20workshop%20.jpeg',
    alt: 'Participants and organizers gathered at the Robotori STEAM workshop',
  },
  {
    title: 'FastRobox 1.0',
    role: 'VOLUNTEER',
    description: 'National Robotics & Tech Carnival.',
    src: '/Images/Achivements/Volunteer/Fast%20Robox%20valunteer.jpeg',
    alt: 'FastRobox 1.0 National Robotics and Tech Carnival volunteer badge',
  },
]

export const iotProjects = [
  {
    title: 'Smart Bottle · ESP32',
    category: 'SMART BOTTLE',
    description: 'Smart bottle prototype built with an ESP32.',
    src: '/Images/Achivements/IOT%20Projects/Smart%20Bottle%20with%20esp32%20.jpeg',
    alt: 'ESP32 smart bottle prototype with sensor wiring and a water container',
  },
  {
    title: 'Smart Bottle · Arduino',
    category: 'SMART BOTTLE',
    description: 'Arduino version of the smart bottle prototype.',
    src: '/Images/Achivements/IOT%20Projects/%20Smart%20Bottle%20with%20arduino%20.jpeg',
    alt: 'Arduino smart bottle prototype connected to a laptop for development',
  },
  {
    title: 'Traffic Control System',
    category: 'TRAFFIC SYSTEM',
    description: 'Electronics prototype for a traffic control system.',
    src: '/Images/Achivements/IOT%20Projects/Traffic%20Control%20System.jpeg',
    alt: 'Traffic control system electronics prototype with a lit indicator LED',
  },
]
