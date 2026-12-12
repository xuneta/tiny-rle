import{readdirSync as R,readFileSync as F,writeFileSync as W,mkdirSync as M}from'fs'
let i=process.env.MAKEFUN_INPUT_DIR||'/input',o=process.env.MAKEFUN_OUTPUT_DIR||'/output',f=R(i)[0]
let s=F(i+'/'+f,'utf8').trim().split('\n').slice(1)
M(o,{recursive:true})
W(o+'/'+f.replace(/\.in$/,'.out'),s.map(x=>x.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n'))
