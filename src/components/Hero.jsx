import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronRight, Instagram, Play } from "lucide-react";
import santhomeImg from "../assets/santhome.png";
import schoolIconImg from "../assets/generated/jdax-school-icon.png";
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
  const updateTitle = typeof children === "string" ? children : "";
  const isLongTitle = updateTitle.length > 25;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="block py-2 first:pt-0 last:pb-0"
    >
      <div className="flex items-start gap-3">
      <div className="relative aspect-video w-24 shrink-0 overflow-hidden rounded-lg bg-slate-200 shadow-sm sm:w-28">
        <img src={image} alt="" className="h-full w-full object-cover" />
        <span
          className={`absolute bottom-1.5 left-1.5 grid h-6 w-6 place-items-center rounded-md text-white ${isYoutube ? "bg-red-600" : "bg-gradient-to-br from-purple-600 via-rose-500 to-amber-400"}`}
        >
          {isYoutube ? (
            <Play size={13} fill="currentColor" />
          ) : (
            <Instagram size={14} />
          )}
        </span>
      </div>
      <div className="min-w-0 pt-0.5 text-sm leading-snug text-[#161340] sm:text-base">
        <p title={isLongTitle ? updateTitle : undefined} className="max-w-[34ch] cursor-default truncate">
          <span className="font-bold text-[#42108f]">{type}</span>{" "}
          <span>• {children}</span>
        </p>
        <p className="mt-2 text-xs text-slate-500">{time}</p>
      </div>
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
  const [latestVideos, setLatestVideos] = useState([]);
  const [videoStatus, setVideoStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();
    getYouTubeUpdates(null, controller.signal)
      .then(({ items }) => {
        setLatestVideos(items.slice(0, 3));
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
    <section className="mb-0 bg-white px-6 pb-0 pt-1 sm:px-8">
      <div className="mx-auto max-w-[2000px]">
        <header className="grid items-center gap-6 py-4 text-center lg:grid-cols-[250px_minmax(0,1fr)_300px] lg:gap-7">
          <div className="flex justify-center lg:border-r-4 lg:border-[#e9e5fb] lg:pr-6">
            <img
              src={santhomeImg}
              alt="Santhome Cathedral"
              className="h-36 w-28 object-contain sm:h-44 sm:w-36 lg:h-52 lg:w-44"
            />
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-6">
              <img
                src={schoolIconImg}
                alt="JDAX school icon"
                className="h-16 w-16 rounded-2xl object-cover shadow-md"
              />
              <p className="text-sm font-black tracking-[0.2em] text-[#4613a3] sm:text-base lg:text-xl">
                WELCOME TO
              </p>
            </div>
            <h1 className="mx-auto mt-4 max-w-[850px] text-[clamp(1.75rem,2.6vw,2.8rem)] font-black leading-tight tracking-tight text-[#4d0ca5]">
              JD Academy of eXcellence <span className="text-[#ffc900]">JDAX</span>
            </h1>
            <p className="mx-auto mt-3 max-w-[700px] text-base font-bold text-[#161340] sm:text-lg lg:text-xl">
              We believe in the transformative journey of every aspirant.
            </p>
            <div className="mx-auto mt-5 grid max-w-[560px] gap-3 sm:grid-cols-2">
              <Link
                to="/course-comparison"
                className="flex min-h-10 items-center justify-center rounded-lg bg-[#4b07aa] px-3 py-1.5 text-center text-sm font-bold text-white shadow-md transition hover:bg-[#3d068b]"
              >
                Compare All Exams
              </Link>
              <Link
                to="/course-finder"
                className="flex min-h-10 items-center justify-center rounded-lg border-2 border-[#4b07aa] bg-white px-3 py-1.5 text-center text-sm font-bold text-[#4b07aa] transition hover:bg-[#f7f2ff]"
              >
                Which Exam Fits You?
              </Link>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[300px]">
            <div className="aspect-video overflow-hidden rounded-xl border-4 border-[#ffd221] bg-slate-900 shadow-lg">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/aGQqcuiTCt4?rel=0"
                title="JDAX introduction"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </header>

        <section className="mt-3 grid min-w-0 overflow-hidden rounded-2xl border border-[#f2b900] bg-white shadow-sm lg:grid-cols-2">
          <div className="min-w-0 border-b border-[#f2b900] p-5 sm:p-6 lg:border-b-0 lg:border-r">
            <div className="flex items-center gap-3">
              <h2 className="shrink-0 text-2xl font-black text-[#4c0da7]">Latest from JDAX</h2>
              <i className="h-1 min-w-4 flex-1 rounded bg-[#ffd221]" />
              <Link
                to="/updates"
                className="shrink-0 text-sm font-bold text-[#4b07aa] sm:text-base"
              >
                See all updates <ArrowRight className="ml-1 inline-block" size={17} />
              </Link>
            </div>
            <div className="mt-3 divide-y divide-slate-200">
              {videoStatus === "loading" ? (
                <ExamPaperLoader label="Loading latest video" large />
              ) : videoStatus === "error" ? (
                <p className="py-2 text-sm text-slate-500">
                  Unable to load the latest video.
                </p>
              ) : latestVideos.length ? (
                latestVideos.map((video) => (
                  <FeedItem
                    key={video.id || video.url}
                    image={video.image}
                    type="YouTube"
                    time={formatUpdateDate(video.publishedAt)}
                    url={video.url}
                  >
                    {video.title}
                  </FeedItem>
                ))
              ) : (
                <p className="py-2 text-sm text-slate-500">
                  No videos available.
                </p>
              )}
            </div>
          </div>
          <div className="min-w-0 p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <h2 className="shrink-0 text-2xl font-black text-[#4c0da7]">Upcoming classes</h2>
              <i className="h-1 min-w-4 flex-1 rounded bg-[#ffd221]" />
              <Link
                to="/schedules"
                className="shrink-0 text-sm font-bold text-[#4b07aa] sm:text-base"
              >
                See all schedules <ArrowRight className="ml-1 inline-block" size={17} />
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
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
          </div>
        </section>

      </div>
    </section>
  );
}
