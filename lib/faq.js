import { COMPANY } from './company';

// Visible FAQ on the home page + FAQPage structured data for Google.
// Only facts already stated elsewhere on the site.
export const FAQS = [
  {
    q: 'What does Navyug Infragen manufacture?',
    a: 'Navyug Infragen manufactures precast concrete products: paver blocks, kerb stones, RE retaining wall blocks, drain covers and water channels, plus cement, terrazzo and mosaic tiles. It also provides turnkey civil work such as RE walls, highway works and fuel station construction.',
  },
  {
    q: 'How long has Navyug Infragen been in business?',
    a: `${COMPANY.heritageStatement}. The company has served roads, ports, railway stations, smart cities and petroleum retail projects across India.`,
  },
  {
    q: 'Are Navyug paver blocks ISI certified?',
    a: 'Yes. Our paver blocks are ISI certified under IS 15658 (CM/L - 7900132116), and Navyug Infragen was the first ISO 9001 certified company in the Saurashtra Kutch region. Products are tested in our in-house quality laboratory.',
  },
  {
    q: 'Where are Navyug Infragen manufacturing units located?',
    a: 'Our head office and manufacturing unit is in Ahmedabad (Bavla), Gujarat, with a second manufacturing unit in Morbi, Gujarat. We also serve projects from regional units in Indore, Jodhpur and Bhilwara.',
  },
  {
    q: 'Do you supply across India?',
    a: 'Yes. We supply precast products and execute projects across India, with pan-India freight support for large orders.',
  },
  {
    q: 'What are Uncarbon Pavers - Zero Cement Made?',
    a: `${COMPANY.uncarbonProductName} is our Startup India recognized green paver innovation, designed to reduce the carbon footprint of paving projects.`,
  },
  {
    q: 'Can I get a sample before placing an order?',
    a: 'Yes. Use the Sample Request button on the website, or call or email us with the product you need, and our team will arrange a sample.',
  },
  {
    q: 'How do I get a quotation?',
    a: `Fill in the inquiry form on the Contact page, email ${COMPANY.email}, or call ${COMPANY.contacts.map((c) => `${c.name} on ${c.phone}`).join(' or ')}. We respond within 24 business hours.`,
  },
];
