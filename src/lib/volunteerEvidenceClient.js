export async function evidenceAction(action,input){const r=await fetch('/api/admin/volunteer-evidence',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,...input})});if(r.redirected)throw new Error('Your session expired. Sign in in another tab, then try again.');const data=await r.json();if(!r.ok)throw new Error(data.error||'Unable to save. Please try again.');return data;}

export function readEvidenceEditChanges(data) {
  return {
    ...Object.fromEntries(['title','summary','displayName','sourceUrl'].map(key=>[key,data.get(key)])),
    photos:data.getAll('photos'),
    freeStateThemes:data.getAll('freeStateThemes'),
  };
}
