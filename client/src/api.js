export const api=async(url,method='GET',body)=>{const r=await fetch('/api'+url,{method,headers:{'Content-Type':'application/json',Authorization:'Bearer '+localStorage.token},body:body&&JSON.stringify(body)});const d=await r.json();if(!r.ok)throw Error(d.error);return d}
export const form=e=>{e.preventDefault();return Object.fromEntries(new FormData(e.target))}
