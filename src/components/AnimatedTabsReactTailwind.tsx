import { useState, useRef, useEffect, type RefObject, type JSX } from "react";
import { motion } from "framer-motion";

/** Represents a single tab’s structure */
interface TabData {
  title: string;
  description: string;
}

/** Stores indicator’s dynamic position and size */
interface IndicatorProps {
  left: number;
  width: number;
}

/** Main animated tabs component */
export default function AnimatedTabsReactTailwind(): JSX.Element {
  const tabsData: TabData[] = [
    {
      title: "Overview",
      description:
        "Build beautiful, interactive tab transitions with React + TailwindCSS + Framer Motion. This design adds smooth movement and focus to your interface.",
    },
    {
      title: "Details",
      description:
        "The highlight follows the active tab dynamically using its width and position. Resize events are tracked to ensure perfect alignment.",
    },
    {
      title: "Examples",
      description:
        "Try adding icons, gradients, or nested animations — this structure supports any motion design style.",
    },
  ];

  const [activeTab, setActiveTab] = useState<number>(0);
  const [indicatorProps, setIndicatorProps] = useState<IndicatorProps>({
    left: 0,
    width: 0,
  });
  const containerRef: RefObject<HTMLDivElement | null> =
    useRef<HTMLDivElement>(null);

  /** Updates the indicator position and width based on the selected tab */
  const updateIndicator = (index: number): void => {
    const container = containerRef.current;
    if (!container) return;

    const activeButton = container.querySelector<HTMLButtonElement>(
      `button[data-tab="${index}"]`
    );

    if (activeButton) {
      const { offsetLeft, offsetWidth } = activeButton;
      setIndicatorProps({ left: offsetLeft, width: offsetWidth });
    }
  };

  /** Update indicator whenever the active tab changes */
  useEffect(() => {
    updateIndicator(activeTab);
  }, [activeTab]);

  /** Recalculate indicator on window resize for proper alignment */
  useEffect(() => {
    const handleResize = (): void => updateIndicator(activeTab);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [activeTab]);

  const activeContent: TabData = tabsData[activeTab];

  return (
    <div className="flex flex-col items-center justify-center text-slate-800 min-h-[80vh]">
      <div className="w-full max-w-2xl mx-auto p-6">
        {/* Tabs Header */}
        <div className="relative flex justify-center mb-8" role="tablist">
          <div
            ref={containerRef}
            className="relative inline-flex flex-wrap justify-center bg-slate-800 shadow-xl rounded-xl p-1.5"
          >
            {/* Animated indicator */}
            <motion.div
              className="absolute top-1.5 bottom-1.5 bg-indigo-500 rounded-lg"
              animate={{
                left: indicatorProps.left,
                width: indicatorProps.width,
              }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />

            {/* Tab Buttons */}
            {tabsData.map((tab, index) => (
              <button
                key={tab.title}
                data-tab={index}
                onClick={() => setActiveTab(index)}
                className={`relative z-10 text-sm font-semibold h-9 px-4 rounded-lg whitespace-nowrap transition-colors duration-200 ease-in-out cursor-pointer ${
                  activeTab === index
                    ? "text-white"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {tab.title}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="mt-4 bg-white/80 backdrop-blur-sm border border-slate-100 rounded-2xl shadow-inner p-6 min-h-[150px]">
          <motion.div
            key={activeContent.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-lg font-semibold mb-2">
              {activeContent.title}
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {activeContent.description}
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
