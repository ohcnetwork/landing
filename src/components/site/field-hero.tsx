import type { FieldScene } from '@/lib/field-media'

import { Container } from './container'
import { FieldGallery } from './field-gallery'

/** Pair the introduction with a location from the field, without a device frame. */
export function FieldHero({
  scenes,
  children,
}: {
  scenes: [FieldScene, ...FieldScene[]]
  children: React.ReactNode
}) {
  return (
    <section className="border-b border-primary-100 bg-linear-to-br from-background to-primary-50">
      <Container className="grid items-center gap-9 py-10 sm:py-14 md:grid-cols-[46fr_54fr] md:gap-7 lg:gap-12 lg:py-16 xl:py-20">
        <div className="[&_[data-slot=lead]]:md:max-lg:text-lg/7 [&_[data-slot=page-title]]:md:max-lg:text-4xl [&_[data-slot=page-title]~div>a]:md:max-lg:w-full [&_a]:tracking-normal [&_a]:shadow-xs [&_a]:md:max-xl:text-sm [&_h1]:text-primary-950">
          {children}
        </div>
        <FieldGallery scenes={scenes} />
      </Container>
    </section>
  )
}
