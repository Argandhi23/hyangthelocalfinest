export interface OfficialMenuPage {
  page: number;
  title: string;
  image: string;
}

export const HYANG_INFO = {
  wordmark: 'hyāng.',
  fullName: 'Hyang The Local Finest',
  manifestoMain: 'Selayaknya pulang, patut dirayakan.',
  craftQuote:
    'Craftsmanship bukan soal rumitnya teknik, tapi ketelitian yang konsisten — proses panjang yang sunyi, dibuat dengan hati.',
  address: 'Jl. Terate, Manisan, Munggut, Kec. Wungu, Madiun',
  hours: '09.00 – 24.00 WIB',
  closeOrder: 'Close order 23.00',
  whatsapp: '+62 851-8334-4151',
  links: {
    instagram: 'https://www.instagram.com/hyang.localfinest/',
    linktree: 'https://linktr.ee/hyanglocalfinest',
    menuPdfPreview:
      'https://drive.google.com/file/d/1cdiSVwSGEwXR_FtOnCsQc0v-wbwrQST0/preview',
    maps: 'https://maps.app.goo.gl/ZVDpJE78ksCK3jqi8',
    whatsapp:
      'https://wa.me/6285183344151?text=Halo%20Hyang%2C%20saya%20ingin%20reservasi%20meja.',
    gofood: 'https://gofood.link/a/NyaBDP3',
    shopeefood: 'https://shopee.co.id/universal-link/now-food/shop/21879158',
  },
} as const;

export const SWARGI_LOTS = [
  'Ombligon × Wayang',
  'Sidra × Wih Ilang',
  'SL-28 × Typica',
  'Ombligon 329',
  'Wush Wush Lot N',
  'Caturra Yeast Ferm',
  'Local Competition Series',
] as const;

export const OFFICIAL_MENU_PAGES: OfficialMenuPage[] = [
  { page: 1, title: 'Sampul', image: '/images/menu-pdf/page_01.webp' },
  { page: 2, title: 'Manifesto', image: '/images/menu-pdf/page_02.webp' },
  { page: 3, title: 'Classic & Filter', image: '/images/menu-pdf/page_03.webp' },
  { page: 4, title: 'Es Kopi Susu', image: '/images/menu-pdf/page_04.webp' },
  { page: 5, title: 'Cold Pressed', image: '/images/menu-pdf/page_05.webp' },
  { page: 6, title: 'Coffee & Non-Coffee Mocktails', image: '/images/menu-pdf/page_06.webp' },
  { page: 7, title: 'Dining Club Mocktails', image: '/images/menu-pdf/page_07.webp' },
  { page: 8, title: 'Heritage Elixir & Creamy', image: '/images/menu-pdf/page_08.webp' },
  { page: 9, title: 'Sharing Pitcher & Refreshing', image: '/images/menu-pdf/page_09.webp' },
  { page: 10, title: 'Small Bites I', image: '/images/menu-pdf/page_10.webp' },
  { page: 11, title: 'Small Bites II', image: '/images/menu-pdf/page_11.webp' },
  { page: 12, title: 'Small Bites III', image: '/images/menu-pdf/page_12.webp' },
  { page: 13, title: 'Comfort Plates', image: '/images/menu-pdf/page_13.webp' },
  { page: 14, title: 'Burgers', image: '/images/menu-pdf/page_14.webp' },
  { page: 15, title: 'Pasta I', image: '/images/menu-pdf/page_15.webp' },
  { page: 16, title: 'Pasta II', image: '/images/menu-pdf/page_16.webp' },
  { page: 17, title: 'Nusantara Favorites', image: '/images/menu-pdf/page_17.webp' },
  { page: 18, title: 'Dining Club Plates', image: '/images/menu-pdf/page_18.webp' },
  { page: 19, title: 'Sweet & Local Bites', image: '/images/menu-pdf/page_19.webp' },
  { page: 20, title: 'Pastry Delight', image: '/images/menu-pdf/page_20.webp' },
];
