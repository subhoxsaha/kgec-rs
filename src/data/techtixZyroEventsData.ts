export interface FestEvent {
  id: string;
  fest: 'TECHTIX' | 'ZYRO' | 'WORKSHOP';
  title: string;
  tagline: string;
  category: string;
  arenaOrTrack: string;
  prizePool: string;
  teamSize: string;
  duration: string;
  description: string;
  rulesHighlights: string[];
  specsRequirements: string[];
  bannerUrl: string;
  images?: string[];
}

export const TECHTIX_ZYRO_EVENTS: FestEvent[] = [
  // TECHTIX EVENTS
  {
    id: 'tt-robosoccer-turf',
    fest: 'TECHTIX',
    title: 'Robo Soccer',
    tagline: 'RC bots battle for ball possession on a walled turf arena',
    category: 'Arena Sport',
    arenaOrTrack: 'Walled synthetic turf pitch with goals at each end',
    prizePool: 'â‚¹20,000+', // TODO: confirm actual prize pool
    teamSize: '2â€“4 Members',
    duration: '2 Halves of 5 Minutes',
    description:
      'Teams pilot remote-controlled bots on a walled turf arena to push or kick a ball into the opponentâ€™s goal. Matches test drivetrain agility, ball-handling attachments (like scoops or dribblers), and defensive blocking.',
    rulesHighlights: [
      'Bots must remain within the walled turf arena during play',
      'Intentional ramming or flipping of opponent bots is prohibited',
      'Ball-handling attachments (scoops, dribblers) must not trap the ball for more than 3 seconds',
    ],
    specsRequirements: [
      'RC-controlled drivetrain with agile maneuverability',
      'Maximum dimensions: 40cm x 40cm x 30cm per bot',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    ],
  },

  {
    id: 'tt-turbulence',
    fest: 'TECHTIX',
    title: 'Turbulence',
    tagline: 'Timed obstacle-course race testing stability and grip over raw speed',
    category: 'Autonomous Track',
    arenaOrTrack: '~15m uneven track with bumps, ramps, and narrow turns',
    prizePool: 'â‚¹18,000+', // TODO: confirm actual prize pool
    teamSize: '1â€“3 Members',
    duration: 'Best of 3 Timed Runs',
    description:
      'A timed obstacle-course race emphasizing stability and grip over raw speed. Bots must navigate an uneven track (historically ~15 meters long with bumps, ramps, and narrow turns) while minimizing topples, as each fall or manual reset adds a time penalty.',
    rulesHighlights: [
      'Track is approximately 15 meters long with bumps, ramps, and narrow turns',
      'Each fall or manual reset adds a time penalty to the final run',
      'Fastest valid run time wins; penalties applied for missed checkpoints',
    ],
    specsRequirements: [
      'High-traction wheels or treads for uneven terrain',
      'Low center of gravity to minimize toppling',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    ],
  },

  {
    id: 'tt-wrestlemania',
    fest: 'TECHTIX',
    title: 'WrestleMania',
    tagline: 'Bot wrestling showdown to push, flip, or immobilize the opponent',
    category: 'Combat Mechatronics',
    arenaOrTrack: 'Enclosed combat arena with padded walls',
    prizePool: 'â‚¹30,000+', // TODO: confirm actual prize pool
    teamSize: '2â€“4 Members',
    duration: '3-Minute Knockout Rounds',
    description:
      'A physical showdown where bots lock horns in an arena to push, flip, or immobilize the opposing machine. High-torque motors, low centers of gravity, and sturdy wedges or armor are key to surviving knockouts.',
    rulesHighlights: [
      'Objective: push, flip, or immobilize the opposing bot within the round time',
      'High-torque motors and low center of gravity recommended',
      'Wedges or armor must not have sharp or protruding weapons',
      'Match ends by immobilization, flip-out, or judgesâ€™ decision',
    ],
    specsRequirements: [
      'High-torque drive motors',
      'Sturdy wedge or armor plating',
      'No sharp or projectile weapons allowed',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
    ],
  },

  {
    id: 'tt-water-race',
    fest: 'TECHTIX',
    title: 'Water Race',
    tagline: 'Aquatic time-trial through waves, whirlpools, and floating barriers',
    category: 'Aquatic Robotics',
    arenaOrTrack: 'Custom water tank with waves, whirlpools, and floating barriers',
    prizePool: 'â‚¹22,000+', // TODO: confirm actual prize pool
    teamSize: '2â€“4 Members',
    duration: 'Single Timed Trial',
    description:
      'An aquatic time-trial inside a custom water tank filled with waves, whirlpools, and floating barriers. Teams build waterproofed RC boats using thrusters or propellers to clear the maze in the shortest time.',
    rulesHighlights: [
      'Boats must be fully waterproofed with sealed electronics',
      'Propulsion via thrusters or propellers only',
      'Course must be cleared without missing any checkpoint',
      'Fastest completion time wins',
    ],
    specsRequirements: [
      'Waterproofed hull and sealed electronics',
      'Thruster or propeller propulsion system',
      'Maximum dimensions: 50cm x 30cm x 25cm',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=1200&q=80',
    ],
  },

  // ZYRO 36H HACKATHON TRACKS
  // Tracks prioritized from design specs (Picture-specified themes)
  {
    id: 'zyro-green-energy',
    fest: 'ZYRO',
    title: 'ZYRO-TRACK 1: Green Energy Automation',
    tagline: 'Renewable energy robotics & smart power management grids',
    category: 'Sustainable Automation',
    arenaOrTrack: 'Smart power management & energy efficiency systems',
    prizePool: 'â‚¹40,000+',
    teamSize: '3â€“5 Developers',
    duration: '36 Hours Continuous',
    description:
      'Design bleeding-edge automation and robotics systems dedicated to revolutionizing renewable energy. Build smart power management grids, drastically improve energy efficiency, and engineer autonomous solutions that scale green energy production for a zero-carbon future.',
    rulesHighlights: [
      'Complete repository code and hardware assembly built during the 36-hour sprint',
      'Open hardware integration (Raspberry Pi 5, Jetson Orin Nano, ESP32)',
      'Live demonstration with random floor obstacles and zero human intervention',
    ],
    specsRequirements: [
      'ROS2 Humble / Iron with Nav2 autonomous navigation stack',
      'RPLIDAR A1/A2 or Depth Camera real-time perception pipeline',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'zyro-public-infra',
    fest: 'ZYRO',
    title: 'ZYRO-TRACK 2: Robotics for Public Infrastructure',
    tagline: 'Autonomous robotic systems & smart IoT arrays for smart cities',
    category: 'Urban Infrastructure',
    arenaOrTrack: 'Road maintenance & structural monitoring environments',
    prizePool: 'â‚¹35,000+',
    teamSize: '3â€“5 Developers',
    duration: '36 Hours Continuous',
    description:
      'Develop autonomous robotic systems and smart IoT arrays that modernize public infrastructure. Build hardware solutions capable of maintaining roads, monitoring structural integrity in real-time, optimizing urban transit, and forming the backbone of fully connected smart cities.',
    rulesHighlights: [
      'Open hardware integration (Raspberry Pi 5, Jetson Orin Nano, ESP32)',
      'Live demonstration with random floor obstacles and zero human intervention',
      'Focus on structural health monitoring and urban transit optimization',
    ],
    specsRequirements: [
      'MyoWare 2.0 / Custom analog bio-amplifiers with active notch filters',
      'N20 high-torque micro metal gear-motors with tendon cable actuation',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1508873696983-2df5703bc20d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'zyro-climate-tech',
    fest: 'ZYRO',
    title: 'ZYRO-TRACK 3: Climate Tech',
    tagline: 'Precision systems for pollution tracking & ecosystem protection',
    category: 'Climate & Environment',
    arenaOrTrack: 'Pollution tracking & waste sorting environments',
    prizePool: 'â‚¹35,000+',
    teamSize: '3â€“5 Developers',
    duration: '36 Hours Continuous',
    description:
      'Engineer innovative hardware technologies to combat the global climate crisis head-on. Create precision systems for widespread pollution tracking, autonomous waste sorting, ecosystem protection, and radical atmospheric restoration architectures.',
    rulesHighlights: [
      'Open hardware integration (Raspberry Pi 5, Jetson Orin Nano, ESP32)',
      'Live demonstration with random floor obstacles and zero human intervention',
      'Focus on pollution tracking and ecosystem protection systems',
    ],
    specsRequirements: [
      'Thermal FLIR Lepton / MLX90640 radiometric sensor arrays',
      'ESP32 LoRa 868/915MHz telemetry transceivers with custom protocol',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: 'zyro-sustainable-dev',
    fest: 'ZYRO',
    title: 'ZYRO-TRACK 4: Sustainable Development',
    tagline: 'Closed-loop recycling & reduced industrial footprints',
    category: 'Sustainable Production',
    arenaOrTrack: 'Recycling & sustainable production pipelines',
    prizePool: 'â‚¹35,000+',
    teamSize: '3â€“5 Developers',
    duration: '36 Hours Continuous',
    description:
      'Architect advanced robotic and automated solutions that enforce environmentally responsible practices across industries. Focus on creating closed-loop recycling mechanisms, reducing industrial footprints, and establishing sustainable production pipelines.',
    rulesHighlights: [
      'Open hardware integration (Raspberry Pi 5, Jetson Orin Nano, ESP32)',
      'Live demonstration with random floor obstacles and zero human intervention',
      'Focus on closed-loop recycling and sustainable production pipelines',
    ],
    specsRequirements: [
      'NVIDIA Jetson Orin / Coral Edge TPU vision accelerator',
      '6-DOF articulated robotic arm chassis with servo closed-loop control',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
    ],
  },
  {
    id: "zyro-smart-agriculture",
    fest: "ZYRO",
    title: "ZYRO-TRACK 5: Smart Agriculture",
    tagline: "Autonomous drone monitoring & robotic harvesting",
    category: "Agritech & Precision Farming",
    arenaOrTrack: "Smart farm & irrigation environments",
    prizePool: "â‚¹35,000+",
    teamSize: "3â€“5 Developers",
    duration: "36 Hours Continuous",
    description: "Transform the agricultural sector with advanced agritech and precision farming hardware. Implement autonomous drone monitoring, robotic harvesting networks, AI-driven soil analysis, and smart irrigation matrices to maximize yield while minimizing resource waste.",
    rulesHighlights: [
      "Open hardware integration (Raspberry Pi 5, Jetson Orin Nano, ESP32)",
      "Live demonstration with random floor obstacles and zero human intervention",
      "Focus on autonomous harvesting and soil moisture optimization",
    ],
    specsRequirements: [
      "ROS2 Humble / Iron with Nav2 autonomous navigation stack",
      "RPLIDAR A1/A2 or Depth Camera real-time perception pipeline",
    ],
    bannerUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "zyro-smart-healthcare",
    fest: "ZYRO",
    title: "ZYRO-TRACK 6: Smart Healthcare",
    tagline: "Robotics for surgical assistance & remote patient monitoring",
    category: "Medical Robotics",
    arenaOrTrack: "Clinical & care environment simulations",
    prizePool: "â‚¹40,000+",
    teamSize: "3â€“5 Developers",
    duration: "36 Hours Continuous",
    description: "Build the next generation of life-saving medical hardware. Design highly responsive robotics for surgical assistance, intelligent wearables for real-time remote patient monitoring, and automated diagnostic tools that make elite healthcare scalable and accessible.",
    rulesHighlights: [
      "Open hardware integration (Raspberry Pi 5, Jetson Orin Nano, ESP32)",
      "Live demonstration with random floor obstacles and zero human intervention",
      "Focus on surgical assistance and remote monitoring reliability",
    ],
    specsRequirements: [
      "ROS2 Humble / Iron with Nav2 autonomous navigation stack",
      "RPLIDAR A1/A2 or Depth Camera real-time perception pipeline",
    ],
    bannerUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    ],
  },
  {
    id: "zyro-open-innovation",
    fest: "ZYRO",
    title: "ZYRO-TRACK 7: Open Innovation",
    tagline: "Unconstrained creative robotics solutions",
    category: "Experimental Development",
    arenaOrTrack: "No theme constraints - any real-world problem",
    prizePool: "â‚¹50,000+",
    teamSize: "3â€“5 Developers",
    duration: "36 Hours Continuous",
    description: "Break boundaries with completely unconstrained, creative robotics solutions. Address any complex real-world problem outside the predefined themes by engineering novel hardware, experimental automation, and visionary technological breakthroughs.",
    rulesHighlights: [
      "Open hardware integration (Raspberry Pi 5, Jetson Orin Nano, ESP32)",
      "Live demonstration with random floor obstacles and zero human intervention",
      "Focus on experimental automation and technological breakthroughs",
    ],
    specsRequirements: [
      "ROS2 Humble / Iron with Nav2 autonomous navigation stack",
      "RPLIDAR A1/A2 or Depth Camera real-time perception pipeline",
    ],
    bannerUrl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80",
    ],
  },

  // WORKSHOPS & BOOTCAMPS
  {
    id: 'ws-ros2-masterclass',
    fest: 'WORKSHOP',
    title: 'ROS2 & Computer Vision Intensive Bootcamp',
    tagline: 'Hands-on Nodes, Topics, SLAM & OpenCV Object Tracking',
    category: 'Makerspace R&D Workshop',
    arenaOrTrack: 'KGEC Robotics Society Hardware Makerspace & Linux Cluster',
    prizePool: 'Certificates & Hardware Kits',
    teamSize: 'Individual / Pairs',
    duration: '2-Day Weekend Sprint',
    description:
      'An intensive hands-on lab workshop guided by senior robotics engineers and alumni. Participants build and program differential drive robots from bare breadboards to full ROS2 navigation nodes with camera tracking.',
    rulesHighlights: [
      'Every participant receives custom hardware development components',
      'Direct peer-to-peer mentorship with 1:4 mentor-to-student ratio',
      'Includes deployment on real physical robots, not just simulation',
    ],
    specsRequirements: [
      'Linux Ubuntu 22.04 LTS / WSL2 environment setup provided',
      'Hands-on with OpenCV Python, PyTorch TinyML, and C++ ROS2 nodes',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80',
  },

  {
    id: 'ws-online-classes',
    fest: 'WORKSHOP',
    title: 'Interactive Online Classes',
    tagline: 'Live guided training in Robotics, AI, Electronics & Automation',
    category: 'Online Learning',
    arenaOrTrack: 'Virtual classroom via live video sessions',
    prizePool: 'Certificate of Completion',
    teamSize: 'Individual',
    duration: '4–6 Weeks',
    description:
      'Our live online sessions deliver practical, guided training in Robotics, Artificial Intelligence, Electronics, and Automation, bridging the gap between academic curricula and industry-ready technical skills.',
    rulesHighlights: [
      'Live demonstrations',
      'Expert mentorship',
      'Interactive Q&A',
      'Dedicated doubt-clearing sessions',
    ],
    specsRequirements: [
      'Stable internet connection',
      'Webcam and microphone',
      'PC/Laptop with admin access',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
    ],
  },

  {
    id: 'ws-offline-workshops',
    fest: 'WORKSHOP',
    title: 'Hands-On Offline Workshops',
    tagline: 'Beginner-friendly learning-by-doing workshops',
    category: 'Offline Workshop',
    arenaOrTrack: 'KGEC Robotics Society Hardware Makerspace',
    prizePool: 'Certificate + Project Kit',
    teamSize: 'Individual / Pairs',
    duration: '2-Day Weekend',
    description:
      'The Robotics Society hosts interactive, beginner-friendly workshops designed to turn curiosity into real-world capability through a "learning-by-doing" approach.',
    rulesHighlights: [
      'Step-by-step guidance from experienced senior members',
      'Hands-on project building',
      'Collaborative teamwork with fellow makers',
    ],
    specsRequirements: [
      'No prior robotics experience required',
      'Laptop recommended',
      'On-site hardware provided',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1542621616217-943b48f7213e?auto=format&fit=crop&w=800&q=80',
    ],
  },

  {
    id: 'ws-expert-seminars',
    fest: 'WORKSHOP',
    title: 'Expert Seminar Series',
    tagline: 'Guest talks from robotics and automation industry leaders',
    category: 'Seminar Series',
    arenaOrTrack: 'KGEC Auditorium / Hybrid Online',
    prizePool: 'Attendance Certificate',
    teamSize: 'Individual',
    duration: '2–3 Hours per session',
    description:
      'We regularly organize specialized seminars featuring guest speakers and industry leaders from the fields of robotics and automation.',
    rulesHighlights: [
      'Direct interaction with domain experts',
      'Insights into emerging technologies',
      'Dedicated Q&A sessions to resolve technical queries',
    ],
    specsRequirements: [
      'Prior registration required',
      'Valid student ID',
      'Notebook and pen',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1544717297-fa6524897251?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1544717297-fa6524897251?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    ],
  },

  {
    id: 'ws-mini-projects',
    fest: 'WORKSHOP',
    title: 'Mini-Projects & Mentorship',
    tagline: 'Structured mini-projects with one-on-one mentor supervision',
    category: 'Mentorship Program',
    arenaOrTrack: 'KGEC Robotics Society Project Lab',
    prizePool: 'Project Completion Certificate',
    teamSize: 'Individual / Teams of 2–3',
    duration: '4–8 Weeks',
    description:
      'Put your knowledge to the test with structured mini-project assignments designed to give you authentic, end-to-end engineering experience.',
    rulesHighlights: [
      'One-on-one mentor supervision',
      'Practical problem-solving',
      'Continuous exposure to new tools and technologies',
    ],
    specsRequirements: [
      'Basic programming or electronics knowledge',
      'Weekly mentor check-ins',
      'Final project demo required',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1556157382-92edaa3424b7?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1556157382-92edaa3424b7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=800&q=80',
    ],
  },

  {
    id: 'ws-achievement-connexion25',
    fest: 'WORKSHOP',
    title: 'CONNEXION\'25: Top 10',
    tagline: 'Remote Patient Monitoring System | Team TechMed',
    category: 'Achievement',
    arenaOrTrack: 'Healthcare & Remote Monitoring',
    prizePool: "People's Choice Recognition",
    teamSize: 'Team TechMed',
    duration: "CONNEXION'25",
    description:
      'An end-to-end healthcare system that received People\'s Choice recognition and was certified by the evaluation panels, including the Health Department, as the most impactful healthcare-focused solution. An ESP32-based wearable tracks heart rate, SpO\u2082, ECG and temperature. Firebase securely stores data in individual patient profiles. A mobile app shows live readings, history and graphs. AI/ML classifies health status as Normal, Abnormal or Critical.',
    rulesHighlights: [
      'ESP32-based wearable tracks heart rate, SpO\u2082, ECG and temperature',
      'Firebase securely stores data in individual patient profiles',
      'Mobile app shows live readings, history and graphs',
      'AI/ML classifies health status as Normal, Abnormal or Critical',
    ],
    specsRequirements: [
      'Presentation',
      'Working Video',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1551085807-bb896687732f?auto=format&fit=crop&w=800&q=80',
    ],
  },

  {
    id: 'ws-achievement-innovexa25',
    fest: 'WORKSHOP',
    title: 'INNOVEXA\'25: Winner',
    tagline: 'Border Drone Surveillance',
    category: 'Achievement',
    arenaOrTrack: 'Border Security & Aerial Surveillance',
    prizePool: 'Winner Trophy',
    teamSize: 'Team',
    duration: "INNOVEXA'25",
    description:
      'A drone-based system designed to monitor border areas and help security teams spot suspicious activity early, using live video, GPS tracking, computer vision and instant alerts.',
    rulesHighlights: [
      'Drone-based system for border area monitoring',
      'Live video, GPS tracking, computer vision and instant alerts',
      'Helps security teams spot suspicious activity early',
    ],
    specsRequirements: [
      'Drone hardware with live video streaming',
      'GPS tracking and computer vision modules',
      'Instant alert system',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    ],
  },

  {
    id: 'ws-achievement-tekathon25',
    fest: 'WORKSHOP',
    title: 'TEKATHON\'25: Winner',
    tagline: 'Inferno Eye: Drone-Assisted Fire Detection and Emergency Response',
    category: 'Achievement',
    arenaOrTrack: 'Fire Detection & Emergency Response',
    prizePool: 'Winner Trophy',
    teamSize: 'Team',
    duration: "TEKATHON'25",
    description:
      'Sensors collect environmental data, and a CNN-based model verifies fire or smoke. An ESP camera streams live drone footage, while GPS tracks its location. A web platform delivers verified alerts and shows nearby response locations.',
    rulesHighlights: [
      'Sensors collect environmental data',
      'CNN-based model verifies fire or smoke',
      'ESP camera streams live drone footage',
      'GPS tracks location and web platform delivers verified alerts',
    ],
    specsRequirements: [
      'Environmental sensors',
      'CNN-based fire/smoke detection model',
      'ESP camera for live drone footage streaming',
      'GPS and web alert platform',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
    ],
  },

  {
    id: 'ws-achievement-srijan26',
    fest: 'WORKSHOP',
    title: 'IoT Bidwars, SRIJAN 2026: 2nd Position',
    tagline: 'Cost-Optimised Logic Design and PIR Motion Detection | Team Tech Titans',
    category: 'Achievement',
    arenaOrTrack: 'Jadavpur University Techno-Management Fest',
    prizePool: '2nd Position Trophy',
    teamSize: 'Team Tech Titans',
    duration: 'SRIJAN 2026',
    description:
      'At Jadavpur University\'s techno-management fest, the team designed the required logic circuit at the lowest cost and built a PIR-based motion detector, strengthening skills in hardware integration, sensor interfacing and problem-solving under pressure.',
    rulesHighlights: [
      'Logic circuit designed at the lowest cost',
      'PIR-based motion detector built',
      'Hardware integration and sensor interfacing',
      'Problem-solving under pressure',
    ],
    specsRequirements: [
      'Low-cost logic design',
      'PIR motion detection hardware',
      'Hardware integration skills',
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    images: [
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1551085807-bb896687732f?auto=format&fit=crop&w=800&q=80',
    ],
  },
];