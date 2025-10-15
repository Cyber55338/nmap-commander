import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Card } from 'react-native-paper';

const ReferenceScreen = () => {
  const commands = [
    { flag: '-sT', desc: 'TCP Connect scan - Full TCP connection' },
    { flag: '-sS', desc: 'TCP SYN scan - Stealth scan (requires root)' },
    { flag: '-sU', desc: 'UDP scan - Scan UDP ports' },
    { flag: '-sn', desc: 'Ping scan - Only check if host is up' },
    { flag: '-sV', desc: 'Version detection - Probe services for versions' },
    { flag: '-O', desc: 'OS detection - Detect operating system' },
    { flag: '-A', desc: 'Aggressive scan - Enable OS, version, script scanning' },
    { flag: '-Pn', desc: 'Skip host discovery - Treat host as online' },
    { flag: '-T0 to -T5', desc: 'Timing templates (0=paranoid, 5=insane)' },
    { flag: '-p <ports>', desc: 'Specify ports - e.g., -p 22,80,443 or -p 1-1000' },
    { flag: '-oN <file>', desc: 'Normal output to file' },
    { flag: '-oX <file>', desc: 'XML output to file' },
    { flag: '-oG <file>', desc: 'Grepable output to file' },
    { flag: '--script <name>', desc: 'Run NSE script' },
    { flag: '-v', desc: 'Verbose output' },
    { flag: '-vv', desc: 'Very verbose output' },
  ];

  const examples = [
    { cmd: 'nmap 192.168.1.1', desc: 'Basic scan of single host' },
    { cmd: 'nmap -sV 192.168.1.1', desc: 'Scan with service version detection' },
    { cmd: 'nmap -p 80,443 192.168.1.1', desc: 'Scan specific ports' },
    { cmd: 'nmap -p 1-1000 192.168.1.1', desc: 'Scan port range' },
    { cmd: 'nmap -A 192.168.1.1', desc: 'Aggressive scan with OS detection' },
    { cmd: 'nmap -sS -T4 192.168.1.1', desc: 'Fast stealth scan' },
    { cmd: 'nmap -Pn 192.168.1.1', desc: 'Scan assuming host is up' },
  ];

  return (
    <ScrollView style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.title}>Nmap Command Reference</Text>
          <Text style={styles.subtitle}>Common flags and options</Text>

          {commands.map((item, index) => (
            <View key={index} style={styles.commandRow}>
              <Text style={styles.flag}>{item.flag}</Text>
              <Text style={styles.desc}>{item.desc}</Text>
            </View>
          ))}
        </Card.Content>
      </Card>

      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.title}>Examples</Text>
          <Text style={styles.subtitle}>Common usage patterns</Text>

          {examples.map((item, index) => (
            <View key={index} style={styles.exampleRow}>
              <Text style={styles.exampleCmd}>{item.cmd}</Text>
              <Text style={styles.exampleDesc}>{item.desc}</Text>
            </View>
          ))}
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0e27',
  },
  card: {
    margin: 15,
    backgroundColor: '#1a1f3a',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#aaa',
    marginBottom: 20,
  },
  commandRow: {
    marginBottom: 15,
    padding: 10,
    backgroundColor: '#0a0e27',
    borderRadius: 8,
  },
  flag: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
    fontFamily: 'monospace',
    marginBottom: 4,
  },
  desc: {
    fontSize: 14,
    color: '#ccc',
    lineHeight: 20,
  },
  exampleRow: {
    marginBottom: 15,
    padding: 10,
    backgroundColor: '#0a0e27',
    borderRadius: 8,
  },
  exampleCmd: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2196F3',
    fontFamily: 'monospace',
    marginBottom: 6,
  },
  exampleDesc: {
    fontSize: 14,
    color: '#ccc',
  },
});

export default ReferenceScreen;
