import { headline, type StatFormat } from '@/lib/stats'

import { LiveStat } from './live-stat'
import { StatBand, type Stat } from './stat-band'

const STATE_WORDS = [
  '',
  'one',
  'two',
  'three',
  'four',
  'five',
  'six',
  'seven',
  'eight',
  'nine',
  'ten',
]
const stateCount = STATE_WORDS[headline.states] ?? String(headline.states)

type Key =
  | 'people'
  | 'users'
  | 'facilities'
  | 'encounters'
  | 'patients'
  | 'deployments'

const CARE_STATS: Record<
  Key,
  { path: string; format: StatFormat; label: string; detail: string }
> = {
  people: {
    path: 'coverage.population',
    format: 'compact',
    label: 'People covered',
    detail: `in the ${stateCount} states that run CARE state-wide`,
  },
  users: {
    path: 'totals.users',
    format: 'int',
    label: 'Users',
    detail: 'nurses, doctors and staff with a CARE account',
  },
  facilities: {
    path: 'totals.facilities',
    format: 'int',
    label: 'Facilities',
    detail: 'from medical colleges to primary health centres',
  },
  encounters: {
    path: 'totals.encounters',
    format: 'compact',
    label: 'Patient care recorded',
    detail: 'visits, admissions and ICU stays logged in CARE',
  },
  patients: {
    path: 'totals.patients',
    format: 'compact',
    label: 'Patients',
    detail: 'registered across every deployment',
  },
  deployments: {
    path: 'totals.live',
    format: 'int',
    label: 'Live deployments',
    detail: 'run by state governments, hospitals and care networks',
  },
}

/** Live numbers for a CARE stat, as a ready <StatBand> entry. Override label/detail as needed. */
export function careStat(
  key: Key,
  overrides: Partial<Pick<Stat, 'label' | 'detail'>> = {},
): Stat {
  const s = CARE_STATS[key]
  return {
    value: <LiveStat path={s.path} format={s.format} />,
    label: s.label,
    detail: s.detail,
    ...overrides,
  }
}

/**
 * The standard "CARE today" numbers (people covered, users, facilities,
 * patient care recorded), live from metrics.ohc.network.
 */
export function CareStatBand({
  keys = ['people', 'users', 'facilities', 'encounters'],
  className,
}: {
  keys?: Key[]
  className?: string
}) {
  return <StatBand className={className} stats={keys.map((k) => careStat(k))} />
}
