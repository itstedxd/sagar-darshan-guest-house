import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { property as house, rooms, templePhoto } from './property.js';
import { pages } from './routes.js';
import { roomPhotos, roomViews } from './room-photos.js';

const rupees = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
const enquiry = '/stay-enquiry/';
const roomSlug = (name) => name.toLowerCase().replaceAll(' ', '-');
const photographedRooms = rooms.filter(({ name }) => Object.hasOwn(roomPhotos, roomSlug(name)));
const propertyPhotos = {
  exterior: ['The guest house from the seafront grounds', 'Long white Sagar Darshan Guest House building overlooking a lawn', 1250, 833],
  reception: ['Reception desk', 'Wooden reception desk under the Sagar Darshan Dham dedication sign', 860, 574],
  dining: ['Guest house dining hall', 'Dining hall with rows of tables and chairs', 860, 574],
  terrace: ['View of the Arabian Sea from the terrace', 'Pale terrace wall overlooking the Arabian Sea', 860, 574],
};
const roomGuide = [
  'The lowest published tariff among the four categories. Compare it first if you need two beds and are choosing primarily by price.',
  'A second two-bed option at a higher tariff than Premier. Ask reception what differs between the two categories for your dates.',
  'The two-bed suite category. Ask about the room layout before booking if you need a specific sleeping or seating arrangement.',
  'The only category listed with four beds. Compare it with booking separate rooms if your group wants to stay together.',
];
const bhalka = {
  name: 'Bhalka Tirth, Veraval',
  src: '/images/bhalka-tirth.webp',
  alt: 'Exterior of Bhalka Tirth temple in Veraval',
  credit: 'Manoj Khurana',
  source: 'https://commons.wikimedia.org/wiki/File:BHALKA-06.jpg',
  license: 'https://creativecommons.org/licenses/by-sa/4.0/',
};

const whatsappHref = `https://wa.me/${house.whatsapp}?text=${encodeURIComponent('Hello, I would like to enquire about rooms at Sagar Darshan Guest House.')}`;

function PhoneIcon() {
  return <svg className="btn-icon" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z" />
  </svg>;
}

function WhatsAppIcon() {
  return <svg className="btn-icon" viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.79 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.01-2.42c.27-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.9 2.16.07.15.12.32.02.51-.1.19-.14.32-.29.49-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.75 1.24 1.61 2 1.11.99 2.04 1.29 2.33 1.44.29.14.46.12.63-.07.17-.19.72-.85.92-1.14.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
  </svg>;
}

function Phone({ number = house.phone, children = house.phoneLabel }) {
  return <a href={`tel:${number}`}>{children}</a>;
}

function ContactButtons() {
  return <div className="contact-buttons">
    <a className="button button-call" href={`tel:${house.phone}`}><PhoneIcon />Call {house.phoneLabel}</a>
    <a className="button button-whatsapp" href={whatsappHref} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />WhatsApp</a>
  </div>;
}

function FloatingContact() {
  return <div className="floating-contact" role="region" aria-label="Quick contact">
    <a className="fab fab-call" href={`tel:${house.phone}`} aria-label={`Call ${house.phoneLabel}`} title={`Call ${house.phoneLabel}`}><PhoneIcon /></a>
    <a className="fab fab-whatsapp" href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp"><WhatsAppIcon /></a>
  </div>;
}

function EnquireLink({ href = enquiry, children = 'Enquire about a stay' }) {
  return <a className="button" href={href}>{children}</a>;
}

function TemplePhoto() {
  return <figure className="gallery-photo">
    <picture>
      <source type="image/webp" srcSet="/images/somnath-temple-640.webp 640w, /images/somnath-temple-768.webp 768w, /images/somnath-temple-1280.webp 1280w" sizes="(max-width: 44rem) calc(100vw - 2rem), 32rem" />
      <img src="/images/somnath-temple.jpg" alt={templePhoto.alt} width="1200" height="735" loading="lazy" decoding="async" />
    </picture>
    <figcaption>Shree Somnath Temple, Prabhas Patan</figcaption>
  </figure>;
}

function PropertyPhoto({ name, banner = false }) {
  const [caption, alt, width, height] = propertyPhotos[name];
  return <figure className={banner ? 'hero-photo' : 'gallery-photo'}>
    <img src={`/images/guest-house-${name}.webp`} alt={alt} width={width} height={height}
      loading={banner ? undefined : 'lazy'} fetchPriority={banner ? 'high' : undefined} decoding={banner ? undefined : 'async'} />
    <figcaption>{caption} · Shree Somnath Trust</figcaption>
  </figure>;
}

function TariffTable() {
  return <table aria-describedby="tariff-notes">
    <caption>Published tariffs and separate deposits (INR)</caption>
    <thead><tr><th scope="col">Room</th><th scope="col">Beds</th><th scope="col">Tariff</th><th scope="col">Deposit</th></tr></thead>
    <tbody>{rooms.map(({ name, beds, tariff, deposit }) => <tr key={name}>
      <th scope="row"><a href={`#${roomSlug(name)}`}>{name}</a></th>
      <td>{beds}</td><td>{rupees.format(tariff)}</td><td>{rupees.format(deposit)}</td>
    </tr>)}</tbody>
  </table>;
}

function DarshanTimes() {
  return <dl className="temple-times">
    <div><dt>Darshan</dt><dd>6:00 AM to 10:00 PM</dd></div>
    <div><dt>Aarti</dt><dd>7:00 AM, noon and 7:00 PM</dd></div>
  </dl>;
}

