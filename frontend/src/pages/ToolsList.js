import React from "react";
import {
  Users,
  LineChart,
  Search,
  UserCheck,
  MessageSquare,
  Bot,
  Send,
  Grid,
  Calendar,
  Hash,
  Rocket,
} from "lucide-react";

export default function ToolsList() {
  const groups = [
    {
      title: "AUDIENCE",
      description: "Attract users to build a loyal community",
      color: "text-blue-600",
      bgIcon: "/audiance_target.png",
      tools: [
        { icon: <Users size={18} />, label: "Smart targeting" },
        { icon: <LineChart size={18} />, label: "Growth Analytics" },
        { icon: <Search size={18} />, label: "Influencer search" },
        { icon: <UserCheck size={18} />, label: "Profile Analyzer" },
      ],
    },
    // {
    //   title: "CLIENTS",
    //   description: "Interact automatically & manage customers",
    //   color: "text-blue-600",
    //   bgIcon: "/DM_chat.png",
    //   tools: [
    //     { icon: <MessageSquare size={18} />, label: "Advanced Direct Messenger" },
    //     { icon: <Bot size={18} />, label: "Chatbot with auto-replies" },
    //     { icon: <Send size={18} />, label: "Target bulk DMs" },
    //     { icon: <Grid size={18} />, label: "CRM features" },
    //   ],
    // },
    {
      title: "CONTENT",
      description: "Post regularly & boost reach via hashtags",
      color: "text-blue-600",
      bgIcon: "/hashtag.png",
      tools: [
        { icon: <Calendar size={18} />, label: "Scheduled posting" },
        { icon: <Hash size={18} />, label: "AI Hashtag Generator" },
        { icon: <Rocket size={18} />, label: "Hashtags Trends" },
      ],
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-10 px-4 md:px-10 bg-white">
      {groups.map((group, i) => (
        <div
          key={i}
          className="bg-[#f9f9f9] rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-8 relative overflow-hidden"
        >
          <div className="flex items-center gap-2 mb-4">
            <span className={`font-semibold tracking-wide ${group.color}`}>
              {group.title}
            </span>
          </div>

          <h3 className="text-[26px] leading-[34px] font-bold mb-[18px] text-black font-[Montserrat,Roboto,system-ui,sans-serif]">
            {group.description}
          </h3>

          <ul className="space-y-4">
            {group.tools.map((tool, idx) => (
              <li key={idx} className="flex items-center gap-3 text-gray-700">
                <span className="text-gray-600">{tool.icon}</span>
                <span>{tool.label}</span>
              </li>
            ))}
          </ul>

          {/* Decorative image or icon */}
          {group.bgIcon.endsWith(".png") ? (
            <img
              src={group.bgIcon}
              alt={group.title}
              className="absolute right-0 bottom-4 w-[10rem] h-[14rem] select-none pointer-events-none"
            />
          ) : (
            <div className="absolute right-6 bottom-6 text-4xl select-none">
              {group.bgIcon}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
