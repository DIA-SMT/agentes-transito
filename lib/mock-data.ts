// Datos mockeados para desarrollo
// En producción, estos datos vendrán de Supabase

import {
  Agent, Location, Assignment, WorkSession,
  Incident, BreakSession, AbsenceJustification,
  PendingApproval, ProtocolRule, SanctionRecord,
} from './types'

export const mockAgents: Agent[] = [
  {
    id: '1',
    name: 'Juan Pérez',
    email: 'juan.perez@transito.gov',
    phone: '+54 11 1234-5678',
    status: 'active',
    created_at: '2024-01-15T10:00:00Z',
    updated_at: '2024-01-15T10:00:00Z',
  },
  {
    id: '2',
    name: 'María González',
    email: 'maria.gonzalez@transito.gov',
    phone: '+54 11 2345-6789',
    status: 'active',
    created_at: '2024-01-20T10:00:00Z',
    updated_at: '2024-01-20T10:00:00Z',
  },
  {
    id: '3',
    name: 'Carlos Rodríguez',
    email: 'carlos.rodriguez@transito.gov',
    phone: '+54 11 3456-7890',
    status: 'inactive',
    inactive_reason: 'vacation',
    inactive_reason_notes: 'Vacaciones de verano',
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-02-15T10:00:00Z',
  },
  {
    id: '4',
    name: 'Ana Martínez',
    email: 'ana.martinez@transito.gov',
    phone: '+54 11 4567-8901',
    status: 'inactive',
    inactive_reason: 'medical_leave',
    inactive_reason_notes: 'Licencia médica por 2 semanas',
    created_at: '2024-02-01T10:00:00Z',
    updated_at: '2024-02-10T10:00:00Z',
  },
]

export const mockLocations: Location[] = [
  {
    id: '1',
    name: 'Av. Corrientes y Florida',
    address: 'Av. Corrientes 1000, CABA',
    latitude: -34.603722,
    longitude: -58.381592,
    description: 'Intersección principal del microcentro',
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-01-10T10:00:00Z',
  },
  {
    id: '2',
    name: 'Av. 9 de Julio y Corrientes',
    address: 'Av. 9 de Julio 1000, CABA',
    latitude: -34.603851,
    longitude: -58.380934,
    description: 'Zona del Obelisco',
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-01-10T10:00:00Z',
  },
  {
    id: '3',
    name: 'Av. Cabildo y Juramento',
    address: 'Av. Cabildo 2000, CABA',
    latitude: -34.560000,
    longitude: -58.450000,
    description: 'Belgrano - zona comercial',
    created_at: '2024-01-10T10:00:00Z',
    updated_at: '2024-01-10T10:00:00Z',
  },
]

export const mockAssignments: Assignment[] = [
  {
    id: '1',
    agent_id: '1',
    location_id: '1',
    scheduled_start: '2024-02-20T08:00:00Z',
    scheduled_end: '2024-02-20T16:00:00Z',
    created_at: '2024-02-15T10:00:00Z',
  },
  {
    id: '2',
    agent_id: '2',
    location_id: '2',
    scheduled_start: '2024-02-20T08:00:00Z',
    scheduled_end: '2024-02-20T16:00:00Z',
    created_at: '2024-02-15T10:00:00Z',
  },
  {
    id: '3',
    agent_id: '1',
    location_id: '1',
    scheduled_start: '2024-02-21T08:00:00Z',
    scheduled_end: '2024-02-21T16:00:00Z',
    created_at: '2024-02-15T10:00:00Z',
  },
]

export const mockWorkSessions: WorkSession[] = [
  {
    id: '1',
    agent_id: '1',
    location_id: '1',
    start_time: '2024-02-19T08:15:00Z',
    status: 'in_progress',
    created_at: '2024-02-19T08:15:00Z',
  },
]

// ─── Módulo: Registro de Incidentes ───────────────────────────────────────────