function RoomPhoto({ name, showCategory = false }) {
  const photo = roomPhotos[roomSlug(name)];
  if (!photo) return null;
  return <figure className="gallery-photo room-photo">
    <img src={photo.src} srcSet={photo.srcSet} sizes={photo.srcSet ? '(max-width: 28rem) calc(100vw - 2rem), (max-width: 68rem) 48vw, 32rem' : undefined}
      alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" />
    {(showCategory || photo.credit) && <figcaption>
      {showCategory && <a href={`/rooms/#${roomSlug(name)}`}>{name}</a>}
      {showCategory && photo.credit && ' · '}{photo.credit}
    </figcaption>}
  </figure>;
}

function RoomViews({ photos = roomViews }) {
  return <>
    <p>Photos of actual guest rooms. The Trust's album does not identify which tariff category each photo shows.</p>
    <div className="topic-list">{photos.map(({ src, width, height, alt, caption }) => <figure className="gallery-photo room-photo" key={src}>
      <img src={src} width={width} height={height} alt={alt} loading="lazy" decoding="async" />
      <figcaption>{caption}</figcaption>
    </figure>)}</div>
    <p className="credits">Room photographs: Shree Somnath Trust.</p>
  </>;
}

function Home() {
  const topics = [
    ['/rooms/', 'Rooms & tariffs', 'Compare the Premier Room, Super Deluxe, 2 Bed Suite and 4 Bed Suite. See the published tariffs and deposits side by side.'],
    ['/facilities/', 'Facilities & arrival', 'Check arrival and departure times, dining hours, and arrangements for cradles and extra beds.'],
    ['/pilgrim-guide/', 'Darshan & nearby temples', 'Find aarti times, temple entry advice and nearby places including Ahilyabai Temple, Triveni Ghat and Bhalka Tirth.'],
    ['/contact/', 'Find the guest house', 'Get directions to Somnath Mandir Road in Prabhas Patan, or call reception for help planning your arrival.'],
  ];
  return <>
    <section className="wrap home-intro" aria-labelledby="welcome-title">
      <div className="home-welcome">
        <p className="home-location">Prabhas Patan · Somnath, Gujarat</p>
        <h2 id="welcome-title">Welcome to Sagar Darshan</h2>
        <p>Sea-facing rooms for pilgrims and families visiting Shree Somnath Temple. Choose from four room categories at this guest house managed by Shree Somnath Trust.</p>
        <div className="home-actions">
          <EnquireLink>Enquire About a Stay</EnquireLink>
          <ContactButtons />
          <div className="actions"><a className="text-link" href="/rooms/">View Rooms &amp; Tariffs</a><a className="text-link" href="/contact/#map">Get Directions</a></div>
        </div>
      </div>
      <PropertyPhoto name="exterior" banner />
    </section>
    <section className="wrap section" aria-labelledby="rooms-preview-title">
      <h2 id="rooms-preview-title">Guest rooms and tariffs</h2>
      <div className="home-rooms">
        <div><RoomViews photos={[roomViews[0], roomViews[3]]} /><a className="text-link" href="/gallery/#room-gallery-title">See all room photos</a></div>
        <div className="home-rates">
          <h3>Published room tariffs</h3>
          <dl>{rooms.map(({ name, tariff }) => <div key={name}><dt>{name}</dt><dd>{rupees.format(tariff)}</dd></div>)}</dl>
          <p>Deposits and GST are separate. Confirm the total for your dates with reception.</p>
          <a className="text-link" href="/rooms/">Compare beds, tariffs and deposits</a>
        </div>
      </div>
    </section>
    <section className="wrap section two-col" aria-label="Darshan and arrival">
      <div>
        <h2>Shree Somnath Temple</h2>
        <DarshanTimes />
        <p>Allow time for the cloakroom and shoe house before entering. Nearby visits include Ahilyabai Temple, Triveni Ghat and Bhalka Tirth.</p>
        <a className="text-link" href="/pilgrim-guide/">Read the Somnath pilgrim guide</a>
      </div>
      <div>
        <h2>Before travelling to Somnath</h2>
        <ol className="info-list">
          <li>Confirm your room and dates with the booking desk before making travel plans.</li>
          <li>Keep your booking confirmation and carry valid photo ID for each family member.</li>
          <li>If driving, check your confirmation for the vehicle pass and key collection instructions.</li>
          <li>Check-in is at <time dateTime={house.checkin}>11:00 AM</time> and check-out is at <time dateTime={house.checkout}>10:00 AM</time>. Call reception at <Phone /> if you need help with arrival.</li>
        </ol>
        <a className="text-link" href="/facilities/#arrival">Read the full arrival checklist</a>
      </div>
    </section>
    <section className="wrap section two-col" aria-label="Guest house facilities and directions">
      <div><h2>At the guest house</h2>
        <p>The restaurant closes at 11:00 PM. The Trust also lists free Wi-Fi and solar-heated running hot water. Ask reception about meals if you expect to arrive late.</p>
        <PropertyPhoto name="dining" />
        <a className="text-link" href="/facilities/">See all facilities</a>
      </div>
      <div><h2>Address and reception</h2>
        <address>{house.street}<br />Prabhas Patan, Somnath<br />Gir Somnath, Gujarat {house.postalCode}</address>
        <p>For directions on the day of travel or questions about arrival, call the guest house at <Phone />. For room availability and booking enquiries, use the central booking desk.</p>
        <div className="actions"><a className="text-link" href="/contact/">Get directions and phone numbers</a><EnquireLink /></div>
      </div>
    </section>
    <section className="wrap section" aria-labelledby="plan-title">
      <h2 id="plan-title">Plan your visit</h2>
      <div className="topic-list">{topics.map(([href, label, text]) => <div key={href}>
        <h3><a href={href}>{label}</a></h3><p>{text}</p>
      </div>)}</div>
    </section>
  </>;
}

