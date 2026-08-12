import { useEffect, useMemo, useState } from "react";
import "./index.css";

/* =========================
   JOBS
========================= */

const JOBS = [
  {
    id: "writing",
    icon: "✍️",
    name: "Writing",
    description:
      "Articles, scripts, stories, documentation and more.",
    category: "Creative",
  },
  {
    id: "truss",
    icon: "🏗️",
    name: "Frame & Truss Detailing",
    description:
      "Work on frame and truss detailing projects.",
    category: "Engineering",
  },
  {
    id: "graphic-design",
    icon: "🎨",
    name: "Graphic Design",
    description:
      "Create logos, posters, thumbnails and graphics.",
    category: "Creative",
  },
  {
    id: "video-editing",
    icon: "🎬",
    name: "Video Editing",
    description:
      "Edit videos, shorts and other video projects.",
    category: "Creative",
  },
  {
    id: "programming",
    icon: "💻",
    name: "Programming",
    description:
      "Build software, websites, scripts and applications.",
    category: "Technology",
  },
  {
    id: "game-development",
    icon: "🎮",
    name: "Game Development",
    description:
      "Create games and interactive experiences.",
    category: "Technology",
  },
  {
    id: "data-entry",
    icon: "📊",
    name: "Data Entry",
    description:
      "Enter, organize and manage information.",
    category: "Business",
  },
  {
    id: "photography",
    icon: "📸",
    name: "Photography",
    description:
      "Take and edit photographs.",
    category: "Creative",
  },
  {
    id: "audio",
    icon: "🎧",
    name: "Audio Editing",
    description:
      "Edit podcasts, music and recordings.",
    category: "Creative",
  },
  {
    id: "transcription",
    icon: "📝",
    name: "Transcription",
    description:
      "Convert audio and video into written text.",
    category: "Writing",
  },
  {
    id: "digital-art",
    icon: "🖌️",
    name: "Digital Art",
    description:
      "Create illustrations and artwork.",
    category: "Creative",
  },
  {
    id: "web-development",
    icon: "🌐",
    name: "Web Development",
    description:
      "Build websites and web applications.",
    category: "Technology",
  },
];

/* =========================
   RANKS
========================= */

const RANKS = [
  ["Bronze", 1, 0],
  ["Bronze", 2, 100],
  ["Bronze", 3, 200],

  ["Silver", 1, 300],
  ["Silver", 2, 450],
  ["Silver", 3, 600],

  ["Gold", 1, 750],
  ["Gold", 2, 950],
  ["Gold", 3, 1150],

  ["Diamond", 1, 1350],
  ["Diamond", 2, 1600],
  ["Diamond", 3, 1850],

  ["Ruby", 1, 2100],
  ["Ruby", 2, 2400],
  ["Ruby", 3, 2700],

  ["Elite", 1, 3000],
  ["Elite", 2, 3350],
  ["Elite", 3, 3700],

  ["Champion", 1, 4050],
  ["Champion", 2, 4450],
  ["Champion", 3, 4850],

  ["Unreal", 1, 5300],
];

/* =========================
   WEEK
========================= */

function getWeekId() {
  const now = new Date();

  const start = new Date(
    now.getFullYear(),
    0,
    1
  );

  const days = Math.floor(
    (now - start) / 86400000
  );

  return `${now.getFullYear()}-${Math.floor(
    days / 7
  )}`;
}

/* =========================
   DEFAULT DATA
========================= */

const DEFAULT_DATA = {
  rp: 0,
  careerRP: 0,
  totalWorkSeconds: 0,
  completedJobs: 0,
  highestRank: "Bronze I",
  week: getWeekId(),

  activeSession: null,
};

/* =========================
   RANK FUNCTIONS
========================= */

function getRank(rp) {
  let current = RANKS[0];

  for (const rank of RANKS) {
    if (rp >= rank[2]) {
      current = rank;
    }
  }

  return current;
}

function rankName(rank) {
  if (rank[0] === "Unreal") {
    return "UNREAL";
  }

  const numbers = [
    "I",
    "II",
    "III",
  ];

  return `${rank[0]} ${numbers[rank[1] - 1]}`;
}

function getRankIcon(rank) {
  switch (rank[0]) {
    case "Bronze":
      return "🥉";

    case "Silver":
      return "🥈";

    case "Gold":
      return "🥇";

    case "Diamond":
      return "💎";

    case "Ruby":
      return "❤️";

    case "Elite":
      return "⚡";

    case "Champion":
      return "🏆";

    case "Unreal":
      return "👑";

    default:
      return "🏆";
  }
}

