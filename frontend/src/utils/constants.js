export const provinces = [
  'Punjab', 'Sindh', 'Khyber Pakhtunkhwa (KPK)', 
  'Balochistan', 'Azad Jammu & Kashmir (AJK)', 
  'Gilgit-Baltistan', 'Islamabad Capital Territory', 'Others'
];

export const cities = {
  Punjab: [
    'Lahore', 'Faisalabad', 'Rawalpindi', 'Gujranwala', 'Multan', 'Sialkot',
    'Bahawalpur', 'Sargodha', 'Rahim Yar Khan', 'Sheikhupura', 'Jhelum',
    'Gujrat', 'Dera Ghazi Khan', 'Okara', 'Kasur', 'Vehari', 'Chakwal',
    'Mianwali', 'Bhakkar', 'Khanewal', 'Muzaffargarh', 'Toba Tek Singh',
    'Hafizabad', 'Narowal', 'Layyah', 'Lodhran', 'Rajanpur', 'Pakpattan',
    'Bahawalnagar', 'Khushab', 'Attock', 'Nankana Sahib'
  ],
  Sindh: [
    'Karachi', 'Hyderabad', 'Sukkur', 'Larkana', 'Nawabshah (Shaheed Benazirabad)',
    'Mirpur Khas', 'Thatta', 'Dadu', 'Badin', 'Jacobabad', 'Shikarpur',
    'Khairpur', 'Umerkot', 'Tando Allahyar', 'Tando Muhammad Khan', 'Ghotki',
    'Matiari', 'Jamshoro'
  ],
  'Khyber Pakhtunkhwa': ['Peshawar', 'Mardan', 'Abbottabad', 'Mingora', 'Kohat', 'Bannu', 'Dera Ismail Khan', 'Swabi', 'Charsadda', 'Nowshera', 'Mansehra', 'Haripur', 'Batkhela', 'Timergara', 'Parachinar'],
  'Balochistan': ['Quetta', 'Turbat', 'Khuzdar', 'Chaman', 'Sibi', 'Zhob', 'Gwadar', 'Dera Murad Jamali', 'Loralai', 'Panjgur', 'Kalat', 'Pasni', 'Nushki', 'Mastung'],
  'Islamabad Capital Territory': ['Islamabad'],
  'Gilgit-Baltistan': ['Gilgit', 'Skardu', 'Hunza', 'Nagar', 'Ghanche', 'Astore', 'Diamer', 'Ghizer', 'Kharmang', 'Shigar'],
  'Azad Jammu and Kashmir': ['Muzaffarabad', 'Mirpur', 'Rawalakot', 'Kotli', 'Bhimber', 'Bagh', 'Palandri', 'Havali', 'Neelum Valley']
};
  // Add other provinces similarly...

export const educationLevels = [
  'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10',
  'First Year (F.A/F.Sc/I.Com/ICS)', 'Second Year (F.A/F.Sc/I.Com/ICS)',
  'B.A', 'B.Sc', 'B.Com', 'BBA', 'BS', 'LLB', 'MBBS', 'BDS',
  'DVM', 'B.Ed', 'Pharmacy-D', 'B.Tech', 'Engineering',
  'M.A', 'M.Sc', 'M.Com', 'MBA', 'M.Ed', 'MS/M.Phil', 'LLM',
  'PhD', 'DAE', 'Technical/Diploma', 'Hafiz/Hafiza',
  'Aalim/Aalima', 'Freelancer', 'Professional', 'Entrepreneur',
  'Other'
];

export const passions = [
  'Entrepreneurship & Startups',
  'Technology & AI',
  'Media & Communication',
  'Education & Teaching',
  'Health & Wellness',
  'Digital Marketing',
  'Design & Creativity',
  'Fashion & Beauty',
  'Writing & Content Creation',
  'Photography & Videography',
  'Music & Arts',
  'Social Work & Community Service',
  'Sports & Fitness',
  'Business & Finance',
  'Science & Research',
  'Agriculture & Farming',
  'Tourism & Travel',
  'Law & Policy Making',
  'Religious Studies',
  'Other'
];