function Rooms() {
  return <>
    <p>All four room categories face the sea. Choose by bed count, and confirm availability and the final amount for your dates before making travel plans.</p>
    <TariffTable />
    <p className="note" id="tariff-notes">GST applies at billing. An extra person or a child over 10 may incur an extra charge. The deposit is listed separately from the tariff. Ask reception to confirm your total.</p>
    <section aria-labelledby="room-interiors-title">
      <h2 id="room-interiors-title">Inside Sagar Darshan</h2>
      <RoomViews />
    </section>
    <div className="topic-list">{rooms.map(({ name, beds, tariff, deposit }, index) => <section id={roomSlug(name)} key={name}>
      <h2>{name}</h2>
      <RoomPhoto name={name} />
      <p>{beds} beds · Sea-facing</p>
      <p><strong>{rupees.format(tariff)}</strong> published tariff · <strong>{rupees.format(deposit)}</strong> listed deposit</p>
      <p>{roomGuide[index]}</p>
      <a className="text-link" href={`${enquiry}?room=${roomSlug(name)}`}>Enquire about the {name}</a>
    </section>)}</div>
    <section className="detail-section"><h2>What to confirm before booking</h2>
      <p>Ask for the total for your dates, including GST, the separate deposit and any extra-person charge. If travelling with an infant or planning to share a room with children, mention ages and ask about an extra bed or cradle. The photos above show actual interiors, but aren't matched to a tariff category.</p>
      <div className="actions"><EnquireLink /><a className="text-link" href="/faq/">Read tariff and booking FAQs</a></div>
    </section>
  </>;
}

function Facilities() {
  return <>
  <p>Use this guide to plan meals, arrange anything your family needs, and know what to bring on arrival.</p>
  <div className="two-col">
    <section><h2>At the guest house</h2>
      <ul className="info-list">
        <li><strong>Dining:</strong> The restaurant closes at 11:00 PM.</li>
        <li><strong>In the guest house:</strong> Free Wi-Fi and solar-heated running hot water are listed.</li>
        <li><strong>For families:</strong> Cradles and extra beds are listed. Call ahead to confirm availability and charges.</li>
        <li><strong>At the counter:</strong> Credit cards, debit cards and UPI are listed payment options.</li>
      </ul>
      <PropertyPhoto name="dining" />
      <p>Ask the guest house about meal hours, menu choices and any dietary requirements before travelling. The published room tariff does not establish which meals, if any, are included.</p>
      <a className="text-link" href="/rooms/">Compare rooms and tariffs</a>
    </section>
    <section id="arrival"><h2>Before you arrive</h2>
      <ol className="info-list">
        <li>Check-in is at 11:00 AM; check-out is at 10:00 AM.</li>
        <li>Bring the booking confirmation and valid photo ID for each family member.</li>
        <li>Check your confirmation for key collection and, if driving, vehicle pass instructions.</li>
      </ol>
      <p className="notice">Need step-free access or help on arrival? Call <Phone /> before travelling to confirm arrangements for your room.</p>
      <a className="text-link" href="/faq/">Read the booking and arrival FAQs</a>
      <PropertyPhoto name="reception" />
    </section>
  </div>
  <section className="detail-section"><h2>Halls and group visits</h2>
    <p>The Trust lists an auditorium, banquet hall and conference hall at the guest house. If you are organising a gathering, contact reception to confirm capacity, seating, charges, meal arrangements and whether rooms must be arranged separately.</p>
    <a className="text-link" href="/contact/#reception">Contact reception about facilities</a>
  </section></>;
}

function Pilgrimage() {
  return <>
  <p>Plan your temple visit around darshan and aarti, then allow time for the other shrines and pilgrimage sites in and around Prabhas Patan.</p>
  <div className="two-col">
    <section><h2>Visiting Shree Somnath Temple</h2>
      <DarshanTimes />
      <p>Temple entry is free. Remove footwear before entering. Phones, cameras and other electronic devices are not permitted inside; a cloakroom and shoe house are available.</p>
      <p>The Trust lists wheelchairs and golf carts at the main gate for senior pilgrims and visitors with disabilities, and a lift inside the temple premises. Confirm on arrival if you need assistance.</p>
      <TemplePhoto />
      <a className="text-link" href="/contact/">See directions and transport options</a>
    </section>
    <section><h2>Places to visit nearby</h2>
      <dl className="places">
        <div><dt>Ahilyabai Temple</dt><dd>The older Somnath shrine associated with Queen Ahilyabai Holkar. It is close to the main temple.</dd></div>
        <div><dt>Triveni Ghat</dt><dd>The confluence of the Hiran, Kapila and Saraswati rivers.</dd></div>
        <div><dt>Bhalka Tirth</dt><dd>A pilgrimage site associated with the story of Shri Krishna and the hunter Jara.</dd></div>
        <div><dt>Geeta Mandir</dt><dd>The temple's 18 pillars carry the chapters of the Bhagavad Gita.</dd></div>
        <div><dt>Dehotsarg Tirth</dt><dd>A site on the banks of the Hiran associated with Shri Krishna's final journey.</dd></div>
      </dl>
      <a className="text-link" href="/gallery/">See photographs from around Somnath</a>
    </section>
  </div>
  <section className="detail-section two-col" aria-label="Temple history and suggested itinerary">
    <div><h2>Somnath and the Jyotirlinga tradition</h2><p>Somnath is traditionally regarded as the first of the twelve Jyotirlingas. In the temple's tradition, Chandra worshipped Shiva at Prabhas to regain his light. The present temple was reconstructed after independence, and President Rajendra Prasad performed its consecration in May 1951.</p></div>
    <div><h2>Planning a day in Prabhas Patan</h2><p>Start with the morning aarti if your schedule allows. Leave time between darshan and other visits for meals, rest and travel. The Trust describes an evening sound-and-light show, but published start times differ across its pages. Confirm the current schedule before planning around it.</p></div>
  </section></>;
}

