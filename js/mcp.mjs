#!/usr/bin/env node
import readline from 'node:readline'
import {readFileSync} from 'node:fs'
import {DataFoundry} from './index.mjs'
const tools=JSON.parse(readFileSync(new URL('./tools.json',import.meta.url)))
const send=o=>process.stdout.write(JSON.stringify(o)+'\n')
for await(const line of readline.createInterface({input:process.stdin})){
 let req
 try{req=JSON.parse(line)}catch{send({jsonrpc:'2.0',id:null,error:{code:-32700,message:'Invalid JSON'}});continue}
 if(!req||req.jsonrpc!=='2.0'||req.id===undefined)continue
 const answer={jsonrpc:'2.0',id:req.id}
 if(req.method==='initialize'){
  const version=req.params?.protocolVersion
  answer.result={protocolVersion:['2025-11-25','2025-06-18','2025-03-26','2024-11-05'].includes(version)?version:'2025-11-25',capabilities:{tools:{}},serverInfo:{name:'datafoundry-tools',version:'0.1.0'}}
 }else if(req.method==='ping')answer.result={}
 else if(req.method==='tools/list')answer.result={tools}
 else if(req.method==='tools/call'){
  const {name,arguments:args}=req.params||{}
  if(!tools.some(t=>t.name===name)||!args||args.format==='xlsx')answer.error={code:-32602,message:'Choose a listed tool and JSON output'}
  else try{
   const response=await new DataFoundry().call(name,args)
   answer.result={content:[{type:'text',text:JSON.stringify(response)}]}
  }catch(e){answer.result={isError:true,content:[{type:'text',text:e.message}]}}
 }else answer.error={code:-32601,message:'Unknown method'}
 send(answer)
}
