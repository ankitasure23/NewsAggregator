import React from "react";
import World from "../assets/world.svg";
import Buisness from "../assets/business.svg";
import Entertainment from "../assets/entertainment.svg";
import Sports from "../assets/sports.svg";
import Health from "../assets/health.svg";

const categories = [
    {
        id: 1,
        icon: World,
        title: "World News",
        description: "Stay updated with the latest global events and stories.",
    },
    {
        id: 2,
        icon: Buisness,
        title: "Business",
        description: "Market trends, economic insights & corporate news",
  },
    {
        id: 3,
        icon: Buisness,
        title: "Entertainment",
        description: "Movies, music, celebrities & pop culture",
  },
  {
      id: 4,
      icon: Sports,
        title: "Sports",
        description: "Scores, tournaments & athletic excellence",
    },
    {
        id: 5,
        icon: Health,
    title: "Health",
    description: "Wellness, medicine & public health",
    },
];

export { categories };