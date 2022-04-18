import { ContractRecord } from '../src/types'

export const seedContracts: ContractRecord[] = [
  {
    id: 'safe-001',
    ownerCount: 3,
    moduleCount: 5,
    recentTxCount: 48,
    tokenHolders: 120,
    flaggedPatterns: ['new admin module', 'high tx variance'],
    lastAudit: '2022-01-08',
    notes:
      'owner set is small but there is a weekly deployment cadence; still worth monitoring',
    riskSignals: [
      {
        label: 'New module spike',
        severity: 'medium',
        reason: 'three modules deployed within 24h without public announcement',
        score: 60
      },
      {
        label: 'Thin owners',
        severity: 'low',
        reason: 'only three onchain keys authorized and two of them have rarely transacted',
        score: 30
      }
    ]
  },
  {
    id: 'safe-002',
    ownerCount: 6,
    moduleCount: 2,
    recentTxCount: 220,
    tokenHolders: 410,
    flaggedPatterns: ['early lp lock', 'multi-sig refresh'],
    lastAudit: '2022-02-22',
    notes: 'Liquidity lock is opaque but consistent with community write-ups.',
    riskSignals: [
      {
        label: 'Busy transaction window',
        severity: 'medium',
        reason: 'sustained 200+ transactions per day without module rotation',
        score: 55
      },
      {
        label: 'Audit gap',
        severity: 'low',
        reason: 'no public re-audit after the last module change',
        score: 25
      }
    ]
  },
  {
    id: 'safe-003',
    ownerCount: 2,
    moduleCount: 8,
    recentTxCount: 12,
    tokenHolders: 9,
    flaggedPatterns: ['single signer'],
    lastAudit: '2021-12-01',
    notes: 'Dormant experimental vault with low liquidity but single signer is concerning.',
    riskSignals: [
      {
        label: 'Concentrated control',
        severity: 'high',
        reason: 'only two keys and one signer handles migration updates',
        score: 80
      }
    ]
  }
]
