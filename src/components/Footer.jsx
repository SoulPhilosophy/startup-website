import React from "react";
import Section from "./Section";
import { default as discordBlack } from "../assets/socials/discord.svg";
import { default as linkedin } from "../assets/socials/linkedin.svg";
import { default as github } from "../assets/socials/github.svg";
import { default as youtube } from "../assets/socials/youtube.svg";
import { default as twitter } from "../assets/socials/twitter.svg";

const socials = [
    {
        title: "LinkedIn",
        iconUrl: linkedin,
        url: "#",
    },
    {
        title: "X (Twitter)",
        iconUrl: twitter,
        url: "#",
    },
    {
        title: "GitHub",
        iconUrl: github,
        url: "#",
    },
    {
        title: "YouTube",
        iconUrl: youtube,
        url: "#",
    },
    {
        title: "Discord",
        iconUrl: discordBlack,
        url: "#",
    },
];

const Footer = () => {
    return (
        <Section crosses className="!px-0 !py-10">
            <div className="container flex sm:justify-between justify-center items-center gap-10 max-sm:flex-col">
                <p className="caption text-n-4 lg:block">© 2025 Micro AI Labs, Inc. All rights reserved.</p>

                <div className="flex gap-5 flex-wrap">
                    <a href="/privacy" className="caption text-n-4">Privacy</a>
                    <a href="/terms" className="caption text-n-4">Terms</a>
                    <a href="/security" className="caption text-n-4">Security</a>
                </div>
                <ul className="flex gap-5 flex-wrap">
                    {socials.map((item, i) => (
                        <a key={i} href={item.url} target="_blank" className="flex items-center justify-center w-10 h-10 bg-[#15131D] rounded-full transition-colors hover:bg-n-6">
                            <img src={item.iconUrl} width={16} height={16} alt={item.title} />
                        </a>
                    ))}
                </ul>
            </div>
        </Section>
    );
};

export default Footer;
