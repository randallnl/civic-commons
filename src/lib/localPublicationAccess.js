// Legacy profile tools must not bypass review for people in the local directory.
export async function hasLocalProfileTarget(db,keys=[]) {
 const clean=[...new Set(keys.filter(v=>v!=null&&String(v).trim()).map(v=>String(v).trim()))];
 if(!clean.length)return false;
 const present=await db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name IN ('d1_person_local_office_roles','d1_person_local_candidate_roles','candidates','d1_person_profile_url_aliases')").all();
 const tables=new Set(present.results.map(r=>r.name));
 if(!tables.has('d1_person_local_office_roles'))return false;
 for(const key of clean){
  const numeric=key.match(/\d+/)?.[0]||null;
  const clauses=['p.slug=?','CAST(p.id AS TEXT)=?','p.filer_entity_number=?','p.gc_personid=?','p.employeeno=?'];const values=[key,key,key,numeric,numeric];
  if(tables.has('candidates')){clauses.push('p.filer_entity_number IN (SELECT filer_entity_number FROM candidates WHERE slug=?)');values.push(key);}
  if(tables.has('d1_person_profile_url_aliases')){clauses.push('p.id IN (SELECT person_id FROM d1_person_profile_url_aliases WHERE alias_slug=?)');values.push(key);}
  const result=await db.prepare(`SELECT p.id FROM d1_people p WHERE (${clauses.join(' OR ')}) AND
   (EXISTS(SELECT 1 FROM d1_person_local_office_roles r WHERE r.person_id=p.id) OR EXISTS(SELECT 1 FROM d1_person_local_candidate_roles r WHERE r.person_id=p.id)) LIMIT 1`).bind(...values).first();
  if(result)return true;
 }
 return false;
}
export const localReviewRequiredMessage='Local directory profiles require review. Submit your change at /volunteer/local-government.';