export const mockIncidents: Incident[] = [
  {
    id: '1',
    agent_id: '1',
    location_id: '1',
    type: 'traffic_accident',
    severity: 'high',
    status: 'open',
    description: 'Choque leve entre dos vehículos particulares frente al puesto de control. Se solicitó presencia policial.',
    reported_by: 'Juan Pérez',
    created_at: '2024-02-19T09:30:00Z',
    updated_at: '2024-02-19T09:30:00Z',
  },
  {
    id: '2',
    agent_id: '2',
    location_id: '2',
    type: 'public_complaint',
    severity: 'low',
    status: 'resolved',
    description: 'Ciudadano realizó queja sobre demoras en el cruce peatonal.',
    resolution_notes: 'Se explicó el procedimiento al ciudadano. Situación normalizada.',
    reported_by: 'María González',
    resolved_at: '2024-02-18T14:00:00Z',
    created_at: '2024-02-18T13:00:00Z',
    updated_at: '2024-02-18T14:00:00Z',
  },
  {
    id: '3',
    agent_id: '1',
    type: 'equipment_failure',
    severity: 'medium',
    status: 'in_review',
    description: 'El radio de comunicación presentó fallas intermitentes durante el turno matutino.',
    reported_by: 'Juan Pérez',
    created_at: '2024-02-17T11:00:00Z',
    updated_at: '2024-02-17T11:00:00Z',
  },
]

// ─── Módulo: Control de Descansos ─────────────────────────────────────────────

export const mockBreakSessions: BreakSession[] = [
  {
    id: '1',
    agent_id: '1',
    type: 'lunch',
    status: 'completed',
    start_time: '2024-02-19T12:00:00Z',
    end_time: '2024-02-19T12:30:00Z',
    created_at: '2024-02-19T12:00:00Z',
  },
  {
    id: '2',
    agent_id: '2',
    type: 'short_pause',
    status: 'active',
    start_time: '2024-02-19T10:15:00Z',
    created_at: '2024-02-19T10:15:00Z',
  },
  {
    id: '3',
    agent_id: '1',
    type: 'short_pause',
    status: 'completed',
    start_time: '2024-02-19T10:00:00Z',
    end_time: '2024-02-19T10:15:00Z',
    created_at: '2024-02-19T10:00:00Z',
  },
]

// ─── Módulo: Justificación de Faltas ──────────────────────────────────────────

export const mockAbsenceJustifications: AbsenceJustification[] = [
  {
    id: '1',
    agent_id: '3',
    absence_date: '2024-02-15',
    reason: 'illness',
    description: 'Cuadro gripal con fiebre alta. Adjunto certificado médico.',
    status: 'approved',
    reviewer_notes: 'Documentación recibida y validada.',
    reviewed_by: 'RRHH Supervisor',
    reviewed_at: '2024-02-16T10:00:00Z',
    created_at: '2024-02-15T18:00:00Z',
    updated_at: '2024-02-16T10:00:00Z',
  },
  {
    id: '2',
    agent_id: '2',
    absence_date: '2024-02-19',
    reason: 'transport_issue',
    description: 'Paro de transporte público impidió llegar al puesto asignado.',
    status: 'pending',
    created_at: '2024-02-19T07:00:00Z',
    updated_at: '2024-02-19T07:00:00Z',
  },
  {
    id: '3',
    agent_id: '4',
    absence_date: '2024-02-10',
    reason: 'medical_appointment',
    description: 'Turno médico programado con especialista. No pudo reprogramarse.',
    status: 'rejected',
    reviewer_notes: 'No se presentó documentación suficiente.',
    reviewed_by: 'RRHH Supervisor',
    reviewed_at: '2024-02-11T09:00:00Z',
    created_at: '2024-02-09T20:00:00Z',
    updated_at: '2024-02-11T09:00:00Z',
  },
]

// ─── Módulo: Rol Autorizador ───────────────────────────────────────────────────

