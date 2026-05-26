import {
  Link,
  NavLink,
  Outlet,
  useNavigate,
} from 'react-router-dom';

import {
  Bus,
  LogOut,
  Menu,
  X,
} from 'lucide-react';

import { useState } from 'react';

import { useAuth } from '../context/AuthContext';

export function AppLayout() {
  const { user, logout } =
    useAuth();

  const nav = useNavigate();

  const [open, setOpen] =
    useState(false);

  async function out() {
    await logout();

    nav('/login');
  }

  const links =
    user?.userrole ===
    'manager'
      ? [
          [
            '/manager/buses',
            'Buses',
          ],
          [
            '/manager/schedules',
            'Schedules',
          ],
          [
            '/manager/report',
            'Reports',
          ],
        ]
      : [
          ['/', 'Trips'],
          [
            '/my-bookings',
            'My Bookings',
          ],
        ];

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/90 backdrop-blur">
        
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          
          <Link
            to={
              user?.userrole ===
              'manager'
                ? '/manager'
                : '/'
            }
            className="flex items-center gap-3"
          >
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-600 text-white">
              <Bus size={22} />
            </div>

            <div>
              <h1 className="text-lg font-black text-[#222]">
                Y-BUS
              </h1>

              <p className="hidden text-xs text-gray-500 sm:block">
                Bus Booking
                System
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 md:flex">
            {links.map(
              ([to, label]) => (
                <NavLink
                  key={to}
                  to={to}
                  end
                  className={({
                    isActive,
                  }) =>
                    `rounded-2xl px-4 py-2 text-sm font-semibold transition ${
                      isActive
                        ? 'bg-blue-50 text-blue-600'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`
                  }
                >
                  {label}
                </NavLink>
              )
            )}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            
            <span className="text-sm font-medium text-gray-500">
              {
                user?.username
              }
            </span>

            <button
              onClick={out}
              className="flex h-11 items-center gap-2 rounded-2xl bg-[#222] px-4 text-sm font-semibold text-white transition hover:bg-black"
            >
              <LogOut size={16} />

              Logout
            </button>
          </div>

          <button
            onClick={() =>
              setOpen(!open)
            }
            className="grid h-11 w-11 place-items-center rounded-2xl border border-gray-200 md:hidden"
          >
            {open ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}
          </button>
        </div>

        {open && (
          <div className="border-t border-gray-200 bg-white px-4 py-4 md:hidden">
            
            <nav className="grid gap-2">
              {links.map(
                ([to, label]) => (
                  <NavLink
                    key={to}
                    to={to}
                    end
                    onClick={() =>
                      setOpen(
                        false
                      )
                    }
                    className={({
                      isActive,
                    }) =>
                      `rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                        isActive
                          ? 'bg-blue-50 text-blue-600'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                )
              )}
            </nav>

            <div className="mt-4 flex items-center justify-between rounded-2xl bg-gray-50 p-4">
              
              <span className="text-sm font-medium text-gray-600">
                {
                  user?.username
                }
              </span>

              <button
                onClick={out}
                className="flex items-center gap-2 rounded-xl bg-[#222] px-4 py-2 text-sm font-semibold text-white"
              >
                <LogOut
                  size={16}
                />

                Logout
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  );
}