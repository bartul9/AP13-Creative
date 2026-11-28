const laptops = new Map([['X14-65', {protocol:'PD', voltage:20, current:325, watts:65}]])
export const catalog = [
 {id:'CH-45', watts:45, price:2990, protocol:'PD', profiles:[[20,225]], cable:225},
 {id:'CH-65', watts:65, price:3990, protocol:'PD', profiles:[[20,325]], cable:325},
 {id:'CH-90', watts:90, price:5490, protocol:'PD', profiles:[[20,450]], cable:450},
 {id:'CH-65-U', watts:65, price:3490, cable:null},
]
const money = n => (n/100).toLocaleString('hr-HR',{minimumFractionDigits:2,maximumFractionDigits:2})+' €'
export const starter = 'Treba mi USB‑C punjač za laptop do 45 €.'
export function compatibility(item, laptop) {
 if (!item.protocol || !item.profiles?.length || item.cable == null) return 'unverified'
 return item.protocol===laptop.protocol && item.cable>=laptop.current && item.profiles.some(([v,a])=>v===laptop.voltage && a>=laptop.current && v*a>=laptop.watts*100) ? 'verified' : 'incompatible'
}
const cents = (whole,fraction='') => Number(whole)*100+Number(fraction.padEnd(2,'0'))
/** @param {string} input @param {{model?: string, budget?: number}} [previous] @param {typeof catalog | null} [products] */
export function reply(input, previous = {model:undefined,budget:undefined}, products = catalog) {
 const text = input.trim().replace(/[‐‑–−]/g,'-')
 const model = text.match(/\b((?!CH-)[a-z]{1,8}\d+[a-z0-9]*-[a-z0-9]+(?:-[a-z0-9]+)*(?:\s+[a-z0-9]+)*?)(?=\s+(?:do|za|ima|traži|kompatibilan|je|treba|i|s|piše)\b|[,.?!;]|$)/i)?.[1].trim() ?? (/^(?!CH-)(?=[a-z0-9-]*\d)[a-z][a-z0-9-]*(?:\s+[a-z0-9-]+)*[.]?$/i.test(text) ? text.replace(/[.]$/, '') : previous.model)
 const cap = text.match(/\b(?:do|budžet(?: je)?|najviše|maksimalno)\s+(\d+)(?:[,.](\d{1,2}))?/i) ?? text.match(/^(\d+)(?:[,.](\d{1,2}))?\s*€?$/)
 const budget = cap ? cents(cap[1],cap[2]) : previous.budget
 const state = {model,budget}
 const say = message => ({state,message})
 if (!products?.length) return say('Trenutačno ne mogu provjeriti ogledni katalog. Pokušajte ponovno.')
 if (!model) return say('Koja je točna oznaka modela laptopa? Sam USB‑C priključak nije dovoljan za provjeru kompatibilnosti.')
 const laptop=laptops.get(model.toUpperCase())
 if (!laptop) return say('Nemam podatke za model '+model.replace(/-/g,'‑')+' u oglednom katalogu, pa ne mogu potvrditi koji mu punjač odgovara.')
 const price=text.match(/\b(\d+)(?:[,.](\d{1,2}))?\s*€/)
 const code=text.match(/\bCH-\d+(?:-[A-Z]+)?\b/i)?.[0].toUpperCase()
 const specific = code || (price && !cap && /kompatibil|ovaj|onaj/i.test(text))
 const item = specific && products.find(p=>code ? p.id===code : p.price===cents(price[1],price[2]))
 if (specific && !item) return say('Ne mogu pronaći taj punjač u oglednom katalogu.')
 if (item && compatibility(item,laptop)==='unverified') return say('Ne mogu potvrditi kompatibilnost. Navedena je snaga od '+item.watts+' W, ali katalog ne navodi podržava li punjač USB‑C Power Delivery ni koji izlaz može isporučiti.')
 if (item && compatibility(item,laptop)==='incompatible') return say('Taj punjač ne zadovoljava zabilježene zahtjeve modela X14‑65.')
 if (!item && budget == null) return say('Koji vam je najveći budžet u eurima?')
 const matches=products.filter(p=>compatibility(p,laptop)==='verified').sort((a,b)=>a.price-b.price)
 const describe=p=>'ogledni USB‑C punjač od '+p.watts+' W za '+money(p.price)
 const best=item || matches.find(p=>p.price<=budget)
 if (best && (budget == null || best.price<=budget)) return say('Za X14‑65 mogu potvrditi '+describe(best)+'. Podržava USB‑C Power Delivery i '+(best.id==='CH-65'?'izlaz od 20 V / 3,25 A':'izlaz od 20 V s najmanje 3,25 A')+' koji ovaj model traži.')
 if (matches.length) return say('Nema potvrđenog punjača unutar budžeta od '+money(budget)+'. Najjeftinija potvrđena opcija je '+describe(matches[0])+', što je iznad budžeta.')
 return say('Ogledni katalog nema punjač čiju kompatibilnost mogu potvrditi.')
}
