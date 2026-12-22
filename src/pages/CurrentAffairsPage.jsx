import React, { useMemo, useState } from "react";
import { ChevronDown, FileText, Search } from "lucide-react";
import Header from "../components/Header";

const archives = [
  {
    month: "December 2025", short: "DEC", updated: "Dec 20, 2025",
    resources: [
      { title: "Week 1 Current Affairs", type: "Weekly", date: "Dec 03, 2025", size: "2.4 MB" },
      { title: "Week 2 Current Affairs", type: "Weekly", date: "Dec 10, 2025", size: "2.7 MB" },
      { title: "December Monthly Compilation", type: "Monthly", date: "Dec 20, 2025", size: "8.1 MB" },
    ],
  },
  {
    month: "November 2025", short: "NOV", updated: "Nov 30, 2025",
    resources: [
      { title: "November Weekly Round-up", type: "Weekly", date: "Nov 19, 2025", size: "2.5 MB" },
      { title: "November Monthly Compilation", type: "Monthly", date: "Nov 30, 2025", size: "7.8 MB" },
    ],
  },
  {
    month: "October 2025", short: "OCT", updated: "Oct 31, 2025",
    resources: [
      { title: "Week 1 Current Affairs", type: "Weekly", date: "Oct 03, 2025", size: "2.3 MB" },
      { title: "Week 3 Current Affairs", type: "Weekly", date: "Oct 17, 2025", size: "2.6 MB" },
      { title: "October Monthly Compilation", type: "Monthly", date: "Oct 31, 2025", size: "7.5 MB" },
      { title: "October Revision Notes", type: "Revision", date: "Oct 31, 2025", size: "1.9 MB" },
    ],
  },
];

export default function CurrentAffairsPage() {
  const [year, setYear] = useState("2025");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState("December 2025");
  const visible = useMemo(() => archives.map((archive) => ({
    ...archive,
    resources: archive.resources.filter((item) =>
      (filter === "All" || item.type === filter) && item.title.toLowerCase().includes(query.toLowerCase()),
    ),
  })).filter((archive) => archive.resources.length), [filter, query]);

  return (
    <div className="min-h-screen bg-[#f5f7fc] text-[#161340]">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
        <section className="overflow-hidden rounded-[28px] border border-[#c9d4ff] bg-gradient-to-r from-[#eaf0ff] via-[#f6f8ff] to-white px-6 py-8 sm:px-9 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-10 lg:py-10">
          <div className="max-w-xl">
            <p className="text-sm font-black uppercase tracking-[.14em] text-[#3d61ed]">Exam companion</p>
            <h1 className="mt-3 text-3xl font-black tracking-tight text-[#161340] sm:text-4xl">Current affairs,<br />organised for revision.</h1>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">Weekly briefs and monthly compilations, all in one focused study space.</p>
          </div>
          <div className="mt-7 flex gap-3 lg:mt-0">
            {[['WEEK 1', 'National affairs'], ['WEEK 2', 'Economy & world'], ['DECEMBER', 'Monthly revision']].map(([title, detail], index) => (
              <div key={title} className={`min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-[0_12px_25px_rgba(55,76,150,.10)] sm:p-5 ${index === 1 ? 'rotate-[-3deg]' : index === 2 ? 'rotate-[3deg]' : 'rotate-[3deg]'}`}>
                <p className="text-xs font-black text-[#3d61ed] sm:text-sm">{title}</p>
                <p className="mt-3 text-xs text-slate-500 sm:text-sm">{detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 flex flex-col gap-3 sm:flex-row">
          <label className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-500 shadow-sm">
            <Search size={18} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search topics, PDFs or months" className="min-w-0 flex-1 bg-transparent outline-none" />
          </label>
          <select value={filter} onChange={(event) => setFilter(event.target.value)} className="rounded-xl border border-slate-200 bg-white px-4 py-3 font-medium text-[#161340] shadow-sm outline-none">
            <option value="All">All resources</option><option value="Weekly">Weekly</option><option value="Monthly">Monthly</option><option value="Revision">Revision</option>
          </select>
        </section>

        <section className="mt-7">
          <div className="flex gap-2" role="tablist">
            {['2025', '2024', '2023'].map((item) => <button key={item} onClick={() => setYear(item)} className={`rounded-xl px-4 py-2 font-bold ${year === item ? 'bg-[#e7edff] text-[#3d61ed]' : 'text-slate-500 hover:bg-white'}`}>{item}</button>)}
          </div>
          <div className="mt-6 flex items-center justify-between"><h2 className="text-2xl font-black">{year} archive</h2><p className="text-sm text-slate-500">{visible.reduce((total, item) => total + item.resources.length, 0)} resources available</p></div>
          <div className="mt-4 space-y-4">
            {visible.map((archive) => {
              const open = expanded === archive.month;
              return <article key={archive.month} className="overflow-hidden rounded-2xl border border-slate-200 bg-white px-5 py-5 shadow-sm sm:px-6">
                <button onClick={() => setExpanded(open ? "" : archive.month)} className="flex w-full items-center gap-4 text-left">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#e7edff] text-sm font-black text-[#3d61ed]">{archive.short}</span>
                  <span className="min-w-0 flex-1"><span className="block text-lg font-bold">{archive.month}</span><span className="text-sm text-slate-500">{archive.resources.length} resources · Last updated {archive.updated}</span></span>
                  <span className="hidden text-sm text-slate-500 sm:block">{open ? 'Expanded' : `${archive.resources.length} resources`}</span><ChevronDown className={`text-[#3d61ed] transition ${open ? 'rotate-180' : ''}`} size={19} />
                </button>
                {open && <div className="mt-5 divide-y border-t border-slate-200">
                  {archive.resources.map((resource) => <div key={resource.title} className="flex flex-wrap items-center gap-3 py-4 sm:flex-nowrap">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#f5ede0] text-xs font-black text-[#b36a00]"><FileText size={16} />PDF</span>
                    <div className="min-w-[180px] flex-1"><p className="font-bold">{resource.title}</p><p className="mt-1 text-sm text-slate-500"><span className="rounded-full bg-[#dcf5e9] px-2 py-0.5 font-bold text-emerald-700">{resource.type}</span> <span className="ml-1">{resource.date} · {resource.size}</span></p></div>
                    <button className="rounded-xl bg-[#e7edff] px-4 py-2 text-sm font-bold text-[#3d61ed] transition hover:bg-[#dbe4ff]">Read now →</button>
                  </div>)}
                </div>}
              </article>;
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
