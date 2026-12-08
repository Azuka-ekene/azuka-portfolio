
 // All words and links live here. Edit this file, not the components.

export const profile = {
  name: 'Azuka Ekene',
  email: 'azukaekene03@gmail.com',
  location: 'Lagos, Nigeria',
  timeZone: 'Africa/Lagos',
  photo: '/azuka.png',
  photoAlt: 'Portrait of Azuka Ekene',
  lead: 'Front-end developer, designer and DevOps engineer. I build in React, design in Figma, and ship with Docker and GitHub Actions.',
  about: [
    'I build React interfaces, design them in Figma when a project needs it, and set up the Docker and GitHub Actions pipelines that put them online.',
    'I study Business Administration at the University of Lagos and hold a TRCN teaching certification, so I can explain technical decisions in plain language.',
  ],
  skills: [
    {
      group: 'Build',
      items: 'React, JavaScript, Vite, React Router, Tailwind CSS, Framer Motion, API integration',
    },
    {
      group: 'Design',
      items: 'Figma, UI and UX design, responsive layouts',
    },
    {
      group: 'Ship',
      items: 'Git and GitHub, GitHub Actions, Docker, Linux and Bash, Vercel',
    },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/Azuka-ekene' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/azuka-ekenedilichukwu' },
    { label: 'X', href: 'https://x.com/Azuka_ekene' },
    { label: 'WhatsApp', href: 'https://wa.me/2348037203442' },
  ],
}

// Fill in `live` and `code`.
// Empty links are automatically hidden.

export const projects = [
  {
    name: 'The Real Thing',
    summary: 'An online store for a gifting and jersey brand.',
    stack: 'React, Vite, Vercel',
    live: 'https://the-real-thing-website.vercel.app',
    code: '',
  },
  {
    name: 'FinFlow',
    summary:
      'A fintech dashboard built around Nigerian payments, with multi-currency conversion and five interface languages.',
    stack: 'React, Vite, Recharts',
    live: 'https://fintech-dashboard-wheat.vercel.app',
    code: '',
  },
  {
    name: 'Salus Infirmorum',
    summary:
      'A responsive hospital website with appointment and contact functionality, built to provide patients with accessible healthcare information.',
    stack: 'React, Vite, Node.js, Express',
    live: 'https://salusinfirmorum.org/',
    code: 'https://github.com/Azuka-ekene/Salus-Infirmorium',
  },
  {
    name: 'Linux, Bash & Networking',
    summary:
      'A hands-on DevOps assignment covering Linux administration, Bash scripting and networking fundamentals.',
    stack: 'Linux, Bash, Networking',
    live: '',
    code: 'https://github.com/Azuka-ekene/assignment-1-linux-bash-networking',
  },
  {
    name: 'Docker Diagnostic CLI',
    summary:
      'A command-line diagnostic tool built to inspect Docker environments and support container troubleshooting.',
    stack: 'Docker, CLI, DevOps',
    live: '',
    code: 'https://github.com/Azuka-ekene/assignment-2-docker-diagnostic-cli',
  },
  {
    name: 'Lendsqr admin console',
    summary: 'A lending-platform admin console, built as a front-end showcase.',
    stack: 'React',
    live: '',
    code: '',
  },
  {
    name: 'Oathlify',
    summary: 'Product screens, marketing pages and an admin dashboard.',
    stack: 'Figma, React',
    live: '',
    code: '',
  },
]
