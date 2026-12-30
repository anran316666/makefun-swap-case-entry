import{readFileSync}from"node:fs";
let s=readFileSync(process.argv[2],"utf8").replace(/[a-z]/gi,c=>c<"a"?c.toLowerCase():c.toUpperCase());
process.stdout.write(s.endsWith("\n")?s:s+"\n");
