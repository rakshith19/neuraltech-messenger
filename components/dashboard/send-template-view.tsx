import { DashboardIcon } from "./dashboard-icons";

const WA_BG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB0vf7yITAkbv7Dom2o8AOnwWD-3ieAmQokh1G68b1wcOMy_35zkpqLhknP6a_9GRwkiDMv27efydM0W4EcFvNb3MrBs3DMiRcYEeVQJWmBfFEIdfwWdfDz5Uv_5ICTiUbhv0JlgDoOtYJjVcq6KxzFtMEmrBVIVjqNsFf4OsV9VFjzpdpSDh097_hXGHhXD53wcKIwmRXUNDmmZ9PoEdKzzbUbM5hC_p4dWLViUE0cGDctbQUn0wSlx_jTxjDlal-elS1P-qG9w13z";

const BOT_LOGO =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB5tkZMAAh6-jFID6o7H4W7bf8HeLcGu6nnsj2vHvkQIaq2Z9FUptwg_kbkW9YBoQYzoH1A4BMKcWAHPQ9niLOEdariDwtYK1JGWc6W5HqSiqTk99lKx18iGW1sccgfvAfOrKg1rNEaUjdw7bq8ReatyVewcPJvGy9qIc_p0qaVUF4j9fhPYGTvaeq_wv1bwpQRuqGePYBDE8zdR7l3HZ7fJW6I0UhmTjuceMyCzdlB91JBdxPT6eb_pchvZ4AvKNYfJgDHt_1IPyQE";

const WELCOME_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDnuq70r40xc3w5WD9CcrkdoIKJNvQGo6J5rYFHmFQzUtrcJFRP_e33IA6nzYfhJrbzZwE35yFf0d42BPtdwwAbnPETr4236JV4Dkhg29mdMZMs_8Gt-WCdPzhlS6LYmzHl8JulSMBAOyZaxbU4sG-JPf6hEBXpmyL6diKeWGvzSoVnPfMT-1e2dIGijzoWJCxoleuiUfxPd2wjqpo0X0JyRkxpzWYCoprHRpqHnAM_9icwvLoN3rMeznJTaWFEnnDc6lACiqRglhh3";

