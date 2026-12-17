import { useState, type FormEvent } from 'react';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Checkbox } from '../../components/Checkbox';
import { Navigation, type NavLink } from '../../components/Navigation';
import { Select, type SelectOption } from '../../components/Select';

export type Booking = {
  slot: string;
  addOns: string[];
};

export type ClassBookingProps = {
  /** Called with the chosen time slot and add-ons when the booking is valid. */
  onBook?: (booking: Booking) => void;
};

const links: NavLink[] = [
  { label: 'Classes', href: '#classes', current: true },
  { label: 'Equipment', href: '#equipment' },
  { label: 'Membership', href: '#membership' },
  { label: 'My bookings', href: '#bookings' },
];

const timeSlots: SelectOption[] = [
  { value: 'sat-9', label: 'Sat 9:00 am', note: '6 spots' },
  { value: 'sat-13', label: 'Sat 1:00 pm', note: '2 spots' },
  { value: 'sat-16', label: 'Sat 4:00 pm', note: 'Full', disabled: true },
  { value: 'sun-10', label: 'Sun 10:00 am', note: '8 spots' },
  { value: 'sun-14', label: 'Sun 2:00 pm', note: '5 spots' },
];

const addOns = [
  { id: 'glasses', label: 'Safety glasses', description: 'Free to borrow' },
  { id: 'hearing', label: 'Hearing protection', description: 'Free to borrow' },
  { id: 'apron', label: 'Shop apron', description: '+$5 rental' },
  { id: 'kit', label: 'Starter hand tool kit', description: '+$15, yours to keep' },
];

const WorkshopPicture = () => (
  <svg viewBox="0 0 320 140" role="img" aria-label="Workbench with hand tools">
    <rect width="320" height="140" className="fill-bg-subtle" />
    <rect x="30" y="86" width="260" height="14" rx="2" className="fill-text-secondary" />
    <rect x="48" y="100" width="10" height="30" className="fill-text-secondary" />
    <rect x="262" y="100" width="10" height="30" className="fill-text-secondary" />
    <rect x="80" y="54" width="70" height="10" rx="2" className="fill-action-primary-bg" />
    <rect x="180" y="40" width="12" height="46" rx="2" className="fill-accent-bg" />
  </svg>
);

/**
 * Booking page for one class. The form sits beside the Card, not inside it:
 * the Card clips its contents, which would cut off the Select's option list.
 */
export function ClassBooking({ onBook }: ClassBookingProps) {
  const [slot, setSlot] = useState<string>();
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const [slotError, setSlotError] = useState<string>();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!slot) {
      setSlotError('Choose a time slot to book this class.');
      return;
    }
    onBook?.({ slot, addOns: addOns.filter((a) => selected[a.id]).map((a) => a.id) });
  };

  return (
    <div className="min-h-screen bg-bg-canvas font-sans text-text-primary">
      <Navigation links={links} account={{ initials: 'NP', name: 'Nicholette Prill' }} />

      <main className="mx-auto w-full max-w-310 px-5 pt-6 pb-16">
        <div className="flex flex-col gap-5">
          <section className="flex flex-col gap-3" aria-labelledby="class-booking-heading">
            <h1 id="class-booking-heading" className="m-0 font-display text-3xl font-bold tracking-tight">
              Book a class
            </h1>

            <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <Card
                headingLevel="h2"
                title="Introduction to Woodworking"
                details="3 hours · Beginner · Woodshop"
                price="$40"
                media={<WorkshopPicture />}
                badge={<Badge variant="warning">2 left</Badge>}
              />

              <form
                className="rounded-lg border-control border-border-default bg-bg-surface p-6 lg:col-span-2"
                aria-label="Book Introduction to Woodworking"
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="flex flex-col gap-5">
                  <Select
                    label="Time slot"
                    options={timeSlots}
                    value={slot}
                    onChange={(value) => {
                      setSlot(value);
                      setSlotError(undefined);
                    }}
                    placeholder="Choose a time"
                    helperText="Times are shown in your local time zone."
                    error={slotError}
                    required
                  />

                  <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
                    <legend className="mb-3 p-0 text-label font-semibold">Equipment add-ons</legend>
                    {addOns.map((a) => (
                      <Checkbox
                        key={a.id}
                        label={a.label}
                        description={a.description}
                        checked={Boolean(selected[a.id])}
                        onChange={(e) => setSelected((s) => ({ ...s, [a.id]: e.target.checked }))}
                      />
                    ))}
                  </fieldset>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Button type="submit" variant="primary" size="lg">
                    Book class
                  </Button>
                </div>
              </form>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
