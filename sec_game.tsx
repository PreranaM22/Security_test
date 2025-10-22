import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, CheckCircle, XCircle, Download, RotateCcw, Trophy, BookOpen } from 'lucide-react';

const SecurityPlusGame = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);
  const [selectedDomain, setSelectedDomain] = useState('all');
  const [quizComplete, setQuizComplete] = useState(false);

  const questions = [
    {
      id: 1,
      domain: 'Domain 1',
      domainName: 'General Security Concepts',
      question: 'A security camera in a parking lot is an example of which type of control?',
      options: ['Preventive', 'Detective', 'Corrective', 'Compensating'],
      correct: 1,
      explanation: 'A security camera is a DETECTIVE control because it records and detects incidents after they occur. It does not prevent crime (preventive) or fix issues (corrective). Remember: Cameras DETECT, locks PREVENT.',
      examTip: 'If it monitors or alerts → Detective. If it stops before happening → Preventive.'
    },
    {
      id: 2,
      domain: 'Domain 1',
      domainName: 'General Security Concepts',
      question: 'Which part of the CIA Triad ensures data has not been modified by unauthorized parties?',
      options: ['Confidentiality', 'Integrity', 'Availability', 'Non-repudiation'],
      correct: 1,
      explanation: 'INTEGRITY ensures data accuracy and that it has not been tampered with. Confidentiality protects from unauthorized viewing, Availability ensures access when needed, Non-repudiation proves who performed an action.',
      examTip: 'Integrity = accuracy, not modified. Use hashing (SHA-256) to verify integrity.'
    },
    {
      id: 3,
      domain: 'Domain 1',
      domainName: 'General Security Concepts',
      question: 'A fake system designed to lure attackers away from production systems is called a:',
      options: ['Firewall', 'Honeynet', 'DMZ', 'Honeypot'],
      correct: 3,
      explanation: 'A HONEYPOT is a decoy system that attracts attackers to study their methods. A honeynet is multiple honeypots, DMZ is a network zone, and a firewall filters traffic.',
      examTip: 'Honey = sweet trap for attackers. Honeypot = one system, Honeynet = network of systems.'
    },
    {
      id: 4,
      domain: 'Domain 1',
      domainName: 'General Security Concepts',
      question: 'Which of the following provides the STRONGEST password security enhancement?',
      options: ['Requiring 12-character passwords', 'Adding special characters requirement', 'Implementing multi-factor authentication', 'Changing passwords every 30 days'],
      correct: 2,
      explanation: 'Multi-Factor Authentication (MFA) is the strongest enhancement because it requires something you know (password) AND something you have (token/phone) or are (biometric). Even if password is stolen, MFA prevents access.',
      examTip: 'MFA always wins. Must use 2 DIFFERENT categories of factors (not 2 passwords).'
    },
    {
      id: 5,
      domain: 'Domain 1',
      domainName: 'General Security Concepts',
      question: 'What is the purpose of SALTING passwords?',
      options: ['Encrypting passwords for storage', 'Adding random data before hashing to prevent rainbow table attacks', 'Requiring special characters in passwords', 'Extending password length automatically'],
      correct: 1,
      explanation: 'SALTING adds random data to passwords before hashing. This ensures identical passwords have different hashes, defeating rainbow table attacks. Salt + Password → Hash.',
      examTip: 'Salt = random spice added to password. Defeats pre-computed hash attacks (rainbow tables).'
    },
    {
      id: 6,
      domain: 'Domain 2',
      domainName: 'Threats & Vulnerabilities',
      question: 'An attacker tries the same password across 100 different user accounts. This is called:',
      options: ['Brute force attack', 'Dictionary attack', 'Password spraying', 'Credential stuffing'],
      correct: 2,
      explanation: 'PASSWORD SPRAYING tries one password against many accounts to avoid account lockouts. Brute force tries many passwords on one account. Credential stuffing uses stolen username/password pairs.',
      examTip: 'Spraying = spray one password across many accounts. Brute force = hammer one account with many passwords.'
    },
    {
      id: 7,
      domain: 'Domain 2',
      domainName: 'Threats & Vulnerabilities',
      question: 'Which attack forces a connection to use weaker encryption?',
      options: ['Man-in-the-middle', 'Downgrade attack', 'Replay attack', 'Session hijacking'],
      correct: 1,
      explanation: 'A DOWNGRADE ATTACK forces systems to use older, weaker encryption protocols (like forcing HTTPS to HTTP, or TLS 1.0 instead of TLS 1.3). This makes interception easier.',
      examTip: 'Downgrade = forcing older, weaker version. Like downgrading from TLS 1.3 to SSL 3.0.'
    },
    {
      id: 8,
      domain: 'Domain 2',
      domainName: 'Threats & Vulnerabilities',
      question: 'A user receives a text message claiming their bank account is locked. This is an example of:',
      options: ['Phishing', 'Vishing', 'Smishing', 'Whaling'],
      correct: 2,
      explanation: 'SMISHING is phishing via SMS (text message). Phishing = email, Vishing = voice/phone call, Whaling = targeting executives.',
      examTip: 'SMS = Smishing. Voice = Vishing. Email = Phishing. CEO target = Whaling.'
    },
    {
      id: 9,
      domain: 'Domain 2',
      domainName: 'Threats & Vulnerabilities',
      question: 'Two different inputs produce the same hash output. This is called a:',
      options: ['Birthday attack', 'Collision', 'Rainbow table', 'Brute force'],
      correct: 1,
      explanation: 'A COLLISION occurs when two different inputs produce the same hash. This breaks integrity verification. MD5 is vulnerable to collisions (why it is no longer recommended). SHA-256 is collision-resistant.',
      examTip: 'Collision = two inputs, same hash. Birthday attack exploits collision probability.'
    },
    {
      id: 10,
      domain: 'Domain 2',
      domainName: 'Threats & Vulnerabilities',
      question: 'Malware that encrypts files and demands payment for decryption is:',
      options: ['Trojan', 'Worm', 'Ransomware', 'Rootkit'],
      correct: 2,
      explanation: 'RANSOMWARE encrypts victim files and demands payment (usually Bitcoin) for the decryption key. Examples: WannaCry, Ryuk, LockBit. Best defense: offline backups + employee training.',
      examTip: 'Ransomware = encryption + ransom demand. Prevent with: backups, training, EDR, email filtering.'
    },
    {
      id: 11,
      domain: 'Domain 3',
      domainName: 'Security Architecture',
      question: 'In a cloud shared responsibility model, who is ALWAYS responsible for data security?',
      options: ['The cloud provider', 'The customer', 'Both equally', 'Third-party auditors'],
      correct: 1,
      explanation: 'The CUSTOMER is always responsible for their data security, even in SaaS. Provider secures infrastructure, customer secures data, access controls, and configurations. Rule: You own your data always!',
      examTip: 'Shared Responsibility: Provider = OF the cloud (hardware). Customer = IN the cloud (data, access).'
    },
    {
      id: 12,
      domain: 'Domain 3',
      domainName: 'Security Architecture',
      question: 'A network zone that hosts public-facing servers between the internet and internal network is a:',
      options: ['VLAN', 'DMZ', 'VPN', 'Subnet'],
      correct: 1,
      explanation: 'A DMZ (Demilitarized Zone) is a buffer network for public-facing servers (web, email, DNS). If DMZ is compromised, internal LAN remains protected by second firewall.',
      examTip: 'DMZ = semi-trusted zone. Internet → Firewall → DMZ (public servers) → Firewall → LAN.'
    },
    {
      id: 13,
      domain: 'Domain 3',
      domainName: 'Security Architecture',
      question: 'Which cloud service model provides the MOST customer control?',
      options: ['SaaS', 'PaaS', 'IaaS', 'FaaS'],
      correct: 2,
      explanation: 'IaaS (Infrastructure as a Service) gives most control - you manage OS, apps, data. PaaS manages infrastructure, you manage apps. SaaS manages everything, you just use it.',
      examTip: 'Control level: IaaS > PaaS > SaaS. Pizza analogy: IaaS = kitchen, PaaS = ingredients, SaaS = delivery.'
    },
    {
      id: 14,
      domain: 'Domain 3',
      domainName: 'Security Architecture',
      question: 'Never trust, always verify describes which architecture?',
      options: ['Defense in depth', 'Zero Trust', 'Network segmentation', 'Layered security'],
      correct: 1,
      explanation: 'ZERO TRUST assumes breach has occurred, verifies every request regardless of source location. No implicit trust based on network location. Continuous authentication and monitoring.',
      examTip: 'Zero Trust keywords: never trust, always verify, assume breach, continuous verification.'
    },
    {
      id: 15,
      domain: 'Domain 3',
      domainName: 'Security Architecture',
      question: 'What is the maximum acceptable downtime for a system?',
      options: ['RPO', 'RTO', 'MTTR', 'MTBF'],
      correct: 1,
      explanation: 'RTO (Recovery Time Objective) is maximum acceptable downtime. RPO is maximum data loss. MTTR is actual repair time. MTBF is time between failures.',
      examTip: 'RTO = Time down. RPO = Data lost. RTO = 4 hours means must restore within 4 hours.'
    },
    {
      id: 16,
      domain: 'Domain 4',
      domainName: 'Security Operations',
      question: 'Which tool collects and correlates logs from multiple sources?',
      options: ['IDS', 'SIEM', 'SOAR', 'EDR'],
      correct: 1,
      explanation: 'SIEM (Security Information and Event Management) collects logs from firewalls, servers, endpoints and correlates events to detect attacks. Example: Failed logins + unusual IP + after hours = alert.',
      examTip: 'SIEM = log collection + correlation + alerts. SOAR = automated response. EDR = endpoint security.'
    },
    {
      id: 17,
      domain: 'Domain 4',
      domainName: 'Security Operations',
      question: 'What is the first step in the incident response process?',
      options: ['Detection', 'Containment', 'Preparation', 'Eradication'],
      correct: 2,
      explanation: 'PREPARATION is first - having policies, tools, trained team BEFORE an incident. NIST IR steps: Preparation → Detection → Containment → Eradication → Recovery → Lessons Learned.',
      examTip: 'Memory: People Do not Cry Even Recovering Losses (P-D-C-E-R-L). Preparation = before incident.'
    },
    {
      id: 18,
      domain: 'Domain 4',
      domainName: 'Security Operations',
      question: 'Which access control model uses labels like Top Secret and Confidential?',
      options: ['DAC', 'RBAC', 'MAC', 'ABAC'],
      correct: 2,
      explanation: 'MAC (Mandatory Access Control) uses classification labels and clearance levels. Used in military/government. DAC = owner decides, RBAC = job roles, ABAC = attributes (time, location).',
      examTip: 'MAC = Military. Labels and clearances. RBAC = Roles (nurse, doctor). DAC = Owner decides.'
    },
    {
      id: 19,
      domain: 'Domain 4',
      domainName: 'Security Operations',
      question: 'A user logs in from New York at 9 AM, then from Tokyo at 9:05 AM. This is an example of:',
      options: ['Concurrent session usage', 'Impossible travel', 'Account lockout', 'Session hijacking'],
      correct: 1,
      explanation: 'IMPOSSIBLE TRAVEL is an indicator of compromise - user cannot physically travel between locations that fast. Suggests stolen credentials or account compromise.',
      examTip: 'Impossible travel = IoC (Indicator of Compromise). Physics says no way - investigate immediately.'
    },
    {
      id: 20,
      domain: 'Domain 4',
      domainName: 'Security Operations',
      question: 'Which isolates infected systems from the network during an incident?',
      options: ['Detection', 'Eradication', 'Containment', 'Recovery'],
      correct: 2,
      explanation: 'CONTAINMENT stops incident spread by isolating affected systems. Short-term: disconnect, block IPs. Long-term: segment network, remove persistence. Then eradicate (remove malware).',
      examTip: 'Containment = stop the bleeding, limit damage. Isolate, quarantine, disconnect = Containment.'
    },
    {
      id: 21,
      domain: 'Domain 5',
      domainName: 'Program Management',
      question: 'A server valued at $100,000 has 40% exposure factor. Incidents occur every 5 years. What is the ALE?',
      options: ['$8,000', '$40,000', '$20,000', '$200,000'],
      correct: 0,
      explanation: 'SLE = $100,000 × 0.40 = $40,000. ARO = 1/5 = 0.2. ALE = $40,000 × 0.2 = $8,000 per year. This is expected annual loss.',
      examTip: 'Always calculate: SLE = Asset × EF, then ALE = SLE × ARO. If mitigation cost is less than ALE, do it!'
    },
    {
      id: 22,
      domain: 'Domain 5',
      domainName: 'Program Management',
      question: 'Which agreement guarantees 99.9% uptime with financial penalties for failures?',
      options: ['MOU', 'SLA', 'MOA', 'NDA'],
      correct: 1,
      explanation: 'SLA (Service-Level Agreement) defines service metrics and penalties. MOU = non-binding intent, MOA = binding agreement, NDA = confidentiality.',
      examTip: 'SLA keywords: uptime, 99.9%, service credit, penalty, response time.'
    },
    {
      id: 23,
      domain: 'Domain 5',
      domainName: 'Program Management',
      question: 'Which is legally binding and enforceable?',
      options: ['MOU', 'MOA', 'Guideline', 'Best practice'],
      correct: 1,
      explanation: 'MOA (Memorandum of Agreement) is legally binding. MOU (Memorandum of Understanding) is NOT binding - shows intent only.',
      examTip: 'MOA = binding, enforceable. MOU = non-binding, good faith. Legally binding = MOA.'
    },
    {
      id: 24,
      domain: 'Domain 5',
      domainName: 'Program Management',
      question: 'Before a pen tester accesses your network, they should sign a:',
      options: ['SLA', 'SOW', 'NDA', 'BPA'],
      correct: 2,
      explanation: 'NDA (Non-Disclosure Agreement) protects confidential information. Sign NDA BEFORE granting access to sensitive systems, diagrams, or credentials.',
      examTip: 'NDA always comes first! Before access, before testing, before sharing anything confidential.'
    },
    {
      id: 25,
      domain: 'Domain 5',
      domainName: 'Program Management',
      question: 'Which document provides step-by-step instructions for a task?',
      options: ['Policy', 'Standard', 'Procedure', 'Guideline'],
      correct: 2,
      explanation: 'PROCEDURE = step-by-step how-to. Policy = high-level requirement. Standard = specific mandatory requirement. Guideline = recommendation.',
      examTip: 'Policy → Standard → Procedure → Guideline. Steps = Procedure. Must have 12 chars = Standard.'
    },
    {
      id: 26,
      domain: 'Domain 2',
      domainName: 'Threats & Vulnerabilities',
      question: 'Which attack exploits the time gap between checking and using a resource?',
      options: ['Buffer overflow', 'Race condition', 'SQL injection', 'XSS'],
      correct: 1,
      explanation: 'RACE CONDITION (Time-of-check/Time-of-use - TOC/TOU) exploits timing between checking authorization and performing action. Attacker changes resource between check and use.',
      examTip: 'Race condition = timing vulnerability. TOC/TOU = check time vs use time gap.'
    },
    {
      id: 27,
      domain: 'Domain 3',
      domainName: 'Security Architecture',
      question: 'Which firewall type operates at Layer 7?',
      options: ['Packet filtering firewall', 'Stateful firewall', 'Web Application Firewall (WAF)', 'Circuit-level gateway'],
      correct: 2,
      explanation: 'WAF (Web Application Firewall) operates at OSI Layer 7 (Application layer), protecting web apps from attacks like SQLi and XSS. Layer 4 firewalls work at Transport layer.',
      examTip: 'Layer 7 = Application layer = WAF. Layer 4 = Transport = traditional firewall.'
    },
    {
      id: 28,
      domain: 'Domain 4',
      domainName: 'Security Operations',
      question: 'Which detects suspicious traffic but does NOT block it?',
      options: ['Firewall', 'IPS', 'IDS', 'WAF'],
      correct: 2,
      explanation: 'IDS (Intrusion Detection System) detects and alerts only. IPS (Intrusion Prevention System) detects AND blocks. Firewall blocks based on rules.',
      examTip: 'IDS = Detect only (passive). IPS = Prevent/Block (active). Alert = IDS. Block = IPS.'
    },
    {
      id: 29,
      domain: 'Domain 1',
      domainName: 'General Security Concepts',
      question: 'Which hashing algorithm should NOT be used due to collision vulnerabilities?',
      options: ['SHA-256', 'SHA-3', 'MD5', 'bcrypt'],
      correct: 2,
      explanation: 'MD5 is cryptographically broken - collision attacks are feasible. Use SHA-256, SHA-3, or bcrypt instead. MD5 acceptable only for non-security checksums.',
      examTip: 'MD5 = bad (collisions). SHA-256 = good. bcrypt = good for passwords (key stretching).'
    },
    {
      id: 30,
      domain: 'Domain 5',
      domainName: 'Program Management',
      question: 'Which risk strategy shifts financial impact to another party?',
      options: ['Accept', 'Avoid', 'Mitigate', 'Transfer'],
      correct: 3,
      explanation: 'TRANSFER shifts financial impact (typically via insurance or outsourcing). Avoid = eliminate activity. Mitigate = reduce risk. Accept = do nothing.',
      examTip: 'Transfer = insurance, outsourcing. Buy cyber insurance = Transfer risk.'
    }
  ];

  const filteredQuestions = selectedDomain === 'all' 
    ? questions 
    : questions.filter(q => q.domain === selectedDomain);

  const handleAnswer = (index) => {
    if (showExplanation) return;
    
    setSelectedAnswer(index);
    setShowExplanation(true);
    
    const isCorrect = index === filteredQuestions[currentQuestion].correct;
    
    setAnsweredQuestions([...answeredQuestions, {
      question: filteredQuestions[currentQuestion],
      selectedAnswer: index,
      isCorrect
    }]);
    
    if (isCorrect) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < filteredQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizComplete(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setAnsweredQuestions([]);
    setQuizComplete(false);
  };

  const downloadStudyGuide = () => {
    let content = `CompTIA Security+ SY0-701 Study Guide
Generated: ${new Date().toLocaleDateString()}
Score: ${score}/${filteredQuestions.length} (${Math.round(score/filteredQuestions.length*100)}%)

===============================================================

`;

    filteredQuestions.forEach((q, index) => {
      const answered = answeredQuestions.find(a => a.question.id === q.id);
      const userAnswer = answered ? q.options[answered.selectedAnswer] : 'Not answered';
      const isCorrect = answered?.isCorrect ? 'CORRECT' : 'WRONG';
      
      content += `QUESTION ${index + 1} ${answered ? isCorrect : ''}
Domain: ${q.domain} - ${q.domainName}

${q.question}

A) ${q.options[0]} ${q.correct === 0 ? '<- CORRECT' : ''}
B) ${q.options[1]} ${q.correct === 1 ? '<- CORRECT' : ''}
C) ${q.options[2]} ${q.correct === 2 ? '<- CORRECT' : ''}
D) ${q.options[3]} ${q.correct === 3 ? '<- CORRECT' : ''}

${answered ? `Your Answer: ${userAnswer}` : ''}

EXPLANATION:
${q.explanation}

EXAM TIP:
${q.examTip}

===============================================================

`;
    });

    content += `
SUMMARY BY DOMAIN:

Domain 1: ${answeredQuestions.filter(a => a.question.domain === 'Domain 1' && a.isCorrect).length}/${questions.filter(q => q.domain === 'Domain 1').length}
Domain 2: ${answeredQuestions.filter(a => a.question.domain === 'Domain 2' && a.isCorrect).length}/${questions.filter(q => q.domain === 'Domain 2').length}
Domain 3: ${answeredQuestions.filter(a => a.question.domain === 'Domain 3' && a.isCorrect).length}/${questions.filter(q => q.domain === 'Domain 3').length}
Domain 4: ${answeredQuestions.filter(a => a.question.domain === 'Domain 4' && a.isCorrect).length}/${questions.filter(q => q.domain === 'Domain 4').length}
Domain 5: ${answeredQuestions.filter(a => a.question.domain === 'Domain 5' && a.isCorrect).length}/${questions.filter(q => q.domain === 'Domain 5').length}

Good luck on your Security+ exam!
`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SecurityPlus-StudyGuide-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (quizComplete) {
    const percentage = Math.round((score / filteredQuestions.length) * 100);
    const passed = percentage >= 80;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
        <div className="max-w-2xl mx-auto">
          <Card className="shadow-xl">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
              <CardTitle className="flex items-center gap-2 text-2xl">
                <Trophy className="w-8 h-8" />
                Quiz Complete!
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="text-center mb-8">
                <div className={`text-6xl font-bold mb-4 ${passed ? 'text-green-600' : 'text-orange-600'}`}>
                  {percentage}%
                </div>
                <div className="text-2xl mb-2">
                  {score} / {filteredQuestions.length} Correct
                </div>
                <div className={`text-xl font-semibold ${passed ? 'text-green-600' : 'text-orange-600'}`}>
                  {passed ? 'PASSED' : 'Need More Study'}
                </div>
                <div className="text-sm text-gray-600 mt-2">
                  (Passing: 80% or higher)
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <h3 className="font-bold text-lg">Performance by Domain:</h3>
                {['Domain 1', 'Domain 2', 'Domain 3', 'Domain 4', 'Domain 5'].map(domain => {
                  const domainQuestions = questions.filter(q => q.domain === domain);
                  const domainCorrect = answeredQuestions.filter(a => 
                    a.question.domain === domain && a.isCorrect
                  ).length;
                  const domainTotal = domainQuestions.length;
                  const domainPct = domainTotal > 0 ? Math.round((domainCorrect / domainTotal) * 100) : 0;
                  
                  return (
                    <div key={domain} className="flex justify-between items-center">
                      <span className="text-sm">{domain}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div 
                            className={`h-2 rounded-full ${domainPct >= 80 ? 'bg-green-500' : 'bg-orange-500'}`}
                            style={{ width: `${domainPct}%` }}
                          />
                        </div>
                        <span className="text-sm font-semibold w-16 text-right">
                          {domainCorrect}/{domainTotal}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={resetQuiz}
                  className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition flex items-center justify-center gap-2 font-semibold"
                >
                  <RotateCcw className="w-5 h-5" />
                  Retake Quiz
                </button>
                <button
                  onClick={downloadStudyGuide}
                  className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition flex items-center justify-center gap-2 font-semibold"
                >
                  <Download className="w-5 h-5" />
                  Download Guide
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const question = filteredQuestions[currentQuestion];
  const progress = ((currentQuestion + 1) / filteredQuestions.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
              <BookOpen className="w-8 h-8 text-blue-600" />
              CompTIA Security+ SY0-701
            </h1>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">
                {score}/{currentQuestion}
              </div>
              <div className="text-sm text-gray-600">Score</div>
            </div>
          </div>

          <div className="flex gap-2 mb-4 flex-wrap">
            <button
              onClick={() => { setSelectedDomain('all'); resetQuiz(); }}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                selectedDomain === 'all' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All Domains ({questions.length})
            </button>
            {['Domain 1', 'Domain 2', 'Domain 3', 'Domain 4', 'Domain 5'].map(domain => (
              <button
                key={domain}
                onClick={() => { setSelectedDomain(domain); resetQuiz(); }}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                  selectedDomain === domain 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {domain} ({questions.filter(q => q.domain === domain).length})
              </button>
            ))}
          </div>

          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="text-sm text-gray-600 mt-2 text-center">
            Question {currentQuestion + 1} of {filteredQuestions.length}
          </div>
        </div>

        <Card className="shadow-xl">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            <div className="flex justify-between items-start">
              <div>
                <div className="text-sm opacity-90 mb-1">
                  {question.domain} - {question.domainName}
                </div>
                <CardTitle className="text-xl">
                  {question.question}
                </CardTitle>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-3 mb-6">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === question.correct;
                const showCorrect = showExplanation && isCorrect;
                const showIncorrect = showExplanation && isSelected && !isCorrect;

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={showExplanation}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      showCorrect
                        ? 'border-green-500 bg-green-50'
                        : showIncorrect
                        ? 'border-red-500 bg-red-50'
                        : isSelected
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
                    } ${showExplanation ? 'cursor-default' : 'cursor-pointer'}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                          showCorrect
                            ? 'bg-green-500 text-white'
                            : showIncorrect
                            ? 'bg-red-500 text-white'
                            : isSelected
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-200 text-gray-700'
                        }`}>
                          {String.fromCharCode(65 + index)}
                        </div>
                        <span className="font-medium">{option}</span>
                      </div>
                      {showCorrect && <CheckCircle className="w-6 h-6 text-green-500" />}
                      {showIncorrect && <XCircle className="w-6 h-6 text-red-500" />}
                    </div>
                  </button>
                );
              })}
            </div>

            {showExplanation && (
              <div className="space-y-4">
                <div className={`p-4 rounded-lg ${
                  selectedAnswer === question.correct 
                    ? 'bg-green-50 border-2 border-green-500' 
                    : 'bg-red-50 border-2 border-red-500'
                }`}>
                  <div className="flex items-start gap-2">
                    {selectedAnswer === question.correct ? (
                      <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                    ) : (
                      <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                    )}
                    <div>
                      <div className="font-bold text-lg mb-2">
                        {selectedAnswer === question.correct ? 'Correct!' : 'Incorrect'}
                      </div>
                      <p className="text-gray-700 leading-relaxed">
                        {question.explanation}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-blue-50 border-2 border-blue-500">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    <div>
                      <div className="font-bold text-lg mb-2 text-blue-800">
                        Exam Tip
                      </div>
                      <p className="text-gray-700 leading-relaxed">
                        {question.examTip}
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={nextQuestion}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 px-6 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition font-bold text-lg shadow-lg"
                >
                  {currentQuestion < filteredQuestions.length - 1 ? 'Next Question →' : 'View Results'}
                </button>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="mt-6 flex gap-4">
          <button
            onClick={resetQuiz}
            className="flex-1 bg-gray-600 text-white py-3 px-6 rounded-lg hover:bg-gray-700 transition flex items-center justify-center gap-2 font-semibold shadow-lg"
          >
            <RotateCcw className="w-5 h-5" />
            Restart Quiz
          </button>
          <button
            onClick={downloadStudyGuide}
            className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition flex items-center justify-center gap-2 font-semibold shadow-lg"
          >
            <Download className="w-5 h-5" />
            Download Study Guide
          </button>
        </div>

        <div className="mt-6 bg-white rounded-lg shadow-lg p-4 text-center text-sm text-gray-600">
          <p className="mb-2">
            <strong>Study Tip:</strong> Review explanations carefully. The exam tests understanding, not just memorization.
          </p>
          <p>
            Passing score: 750/900 (~83%). This practice quiz uses 80% as passing threshold.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SecurityPlusGame;