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
    alt: { th: `ภาพ${subject.th}ของ ${name} บน${size.label.th}`, en: `${name} ${subject.en} on ${size.device}` },
    caption: size.label,
  }));
}

function realProject(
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
  realProject('ahf-thailand', 'AHF Thailand', 'corporate-website', {
    summary: 'เว็บไซต์องค์กรด้านสุขภาพ',
    description: 'อ่านข้อมูลสุขภาพ ติดตามข่าวและกิจกรรมของ AHF Thailand และไปยังหน้าจองคิวตรวจได้จากเว็บไซต์',
  }, {
    summary: 'A website for a health organization.',
    description: 'Visitors can read health information, follow AHF Thailand’s news and events, and find where to book a screening.',
  }, ahfThailand, true),
  realProject('kutsunskill', 'KUTSUNSKILL', 'online-learning', {
    summary: 'แพลตฟอร์มเรียนออนไลน์ด้านงานก่อสร้าง',
    description: 'ผู้เรียนเลือกดูคอร์สตามหัวข้อ เช่น การอ่านแบบ ประมาณราคา และควบคุมงานก่อสร้าง',
  }, {
    summary: 'An online learning platform for construction courses.',
    description: 'Learners can browse courses on reading plans, estimating costs, and supervising site work.',
  }, kutsunskill, true),
  realProject('test-2-day', 'Test 2 Day', 'online-booking', {
    summary: 'ระบบจองคิวตรวจสุขภาพออนไลน์',
    description: 'ผู้ใช้เลือกสถานพยาบาล รายการตรวจ และวันเวลานัดหมายได้บนเว็บไซต์',
  }, {
    summary: 'An online booking platform for health screenings.',
    description: 'Visitors can select a clinic, choose tests, and schedule an appointment.',
  }, test2Day),
  realProject('kulthorn-electric', 'Kulthorn Electric', 'corporate-website', {
    summary: 'แคตตาล็อกมอเตอร์ไฟฟ้าของผู้ผลิต',
    description: 'ผู้ใช้เลือกดูมอเตอร์ตามกลุ่มผลิตภัณฑ์และรุ่น เพื่อหาข้อมูลของรุ่นที่สนใจ',
  }, {
    summary: 'An electric motor catalog for a manufacturer.',
    description: 'Visitors can browse motors by product family and model to find the information they need.',
  }, kulthorn),
  realProject('happy-test-day', 'Happy Test Day', 'online-booking', {
    summary: 'เว็บไซต์จองคิวตรวจสุขภาพและเตรียมตัวก่อนตรวจ',
    description: 'ผู้ใช้ดูขั้นตอนการจอง เลือกวันนัด และอ่านข้อมูลก่อนเข้ารับการตรวจได้ในที่เดียว',
  }, {
    summary: 'A website for booking and preparing for a health screening.',
    description: 'Visitors can check how booking works, choose an appointment date, and read what to know before their visit.',
  }, happyTestDay),
  realProject('nesco', 'Nesco Steel and Pole', 'corporate-website', {
    summary: 'แคตตาล็อกเหล็ก เสาไฟ และโคมไฟ',
    description: 'ลูกค้าเลือกดูสินค้าตามหมวด ดาวน์โหลดแคตตาล็อก และส่งคำขอใบเสนอราคาได้',
  }, {
    summary: 'A catalog website for steel products, poles, and lighting.',
    description: 'Visitors can browse by product category, download catalogs, and request a quote.',
  }, nesco),
  realProject('diamond-brand', 'Diamond Brand', 'corporate-website', {
    summary: 'แคตตาล็อกถังเก็บน้ำและเครื่องครัว',
    description: 'ลูกค้าดูสินค้าและหาข้อมูลเรื่องการสั่งซื้อ การลงทะเบียนรับประกัน และบริการหลังการขายได้จากเว็บไซต์',
  }, {
    summary: 'A product catalog for water tanks and kitchenware.',
    description: 'Customers can browse products and find information on ordering, registering a warranty, and getting after-sales support.',
  }, diamondBrand),
];
