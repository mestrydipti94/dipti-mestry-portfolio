import musicHome from "../assets/images/music.jpg";
import musicDetail from "../assets/images/image.png";

import plantifyHome from "../assets/images/plantify.jpg";
import plantifyDetail from "../assets/images/plantify1.png";

const projects = [
  {
    id: "music",
    title: "Music Explorer App",
    category: "JavaScript Project",
    description:
      "A music search application built using JavaScript and an external API.",

    homeImage: musicHome,
    detailImage: musicDetail,

    overview:
      "Music Explorer is a web application that allows users to search for songs and artists. Users can explore music results and manage their favourite songs.",

    features: [
      "Search songs and artists",
      "Display music search results",
      "Add and remove favourite songs",
      "Clear favourite songs",
      "Responsive user interface",
    ],

    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "API",
      "Local Storage",
    ],

    learning: [
      "Working with external APIs",
      "Displaying dynamic search results",
      "DOM manipulation",
      "Managing data using Local Storage",
    ],

    live: "https://mestrydipti94.github.io/music-explorer/",
    github: "https://github.com/mestrydipti94/music-explorer",
  },

  {
    id: "plantify",
    title: "Plantify",
    category: "Frontend Project",
    description:
      "A responsive landing page for an online plant store.",

    homeImage: plantifyHome,
    detailImage: plantifyDetail,

    overview:
      "Plantify is a responsive landing page designed for an online plant store. It showcases indoor plants and provides a clean browsing experience.",

    features: [
      "Modern landing page design",
      "Navigation section",
      "Plant categories",
      "Responsive page layout",
      "Call-to-action section",
    ],

    technologies: [
      "HTML5",
      "CSS3",
      "Font Awesome",
    ],

    learning: [
      "Semantic HTML structure",
      "CSS layouts",
      "Flexbox",
      "Spacing and alignment",
      "Responsive design",
    ],

    live: "https://mestrydipti94.github.io/plantify-landing-page/",
    github: "https://github.com/mestrydipti94/plantify-landing-page",
  },
];

export default projects;