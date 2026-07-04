'use client'

import { useState } from 'react'
import { GameIcon } from '@/components/icons/GameIcon'
import { ChevronDown, ChevronRight } from 'lucide-react'

interface GuideSection {
  id: string
  title: string
  icon: string
  content: React.ReactNode
}

interface QuickGuideProps {
  defaultCollapsed?: boolean
  characterClass?: string
}

interface ClassMagicInfo {
  name: string
  characteristic: string
  type: string
  swapFrequency: string
  special: string | null
  focus: string
  startLevel?: number
}

const CLASS_MAGIC_INFO: Record<string, ClassMagicInfo> = {
  wizard: {
    name: 'Wizard',
    characteristic: 'Intelligence',
    type: 'Prepares from spellbook',
    swapFrequency: 'Long rest: any number',
    special: 'Spellbook - copy scrolls (2h + 50gp/level)',
    focus: 'Wand, staff, arcane orb',
  },
  cleric: {
    name: 'Cleric',
    characteristic: 'Wisdom',
    type: 'Prepares from full list',
    swapFrequency: 'Long rest: any number',
    special: 'Domain grants bonus spells always prepared',
    focus: 'Holy symbol',
  },
  druid: {
    name: 'Druid',
    characteristic: 'Wisdom',
    type: 'Prepares from full list',
    swapFrequency: 'Long rest: any number',
    special: 'Circle may grant bonus spells',
    focus: 'Druidic focus',
  },
  paladin: {
    name: 'Paladin',
    characteristic: 'Charisma',
    type: 'Prepares (limited list)',
    swapFrequency: 'Long rest: one only',
    special: 'Oath grants bonuses. Divine Smite 1x without a slot',
    focus: 'Holy symbol',
    startLevel: 2,
  },
  ranger: {
    name: 'Ranger',
    characteristic: 'Wisdom',
    type: 'Prepares (limited list)',
    swapFrequency: 'Long rest: one only',
    special: null,
    focus: 'None (material components)',
    startLevel: 2,
  },
  bard: {
    name: 'Bard',
    characteristic: 'Charisma',
    type: 'Knows fixed spells',
    swapFrequency: 'Only on level up: one',
    special: 'Magical Secrets - learn from any list',
    focus: 'Musical instrument',
  },
  sorcerer: {
    name: 'Sorcerer',
    characteristic: 'Charisma',
    type: 'Knows fixed spells',
    swapFrequency: 'Only on level up: one',
    special: 'Sorcery Points + Metamagic',
    focus: 'Arcane focus',
  },
  warlock: {
    name: 'Warlock',
    characteristic: 'Charisma',
    type: 'Knows fixed spells',
    swapFrequency: 'Only on level up: one',
    special: 'Pact Magic: few slots (max 4) at max level, recharges on SHORT REST',
    focus: 'Arcane focus',
  },
}

