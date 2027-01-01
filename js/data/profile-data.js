/**
 * Single source of truth for portfolio content — synced with user's latest HTML edits.
 * Edit this file to update roles, projects, skills, or education without touching HTML.
 *
 * Privacy note: Keep sensitive personal details (DOB, phone, home address, client NDAs)
 * strictly out of this public file.
 */

export const CONTACT_CONFIG = {
  // Encoded segments keep plaintext email out of static HTML & basic regex scrapers.
  // Replace with a dedicated job-search email alias anytime.
  userCodes: [106, 97, 108, 97, 106, 115, 97, 100, 104, 117],
  domainCodes: [103, 109, 97, 105, 108, 46, 99, 111, 109],
  linkedinUrl: "https://www.linkedin.com/in/jalajsadhu/",
  linkedinLabel: "linkedin.com/in/jalajsadhu",
  // Direct Google Form POST endpoint & entry IDs (submitted silently without opening a new tab).
  googleForm: {
    responseUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSd5qVKwm3Cyr8NivH4zsbs_o54D2m0CFuRqsRAEOh3LfZXUhw/formResponse",
    fields: {
      name: "entry.1800917841",
      company: "entry.1521973950",
      email: "entry.300159465",
      subject: "entry.1322469084",
      message: "entry.2134112037",
    },
  },
};

export const EXPERIENCE_PRIMARY = [
  {
    id: "einfochips",
    title: "QA Automation Engineer",
    company: "eInfochips (An Arrow Company)",
    period: "Jun 2024 – Present",
    location: "India",
    bullets: [
      "Collaborated with colleagues and managers to design, develop, enhance and maintain desktop automation frameworks using FlaUI, C# and NUnit.",
      "Collaborated on the development and enhancement of web automation frameworks using Playwright and TypeScript.",
      "Extensively used both automation frameworks across project activities to develop, maintain and execute reusable automated test scripts.",
      "Designed and executed functional, regression, integration and system test scenarios for medical imaging software and embedded platforms.",
      "Validated medical imaging workflows, including image acquisition, processing, analysis, DICOM interoperability and FORUM/EMR integration.",
      "Performed performance, memory, stress, cybersecurity and data integrity testing for medical software systems.",
      "Executed firmware and system validation on Android and Linux-based embedded platforms, covering cameras, sensors, USB, PCIe, Ethernet, Wi-Fi and storage interfaces.",
      "Validated IoT firmware, backend services and dashboards, including MQTT communication and Azure IoT Hub integration.",
      "Performed REST API testing using Postman, along with web, Smart TV, cross-browser and cross-platform testing.",
      "Investigated defects, analysed logs, maintained test documentation and tracked execution activities using Azure DevOps and Jira.",
    ],
    tags: [
      "FlaUI",
      "C#",
      "NUnit",
      "Playwright",
      "TypeScript",
      "Tricentis Tosca",
      "DICOM",
      "Azure DevOps",
      "Postman",
      "Linux CLI",
    ],
  },
  {
    id: "testronic",
    title: "QA Game Tester",
    company: "Testronic",
    period: "Apr 2019 – Aug 2021",
    location: "Warsaw, Poland",
    bullets: [
      "Performed functional, regression, smoke, integration and exploratory testing for AAA console, PC and mobile gaming applications.",
      "Tested games across Xbox, PlayStation, Nintendo Switch, Windows, Android and iOS platforms.",
      "Created and executed structured test plans and test cases covering gameplay mechanics, user interfaces, multiplayer functionality and compatibility.",
      "Identified, reproduced, documented and verified software defects using Jira and TestRail.",
      "Collected crash reports, debug logs and supporting evidence to assist development teams with defect investigation.",
      "Supported build verification and release testing, tracking builds through Jenkins.",
      "Collaborated with developers, designers and QA teams in Agile environments and assisted with onboarding and mentoring new testers.",
    ],
    tags: ["Jira", "TestRail", "Jenkins", "GDK", "Agile / Scrum"],
  },
];

