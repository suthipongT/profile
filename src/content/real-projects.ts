import type { ImageMetadata } from 'astro';
import type { Project, ProjectCategory } from './projects';

const screenshot = (slug: string, height = 900): ImageMetadata => ({
  src: `project-images/${slug}.jpg`,
  width: 1440,
  height,
  format: 'jpg',
});
const ahfThailand = screenshot('ahf-thailand');
const kutsunskill = screenshot('kutsunskill');
const test2Day = screenshot('test-2-day', 740);
const kulthorn = screenshot('kulthorn-electric');
const happyTestDay = screenshot('happy-test-day');
const nesco = screenshot('nesco');
const diamondBrand = screenshot('diamond-brand');

type Description = Pick<Project['content']['en'], 'summary' | 'description'>;
type Screenshot = NonNullable<Project['screenshots']>[number];

function screenshotsFor(slug: string, name: string, desktop: ImageMetadata): Screenshot[] {
  const subject = slug === 'diamond-brand'
    ? { th: 'หน้าแคตตาล็อกผลิตภัณฑ์', en: 'product catalog' }
    : { th: 'หน้าแรกเว็บไซต์', en: 'homepage' };
  const dimensions = [
    { device: 'desktop', image: desktop, label: { th: 'เดสก์ท็อป', en: 'Desktop' } },
    { device: 'mobile', width: slug === 'nesco' ? 320 : 390, height: slug === 'test-2-day' ? 624 : 844, label: { th: 'มือถือ', en: 'Mobile' } },
  ] as const;

  return dimensions.map((size) => ({
    image: 'image' in size ? size.image : {
      src: `project-images/${slug}-${size.device}.jpg`,
      width: size.width,
      height: size.height,
      format: 'jpg',
    },
    unoptimized: true,
    device: size.device,
    alt: { th: `ภาพ${subject.th} ${name} บน${size.label.th}`, en: `${name} ${subject.en} on ${size.device}` },
    caption: size.label,
  }));
}

function reviewProject(
  slug: string,
  name: string,
  category: ProjectCategory,
  th: Description,
  en: Description,
  image?: ImageMetadata,
  featured = false,
): Project {
  return {
    id: slug,
    slug,
    category,
    featured,
    status: 'approved',
    technologies: [],
    content: {
      th: { ...th, name, scope: 'เว็บไซต์ทั้งระบบ' },
      en: { ...en, name, scope: 'Entire website' },
    },
    screenshots: image ? screenshotsFor(slug, name, image) : undefined,
  };
}

// Public project descriptions and screenshots approved for publication.
export const realProjects = [
  reviewProject('ahf-thailand', 'AHF Thailand', 'corporate-website', {
    summary: 'เว็บไซต์ข้อมูลสุขภาพ ข่าว และกิจกรรมของ AHF Thailand',
    description: 'รวบรวมข่าว กิจกรรม และข้อมูลความรู้ด้านสุขภาพ พร้อมทางไปยังบริการจองคิวตรวจ',
  }, {
    summary: 'A health organization website for news, events, and educational resources.',
    description: 'Brings together health resources and organization updates, with access to screening appointments.',
  }, ahfThailand, true),
  reviewProject('kutsunskill', 'KUTSUNSKILL', 'online-learning', {
    summary: 'แพลตฟอร์มคอร์สออนไลน์ด้านงานก่อสร้าง',
    description: 'ผู้เรียนค้นหาคอร์สตามหัวข้อ ตั้งแต่การอ่านแบบและประมาณราคาไปจนถึงควบคุมงาน',
  }, {
    summary: 'An online learning platform for construction courses.',
    description: 'Learners can browse courses on reading plans, estimating costs, and supervising site work.',
  }, kutsunskill, true),
  reviewProject('test-2-day', 'Test 2 Day', 'online-booking', {
    summary: 'ระบบจองคิวตรวจสุขภาพออนไลน์',
    description: 'ผู้ใช้เลือกสถานพยาบาล รายการตรวจ และวันเวลานัดหมายได้บนเว็บไซต์',
  }, {
    summary: 'An online booking platform for health screenings.',
    description: 'Visitors can select a clinic, choose tests, and schedule an appointment.',
  }, test2Day),
  reviewProject('kulthorn-electric', 'Kulthorn Electric', 'corporate-website', {
    summary: 'เว็บไซต์ผู้ผลิตมอเตอร์ไฟฟ้าพร้อมแคตตาล็อกสินค้า',
    description: 'จัดแคตตาล็อกตามตระกูลและรุ่น เพื่อให้ผู้ใช้ค้นหาข้อมูลผลิตภัณฑ์ได้สะดวก',
  }, {
    summary: 'A manufacturer website and catalog for electric motors.',
    description: 'Organizes the catalog by product family and model so visitors can find product information.',
  }, kulthorn),
  reviewProject('happy-test-day', 'Happy Test Day', 'online-booking', {
    summary: 'เว็บไซต์นัดตรวจสุขภาพและให้ข้อมูลก่อนเข้ารับบริการ',
    description: 'อธิบายขั้นตอนการนัดตรวจ ให้ผู้ใช้เลือกวันนัด และมีข้อมูลให้อ่านก่อนเข้ารับบริการ',
  }, {
    summary: 'A health screening appointment and information website.',
    description: 'Explains how to book, lets visitors choose an appointment date, and provides information before their visit.',
  }, happyTestDay),
  reviewProject('nesco', 'Nesco Steel and Pole', 'corporate-website', {
    summary: 'เว็บไซต์แคตตาล็อกเหล็ก เสาไฟ และโคมไฟ',
    description: 'ผู้ใช้เลือกดูสินค้าตามหมวด ดาวน์โหลดแคตตาล็อก และขอราคาได้',
  }, {
    summary: 'A catalog website for steel products, poles, and lighting.',
    description: 'Visitors can browse by product category, download catalogs, and request a quote.',
  }, nesco),
  reviewProject('diamond-brand', 'Diamond Brand', 'corporate-website', {
    summary: 'เว็บไซต์แคตตาล็อกถังเก็บน้ำและเครื่องครัว',
    description: 'รวบรวมสินค้าและข้อมูลการสั่งซื้อ การลงทะเบียนรับประกัน และบริการหลังการขาย',
  }, {
    summary: 'A product catalog for water tanks and kitchenware.',
    description: 'Brings together product information and guidance on ordering, warranty registration, and after-sales service.',
  }, diamondBrand),
];