function Gallery() {
  return <>
    <section aria-labelledby="property-gallery-title"><h2 id="property-gallery-title">Around the guest house</h2>
      <p>See the approach from the lawn, the reception desk, the dining hall and the seafront terrace. These photographs show the property, not facilities at a neighbouring hotel.</p>
      <div className="topic-list">{Object.keys(propertyPhotos).map((name) => <PropertyPhoto key={name} name={name} />)}</div>
    </section>
    <section className="detail-section" aria-labelledby="room-gallery-title">
      <h2 id="room-gallery-title">Guest house rooms</h2>
      <RoomViews />
      {photographedRooms.length > 0 && <div className="topic-list">{photographedRooms.map(({ name }) => <RoomPhoto key={name} name={name} showCategory />)}</div>}
      <a className="text-link" href="/rooms/">Compare room categories and tariffs</a>
    </section>
    <h2>Pilgrimage sites near the guest house</h2>
    <p>Shree Somnath Temple is in Prabhas Patan; Bhalka Tirth is in Veraval. The <a href="/pilgrim-guide/">pilgrim guide</a> explains how these sites fit into a visit to Somnath.</p>
    <div className="two-col">
      <TemplePhoto />
      <figure className="gallery-photo">
        <img src={bhalka.src} alt={bhalka.alt} width="1000" height="750" />
        <figcaption>{bhalka.name}</figcaption>
      </figure>
    </div>
    <p className="credits" id="photo-credits">Photo credits: Guest house and room photographs, Shree Somnath Trust; <a href={templePhoto.source}>{templePhoto.credit}, Somnath Temple</a> (<a href={templePhoto.license}>CC0</a>; resized); <a href={bhalka.source}>{bhalka.credit}, Bhalka Tirth</a> (<a href={bhalka.license}>CC BY-SA 4.0</a>; resized and re-encoded under the same licence).</p>
  </>;
}

function Contact() {
  return <><div className="two-col">
    <section><h2>Find the guest house</h2>
      <address>{house.name}<br />{house.street}<br />{house.locality}, Somnath<br />Gir Somnath, {house.region} {house.postalCode}, India</address>
      <p><strong>By train:</strong> Somnath and Veraval are the nearest railway stations listed by the Trust.</p>
      <p><strong>By air:</strong> Diu is the nearest airport listed by the Trust, with onward travel to Somnath by road.</p>
      <p><strong>By road:</strong> The Trust lists road connections from Ahmedabad to Somnath. When using a taxi or navigation app, give the full guest house name and Somnath Mandir Road, rather than the temple name alone.</p>
      <a className="text-link" href={house.directions}>Get directions in Google Maps</a>
    </section>
    <section id="reception"><h2>Reception and bookings</h2>
      <p><strong>Guest house:</strong> <Phone /><br /><strong>Landline:</strong> <Phone number={house.landline}>{house.landlineLabel}</Phone></p>
      <p><strong>Central booking office:</strong> <Phone number={house.centralPhone}>{house.centralPhoneLabel}</Phone><br />General enquiries: 8:00 AM to 9:00 PM</p>
      <p><strong>Booking email:</strong> <a href={`mailto:${house.email}`}>{house.email}</a><br /><strong>General contact:</strong> <a href={`mailto:${house.contactEmail}`}>{house.contactEmail}</a></p>
      <ContactButtons />
      <EnquireLink />
    </section>
  </div>
  <section className="detail-section" id="map" aria-labelledby="map-title">
    <h2 id="map-title">Guest house location</h2>
    <iframe className="location-map" src={house.mapEmbed} title="Google Maps: Sagar Darshan Guest House location"
      width="600" height="450" allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
  </section>
  <section className="detail-section two-col" aria-label="Help on arrival">
    <div><h2>Who to call</h2><p>Call reception for directions on the day of travel, questions about access, or help with an existing stay. Call the central booking office to discuss availability, charges or changes to a confirmation. Have your booking ID to hand if you already have one.</p><a className="text-link" href="/facilities/#arrival">See arrival and vehicle pass instructions</a></div>
    <PropertyPhoto name="reception" />
  </section></>;
}

