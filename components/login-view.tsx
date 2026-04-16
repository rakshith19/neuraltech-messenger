"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const VALID_EMAIL = "test@gmail.com";
const VALID_PASSWORD = "test123";

const AVATAR_SRC =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDejonHAGi336Cdp-sMCpD70aeHpQq5OQlhpmE6XFehsfl505Vb4vUiAWNLKBswQAD_eB61i_CTPY04xNLNqgFQyDaYaOdDLwv3Q5c_aKrvLA9RfmeCFBYmimoZ9qzQuifQ444iyHcb23paI3WmV8B1FmfvE_38jgtTT4p0iNQ1mSJ1F5SR47-0AQFTVEWXfA4O1F8qCVHkfweMivu96JaL-MZIdTIAKItekG6agd5pui3V66RC5N_0Hw9BIAyt6b6o8_qPgGtjCl_U";

function HubIcon() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 24 24"
      fill="none"
      className="text-white"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="2.25" fill="currentColor" stroke="none" />
      <circle cx="6" cy="7" r="2" />
      <circle cx="18" cy="7" r="2" />
      <circle cx="6" cy="17" r="2" />
      <circle cx="18" cy="17" r="2" />
      <path d="M7.5 8.2 10.5 10.5M16.5 8.2 13.5 10.5M7.5 15.8 10.5 13.5M16.5 15.8 13.5 13.5" />
    </svg>
  );
}

function ChatBubbleOutlineDecor() {
  return (
    <div
      className="pointer-events-none absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 opacity-20"
      aria-hidden
    >
      <svg
        className="h-[280px] w-[280px] text-white md:h-[300px] md:w-[300px]"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 5h14a2 2 0 012 2v6a2 2 0 01-2 2H9l-4 3.5V7a2 2 0 012-2z"
        />
      </svg>
    </div>
  );
}

