import { useState, useEffect } from 'react';
import { useTheme } from '../hooks/useTheme';
import { useCountUp } from '../hooks/useCountUp';

const titles = [
  'Technical Product Manager',
  'Business Analyst',
  'Software Engineer',
];

const heroStars = Array.from({ length: 70 }, (_, i) => ({
  id: i,
  width: ((i * 7) % 2) + 1,
  height: ((i * 13) % 2) + 1,
  left: (i * 37) % 100,
  top: (i * 53) % 100,
  opacity: ((i * 17) % 4) * 0.08 + 0.1,
}));

export function Hero() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [titleIndex, setTitleIndex] = useState(0);
  const [titleVisible, setTitleVisible] = useState(true);

  const years = useCountUp(3, 1000, true);
  const awards = useCountUp(12, 1000, true);
  const tickets = useCountUp(60, 1000, true);
  const caseStudies = useCountUp(10, 1000, true);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleVisible(false);
      setTimeout(() => {
        setTitleIndex((prev) => (prev + 1) % titles.length);
        setTitleVisible(true);
      }, 200);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className={`pt-24 pb-16 relative overflow-hidden ${isDark ? 'bg-[#0d0d12]' : 'bg-[#faf9f7]'}`}
    >
      {isDark && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {heroStars.map((star) => (
            <div
              key={star.id}
              className="absolute rounded-full bg-white"
              style={{
                width: star.width + 'px',
                height: star.height + 'px',
                left: star.left + '%',
                top: star.top + '%',
                opacity: star.opacity,
              }}
            />
          ))}
        </div>
      )}

      <div className="page-container px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <p
              className={`text-xs tracking-widest mb-3 ${isDark ? 'text-violet-300' : 'text-violet-500'}`}
            >
              Available for opportunities
            </p>
            <h1
              className={`text-5xl font-bold tracking-tight leading-none mb-2 ${isDark ? 'text-white' : 'text-[#1a1a1a]'}`}
            >
              Hi, I'm Kosi.
            </h1>
            <p
              className={`text-base font-medium mb-2 transition-opacity duration-200 ${
                isDark ? 'text-violet-300' : 'text-violet-500'
              } ${titleVisible ? 'opacity-100' : 'opacity-0'}`}
            >
              {titles[titleIndex]}
            </p>
            <p
              className={`text-sm mb-6 leading-relaxed ${isDark ? 'text-white/45' : 'text-[#888]'}`}
            >
              Building at the intersection of product, systems, and engineering.
            </p>

            <div className="flex gap-3 mb-10 flex-wrap">
              <button
                onClick={() =>
                  document
                    .getElementById('work')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="px-5 py-2.5 text-sm font-semibold rounded-md bg-violet-400 text-white cursor-pointer transition-opacity hover:opacity-90"
              >
                View my work
              </button>
              <button
                onClick={() =>
                  window.open(
                    'https://drive.google.com/file/d/1LNvqzO6zoHbcYcEBqM7H6rJUNThRHayT/view?usp=drive_link',
                    '_blank'
                  )
                }
                className={`px-5 py-2.5 text-sm rounded-md border cursor-pointer transition-colors ${
                  isDark
                    ? 'text-white/50 border-white/15 hover:border-white/30'
                    : 'text-[#555] border-[#ccc] hover:border-[#aaa]'
                }`}
              >
                Download resume
              </button>
            </div>

            <div className="flex gap-8 flex-wrap">
              <div>
                <p
                  className={`text-2xl font-bold ${isDark ? 'text-violet-300' : 'text-violet-500'}`}
                >
                  {years}+
                </p>
                <p
                  className={`text-xs mt-0.5 ${isDark ? 'text-white/30' : 'text-[#bbb]'}`}
                >
                  Years experience
                </p>
              </div>
              <div>
                <p
                  className={`text-2xl font-bold ${isDark ? 'text-violet-300' : 'text-violet-500'}`}
                >
                  {awards}
                </p>
                <p
                  className={`text-xs mt-0.5 ${isDark ? 'text-white/30' : 'text-[#bbb]'}`}
                >
                  Awards won
                </p>
              </div>
              <div>
                <p
                  className={`text-2xl font-bold ${isDark ? 'text-violet-300' : 'text-violet-500'}`}
                >
                  {tickets}+
                </p>
                <p
                  className={`text-xs mt-0.5 ${isDark ? 'text-white/30' : 'text-[#bbb]'}`}
                >
                  Tickets authored
                </p>
              </div>
              <div>
                <p
                  className={`text-2xl font-bold ${isDark ? 'text-violet-300' : 'text-violet-500'}`}
                >
                  {caseStudies}
                </p>
                <p
                  className={`text-xs mt-0.5 ${isDark ? 'text-white/30' : 'text-[#bbb]'}`}
                >
                  Case studies
                </p>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center justify-center">
            {isDark ? (
              <svg
                viewBox="0 0 220 200"
                width="200"
                height="180"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="110" cy="100" r="4" fill="#c4b5fd" opacity="0.9" />
                <circle cx="55" cy="55" r="3" fill="#c4b5fd" opacity="0.6" />
                <circle cx="165" cy="55" r="3" fill="#fda4af" opacity="0.6" />
                <circle cx="35" cy="125" r="3" fill="#c4b5fd" opacity="0.5" />
                <circle cx="185" cy="125" r="3" fill="#fda4af" opacity="0.5" />
                <circle cx="85" cy="165" r="2" fill="#c4b5fd" opacity="0.4" />
                <circle cx="145" cy="165" r="2" fill="#fda4af" opacity="0.4" />
                <circle cx="110" cy="30" r="2" fill="#c4b5fd" opacity="0.3" />
                <line
                  x1="110"
                  y1="100"
                  x2="55"
                  y2="55"
                  stroke="#c4b5fd"
                  strokeWidth="0.5"
                  opacity="0.25"
                />
                <line
                  x1="110"
                  y1="100"
                  x2="165"
                  y2="55"
                  stroke="#fda4af"
                  strokeWidth="0.5"
                  opacity="0.25"
                />
                <line
                  x1="110"
                  y1="100"
                  x2="35"
                  y2="125"
                  stroke="#c4b5fd"
                  strokeWidth="0.5"
                  opacity="0.25"
                />
                <line
                  x1="110"
                  y1="100"
                  x2="185"
                  y2="125"
                  stroke="#fda4af"
                  strokeWidth="0.5"
                  opacity="0.25"
                />
                <line
                  x1="110"
                  y1="100"
                  x2="85"
                  y2="165"
                  stroke="#c4b5fd"
                  strokeWidth="0.5"
                  opacity="0.2"
                />
                <line
                  x1="110"
                  y1="100"
                  x2="145"
                  y2="165"
                  stroke="#fda4af"
                  strokeWidth="0.5"
                  opacity="0.2"
                />
                <line
                  x1="110"
                  y1="100"
                  x2="110"
                  y2="30"
                  stroke="#c4b5fd"
                  strokeWidth="0.5"
                  opacity="0.2"
                />
                <circle
                  cx="110"
                  cy="100"
                  r="18"
                  stroke="#c4b5fd"
                  strokeWidth="0.5"
                  opacity="0.15"
                  fill="none"
                />
                <circle
                  cx="110"
                  cy="100"
                  r="35"
                  stroke="#c4b5fd"
                  strokeWidth="0.3"
                  opacity="0.08"
                  fill="none"
                />
              </svg>
            ) : (
              <svg
                viewBox="0 0 220 200"
                width="200"
                height="180"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="20"
                  y="20"
                  width="80"
                  height="70"
                  rx="4"
                  fill="#fef08a"
                  transform="rotate(-6 60 55)"
                />
                <text
                  x="32"
                  y="50"
                  fontSize="9"
                  fill="#888"
                  fontFamily="monospace"
                >
                  PRD
                </text>
                <text x="32" y="63" fontSize="8" fill="#aaa">
                  User journeys
                </text>
                <text x="32" y="75" fontSize="8" fill="#aaa">
                  Roadmap
                </text>
                <rect
                  x="120"
                  y="10"
                  width="75"
                  height="65"
                  rx="4"
                  fill="#bfdbfe"
                  transform="rotate(5 157 42)"
                />
                <text
                  x="130"
                  y="36"
                  fontSize="9"
                  fill="#888"
                  fontFamily="monospace"
                >
                  Build
                </text>
                <text x="130" y="49" fontSize="8" fill="#aaa">
                  React · TypeScript
                </text>
                <text x="130" y="61" fontSize="8" fill="#aaa">
                  Next.js · Java
                </text>
                <rect
                  x="30"
                  y="110"
                  width="75"
                  height="65"
                  rx="4"
                  fill="#fbcfe8"
                  transform="rotate(3 67 142)"
                />
                <text
                  x="40"
                  y="135"
                  fontSize="9"
                  fill="#888"
                  fontFamily="monospace"
                >
                  BA
                </text>
                <text x="40" y="148" fontSize="8" fill="#aaa">
                  Process map
                </text>
                <text x="40" y="160" fontSize="8" fill="#aaa">
                  BRD · RACI
                </text>
                <rect
                  x="130"
                  y="105"
                  width="72"
                  height="62"
                  rx="4"
                  fill="#e9d5ff"
                  transform="rotate(-4 166 136)"
                />
                <text
                  x="140"
                  y="129"
                  fontSize="9"
                  fill="#888"
                  fontFamily="monospace"
                >
                  Ship
                </text>
                <text x="140" y="142" fontSize="8" fill="#aaa">
                  0→1 products
                </text>
                <text x="140" y="154" fontSize="8" fill="#aaa">
                  Cross-functional
                </text>
              </svg>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
