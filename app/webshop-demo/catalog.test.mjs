import { test } from 'node:test'
import assert from 'node:assert/strict'
import { reply, starter, catalog, compatibility } from './catalog.mjs'

test('asks for model, then carries the cap and recommends only CH-65', () => {
  const first = reply(starter)
  assert.equal(first.message, 'Koja je točna oznaka modela laptopa? Sam USB‑C priključak nije dovoljan za provjeru kompatibilnosti.')
  assert.equal(first.state.budget, 4500)
  assert.equal(reply('  x14‑65. ', first.state).message, 'Za X14‑65 mogu potvrditi ogledni USB‑C punjač od 65 W za 39,90 €. Podržava USB‑C Power Delivery i izlaz od 20 V / 3,25 A koji ovaj model traži.')
})
test('budget is a hard cap and only a verified option is shown separately', () => {
  const { message } = reply('X14‑65, do 35 €.')
  assert.match(message, /Nema potvrđenog.*39,90 €.*iznad budžeta/)
  assert.doesNotMatch(message, /29,90|34,90|54,90/)
  assert.match(reply('X14-65, do 39,89 €').message, /iznad budžeta/)
  assert.match(reply('X14-65, do 39,90 €').message, /mogu potvrditi/)
})
test('does not treat a similar model as the base model', () => {
  assert.match(reply('X14‑65 Pro, do 45 €.').message, /Nemam podatke za model X14‑65 Pro/)
  assert.match(reply('X14-65-PRO, do 45 €').message, /Nemam podatke/)
})
test('shopper claim cannot supply missing fixture evidence', () => {
  assert.match(reply('Je li ovaj od 34,90 € kompatibilan s X14‑65? Piše 65 W.').message, /Ne mogu potvrditi.*ne navodi.*Power Delivery/)
})
test('unavailable catalog asks for a retry', () => {
  assert.equal(reply('X14-65, do 45 €', undefined, null).message, 'Trenutačno ne mogu provjeriti ogledni katalog. Pokušajte ponovno.')
})
test('checks the supplied cable and each output profile independently', () => {
  const laptop = {protocol:'PD', voltage:20, current:325, watts:65}
  assert.equal(compatibility({...catalog[1], cable:225}, laptop), 'incompatible')
  assert.equal(compatibility({...catalog[1], profiles:[[20,225],[15,450]]}, laptop), 'incompatible')
  assert.equal(compatibility({...catalog[1], cable:null}, laptop), 'unverified')
})
