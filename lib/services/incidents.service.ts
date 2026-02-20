import { Incident, IncidentWithDetails } from '../types'
import { mockIncidents, mockAgents, mockLocations } from '../mock-data'

class IncidentsService {
    private async delay(ms: number = 300) {
        return new Promise(resolve => setTimeout(resolve, ms))
    }

    async getAllIncidents(): Promise<IncidentWithDetails[]> {
        await this.delay()
        return mockIncidents.map(incident => ({
            ...incident,
            agent: mockAgents.find(a => a.id === incident.agent_id)!,
            location: incident.location_id
                ? mockLocations.find(l => l.id === incident.location_id)
                : undefined
        })).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    }

    async getIncidentsByAgent(agentId: string): Promise<Incident[]> {
        await this.delay()
        return mockIncidents.filter(i => i.agent_id === agentId)
    }

    async createIncident(data: Omit<Incident, 'id' | 'status' | 'created_at' | 'updated_at'>): Promise<Incident> {
        await this.delay()
        const newIncident: Incident = {
            ...data,
            id: Math.random().toString(36).substr(2, 9),
            status: 'open',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
        }
        mockIncidents.push(newIncident)
        return newIncident
    }

    async resolveIncident(id: string, notes: string): Promise<Incident | null> {
        await this.delay()
        const incident = mockIncidents.find(i => i.id === id)
        if (!incident) return null

        incident.status = 'resolved'
        incident.resolution_notes = notes
        incident.resolved_at = new Date().toISOString()
        incident.updated_at = new Date().toISOString()

        return { ...incident }
    }

    async updateIncidentStatus(id: string, status: Incident['status']): Promise<Incident | null> {
        await this.delay()
        const incident = mockIncidents.find(i => i.id === id)
        if (!incident) return null

        incident.status = status
        incident.updated_at = new Date().toISOString()

        return { ...incident }
    }
}

export const incidentsService = new IncidentsService()
