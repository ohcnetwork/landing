'use client'

import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from '@headlessui/react'
import { X } from 'lucide-react'
import { useState, type ReactNode } from 'react'

const films = {
  story: {
    title: 'The story of Open Healthcare Network',
    credit: 'Adapted from the GitHub film · 2024',
    path: '/home/ohc-story',
  },
  satya: {
    title: 'Satya Nadella on Open Healthcare Network',
    credit: 'Microsoft · 2024',
    path: '/home/satya',
  },
  field: {
    title: 'From Kerala to Jharkhand',
    credit: 'CARE in the field · 2021–2026',
    path: '/field/care-in-the-field',
  },
}

export function FilmButton({
  film,
  start = 0,
  label,
  className,
  children,
}: {
  film: keyof typeof films
  start?: number
  label: string
  className: string
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)
  const { title, credit, path } = films[film]
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={label}
        onClick={() => setOpen(true)}
        className={className}
      >
        {children}
      </button>
      {open && (
        <Dialog
          open
          onClose={() => setOpen(false)}
          className="relative z-[100]"
        >
          <DialogBackdrop className="fixed inset-0 bg-primary-950/95 backdrop-blur-xl" />
          <div className="fixed inset-0 grid place-items-center overflow-y-auto p-3 sm:p-6">
            <DialogPanel className="w-full max-w-6xl text-primary-50">
              <div className="mb-4 flex items-center justify-between gap-4 px-1">
                <div>
                  <DialogTitle className="text-lg/6 font-semibold text-pretty sm:text-2xl">
                    {title}
                  </DialogTitle>
                  <p className="mt-1 text-sm text-primary-100">{credit}</p>
                </div>
                <button
                  type="button"
                  aria-label="Close film"
                  onClick={() => setOpen(false)}
                  className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-primary-50/40 hover:bg-primary-50/10 focus-visible:outline-2 focus-visible:outline-offset-2"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>
              <video
                className="mx-auto max-h-[calc(100dvh-9rem)] min-h-36 w-full rounded-xl bg-primary-950 max-sm:[&::cue]:text-sm"
                controls
                playsInline
                autoPlay
                aria-label={title}
                onLoadedMetadata={(event) => {
                  if (start) event.currentTarget.currentTime = start
                }}
              >
                {film === 'field' && (
                  <source
                    media="(max-width: 767px)"
                    src="/field/care-in-the-field-mobile.mp4"
                    type="video/mp4"
                  />
                )}
                <source src={`${path}.mp4`} type="video/mp4" />
                <track
                  default
                  kind="captions"
                  label="English"
                  srcLang="en"
                  src={`${path}.vtt`}
                />
              </video>
            </DialogPanel>
          </div>
        </Dialog>
      )}
    </>
  )
}
