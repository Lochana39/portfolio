/* ===== EDIT THIS FILE TO UPDATE YOUR PORTFOLIO ===== */

export const CONFIG = {
  GITHUB_URL: "https://github.com/Lochana39",
  LINKEDIN_URL: "https://www.linkedin.com/in/lochana-r-40685b250/",
  EMAIL_ADDRESS: "sulochanalochana6@gmail.com",
  PHONE: "+91 6380080109",
  RESUME_PATH: "Lochana_R_Resume.pdf",
  // Optional: paste a Formspree / Getform / your API endpoint here to send form messages.
  // While empty, the form validates and opens the visitor's email app instead.
  FORM_ENDPOINT: ""
};

export const HERO_DESC = "Building responsive web experiences and full-stack applications using Java, Spring Boot, MySQL, React, JavaScript, and Adobe Experience Manager.";

export const ABOUT = [
  "I am a software developer with a strong interest in full-stack and web development. My technical foundation includes Java, Spring Boot, Spring JPA, MySQL, REST APIs, HTML, CSS, SCSS, JavaScript, React, and Adobe Experience Manager.",
  "Through internships and hands-on projects, I have gained practical exposure to developing backend services, working with databases, creating responsive user interfaces, testing REST APIs, and building structured web experiences using AEM and Edge Delivery Services.",
  "I enjoy understanding how different parts of an application work together, from frontend interfaces and APIs to backend logic and databases. I am continuously strengthening my development skills and looking forward to contributing to real-world software projects."
];

export const HIGHLIGHTS = [
  { title: "Java & Spring Boot", text: "Backend services, Spring JPA and REST APIs." },
  { title: "Full-Stack Development", text: "Connecting React interfaces to APIs and MySQL." },
  { title: "Frontend & Responsive UI", text: "HTML, CSS, SCSS, JavaScript and Bootstrap." },
  { title: "AEM & Edge Delivery Services", text: "Component-based, content-driven web pages." }
];

export const SKILLS = [
  { cat: "Programming", items: ["Java"] },
  { cat: "Backend", items: ["Spring Boot", "Spring JPA", "REST APIs"] },
  { cat: "Frontend", items: ["HTML5", "CSS3", "SCSS", "JavaScript", "React", "jQuery", "Bootstrap", "Responsive Design"] },
  { cat: "AEM", items: ["Adobe Experience Manager", "AEM Sites", "Components", "Templates", "Edge Delivery Services", "CMS"] },
  { cat: "Database", items: ["MySQL"] },
  { cat: "Tools", items: ["Git", "GitHub", "Postman", "Eclipse", "VS Code", "Android Studio", "Figma"] }
];

export const EXPERIENCE = [
  {
    role: "Java Full Stack Development Intern", org: "Retech Solutions", date: "March 2025",
    text: "Worked on full-stack application development using Java, Spring Boot, Spring JPA, React.js, HTML, CSS, and MySQL. Gained practical experience building backend functionality, connecting application components to a database, creating responsive frontend interfaces, and testing REST APIs with Postman.",
    points: [
      "Developed backend functionality using Java and Spring Boot",
      "Used Spring JPA for database interaction and MySQL for application data",
      "Built frontend interfaces using React.js, HTML and CSS",
      "Worked with REST APIs and tested them using Postman"
    ],
    note: "Internship project: Student Portal Management System",
    tags: ["Java", "Spring Boot", "Spring JPA", "MySQL", "REST APIs", "Postman", "React.js"]
  },
  {
    role: "Mobile App Development Intern", org: "NSIC", date: "May 2024",
    text: "Gained practical exposure to native mobile application development and worked on 2+ basic mobile application projects using Java and Android development concepts, covering UI implementation, application logic, debugging, and testing.",
    points: [
      "Java and Android development fundamentals",
      "XML layouts and UI implementation",
      "Basic application logic, debugging and testing"
    ],
    note: "Worked on 2+ basic mobile application projects.",
    tags: ["Java", "Android Studio", "XML"]
  }
];

