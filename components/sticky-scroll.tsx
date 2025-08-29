"use client";

import { useEffect, useState, useRef } from "react";
import IPhoneOutline from "./iphone-outline";

type Section = {
  id: string;
  title: string;
  content: string;
  color: string
};

const sections: Section[] = [
  {
    id: "feat-1",
    title: "Feature-1",
    content: "Welcome to the docs. This is the introduction.",
    color: '#fecaca'
  },
  {
    id: "feat-2",
    title: "Feature-2",
    content: "Follow these steps to set up your project correctly.",
     color: '#bfdbfe'
  },
  {
    id: "feat-3",
    title: "Feature-3",
    content: "Here’s how you can use the features effectively.",
    color: '#fde68a'
  },
  {
    id: "feat-4",
    title: "Feature-4",
    content: "These are some frequently asked questions.",
    color: '#bbf7d0'
  },
];

export function DocsLayout() {
  const [activeId, setActiveId] = useState<string>("intro");
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const handleObserver = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
        }
      });
    };

    observer.current = new IntersectionObserver(handleObserver, {
      root: null,
      rootMargin: "0px 0px -50% 0px",
      threshold: 0.5,
    });

    const elements = document.querySelectorAll("section[data-marker]");
    elements.forEach((el) => observer.current?.observe(el));

    return () => {
      elements.forEach((el) => observer.current?.unobserve(el));
    };
  }, []);


  return (
    <div className="relative flex items-center justify-around gap-20">

      {/* Main Content Area */}
      <div className=" relative">
        {sections.map((sec) => (
          <section
            key={sec.id}
            id={sec.id}
            data-marker
            className="h-[100vh] flex items-center"
          >
            <div
              className={`transition-opacity duration-300 flex gap-20 items-center ${
                activeId === sec.id ? "opacity-100" : "opacity-0 pointer-events-none absolute"
              }`}
            >
              <div>
                <h2 className="text-2xl font-bold mb-4">{sec.title}</h2>
                <p className="text-gray-700">{sec.content}</p>
              </div>
              <IPhoneOutline fill={sec.color}/>
            </div>
          </section>
        ))}
      </div>

      {/* Sidebar */}
      <aside className="w-48 sticky top-100 self-start">
        <ul className="space-y-2">
          <p className="text-2xl tracking-tighter pb-10">Feature Section</p>
          {sections.map((sec) => (
            <li
              key={sec.id}
              className={`cursor-pointer p-4 scroll-auto ${
                activeId === sec.id ? "text-neutral-900 border-l-2 border-blue-600 font-semibold" : "text-neutral-400"
              }`}
            >
              {sec.title}
            </li>
          ))}
        </ul>
      </aside>

    </div>
  );
}