export const mockPendingApprovals: PendingApproval[] = [
  {
    id: '1',
    agent_id: '1',
    requested_by: 'Supervisor Turno A',
    event_type: 'overtime',
    description: 'Agente Juan Pérez solicita 2 horas extra por evento especial en el microcentro.',
    status: 'pending',
    created_at: '2024-02-19T14:00:00Z',
    updated_at: '2024-02-19T14:00:00Z',
  },
  {
    id: '2',
    agent_id: '2',
    requested_by: 'Jefe de Zona',
    event_type: 'location_change',
    description: 'Cambio de puesto de Av. 9 de Julio a Av. Cabildo por necesidad operativa.',
    status: 'approved',
    authorizer_notes: 'Aprobado. Se actualiza el registro de asignación.',
    authorized_by: 'Autorizador General',
    authorized_at: '2024-02-18T16:00:00Z',
    created_at: '2024-02-18T15:00:00Z',
    updated_at: '2024-02-18T16:00:00Z',
  },
  {
    id: '3',
    agent_id: '1',
    requested_by: 'Agente',
    event_type: 'early_leave',
    description: 'Solicitud de salida anticipada 1 hora por emergencia familiar.',
    status: 'pending',
    created_at: '2024-02-19T11:00:00Z',
    updated_at: '2024-02-19T11:00:00Z',
  },
]

// ─── Módulo: Protocolo y Sanciones ────────────────────────────────────────────

export const mockProtocolRules: ProtocolRule[] = [
  {
    id: '1',
    article: 'Art. 1',
    title: 'Puntualidad y Presentismo',
    description: 'El agente debe presentarse en su puesto asignado con 10 minutos de anticipación al horario de inicio de turno. Tres llegadas tarde en un mes calendario constituyen falta grave.',
    sanction_type: 'warning',
    active: true,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    article: 'Art. 2',
    title: 'Uso del Uniforme',
    description: 'El uso correcto y completo del uniforme reglamentario es obligatorio durante toda la jornada laboral. La presentación en estado incorrecto será sancionada.',
    sanction_type: 'written_warning',
    active: true,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '3',
    article: 'Art. 3',
    title: 'Abandono de Puesto',
    description: 'El abandono del puesto asignado sin autorización expresa del supervisor de turno constituye falta grave e irá acompañada de la sanción correspondiente.',
    sanction_type: 'suspension',
    active: true,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '4',
    article: 'Art. 4',
    title: 'Conducta con el Público',
    description: 'El trato con la ciudadanía debe ser siempre respetuoso y profesional. Los incidentes de conducta inapropiada serán evaluados y podrán derivar en cesantía.',
    sanction_type: 'dismissal',
    active: true,
    created_at: '2024-01-01T00:00:00Z',
  },
  {
    id: '5',
    article: 'Art. 5',
    title: 'Uso de Dispositivos Personales',
    description: 'El uso de teléfonos personales está restringido durante la jornada activa, salvo en casos de emergencia debidamente justificados.',
    sanction_type: 'warning',
    active: true,
    created_at: '2024-01-01T00:00:00Z',
  },
]

export const mockSanctionRecords: SanctionRecord[] = [
  {
    id: '1',
    agent_id: '2',
    rule_id: '1',
    sanction_type: 'warning',
    description: 'Tercera llegada tarde del mes. Se aplica apercibimiento según Art. 1.',
    applied_by: 'Jefe de RRHH',
    appeal_status: 'none',
    created_at: '2024-02-10T09:00:00Z',
    updated_at: '2024-02-10T09:00:00Z',
  },
  {
    id: '2',
    agent_id: '3',
    rule_id: '2',
    sanction_type: 'written_warning',
    description: 'Presentación con uniforme incompleto en dos oportunidades consecutivas.',
    applied_by: 'Supervisor de Turno',
    appeal_status: 'pending',
    appeal_notes: 'El agente alega que el chaleco fue dañado y solicitó reposición.',
    created_at: '2024-02-05T08:00:00Z',
    updated_at: '2024-02-07T10:00:00Z',
  },
]