/* =========================
   TIME
========================= */

function formatTime(seconds) {
  const hours = Math.floor(
    seconds / 3600
  );

  const minutes = Math.floor(
    (seconds % 3600) / 60
  );

  const secs = Math.floor(
    seconds % 60
  );

  return [
    hours
      .toString()
      .padStart(2, "0"),

    minutes
      .toString()
      .padStart(2, "0"),

    secs
      .toString()
      .padStart(2, "0"),
  ].join(":");
}

/* =========================
   APP
========================= */

export default function App() {
  const [page, setPage] =
    useState("home");

  const [selectedJob, setSelectedJob] =
    useState(null);

  const [search, setSearch] =
    useState("");

  const [data, setData] = useState(() => {
    try {
      const saved =
        localStorage.getItem(
          "workxp-data"
        );

      if (!saved) {
        return DEFAULT_DATA;
      }

      const parsed =
        JSON.parse(saved);

      return {
        ...DEFAULT_DATA,
        ...parsed,
      };
    } catch {
      return DEFAULT_DATA;
    }
  });

  /* =========================
     SAVE
  ========================= */

  useEffect(() => {
    localStorage.setItem(
      "workxp-data",
      JSON.stringify(data)
    );
  }, [data]);

  /* =========================
     WEEKLY RESET
  ========================= */

  useEffect(() => {
    const currentWeek =
      getWeekId();

    if (
      data.week !== currentWeek
    ) {
      setData((old) => ({
        ...old,

        rp: 0,

        week: currentWeek,
      }));
    }
  }, [data.week]);

  /* =========================
     ACTIVE TIMER
  ========================= */

  const [now, setNow] =
    useState(Date.now());

  useEffect(() => {
    if (!data.activeSession) {
      return;
    }

    const interval =
      setInterval(() => {
        setNow(Date.now());
      }, 1000);

    return () =>
      clearInterval(interval);
  }, [data.activeSession]);

  /* =========================
     CURRENT SESSION
  ========================= */

  const sessionSeconds =
    data.activeSession
      ? Math.floor(
          (now -
            data.activeSession.startTime) /
            1000
        )
      : 0;

  /* =========================
     START JOB
  ========================= */

  function startJob(job) {
    if (data.activeSession) {
      alert(
        "You already have a work session running."
      );

      return;
    }

    setSelectedJob(job);

    setData((old) => ({
      ...old,

      activeSession: {
        jobId: job.id,

        jobName: job.name,

        jobIcon: job.icon,

        startTime: Date.now(),
      },
    }));

    setPage("work");
  }

  /* =========================
     STOP JOB
  ========================= */

  function stopJob() {
    if (!data.activeSession) {
      return;
    }

    const start =
      data.activeSession.startTime;

    const seconds = Math.max(
      0,
      Math.floor(
        (Date.now() - start) /
          1000
      )
    );

    /*
      10 seconds = 1 RP.

      Examples:

      10 seconds = 1 RP
      60 seconds = 6 RP
      600 seconds = 60 RP
      3600 seconds = 360 RP
    */

    const rp = Math.floor(
      seconds / 10
    );

    setData((old) => {
      const newRP =
        old.rp + rp;

      const newCareerRP =
        old.careerRP + rp;

      const newRank =
        getRank(newRP);

      const previousHighest =
        getRank(old.careerRP);

      return {
        ...old,

        rp: newRP,

        careerRP:
          newCareerRP,

        totalWorkSeconds:
          old.totalWorkSeconds +
          seconds,

        completedJobs:
          old.completedJobs + 1,

        highestRank:
          newRank[2] >
          previousHighest[2]
            ? rankName(newRank)
            : old.highestRank,

        activeSession: null,
      };
    });

    setSelectedJob(null);

    setPage("home");
  }

  /* =========================
     CANCEL JOB
  ========================= */

  function cancelJob() {
    if (!data.activeSession) {
      return;
    }

    const confirmCancel =
      window.confirm(
        "Cancel this session? You will receive 0 RP."
      );

    if (!confirmCancel) {
      return;
    }

    setData((old) => ({
      ...old,

      activeSession: null,
    }));

    setSelectedJob(null);

    setPage("home");
  }

  /* =========================
     RANK
  ========================= */

  const rank = useMemo(
    () => getRank(data.rp),
    [data.rp]
  );

  /* =========================
     PAGE
  ========================= */

  return (
    <div className="app">

      {/* HEADER */}

      <header>
        <button
          className="logo"
          onClick={() =>
            setPage("home")
          }
        >
          WORK<span>XP</span>
        </button>

        <nav>
          <button
            onClick={() =>
              setPage("home")
            }
          >
            Home
          </button>

          <button
            onClick={() =>
              setPage("jobs")
            }
          >
            Find Work
          </button>

          <button
            onClick={() =>
              setPage("career")
            }
          >
            Career
          </button>

          <button
            onClick={() =>
              setPage("leaderboard")
            }
          >
            Leaderboard
          </button>
        </nav>

        <div className="top-rank">
          <span>
            {rankName(rank)}
          </span>

          <strong>
            {data.rp} RP
          </strong>
        </div>
      </header>

      {/* HOME */}

      {page === "home" && (
        <Home
          data={data}
          rank={rank}
          setPage={setPage}
        />
      )}

      {/* JOBS */}

      {page === "jobs" && (
        <Jobs
          search={search}
          setSearch={setSearch}
          startJob={startJob}
        />
      )}

      {/* WORK */}

      {page === "work" &&
        data.activeSession && (
          <WorkPage
            session={
              data.activeSession
            }
            seconds={
              sessionSeconds
            }
            stopJob={stopJob}
            cancelJob={cancelJob}
          />
        )}

      {/* CAREER */}

      {page === "career" && (
        <Career
          data={data}
          rank={rank}
        />
      )}

      {/* LEADERBOARD */}

      {page === "leaderboard" && (
        <Leaderboard
          data={data}
        />
      )}
    </div>
  );
}

