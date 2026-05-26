import {
  useEffect,
  useState,
} from 'react';

import {
  X,
  ArrowRight,
} from 'lucide-react';

import { api } from '../api/client';

import {
  dt,
  money,
} from '../utils/format';

export function MyBookings() {
  const [rows, setRows] =
    useState([]);

  const [selected, setSelected] =
    useState(null);

  useEffect(() => {
    api
      .get('/bookings/mine')
      .then((r) =>
        setRows(r.data.data)
      );
  }, []);

  return (
    <div>
      
      <div className="mb-8">
        <h1 className="text-3xl font-black text-[#222]">
          My bookings
        </h1>

        <p className="mt-2 text-gray-500">
          View and manage your
          booked trips.
        </p>
      </div>

      <div className="grid gap-4">
        
        {rows.map((b) => (
          <button
            key={b.bookingid}
            onClick={() =>
              setSelected(b)
            }
            className="group rounded-[28px] border border-gray-200 bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            
            <div className="flex flex-wrap items-start justify-between gap-4">
              
              <div>
                <h2 className="text-xl font-black text-[#222]">
                  {b.routename}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {
                    b.departurepoint
                  }{' '}
                  →{' '}
                  {
                    b.destination
                  }
                </p>
              </div>

              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  b.paymentstatus ===
                  'paid'
                    ? 'bg-green-50 text-green-600'
                    : 'bg-yellow-50 text-yellow-600'
                }`}
              >
                {
                  b.paymentstatus
                }
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              
              <div>
                <p className="text-sm text-gray-500">
                  Seat{' '}
                  <span className="font-bold text-[#222]">
                    {
                      b.seatnumber
                    }
                  </span>
                </p>

                <p className="mt-1 text-sm text-gray-500">
                  {dt(
                    b.departuretime
                  )}
                </p>
              </div>

              <div className="flex items-center gap-3">
                
                <div>
                  <p className="text-xs text-gray-400">
                    Ticket Price
                  </p>

                  <h3 className="text-xl font-black text-[#222]">
                    {money(
                      b.ticketprice
                    )}
                  </h3>
                </div>

                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  <ArrowRight
                    size={18}
                  />
                </div>
              </div>
            </div>
          </button>
        ))}

        {!rows.length && (
          <div className="rounded-[28px] border border-gray-200 bg-white p-8 text-center text-gray-500">
            No bookings yet.
          </div>
        )}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm">
          
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl">
            
            <div className="flex items-center justify-between border-b border-gray-200 p-5">
              
              <div>
                <p className="text-sm font-semibold text-blue-600">
                  Booking Ticket
                </p>

                <h2 className="text-2xl font-black text-[#222]">
                  {
                    selected.routename
                  }
                </h2>
              </div>

              <button
                onClick={() =>
                  setSelected(
                    null
                  )
                }
                className="grid h-10 w-10 place-items-center rounded-2xl bg-gray-100 text-gray-500 transition hover:bg-gray-200"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-6 p-5">
              
              <div className="rounded-[28px] border border-dashed border-gray-300 bg-[#fafafa] p-5">
                
                <div className="mb-5 flex items-start justify-between">
                  
                  <div>
                    <p className="text-sm text-gray-500">
                      Passenger
                    </p>

                    <h3 className="text-xl font-black text-[#222]">
                      {
                        selected.passengername
                      }
                    </h3>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      selected.paymentstatus ===
                      'paid'
                        ? 'bg-green-50 text-green-600'
                        : 'bg-yellow-50 text-yellow-600'
                    }`}
                  >
                    {
                      selected.paymentstatus
                    }
                  </span>
                </div>

                <div className="grid gap-4 text-sm">
                  
                  <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                    <span className="text-gray-500">
                      Route
                    </span>

                    <span className="font-semibold text-[#222]">
                      {
                        selected.departurepoint
                      }{' '}
                      →{' '}
                      {
                        selected.destination
                      }
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                    <span className="text-gray-500">
                      Departure
                    </span>

                    <span className="font-semibold text-[#222]">
                      {dt(
                        selected.departuretime
                      )}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                    <span className="text-gray-500">
                      Seat
                    </span>

                    <span className="font-bold text-blue-600">
                      Seat{' '}
                      {
                        selected.seatnumber
                      }
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                    <span className="text-gray-500">
                      Phone
                    </span>

                    <span className="font-semibold text-[#222]">
                      {
                        selected.passengerphone
                      }
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                    <span className="text-gray-500">
                      Gender
                    </span>

                    <span className="font-semibold text-[#222] capitalize">
                      {
                        selected.passengergender
                      }
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-gray-500">
                      Ticket Price
                    </span>

                    <span className="text-2xl font-black text-[#222]">
                      {money(
                        selected.ticketprice
                      )}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() =>
                  setSelected(
                    null
                  )
                }
                className="h-14 w-full rounded-2xl bg-blue-600 font-semibold text-white transition hover:bg-blue-700"
              >
                Close Ticket
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}