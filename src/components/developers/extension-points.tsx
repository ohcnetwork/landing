import {
  Blocks,
  ClipboardList,
  Database,
  LayoutDashboard,
  PanelLeft,
  Server,
} from 'lucide-react'

import { FeatureCard, FeatureGrid } from '@/components/site'

/**
 * Where a plugin can attach to CARE 3.1. Pages show the App Store separately,
 * with its demo clip. Facts from the CARE 3.1 release notes; keep in step
 * with /releases/care-matcha.
 */
export function ExtensionPoints({ className }: { className?: string }) {
  return (
    <FeatureGrid columns={3} className={className}>
      <FeatureCard icon={ClipboardList} title="Question types">
        Questionnaire plugins add new question types to any form in
        Questionnaire Studio: an odontogram, a vision prescription, a pressure
        sore chart, an intake and output balance.
      </FeatureCard>
      <FeatureCard icon={LayoutDashboard} title="Workspace widgets">
        Plugin widgets sit in the Workspace Studio library beside vitals,
        responses and service requests, so each department can place them on its
        encounter screen.
      </FeatureCard>
      <FeatureCard icon={PanelLeft} title="Slots and navigation">
        Plugins contribute components to slots across the app, and can hide or
        replace core sidebar links to fit a deployment.
      </FeatureCard>
      <FeatureCard icon={Database} title="Extension data">
        Encounters and schedules accept extension data, so a plugin can attach
        its own fields without a schema fork.
      </FeatureCard>
      <FeatureCard icon={Server} title="Backend plugins">
        Django apps register with CARE&apos;s PlugManager and expose their own
        namespaced API routes. Service credentials stay on the server.
      </FeatureCard>
      <FeatureCard icon={Blocks} title="One build, many deployments">
        Plugins read their configuration at runtime and can be served from the
        same host as CARE, so one build serves every deployment.
      </FeatureCard>
    </FeatureGrid>
  )
}
