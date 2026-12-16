const fs=require('fs');
const src=fs.readFileSync(__dirname+'/../apps-script/orkestrator-kawal-tanah.gs','utf8')+'\n'+fs.readFileSync(__dirname+'/../apps-script/laporan.gs','utf8')+(process.env.TAMBAH?'\n'+process.env.TAMBAH.split(',').map(f=>fs.readFileSync(f,'utf8')).join('\n'):'');
const log=[];const mails=[];
// ---- Utilities ----
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MONL=['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAY=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
function fmt(d,tz,p){const x=new Date(d.getTime()+7*3600e3);const pad=n=>('0'+n).slice(-2);
 const tok={yyyy:x.getUTCFullYear(),MMMM:MONL[x.getUTCMonth()],MMM:MON[x.getUTCMonth()],MM:pad(x.getUTCMonth()+1),dd:pad(x.getUTCDate()),HH:pad(x.getUTCHours()),mm:pad(x.getUTCMinutes()),ss:pad(x.getUTCSeconds()),EEE:DAY[x.getUTCDay()],u:(x.getUTCDay()||7)};
 return p.split(/('[^']*')/).map(seg=>seg[0]==="'"?seg.slice(1,-1):seg.replace(/yyyy|MMMM|MMM|MM|dd|HH|mm|ss|EEE|u/g,t=>tok[t])).join('');}
const Utilities={formatDate:fmt,base64Decode:x=>'BYTES:'+x,base64Encode:x=>Buffer.from('%PDF-1.4 tiruan').toString('base64'),newBlob:(d,mime,name)=>({data:d,mime,name,getAs(){return {html:d,name,setName(n){this.name=n;return this}}}})};
// ---- Sheets ----
function Sheet(name){this.name=name;this.data=[];}
Sheet.prototype={getName(){return this.name},setName(n){this.name=n;return this},
 _ensure(r,c){while(this.data.length<r)this.data.push([]);this.data.forEach(row=>{while(row.length<c)row.push('')})},
 getRange(a,b,nr,nc){if(typeof a==='string'){if(a==='D1')return this.getRange(1,4,1,1);if(a==='A2:B30')return this.getRange(2,1,29,2);}return new Range(this,a,b,nr||1,nc||1)},
 getLastRow(){return this.data.length},getLastColumn(){return Math.max(0,...this.data.map(r=>r.length))},
 getDataRange(){return this.getRange(1,1,this.getLastRow(),this.getLastColumn())},
 appendRow(v){this.data.push(v.slice())},deleteRow(r){this.data.splice(r-1,1)},setFrozenRows(){},setFrozenColumns(){},setColumnWidth(){}};
function Range(sh,r,c,nr,nc){Object.assign(this,{sh,r,c,nr,nc})}
const chain=['setFontWeight','setBackground','setFontColor','setWrap','setDataValidation','setNumberFormat'];
Range.prototype={getValues(){this.sh._ensure(this.r+this.nr-1,this.c+this.nc-1);return this.sh.data.slice(this.r-1,this.r-1+this.nr).map(row=>row.slice(this.c-1,this.c-1+this.nc))},
 getValue(){return this.getValues()[0][0]},setValue(v){this.sh._ensure(this.r,this.c);this.sh.data[this.r-1][this.c-1]=v;return this},
 setFormula(v){return this.setValue(v)},getFormula(){const v=this.getValue();return typeof v==='string'&&v[0]==='='?v:''},
 setValues(v){v.forEach((row,i)=>row.forEach((x,j)=>{this.sh._ensure(this.r+i,this.c+j);this.sh.data[this.r-1+i][this.c-1+j]=x}));return this},
 getRow(){return this.r},getColumn(){return this.c},getNumRows(){return this.nr},getSheet(){return this.sh}};
chain.forEach(m=>Range.prototype[m]=function(){return this});
const sheets={};let ssObj;
function SS(id){this.id=id;this.list=[new Sheet('Sheet1')]}
SS.prototype={addEditor(){},getId(){return this.id},getUrl(){return 'https://sheet/'+this.id},getSheets(){return this.list},setSpreadsheetTimeZone(){},
 insertSheet(n){const s=new Sheet(n);this.list.push(s);return s},getSheetByName(n){return this.list.find(s=>s.name===n)}};
const SpreadsheetApp={create(){ssObj=new SS('SHEETID000000000000000000000');files[ssObj.id]={moveTo(){}};return ssObj},openById(){return ssObj},
 newDataValidation(){const o={requireCheckbox(){return o},requireValueInList(){return o},build(){return {}}};return o}};
// ---- Drive ----
let idc=0;const files={};
function nid(){return 'ID'+String(++idc).padStart(28,'0')}
function File(name,mime,parent,content){this.id=nid();this.name=name;this.mime=mime||'doc';this.parent=parent;this.trashed=false;this.content=content;files[this.id]=this}
File.prototype={getBlob2(){},setDescription(d){this.desc=d;return this},getDescription(){return this.desc||null},setName(n){this.name=n;return this},getId(){return this.id},getName(){return this.name},getUrl(){return 'https://drive/'+this.id},getMimeType(){return this.mime},
 moveTo(f){this.parent=f;return this},setTrashed(t){this.trashed=t},getBlob(){return {img:this.name,getBytes(){return [1,2]},getContentType(){return 'image/jpeg'}}},getThumbnail(){return this.getBlob()},
 getAs(){const f=this;return {setName(n){return {pdfOf:f.id,name:n}}}},
 makeCopy(n,folder){const c=new File(n,'doc',folder,JSON.parse(JSON.stringify(docs[this.id])));docs[c.id]=c.content;return c},
 setSharing(a,p){this.shared=a+'/'+p},getParents(){const p=this.parent;let d=false;return {next(){return p}}}};
function Folder(name,parent){this.id=nid();this.name=name;this.parent=parent||null;files[this.id]=this}
const it=a=>{let i=0;return {hasNext(){return i<a.length},next(){return a[i++]}}};
Folder.prototype={addEditor(){},getId(){return this.id},getUrl(){return 'https://drive/'+this.id},createFolder(n){return new Folder(n,this)},getName(){return this.name},getParents(){const p=this.parent;return {hasNext(){return !!p},next(){return p}}},
 getFoldersByName(n){return it(Object.values(files).filter(f=>f instanceof Folder&&f.parent===this&&f.name===n))},
 createFile(b){const f=new File(b.name,b.mime||'application/pdf',this);f.pdfOf=b.pdfOf;if(b.html)f.content=b.html;return f},
 _files(){return Object.values(files).filter(f=>f instanceof File&&f.parent===this&&!f.trashed)},
 getFilesByName(n){return it(this._files().filter(f=>f.name===n))},getFiles(){return it(this._files())}};
const DriveApp={createFolder(n){return new Folder(n)},getFileById(id){return files[id]},getFolderById(id){return files[id]},
 Access:{ANYONE_WITH_LINK:'ANYONE'},Permission:{VIEW:'VIEW'}};
// ---- Docs ---- (doc content = array of paragraph texts; tables flattened)
const docs={};
function Para(arr,i){const self={setText(t){arr[i]=t;return self},asParagraph(){return self},getParent(){return self},getElement(){return self},
 appendInlineImage(b){arr[i]+='[IMG '+b.img+']';return {getWidth(){return 4000},getHeight(){return 3000},setWidth(){},setHeight(){}}},
 setItalic(){return self},setFontSize(){return self},_i:i};
 ['setBold','setForegroundColor','setHeading'].forEach(m=>self[m]=()=>self);return self}
function Body(arr){const b={_a:arr,setMarginTop(){return b},setMarginBottom(){return b},setMarginLeft(){return b},setMarginRight(){return b},
 getParagraphs(){if(!arr.length)arr.push('');return [Para(arr,0)]},appendParagraph(t){arr.push(t);return Para(arr,arr.length-1)},appendHorizontalRule(){arr.push('---')},
 appendTable(rows){rows.forEach(r=>arr.push(r.join(' | ')));const t={setBorderColor(){},getNumRows(){return rows.length},getCell(){const c={setWidth(){return c},setBackgroundColor(){return c},editAsText(){const e={setBold(){return e},setFontSize(){return e}};return e}};return c}};return t},
 replaceText(pat,val){if(val==='')throw new Error('Cannot insert an empty text element.');const key=pat.replace(/\\/g,'');for(let i=0;i<arr.length;i++)arr[i]=arr[i].split(key).join(val)},
 findText(pat){const key=pat.replace(/\\/g,'');const i=arr.findIndex(x=>x.includes(key));return i<0?null:{getElement(){return Para(arr,i)}}},
 getChildIndex(p){return p._i},insertParagraph(i,t){if(t==='')throw new Error('Cannot insert an empty text element.');arr.splice(i,0,t);return Para(arr,i)},
 insertImage(i,bl){arr.splice(i,0,'[IMG '+bl.img+']');return {getWidth(){return 4000},getHeight(){return 3000},setWidth(){},setHeight(){}}}};return b}

// ---- Docs baru (laporan.gs): wadah berisi paragraf dan tabel ----
const KOSONG=t=>{if(t==='')throw new Error('Cannot insert an empty text element.')};
const px=o=>{const p=new Proxy(o,{get:(t,k)=>k in t?t[k]:(k==='then'||typeof k==='symbol'?undefined:()=>p)});return p};
function Img(){return px({getWidth(){return 1600},getHeight(){return 1200}})}
function PNode(t){KOSONG(t);const n={type:'p',text:t,img:0};n.el=px({setText(x){KOSONG(x);n.text=x;return n.el},getText(){return n.text},asParagraph(){return n.el},
 appendInlineImage(){n.img++;return Img()},editAsText(){return px({})},removeFromParent(){n.removed=true}});return n}
function Cont(){const c={items:[]};c.api=px({
 appendParagraph(t){const n=PNode(t);c.items.push(n);return n.el},insertParagraph(i,t){const n=PNode(t);c.items.splice(i,0,n);return n.el},
 appendTable(rows){const t={type:'t',cells:rows.map(r=>r.map(x=>{const k=Cont();k.api.appendParagraph(x);return k}))};c.items.push(t);
  t.api=px({getCell(r,col){return t.cells[r][col].api}});return t.api},
 getChild(i){return c.items[i].el},getNumChildren(){return c.items.length},getParagraphs(){if(!c.items.length)c.api.appendParagraph(' ');return c.items.filter(x=>x.type==='p').map(x=>x.el)}});
 c.render=()=>c.items.filter(x=>!x.removed).map(x=>x.type==='p'?(x.img?'[IMG] ':'')+x.text:x.cells.map(r=>r.map(k=>k.render().split('\n').map(s=>s.trim()).filter(Boolean).join(' / ')).join(' | ')).join('\n')).join('\n');
 return c}
const docBaru={};
const DocumentApp={ParagraphHeading:{HEADING1:1,HEADING2:2},ElementType:{TABLE:'TABLE'},Attribute:{FONT_FAMILY:'ff',FONT_SIZE:'fs',FOREGROUND_COLOR:'fc',BOLD:'b',ITALIC:'i'},
 VerticalAlignment:{CENTER:'c'},HorizontalAlignment:{CENTER:'c',RIGHT:'r'},
 create(n){if(!/^Templat/.test(n)){const f=new File(n,'doc',null,[]);const b=Cont(),k=Cont();docBaru[f.id]=()=>b.render();return {getId(){return f.id},getBody(){return b.api},addFooter(){return k.api},saveAndClose(){}}}
 const f=new File(n,'doc',null,[]);docs[f.id]=f.content;return {getId(){return f.id},getBody(){return Body(docs[f.id])},saveAndClose(){}}},
 openById(id){return {getBody(){return Body(docs[id])},saveAndClose(){}}}};
// ---- Calendar ----
const events={};
function Ev(t,s,e,o){this.id='EV'+(++idc);this.t=t;this.s=s;this.e=e;this.o=o;events[this.id]=this}
Ev.prototype={getId(){return this.id},getStartTime(){return this.s},addPopupReminder(){},deleteEvent(){delete events[this.id]},setTime(s){this.s=s}};
const cal={getId(){return 'CAL'},createEvent(t,s,e,o){return new Ev(t,s,e,o)},createAllDayEvent(t,d,o){return new Ev(t,d,d,o)},getEventById(id){return events[id]||null},getEvents(){return []}};
const CalendarApp={createCalendar(){return cal},subscribeToCalendar(){},getCalendarById(id){return id==='CAL'?cal:null},Color:{RED:'r'}};
// ---- Forms ----
const formItems={intake:[],survei:[]};const responses={survei:[]};
function mkItem(form,type,title){const it={type,title,choices:[],getTitle(){return title},asListItem(){return it},getIndex(){return form.items.indexOf(it)},
 setChoiceValues(v){it.choices=v;return it},createChoice(v,p){return {v,p}},setChoices(c){it.choices=c;return it}};
 ['setTitle','setHelpText','setRequired','setGoToPage','setValidation','showOtherOption'].forEach(m=>it[m]=function(x){if(m==='setTitle'){it.title=x}if(m==='setGoToPage')it.goto=x;return it});
 it.getTitle=()=>it.title;form.items.push(it);return it}
function Form(id){this.id=id;this.items=[]}
Form.prototype={getId(){return this.id},setDescription(){return this},setCollectEmail(){return this},setProgressBar(){return this},setAllowResponseEdits(){return this},setDestination(){},
 getPublishedUrl(){return 'https://form/'+this.id},shortenFormUrl(u){return u},getItems(t){return this.items.filter(i=>!t||i.type===t)},
 getResponses(){return responses.survei}};
['ListItem','DateItem','TextItem','PageBreakItem','MultipleChoiceItem','CheckboxItem','ParagraphTextItem'].forEach(k=>Form.prototype['add'+k]=function(){return mkItem(this,k==='ListItem'?'LIST':k,'')});
let fIntake=new Form('FORMINTAKE'),fSurvei;
const FormApp={openByUrl(){return fIntake},create(){fSurvei=new Form('FORMSURVEI');return fSurvei},openById(id){return id==='FORMSURVEI'?fSurvei:fIntake},
 ItemType:{LIST:'LIST'},PageNavigationType:{SUBMIT:'SUBMIT',CONTINUE:'CONTINUE'},DestinationType:{SPREADSHEET:1}};
function resp(obj){return {getItemResponses(){return Object.entries(obj).map(([k,v])=>({getItem(){return {getTitle(){return k}}},getResponse(){return v}}))}}}
// ---- misc ----
const store={};const PropertiesService={getScriptProperties(){return {getProperty(k){return store[k]||null},setProperty(k,v){store[k]=v},setProperties(o){Object.assign(store,o)}}}};
const LockService={getScriptLock(){return {waitLock(){},releaseLock(){}}}};
const triggers=[];const ScriptApp={getProjectTriggers(){return []},deleteTrigger(){},newTrigger(n){const b={forForm(){return b},forSpreadsheet(){return b},onFormSubmit(){return b},onEdit(){return b},onOpen(){return b},timeBased(){return b},everyMinutes(){return b},atHour(){return b},everyDays(){return b},inTimezone(){return b},create(){triggers.push(n)}};return b}};
const cache={};const CacheService={getScriptCache(){return {get(k){return cache[k]||null},put(k,v){cache[k]=v}}}};
const MailApp={sendEmail(to,sub,body,opt){mails.push({to,sub,body,opt})}};
const Logger={log(x){log.push(x)}};
const sesi={aktif:'pemilik@x'};const Session={getActiveUser(){return {getEmail(){return sesi.aktif}}},getEffectiveUser(){return {getEmail(){return 'pemilik@x'}}}};
function teksHtml(h){return String(h);}
function teksHtmlLama(h){return String(h).replace(/<br>/g,'\n').replace(/<\/td>/g,' | ').replace(/<\/(tr|p|li|div|h3)>/g,'\n').replace(/<[^>]+>/g,'').replace(/&#9679;/g,'●').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"')}
function fotoHtml(h){return [...String(h).matchAll(/\bF\d+ [^|\n\/]+/g)].map(x=>x[0].trim())}
module.exports={teksHtml,fotoHtml,laporanHtml:url=>{const f=files[String(url).split('/').pop()];return docBaru[f.pdfOf]?docBaru[f.pdfOf]():''},sesi,cache,File,src,ctx:{Utilities,SpreadsheetApp,DriveApp,DocumentApp,CalendarApp,FormApp,PropertiesService,LockService,ScriptApp,MailApp,Logger,Session,CacheService,console},resp,mails,log,triggers,events,files,docs,responses,get sheet(){return ssObj.getSheetByName('Kasus')},get fSurvei(){return fSurvei}};
