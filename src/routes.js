export const pages = {
  '/': ['Home', 'Sagar Darshan Guest House, Somnath', 'Book sea-facing rooms at Sagar Darshan Guest House, Somnath (Prabhas Patan). Check published tariffs, deposits, darshan timings, or call +91 73403 20166.'],
  '/rooms/': ['Rooms & Tariffs', 'Sea-Facing Rooms & Tariffs in Somnath', 'Compare Premier Room (₹3,400), Super Deluxe (₹3,800), 2 Bed Suite (₹4,600) and 4 Bed Suite (₹5,000) at Sagar Darshan Guest House near Somnath Temple.'],
  '/facilities/': ['Facilities', 'Guest House Facilities & Check-In Guide', 'Dining hall, free Wi-Fi, solar hot water, cradles, extra beds, 11:00 AM check-in and arrival checklist for Sagar Darshan Guest House, Somnath.'],
  '/pilgrim-guide/': ['Pilgrim Guide', 'Somnath Temple Darshan, Aarti & Pilgrim Guide', 'Somnath Temple darshan (6 AM–10 PM) and aarti timings (7 AM, noon, 7 PM), cloakroom tips, and nearby shrines including Triveni Ghat and Bhalka Tirth.'],
  '/gallery/': ['Gallery', 'Sagar Darshan Guest House Photo Gallery', 'View real photos of sea-facing rooms, dining hall, reception desk, terrace sea views, Shree Somnath Temple and Bhalka Tirth in Prabhas Patan.'],
  '/contact/': ['Contact', 'Contact, Phone Number & Directions', 'Call +91 73403 20166 or WhatsApp Sagar Darshan Guest House on Somnath Mandir Road, Prabhas Patan. Includes Google Maps directions, train & airport info.'],
  '/stay-enquiry/': ['Stay Enquiry', 'Enquire About a Room Stay in Somnath', 'Send a room availability enquiry for Sagar Darshan Guest House with your dates, room type and guest count, or call +91 73403 20166 directly.'],
  '/faq/': ['FAQs', 'Booking, Tariff & Temple Visit FAQs', 'Answers on Sagar Darshan Guest House tariffs, deposits, GST, check-in timings, extra beds, cancellations, darshan hours and nearest railway stations.'],
  '/privacy-policy/': ['Privacy Policy', 'Privacy Policy', 'Read how sagardarshanguestshouses.com handles stay enquiries, phone and WhatsApp contact, embedded Google Maps, and visitor privacy.'],
  '/terms/': ['Terms of Use', 'Terms of Use', 'Terms governing use of sagardarshanguestshouses.com, tariff and temple timing accuracy, enquiry requests, and third-party photo credits.'],
};

export function pagePath(pathname) {
  const route = pathname.replace(/\/index\.html$/, '/').replace(/\/?$/, '/');
  return Object.hasOwn(pages, route) ? route : null;
}
