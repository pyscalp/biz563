/**
 * @typedef {Object} NavLinkItem
 * @property {string} name
 * @property {string} path
 */

/**
 * @typedef {Object} ServiceItem
 * @property {string} icon
 * @property {string} title
 * @property {string} description
 * @property {string[]} features
 * @property {string} price
 */

/**
 * @typedef {Object} TestimonialItem
 * @property {string} quote
 * @property {string} name
 * @property {string} role
 */

/**
 * @typedef {Object} TeamMemberItem
 * @property {string} image
 * @property {string} name
 * @property {string} role
 * @property {Object} social
 * @property {string} [social.twitter]
 * @property {string} [social.linkedin]
 * @property {string} [social.facebook]
 */

/**
 * @typedef {Object} GalleryImageItem
 * @property {string} src
 * @property {string} alt
 * @property {string} category
 */

/** @type {NavLinkItem[]} */
export const navLinks = [
  { name: 'Beranda', path: '/' },
  { name: 'Tentang Kami', path: '/about' },
  { name: 'Layanan', path: '/services' },
  { name: 'Galeri', path: '/gallery' },
  { name: 'Kontak', path: '/contact' },
];

/** @type {ServiceItem[]} */
export const services = [
  {
    icon: 'BookOpen',
    title: 'Penerbitan Buku',
    description: 'Kami membantu penulis mewujudkan impian mereka dengan layanan penerbitan buku yang komprehensif, mulai dari editing hingga distribusi.',
    features: [
      'Editing & Proofreading Profesional',
      'Desain Sampul & Tata Letak Menarik',
      'ISBN & Hak Cipta',
      'Strategi Pemasaran & Distribusi',
    ],
    price: 'Mulai dari Rp 5.000.000',
  },
  {
    icon: 'Printer',
    title: 'Percetakan Offset & Digital',
    description: 'Menyediakan solusi percetakan berkualitas tinggi untuk berbagai kebutuhan, dari buku, majalah, hingga materi promosi.',
    features: [
      'Cetak Buku & Majalah',
      'Brosur, Flyer, Poster',
      'Kalender & Agenda',
      'Cetak Kemasan & Label',
    ],
    price: 'Harga Custom',
  },
  {
    icon: 'Palette',
    title: 'Desain Grafis',
    description: 'Tim desainer kami siap menciptakan visual yang menarik dan efektif untuk mendukung proyek penerbitan dan percetakan Anda.',
    features: [
      'Desain Sampul Buku',
      'Desain Tata Letak (Layout)',
      'Desain Logo & Branding',
      'Desain Materi Promosi',
    ],
    price: 'Mulai dari Rp 1.500.000',
  },
  {
    icon: 'Package',
    title: 'Distribusi & Logistik',
    description: 'Kami memastikan produk cetak Anda sampai ke tangan pembaca atau pelanggan dengan layanan distribusi yang efisien dan terpercaya.',
    features: [
      'Jaringan Distribusi Luas',
      'Manajemen Stok',
      'Pengiriman Tepat Waktu',
      'Pelacakan Pengiriman',
    ],
    price: 'Harga Custom',
  },
];

/** @type {TestimonialItem[]} */
export const testimonials = [
  {
    quote: 'CV Ikah Mandiri Sejahtera memberikan layanan yang luar biasa. Buku saya diterbitkan dengan kualitas terbaik dan prosesnya sangat mudah!',
    name: 'Budi Santoso',
    role: 'Penulis',
  },
  {
    quote: 'Hasil cetakan brosur promosi kami sangat memuaskan, warna tajam dan detail sempurna. Sangat direkomendasikan!',
    name: 'Siti Aminah',
    role: 'Manajer Pemasaran',
  },
  {
    quote: 'Desain sampul buku saya sangat kreatif dan sesuai dengan visi saya. Timnya sangat responsif dan profesional.',
    name: 'Dewi Lestari',
    role: 'Penyair',
  },
];

/** @type {TeamMemberItem[]} */
export const teamMembers = [
  {
    image: '/images/placeholder-avatar.svg', // Placeholder, replace with actual images
    name: 'Ikah Nurjanah',
    role: 'Direktur Utama',
    social: {
      linkedin: '#',
    },
  },
  {
    image: '/images/placeholder-avatar.svg',
    name: 'Andi Pratama',
    role: 'Manajer Operasional',
    social: {
      linkedin: '#',
    },
  },
  {
    image: '/images/placeholder-avatar.svg',
    name: 'Rina Wijaya',
    role: 'Kepala Desain',
    social: {
      linkedin: '#',
    },
  },
  {
    image: '/images/placeholder-avatar.svg',
    name: 'Fajar Kurniawan',
    role: 'Kepala Pemasaran',
    social: {
      linkedin: '#',
    },
  },
];

/** @type {GalleryImageItem[]} */
export const galleryImages = [
  { src: '/images/gallery-1.svg', alt: 'Contoh Cetakan Buku', category: 'Buku' },
  { src: '/images/gallery-2.svg', alt: 'Contoh Desain Majalah', category: 'Majalah' },
  { src: '/images/gallery-3.svg', alt: 'Contoh Brosur Promosi', category: 'Promosi' },
  { src: '/images/gallery-4.svg', alt: 'Proses Percetakan', category: 'Proses' },
  { src: '/images/gallery-5.svg', alt: 'Sampul Buku Kreatif', category: 'Buku' },
  { src: '/images/gallery-6.svg', alt: 'Materi Cetak Lainnya', category: 'Lainnya' },
];

/** @type {Object} */
export const companyInfo = {
  name: 'CV Ikah Mandiri Sejahtera',
  address: 'Jl. Contoh No. 123, Kota Fiktif, Indonesia',
  phone: '(021) 123-4567',
  email: 'info@ikahmandiri.com',
  social: {
    facebook: '#',
    twitter: '#',
    instagram: '#',
    linkedin: '#',
  },
};