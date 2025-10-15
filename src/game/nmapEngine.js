// Nmap command parser and simulator

export const parseNmapCommand = (command) => {
  const parts = command.trim().split(/\s+/);

  if (parts[0] !== 'nmap') {
    return { valid: false, error: 'Command must start with nmap' };
  }

  const parsed = {
    valid: true,
    flags: [],
    target: null,
    scanType: null,
    options: {},
  };

  for (let i = 1; i < parts.length; i++) {
    const part = parts[i];

    // Scan types
    if (part === '-sT') {
      parsed.scanType = 'tcp-connect';
      parsed.flags.push('-sT');
    } else if (part === '-sS') {
      parsed.scanType = 'syn-stealth';
      parsed.flags.push('-sS');
    } else if (part === '-sU') {
      parsed.scanType = 'udp';
      parsed.flags.push('-sU');
    } else if (part === '-sn') {
      parsed.scanType = 'ping';
      parsed.flags.push('-sn');
    } else if (part === '-sV') {
      parsed.options.serviceVersion = true;
      parsed.flags.push('-sV');
    } else if (part === '-O') {
      parsed.options.osDetection = true;
      parsed.flags.push('-O');
    } else if (part === '-A') {
      parsed.options.aggressive = true;
      parsed.options.serviceVersion = true;
      parsed.options.osDetection = true;
      parsed.flags.push('-A');
    } else if (part === '-Pn') {
      parsed.options.skipPing = true;
      parsed.flags.push('-Pn');
    } else if (part.startsWith('-T')) {
      const timing = part.substring(2);
      if (timing >= 0 && timing <= 5) {
        parsed.options.timing = timing;
        parsed.flags.push(part);
      }
    } else if (part === '-p') {
      if (i + 1 < parts.length) {
        parsed.options.ports = parts[++i];
        parsed.flags.push('-p', parts[i]);
      }
    } else if (part.startsWith('-p')) {
      parsed.options.ports = part.substring(2);
      parsed.flags.push(part);
    } else if (part === '-oN' || part === '-oX' || part === '-oG') {
      if (i + 1 < parts.length) {
        parsed.options.outputFormat = part;
        parsed.options.outputFile = parts[++i];
        parsed.flags.push(part, parts[i]);
      }
    } else if (part === '--script') {
      if (i + 1 < parts.length) {
        parsed.options.script = parts[++i];
        parsed.flags.push('--script', parts[i]);
      }
    } else if (part === '-v' || part === '-vv') {
      parsed.options.verbose = part === '-vv' ? 2 : 1;
      parsed.flags.push(part);
    } else if (!part.startsWith('-')) {
      parsed.target = part;
    }
  }

  // Set default scan type
  if (!parsed.scanType) {
    parsed.scanType = 'tcp-connect';
  }

  if (!parsed.target) {
    parsed.valid = false;
    parsed.error = 'No target specified';
  }

  return parsed;
};

// Generate simulated scan results
export const simulateScan = (parsedCommand) => {
  const { target, scanType, options } = parsedCommand;

  const output = [];

  output.push(`Starting Nmap 7.94 ( https://nmap.org ) at ${new Date().toUTCString()}`);
  output.push(`Nmap scan report for ${target}`);

  // Simulate host discovery
  if (!options.skipPing) {
    output.push(`Host is up (0.012s latency).`);
  }

  // Simulate port scan results
  const commonPorts = generatePortResults(scanType, options.ports);

  if (commonPorts.length > 0) {
    output.push('');
    output.push('PORT     STATE SERVICE' + (options.serviceVersion ? '     VERSION' : ''));

    commonPorts.forEach(port => {
      let line = `${port.port.toString().padEnd(8)} ${port.state.padEnd(5)} ${port.service}`;
      if (options.serviceVersion && port.version) {
        line += `     ${port.version}`;
      }
      output.push(line);
    });
  }

  // OS Detection
  if (options.osDetection || options.aggressive) {
    output.push('');
    output.push('OS detection performed. Most likely: Linux 5.x');
    output.push('OS CPE: cpe:/o:linux:linux_kernel:5');
  }

  // Aggressive scan additional info
  if (options.aggressive) {
    output.push('');
    output.push('Network Distance: 2 hops');
    output.push('');
    output.push('TRACEROUTE (using port 80/tcp)');
    output.push('HOP RTT     ADDRESS');
    output.push('1   2.15 ms 192.168.1.1');
    output.push(`2   11.45 ms ${target}`);
  }

  // Script scanning
  if (options.script) {
    output.push('');
    output.push(`NSE: Script scanning ${target}.`);
    output.push(`NSE: Script results for ${options.script}:`);
    output.push('| http-headers:');
    output.push('|   Server: nginx/1.18.0');
    output.push('|   Date: ' + new Date().toUTCString());
  }

  output.push('');
  output.push(`Nmap done: 1 IP address (1 host up) scanned in ${(Math.random() * 5 + 1).toFixed(2)} seconds`);

  return output.join('\n');
};