function Enquiry() {
  return <><div className="two-col enquiry-layout">
    <section><h2>Prepare an availability enquiry</h2>
      <p>This form opens a draft in your email app. Review it and send it from there. It does not reserve a room or take payment.</p>
      <form className="enquiry-form" data-enquiry data-recipient={house.email} hidden>
        <label>Your name<input name="guest" autoComplete="name" maxLength={100} required /></label>
        <div className="form-pair">
          <label>Check-in date<input type="date" name="arrival" required /></label>
          <label>Check-out date<input type="date" name="departure" required /></label>
        </div>
        <div className="form-pair">
          <label>Room preference<select name="room"><option value="">No preference</option>{rooms.map(({ name }) => <option key={name} value={roomSlug(name)}>{name}</option>)}</select></label>
          <label>Number of guests<input type="number" name="guests" min="1" max="99" required /></label>
        </div>
        <label>Anything reception should know? <span>(optional)</span><textarea name="notes" rows="4" maxLength="500" /></label>
        <button className="button" type="submit">Prepare email draft</button>
        <div data-draft hidden><p>Your enquiry has not been sent.</p><a className="button" data-open-draft>Open draft in email app</a></div>
        <p data-enquiry-status role="status"></p>
      </form>
      <noscript><p>Use the booking email or phone number on this page to enquire with JavaScript disabled.</p></noscript>
    </section>
    <aside className="desk enquiry-help" aria-labelledby="enquiry-help-title">
      <h2 id="enquiry-help-title">Contact the booking desk</h2>
      <p><Phone number={house.centralPhone}>{house.centralPhoneLabel}</Phone><br />8:00 AM to 9:00 PM for general enquiries</p>
      <p><strong>Bookings:</strong> <a href={`mailto:${house.email}`}>{house.email}</a><br /><strong>General:</strong> <a href={`mailto:${house.contactEmail}`}>{house.contactEmail}</a></p>
      <p>Include your arrival and departure dates, preferred room type and number of guests. Do not include identity documents or payment details.</p>
      <p><a href="/rooms/">See room tariffs</a> · <a href="/faq/">Read booking FAQs</a></p>
    </aside>
  </div>
  <section className="detail-section"><h2>What happens after you enquire</h2>
    <ol className="info-list"><li>Review the draft in your email app and send it, or call the booking desk if email is not convenient.</li><li>Ask the desk to confirm the room category, dates, tariff, deposit, GST and any extra-person charges.</li><li>Keep the booking confirmation once issued. A draft or sent enquiry alone does not hold a room.</li></ol>
    <p>If your dates are flexible, mention an alternative in the notes. For a confirmed booking you need to cancel, follow the <a href="/faq/#cancellations">cancellation guidance</a> rather than starting a new enquiry.</p>
  </section></>;
}

const faqPlainEntries = [
  ['Can I book and pay on this website?', 'No. You can prepare a stay enquiry or call reception at +91 73403 20166. A room is not reserved until the booking desk confirms it.'],
  ['Are the deposit and tariff the same?', 'No. The tariff table shows each amount separately. GST applies at billing; confirm the total for your dates with the booking desk.'],
  ['When can I check in and what should I bring?', 'Check-in is at 11:00 AM and check-out is at 10:00 AM. Bring your booking confirmation and valid photo ID for each family member.'],
  ['Can I get a cradle or an extra bed?', 'The Trust lists both cradles and extra beds. Call +91 73403 20166 before arrival to ask about availability and additional charges.'],
  ['Do the photos identify a specific room category?', 'No. The room photos show actual guest rooms, but the Trust does not match them to individual tariff categories. Ask reception if the layout matters for your stay.'],
  ['Does the guest house have dining and hot water?', 'The Trust lists a restaurant that closes at 11:00 PM and solar-heated running hot water. Ask about meals separately when you enquire.'],
  ['How do I cancel a confirmed stay?', `Email ${house.email} with your guest house name, booking ID, name, registered mobile number, check-in date, cancellation reason and whether the request is for all or part of the booking. Confirm deadlines and any refund directly with the booking desk.`],
  ['Can I move the check-in date after confirmation?', 'The Trust states that confirmed booking dates cannot be moved. Contact the booking desk to discuss cancellation before making another enquiry.'],
  ['What are the darshan and aarti timings?', 'Darshan at Shree Somnath Temple is from 6:00 AM to 10:00 PM. Aarti is at 7:00 AM, noon and 7:00 PM.'],
  ['Can I bring my phone to the temple?', 'Phones, cameras and other electronic devices are not allowed inside Shree Somnath Temple. Allow time to use the cloakroom before entering; a shoe house is also available.'],
  ['Which station should I use for the guest house?', 'Somnath and Veraval are the nearest railway stations listed by the Trust. Check which station your train serves and use Somnath Mandir Road, Prabhas Patan for directions.'],
];

