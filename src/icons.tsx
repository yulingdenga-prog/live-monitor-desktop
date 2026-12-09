import React from 'react';
const paths:Record<string,React.ReactNode>={
 dashboard:<><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></>,
 chat:<><path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l-1 1V11.5A8.5 8.5 0 0 1 11.5 3h1A8.5 8.5 0 0 1 21 11.5Z"/><path d="m8 11 3 3 5-6"/></>,
 book:<><path d="M5 3h14v18H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M5 17h14M7 7h8M7 11h6"/></>,
 history:<><path d="M3 11a9 9 0 1 1 2.6 7M3 4v7h7"/><path d="M12 7v5l3 2"/></>,
 bell:<><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/></>,
 settings:<><path d="m9.5 3-.6 2.3-2 .9-2.1-.8-2.5 4.3 1.7 1.5v2.3l-1.7 1.4 2.5 4.3 2.1-.8 2 .9.6 2.4h5l.6-2.4 2-.9 2.1.8 2.5-4.3-1.7-1.4v-2.3l1.7-1.5-2.5-4.3-2.1.8-2-.9-.6-2.3Z"/><circle cx="12" cy="12" r="3"/></>,
 panel:<><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/></>,
 sun:<><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></>,
 moon:<path d="M20.7 13A8.7 8.7 0 0 1 11 3.3 9 9 0 1 0 20.7 13Z"/>,
 arrow:<path d="M5 12h14m-6-6 6 6-6 6"/>,
 spark:<><path d="m12 3 2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3Z"/><path d="m20 2 .5 1.5L22 4l-1.5.5L20 6l-.5-1.5L18 4l1.5-.5Z"/></>,
 chart:<><path d="M4 3v17h17M8 15l4-5 4 2 5-7"/></>,
 wallet:<><path d="M20 8H5a2 2 0 0 1 0-4h13v4M3 6v12a2 2 0 0 0 2 2h15V8"/><path d="M20 11h-5v6h5M17 14h.01"/></>,
 users:<><circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6m2 4a5 5 0 0 1 3 4v2"/></>,
 check:<path d="m5 12 4 4L19 6"/>,
 pulse:<path d="M2 12h5l3-8 4 16 3-8h5"/>,
 folder:<path d="M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v10H3Z"/>,
 play:<path d="m9 5 11 7-11 7Z"/>,
 flag:<><path d="M5 21V3m0 1c5-4 9 4 14 0v11c-5 4-9-4-14 0"/></>,
 help:<><circle cx="12" cy="12" r="9"/><path d="M9.5 8.5a2.5 2.5 0 1 1 4 2C12 11.5 12 12 12 14m0 3h.01"/></>,
};
export function Icon({name,size=20,...rest}:{name:string;size?:number;className?:string}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...rest}>{paths[name]||paths.dashboard}</svg>}
