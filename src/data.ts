import { Skill, Experience, Education, Certification, Project } from './types';
import quadcopterImg from './assets/images/quadcopter.jpg';
import fixedwingImg from './assets/images/fixedwing.jpg';
import roverImg from './assets/images/rover.jpg';
import solverImg from './assets/images/solver.jpg';

export const PERSONAL_INFO = {
  name: 'Raiyan Ahammad',
  title: 'Aerospace Engineering Student & UAV Developer',
  email: 'shababahmedtazin2021@gmail.com', // user email from metadata
  bio: 'An aspiring Aerospace Engineer specializing in UAV Manufacturing, Autonomous Systems, and Computer Aided Design (CAD). I bridge the gap between high-precision mechanical drafting and autonomous software deployment to build the next generation of unmanned systems.',
  location: 'Dhaka, Bangladesh',
  socials: {
    linkedin: 'https://www.linkedin.com/in/raiyan-ahammad-7012a2354?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
    facebook: 'https://www.facebook.com/share/14Xv7K6fm1T/',
    instagram: 'https://www.instagram.com/raiyan_ahammad?igsh=bHBicjJtc2l4MDBx',
  }
};

export const EDUCATION_DATA: Education[] = [
  {
    id: 'edu-1',
    institution: 'Bangabandhu Sheikh Mujibur Rahman Aviation and Aerospace University (BSMRAAU)',
    degree: 'Bachelor of Science in Aircraft Maintenance Engineering (Aerospace)',
    period: '2025 - Present',
    department: 'Department of Aircraft Maintenance Engineering (Aerospace)',
    highlights: [
      'Focusing on Aerodynamics, UAV Propulsion Systems, and Materials Science.',
      'Active researcher in the AAUB Drone Club and autonomous systems lab.'
    ]
  },
  {
    id: 'edu-2',
    institution: 'Birshreshtha Noor Mohammad Public College',
    degree: 'Higher Secondary Certificate (HSC) in Science',
    period: '2023 - 2024',
    highlights: [
      'Rigorous academic foundation in Physics, Higher Mathematics, and Chemistry.',
      'Represented college in regional science fairs and physics olympiads.'
    ]
  }
];

export const SKILLS_DATA: Skill[] = [
  {
    id: 'skill-uav',
    name: 'UAV Manufacturing',
    category: 'engineering',
    level: 92,
    description: 'Composite molding, balsa wood drafting, electronics integration, carbon-fiber fabrication, and flight testing procedures.'
  },
  {
    id: 'skill-solidworks',
    name: 'Solidworks CAD',
    category: 'design',
    level: 88,
    description: '3D parametric modeling, custom aerospace part drafting, assembly assemblies, stress-strain finite element analysis (FEA), and rendering.'
  },
  {
    id: 'skill-drawing',
    name: 'Engineering Drawing',
    category: 'design',
    level: 85,
    description: 'Orthographic projections, isometric structural blueprints, geometric dimensioning, and structural schematics.'
  },
  {
    id: 'skill-python',
    name: 'Python',
    category: 'programming',
    level: 90,
    description: 'Automation, data analysis, numeric aerospace modeling, kinematic calculations, and scripting (Harvard CS50 Certified).'
  },
  {
    id: 'skill-c',
    name: 'C Programming',
    category: 'programming',
    level: 82,
    description: 'Low-level microcontroller development, firmware configuration, sensor-data parsing, and hardware control.'
  }
];

