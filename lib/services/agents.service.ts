// Servicio de Agentes
// Capa de abstracción preparada para Supabase
// Por ahora usa datos mockeados, luego se reemplazará con llamadas reales a Supabase

import { Agent, InactiveReason, AgentWithDetails } from '../types'
import { mockAgents, mockWorkSessions, mockLocations } from '../mock-data'

class AgentsService {
  // Simula delay de red
  private async delay(ms: number = 300) {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  async getAllAgents(): Promise<Agent[]> {
    await this.delay()
    return [...mockAgents]
  }

  async getActiveAgents(): Promise<Agent[]> {
    await this.delay()
    return mockAgents.filter(a => a.status === 'active')
  }

  async getInactiveAgents(): Promise<Agent[]> {
    await this.delay()
    return mockAgents.filter(a => a.status === 'inactive')
  }

  async getAgentById(id: string): Promise<Agent | null> {
    await this.delay()
    return mockAgents.find(a => a.id === id) || null
  }

  async createAgent(data: Omit<Agent, 'id' | 'created_at' | 'updated_at'>): Promise<Agent> {
    await this.delay()
    const newAgent: Agent = {
      ...data,
      id: Date.now().toString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    mockAgents.push(newAgent)
    return newAgent
  }

  async updateAgent(id: string, data: Partial<Agent>): Promise<Agent | null> {
    await this.delay()
    const index = mockAgents.findIndex(a => a.id === id)
    if (index === -1) return null
    
    mockAgents[index] = {
      ...mockAgents[index],
      ...data,
      updated_at: new Date().toISOString(),
    }
    return mockAgents[index]
  }

  async deactivateAgent(
    id: string, 
    reason: InactiveReason, 
    notes?: string
  ): Promise<Agent | null> {
    return this.updateAgent(id, {
      status: 'inactive',
      inactive_reason: reason,
      inactive_reason_notes: notes,
    })
  }

  async activateAgent(id: string): Promise<Agent | null> {
    return this.updateAgent(id, {
      status: 'active',
      inactive_reason: undefined,
      inactive_reason_notes: undefined,
    })
  }

  async getAgentsWithActiveSessions(): Promise<AgentWithDetails[]> {
    await this.delay()
    const activeSessions = mockWorkSessions.filter(s => s.status === 'in_progress')
    
    return mockAgents
      .filter(agent => agent.status === 'active')
      .map(agent => {
        const session = activeSessions.find(s => s.agent_id === agent.id)
        const location = session 
          ? mockLocations.find(l => l.id === session.location_id)
          : undefined

        return {
          ...agent,
          current_session: session && location ? {
            ...session,
            location,
          } : undefined,
        }
      })
  }
}

// Singleton para mantener estado entre renders (simula conexión persistente)
export const agentsService = new AgentsService()