function FacebookIcon() {
  return (
    <svg className="size-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export function LoginView() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (email.trim() === VALID_EMAIL && password === VALID_PASSWORD) {
      router.push("/dashboard");
      return;
    }
    setError("Invalid email or password. Use test@gmail.com / test123.");
  }

  const inputClass =
    "w-full border-0 border-b-2 border-[#6c7b6b]/15 bg-[#e7e8e9] px-4 py-4 text-sm font-medium text-[#191c1d] outline-none transition-all duration-200 rounded-t-lg placeholder:text-[#3c4a3d]/50 focus:border-[#006d2f] focus:bg-[#ffffff] focus:ring-0";

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-[#191c1d] selection:bg-[#a5ede0]">
      <nav className="sticky top-0 z-50 w-full bg-[#f8f9fa] shadow-[0_8px_32px_rgba(0,109,47,0.06)] transition-colors">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6 md:px-8">
          <div className="text-xl font-bold tracking-tighter text-[#006d2f] md:text-2xl">
            Direct Link
          </div>
          <div className="hidden items-center space-x-8 md:flex">
            <a
              href="#"
              className="text-sm font-medium tracking-tight text-[#3c4a3d] transition-all duration-200 hover:text-[#006d2f]"
            >
              Product
            </a>
            <a
              href="#"
              className="text-sm font-medium tracking-tight text-[#3c4a3d] transition-all duration-200 hover:text-[#006d2f]"
            >
              Solutions
            </a>
            <a
              href="#"
              className="text-sm font-medium tracking-tight text-[#3c4a3d] transition-all duration-200 hover:text-[#006d2f]"
            >
              Pricing
            </a>
          </div>
          <div className="flex items-center space-x-3 md:space-x-4">
            <button
              type="button"
              className="hidden text-sm font-medium tracking-tight text-[#006d2f] transition-all duration-200 hover:text-[#25d366] active:scale-95 sm:inline"
            >
              Sign In
            </button>
            <button
              type="button"
              className="rounded-lg bg-[#006d2f] px-4 py-2 text-sm font-medium tracking-tight text-white transition-all hover:opacity-90 active:scale-95 md:px-5"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden px-4 py-10 md:px-6 md:py-12">
        {/* Decorative blobs (Living Ledger aesthetic) */}
        <div
          className="pointer-events-none absolute -left-[5%] -top-[10%] -z-10 h-[60%] w-[40%] rounded-full bg-[#a5ede0]/20 blur-[120px]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-[10%] -right-[5%] -z-10 h-[50%] w-[35%] rounded-full bg-[#25d366]/10 blur-[100px]"
          aria-hidden
        />

        <div className="relative z-10 grid w-full max-w-5xl grid-cols-1 overflow-hidden rounded-[2rem] border border-[#bbcbb9]/15 bg-[#ffffff] shadow-[0_32px_64px_rgba(0,109,47,0.08)] lg:grid-cols-2">
          {/* Branding / gradient side */}
          <div className="relative hidden min-h-[420px] flex-col justify-between p-10 text-white auth-gradient lg:flex lg:p-12">
            <ChatBubbleOutlineDecor />
            <div className="relative z-10 space-y-6">
              <div className="flex size-12 items-center justify-center rounded-xl bg-white/20 backdrop-blur-md">
                <HubIcon />
              </div>
              <h1 className="text-3xl font-extrabold leading-tight tracking-tighter lg:text-4xl">
                Elevate your business <br />
                conversations.
              </h1>
              <p className="max-w-sm text-base font-medium leading-relaxed text-white/80 lg:text-lg">
                The modern CRM for high-velocity teams who value intimacy and
                speed in every interaction.
              </p>
            </div>
            <div className="relative z-10 mt-10">
              <div className="glass-panel rounded-2xl border border-white/20 p-6 shadow-xl">
                <div className="mb-4 flex items-center space-x-4">
                  <div className="size-10 shrink-0 overflow-hidden rounded-full bg-[#66ff8e]">
                    <img
                      src={AVATAR_SRC}
                      alt=""
                      className="size-full object-cover"
                      width={40}
                      height={40}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-[#191c1d]">
                      New Lead Received
                    </p>
                    <p className="text-xs text-[#3c4a3d]">
                      2 minutes ago • WhatsApp Business
                    </p>
                  </div>
                  <div className="ml-auto shrink-0">
                    <div className="size-2 rounded-full bg-[#93492e] ring-4 ring-[#f8f9fa]" />
                  </div>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#e7e8e9]">
                  <div className="h-full w-[75%] bg-[#25d366]" />
                </div>
              </div>
            </div>
          </div>

          {/* Form side */}
          <div className="flex flex-col justify-center p-8 lg:p-16">
            <div className="mx-auto w-full max-w-md space-y-10">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold tracking-tight text-[#191c1d] md:text-3xl">
                  Welcome back
                </h2>
                <p className="font-medium text-[#3c4a3d]">
                  Please enter your details to sign in.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-xs font-bold uppercase tracking-widest text-[#3c4a3d]"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="password"
                      className="text-xs font-bold uppercase tracking-widest text-[#3c4a3d]"
                    >
                      Password
                    </label>
                    <a
                      href="#"
                      className="text-xs font-bold text-[#1c695f] transition-colors hover:text-[#006d2f]"
                    >
                      Forgot password?
                    </a>
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={inputClass}
                  />
                </div>

                {error ? (
                  <p className="text-sm font-medium text-[#ba1a1a]" role="alert">
                    {error}
                  </p>
                ) : null}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="auth-gradient w-full transform rounded-xl py-4 text-lg font-bold text-white shadow-lg shadow-[#006d2f]/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Sign In
                  </button>
                </div>
              </form>

              <div className="relative py-4">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-[#bbcbb9]/30" />
                </div>
                <div className="relative flex justify-center text-xs font-bold uppercase tracking-widest text-[#3c4a3d]">
                  <span className="bg-[#ffffff] px-4">Or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <button
                  type="button"
                  className="flex w-full transform items-center justify-center space-x-3 rounded-xl border border-[#bbcbb9]/30 px-4 py-3.5 transition-all hover:bg-[#f3f4f5] active:scale-[0.98]"
                >
                  <FacebookIcon />
                  <span className="text-sm font-bold text-[#191c1d]">Facebook</span>
                </button>
              </div>

              <p className="text-center text-sm font-medium text-[#3c4a3d]">
                Don&apos;t have an account?{" "}
                <a
                  href="#"
                  className="font-bold text-[#006d2f] underline-offset-4 hover:underline"
                >
                  Get started for free
                </a>
              </p>
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full border-t border-[#bbcbb9]/15 bg-[#f8f9fa]">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between space-y-4 px-6 py-8 md:flex-row md:space-y-0 md:px-8 md:py-10">
          <div className="text-xs text-[#3c4a3d]">
            © 2024 The Living Ledger CRM. All rights reserved.
          </div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            <a
              href="#"
              className="text-xs text-[#3c4a3d] underline-offset-4 transition-opacity hover:text-[#25d366] hover:underline"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-xs text-[#3c4a3d] underline-offset-4 transition-opacity hover:text-[#25d366] hover:underline"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-xs text-[#3c4a3d] underline-offset-4 transition-opacity hover:text-[#25d366] hover:underline"
            >
              Security
            </a>
            <a
              href="#"
              className="text-xs text-[#3c4a3d] underline-offset-4 transition-opacity hover:text-[#25d366] hover:underline"
            >
              Status
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
