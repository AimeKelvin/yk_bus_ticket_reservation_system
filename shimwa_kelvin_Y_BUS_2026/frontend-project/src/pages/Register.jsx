import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Eye, EyeOff, ArrowRight, Bus } from 'lucide-react';

import { useAuth } from '../context/AuthContext';

export function Register() {
  const [form, setForm] = useState({
    username: '',
    password: '',
    userrole: 'customer',
  });

  const [show, setShow] = useState(false);

  const { register } = useAuth();

  const nav = useNavigate();

  async function submit(e) {
    e.preventDefault();

    try {
      await register(form);

      toast.success(
        'Account created successfully'
      );

      nav('/login');
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          'Register failed'
      );
    }
  }

  return (
    <section className="min-h-screen bg-[#f8fafc] px-6 py-10 grid place-items-center">
      <div className="w-full max-w-md">
        <div className="rounded-[28px] border border-gray-200 bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.06)]">
          
          <div className="mb-8 flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-600 text-white">
              <Bus size={24} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold text-[#222]">
                Y BUS
              </h1>

              <p className="text-sm text-gray-500">
                Create your account
              </p>
            </div>
          </div>

          <form
            onSubmit={submit}
            className="grid gap-5"
          >
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#222]">
                Username
              </label>

              <input
                type="text"
                placeholder="Choose username"
                value={form.username}
                onChange={(e) =>
                  setForm({
                    ...form,
                    username: e.target.value,
                  })
                }
                autoComplete="username"
                className="h-14 w-full rounded-2xl border border-gray-200 bg-white px-4 text-[#222] outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-[#222]">
                Password
              </label>

              <div className="relative">
                <input
                  type={show ? 'text' : 'password'}
                  placeholder="Create password"
                  value={form.password}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      password: e.target.value,
                    })
                  }
                  autoComplete="new-password"
                  className="h-14 w-full rounded-2xl border border-gray-200 bg-white px-4 pr-12 text-[#222] outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShow(!show)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#222]"
                >
                  {show ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="group mt-2 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 font-semibold text-white transition hover:bg-blue-700"
            >
              Create account

              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              to="/login"
              className="text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              Back to login
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}