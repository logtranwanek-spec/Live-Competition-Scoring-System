const reply=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'private, no-store'}})
export async function onRequest({request,env}){
 if(request.method!=='POST')return reply({error:'Chỉ nhận POST.'},405)
 if(request.headers.get('Origin')!==new URL(request.url).origin||request.headers.get('Content-Type')!=='application/json')return reply({error:'Yêu cầu không hợp lệ.'},403)
 const url=(env.GAS_URL||'').trim(),bridge=(env.BRIDGE_KEY||'').trim()
 if(!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url)||!bridge)return reply({error:'Kiểm tra GAS_URL và BRIDGE_KEY trong Production, rồi deploy lại.'},503)
 try{
  const body=await request.text()
  if(body.length>420000)return reply({error:'Tệp quá lớn.'},413)
  const a=JSON.parse(body)
  if(!['admin','fan','screen','judge'].includes(a.role)||typeof a.op!=='string')return reply({error:'Sai yêu cầu.'},400)
  const r=await fetch(url,{method:'POST',redirect:'follow',headers:{'Content-Type':'application/json'},body:JSON.stringify({...a,bridge})})
  if(!r.ok||!r.headers.get('content-type')?.includes('application/json'))return reply({error:'Google chưa trả JSON. Kiểm tra URL /exec, bản triển khai V5 và quyền Anyone.'},502)
  const x=await r.json()
  return reply(x,x.error?400:200)
 }catch{return reply({error:'Không kết nối được Apps Script. Kiểm tra mạng và bản triển khai.'},502)}
}
