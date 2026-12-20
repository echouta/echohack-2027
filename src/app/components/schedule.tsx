"use client";

import { useState } from "react";

const CATEGORIES = {
  required: { label: "Required", color: "var(--category-required)" },
  workshops: { label: "Workshops", color: "var(--category-workshops)" },
  meals: { label: "Meals", color: "var(--category-meals)" },
  socials: { label: "Socials", color: "var(--category-socials)" },
} as const;

type Category = keyof typeof CATEGORIES;

interface ScheduleEvent {
  time: string;
  title: string;
  description: string;
  category: Category;
}

interface Day {
  name: string;
  date: string;
  events: ScheduleEvent[];
}

/* TBD: replace with the real schedule */
const DAYS: Day[] = [
  {
    name: "Pre-Game Day One",
    date: "Wednesday, April 7th",
    events: [
      {
        time: "X:00 PM - X:00 PM",
        title: "Event Happens",
        description: "thingy thing thing",
        category: "workshops",
      },
    ],
  },
  {
    name: "Day One",
    date: "Saturday, April 10th",
    events: [
      {
        time: "X:00 PM - X:00 PM",
        title: "Event Happens",
        description: "Short description of what it is. Maybe a couple lines.",
        category: "required",
      },
      {
        time: "X:00 PM - X:00 PM",
        title: "Event Happens",
        description: "Short description of what it is. Maybe a couple lines.",
        category: "workshops",
      },
      {
        time: "X:00 PM - X:00 PM",
        title: "Event Happens",
        description: "Short description of what it is. Maybe a couple lines.",
        category: "meals",
      },
    ],
  },
  {
    name: "Day Two",
    date: "Sunday, April 11th",
    events: [
      {
        time: "X:00 PM - X:00 PM",
        title: "Event Happens",
        description: "Short description of what it is. Maybe a couple lines.",
        category: "socials",
      },
      {
        time: "X:00 PM - X:00 PM",
        title: "Event Happens",
        description: "Short description of what it is. Maybe a couple lines.",
        category: "required",
      },
    ],
  },
];

const ALL = Object.keys(CATEGORIES) as Category[];

export default function Schedule() {
  const [selected, setSelected] = useState<Set<Category>>(new Set());

  function toggle(c: Category) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(c)) next.delete(c);
      else next.add(c);
      return next;
    });
  }

  const showAll = selected.size === 0;

  return (
    <>
      <div className="echo-schedule">
        
        <header>
          <h2 className="echo-schedule-title">Schedule</h2>
        </header>

        <div className="echo-filters">
          {ALL.map((c) => {
            const { label, color } = CATEGORIES[c];
            const on = selected.has(c);
            return (
              <button
                key={c}
                type="button"
                aria-pressed={on}
                className={on ? "on" : ""}
                style={{ "--cat": color } as React.CSSProperties}
                onClick={() => toggle(c)}
              >
                {label}
              </button>
            );
          })}
        </div>

        {DAYS.map((day) => {
          const events = day.events.filter(
            (e) => showAll || selected.has(e.category),
          );
          if (events.length === 0) return null;
          return (
            <section key={day.name} className="echo-day">
              <h3>{day.name}</h3>
              <p className="date">{day.date}</p>
              <ul>
                {events.map((e, i) => (
                  <li
                    key={`${e.title}-${i}`}
                    style={
                      { "--cat": CATEGORIES[e.category].color } as React.CSSProperties
                    }
                  >
                    <span className="swatch" aria-label={CATEGORIES[e.category].label} />
                    <span className="time">{e.time}</span>
                    <div>
                      <strong>{e.title}</strong>
                      <p>{e.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <style jsx global>{`
        .echo-schedule {
          max-width: 800px;
          margin: 0 auto;
          padding: 100px 20px;
          color: #fff;
        }

        .echo-schedule header {
          margin-bottom: 20px;
          display: flex;
          justify-content: center;
          width: 100%;
        }
        
        .echo-schedule-title {
          font-family: var(--font-craze);
          font-weight: 700;
          font-size: 3.5rem;
          color: var(--foreground);
          -webkit-text-stroke: 0.5px var(--color-black);
          text-shadow: 6px 6px 0 var(--accent);
          letter-spacing: -0.05em;
          margin: 5px 0;
          text-align: center;
        }

        .echo-filters {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 36px;
        }

        .echo-filters button {
          padding: 6px 16px;
          border: 3px solid var(--cat, #fff);
          -webkit-text-stroke: 0.01rem var(--color-black);
          background: transparent;
          color: #fff;
          cursor: pointer;
          font-family: var(--font-craze);
          font-weight: 700;
          font-size: 0.85rem;
          text-transform: uppercase;
          transition: background 150ms;
        }

        .echo-filters button.on,
        .echo-filters button:hover {
          background: var(--cat, #fff);
        }

        .echo-filters button.utility {
          margin-left: auto;
        }

        .echo-day h3 {
          margin: 0;
          font-size: 1.8rem;
          text-transform: uppercase;
        }

        .echo-day .date {
          margin: 0 0 18px;
          opacity: 0.7;
        }

        .echo-day ul {
          list-style: none;
          margin: 0 0 40px;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .echo-day li {
          display: grid;
          grid-template-columns: 28px 150px 1fr;
          gap: 16px;
          align-items: start;
        }

        .echo-day .swatch {
          width: 28px;
          height: 28px;
          background: var(--cat);
          clip-path: polygon(5px 0, 100% 0, calc(100% - 5px) 100%, 0 100%);
        }

        .echo-day .time {
          font-weight: 700;
        }

        .echo-day strong {
          display: block;
        }

        .echo-day li p {
          margin: 2px 0 0;
          font-size: 0.9rem;
          opacity: 0.75;
        }

        @media only screen and (max-width: 990px) {
          .echo-schedule {
            padding: 60px 16px;
          }

          .echo-day li {
            grid-template-columns: 24px 1fr;
          }

          .echo-day .time {
            grid-column: 2;
          }

          .echo-day li > div {
            grid-column: 2;
          }
        }
      `}</style>
    </>
  );
}