/* =========================
   HOME
========================= */

function Home({
  data,
  rank,
  setPage,
}) {
  const currentIndex =
    RANKS.findIndex(
      (r) =>
        r[0] === rank[0] &&
        r[1] === rank[1]
    );

  const nextRank =
    RANKS[currentIndex + 1];

  let progress = 100;

  if (nextRank) {
    progress =
      ((data.rp - rank[2]) /
        (nextRank[2] -
          rank[2])) *
      100;
  }

  return (
    <main>

      <section className="hero">

        <div className="rank-symbol">
          {getRankIcon(rank)}
        </div>

        <p className="label">
          CURRENT WEEKLY RANK
        </p>

        <h1>
          {rankName(rank)}
        </h1>

        <div className="rp-number">
          {data.rp} RP
        </div>

        <div className="rank-bar">
          <div
            style={{
              width: `${Math.min(
                100,
                Math.max(
                  0,
                  progress
                )
              )}%`,
            }}
          />
        </div>

        {nextRank ? (
          <p className="muted">
            {nextRank[2] -
              data.rp}{" "}
            RP until{" "}
            {rankName(nextRank)}
          </p>
        ) : (
          <p className="muted">
            You reached UNREAL!
          </p>
        )}

        <button
          className="primary"
          onClick={() =>
            setPage("jobs")
          }
        >
          FIND WORK
        </button>

      </section>

      <section className="quick-stats">

        <Stat
          title="This Week"
          value={`${data.rp} RP`}
        />

        <Stat
          title="Total Work"
          value={formatTime(
            data.totalWorkSeconds
          )}
        />

        <Stat
          title="Sessions"
          value={
            data.completedJobs
          }
        />

        <Stat
          title="Career RP"
          value={
            data.careerRP
          }
        />

      </section>

      <section className="info">

        <h2>
          How WorkXP works
        </h2>

        <div className="steps">

          <Step
            number="01"
            title="Choose"
            text="Choose the real-world job you want to work on."
          />

          <Step
            number="02"
            title="Start"
            text="Start a WorkXP session."
          />

          <Step
            number="03"
            title="Work"
            text="Do the actual work."
          />

          <Step
            number="04"
            title="Earn RP"
            text="The longer your session, the more RP you earn."
          />

        </div>

      </section>

    </main>
  );
}

/* =========================
   JOB MARKET
========================= */

