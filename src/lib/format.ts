const eur = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

const eurDecimals = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export const formatEuro = (n: number, decimals = false) =>
  (decimals ? eurDecimals : eur).format(n)

export const formatNumber = (n: number) =>
  new Intl.NumberFormat('fr-FR').format(n)

export const rarityLabel: Record<string, string> = {
  common: 'Commun',
  rare: 'Rare',
  epic: 'Épique',
  legendary: 'Légendaire',
}

export const rarityStyles: Record<
  string,
  { ring: string; text: string; glow: string; chip: string }
> = {
  common: {
    ring: 'ring-slate-400/40',
    text: 'text-slate-300',
    glow: 'shadow-slate-500/20',
    chip: 'bg-slate-500/15 text-slate-300',
  },
  rare: {
    ring: 'ring-sky-400/50',
    text: 'text-sky-300',
    glow: 'shadow-sky-500/30',
    chip: 'bg-sky-500/15 text-sky-300',
  },
  epic: {
    ring: 'ring-fuchsia-400/50',
    text: 'text-fuchsia-300',
    glow: 'shadow-fuchsia-500/30',
    chip: 'bg-fuchsia-500/15 text-fuchsia-300',
  },
  legendary: {
    ring: 'ring-amber-400/60',
    text: 'text-amber-300',
    glow: 'shadow-amber-500/40',
    chip: 'bg-amber-500/15 text-amber-300',
  },
}
