import type { Metadata } from 'next'
import Link from 'next/link'
import { ChargerChat } from './charger-chat'

export const metadata: Metadata = {
  title: { absolute: 'AI asistent za webshop | AP13 demo' },
  description: 'Isprobajte kako AI asistent može pomoći kupcu pronaći kompatibilan punjač unutar budžeta.',
  alternates: { canonical: '/webshop-demo' },
  openGraph: { title: 'AI asistent za webshop | AP13 demo', url: '/webshop-demo', locale: 'hr_HR' },
}

export default function WebshopDemo() {
  return <section lang="hr" className="mx-auto max-w-3xl px-6 pb-20 pt-32 sm:pt-40">
    <p className="mb-3 font-mono text-sm text-primary">Interaktivni AP13 demo</p>
    <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Pomozite kupcima pronaći pravi proizvod</h1>
    <p className="mt-5 text-lg text-muted-foreground">Isprobajte kako asistent za webshop provjerava odgovara li punjač modelu laptopa i uklapa li se u budžet kupca.</p>
    <ChargerChat />
    <div className="mt-10 border-t border-border pt-8">
      <p className="mb-4 text-muted-foreground">Želite vidjeti kako bi ovo radilo s vašim katalogom?</p>
      <Link href="/contact" className="inline-block rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground">Zatražite besplatni demo za svoj webshop</Link>
    </div>
  </section>
}