export function SendTemplateView() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <div className="flex flex-col justify-end gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold leading-none tracking-tight text-zinc-900 md:text-3xl">
            Send Template
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Broadcast your pre-approved WhatsApp message templates instantly.
          </p>
        </div>
        <button
          type="button"
          className="flex items-center gap-2 self-start rounded-2xl border border-zinc-200/90 bg-white px-6 py-2.5 text-sm font-semibold text-zinc-800 shadow-sm transition-all hover:border-zinc-300 hover:bg-zinc-50 sm:self-auto"
        >
          <DashboardIcon name="add" size={18} className="text-zinc-600" />
          CREATE NEW
        </button>
      </div>

      <div className="grid grid-cols-12 items-start gap-8">
        <div className="col-span-12 space-y-6 lg:col-span-7">
          <div className="space-y-6 rounded-3xl border border-zinc-200/50 bg-white p-6 shadow-[0_20px_50px_-28px_rgba(15,23,42,0.1)] transition-all hover:border-zinc-200 md:p-8">
            <div className="flex items-center gap-3">
              <span className="flex size-8 items-center justify-center rounded-full bg-[#d4f4e2] text-[#166534]">
                <DashboardIcon name="fact_check" size={18} />
              </span>
              <h2 className="text-lg font-semibold text-zinc-900">Select Template</h2>
            </div>
            <div className="relative">
              <label className="mb-1.5 ml-1 block text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                Pre-Approved Template
              </label>
              <select className="h-14 w-full appearance-none rounded-t-lg border-0 border-b-2 border-zinc-200/90 bg-[#e8e9eb] px-4 pr-10 text-sm font-medium text-zinc-900 outline-none focus:border-zinc-500 focus:ring-0">
                <option>Welcome Message (ENG)</option>
                <option>Appointment Reminder (HI)</option>
                <option>Order Confirmation (Global)</option>
                <option>Festive Greeting - Diwali</option>
              </select>
              <span className="pointer-events-none absolute bottom-3.5 right-3 text-zinc-500">
                <DashboardIcon name="expand_more" size={20} />
              </span>
            </div>
          </div>

          <div className="space-y-6 rounded-3xl border border-zinc-200/50 bg-white p-6 shadow-[0_20px_50px_-28px_rgba(15,23,42,0.1)] transition-all hover:border-zinc-200 md:p-8">
            <div className="flex items-center gap-3">
              <span className="flex size-8 items-center justify-center rounded-full bg-[#d4f4e2] text-[#166534]">
                <DashboardIcon name="group_add" size={18} />
              </span>
              <h2 className="text-lg font-semibold text-zinc-900">Recipient Details</h2>
            </div>
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 ml-1 block text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                  Mobile Number
                </label>
                <div className="flex gap-2">
                  <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-t-lg border-b-2 border-zinc-200/90 bg-[#e8e9eb] text-sm font-bold text-zinc-900">
                    +91
                  </div>
                  <input
                    type="text"
                    placeholder="XXXXXXXXXX"
                    className="h-14 flex-1 rounded-t-lg border-0 border-b-2 border-zinc-200/90 bg-[#e8e9eb] px-4 text-sm font-medium text-zinc-900 outline-none focus:border-zinc-500 focus:ring-0"
                  />
                </div>
              </div>
              <div className="group relative">
                <label className="mb-1.5 ml-1 block text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                  Bulk Upload
                </label>
                <div className="cursor-pointer rounded-2xl border-2 border-dashed border-zinc-200/90 bg-[#f3f3f5] p-8 text-center transition-all hover:bg-zinc-100/90 group-hover:border-zinc-300">
                  <span className="mb-3 flex justify-center text-zinc-400 transition-colors group-hover:text-zinc-600">
                    <DashboardIcon name="upload_file" size={40} />
                  </span>
                  <p className="text-sm font-semibold text-zinc-900">Choose Excel File</p>
                  <p className="mt-1 text-xs text-zinc-500">
                    Drag and drop your contact list (XLS, CSV)
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="flex h-16 w-full items-center justify-center gap-3 rounded-2xl bg-zinc-900 text-lg font-semibold tracking-tight text-white shadow-[0_16px_40px_-18px_rgba(15,23,42,0.35)] transition-all hover:bg-zinc-800 hover:shadow-[0_18px_44px_-18px_rgba(15,23,42,0.4)]"
          >
            SEND TEMPLATE NOW
            <DashboardIcon name="send" size={22} className="text-white" />
          </button>
        </div>

        <div className="col-span-12 lg:col-span-5">
          <div className="sticky top-24">
            <div className="relative mx-auto aspect-[9/18.5] w-full max-w-[320px] overflow-hidden rounded-[3rem] border-[8px] border-[#222222] bg-[#111111] shadow-2xl">
              <div className="absolute left-1/2 top-0 z-20 h-6 w-32 -translate-x-1/2 rounded-b-2xl bg-[#222222]" />
              <div
                className="flex h-full flex-col bg-[#e5ddd5]"
                style={{
                  backgroundImage: `url('${WA_BG}')`,
                  backgroundSize: "cover",
                }}
              >
                <div className="flex items-center gap-3 bg-[#075e54] px-4 pb-3 pt-8 shadow-md">
                  <DashboardIcon name="arrow_back" size={20} className="text-white" />
                  <div className="size-8 shrink-0 overflow-hidden rounded-full bg-white/20">
                    <img
                      src={BOT_LOGO}
                      alt="Bot Services"
                      className="size-full object-cover"
                      width={32}
                      height={32}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-bold leading-tight text-white">
                      Bot Services
                    </h4>
                    <p className="text-[10px] text-white/70">Official Account</p>
                  </div>
                  <DashboardIcon name="more_vert" size={20} className="text-white" />
                </div>
                <div className="flex flex-1 flex-col space-y-4 overflow-y-auto p-4">
                  <div className="mx-auto rounded-lg bg-[#dcf8c6] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#3c4a3d]/70 shadow-sm">
                    Today
                  </div>
                  <div className="relative max-w-[85%] rounded-lg rounded-tl-none border-b border-black/5 bg-white p-2 shadow-sm">
                    <div className="mb-2 overflow-hidden rounded-md">
                      <img
                        src={WELCOME_IMG}
                        alt="Welcome"
                        className="h-32 w-full object-cover"
                        width={280}
                        height={128}
                      />
                    </div>
                    <h5 className="mb-1 text-[13px] font-bold text-[#191c1d]">
                      Hello Welcome! 👋
                    </h5>
                    <p className="text-[12px] leading-normal text-[#191c1d]">
                      Thank you for choosing Bot Services. We&apos;re excited to help
                      you grow your business with our automated CRM solutions.
                    </p>
                    <div className="mt-1 flex justify-end">
                      <span className="text-[10px] text-[#3c4a3d]">06:13 PM</span>
                    </div>
                    <div className="mt-2 flex flex-col border-t border-slate-100 pt-1">
                      <div className="py-2 text-center text-[13px] font-bold text-[#00a884]">
                        Explore Dashboard
                      </div>
                      <div className="border-t border-slate-100 py-2 text-center text-[13px] font-bold text-[#00a884]">
                        Contact Support
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-white p-2">
                  <div className="flex h-10 flex-1 items-center rounded-full bg-slate-100 px-4">
                    <DashboardIcon name="mood" size={20} className="text-slate-400" />
                    <span className="ml-2 text-[12px] text-slate-400">Type a message</span>
                    <span className="ml-auto text-slate-400">
                      <DashboardIcon name="attach_file" size={20} />
                    </span>
                  </div>
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#075e54]">
                    <DashboardIcon name="mic" size={20} className="text-white" />
                  </div>
                </div>
              </div>
              <div className="absolute bottom-10 left-1/2 z-30 -translate-x-1/2 rounded-full border border-zinc-200/90 bg-white/95 px-4 py-2 shadow-lg backdrop-blur">
                <span className="text-[10px] font-semibold uppercase tracking-tight text-zinc-600">
                  Live Preview Mode
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-zinc-900">Recent Activity</h3>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="flex items-center gap-4 rounded-2xl border border-zinc-200/60 border-l-4 border-l-zinc-900 bg-white p-5 shadow-sm">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-700">
              <DashboardIcon name="done_all" size={22} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Welcome Message
              </p>
              <p className="text-sm font-semibold text-zinc-900">
                2,450 Sent Successfully
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-zinc-200/60 border-l-4 border-l-[#c2410c] bg-white p-5 shadow-sm">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#ffdcd1] text-[#9a3412]">
              <DashboardIcon name="error" size={22} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Failed Delivery
              </p>
              <p className="text-sm font-semibold text-zinc-900">12 Numbers Invalid</p>
            </div>
          </div>
          <div className="flex items-center gap-4 rounded-2xl border border-zinc-200/60 border-l-4 border-l-[#86c9a8] bg-white p-5 shadow-sm">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-[#d4f4e2] text-[#166534]">
              <DashboardIcon name="pending" size={22} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Pending Approval
              </p>
              <p className="text-sm font-semibold text-zinc-900">
                3 Templates in Queue
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
