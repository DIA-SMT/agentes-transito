'use client'

import React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ProtocolRule, SanctionType } from '@/lib/types'
import { BookOpen, AlertCircle } from 'lucide-react'

interface ProtocolRulesListProps {
    rules: ProtocolRule[]
}

export function ProtocolRulesList({ rules }: ProtocolRulesListProps) {
    const getSanctionBadge = (type: SanctionType) => {
        switch (type) {
            case 'warning': return <Badge variant="outline" className="text-blue-600 border-blue-200 bg-blue-50">Advertencia</Badge>
            case 'written_warning': return <Badge variant="outline" className="text-amber-600 border-amber-200 bg-amber-50">Apercibimiento</Badge>
            case 'suspension': return <Badge variant="outline" className="text-orange-600 border-orange-200 bg-orange-50">Suspensión</Badge>
            case 'dismissal': return <Badge variant="outline" className="text-red-600 border-red-200 bg-red-50">Cesantía</Badge>
            default: return <Badge variant="outline">{type}</Badge>
        }
    }

    return (
        <div className="space-y-4">
            {rules.map((rule) => (
                <Card key={rule.id} className="overflow-hidden border-l-4 border-l-slate-300 dark:border-l-slate-700">
                    <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-2">
                                <BookOpen className="w-4 h-4 text-slate-400" />
                                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{rule.article}</span>
                            </div>
                            {getSanctionBadge(rule.sanction_type)}
                        </div>
                        <h4 className="text-base font-bold mb-1">{rule.title}</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            {rule.description}
                        </p>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}
