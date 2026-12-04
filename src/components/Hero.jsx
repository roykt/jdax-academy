import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight, GraduationCap, Instagram, Play } from "lucide-react";
import santhomeImg from "../assets/santhome.png";
import { apiGet } from "../api/client";
import { formatUpdateDate, getYouTubeUpdates } from "../api/socialUpdates";
import ExamPaperLoader from "./ExamPaperLoader";

const exams = [
  ["UPSC", "upsc"],
  ["TNPSC", "tnpsc"],
  ["SSC", "ssc"],
  ["RRB", "rrb"],
  ["Banking", "banking"],
  ["College", "college-programme"],
  ["GS", "gs-function"],
  ["JEE", "jee"],
  ["NEET", "neet"],
];
const groups = [
  ["All", ""],
  ["G1", "group-1"],
  ["G2", "group-2"],
  ["G4", "group-4"],
];

function FeedItem({ image, type, children, time, url }) {
  const isYoutube = type === "YouTube";
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block py-2 first:pt-0 last:pb-0"
    >
      <div className="relative aspect-video w-full max-w-[300px] overflow-hidden rounded-xl bg-slate-200 shadow-md">
        <img src={image} alt="" className="h-full w-full object-cover" />
        <span
          className={`absolute bottom-2 left-2 grid h-7 w-7 place-items-center rounded-md text-white ${isYoutube ? "bg-red-600" : "bg-gradient-to-br from-purple-600 via-rose-500 to-amber-400"}`}
        >
          {isYoutube ? (
            <Play size={15} fill="currentColor" />
          ) : (
            <Instagram size={16} />
          )}
        </span>
      </div>
      <div className="mt-4 text-base leading-snug text-[#161340] sm:text-lg">
        <p>
          <span className="font-bold text-[#42108f]">{type}</span>{" "}
          <span>• {children}</span>
        </p>
        <p className="mt-1 text-sm text-slate-500">{time}</p>
      </div>
    </a>
  );
}

function ScheduleRow({ schedule }) {
  const date = new Date(schedule.scheduledAt);
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-sm shadow-sm sm:text-base">
      <span className="rounded-lg bg-[#fff0a5] px-2 py-1 font-bold text-[#3b157e]">
        {date.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Kolkata",
        })}
      </span>
      {schedule.group && (
        <span className="rounded-lg border border-[#8051c1] px-2 py-0.5 font-semibold text-[#4e149a]">
          {schedule.group.replace("group-", "G")}
        </span>
      )}
      <span className="min-w-0 flex-1 font-semibold leading-tight text-slate-800">
        {schedule.title}
        <span className="mt-0.5 block text-xs font-normal text-slate-500">
          {date.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
            timeZone: "Asia/Kolkata",
          })}
          {schedule.venue ? ` · ${schedule.venue}` : ""}
        </span>
      </span>
      <ChevronRight className="text-[#4f08a8]" />
    </div>
  );
}