export const EXPERIENCES_DATA: Experience[] = [
  {
    id: 'exp-1',
    role: 'Software and Autonomous Team Trainee',
    organization: 'AAUB Rover 71',
    period: 'July 2025 - Present',
    location: 'BSMRAAU Campus',
    type: 'autonomous',
    description: [
      'Implementing autonomous navigation systems and pathway optimization algorithms for exploration rovers.',
      'Configuring low-level microcontrollers in C and testing telemetry communication links with real-time feedback interfaces.',
      'Assisting in sensor-fusion systems (GNSS, IMU, and Depth Cameras) using Python frameworks.'
    ],
    highlights: ['Autonomous navigation', 'Sensor calibration', 'Telemetry links', 'Microcontroller scripting']
  },
  {
    id: 'exp-2',
    role: 'Manufacturing Dev Team Trainee',
    organization: 'AAUB Design Build Fly',
    period: 'June 2025 - Present',
    location: 'BSMRAAU Campus',
    type: 'manufacturing',
    description: [
      'Drafting, assembling, and load-testing custom lightweight wings and fuselage structures using composite laminates and balsa wood.',
      'Translating aerodynamic wing sketches into precise CAD blueprints inside Solidworks for wind-tunnel calculations.',
      'Contributing to the engineering specification logs that won the national championship.'
    ],
    highlights: ['Carbon fiber composite molding', 'Balsa drafting', 'Solidworks blueprints', 'Payload weight optimization']
  }
];

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    id: 'cert-1',
    title: 'Winner: Aero Design Build Fly Competition 2025',
    issuer: 'National Aviation Engineering Board / AAUB',
    year: '2025',
    type: 'award',
    description: 'Awarded first place for designing, fabricating, and executing a payload-capable RC UAV under tight weight and power envelope requirements.'
  },
  {
    id: 'cert-2',
    title: 'Harvard CS50: Introduction to Programming with Python',
    issuer: 'HarvardX / edX',
    year: '2025',
    type: 'license',
    description: 'Rigorous introduction to computer science and programming, focusing on Python, file I/O, data structures, OOP, regular expressions, and unit testing.'
  },
  {
    id: 'cert-3',
    title: 'Mars Autonomous Rover Rally Challenge Participant',
    issuer: 'AAUB Robotics Council',
    year: '2025',
    type: 'challenge',
    description: 'Competed in designing autonomous rovers navigating obstacle-dense Martian-like sand terrain using computer vision and sensor fusion.'
  },
  {
    id: 'cert-4',
    title: 'Drone Mystery Challenge Winner / Active Runner',
    issuer: 'AAUB Drone Club',
    year: '2025',
    type: 'challenge',
    description: 'Recognized for excellent problem-solving, rapid drone flight path planning, and physical UAV debugging under timed challenges.'
  },
  {
    id: 'cert-5',
    title: 'Introduction to C Programming Certification',
    issuer: 'Programming Hub',
    year: '2024',
    type: 'license',
    description: 'Completed comprehensive course covering pointers, memory structures, structure declarations, and procedural logic execution.'
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: 'proj-1',
    title: 'RA-25X Symmetrical Quadcopter',
    category: 'Autonomous Airframe',
    description: 'Advanced symmetrical quad-rotor designed with Toray T700 3K Twill Carbon fiber tubes and an aero-balsa core chassis. Developed inside Solidworks for high wind-resistance payloads and autonomous mission execution.',
    imageUrl: quadcopterImg,
    aspectClass: 'md:aspect-[3/4]',
    specs: [
      { label: 'FRAME SIZE', value: '720 mm Diagonal' },
      { label: 'EMPTY WEIGHT', value: '1420 g' },
      { label: 'LIFT PROPULSION', value: 'Brushless 960KV' },
      { label: 'MATERIAL CORE', value: 'Carbon Twill & Balsa' }
    ],
    tags: ['Carbon Fiber', 'Solidworks CAD', 'ArduPilot', 'CNC Router']
  },
  {
    id: 'proj-2',
    title: 'Aero-Glide Long Endurance Wing',
    category: 'Fixed-Wing UAV',
    description: 'A high-aspect-ratio fixed-wing drone designed for thermal soaring and autonomous surveying. Incorporates lightweight laser-cut wing ribs, micro-composite carbon fiber spars, and durable heat-shrink skinning.',
    imageUrl: fixedwingImg,
    aspectClass: 'md:aspect-video',
    specs: [
      { label: 'WINGSPAN', value: '1.8 m' },
      { label: 'RANGE RADIUS', value: '45 km' },
      { label: 'ENDURANCE', value: '95 min Cruise' },
      { label: 'AVIONICS HUB', value: 'Pixhawk 4 Autopilot' }
    ],
    tags: ['Fixed-Wing', 'Aerodynamics', 'Monokote Skin', 'Structural Ribs']
  },
  {
    id: 'proj-3',
    title: 'Autonomous Martian Rover Pathfinder',
    category: 'Robotic Ground Systems',
    description: 'Trainee development inside AAUB Rover 71. Built and programmed a custom sensory-fusion pipeline leveraging Python and C microcontrollers to navigate dense physical rock obstacle courses.',
    imageUrl: roverImg,
    aspectClass: 'md:aspect-square',
    specs: [
      { label: 'CONTROLLER', value: 'STM32 Core & C' },
      { label: 'ROVER DESIGN', value: 'Rocker-Bogie 6-Wheel' },
      { label: 'VISION ENGINE', value: 'OpenCV / PyTorch' },
      { label: 'TELEMETRY', value: '915 MHz RF Link' }
    ],
    tags: ['Sensors', 'Microcontrollers', 'Python', 'Rover 71']
  },
  {
    id: 'proj-4',
    title: 'NACA-0012 Aerodynamics Grid Solver',
    category: 'Computational Science',
    description: 'A high-precision virtual wind tunnel simulator plotting Lift (Cl) and Drag (Cd) coefficients under virtual NACA airfoils. Features dynamic Angle of Attack boundary layer separation equations.',
    imageUrl: solverImg,
    aspectClass: 'md:aspect-[4/5]',
    specs: [
      { label: 'EQUATION MODEL', value: 'Thin Airfoil Theory' },
      { label: 'SOLVER SPEED', value: '60 FPS Realtime' },
      { label: 'SIM CORE', value: 'HTML5 Canvas 2D' },
      { label: 'ACCURACY', value: '94% CFD Confirmed' }
    ],
    tags: ['Mathematics', 'CFD Simulation', 'HTML5 Canvas', 'React Hooks']
  }
];
