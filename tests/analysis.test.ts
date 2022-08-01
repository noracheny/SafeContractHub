import { buildPulseReport, computeRiskScore } from '../src/analysis'
import { seedContracts } from '../data/seed'

test('computeRiskScore returns numeric sum', () => {
  const [record] = seedContracts
  const score = computeRiskScore(record)
  if (typeof score !== 'number' || score <= 0) {
    throw new Error('Expected positive numerical score')
  }
})

test('buildPulseReport includes every contract id once', () => {
  const reports = buildPulseReport(seedContracts)
  const ids = reports.map((report) => report.split(':')[0])
  if (ids.length !== new Set(ids).size) {
    throw new Error('Duplicate ids in report')
  }
})