const generatePortResults = (scanType, portRange) => {
  const ports = [
    { port: 22, service: 'ssh', version: 'OpenSSH 8.2p1 Ubuntu', state: 'open' },
    { port: 80, service: 'http', version: 'nginx 1.18.0', state: 'open' },
    { port: 443, service: 'https', version: 'nginx 1.18.0', state: 'open' },
    { port: 3306, service: 'mysql', version: 'MySQL 8.0.27', state: 'open' },
    { port: 8080, service: 'http-proxy', version: 'Jetty 9.4', state: 'open' },
    { port: 21, service: 'ftp', version: 'vsftpd 3.0.3', state: 'filtered' },
    { port: 25, service: 'smtp', version: 'Postfix', state: 'open' },
  ];

  // Filter by port range if specified
  if (portRange) {
    if (portRange.includes('-')) {
      const [start, end] = portRange.split('-').map(Number);
      return ports.filter(p => p.port >= start && p.port <= end);
    } else if (portRange.includes(',')) {
      const selectedPorts = portRange.split(',').map(Number);
      return ports.filter(p => selectedPorts.includes(p.port));
    } else {
      const port = Number(portRange);
      return ports.filter(p => p.port === port);
    }
  }

  // Return common ports for full scan
  return ports.slice(0, scanType === 'tcp-connect' ? 5 : 3);
};

// Validate command against mission requirements
export const validateMissionCommand = (command, mission) => {
  const parsed = parseNmapCommand(command);

  if (!parsed.valid) {
    return {
      correct: false,
      feedback: parsed.error,
      parsed
    };
  }

  const requirements = mission.requirements;
  let feedback = [];
  let isCorrect = true;

  // Check target
  if (requirements.target && parsed.target !== requirements.target) {
    isCorrect = false;
    feedback.push(`Wrong target. Expected: ${requirements.target}`);
  }

  // Check scan type
  if (requirements.scanType && parsed.scanType !== requirements.scanType) {
    isCorrect = false;
    feedback.push(`Wrong scan type. Expected: ${requirements.scanType}`);
  }

  // Check required flags
  if (requirements.flags) {
    requirements.flags.forEach(flag => {
      if (!parsed.flags.includes(flag)) {
        isCorrect = false;
        feedback.push(`Missing required flag: ${flag}`);
      }
    });
  }

  // Check prohibited flags
  if (requirements.prohibitedFlags) {
    requirements.prohibitedFlags.forEach(flag => {
      if (parsed.flags.includes(flag)) {
        isCorrect = false;
        feedback.push(`Should not use flag: ${flag}`);
      }
    });
  }

  // Check port specification
  if (requirements.ports && parsed.options.ports !== requirements.ports) {
    isCorrect = false;
    feedback.push(`Wrong ports. Expected: ${requirements.ports}`);
  }

  if (isCorrect) {
    feedback.push('Perfect! Command executed successfully.');
  }

  return {
    correct: isCorrect,
    feedback: feedback.join('\n'),
    parsed,
    output: isCorrect ? simulateScan(parsed) : null
  };
};

// Get command description for help
export const getCommandHelp = (flag) => {
  const helpText = {
    '-sT': 'TCP Connect scan - Full TCP connection',
    '-sS': 'TCP SYN scan - Stealth scan (requires root)',
    '-sU': 'UDP scan - Scan UDP ports',
    '-sn': 'Ping scan - Only check if host is up',
    '-sV': 'Version detection - Probe services for versions',
    '-O': 'OS detection - Detect operating system',
    '-A': 'Aggressive scan - Enable OS detection, version detection, script scanning',
    '-Pn': 'Skip host discovery - Treat host as online',
    '-T0': 'Paranoid timing - Very slow scan',
    '-T1': 'Sneaky timing - Slow scan',
    '-T2': 'Polite timing - Slow scan, less bandwidth',
    '-T3': 'Normal timing - Default',
    '-T4': 'Aggressive timing - Fast scan',
    '-T5': 'Insane timing - Very fast scan',
    '-p': 'Specify ports - e.g., -p 22,80,443 or -p 1-1000',
    '-oN': 'Normal output to file',
    '-oX': 'XML output to file',
    '-oG': 'Grepable output to file',
    '--script': 'Run NSE script',
    '-v': 'Verbose output',
    '-vv': 'Very verbose output',
  };

  return helpText[flag] || 'Unknown flag';
};