export default function QuickGuide({ defaultCollapsed = false, characterClass }: QuickGuideProps) {
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed)
  const [expandedSection, setExpandedSection] = useState<string | null>(null)

  const sections: GuideSection[] = [
    {
      id: 'dice',
      title: 'How rolls work',
      icon: 'd20',
      content: (
        <div className="space-y-3 text-sm text-[var(--ink-light)]">
          <div>
            <strong className="text-[var(--ink)]">Basic roll:</strong> d20 + modifier vs DC (Difficulty)
          </div>
          <div>
            <strong className="text-[var(--ink)]">Advantage:</strong> Roll 2d20, take the higher result
          </div>
          <div>
            <strong className="text-[var(--ink)]">Disadvantage:</strong> Roll 2d20, take the lower result
          </div>
          <div className="bg-[var(--cream-dark)] p-2 rounded border border-[var(--border-decorative)]">
            <strong className="text-[var(--teal)]">Natural 20 =</strong> Critical success (attacks)
            <br />
            <strong className="text-[var(--coral)]">Natural 1 =</strong> Automatic failure
          </div>
        </div>
      ),
    },
    {
      id: 'combat',
      title: 'Actions in combat',
      icon: 'combat',
      content: (
        <div className="space-y-3 text-sm text-[var(--ink-light)]">
          <div>
            <strong className="text-[var(--health-mid)]">Action:</strong>
            <ul className="list-disc list-inside ml-2 text-[var(--ink-light)]">
              <li>Attack</li>
              <li>Cast a spell</li>
              <li>Dash (extra movement)</li>
              <li>Disengage (no attacks of opportunity)</li>
              <li>Dodge (attackers have disadvantage)</li>
              <li>Help (give an ally advantage)</li>
              <li>Hide</li>
            </ul>
          </div>
          <div>
            <strong className="text-blue-600">Bonus Action:</strong> Depends on class/ability
          </div>
          <div>
            <strong className="text-purple-600">Reaction:</strong> 1 per round (e.g. Attack of opportunity)
          </div>
          <div>
            <strong className="text-[var(--teal)]">Movement:</strong> Use your speed, can be split up
          </div>
        </div>
      ),
    },
    {
      id: 'rests',
      title: 'Rests',
      icon: 'rest',
      content: (
        <div className="space-y-3 text-sm text-[var(--ink-light)]">
          <div className="bg-[var(--cream-dark)] p-2 rounded border border-[var(--border-decorative)]">
            <strong className="text-[var(--health-mid)]">Short Rest</strong> (1 hour)
            <ul className="list-disc list-inside ml-2 text-[var(--ink-light)]">
              <li>Use Hit Dice to recover HP</li>
              <li>Some abilities recharge</li>
            </ul>
          </div>
          <div className="bg-[var(--cream-dark)] p-2 rounded border border-[var(--border-decorative)]">
            <strong className="text-[var(--teal)]">Long Rest</strong> (8 hours)
            <ul className="list-disc list-inside ml-2 text-[var(--ink-light)]">
              <li>Recover all HP</li>
              <li>Recover half your Hit Dice (minimum 1)</li>
              <li>All resources recharge</li>
              <li>Spell slots restored</li>
            </ul>
          </div>
        </div>
      ),
    },
    {
      id: 'magic',
      title: 'Magic Guide',
      icon: 'book',
      content: (() => {
        const classInfo = characterClass ? CLASS_MAGIC_INFO[characterClass.toLowerCase()] : null

        return (
          <div className="space-y-3">
            {/* Spell Slot */}
            <div className="bg-purple-50 rounded-lg p-3 border border-purple-200">
              <h4 className="font-bold text-purple-800 mb-2 text-sm">Spell Slot</h4>
              <p className="text-xs text-[var(--ink)]">
                Slots are &quot;magic batteries&quot;. To cast a spell, you spend a slot of <strong>equal or higher</strong> level.
              </p>
              <p className="text-xs text-[var(--ink)] mt-1">
                <strong>Upcasting:</strong> Some spells become more powerful with higher-level slots.
              </p>
              <p className="text-xs text-[var(--ink)] mt-1">
                <strong>Recovery:</strong> Long rest = all slots.
              </p>
            </div>

            {/* Cantrips */}
            <div className="bg-teal-50 rounded-lg p-3 border border-teal-200">
              <h4 className="font-bold text-teal-800 mb-2 text-sm">∞ Cantrips (Level 0)</h4>
              <p className="text-xs text-[var(--ink)]">
                Castable <strong>infinitely</strong>, without using a slot. They automatically become more powerful at certain levels.
              </p>
            </div>

            {/* Concentration */}
            <div className="bg-amber-50 rounded-lg p-3 border border-amber-200">
              <h4 className="font-bold text-amber-800 mb-2 text-sm">Concentration</h4>
              <ul className="text-xs text-[var(--ink)] list-disc list-inside space-y-1">
                <li>You can maintain <strong>only one</strong> concentration spell at a time</li>
                <li><strong>If you take damage:</strong> CON saving throw (DC = 10 or half the damage, whichever is higher)</li>
                <li><strong>Ends if:</strong> incapacitated, you die, you cast another concentration spell</li>
              </ul>
            </div>

            {/* Components */}
            <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
              <h4 className="font-bold text-gray-800 mb-2 text-sm">Components</h4>
              <div className="grid grid-cols-3 gap-2 text-xs">
                <div><strong>V</strong> = Verbal</div>
                <div><strong>S</strong> = Somatic</div>
                <div><strong>M</strong> = Material</div>
              </div>
            </div>

            {/* Rituals */}
            <div className="bg-blue-50 rounded-lg p-3 border border-blue-200">
              <h4 className="font-bold text-blue-800 mb-2 text-sm">Rituals (R)</h4>
              <p className="text-xs text-[var(--ink)]">
                Castable <strong>without a slot</strong> by adding 10 minutes to the casting time.
              </p>
            </div>

            {/* Single Slot Rule */}
            <div className="bg-red-50 rounded-lg p-3 border border-red-200">
              <h4 className="font-bold text-red-800 mb-2 text-sm">⚠️ Single Slot Per Turn Rule</h4>
              <p className="text-xs text-[var(--ink)]">
                If you cast a bonus action spell that uses a slot, the only other spell you can cast that turn is a <strong>cantrip</strong> (1 action).
              </p>
            </div>

            {/* Class Specific */}
            {classInfo && (
              <div className="bg-indigo-50 rounded-lg p-3 border border-indigo-300">
                <h4 className="font-bold text-indigo-800 mb-2 text-sm">
                  Your Class: {classInfo.name}
                </h4>
                <div className="text-xs text-[var(--ink)] space-y-1">
                  <p><strong>Ability:</strong> {classInfo.characteristic}</p>
                  <p><strong>Type:</strong> {classInfo.type}</p>
                  <p><strong>List change:</strong> {classInfo.swapFrequency}</p>
                  {classInfo.special && <p><strong>Special:</strong> {classInfo.special}</p>}
                  <p><strong>Focus:</strong> {classInfo.focus}</p>
                </div>
              </div>
            )}
          </div>
        )
      })(),
    },
    {
      id: 'conditions',
      title: 'Common conditions',
      icon: 'hourglass',
      content: (
        <div className="grid grid-cols-2 gap-2 text-xs">
          {[
            { name: 'Blinded', desc: 'Fail checks that require sight' },
            { name: 'Charmed', desc: "Can't attack whoever charmed you" },
            { name: 'Grappled', desc: 'Speed 0' },
            { name: 'Poisoned', desc: 'Disadvantage on attacks and ability checks' },
            { name: 'Paralyzed', desc: 'Incapacitated, fail STR and DEX saves' },
            { name: 'Petrified', desc: 'Weight x10, resistances, immunities' },
            { name: 'Prone', desc: 'Disadvantage on attacks, +advantage from nearby' },
            { name: 'Frightened', desc: 'Disadvantage while you can see the source' },
            { name: 'Stunned', desc: "Incapacitated, can't move" },
            { name: 'Invisible', desc: 'Attackers have disadvantage to hit you' },
          ].map((c) => (
            <div key={c.name} className="bg-[var(--paper)] p-2 rounded border border-[var(--border-decorative)]">
              <span className="text-[var(--ink)] font-medium">{c.name}</span>
              <p className="text-[var(--ink-light)] mt-0.5">{c.desc}</p>
            </div>
          ))}
        </div>
      ),
    },
  ]

  return (
    <div className="parchment-card overflow-hidden">
      {/* Collapsible Header */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="w-full p-4 flex items-center justify-between hover:bg-[var(--ink)]/5 transition-colors"
      >
        <h3 className="text-lg font-display font-semibold text-[var(--ink)] flex items-center gap-2">
          <GameIcon name="d20" category="ui" size={20} className="text-[var(--teal)]" />
          Quick Guide
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-xs text-[var(--ink-faded)]">
            {isCollapsed ? 'Expand' : 'Collapse'}
          </span>
          <ChevronDown
            className={`w-5 h-5 text-[var(--ink-light)] transition-transform duration-200 ${
              isCollapsed ? '-rotate-90' : ''
            }`}
          />
        </div>
      </button>

      {/* Collapsible Content */}
      <div
        className={`transition-all duration-300 ease-in-out overflow-hidden ${
          isCollapsed ? 'max-h-0 opacity-0' : 'max-h-[2000px] opacity-100'
        }`}
      >
        <div className="px-4 pb-4 space-y-2">
          {sections.map((section) => {
            const isExpanded = expandedSection === section.id

            return (
              <div key={section.id} className="bg-[var(--cream-dark)] rounded-lg overflow-hidden">
                <button
                  onClick={() => setExpandedSection(isExpanded ? null : section.id)}
                  className="w-full flex items-center justify-between p-3 hover:bg-[var(--ink)]/5 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <GameIcon name={section.icon} category="ui" size={16} className="text-[var(--teal)]" />
                    <span className="text-[var(--ink)]">{section.title}</span>
                  </div>
                  {isExpanded ? (
                    <ChevronDown className="w-4 h-4 text-[var(--ink-light)]" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-[var(--ink-light)]" />
                  )}
                </button>

                {isExpanded && (
                  <div className="p-3 pt-0 border-t border-[var(--border-decorative)]">
                    {section.content}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
