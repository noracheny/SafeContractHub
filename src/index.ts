export * from './types'
export * from './analysis'

import { buildPulseReport } from './analysis'
import { ContractRecord } from './types'
import { seedContracts } from '../data/seed'

export function captureWave(records: ContractRecord[] = seedContracts) {
  return records.map((record) => ({
    id: record.id,
    summary: buildPulseReport([record])[0],
    signalCount: record.riskSignals.length
  }))
}

export { seedContracts }
