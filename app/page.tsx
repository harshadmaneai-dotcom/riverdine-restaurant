'use client';

import { ReactNode, useState, useRef, useEffect } from 'react';
import { BookingDialog, type EnquiryType } from './booking-dialog';
import { RiverDineLogo } from './river-dine-logo';
import { InstagramIcon, WhatsAppIcon } from './social-icons';
import { reveal, useScrollReveals } from './motion';
import { fullAddress, maps } from './location';
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Coffee,
  GlassWater,
  Camera,
  Leaf,
  MapPin,
  Menu,
  Navigation,
  Phone,
  Star,
  Utensils,
  Users,
  X,
} from 'lucide-react';

const phone = '919923273444';
const insta = 'https://www.instagram.com/riverdine.restaurant/?hl=en';
const gallery = [
  {
    src: '/images/riverdine/cocktail.webp',
    alt: 'A cocktail from RiverDine’s Instagram profile',
    label: 'An evening, poured',
  },
  {
    src: '/images/riverdine/dessert.webp',
    alt: 'Chocolate dessert shared on RiverDine’s Instagram profile',
    label: 'A sweet finish',
  },
  {
    src: '/images/riverdine/hero.webp',
    alt: 'Restaurant dining room shared on RiverDine’s Instagram profile',
    label: 'Settle in',
  },
  {
    src: '/images/riverdine/celebration.webp',
    alt: 'Celebration setup at RiverDine shared on Instagram',
    label: 'Gather together',
  },
  {
    src: '/images/riverdine/banquet.webp',
    alt: 'Banquet space decorated for a celebration at RiverDine',
    label: 'Make it a moment',
  },
  {
    src: '/images/riverdine/stage.webp',
    alt: 'Event stage decor at RiverDine shared on Instagram',
    label: 'Your occasion, here',
  },
  { src: '/images/riverdine/drink.webp', alt: 'A RiverDine cocktail', label: 'Raise a glass' },
];

const dial = 'tel:+' + phone;
const whatsapp = 'https://wa.me/' + phone;
const reviews = 'https://www.google.com/search?q=RiverDine+Restaurant+Banquet+Nashik+reviews';
const hours = 'Open daily, 12 PM – 12 AM';
const rating = '4.1';
const reviewCount = '3,136';

