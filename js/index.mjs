export class DataFoundry{
 #key
 constructor(key=process.env.DATAFOUNDRY_KEY){
  if(!key)throw Error('Set DATAFOUNDRY_KEY')
  this.#key=key
 }
 async call(action,payload){
  if(!actions.includes(action))throw Error('Unknown action')
  const r=await fetch('https://datafoundry-tools.parcel-ops.workers.dev/v1/'+action,{method:'POST',headers:{Authorization:'Bearer '+this.#key,'Content-Type':'application/json'},body:JSON.stringify(payload),redirect:'error',signal:AbortSignal.timeout(90000)})
  if(!r.ok)throw Error('DataFoundry HTTP '+r.status)
  return r.headers.get('content-type').includes('application/json')?r.json():new Uint8Array(await r.arrayBuffer())
 }
}
const actions=["calibrate","compare","audit","rates","late"]
