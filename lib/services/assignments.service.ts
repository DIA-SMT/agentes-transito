// Servicio de Asignaciones
// Preparado para Supabase

import { Assignment, AssignmentWithDetails } from '../types'
import { mockAssignments, mockAgents, mockLocations } from '../mock-data'

class AssignmentsService {
  private async delay(ms: number = 300) {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  async getAllAssignments(): Promise<AssignmentWithDetails[]> {
    await this.delay()
    return mockAssignments.map(assignment => {
      const agent = mockAgents.find(a => a.id === assignment.agent_id)!
      const location = mockLocations.find(l => l.id === assignment.location_id)!
      return {
        ...assignment,
        agent,
        location,
      }
    })
  }

  async getAssignmentsByAgent(agentId: string): Promise<AssignmentWithDetails[]> {
    await this.delay()
    return mockAssignments
      .filter(a => a.agent_id === agentId)
      .map(assignment => {
        const agent = mockAgents.find(a => a.id === assignment.agent_id)!
        const location = mockLocations.find(l => l.id === assignment.location_id)!
        return {
          ...assignment,
          agent,
          location,
        }
      })
  }

  async getUpcomingAssignments(): Promise<AssignmentWithDetails[]> {
    await this.delay()
    const now = new Date()
    return mockAssignments
      .filter(a => new Date(a.scheduled_start) > now)
      .map(assignment => {
        const agent = mockAgents.find(a => a.id === assignment.agent_id)!
        const location = mockLocations.find(l => l.id === assignment.location_id)!
        return {
          ...assignment,
          agent,
          location,
        }
      })
      .sort((a, b) => 
        new Date(a.scheduled_start).getTime() - new Date(b.scheduled_start).getTime()
      )
  }

  async createAssignment(
    data: Omit<Assignment, 'id' | 'created_at'>
  ): Promise<Assignment> {
    await this.delay()
    const newAssignment: Assignment = {
      ...data,
      id: Date.now().toString(),
      created_at: new Date().toISOString(),
    }
    mockAssignments.push(newAssignment)
    return newAssignment
  }

  async deleteAssignment(id: string): Promise<boolean> {
    await this.delay()
    const index = mockAssignments.findIndex(a => a.id === id)
    if (index === -1) return false
    
    mockAssignments.splice(index, 1)
    return true
  }
}

export const assignmentsService = new AssignmentsService()
