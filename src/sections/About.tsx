import { useTheme } from '../hooks/useTheme';

export function About() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section
      id="about"
      className={`py-16 ${isDark ? 'bg-[#0d0d12]' : 'bg-[#faf9f7]'}`}
    >
      <div className="page-container px-4">
        <p
          className={`text-xs tracking-widest mb-6 ${isDark ? 'text-white/30' : 'text-[#bbb]'}`}
        >
          About
        </p>
        <div
          className={`max-w-2xl space-y-4 text-sm leading-relaxed ${isDark ? 'text-white/55' : 'text-[#555]'}`}
        >
          <p>
            I build products by connecting business needs, user problems, and
            technical realities.
          </p>
          <p>
            My background spans Computer Science, Business Analysis, and Product
            Management, giving me experience across the technical, business, and
            user sides of product development. I've spent much of my career
            understanding the same problem from different perspectives and using
            those insights to drive better product decisions.
          </p>
          <p>
            As a Business Analyst, I learned how organizations operate, where
            processes break down, and how to translate stakeholder needs into
            solutions teams can act on. Product Management expanded that
            perspective by placing users at the centre of decision-making,
            helping me focus on solving real problems, prioritizing effectively,
            and guiding products from discovery to delivery.
          </p>
          <p>
            With a foundation in Computer Science, I also enjoy understanding
            how products work beneath the surface and the systems behind the
            products we build. It enables me to engage deeply with technical
            teams, understand engineering trade-offs, and think beyond
            requirements to the systems that power great products. As I continue
            building across both frontend and backend technologies, I'm
            strengthening my ability to bridge product strategy and technical
            execution.
          </p>
          <p>
            I enjoy working where user needs, business goals, and technology
            intersect. Whether I'm defining requirements, improving workflows,
            or helping bring a new product to market, I'm motivated by creating
            solutions that are useful, scalable, and aligned with the people
            they're built for.
          </p>
          <p>
            Outside of work, you'll usually find me reading, exploring new
            technologies, or deep in a BTS discography.
          </p>
        </div>
      </div>
    </section>
  );
}
