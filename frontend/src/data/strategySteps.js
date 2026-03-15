/**
 * Strategy Steps Data Source
 * All step content is rendered dynamically from this structured data.
 * To add/remove steps, simply modify this array.
 */
const strategySteps = [
  {
    id: 'discovery',
    stepNumber: 1,
    title: 'Strategic Discovery',
    subtitle: 'Understanding Your Landscape',
    description:
      'We begin by diving deep into your business ecosystem. Our team conducts comprehensive market analysis, competitor audits, and stakeholder interviews to map out the strategic terrain. Every data point becomes a stepping stone toward your competitive advantage.',
    highlights: [
      'Market & competitor analysis',
      'Stakeholder interviews',
      'Data-driven opportunity mapping',
      'Risk assessment framework',
    ],
    icon: '🔍',
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    accentColor: '#764ba2',
    animation: 'slideFromLeft',
  },
  {
    id: 'blueprint',
    stepNumber: 2,
    title: 'Precision Blueprint',
    subtitle: 'Architecting Your Strategy',
    description:
      'Armed with intelligence from discovery, we architect a precision blueprint tailored to your goals. Every element is carefully calibrated — from resource allocation to timeline milestones — ensuring a roadmap that adapts to change while staying laser-focused on outcomes.',
    highlights: [
      'Custom strategy frameworks',
      'Resource optimization plans',
      'Milestone-driven roadmaps',
      'Adaptive scenario planning',
    ],
    icon: '📐',
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    accentColor: '#f5576c',
    animation: 'slideFromRight',
  },
  {
    id: 'execution',
    stepNumber: 3,
    title: 'Rapid Execution',
    subtitle: 'Turning Vision Into Reality',
    description:
      'Execution is where strategy meets substance. We deploy cross-functional teams with clear objectives, leveraging agile methodologies to iterate fast and deliver measurable results. Real-time dashboards keep you informed at every sprint.',
    highlights: [
      'Agile sprint cycles',
      'Cross-functional team deployment',
      'Real-time performance dashboards',
      'Iterative delivery & testing',
    ],
    icon: '🚀',
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    accentColor: '#00f2fe',
    animation: 'scaleUp',
  },
  {
    id: 'optimization',
    stepNumber: 4,
    title: 'Continuous Optimization',
    subtitle: 'Evolving Beyond Expectations',
    description:
      'The market never stands still, and neither do we. Our continuous optimization loop captures performance data, identifies emergent trends, and recalibrates your strategy in real time. We transform insights into sustained competitive momentum.',
    highlights: [
      'AI-powered analytics',
      'Trend detection & forecasting',
      'Strategy recalibration cycles',
      'ROI maximization frameworks',
    ],
    icon: '⚡',
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    accentColor: '#38f9d7',
    animation: 'rotateIn',
  },
  {
    id: 'scale',
    stepNumber: 5,
    title: 'Scale & Dominate',
    subtitle: 'Expanding Your Advantage',
    description:
      'With proven results in hand, we scale your success into new markets, channels, and verticals. Our systematic expansion playbooks ensure that growth is sustainable, repeatable, and always aligned with your long-term vision.',
    highlights: [
      'Market expansion playbooks',
      'Channel diversification',
      'Scalable growth systems',
      'Long-term vision alignment',
    ],
    icon: '👑',
    gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    accentColor: '#fee140',
    animation: 'slideFromBottom',
  },
];

export default strategySteps;
