// Servicio de Ubicaciones/Puestos
// Preparado para Supabase

import { Location } from '../types'
import { mockLocations } from '../mock-data'

class LocationsService {
  private async delay(ms: number = 300) {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  async getAllLocations(): Promise<Location[]> {
    await this.delay()
    return [...mockLocations]
  }

  async getLocationById(id: string): Promise<Location | null> {
    await this.delay()
    return mockLocations.find(l => l.id === id) || null
  }

  async createLocation(
    data: Omit<Location, 'id' | 'created_at' | 'updated_at'>
  ): Promise<Location> {
    await this.delay()
    const newLocation: Location = {
      ...data,
      id: Date.now().toString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
    mockLocations.push(newLocation)
    return newLocation
  }

  async updateLocation(id: string, data: Partial<Location>): Promise<Location | null> {
    await this.delay()
    const index = mockLocations.findIndex(l => l.id === id)
    if (index === -1) return null
    
    mockLocations[index] = {
      ...mockLocations[index],
      ...data,
      updated_at: new Date().toISOString(),
    }
    return mockLocations[index]
  }

  async deleteLocation(id: string): Promise<boolean> {
    await this.delay()
    const index = mockLocations.findIndex(l => l.id === id)
    if (index === -1) return false
    
    mockLocations.splice(index, 1)
    return true
  }
}

export const locationsService = new LocationsService()