export default function Hero() {
  const [category, setCategory] = useState("tnpsc");
  const [group, setGroup] = useState("");
  const [schedules, setSchedules] = useState([]);
  const [scheduleStatus, setScheduleStatus] = useState("loading");
  const [latestVideo, setLatestVideo] = useState(null);
  const [videoStatus, setVideoStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();
    getYouTubeUpdates(null, controller.signal)
      .then(({ items }) => {
        setLatestVideo(items[0] || null);
        setVideoStatus("ready");
      })
      .catch((error) => {
        if (error.name !== "AbortError") setVideoStatus("error");
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    apiGet("/api/content-schedules/get-all", controller.signal)
      .then((response) => {
        if (!Array.isArray(response.data))
          throw new Error("Invalid schedule response");
        setSchedules(response.data);
        setScheduleStatus("ready");
      })
      .catch((error) => {
        if (error.name !== "AbortError") setScheduleStatus("error");
      });
    return () => controller.abort();
  }, []);

  const upcoming = useMemo(
    () =>
      schedules
        .filter((item) => {
          const time = new Date(item.scheduledAt).getTime();
          return (
            Number.isFinite(time) &&
            time >= Date.now() &&
            item.category === category &&
            (!group || item.group === group)
          );
        })
        .sort((a, b) => new Date(a.scheduledAt) - new Date(b.scheduledAt))
        .slice(0, 2),
    [schedules, category, group],
  );
  return (
    <section className="bg-white px-4 py-10 sm:px-7 lg:px-9 lg:py-14">
      <div className="mx-auto grid max-w-[1660px] items-center gap-10 xl:grid-cols-[1.05fr_1fr] xl:gap-8">
          <div className="min-w-0">
            <p className="text-2xl font-black leading-none tracking-tight text-[#4613a3] sm:text-3xl">
              WELCOME TO
            </p>
            <h1 className="mt-1 text-[clamp(2.25rem,4vw,4rem)] font-black leading-[.95] tracking-tight text-[#ffc900]">
              JD Academy of eXcellence <span className="text-[#4d0ca5]">JDAX</span>
            </h1>
            <p className="mt-2 text-base font-bold text-[#161340] sm:text-lg">
              We believe in the transformative journey of every aspirant
            </p>
            <div className="my-6 flex items-center gap-4 text-[#4d0ca5]" aria-hidden="true">
              <span className="h-1 flex-1 rounded-full bg-[#ffbf00]" /><GraduationCap size={38} fill="currentColor" /><span className="h-1 flex-1 rounded-full bg-[#ffbf00]" />
            </div>
            <div className="grid gap-5 sm:grid-cols-[.85fr_1.1fr] sm:items-start">
              <div><img
                src={santhomeImg}
                alt="Santhome Cathedral"
                className="aspect-video w-full rounded-xl border border-purple-200 object-cover shadow-sm"
              />
              <p className="mt-3 text-base font-semibold leading-snug text-[#20204a] sm:text-lg">
                Located in the heart of Santhome near the iconic Santhome
                Cathedral, Chennai, JDAX Academy is a unique academic unit
                initiated by the Archdiocese of Madras-Mylapore.
              </p></div>
              <div className="sm:mt-3">
                <div className="relative aspect-video overflow-hidden rounded-xl bg-slate-900 shadow-lg">
                  <iframe className="h-full w-full" src="https://www.youtube.com/embed/aGQqcuiTCt4?autoplay=1&rel=0" allow="autoplay; encrypted-media" allowFullScreen title="JDAX Intro" />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3">
              <Link
                to="/course-comparison"
                className="flex min-h-14 items-center justify-center rounded-xl border-2 border-[#4b07aa] bg-[#4b07aa] px-2 py-2 text-center text-xs font-bold leading-tight text-white shadow-md sm:text-sm lg:text-base"
              >
                Compare All Exams
              </Link>
              <Link
                to="/course-finder"
                className="flex min-h-14 items-center justify-center rounded-xl border-2 border-[#5d13b5] bg-white px-2 py-2 text-center text-xs font-bold leading-tight text-[#4b07aa] sm:text-sm lg:text-base"
              >
                Which Exam Fits You?
              </Link>
                </div>
              </div>
            </div>
          </div>
        <section className="grid min-w-0 overflow-hidden rounded-2xl border border-[#f2b900] bg-white sm:grid-cols-2">
          <div className="flex min-w-0 flex-col border-b border-[#f2b900] p-5 sm:border-b-0 sm:border-r sm:p-6">
            <h2 className="flex items-center gap-3 text-2xl font-black text-[#4c0da7]">
              <span>Latest from JDAX</span>
              <i className="h-1 flex-1 rounded bg-[#ffd221]" />
            </h2>
            <div className="mt-3 divide-y divide-slate-200">
              {videoStatus === "loading" ? (
                <ExamPaperLoader label="Loading latest video" large />
              ) : videoStatus === "error" ? (
                <p className="py-2 text-sm text-slate-500">
                  Unable to load the latest video.
                </p>
              ) : latestVideo ? (
                <FeedItem
                  image={latestVideo.image}
                  type="YouTube"
                  time={formatUpdateDate(latestVideo.publishedAt)}
                  url={latestVideo.url}
                >
                  {latestVideo.title}
                </FeedItem>
              ) : (
                <p className="py-2 text-sm text-slate-500">
                  No videos available.
                </p>
              )}
            </div>
            <Link
              to="/updates"
              className="mt-auto flex w-fit items-center gap-2 pt-6 text-lg font-bold text-[#4b07aa]"
            >
              See all updates <ArrowRight size={20} />
            </Link>
          </div>
          <div className="flex min-w-0 flex-col p-5 sm:p-6">
            <h2 className="flex items-center gap-3 text-2xl font-black text-[#4c0da7]">
              <span>Upcoming classes</span>
              <i className="h-1 flex-1 rounded bg-[#ffd221]" />
            </h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {exams.map(([label, value]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => {
                    setCategory(value);
                    setGroup("");
                  }}
                  aria-pressed={category === value}
                  className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${category === value ? "border-[#5a0ab4] bg-[#4e07aa] text-white" : "border-slate-200 bg-white text-slate-700"}`}
                >
                  {label}
                </button>
              ))}
            </div>
            {category === "tnpsc" && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {groups.map(([label, value]) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setGroup(value)}
                    aria-pressed={group === value}
                    className={`rounded-full border px-4 py-0.5 text-sm font-semibold ${group === value ? "border-[#ffec9b] bg-[#ffeca0]" : "border-slate-200 bg-white"}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
            <div className="mt-2 space-y-1.5" aria-live="polite">
              {scheduleStatus === "loading" ? (
                <p className="py-2 text-sm text-slate-500">
                  Loading upcoming classes…
                </p>
              ) : scheduleStatus === "error" ? (
                <p className="py-2 text-sm text-red-700">
                  Unable to load upcoming classes.
                </p>
              ) : upcoming.length ? (
                upcoming.map((schedule) => (
                  <ScheduleRow key={schedule._id} schedule={schedule} />
                ))
              ) : (
                <p className="py-2 text-sm text-slate-500">
                  No upcoming classes for this selection.
                </p>
              )}
            </div>
            <Link
              to="/schedules"
              className="mt-auto flex w-fit items-center gap-2 pt-6 text-lg font-bold text-[#4b07aa]"
            >
              See all schedules <ArrowRight size={20} />
            </Link>
          </div>
        </section>
      </div>
    </section>
  );
}