const sections = [
  ['home', 'Home'],
  ['menu', 'Menu'],
  ['about', 'About'],
  ['experiences', 'Experiences'],
  ['gallery', 'Gallery'],
  ['visit', 'Visit us'],
];
const filters = ['All', 'Indian', 'Across the table', 'Drinks', 'Something sweet'];
const choices = [
  ['From the tandoor', 'Smoky, spiced and made for the middle of the table.', 1],
  ['Indian favourites', 'Comforting classics and regional flavours to settle into.', 1],
  ['Biryani', 'Ask the team which biryanis are on the menu today.', 1],
  ['Asian flavours', 'Explore the Asian side of our multi-cuisine menu.', 2],
  ['Cocktails & company', 'A good pour, a little conversation, and no need to hurry.', 3],
  ['Continental plates', 'For a different flavour alongside your Indian favourites.', 2],
  ['Drinks for the table', 'Ask about today’s drinks and what pairs well with your meal.', 3],
  ['Chocolate cake', 'A glimpse of the chocolate dessert from our Instagram gallery.', 4],
  ['A sweet finish', 'Save a little space and ask what’s on the dessert menu today.', 4],
] as const;
const experiences = [
  [
    'Tandoor & grill',
    'Smoky, spiced plates made for the middle of the table, alongside Indian favourites.',
    2,
  ],
  ['Cocktails & company', 'Crafted drinks and conversation for a slower evening.', 0],
  ['A sweet finish', 'Save a little space for dessert, or share a slice around the table.', 1],
  ['Celebrations', 'Bring everyone together for a birthday, a family gathering or a special evening.', 5],
] as const;
const offerings = [
  [Star, 'Fine dining', 'A relaxed meal, a little time and a table for good company.'],
  [Leaf, 'Indian flavours', 'A broad menu of Indian favourites and multi-cuisine plates.'],
  [GlassWater, 'Cocktails & drinks', 'Take a look at the cocktails and drinks on our Instagram.'],
  [MapPin, 'A Nashik address', 'Find RiverDine opposite Asaram Bapu Bridge in Savarkar Nagar.'],
  [Clock3, 'Plan your visit', 'Open daily, 12 PM to 12 AM.'],
  [Users, 'Banquet enquiries', 'Ask the team about the available spaces for your event.'],
] as const;
const details = [
  ['At the table', 'Explore Indian, Asian and Continental flavours.', '#menu'],
  ['With friends', 'See our latest drinks and desserts on Instagram.', insta],
  ['Family gatherings', 'Speak to the team about seating for your group.', dial],
  ['Private celebrations', 'Share a date and guest count for a banquet.', '#events'],
  ['Getting here', 'Find us near Nandawan Lawns, off Gangapur Road.', maps],
  ['Opening hours', 'Open daily, 12 PM to 12 AM.', maps],
];
function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a className="brand" href="#home" onClick={onClick}>
      <RiverDineLogo />
      <span>
        RiverDine<small>Restaurant & Banquet</small>
      </span>
    </a>
  );
}
function Photo({ index }: { index: number }) {
  const item = gallery[index];
  return <img className={'photo photo-' + index} src={item.src} alt={item.alt} loading="lazy" />;
}
function SectionLabel({ children }: { children: ReactNode }) {
  return <div className="section-label">{children}</div>;
}
function Directions() {
  return (
    <a className="button outline" href={maps} target="_blank" rel="noreferrer">
      <Navigation />
      Get directions
    </a>
  );
}
function ContactButtons() {
  return (
    <>
      <a className="button outline" href={dial}>
        <Phone />
        Call now
      </a>
      <a className="button green" href={whatsapp}>
        <WhatsAppIcon />
        WhatsApp us
      </a>
    </>
  );
}
function Gallery() {
  const strip = useRef<HTMLDivElement>(null);
  function step(dir: number) {
    const el = strip.current;
    if (!el) return;
    const limit = el.scrollWidth - el.clientWidth;
    const amount = el.children[0].clientWidth + 20;
    const left =
      dir === 1 && el.scrollLeft >= limit - 2
        ? 0
        : dir === -1 && el.scrollLeft < 2
          ? limit
          : el.scrollLeft + dir * amount;
    el.scrollTo({ left });
  }
  return (
    <section id="gallery" className="dark pad gallery-section">
      <div className="wrap row-head" {...reveal('fade')}>
        <div>
          <SectionLabel>From our Instagram</SectionLabel>
          <h2>
            A look inside <em>our world.</em>
          </h2>
        </div>
        <div className="controls">
          <button aria-label="Previous gallery photo" onClick={() => step(-1)}>
            <ChevronLeft />
          </button>
          <button aria-label="Next gallery photo" onClick={() => step(1)}>
            <ChevronRight />
          </button>
        </div>
      </div>
      <div
        className="gallery-track"
        ref={strip}
        role="region"
        tabIndex={0}
        aria-label="RiverDine photo gallery"
      >
        {gallery.map((item, i) => (
          <figure key={item.src} {...reveal('fade', i * 70)}>
            <Photo index={i} />
            <span>0{i + 1}</span>
            <figcaption>
              <Camera /> {item.label}
            </figcaption>
          </figure>
        ))}
      </div>
      <a className="button outline follow" href={insta} {...reveal('up', 120)}>
        <InstagramIcon /> Follow us on Instagram
      </a>
    </section>
  );
}
export default function Home() {
  const [filter, setFilter] = useState(0);
  const main = useScrollReveals(filter);
  const [enquiry, setEnquiry] = useState<EnquiryType | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);

  const openBooking = () => {
    setMobileOpen(false);
    setEnquiry('table');
  };
  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia('(min-width: 1024px)');
    const dismiss = () => setMobileOpen(false);
    function close(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        dismiss();
        menuToggle.current?.focus();
      }
    }
    desktop.addEventListener('change', dismiss);
    window.addEventListener('keydown', close);
    return () => {
      desktop.removeEventListener('change', dismiss);
      window.removeEventListener('keydown', close);
    };
  }, [mobileOpen]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="mobile-header dark">
        <Brand onClick={() => setMobileOpen(false)} />
        <nav className="desktop-nav" aria-label="Main navigation">
          {sections.map(([id, name]) => (
            <a key={id} href={'#' + id}>
              {name}
            </a>
          ))}
        </nav>
        <button className="button header-book" onClick={openBooking}>
          Enquire
        </button>
        <button
          ref={menuToggle}
          aria-expanded={mobileOpen}
          aria-controls={mobileOpen ? 'mobile-nav' : undefined}
          aria-label="Toggle navigation"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="hamburger"
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>
        {mobileOpen && (
          <nav id="mobile-nav" className="mobile-nav" aria-label="Main navigation">
            {sections.map(([id, name]) => (
              <a key={id} href={'#' + id} onClick={() => setMobileOpen(false)}>
                {name}
              </a>
            ))}
            <button onClick={openBooking}>Enquire</button>
          </nav>
        )}
      </header>
      {mobileOpen && <div className="nav-backdrop" aria-hidden="true" onClick={() => setMobileOpen(false)} />}
      <main id="main" ref={main} inert={mobileOpen}>
        <section className="hero dark" id="home">
          <div className="hero-copy">
            <SectionLabel>Savarkar Nagar • Nashik</SectionLabel>
            <h1>
              <span>A table for</span>{' '}
              <span>the good</span>{' '}
              <em>
                evenings at
                <br />
                RiverDine.
              </em>
            </h1>
            <p>
              Come in for a leisurely meal, a drink with friends, or a celebration worth gathering for. Indian
              dining and banquet enquiries at <strong>RiverDine, Nashik.</strong>
            </p>
            <div className="actions">
              <a className="button" href="#menu">
                Explore menu <ArrowRight />
              </a>
              <Directions />
            </div>
            <button className="text-link" onClick={openBooking}>
              Or enquire about a table →
            </button>
            <div className="proof">
              <MapPin /> Opposite Asaram Bapu Bridge <a href={maps}>Directions ↗</a>
            </div>
          </div>
          <div className="hero-photo">
            <img
              className="photo"
              src="/images/riverdine/dining-room.jpg"
              alt="The dining room at RiverDine Restaurant & Banquet in Nashik"
              loading="eager"
            />
            <span>A table for every occasion · Nashik</span>
          </div>
          <a className="sideword" href={insta}>
            RiverDine
          </a>
        </section>

        <section className="quick-cards wrap" aria-label="At a glance">
          <a href="#menu" {...reveal('up')}>
            <Coffee />
            <small>At the table</small>Indian & multi-cuisine
          </a>
          <a href="#events" {...reveal('up', 90)}>
            <Users />
            <small>Bring everyone</small>Banquet enquiries
          </a>
          <a href="#visit" {...reveal('up', 180)}>
            <MapPin />
            <small>Find us</small>Savarkar Nagar, Nashik
          </a>
          <a href={insta} {...reveal('up', 270)}>
            <InstagramIcon />
            <small>Follow along</small>@riverdine.restaurant
          </a>
        </section>

        <section className="pad menu-section" id="menu">
          <div className="wrap">
            <div className="menu-intro">
              <div {...reveal('up')}>
                <SectionLabel>The menu</SectionLabel>
                <h2>
                  A little something <em>for everyone.</em>
                </h2>
                <p>
                  From the first plate to the last sip, take your time and find your favourite. Follow RiverDine for the latest menu and daily specials.
                </p>
              </div>
              <div className="feature dark" {...reveal('right', 120)}>
                <Photo index={1} />
                <div>
                  <em>Save room for dessert.</em>
                  <a className="button" href={insta}>
                    <InstagramIcon />
                    Explore
                  </a>
                </div>
              </div>
            </div>
            <div className="filters" role="group" aria-label="Menu categories" {...reveal('up', 80)}>
              {filters.map((name, i) => (
                <button key={name} aria-pressed={filter === i} onClick={() => setFilter(i)}>
                  {name}
                </button>
              ))}
            </div>
            <div className="menu-title">
              <h3>{filter ? filters[filter] : 'At the table'}</h3>
              <small>RiverDine · Nashik</small>
            </div>
            <div className="menu-grid" aria-live="polite">
              {choices
                .filter((c) => !filter || c[2] === filter)
                .map(([title, desc], i) => (
                  <article
                    key={title}
                    className={title === 'Cocktails & company' ? 'dark featured' : ''}
                    {...reveal('up', (i % 6) * 60)}
                  >
                    <h4>{title}</h4>
                    <p>{desc}</p>
                    {title === 'Cocktails & company' && <small>Drinks</small>}
                  </article>
                ))}
            </div>
            <p className="menu-note">
              Menu items, availability and prices change. Call RiverDine for the current menu.
            </p>
            <a className="button outline" href={insta}>
              See what’s cooking <ArrowRight />
            </a>
          </div>
        </section>

        <section className="pad sand" id="about">
          <div className="wrap split story">
            <div className="collage" {...reveal('image')}>
              <Photo index={0} />
              <div>
                <Photo index={1} />
              </div>
            </div>
            <div {...reveal('right', 100)}>
              <SectionLabel>Our place</SectionLabel>
              <h2>
                Good food.
                <br />
                <em>Good company.</em>
                <br />
                No rush.
              </h2>
              <p>
                Make room for another plate, stay a little longer, and let the evening take its time. RiverDine brings together Indian dining, a relaxed restaurant setting and a place to celebrate in
                Nashik.
              </p>
              <p>
                Find us near Nandawan Lawns, off Gangapur Road in Savarkar Nagar. For the latest menu and venue
                moments, follow us on Instagram.
              </p>
              <address>— RiverDine, Nashik</address>
              <div className="perks">
                <span>
                  <Utensils />
                  Indian dining
                </span>
                <span>
                  <GlassWater />
                  Cocktails
                </span>
                <span>
                  <Users />
                  Banquets
                </span>
              </div>
              <div className="actions">
                <a className="button solid" href="#menu">
                  Explore the menu <ArrowRight />
                </a>
                <a className="text-link" href={insta}>
                  Instagram ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        <div className="marquee dark">
          <div>
            {Array.from({ length: 4 }, (_, i) => (
              <span key={i}>
                A place to gather <b>✦</b> RiverDine <b>✦</b> Nashik <b>✦</b> Good evenings <b>✦</b>{' '}
              </span>
            ))}
          </div>
        </div>

        <section className="pad dark textured" id="experiences">
          <div className="wrap">
            <div className="row-head">
              <div {...reveal('up')}>
                <SectionLabel>Make an evening of it</SectionLabel>
                <h2>
                  Four things to make
                  <br />
                  an <em>evening.</em>
                </h2>
              </div>
              <a className="button outline" href="#visit" {...reveal('up', 120)}>
                Plan your visit <ArrowRight />
              </a>
            </div>
            <div className="experiences">
              {experiences.map(([title, desc, index], i) => (
                <a
                  {...reveal('up', i * 110)}
                  key={title}
                  href={
                    whatsapp +
                    '?text=' +
                    encodeURIComponent(
                      'Hello RiverDine, I would like to enquire about ' + title.toLowerCase() + '.',
                    )
                  }
                >
                  <div>
                    <Photo index={index} />
                    <span>0{i + 1}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="pad dark textured" id="offerings">
          <div className="wrap">
            <div className="center" {...reveal('up')}>
              <SectionLabel>More ways to gather</SectionLabel>
              <h2>
                However you like
                <br />
                to <em>gather.</em>
              </h2>
              <p>
                Drop in for a meal, make it a night out, or start planning a celebration. Call us and we’ll
                help you find the right fit.
              </p>
            </div>
            <div className="offerings">
              {offerings.map(([Icon, title, desc], i) => (
                <article key={title} {...reveal('up', (i % 3) * 100)}>
                  <span>0{i + 1}</span>
                  <Icon />
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <Gallery />

        <section className="pad sand" id="reviews">
          <div className="wrap">
            <div className="center" {...reveal('up')}>
              <SectionLabel>The experience</SectionLabel>
              <h2>
                Come for the
                <br />
                <em>good feeling.</em>
              </h2>
              <p>
                Good food, warm company and a setting for all kinds of plans. Find recent guest feedback and
                share your own after your visit.
              </p>
            </div>
            <div className="reviews">
              <a href={reviews} className="review-badge" {...reveal('left')}>
                <RiverDineLogo />
                RiverDine<small>Rated {rating} on Google ↗</small>
              </a>
              <div className="dark" {...reveal('right', 120)}>
                <div
                  className="rating"
                  aria-label={'Rated ' + rating + ' out of 5 from ' + reviewCount + ' Google reviews'}
                >
                  <strong>{rating}</strong>
                  <div>
                    <span className="stars" aria-hidden="true">
                      <Star />
                      <Star />
                      <Star />
                      <Star />
                      <Star className="part" />
                    </span>
                    <small>{reviewCount} Google reviews</small>
                  </div>
                </div>
                <span aria-hidden="true">“</span>
                <h3>Your evening starts here.</h3>
                <p>Read what guests say about dining and celebrating at RiverDine in Nashik.</p>
                <div className="actions">
                  <a className="button" href={reviews}>
                    Read guest reviews <ArrowRight />
                  </a>
                  <a className="button outline" href={maps}>
                    Find us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="pad">
          <div className="wrap split guide">
            <div {...reveal('left')}>
              <SectionLabel>RiverDine · Nashik</SectionLabel>
              <h2>
                Make a plan
                <br />
                <em>for your visit.</em>
              </h2>
              <p>
                Find the right setting for an easy dinner, a night out or a celebration with everyone around
                the table.
              </p>
              <div className="actions">
                <button className="button solid" onClick={openBooking}>
                  Enquire about a table <ArrowRight />
                </button>
                <Directions />
              </div>
            </div>
            <div className="details">
              {details.map(([title, desc, url], i) => (
                <a href={url} key={title} {...reveal('up', i * 80)}>
                  <Check />
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="sand" id="events">
          <div className="wrap">
            <div className="event-card">
              <div {...reveal('image')}>
                <Photo index={4} />
              </div>
              <div {...reveal('right')}>
                <SectionLabel>Private events & banquets</SectionLabel>
                <h2>
                  Make room
                  <br />
                  for <em>everyone.</em>
                </h2>
                <p>
                  Planning a birthday, family gathering or a special evening? Tell us about your date, guest
                  count and plans. The venue team can confirm the available spaces and arrangements.
                </p>
                <ul>
                  <li>Birthdays</li>
                  <li>Family gatherings</li>
                  <li>Private dining</li>
                  <li>Banquet enquiries</li>
                </ul>
                <div className="actions">
                  <button className="button solid" onClick={() => setEnquiry('banquet')}>
                    Ask about your event <ArrowRight />
                  </button>
                  <ContactButtons />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="dark" id="visit">
          <a href={maps} className="location" aria-label="Find RiverDine on Google Maps" {...reveal('fade')}>
            <Photo index={2} />
            <span>
              <MapPin /> Open in Maps ↗
            </span>
          </a>
          <div className="visit-copy" {...reveal('right')}>
            <SectionLabel>Find your way</SectionLabel>
            <h2>See you at RiverDine.</h2>
            <small>Restaurant & Banquet · Nashik</small>
            <dl>
              <dt>
                <MapPin />
                Address
              </dt>
              <dd>{fullAddress}</dd>
              <dt>
                <Phone />
                Phone
              </dt>
              <dd>
                <a href={dial}>+91 99232 73444</a>
              </dd>
              <dt>
                <Clock3 />
                Opening hours
              </dt>
              <dd>{hours}</dd>
            </dl>
            <div className="actions">
              <Directions />
              <ContactButtons />
            </div>
            <div className="proof">
              Planning ahead?{' '}
              <button className="text-link" onClick={openBooking}>
                Enquire about a table →
              </button>
            </div>
          </div>
        </section>

        <section className="closing dark center">
          <Photo index={2} />
          <SectionLabel>Your table is waiting</SectionLabel>
          <h2>
            Let’s make it
            <br />
            <em>a good evening.</em>
          </h2>
          <p>For table availability or a banquet enquiry, reach RiverDine directly.</p>
          <div className="actions">
            <a className="button" href="#menu">
              View menu <ArrowRight />
            </a>
            <Directions />
          </div>
          <button className="text-link" onClick={openBooking}>
            Make an enquiry →
          </button>
        </section>
        <footer className="dark">
          <div className="wrap footer">
            <div>
              <Brand />
              <p>Good food. Good company. A place to gather.</p>
              <div className="social">
                <a aria-label="Instagram" href={insta}>
                  <InstagramIcon />
                </a>
                <a aria-label="WhatsApp" href={whatsapp}>
                  <WhatsAppIcon />
                </a>
                <a aria-label="Call RiverDine" href={dial}>
                  <Phone />
                </a>
              </div>
            </div>
            <div>
              <h3>Explore</h3>
              {sections.map(([id, name]) => (
                <a key={id} href={'#' + id}>
                  {name}
                </a>
              ))}
            </div>
            <div>
              <h3>Come by</h3>
              <a href={maps}>{fullAddress}</a>
              <a href={dial}>+91 99232 73444</a>
              <a href={insta}>Instagram ↗</a>
            </div>
            <div>
              <h3>Opening hours</h3>
              <a href={maps}>{hours}</a>
              <a className="text-link" href={maps}>
                Find us on Google Maps
              </a>
            </div>
            <div className="footer-bottom">
              <span>© {new Date().getFullYear()} RiverDine Restaurant & Banquet</span>
              <span>Made for good evenings in Nashik</span>
              <a href="#home">Back to top ↑</a>
            </div>
          </div>
        </footer>
      </main>
      <div className="mobile-actions" inert={mobileOpen}>
        <a href={dial}>
          <Phone />
          Call
        </a>
        <a href={whatsapp}>
          <WhatsAppIcon />
          WhatsApp
        </a>
        <a href={maps}>
          <Navigation />
          Directions
        </a>
        <button onClick={openBooking}>
          <CalendarDays />
          Enquire
        </button>
      </div>

      {enquiry && (
        <BookingDialog initialType={enquiry} whatsapp={whatsapp} onDismiss={() => setEnquiry(null)} />
      )}
    </>
  );
}
