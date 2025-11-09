import { default as google } from "../assets/partners/google.svg";
import { default as firebase } from "../assets/partners/firebase.svg";
import { default as openai } from "../assets/partners/openai.svg";
import { default as replit } from "../assets/partners/replit.svg";

const partnerLogos = [
    {
        title: "Google Cloud",
        icon: google,
    },
    {
        title: "Firebase",
        icon: firebase,
    },
    {
        title: "OpenAI",
        icon: openai,
    },
    {
        title: "Replit",
        icon: replit,
    },
];

const PartnerLogos = () => {
    return (
        <div className="hidden relative z-10 mt-20 lg:block">
            <h5 className="tagline mb-6 text-center text-white/50">Helping innovators build faster</h5>
            <ul className="flex">
                {partnerLogos.map((logo, i) => (
                    <li key={i} className="flex items-center justify-center flex-1 h-[8.5rem]">
                        <img src={logo.icon} width={134} height={28} alt={logo.title} />
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default PartnerLogos;
