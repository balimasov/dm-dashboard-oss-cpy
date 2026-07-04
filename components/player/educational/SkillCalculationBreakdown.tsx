/**
 * Skill Calculation Breakdown Component
 *
 * Displays a detailed breakdown of how a skill modifier is calculated,
 * showing the formula and real values from the character.
 *
 * Shows:
 * - Skill name and associated ability
 * - Formula (d20 + ability mod + proficiency)
 * - Breakdown of each component with values
 * - Total modifier
 */

import { SKILLS, type SkillKey, type ProficiencyLevel } from '@/lib/skills'
import { getAbilityColor, type AbilityScore } from '@/lib/ability-colors'

interface SkillCalculationBreakdownProps {
  skillKey: SkillKey
  abilityScore: number        // Raw ability score (e.g., 16)
  abilityMod: number          // Calculated modifier (e.g., +3)
  proficiencyBonus: number
  proficiencyLevel: ProficiencyLevel
  total: number
}

export default function SkillCalculationBreakdown({
  skillKey,
  abilityScore,
  abilityMod,
  proficiencyBonus,
  proficiencyLevel,
  total,
}: SkillCalculationBreakdownProps) {
  const skill = SKILLS.find((s) => s.key === skillKey)
  if (!skill) return null

  const abilityColor = getAbilityColor(skill.ability as AbilityScore)

  // Calculate proficiency contribution
  const proficiencyContribution =
    proficiencyLevel === 'none' ? 0 : proficiencyLevel === 'proficient' ? proficiencyBonus : proficiencyBonus * 2

  return (
    <div className="skill-breakdown p-3 min-w-[280px]">
      {/* Header */}
      <div className="mb-3">
        <div className="text-sm font-semibold text-[var(--cream)] mb-1">
          How is {skill.name} calculated?
        </div>
        <div className="text-xs text-[var(--cream)]/80">
          This skill uses <span className="text-[var(--teal-light)] font-semibold">{abilityColor.name}</span>
        </div>
      </div>

      {/* General formula */}
      <div className="formula mb-3 p-2 bg-white/10 rounded text-xs font-mono text-[var(--cream)]">
        <div className="flex items-center gap-1 flex-wrap">
          <span>d20 +</span>
          <span className="bg-[var(--teal)]/30 text-[var(--teal-light)] px-1.5 py-0.5 rounded font-bold border border-[var(--teal-light)]/30">
            {abilityColor.name}
          </span>
          <span>+ Proficiency</span>
          <span className="text-[var(--cream)]/60 italic">(if proficient)</span>
        </div>
      </div>

      {/* Breakdown with real values */}
      <div className="breakdown space-y-2 text-xs">
        <div className="text-xs font-semibold text-[var(--cream)]/80 mb-2">
          With your character:
        </div>

        {/* Ability modifier */}
        <div className="flex justify-between items-center">
          <span className="text-[var(--teal-light)]">
            {abilityColor.name} Modifier ({abilityScore})
          </span>
          <span className="font-bold font-mono text-[var(--cream)]">
            {abilityMod >= 0 ? '+' : ''}
            {abilityMod}
          </span>
        </div>

        {/* Proficiency bonus */}
        {proficiencyLevel !== 'none' && (
          <div className="flex justify-between items-center">
            <span className="text-purple-300">
              {proficiencyLevel === 'proficient' ? 'Proficiency' : 'Expertise (×2)'}
            </span>
            <span className="font-bold font-mono text-[var(--cream)]">
              +{proficiencyContribution}
            </span>
          </div>
        )}

        {/* No proficiency message */}
        {proficiencyLevel === 'none' && (
          <div className="text-xs text-[var(--cream)]/60 italic">
            You are not proficient in this skill
          </div>
        )}

        {/* Total */}
        <div className="border-t border-[var(--cream)]/30 pt-2 mt-2 flex justify-between items-center font-bold">
          <span className="text-[var(--cream)]">TOTAL</span>
          <span className="text-[var(--teal-light)] font-mono text-base">
            {total >= 0 ? '+' : ''}
            {total}
          </span>
        </div>
      </div>

      {/* Usage example */}
      <div className="mt-3 pt-3 border-t border-[var(--cream)]/30 text-xs text-[var(--cream)]/80">
        <div className="font-semibold mb-1 text-[var(--cream)]">How to use it:</div>
        <div className="bg-white/10 p-2 rounded font-mono text-xs text-[var(--cream)]">
          Roll 1d20, add{' '}
          <span className="text-[var(--teal-light)] font-bold">
            {total >= 0 ? '+' : ''}
            {total}
          </span>
        </div>
        <div className="mt-1 text-xs italic">
          Example: you roll 15 on the die → 15 + ({total}) = {15 + total} total
        </div>
      </div>

      {/* Proficiency explanation */}
      {proficiencyLevel === 'expertise' && (
        <div className="mt-3 pt-3 border-t border-[var(--cream)]/30 text-xs text-[var(--cream)]/80">
          <div className="flex items-start gap-2">
            <div className="text-purple-300 font-bold">●</div>
            <div>
              <span className="font-semibold text-purple-300">Expertise:</span> Add the proficiency
              bonus twice (Rogue or Bard feature)
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
