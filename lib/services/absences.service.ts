import { AbsenceJustification, AbsenceJustificationWithDetails } from '../types'
import { mockAbsenceJustifications, mockAgents } from '../mock-data'

class AbsencesService {
    private async delay(ms: number = 300) {
        return new Promise(resolve => setTimeout(resolve, ms))
    }

    async getAllJustifications(): Promise<AbsenceJustificationWithDetails[]> {
        await this.delay()
        return mockAbsenceJustifications.map(j => ({
            ...j,
            agent: mockAgents.find(a => a.id === j.agent_id)!
        })).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    }

    async getJustificationsByAgent(agentId: string): Promise<AbsenceJustification[]> {
        await this.delay()
        return mockAbsenceJustifications.filter(j => j.agent_id === agentId)
    }

    async createJustification(data: Omit<AbsenceJustification, 'id' | 'status' | 'created_at' | 'updated_at'>): Promise<AbsenceJustification> {
        await this.delay()
        const newJustification: AbsenceJustification = {
            ...data,
            id: Math.random().toString(36).substr(2, 9),
            status: 'pending',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        }
        mockAbsenceJustifications.push(newJustification)
        return newJustification
    }

    async updateStatus(id: string, status: AbsenceJustification['status'], notes?: string, reviewerId: string = 'system-user'): Promise<AbsenceJustification | null> {
        await this.delay()
        const justification = mockAbsenceJustifications.find(j => j.id === id)
        if (!justification) return null

        justification.status = status
        justification.reviewer_notes = notes
        justification.reviewed_by = reviewerId
        justification.reviewed_at = new Date().toISOString()
        justification.updated_at = new Date().toISOString()

        return { ...justification }
    }
}

export const absencesService = new AbsencesService()
