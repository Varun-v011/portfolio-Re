// All page content lives here. Edit this file, not the components.
const cl = (id, w = 800) =>
  `https://res.cloudinary.com/dh7q7dmi8/image/upload/f_auto,q_auto,w_${w}/${encodeURIComponent(id)}`;

export const person = {
  name: 'Varun V',
  role: 'Full-stack developer',
  city: 'Chennai',
  email: 'varun.vg.work@gmail.com',
  github: 'https://github.com/Varun-v011',
  linkedin: 'https://www.linkedin.com/in/varun-v-6b128b267/',
  resume: './Varun-resume.pdf',
  photo: cl('20250510_133540_itgxr7', 600),
  intro:
    'I build web apps from the database to the interface, and I also work on computer vision.',
  about: [
    'I like building things for the web end to end, from the database schema to how a button feels on a phone.',
    'I graduated in Computer Science from SRM University in 2024 and I am currently an intern at NLC India Limited, where I built a meal-ordering app that is live on its own domain.',
    'Outside that, I have worked on computer vision, including a dehazing model that helps autonomous vehicles see in poor weather.',
  ],
};

export const work = {
  title: 'Intern',
  company: 'NLC India Limited (NLCIL)',
  period: '', // add e.g. 'Jun 2026 – Present'; hidden while empty
  points: [
    'Designed and built a meal-ordering web app (SapaaduBooking) end to end, with a Flask and SQLAlchemy API on MariaDB and a React frontend.',
    'Added admin controls for price, closing time, availability and payment proof, so rules change without a code change.',
    'Deployed it on its own domain, with a payment gateway integration planned next.',
  ],
};

export const projects = [
  {
    name: 'SapaaduBooking',
    blurb: 'Built and deployed a meal-ordering web application during my NLCIL internship, configuring the host server and network port forwarding. Enabled users to schedule meals for today or tomorrow, with an admin dashboard to manage pricing, order cutoff times, and item availability.',
    stack: ['React', 'Flask', 'SQLAlchemy', 'MariaDB','waitress'],
    image: './sapaadubooking.png',
    live: 'https://sapaadubooking.in',
  },
  {
    name: 'Adaptive dehazing and explainable AI for semantic segmentation',
    blurb: 'Dehazing and segmentation so autonomous vehicles can see through fog and haze.',
    stack: ['Python', 'TensorFlow', 'OpenCV'],
    image: cl('aiml_car', 700),
    github: 'https://github.com/Varun-v011/adapative-Image-Dehazing',
  },
  {
    name: 'Image dehazing with the discrete wavelet transform',
    blurb: 'Haze removal using wavelet decomposition for clearer images.',
    stack: ['Python', 'scikit-image'],
    image: cl('image-dehazing_ph1lwj', 700),
  },
  // {
  //   name: 'Plant shop',
  //   blurb: 'Responsive, mobile-first shopping frontend with swipe gestures for browsing products.',
  //   stack: ['React', 'CSS'],
  //   image: cl('attachment_115111577_edx9vg', 700),
  //   github: 'https://github.com/Varun-v011/plant-shop',
  //   live: 'https://plant-shop-chi.vercel.app',
  // },
];

export const skills = [
  ['Frontend', 'React, JavaScript, HTML, CSS, Tailwind, Bootstrap'],
  ['Backend', 'Python (Flask, SQLAlchemy), Node.js, Express, C, C++'],
  ['Databases', 'MariaDB, MySQL, MongoDB, PostgreSQL'],
  ['Computer vision', 'TensorFlow/Keras, OpenCV, scikit-image'],
];

export const education = {
  degree: 'B.Tech, Computer Science',
  school: 'SRM University, Chennai',
  detail: 'May 2024 · CGPA 8.71',
  certificates: [
    ['HTML, CSS and JavaScript', 'HTML_CSS_and_JavaScript_rxu9s7'],
    ['React', 'React_ufn9ra'],
    ['Node and Express.js', 'Node_and_Express_js_taprps'],
    ['Business analyst and process management', 'Buisness_analyst_and_process_managment_sfyvb4'],
    ['Machine learning and big data using R', 'Machine learning and big data using R language_yvnjkh'],
  ].map(([title, id]) => ({ title, url: cl(id, 1600) })),
};