/* liveDemo: leave "" until you have a link. Paste the URL between the quotes later. */
export const PROJECTS = [
  {
    title: "Student Portal Management System", category: "Full Stack Web Application",
    image: "projects/student-portal.jpg",
    text: "A full-stack student management application for handling student profiles, marks, and attendance through CRUD-based functionality. The backend uses Java and Spring Boot with Spring JPA for database interaction and MySQL for data persistence. REST APIs were tested and validated using Postman.",
    tech: ["Java", "Spring Boot", "Spring JPA", "MySQL", "REST APIs", "Postman", "React.js"],
    features: ["Student profile management", "Marks and attendance management", "CRUD operations", "REST API and MySQL integration"],
    github: CONFIG.GITHUB_URL,
    liveDemo: ""   // no live demo available
  },
  {
    title: "PetCart: E-commerce UI Website", category: "Frontend Web Development",
    image: "projects/petcart.jpg",
    text: "A responsive e-commerce interface for a pet products website, focused on a clean, mobile-friendly shopping experience built with HTML, CSS, SCSS, Bootstrap, JavaScript, and jQuery.",
    tech: ["HTML5", "CSS3", "SCSS", "Bootstrap", "JavaScript", "jQuery"],
    features: ["Responsive layout and navigation menu", "Product-focused UI", "Carousel, dropdowns and popups", "Mobile-friendly design"],
    github: CONFIG.GITHUB_URL,   // replace with the PetCart repo link when ready
    liveDemo: ""                 // <-- ADD PETCART LIVE DEMO URL HERE
  },
  {
    title: "AEM / Edge Delivery Services Website", category: "Web Development | AEM | EDS",
    image: "projects/aem-eds.jpg",   // save your project screenshot with this name
    text: "A responsive multi-section business website built with Adobe Experience Manager and Edge Delivery Services, focusing on structured content, reusable components, responsive layouts, and modern styling. Sections include hero, service cards, team profiles, process, statistics, consultation area, blog cards, and a reusable header and footer.",
    tech: ["Adobe Experience Manager", "Edge Delivery Services", "HTML", "SCSS", "JavaScript", "CMS"],
    features: ["Responsive, reusable frontend components", "Work with AEM/EDS content structures", "Interactive UI behaviour in JavaScript", "SCSS-styled cards, layouts and navigation"],
    github: CONFIG.GITHUB_URL,   // replace with the project repo link when ready
    liveDemo: ""                 // <-- ADD AEM/EDS LIVE DEMO URL HERE
  },
  {
    title: "employee portal management", category: "Full Stack Web Application",
    image: "projects/student-portal.jpg",   
    text: "A full-stack employee management application for handling employee profiles, working hours, and attendance through CRUD-based functionality. The backend uses Java and Spring Boot with Spring JPA for database interaction and MySQL for data persistence. REST APIs were tested and validated using Postman.",
    tech: ["Java", "Spring Boot", "Spring JPA", "MySQL", "REST APIs", "Postman", "React.js"],
    features: ["Employee profile management", "Working hours and attendance management", "CRUD operations", "REST API and MySQL integration"],
    github: CONFIG.GITHUB_URL,
    liveDemo: ""   // no live demo available
  },
  {
    title: "Arty heart", category: "Frontend Web Development",
    image: "projects/arty-heart.jpg",
    text: "A responsive e-commerce interface for a pet products website, focused on a clean, mobile-friendly shopping experience built with HTML, CSS, JavaScript",
    tech: ["HTML5", "CSS3","Bootstrap", "JavaScript"],
    features: ["Add to cart and quantity management.", "Product search, filter and sorting", "Mobile-friendly design" ,"Product details with image gallery"],
    github: CONFIG.GITHUB_URL,   // replace with the PetCart repo link when ready
    liveDemo: ""                 // <-- ADD PETCART LIVE DEMO URL HERE
  }
];

export const EDUCATION = [
  { title: "B.E. Electronics and Communication Engineering", org: "St. Joseph's Institute of Technology", date: "2021 – 2025", detail: "CGPA: 8.07/10" },
  { title: "12th Grade", org: "Muruga Dhanush Kodi Girls' Higher Secondary School", date: "2021", detail: "86%" },
  { title: "10th Grade", org: "Muruga Dhanush Kodi Girls' Higher Secondary School", date: "2019", detail: "84%" }
];

/* Put your PDFs in public/certificates/ (introfed.pdf, web.pdf, ccl.pdf). Images (.png/.jpg) also work.
   To add more, copy one entry. */
export const CERTIFICATES = [
  { title: "Introduction to Front-End Development", org: "Coursera", year: "", file: "certificates/introfed.pdf" },
  { title: "Web Development with HTML and CSS", org: "Infosys Springboard", year: "", file: "certificates/web.pdf" },
  { title: "Cloud Computing", org: "Coursera", year: "", file: "certificates/ccl.pdf" }
];
