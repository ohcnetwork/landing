'use client'

import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { ChevronDown, Download, LoaderCircle } from 'lucide-react'
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  CLINIC_RELEASES_URL,
  getLatestInstaller,
  type InstallerPlatform,
} from './release-download'

type DownloadState = {
  status: 'idle' | 'loading' | 'starting' | 'error'
  error?: string
  initiatorId?: string
}
type DownloadStates = Record<InstallerPlatform, DownloadState>

const DownloadContext = createContext<{
  states: DownloadStates
  download: (platform: InstallerPlatform, initiatorId: string) => Promise<void>
} | null>(null)

export function ClinicDownloadProvider({ children }: { children: ReactNode }) {
  const [states, setStates] = useState<DownloadStates>({
    mac: { status: 'idle' },
    windows: { status: 'idle' },
  })
  // Share a synchronous lock across every copy of each platform's button.
  const locks = useRef({ mac: false, windows: false })
  const frames = useRef<Partial<Record<InstallerPlatform, HTMLIFrameElement>>>(
    {},
  )
  const timers = useRef<Partial<Record<InstallerPlatform, number>>>({})

  useEffect(() => {
    const pendingTimers = timers.current
    return () => {
      Object.values(pendingTimers).forEach(window.clearTimeout)
    }
  }, [])

  async function download(platform: InstallerPlatform, initiatorId: string) {
    if (locks.current[platform]) return
    locks.current[platform] = true
    setStates((current) => ({
      ...current,
      [platform]: { status: 'loading', initiatorId },
    }))

    try {
      const url = await getLatestInstaller(platform)
      const frame = frames.current[platform]
      if (!frame)
        throw new Error('Please reload the page and try downloading again.')
      // Target an attachment frame so the clinic page never navigates away.
      frame.src = url
      setStates((current) => ({
        ...current,
        [platform]: { status: 'starting', initiatorId },
      }))
      // Native downloads have no start event; briefly guard the browser handoff.
      timers.current[platform] = window.setTimeout(() => {
        locks.current[platform] = false
        setStates((current) => ({ ...current, [platform]: { status: 'idle' } }))
      }, 3000)
    } catch (error) {
      locks.current[platform] = false
      setStates((current) => ({
        ...current,
        [platform]: {
          status: 'error',
          initiatorId,
          error:
            error instanceof Error &&
            error.name !== 'TimeoutError' &&
            error.name !== 'TypeError'
              ? error.message
              : 'Could not reach the download service. Check your connection and try again.',
        },
      }))
    }
  }

  return (
    <DownloadContext.Provider value={{ states, download }}>
      {children}
      {(['mac', 'windows'] as const).map((platform) => (
        <iframe
          key={platform}
          ref={(element) => {
            if (element) frames.current[platform] = element
            else delete frames.current[platform]
          }}
          title={`${platform === 'mac' ? 'Mac' : 'Windows'} installer download`}
          className="hidden"
          aria-hidden="true"
          tabIndex={-1}
        />
      ))}
    </DownloadContext.Provider>
  )
}

export function ClinicDownloadButton({
  className,
  variant = 'default',
}: {
  className?: string
  variant?: 'default' | 'outline'
}) {
  const buttonId = useId()
  const [platform, setPlatform] = useState<InstallerPlatform>('mac')
  const context = useContext(DownloadContext)
  if (!context) {
    throw new Error('ClinicDownloadButton requires ClinicDownloadProvider')
  }
  const state = context.states[platform]
  const isInitiator = state.initiatorId === buttonId
  const busy = Object.values(context.states).some(
    (state) => state.status === 'loading' || state.status === 'starting',
  )
  const Icon = busy ? LoaderCircle : Download

  return (
    <div className="relative">
      <Menu>
        <MenuButton
          className={cn(
            buttonVariants({ variant, size: 'xl' }),
            'w-full cursor-pointer disabled:cursor-wait',
            className,
          )}
          disabled={busy}
          aria-busy={busy}
        >
          <Icon
            className={cn(
              'size-5 shrink-0',
              busy && 'animate-spin motion-reduce:animate-none',
            )}
            strokeWidth={2}
            aria-hidden="true"
          />
          Download CARE Clinic
          <ChevronDown className="size-4 shrink-0" aria-hidden="true" />
        </MenuButton>
        <MenuItems
          anchor="bottom start"
          className="z-50 mt-2 w-64 rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-xl focus:outline-none"
        >
          {(['mac', 'windows'] as const).map((option) => (
            <MenuItem key={option}>
              <button
                type="button"
                className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-4 py-3 text-left font-semibold data-focus:bg-primary-50 data-focus:text-primary-900"
                onClick={() => {
                  setPlatform(option)
                  void context.download(option, buttonId)
                }}
              >
                <Download className="size-5" aria-hidden="true" />
                Download for {option === 'mac' ? 'Mac' : 'Windows'}
              </button>
            </MenuItem>
          ))}
        </MenuItems>
      </Menu>
      <span className="sr-only" role="status">
        {!isInitiator
          ? ''
          : state.status === 'loading'
            ? `Preparing ${platform === 'mac' ? 'Mac' : 'Windows'} download`
            : state.status === 'starting'
              ? 'Download requested'
              : ''}
      </span>
      {state.status === 'error' && (
        <p
          role={isInitiator ? 'alert' : undefined}
          className="absolute top-full left-0 z-10 mt-2 w-full min-w-64 rounded-lg border border-destructive/40 bg-popover p-3 text-left text-sm/6 text-destructive shadow-lg"
        >
          {state.error}{' '}
          <a
            href={CLINIC_RELEASES_URL}
            className="font-semibold underline underline-offset-2"
          >
            Download from GitHub releases
          </a>
        </p>
      )}
    </div>
  )
}