export const EXPERIENCE_ADDITIONAL = [
  {
    id: "mcd-uk",
    title: "Shift Manager",
    company: "McDonald's UK",
    period: "Dec 2021 – 2023",
    location: "United Kingdom",
    bullets: [
      "Coordinated daily restaurant operations and supervised team activities during assigned shifts.",
      "Trained and guided team members on operational procedures, service standards and workplace practices.",
      "Managed shift responsibilities, resolved operational issues and maintained service quality.",
      "Supported team performance, task allocation and efficient daily operations.",
    ],
  },
  {
    id: "costa-uk",
    title: "Barista Maestro",
    company: "Costa Coffee",
    period: "May 2022 – Dec 2022",
    location: "United Kingdom",
    bullets: [
      "Supported daily store operations, team coordination and customer service activities.",
      "Trained colleagues on operational procedures, product standards and service quality.",
      "Assisted with shift management, workflow coordination and resolution of day-to-day operational issues.",
    ],
  },
  {
    id: "mcd-pl",
    title: "Crew Instructor",
    company: "McDonald's Poland",
    period: "Apr 2018 – May 2019",
    location: "Poland",
    bullets: [
      "Trained and coached new employees on operational procedures and service standards.",
      "Supported team onboarding, performance and daily operational activities.",
      "Monitored work quality and helped maintain consistent customer service standards.",
    ],
  },
  {
    id: "aegis",
    title: "Customer Service Representative",
    company: "Aegis Limited",
    period: "May 2017 – Aug 2017",
    location: "India",
    summary:
      "Resolved customer inquiries across phone, email, and chat while maintaining accurate records and SLA adherence.",
  },
  {
    id: "omicron",
    title: "Production & Design Engineer",
    company: "Omicron Engineering & Design Services",
    period: "Apr 2016 – Apr 2017",
    location: "India",
    summary:
      "Supported product design using CAD tools, executed product testing and quality checks, and contributed to continuous process improvements.",
  },
];

export const PROJECT_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "medical-embedded", label: "Medical & Embedded" },
  { id: "iot", label: "IoT" },
  { id: "web-tv", label: "Web & TV" },
  { id: "gaming", label: "Gaming" },
];

