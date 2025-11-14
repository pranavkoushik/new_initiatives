// Project data configuration
const projectsData = [
    {
        id: 1,
        title: "Meta Connector Launch",
        description: "Meta account ad creation, launch setup, and instant form integration.",
        teamMembers: ["Pranav", "Soham"],
        lastUpdated: "2025-11-12",
        tags: ["Meta", "Ads", "Connectors"],
        links: [
            { type: "Drive", url: "https://docs.google.com/spreadsheets/d/1V8Or_KekMrwLP9uyUtE-y4SAWC0iFSWp8rw8402QhaE/edit?usp=sharing" }
        ],
        image: "meta.png"
    },
    {
        id: 2,
        title: "Zip Connector Testing",
        description: "Testing and debugging Meta connector workflow for Zip integration.",
        teamMembers: ["Pranav", "Soham"],
        lastUpdated: "2025-11-12",
        tags: ["Zip", "Debugging", "Integration"],
        links: [
            { type: "Drive", url: "https://docs.google.com/spreadsheets/d/1V8Or_KekMrwLP9uyUtE-y4SAWC0iFSWp8rw8402QhaE/edit?usp=sharing" }
        ],
        image: "zip.png"
    },
    {
        id: 3,
        title: "Social Media Channel Expansion",
        description: "New social channel creation, meta verification, and supplementary account population.",
        teamMembers: ["Aakansha"],
        lastUpdated: "2025-11-12",
        tags: ["Social Media", "Meta", "Marketing"],
        links: [
            { type: "Drive", url: "https://docs.google.com/spreadsheets/d/1V8Or_KekMrwLP9uyUtE-y4SAWC0iFSWp8rw8402QhaE/edit?usp=sharing" }
        ],
        image: "social.png"
    },
    {
        id: 4,
        title: "Instagram CRM Agent",
        description: "Developing an Instagram CRM with automation and creative intern hiring.",
        teamMembers: ["Satyam", "Soham"],
        lastUpdated: "2025-11-12",
        tags: ["Instagram", "CRM", "Hiring"],
        links: [
            { type: "Drive", url: "https://docs.google.com/spreadsheets/d/1V8Or_KekMrwLP9uyUtE-y4SAWC0iFSWp8rw8402QhaE/edit?usp=sharing" }
        ],
        image: "insta.png"
    },
    {
        id: 5,
        title: "Community Building Initiative",
        description: "Cross-platform community building using Meta and creative collaboration.",
        teamMembers: ["Aakansha"],
        lastUpdated: "2025-11-12",
        tags: ["Community", "Social Growth", "Meta"],
        links: [
            { type: "Drive", url: "https://docs.google.com/spreadsheets/d/1V8Or_KekMrwLP9uyUtE-y4SAWC0iFSWp8rw8402QhaE/edit?usp=sharing" }
        ],
        image: "community.png"
    },
    {
        id: 6,
        title: "Reddit Authority Program",
        description: "New Reddit account creation and authority accumulation through upvotes.",
        teamMembers: ["Team"],
        lastUpdated: "2025-11-12",
        tags: ["Reddit", "Community", "Authority"],
        links: [
            { type: "Drive", url: "https://docs.google.com/spreadsheets/d/1V8Or_KekMrwLP9uyUtE-y4SAWC0iFSWp8rw8402QhaE/edit?usp=sharing" }
        ],
        image: "redit.png"
    },
    {
        id: 7,
        title: "Digital Ad Boards Initiative",
        description: "Research, planning, and cost-benefit analysis for digital ad boards across EU and NAMER.",
        teamMembers: ["Soham", "Aakansha"],
        lastUpdated: "2025-11-12",
        tags: ["AdTech", "Digital Boards", "Marketing"],
        links: [
            { type: "Drive", url: "https://docs.google.com/spreadsheets/d/1V8Or_KekMrwLP9uyUtE-y4SAWC0iFSWp8rw8402QhaE/edit?usp=sharing" }
        ],
        image: "digital.png"
    },
    {
        id: 8,
        title: "Advanced Layering Protocol 5.0",
        description: "Developing Matrix 5.0 to capture users from multiple sources and optimize layering.",
        teamMembers: ["Gungun", "Soham"],
        lastUpdated: "2025-11-12",
        tags: ["AI", "Protocol", "Matrix"],
        links: [
            { type: "Drive", url: "https://docs.google.com/spreadsheets/d/1V8Or_KekMrwLP9uyUtE-y4SAWC0iFSWp8rw8402QhaE/edit?usp=sharing" }
        ],
        image: "images/projects/the-5th-IQYR7N67dhM-unsplash.jpg"
    },
    {
        id: 9,
        title: "Media Plan RFP",
        description: "Defining software dependencies and creating supply-to-social media plan workflows.",
        teamMembers: ["Pranav"],
        lastUpdated: "2025-11-12",
        tags: ["RFP", "Media Plan", "Dependencies"],
        links: [
            { type: "Drive", url: "https://docs.google.com/spreadsheets/d/1V8Or_KekMrwLP9uyUtE-y4SAWC0iFSWp8rw8402QhaE/edit?usp=sharing" }
        ],
        image: "images/projects/true-agency-9Bjog5FZ-oc-unsplash.jpg"
    },
    {
        id: 10,
        title: "Re-engagement LLM Integration",
        description: "Integrate AI-based re-engagement across LinkedIn, WhatsApp, and Instagram channels.",
        teamMembers: ["Pranav", "Raj", "Soham"],
        lastUpdated: "2025-11-12",
        tags: ["LLM", "Re-engagement", "Automation"],
        links: [
            { type: "Drive", url: "https://docs.google.com/spreadsheets/d/1V8Or_KekMrwLP9uyUtE-y4SAWC0iFSWp8rw8402QhaE/edit?usp=sharing" }
        ],
        image: "llm.png"
    },
    {
        id: 11,
        title: "myPOS CBA Research",
        description: "Evaluating myPOS payment platform and conducting CBA on new channel strategies.",
        teamMembers: ["Raj"],
        lastUpdated: "2025-11-12",
        tags: ["Finance", "CBA", "Payments"],
        links: [
            { type: "Drive", url: "https://docs.google.com/spreadsheets/d/1V8Or_KekMrwLP9uyUtE-y4SAWC0iFSWp8rw8402QhaE/edit?usp=sharing" }
        ],
        image: "images/projects/the-5th-IQYR7N67dhM-unsplash.jpg"
    },
    {
        id: 12,
        title: "Miscellaneous Initiatives",
        description: "SEO improvements, healthcare campaign audits, and global client research for optimization.",
        teamMembers: ["Soham", "Satyam"],
        lastUpdated: "2025-11-12",
        tags: ["SEO", "Healthcare", "Campaigns"],
        links: [
            { type: "Drive", url: "https://docs.google.com/spreadsheets/d/1V8Or_KekMrwLP9uyUtE-y4SAWC0iFSWp8rw8402QhaE/edit?usp=sharing" }
        ],
        image: "images/projects/true-agency-9Bjog5FZ-oc-unsplash.jpg"
    }
];

// Team members data
const teamData = [
    {
        id: 1,
        name: "Satyam Anand",
        role: "Team Lead and Manager",
        description: "Leading the New Initiatives team with strategic vision and innovative solutions",
        image: "satyam1.jpeg"
    },
    {
        id: 2,
        name: "Soham Roy",
        role: "Senior Associate",
        description: "Driving technical excellence and cross-functional collaboration across projects",
        image: "soham.jpeg"
    },
    {
        id: 3,
        name: "Aakanksha Muthe",
        role: "Intern",
        description: "Contributing to social media expansion and community building initiatives",
        image: "aakansha.jpeg"
    },
    {
        id: 4,
        name: "Gungun Bali",
        role: "Intern",
        description: "Working on advanced protocol development and optimization strategies",
        image: "gungun.jpeg"
    },
    {
        id: 5,
        name: "Ningraj",
        role: "Intern",
        description: "Focused on financial research and cost-benefit analysis projects",
        image: "raj.jpeg"
    },
    {
        id: 6,
        name: "Pranav Koushik",
        role: "Intern",
        description: "Specializing in connector integrations and LLM-based automation solutions",
        image: "pranav.jpeg"
    }
];
