"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const MOCKUPS = [
  {
    src: "/mockup_app/main.png",
    alt: "Tampilan Raiho - editor catatan dengan grup, daftar note, dan toolbar Board, Perbaiki, Generate",
    caption: "Editor & daftar note",
  },
  {
    src: "/mockup_app/example_2.png",
    alt: "Tampilan Raiho - dashboard dengan grup dan note baru dibuka",
    caption: "Dashboard & grup",
  },
  {
    src: "/mockup_app/kanban.png",
    alt: "Tampilan Raiho - board Kanban dengan kolom Backlog, In Progress, Review, Done",
    caption: "Board Kanban",
  },
];

export default function MockupGallery() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      {MOCKUPS.map((item, index) => (
        <motion.figure
          key={item.src}
          className="group"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: index * 0.08 }}
        >
          <div className="relative rounded-2xl overflow-hidden border border-card-border bg-slate-100 dark:bg-slate-800/50 shadow-md hover:shadow-lg transition-shadow">
            <div className="aspect-video w-full relative">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                className="object-contain object-center"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
          </div>
          {item.caption && (
            <figcaption className="mt-3 text-center text-sm font-medium text-muted-foreground">
              {item.caption}
            </figcaption>
          )}
        </motion.figure>
      ))}
    </div>
  );
}
