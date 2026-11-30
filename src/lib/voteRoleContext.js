import { localDateLabel, localToday } from './localDirectory.js';

export function chamberCode(value) {
  const body = String(value || '').toLowerCase();
  return ['h', 'house'].includes(body) ? 'H' : ['s', 'senate'].includes(body) ? 'S' : '';
}
// NH's legislative biennia use odd/even year pairs. This labels the term,
// not a member's exact oath, appointment, or departure date.
// https://gc.nh.gov/house/aboutthehouse/RDSE.pdf
export function stateTermStart(value) {
  const year = Number(value);
  return Number.isInteger(year) && year >= 1900 && year <= 2200 ? year - (year % 2 === 0 ? 1 : 0) : null;
}
export function stateTermLabel(value) {
  const start = stateTermStart(value);
  return start ? `${start}–${start + 1} term` : 'Term not established';
}
export function stateVoteKey(body, year) { return `${chamberCode(body) || 'unknown'}-${stateTermStart(year) || 'unknown'}`; }
export function stateVoteAnchor(body, year) { return `state-votes-${stateVoteKey(body, year)}`; }
export function stateVotesHref(slug, group) {
  return `/people/${slug}/votes?${new URLSearchParams({term:String(group.termStart || ''),body:group.body || ''})}`;
}
export function voteYear(vote) { return Number(vote.sessionyear || vote.sessionYear) || null; }
export function voteCoverage(years) {
  const list = [...new Set(years.filter(Boolean))].sort((a,b)=>a-b);
  return list.length ? `${list.join(', ')} votes` : 'Vote years not established';
}
export function groupStateVotes(profile, votes = [], inventory = []) {
  const roles = profile?.stateElectedRoles || [];
  const latestSession = Math.max(0, ...roles.map(r=>Number(r.sessionYear)||0));
  const currentKeys = new Set(roles.filter(r=>Number(profile?.person?.isCurrentLegislator)===1 && Number(r.active)===1 && Number(r.sessionYear)===latestSession).map(r=>stateVoteKey(r.legislativebody,r.sessionYear)));
  const groups = new Map();
  function ensure(body, year) {
    const key=stateVoteKey(body,year), code=chamberCode(body), termStart=stateTermStart(year);
    if (!groups.has(key)) {
      const matching=roles.filter(r=>stateVoteKey(r.legislativebody,r.sessionYear)===key);
      const districts=[...new Set(matching.map(r=>r.district).filter(Boolean))];
      const office=code==='H'?'State House':code==='S'?'State Senate':'State legislative office not established';
      groups.set(key,{key,body:code,termStart,anchor:stateVoteAnchor(body,year),label:[office,districts.length===1?`District ${districts[0]}`:'',stateTermLabel(year)].filter(Boolean).join(' · '),current:currentKeys.has(key),years:[],votes:[],roles:matching});
    }
    return groups.get(key);
  }
  for(const role of roles) ensure(role.legislativebody,role.sessionYear);
  for(const record of inventory) {const g=ensure(record.legislativebody,voteYear(record));g.years.push(voteYear(record));}
  for(const vote of votes) {const g=ensure(vote.legislativebody,voteYear(vote));g.votes.push(vote);g.years.push(voteYear(vote));}
  return [...groups.values()].map(g=>({...g,years:[...new Set(g.years.filter(Boolean))].sort(),coverage:voteCoverage(g.years)})).sort((a,b)=>Number(b.current)-Number(a.current)||(b.termStart||0)-(a.termStart||0)||a.body.localeCompare(b.body));
}
export async function stateVoteInventory(db, representative) {
  const employee=Number(representative?.employeeno || representative?.employeeNo);
  if(!employee) return [];
  const r=await db.prepare('SELECT DISTINCT sessionyear, legislativebody FROM d1_rollcallhistory WHERE employeenumber = ? ORDER BY sessionyear DESC, legislativebody').bind(employee).all();
  return r.results || [];
}
// The legacy cache spans the person's recorded legislative votes. Reuse it only
// if the inventory establishes one office/term and annual session; otherwise use
// a scoped calculation (the legacy cache is not keyed by bill session year).
export function canUsePersonGrade(inventory, group) {
  const keys=new Set(inventory.map(r=>stateVoteKey(r.legislativebody,voteYear(r))));
  return Boolean(group?.body && group?.termStart && keys.size===1 && new Set(inventory.map(voteYear)).size===1 && keys.has(group.key));
}
export function localTermLabel(role) {
  const start=role.termStart || role.serviceStart, end=role.termEnd || role.termEndMonth || role.serviceEnd;
  return start && end ? `${localDateLabel(start)}–${localDateLabel(end)}` : end ? `Term ends ${localDateLabel(end)} · start not recorded` : start ? `Service began ${localDateLabel(start)} · end not recorded` : 'Term dates not established';
}
export function groupLocalDecisionVotes(profile, decisions = [], today = localToday()) {
  const roles=profile?.localOfficeRoles || [];
  const groups=roles.map(role=>({key:`local-role-${role.id}`,anchor:`local-votes-${role.id}`,role,label:`${role.governingBodyName} · ${role.communityName} · ${localTermLabel(role)}`,current:role.status==='current'&&(!role.serviceStart||role.serviceStart<=today),votes:[]}));
  for(const decision of decisions) {
    const candidates=groups.filter(g=> {
      const r=g.role, start=r.serviceStart||r.termStart, end=r.serviceEnd||r.termEnd||(r.termEndMonth?`${r.termEndMonth}-31`:null);
      return Number(r.governingBodyId)===Number(decision.governingBodyId)&&(!start||start<=decision.meetingDate)&&(!end||end>=decision.meetingDate);
    });
    if(candidates.length===1) candidates[0].votes.push(decision);
    else {
      const key=`unconfirmed-${decision.governingBodyId}`;
      let g=groups.find(g=>g.key===key);
      if(!g){g={key,anchor:`local-votes-${key}`,label:`${decision.bodyName} · Service term not established`,current:false,unconfirmed:true,votes:[]};groups.push(g);}
      g.votes.push(decision);
    }
  }
  return groups.sort((a,b)=>Number(b.current)-Number(a.current)||String(b.role?.serviceStart||b.role?.termStart||'').localeCompare(String(a.role?.serviceStart||a.role?.termStart||'')));
}
