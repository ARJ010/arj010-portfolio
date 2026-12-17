import {
  Code2,
  Lightbulb,
  Rocket,
  Cpu,
} from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "AI & Computer Vision",
    description:
      "Developing intelligent systems using computer vision, deep learning, edge AI, and multimodal machine learning for real-world applications.",
  },

  {
    icon: Rocket,
    title: "Full-Stack Engineering",
    description:
      "Building scalable AI-powered web applications using Django, React, modern databases, APIs, and production-ready software practices.",
  },

  {
    icon: Lightbulb,
    title: "Research & Innovation",
    description:
      "Conducting research in cultural computing, human pose estimation, gesture recognition, and intelligent systems at IIIT Kottayam's CLC Lab.",
  },

  {
    icon: Cpu,
    title: "Impact-Driven Solutions",
    description:
      "Transforming research into deployable solutions that solve practical challenges in healthcare, culture, education, and industry.",
  },
];

export const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-16 sm:py-24 lg:py-32"
    >
      {/* Subtle Pattern Texture */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,58,58,0.9)_1px,transparent_1px)] bg-size-[26px_26px] opacity-[0.1]" />

      <div className="relative z-10 container mx-auto px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2 xl:gap-14">
          {/* Left Column */}
          <div className="space-y-7 lg:pr-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>
            <h2 className="animate-fade-in animation-delay-100 text-secondary-foreground max-w-[720px] text-3xl sm:text-4xl md:text-[3.7rem] leading-[1.08] font-bold">
              Engineering intelligent systems,
              <span className="font-serif font-normal text-slate-700 italic">
                {" "}
                driven by research and real-world impact.
              </span>
            </h2>
            
            <div className="text-muted-foreground animate-fade-in animation-delay-200 max-w-[680px] space-y-5 text-[1.02rem] leading-8">
              <p>
                I'm a Junior Research Fellow at IIIT Kottayam's
                Culture–Language–Life Computing (CLC) Lab and an
                Integrated M.Sc. Computer Science (AI/ML) graduate with
                First Class with Distinction. As a UGC-NET qualified
                researcher, I build AI systems that bridge academic
                research and real-world deployment.
              </p>
            
              <p>
                My interests span computer vision, deep learning,
                intelligent systems, edge AI, and full-stack software
                engineering. I enjoy designing scalable solutions that
                combine robust research with practical implementation.
              </p>
            
              <p>
                My work ranges from biosignal-based gesture recognition
                and cultural computing to AI-powered web applications,
                with a focus on creating technology that is efficient,
                interpretable, and impactful.
              </p>
            </div>
            
            <div className="glass border-primary/5 animate-fade-in animation-delay-300 rounded-4xl border p-6">
              <p className="text-base leading-8 font-medium text-slate-700 italic md:text-lg">
                "The best AI doesn't just demonstrate intelligence—it
                transforms research into technology that makes a
                meaningful difference."
              </p>
            </div>
          </div>

          {/* Right Column - Highlights */}
          <div className="grid gap-6 sm:grid-cols-2">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass animate-fade-in rounded-2xl p-5"
                style={{
                  animationDelay: `${(idx + 1) * 100}ms`,
                }}
              >
                <div className="bg-primary/10 hover:bg-primary/20 mb-4 flex h-12 w-12 items-center justify-center rounded-xl transition-colors duration-300">
                  <item.icon className="text-primary h-6 w-6" />
                </div>

                <h3 className="mb-2 text-base font-semibold">
                  {item.title}
                </h3>

                <p className="text-muted-foreground text-sm">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
