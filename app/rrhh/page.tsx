'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Agent, PendingApprovalWithDetails } from '@/lib/types'
import { agentsService } from '@/lib/services/agents.service'
import { protocolService } from '@/lib/services/protocol.service'
import { AgentsList } from '@/components/agents/agents-list'
import { DeactivateAgentDialog } from '@/components/agents/deactivate-agent-dialog'
import { PendingApprovalsList } from '@/components/rrhh/approvals/pending-approvals-list'
import { ApproveEventDialog } from '@/components/rrhh/approvals/approve-event-dialog'
import { toast } from 'sonner'

export default function RRHHPage() {
  const [agents, setAgents] = useState<Agent[]>([])
  const [approvals, setApprovals] = useState<PendingApprovalWithDetails[]>([])
  const [loading, setLoading] = useState(true)
  const [deactivateAgent, setDeactivateAgent] = useState<Agent | null>(null)

  // States for approvals
  const [selectedApproval, setSelectedApproval] = useState<PendingApprovalWithDetails | null>(null)
  const [approvalDialogOpen, setApprovalDialogOpen] = useState(false)
  const [approvalMode, setApprovalMode] = useState<'approve' | 'reject'>('approve')

  const loadData = async () => {
    setLoading(true)
    try {
      const [agentsData, approvalsData] = await Promise.all([
        agentsService.getAllAgents(),
        protocolService.getPendingApprovals()
      ])
      setAgents(agentsData)
      setApprovals(approvalsData)
    } catch (error) {
      console.error('Error loading RRHH data:', error)
      toast.error('Error al cargar datos')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const activeAgents = agents.filter(a => a.status === 'active')
  const inactiveAgents = agents.filter(a => a.status === 'inactive')
  const pendingApprovalsCount = approvals.filter(a => a.status === 'pending').length

  const handleDeactivateAgent = async (reason: any, notes?: string) => {
    if (!deactivateAgent) return
    await agentsService.deactivateAgent(deactivateAgent.id, reason, notes)
    await loadData()
    setDeactivateAgent(null)
  }

  const handleActivateAgent = async (agent: Agent) => {
    await agentsService.activateAgent(agent.id)
    await loadData()
  }

  // Approval Handlers
  const openApprovalDialog = (approval: PendingApprovalWithDetails, mode: 'approve' | 'reject') => {
    setSelectedApproval(approval)
    setApprovalMode(mode)
    setApprovalDialogOpen(true)
  }

  const handleConfirmApproval = async (notes: string) => {
    if (!selectedApproval) return
    try {
      if (approvalMode === 'approve') {
        await protocolService.approveEvent(selectedApproval.id, 'RRHH_USER', notes)
        toast.success('Evento autorizado correctamente')
      } else {
        await protocolService.rejectEvent(selectedApproval.id, 'RRHH_USER', notes)
        toast.info('Solicitud rechazada')
      }
      await loadData()
      setApprovalDialogOpen(false)
    } catch (error) {
      toast.error('Error al procesar la solicitud')
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 pb-12">
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50">Recursos Humanos</h1>
            <p className="text-slate-500 mt-1">
              Gestión integral de personal y autorizaciones especiales
            </p>
          </div>
          <div className="bg-amber-100 dark:bg-amber-900/30 px-4 py-2 rounded-lg border border-amber-200 dark:border-amber-800 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            <span className="text-sm font-semibold text-amber-700 dark:text-amber-400 font-mono">
              {pendingApprovalsCount} Tareas Pendientes
            </span>
          </div>
        </div>

        {/* Agents List Card */}
        <Card className="border-slate-200 dark:border-slate-800">
          <CardContent className="pt-6">
            <Tabs defaultValue="all">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <TabsList className="bg-slate-100 dark:bg-slate-800">
                  <TabsTrigger value="all">
                    Todos <Badge variant="secondary" className="ml-2 bg-white dark:bg-slate-950">{agents.length}</Badge>
                  </TabsTrigger>
                  <TabsTrigger value="active">
                    Activos <Badge variant="secondary" className="ml-2 bg-white dark:bg-slate-950">{activeAgents.length}</Badge>
                  </TabsTrigger>
                  <TabsTrigger value="inactive">
                    Inactivos <Badge variant="secondary" className="ml-2 bg-white dark:bg-slate-950">{inactiveAgents.length}</Badge>
                  </TabsTrigger>
                  <TabsTrigger value="approvals" className="relative">
                    Autorizaciones
                    {pendingApprovalsCount > 0 && (
                      <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] text-white font-bold animate-bounce">
                        {pendingApprovalsCount}
                      </span>
                    )}
                  </TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="all" className="mt-0">
                <AgentsList
                  agents={agents}
                  loading={loading}
                  onDeactivate={setDeactivateAgent}
                  onActivate={handleActivateAgent}
                />
              </TabsContent>

              <TabsContent value="active" className="mt-0">
                <AgentsList
                  agents={activeAgents}
                  loading={loading}
                  onDeactivate={setDeactivateAgent}
                  onActivate={handleActivateAgent}
                />
              </TabsContent>

              <TabsContent value="inactive" className="mt-0">
                <AgentsList
                  agents={inactiveAgents}
                  loading={loading}
                  onDeactivate={setDeactivateAgent}
                  onActivate={handleActivateAgent}
                />
              </TabsContent>

              <TabsContent value="approvals" className="mt-0">
                <div className="space-y-4">
                  <div className="p-4 bg-amber-50 dark:bg-amber-900/10 rounded-lg border border-amber-100 dark:border-amber-900/30">
                    <h3 className="text-sm font-bold text-amber-800 dark:text-amber-400 mb-1">Centro de Autorizaciones</h3>
                    <p className="text-xs text-amber-700 dark:text-amber-500">
                      Revise y procese solicitudes de agentes para eventos fuera de jornada normal o protocolos excepcionales.
                    </p>
                  </div>
                  {loading ? (
                    <div className="h-64 flex items-center justify-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    </div>
                  ) : (
                    <PendingApprovalsList
                      approvals={approvals}
                      onApprove={(a) => openApprovalDialog(a, 'approve')}
                      onReject={(a) => openApprovalDialog(a, 'reject')}
                    />
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      <DeactivateAgentDialog
        agent={deactivateAgent}
        open={!!deactivateAgent}
        onOpenChange={(open) => !open && setDeactivateAgent(null)}
        onSubmit={handleDeactivateAgent}
      />

      <ApproveEventDialog
        isOpen={approvalDialogOpen}
        onClose={() => setApprovalDialogOpen(false)}
        approval={selectedApproval}
        mode={approvalMode}
        onConfirm={handleConfirmApproval}
      />
    </div>
  )
}
