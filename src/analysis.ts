import { ContractRecord, RiskLevel } from './types'

const severityWeight: Record<RiskLevel, number> = {
  low: 1,
  medium: 2,
  high: 3
}

export function computeRiskScore(record: ContractRecord): number {
  const signalSum = record.riskSignals.reduce((sum, signal) => {
    const weight = severityWeight[signal.severity]
    return sum + signal.score * weight
  }, 0)
  const patternBonus = record.flaggedPatterns.length * 6
  return signalSum + patternBonus
}

export function rankContracts(records: ContractRecord[]): ContractRecord[] {
  return [...records].sort((left, right) => computeRiskScore(right) - computeRiskScore(left))
}

export function summarizeContract(record: ContractRecord): string {
  const name = record.id
  const score = computeRiskScore(record)
  const highSignals = record.riskSignals
    .filter((signal) => signal.severity === 'high')
    .map((signal) => signal.label)
  const concerns = highSignals.length ? highSignals.join(', ') : 'no high-severity flags'
  return `${name}: score ${score} (${concerns})`
}

export function buildPulseReport(records: ContractRecord[]): string[] {
  const ranked = rankContracts(records)
  return ranked.map((record) => summarizeContract(record))
}
