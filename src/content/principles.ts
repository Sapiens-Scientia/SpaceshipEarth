export const PRINCIPLE_ORDER = [
  'whole',
  'less',
  'synergy',
  'sunlight',
  'anticipate',
  'everyone',
] as const

export type PrincipleKey = (typeof PRINCIPLE_ORDER)[number]
export type PrincipleNumber = '01' | '02' | '03' | '04' | '05' | '06'
export type PrincipleObjectKind =
  | 'dome'
  | 'tensegrity'
  | 'synergy'
  | 'solar'
  | 'arrow'
  | 'crew'
export type HexColor = `#${string}`

export interface Principle {
  readonly id: PrincipleKey
  readonly number: PrincipleNumber
  readonly manualTitle: string
  readonly navTitle: string
  readonly operatingRule: string
  readonly summary: string
  readonly crewNote: string
  readonly lat: number
  readonly lng: number
  readonly accent: HexColor
  readonly objectKind: PrincipleObjectKind
  readonly sourceNote: string
}

export const PRINCIPLES = {
  whole: {
    id: 'whole',
    number: '01',
    manualTitle: 'Start with the whole',
    navTitle: 'The whole',
    operatingRule: 'Map the whole system before improving a part.',
    summary:
      'Fuller asks us to see Earth as one interdependent system, not a collection of isolated nations and problems. Its material inventory is finite, its daily energy arrives mostly from the Sun, and nobody can call for resupply.',
    crewNote: 'No subsystem gets to call itself outside.',
    lat: 42,
    lng: -74,
    accent: '#1557C0',
    objectKind: 'dome',
    sourceNote:
      "Primary basis: Operating Manual for Spaceship Earth, especially its framing of Earth as an integrated craft whose crew inherited the vessel without instructions.",
  },
  less: {
    id: 'less',
    number: '02',
    manualTitle: 'Do more with less',
    navTitle: 'More with less',
    operatingRule: 'Measure useful performance gained per unit of resource.',
    summary:
      'Fuller tracks how design knowledge can produce more useful performance from less matter, energy, and time. This is not a license for endless consumption: the saved capacity matters when it expands well-being within planetary limits.',
    crewNote: 'Lighten the load; keep the service.',
    lat: 18,
    lng: 34,
    accent: '#E9532B',
    objectKind: 'tensegrity',
    sourceNote:
      "Primary basis: Operating Manual for Spaceship Earth's discussion of increasing performance per unit of resource. Fuller called the long-run tendency “ephemeralization” across this and other works.",
  },
  synergy: {
    id: 'synergy',
    number: '03',
    manualTitle: 'Let the parts cooperate',
    navTitle: 'Synergy',
    operatingRule: 'Design relationships, not isolated components.',
    summary:
      'A system can display behavior that is absent from—and cannot be forecast by inspecting—its parts in isolation. Work on relationships, because coordination can change what the same inventory is capable of doing.',
    crewNote: 'Ask what becomes possible only together.',
    lat: -10,
    lng: 100,
    accent: '#0D65C8',
    objectKind: 'synergy',
    sourceNote:
      "Operating Manual for Spaceship Earth uses synergy in its whole-system argument. Fuller developed the concept much more extensively in his later work Synergetics, so this entry draws on that broader body of work as well.",
  },
  sunlight: {
    id: 'sunlight',
    number: '04',
    manualTitle: 'Spend sunlight, not capital',
    navTitle: 'Solar income',
    operatingRule: 'Budget from renewable flows; protect stored capital.',
    summary:
      "Fuller distinguishes renewable energy income from fossil fuels accumulated over geologic time. A viable crew learns to run on current flows instead of treating Earth's stored energy capital as ordinary income.",
    crewNote: "Spend the Sun's daily deposit.",
    lat: 7,
    lng: -140,
    accent: '#E5A91A',
    objectKind: 'solar',
    sourceNote:
      "Primary basis: Operating Manual for Spaceship Earth's contrast between renewable energy income and the finite capital represented by fossil fuels.",
  },
  anticipate: {
    id: 'anticipate',
    number: '05',
    manualTitle: "Anticipate, don't repair",
    navTitle: 'Anticipate',
    operatingRule: "Prototype tomorrow's needs before they become emergencies.",
    summary:
      'Fuller argues that design should look ahead across whole systems and address foreseeable needs before failure hardens into crisis. His comprehensive anticipatory design science joins long-range thinking to practical experiments and continual course correction.',
    crewNote: 'Steer early; small corrections travel far.',
    lat: -34,
    lng: -45,
    accent: '#167F8F',
    objectKind: 'arrow',
    sourceNote:
      "Primary basis: Operating Manual for Spaceship Earth's case for comprehensive, anticipatory design science. The language of prototyping and feedback is a contemporary interpretation of a method Fuller developed across his broader work.",
  },
  everyone: {
    id: 'everyone',
    number: '06',
    manualTitle: 'Make it work for everyone',
    navTitle: 'Everyone',
    operatingRule: 'Judge success by whether the whole crew can thrive.',
    summary:
      'On a shared ship, survival cannot be planned as a private privilege. Fuller believed design and growing know-how could make a good standard of living available to all, but that possibility depends on distributing gains rather than defending scarcity.',
    crewNote: 'A solution that abandons crew is not a solution.',
    lat: -18,
    lng: 150,
    accent: '#C4472D',
    objectKind: 'crew',
    sourceNote:
      "Primary basis: Operating Manual for Spaceship Earth's shared-crew premise and its argument that know-how can support abundance. The familiar “100% of humanity” formulation comes from Fuller's broader writing and public work.",
  },
} as const satisfies Record<PrincipleKey, Principle>

