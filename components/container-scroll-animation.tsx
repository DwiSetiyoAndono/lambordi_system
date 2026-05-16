"use client";
import React, { useRef } from "react";
import { useScroll, useTransform, motion, MotionValue } from "framer-motion";
import { cn } from "@/lib/utils";
import { useDarkMode } from "@/contexts/dark-mode-context";

export const ContainerScroll = ({
  titleComponent,
  children,
}: {
  titleComponent: string | React.ReactNode;
  children: React.ReactNode;
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { isDarkMode } = useDarkMode();

  const { scrollYProgress } = useScroll({ target: containerRef });

  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const scaleDimensions = () => (isMobile ? [0.7, 0.9] : [1.05, 1]);

  const rotate = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], scaleDimensions());
  const translate = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const bgGradient = isDarkMode
    ? "bg-[radial-gradient(ellipse_80%_60%_at_50%_30%,#1e1b4b_0%,#0f0a1e_50%,#050308_100%)]"
    : "bg-[radial-gradient(ellipse_80%_60%_at_50%_30%,#ede9fe_0%,#f5f3ff_50%,#faf9ff_100%)]";

  const gridColor = isDarkMode ? "#ffffff08" : "#6366f115";

  return (
    <div
      className="h-[60rem] md:h-[80rem] flex items-center justify-center relative p-2 md:p-20 overflow-hidden"
      ref={containerRef}
    >
      {/* Main Background */}
      <div className={`absolute inset-0 ${bgGradient}`} />

      {/* Grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to_right,${gridColor}_1px,transparent_1px),linear-gradient(to_bottom,${gridColor}_1px,transparent_1px)`,
          backgroundSize: "70px 70px",
        }}
      />

      {/* Light Mode Animation - Soft & Professional */}
      {!isDarkMode && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(4)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl"
              animate={{
                x: [0, 80, -60, 0],
                y: [0, -70, 50, 0],
                scale: [1, 1.1, 0.95, 1],
              }}
              transition={{
                duration: 35 + i * 5,
                repeat: Infinity,
                delay: i * 8,
              }}
              style={{
                left: `${15 + i * 22}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
            />
          ))}
        </div>
      )}

      {/* Dark Mode Scan Line */}
      {isDarkMode && (
        <motion.div
          className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(99,102,241,0.08)_50%)] bg-[size:100%_120px] pointer-events-none"
          animate={{ backgroundPosition: ["0% 0%", "0% -200%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        />
      )}

      <div
        className="py-10 md:py-40 w-full relative"
        style={{ perspective: "1000px" }}
      >
        <Header translate={translate} titleComponent={titleComponent} />

        <Card rotate={rotate} scale={scale} isDarkMode={isDarkMode}>
          {children}
        </Card>
      </div>
    </div>
  );
};

export const Header = ({ translate, titleComponent }: any) => (
  <motion.div
    style={{ translateY: translate }}
    className="max-w-5xl mx-auto text-center relative z-10"
  >
    {titleComponent}
  </motion.div>
);

export const Card = ({
  rotate,
  scale,
  children,
  isDarkMode,
}: {
  rotate: MotionValue<number>;
  scale: MotionValue<number>;
  children: React.ReactNode;
  isDarkMode: boolean;
}) => {
  return (
    <motion.div
      style={{
        rotateX: rotate,
        scale,
        boxShadow: isDarkMode
          ? "0 0 #0000004d, 0 9px 20px #0000004a, 0 37px 37px #00000042, 0 84px 50px #00000026, 0 149px 60px #0000000a"
          : "0 25px 60px -15px rgb(99 102 241 / 0.15)",
      }}
      className={cn(
        "max-w-5xl -mt-12 mx-auto h-[30rem] md:h-[40rem] w-full rounded-[30px] border relative overflow-hidden",
        isDarkMode
          ? "border-indigo-500/30 bg-[#0f0a1e]"
          : "border-indigo-200/70 bg-white",
      )}
    >
      {/* Video Container dengan Border yang Jelas */}
      <div className="relative h-full w-full p-3 md:p-4">
        <div
          className={cn(
            "relative h-full w-full overflow-hidden rounded-2xl",
            isDarkMode
              ? "ring-1 ring-inset ring-indigo-400/20"
              : "ring-1 ring-inset ring-indigo-200/60",
          )}
        >
          {children}

          {/* Extra inner glow for light mode */}
          {!isDarkMode && (
            <div className="absolute inset-0 border border-indigo-300/30 rounded-2xl pointer-events-none" />
          )}
        </div>
      </div>
    </motion.div>
  );
};
