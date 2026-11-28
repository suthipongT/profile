import type { ProjectCategory } from './projects';

export type Locale = 'en' | 'th';

type Copy = {
  categoryLabels: Record<ProjectCategory, string>;
  technologyGroups: readonly { title: string; items: readonly string[] }[];
  projectLiveLabel: string;
};

// Only capabilities demonstrated by this repository are described here.
export const copy: Record<Locale, Copy> = {
  en: {
    categoryLabels: {
      'corporate-website': 'Corporate websites',
      crm: 'CRM systems',
      cms: 'CMS platforms',
      'erp-business-management': 'ERP / business management',
      'online-booking': 'Online booking',
      'online-learning': 'Online learning',
    },
    technologyGroups: [
      { title: 'Interface engineering', items: ['Responsive layouts', 'Keyboard-friendly navigation', 'Thai and English pages'] },
      { title: 'Web stack', items: ['Astro', 'TypeScript', 'Tailwind CSS'] },
      { title: 'Delivery & quality', items: ['Static site generation', 'SEO metadata', 'Static hosting', 'pnpm'] },
    ],
    projectLiveLabel: 'View live site',
  },
  th: {
    categoryLabels: {
      'corporate-website': 'เว็บไซต์องค์กร',
      crm: 'ระบบ CRM',
      cms: 'แพลตฟอร์ม CMS',
      'erp-business-management': 'ระบบ ERP / บริหารธุรกิจ',
      'online-booking': 'ระบบจองออนไลน์',
      'online-learning': 'แพลตฟอร์มเรียนออนไลน์',
    },
    technologyGroups: [
      { title: 'การพัฒนาส่วนติดต่อ', items: ['การจัดหน้าสำหรับหลายขนาดหน้าจอ', 'เมนูที่ใช้คีย์บอร์ดได้', 'หน้าเว็บสองภาษา'] },
      { title: 'เทคโนโลยีเว็บ', items: ['Astro', 'TypeScript', 'Tailwind CSS'] },
      { title: 'การส่งมอบและคุณภาพ', items: ['การสร้างเว็บแบบ Static', 'ข้อมูลสำหรับ SEO', 'โฮสติ้งเว็บแบบ Static', 'pnpm'] },
    ],
    projectLiveLabel: 'ดูเว็บไซต์',
  },
};
