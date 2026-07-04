'use client'

import { useState } from 'react'
import type { Character } from '@/types/database'
import { GameIcon } from '@/components/icons/GameIcon'

interface FeaturesPanelProps {
  character: Character
  readOnly?: boolean
}

interface ClassResource {
  id: string
  name: string
  description: string
  current: number
  max: number
  recharge: 'short' | 'long' | 'dawn' | string
  class: string
}

/**
 * Feature Card Component
 * Displays a single class/race feature with expandable description
 */
function FeatureCard({
  title,
  description,
  source,
  uses,
  icon = 'sparkles',
}: {
  title: string
  description: string
  source: string
  uses?: { current: number; max: number; recharge: string }
  icon?: string
}) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="parchment-card p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1">
          <GameIcon name={icon} category="ui" size={24} className="text-[var(--teal)] flex-shrink-0 mt-1" />
          <div className="flex-1 min-w-0">
            <h4 className="font-display font-bold text-[var(--ink)] text-base mb-1">{title}</h4>
            <p className="text-xs text-[var(--ink-faded)] mb-2">{source}</p>

            {/* Description - expandable */}
            <div className={`text-sm text-[var(--ink-light)] ${!expanded ? 'line-clamp-2' : ''}`}>
              {description}
            </div>

            {description.length > 150 && (
              <button
                onClick={() => setExpanded(!expanded)}
                className="text-xs text-[var(--teal)] hover:underline mt-1"
              >
                {expanded ? 'Show less' : 'Show all'}
              </button>
            )}
          </div>
        </div>

        {/* Uses indicator */}
        {uses && (
          <div className="flex flex-col items-center gap-1 flex-shrink-0">
            <div className="text-sm font-bold text-[var(--ink)]">
              {uses.current}/{uses.max}
            </div>
            <div className="text-xs text-[var(--ink-faded)]">
              {uses.recharge === 'short' && 'Short rest'}
              {uses.recharge === 'long' && 'Long rest'}
              {uses.recharge === 'dawn' && 'Dawn'}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

/**
 * Features Panel Component
 * Displays all class features, race features, and special abilities
 */
export default function FeaturesPanel({ character, readOnly = false }: FeaturesPanelProps) {
  // Parse class resources from character
  const classResources: ClassResource[] = (character.class_resources as unknown as ClassResource[]) || []

  // Parse eldritch invocations for Warlock
  const eldritchInvocations: string[] = (character.eldritch_invocations as unknown as string[]) || []

  // Class-specific features based on level (hardcoded for now - could be from Open5e later)
  const getClassFeatures = (): Array<{ title: string; description: string; icon: string }> => {
    const features: Array<{ title: string; description: string; icon: string }> = []
    const charClass = character.class?.toLowerCase()
    const level = character.level || 1

    // Common features for specific classes
    if (charClass === 'rogue') {
      features.push({
        title: 'Sneak Attack',
        description: `Once per turn, you can deal an extra 1d6 damage to a creature you hit with an attack if you have advantage on the attack roll. The attack must use a finesse or ranged weapon. You don't need advantage if another enemy of the target is within 5 feet of it.`,
        icon: 'dagger',
      })
      features.push({
        title: "Thieves' Cant",
        description:
          "You know thieves' cant, a secret mix of dialect, jargon, and code that lets you hide messages in seemingly normal conversation. You also understand a set of secret signs and symbols used by thieves.",
        icon: 'scroll',
      })

      if (level >= 2) {
        features.push({
          title: 'Cunning Action',
          description:
            'You can use a bonus action on each of your turns in combat to Dash, Disengage, or Hide.',
          icon: 'running',
        })
      }
    }

    if (charClass === 'paladin') {
      features.push({
        title: 'Divine Sense',
        description:
          'As an action, you can sense celestials, fiends, and undead within 60 feet of you. You can use this ability a number of times equal to 1 + your Charisma modifier.',
        icon: 'eye',
      })
    }

    if (charClass === 'barbarian') {
      if (level >= 1) {
        features.push({
          title: 'Rage',
          description:
            'In battle, you fight with primal ferocity. On your turn, you can enter a rage as a bonus action. While raging, you gain advantage on Strength-based attack rolls, a bonus to Strength damage, and resistance to physical damage.',
          icon: 'fire',
        })
      }
    }

    if (charClass === 'fighter') {
      if (level >= 1) {
        features.push({
          title: 'Second Wind',
          description:
            'You have a limited well of stamina. On your turn, you can use a bonus action to regain HP equal to 1d10 + your fighter level. You can use this feature once per short or long rest.',
          icon: 'heart',
        })
      }
    }

    return features
  }

  // Race features (hardcoded for common races - could be from Open5e later)
  const getRaceFeatures = (): Array<{ title: string; description: string; icon: string }> => {
    const features: Array<{ title: string; description: string; icon: string }> = []
    const race = character.race?.toLowerCase()

    if (race?.includes('elf')) {
      features.push({
        title: 'Darkvision',
        description:
          "You can see in dim light within 60 feet of you as if it were bright light, and in darkness as if it were dim light. You can't discern color in darkness, only shades of gray.",
        icon: 'eye',
      })
      features.push({
        title: 'Fey Ancestry',
        description:
          "You have advantage on saving throws against being charmed, and magic can't put you to sleep.",
        icon: 'sparkles',
      })
      features.push({
        title: 'Trance',
        description:
          "Elves don't sleep. Instead, they meditate in a trance for 4 hours a day, gaining the same benefit a human gets from 8 hours of sleep.",
        icon: 'moon',
      })
    }

    if (race?.includes('dwarf')) {
      features.push({
        title: 'Darkvision',
        description:
          "You can see in dim light within 60 feet of you as if it were bright light, and in darkness as if it were dim light. You can't discern color in darkness, only shades of gray.",
        icon: 'eye',
      })
      features.push({
        title: 'Dwarven Resilience',
        description: 'You have advantage on saving throws against poison, and resistance to poison damage.',
        icon: 'shield',
      })
    }

    if (race?.includes('halfling')) {
      features.push({
        title: 'Lucky',
        description:
          'When you roll a 1 on an attack roll, ability check, or saving throw, you can reroll the die. You must use the new roll.',
        icon: 'dice',
      })
      features.push({
        title: 'Brave',
        description: 'You have advantage on saving throws against being frightened.',
        icon: 'shield',
      })
      features.push({
        title: 'Halfling Nimbleness',
        description:
          'You can move through the space of any creature that is of a size larger than yours.',
        icon: 'running',
      })
    }

    if (race?.includes('human')) {
      features.push({
        title: 'Human Versatility',
        description:
          'Humans are adaptable and diverse. You gain proficiency in one skill of your choice.',
        icon: 'star',
      })
    }

    if (race?.includes('dragonborn')) {
      features.push({
        title: 'Breath Weapon',
        description:
          'You can use your action to exhale destructive energy. The shape, size, and damage type depend on the type of dragon you descend from.',
        icon: 'fire',
      })
      features.push({
        title: 'Damage Resistance',
        description: 'You have resistance to the damage type associated with your draconic ancestry.',
        icon: 'shield',
      })
    }

    if (race?.includes('tiefling')) {
      features.push({
        title: 'Darkvision',
        description:
          'Thanks to your infernal heritage, you can see in the dark within 60 feet.',
        icon: 'eye',
      })
      features.push({
        title: 'Hellish Resistance',
        description: 'You have resistance to fire damage.',
        icon: 'fire',
      })
    }

    return features
  }

  const classFeatures = getClassFeatures()
  const raceFeatures = getRaceFeatures()
  const hasFightingStyle = character.fighting_style
  const hasSubclass = character.subclass

  return (
    <div className="features-panel space-y-6">
      {/* Class Resources (with limited uses) */}
      {classResources.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <GameIcon name="energy" category="ui" size={24} className="text-[var(--teal)]" />
            <h3 className="text-lg font-display font-bold text-[var(--ink)]">Class Resources</h3>
          </div>
          <div className="space-y-3">
            {classResources.map((resource) => (
              <FeatureCard
                key={resource.id}
                title={resource.name}
                description={resource.description}
                source={`${resource.class.charAt(0).toUpperCase() + resource.class.slice(1)}`}
                uses={{
                  current: resource.current,
                  max: resource.max,
                  recharge: resource.recharge,
                }}
                icon="energy"
              />
            ))}
          </div>
        </div>
      )}

      {/* Class Features */}
      {classFeatures.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <GameIcon name="scroll" category="ui" size={24} className="text-[var(--teal)]" />
            <h3 className="text-lg font-display font-bold text-[var(--ink)]">Class Features</h3>
          </div>
          <div className="space-y-3">
            {classFeatures.map((feature, index) => (
              <FeatureCard
                key={index}
                title={feature.title}
                description={feature.description}
                source={character.class ? character.class.charAt(0).toUpperCase() + character.class.slice(1) : 'Class'}
                icon={feature.icon}
              />
            ))}
          </div>
        </div>
      )}

      {/* Fighting Style (Fighter, Paladin, Ranger) */}
      {hasFightingStyle && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <GameIcon name="sword" category="ui" size={24} className="text-[var(--teal)]" />
            <h3 className="text-lg font-display font-bold text-[var(--ink)]">Fighting Style</h3>
          </div>
          <FeatureCard
            title={hasFightingStyle}
            description="You have adopted a particular fighting style that grants you specific benefits."
            source={character.class ? character.class.charAt(0).toUpperCase() + character.class.slice(1) : 'Class'}
            icon="sword"
          />
        </div>
      )}

      {/* Subclass */}
      {hasSubclass && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <GameIcon name="book" category="ui" size={24} className="text-[var(--teal)]" />
            <h3 className="text-lg font-display font-bold text-[var(--ink)]">Subclass</h3>
          </div>
          <FeatureCard
            title={hasSubclass}
            description={`You have chosen the ${hasSubclass} subclass.`}
            source={character.class ? character.class.charAt(0).toUpperCase() + character.class.slice(1) : 'Class'}
            icon="book"
          />
        </div>
      )}

      {/* Eldritch Invocations (Warlock) */}
      {eldritchInvocations.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <GameIcon name="sparkles" category="ui" size={24} className="text-[var(--teal)]" />
            <h3 className="text-lg font-display font-bold text-[var(--ink)]">Eldritch Invocations</h3>
          </div>
          <div className="space-y-3">
            {eldritchInvocations.map((invocation, index) => (
              <FeatureCard
                key={index}
                title={invocation}
                description="Eldritch invocation obtained from your patron."
                source="Warlock"
                icon="sparkles"
              />
            ))}
          </div>
        </div>
      )}

      {/* Race Features */}
      {raceFeatures.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <GameIcon name="user" category="ui" size={24} className="text-[var(--teal)]" />
            <h3 className="text-lg font-display font-bold text-[var(--ink)]">Racial Traits</h3>
          </div>
          <div className="space-y-3">
            {raceFeatures.map((feature, index) => (
              <FeatureCard
                key={index}
                title={feature.title}
                description={feature.description}
                source={character.race?.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ') || 'Race'}
                icon={feature.icon}
              />
            ))}
          </div>
        </div>
      )}

      {/* Empty state */}
      {classResources.length === 0 &&
        classFeatures.length === 0 &&
        raceFeatures.length === 0 &&
        !hasFightingStyle &&
        !hasSubclass &&
        eldritchInvocations.length === 0 && (
          <div className="parchment-card p-8 text-center">
            <GameIcon name="book" category="ui" size={48} className="text-[var(--ink-faded)] mx-auto mb-4" />
            <h3 className="text-lg font-display font-bold text-[var(--ink)] mb-2">
              No Features Available
            </h3>
            <p className="text-[var(--ink-light)] text-sm">
              Class and race features will be displayed here when available.
            </p>
          </div>
        )}
    </div>
  )
}