export const programs = [
  {
    id: 1,
    title: 'Entrepreneurship Team',
    description: 'Start your own business with guidance and resources',
    icon: '🚀',
    items: [
      'Startup Ideas & Validation',
      'Investment & Funding',
      'Business Pitching',
      'Incubation & Accelerators',
      'Franchise Business',
      'Dropshipping',
      'Business Consultancy',
      'Startup Branding'
    ],
    category: 'entrepreneurship'
  },
  {
    id: 2,
    title: 'Technology Team',
    description: 'Master cutting-edge technologies and build innovative solutions',
    icon: '💻',
    items: [
      'Artificial Intelligence',
      'Web Development',
      'App Development',
      'Cybersecurity',
      'Blockchain',
      'Machine Learning',
      'AR/VR Development',
      'IoT & Robotics'
    ],
    category: 'technology'
  },
  {
    id: 3,
    title: 'Media & Communication Team',
    description: 'Create compelling content and master digital storytelling',
    icon: '🎥',
    items: [
      'TV Production',
      'Radio Hosting',
      'Documentary Making',
      'News Reporting',
      'Script Writing',
      'Digital Journalism',
      'Podcasting',
      'Cinematography'
    ],
    category: 'media'
  },
  {
    id: 4,
    title: 'Education Team',
    description: 'Transform education through innovative teaching methods',
    icon: '📚',
    items: [
      'Teaching Skills',
      'EdTech Platforms',
      'Curriculum Design',
      'Online Tutoring',
      'Test Preparation',
      'Special Education',
      'School Management',
      'Research Assistance'
    ],
    category: 'education'
  },
  {
    id: 5,
    title: 'Health & Wellness Team',
    description: 'Promote physical and mental well-being',
    icon: '❤️',
    items: [
      'Nutrition',
      'Fitness Training',
      'Yoga & Meditation',
      'Mental Health Awareness',
      'Online Clinics',
      'Homeopathy',
      'Rehab Programs',
      'Women Wellness'
    ],
    category: 'health'
  },
  {
    id: 6,
    title: 'Digital Marketing Team',
    description: 'Master the art of digital promotion and brand building',
    icon: '📈',
    items: [
      'SEO Experts',
      'Social Ads',
      'YouTube Boosters',
      'Content Strategy',
      'Google Ads',
      'Influencer Marketing',
      'Email Campaigns',
      'Affiliate Marketing'
    ],
    category: 'marketing'
  },
  {
    id: 7,
    title: 'Design & Creativity Team',
    description: 'Express creativity through visual design and art',
    icon: '🎨',
    items: [
      'Graphic Design',
      'Logo Design',
      'UI/UX Design',
      'Motion Graphics',
      '3D Modeling',
      'Illustration',
      'Poster Design',
      'Product Mockups'
    ],
    category: 'design'
  },
  {
    id: 8,
    title: 'Fashion & Beauty Team',
    description: 'Explore the world of fashion, beauty, and style',
    icon: '👗',
    items: [
      'Clothing Brands',
      'Makeup Artists',
      'Hair Styling',
      'Fashion Design',
      'Beauty Blogging',
      'Modeling',
      'Photoshoot Production',
      'Brand Promotion'
    ],
    category: 'fashion'
  }
];

// Add more programs...
for (let i = 9; i <= 85; i++) {
  programs.push({
    id: i,
    title: `Specialized Team ${i}`,
    description: `Specialized program in emerging field ${i}`,
    icon: '🌟',
    items: ['Skill Development', 'Project Work', 'Mentorship', 'Networking'],
    category: ['technology', 'media', 'education', 'health', 'marketing', 'design', 'fashion'][Math.floor(Math.random() * 7)]
  });
}

export const coreValues = [
  {
    title: 'Dream with Purpose',
    description: 'We encourage every member to dream fearlessly — but not just any dream. A dream rooted in impact, purpose, and service to Pakistan and humanity.'
  },
  {
    title: 'Serve before Self',
    description: 'True leadership begins with selflessness. Our projects are designed to empower communities before profits.'
  },
  // Add other values...
];

