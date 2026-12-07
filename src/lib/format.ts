export const fmtD = (d: string) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
export const fmtT = (d: string) => new Date(d).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
export const inits = (n: string) => n.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
