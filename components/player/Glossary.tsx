'use client'

import { useState } from 'react'
import { GameIcon } from '@/components/icons/GameIcon'
import { ChevronDown } from 'lucide-react'

interface GlossaryTerm {
  term: string
  definition: string
  category: 'combat' | 'magic' | 'general' | 'formulas'
}

interface GlossaryProps {
  defaultCollapsed?: boolean
}

const terms: GlossaryTerm[] = [
  // Combat
  { term: 'AC (Armor Class)', definition: 'The number an attack must reach or exceed to hit you.', category: 'combat' },
  { term: 'Attack of Opportunity', definition: 'A reaction to attack an enemy that leaves your reach without Disengaging.', category: 'combat' },
  { term: 'Cover', definition: 'Half cover (+2 AC), three-quarters cover (+5 AC), total cover (you can\'t be targeted).', category: 'combat' },
  { term: 'Initiative', definition: 'Roll at the start of combat to determine turn order.', category: 'combat' },
  { term: 'Round', definition: 'A complete cycle of turns for all combat participants (~6 seconds).', category: 'combat' },

  // Magic
  { term: 'Concentration', definition: 'Some spells require concentration. You can only concentrate on one spell at a time.', category: 'magic' },
  { term: 'Components', definition: 'V = Verbal, S = Somatic (gestures), M = Material. Required to cast.', category: 'magic' },
  { term: 'Cantrip', definition: 'A level 0 spell, castable at will without using a spell slot.', category: 'magic' },
  { term: 'Spell Save DC', definition: 'The difficulty enemies must beat to resist your spells.', category: 'magic' },
  { term: 'Spell Slot', definition: 'Limited resources for casting level 1+ spells. They recharge on a long rest.', category: 'magic' },

  // General
  { term: 'Saving Throw', definition: 'A roll to avoid or reduce negative effects (poisons, traps, spells).', category: 'general' },
  { term: 'Ability Check', definition: 'd20 + ability modifier. Used for actions outside of combat.', category: 'general' },
  { term: 'Proficiency', definition: 'Bonus you add to rolls you are trained in. Increases with level.', category: 'general' },
  { term: 'Inspiration', definition: 'A special resource granted by the DM. You can use it to reroll a die.', category: 'general' },
  { term: 'DC (Difficulty Class)', definition: 'The number to reach or exceed to succeed at an action.', category: 'general' },

  // Formulas & Calculations
  { term: 'Ability Modifier', definition: 'Formula: (Score - 10) ÷ 2. Example: Strength 16 → (16-10)÷2 = +3. This modifier is added to rolls that use that ability.', category: 'formulas' },
  { term: 'Proficiency Bonus', definition: 'Lv. 1-4: +2 | Lv. 5-8: +3 | Lv. 9-12: +4 | Lv. 13-16: +5 | Lv. 17-20: +6. Added to skills, weapons, and saving throws you are proficient in.', category: 'formulas' },
  { term: 'Weapon Attack Roll', definition: 'Formula: d20 + STR/DEX modifier + proficiency (if proficient). Finesse weapons let you use DEX instead of STR.', category: 'formulas' },
  { term: 'Spell Attack Roll', definition: 'Formula: d20 + spellcasting ability modifier + proficiency. The ability depends on your class (INT/WIS/CHA).', category: 'formulas' },
  { term: 'Spell Save DC Calculation', definition: 'Formula: 8 + spellcasting modifier + proficiency. Enemies must beat this DC with a saving throw to resist.', category: 'formulas' },
  { term: 'Skill Check Calculation', definition: 'Formula: d20 + ability modifier + proficiency (if proficient) + expertise (if you have expertise). Hover over skills to see the details.', category: 'formulas' },
  { term: 'Expertise', definition: 'Rogue/Bard feature. Add your proficiency bonus TWICE instead of once. Example: Lv.5 with expertise = +6 instead of +3.', category: 'formulas' },
  { term: 'Spellcasting Ability', definition: 'Each class uses a specific ability: Wizard (INT), Cleric/Druid (WIS), Bard/Sorcerer/Warlock/Paladin (CHA).', category: 'formulas' },
]

const categoryLabels: Record<string, { label: string; color: string }> = {
  combat: { label: 'Combat', color: 'text-[var(--coral)]' },
  magic: { label: 'Magic', color: 'text-purple-600' },
  general: { label: 'General', color: 'text-blue-600' },
  formulas: { label: 'Calculations & Formulas', color: 'text-[var(--teal)]' },
}

export default function Glossary({ defaultCollapsed = false }: GlossaryProps) {
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed)
  const [filter, setFilter] = useState<string>('all')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredTerms = terms.filter((t) => {
    const matchesCategory = filter === 'all' || t.category === filter
    const matchesSearch = t.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         t.definition.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <div className="parchment-card overflow-hidden">
      {/* Collapsible Header */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="w-full p-4 flex items-center justify-between hover:bg-[var(--ink)]/5 transition-colors"
      >
        <h3 className="text-lg font-display font-semibold text-[var(--ink)] flex items-center gap-2">
          <GameIcon name="book" category="ui" size={20} className="text-[var(--teal)]" />
          D&D Glossary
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
          isCollapsed ? 'max-h-0 opacity-0' : 'max-h-[1000px] opacity-100'
        }`}
      >
        <div className="px-4 pb-4">
          {/* Search and Filter */}
          <div className="space-y-2 mb-4">
            <input
              type="text"
              placeholder="Search term..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 bg-[var(--paper)] border border-[var(--border-decorative)] rounded text-[var(--ink)] placeholder-[var(--ink-faded)] text-sm focus:outline-none focus:ring-1 focus:ring-[var(--teal)]"
            />
            <div className="flex gap-1 flex-wrap">
              {['all', 'combat', 'magic', 'formulas', 'general'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-2 py-1 text-xs rounded transition-colors ${
                    filter === cat
                      ? 'bg-[var(--teal)] text-white'
                      : 'bg-[var(--cream-dark)] text-[var(--ink-light)] hover:bg-[var(--ink)]/10'
                  }`}
                >
                  {cat === 'all' ? 'All' : categoryLabels[cat].label}
                </button>
              ))}
            </div>
          </div>

          {/* Terms List */}
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {filteredTerms.map((t) => (
              <div key={t.term} className="bg-[var(--cream-dark)] rounded p-2">
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-medium ${categoryLabels[t.category].color}`}>
                    {t.term}
                  </span>
                </div>
                <p className="text-[var(--ink-light)] text-xs mt-1">{t.definition}</p>
              </div>
            ))}
            {filteredTerms.length === 0 && (
              <p className="text-[var(--ink-faded)] text-sm text-center py-4">
                No terms found
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
