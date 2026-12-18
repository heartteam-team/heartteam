// Edit this file to add, remove, or change people.
// id: used in the page address (person.html?id=sam-rivera). Lowercase, no spaces.
// group: must match one of the names in GROUPS below.
// photo: optional, e.g. "images/team/sam.jpg". Without it, initials are shown.
// bio: optional list of paragraphs (HTML allowed). Without a bio, the person is listed but not clickable.
const GROUPS = ["Principal investigator", "Postdocs", "PhD students", "Alumni"];

const PEOPLE = [
  {
    id: "firstname-lastname",
    name: "Firstname Lastname",
    role: "Professor",
    group: "Principal investigator",
    short: "Short line on research interests.",
    photo: "",
    email: "pi@university.edu",
    interests: ["Interest one", "Interest two", "Interest three"],
    links: [
      { label: "Google Scholar", url: "https://scholar.google.com/" },
      { label: "GitHub", url: "https://github.com/your-username" }
    ],
    bio: [
      "Write two or three paragraphs here. Start with current role and research focus.",
      "Then add background: education, previous positions, awards.",
      "Close with what you are looking for in students and collaborators."
    ]
  },
  {
    id: "alex-morgan",
    name: "Alex Morgan",
    role: "Postdoctoral researcher",
    group: "Postdocs",
    short: "Research interests.",
    email: "alex@university.edu",
    interests: ["Interest one", "Interest two"],
    links: [],
    bio: ["Bio paragraph for Alex."]
  },
  {
    id: "sam-rivera",
    name: "Sam Rivera",
    role: "PhD student, year 3",
    group: "PhD students",
    short: "Research interests.",
    email: "sam@university.edu",
    interests: ["Interest one", "Interest two"],
    links: [],
    bio: ["Bio paragraph for Sam."]
  },
  {
    id: "jordan-lee",
    name: "Jordan Lee",
    role: "PhD student, year 2",
    group: "PhD students",
    short: "Research interests.",
    email: "jordan@university.edu",
    interests: [],
    links: [],
    bio: ["Bio paragraph for Jordan."]
  },
  {
    id: "taylor-kim",
    name: "Taylor Kim",
    role: "PhD student, year 1",
    group: "PhD students",
    short: "Research interests.",
    email: "taylor@university.edu",
    interests: [],
    links: [],
    bio: ["Bio paragraph for Taylor."]
  },
  // Alumni with no bio are listed without a link.
  { id: "alumni-one", name: "Name", role: "PhD 2025, now at Institution", group: "Alumni", short: "" },
  { id: "alumni-two", name: "Name", role: "MSc 2024, now at Company", group: "Alumni", short: "" }
];
