const base = { width: 26, height: 26, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
export const CalendarCheckIcon = () => (<svg {...base}><rect x="3" y="4.5" width="18" height="16" rx="2.5" /><path d="M3 9.5h18M8 2.5v4M16 2.5v4" /><path d="m8.5 15 2.5 2.5 4.5-5" /></svg>)
export const VolumeIcon = () => (<svg {...base}><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z" /><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" /></svg>)
export const MuteIcon = () => (<svg {...base}><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z" /><path d="m16 9.5 5 5M21 9.5l-5 5" /></svg>)
export const NoteIcon = () => (<svg {...base}><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /></svg>)
export const ChevronLeft = () => (<svg {...base} width={22} height={22}><path d="m15 5-7 7 7 7" /></svg>)
export const ChevronRight = () => (<svg {...base} width={22} height={22}><path d="m9 5 7 7-7 7" /></svg>)
export const CameraIcon = () => (<svg {...base} width={34} height={34}><path d="M4 8h3l1.5-2h7L17 8h3v11H4V8Z" /><circle cx="12" cy="13" r="3.5" /></svg>)