function Faq() {
  const questions = [
    ['Can I book and pay on this website?', <>No. You can <a href={enquiry}>prepare a stay enquiry</a> or call reception. A room is not reserved until the booking desk confirms it.</>],
    ['Are the deposit and tariff the same?', <>No. The <a href="/rooms/">tariff table</a> shows each amount separately. GST applies at billing; confirm the total for your dates with the booking desk.</>],
    ['When can I check in and what should I bring?', <>Check-in is at 11:00 AM and check-out is at 10:00 AM. Bring your booking confirmation and valid photo ID for each family member. See the <a href="/facilities/">arrival checklist</a>.</>],
    ['Can I get a cradle or an extra bed?', <>The Trust lists both. Call <Phone /> before arrival to ask about availability and additional charges.</>],
    ['Do the photos identify a specific room category?', <>No. The <a href="/gallery/#room-gallery-title">room photos</a> show actual guest rooms, but the Trust does not match them to individual tariff categories. Ask reception if the layout matters for your stay.</>],
    ['Does the guest house have dining and hot water?', <>The Trust lists a restaurant that closes at 11:00 PM and solar-heated running hot water. Ask about meals separately when you enquire; see <a href="/facilities/">guest house facilities</a> for more.</>],
    ['How do I cancel a confirmed stay?', <>Email <a href={`mailto:${house.email}`}>{house.email}</a> with your guest house name, booking ID, name, registered mobile number, check-in date, cancellation reason and whether the request is for all or part of the booking. Confirm deadlines and any refund directly with the booking desk.</>],
    ['Can I move the check-in date after confirmation?', <>The Trust states that confirmed booking dates cannot be moved. Contact the <a href="/contact/">booking desk</a> to discuss cancellation before making another enquiry.</>],
    ['What are the darshan and aarti timings?', <>Darshan is listed from 6:00 AM to 10:00 PM. Aarti is at 7:00 AM, noon and 7:00 PM. The <a href="/pilgrim-guide/">pilgrim guide</a> also covers temple entry and nearby shrines.</>],
    ['Can I bring my phone to the temple?', <>The Trust says phones, cameras and other electronic devices are not allowed inside. Allow time to use the cloakroom before entering; a shoe house is also available.</>],
    ['Which station should I use for the guest house?', <>The Trust lists Somnath and Veraval as the nearest railway stations. Check which station your train serves and use the <a href="/contact/">address and directions</a> for the final leg.</>],
  ];
  return <><p>Answers to common questions about room charges, check-in, booking changes and visiting the temple.</p><div className="faq-list">{questions.map(([question, answer]) => <section id={question.startsWith('How do I cancel') ? 'cancellations' : undefined} key={question}><h2>{question}</h2><p>{answer}</p></section>)}</div></>;
}

function PrivacyPolicy() {
  return <>
    <p>Effective date: <time dateTime="2026-12-09">9 December 2026</time>. This Privacy Policy explains how this website handles information when you browse pages or initiate a stay enquiry.</p>
    <section className="detail-section"><h2>Information we collect</h2>
      <p>This website is a static informational and stay-enquiry site. It does not require user accounts, does not process online payments, and does not store form submissions on a web server.</p>
      <ul className="info-list">
        <li><strong>Stay enquiry form:</strong> Details you type (name, dates, room preference, guest count and optional notes) stay in your browser and are used solely to compose a draft in your own email app.</li>
        <li><strong>Phone and WhatsApp:</strong> Tapping the Call or WhatsApp buttons opens your phone dialler or WhatsApp directly to connect with <Phone />.</li>
        <li><strong>Hosting logs:</strong> Our hosting provider (Vercel) may process standard technical request logs (such as IP address, browser type and requested URL) to deliver pages securely and prevent abuse.</li>
      </ul>
    </section>
    <section className="detail-section"><h2>Advertising, cookies and third-party services</h2>
      <p>We promote this website through Google Ads and may use cookies, URL parameters, or measurement tags (such as Google Ads conversion tracking or analytics) to measure ad performance and improve visitor experience. The <a href="/contact/#map">Contact page</a> also embeds Google Maps. Data processed by Google services is governed by Google's Privacy Policy, and you can manage or opt out of personalized advertising through Google Ad Settings or your browser cookie controls.</p>
    </section>
    <section className="detail-section"><h2>Sensitive information</h2>
      <p>Do not send identity document numbers, Aadhaar/PAN details, or credit/debit card details through the enquiry form or unencrypted email.</p>
    </section>
    <section className="detail-section"><h2>Contact for privacy questions</h2>
      <p>For questions about this policy or your enquiry details, call <Phone /> or email <a href={`mailto:${house.contactEmail}`}>{house.contactEmail}</a>.</p>
    </section>
  </>;
}

function Terms() {
  return <>
    <p>Effective date: <time dateTime="2026-12-09">9 December 2026</time>. By using this website, you agree to the following terms.</p>
    <section className="detail-section"><h2>Purpose of this website</h2>
      <p>This website provides room tariff information, arrival guidance, and Somnath pilgrim information for visitors planning a stay at {house.name}, Prabhas Patan, Somnath. It is an informational and stay-enquiry portal and does not take online bookings or process payments.</p>
    </section>
    <section className="detail-section"><h2>Enquiries, tariffs and availability</h2>
      <ul className="info-list">
        <li>Submitting a stay enquiry, calling <Phone />, or messaging on WhatsApp does not automatically confirm or hold a room reservation.</li>
        <li>Published room tariffs, security deposits, GST, extra-person charges, and darshan or aarti timings are provided for planning reference and are subject to change without notice.</li>
        <li>Confirm final room availability, total billing amount, cancellation rules, and check-in instructions directly before making travel arrangements.</li>
      </ul>
    </section>
    <section className="detail-section"><h2>Content and photo credits</h2>
      <p>Photographs are credited on the <a href="/gallery/#photo-credits">Gallery photo credits</a> section, including images licensed under Creative Commons (CC0 and CC BY-SA 4.0) from Wikimedia Commons.</p>
    </section>
    <section className="detail-section"><h2>Limitation of liability</h2>
      <p>While information is checked regularly, we make no warranty that all third-party schedules, tariffs, or external links (such as Google Maps) are error-free at all times. Use of external links is subject to those services' own terms.</p>
    </section>
    <section className="detail-section"><h2>Contact</h2>
      <p>Questions about these terms can be directed to <Phone /> or <a href={`mailto:${house.contactEmail}`}>{house.contactEmail}</a>.</p>
    </section>
  </>;
}

