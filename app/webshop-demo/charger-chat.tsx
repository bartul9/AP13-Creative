'use client'

import { useState, type FormEvent } from 'react'
import { reply, starter } from './catalog.mjs'

type Turn = { shopper: string; assistant: string }
type Conversation = { turns: Turn[]; context?: Parameters<typeof reply>[1] }

export function ChargerChat() {
  const [input, setInput] = useState('')
  const [chat, setChat] = useState<Conversation>({ turns: [] })
  function send(value: string) {
    const shopper = value.trim()
    if (!shopper) return
    setChat(({ turns, context }) => {
      const result = reply(shopper, context)
      return { context: result.state, turns: [...turns, { shopper, assistant: result.message }] }
    })
    setInput('')
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    send(input)
  }
  return <section aria-labelledby="charger-demo-label" className="mt-8 rounded-xl border border-border bg-card p-5 sm:p-7">
    <h2 id="charger-demo-label" className="text-sm font-semibold">Ogledni demo · izmišljeni proizvodi i cijene</h2>
    {!chat.turns.length && <button type="button" onClick={() => send(starter)} className="mt-4 rounded-md border border-border px-3 py-2 text-left text-sm hover:bg-muted">{starter}</button>}
    <div role="log" aria-label="Razgovor" className="space-y-4">
      {chat.turns.map(({ shopper, assistant }, i) => <div key={i} className="mt-4 space-y-2 break-words">
        <p className="ml-auto w-fit rounded-lg bg-primary/10 px-4 py-2"><strong>Vi:</strong> {shopper}</p>
        <p className="w-fit rounded-lg bg-muted px-4 py-2"><strong>Asistent:</strong> {assistant}</p>
      </div>)}
    </div>
    <form onSubmit={submit} className="mt-5">
      <label htmlFor="charger-message" className="mb-2 block text-sm font-medium">Vaša poruka</label>
      <div className="flex flex-wrap gap-2">
        <input id="charger-message" autoComplete="off" maxLength={240} value={input} onChange={e => setInput(e.target.value)} placeholder="Npr. X14‑65, do 45 €" className="min-w-0 flex-1 rounded-md border border-border bg-background px-3 py-2" />
        <button disabled={!input.trim()} className="rounded-md bg-primary px-4 py-2 font-semibold text-primary-foreground disabled:opacity-50">Pošalji</button>
      </div>
    </form>
    {!!chat.turns.length && <button type="button" onClick={() => { setChat({ turns: [] }); setInput('') }} className="mt-4 text-sm underline underline-offset-4">Novi razgovor</button>}
  </section>
}
