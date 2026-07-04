'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { GameIcon } from '@/components/icons/GameIcon'
import type { Character } from '@/types/database'

interface ActionEconomyGuideProps {
  character?: Character  // Optional - used to show personalized speed
}

/**
 * Action Economy Guide Component
 *
 * Spiega ai giocatori principianti come funziona l'economia delle azioni in D&D 5e.
 * Collapsible section con visualizzazione a griglia.
 */
export default function ActionEconomyGuide({ character }: ActionEconomyGuideProps) {
  const [expanded, setExpanded] = useState(false)
  const speed = character?.speed || 9  // Default 9m (30ft)

  return (
    <div className="action-economy-guide parchment-card p-4 mb-4">
      {/* Header collapsible */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center justify-between w-full group"
      >
        <div className="flex items-center gap-2">
          <GameIcon name="info" category="ui" size={20} className="text-[var(--teal)]" />
          <h3 className="font-display font-bold text-[var(--ink)]">
            How Do Actions Work?
          </h3>
        </div>
        <div className="text-[var(--ink-light)] group-hover:text-[var(--ink)]">
          {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </button>

      {/* Contenuto espandibile */}
      {expanded && (
        <div className="mt-4">
          {/* Intro */}
          <p className="text-sm text-[var(--ink-light)] mb-4">
            Every <strong>turn</strong> in combat you have several actions available.
            Here's what you can do:
          </p>

          {/* Grid azioni */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* 1 AZIONE */}
            <div className="p-3 bg-[var(--teal)]/10 border border-[var(--teal)]/30 rounded">
              <div className="flex items-center gap-2 mb-2">
                <GameIcon name="sword" category="ui" size={18} className="text-[var(--teal)]" />
                <div className="font-bold text-sm text-[var(--ink)]">⚔️ 1 Action</div>
              </div>
              <div className="text-xs text-[var(--ink-light)] mb-2">
                Each turn you have <strong>ONE</strong> action. You can choose between:
              </div>
              <ul className="text-xs text-[var(--ink-light)] space-y-1 ml-4">
                <li>• <strong>Attack</strong>: strike with a weapon or bare hands</li>
                <li>• <strong>Cast a Spell</strong>: cast a spell</li>
                <li>• <strong>Dash</strong>: double your movement</li>
                <li>• <strong>Dodge</strong>: disadvantage on attacks against you</li>
                <li>• <strong>Disengage</strong>: move without provoking attacks</li>
                <li>• <strong>Hide</strong>: make a Stealth check</li>
                <li>• <strong>Help</strong>: give advantage to an ally</li>
                <li>• <strong>Ready</strong>: prepare an action for a trigger</li>
              </ul>
            </div>

            {/* 1 AZIONE BONUS */}
            <div className="p-3 bg-blue-500/10 border border-blue-400/30 rounded">
              <div className="flex items-center gap-2 mb-2">
                <GameIcon name="zap" category="ui" size={18} className="text-blue-600" />
                <div className="font-bold text-sm text-[var(--ink)]">⚡ 1 Bonus Action</div>
              </div>
              <div className="text-xs text-[var(--ink-light)] mb-2">
                You have <strong>ONE</strong> bonus action per turn, BUT only if something grants it to you!
              </div>
              <div className="text-xs text-[var(--ink-light)] space-y-1">
                <div>
                  ✓ Some class features (e.g. Rogue's Cunning Action)
                </div>
                <div>
                  ✓ Some spells with a "bonus action" casting time
                </div>
                <div className="mt-2 italic text-[var(--teal)]">
                  → See your specific Bonus Actions below! ↓
                </div>
              </div>
            </div>

            {/* 1 REAZIONE */}
            <div className="p-3 bg-purple-500/10 border border-purple-400/30 rounded">
              <div className="flex items-center gap-2 mb-2">
                <GameIcon name="shield" category="ui" size={18} className="text-purple-600" />
                <div className="font-bold text-sm text-[var(--ink)]">🛡️ 1 Reaction</div>
              </div>
              <div className="text-xs text-[var(--ink-light)] mb-2">
                You have <strong>ONE</strong> reaction between turns.
                It recovers at the start of your turn.
              </div>
              <ul className="text-xs text-[var(--ink-light)] space-y-1 ml-4">
                <li>• <strong>Opportunity Attack</strong>: an enemy leaves your reach (1.5m)</li>
                <li>• <strong>Readied Action</strong>: the trigger you chose occurs</li>
                <li>• <strong>Class reactions</strong>: (e.g. Shield for Wizard)</li>
              </ul>
            </div>

            {/* MOVIMENTO */}
            <div className="p-3 bg-green-500/10 border border-green-400/30 rounded">
              <div className="flex items-center gap-2 mb-2">
                <GameIcon name="run" category="ui" size={18} className="text-green-600" />
                <div className="font-bold text-sm text-[var(--ink)]">🏃 Movement</div>
              </div>
              <div className="text-xs text-[var(--ink-light)] mb-2">
                You can move up to <strong>{speed}m</strong> per turn.
              </div>
              <ul className="text-xs text-[var(--ink-light)] space-y-1 ml-4">
                <li>• You can <strong>split</strong> your movement (e.g. 3m → attack → 6m)</li>
                <li>• Dash action: <strong>doubles</strong> movement</li>
                <li>• Movement through difficult terrain: <strong>×2</strong> the cost</li>
              </ul>
            </div>
          </div>

          {/* Interazione oggetto */}
          <div className="mt-3 p-3 bg-amber-500/10 border border-amber-400/30 rounded">
            <div className="flex items-center gap-2 mb-2">
              <GameIcon name="hand" category="ui" size={18} className="text-amber-600" />
              <div className="font-bold text-sm text-[var(--ink)]">🤝 1 Free Object Interaction</div>
            </div>
            <div className="text-xs text-[var(--ink-light)]">
              You can freely interact with <strong>1 object</strong> per turn
              (e.g. drawing/sheathing a weapon, opening a door, picking up an object from the ground).
              If you need to interact with more objects, use the Use an Object action.
            </div>
          </div>

          {/* Nota importante */}
          <div className="mt-4 p-3 bg-[var(--cream)] border border-[var(--ink)]/20 rounded">
            <div className="text-xs text-[var(--ink)] space-y-1">
              <div className="font-bold mb-1">⚠️ Important Rule:</div>
              <div>
                If you cast a spell with a <em>bonus action</em> casting time, you can only cast
                a <strong>cantrip</strong> with your normal action that turn.
                You can't cast 2 spells of level 1+ in the same turn!
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