const views = {
  '/rooms/': Rooms,
  '/facilities/': Facilities,
  '/pilgrim-guide/': Pilgrimage,
  '/gallery/': Gallery,
  '/contact/': Contact,
  '/stay-enquiry/': Enquiry,
  '/faq/': Faq,
  '/privacy-policy/': PrivacyPolicy,
  '/terms/': Terms,
};
const navHidden = new Set(['/faq/', '/privacy-policy/', '/terms/']);

function App({ route }) {
  const home = route === '/';
  const Content = views[route];
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header>
      <div className="masthead"><div className="wrap masthead-inner"><span>Prabhas Patan, Gujarat</span><Phone>Guest house: {house.phoneLabel}</Phone></div></div>
      <div className="wrap brand">
        <p lang="gu" className="greeting">જય સોમનાથ</p>
        {home ? <h1>{house.name}</h1> : <p className="brand-name"><a href="/">{house.name}</a></p>}
        <p>{house.alternateName} · {house.manager}</p>
      </div>
      <div className="navigation"><nav className="wrap" aria-label="Main navigation">
        {Object.entries(pages).filter(([path]) => !navHidden.has(path)).map(([path, [label]]) => <a key={path} href={path} aria-current={route === path ? 'page' : undefined} className={path === enquiry ? 'nav-book' : undefined}>{label}</a>)}
      </nav></div>
    </header>
    <main id="main" tabIndex={-1}>
      {home ? <Home /> : <div className="wrap section page-content">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">{pages[route]?.[0] ?? 'Page not found'}</span></nav>
        <h1>{pages[route]?.[1] ?? 'Page not found'}</h1>
        {Content ? <Content /> : <p>This address does not have a page. <a href="/">Return to the homepage</a>.</p>}
      </div>}
    </main>
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-title">{house.name}</p>
          <p>Managed by {house.manager}</p>
          <address>{house.street}<br />{house.locality}, Somnath<br />Gir Somnath, {house.region} {house.postalCode}</address>
          <a href={house.directions}>Get directions in Google Maps</a>
        </div>
        <nav aria-label="Footer navigation">
          <p className="footer-title">Plan your stay</p>
          <ul>
            <li><a href="/rooms/">Rooms &amp; tariffs</a></li>
            <li><a href="/facilities/#arrival">Facilities &amp; arrival</a></li>
            <li><a href="/pilgrim-guide/">Somnath pilgrim guide</a></li>
            <li><a href="/gallery/">Photo gallery</a></li>
            <li><a href="/faq/">Frequently asked questions</a></li>
          </ul>
        </nav>
        <div>
          <p className="footer-title">Reception &amp; enquiries</p>
          <p>Guest house: <Phone /><br />Landline: <Phone number={house.landline}>{house.landlineLabel}</Phone></p>
          <p>Central booking office: <Phone number={house.centralPhone}>{house.centralPhoneLabel}</Phone><br />General enquiries: 8:00 AM to 9:00 PM</p>
          <p>Booking: <a href={`mailto:${house.email}`}>{house.email}</a><br />Contact: <a href={`mailto:${house.contactEmail}`}>{house.contactEmail}</a></p>
          <div className="footer-actions"><EnquireLink /><a href="/contact/">Contact details</a></div>
          <ContactButtons />
        </div>
      </div>
      <div className="wrap footer-note">
        <p>Information checked <time dateTime="2026-12-09">9 December 2026</time>.</p>
        <div className="footer-links">
          <a href="/privacy-policy/">Privacy Policy</a>
          <a href="/terms/">Terms of Use</a>
          <a href="/gallery/#photo-credits">Photo credits</a>
        </div>
      </div>
    </footer>
    <FloatingContact />
  </>;
}