export type SituationInventoryKey =
  | 'materials'
  | 'solar-income'
  | 'know-how'
  | 'crew'
export type SituationInventoryStatus =
  | 'Finite'
  | 'Continuous'
  | 'Expanding'
  | 'Everyone'

export interface SituationInventoryItem {
  readonly id: SituationInventoryKey
  readonly label: string
  readonly status: SituationInventoryStatus
  readonly detail: string
}

export const SITUATION_INVENTORY = [
  {
    id: 'materials',
    label: 'Materials',
    status: 'Finite',
    detail:
      'Nearly all material available to the crew is already aboard; extraction moves and transforms the inventory rather than obtaining an outside supply.',
  },
  {
    id: 'solar-income',
    label: 'Solar income',
    status: 'Continuous',
    detail:
      'Earth receives an ongoing solar flow; renewable systems tap current energy instead of drawing down ancient stores.',
  },
  {
    id: 'know-how',
    label: 'Know-how',
    status: 'Expanding',
    detail:
      'Knowledge can be shared and recombined without being consumed like a material stock, increasing what a fixed inventory can do.',
  },
  {
    id: 'crew',
    label: 'Crew',
    status: 'Everyone',
    detail:
      'Every person is implicated in the same connected biosphere; consequences and benefits circulate through the whole crew.',
  },
] as const satisfies readonly SituationInventoryItem[]

export type CrewCheckQuestionId =
  | 'system-boundary'
  | 'resource-performance'
  | 'cooperation'
  | 'energy-budget'
  | 'future-for-everyone'

export interface CrewCheckQuestion {
  readonly id: CrewCheckQuestionId
  readonly prompt: string
  readonly principles: readonly PrincipleKey[]
}

export const CREW_CHECK_QUESTIONS = [
  {
    id: 'system-boundary',
    prompt: 'Have we drawn the whole system before optimizing one part?',
    principles: ['whole'],
  },
  {
    id: 'resource-performance',
    prompt: 'Are we increasing useful performance per unit of material and energy?',
    principles: ['less'],
  },
  {
    id: 'cooperation',
    prompt: 'What becomes possible only when these parts cooperate?',
    principles: ['synergy'],
  },
  {
    id: 'energy-budget',
    prompt: 'Are we living on renewable income or liquidating stored capital?',
    principles: ['sunlight'],
  },
  {
    id: 'future-for-everyone',
    prompt: 'Does this choice anticipate its consequences and let the whole crew thrive?',
    principles: ['anticipate', 'everyone'],
  },
] as const satisfies readonly CrewCheckQuestion[]
