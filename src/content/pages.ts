import type { Locale } from './site';

export type Page = 'home' | 'portfolio' | 'about' | 'contact';

export const pageSegments: Record<Page, string> = {
  home: '', portfolio: 'portfolio/', about: 'about/', contact: 'contact/',
};

export function pagePath(base: string, locale: Locale, page: Page): string {
  return `${base}${locale === 'en' ? 'en/' : ''}${pageSegments[page]}`;
}

export const pagesCopy = {
  en: {
    nav: { home: 'Home', portfolio: 'Portfolio', about: 'About', contact: 'Contact' },
    skip: 'Skip to content', menu: 'Navigation menu',
    footerBody: 'A27DEV builds business websites and software tailored to how teams work.', footerLinks: 'Explore the site',
    footerNote: 'Websites and software for business.',
    heroLead: 'Turn your ideas into', heroFocus: 'products that work.',
    heroBody: 'Business websites and custom software built for your customers and the way your team works.',
    heroWork: 'View portfolio', heroContact: 'Contact',
    featuredTitle: 'Featured work', featuredPreview: 'See how a website or business system could work in practice.',
    featuredProduction: 'See how people book appointments and find courses through these websites.',
    viewAll: 'View full portfolio',
    servicesTitle: 'What I can build',
    servicesBody: 'Corporate websites, CRM systems, CMS platforms, and ERP or business management tools. Backend and API integrations can be scoped where relevant.',
    portfolioTitle: 'Selected work', portfolioIntro: 'Browse websites for organizations, online booking, and online learning. See how each one works on desktop and mobile.',
    portfolioPreviewIntro: 'The images and descriptions below are illustrative, not verified client deliveries.',
    all: 'All',
    emptyTitle: 'No projects to show here yet', emptyBody: 'See what A27DEV builds and how the work takes shape on the About page.',
    projectDetails: 'View project details', imageLink: 'Enlarge screenshot',
    aboutLead: 'Websites and software', aboutFocus: 'built around your work.',
    aboutBody: 'A27DEV starts with what your customers need to do and how your team works. That guides what to build and how to make it easy to use.',
    skillsTitle: 'Web development skills', skillsIntro: 'Tools and techniques used to build this site, from responsive pages to bilingual navigation.',
    processTitle: 'How a project takes shape', processIntro: 'From the first conversation to handover, we agree on what to build and review the work as it progresses.',
    steps: ['Discovery', 'Planning', 'Build & review', 'Launch & handover'],
    stepDescriptions: ['Talk through your goals, current challenges, and what the website or system needs to do.', 'Agree on what to build, what to tackle first, and what to deliver.', 'Build the website or system, review it with you, and adjust it based on feedback.', 'Check that the work is ready to use and hand over what we agreed to deliver.'],
    contactTitle: 'Contact A27DEV', contactIntro: 'Planning a new website or looking for software to help with a business task? See what information to prepare.',
    messageTitle: 'Project inquiry form', contactInfoTitle: 'How we work',
    contactFields: { name: 'Name', namePlaceholder: 'Your name', email: 'Email', emailPlaceholder: 'Your email address', type: 'Project type', choose: 'Select a project type', corporate: 'Corporate website', crm: 'CRM', cms: 'CMS', erp: 'ERP / business management', other: 'Other', message: 'Message', messagePlaceholder: 'What do you need the website or system to do?', helper: 'Leave out passwords, customer records, and other confidential information.', unavailable: 'This form can’t send messages yet.', submit: 'Send inquiry' },
    connectBody: 'See how A27DEV plans, builds, and hands over a website or software project.',
    meta: {
      home: ['A27DEV | Business Websites & Software', 'A27DEV builds business websites and custom software, including CRM, CMS, and ERP systems.'],
      portfolio: ['Portfolio | A27DEV', 'Browse A27DEV projects in corporate websites, online booking, and online learning, with desktop and mobile screenshots.'],
      about: ['About | A27DEV', 'See how A27DEV develops business websites and custom software, from understanding your goals to handing over the work.'],
      contact: ['Contact | A27DEV', 'See what information to prepare for a website or software inquiry. The contact form is currently unavailable.'],
    },
  },
  th: {
    nav: { home: 'หน้าแรก', portfolio: 'ผลงาน', about: 'เกี่ยวกับ', contact: 'ติดต่อ' },
    skip: 'ข้ามไปยังเนื้อหา', menu: 'เมนูนำทาง',
    footerBody: 'A27DEV พัฒนาเว็บไซต์ธุรกิจและโปรแกรมให้เหมาะกับวิธีทำงานของแต่ละทีม', footerLinks: 'เมนูเว็บไซต์',
    footerNote: 'เว็บไซต์และโปรแกรมสำหรับธุรกิจ',
    heroLead: 'ต่อยอดไอเดียของคุณสู่', heroFocus: 'โปรดักต์ที่ใช้งานจริง',
    heroBody: 'พัฒนาเว็บไซต์ธุรกิจและโปรแกรมที่ช่วยให้ลูกค้าใช้บริการง่ายขึ้น และทีมของคุณทำงานสะดวกขึ้น',
    heroWork: 'ดูผลงาน', heroContact: 'ติดต่อ',
    featuredTitle: 'ผลงานเด่น', featuredPreview: 'ดูแนวทางออกแบบเว็บไซต์และระบบที่ช่วยให้งานประจำวันง่ายขึ้น',
    featuredProduction: 'ดูตัวอย่างการใช้งานจริง ตั้งแต่จองคิวตรวจสุขภาพไปจนถึงค้นหาคอร์สเรียน',
    viewAll: 'ดูผลงานทั้งหมด',
    servicesTitle: 'บริการพัฒนาเว็บไซต์และโปรแกรม',
    servicesBody: 'พัฒนาเว็บไซต์องค์กร ระบบดูแลลูกค้า (CRM) ระบบจัดการเนื้อหา (CMS) และระบบบริหารธุรกิจ (ERP) รวมถึงระบบหลังบ้านและการเชื่อมต่อ API ตามขอบเขตงาน',
    portfolioTitle: 'ผลงาน', portfolioIntro: 'รวมผลงานเว็บไซต์องค์กร ระบบจองออนไลน์ และแพลตฟอร์มเรียนออนไลน์ ดูว่าแต่ละเว็บช่วยให้ผู้ใช้ทำอะไรได้บ้าง พร้อมภาพบนคอมพิวเตอร์และมือถือ',
    portfolioPreviewIntro: 'ภาพและคำอธิบายต่อไปนี้จัดทำเพื่อประกอบการนำเสนอ ไม่ใช่ผลงานที่ยืนยันว่าได้ส่งมอบให้ลูกค้า',
    all: 'ทั้งหมด',
    emptyTitle: 'ยังไม่มีผลงานแสดงในหน้านี้', emptyBody: 'รู้จัก A27DEV และวิธีทำงานเพิ่มเติมได้ที่หน้าเกี่ยวกับ',
    projectDetails: 'ดูรายละเอียดผลงาน', imageLink: 'ดูภาพขยาย',
    aboutLead: 'เว็บไซต์และโปรแกรม', aboutFocus: 'ที่เข้ากับวิธีทำงานของคุณ',
    aboutBody: 'A27DEV เริ่มจากดูว่าลูกค้าต้องการทำอะไร และทีมของคุณทำงานอย่างไร เพื่อเลือกสิ่งที่ควรพัฒนาและทำให้ใช้งานง่าย',
    skillsTitle: 'ทักษะด้านการพัฒนาเว็บ', skillsIntro: 'เครื่องมือและแนวทางที่ใช้สร้างเว็บไซต์นี้ ตั้งแต่การจัดหน้าให้เหมาะกับแต่ละหน้าจอไปจนถึงการทำเมนูสองภาษา',
    processTitle: 'ขั้นตอนการทำงาน', processIntro: 'ตั้งแต่เริ่มคุยจนถึงส่งมอบ เราตกลงกันว่าจะทำอะไรและทบทวนงานร่วมกันระหว่างพัฒนา',
    steps: ['ทำความเข้าใจงาน', 'วางแผนงาน', 'พัฒนาและตรวจงาน', 'เผยแพร่และส่งมอบ'],
    stepDescriptions: ['คุยกันว่าเป้าหมายของคุณคืออะไร งานเดิมติดขัดตรงไหน และเว็บไซต์หรือระบบต้องทำอะไรได้บ้าง', 'ตกลงว่าจะทำอะไร ควรเริ่มจากส่วนไหน และจะส่งมอบอะไรบ้าง', 'พัฒนาเว็บไซต์หรือระบบให้คุณลองดู แล้วปรับตามข้อเสนอแนะ', 'ตรวจว่างานพร้อมใช้งาน แล้วส่งมอบตามที่ตกลงกันไว้'],
    contactTitle: 'ติดต่อ A27DEV', contactIntro: 'กำลังวางแผนทำเว็บไซต์ใหม่หรือหาโปรแกรมมาช่วยงานอยู่ไหม ดูว่าควรเตรียมข้อมูลอะไรบ้าง',
    messageTitle: 'แบบฟอร์มสอบถามงาน', contactInfoTitle: 'ขั้นตอนการทำงาน',
    contactFields: { name: 'ชื่อ', namePlaceholder: 'ชื่อของคุณ', email: 'อีเมล', emailPlaceholder: 'อีเมลของคุณ', type: 'ประเภทโปรเจกต์งาน', choose: 'เลือกประเภทโปรเจกต์งาน', corporate: 'เว็บไซต์องค์กร', crm: 'ระบบ CRM', cms: 'ระบบ CMS', erp: 'ระบบ ERP / บริหารธุรกิจ', other: 'อื่น ๆ', message: 'รายละเอียดโปรเจกต์งาน', messagePlaceholder: 'อยากให้เว็บไซต์หรือระบบทำอะไรได้บ้าง', helper: 'โปรดเว้นรหัสผ่าน ข้อมูลลูกค้า และข้อมูลอื่นที่เป็นความลับ', unavailable: 'ขณะนี้แบบฟอร์มยังส่งข้อความไม่ได้', submit: 'ส่งข้อความ' },
    connectBody: 'ดูว่า A27DEV วางแผน พัฒนา และส่งมอบเว็บไซต์หรือโปรแกรมอย่างไร',
    meta: {
      home: ['A27DEV | เว็บไซต์ธุรกิจและโปรแกรม', 'A27DEV พัฒนาเว็บไซต์ธุรกิจและโปรแกรมตามลักษณะงาน ทั้งระบบ CRM, CMS และ ERP'],
      portfolio: ['ผลงาน | A27DEV', 'ดูผลงาน A27DEV ทั้งเว็บไซต์องค์กร ระบบจองออนไลน์ และแพลตฟอร์มเรียนออนไลน์ พร้อมภาพบนคอมพิวเตอร์และมือถือ'],
      about: ['เกี่ยวกับ | A27DEV', 'รู้จักวิธีพัฒนาเว็บไซต์ธุรกิจและโปรแกรมของ A27DEV ตั้งแต่ทำความเข้าใจเป้าหมาย วางแผน พัฒนา จนถึงส่งมอบ'],
      contact: ['ติดต่อ | A27DEV', 'ดูข้อมูลที่ควรเตรียมสำหรับสอบถามงานเว็บไซต์หรือโปรแกรมของ A27DEV ขณะนี้แบบฟอร์มยังส่งข้อความไม่ได้'],
    },
  },
} as const;
