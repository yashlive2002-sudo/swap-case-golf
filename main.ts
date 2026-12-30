f=require("fs");[n]=f.readdirSync("/input")
f.writeFileSync("/output/"+n.slice(0,-2)+"out",f.readFileSync("/input/"+n).map(c=>(c|32)-97>>>0<26?c^32:c))
