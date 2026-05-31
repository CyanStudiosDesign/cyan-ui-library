"use client";
import React, { useState } from "react";
export default function X() {
  const [content, setContent] = useState({
    title: "Overview",
    desc: "View your key metrics and recent project activity. Track progress across all your active projects",
    info: "You have 12 active projects and 3 pending tasks.",
  });
  return (
    <>
      <div className="w-full h-screen bg-zinc-900 flex flex-col gap-2 justify-center items-left pl-30">
        <div className="w-80 rounded-xl border-1 border-zinc-700 h-8 bg-zinc-800 flex flex-row justify-between items-center px-3 text-sm">
          <div
            className=" text-zinc-500 hover:text-zinc-300 text-bold"
            onClick={() =>
              setContent({
                title: "Overview",
                desc: "View your key metrics and recent project activity. Track progress across all your active projects",
                info: "You have 12 active projects and 3 pending tasks.",
              })
            }
          >
            Overview
          </div>
          <div
            className=" text-zinc-500  hover:text-zinc-300  text-bold"
            onClick={() =>
              setContent({
                title: "Analytics",
                desc: "Track performance and user engagement metrics. Monitor trends and identify growth opportunities.",
                info: "Page views are up 25% compared to last month.",
              })
            }
          >
            Analytics
          </div>

          <div
            className=" text-zinc-500  hover:text-zinc-300  text-bold"
            onClick={() =>
              setContent({
                title: "Reports",
                desc: "Generate and download your detailed reports. Export data in multiple formats for analysis.",
                info: "You have 5 reports ready and available to export. ",
              })
            }
          >
            Reports
          </div>

          <div
            className=" text-zinc-500  hover:text-zinc-300  text-bold"
            onClick={() =>
              setContent({
                title: "Settings",
                desc: "Manage your account preferences and options. Customize your experience to fit your needs.",
                info: "Configure notifications, security, and themes.",
              })
            }
          >
            Settings
          </div>
        </div>
        <div className="w-100 rounded-2xl border-1 border-zinc-700 h-30 bg-zinc-800 flex flex-col gap-2 justify-center items-start p-3 ">
          <h1 className=" text-md text-zinc-200  text-bold">{content.title}</h1>
          <div className=" text-xs text-zinc-500  text-bold">
            {content.desc}
          </div>
          <div className=" text-xs text-zinc-500  text-bold">
            {content.info}
          </div>
        </div>
      </div>
    </>
  );
}
