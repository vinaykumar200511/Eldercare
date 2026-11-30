export type Observation = { time: string; heartRate: number; steps: number; baseline: number; expectedLow: number; expectedHigh: number; status: 'Normal' | 'Unusual' | 'Missing' }
export type Participant = { id: string; status: 'Monitoring' | 'Paused' | 'Review'; missing: number; coverage: number; baseline: number; steps: number; observations: Observation[] }

const hours = ['06:00', '08:00', '10:00', '12:00', '14:00', '16:00', '18:00', '20:00', '22:00', '00:00', '02:00', '04:00']
const profiles = [
  { id: 'P001', baseline: 70, variation: 7, steps: 5480, coverage: 96, missing: 4, status: 'Monitoring' as const },
  { id: 'P002', baseline: 76, variation: 10, steps: 3820, coverage: 92, missing: 8, status: 'Monitoring' as const },
  { id: 'P003', baseline: 64, variation: 6, steps: 6240, coverage: 98, missing: 2, status: 'Review' as const },
  { id: 'P004', baseline: 82, variation: 9, steps: 2910, coverage: 87, missing: 13, status: 'Paused' as const },
  { id: 'P005', baseline: 72, variation: 8, steps: 4610, coverage: 94, missing: 6, status: 'Monitoring' as const },
]

export const participants: Participant[] = profiles.map((profile, personIndex) => ({
  ...profile,
  observations: hours.map((time, index) => {
    const wave = Math.sin((index / 12) * Math.PI * 2 + personIndex) * profile.variation * 0.45
    const unusual = (personIndex === 1 && index === 8) || (personIndex === 2 && index === 5)
    const missing = personIndex === 3 && index === 7
    return {
      time,
      heartRate: missing ? 0 : Math.round(profile.baseline + wave + (unusual ? 18 : 0)),
      steps: missing ? 0 : Math.max(0, Math.round(120 + Math.sin(index / 12 * Math.PI) * profile.steps / 6 + (index < 6 ? 150 : 0))),
      baseline: profile.baseline,
      expectedLow: profile.baseline - 12,
      expectedHigh: profile.baseline + 12,
      status: missing ? 'Missing' as const : unusual ? 'Unusual' as const : 'Normal' as const,
    }
  }),
}))

export type Alert = { id: string; participantId: string; time: string; reason: string; severity: 'High' | 'Moderate' | 'Info'; model: string; status: 'Active' | 'Reviewed' | 'Resolved'; observed: number; baseline: number }
export const initialAlerts: Alert[] = [
  { id: 'ALT-204', participantId: 'P002', time: 'Today, 10:42', reason: 'Heart rate above personal expected range', severity: 'High', model: 'Personalized Isolation Forest', status: 'Active', observed: 94, baseline: 76 },
  { id: 'ALT-203', participantId: 'P003', time: 'Today, 09:18', reason: 'Unusual activity pattern for this time of day', severity: 'Moderate', model: 'Personalized Isolation Forest', status: 'Active', observed: 64, baseline: 64 },
  { id: 'ALT-202', participantId: 'P004', time: 'Today, 08:55', reason: 'Wearable observations temporarily missing', severity: 'Info', model: 'Monitoring rule', status: 'Reviewed', observed: 0, baseline: 82 },
  { id: 'ALT-201', participantId: 'P001', time: 'Yesterday, 18:31', reason: 'Short-lived deviation from personal baseline', severity: 'Moderate', model: 'Global Isolation Forest', status: 'Resolved', observed: 84, baseline: 70 },
]

export const modelMetrics = [
  { name: 'Personalized Isolation Forest', precision: '0.25', recall: '0.48', f1: '0.33', auprc: '0.24', eventRecall: '0.89', delay: '1.0 h', falseAlarms: '8.6', color: '#193B68' },
  { name: 'Global Isolation Forest', precision: '0.18', recall: '0.40', f1: '0.24', auprc: '0.17', eventRecall: '0.83', delay: '1.2 h', falseAlarms: '9.1', color: '#168C91' },
  { name: 'Tuned Statistical Threshold', precision: '0.13', recall: '0.26', f1: '0.17', auprc: '0.12', eventRecall: '0.61', delay: '2.6 h', falseAlarms: '6.7', color: '#8B79C6' },
  { name: 'Fixed Clinical Thresholds', precision: '0.04', recall: '0.05', f1: '0.04', auprc: 'Not reported', eventRecall: '0.21', delay: '0.5 h', falseAlarms: '4.6', color: '#E1A14A' },
]

export const pipeline = [
  ['01', 'Health Data Collection', 'Wearable-like heart rate and activity observations are represented in this local, synthetic demonstration.'],
  ['02', 'Data Preprocessing', 'Observations are organized into time windows; missing samples remain explicitly marked.'],
  ['03', 'Activity-Based Baseline', 'A participant-specific historical pattern is used as the expected reference.'],
  ['04', 'Time Window Analysis', 'Recent observations are compared with the relevant personal and population context.'],
  ['05', 'Anomaly Detection', 'Demonstration rules illustrate how deviations can be surfaced for review.'],
  ['06', 'Alerts and Dashboard', 'An understandable research/demo alert is displayed for a human to review.'],
]
