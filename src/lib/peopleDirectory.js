import { camelRow, localToday, localDateLabel } from './localDirectory.js';

export const peopleLevels = [{value:'',label:'State and local'}, {value:'state',label:'State roles'}, {value:'local',label:'Local roles'}];
export const peopleKinds = [{value:'',label:'Officials and candidates'}, {value:'official',label:'Officials'}, {value:'candidate',label:'Candidates'}];
export const peopleStatuses = [{value:'',label:'Current and past'}, {value:'current',label:'Current / upcoming'}, {value:'history',label:'Past roles'}];
export const peopleBodies = [{value:'',label:'All governing bodies'}, {value:'house',label:'State House'}, {value:'senate',label:'State Senate'}, {value:'town-council',label:'Town Council'}, {value:'school-board',label:'School Board'}];
export const peopleSorts = [{value:'name:asc',label:'Name A–Z'}, {value:'district:asc',label:'District'}, {value:'grade:desc',label:'Testimony alignment high–low'}, {value:'grade:asc',label:'Testimony alignment low–high'}, {value:'updated:desc',label:'Recently updated'}, {value:'missing:desc',label:'Missing photo/email/website'}];
const choose = (value, options, fallback='') => options.some(o=>o.value===value) ? value : fallback;
export function parsePeopleFilters(params) {
  return {q:String(params.get('name') || params.get('q') || '').trim().replace(/\s+/g,' ').slice(0,120),
    level:choose(params.get('level')||'',peopleLevels),role:choose(params.get('role')||'',peopleKinds),status:choose(params.get('status')||'',peopleStatuses),
    body:choose(params.get('body')||'',peopleBodies),town:String(params.get('town')||'').trim().slice(0,100),county:String(params.get('county')||'').trim().slice(0,100),
    sort:choose(params.get('sort'),peopleSorts,'name:asc'),page:Math.max(1,Math.min(10000,Number.parseInt(params.get('page'),10)||1))};
}
const countyCase = `CASE printf('%02d',CAST(r.countycode AS INTEGER)) ${['Belknap','Carroll','Cheshire','Coos','Grafton','Hillsborough','Merrimack','Rockingham','Strafford','Sullivan'].map((c,i)=>`WHEN '${String(i+1).padStart(2,'0')}' THEN '${c}'`).join(' ')} ELSE '' END`;
// Every filter is evaluated against the SAME role row. A local official with a
// state candidacy must not match the Local + Candidates combination by accident.
const rolesCte = `WITH clock AS (SELECT ? AS today), roles AS (
 SELECT r.person_id,'state' AS level,'official' AS kind,
  CASE WHEN r.active=1 AND p.is_current_legislator=1 AND r.session_year=(SELECT MAX(s.session_year) FROM d1_person_legislator_roles s WHERE s.person_id=r.person_id) THEN 'current' ELSE 'history' END AS status,
  CASE WHEN lower(r.legislativebody) IN ('h','house') THEN 'house' WHEN lower(r.legislativebody) IN ('s','senate') THEN 'senate' ELSE lower(r.legislativebody) END AS body,
  CASE WHEN lower(r.legislativebody) IN ('h','house') THEN 'State Representative' WHEN lower(r.legislativebody) IN ('s','senate') THEN 'State Senator' ELSE 'State legislator' END AS office,
  COALESCE(r.towns_represented,'') AS town,${countyCase} AS county,COALESCE(r.district,'') AS district,
  CAST(r.session_year AS TEXT) AS period,CASE WHEN r.active=1 THEN 'Active in recorded session' ELSE 'Past legislative service' END AS record_status
 FROM d1_person_legislator_roles r JOIN d1_people p ON p.id=r.person_id
 UNION ALL
 SELECT r.person_id,'state','candidate',
  CASE WHEN r.status='active' AND r.election_year=2026 AND p.is_2026_candidate=1 THEN 'current' ELSE 'history' END,
  CASE WHEN lower(COALESCE(r.office,'')) LIKE '%senat%' THEN 'senate' WHEN lower(COALESCE(r.office,'')) LIKE '%representative%' OR lower(COALESCE(r.office,'')) LIKE '%house%' THEN 'house' ELSE lower(COALESCE(r.office_type,'')) END,
  COALESCE(NULLIF(r.office,''),NULLIF(r.office_type,''),'State candidacy'),'',COALESCE(r.county,''),COALESCE(r.district,''),CAST(r.election_year AS TEXT),r.status
 FROM d1_person_candidate_roles r JOIN d1_people p ON p.id=r.person_id
 UNION ALL
 SELECT r.person_id,'local','official',CASE WHEN r.status IN ('current','upcoming') THEN 'current' ELSE 'history' END,
  b.slug,o.title,c.name,COALESCE(c.county,''),'',COALESCE(r.term_end,r.term_end_month,''),
  CASE WHEN r.status='upcoming' OR (r.status='current' AND r.service_start>clock.today) THEN 'Incoming official' WHEN r.status='current' THEN 'Current official' ELSE 'Former official' END
 FROM d1_person_local_office_roles r JOIN local_offices o ON o.id=r.office_id JOIN local_governing_bodies b ON b.id=o.governing_body_id JOIN local_communities c ON c.id=b.community_id CROSS JOIN clock
 UNION ALL
 SELECT r.person_id,'local','candidate',CASE WHEN r.status IN ('announced','filed') AND e.election_date>=clock.today THEN 'current' ELSE 'history' END,
  b.slug,o.title,c.name,COALESCE(c.county,''),'',e.election_date,r.status
 FROM d1_person_local_candidate_roles r JOIN local_election_contests x ON x.id=r.contest_id JOIN local_elections e ON e.id=x.election_id JOIN local_offices o ON o.id=x.office_id JOIN local_governing_bodies b ON b.id=o.governing_body_id JOIN local_communities c ON c.id=b.community_id CROSS JOIN clock
)`;
const like = value => `%${value.toLowerCase().replace(/[\\%_]/g,'\\$&')}%`;
function roleWhere(f, values) {
  const where=['r.person_id=p.id'];
  for (const [key,column] of [['level','level'],['role','kind'],['status','status'],['body','body']]) if(f[key]) {where.push(`r.${column}=?`);values.push(f[key]);}
  for (const key of ['town','county']) if(f[key]) {where.push(`lower(r.${key}) LIKE ? ESCAPE '\\'`);values.push(like(f[key]));}
  for (const token of f.q.split(' ').filter(Boolean)) {
    where.push(`lower(p.display_name || ' ' || COALESCE(p.name_aliases,'') || ' ' || COALESCE(r.office,'') || ' ' || COALESCE(r.town,'') || ' ' || COALESCE(r.county,'') || ' ' || replace(COALESCE(r.body,''),'-',' ')) LIKE ? ESCAPE '\\'`);values.push(like(token));
  }
  return where.join(' AND ');
}
export function directoryRoleLabel(role) {
  const local=role.level==='local';
  const status=role.kind==='candidate' ? (role.status==='current' ? (local?'Upcoming candidate':'Current state candidacy') : 'Past candidate')
    : local ? role.recordStatus : role.status==='current'?'Current legislator':'Past legislative service';
  const details=[role.office,role.district&&`District ${role.district}`,role.town,status];
  if(role.period) { const period=local?localDateLabel(role.period):role.period; details.push(role.kind==='candidate'?`${period} election`:local?`Term ends ${period}`:`${period} session`); }
  return details.filter(Boolean).join(' · ');
}
export async function getPeopleDirectory(db, input={}, {limit=24,today=localToday()}={}) {
  // Revalidate even when called outside the page route; SQL expressions below
  // come only from this module, and all user-supplied values are parameters.
  const f=parsePeopleFilters(new URLSearchParams(Object.entries(input).map(([k,v])=>[k,String(v??'')])));
  limit=Math.max(1,Math.min(100,Math.floor(Number(limit))||24));
  const values=[];const where=`EXISTS(SELECT 1 FROM roles r WHERE ${roleWhere(f,values)})`;
  const count=await db.prepare(`${rolesCte} SELECT COUNT(*) AS total FROM d1_people p WHERE ${where}`).bind(today,...values).first();
  const total=Number(count?.total||0),page=Math.min(f.page,Math.max(1,Math.ceil(total/limit)));
  const orders={
    'name:asc':`p.display_name COLLATE NOCASE,p.id`,
    'district:asc':`COALESCE((SELECT MIN(district) FROM roles r WHERE r.person_id=p.id AND district<>''),'ZZZ'),p.display_name COLLATE NOCASE,p.id`,
    'grade:desc':`p.online_testimony_alignment_pct IS NULL,p.online_testimony_alignment_pct DESC,p.display_name COLLATE NOCASE,p.id`,
    'grade:asc':`p.online_testimony_alignment_pct IS NULL,p.online_testimony_alignment_pct ASC,p.display_name COLLATE NOCASE,p.id`,
    'updated:desc':`p.updated_at DESC,p.id`,
    'missing:desc':`((COALESCE(p.photo_url,'')='')+(COALESCE(p.email,'')='')+(COALESCE(p.website_url,'')='')) DESC,p.display_name COLLATE NOCASE,p.id`,
  };
  const rank=f.q&&f.sort==='name:asc' ? `CASE WHEN lower(p.display_name)=? THEN 0 WHEN lower(p.display_name) LIKE ? ESCAPE '\\' THEN 1 ELSE 2 END,` : '';
  const rankValues=rank?[f.q.toLowerCase(),like(f.q).slice(1)]:[];
  const {results}=await db.prepare(`${rolesCte} SELECT p.* FROM d1_people p WHERE ${where} ORDER BY ${rank}${orders[f.sort]} LIMIT ? OFFSET ?`).bind(today,...values,...rankValues,limit,(page-1)*limit).all();
  let roles=[];
  if(results.length)roles=(await db.prepare(`${rolesCte} SELECT * FROM roles WHERE person_id IN (${results.map(()=>'?').join(',')}) ORDER BY status='current' DESC,level='local' DESC,kind='official' DESC,period DESC`).bind(today,...results.map(p=>p.id)).all()).results.map(camelRow);
  const people=results.map(row=>{const p=camelRow(row);const personRoles=roles.filter(r=>r.personId===p.id);return {...p,name:p.displayName,roles:personRoles,roleLabels:[...new Set(personRoles.map(directoryRoleLabel))],hasCurrentStateOffice:personRoles.some(r=>r.level==='state'&&r.kind==='official'&&r.status==='current')};});
  return {people,total,page,pageSize:limit,pages:Math.max(1,Math.ceil(total/limit)),filters:f};
}
