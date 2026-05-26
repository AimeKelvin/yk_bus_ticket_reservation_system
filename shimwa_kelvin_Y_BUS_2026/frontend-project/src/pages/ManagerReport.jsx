import {
  useEffect,
  useMemo,
  useState,
} from 'react';

import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

import { Download } from 'lucide-react';

import { api } from '../api/client';
import { dt } from '../utils/format';

export function ManagerReport() {
  const [rows, setRows] = useState([]);

  const [filter, setFilter] =
    useState('all');

  useEffect(() => {
    api
      .get('/bookings/report')
      .then((r) =>
        setRows(r.data.data)
      );
  }, []);

  const data = useMemo(() => {
    return filter === 'all'
      ? rows
      : rows.filter(
          (r) =>
            String(
              r.scheduleid
            ) === filter
        );
  }, [rows, filter]);

  function exportCSV() {
    const headers = [
      'Route',
      'Departure',
      'Seat',
      'Passenger',
      'Gender',
      'Phone',
      'Payment',
      'Booked By',
    ];

    const csvRows = [];

    csvRows.push(headers.join(','));

    data.forEach((r) => {
      r.passengers.forEach((p) => {
        csvRows.push(
          [
            `"${r.routename}"`,
            `"${dt(
              r.departuretime
            )}"`,
            p.seatnumber,
            `"${p.passengername}"`,
            p.passengergender,
            p.passengerphone,
            p.paymentstatus,
            `"${p.username}"`,
          ].join(',')
        );
      });
    });

    const blob = new Blob(
      [csvRows.join('\n')],
      {
        type: 'text/csv',
      }
    );

    const url =
      window.URL.createObjectURL(
        blob
      );

    const a =
      document.createElement('a');

    a.href = url;

    a.download =
      'passenger-report.csv';

    a.click();

    window.URL.revokeObjectURL(
      url
    );
  }

  function exportPDF() {
    const doc = new jsPDF();

    doc.setFontSize(18);

    doc.text(
      'Passenger Report',
      14,
      18
    );

    const tableRows = [];

    data.forEach((r) => {
      r.passengers.forEach((p) => {
        tableRows.push([
          r.routename,
          dt(r.departuretime),
          p.seatnumber,
          p.passengername,
          p.passengergender,
          p.passengerphone,
          p.paymentstatus,
          p.username,
        ]);
      });
    });

    autoTable(doc, {
      startY: 28,

      head: [
        [
          'Route',
          'Departure',
          'Seat',
          'Passenger',
          'Gender',
          'Phone',
          'Payment',
          'Booked By',
        ],
      ],

      body: tableRows,

      styles: {
        fontSize: 9,
      },

      headStyles: {
        fillColor: [37, 99, 235],
      },
    });

    doc.save(
      'passenger-report.pdf'
    );
  }

  return (
    <div>
      
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        
        <div>
          <h1 className="text-3xl font-black text-[#222]">
            Passenger report
          </h1>

          <p className="text-gray-500">
            Grouped by distinct
            travel route schedule.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          
          <select
            className="h-12 rounded-2xl border border-gray-200 bg-white px-4 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
            value={filter}
            onChange={(e) =>
              setFilter(
                e.target.value
              )
            }
          >
            <option value="all">
              All schedules
            </option>

            {rows.map((r) => (
              <option
                key={r.scheduleid}
                value={
                  r.scheduleid
                }
              >
                {r.routename} -{' '}
                {dt(
                  r.departuretime
                )}
              </option>
            ))}
          </select>

          <button
            onClick={exportCSV}
            className="flex h-12 items-center gap-2 rounded-2xl bg-[#222] px-5 font-semibold text-white transition hover:bg-black"
          >
            <Download size={18} />
            CSV
          </button>

          <button
            onClick={exportPDF}
            className="flex h-12 items-center gap-2 rounded-2xl bg-blue-600 px-5 font-semibold text-white transition hover:bg-blue-700"
          >
            <Download size={18} />
            PDF
          </button>
        </div>
      </div>

      <div className="grid gap-5">
        
        {data.map((r) => (
          <section
            key={r.scheduleid}
            className="rounded-[28px] border border-gray-200 bg-white p-5 shadow-sm"
          >
            
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              
              <div>
                <h2 className="text-xl font-black text-[#222]">
                  {r.routename}
                </h2>

                <p className="text-sm text-gray-500">
                  {
                    r.departurepoint
                  }{' '}
                  →{' '}
                  {
                    r.destination
                  }{' '}
                  ·{' '}
                  {dt(
                    r.departuretime
                  )}{' '}
                  ·{' '}
                  {
                    r.platenumber
                  }
                </p>
              </div>

              <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-600">
                {
                  r.passengers.length
                }
                /
                {r.totalseats}{' '}
                booked
              </span>
            </div>

            <div className="overflow-x-auto">
              
              <table className="w-full text-left text-sm">
                
                <thead>
                  <tr className="border-b text-gray-500">
                    <th className="p-3">
                      Seat
                    </th>

                    <th>
                      Name
                    </th>

                    <th>
                      Gender
                    </th>

                    <th>
                      Phone
                    </th>

                    <th>
                      Payment
                    </th>

                    <th>
                      Booked by
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {r.passengers.map(
                    (p) => (
                      <tr
                        key={
                          p.bookingid
                        }
                        className="border-b last:border-0"
                      >
                        <td className="p-3 font-bold text-[#222]">
                          {
                            p.seatnumber
                          }
                        </td>

                        <td>
                          {
                            p.passengername
                          }
                        </td>

                        <td>
                          {
                            p.passengergender
                          }
                        </td>

                        <td>
                          {
                            p.passengerphone
                          }
                        </td>

                        <td>
                          {
                            p.paymentstatus
                          }
                        </td>

                        <td>
                          {
                            p.username
                          }
                        </td>
                      </tr>
                    )
                  )}

                  {!r.passengers
                    .length && (
                    <tr>
                      <td
                        className="p-4 text-center text-gray-500"
                        colSpan="6"
                      >
                        No passengers
                        yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}