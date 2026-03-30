// Generating Cases 7 to 12 as requested (non-overlapping IDs)
export const CASES_PART2 = Array.from({ length: 6 }).map((_, i) => {
  const caseId = i + 7; // Case 7 to 12
  const difficulty = caseId <= 9 ? 3 : 4;
  const categories = ['Insider Threat', 'Supply Chain Attack', 'Evil Twin Wi-Fi Attack', 'AI Voice Scam', 'SIM Swap Attack'];
  
  return {
    id: caseId,
    title: `Operation Silence - Part ${caseId - 1}`,
    city: `Sector ${caseId}`,
    country: 'Global',
    category: categories[i % categories.length],
    difficulty: difficulty,
    bgImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop',
    comicScenes: [
      { text: `Agent, we have another breach in Sector ${caseId}. Check the server logs.`, speaker: 'Agent Wells', avatar: '🕵️', bg: '#020617', panelTime: '0200 HRS' },
      { text: `I'm on it. Uploading the terminal interface now.`, speaker: 'You', avatar: '😎', bg: '#0F172A', panelTime: '0203 HRS' }
    ],
    fileSystem: {
      'system.log': `[02:00:00] WARN: Multiple failed logins from 192.168.1.10${caseId}\n[02:05:00] ERR: Payload executed by user: terminal_x`,
      'sysinfo.txt': `Host OS: ForensicsOS\nUptime: 45 days\nAdmin: root`
    },
    puzzleStages: [
      {
        type: 'TERMINAL',
        instruction: 'Find the offending IP address in system.log',
        requiredCommands: ['cat system.log'],
        interactiveWords: [`192.168.1.10${caseId}`],
        collectedFeedback: `Captured source IP: 192.168.1.10${caseId}`,
        autoCompleteWords: [`192.168.1.10${caseId}`],
      },
      {
        type: 'TOOL_USAGE',
        instruction: 'Trace the IP address using the IP Tracer tool.',
        requiredCommands: [],
        interactiveWords: [],
        toolRequirements: [{ toolId: 'ip', input: `192.168.1.10${caseId}` }]
      }
    ],
    suspects: [
      { id: 's1', name: 'Victor Shadow', bio: 'Known cyber-mercenary.', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400', isTarget: true },
      { id: 's2', name: 'Elena Byte', bio: 'Former rogue agent with CCU knowledge.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400', isTarget: false },
      { id: 's3', name: 'Anonymous', bio: 'Proxy server node.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400', isTarget: false },
    ],
    correctSuspect: 's1',
    educationalTip: { emoji: '🛡️', title: 'Network Security', lesson: 'Always monitor your server logs for brute-force login attempts.' }
  };
});