export const PROJECTS = [
  {
    id: "medical-imaging",
    category: "medical-embedded",
    domain: "Medical Devices",
    org: "eInfochips",
    title: "Medical Imaging",
    summary:
      "Performed software quality assurance across multiple medical imaging devices and project workstreams. Executed functional, regression, integration and system testing covering image acquisition, processing, analysis, DICOM interoperability and FORUM/EMR integration. Conducted performance, memory, stress, cybersecurity and data integrity testing. Collaborated with colleagues and managers on desktop automation framework development using FlaUI, C# and NUnit, and web automation framework development using Playwright and TypeScript. Extensively used these frameworks to develop, maintain and execute reusable automated test scripts, alongside Tricentis Tosca.",
    context:
      "High-criticality medical imaging devices and software workstreams requiring strict functional, interoperability, non-functional, and automated regression verification.",
    scope: [
      "Functional, regression, integration, and system testing across image acquisition, processing, and analysis",
      "DICOM interoperability and FORUM/EMR integration validation",
      "Performance, memory, stress, cybersecurity, and data integrity testing",
      "Desktop automation framework development using FlaUI, C# and NUnit",
      "Web automation framework development using Playwright and TypeScript, alongside Tricentis Tosca",
    ],
    outcomes: [
      "Built, maintained, and executed reusable automated test scripts across desktop and web automation frameworks.",
      "Expanded validation coverage across regulated imaging workflows and interoperability requirements.",
    ],
    tags: [
      "Medical Imaging",
      "Tricentis Tosca",
      "FlaUI",
      "C#",
      "NUnit",
      "Playwright",
      "TypeScript",
      "DICOM",
      "FORUM / EMR",
      "Azure DevOps",
    ],
  },
  {
    id: "som-devkit",
    category: "medical-embedded",
    domain: "Embedded Systems",
    org: "eInfochips",
    title: "System-on-Module (SoM) Edge AI Dev Kit",
    summary:
      "Performed firmware and system validation on Android and Linux-based development platforms. Tested camera, sensor, USB, PCIe, Ethernet, Wi-Fi and storage interfaces. Used command-line tools for debugging, log collection and defect investigation across embedded hardware and software components.",
    context:
      "Android and Linux-based embedded development platforms supporting Edge AI, robotics, and multi-interface hardware validation.",
    scope: [
      "Firmware and system validation on Android and Linux development platforms",
      "Hardware I/O validation: camera, sensor, USB, PCIe, Ethernet, Wi-Fi, and storage interfaces",
      "Command-line debugging, log collection, and defect investigation across hardware and software",
    ],
    outcomes: [
      "Accelerated hardware/firmware bug triage by capturing structured CLI logs for cross-functional engineers.",
    ],
    tags: ["Android", "Linux CLI", "Firmware Testing", "Edge AI", "I/O Interfaces"],
  },
  {
    id: "iot-asset-tracking",
    category: "iot",
    domain: "IoT Platform",
    org: "eInfochips",
    title: "Wi-Fi Asset Tracking IoT Solution",
    summary:
      "Performed end-to-end testing of IoT firmware, backend services and web dashboards. Validated sensor data from GPS, IMU, temperature and humidity sensors, MQTT communication, Azure IoT Hub integration, real-time telemetry and data exports across supported operating systems.",
    context:
      "End-to-end IoT solution combining sensor hardware, MQTT cloud ingestion, Azure IoT Hub, and cross-OS web dashboards.",
    scope: [
      "Sensor validation: GPS, IMU, temperature, and humidity sensors",
      "MQTT communication and Azure IoT Hub integration verification",
      "Real-time telemetry accuracy and data export checks across supported operating systems",
    ],
    outcomes: [
      "Maintained real-time telemetry integrity between field hardware, cloud ingestion, and dashboard exports.",
    ],
    tags: ["MQTT", "Azure IoT Hub", "I2C / Sensors", "Telemetry", "Firmware Testing"],
  },
  {
    id: "live-tv",
    category: "web-tv",
    domain: "Web & Smart TV",
    org: "eInfochips",
    title: "Live TV Streaming Application (US Market)",
    summary:
      "Tested live TV streaming applications across Smart TV, iOS, Android, Roku and Amazon Fire platforms. Performed functional, REST API and cross-platform testing, including playback validation, regional geo-fencing checks, defect investigation and compatibility testing.",
    context:
      "App-based live television service requiring consistent playback, cross-platform compatibility, and regional geo-fencing compliance.",
    scope: [
      "Functional and cross-platform testing across Smart TV, iOS, Android, Roku, and Amazon Fire",
      "REST API testing with Postman and playback validation",
      "Regional geo-fencing checks, compatibility testing, and defect investigation",
    ],
    outcomes: [
      "Prevented regional playback compliance defects across mobile and living-room device platforms.",
    ],
    tags: ["Postman", "REST APIs", "Geo-fencing", "Smart TV", "iOS / Android", "Jira"],
  },
  {
    id: "real-estate-web",
    category: "web-tv",
    domain: "Web Platform",
    org: "eInfochips",
    title: "Real Estate Listings Web Platform (US)",
    summary:
      "Designed and executed functional and UI test cases based on project requirements. Performed cross-browser testing, maintained test documentation, managed defects in Jira and collaborated with developers to investigate frontend and integration issues within an Agile environment.",
    context:
      "Consumer web platform connecting home buyers and professionals with listings and resources across desktop and mobile browsers.",
    scope: [
      "Requirement-based functional and UI test case design and execution",
      "Cross-browser testing and test documentation maintenance",
      "Jira defect management and developer collaboration on frontend and integration issues in Agile",
    ],
    outcomes: [
      "Improved sprint predictability through structured requirement-to-test traceability and clear reporting.",
    ],
    tags: ["Functional", "Cross-browser", "Jira", "Agile / Scrum"],
  },
  {
    id: "ubisoft-skull-and-bones",
    category: "gaming",
    domain: "AAA Console & PC",
    org: "Testronic",
    title: "Ubisoft — Skull and Bones",
    summary:
      "Performed functional, regression, compatibility and exploratory testing for a AAA console and PC gaming title across Xbox, PlayStation and Windows. Tested gameplay functionality, executed structured test cases, documented defects, supported crash-log collection and contributed to build verification activities.",
    context:
      "Large-scale AAA console and PC gaming title requiring thorough regression coverage, compatibility checks, and crash-log analysis.",
    scope: [
      "Functional, regression, compatibility, and exploratory testing across Xbox, PlayStation, and Windows",
      "Structured gameplay test execution and defect documentation",
      "Crash-log collection and build verification activities",
    ],
    outcomes: [
      "Stabilized milestone builds by isolating critical platform-specific defects with actionable logs.",
    ],
    tags: ["Xbox", "PS5", "Windows", "TestRail", "GDK", "Regression"],
  },
  {
    id: "machine-zone-mmo",
    category: "gaming",
    domain: "Mobile MMO",
    org: "Testronic",
    title: "Machine Zone — Live MMO Titles",
    summary:
      "Executed functional, UI, exploratory and ad-hoc testing for mobile multiplayer games on Android and iOS. Supported live build verification, investigated defects, monitored builds through Jenkins and collaborated with development teams to maintain release quality.",
    context:
      "Live mobile multiplayer games requiring fast build verification and exploratory testing across Android and iOS.",
    scope: [
      "Functional, UI, exploratory, and ad-hoc testing on Android and iOS",
      "Live build verification and Jenkins build monitoring",
      "Defect investigation and collaboration with development teams to maintain release quality",
    ],
    outcomes: [
      "Supported reliable live releases while maintaining high multiplayer quality under frequent update cycles.",
    ],
    tags: ["Android", "iOS", "Jenkins", "Multiplayer QA", "Jira"],
  },
];

