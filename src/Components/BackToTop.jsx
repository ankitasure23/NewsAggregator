import { useState, useEffect } from "react";
import React from "react";
import "../App.css"; 
import ArrowUpIcon  from "../assets/backToTop.svg";

export default function BackToTop() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 200) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <button
            onClick={scrollToTop}
            className={`fixed bottom-4 right-4 p-2 rounded-full bg-amber-500 text-white shadow-lg transition-opacity duration-300 ${
                isVisible ? "opacity-100" : "opacity-0"
            }`}>
            <img src={ArrowUpIcon} alt="Back to Top" className="w-6 h-6"/>
        </button>
    );
}
