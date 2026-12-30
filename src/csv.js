export function parseCSV(input){
 const text=String(input).replace(/^\uFEFF/,"");const rows=[];let row=[],field="",quoted=false;
 for(let i=0;i<text.length;i++){const ch=text[i];
  if(quoted){if(ch==='"'&&text[i+1]==='"'){field+='"';i++;}else if(ch==='"')quoted=false;else field+=ch;}
  else if(ch==='"'&&field==="")quoted=true;
  else if(ch===","){row.push(field);field="";}
  else if(ch==="\n"||ch==="\r"){if(ch==="\r"&&text[i+1]==="\n")i++;row.push(field);rows.push(row);row=[];field="";}
  else field+=ch;
 }
 if(quoted)throw new Error("CSV contains an unclosed quoted field.");
 if(field!==""||row.length){row.push(field);rows.push(row);}
 return rows.filter(r=>!(r.length===1&&r[0]===""));
}
export function stringifyCSV(rows){return rows.map(row=>row.map(value=>{const s=String(value??"");return /[",\r\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s;}).join(",")).join("\r\n");}
export function removeEmptyRows(rows){return rows.filter(row=>row.some(cell=>String(cell??"").trim()!==""));}
export function findDuplicateRows(rows,columnIndex){const seen=new Set(),duplicates=[];rows.slice(1).forEach((row,i)=>{const value=String(row[columnIndex]??"").trim();if(!value)return;if(seen.has(value))duplicates.push(i+2);else seen.add(value);});return duplicates;}
export function normalizePhone(value){const raw=String(value??"").trim();if(!raw)return raw;const plus=raw.startsWith("+");const digits=raw.replace(/\D/g,"");return digits?(plus?"+":"")+digits:raw;}
export function normalizePhoneColumn(rows,columnIndex){return rows.map((row,index)=>row.map((cell,col)=>index>0&&col===columnIndex?normalizePhone(cell):cell));}