export const SKILL_GROUPS = [
  {
    title: "Automation & API Testing",
    skills: [
      { name: "FlaUI", primary: true },
      { name: "C#", primary: true },
      { name: "NUnit", primary: true },
      { name: "Playwright", primary: true },
      { name: "TypeScript", primary: true },
      { name: "Tricentis Tosca", primary: true },
      { name: "Postman", primary: true },
      { name: ".NET" },
      { name: "REST APIs" },
      { name: "JSON / XML" },
      { name: "Selenium" },
      { name: "Jest" },
    ],
  },
  {
    title: "Medical, Embedded & IoT",
    skills: [
      { name: "Medical Imaging", primary: true },
      { name: "DICOM", primary: true },
      { name: "FORUM / EMR" },
      { name: "Android" },
      { name: "Linux CLI" },
      { name: "Firmware Testing" },
      { name: "SoC / SoM Kits" },
      { name: "MQTT" },
      { name: "I2C / Sensors" },
      { name: "Azure IoT Hub" },
    ],
  },
  {
    title: "Testing Disciplines",
    skills: [
      { name: "Functional" },
      { name: "Regression" },
      { name: "Integration" },
      { name: "Smoke & Exploratory" },
      { name: "System & UI" },
      { name: "Compatibility" },
      { name: "Performance & Stress" },
      { name: "Memory" },
      { name: "Cybersecurity" },
      { name: "Data Integrity" },
    ],
  },
  {
    title: "DevOps, QA & Tracking Tools",
    skills: [
      { name: "Azure DevOps", primary: true },
      { name: "Jira", primary: true },
      { name: "TestRail" },
      { name: "Confluence" },
      { name: "Mantis" },
      { name: "Git / GitHub" },
      { name: "SVN" },
      { name: "Jenkins" },
      { name: "Agile / Scrum" },
      { name: "SDLC / STLC" },
    ],
  },
  {
    title: "Programming, Web & Cloud Familiarity",
    spanFull: true,
    skills: [
      { name: "C#" },
      { name: "TypeScript" },
      { name: "Python" },
      { name: "Java" },
      { name: "JavaScript" },
      { name: "SQL" },
      { name: "HTML & CSS" },
      { name: "AWS" },
      { name: "Microsoft Azure" },
      { name: "Google Cloud" },
    ],
  },
];

export const EDUCATION = [
  {
    title: "B.Sc. in Computer Engineering",
    institution: "Vistula University, Warsaw, Poland · Specialization: Web Technologies Engineering",
    meta: "2017 – 2021 · Final Grade: 4 / 5",
    coursework: [
      "Web Development Fundamentals",
      "HTML, CSS & JavaScript",
      "Database Management",
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Network Fundamentals",
      "Web Design",
      "Web Security",
    ],
  },
  {
    title: "Advanced Diploma in Computer Application",
    institution: "Sai Computer Education, India",
    meta: "2012 – 2013 · First Class",
    coursework: [],
  },
];

export const CERTIFICATIONS = [
  {
    title: "ISTQB Certified Tester Foundation Level (CTFL)",
    detail: "Software Testing & Quality Assurance Standard",
    meta: "",
  },
  {
    title: "Tricentis Tosca Automation Specialist",
    detail: "Model-based Test Automation Certification",
    meta: "",
  },
  {
    title: "Full Stack Web Developer Master's Program",
    detail: "Edureka (Completed)",
    meta: "",
  },
  {
    title: "Architecting on AWS (Training Certificate)",
    detail: "Amazon Web Services · Warsaw, Poland",
    meta: "2019",
  },
  {
    title: "Python Certification Training Course",
    detail: "Programming & Scripting Foundations",
    meta: "",
  },
];

export const AWARDS = [
  {
    title: "eI Rocks for the Year 2025",
    detail: "Annual Performance Award — eInfochips (An Arrow Company)",
  },
  {
    title: "We Care Award",
    detail: "Employee Appreciation & Recognition",
  },
];

export const LANGUAGES = [
  { name: "English", level: "Full Professional Proficiency (C1)" },
  { name: "German", level: "Currently Learning" },
  { name: "Hindi", level: "Fluent" },
  { name: "Gujarati", level: "Native" },
];
