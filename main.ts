import{readFileSync}from"node:fs";
let q=readFileSync(process.argv[2],"utf8").replace(/[a-z]/gi,c=>c<"a"?c.toLowerCase():c.toUpperCase());
process.stdout.write(q.endsWith("\n")?q:q+"\n");
