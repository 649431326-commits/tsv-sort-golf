f=require('fs');({MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env);n=f.readdirSync(i)[0]
f.writeFileSync(o+'/'+n.slice(0,-2)+'out',(f.readFileSync(i+'/'+n)+'').slice(0,-1).split`\n`.map(r=>[r.split`\t`[1].replace(/\d+/g,m=>m.padStart(99,0)),r]).sort(([a],[b])=>(a>b)-(a<b)).map(x=>x[1]+'\n').join``)
