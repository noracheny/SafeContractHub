export type RiskLevel = 'low' | 'medium' | 'high'

export interface SafeContractProfile {
  id: string
  ownerCount: number
  moduleCount: number
  recentTxCount: number
  tokenHolders: number
  flaggedPatterns: string[]
  lastAudit?: string
  notes?: string
}

export interface RiskSignal {
  label: string
  severity: RiskLevel
  reason: string
  score: number
}

export interface ContractRecord extends SafeContractProfile {
  riskSignals: RiskSignal[]
}
