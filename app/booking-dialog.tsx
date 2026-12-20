import { useEffect, useRef, useState, type FormEvent } from 'react';
import { RiverDineLogo } from './river-dine-logo';
import { WhatsAppIcon } from './social-icons';
import {
  ArrowUpRight,
  ChevronDown,
  Minus,
  PartyPopper,
  Plus,
  Users,
  Utensils,
  X,
} from 'lucide-react';

export type EnquiryType = 'table' | 'banquet';

type Props = {
  initialType: EnquiryType;
  whatsapp: string;
  onDismiss: () => void;
};

const timeZone = 'Asia/Kolkata';
const localDate = new Intl.DateTimeFormat('en-CA', {
  timeZone,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});
const visitFormat = new Intl.DateTimeFormat('en-IN', {
  timeZone,
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  hour12: true,
});

export function BookingDialog({ initialType, whatsapp, onDismiss }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [type, setType] = useState(initialType);
  const [guests, setGuests] = useState(initialType === 'table' ? '2' : '');
  const [draft, setDraft] = useState('');
  const isEvent = type === 'banquet';

  useEffect(() => {
    const modal = dialog.current!;
    const trigger = document.activeElement;
    modal.showModal();
    return () => {
      modal.close();
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);

  function changeGuests(delta: number) {
    setGuests(String(Math.max(1, Number(guests) + delta)));
    setDraft('');
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const field = (key: string) => form.elements.namedItem(key) as HTMLInputElement;
    const name = field('name').value.trim();
    const phone = field('guestPhone').value.trim();
    const visit = new Date(field('date').value + 'T' + field('time').value + ':00+05:30');
    const note = field('note').value.trim();
    field('name').setCustomValidity(name ? '' : 'Enter your name.');
    field('guestPhone').setCustomValidity(
      /^\+?[\d ()-]+$/.test(phone) && /^\d{10,15}$/.test(phone.replace(/\D/g, ''))
        ? ''
        : 'Enter a phone number with 10 to 15 digits.',
    );
    field('time').setCustomValidity(
      visit.getTime() > Date.now() ? '' : 'Choose a future date and time in Nashik.',
    );
    if (!form.reportValidity()) return;

    const message = [
      isEvent
        ? 'Namaste RiverDine, I would like to enquire about a banquet.'
        : 'Namaste RiverDine, I would like to enquire about a table.',
      'Name: ' + name,
      'Phone: ' + phone,
      'When: ' + visitFormat.format(visit) + ' IST',
      'Guests: ' + guests,
      ...(note ? ['Request: ' + note] : []),
      isEvent
        ? 'Please confirm availability and share your banquet options.'
        : 'Please confirm table availability.',
    ].join('\n');
    const url = whatsapp + '?text=' + encodeURIComponent(message);
    setDraft(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  }

  return (
    <dialog
      ref={dialog}
      className="booking-modal"
      aria-labelledby="booking-title"
      aria-describedby="booking-hint"
      onCancel={onDismiss}
      onClick={(event) => {
        if (event.target === event.currentTarget) onDismiss();
      }}
    >
      <div className="booking-panel">
        <header className="booking-cover">
          <button type="button" className="booking-close" onClick={onDismiss} aria-label="Close enquiry">
            <X />
          </button>
          <div>
            <RiverDineLogo /> RiverDine · Nashik
          </div>
          <h2 id="booking-title">{isEvent ? 'Plan your event' : 'Plan your visit'}</h2>
        </header>
        <form
          onSubmit={submit}
          onInput={(event) => {
            const input = event.target;
            if (input instanceof HTMLInputElement) {
              input.setCustomValidity('');
              if (input.name === 'date') {
                const time = event.currentTarget.elements.namedItem('time') as HTMLInputElement;
                time.setCustomValidity('');
              }
            }
            setDraft('');
          }}
        >
          <div className="booking-types" role="group" aria-label="Enquiry type">
            <button
              type="button"
              aria-pressed={!isEvent}
              onClick={() => {
                setType('table');
                setDraft('');
              }}
            >
              <Utensils /> Table
            </button>
            <button
              type="button"
              aria-pressed={isEvent}
              onClick={() => {
                setType('banquet');
                setDraft('');
              }}
            >
              <PartyPopper /> Banquet
            </button>
          </div>
          <div className="booking-row">
            <label>
              Date
              <input type="date" name="date" min={localDate.format(new Date())} required />
            </label>
            <label>
              Time
              <input type="time" name="time" required />
            </label>
          </div>
          <div className="booking-guests">
            <label htmlFor="guest-count">
              <Users /> Guests
            </label>
            <div className="booking-count">
              <button
                type="button"
                aria-label="Remove a guest"
                disabled={Number(guests) <= 1}
                onClick={() => changeGuests(-1)}
              >
                <Minus />
              </button>
              <input
                id="guest-count"
                name="guests"
                inputMode="numeric"
                required
                pattern="[1-9][0-9]*"
                title="Enter a guest count of at least one"
                placeholder="Qty"
                value={guests}
                onChange={(e) => setGuests(e.target.value.replace(/\D/g, '').replace(/^0+/, ''))}
              />
              <button type="button" aria-label="Add a guest" onClick={() => changeGuests(1)}>
                <Plus />
              </button>
            </div>
          </div>
          <div className="booking-row booking-contact">
            <label>
              Your name
              <input name="name" autoComplete="name" placeholder="Full name" required />
            </label>
            <label>
              Phone number
              <input name="guestPhone" type="tel" autoComplete="tel" placeholder="+91 98765 43210" required />
            </label>
          </div>
          <details className="booking-note" open={isEvent}>
            <summary>
              {isEvent ? 'Event details' : 'Add a special request'} <span>(optional)</span>
              <ChevronDown />
            </summary>
            <label htmlFor="booking-note" className="booking-note-label">
              Special request
            </label>
            <textarea
              id="booking-note"
              name="note"
              rows={2}
              placeholder={
                isEvent
                  ? 'Occasion, seating or menu preferences'
                  : 'Occasion, dietary needs or seating preferences'
              }
            />
          </details>
          <div className="booking-submit">
            <button type="submit">
              <WhatsAppIcon />
              Continue in WhatsApp
              <ArrowUpRight />
            </button>
            <p id="booking-hint" role="status">
              {draft ? (
                <>
                  Send the draft in WhatsApp to request availability.{' '}
                  <a href={draft} target="_blank" rel="noreferrer">
                    Reopen draft
                  </a>
                </>
              ) : (
                'Send your request in WhatsApp. RiverDine will confirm availability.'
              )}
            </p>
          </div>
        </form>
      </div>
    </dialog>
  );
}
