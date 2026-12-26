// app/content.ts

export const PORTFOLIO_DATA = {
    name: "Abubakar Shamsudeen",
    bio: "Mechatronics Engineer & Web3 Ambassador. Bridging robotics and decentralized tech through code and content.",
    socials: {
        twitter: "https://x.com/Isahbless79",
        linkedin: "https://www.linkedin.com/in/shamsudeen-abubakar-8041a8330/",
        github: "https://github.com/Cypherxz07",
    },
    education: {
        school: "Federal University of Agriculture, Abeokuta (FUNAAB)",
        degree: "Mechatronics Engineering",
        graduation: "Expected Sep 2028",
    },
    experience: [
        {
            role: "Industrial Trainee (SIWES), Engineering",
            org: "Seven-Up Bottling Company, Ibadan",
            desc: "Electrical engineering work covering motors, contactors, PLCs, compressors and condition monitoring."
        },
        {
            role: "Peer Tutor",
            org: "FUNAAB",
            desc: "Taught transistors in ELE 307 (Electronics 1)."
        }
    ],
    skills: [
        "Python", "TypeScript", "Next.js", "React", "Tailwind CSS",
        "Embedded Systems", "ESP32", "Arduino", "ROS 2", "Robotics",
        "Machine Learning", "Reinforcement Learning",
        "DuneSQL", "web3.py", "Etherscan API", "DeFi QA", "Graphic Design"
    ],
    research: [
        {
            title: "Uncertainty-Triggered Adaptive Navigation for Mobile Robots in Unfamiliar and Hazardous Terrain",
            status: "Submitted to ICMRE (first author)"
        }
    ],
    technicalProjects: [
        {
            title: "Multi-Chain Whale Tracker",
            desc: "Tracks large transfers on Ethereum, Polygon and Arbitrum, with Telegram alerts and SQLite logging. Deployed on Render.",
            tags: ["Python", "web3.py", "GitHub Actions"],
            link: "",
            featured: true
        },
        {
            title: "Universal Trading Bot V4.5",
            desc: "Dueling Transformer Double DQN agent with prioritized replay across 28 symbols.",
            tags: ["Python", "Reinforcement Learning"],
            link: "",
            featured: true
        },
        {
            title: "ESP32 Robotic Car & Arm",
            desc: "Built and programmed a robotic car and arm using ESP32 and sensors, controlled via Bluetooth.",
            tags: ["IoT", "Robotics", "C++"],
            link: "https://www.linkedin.com/posts/shamsudeen-abubakar-8041a8330_...",
            featured: true
        },
        {
            title: "SVIAMS",
            desc: "Group project: handheld number plate and RFID system for gate security.",
            tags: ["RFID", "Embedded Systems"],
            link: "https://github.com/Cypherxz07/sviams",
            featured: true
        },
        {
            title: "Automated Drink Dispensing Machine",
            desc: "Group project built on a dual-microcontroller ESP32 and Arduino Mega system.",
            tags: ["ESP32", "Arduino"],
            link: "",
            featured: false
        },
        {
            title: "Wakasabi",
            desc: "Frontend development on a Nigeria-focused intelligence dashboard covering security, commodities, fuel and transport.",
            tags: ["JavaScript", "Frontend"],
            link: "https://github.com/Cypherxz07/Wakasabi",
            featured: false
        },
        {
            title: "ROS 2 Food Robot",
            desc: "Robotics project using ROS 2.", // add specifics
            tags: ["ROS 2", "Robotics"],
            link: "",
            featured: false
        },
        {
            title: "Energy Gate",
            desc: "Electrical engineering course project on energy.", // add specifics
            tags: ["Electronics"],
            link: "",
            featured: false
        },
        {
            title: "90-Day Web3 Challenge",
            desc: "DuneSQL dashboards, web3.py scripting, Aave protocol analysis and a Telegram whale alert bot.",
            tags: ["DuneSQL", "DeFi"],
            link: "https://github.com/Cypherxz07/web3-pipeline",
            featured: false
        },
        {
            title: "String Analyzer",
            desc: "Logic-heavy utility for analyzing text input length and characters.",
            tags: ["JavaScript", "Logic"],
            link: "https://strings-analyzer.vercel.app/",
            featured: false
        }
    ],
    journalEntries: [
        {
            date: "Jan 2026",
            title: "The Web3 Ambassador Playbook",
            excerpt: "My strategy for boosting UX and growth in DeFi protocols.",
            readTime: "5 min"
        }
    ]
};