export function renderPage(template, origin = '', route = '/') {
  const page = pages[route];
  const canonical = page && origin ? `${origin}${route}` : '';
  const title = route === '/' ? `${pages['/'][1]} | Rooms & Tariffs` : `${page?.[1] ?? 'Page not found'} | ${house.name}`;
  const description = page?.[2] ?? 'This page could not be found.';
  const addressSchema = {
    '@type': 'PostalAddress',
    streetAddress: house.street,
    addressLocality: house.locality,
    addressRegion: house.region,
    postalCode: house.postalCode,
    addressCountry: 'IN',
  };
  const geoSchema = {
    '@type': 'GeoCoordinates',
    latitude: house.geo.lat,
    longitude: house.geo.lng,
  };
  const contactPoints = [
    { '@type': 'ContactPoint', telephone: house.phone, email: house.email, contactType: 'reservations', areaServed: 'IN', availableLanguage: ['English', 'Hindi', 'Gujarati'] },
    { '@type': 'ContactPoint', telephone: house.centralPhone, email: house.contactEmail, contactType: 'customer service', areaServed: 'IN', availableLanguage: ['English', 'Hindi', 'Gujarati'] },
  ];
  const roomOffers = rooms.map(({ name, beds, tariff }) => ({
    '@type': 'Offer',
    name,
    price: tariff,
    priceCurrency: 'INR',
    availability: 'https://schema.org/InStock',
    itemOffered: {
      '@type': 'HotelRoom',
      name,
      description: `Sea-facing ${name} with ${beds} beds at ${house.name}, Somnath.`,
      occupancy: { '@type': 'QuantitativeValue', maxValue: beds },
    },
    ...(origin && { url: `${origin}/rooms/#${roomSlug(name)}` }),
  }));
  const schema = route === '/' ? {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    ...(origin && { '@id': `${origin}/#lodging` }),
    name: house.name,
    alternateName: house.alternateName,
    description,
    telephone: house.phone,
    email: house.email,
    priceRange: house.priceRange,
    currenciesAccepted: house.currenciesAccepted,
    paymentAccepted: house.paymentAccepted,
    ...(origin && { image: `${origin}/images/guest-house-exterior.webp` }),
    address: addressSchema,
    geo: geoSchema,
    hasMap: house.directions,
    checkinTime: `${house.checkin}:00+05:30`,
    checkoutTime: `${house.checkout}:00+05:30`,
    contactPoint: contactPoints,
    amenityFeature: house.amenities.map((name) => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
    makesOffer: roomOffers,
    ...(canonical && { url: canonical }),
  } : canonical ? {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
      { '@type': 'ListItem', position: 2, name: page[0], item: canonical },
    ],
  } : null;

  let extraSchema = null;
  if (route === '/' && origin) {
    extraSchema = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${origin}/#website`,
      name: house.name,
      alternateName: house.alternateName,
      url: `${origin}/`,
      inLanguage: 'en-IN',
      publisher: { '@type': 'Organization', name: house.manager },
    };
  } else if (route === '/faq/') {
    extraSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqPlainEntries.map(([q, a]) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    };
  } else if (route === '/rooms/') {
    extraSchema = {
      '@context': 'https://schema.org',
      '@type': 'OfferCatalog',
      name: `${house.name} Room Tariffs`,
      itemListElement: roomOffers,
    };
  } else if (route === '/contact/') {
    extraSchema = {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: title,
      description,
      ...(canonical && { url: canonical }),
      mainEntity: {
        '@type': 'LodgingBusiness',
        name: house.name,
        telephone: house.phone,
        email: house.email,
        address: addressSchema,
        geo: geoSchema,
        hasMap: house.directions,
        contactPoint: contactPoints,
      },
    };
  } else if (route === '/pilgrim-guide/') {
    extraSchema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: pages['/pilgrim-guide/'][1],
      description,
      datePublished: '2026-12-08',
      dateModified: '2026-12-09',
      inLanguage: 'en-IN',
      author: { '@type': 'Organization', name: house.name },
      publisher: { '@type': 'Organization', name: house.name },
      ...(origin && { image: `${origin}/images/somnath-temple-1280.webp`, mainEntityOfPage: `${origin}/pilgrim-guide/` }),
    };
  } else if (route === '/gallery/' && origin) {
    extraSchema = {
      '@context': 'https://schema.org',
      '@type': 'ImageGallery',
      name: pages['/gallery/'][1],
      description,
      url: `${origin}/gallery/`,
      associatedMedia: [
        ...Object.entries(propertyPhotos).map(([name, [caption, alt]]) => ({
          '@type': 'ImageObject',
          contentUrl: `${origin}/images/guest-house-${name}.webp`,
          caption,
          description: alt,
        })),
        ...roomViews.map(({ src, caption, alt }) => ({
          '@type': 'ImageObject',
          contentUrl: `${origin}${src}`,
          caption,
          description: alt,
        })),
      ],
    };
  }

  const meta = (key, content, attribute = 'name') => <meta {...{ [attribute]: key }} content={content} />;
  const head = renderToStaticMarkup(<>
    <title>{title}</title>{meta('description', description)}
    {canonical
      ? meta('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')
      : meta('robots', 'noindex,follow')}
    {meta('geo.region', 'IN-GJ')}
    {meta('geo.placename', 'Prabhas Patan, Somnath, Gujarat')}
    {meta('geo.position', `${house.geo.lat};${house.geo.lng}`)}
    {meta('ICBM', `${house.geo.lat}, ${house.geo.lng}`)}
    {route === '/' && <link rel="preload" as="image" href="/images/guest-house-exterior.webp" fetchPriority="high" />}
    {meta('og:type', 'website', 'property')}{meta('og:locale', 'en_IN', 'property')}
    {meta('og:site_name', house.name, 'property')}
    {meta('og:title', title, 'property')}{meta('og:description', description, 'property')}
    {meta('twitter:card', canonical ? 'summary_large_image' : 'summary')}
    {meta('twitter:title', title)}{meta('twitter:description', description)}
    {canonical && <>
      <link rel="canonical" href={canonical} />
      <link rel="alternate" hrefLang="en-IN" href={canonical} />
      <link rel="alternate" hrefLang="x-default" href={canonical} />
      {meta('og:url', canonical, 'property')}
      {meta('og:image', `${origin}/images/guest-house-social.jpg`, 'property')}
      {meta('og:image:width', '1200', 'property')}{meta('og:image:height', '630', 'property')}
      {meta('og:image:alt', propertyPhotos.exterior[1], 'property')}
      {meta('twitter:image', `${origin}/images/guest-house-social.jpg`)}{meta('twitter:image:alt', propertyPhotos.exterior[1])}
    </>}
  </>);
  const toLd = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replaceAll('<', '\\u003c')}</script>`;
  const jsonLd = [schema, extraSchema].filter(Boolean).map(toLd).join('\n');
  return template.replace('<!--page-head-->', () => `${head}\n${jsonLd}`)
    .replace('<!--page-body-->', () => renderToStaticMarkup(<App route={route} />));
}
