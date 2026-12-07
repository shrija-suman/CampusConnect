export interface Club { id: string; name: string; description: string; memberCount: number; isActive: boolean; logoUrl: string; president: { name: string; regNo: string; email: string }; founded: string; category: string; instagram: string; email: string }
export interface EventItem { id: string; title: string; description: string; eventDate: string; venue: string; clubId: string | null; registrationLimit: number; currentRegistrations: number; status: string; category: string; imageUrl: string }
export interface User { name: string; firstName: string; regNo: string; phone: string; email: string }
export interface Theme { key: string; name: string; bg: string; sf: string; tx: string; mu: string; bd: string; pr: string; sc: string }
export interface OuthouseItem { badge: string; title: string; text: string; form?: boolean; notify?: string }
export type ToastFn = (msg: string, type?: 'success' | 'error') => void
export type Page = 'events' | 'clubs' | 'outhouse'
