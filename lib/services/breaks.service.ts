import { BreakSession, BreakSessionWithDetails, BreakType } from '../types'
import { mockBreakSessions, mockAgents } from '../mock-data'

class BreaksService {
    private async delay(ms: number = 300) {
        return new Promise(resolve => setTimeout(resolve, ms))
    }

    async getActiveBreak(agentId: string): Promise<BreakSession | null> {
        await this.delay()
        return mockBreakSessions.find(b => b.agent_id === agentId && b.status === 'active') || null
    }

    async getBreakHistory(agentId: string): Promise<BreakSessionWithDetails[]> {
        await this.delay()
        return mockBreakSessions
            .filter(b => b.agent_id === agentId)
            .map(b => ({
                ...b,
                agent: mockAgents.find(a => a.id === b.agent_id)!
            }))
            .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    }

    async getAllBreaks(): Promise<BreakSessionWithDetails[]> {
        await this.delay()
        return mockBreakSessions.map(b => ({
            ...b,
            agent: mockAgents.find(a => a.id === b.agent_id)!
        })).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    }

    async startBreak(agentId: string, type: BreakType): Promise<BreakSession> {
        await this.delay()

        // Finalizar cualquier break activo previo (seguridad)
        const active = mockBreakSessions.find(b => b.agent_id === agentId && b.status === 'active')
        if (active) {
            active.status = 'completed'
            active.end_time = new Date().toISOString()
        }

        const newBreak: BreakSession = {
            id: Math.random().toString(36).substr(2, 9),
            agent_id: agentId,
            type,
            status: 'active',
            start_time: new Date().toISOString(),
            created_at: new Date().toISOString(),
        }
        mockBreakSessions.push(newBreak)
        return newBreak
    }

    async endBreak(breakId: string): Promise<BreakSession | null> {
        await this.delay()
        const breakSession = mockBreakSessions.find(b => b.id === breakId)
        if (!breakSession) return null

        breakSession.status = 'completed'
        breakSession.end_time = new Date().toISOString()

        return { ...breakSession }
    }
}

export const breaksService = new BreaksService()
