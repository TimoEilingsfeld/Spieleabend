/* Spieleabend 2.0 – Host-only Undo helpers.
 * Snapshots are kept solely under rooms/<room>/vault/_undo; never in public state.
 * These helpers are deterministic/pure so they can be unit tested without Firebase.
 */
export const UNDO_LIMIT = 18;
const copy = v => JSON.parse(JSON.stringify(v));

export function historyList(raw){
  if(!Array.isArray(raw)) return [];
  return raw.filter(v => v && typeof v === 'object' && v.state && typeof v.state === 'object');
}

export function secretSnapshot(vault={}){
  // Avoid recursive histories and keep only secrets required to replay existing games.
  return {
    target: Number.isInteger(vault?.target) ? vault.target : null,
    word: typeof vault?.word === 'string' ? vault.word : null,
    imposters: Array.isArray(vault?.imposters) ? copy(vault.imposters) : null
  };
}

export function makeUndoStep(state,vault,label,at=Date.now()){
  if(!state || typeof state !== 'object') throw new TypeError('Spielzustand fehlt');
  return {state:copy(state),secrets:secretSnapshot(vault),label:String(label||state.phase||'Spielschritt').slice(0,90),at};
}

export function pushUndo(history,entry,limit=UNDO_LIMIT){
  return [...historyList(history),entry].slice(-Math.max(1,limit));
}

export function undoBack(history){
  const list=historyList(history);
  return list.length ? {step:list[list.length-1],remaining:list.slice(0,-1)} : null;
}

export function previousState(step){
  const restored=copy(step.state);
  // Never immediately fire an expired old timer and unexpectedly skip a step.
  if('deadline' in restored) restored.deadline=0;
  return restored;
}

export function privateRestorePatches(state,secrets,ids=[]){
  const result={};
  // Private contents are generated from host-only secrets, not read from other players.
  for(const uid of ids){
    const key=`private/${uid}`;
    if(state?.game==='imp' && String(state?.phase||'').startsWith('imp-') &&
       Array.isArray(secrets?.imposters) && typeof secrets?.word==='string' &&
       (state?.participants||[]).includes(uid)){
      result[key]=secrets.imposters.includes(uid)?{role:'imposter'}:{role:'citizen',word:secrets.word};
    }else if(state?.game==='hot' && String(state?.phase||'').startsWith('hot-') &&
      uid===state.giverUid && Number.isInteger(secrets?.target)){
      result[key]={role:'giver',target:secrets.target,category:state.category};
    }else{
      result[key]=null;
    }
  }
  return result;
}

export function undoRestoreUpdates(history,participantIds=[]){
  const undo=undoBack(history);
  if(!undo)return null;
  const restored=previousState(undo.step),secrets=undo.step.secrets||{};
  return {
    'state':restored,
    'vault/_undo':undo.remaining.length?undo.remaining:null,
    'vault/target':Number.isInteger(secrets.target)?secrets.target:null,
    'vault/word':typeof secrets.word==='string'?secrets.word:null,
    'vault/imposters':Array.isArray(secrets.imposters)?copy(secrets.imposters):null,
    ...privateRestorePatches(restored,secrets,participantIds)
  };
}
