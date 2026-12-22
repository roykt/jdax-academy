import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";

export default function DesktopMenu({ isScrolled }) {
  const menuRef = useRef(null);

  const [openMenu, setOpenMenu] = useState(null); // courses | resources | about
  const [openLevel2, setOpenLevel2] = useState(null);
  const [openLevel3, setOpenLevel3] = useState(null);

  const closeAll = () => {
    setOpenMenu(null);
    setOpenLevel2(null);
    setOpenLevel3(null);
  };

  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) closeAll();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const textColor = isScrolled ? "text-yellow-400" : "text-[#0d1117]";

  return (
    <nav
      ref={menuRef}
      className="hidden xl:flex items-center space-x-6 text-lg"
    >
      {/* FIND YOUR COURSE */}
      <MenuButton
        label="Find Your Course"
        open={openMenu === "courses"}
        onEnter={() => setOpenMenu("courses")}
        color={textColor}
      >
        <Dropdown>
          <SideItem
            label="Beginner's Guide"
            onEnter={() => setOpenLevel2("beginner")}
          >
            {openLevel2 === "beginner" && (
              <SideDropdown>
                <MenuLink to="/resources/affair">
                  Competitive Exams Overview
                </MenuLink>
                <MenuLink to="/initiative-ecosystem">
                  JDAX Competitive Exams Initiatives
                </MenuLink>
              </SideDropdown>
            )}
          </SideItem>

          <SideItem label="UPSC" onEnter={() => setOpenLevel2("upsc")}>
            {openLevel2 === "upsc" && (
              <SideDropdown>
                <MenuLink to="/courses/upsc">New to UPSC ? Start Here</MenuLink>
                <MenuLink to="/course/upsc/upsc-service-course">
                  JDAX UPSC Courses
                </MenuLink>
                <MenuLink to="/course/upsc/upsc-peadology">
                  JDAX UPSC Pedagogy & Initiatives
                </MenuLink>
              </SideDropdown>
            )}
          </SideItem>

          <SideItem label="TNPSC" onEnter={() => setOpenLevel2("tnpsc")}>
            {openLevel2 === "tnpsc" && (
              <SideDropdown>
                <MenuLink to="/courses/tnpsc/new-to-start">
                  New to TNPSC ? Start Here
                </MenuLink>
                <MenuLink to="/courses/tnpsc/group-exams">
                  JDAX TNPSC Courses
                </MenuLink>
                <MenuLink to="/courses/tnpsc/learning-framework">
                  JDAX Learning Framework
                </MenuLink>
              </SideDropdown>
            )}
          </SideItem>

          {/* SSC / BANKING / RRB */}
          <SideItem
            label="SSC / Banking / RRB"
            onEnter={() => setOpenLevel2("ssc")}
          >
            {openLevel2 === "ssc" && (
              <SideDropdown>
                <MenuLink to="/courses/ssc">
                  New to SSC / Banking / RRB
                </MenuLink>
                <MenuLink to="/course/RiseToServe">
                  JDAX SSC / Banking / RRB Courses
                </MenuLink>
              </SideDropdown>
            )}
          </SideItem>
        </Dropdown>
      </MenuButton>

      {/* FREE RESOURCES */}
      <MenuButton
        label="Free Resources"
        open={openMenu === "resources"}
        onEnter={() => {
          setOpenMenu("resources");
          setOpenLevel2(null);
          setOpenLevel3(null);
        }}
        color={textColor}
      >
        <Dropdown>
          {/* UPSC RESOURCE */}
          <SideItem
            label="UPSC Resources"
            onEnter={() => {
              setOpenLevel2("upscResource");
              setOpenLevel3(null);
            }}
          >
            {openLevel2 === "upscResource" && (
              <SideDropdown wide>
                {/* LEVEL 3 – SYLLABUS */}
                <SideItem
                  label="Syllabus Download"
                  onEnter={() => setOpenLevel3("syllabus")}
                >
                  {openLevel3 === "syllabus" && (
                    <SideDropdown inline>
                      <div className="font-semibold px-3 py-1">
                        Prelims Syllabus
                      </div>
                      <MenuLink to="/resources/study-materials?tab=0">
                        GS Syllabus
                      </MenuLink>
                      <MenuLink to="/resources/study-materials?tab=1">
                        CSAT Syllabus
                      </MenuLink>

                      <div className="font-semibold px-3 py-1 mt-2">
                        Mains Syllabus
                      </div>
                      <MenuLink to="/resources/study-main-materials">
                        GS 1 Syllabus
                      </MenuLink>
                      <MenuLink to="/mains/gs2">GS 2 Syllabus</MenuLink>
                      <MenuLink to="/mains/gs3">GS 3 Syllabus</MenuLink>
                      <MenuLink to="/mains/gs4">GS 4 Syllabus</MenuLink>
                    </SideDropdown>
                  )}
                </SideItem>

                {/* LEVEL 3 – PYQ */}
                <SideItem
                  label="Previous Year Questions"
                  onEnter={() => setOpenLevel3("pyq")}
                >
                  {openLevel3 === "pyq" && (
                    <SideDropdown inline>
                      <div className="font-semibold px-3 py-1">Prelims</div>
                      <MenuLink to="/resources/pqy-prelims">GS Papers</MenuLink>
                      <MenuLink to="/resource/csat-prelims">
                        CSAT Papers
                      </MenuLink>

                      <div className="font-semibold px-3 py-1 mt-2">Mains</div>
                      <MenuLink to="/resource/gs1main">GS Paper 1</MenuLink>
                      <MenuLink to="/resource/gs2main">GS Paper 2</MenuLink>
                      <MenuLink to="/resource/gs3main">GS Paper 3</MenuLink>
                      <MenuLink to="/resource/gs4main">GS Paper 4</MenuLink>
                    </SideDropdown>
                  )}
                </SideItem>
              </SideDropdown>
            )}
          </SideItem>

          {/* TNPSC RESOURCE */}
          <SideItem
            label="TNPSC Resources"
            onEnter={() => setOpenLevel2("tnpscResource")}
          >
            {openLevel2 === "tnpscResource" && (
              <SideDropdown>
                <MenuLink to="/resource/tnpsc-syllabus">Syllabus</MenuLink>
                <MenuLink to="/resource/tnpsc-pyq">
                  Previous Question Papers
                </MenuLink>
                <MenuLink to="/resource/where-study">
                  JDAX TNPSC Where to Study
                </MenuLink>
                <MenuLink to="/resource/tnpsc-policy">
                  JDAX TNPSC Policy Notes
                </MenuLink>
              </SideDropdown>
            )}
          </SideItem>
          <MenuLink to="/resources/current-affairs">Current Affairs</MenuLink>
        </Dropdown>
      </MenuButton>

      {/* ASPIRANT */}
      <Link
        className={`font-medium ${textColor}`}
        to="/aspirant/student-journey"
      >
        Aspirant
      </Link>

      {/* ABOUT */}
      <MenuButton
        label="About JDAX"
        open={openMenu === "about"}
        onEnter={() => setOpenMenu("about")}
        color={textColor}
      >
        <Dropdown>
          <MenuLink to="/about-jdax">Our Story</MenuLink>
          <MenuLink to="/jdax-skill">JDAX Management</MenuLink>
          <MenuLink to="/jdax-faculty">JDAX Faculty Team</MenuLink>
          <MenuLink to="/why-choose">Why Choose JDAX</MenuLink>
          <MenuLink to="/prospect">JDAX Prospectus & Pamphlets</MenuLink>
          <MenuLink to="/gallery">Gallery</MenuLink>
          <MenuLink to="/careers">Careers (Join JDAX Team)</MenuLink>
        </Dropdown>
      </MenuButton>
    </nav>
  );
}

