export const pages = {
  '/': ['Home', 'Sagar Darshan Guest House, Somnath', 'Plan a stay at Sagar Darshan Guest House in Prabhas Patan. Find sea-facing rooms, check tariffs, and enquire about a stay near Somnath Temple.'],
  '/rooms/': ['Rooms & Tariffs', 'Rooms and Tariffs', 'Compare four sea-facing room categories at Sagar Darshan Guest House, including bed counts, published tariffs, deposits and GST notes.'],
  '/facilities/': ['Facilities', 'Guest House Facilities', 'Find dining, hot water, Wi-Fi and family facilities at Sagar Darshan Guest House, plus what to bring and when to check in.'],
  '/pilgrim-guide/': ['Pilgrim Guide', 'Somnath Pilgrim Guide', 'Plan your Somnath visit with darshan and aarti times, temple entry guidance, and nearby places of pilgrimage in Prabhas Patan.'],
  '/gallery/': ['Gallery', 'Sagar Darshan Photo Gallery', 'See photos of rooms at Sagar Darshan Guest House, plus views of Shree Somnath Temple and Bhalka Tirth.'],
  '/contact/': ['Contact', 'Contact and Directions', 'Find the Sagar Darshan Guest House address, reception and central booking phone numbers, and directions to Prabhas Patan, Somnath.'],
  '/stay-enquiry/': ['Stay Enquiry', 'Enquire About a Stay', 'Prepare a room enquiry with your dates, room preference and guest count, or call Sagar Darshan Guest House to check availability.'],
  '/faq/': ['FAQs', 'Frequently Asked Questions', 'Find answers about room tariffs, deposits, arrival, extra beds, date changes and planning your visit to Sagar Darshan Guest House.'],
};

export function pagePath(pathname) {
  const route = pathname.replace(/\/index\.html$/, '/').replace(/\/?$/, '/');
  return Object.hasOwn(pages, route) ? route : null;
}
