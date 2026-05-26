import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { X, ArrowRight } from 'lucide-react';

import { api } from '../api/client';
import { Button } from '../components/Button';
import { Input, Select } from '../components/Input';
import { SeatPicker } from '../components/SeatPicker';

import { dt, money } from '../utils/format';

export function CustomerTrips() {
  const [schedules, setSchedules] = useState([]);

  const [booking, setBooking] =
    useState(null);

  const [seats, setSeats] = useState({
    totalSeats: 0,
    reservedSeats: [],
  });

  const [form, setForm] = useState({
    passengername: '',
    passengergender: 'male',
    passengerphone: '',
    seatnumber: null,
    paymentstatus: 'pending',
  });

  async function load() {
    const r =
      await api.get('/schedules/active');

    setSchedules(r.data.data);
  }

  useEffect(() => {
    load();
  }, []);

  async function open(schedule) {
    setBooking(schedule);

    const r = await api.get(
      `/schedules/${schedule.scheduleid}/seats`
    );

    setSeats(r.data);

    setForm({
      passengername: '',
      passengergender: 'male',
      passengerphone: '',
      seatnumber: null,
      paymentstatus: 'pending',
    });
  }

  async function submit(e) {
    e.preventDefault();

    try {
      await api.post('/bookings', {
        ...form,
        scheduleid: booking.scheduleid,
        seatnumber: form.seatnumber,
      });

      toast.success(
        'Booking confirmed'
      );

      setBooking(null);

      load();
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          'Booking failed'
      );
    }
  }

  return (
    <div className="space-y-8">
      
      <section className="overflow-hidden rounded-[32px] bg-[#222] p-8 text-white">
        <div className="max-w-xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">
            Y-BUS
          </p>

          <h1 className="text-4xl font-black leading-tight">
            Find your next trip
          </h1>

          <p className="mt-3 text-gray-300">
            Book available seats on active
            schedules with good experience.
          </p>
        </div>
      </section>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {schedules.map((s) => (
          <article
            key={s.scheduleid}
            className="rounded-[28px] border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="mb-5 flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-black text-[#222]">
                  {s.routename}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {s.departurepoint} →
                  {' '}
                  {s.destination}
                </p>
              </div>

              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-600">
                {s.bustype}
              </span>
            </div>

            <div className="space-y-2 text-sm text-gray-600">
              <p>
                Departure:{' '}
                <span className="font-semibold text-[#222]">
                  {dt(
                    s.departuretime
                  )}
                </span>
              </p>

              <p>
                Bus:{' '}
                <span className="font-semibold text-[#222]">
                  {s.platenumber}
                </span>
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400">
                  Ticket Price
                </p>

                <h3 className="text-2xl font-black text-[#222]">
                  {money(
                    s.ticketprice
                  )}
                </h3>
              </div>

              <button
                onClick={() => open(s)}
                className="group flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                Book

                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </button>
            </div>
          </article>
        ))}
      </div>

      {booking && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4 backdrop-blur-sm">
          
          <form
            onSubmit={submit}
            className="max-h-[95vh] w-full max-w-4xl overflow-auto rounded-[32px] bg-white p-6 shadow-2xl"
          >
            
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="mb-2 text-sm font-semibold text-blue-600">
                  Booking trip
                </p>

                <h2 className="text-3xl font-black text-[#222]">
                  {booking.routename}
                </h2>

                <p className="mt-1 text-gray-500">
                  {dt(
                    booking.departuretime
                  )}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setBooking(null)
                }
                className="grid h-11 w-11 place-items-center rounded-2xl bg-gray-100 text-gray-500 transition hover:bg-gray-200 hover:text-[#222]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              
              <div className="grid gap-4">
                <Input
                  label="Passenger name"
                  value={
                    form.passengername
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      passengername:
                        e.target.value,
                    })
                  }
                  required
                />

                <Select
                  label="Gender"
                  value={
                    form.passengergender
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      passengergender:
                        e.target.value,
                    })
                  }
                >
                  <option value="male">
                    Male
                  </option>

                  <option value="female">
                    Female
                  </option>

                  <option value="other">
                    Other
                  </option>
                </Select>

                <Input
                  label="Phone number"
                  value={
                    form.passengerphone
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      passengerphone:
                        e.target.value,
                    })
                  }
                  required
                />

                <Select
                  label="Payment status"
                  value={
                    form.paymentstatus
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      paymentstatus:
                        e.target.value,
                    })
                  }
                >
                  <option value="pending">
                    Pending
                  </option>

                  <option value="paid">
                    Paid
                  </option>
                </Select>
              </div>

              <div className="rounded-[28px] border border-gray-200 p-5">
                <div className="mb-5">
                  <h3 className="text-lg font-black text-[#222]">
                    Select seat
                  </h3>

                  <p className="text-sm text-gray-500">
                    Choose one available
                    seat.
                  </p>
                </div>

                <SeatPicker
                  totalSeats={
                    seats.totalSeats
                  }
                  reservedSeats={
                    seats.reservedSeats
                  }
                  selectedSeat={
                    form.seatnumber
                  }
                  onSelect={(n) =>
                    setForm({
                      ...form,
                      seatnumber: n,
                    })
                  }
                />
              </div>
            </div>

            <button
              disabled={
                !form.seatnumber
              }
              className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Confirm Booking

              <ArrowRight
                size={18}
              />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}