/* ----------------- SMALL COMPONENTS ----------------- */

const MenuButton = ({ label, open, onEnter, color, children }) => (
  <div className="relative" onMouseEnter={onEnter}>
    <button
      type="button"
      onClick={onEnter}
      className={`flex items-center gap-1 cursor-pointer font-medium ${color}`}
    >
      {label}
      <ChevronDown
        className={`w-4 h-4 transition ${open ? "rotate-180" : ""}`}
      />
    </button>
    {open && children}
  </div>
);

const Dropdown = ({ children }) => {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const position = () => {
      const node = ref.current;
      if (!node) return;
      node.style.left = "0px";
      const rect = node.getBoundingClientRect();
      const overflow = rect.right - window.innerWidth + 12;
      if (overflow > 0) node.style.left = `${-overflow}px`;
    };
    position();
    window.addEventListener("resize", position);
    return () => window.removeEventListener("resize", position);
  }, []);
  return <div ref={ref} className="absolute left-0 mt-3 bg-white rounded-xl shadow-xl p-4 min-w-[260px] space-y-1 z-50">{children}</div>;
};

const SideItem = ({ label, onEnter, children }) => (
  <div className="relative" onMouseEnter={onEnter} onClick={onEnter}>
    <div className="px-3 py-2 rounded-md hover:bg-gray-100 flex justify-between font-semibold cursor-pointer">
      {label} <span>▸</span>
    </div>
    {children}
  </div>
);

const SideDropdown = ({ children, wide, inline }) => {
  const ref = useRef(null);
  useLayoutEffect(() => {
    if (inline) return;
    const position = () => {
      const node = ref.current;
      if (!node) return;
      node.style.left = "100%";
      node.style.right = "auto";
      node.style.top = "0px";
      let rect = node.getBoundingClientRect();
      const parentLeft = node.parentElement.getBoundingClientRect().left;
      if (rect.right > window.innerWidth - 12 && parentLeft - node.offsetWidth >= 12) {
        node.style.left = "auto";
        node.style.right = "100%";
        rect = node.getBoundingClientRect();
      } else if (rect.right > window.innerWidth - 12) {
        node.style.left = `${Math.max(12, window.innerWidth - node.offsetWidth - 12) - parentLeft}px`;
        rect = node.getBoundingClientRect();
      }
      const verticalShift = Math.min(0, window.innerHeight - 12 - rect.bottom);
      node.style.top = `${Math.max(verticalShift, 12 - rect.top)}px`;
    };
    position();
    window.addEventListener("resize", position);
    return () => window.removeEventListener("resize", position);
  }, [inline, children]);
  if (inline) return <div className="mt-1 mb-2 ml-3 border-l-2 border-violet-200 pl-3 text-base space-y-1">{children}</div>;
  return <div ref={ref} className={`absolute left-full top-0 bg-white rounded-xl shadow-xl p-3 space-y-1 z-50 ${wide ? "w-[320px] max-h-[calc(100vh-6rem)] overflow-y-auto" : "w-[260px]"}`}>{children}</div>;
};

const MenuLink = ({ to, children }) => (
  <Link
    to={to}
    className="block px-3 py-2 rounded-md hover:bg-gray-100 font-semibold"
  >
    {children}
  </Link>
);
