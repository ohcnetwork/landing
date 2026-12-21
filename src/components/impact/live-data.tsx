'use client'

import { useLiveStats } from '@/components/site/live-stat'
import {
  fmtCompact,
  fmtInt,
  type Deployment,
  type SettingKey,
} from '@/lib/stats'

const STATES = [
  'andhra-pradesh',
  'assam',
  'bihar',
  'jharkhand',
  'karnataka',
  'kerala',
  'manipur',
  'meghalaya',
  'mizoram',
  'nagaland',
  'odisha',
  'puducherry',
  'sikkim',
  'tamil-nadu',
  'telangana',
  'tripura',
]

function stateOf(d: Deployment) {
  const tag = d.tags.find((t) => STATES.includes(t))
  return tag
    ? tag
        .split('-')
        .map((w) => w[0].toUpperCase() + w.slice(1))
        .join(' ')
    : null
}

function liveIn(deployments: Deployment[], key: SettingKey) {
  return deployments.filter((d) => d.setting === key && !d.retired)
}

/** "Kerala, Karnataka and Assam": the states a care setting is live in, from tonight's data. */
export function LiveStates({ setting }: { setting: SettingKey }) {
  const { deployments = [] } = useLiveStats()
  const states = [
    ...new Set(
      liveIn(deployments, setting)
        .sort((a, b) => (b.patients ?? 0) - (a.patients ?? 0))
        .map(stateOf)
        .filter((s): s is string => !!s),
    ),
  ]
  if (states.length === 0) return null
  return (
    <ul role="list" className="flex flex-wrap gap-2">
      {states.map((s) => (
        <li
          key={s}
          className="rounded-full bg-foreground/5 px-3 py-1 text-sm/6 font-medium text-foreground ring-1 ring-border"
        >
          {s}
        </li>
      ))}
    </ul>
  )
}

/** Number of states a care setting is live in. */
export function LiveStateCount({ setting }: { setting: SettingKey }) {
  const { deployments = [] } = useLiveStats()
  const n = new Set(liveIn(deployments, setting).map(stateOf).filter(Boolean))
    .size
  return <>{n}</>
}

const GROUPS: { key: SettingKey; label: string }[] = [
  { key: 'palliative', label: 'Palliative and home care' },
  { key: 'hmis', label: 'Hospital management' },
  { key: 'teleicu', label: 'TeleICU' },
  { key: 'other', label: 'Other' },
]

/** Every live deployment, grouped by care setting, with tonight's numbers. */
export function DeploymentTable() {
  const { deployments = [] } = useLiveStats()
  return (
    <div className="grid gap-x-12 gap-y-14 lg:grid-cols-3">
      {GROUPS.map(({ key, label }) => {
        const rows = liveIn(deployments, key).sort(
          (a, b) => (b.patients ?? 0) - (a.patients ?? 0),
        )
        if (rows.length === 0) return null
        return (
          <div key={key} data-reveal="">
            <h3 className="flex items-baseline justify-between border-b border-foreground pb-3 text-base/7 font-semibold text-foreground">
              {label}
              <span className="text-sm font-normal text-muted-foreground tabular-nums">
                {rows.length} live
              </span>
            </h3>
            <ul role="list" className="divide-y divide-border">
              {rows.map((d) => (
                <li
                  key={d.id}
                  className="flex items-baseline justify-between gap-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm/6 font-medium text-foreground">
                      {d.name}
                    </p>
                    <p className="text-xs/5 text-muted-foreground">
                      {[
                        d.went_live ? `Since ${d.went_live.slice(0, 4)}` : null,
                        d.users ? `${fmtInt(d.users)} users` : null,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  </div>
                  <p className="shrink-0 text-right text-sm/6 text-muted-foreground tabular-nums">
                    <span className="text-lg font-semibold tracking-tight text-foreground">
                      {fmtCompact(d.patients ?? 0)}
                    </span>{' '}
                    patients
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}
