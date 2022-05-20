#!/usr/bin/env node
import { buildPulseReport, computeRiskScore } from './analysis'
import { seedContracts } from '../data/seed'

type CliParams = {
  contractId?: string
}

function parseCli(argv: string[]): CliParams {
  const params: CliParams = {}
  argv.forEach((token) => {
    if (token.startsWith('--contract-id=')) {
      params.contractId = token.split('=')[1]
    }
  })
  return params
}

function printFullRecord(recordId: string) {
  const record = seedContracts.find((contract) => contract.id === recordId)
  if (!record) {
    console.error(`Contract ${recordId} not found in the seed list.`)
    process.exit(1)
  }
  const score = computeRiskScore(record)
  console.log(`Detailed profile for ${recordId} (score ${score})`)
  console.log(JSON.stringify(record, null, 2))
}

function printPulse() {
  const report = buildPulseReport(seedContracts)
  console.log('SafeContractPulse weekly summary:')
  report.forEach((line) => console.log(`  - ${line}`))
}

if (require.main === module) {
  const params = parseCli(process.argv.slice(2))
  if (params.contractId) {
    printFullRecord(params.contractId)
  } else {
    printPulse()
  }
}