function Jobs({
  search,
  setSearch,
  startJob,
}) {
  const filtered =
    JOBS.filter(
      (job) =>
        job.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        job.category
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  return (
    <main>

      <div className="page-title">

        <p className="label">
          JOB MARKETPLACE
        </p>

        <h1>
          Choose Your Work
        </h1>

        <p>
          Pick something you actually
          want to work on.
        </p>

      </div>

      <input
        className="search"
        placeholder="Search jobs..."
        value={search}
        onChange={(e) =>
          setSearch(
            e.target.value
          )
        }
      />

      <div className="job-grid">

        {filtered.map(
          (job) => (
            <article
              className="job-card"
              key={job.id}
            >

              <div className="job-icon">
                {job.icon}
              </div>

              <span className="category">
                {job.category}
              </span>

              <h2>
                {job.name}
              </h2>

              <p>
                {job.description}
              </p>

              <button
                className="primary full"
                onClick={() =>
                  startJob(job)
                }
              >
                START THIS JOB
              </button>

            </article>
          )
        )}

      </div>

    </main>
  );
}

/* =========================
   WORK PAGE
========================= */

function WorkPage({
  session,
  seconds,
  stopJob,
  cancelJob,
}) {
  /*
    10 seconds = 1 RP
  */

  const earnedRP =
    Math.floor(
      seconds / 10
    );

  return (
    <main>

      <section className="job-work">

        <div className="job-big-icon">
          {session.jobIcon}
        </div>

        <p className="label">
          CURRENT WORK SESSION
        </p>

        <h1>
          {session.jobName}
        </h1>

        <div className="timer">
          {formatTime(seconds)}
        </div>

        <div className="earnings">

          <span>
            CURRENT RP
          </span>

          <strong>
            +{earnedRP} RP
          </strong>

        </div>

        <p className="muted">
          10 seconds of work = 1 RP
        </p>

        <div className="working-status">

          <span className="status-dot" />

          SESSION ACTIVE

        </div>

        <button
          className="primary stop-button"
          onClick={stopJob}
        >
          STOP & CLAIM RP
        </button>

        <button
          className="finish"
          onClick={cancelJob}
        >
          CANCEL SESSION
        </button>

      </section>

    </main>
  );
}

/* =========================
   CAREER
========================= */

function Career({
  data,
  rank,
}) {
  return (
    <main>

      <div className="profile">

        <div className="profile-rank">
          {getRankIcon(rank)}
        </div>

        <p className="label">
          CURRENT RANK
        </p>

        <h1>
          {rankName(rank)}
        </h1>

        <p>
          Your lifetime WorkXP
          statistics.
        </p>

      </div>

      <section className="quick-stats">

        <Stat
          title="Career RP"
          value={
            data.careerRP
          }
        />

        <Stat
          title="Sessions"
          value={
            data.completedJobs
          }
        />

        <Stat
          title="Total Work"
          value={formatTime(
            data.totalWorkSeconds
          )}
        />

        <Stat
          title="Highest Rank"
          value={
            data.highestRank
          }
        />

      </section>

      <section className="info">

        <h2>
          Weekly Rankings
        </h2>

        <p>
          Your competitive RP
          resets every week.
          Your career statistics
          stay permanently.
        </p>

      </section>

    </main>
  );
}

/* =========================
   LEADERBOARD
========================= */

function Leaderboard({
  data,
}) {
  const players = [
    [
      "WorkMaster",
      5320,
    ],
    [
      "DetailKing",
      4210,
    ],
    [
      "CreativePro",
      3160,
    ],
    [
      "CodeRunner",
      2440,
    ],
    [
      "You",
      data.rp,
    ],
  ].sort(
    (a, b) =>
      b[1] - a[1]
  );

  return (
    <main>

      <div className="page-title">

        <p className="label">
          THIS WEEK
        </p>

        <h1>
          🏆 Leaderboard
        </h1>

        <p>
          Climb the ranks and
          reach Unreal.
        </p>

      </div>

      <div className="leaderboard">

        {players.map(
          ([name, rp], index) => {

            const playerRank =
              getRank(rp);

            return (
              <div
                className={
                  name === "You"
                    ? "leader you"
                    : "leader"
                }
                key={name}
              >

                <strong>
                  #{index + 1}
                </strong>

                <span>
                  {name}
                </span>

                <span>
                  {getRankIcon(
                    playerRank
                  )}{" "}
                  {rankName(
                    playerRank
                  )}
                </span>

                <b>
                  {rp} RP
                </b>

              </div>
            );
          }
        )}

      </div>

    </main>
  );
}

/* =========================
   COMPONENTS
========================= */

function Stat({
  title,
  value,
}) {
  return (
    <div className="stat">

      <span>
        {title}
      </span>

      <strong>
        {value}
      </strong>

    </div>
  );
}

function Step({
  number,
  title,
  text,
}) {
  return (
    <div className="step">

      <span>
        {number}
      </span>

      <h3>
        {title}
      </h3>

      <p>
        {text}
      </p>

    </div>
  );
}