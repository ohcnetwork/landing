import { llmsFullTxt } from '@/lib/llms'

export const dynamic = 'force-static'

// https://llmstxt.org: a Markdown brief on CARE for AI assistants.
export function GET() {
  return new Response(llmsFullTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