export const faqs = [
  {
    question: 'What is DNA Youth Club?',
    answer: 'DNA Youth Club is Pakistan\'s first passion-based youth platform where students and dreamers turn their ideas into skills, careers, and businesses.',
    category: 'general'
  },
  {
    question: 'What does DNA stand for?',
    answer: 'DNA = Dream N Achieve — a symbol of turning dreams into real achievements through teamwork and purpose.',
    category: 'general'
  },
  {
    question: 'Who can join DNA Youth Club?',
    answer: 'Anyone with passion and a dream — students, freelancers, teachers, professionals, or entrepreneurs — from any city or background.',
    category: 'membership'
  },
  {
    question: 'Is DNA only for students?',
    answer: 'No. It\'s open for anyone with passion — whether you\'re in school, college, university, or working already.',
    category: 'membership'
  },
  {
    question: 'How can I join DNA Youth Club?',
    answer: 'Visit our website, go to the "Join Us" tab, fill out the form, and our team will contact you.',
    category: 'membership'
  },
  {
    question: 'Is there any age limit to join?',
    answer: 'No strict limit. Anyone passionate — usually aged 13 to 35 — can join and grow with us.',
    category: 'membership'
  },
  {
    question: 'Is it free to join?',
    answer: 'Yes. Basic membership is free. Some special programs or courses may have minimal fees.',
    category: 'membership'
  },
  {
    question: 'Can I join from any city or village in Pakistan?',
    answer: 'Yes! We are a national club — open to youth from every city, town, and village in Pakistan.',
    category: 'membership'
  },
  {
    question: 'What do members get after joining?',
    answer: 'Access to teams, training, live projects, internships, mentoring, and startup opportunities.',
    category: 'programs'
  },
  {
    question: 'What kind of projects can I work on?',
    answer: 'Everything from YouTube channels, digital marketing, clothing brands, education, psychology, AI, freelancing, writing, events, and much more.',
    category: 'programs'
  },
  {
    question: 'Will I get a certificate?',
    answer: 'Yes. Active members who complete training or projects receive official certificates.',
    category: 'programs'
  },
  {
    question: 'Do you offer internships or jobs?',
    answer: 'Yes! Top performers are offered internships and job roles in DNA projects and partner industries.',
    category: 'programs'
  },
  {
    question: 'Can I build my own idea or startup here?',
    answer: 'Yes! DNA is a launchpad to help you turn your idea into a brand, business, or platform.',
    category: 'programs'
  },
  {
    question: 'Do you offer online courses?',
    answer: 'Yes. We offer 1000+ skill-based crash courses starting from just Rs. 1,000 per month.',
    category: 'programs'
  },
  {
    question: 'What is the vision of DNA Youth Club?',
    answer: 'To transform uncalculated dreams into real achievements and build future-ready youth leaders.',
    category: 'vision'
  },
  {
    question: 'What makes DNA different from other youth clubs?',
    answer: 'We don\'t hire employees — we build passion-based teams that co-create projects, platforms, and industries.',
    category: 'vision'
  },
  {
    question: 'What is your goal for the future?',
    answer: 'To empower 50 million youth, build hundreds of industries, and make Pakistan a global success model.',
    category: 'vision'
  },
  {
    question: 'Can my organization or school partner with DNA?',
    answer: 'Yes! Visit the Alliances & Partnerships tab to explore options or fill out the collaboration form.',
    category: 'partnerships'
  },
  {
    question: 'Do you sign MOUs with universities or clubs?',
    answer: 'Yes, we regularly sign MOUs with universities, colleges, NGOs, and youth clubs.',
    category: 'partnerships'
  },
  {
    question: 'What kind of events do you organize?',
    answer: 'Webinars, workshops, seminars, trainings, podcasts, festivals, and national campaigns.',
    category: 'general'
  },
  {
    question: 'Can I volunteer or organize an event with DNA?',
    answer: 'Yes! Passionate members can volunteer or become organizers through our leadership tracks.',
    category: 'general'
  },
  {
    question: 'What do you call DNA members?',
    answer: 'We call them DNAnian — proud dreamers and achievers who carry our code of purpose.',
    category: 'general'
  },
  {
    question: 'What values does DNA promote?',
    answer: 'Passion, Purpose, Leadership, Innovation, Collaboration, and Service to Humanity.',
    category: 'vision'
  },
  {
    question: 'What is your motto?',
    answer: '"Dream Big, Achieve Together."',
    category: 'general'
  },
  {
    question: 'How can I contact the DNA team?',
    answer: 'You can message us on our website, email us, or contact us via social media.',
    category: 'general'
  },
  {
    question: 'Where can I follow DNA online?',
    answer: 'Follow us on Facebook, Instagram, Twitter, YouTube, and LinkedIn @DNAYouthClubPK',
    category: 'general'
  }
];