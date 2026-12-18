import { create } from 'zustand';
const STORAGE_KEY='shiny-scout-owned';
function read(){try{return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]'))}catch{return new Set()}}
export const useCollectionStore=create((set,get)=>({
 owned:read(),view:'missing',
 toggle:id=>{const next=new Set(get().owned);next.has(id)?next.delete(id):next.add(id);localStorage.setItem(STORAGE_KEY,JSON.stringify([...next]));set({owned:next})},
 setOwned:items=>{const next=new Set(items);localStorage.setItem(STORAGE_KEY,JSON.stringify([...next]));set({owned:next})},
 setView:view=>set({view}),
 reset:()=>{localStorage.removeItem(STORAGE_KEY);set({owned:new Set()})}
}));
