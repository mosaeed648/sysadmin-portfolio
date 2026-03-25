"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { skillTabs } from "@/data/content";
import { cn } from "@/lib/utils";

export function Skills() {
  const [activeTab, setActiveTab] = useState(skillTabs[0]?.key ?? "core");

  return (
    <section id="skills" className="relative overflow-hidden bg-[var(--skills-bg)] py-20">
      <div className="pointer-events-none absolute -top-28 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[var(--primary)]/12 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-10 h-56 w-56 rounded-full bg-[var(--primary)]/10 blur-3xl" />
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeading eyebrow="WHAT I WORK WITH" heading="My Technical Stack" centered />

        <div className="mt-10 flex justify-center">
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full max-w-5xl items-center rounded-2xl border border-[var(--color-border-soft)] bg-[var(--skills-panel)] px-4 py-6 shadow-[0_14px_40px_rgba(12,68,124,0.12)] md:px-6"
          >
            <TabsList className="w-full max-w-2xl">
              {skillTabs.map((tab) => (
                <TabsTrigger key={tab.key} value={tab.key}>
                  {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {skillTabs.map((tab) => (
              <TabsContent key={tab.key} value={tab.key} className="mt-2 w-full">
                <AnimatePresence mode="wait">
                  {activeTab === tab.key && (
                    <motion.section
                      key={tab.key}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      <motion.div
                        initial="hidden"
                        animate="show"
                        variants={{
                          hidden: {},
                          show: { transition: { delayChildren: 0.04, staggerChildren: 0.04 } },
                        }}
                        className="flex flex-wrap gap-3"
                      >
                        {tab.items.map((item, index) => (
                          <motion.div
                            key={item}
                            variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                            whileHover={{ y: -2 }}
                            className={cn(
                              "inline-flex items-center rounded-full border border-[var(--color-border-soft)] px-4 py-2 text-sm",
                              "bg-[var(--color-surface)] text-[var(--text-dark)]",
                              index % 3 === 0 && "bg-[var(--color-surface-muted)]"
                            )}
                          >
                            <span className="mr-2 h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />
                            {item}
                          </motion.div>
                        ))}
                      </motion.div>
                    </motion.section>
                  )}
                </AnimatePresence>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
}
