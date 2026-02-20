// Tipos centrales del sistema
// Preparado para integración con Supabase (coincide con estructura de tablas futuras)

export type AgentStatus = 'active' | 'inactive'

export type InactiveReason =
  | 'vacation'
  | 'medical_leave'
  | 'suspension'
  | 'personal_leave'
  | 'other'

export type WorkSessionStatus = 'in_progress' | 'completed'

export interface Agent {
  id: string
  name: string
  email: string
  phone: string
  status: AgentStatus
  inactive_reason?: InactiveReason
  inactive_reason_notes?: string
  created_at: string
  updated_at: string
}

export interface Location {
  id: string
  name: string
  address: string
  latitude?: number
  longitude?: number
  description?: string
  created_at: string
  updated_at: string
}

export interface Assignment {
  id: string
  agent_id: string
  location_id: string
  scheduled_start: string
  scheduled_end: string
  created_at: string
}

export interface WorkSession {
  id: string
  agent_id: string
  location_id: string
  start_time: string
  end_time?: string
  status: WorkSessionStatus
  created_at: string
}

// Tipos extendidos para vistas (joins simulados)
export interface AgentWithDetails extends Agent {
  current_session?: WorkSession & {
    location: Location
  }
}

export interface AssignmentWithDetails extends Assignment {
  agent: Agent
  location: Location
}

export interface WorkSessionWithDetails extends WorkSession {
  agent: Agent
  location: Location
}

// ─── Módulo: Registro de Incidentes ───────────────────────────────────────────

export type IncidentSeverity = 'low' | 'medium' | 'high' | 'critical'
export type IncidentStatus = 'open' | 'in_review' | 'resolved' | 'closed'
export type IncidentType =
  | 'traffic_accident'
  | 'agent_misconduct'
  | 'equipment_failure'
  | 'public_complaint'
  | 'security_threat'
  | 'other'

export interface Incident {
  id: string
  agent_id: string
  location_id?: string
  type: IncidentType
  severity: IncidentSeverity
  status: IncidentStatus
  description: string
  resolution_notes?: string
  reported_by: string       // nombre del reportante
  resolved_at?: string
  created_at: string
  updated_at: string
}

export interface IncidentWithDetails extends Incident {
  agent: Agent
  location?: Location
}

// ─── Módulo: Control de Descansos ─────────────────────────────────────────────

export type BreakType = 'lunch' | 'short_pause' | 'medical' | 'personal'
export type BreakStatus = 'active' | 'completed'

export interface BreakSession {
  id: string
  agent_id: string
  type: BreakType
  status: BreakStatus
  start_time: string
  end_time?: string
  notes?: string
  created_at: string
}

export interface BreakSessionWithDetails extends BreakSession {
  agent: Agent
}

// ─── Módulo: Justificación de Faltas ──────────────────────────────────────────

export type AbsenceStatus = 'pending' | 'approved' | 'rejected'
export type AbsenceReason =
  | 'illness'
  | 'family_emergency'
  | 'medical_appointment'
  | 'transport_issue'
  | 'personal'
  | 'other'

export interface AbsenceJustification {
  id: string
  agent_id: string
  absence_date: string
  reason: AbsenceReason
  description: string
  status: AbsenceStatus
  reviewer_notes?: string
  reviewed_by?: string
  reviewed_at?: string
  created_at: string
  updated_at: string
}

export interface AbsenceJustificationWithDetails extends AbsenceJustification {
  agent: Agent
}

// ─── Módulo: Rol Autorizador (Eventos Excepcionales) ──────────────────────────

export type ApprovalStatus = 'pending' | 'approved' | 'rejected'
export type EventType =
  | 'overtime'
  | 'location_change'
  | 'early_leave'
  | 'special_assignment'
  | 'emergency_protocol'

export interface PendingApproval {
  id: string
  agent_id: string
  requested_by: string
  event_type: EventType
  description: string
  status: ApprovalStatus
  authorizer_notes?: string
  authorized_by?: string
  authorized_at?: string
  created_at: string
  updated_at: string
}

export interface PendingApprovalWithDetails extends PendingApproval {
  agent: Agent
}

// ─── Módulo: Protocolo y Sanciones ────────────────────────────────────────────

export type SanctionType = 'warning' | 'written_warning' | 'suspension' | 'dismissal'

export interface ProtocolRule {
  id: string
  article: string
  title: string
  description: string
  sanction_type: SanctionType
  active: boolean
  created_at: string
}

export interface SanctionRecord {
  id: string
  agent_id: string
  rule_id?: string
  sanction_type: SanctionType
  description: string
  applied_by: string
  appeal_status?: 'none' | 'pending' | 'accepted' | 'rejected'
  appeal_notes?: string
  created_at: string
  updated_at: string
}

export interface SanctionRecordWithDetails extends SanctionRecord {
  agent: Agent
  rule?: ProtocolRule
}

