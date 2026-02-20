// Servicio de Sesiones de Trabajo
// Preparado para Supabase (futuro uso de Realtime)

import { WorkSession, WorkSessionWithDetails } from '../types'
import { mockWorkSessions, mockAgents, mockLocations } from '../mock-data'

class WorkSessionsService {
  private async delay(ms: number = 300) {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  async getActiveSession(agentId: string): Promise<WorkSession | null> {
    await this.delay()
    return mockWorkSessions.find(
      s => s.agent_id === agentId && s.status === 'in_progress'
    ) || null
  }

  async getAllActiveSessions(): Promise<WorkSessionWithDetails[]> {
    await this.delay()
    return mockWorkSessions
      .filter(s => s.status === 'in_progress')
      .map(session => {
        const agent = mockAgents.find(a => a.id === session.agent_id)!
        const location = mockLocations.find(l => l.id === session.location_id)!
        return {
          ...session,
          agent,
          location,
        }
      })
  }

  async getSessionHistory(agentId: string): Promise<WorkSessionWithDetails[]> {
    await this.delay()
    return mockWorkSessions
      .filter(s => s.agent_id === agentId)
      .map(session => {
        const agent = mockAgents.find(a => a.id === session.agent_id)!
        const location = mockLocations.find(l => l.id === session.location_id)!
        return {
          ...session,
          agent,
          location,
        }
      })
      .sort((a, b) => 
        new Date(b.start_time).getTime() - new Date(a.start_time).getTime()
      )
  }

  async startSession(agentId: string, locationId: string): Promise<WorkSession> {
    await this.delay()
    
    // Verificar que no hay sesión activa
    const activeSession = await this.getActiveSession(agentId)
    if (activeSession) {
      throw new Error('Ya existe una sesión activa para este agente')
    }

    const newSession: WorkSession = {
      id: Date.now().toString(),
      agent_id: agentId,
      location_id: locationId,
      start_time: new Date().toISOString(),
      status: 'in_progress',
      created_at: new Date().toISOString(),
    }
    
    mockWorkSessions.push(newSession)
    return newSession
  }

  async endSession(sessionId: string): Promise<WorkSession | null> {
    await this.delay()
    const index = mockWorkSessions.findIndex(s => s.id === sessionId)
    if (index === -1) return null

    mockWorkSessions[index] = {
      ...mockWorkSessions[index],
      end_time: new Date().toISOString(),
      status: 'completed',
    }
    
    return mockWorkSessions[index]
  }
}

export const workSessionsService = new WorkSessionsService()
