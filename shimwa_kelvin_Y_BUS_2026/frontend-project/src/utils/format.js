export const money=(v)=>new Intl.NumberFormat('en-RW',{style:'currency',currency:'RWF',maximumFractionDigits:0}).format(Number(v||0));
export const dt=(v)=>v?new Date(v).toLocaleString([], {dateStyle:'medium',timeStyle:'short'}):'';
export const inputDate=(v)=>v?new Date(v).toISOString().slice(0,16):'';
