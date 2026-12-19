export const postalAddress = {
  '@type': 'PostalAddress',
  streetAddress:
    'Aashram Bridge, Opp, Asaram Bapu Bridge, near Nandawan Lawns, off Gangapur Road, Abhiyanta Naksh Colony, Extension, Savarkar Nagar',
  addressLocality: 'Nashik',
  addressRegion: 'Maharashtra',
  postalCode: '422013',
  addressCountry: 'IN',
};

const { streetAddress, addressLocality, addressRegion, postalCode } = postalAddress;
export const fullAddress = `${streetAddress}, ${addressLocality}, ${addressRegion} ${postalCode}`;
export const maps = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  'RiverDine Restaurant & Banquet, ' + fullAddress,
)}`;
