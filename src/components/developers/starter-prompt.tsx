'use client'

import { Check, Copy, Sparkles } from 'lucide-react'
import { useRef, useState } from 'react'

import { Button } from '@/components/ui/button'
import { starterPrompt } from './resources'

/** A read-only starter prompt for coding agents, with a copy button. */
export function StarterPrompt() {
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle')
  const promptRef = useRef<HTMLTextAreaElement>(null)

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(starterPrompt)
      setStatus('copied')
    } catch {
      setStatus('manual')
      promptRef.current?.focus()
      promptRef.current?.select()
    }
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
      <div className="flex items-center gap-3 border-b border-border bg-muted px-5 py-3 sm:px-6">
        <Sparkles className="size-4 text-primary" aria-hidden="true" />
        <p className="text-sm font-semibold text-foreground">
          Starter prompt for your coding agent
        </p>
      </div>
      <div className="p-5 sm:p-6">
        <p className="text-sm/6 text-muted-foreground sm:text-base/7">
          Give your coding agent the context it needs. Replace the feature
          description with your idea.
        </p>
        <label htmlFor="starter-prompt" className="sr-only">
          Starter prompt
        </label>
        <textarea
          id="starter-prompt"
          ref={promptRef}
          readOnly
          value={starterPrompt}
          rows={12}
          spellCheck={false}
          aria-describedby="prompt-help"
          className="mt-4 block w-full resize-y rounded-lg border border-border bg-soft-background p-4 font-mono text-xs/5 text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:text-sm/6"
        />
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
          <Button type="button" onClick={copyPrompt} className="sm:w-auto">
            {status === 'copied' ? (
              <Check className="size-4" aria-hidden="true" />
            ) : (
              <Copy className="size-4" aria-hidden="true" />
            )}
            {status === 'copied' ? 'Prompt copied' : 'Copy starter prompt'}
          </Button>
          <p
            id="prompt-help"
            role="status"
            aria-live="polite"
            className="text-sm/6 text-muted-foreground"
          >
            {status === 'manual'
              ? 'Clipboard unavailable. The prompt is selected above; copy it manually.'
              : status === 'copied'
                ? 'Copied. Paste it into your coding agent and add your feature.'
                : 'Copies text only. Nothing is installed or run.'}
          </p>
        </div>
      </div>
    </div>
  )
}
