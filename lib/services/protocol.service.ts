import {
    ProtocolRule,
    SanctionRecord,
    SanctionRecordWithDetails,
    PendingApproval,
    PendingApprovalWithDetails
} from '../types'
import {
    mockProtocolRules,
    mockSanctionRecords,
    mockPendingApprovals,
    mockAgents
} from '../mock-data'

class ProtocolService {
    private async delay(ms: number = 300) {
        return new Promise(resolve => setTimeout(resolve, ms))
    }

    // --- Reglas del Protocolo ---
    async getProtocolRules(): Promise<ProtocolRule[]> {
        await this.delay()
        return mockProtocolRules.filter(r => r.active)
    }

    // --- Sanciones ---
    async getSanctions(): Promise<SanctionRecordWithDetails[]> {
        await this.delay()
        return mockSanctionRecords.map(s => ({
            ...s,
            agent: mockAgents.find(a => a.id === s.agent_id)!,
            rule: s.rule_id ? mockProtocolRules.find(r => r.id === s.rule_id) : undefined
        })).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    }

    async createSanction(data: Omit<SanctionRecord, 'id' | 'created_at' | 'updated_at'>): Promise<SanctionRecord> {
        await this.delay()
        const newSanction: SanctionRecord = {
            ...data,
            id: Math.random().toString(36).substr(2, 9),
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        }
        mockSanctionRecords.push(newSanction)
        return newSanction
    }

    // --- Aprobaciones (Rol Autorizador) ---
    async getPendingApprovals(): Promise<PendingApprovalWithDetails[]> {
        await this.delay()
        return mockPendingApprovals.map(p => ({
            ...p,
            agent: mockAgents.find(a => a.id === p.agent_id)!
        })).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    }

    async approveEvent(id: string, authorizerId: string, notes: string): Promise<PendingApproval | null> {
        await this.delay()
        const approval = mockPendingApprovals.find(p => p.id === id)
        if (!approval) return null

        approval.status = 'approved'
        approval.authorizer_notes = notes
        approval.authorized_by = authorizerId
        approval.authorized_at = new Date().toISOString()
        approval.updated_at = new Date().toISOString()

        return { ...approval }
    }

    async rejectEvent(id: string, authorizerId: string, reason: string): Promise<PendingApproval | null> {
        await this.delay()
        const approval = mockPendingApprovals.find(p => p.id === id)
        if (!approval) return null

        approval.status = 'rejected'
        approval.authorizer_notes = reason
        approval.authorized_by = authorizerId
        approval.authorized_at = new Date().toISOString()
        approval.updated_at = new Date().toISOString()

        return { ...approval }
    }
}

export const protocolService = new ProtocolService()
