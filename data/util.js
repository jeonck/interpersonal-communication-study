window.WG={chapters:[],add:function(c){
var p=function(s){var a=String(s).split('|');if(a.length!==2)throw new Error('bad pair: '+s);return a};
c.hook=p(c.hook);c.prompt=p(c.prompt);
c.feat=c.feat.map(p);c.proc=c.proc.map(p);
if(c.edit){var e=c.edit.split('|');if(e.length!==5)throw new Error('bad edit '+c.id);c.edit=e}
c.terms=c.terms.map(function(t){var a=t.split('|');if(a.length!==4)throw new Error('bad term '+t);return a});
c.mn=c.mn.map(function(t){var a=t.split('|');if(a.length!==4)throw new Error('bad mn '+t);return a});
c.quiz=c.quiz.map(function(q){return {q:p(q[0]),o:q[1].map(p),a:q[2],w:p(q[3])}});
this.chapters.push(c);
}};
