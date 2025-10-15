// Mission definitions for Nmap Commander

export const missions = [
  // BEGINNER MISSIONS (Level 1-5)
  {
    id: 'mission_001',
    title: 'First Scan',
    difficulty: 'beginner',
    description: 'Your first mission! Scan the target 192.168.1.100 to discover what services are running.',
    story: 'A client needs you to check their server. Start with a basic scan.',
    hint: 'Use: nmap <target>',
    requirements: {
      target: '192.168.1.100',
    },
    rewards: {
      xp: 50,
      gold: 10,
    },
    unlockLevel: 1,
  },
  {
    id: 'mission_002',
    title: 'Service Discovery',
    difficulty: 'beginner',
    description: 'Scan 192.168.1.100 and detect service versions.',
    story: 'The client wants to know what versions of software are running. Use service detection.',
    hint: 'Add the -sV flag for version detection',
    requirements: {
      target: '192.168.1.100',
      flags: ['-sV'],
    },
    rewards: {
      xp: 75,
      gold: 15,
      unlockItem: 'glasses',
    },
    unlockLevel: 1,
  },
  {
    id: 'mission_003',
    title: 'Port Specification',
    difficulty: 'beginner',
    description: 'Scan only port 80 on target 10.0.0.50.',
    story: 'We suspect a web server is running. Check only the HTTP port.',
    hint: 'Use -p 80 to specify port 80',
    requirements: {
      target: '10.0.0.50',
      ports: '80',
    },
    rewards: {
      xp: 60,
      gold: 12,
    },
    unlockLevel: 2,
  },
  {
    id: 'mission_004',
    title: 'Multiple Ports',
    difficulty: 'beginner',
    description: 'Scan ports 22, 80, and 443 on 192.168.1.100.',
    story: 'Check the SSH and web services simultaneously.',
    hint: 'Use -p 22,80,443 for multiple specific ports',
    requirements: {
      target: '192.168.1.100',
      ports: '22,80,443',
    },
    rewards: {
      xp: 80,
      gold: 18,
      unlockItem: 'tshirt',
    },
    unlockLevel: 2,
  },
  {
    id: 'mission_005',
    title: 'Operating System Detection',
    difficulty: 'beginner',
    description: 'Identify the operating system of 192.168.1.100.',
    story: 'The client wants to verify what OS their server is running.',
    hint: 'Use the -O flag for OS detection',
    requirements: {
      target: '192.168.1.100',
      flags: ['-O'],
    },
    rewards: {
      xp: 90,
      gold: 20,
    },
    unlockLevel: 3,
  },

  // INTERMEDIATE MISSIONS (Level 5-15)
  {
    id: 'mission_006',
    title: 'Stealth Scan',
    difficulty: 'intermediate',
    description: 'Perform a SYN stealth scan on 172.16.0.10.',
    story: 'This is a sensitive target. Use a stealth scan to avoid detection.',
    hint: 'Use -sS for SYN stealth scan',
    requirements: {
      target: '172.16.0.10',
      scanType: 'syn-stealth',
      flags: ['-sS'],
    },
    rewards: {
      xp: 120,
      gold: 30,
      unlockItem: 'jacket',
    },
    unlockLevel: 5,
  },
  {
    id: 'mission_007',
    title: 'UDP Services',
    difficulty: 'intermediate',
    description: 'Scan UDP ports on 10.0.0.20.',
    story: 'Some services only run on UDP. Check for UDP services.',
    hint: 'Use -sU for UDP scan',
    requirements: {
      target: '10.0.0.20',
      scanType: 'udp',
      flags: ['-sU'],
    },
    rewards: {
      xp: 130,
      gold: 35,
    },
    unlockLevel: 6,
  },
  {
    id: 'mission_008',
    title: 'Aggressive Scan',
    difficulty: 'intermediate',
    description: 'Run an aggressive scan on 192.168.1.100 to gather maximum information.',
    story: 'The client needs all possible information. Use aggressive scanning.',
    hint: 'The -A flag enables aggressive scan (OS, version, scripts, traceroute)',
    requirements: {
      target: '192.168.1.100',
      flags: ['-A'],
    },
    rewards: {
      xp: 150,
      gold: 40,
      unlockItem: 'headphones',
    },
    unlockLevel: 7,
  },
  {
    id: 'mission_009',
    title: 'Skip Host Discovery',
    difficulty: 'intermediate',
    description: 'Scan 10.0.0.99 but skip the host discovery phase.',
    story: 'The firewall blocks ping probes. Assume the host is up.',
    hint: 'Use -Pn to skip host discovery',
    requirements: {
      target: '10.0.0.99',
      flags: ['-Pn'],
    },
    rewards: {
      xp: 110,
      gold: 28,
    },
    unlockLevel: 8,
  },
  {
    id: 'mission_010',
    title: 'Fast Scan',
    difficulty: 'intermediate',
    description: 'Perform a fast aggressive scan on 172.16.0.50 using T4 timing.',
    story: 'Time is critical. Use aggressive timing to scan quickly.',
    hint: 'Use -T4 for aggressive timing',
    requirements: {
      target: '172.16.0.50',
      flags: ['-T4'],
    },
    rewards: {
      xp: 140,
      gold: 38,
    },
    unlockLevel: 9,
  },
  {
    id: 'mission_011',
    title: 'Port Range Scan',
    difficulty: 'intermediate',
    description: 'Scan ports 1-1000 on target 192.168.1.100.',
    story: 'Check the first 1000 ports for any hidden services.',
    hint: 'Use -p 1-1000 to specify a port range',
    requirements: {
      target: '192.168.1.100',
      ports: '1-1000',
    },
    rewards: {
      xp: 160,
      gold: 45,
      unlockItem: 'mohawk',
    },
    unlockLevel: 10,
  },

  // ADVANCED MISSIONS (Level 15-25)
  {
    id: 'mission_012',
    title: 'Script Scanning',
    difficulty: 'advanced',
    description: 'Run default NSE scripts on 192.168.1.100.',
    story: 'Use Nmap Scripting Engine to detect vulnerabilities.',
    hint: 'Use --script default',
    requirements: {
      target: '192.168.1.100',
      flags: ['--script'],
    },
    rewards: {
      xp: 200,
      gold: 60,
    },
    unlockLevel: 15,
  },
  {
    id: 'mission_013',
    title: 'Stealth and Speed',
    difficulty: 'advanced',
    description: 'Perform a SYN scan with aggressive timing on 10.0.0.77.',
    story: 'Fast but stealthy - combine SYN scan with aggressive timing.',
    hint: 'Combine -sS and -T4 flags',
    requirements: {
      target: '10.0.0.77',
      scanType: 'syn-stealth',
      flags: ['-sS', '-T4'],
    },
    rewards: {
      xp: 180,
      gold: 55,
    },
    unlockLevel: 16,
  },
  {
    id: 'mission_014',
    title: 'Complete Reconnaissance',
    difficulty: 'advanced',
    description: 'Perform aggressive scan with service detection on 192.168.1.100.',
    story: 'Gather complete intelligence: OS, services, versions, and scripts.',
    hint: 'Combine -A and -sV flags',
    requirements: {
      target: '192.168.1.100',
      flags: ['-A', '-sV'],
    },
    rewards: {
      xp: 220,
      gold: 70,
      unlockItem: 'cap',
    },
    unlockLevel: 18,
  },
  {
    id: 'mission_015',
    title: 'Paranoid Scan',
    difficulty: 'advanced',
    description: 'Scan 172.16.0.99 with paranoid timing to avoid IDS detection.',
    story: 'This target has sophisticated intrusion detection. Be extremely slow.',
    hint: 'Use -T0 for paranoid (slowest) timing',
    requirements: {
      target: '172.16.0.99',
      flags: ['-T0'],
    },
    rewards: {
      xp: 250,
      gold: 80,
    },
    unlockLevel: 20,
  },

  // EXPERT MISSIONS (Level 25+)
  {
    id: 'mission_016',
    title: 'The Perfect Scan',
    difficulty: 'expert',
    description: 'Perform a comprehensive scan: SYN stealth, service versions, OS detection, skip ping, specific ports 21-443.',
    story: 'The ultimate penetration test. Show off everything you learned.',
    hint: 'Combine -sS -sV -O -Pn -p 21-443',
    requirements: {
      target: '10.0.0.1',
      scanType: 'syn-stealth',
      flags: ['-sS', '-sV', '-O', '-Pn'],
      ports: '21-443',
    },
    rewards: {
      xp: 500,
      gold: 200,
      unlockItem: 'long',
    },
    unlockLevel: 25,
  },
  {
    id: 'mission_017',
    title: 'Ghost Protocol',
    difficulty: 'expert',
    description: 'Ultra-stealth scan with SYN, skip ping, slow timing on 192.168.100.100.',
    story: 'Maximum stealth required. Invisible penetration test.',
    hint: 'Combine -sS -Pn -T1',
    requirements: {
      target: '192.168.100.100',
      scanType: 'syn-stealth',
      flags: ['-sS', '-Pn', '-T1'],
    },
    rewards: {
      xp: 400,
      gold: 150,
    },
    unlockLevel: 30,
  },
  {
    id: 'mission_018',
    title: 'Vulnerability Hunter',
    difficulty: 'expert',
    description: 'Use vuln scripts to find security issues on 172.16.100.50.',
    story: 'Client needs a full vulnerability assessment.',
    hint: 'Use --script vuln',
    requirements: {
      target: '172.16.100.50',
      flags: ['--script'],
    },
    rewards: {
      xp: 450,
      gold: 180,
    },
    unlockLevel: 35,
  },
  {
    id: 'mission_019',
    title: 'The Final Challenge',
    difficulty: 'expert',
    description: 'Comprehensive scan: aggressive, service detection, all 65535 ports on 10.10.10.10.',
    story: 'The ultimate test of a network security professional.',
    hint: 'Use -A -sV -p- (all ports)',
    requirements: {
      target: '10.10.10.10',
      flags: ['-A', '-sV'],
      ports: '1-65535',
    },
    rewards: {
      xp: 1000,
      gold: 500,
    },
    unlockLevel: 40,
  },
];

// Get missions available at current level
export const getAvailableMissions = (level, completedMissionIds) => {
  return missions.filter(
    m => m.unlockLevel <= level && !completedMissionIds.includes(m.id)
  );
};

// Get mission by ID
export const getMissionById = (id) => {
  return missions.find(m => m.id === id);
};

// Get difficulty color
export const getDifficultyColor = (difficulty) => {
  switch (difficulty) {
    case 'beginner': return '#4CAF50';
    case 'intermediate': return '#FF9800';
    case 'advanced': return '#F44336';
    case 'expert': return '#9C27B0';
    default: return '#757575';
  }
};
