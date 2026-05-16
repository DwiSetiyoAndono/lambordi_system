"use client";

const stats = [
  {
    label: "Klien Aktif",
    value: "50+",
    color: "#0066FF",
  },
  {
    label: "Tingkat Kepuasan",
    value: "98%",
    color: "#FF6B35",
  },
  {
    label: "Pilar Teknologi",
    value: "5",
    color: "#FF69B4",
  },
  {
    label: "Rata-rata Pertumbuhan Klien",
    value: "3x",
    color: "#9ACD32",
  },
];

// Unique SVG shapes with rounded corners
const shapes = [
  // Shape 1: Rounded parallelogram leaning right
  (color: string) => (
    <svg
      viewBox="0 0 180 100"
      className="w-full h-full"
      preserveAspectRatio="none"
    >
      <path
        d="M 25 10 Q 20 10 18 15 L 5 85 Q 3 92 10 95 L 155 95 Q 162 95 165 88 L 175 15 Q 177 8 170 5 L 25 5 Q 20 5 18 10 Z"
        fill={color}
      />
    </svg>
  ),
  // Shape 2: Rounded blob/organic shape
  (color: string) => (
    <svg
      viewBox="0 0 180 100"
      className="w-full h-full"
      preserveAspectRatio="none"
    >
      <path
        d="M 20 15 Q 10 5 25 5 L 160 8 Q 175 8 175 22 L 172 78 Q 170 95 155 95 L 18 92 Q 5 92 8 78 L 12 25 Q 14 15 20 15 Z"
        fill={color}
      />
    </svg>
  ),
  // Shape 3: Rounded hexagon-ish
  (color: string) => (
    <svg
      viewBox="0 0 180 100"
      className="w-full h-full"
      preserveAspectRatio="none"
    >
      <path
        d="M 30 10 Q 20 5 15 15 L 5 45 Q 2 52 5 60 L 18 88 Q 22 95 35 95 L 145 95 Q 158 95 162 88 L 175 60 Q 178 52 175 45 L 162 15 Q 158 5 145 5 L 35 5 Q 25 5 30 10 Z"
        fill={color}
      />
    </svg>
  ),
  // Shape 4: Rounded ticket/tag shape
  (color: string) => (
    <svg
      viewBox="0 0 180 100"
      className="w-full h-full"
      preserveAspectRatio="none"
    >
      <path
        d="M 15 10 Q 5 10 5 20 L 5 80 Q 5 92 18 92 L 155 95 Q 170 95 175 82 L 175 18 Q 175 5 160 5 L 22 8 Q 15 8 15 15 Z"
        fill={color}
      />
    </svg>
  ),
];

function StatItem({ stat, index }: { stat: (typeof stats)[0]; index: number }) {
  return (
    <div className="flex flex-col items-center gap-3 shrink-0">
      {/* Unique shaped colored container with number */}
      <div className="relative w-[140px] h-[80px] md:w-[200px] md:h-[110px] transition-transform hover:scale-105">
        {/* SVG Shape Background */}
        <div className="absolute inset-0">{shapes[index](stat.color)}</div>
        {/* Number overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl md:text-4xl lg:text-5xl font-bold text-white">
            {stat.value}
          </span>
        </div>
      </div>
      {/* Label below */}
      <p className="text-xs md:text-base font-semibold text-foreground uppercase tracking-wide text-center whitespace-nowrap">
        {stat.label}
      </p>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="-mt-20 pb-20 px-0 md:px-10 lg:px-16 bg-background relative z-10">
      <div className="mx-auto max-w-7xl">
        {/* Mobile: Marquee scrolling */}
        <div className="md:hidden overflow-hidden">
          <div className="flex animate-marquee gap-8">
            {/* First set */}
            {stats.map((stat, index) => (
              <StatItem key={`first-${index}`} stat={stat} index={index} />
            ))}
            {stats.map((stat, index) => (
              <StatItem key={`second-${index}`} stat={stat} index={index} />
            ))}
          </div>
        </div>

        {/* Desktop: Static grid */}
        <div className="hidden md:grid grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <StatItem key={index} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
