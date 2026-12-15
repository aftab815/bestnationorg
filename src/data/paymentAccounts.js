export const paymentAccounts = [
  {
    id: 'faysal-bank',
    bankName: 'Faysal Bank',
    label: 'Official donation account',
    qrImage: '/images/faysal-bank-raast-qr.png',
    qrAlt: 'Faysal Bank Raast QR code for Best Nation Welfare Organisation',
    details: [
      {
        heading: 'National',
        icon: 'fas fa-map-marker-alt',
        caption: 'Pakistan - scan the QR with any Raast-enabled banking app',
        rows: [
          { label: 'Till ID', value: '920212254', copyable: true },
          { label: 'Account Title', value: 'BEST NATION WELFARE ORGANISATION' },
          { label: 'Account #', value: '3557301000002775', copyable: true },
          { label: 'IBAN', value: 'PK28FAYS3557301000002775', copyable: true },
        ],
      },
      {
        heading: 'International',
        icon: 'fas fa-globe',
        rows: [
          { label: 'Account Title', value: 'BEST NATION WELFARE ORGANISATION' },
          { label: 'Account #', value: '3557301000002775', copyable: true },
          { label: 'IBAN', value: 'PK28FAYS3557301000002775', copyable: true },
          { label: 'SWIFT', value: 'FAYSPKKA', copyable: true },
        ],
      },
    ],
  },
];
