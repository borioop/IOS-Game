// The form "Data safety" in the shape Google reads: one row for each answer.
//   node android/safety.mjs                                  shows the table
// The answers follow what the kits of Google inside the game do with data:
//   https://developers.google.com/admob/android/privacy/play-data-disclosure
//   https://developer.android.com/games/pgs/data-collection
// The game itself keeps the career on the phone and has no server.
import {pathToFileURL} from 'node:url'
const ads=['PSL_ADVERTISING','PSL_ANALYTICS','PSL_FRAUD_PREVENTION_SECURITY'],play=['PSL_APP_FUNCTIONALITY']
// group, kind of data, reasons to collect, reasons to share, is it needed
export const kinds=[
  ['PSL_DATA_TYPES_LOCATION','PSL_APPROX_LOCATION',ads,ads,true],
  ['PSL_DATA_TYPES_PERSONAL','PSL_USER_ACCOUNT',play,[],false],
  ['PSL_DATA_TYPES_APP_ACTIVITY','PSL_USER_INTERACTION',ads,ads,true],
  ['PSL_DATA_TYPES_APP_ACTIVITY','PSL_OTHER_APP_ACTIVITY',play,[],false],
  ['PSL_DATA_TYPES_APP_PERFORMANCE','PSL_CRASH_LOGS',ads,ads,true],
  ['PSL_DATA_TYPES_APP_PERFORMANCE','PSL_PERFORMANCE_DIAGNOSTICS',ads,ads,true],
  ['PSL_DATA_TYPES_IDENTIFIERS','PSL_DEVICE_ID',ads,ads,true]
]
export function rows(){
  const out=[['PSL_DATA_COLLECTION_COLLECTS_PERSONAL_DATA','','TRUE'],['PSL_DATA_COLLECTION_ENCRYPTED_IN_TRANSIT','','TRUE'],
    ['PSL_SUPPORTED_ACCOUNT_CREATION_METHODS','PSL_ACM_NONE','TRUE'],['PSL_HAS_OUTSIDE_APP_ACCOUNTS','','FALSE'],
    ['PSL_SUPPORT_DATA_DELETION_BY_USER','DATA_DELETION_NO','TRUE']]
  for(const [group,kind] of kinds)out.push([group,kind,'TRUE'])
  for(const [,kind,collect,share,must] of kinds){
    const q='PSL_DATA_USAGE_RESPONSES:'+kind+':'
    out.push([q+'PSL_DATA_USAGE_COLLECTION_AND_SHARING','PSL_DATA_USAGE_ONLY_COLLECTED','TRUE'])
    if(share.length)out.push([q+'PSL_DATA_USAGE_COLLECTION_AND_SHARING','PSL_DATA_USAGE_ONLY_SHARED','TRUE'])
    out.push([q+'PSL_DATA_USAGE_EPHEMERAL','','FALSE'],[q+'DATA_USAGE_USER_CONTROL','PSL_DATA_USAGE_USER_CONTROL_'+(must?'REQUIRED':'OPTIONAL'),'TRUE'])
    for(const x of collect)out.push([q+'DATA_USAGE_COLLECTION_PURPOSE',x,'TRUE'])
    for(const x of share)out.push([q+'DATA_USAGE_SHARING_PURPOSE',x,'TRUE'])
  }
  return out
}
export const csv=()=>[['Question ID (machine readable)','Response ID (machine readable)','Response value','Answer requirement','Human-friendly question label'],...rows().map(r=>[...r,'',''])].map(r=>r.join(',')).join('\n')+'\n'
export const declare=(ask,api)=>ask(api+'/dataSafety','POST',{safetyLabels:csv()})
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)process.stdout.write(csv())
