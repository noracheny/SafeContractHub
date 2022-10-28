import { ContractRecord } from './types'
import { computeRiskScore } from './analysis'

export function formatOverviewLine(record: ContractRecord): string {
  const score = computeRiskScore(record)
  const topSignal = record.riskSignals[0]
  const topLabel = topSignal ? `${topSignal.label} (${topSignal.severity})` : 'no flagged signals'
  const patterns = record.flaggedPatterns.length
    ? `patterns=${record.flaggedPatterns.join(', ')}`
    : 'patterns=none'
  return `${record.id} score=${score} ${topLabel} ${patterns}`
}

export function formatDetail(record: ContractRecord): string {
  const score = computeRiskScore(record)
  const signals = record.riskSignals.map((signal) => `${signal.label}[${signal.severity}]`).join(', ')
  return [`${record.id}:`, `  Score: ${score}`, `  Signals: ${signals || 'none'}`, `  Flags: ${record.flaggedPatterns.join(', ') || 'none'}`].join('\n')
}
