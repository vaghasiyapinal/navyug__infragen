// Single source of truth for company contact & compliance details.
export const COMPANY = {
  legalName: 'Navyug Infragen Private Limited',
  foundedYear: 1964,
  heritageStatement: 'Established in 1964 | Over six decades of expertise',
  uncarbonProductName: 'Uncarbon Pavers – Zero Cement Made',
  gstin: '24AAKCN5816A1ZR',
  email: 'navyug.infragen@gmail.com',
  whatsapp: {
    number: '918690574746',
    display: '+91 86905 74746',
  },
  contacts: [
    { name: 'Rahil Shah', phone: '+91 86905 74746', tel: '+918690574746' },
    { name: 'Jaydeep Goswami', phone: '+91 99251 22922', tel: '+919925122922' },
  ],
  addresses: [
    {
      id: 'ahmedabad',
      label: 'Ahmedabad Unit (Bavla)',
      lines: [
        'S No 3903 (Old S No 826), Navyug Infragen Private Limited',
        'Santi Nagar Society, Near AK Vidya Mandir, Lake',
        'Bavla, Dist. Ahmedabad, Gujarat – 382220',
      ],
      street: 'S No 3903 (Old S No 826), Santi Nagar Society, Near AK Vidya Mandir, Lake',
      locality: 'Bavla',
      region: 'Gujarat',
      postalCode: '382220',
    },
    {
      id: 'morbi',
      label: 'Morbi Unit',
      lines: [
        'Ground Floor, Plot No 4, S No 55p1, 55p4',
        'Opp. Laxminagar, B/h Bhagyalaxmi Hotel, Kandla National Highway',
        'Nava Sadulka, Morbi, Gujarat – 363642',
      ],
      street: 'Ground Floor, Plot No 4, S No 55p1, 55p4, Opp. Laxminagar, B/h Bhagyalaxmi Hotel, Kandla National Highway, Nava Sadulka',
      locality: 'Morbi',
      region: 'Gujarat',
      postalCode: '363642',
    },
  ],
};
