function zp(i){return i!==null?{comment:i,variations:[]}:{variations:[]}}function Vp(i,e,t,n,s){let r={move:i,variations:s};return e&&(r.suffix=e),t&&(r.nag=t),n!==null&&(r.comment=n),r}function Gp(...i){let[e,...t]=i,n=e;for(let s of t)s!==null&&(n.variations=[s,...s.variations],s.variations=[],n=s);return e}function Hp(i,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){let n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:i,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function Wp(i,e){function t(){this.constructor=i}t.prototype=e.prototype,i.prototype=new t}function xs(i,e,t,n){var s=Error.call(this,i);return Object.setPrototypeOf&&Object.setPrototypeOf(s,xs.prototype),s.expected=e,s.found=t,s.location=n,s.name="SyntaxError",s}Wp(xs,Error);function Nc(i,e,t){return t=t||" ",i.length>e?i:(e-=i.length,t+=t.repeat(e),i+t.slice(0,e))}xs.prototype.format=function(i){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<i.length;n++)if(i[n].source===this.location.source){t=i[n].text.split(/\r\n|\n|\r/g);break}var s=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(s):s,a=this.location.source+":"+r.line+":"+r.column;if(t){var o=this.location.end,l=Nc("",r.line.toString().length," "),c=t[s.line-1],h=s.line===o.line?o.column:c.length+1,d=h-s.column||1;e+=`
 --> `+a+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+Nc("",s.column-1," ")+Nc("",d,"^")}else e+=`
 at `+a}return e};xs.buildMessage=function(i,e){var t={literal:function(c){return'"'+s(c.text)+'"'},class:function(c){var h=c.parts.map(function(d){return Array.isArray(d)?r(d[0])+"-"+r(d[1]):r(d)});return"["+(c.inverted?"^":"")+h.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function s(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function a(c){return t[c.type](c)}function o(c){var h=c.map(a),d,u;if(h.sort(),h.length>0){for(d=1,u=1;d<h.length;d++)h[d-1]!==h[d]&&(h[u]=h[d],u++);h.length=u}switch(h.length){case 1:return h[0];case 2:return h[0]+" or "+h[1];default:return h.slice(0,-1).join(", ")+", or "+h[h.length-1]}}function l(c){return c?'"'+s(c)+'"':"end of input"}return"Expected "+o(i)+" but "+l(e)+" found."};function Xp(i,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,s={pgn:gs},r=gs,a="[",o='"',l="]",c=".",h="O-O-O",d="O-O",u="0-0-0",f="0-0",m="$",v="{",p="}",g=";",y="(",E=")",M="1-0",A="0-1",x="1/2-1/2",_="*",b=/^[a-zA-Z]/,P=/^[^"]/,C=/^[0-9]/,D=/^[.]/,I=/^[a-zA-Z1-8\-=]/,W=/^[+#]/,L=/^[!?]/,X=/^[^}]/,Y=/^[^\r\n]/,q=/^[ \t\r\n]/,ce=en("tag pair"),V=it("[",!1),J=it('"',!1),oe=it("]",!1),Me=en("tag name"),Ue=Ot([["a","z"],["A","Z"]],!1,!1),Q=en("tag value"),de=Ot(['"'],!0,!1),we=en("move number"),Ae=Ot([["0","9"]],!1,!1),_e=it(".",!1),Fe=Ot(["."],!1,!1),gt=en("standard algebraic notation"),ke=it("O-O-O",!1),lt=it("O-O",!1),ht=it("0-0-0",!1),Ye=it("0-0",!1),Rt=Ot([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),wt=Ot(["+","#"],!1,!1),Ze=en("suffix annotation"),pt=Ot(["!","?"],!1,!1),ln=en("NAG"),B=it("$",!1),le=en("brace comment"),Re=it("{",!1),Ve=Ot(["}"],!0,!1),k=it("}",!1),rt=en("rest of line comment"),nt=it(";",!1),et=Ot(["\r",`
`],!0,!1),be=en("variation"),It=it("(",!1),Oe=it(")",!1),We=en("game termination marker"),R=it("1-0",!1),S=it("0-1",!1),$=it("1/2-1/2",!1),ue=it("*",!1),ae=en("whitespace"),me=Ot([" ","	","\r",`
`],!1,!1),ye=function(T,F){return Hp(T,F)},ne=function(T){return Object.fromEntries(T)},ie=function(T,F){return[T,F]},ve=function(T,F){return{root:T,marker:F}},N=function(T,F){return Gp(zp(T),...F.flat())},re=function(T,F,z,ee,se){return Vp(T,F,z,ee,se)},te=function(T){return T},xe=function(T){return T.replace(/[\r\n]+/g," ")},fe=function(T){return T.trim()},ge=function(T){return T},Le=function(T,F){return{result:T,comment:F}},H=e.peg$currPos|0,he=[{line:1,column:1}],Ce=H,Xe=e.peg$maxFailExpected||[],Z=e.peg$silentFails|0,ct;if(e.startRule){if(!(e.startRule in s))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');r=s[e.startRule]}function it(T,F){return{type:"literal",text:T,ignoreCase:F}}function Ot(T,F,z){return{type:"class",parts:T,inverted:F,ignoreCase:z}}function Oa(){return{type:"end"}}function en(T){return{type:"other",description:T}}function Ba(T){var F=he[T],z;if(F)return F;if(T>=he.length)z=he.length-1;else for(z=T;!he[--z];);for(F=he[z],F={line:F.line,column:F.column};z<T;)i.charCodeAt(z)===10?(F.line++,F.column=1):F.column++,z++;return he[T]=F,F}function _r(T,F,z){var ee=Ba(T),se=Ba(F),pe={source:n,start:{offset:T,line:ee.line,column:ee.column},end:{offset:F,line:se.line,column:se.column}};return pe}function Ne(T){H<Ce||(H>Ce&&(Ce=H,Xe=[]),Xe.push(T))}function ti(T,F,z){return new xs(xs.buildMessage(T,F),T,F,z)}function gs(){var T,F,z;return T=H,F=za(),z=Ga(),T=ye(F,z),T}function za(){var T,F,z;for(T=H,F=[],z=vr();z!==t;)F.push(z),z=vr();return z=G(),T=ne(F),T}function vr(){var T,F,z,ee,se,pe,Be;return Z++,T=H,G(),i.charCodeAt(H)===91?(F=a,H++):(F=t,Z===0&&Ne(V)),F!==t?(G(),z=_s(),z!==t?(G(),i.charCodeAt(H)===34?(ee=o,H++):(ee=t,Z===0&&Ne(J)),ee!==t?(se=Va(),i.charCodeAt(H)===34?(pe=o,H++):(pe=t,Z===0&&Ne(J)),pe!==t?(G(),i.charCodeAt(H)===93?(Be=l,H++):(Be=t,Z===0&&Ne(oe)),Be!==t?T=ie(z,se):(H=T,T=t)):(H=T,T=t)):(H=T,T=t)):(H=T,T=t)):(H=T,T=t),Z--,T===t&&Z===0&&Ne(ce),T}function _s(){var T,F,z;if(Z++,T=H,F=[],z=i.charAt(H),b.test(z)?H++:(z=t,Z===0&&Ne(Ue)),z!==t)for(;z!==t;)F.push(z),z=i.charAt(H),b.test(z)?H++:(z=t,Z===0&&Ne(Ue));else F=t;return F!==t?T=i.substring(T,H):T=F,Z--,T===t&&(F=t,Z===0&&Ne(Me)),T}function Va(){var T,F,z;for(Z++,T=H,F=[],z=i.charAt(H),P.test(z)?H++:(z=t,Z===0&&Ne(de));z!==t;)F.push(z),z=i.charAt(H),P.test(z)?H++:(z=t,Z===0&&Ne(de));return T=i.substring(T,H),Z--,F=t,Z===0&&Ne(Q),T}function Ga(){var T,F,z;return T=H,F=yi(),G(),z=K(),z===t&&(z=null),G(),T=ve(F,z),T}function yi(){var T,F,z,ee;for(T=H,F=xr(),F===t&&(F=null),z=[],ee=Ha();ee!==t;)z.push(ee),ee=Ha();return T=N(F,z),T}function Ha(){var T,F,z,ee,se,pe,Be,Je;if(T=H,G(),Wa(),G(),F=Xa(),F!==t){for(z=Dc(),z===t&&(z=null),ee=[],se=qa();se!==t;)ee.push(se),se=qa();for(se=G(),pe=xr(),pe===t&&(pe=null),Be=[],Je=O();Je!==t;)Be.push(Je),Je=O();T=re(F,z,ee,pe,Be)}else H=T,T=t;return T}function Wa(){var T,F,z,ee,se,pe;for(Z++,T=H,F=[],z=i.charAt(H),C.test(z)?H++:(z=t,Z===0&&Ne(Ae));z!==t;)F.push(z),z=i.charAt(H),C.test(z)?H++:(z=t,Z===0&&Ne(Ae));if(i.charCodeAt(H)===46?(z=c,H++):(z=t,Z===0&&Ne(_e)),z!==t){for(ee=G(),se=[],pe=i.charAt(H),D.test(pe)?H++:(pe=t,Z===0&&Ne(Fe));pe!==t;)se.push(pe),pe=i.charAt(H),D.test(pe)?H++:(pe=t,Z===0&&Ne(Fe));F=[F,z,ee,se],T=F}else H=T,T=t;return Z--,T===t&&(F=t,Z===0&&Ne(we)),T}function Xa(){var T,F,z,ee,se,pe;if(Z++,T=H,F=H,i.substr(H,5)===h?(z=h,H+=5):(z=t,Z===0&&Ne(ke)),z===t&&(i.substr(H,3)===d?(z=d,H+=3):(z=t,Z===0&&Ne(lt)),z===t&&(i.substr(H,5)===u?(z=u,H+=5):(z=t,Z===0&&Ne(ht)),z===t&&(i.substr(H,3)===f?(z=f,H+=3):(z=t,Z===0&&Ne(Ye)),z===t))))if(z=H,ee=i.charAt(H),b.test(ee)?H++:(ee=t,Z===0&&Ne(Ue)),ee!==t){if(se=[],pe=i.charAt(H),I.test(pe)?H++:(pe=t,Z===0&&Ne(Rt)),pe!==t)for(;pe!==t;)se.push(pe),pe=i.charAt(H),I.test(pe)?H++:(pe=t,Z===0&&Ne(Rt));else se=t;se!==t?(ee=[ee,se],z=ee):(H=z,z=t)}else H=z,z=t;return z!==t?(ee=i.charAt(H),W.test(ee)?H++:(ee=t,Z===0&&Ne(wt)),ee===t&&(ee=null),z=[z,ee],F=z):(H=F,F=t),F!==t?T=i.substring(T,H):T=F,Z--,T===t&&(F=t,Z===0&&Ne(gt)),T}function Dc(){var T,F,z;for(Z++,T=H,F=[],z=i.charAt(H),L.test(z)?H++:(z=t,Z===0&&Ne(pt));z!==t;)F.push(z),F.length>=2?z=t:(z=i.charAt(H),L.test(z)?H++:(z=t,Z===0&&Ne(pt)));return F.length<1?(H=T,T=t):T=F,Z--,T===t&&(F=t,Z===0&&Ne(Ze)),T}function qa(){var T,F,z,ee,se;if(Z++,T=H,G(),i.charCodeAt(H)===36?(F=m,H++):(F=t,Z===0&&Ne(B)),F!==t){if(z=H,ee=[],se=i.charAt(H),C.test(se)?H++:(se=t,Z===0&&Ne(Ae)),se!==t)for(;se!==t;)ee.push(se),se=i.charAt(H),C.test(se)?H++:(se=t,Z===0&&Ne(Ae));else ee=t;ee!==t?z=i.substring(z,H):z=ee,z!==t?T=te(z):(H=T,T=t)}else H=T,T=t;return Z--,T===t&&Z===0&&Ne(ln),T}function xr(){var T;return T=$a(),T===t&&(T=w()),T}function $a(){var T,F,z,ee,se;if(Z++,T=H,i.charCodeAt(H)===123?(F=v,H++):(F=t,Z===0&&Ne(Re)),F!==t){for(z=H,ee=[],se=i.charAt(H),X.test(se)?H++:(se=t,Z===0&&Ne(Ve));se!==t;)ee.push(se),se=i.charAt(H),X.test(se)?H++:(se=t,Z===0&&Ne(Ve));z=i.substring(z,H),i.charCodeAt(H)===125?(ee=p,H++):(ee=t,Z===0&&Ne(k)),ee!==t?T=xe(z):(H=T,T=t)}else H=T,T=t;return Z--,T===t&&(F=t,Z===0&&Ne(le)),T}function w(){var T,F,z,ee,se;if(Z++,T=H,i.charCodeAt(H)===59?(F=g,H++):(F=t,Z===0&&Ne(nt)),F!==t){for(z=H,ee=[],se=i.charAt(H),Y.test(se)?H++:(se=t,Z===0&&Ne(et));se!==t;)ee.push(se),se=i.charAt(H),Y.test(se)?H++:(se=t,Z===0&&Ne(et));z=i.substring(z,H),T=fe(z)}else H=T,T=t;return Z--,T===t&&(F=t,Z===0&&Ne(rt)),T}function O(){var T,F,z,ee;return Z++,T=H,G(),i.charCodeAt(H)===40?(F=y,H++):(F=t,Z===0&&Ne(It)),F!==t?(z=yi(),z!==t?(G(),i.charCodeAt(H)===41?(ee=E,H++):(ee=t,Z===0&&Ne(Oe)),ee!==t?T=ge(z):(H=T,T=t)):(H=T,T=t)):(H=T,T=t),Z--,T===t&&Z===0&&Ne(be),T}function K(){var T,F,z;return Z++,T=H,i.substr(H,3)===M?(F=M,H+=3):(F=t,Z===0&&Ne(R)),F===t&&(i.substr(H,3)===A?(F=A,H+=3):(F=t,Z===0&&Ne(S)),F===t&&(i.substr(H,7)===x?(F=x,H+=7):(F=t,Z===0&&Ne($)),F===t&&(i.charCodeAt(H)===42?(F=_,H++):(F=t,Z===0&&Ne(ue))))),F!==t?(G(),z=xr(),z===t&&(z=null),T=Le(F,z)):(H=T,T=t),Z--,T===t&&(F=t,Z===0&&Ne(We)),T}function G(){var T,F;for(Z++,T=[],F=i.charAt(H),q.test(F)?H++:(F=t,Z===0&&Ne(me));F!==t;)T.push(F),F=i.charAt(H),q.test(F)?H++:(F=t,Z===0&&Ne(me));return Z--,F=t,Z===0&&Ne(ae),T}if(ct=r(),e.peg$library)return{peg$result:ct,peg$currPos:H,peg$FAILED:t,peg$maxFailExpected:Xe,peg$maxFailPos:Ce};if(ct!==t&&H===i.length)return ct;throw ct!==t&&H<i.length&&Ne(Oa()),ti(Xe,Ce<i.length?i.charAt(Ce):null,Ce<i.length?_r(Ce,Ce+1):_r(Ce,Ce))}var Za=0xffffffffffffffffn;function Uc(i,e){return(i<<e|i>>64n-e)&0xffffffffffffffffn}function Ru(i,e){return i*e&Za}function qp(i){return function(){let e=BigInt(i&Za),t=BigInt(i>>64n&Za),n=Ru(Uc(Ru(e,5n),7n),9n);return t^=e,e=(Uc(e,24n)^t^t<<16n)&Za,t=Uc(t,37n),i=t<<64n|e,n}}var Ka=qp(0xa187eb39cdcaed8f31c4b365b102e01en),$p=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>Ka()))),jp=Array.from({length:8},()=>Ka()),Yp=Array.from({length:16},()=>Ka()),kc=Ka(),sn="w",gn="b",Ut="p",Vc="n",Ja="b",yr="r",Ei="q",Bt="k",Fc="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",vs=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){let{color:n,piece:s,from:r,to:a,flags:o,captured:l,promotion:c}=t,h=qt(r),d=qt(a);this.color=n,this.piece=s,this.from=h,this.to=d,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=h+d,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(let u in qe)qe[u]&o&&(this.flags+=Yi[u]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(Yi.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Yi.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Yi.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Yi.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Yi.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Yi.BIG_PAWN)>-1}},Zt=-1,Yi={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var qe={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},Gc={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},Zp={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},Jp={...Gc,...Zp},Ge={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},Oc={b:[16,32,17,15],w:[-16,-32,-17,-15]},Pu={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},Kp=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],Qp=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],em={p:1,n:2,b:4,r:8,q:16,k:32},tm="pnbrqkPNBRQK",Iu=[Vc,Ja,yr,Ei],nm=7,im=6,sm=1,rm=0,Ya={[Bt]:qe.KSIDE_CASTLE,[Ei]:qe.QSIDE_CASTLE},Mi={w:[{square:Ge.a1,flag:qe.QSIDE_CASTLE},{square:Ge.h1,flag:qe.KSIDE_CASTLE}],b:[{square:Ge.a8,flag:qe.QSIDE_CASTLE},{square:Ge.h8,flag:qe.KSIDE_CASTLE}]},am={b:sm,w:im},Bc="--";function Zi(i){return i>>4}function Sr(i){return i&15}function Du(i){return"0123456789".indexOf(i)!==-1}function qt(i){let e=Sr(i),t=Zi(i);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function br(i){return i===sn?gn:sn}function om(i){let e=i.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let s=e[0].split("/");if(s.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let a=0;a<s.length;a++){let o=0,l=!1;for(let c=0;c<s[a].length;c++)if(Du(s[a][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};o+=parseInt(s[a][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(s[a][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};o+=1,l=!1}if(o!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:a,regex:o}of r){if(!o.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${a} king`};if((e[0].match(o)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${a} kings`}}return Array.from(s[0]+s[7]).some(a=>a.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function lm(i,e){let t=i.from,n=i.to,s=i.piece,r=0,a=0,o=0;for(let l=0,c=e.length;l<c;l++){let h=e[l].from,d=e[l].to,u=e[l].piece;s===u&&t!==h&&n===d&&(r++,Zi(t)===Zi(h)&&a++,Sr(t)===Sr(h)&&o++)}return r>0?a>0&&o>0?qt(t):o>0?qt(t).charAt(1):qt(t).charAt(0):""}function wi(i,e,t,n,s,r=void 0,a=qe.NORMAL){let o=Zi(n);if(s===Ut&&(o===nm||o===rm))for(let l=0;l<Iu.length;l++){let c=Iu[l];i.push({color:e,from:t,to:n,piece:s,captured:r,promotion:c,flags:a|qe.PROMOTION})}else i.push({color:e,from:t,to:n,piece:s,captured:r,flags:a})}function Lu(i){let e=i.charAt(0);return e>="a"&&e<="h"?i.match(/[a-h]\d.*[a-h]\d/)?void 0:Ut:(e=e.toLowerCase(),e==="o"?Bt:e)}function zc(i){return i.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var Pn=class{_board=new Array(128);_turn=sn;_header={};_kings={w:Zt,b:Zt};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=Fc,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:Zt,b:Zt},this._turn=sn,this._castling={w:0,b:0},this._epSquare=Zt,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...Jp},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let s=e.split(/\s+/);if(s.length>=2&&s.length<6){let o=["-","-","0","1"];e=s.concat(o.slice(-(6-s.length))).join(" ")}if(s=e.split(/\s+/),!t){let{ok:o,error:l}=om(e);if(!o)throw new Error(l)}let r=s[0],a=0;this.clear({preserveHeaders:n});for(let o=0;o<r.length;o++){let l=r.charAt(o);if(l==="/")a+=8;else if(Du(l))a+=parseInt(l,10);else{let c=l<"a"?sn:gn;this._put({type:l.toLowerCase(),color:c},qt(a)),a++}}this._turn=s[1],s[2].indexOf("K")>-1&&(this._castling.w|=qe.KSIDE_CASTLE),s[2].indexOf("Q")>-1&&(this._castling.w|=qe.QSIDE_CASTLE),s[2].indexOf("k")>-1&&(this._castling.b|=qe.KSIDE_CASTLE),s[2].indexOf("q")>-1&&(this._castling.b|=qe.QSIDE_CASTLE),this._epSquare=s[3]==="-"?Zt:Ge[s[3]],this._halfMoves=parseInt(s[4],10),this._moveNumber=parseInt(s[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let a=Ge.a8;a<=Ge.h1;a++){if(this._board[a]){t>0&&(n+=t,t=0);let{color:o,type:l}=this._board[a];n+=o===sn?l.toUpperCase():l.toLowerCase()}else t++;a+1&136&&(t>0&&(n+=t),a!==Ge.h1&&(n+="/"),t=0,a+=8)}let s="";this._castling[sn]&qe.KSIDE_CASTLE&&(s+="K"),this._castling[sn]&qe.QSIDE_CASTLE&&(s+="Q"),this._castling[gn]&qe.KSIDE_CASTLE&&(s+="k"),this._castling[gn]&qe.QSIDE_CASTLE&&(s+="q"),s=s||"-";let r="-";if(this._epSquare!==Zt)if(e)r=qt(this._epSquare);else{let a=this._epSquare+(this._turn===sn?16:-16),o=[a+1,a-1];for(let l of o){if(l&136)continue;let c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===Ut){this._makeMove({color:c,from:l,to:this._epSquare,piece:Ut,captured:Ut,flags:qe.EP_CAPTURE});let h=!this._isKingAttacked(c);if(this._undoMove(),h){r=qt(this._epSquare);break}}}}return[n,this._turn,s,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;let{color:t,type:n}=this._board[e],s={w:0,b:1}[t],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return $p[s][r][e]}_epKey(){return this._epSquare===Zt?0n:jp[this._epSquare&7]}_castlingKey(){let e=this._castling.w>>5|this._castling.b>>3;return Yp[e]}_computeHash(){let e=0n;for(let t=Ge.a8;t<=Ge.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=kc),e}_updateSetup(e){this._history.length>0||(e!==Fc?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(Fc)}get(e){return this._board[Ge[e]]}findPiece(e){let t=[];for(let n=Ge.a8;n<=Ge.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(qt(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(tm.indexOf(e.toLowerCase())===-1||!(n in Ge))return!1;let s=Ge[n];if(e==Bt&&!(this._kings[t]==Zt||this._kings[t]==s))return!1;let r=this._board[s];return r&&r.type===Bt&&(this._kings[r.color]=Zt),this._set(s,{type:e,color:t}),e===Bt&&(this._kings[t]=s),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){let t=this.get(e);return this._clear(Ge[e]),t&&t.type===Bt&&(this._kings[t.color]=Zt),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();let e=this._board[Ge.e1]?.type===Bt&&this._board[Ge.e1]?.color===sn,t=this._board[Ge.e8]?.type===Bt&&this._board[Ge.e8]?.color===gn;(!e||this._board[Ge.a1]?.type!==yr||this._board[Ge.a1]?.color!==sn)&&(this._castling.w&=-65),(!e||this._board[Ge.h1]?.type!==yr||this._board[Ge.h1]?.color!==sn)&&(this._castling.w&=-33),(!t||this._board[Ge.a8]?.type!==yr||this._board[Ge.a8]?.color!==gn)&&(this._castling.b&=-65),(!t||this._board[Ge.h8]?.type!==yr||this._board[Ge.h8]?.color!==gn)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===Zt)return;let e=this._epSquare+(this._turn===sn?-16:16),t=this._epSquare+(this._turn===sn?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==br(this._turn)||this._board[t]?.type!==Ut){this._hash^=this._epKey(),this._epSquare=Zt;return}let s=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===Ut;n.some(s)||(this._hash^=this._epKey(),this._epSquare=Zt)}_attacked(e,t,n){let s=[];for(let r=Ge.a8;r<=Ge.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==e)continue;let a=this._board[r],o=r-t;if(o===0)continue;let l=o+119;if(Kp[l]&em[a.type]){if(a.type===Ut){if(o>0&&a.color===sn||o<=0&&a.color===gn)if(n)s.push(qt(r));else return!0;continue}if(a.type==="n"||a.type==="k")if(n){s.push(qt(r));continue}else return!0;let c=Qp[l],h=r+c,d=!1;for(;h!==t;){if(this._board[h]!=null){d=!0;break}h+=c}if(!d)if(n){s.push(qt(r));continue}else return!0}}return n?s:!1}attackers(e,t){return t?this._attacked(t,Ge[e],!0):this._attacked(this._turn,Ge[e],!0)}_isKingAttacked(e){let t=this._kings[e];return t===-1?!1:this._attacked(br(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,Ge[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let e={b:0,n:0,r:0,q:0,k:0,p:0},t=[],n=0,s=0;for(let r=Ge.a8;r<=Ge.h1;r++){if(s=(s+1)%2,r&136){r+=7;continue}let a=this._board[r];a&&(e[a.type]=a.type in e?e[a.type]+1:1,a.type===Ja&&t.push(s),n++)}if(n===2)return!0;if(n===3&&(e[Ja]===1||e[Vc]===1))return!0;if(n===e[Ja]+2){let r=0,a=t.length;for(let o=0;o<a;o++)r+=t[o];if(r===0||r===a)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){let s=this._moves({square:t,piece:n});return e?s.map(r=>new vs(this,r)):s.map(r=>this._moveToSan(r,s))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){let s=n?n.toLowerCase():void 0,r=t?.toLowerCase(),a=[],o=this._turn,l=br(o),c=Ge.a8,h=Ge.h1,d=!1;if(s)if(s in Ge)c=h=Ge[s],d=!0;else return[];for(let f=c;f<=h;f++){if(f&136){f+=7;continue}if(!this._board[f]||this._board[f].color===l)continue;let{type:m}=this._board[f],v;if(m===Ut){if(r&&r!==m)continue;v=f+Oc[o][0],this._board[v]||(wi(a,o,f,v,Ut),v=f+Oc[o][1],am[o]===Zi(f)&&!this._board[v]&&wi(a,o,f,v,Ut,void 0,qe.BIG_PAWN));for(let p=2;p<4;p++)v=f+Oc[o][p],!(v&136)&&(this._board[v]?.color===l?wi(a,o,f,v,Ut,this._board[v].type,qe.CAPTURE):v===this._epSquare&&wi(a,o,f,v,Ut,Ut,qe.EP_CAPTURE))}else{if(r&&r!==m)continue;for(let p=0,g=Pu[m].length;p<g;p++){let y=Pu[m][p];for(v=f;v+=y,!(v&136);){if(!this._board[v])wi(a,o,f,v,m);else{if(this._board[v].color===o)break;wi(a,o,f,v,m,this._board[v].type,qe.CAPTURE);break}if(m===Vc||m===Bt)break}}}}if((r===void 0||r===Bt)&&(!d||h===this._kings[o])){if(this._castling[o]&qe.KSIDE_CASTLE){let f=this._kings[o],m=f+2;!this._board[f+1]&&!this._board[m]&&!this._attacked(l,this._kings[o])&&!this._attacked(l,f+1)&&!this._attacked(l,m)&&wi(a,o,this._kings[o],m,Bt,void 0,qe.KSIDE_CASTLE)}if(this._castling[o]&qe.QSIDE_CASTLE){let f=this._kings[o],m=f-2;!this._board[f-1]&&!this._board[f-2]&&!this._board[f-3]&&!this._attacked(l,this._kings[o])&&!this._attacked(l,f-1)&&!this._attacked(l,m)&&wi(a,o,this._kings[o],m,Bt,void 0,qe.QSIDE_CASTLE)}}if(!e||this._kings[o]===-1)return a;let u=[];for(let f=0,m=a.length;f<m;f++)this._makeMove(a[f]),this._isKingAttacked(o)||u.push(a[f]),this._undoMove();return u}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(Bc,t);else if(typeof e=="object"){let r=this._moves();for(let a=0,o=r.length;a<o;a++)if(e.from===qt(r[a].from)&&e.to===qt(r[a].to)&&(!("promotion"in r[a])||e.promotion===r[a].promotion)){n=r[a];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&qe.NULL_MOVE)throw new Error("Null move not allowed when in check");let s=new vs(this,n);return this._makeMove(n),this._incPositionCount(),s}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){let t=this._turn,n=br(t);if(this._push(e),e.flags&qe.NULL_MOVE){t===gn&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=Zt;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&qe.EP_CAPTURE&&(this._turn===gn?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===Bt){if(this._kings[t]=e.to,e.flags&qe.KSIDE_CASTLE){let s=e.to-1,r=e.to+1;this._movePiece(r,s)}else if(e.flags&qe.QSIDE_CASTLE){let s=e.to+1,r=e.to-2;this._movePiece(r,s)}this._castling[t]=0}if(this._castling[t]){for(let s=0,r=Mi[t].length;s<r;s++)if(e.from===Mi[t][s].square&&this._castling[t]&Mi[t][s].flag){this._castling[t]^=Mi[t][s].flag;break}}if(this._castling[n]){for(let s=0,r=Mi[n].length;s<r;s++)if(e.to===Mi[n][s].square&&this._castling[n]&Mi[n][s].flag){this._castling[n]^=Mi[n][s].flag;break}}if(this._hash^=this._castlingKey(),e.flags&qe.BIG_PAWN){let s;t===gn?s=e.to-16:s=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===Ut&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===Ut&&this._board[e.to+1]?.color===n?(this._epSquare=s,this._hash^=this._epKey()):this._epSquare=Zt}else this._epSquare=Zt;e.piece===Ut?this._halfMoves=0:e.flags&(qe.CAPTURE|qe.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===gn&&this._moveNumber++,this._turn=n,this._hash^=kc}undo(){let e=this._hash,t=this._undoMove();if(t){let n=new vs(this,t);return this._decPositionCount(e),n}return null}_undoMove(){let e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=kc;let n=this._turn,s=br(n);if(t.flags&qe.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&qe.EP_CAPTURE){let r;n===gn?r=t.to-16:r=t.to+16,this._set(r,{type:Ut,color:s})}else this._set(t.to,{type:t.captured,color:s});if(t.flags&(qe.KSIDE_CASTLE|qe.QSIDE_CASTLE)){let r,a;t.flags&qe.KSIDE_CASTLE?(r=t.to+1,a=t.to-1):(r=t.to-2,a=t.to+1),this._movePiece(a,r)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){let n=[],s=!1;for(let u in this._header)this._header[u]&&n.push(`[${u} "${this._header[u]}"]`+e),s=!0;s&&this._history.length&&n.push(e);let r=u=>{let f=this._comments[this.fen()];if(typeof f<"u"){let m=u.length>0?" ":"";u=`${u}${m}{${f}}`}return u},a=[];for(;this._history.length>0;)a.push(this._undoMove());let o=[],l="";for(a.length===0&&o.push(r(""));a.length>0;){l=r(l);let u=a.pop();if(!u)break;if(!this._history.length&&u.color==="b"){let f=`${this._moveNumber}. ...`;l=l?`${l} ${f}`:f}else u.color==="w"&&(l.length&&o.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(u,this._moves({legal:!0})),this._makeMove(u)}if(l.length&&o.push(r(l)),o.push(this._header.Result||"*"),t===0)return n.join("")+o.join(" ");let c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},h=function(u,f){for(let m of f.split(" "))if(m){if(u+m.length>t){for(;c();)u--;n.push(e),u=0}n.push(m),u+=m.length,n.push(" "),u++}return c()&&u--,u},d=0;for(let u=0;u<o.length;u++){if(d+o[u].length>t&&o[u].includes("{")){d=h(d,o[u]);continue}d+o[u].length>t&&u!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),d=0):u!==0&&(n.push(" "),d++),n.push(o[u]),d+=o[u].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??Gc[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=Gc[e]||null,!0):!1}getHeaders(){let e={};for(let[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));let s=Xp(e);this.reset();let r=s.headers,a="";for(let c in r)c.toLowerCase()==="fen"&&(a=r[c]),this.header(c,r[c]);if(!t)a&&this.load(a,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let o=s.root;for(;o;){if(o.move){let c=this._moveFromSan(o.move,t);if(c==null)throw new Error(`Invalid move in PGN: ${o.move}`);this._makeMove(c),this._incPositionCount()}o.comment!==void 0&&(this._comments[this.fen()]=o.comment),o=o.variations[0]}let l=s.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let n="";if(e.flags&qe.KSIDE_CASTLE)n="O-O";else if(e.flags&qe.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&qe.NULL_MOVE)return Bc;if(e.piece!==Ut){let s=lm(e,t);n+=e.piece.toUpperCase()+s}e.flags&(qe.CAPTURE|qe.EP_CAPTURE)&&(e.piece===Ut&&(n+=qt(e.from)[0]),n+="x"),n+=qt(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=zc(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==Bc)return{color:this._turn,from:0,to:0,piece:"k",flags:qe.NULL_MOVE};let s=Lu(n),r=this._moves({legal:!0,piece:s});for(let u=0,f=r.length;u<f;u++)if(n===zc(this._moveToSan(r[u],r)))return r[u];if(t)return null;let a,o,l,c,h,d=!1;if(o=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),o?(a=o[1],l=o[2],c=o[3],h=o[4],l.length==1&&(d=!0)):(o=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),o&&(a=o[1],l=o[2],c=o[3],h=o[4],l.length==1&&(d=!0))),s=Lu(n),r=this._moves({legal:!0,piece:a||s}),!c)return null;for(let u=0,f=r.length;u<f;u++)if(l){if((!a||a.toLowerCase()==r[u].piece)&&Ge[l]==r[u].from&&Ge[c]==r[u].to&&(!h||h.toLowerCase()==r[u].promotion))return r[u];if(d){let m=qt(r[u].from);if((!a||a.toLowerCase()==r[u].piece)&&Ge[c]==r[u].to&&(l==m[0]||l==m[1])&&(!h||h.toLowerCase()==r[u].promotion))return r[u]}}else if(n===zc(this._moveToSan(r[u],r)).replace("x",""))return r[u];return null}ascii(){let e=`   +------------------------+
`;for(let t=Ge.a8;t<=Ge.h1;t++){if(Sr(t)===0&&(e+=" "+"87654321"[Zi(t)]+" |"),this._board[t]){let n=this._board[t].type,r=this._board[t].color===sn?n.toUpperCase():n.toLowerCase();e+=" "+r+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){let t=this._moves({legal:!1}),n=0,s=this._turn;for(let r=0,a=t.length;r<a;r++)this._makeMove(t[r]),this._isKingAttacked(s)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let e=[],t=[];for(let n=Ge.a8;n<=Ge.h1;n++)this._board[n]==null?t.push(null):t.push({square:qt(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in Ge){let t=Ge[e];return(Zi(t)+Sr(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){let t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){let s=t.pop();if(!s)break;e?n.push(new vs(this,s)):n.push(this._moveToSan(s,this._moves())),this._makeMove(s)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){let t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){let e=[],t={},n=s=>{s in this._comments&&(t[s]=this._comments[s])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){let s=e.pop();if(!s)break;this._makeMove(s),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{let t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(let s of[Bt,Ei])t[s]!==void 0&&(t[s]?this._castling[e]|=Ya[s]:this._castling[e]&=~Ya[s]);this._updateCastlingRights();let n=this.getCastlingRights(e);return(t[Bt]===void 0||t[Bt]===n[Bt])&&(t[Ei]===void 0||t[Ei]===n[Ei])}getCastlingRights(e){return{[Bt]:(this._castling[e]&Ya[Bt])!==0,[Ei]:(this._castling[e]&Ya[Ei])!==0}}moveNumber(){return this._moveNumber}};var Nu="schach3d.partie.v1",Qa={p:1,n:3,b:3,r:5,q:9,k:0},cm=["q","r","b","n"];function Uu(i){let e={von:i.from,nach:i.to,typ:i.piece,farbe:i.color,san:i.san};if(i.captured){let t=i.flags.includes("e")?i.to[0]+i.from[1]:i.to;e.geschlagen={typ:i.captured,feld:t}}return i.flags.includes("k")&&(e.rochade={turmVon:"h"+i.from[1],turmNach:"f"+i.from[1]}),i.flags.includes("q")&&(e.rochade={turmVon:"a"+i.from[1],turmNach:"d"+i.from[1]}),i.promotion&&(e.umwandlung=i.promotion),e}var Mr=class{#e=new Pn;#n;constructor(e=null){this.#n=e,this.#r()}amZug(){return this.#e.turn()}fen(){return this.#e.fen()}figuren(){let e=[];for(let t of this.#e.board())for(let n of t)n&&e.push({feld:n.square,typ:n.type,farbe:n.color});return e}zielfelder(e){if(this.#t())return[];let t;try{t=this.#e.moves({square:e,verbose:!0})}catch{return[]}let n=new Map;for(let s of t)n.set(s.to,{nach:s.to,schlag:!!s.captured,umwandlung:!!s.promotion});return[...n.values()].sort((s,r)=>s.nach<r.nach?-1:1)}ziehe(e,t,n){let s=this.zielfelder(e).find(a=>a.nach===t);if(!s||s.umwandlung&&!cm.includes(n))return null;let r;try{r=this.#e.move({from:e,to:t,promotion:s.umwandlung?n:void 0})}catch{return null}return this.#s(),Uu(r)}zurueck(){let e=this.#e.undo();return e?(this.#s(),Uu(e)):null}neu(){this.#e=new Pn,this.#s()}geschlagen(){let e={w:[],b:[]};for(let n of this.#e.history({verbose:!0}))n.captured&&e[n.color].push(n.captured);let t=(n,s)=>Qa[s]-Qa[n];return e.w.sort(t),e.b.sort(t),e}vorteil(){let e=0;for(let t of this.figuren())e+=t.farbe==="w"?Qa[t.typ]:-Qa[t.typ];return e}status(){let e=this.#e.isCheck(),t=this.#t(),n=this.#e.turn(),s=null;return e&&(s=this.figuren().find(a=>a.typ==="k"&&a.farbe===n).feld),{schach:e,koenigsfeld:s,ende:t,sieger:t==="matt"?n==="w"?"b":"w":null}}letzterZug(){let e=this.#e.history({verbose:!0}).at(-1);return e?{von:e.from,nach:e.to}:null}zugliste(){return this.#e.history()}zuege(){return this.#e.history({verbose:!0}).map(e=>e.promotion?{von:e.from,nach:e.to,umwandlung:e.promotion}:{von:e.from,nach:e.to})}setzeZuege(e){if(!Array.isArray(e))return!1;let t=new Pn;try{for(let n of e)t.move({from:n.von,to:n.nach,promotion:n.umwandlung??void 0})}catch{return!1}return this.#e=t,this.#s(),!0}#t(){let e=this.#e;return e.isCheckmate()?"matt":e.isStalemate()?"patt":e.isInsufficientMaterial()?"remis-material":e.isThreefoldRepetition()?"remis-wiederholung":e.isDrawByFiftyMoves()?"remis-50":null}#s(){if(this.#n)try{let e=this.#e.history({verbose:!0}).map(t=>({von:t.from,nach:t.to,umwandlung:t.promotion}));this.#n.setItem(Nu,JSON.stringify({v:1,zuege:e}))}catch{}}#r(){if(this.#n)try{let e=this.#n.getItem(Nu);if(!e)return;let t=JSON.parse(e);if(t?.v!==1||!Array.isArray(t.zuege))return;let n=new Pn;for(let s of t.zuege)n.move({from:s.von,to:s.nach,promotion:s.umwandlung});this.#e=n}catch{this.#e=new Pn}}};var ud=0,yh=1,dd=2;var as=1,fd=2,js=3,zi=0,Gt=1,fn=2,Nn=0,Ys=1,Sn=2,Sh=3,Mh=4,pd=5;var os=100,md=101,gd=102,_d=103,vd=104,xd=200,bd=201,yd=202,Sd=203,wh=204,Eh=205,Md=206,wd=207,Ed=208,Td=209,Ad=210,Cd=211,Rd=212,Pd=213,Id=214,To=0,Ao=1,Co=2,Us=3,Ro=4,Po=5,Io=6,Lo=7,Qo=0,Ld=1,Dd=2,qn=0,Kr=1,Qr=2,ea=3,ta=4,na=5,ia=6,ls=7;var Th=300,cs=301,Zs=302,el=303,tl=304,ks=1e3,Gn=1001,Do=1002,Lt=1003,Nd=1004;var sa=1005;var hn=1006,nl=1007;var mi=1008;var pn=1009,Ah=1010,Ch=1011,Js=1012,il=1013,Un=1014,An=1015,Ct=1016,sl=1017,rl=1018,hs=1020,Rh=35902,Ph=35899,Ih=1021,Lh=1022,kn=1023,ci=1026,gi=1027,al=1028,ol=1029,Vi=1030,ll=1031;var cl=1033,ra=33776,aa=33777,oa=33778,la=33779,hl=35840,ul=35841,dl=35842,fl=35843,pl=36196,ml=37492,gl=37496,_l=37488,vl=37489,ca=37490,xl=37491,bl=37808,yl=37809,Sl=37810,Ml=37811,wl=37812,El=37813,Tl=37814,Al=37815,Cl=37816,Rl=37817,Pl=37818,Il=37819,Ll=37820,Dl=37821,Nl=36492,Ul=36494,kl=36495,Fl=36283,Ol=36284,ha=36285,Bl=36286;var Pr=2300,No=2301,wo=2302,uh=2303,dh=2400,fh=2401,ph=2402;var Ud=3200,Dh=3201;var ua=0,zl=1,Fn="",Ft="srgb",Ir="srgb-linear",Lr="linear",dt="srgb";var Eo=7680;var kd=519,Fd=512,Od=513,Bd=514,Nh=515,zd=516,Vd=517,Uh=518,kh=519,Gd=35044,da=35048;var Fh="300 es",Tn=2e3,Fs=2001;function hm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function um(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hd(){let i=Dr("canvas");return i.style.display="block",i}var ku={},Os=null;function Oh(...i){let e="THREE."+i.shift();Os?Os("log",e,...i):console.log(e,...i)}function Wd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=Wd(i);let e="THREE."+i.shift();if(Os)Os("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function He(...i){i=Wd(i);let e="THREE."+i.shift();if(Os)Os("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ts(...i){let e=i.join(" ");e in ku||(ku[e]=!0,ze(...i))}function Xd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var qd={[To]:To,[Co]:Io,[Ro]:Ro,[Us]:Po,[Ao]:Ao,[Io]:Co,[Lo]:Lo,[Po]:Us},Hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hc=Math.PI/180,Uo=180/Math.PI;function fa(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function dm(i,e){return(i%e+e)%e}function Wc(i,e,t){return(1-t)*i+t*e}function $d(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fm(i,e){if(e.constructor===Float32Array)return i;let t=Bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function pm(i,e){if(e.constructor===Float32Array)return i;let t=Bh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var De=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==f||h!==m){let p=l*u+c*f+h*m+d*v;p<0&&(u=-u,f=-f,m=-m,v=-v,p=-p);let g=1-o;if(p<.9995){let y=Math.acos(p),E=Math.sin(y);g=Math.sin(g*y)/E,o=Math.sin(o*y)/E,l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+v*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+v*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-o*f,e[t+2]=c*m+h*f+o*u-l*d,e[t+3]=h*m-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xc.copy(this).projectOnVector(e),this.sub(Xc)}reflect(e){return this.sub(Xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xc=new U,Fu=new At,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],v=s[0],p=s[3],g=s[6],y=s[1],E=s[4],M=s[7],A=s[2],x=s[5],_=s[8];return r[0]=a*v+o*y+l*A,r[3]=a*p+o*E+l*x,r[6]=a*g+o*M+l*_,r[1]=c*v+h*y+d*A,r[4]=c*p+h*E+d*x,r[7]=c*g+h*M+d*_,r[2]=u*v+f*y+m*A,r[5]=u*p+f*E+m*x,r[8]=u*g+f*M+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=t*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=d*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qc.makeScale(e,t)),this}rotate(e){return ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qc.makeRotation(-e)),this}translate(e,t){return ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qc=new $e,Ou=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bu=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mm(){let i={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fn?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ir]:{primaries:e,whitePoint:n,transfer:Lr,toXYZ:Ou,fromXYZ:Bu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Ou,fromXYZ:Bu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var tt=mm();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bs,ko=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bs===void 0&&(bs=Dr("canvas")),bs.width=e.width,bs.height=e.height;let s=bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=bs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gm=0,Bs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=fa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($c(s[a].image)):r.push($c(s[a]))}else r=$c(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function $c(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var _m=0,jc=new U,Qt=class i extends Hn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=hn,a=mi,o=kn,l=pn,c=i.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=fa(),this.name="",this.source=new Bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jc).x}get height(){return this.source.getSize(jc).y}get depth(){return this.source.getSize(jc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ks:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case Do:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ks:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case Do:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Th;Qt.DEFAULT_ANISOTROPY=1;var vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,M=(f+1)/2,A=(g+1)/2,x=(h+u)/4,_=(d+v)/4,b=(m+p)/4;return E>M&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=x/n,r=_/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=x/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-m)*(p-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(d-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fo=class extends Hn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Bs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mt=class extends Fo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nr=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oo=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var st=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,m,v,p)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,m,v,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/ys.setFromMatrixColumn(e,0).length(),r=1/ys.setFromMatrixColumn(e,1).length(),a=1/ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,m=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,m=c*h,v=c*d;t[0]=u+v*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,m=c*h,v=c*d;t[0]=u-v*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,m=o*h,v=o*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,m=o*l,v=o*c;t[0]=l*h,t[4]=v-u*d,t[8]=m*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-v*d}else if(e.order==="XZY"){let u=a*l,f=a*c,m=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=a*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vm,e,xm)}lookAt(e,t,n){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ti.crossVectors(n,_n),Ti.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ti.crossVectors(n,_n)),Ti.normalize(),eo.crossVectors(_n,Ti),s[0]=Ti.x,s[4]=eo.x,s[8]=_n.x,s[1]=Ti.y,s[5]=eo.y,s[9]=_n.y,s[2]=Ti.z,s[6]=eo.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],v=n[6],p=n[10],g=n[14],y=n[3],E=n[7],M=n[11],A=n[15],x=s[0],_=s[4],b=s[8],P=s[12],C=s[1],D=s[5],I=s[9],W=s[13],L=s[2],X=s[6],Y=s[10],q=s[14],ce=s[3],V=s[7],J=s[11],oe=s[15];return r[0]=a*x+o*C+l*L+c*ce,r[4]=a*_+o*D+l*X+c*V,r[8]=a*b+o*I+l*Y+c*J,r[12]=a*P+o*W+l*q+c*oe,r[1]=h*x+d*C+u*L+f*ce,r[5]=h*_+d*D+u*X+f*V,r[9]=h*b+d*I+u*Y+f*J,r[13]=h*P+d*W+u*q+f*oe,r[2]=m*x+v*C+p*L+g*ce,r[6]=m*_+v*D+p*X+g*V,r[10]=m*b+v*I+p*Y+g*J,r[14]=m*P+v*W+p*q+g*oe,r[3]=y*x+E*C+M*L+A*ce,r[7]=y*_+E*D+M*X+A*V,r[11]=y*b+E*I+M*Y+A*J,r[15]=y*P+E*W+M*q+A*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],v=e[7],p=e[11],g=e[15],y=l*f-c*u,E=o*f-c*d,M=o*u-l*d,A=a*f-c*h,x=a*u-l*h,_=a*d-o*h;return t*(v*y-p*E+g*M)-n*(m*y-p*A+g*x)+s*(m*E-v*A+g*_)-r*(m*M-v*x+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],v=e[13],p=e[14],g=e[15],y=t*o-n*a,E=t*l-s*a,M=t*c-r*a,A=n*l-s*o,x=n*c-r*o,_=s*c-r*l,b=h*v-d*m,P=h*p-u*m,C=h*g-f*m,D=d*p-u*v,I=d*g-f*v,W=u*g-f*p,L=y*W-E*I+M*D+A*C-x*P+_*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/L;return e[0]=(o*W-l*I+c*D)*X,e[1]=(s*I-n*W-r*D)*X,e[2]=(v*_-p*x+g*A)*X,e[3]=(u*x-d*_-f*A)*X,e[4]=(l*C-a*W-c*P)*X,e[5]=(t*W-s*C+r*P)*X,e[6]=(p*M-m*_-g*E)*X,e[7]=(h*_-u*M+f*E)*X,e[8]=(a*I-o*C+c*b)*X,e[9]=(n*C-t*I-r*b)*X,e[10]=(m*x-v*M+g*y)*X,e[11]=(d*M-h*x-f*y)*X,e[12]=(o*P-a*D-l*b)*X,e[13]=(t*D-n*P+s*b)*X,e[14]=(v*E-m*A-p*y)*X,e[15]=(h*A-d*E+u*y)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,v=a*h,p=a*d,g=o*d,y=l*c,E=l*h,M=l*d,A=n.x,x=n.y,_=n.z;return s[0]=(1-(v+g))*A,s[1]=(f+M)*A,s[2]=(m-E)*A,s[3]=0,s[4]=(f-M)*x,s[5]=(1-(u+g))*x,s[6]=(p+y)*x,s[7]=0,s[8]=(m+E)*_,s[9]=(p-y)*_,s[10]=(1-(u+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),l=ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),In.copy(this);let c=1/a,h=1/o,d=1/l;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=d,In.elements[9]*=d,In.elements[10]*=d,t.setFromRotationMatrix(In),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Tn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===Tn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Fs)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Tn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===Tn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Fs)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ys=new U,In=new st,vm=new U(0,0,0),xm=new U(1,1,1),Ti=new U,eo=new U,_n=new U,zu=new st,Vu=new At,Wn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return zu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bm=0,Gu=new U,Ss=new At,ii=new st,to=new U,wr=new U,ym=new U,Sm=new At,Hu=new U(1,0,0),Wu=new U(0,1,0),Xu=new U(0,0,1),qu={type:"added"},Mm={type:"removed"},Ms={type:"childadded",child:null},Yc={type:"childremoved",child:null},Vt=class i extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=fa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Wn,n=new At,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new $e}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(Hu,e)}rotateY(e){return this.rotateOnAxis(Wu,e)}rotateZ(e){return this.rotateOnAxis(Xu,e)}translateOnAxis(e,t){return Gu.copy(e).applyQuaternion(this.quaternion),this.position.add(Gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hu,e)}translateY(e){return this.translateOnAxis(Wu,e)}translateZ(e){return this.translateOnAxis(Xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?to.copy(e):to.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(wr,to,this.up):ii.lookAt(to,wr,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(ii),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mm),Yc.child=e,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,e,ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Sm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Vt.DEFAULT_UP=new U(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kt=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},wm={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},no={h:0,s:0,l:0};function Zc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=dm(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Zc(a,r,e+1/3),this.g=Zc(a,r,e),this.b=Zc(a,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=jd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return tt.workingToColorSpace(an.copy(this),e),Math.round(ot(an.r*255,0,255))*65536+Math.round(ot(an.g*255,0,255))*256+Math.round(ot(an.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(an.copy(this),t);let n=an.r,s=an.g,r=an.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Ft){tt.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,s=an.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(no);let n=Wc(Ai.h,no.h,t),s=Wc(Ai.s,no.s,t),r=Wc(Ai.l,no.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Te;Te.NAMES=jd;var Li=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ln=new U,si=new U,Jc=new U,ri=new U,ws=new U,Es=new U,$u=new U,Kc=new U,Qc=new U,eh=new U,th=new vt,nh=new vt,ih=new vt,Ii=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ln.subVectors(e,t),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ln.subVectors(s,t),si.subVectors(n,t),Jc.subVectors(e,t);let a=Ln.dot(Ln),o=Ln.dot(si),l=Ln.dot(Jc),c=si.dot(si),h=si.dot(Jc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return th.setScalar(0),nh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(e,t),nh.fromBufferAttribute(e,n),ih.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(th,r.x),a.addScaledVector(nh,r.y),a.addScaledVector(ih,r.z),a}static isFrontFacing(e,t,n,s){return Ln.subVectors(n,t),si.subVectors(e,t),Ln.cross(si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Ln.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ws.subVectors(s,n),Es.subVectors(r,n),Kc.subVectors(e,n);let l=ws.dot(Kc),c=Es.dot(Kc);if(l<=0&&c<=0)return t.copy(n);Qc.subVectors(e,s);let h=ws.dot(Qc),d=Es.dot(Qc);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ws,a);eh.subVectors(e,r);let f=ws.dot(eh),m=Es.dot(eh);if(m>=0&&f<=m)return t.copy(r);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Es,o);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return $u.subVectors(r,s),o=(d-h)/(d-h+(f-m)),t.copy(s).addScaledVector($u,o);let g=1/(p+v+u);return a=v*g,o=u*g,t.copy(n).addScaledVector(ws,a).addScaledVector(Es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),io.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),io.copy(n.boundingBox)),io.applyMatrix4(e.matrixWorld),this.union(io)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),so.subVectors(this.max,Er),Ts.subVectors(e.a,Er),As.subVectors(e.b,Er),Cs.subVectors(e.c,Er),Ci.subVectors(As,Ts),Ri.subVectors(Cs,As),Ji.subVectors(Ts,Cs);let t=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-Ji.z,Ji.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,Ji.z,0,-Ji.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-Ji.y,Ji.x,0];return!sh(t,Ts,As,Cs,so)||(t=[1,0,0,0,1,0,0,0,1],!sh(t,Ts,As,Cs,so))?!1:(ro.crossVectors(Ci,Ri),t=[ro.x,ro.y,ro.z],sh(t,Ts,As,Cs,so))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new U,new U,new U,new U,new U,new U,new U,new U],Dn=new U,io=new xn,Ts=new U,As=new U,Cs=new U,Ci=new U,Ri=new U,Ji=new U,Er=new U,so=new U,ro=new U,Ki=new U;function sh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ki.fromArray(i,r);let o=s.x*Math.abs(Ki.x)+s.y*Math.abs(Ki.y)+s.z*Math.abs(Ki.z),l=e.dot(Ki),c=t.dot(Ki),h=n.dot(Ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var kt=new U,ao=new De,Em=0,St=class extends Hn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Em++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gd,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=e!==void 0?Bh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ao.fromBufferAttribute(this,t),ao.applyMatrix3(e),this.setXY(t,ao.x,ao.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):pm(e,this.array)}};var Ur=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var kr=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},Tm=new xn,Tr=new U,rh=new U,hi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(rh)),this.expandByPoint(Tr.copy(e.center).sub(rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Am=0,En=new st,ah=new Vt,Rs=new U,vn=new xn,Ar=new xn,$t=new U,Et=class i extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=fa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hm(e)?kr:Ur)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return ah.lookAt(e),ah.updateMatrix(),this.applyMatrix4(ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?($t.addVectors(vn.min,Ar.min),vn.expandByPoint($t),$t.addVectors(vn.max,Ar.max),vn.expandByPoint($t)):(vn.expandByPoint(Ar.min),vn.expandByPoint(Ar.max))}vn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($t));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)$t.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(e,c),$t.add(Rs)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new St(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new U,l[P]=new U;let h=new U,d=new U,u=new U,f=new De,m=new De,v=new De,p=new U,g=new U;function y(P,C,D){c[P]=c[C]=c[D]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,C),v.fromBufferAttribute(r,D),d.sub(h),u.sub(h),m.sub(f),v.sub(f);let I=1/(m.x*v.y-v.x*m.y);isFinite(I)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(I),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-v.x).multiplyScalar(I),o[P].add(p),o[C].add(p),o[D].add(p),l[P].add(g),l[C].add(g),l[D].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let P=0,C=E.length;P<C;++P){let D=E[P],I=D.start,W=D.count;for(let L=I,X=I+W;L<X;L+=3)y(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let M=new U,A=new U,x=new U,_=new U;function b(P){x.fromBufferAttribute(s,P),_.copy(x);let C=o[P];M.copy(C),M.sub(x.multiplyScalar(x.dot(C))).normalize(),A.crossVectors(_,C);let I=A.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,I)}for(let P=0,C=n.count;P<C;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)u[m++]=c[f++]}return new St(u,h,d)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var oh=new U,Cm=new U,Rm=new $e,Jt=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=oh.subVectors(n,t).cross(Cm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rm.getNormalMatrix(e),s=this.coplanarPoint(oh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Pm=0,Xn=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=fa(),this.name="",this.type="Material",this.blending=Ys,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wh,this.blendDst=Eh,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Eo,this.stencilZFail=Eo,this.stencilZPass=Eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Jt().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new De().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var oi=new U,lh=new U,oo=new U,lo=new U,Gs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){lh.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),lo.copy(this.origin).sub(lh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(oo),o=lo.dot(this.direction),l=-lo.dot(oo),c=lo.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(lh).addScaledVector(oo,u),f}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,m=t.x-a.x,v=t.y-a.y,p=t.z-a.z,g=n.x-a.x,y=n.y-a.y,E=n.z-a.z,M=Math.abs(l),A=Math.abs(c),x=Math.abs(h),_,b,P,C,D,I,W,L,X,Y,q,ce;if(M>=A&&M>=x?(P=l,I=d,X=m,ce=g,l>=0?(_=c,b=h,C=u,D=f,W=v,L=p,Y=y,q=E):(_=h,b=c,C=f,D=u,W=p,L=v,Y=E,q=y)):A>=x?(P=c,I=u,X=v,ce=y,c>=0?(_=h,b=l,C=f,D=d,W=p,L=m,Y=E,q=g):(_=l,b=h,C=d,D=f,W=m,L=p,Y=g,q=E)):(P=h,I=f,X=p,ce=E,h>=0?(_=l,b=c,C=d,D=u,W=m,L=v,Y=g,q=y):(_=c,b=l,C=u,D=d,W=v,L=m,Y=y,q=g)),P===0)return null;let V=_/P,J=b/P,oe=1/P,Me=C-V*I,Ue=D-J*I,Q=W-V*X,de=L-J*X,we=Y-V*ce,Ae=q-J*ce,_e=we*de-Ae*Q,Fe=Me*Ae-Ue*we,gt=Q*Ue-de*Me;if(s){if(_e<0||Fe<0||gt<0)return null}else if((_e<0||Fe<0||gt<0)&&(_e>0||Fe>0||gt>0))return null;let ke=_e+Fe+gt;if(ke===0)return null;let lt=oe*(_e*I+Fe*X+gt*ce);return(ke>0?lt<0:lt>0)?null:this.at(lt/ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ju=new st,Qi=new Gs,co=new hi,Yu=new U,ho=new U,uo=new U,fo=new U,ch=new U,po=new U,Zu=new U,mo=new U,Qe=class extends Vt{constructor(e=new Et,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){po.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(ch.fromBufferAttribute(d,e),a?po.addScaledVector(ch,h):po.addScaledVector(ch.sub(t),h))}t.add(po)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(co.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(co,Yu)===null||Qi.origin.distanceToSquared(Yu)>(e.far-e.near)**2))&&(ju.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(ju),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let p=u[m],g=a[p.materialIndex],y=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,A=E;M<A;M+=3){let x=o.getX(M),_=o.getX(M+1),b=o.getX(M+2);s=go(this,g,e,n,c,h,d,x,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){let y=o.getX(p),E=o.getX(p+1),M=o.getX(p+2);s=go(this,a,e,n,c,h,d,y,E,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let p=u[m],g=a[p.materialIndex],y=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=y,A=E;M<A;M+=3){let x=M,_=M+1,b=M+2;s=go(this,g,e,n,c,h,d,x,_,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){let y=p,E=p+1,M=p+2;s=go(this,a,e,n,c,h,d,y,E,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Im(i,e,t,n,s,r,a,o){let l;if(e.side===Gt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===zi,o),l===null)return null;mo.copy(o),mo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(mo);return c<t.near||c>t.far?null:{distance:c,point:mo.clone(),object:i}}function go(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ho),i.getVertexPosition(l,uo),i.getVertexPosition(c,fo);let h=Im(i,e,t,n,ho,uo,fo,Zu);if(h){let d=new U;Ii.getBarycoord(Zu,ho,uo,fo,d),s&&(h.uv=Ii.getInterpolatedAttribute(s,o,l,c,d,new De)),r&&(h.uv1=Ii.getInterpolatedAttribute(r,o,l,c,d,new De)),a&&(h.normal=Ii.getInterpolatedAttribute(a,o,l,c,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};Ii.getNormal(ho,uo,fo,u.normal),h.face=u,h.barycoord=d}return h}var Fr=class extends Qt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Lt,h=Lt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=class extends St{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ps=new st,Ju=new st,_o=[],Ku=new xn,Lm=new st,Cr=new Qe,Rr=new hi,is=class extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),Ku.copy(e.boundingBox).applyMatrix4(Ps),this.boundingBox.union(Ku)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),Rr.copy(e.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(Rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),e.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),Ju.multiplyMatrices(n,Ps),Cr.matrixWorld=Ju,Cr.raycast(e,_o);for(let a=0,o=_o.length;a<o;a++){let l=_o[a];l.instanceId=r,l.object=this,t.push(l)}_o.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(s*this.count),s,this.count,al,An));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},es=new hi,Dm=new De(.5,.5),vo=new U,Di=class{constructor(e=new Jt,t=new Jt,n=new Jt,s=new Jt,r=new Jt,a=new Jt){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],v=r[9],p=r[10],g=r[11],y=r[12],E=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,g-m,A-y).normalize(),s[1].setComponents(c+a,f+h,g+m,A+y).normalize(),s[2].setComponents(c+o,f+d,g+v,A+E).normalize(),s[3].setComponents(c-o,f-d,g-v,A-E).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,f-u,g-p,A-M).normalize();else if(s[4].setComponents(c-l,f-u,g-p,A-M).normalize(),t===Tn)s[5].setComponents(c+l,f+u,g+p,A+M).normalize();else if(t===Fs)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);let t=Dm.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(vo.x=s.normal.x>0?e.max.x:e.min.x,vo.y=s.normal.y>0?e.max.y:e.min.y,vo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qu=new st,Bo=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Qu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(Qu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Di),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ui=class extends Xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ed=new st,mh=new Gs,xo=new hi,bo=new U,Ni=class extends Vt{constructor(e=new Et,t=new ui){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(s),xo.radius+=r,e.ray.intersectsSphere(xo)===!1)return;ed.copy(s).invert(),mh.copy(e.ray).applyMatrix4(ed);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,v=f;m<v;m++){let p=c.getX(m);bo.fromBufferAttribute(d,p),td(bo,p,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,v=f;m<v;m++)bo.fromBufferAttribute(d,m),td(bo,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function td(i,e,t,n,s,r,a){let o=mh.distanceSqToPoint(i);if(o<t){let l=new U;mh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Or=class extends Qt{constructor(e=[],t=cs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},di=class extends Qt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class extends Qt{constructor(e,t,n=Un,s,r,a,o=Lt,l=Lt,c,h=ci,d=1){if(h!==ci&&h!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Br=class extends fi{constructor(e,t=Un,n=cs,s,r,a=Lt,o=Lt,l,c=ci){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zr=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ui=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(d,2));function m(v,p,g,y,E,M,A,x,_,b,P){let C=M/_,D=A/b,I=M/2,W=A/2,L=x/2,X=_+1,Y=b+1,q=0,ce=0,V=new U;for(let J=0;J<Y;J++){let oe=J*D-W;for(let Me=0;Me<X;Me++){let Ue=Me*C-I;V[v]=Ue*y,V[p]=oe*E,V[g]=L,c.push(V.x,V.y,V.z),V[v]=0,V[p]=0,V[g]=x>0?1:-1,h.push(V.x,V.y,V.z),d.push(Me/_),d.push(1-J/b),q+=1}}for(let J=0;J<b;J++)for(let oe=0;oe<_;oe++){let Me=u+oe+X*J,Ue=u+oe+X*(J+1),Q=u+(oe+1)+X*(J+1),de=u+(oe+1)+X*J;l.push(Me,Ue,de),l.push(Ue,Q,de),ce+=6}o.addGroup(f,ce,P),f+=ce,u+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vr=class i extends Et{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,h=new De;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(o,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Gr=class i extends Et{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,v=[],p=n/2,g=0;y(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(f,2));function y(){let M=new U,A=new U,x=0,_=(t-e)/n;for(let b=0;b<=r;b++){let P=[],C=b/r,D=C*(t-e)+e;for(let I=0;I<=s;I++){let W=I/s,L=W*l+o,X=Math.sin(L),Y=Math.cos(L);A.x=D*X,A.y=-C*n+p,A.z=D*Y,d.push(A.x,A.y,A.z),M.set(X,_,Y).normalize(),u.push(M.x,M.y,M.z),f.push(W,1-C),P.push(m++)}v.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let C=v[P][b],D=v[P+1][b],I=v[P+1][b+1],W=v[P][b+1];(e>0||P!==0)&&(h.push(C,D,W),x+=3),(t>0||P!==r-1)&&(h.push(D,I,W),x+=3)}c.addGroup(g,x,0),g+=x}function E(M){let A=m,x=new De,_=new U,b=0,P=M===!0?e:t,C=M===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,p*C,0),u.push(0,C,0),f.push(.5,.5),m++;let D=m;for(let I=0;I<=s;I++){let L=I/s*l+o,X=Math.cos(L),Y=Math.sin(L);_.x=P*Y,_.y=p*C,_.z=P*X,d.push(_.x,_.y,_.z),u.push(0,C,0),x.x=X*.5+.5,x.y=Y*.5*C+.5,f.push(x.x,x.y),m++}for(let I=0;I<s;I++){let W=A+I,L=D+I;M===!0?h.push(L,L+1,W):h.push(L+1,L,W),b+=3}c.addGroup(g,b,M===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var zo=class i extends Et{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let E=new U,M=new U,A=new U;for(let x=0;x<t.length;x+=3)f(t[x+0],E),f(t[x+1],M),f(t[x+2],A),l(E,M,A,y)}function l(y,E,M,A){let x=A+1,_=[];for(let b=0;b<=x;b++){_[b]=[];let P=y.clone().lerp(M,b/x),C=E.clone().lerp(M,b/x),D=x-b;for(let I=0;I<=D;I++)I===0&&b===x?_[b][I]=P:_[b][I]=P.clone().lerp(C,I/D)}for(let b=0;b<x;b++)for(let P=0;P<2*(x-b)-1;P++){let C=Math.floor(P/2);P%2===0?(u(_[b][C+1]),u(_[b+1][C]),u(_[b][C])):(u(_[b][C+1]),u(_[b+1][C+1]),u(_[b+1][C]))}}function c(y){let E=new U;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(y),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function h(){let y=new U;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let M=p(y)/2/Math.PI+.5,A=g(y)/Math.PI+.5;a.push(M,1-A)}m(),d()}function d(){for(let y=0;y<a.length;y+=6){let E=a[y+0],M=a[y+2],A=a[y+4],x=Math.max(E,M,A),_=Math.min(E,M,A);x>.9&&_<.1&&(E<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),A<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,E){let M=y*3;E.x=e[M+0],E.y=e[M+1],E.z=e[M+2]}function m(){let y=new U,E=new U,M=new U,A=new U,x=new De,_=new De,b=new De;for(let P=0,C=0;P<r.length;P+=9,C+=6){y.set(r[P+0],r[P+1],r[P+2]),E.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),x.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),A.copy(y).add(E).add(M).divideScalar(3);let D=p(A);v(x,C+0,y,D),v(_,C+2,E,D),v(b,C+4,M,D)}}function v(y,E,M,A){A<0&&y.x===1&&(a[E]=y.x-1),M.x===0&&M.z===0&&(a[E]=A/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Hr=class i extends zo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var bn=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let y=g*u-a;for(let E=0;E<c;E++){let M=E*d-r;m.push(M,-y,0),v.push(0,0,1),p.push(E/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let E=y+c*g,M=y+c*(g+1),A=y+1+c*(g+1),x=y+1+c*g;f.push(E,M,x),f.push(M,A,x)}this.setIndex(f),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ki=class i extends Et{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new U,m=new De;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){let g=r+p/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let v=0;v<s;v++){let p=v*(n+1);for(let g=0;g<n;g++){let y=g+p,E=y,M=y+n+1,A=y+n+2,x=y+1;o.push(E,M,x),o.push(M,A,x)}}this.setIndex(o),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Wr=class i extends Et{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new U,u=new U,f=[],m=[],v=[],p=[];for(let g=0;g<=n;g++){let y=[],E=g/n,M=a+E*o,A=e*Math.cos(M),x=Math.sqrt(e*e-A*A),_=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let P=b/t,C=s+P*r;d.x=-x*Math.cos(C),d.y=A,d.z=x*Math.sin(C),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),p.push(P+_,1-E),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let E=h[g][y+1],M=h[g][y],A=h[g+1][y],x=h[g+1][y+1];(g!==0||a>0)&&f.push(E,M,x),(g!==n-1||l<Math.PI)&&f.push(M,A,x)}this.setIndex(f),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function us(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(nd(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(nd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=us(i[t]);for(let s in n)e[s]=n[s]}return e}function nd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Nm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Mn={clone:us,merge:on},Um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,km=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Um,this.fragmentShader=km,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=Nm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Te().setHex(s.value);break;case"v2":this.uniforms[n].value=new De().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new st().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Hs=class extends Pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dn=class extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ws=class extends dn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ts('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ts('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Xr=class extends Xn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Qo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xs=class extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Vo=class extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Is(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function yo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Go=class extends Fi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fh:r=e,o=2*t-n;break;case ph:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case fh:a=e,l=2*n-t;break;case ph:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),v=m*m,p=v*m,g=-u*p+2*u*v-u*m,y=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*m+1,E=(-1-f)*p+(1.5+f)*v+.5*m,M=f*p-f*v;for(let A=0;A!==o;++A)r[A]=g*a[h+A]+y*a[c+A]+E*a[l+A]+M*a[d+A];return r}},Ho=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Wo=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Xo=class extends Fi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-t)/(s-t),v=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*m;return r}let u=o*2,f=e-1;for(let m=0;m!==o;++m){let v=a[c+m],p=a[l+m],g=f*u+m*2,y=d[g],E=d[g+1],M=e*u+m*2,A=h[M],x=h[M+1],_=Om(n,t,y,A,s);r[m]=Yd(_,v,E,x,p)}return r}};function Yd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Fm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Om(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Yd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Fm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Is(t,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Is(e.times,Array),values:Is(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),yo(e.settings)&&(n.settings={inTangents:Is(e.settings.inTangents,Array),outTangents:Is(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Xo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pr:t=this.InterpolantFactoryMethodDiscrete;break;case No:t=this.InterpolantFactoryMethodLinear;break;case wo:t=this.InterpolantFactoryMethodSmooth;break;case uh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return No;case this.InterpolantFactoryMethodSmooth:return wo;case this.InterpolantFactoryMethodBezier:return uh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;yo(this.settings)&&(id(this.settings.inTangents,e),id(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;yo(this.settings)&&(sd(this.settings.inTangents,e),sd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){He("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){He("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&um(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){He("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let v=t[d+m];if(v!==t[u+m]||v!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function id(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function sd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=No;var Oi=class extends yn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Pr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};qo.prototype.ValueTypeName="color";var $o=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};$o.prototype.ValueTypeName="number";var jo=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)At.slerpFlat(r,0,a,c-o,a,c,l);return r}},qr=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends yn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Pr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Yo.prototype.ValueTypeName="vector";var Zo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zd=new Zo,Jo=class{constructor(e){this.manager=e!==void 0?e:Zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Jo.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},$r=class extends qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hh=new st,rd=new U,ad=new U,jr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;rd.setFromMatrixPosition(e.matrixWorld),t.position.copy(rd),ad.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ad),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){hh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Fs||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(hh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},So=new U,Mo=new At,Vn=new U,Yr=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(So,Mo,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,Mo,Vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(So,Mo,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,Mo,Vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Pi=new U,od=new De,ld=new De,zt=class extends Yr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Uo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Uo*2*Math.atan(Math.tan(Hc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,od,ld),t.subVectors(ld,od)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var gh=class extends jr{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0}},ss=class extends qs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new gh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rs=class extends Yr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_h=class extends jr{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pi=class extends qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new _h}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ls=-90,Ds=1,$s=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(Ls,Ds,e,t);s.layers=this.layers,this.add(s);let r=new zt(Ls,Ds,e,t);r.layers=this.layers,this.add(r);let a=new zt(Ls,Ds,e,t);a.layers=this.layers,this.add(a);let o=new zt(Ls,Ds,e,t);o.layers=this.layers,this.add(o);let l=new zt(Ls,Ds,e,t);l.layers=this.layers,this.add(l);let c=new zt(Ls,Ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ko=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Zr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Bm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Bm(){this._document.hidden===!1&&this.reset()}var Vh="\\[\\]\\.:\\/",zm=new RegExp("["+Vh+"]","g"),Gh="[^"+Vh+"]",Vm="[^"+Vh.replace("\\.","")+"]",Gm=/((?:WC+[\/:])*)/.source.replace("WC",Gh),Hm=/(WCOD+)?/.source.replace("WCOD",Vm),Wm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),Xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),qm=new RegExp("^"+Gm+Hm+Wm+Xm+"$"),$m=["material","materials","bones","map"],vh=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zm,"")}static parseTrackName(e){let t=qm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$m.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;He("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=vh;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ty=new Float32Array(1);var cd=new st,Jr=class{constructor(e,t,n=0,s=1/0){this.ray=new Gs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):He("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cd),this}intersectObject(e,t=!0,n=[]){return xh(e,this,n,t),n.sort(hd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)xh(e[s],this,n,t);return n.sort(hd),n}};function hd(i,e){return i.distance-e.distance}function xh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)xh(r[a],e,t,!0)}}var bh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Hh(i,e,t,n){let s=jm(n);switch(t){case Ih:return i*e;case al:return i*e/s.components*s.byteLength;case ol:return i*e/s.components*s.byteLength;case Vi:return i*e*2/s.components*s.byteLength;case ll:return i*e*2/s.components*s.byteLength;case Lh:return i*e*3/s.components*s.byteLength;case kn:return i*e*4/s.components*s.byteLength;case cl:return i*e*4/s.components*s.byteLength;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oa:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:case fl:return Math.max(i,16)*Math.max(e,8)/4;case hl:case dl:return Math.max(i,8)*Math.max(e,8)/2;case pl:case ml:case _l:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gl:case ca:case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Nl:case Ul:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fl:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ha:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jm(i){switch(i){case pn:case Ah:return{byteLength:1,components:1};case Js:case Ch:case Ct:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case Un:case il:case An:return{byteLength:4,components:1};case Rh:case Ph:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function xf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zm(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],v=d[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let v=d[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Jm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Km=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Qm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ig=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,sg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ag=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,og=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,hg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ug=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,bg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,yg=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Gg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Hg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$g=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,jg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Yg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,a0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,h0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,f0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,m0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,x0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,b0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,T0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,U0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,k0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,O0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,V0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,W0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,X0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,i_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,s_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,r_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,c_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,h_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,u_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f_=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,p_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,m_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,__=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,v_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,x_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,y_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,E_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,T_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,A_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,C_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,R_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ke={alphahash_fragment:Jm,alphahash_pars_fragment:Km,alphamap_fragment:Qm,alphamap_pars_fragment:eg,alphatest_fragment:tg,alphatest_pars_fragment:ng,aomap_fragment:ig,aomap_pars_fragment:sg,batching_pars_vertex:rg,batching_vertex:ag,begin_vertex:og,beginnormal_vertex:lg,bsdfs:cg,iridescence_fragment:hg,bumpmap_pars_fragment:ug,clipping_planes_fragment:dg,clipping_planes_pars_fragment:fg,clipping_planes_pars_vertex:pg,clipping_planes_vertex:mg,color_fragment:gg,color_pars_fragment:_g,color_pars_vertex:vg,color_vertex:xg,common:bg,defaultnormal_vertex:yg,displacementmap_pars_vertex:Sg,displacementmap_vertex:Mg,emissivemap_fragment:wg,emissivemap_pars_fragment:Eg,colorspace_fragment:Tg,colorspace_pars_fragment:Ag,envmap_fragment:Cg,envmap_common_pars_fragment:Rg,envmap_pars_fragment:Pg,envmap_pars_vertex:Ig,envmap_physical_pars_fragment:Gg,envmap_vertex:Lg,fog_vertex:Dg,fog_pars_vertex:Ng,fog_fragment:Ug,fog_pars_fragment:kg,gradientmap_pars_fragment:Fg,lightmap_pars_fragment:Og,lights_lambert_fragment:Bg,lights_lambert_pars_fragment:zg,lights_pars_begin:Vg,lights_toon_fragment:Hg,lights_toon_pars_fragment:Wg,lights_phong_fragment:Xg,lights_phong_pars_fragment:qg,lights_physical_fragment:$g,lights_physical_pars_fragment:jg,lights_fragment_begin:Yg,lights_fragment_maps:Zg,lights_fragment_end:Jg,lightprobes_pars_fragment:Kg,logdepthbuf_fragment:Qg,logdepthbuf_pars_fragment:e0,logdepthbuf_pars_vertex:t0,logdepthbuf_vertex:n0,map_fragment:i0,map_pars_fragment:s0,map_particle_fragment:r0,map_particle_pars_fragment:a0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:l0,morphinstance_vertex:c0,morphcolor_vertex:h0,morphnormal_vertex:u0,morphtarget_pars_vertex:d0,morphtarget_vertex:f0,normal_fragment_begin:p0,normal_fragment_maps:m0,normal_pars_fragment:g0,normal_pars_vertex:_0,normal_vertex:v0,normalmap_pars_fragment:x0,clearcoat_normal_fragment_begin:b0,clearcoat_normal_fragment_maps:y0,clearcoat_pars_fragment:S0,iridescence_pars_fragment:M0,opaque_fragment:w0,packing:E0,premultiplied_alpha_fragment:T0,project_vertex:A0,dithering_fragment:C0,dithering_pars_fragment:R0,roughnessmap_fragment:P0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:L0,shadowmap_pars_vertex:D0,shadowmap_vertex:N0,shadowmask_pars_fragment:U0,skinbase_vertex:k0,skinning_pars_vertex:F0,skinning_vertex:O0,skinnormal_vertex:B0,specularmap_fragment:z0,specularmap_pars_fragment:V0,tonemapping_fragment:G0,tonemapping_pars_fragment:H0,transmission_fragment:W0,transmission_pars_fragment:X0,uv_pars_fragment:q0,uv_pars_vertex:$0,uv_vertex:j0,worldpos_vertex:Y0,background_vert:Z0,background_frag:J0,backgroundCube_vert:K0,backgroundCube_frag:Q0,cube_vert:e_,cube_frag:t_,depth_vert:n_,depth_frag:i_,distance_vert:s_,distance_frag:r_,equirect_vert:a_,equirect_frag:o_,linedashed_vert:l_,linedashed_frag:c_,meshbasic_vert:h_,meshbasic_frag:u_,meshlambert_vert:d_,meshlambert_frag:f_,meshmatcap_vert:p_,meshmatcap_frag:m_,meshnormal_vert:g_,meshnormal_frag:__,meshphong_vert:v_,meshphong_frag:x_,meshphysical_vert:b_,meshphysical_frag:y_,meshtoon_vert:S_,meshtoon_frag:M_,points_vert:w_,points_frag:E_,shadow_vert:T_,shadow_frag:A_,sprite_vert:C_,sprite_frag:R_},Ee={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},jn={basic:{uniforms:on([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:on([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:on([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:on([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:on([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Te(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:on([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:on([Ee.points,Ee.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:on([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:on([Ee.common,Ee.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:on([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:on([Ee.sprite,Ee.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:on([Ee.common,Ee.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:on([Ee.lights,Ee.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};jn.physical={uniforms:on([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Vl={r:0,b:0,g:0},P_=new st,bf=new $e;bf.set(-1,0,0,0,1,0,0,0,1);function I_(i,e,t,n,s,r){let a=new Te(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(y){let E=y.isScene===!0?y.background:null;if(E&&E.isTexture){let M=y.backgroundBlurriness>0;E=e.get(E,M)}return E}function m(y){let E=!1,M=f(y);M===null?p(a,o):M&&M.isColor&&(p(M,1),E=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(y,E){let M=f(E);M&&M.isCubeTexture?(c===void 0&&(c=new Qe(new Ui(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:us(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,x,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(P_.makeRotationFromEuler(E.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bf),c.material.toneMapped=tt.getTransfer(M.colorSpace)!==dt,(h!==M||d!==M.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Qe(new bn(2,2),new Pt({name:"BackgroundMaterial",uniforms:us(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=tt.getTransfer(M.colorSpace)!==dt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||d!==M.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,d=M.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,E){y.getRGB(Vl,zh(i)),t.buffers.color.setClear(Vl.r,Vl.g,Vl.b,E,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,E=1){a.set(y),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:m,addToRenderList:v,dispose:g}}function L_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,I,W,L,X){let Y=!1,q=d(D,L,W,I);r!==q&&(r=q,c(r.object)),Y=f(D,L,W,X),Y&&m(D,L,W,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,M(D,I,W,L),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function d(D,I,W,L){let X=L.wireframe===!0,Y=n[I.id];Y===void 0&&(Y={},n[I.id]=Y);let q=D.isInstancedMesh===!0?D.id:0,ce=Y[q];ce===void 0&&(ce={},Y[q]=ce);let V=ce[W.id];V===void 0&&(V={},ce[W.id]=V);let J=V[X];return J===void 0&&(J=u(l()),V[X]=J),J}function u(D){let I=[],W=[],L=[];for(let X=0;X<t;X++)I[X]=0,W[X]=0,L[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:W,attributeDivisors:L,object:D,attributes:{},index:null}}function f(D,I,W,L){let X=r.attributes,Y=I.attributes,q=0,ce=W.getAttributes();for(let V in ce)if(ce[V].location>=0){let oe=X[V],Me=Y[V];if(Me===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(Me=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(Me=D.instanceColor)),oe===void 0||oe.attribute!==Me||Me&&oe.data!==Me.data)return!0;q++}return r.attributesNum!==q||r.index!==L}function m(D,I,W,L){let X={},Y=I.attributes,q=0,ce=W.getAttributes();for(let V in ce)if(ce[V].location>=0){let oe=Y[V];oe===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(oe=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(oe=D.instanceColor));let Me={};Me.attribute=oe,oe&&oe.data&&(Me.data=oe.data),X[V]=Me,q++}r.attributes=X,r.attributesNum=q,r.index=L}function v(){let D=r.newAttributes;for(let I=0,W=D.length;I<W;I++)D[I]=0}function p(D){g(D,0)}function g(D,I){let W=r.newAttributes,L=r.enabledAttributes,X=r.attributeDivisors;W[D]=1,L[D]===0&&(i.enableVertexAttribArray(D),L[D]=1),X[D]!==I&&(i.vertexAttribDivisor(D,I),X[D]=I)}function y(){let D=r.newAttributes,I=r.enabledAttributes;for(let W=0,L=I.length;W<L;W++)I[W]!==D[W]&&(i.disableVertexAttribArray(W),I[W]=0)}function E(D,I,W,L,X,Y,q){q===!0?i.vertexAttribIPointer(D,I,W,X,Y):i.vertexAttribPointer(D,I,W,L,X,Y)}function M(D,I,W,L){v();let X=L.attributes,Y=W.getAttributes(),q=I.defaultAttributeValues;for(let ce in Y){let V=Y[ce];if(V.location>=0){let J=X[ce];if(J===void 0&&(ce==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),ce==="instanceColor"&&D.instanceColor&&(J=D.instanceColor)),J!==void 0){let oe=J.normalized,Me=J.itemSize,Ue=e.get(J);if(Ue===void 0)continue;let Q=Ue.buffer,de=Ue.type,we=Ue.bytesPerElement,Ae=de===i.INT||de===i.UNSIGNED_INT||J.gpuType===il;if(J.isInterleavedBufferAttribute){let _e=J.data,Fe=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,gt=J.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let ke=0;ke<V.locationSize;ke++)g(V.location+ke,_e.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let ke=0;ke<V.locationSize;ke++)p(V.location+ke);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ke=0;ke<V.locationSize;ke++)E(V.location+ke,Me/V.locationSize,de,oe,Fe*we,(gt+Me/V.locationSize*ke)*we,Ae)}else{if(J.isInstancedBufferAttribute){for(let _e=0;_e<V.locationSize;_e++)g(V.location+_e,J.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let _e=0;_e<V.locationSize;_e++)p(V.location+_e);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let _e=0;_e<V.locationSize;_e++)E(V.location+_e,Me/V.locationSize,de,oe,Me*we,Me/V.locationSize*_e*we,Ae)}}else if(q!==void 0){let oe=q[ce];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(V.location,oe);break;case 3:i.vertexAttrib3fv(V.location,oe);break;case 4:i.vertexAttrib4fv(V.location,oe);break;default:i.vertexAttrib1fv(V.location,oe)}}}}y()}function A(){P();for(let D in n){let I=n[D];for(let W in I){let L=I[W];for(let X in L){let Y=L[X];for(let q in Y)h(Y[q].object),delete Y[q];delete L[X]}}delete n[D]}}function x(D){if(n[D.id]===void 0)return;let I=n[D.id];for(let W in I){let L=I[W];for(let X in L){let Y=L[X];for(let q in Y)h(Y[q].object),delete Y[q];delete L[X]}}delete n[D.id]}function _(D){for(let I in n){let W=n[I];for(let L in W){let X=W[L];if(X[D.id]===void 0)continue;let Y=X[D.id];for(let q in Y)h(Y[q].object),delete Y[q];delete X[D.id]}}}function b(D){for(let I in n){let W=n[I],L=D.isInstancedMesh===!0?D.id:0,X=W[L];if(X!==void 0){for(let Y in X){let q=X[Y];for(let ce in q)h(q[ce].object),delete q[ce];delete X[Y]}delete W[L],Object.keys(W).length===0&&delete n[I]}}}function P(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:x,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function D_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function N_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==kn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===Ct&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==pn&&_!==An&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),x=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:M,maxSamples:A,samples:x}}function U_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Jt,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,E=y*4,M=g.clippingState||null;l.value=M,M=h(m,u,E,f);for(let A=0;A!==E;++A)M[A]=t[A];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=l.value,m!==!0||p===null){let g=f+v*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let E=0,M=f;E!==v;++E,M+=4)a.copy(d[E]).applyMatrix4(y,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var ga=class extends Mt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Or(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ui(5,5,5),r=new Pt({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Nn});r.uniforms.tEquirect.value=t;let a=new Qe(s,r),o=t.minFilter;return t.minFilter===mi&&(t.minFilter=hn),new $s(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Jd=256,k_=3,F_=20,yf=256,Sf=16,O_=3,B_=new U,z_=new Te,Qs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $s(1,10,null),this._boxMesh=new Qe(new Ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=B_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(z_));let p=new $s(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ef(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jd,$d(e))}_fromTexture(e,t){e.mapping===cs||e.mapping===Zs?this._setSize(e.image.length===0?Jd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Kd(e,!1,!1),n=Math.log2(e)-k_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Kd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===cs||e.mapping===Zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=ef()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=V_(),this._integrationMaterial=G_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Sf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-O_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(yf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=H_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Kd(i,e,t){return new ga(i,{minFilter:mi,generateMipmaps:e,type:Ct,colorSpace:Ir,depthBuffer:t})}function _a(i,e,t){return new Pt({name:i,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:Gt,blending:Nn,depthTest:!1,depthWrite:!1})}function V_(){return _a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function G_(){return _a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function H_(){return _a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${F_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Qd(){return _a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ef(){return _a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function W_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===el||f===tl)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new ga(m.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===el||f===tl,v=f===cs||f===Zs;if(m||v){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Qs(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return m&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Qs(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===el?u.mapping=cs:f===tl&&(u.mapping=Zs),u}function l(u){let f=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function X_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ts("WebGLRenderer: "+n+" extension not supported."),s}}}function q_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(m){let v=m.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function d(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=v!==null?v.array.length:p.array.length/3-1,E=p.count>=65535?kr:Ur,M=new E(Math.ceil(y/3)*6,1),A=M.array;if(v!==null){let _=v.array;g=v.version;for(let b=0,P=0;b<y;b+=3){let C=_[b+0],D=_[b+1],I=_[b+2];A[P++]=C,A[P++]=D,A[P++]=D,A[P++]=I,A[P++]=I,A[P++]=C}}else{g=p.version;for(let _=0,b=0;_<y;_+=3){let P=_+0,C=_+1,D=_+2;A[b++]=P,A[b++]=C,A[b++]=C,A[b++]=D,A[b++]=D,A[b++]=P}}M.version=g;let x=r.get(m);x&&e.remove(x),r.set(m,M)}function u(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function $_(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let p=0;p<f;p++)v+=u[p];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function j_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:He("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Y_(i,e,t){let n=new WeakMap,s=new vt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;f===!0&&(E=1),m===!0&&(E=2),v===!0&&(E=3);let M=o.attributes.position.count*E,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let x=new Float32Array(M*A*4*d),_=new Nr(x,M,A,d);_.type=An,_.needsUpdate=!0;let b=E*4;for(let C=0;C<d;C++){let D=p[C],I=g[C],W=y[C],L=M*A*4*C;for(let X=0;X<D.count;X++){let Y=X*b;f===!0&&(s.fromBufferAttribute(D,X),x[L+Y+0]=s.x,x[L+Y+1]=s.y,x[L+Y+2]=s.z,x[L+Y+3]=0),m===!0&&(s.fromBufferAttribute(I,X),x[L+Y+4]=s.x,x[L+Y+5]=s.y,x[L+Y+6]=s.z,x[L+Y+7]=0),v===!0&&(s.fromBufferAttribute(W,X),x[L+Y+8]=s.x,x[L+Y+9]=s.y,x[L+Y+10]=s.z,x[L+Y+11]=W.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new De(M,A)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Z_(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var J_={[Kr]:"LINEAR_TONE_MAPPING",[Qr]:"REINHARD_TONE_MAPPING",[ea]:"CINEON_TONE_MAPPING",[ta]:"ACES_FILMIC_TONE_MAPPING",[ia]:"AGX_TONE_MAPPING",[ls]:"NEUTRAL_TONE_MAPPING",[na]:"CUSTOM_TONE_MAPPING"};function K_(i,e,t,n,s,r){let a=new Mt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Et;h.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mt([0,2,0,0,2,0],2));let d=new Hs({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Qe(h,d),f=new rs(-1,1,1,-1,0,1),m=null,v=null,p=!1,g,y=null,E=[],M=!1;this.setSize=function(A,x){a.setSize(A,x),o!==null&&o.setSize(A,x),l!==null&&l.setSize(A,x);for(let _=0;_<E.length;_++){let b=E[_];b.setSize&&b.setSize(A,x)}},this.setEffects=function(A){E=A,M=E.length>0&&E[0].isRenderPass===!0;let x=a.width,_=a.height;E.length>0&&o===null&&(o=new Mt(x,_,{type:Ct,depthBuffer:!1,stencilBuffer:!1}),l=new Mt(x,_,{type:Ct,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&E.some(P=>P.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new fi(x,_),r===!0&&(c.format=gi,c.type=hs)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let P=0;P<E.length;P++){let C=E[P];C.setSize&&C.setSize(x,_),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(A,x){if(p||A.toneMapping===qn&&E.length===0)return!1;if(y=x,x!==null){let _=x.width,b=x.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return M===!1&&A.setRenderTarget(a),g=A.toneMapping,A.toneMapping=qn,!0},this.hasRenderPass=function(){return M},this.end=function(A,x){A.toneMapping=g,p=!0;let _=a,b=o;for(let P=0;P<E.length;P++){let C=E[P];C.enabled!==!1&&(C.render(A,b,_,x),C.needsSwap!==!1&&(_=b,b=b===o?l:o))}if(m!==A.outputColorSpace||v!==A.toneMapping){m=A.outputColorSpace,v=A.toneMapping,d.defines={},tt.getTransfer(m)===dt&&(d.defines.SRGB_TRANSFER="");let P=J_[v];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(y),A.render(u,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Mf=new Qt,wf=new fi(1,1),Ef=new Br(1),Tf=new Nr,Af=new Oo,Cf=new Or,tf=[],nf=[],sf=new Float32Array(16),rf=new Float32Array(9),af=new Float32Array(4);function er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=tf[s];if(r===void 0&&(r=new Float32Array(s),tf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Wl(i,e){let t=nf[e];t===void 0&&(t=new Int32Array(e),nf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Q_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function iv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;af.set(n),i.uniformMatrix2fv(this.addr,!1,af),Wt(t,n)}}function sv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;rf.set(n),i.uniformMatrix3fv(this.addr,!1,rf),Wt(t,n)}}function rv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;sf.set(n),i.uniformMatrix4fv(this.addr,!1,sf),Wt(t,n)}}function av(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function hv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function Xl(i){return i.version===0&&(i.compareFunction=kh,i.needsUpdate=!0),i}function pv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xl(wf):r=Mf,t.setTexture2D(e||r,s)}function mv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Af,s)}function gv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xl(Ef):r=Cf,t.setTextureCube(e||r,s)}function _v(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Tf,s)}function vv(i){switch(i){case 5126:return Q_;case 35664:return ev;case 35665:return tv;case 35666:return nv;case 35674:return iv;case 35675:return sv;case 35676:return rv;case 5124:case 35670:return av;case 35667:case 35671:return ov;case 35668:case 35672:return lv;case 35669:case 35673:return cv;case 5125:return hv;case 36294:return uv;case 36295:return dv;case 36296:return fv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return _v}}function xv(i,e){i.uniform1fv(this.addr,e)}function bv(i,e){let t=er(e,this.size,2);i.uniform2fv(this.addr,t)}function yv(i,e){let t=er(e,this.size,3);i.uniform3fv(this.addr,t)}function Sv(i,e){let t=er(e,this.size,4);i.uniform4fv(this.addr,t)}function Mv(i,e){let t=er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function wv(i,e){let t=er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ev(i,e){let t=er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Tv(i,e){i.uniform1iv(this.addr,e)}function Av(i,e){i.uniform2iv(this.addr,e)}function Cv(i,e){i.uniform3iv(this.addr,e)}function Rv(i,e){i.uniform4iv(this.addr,e)}function Pv(i,e){i.uniform1uiv(this.addr,e)}function Iv(i,e){i.uniform2uiv(this.addr,e)}function Lv(i,e){i.uniform3uiv(this.addr,e)}function Dv(i,e){i.uniform4uiv(this.addr,e)}function Nv(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xl(wf):a=Mf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Uv(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Af,r[a])}function kv(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xl(Ef):a=Cf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Fv(i,e,t){let n=this.cache,s=e.length,r=Wl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Tf,r[a])}function Ov(i){switch(i){case 5126:return xv;case 35664:return bv;case 35665:return yv;case 35666:return Sv;case 35674:return Mv;case 35675:return wv;case 35676:return Ev;case 5124:case 35670:return Tv;case 35667:case 35671:return Av;case 35668:case 35672:return Cv;case 35669:case 35673:return Rv;case 5125:return Pv;case 36294:return Iv;case 36295:return Lv;case 36296:return Dv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return kv;case 36289:case 36303:case 36311:case 36292:return Fv}}var qh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=vv(t.type)}},$h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ov(t.type)}},jh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Wh=/(\w+)(\])?(\[|\.)?/g;function of(i,e){i.seq.push(e),i.map[e.id]=e}function Bv(i,e,t){let n=i.name,s=n.length;for(Wh.lastIndex=0;;){let r=Wh.exec(n),a=Wh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){of(t,c===void 0?new qh(o,i,e):new $h(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new jh(o),of(t,d)),t=d}}}var Ks=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Bv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function lf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var zv=37297,Vv=0;function Gv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var cf=new $e;function Hv(i){tt._getMatrix(cf,tt.workingColorSpace,i);let e=`mat3( ${cf.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Lr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function hf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Gv(i.getShaderSource(e),o)}else return r}function Wv(i,e){let t=Hv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Xv={[Kr]:"Linear",[Qr]:"Reinhard",[ea]:"Cineon",[ta]:"ACESFilmic",[ia]:"AgX",[ls]:"Neutral",[na]:"Custom"};function qv(i,e){let t=Xv[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Gl=new U;function $v(){tt.getLuminanceCoefficients(Gl);let i=Gl.x.toFixed(4),e=Gl.y.toFixed(4),t=Gl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function Yv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Zv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ma(i){return i!==""}function uf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function df(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Jv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yh(i){return i.replace(Jv,Kv)}function Kv(i,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yh(t)}var Qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ff(i){return i.replace(Qv,ex)}function ex(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var tx={[as]:"SHADOWMAP_TYPE_PCF",[js]:"SHADOWMAP_TYPE_VSM"};function nx(i){return tx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ix={[Zs]:"ENVMAP_MODE_REFRACTION"};function sx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ix[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var rx={[Qo]:"ENVMAP_BLENDING_MULTIPLY",[Ld]:"ENVMAP_BLENDING_MIX",[Dd]:"ENVMAP_BLENDING_ADD"};function ax(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":rx[i.combine]||"ENVMAP_BLENDING_NONE"}function ox(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=nx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=sx(t),d=ax(t),u=jv(t),f=Yv(r),m=s.createProgram(),v,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ma).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ma).join(`
`),p.length>0&&(p+=`
`)):(v=[pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),p=[pf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?Ke.tonemapping_pars_fragment:"",t.toneMapping!==qn?qv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Wv("linearToOutputTexel",t.outputColorSpace),$v(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ma).join(`
`)),a=Yh(a),a=uf(a,t),a=df(a,t),o=Yh(o),o=uf(o,t),o=df(o,t),a=ff(a),o=ff(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+v+a,E=g+p+o,M=lf(s,s.VERTEX_SHADER,y),A=lf(s,s.FRAGMENT_SHADER,E);s.attachShader(m,M),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function x(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(M)||"",W=s.getShaderInfoLog(A)||"",L=D.trim(),X=I.trim(),Y=W.trim(),q=!0,ce=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,A);else{let V=hf(s,M,"vertex"),J=hf(s,A,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+V+`
`+J)}else L!==""?ze("WebGLProgram: Program Info Log:",L):(X===""||Y==="")&&(ce=!1);ce&&(C.diagnostics={runnable:q,programLog:L,vertexShader:{log:X,prefix:v},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(M),s.deleteShader(A),_=new Ks(s,m),b=Zv(s,m)}let _;this.getUniforms=function(){return _===void 0&&x(this),_};let b;this.getAttributes=function(){return b===void 0&&x(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,zv)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=A,this}var lx=0,Zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jh(e),t.set(e,n)),n}},Jh=class{constructor(e){this.id=lx++,this.code=e,this.usedTimes=0}};function cx(i){return i===Vi||i===ca||i===ha}function hx(i,e,t,n,s,r){let a=new zs,o=new Zh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,b,P,C,D,I){let W=C.fog,L=D.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,q=e.get(_.envMap||X,Y),ce=u[_.type],V=n.precision;_.precision!==null&&(V=n.getMaxPrecision(_.precision),V!==_.precision&&ze("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let J=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,oe=J!==void 0?J.length:0,Me=0;L.morphAttributes.position!==void 0&&(Me=1),L.morphAttributes.normal!==void 0&&(Me=2),L.morphAttributes.color!==void 0&&(Me=3);let Ue,Q,de,we;if(ce){let Z=jn[ce];Ue=Z.vertexShader,Q=Z.fragmentShader}else{Ue=_.vertexShader,Q=_.fragmentShader;let Z=o.getVertexShaderStage(_),ct=o.getFragmentShaderStage(_);o.update(_,Z,ct),de=Z.id,we=ct.id}let Ae=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Fe=D.isInstancedMesh===!0,gt=D.isBatchedMesh===!0,ke=!!_.map,lt=!!_.matcap,ht=!!q,Ye=ht&&q.isPMREMTexture===!0,Rt=!!_.aoMap,wt=!!_.lightMap,Ze=!!_.bumpMap&&_.wireframe===!1,pt=!!_.normalMap,ln=!!_.displacementMap,B=!!_.emissiveMap,le=!!_.metalnessMap,Re=!!_.roughnessMap,Ve=_.anisotropy>0,k=_.clearcoat>0,rt=_.diffuseRoughness>0,nt=_.dispersion>0,et=_.retroreflectivity>0,be=_.iridescence>0,It=_.sheen>0,Oe=_.transmission>0,We=Ve&&!!_.anisotropyMap,R=k&&!!_.clearcoatMap,S=k&&!!_.clearcoatNormalMap,$=k&&!!_.clearcoatRoughnessMap,ue=rt&&!!_.diffuseRoughnessMap,ae=be&&!!_.iridescenceMap,me=be&&!!_.iridescenceThicknessMap,ye=It&&!!_.sheenColorMap,ne=It&&!!_.sheenRoughnessMap,ie=!!_.specularMap,ve=!!_.specularColorMap,N=!!_.specularIntensityMap,re=Oe&&!!_.transmissionMap,te=Oe&&!!_.thicknessMap,xe=!!_.gradientMap,fe=!!_.alphaMap,ge=_.alphaTest>0,Le=!!_.alphaHash,H=!!_.extensions,he=qn;_.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(he=i.toneMapping);let Ce=Ye?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Xe={shaderID:ce,shaderType:_.type,shaderName:_.name,vertexShader:Ue,fragmentShader:Q,defines:_.defines,customVertexShaderID:de,customFragmentShaderID:we,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:gt,batchingColor:gt&&D._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&D.instanceColor!==null,instancingMorph:Fe&&D.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ke,matcap:lt,envMap:ht,envMapMode:ht&&q.mapping,envMapPMREM:Ye,envMapMaxLod:Ye?Ce.length-1:null,envMapSize:Ye?Ce[0].width:null,aoMap:Rt,lightMap:wt,bumpMap:Ze,normalMap:pt,displacementMap:ln,emissiveMap:B,normalMapObjectSpace:pt&&_.normalMapType===zl,normalMapTangentSpace:pt&&_.normalMapType===ua,packedNormalMap:pt&&_.normalMapType===ua&&cx(_.normalMap.format),metalnessMap:le,roughnessMap:Re,anisotropy:Ve,anisotropyMap:We,clearcoat:k,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:$,diffuseRoughness:rt,diffuseRoughnessMap:ue,dispersion:nt,retroreflection:et,iridescence:be,iridescenceMap:ae,iridescenceThicknessMap:me,sheen:It,sheenColorMap:ye,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:ve,specularIntensityMap:N,transmission:Oe,transmissionMap:re,thicknessMap:te,gradientMap:xe,opaque:_.transparent===!1&&_.blending===Ys&&_.alphaToCoverage===!1,alphaMap:fe,alphaTest:ge,alphaHash:Le,combine:_.combine,mapUv:ke&&f(_.map.channel),aoMapUv:Rt&&f(_.aoMap.channel),lightMapUv:wt&&f(_.lightMap.channel),bumpMapUv:Ze&&f(_.bumpMap.channel),normalMapUv:pt&&f(_.normalMap.channel),displacementMapUv:ln&&f(_.displacementMap.channel),emissiveMapUv:B&&f(_.emissiveMap.channel),metalnessMapUv:le&&f(_.metalnessMap.channel),roughnessMapUv:Re&&f(_.roughnessMap.channel),anisotropyMapUv:We&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:me&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(_.sheenRoughnessMap.channel),specularMapUv:ie&&f(_.specularMap.channel),specularColorMapUv:ve&&f(_.specularColorMap.channel),specularIntensityMapUv:N&&f(_.specularIntensityMap.channel),transmissionMapUv:re&&f(_.transmissionMap.channel),thicknessMapUv:te&&f(_.thicknessMap.channel),alphaMapUv:fe&&f(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(pt||Ve),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(ke||fe),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&pt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_e,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Me,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:I.filter(Z=>Z.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:ke&&_.map.isVideoTexture===!0&&tt.getTransfer(_.map.colorSpace)===dt,decodeVideoTextureEmissive:B&&_.emissiveMap.isVideoTexture===!0&&tt.getTransfer(_.emissiveMap.colorSpace)===dt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===fn,flipSided:_.side===Gt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:H&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(H&&_.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function v(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)b.push(P),b.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(b,_),g(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function p(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let b=u[_.type],P;if(b){let C=jn[b];P=Mn.clone(C.uniforms)}else P=_.uniforms;return P}function E(_,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new ox(i,b,_,s),c.push(P),h.set(b,P)),P}function M(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function x(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:y,acquireProgram:E,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:x}}function ux(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function dx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function mf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function gf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,v,p,g){let y=i[e];return y===void 0?(y={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:g},i[e]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=m,y.materialVariant=a(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=p,y.group=g),e++,y}function l(u,f,m,v,p,g,y){y.reversedDepth===!0&&(p=-p);let E=o(u,f,m,v,p,g);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):t.push(E)}function c(u,f,m,v,p,g){let y=o(u,f,m,v,p,g);m.transmission>0?n.unshift(y):m.transparent===!0?s.unshift(y):t.unshift(y)}function h(u,f){t.length>1&&t.sort(u||dx),n.length>1&&n.sort(f||mf),s.length>1&&s.sort(f||mf)}function d(){for(let u=e,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function fx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new gf,i.set(n,[a])):s>=r.length?(a=new gf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function px(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Te};break;case"SpotLight":t={position:new U,direction:new U,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function mx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var gx=0;function _x(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function vx(i){let e=new px,t=mx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new st,a=new st;function o(c){let h=0,d=0,u=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let f=0,m=0,v=0,p=0,g=0,y=0,E=0,M=0,A=0,x=0,_=0,b=0,P=0,C=0;c.sort(_x);for(let I=0,W=c.length;I<W;I++){let L=c[I],X=L.color,Y=L.intensity,q=L.distance,ce=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Vi?ce=L.shadow.map.texture:ce=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=X.r*Y,d+=X.g*Y,u+=X.b*Y;else if(L.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(L.sh.coefficients[V],Y);C++}else if(L.isSunLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,oe=t.get(L);oe.shadowIntensity=J.intensity,oe.shadowBias=J.bias,oe.shadowNormalBias=J.normalBias,oe.shadowRadius=J.radius,oe.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[m]=oe,n.sunShadowMap[m]=ce;let Me=J.getViewportCount();for(let Ue=0;Ue<Me;Ue++)n.sunShadowMatrix[v+Ue]=J.getMatrix(Ue),n.sunShadowCascade[v+Ue]=J._cascadeData[Ue];v+=Me,m++}n.sun[f]=V,f++}else if(L.isDirectionalLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let J=L.shadow,oe=t.get(L);oe.shadowIntensity=J.intensity,oe.shadowBias=J.bias,oe.shadowNormalBias=J.normalBias,oe.shadowRadius=J.radius,oe.shadowMapSize=J.mapSize,n.directionalShadow[p]=oe,n.directionalShadowMap[p]=ce,n.directionalShadowMatrix[p]=L.shadow.matrix,A++}n.directional[p]=V,p++}else if(L.isSpotLight){let V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(X).multiplyScalar(Y),V.distance=q,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,n.spot[y]=V;let J=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,J.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[y]=J.matrix,L.castShadow){let oe=t.get(L);oe.shadowIntensity=J.intensity,oe.shadowBias=J.bias,oe.shadowNormalBias=J.normalBias,oe.shadowRadius=J.radius,oe.shadowMapSize=J.mapSize,n.spotShadow[y]=oe,n.spotShadowMap[y]=ce,_++}y++}else if(L.isRectAreaLight){let V=e.get(L);V.color.copy(X).multiplyScalar(Y),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=V,E++}else if(L.isPointLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let J=L.shadow,oe=t.get(L);oe.shadowIntensity=J.intensity,oe.shadowBias=J.bias,oe.shadowNormalBias=J.normalBias,oe.shadowRadius=J.radius,oe.shadowMapSize=J.mapSize,oe.shadowCameraNear=J.camera.near,oe.shadowCameraFar=J.camera.far,n.pointShadow[g]=oe,n.pointShadowMap[g]=ce,n.pointShadowMatrix[g]=L.shadow.matrix,x++}n.point[g]=V,g++}else if(L.isHemisphereLight){let V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(Y),V.groundColor.copy(L.groundColor).multiplyScalar(Y),n.hemi[M]=V,M++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==g||D.spotLength!==y||D.rectAreaLength!==E||D.hemiLength!==M||D.numSunShadows!==m||D.numDirectionalShadows!==A||D.numPointShadows!==x||D.numSpotShadows!==_||D.numSpotMaps!==b||D.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=E,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,D.sunLength=f,D.directionalLength=p,D.pointLength=g,D.spotLength=y,D.rectAreaLength=E,D.hemiLength=M,D.numSunShadows=m,D.numDirectionalShadows=A,D.numPointShadows=x,D.numSpotShadows=_,D.numSpotMaps=b,D.numLightProbes=C,n.version=gx++)}function l(c,h){let d=0,u=0,f=0,m=0,v=0,p=0,g=h.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let M=c[y];if(M.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),u++}else if(M.isSpotLight){let A=n.spot[m];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let A=n.rectArea[v];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function _f(i){let e=new vx(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function xx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new _f(i),e.set(s,[o])):r>=a.length?(o=new _f(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Sx=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Mx=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],vf=new st,pa=new U,Xh=new U;function wx(i,e,t){let n=new Di,s=new De,r=new De,a=new vt,o=new Xs,l=new Vo,c={},h=t.maxTextureSize,d={[zi]:Gt,[Gt]:zi,[fn]:fn},u=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:bx,fragmentShader:yx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Et;m.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Qe(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=as;let g=this.type;this.render=function(x,_,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||x.length===0)return;this.type===fd&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=as);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Nn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let W=g!==this.type;W&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(X=>X.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,X=x.length;L<X;L++){let Y=x[L],q=Y.shadow;if(q===void 0){ze("WebGLShadowMap:",Y,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ce=q.getFrameExtents();s.multiply(ce),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ce.x),s.x=r.x*ce.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ce.y),s.y=r.y*ce.y,q.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=V,q.map===null||W===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===js){if(Y.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Mt(s.x,s.y,{format:Vi,type:Ct,minFilter:hn,magFilter:hn,generateMipmaps:!1}),q.map.texture.name=Y.name+".shadowMap",q.map.depthTexture=new fi(s.x,s.y,An),q.map.depthTexture.name=Y.name+".shadowMapDepth",q.map.depthTexture.format=ci,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Lt,q.map.depthTexture.magFilter=Lt}else Y.isPointLight?(q.map=new ga(s.x),q.map.depthTexture=new Br(s.x,Un)):(q.map=new Mt(s.x,s.y),q.map.depthTexture=new fi(s.x,s.y,Un)),q.map.depthTexture.name=Y.name+".shadowMap",q.map.depthTexture.format=ci,this.type===as?(q.map.depthTexture.compareFunction=V?Uh:Nh,q.map.depthTexture.minFilter=hn,q.map.depthTexture.magFilter=hn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Lt,q.map.depthTexture.magFilter=Lt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let J=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Y.isPointLight!==!0&&q.updateMatrices(Y,b);let oe=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:b.layers;for(let Me=0;Me<J;Me++){let Ue=q.getCamera(Me);if(Y.isPointLight){let Q=q.camera,de=q.matrix,we=Y.distance||Q.far;we!==Q.far&&(Q.far=we,Q.updateProjectionMatrix()),pa.setFromMatrixPosition(Y.matrixWorld),Q.position.copy(pa),Xh.copy(Q.position),Xh.add(Sx[Me]),Q.up.copy(Mx[Me]),Q.lookAt(Xh),Q.updateMatrixWorld(),de.makeTranslation(-pa.x,-pa.y,-pa.z),vf.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),q._frustum.setFromProjectionMatrix(vf,Q.coordinateSystem,Q.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,Me),i.clear();else{Me===0&&(i.setRenderTarget(q.map),i.clear());let Q=q.getViewport(Me);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),I.viewport(a)}n=q.getFrustum(Me),M(_,b,Ue,Y,oe,this.type)}q.isPointLightShadow!==!0&&this.type===js&&y(q,b),q.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(P,C,D)};function y(x,_){let b=e.update(v);u.defines.VSM_SAMPLES!==x.blurSamples&&(u.defines.VSM_SAMPLES=x.blurSamples,f.defines.VSM_SAMPLES=x.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),x.mapPass===null?x.mapPass=new Mt(s.x,s.y,{format:Vi,type:Ct}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),u.uniforms.shadow_pass.value=x.map.depthTexture,u.uniforms.resolution.value.set(x.map.width,x.map.height),u.uniforms.radius.value=x.radius,i.setRenderTarget(x.mapPass),i.clear(),i.renderBufferDirect(_,null,b,u,v,null),f.uniforms.shadow_pass.value=x.mapPass.texture,f.uniforms.resolution.value.set(x.map.width,x.map.height),f.uniforms.radius.value=x.radius,i.setRenderTarget(x.map),i.clear(),i.renderBufferDirect(_,null,b,f,v,null)}function E(x,_,b,P){let C=null,D=b.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(D!==void 0)C=D;else if(C=b.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let I=C.uuid,W=_.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let X=L[W];X===void 0&&(X=C.clone(),L[W]=X,_.addEventListener("dispose",A)),C=X}if(C.visible=_.visible,C.wireframe=_.wireframe,P===js?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let I=i.properties.get(C);I.light=b}return C}function M(x,_,b,P,C,D){if(x.visible===!1)return;if(x.layers.test(C)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&D===js)&&(!x.frustumCulled||x.intersectsFrustum(n))){x.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,x.matrixWorld);let L=e.update(x),X=x.material;if(Array.isArray(X)){let Y=L.groups;for(let q=0,ce=Y.length;q<ce;q++){let V=Y[q],J=X[V.materialIndex];if(J&&J.visible){let oe=E(x,J,P,D);x.onBeforeShadow(i,x,_,b,L,oe,V),i.renderBufferDirect(b,null,L,oe,x,V),x.onAfterShadow(i,x,_,b,L,oe,V)}}}else if(X.visible){let Y=E(x,X,P,D);x.onBeforeShadow(i,x,_,b,L,Y,null),i.renderBufferDirect(b,null,L,Y,x,null),x.onAfterShadow(i,x,_,b,L,Y,null)}}let W=x.children;for(let L=0,X=W.length;L<X;L++)M(W[L],_,b,P,C,D)}function A(x){x.target.removeEventListener("dispose",A);for(let b in c){let P=c[b],C=x.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function Ex(i,e){function t(){let N=!1,re=new vt,te=null,xe=new vt(0,0,0,0);return{setMask:function(fe){te!==fe&&!N&&(i.colorMask(fe,fe,fe,fe),te=fe)},setLocked:function(fe){N=fe},setClear:function(fe,ge,Le,H,he){he===!0&&(fe*=H,ge*=H,Le*=H),re.set(fe,ge,Le,H),xe.equals(re)===!1&&(i.clearColor(fe,ge,Le,H),xe.copy(re))},reset:function(){N=!1,te=null,xe.set(-1,0,0,0)}}}function n(){let N=!1,re=!1,te=null,xe=null,fe=null;return{setReversed:function(ge){if(re!==ge){let Le=e.get("EXT_clip_control");ge?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),re=ge;let H=fe;fe=null,this.setClear(H)}},getReversed:function(){return re},setTest:function(ge){ge?_e(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(ge){te!==ge&&!N&&(i.depthMask(ge),te=ge)},setFunc:function(ge){if(re&&(ge=qd[ge]),xe!==ge){switch(ge){case To:i.depthFunc(i.NEVER);break;case Ao:i.depthFunc(i.ALWAYS);break;case Co:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case Ro:i.depthFunc(i.EQUAL);break;case Po:i.depthFunc(i.GEQUAL);break;case Io:i.depthFunc(i.GREATER);break;case Lo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=ge}},setLocked:function(ge){N=ge},setClear:function(ge){fe!==ge&&(fe=ge,re&&(ge=1-ge),i.clearDepth(ge))},reset:function(){N=!1,te=null,xe=null,fe=null,re=!1}}}function s(){let N=!1,re=null,te=null,xe=null,fe=null,ge=null,Le=null,H=null,he=null;return{setTest:function(Ce){N||(Ce?_e(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(Ce){re!==Ce&&!N&&(i.stencilMask(Ce),re=Ce)},setFunc:function(Ce,Xe,Z){(te!==Ce||xe!==Xe||fe!==Z)&&(i.stencilFunc(Ce,Xe,Z),te=Ce,xe=Xe,fe=Z)},setOp:function(Ce,Xe,Z){(ge!==Ce||Le!==Xe||H!==Z)&&(i.stencilOp(Ce,Xe,Z),ge=Ce,Le=Xe,H=Z)},setLocked:function(Ce){N=Ce},setClear:function(Ce){he!==Ce&&(i.clearStencil(Ce),he=Ce)},reset:function(){N=!1,re=null,te=null,xe=null,fe=null,ge=null,Le=null,H=null,he=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],v=null,p=!1,g=null,y=null,E=null,M=null,A=null,x=null,_=null,b=new Te(0,0,0),P=0,C=!1,D=null,I=null,W=null,L=null,X=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ce=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(V)[1]),q=ce>=1):V.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),q=ce>=2);let J=null,oe={},Me=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),Q=new vt().fromArray(Me),de=new vt().fromArray(Ue);function we(N,re,te,xe){let fe=new Uint8Array(4),ge=i.createTexture();i.bindTexture(N,ge),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<te;Le++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(re+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return ge}let Ae={};Ae[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(Us),Ze(!1),pt(yh),_e(i.CULL_FACE),Rt(Nn);function _e(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Fe(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function gt(N,re){return u[N]!==re?(i.bindFramebuffer(N,re),u[N]=re,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=re),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=re),!0):!1}function ke(N,re){let te=m,xe=!1;if(N){te=f.get(re),te===void 0&&(te=[],f.set(re,te));let fe=N.textures;if(te.length!==fe.length||te[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Le=fe.length;ge<Le;ge++)te[ge]=i.COLOR_ATTACHMENT0+ge;te.length=fe.length,xe=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,xe=!0);xe&&i.drawBuffers(te)}function lt(N){return v!==N?(i.useProgram(N),v=N,!0):!1}let ht={[os]:i.FUNC_ADD,[md]:i.FUNC_SUBTRACT,[gd]:i.FUNC_REVERSE_SUBTRACT};ht[_d]=i.MIN,ht[vd]=i.MAX;let Ye={[xd]:i.ZERO,[bd]:i.ONE,[yd]:i.SRC_COLOR,[wh]:i.SRC_ALPHA,[Ad]:i.SRC_ALPHA_SATURATE,[Ed]:i.DST_COLOR,[Md]:i.DST_ALPHA,[Sd]:i.ONE_MINUS_SRC_COLOR,[Eh]:i.ONE_MINUS_SRC_ALPHA,[Td]:i.ONE_MINUS_DST_COLOR,[wd]:i.ONE_MINUS_DST_ALPHA,[Cd]:i.CONSTANT_COLOR,[Rd]:i.ONE_MINUS_CONSTANT_COLOR,[Pd]:i.CONSTANT_ALPHA,[Id]:i.ONE_MINUS_CONSTANT_ALPHA};function Rt(N,re,te,xe,fe,ge,Le,H,he,Ce){if(N===Nn){p===!0&&(Fe(i.BLEND),p=!1);return}if(p===!1&&(_e(i.BLEND),p=!0),N!==pd){if(N!==g||Ce!==C){if((y!==os||A!==os)&&(i.blendEquation(i.FUNC_ADD),y=os,A=os),Ce)switch(N){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFunc(i.ONE,i.ONE);break;case Sh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:He("WebGLState: Invalid blending: ",N);break}else switch(N){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sh:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mh:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",N);break}E=null,M=null,x=null,_=null,b.set(0,0,0),P=0,g=N,C=Ce}return}fe=fe||re,ge=ge||te,Le=Le||xe,(re!==y||fe!==A)&&(i.blendEquationSeparate(ht[re],ht[fe]),y=re,A=fe),(te!==E||xe!==M||ge!==x||Le!==_)&&(i.blendFuncSeparate(Ye[te],Ye[xe],Ye[ge],Ye[Le]),E=te,M=xe,x=ge,_=Le),(H.equals(b)===!1||he!==P)&&(i.blendColor(H.r,H.g,H.b,he),b.copy(H),P=he),g=N,C=!1}function wt(N,re){N.side===fn?Fe(i.CULL_FACE):_e(i.CULL_FACE);let te=N.side===Gt;re&&(te=!te),Ze(te),N.blending===Ys&&N.transparent===!1?Rt(Nn):Rt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let xe=N.stencilWrite;o.setTest(xe),xe&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),B(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(N){D!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),D=N)}function pt(N){N!==ud?(_e(i.CULL_FACE),N!==I&&(N===yh?i.cullFace(i.BACK):N===dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),I=N}function ln(N){N!==W&&(q&&i.lineWidth(N),W=N)}function B(N,re,te){N?(_e(i.POLYGON_OFFSET_FILL),(L!==re||X!==te)&&(L=re,X=te,a.getReversed()&&(re=-re,te=-te),i.polygonOffset(re,te))):Fe(i.POLYGON_OFFSET_FILL)}function le(N){N?_e(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function Re(N){N===void 0&&(N=i.TEXTURE0+Y-1),J!==N&&(i.activeTexture(N),J=N)}function Ve(N,re,te){te===void 0&&(J===null?te=i.TEXTURE0+Y-1:te=J);let xe=oe[te];xe===void 0&&(xe={type:void 0,texture:void 0},oe[te]=xe),(xe.type!==N||xe.texture!==re)&&(J!==te&&(i.activeTexture(te),J=te),i.bindTexture(N,re||Ae[N]),xe.type=N,xe.texture=re)}function k(){let N=oe[J];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function rt(){try{i.compressedTexImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function et(){try{i.texSubImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function be(){try{i.texSubImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function It(){try{i.compressedTexSubImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function We(){try{i.texStorage2D(...arguments)}catch(N){He("WebGLState:",N)}}function R(){try{i.texStorage3D(...arguments)}catch(N){He("WebGLState:",N)}}function S(){try{i.texImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function $(){try{i.texImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function ue(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function ae(N,re){d[N]!==re&&(i.pixelStorei(N,re),d[N]=re)}function me(N){Q.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Q.copy(N))}function ye(N){de.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),de.copy(N))}function ne(N,re){let te=c.get(re);te===void 0&&(te=new WeakMap,c.set(re,te));let xe=te.get(N);xe===void 0&&(xe=i.getUniformBlockIndex(re,N.name),i.uniformBlockBinding(re,xe,xe),te.set(N,xe))}function ie(N,re,te){let fe=c.get(re).get(N);l[fe]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,te),l[fe]=te)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},J=null,oe={},u={},l={},f=new WeakMap,m=[],v=null,p=!1,g=null,y=null,E=null,M=null,A=null,x=null,_=null,b=new Te(0,0,0),P=0,C=!1,D=null,I=null,W=null,L=null,X=null,Q.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:Fe,bindFramebuffer:gt,drawBuffers:ke,useProgram:lt,setBlending:Rt,setMaterial:wt,setFlipSided:Ze,setCullFace:pt,setLineWidth:ln,setPolygonOffset:B,setScissorTest:le,activeTexture:Re,bindTexture:Ve,unbindTexture:k,compressedTexImage2D:rt,compressedTexImage3D:nt,texImage2D:S,texImage3D:$,pixelStorei:ae,getParameter:ue,updateUBOMapping:ne,uniformBlockBinding:ie,texStorage2D:We,texStorage3D:R,texSubImage2D:et,texSubImage3D:be,compressedTexSubImage2D:It,compressedTexSubImage3D:Oe,scissor:me,viewport:ye,reset:ve}}function Tx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,v=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return p?new OffscreenCanvas(R,S):Dr("canvas")}function y(R,S,$){let ue=1,ae=We(R);if((ae.width>$||ae.height>$)&&(ue=$/Math.max(ae.width,ae.height)),ue<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let me=Math.floor(ue*ae.width),ye=Math.floor(ue*ae.height);u===void 0&&(u=g(me,ye));let ne=S?g(me,ye):u;return ne.width=me,ne.height=ye,ne.getContext("2d").drawImage(R,0,0,me,ye),ze("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+me+"x"+ye+")."),ne}else return"data"in R&&ze("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),R;return R}function E(R){return R.generateMipmaps}function M(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(R,S,$,ue,ae,me=!1){if(R!==null){if(i[R]!==void 0)return i[R];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ye;ue&&(ye=e.get("EXT_texture_norm16"),ye||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=S;if(S===i.RED&&($===i.FLOAT&&(ne=i.R32F),$===i.HALF_FLOAT&&(ne=i.R16F),$===i.UNSIGNED_BYTE&&(ne=i.R8),$===i.UNSIGNED_SHORT&&ye&&(ne=ye.R16_EXT),$===i.SHORT&&ye&&(ne=ye.R16_SNORM_EXT)),S===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(ne=i.R8UI),$===i.UNSIGNED_SHORT&&(ne=i.R16UI),$===i.UNSIGNED_INT&&(ne=i.R32UI),$===i.BYTE&&(ne=i.R8I),$===i.SHORT&&(ne=i.R16I),$===i.INT&&(ne=i.R32I)),S===i.RG&&($===i.FLOAT&&(ne=i.RG32F),$===i.HALF_FLOAT&&(ne=i.RG16F),$===i.UNSIGNED_BYTE&&(ne=i.RG8),$===i.UNSIGNED_SHORT&&ye&&(ne=ye.RG16_EXT),$===i.SHORT&&ye&&(ne=ye.RG16_SNORM_EXT)),S===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(ne=i.RG8UI),$===i.UNSIGNED_SHORT&&(ne=i.RG16UI),$===i.UNSIGNED_INT&&(ne=i.RG32UI),$===i.BYTE&&(ne=i.RG8I),$===i.SHORT&&(ne=i.RG16I),$===i.INT&&(ne=i.RG32I)),S===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),$===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),$===i.UNSIGNED_INT&&(ne=i.RGB32UI),$===i.BYTE&&(ne=i.RGB8I),$===i.SHORT&&(ne=i.RGB16I),$===i.INT&&(ne=i.RGB32I)),S===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),$===i.UNSIGNED_INT&&(ne=i.RGBA32UI),$===i.BYTE&&(ne=i.RGBA8I),$===i.SHORT&&(ne=i.RGBA16I),$===i.INT&&(ne=i.RGBA32I)),S===i.RGB&&($===i.UNSIGNED_SHORT&&ye&&(ne=ye.RGB16_EXT),$===i.SHORT&&ye&&(ne=ye.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),S===i.RGBA){let ie=me?Lr:tt.getTransfer(ae);$===i.FLOAT&&(ne=i.RGBA32F),$===i.HALF_FLOAT&&(ne=i.RGBA16F),$===i.UNSIGNED_BYTE&&(ne=ie===dt?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&ye&&(ne=ye.RGBA16_EXT),$===i.SHORT&&ye&&(ne=ye.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(R,S){let $;return R?S===null||S===Un||S===hs?$=i.DEPTH24_STENCIL8:S===An?$=i.DEPTH32F_STENCIL8:S===Js&&($=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Un||S===hs?$=i.DEPTH_COMPONENT24:S===An?$=i.DEPTH_COMPONENT32F:S===Js&&($=i.DEPTH_COMPONENT16),$}function b(R,S){return E(R)===!0||R.isFramebufferTexture&&R.minFilter!==Lt&&R.minFilter!==hn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function P(R){let S=new WeakRef(R);n.get(R).__ref=S,m.add(S),v.register(R,S,S)}function C(R){let S=n.get(R).__ref;S!==void 0&&(m.delete(S),v.unregister(S))}function D(R){W(R.target)}function I(R){L(R.target)}function W(R){R.removeEventListener("dispose",D),C(R),Y(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function L(R){R.removeEventListener("dispose",I),C(R),ce(R)}function X(){for(let R of m){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?L(S):W(S))}m.clear(),d.clear()}function Y(R){let S=n.get(R);if(S.__webglInit===void 0)return;let $=R.source,ue=f.get($);if(ue){let ae=ue[S.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&q(R),Object.keys(ue).length===0&&f.delete($)}n.remove(R)}function q(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let $=R.source,ue=f.get($);delete ue[S.__cacheKey],a.memory.textures--}function ce(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let $=R.depthTexture;if($&&$.renderTarget===R&&W($),R.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(S.__webglFramebuffer[ae]))for(let me=0;me<S.__webglFramebuffer[ae].length;me++)i.deleteFramebuffer(S.__webglFramebuffer[ae][me]);else i.deleteFramebuffer(S.__webglFramebuffer[ae]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ae])}else{if(Array.isArray(S.__webglFramebuffer))for(let ae=0;ae<S.__webglFramebuffer.length;ae++)i.deleteFramebuffer(S.__webglFramebuffer[ae]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ae=0;ae<S.__webglColorRenderbuffer.length;ae++)S.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ae]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ue=R.textures;for(let ae=0,me=ue.length;ae<me;ae++){let ye=n.get(ue[ae]);ye.__webglTexture&&(i.deleteTexture(ye.__webglTexture),a.memory.textures--),n.remove(ue[ae])}n.remove(R)}let V=0;function J(){V=0}function oe(){return V}function Me(R){V=R}function Ue(){let R=V;return R>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,R}function Q(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function de(R,S){let $=n.get(R);if(R.isVideoTexture&&It(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&$.__version!==R.version){let ue=R.image;if(ue===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{wt($,R,S);return}}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+S)}function we(R,S){let $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){wt($,R,S);return}else R.isExternalTexture&&($.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+S)}function Ae(R,S){let $=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&$.__version!==R.version){wt($,R,S);return}t.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+S)}function _e(R,S){let $=n.get(R);if(R.version>0&&$.__version!==R.version){Ze($,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+S)}let Fe={[ks]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[Do]:i.MIRRORED_REPEAT},gt={[Lt]:i.NEAREST,[Nd]:i.NEAREST_MIPMAP_NEAREST,[sa]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[nl]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},ke={[Fd]:i.NEVER,[kh]:i.ALWAYS,[Od]:i.LESS,[Nh]:i.LEQUAL,[Bd]:i.EQUAL,[Uh]:i.GEQUAL,[zd]:i.GREATER,[Vd]:i.NOTEQUAL};function lt(R,S){if(S.type===An&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===hn||S.magFilter===nl||S.magFilter===sa||S.magFilter===mi||S.minFilter===hn||S.minFilter===nl||S.minFilter===sa||S.minFilter===mi)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Fe[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Fe[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Fe[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,gt[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,gt[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ke[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Lt||S.minFilter!==sa&&S.minFilter!==mi||S.type===An&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ht(R,S){let $=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",D),P(S));let ue=S.source,ae=f.get(ue);ae===void 0&&(ae={},f.set(ue,ae));let me=Q(S);if(me!==R.__cacheKey){ae[me]===void 0&&(ae[me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ae[me].usedTimes++;let ye=ae[R.__cacheKey];ye!==void 0&&(ae[R.__cacheKey].usedTimes--,ye.usedTimes===0&&q(S)),R.__cacheKey=me,R.__webglTexture=ae[me].texture}return $}function Ye(R,S,$){return Math.floor(Math.floor(R/$)/S)}function Rt(R,S,$,ue){let me=R.updateRanges;if(me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,$,ue,S.data);else{me.sort((N,re)=>N.start-re.start);let ye=0;for(let N=1;N<me.length;N++){let re=me[ye],te=me[N],xe=re.start+re.count,fe=Ye(te.start,S.width,4),ge=Ye(re.start,S.width,4);te.start<=xe+1&&fe===ge&&Ye(te.start+te.count-1,S.width,4)===fe?re.count=Math.max(re.count,te.start+te.count-re.start):(++ye,me[ye]=te)}me.length=ye+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let N=0,re=me.length;N<re;N++){let te=me[N],xe=Math.floor(te.start/4),fe=Math.ceil(te.count/4),ge=xe%S.width,Le=Math.floor(xe/S.width),H=fe,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(i.TEXTURE_2D,0,ge,Le,H,he,$,ue,S.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function wt(R,S,$){let ue=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ue=i.TEXTURE_3D);let ae=ht(R,S),me=S.source;t.bindTexture(ue,R.__webglTexture,i.TEXTURE0+$);let ye=n.get(me);if(me.version!==ye.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let he=tt.getPrimaries(tt.workingColorSpace),Ce=S.colorSpace===Fn?null:tt.getPrimaries(S.colorSpace),Xe=S.colorSpace===Fn||he===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ie=y(S.image,!1,s.maxTextureSize);ie=Oe(S,ie);let ve=r.convert(S.format,S.colorSpace),N=r.convert(S.type),re=x(S.internalFormat,ve,N,S.normalized,S.colorSpace,S.isVideoTexture);lt(ue,S);let te,xe=S.mipmaps,fe=S.isVideoTexture!==!0,ge=ye.__version===void 0||ae===!0,Le=me.dataReady,H=b(S,ie);if(S.isDepthTexture)re=_(S.format===gi,S.type),ge&&(fe?t.texStorage2D(i.TEXTURE_2D,1,re,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,re,ie.width,ie.height,0,ve,N,null));else if(S.isDataTexture)if(xe.length>0){fe&&ge&&t.texStorage2D(i.TEXTURE_2D,H,re,xe[0].width,xe[0].height);for(let he=0,Ce=xe.length;he<Ce;he++)te=xe[he],fe?Le&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,te.width,te.height,ve,N,te.data):t.texImage2D(i.TEXTURE_2D,he,re,te.width,te.height,0,ve,N,te.data);S.generateMipmaps=!1}else fe?(ge&&t.texStorage2D(i.TEXTURE_2D,H,re,ie.width,ie.height),Le&&Rt(S,ie,ve,N)):t.texImage2D(i.TEXTURE_2D,0,re,ie.width,ie.height,0,ve,N,ie.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){fe&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,H,re,xe[0].width,xe[0].height,ie.depth);for(let he=0,Ce=xe.length;he<Ce;he++)if(te=xe[he],S.format!==kn)if(ve!==null)if(fe){if(Le)if(S.layerUpdates.size>0){let Xe=Hh(te.width,te.height,S.format,S.type);for(let Z of S.layerUpdates){let ct=te.data.subarray(Z*Xe/te.data.BYTES_PER_ELEMENT,(Z+1)*Xe/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Z,te.width,te.height,1,ve,ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,te.width,te.height,ie.depth,ve,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,re,te.width,te.height,ie.depth,0,te.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,te.width,te.height,ie.depth,ve,N,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,re,te.width,te.height,ie.depth,0,ve,N,te.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{fe&&ge&&t.texStorage2D(i.TEXTURE_2D,H,re,xe[0].width,xe[0].height);for(let he=0,Ce=xe.length;he<Ce;he++)te=xe[he],S.format!==kn?ve!==null?fe?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,te.width,te.height,ve,te.data):t.compressedTexImage2D(i.TEXTURE_2D,he,re,te.width,te.height,0,te.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Le&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,te.width,te.height,ve,N,te.data):t.texImage2D(i.TEXTURE_2D,he,re,te.width,te.height,0,ve,N,te.data)}else if(S.isDataArrayTexture)if(fe){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,H,re,ie.width,ie.height,ie.depth),Le)if(S.layerUpdates.size>0){let he=Hh(ie.width,ie.height,S.format,S.type);for(let Ce of S.layerUpdates){let Xe=ie.data.subarray(Ce*he/ie.data.BYTES_PER_ELEMENT,(Ce+1)*he/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ce,ie.width,ie.height,1,ve,N,Xe)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ve,N,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,ie.width,ie.height,ie.depth,0,ve,N,ie.data);else if(S.isData3DTexture)fe?(ge&&t.texStorage3D(i.TEXTURE_3D,H,re,ie.width,ie.height,ie.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ve,N,ie.data)):t.texImage3D(i.TEXTURE_3D,0,re,ie.width,ie.height,ie.depth,0,ve,N,ie.data);else if(S.isFramebufferTexture){if(ge)if(fe)t.texStorage2D(i.TEXTURE_2D,H,re,ie.width,ie.height);else{let he=ie.width,Ce=ie.height;for(let Xe=0;Xe<H;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,re,he,Ce,0,ve,N,null),he>>=1,Ce>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let he=i.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),ie.parentNode!==he){he.appendChild(ie),d.add(S),he.onpaint=Ce=>{let Xe=Ce.changedElements;for(let Z of d)Xe.includes(Z.image)&&(Z.needsUpdate=!0)},he.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{let Xe=i.RGBA,Z=i.RGBA,ct=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Xe,Z,ct,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(fe&&ge){let he=We(xe[0]);t.texStorage2D(i.TEXTURE_2D,H,re,he.width,he.height)}for(let he=0,Ce=xe.length;he<Ce;he++)te=xe[he],fe?Le&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ve,N,te):t.texImage2D(i.TEXTURE_2D,he,re,ve,N,te);S.generateMipmaps=!1}else if(fe){if(ge){let he=We(ie);t.texStorage2D(i.TEXTURE_2D,H,re,he.width,he.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,N,ie)}else t.texImage2D(i.TEXTURE_2D,0,re,ve,N,ie);E(S)&&S.mipmapsAutoUpdate===!0&&M(ue),ye.__version=me.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function Ze(R,S,$){if(S.image.length!==6)return;let ue=ht(R,S),ae=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+$);let me=n.get(ae);if(ae.version!==me.__version||ue===!0){t.activeTexture(i.TEXTURE0+$);let ye=tt.getPrimaries(tt.workingColorSpace),ne=S.colorSpace===Fn?null:tt.getPrimaries(S.colorSpace),ie=S.colorSpace===Fn||ye===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ve=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,re=[];for(let Z=0;Z<6;Z++)!ve&&!N?re[Z]=y(S.image[Z],!0,s.maxCubemapSize):re[Z]=N?S.image[Z].image:S.image[Z],re[Z]=Oe(S,re[Z]);let te=re[0],xe=r.convert(S.format,S.colorSpace),fe=r.convert(S.type),ge=x(S.internalFormat,xe,fe,S.normalized,S.colorSpace),Le=S.isVideoTexture!==!0,H=me.__version===void 0||ue===!0,he=ae.dataReady,Ce=b(S,te);lt(i.TEXTURE_CUBE_MAP,S);let Xe;if(S.isDepthTexture){if(ge=_(S.format===gi,S.type),H)if(Le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,te.width,te.height);else for(let Z=0;Z<6;Z++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ge,te.width,te.height,0,xe,fe,null)}else if(ve){Le&&H&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,ge,te.width,te.height);for(let Z=0;Z<6;Z++){Xe=re[Z].mipmaps;for(let ct=0;ct<Xe.length;ct++){let it=Xe[ct];S.format!==kn?xe!==null?Le?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,0,0,it.width,it.height,xe,it.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,ge,it.width,it.height,0,it.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,0,0,it.width,it.height,xe,fe,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,ge,it.width,it.height,0,xe,fe,it.data)}}}else{if(Xe=S.mipmaps,Le&&H){Xe.length>0&&Ce++;let Z=We(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,ge,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(N){Le?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,re[Z].width,re[Z].height,xe,fe,re[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ge,re[Z].width,re[Z].height,0,xe,fe,re[Z].data);for(let ct=0;ct<Xe.length;ct++){let Ot=Xe[ct].image[Z].image;Le?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,0,0,Ot.width,Ot.height,xe,fe,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,ge,Ot.width,Ot.height,0,xe,fe,Ot.data)}}else{Le?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,xe,fe,re[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,ge,xe,fe,re[Z]);for(let ct=0;ct<Xe.length;ct++){let it=Xe[ct];Le?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,0,0,xe,fe,it.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,ge,xe,fe,it.image[Z])}}}E(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),me.__version=ae.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function pt(R,S,$,ue,ae,me){let ye=r.convert($.format,$.colorSpace),ne=r.convert($.type),ie=x($.internalFormat,ye,ne,$.normalized,$.colorSpace),ve=n.get(S),N=n.get($);if(N.__renderTarget=S,!ve.__hasExternalTextures){let re=Math.max(1,S.width>>me),te=Math.max(1,S.height>>me);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,me,ie,re,te,S.depth,0,ye,ne,null):t.texImage2D(ae,me,ie,re,te,0,ye,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),be(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ae,N.__webglTexture,0,et(S)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,ae,N.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ln(R,S,$){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let ue=S.depthTexture,ae=ue&&ue.isDepthTexture?ue.type:null,me=_(S.stencilBuffer,ae),ye=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(S),me,S.width,S.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(S),me,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,me,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,R)}else{let ue=S.textures;for(let ae=0;ae<ue.length;ae++){let me=ue[ae],ye=r.convert(me.format,me.colorSpace),ne=r.convert(me.type),ie=x(me.internalFormat,ye,ne,me.normalized,me.colorSpace);be(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(S),ie,S.width,S.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(S),ie,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ie,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function B(R,S,$){let ue=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(S.depthTexture);ae.__renderTarget=S;let me=ue?S.depthTexture.image[0]:S.depthTexture.image;(!ae.__webglTexture||me.width!==S.width||me.height!==S.height)&&(me.width=S.width,me.height=S.height,S.depthTexture.needsUpdate=!0),ue?_e(S.depthTexture,0):de(S.depthTexture,0);let ye=ae.__webglTexture,ne=et(S),ie=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,ve=S.depthTexture.format===gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ci)be(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ie,ye,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ie,ye,0);else if(S.depthTexture.format===gi)be(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ie,ye,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ie,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(R){let S=n.get(R),$=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let ue=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ue){let ae=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ue.removeEventListener("dispose",ae)};ue.addEventListener("dispose",ae),S.__depthDisposeCallback=ae}S.__boundDepthTexture=ue}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if($)for(let ue=0;ue<6;ue++)B(S.__webglFramebuffer[ue],R,ue);else R.texture.mipmaps.length>0?B(S.__webglFramebuffer[0],R,0):B(S.__webglFramebuffer,R,0);else if($){S.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ue]),S.__webglDepthbuffer[ue]===void 0)S.__webglDepthbuffer[ue]=i.createRenderbuffer(),ln(S.__webglDepthbuffer[ue],R,!1);else{let ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=S.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,me)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ln(S.__webglDepthbuffer,R,!1);else{let ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(R,S,$){let ue=n.get(R);S!==void 0&&pt(ue.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&le(R)}function Ve(R){let S=R.texture,$=n.get(R),ue=n.get(S);R.addEventListener("dispose",I),P(R);let ae=R.textures,me=R.isWebGLCubeRenderTarget===!0,ye=ae.length>1;if(ye||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=S.version,a.memory.textures++),me){$.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(S.mipmaps.length>0){$.__webglFramebuffer[ne]=[];for(let ie=0;ie<S.mipmaps.length;ie++)$.__webglFramebuffer[ne][ie]=i.createFramebuffer()}else $.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(S.mipmaps.length>0){$.__webglFramebuffer=[];for(let ne=0;ne<S.mipmaps.length;ne++)$.__webglFramebuffer[ne]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(ye)for(let ne=0,ie=ae.length;ne<ie;ne++){let ve=n.get(ae[ne]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&be(R)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ne=0;ne<ae.length;ne++){let ie=ae[ne];$.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[ne]);let ve=r.convert(ie.format,ie.colorSpace),N=r.convert(ie.type),re=x(ie.internalFormat,ve,N,ie.normalized,ie.colorSpace,R.isXRRenderTarget===!0),te=et(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,re,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,$.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),ln($.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),lt(i.TEXTURE_CUBE_MAP,S);for(let ne=0;ne<6;ne++)if(S.mipmaps.length>0)for(let ie=0;ie<S.mipmaps.length;ie++)pt($.__webglFramebuffer[ne][ie],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else pt($.__webglFramebuffer[ne],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);E(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let ne=0,ie=ae.length;ne<ie;ne++){let ve=ae[ne],N=n.get(ve),re=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(re=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,N.__webglTexture),lt(re,ve),pt($.__webglFramebuffer,R,ve,i.COLOR_ATTACHMENT0+ne,re,0),E(ve)&&M(re)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ne=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,ue.__webglTexture),lt(ne,S),S.mipmaps.length>0)for(let ie=0;ie<S.mipmaps.length;ie++)pt($.__webglFramebuffer[ie],R,S,i.COLOR_ATTACHMENT0,ne,ie);else pt($.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,ne,0);E(S)?M(ne):S.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&le(R)}function k(R){let S=R.textures;for(let $=0,ue=S.length;$<ue;$++){let ae=S[$];if(E(ae)&&ae.mipmapsAutoUpdate===!0){let me=A(R),ye=n.get(ae).__webglTexture;t.bindTexture(me,ye),M(me),t.unbindTexture()}}}let rt=[];function nt(R){if(R.samples>0){if(be(R)===!1){let S=R.textures,$=R.width,ue=R.height,ae=i.COLOR_BUFFER_BIT,me=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(R),ne=S.length>1;if(ne)for(let ve=0;ve<S.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ve=0;ve<S.length;ve++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[ve]);let N=n.get(S[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,$,ue,0,0,$,ue,ae,i.NEAREST),l===!0&&(rt.length=0,rt.push(i.COLOR_ATTACHMENT0+ve),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&rt.push(me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let ve=0;ve<S.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,ye.__webglColorRenderbuffer[ve]);let N=n.get(S[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function et(R){return Math.min(s.maxSamples,R.samples)}function be(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function It(R){let S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function Oe(R,S){let $=R.colorSpace,ue=R.format,ae=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||$!==Ir&&$!==Fn&&(tt.getTransfer($)===dt?(ue!==kn||ae!==pn)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",$)),S}function We(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ue,this.resetTextureUnits=J,this.getTextureUnits=oe,this.setTextureUnits=Me,this.setTexture2D=de,this.setTexture2DArray=we,this.setTexture3D=Ae,this.setTextureCube=_e,this.rebindTextures=Re,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=be,this.dispose=X}function Ax(i,e){function t(n,s=Fn){let r,a=tt.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ph)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ah)return i.BYTE;if(n===Ch)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===il)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Ct)return i.HALF_FLOAT;if(n===Ih)return i.ALPHA;if(n===Lh)return i.RGB;if(n===kn)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===gi)return i.DEPTH_STENCIL;if(n===al)return i.RED;if(n===ol)return i.RED_INTEGER;if(n===Vi)return i.RG;if(n===ll)return i.RG_INTEGER;if(n===cl)return i.RGBA_INTEGER;if(n===ra||n===aa||n===oa||n===la)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hl||n===ul||n===dl||n===fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===ml||n===gl||n===_l||n===vl||n===ca||n===xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pl||n===ml)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===gl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===_l)return r.COMPRESSED_R11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ca)return r.COMPRESSED_RG11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===bl||n===yl||n===Sl||n===Ml||n===wl||n===El||n===Tl||n===Al||n===Cl||n===Rl||n===Pl||n===Il||n===Ll||n===Dl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ml)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===wl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Tl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Il)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ll)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nl||n===Ul||n===kl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Nl)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===Ol||n===ha||n===Bl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Cx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Kh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:Cx,fragmentShader:Rx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new bn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qh=class extends Hn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,v=typeof XRWebGLBinding<"u",p=new Kh,g={},y=t.getContextAttributes(),E=null,M=null,A=[],x=[],_=new De,b=null,P=null,C=new zt;C.viewport=new vt;let D=new zt;D.viewport=new vt;let I=[C,D],W=new Ko,L=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let de=A[Q];return de===void 0&&(de=new Vs,A[Q]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Q){let de=A[Q];return de===void 0&&(de=new Vs,A[Q]=de),de.getGripSpace()},this.getHand=function(Q){let de=A[Q];return de===void 0&&(de=new Vs,A[Q]=de),de.getHandSpace()};function Y(Q){let de=x.indexOf(Q.inputSource);if(de===-1)return;let we=A[de];we!==void 0&&(we.update(Q.inputSource,Q.frame,c||a),we.dispatchEvent({type:Q.type,data:Q.inputSource}))}function q(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ce);for(let Q=0;Q<A.length;Q++){let de=x[Q];de!==null&&(x[Q]=null,A[Q].disconnect(de))}L=null,X=null,p.reset();for(let Q in g)delete g[Q];if(e.setRenderTarget(E),f=null,u=null,d=null,s=null,M=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),P!==null){let Q=P.camera;Q.fov=P.fov,Q.zoom=P.zoom,Q.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ce),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ae=null,_e=null;y.depth&&(_e=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=y.stencil?gi:ci,Ae=y.stencil?hs:Un);let Fe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Fe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Mt(u.textureWidth,u.textureHeight,{format:kn,type:pn,depthTexture:new fi(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let we={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Mt(f.framebufferWidth,f.framebufferHeight,{format:kn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ce(Q){for(let de=0;de<Q.removed.length;de++){let we=Q.removed[de],Ae=x.indexOf(we);Ae>=0&&(x[Ae]=null,A[Ae].disconnect(we))}for(let de=0;de<Q.added.length;de++){let we=Q.added[de],Ae=x.indexOf(we);if(Ae===-1){for(let Fe=0;Fe<A.length;Fe++)if(Fe>=x.length){x.push(we),Ae=Fe;break}else if(x[Fe]===null){x[Fe]=we,Ae=Fe;break}if(Ae===-1)break}let _e=A[Ae];_e&&_e.connect(we)}}function V(Q,de){de===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(de.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let de=Q.near,we=Q.far;p.texture!==null&&(p.depthNear>0&&(de=p.depthNear),p.depthFar>0&&(we=p.depthFar)),W.near=D.near=C.near=de,W.far=D.far=C.far=we,(L!==W.near||X!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),L=W.near,X=W.far),W.layers.mask=Q.layers.mask|6,C.layers.mask=W.layers.mask&-5,D.layers.mask=W.layers.mask&-3;let Ae=Q.parent,_e=W.cameras;V(W,Ae);for(let Fe=0;Fe<_e.length;Fe++)V(_e[Fe],Ae);W.projectionMatrix.copy(C.projectionMatrix),W.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&Q.isPerspectiveCamera&&(P={camera:Q,fov:Q.fov,zoom:Q.zoom}),J(Q,W,Ae)};function J(Q,de,we){we===null?Q.matrix.copy(de.matrixWorld):(Q.matrix.copy(we.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(de.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Uo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(W)},this.getCameraTexture=function(Q){return g[Q]};let oe=null;function Me(Q,de){if(h=de.getViewerPose(c||a),m=de,h!==null){let we=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ae=!1;we.length!==W.cameras.length&&(W.cameras.length=0,Ae=!0);for(let ke=0;ke<we.length;ke++){let lt=we[ke],ht=null;if(f!==null)ht=f.getViewport(lt);else{let Rt=d.getViewSubImage(u,lt);ht=Rt.viewport,ke===0&&(e.setRenderTargetTextures(M,Rt.colorTexture,Rt.depthStencilTexture),e.setRenderTarget(M))}let Ye=I[ke];Ye===void 0&&(Ye=new zt,Ye.layers.enable(ke),Ye.viewport=new vt,I[ke]=Ye),Ye.matrix.fromArray(lt.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(lt.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(ht.x,ht.y,ht.width,ht.height),ke===0&&(W.matrix.copy(Ye.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Ae===!0&&W.cameras.push(Ye)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let ke=d.getDepthInformation(we[0]);ke&&ke.isValid&&ke.texture&&p.init(ke,s.renderState)}if(_e&&_e.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let ke=0;ke<we.length;ke++){let lt=we[ke].camera;if(lt){let ht=g[lt];ht||(ht=new zr,g[lt]=ht);let Ye=d.getCameraImage(lt);ht.sourceTexture=Ye}}}}for(let we=0;we<A.length;we++){let Ae=x[we],_e=A[we];Ae!==null&&_e!==void 0&&_e.update(Ae,de,c||a)}oe&&oe(Q,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),m=null}let Ue=new xf;Ue.setAnimationLoop(Me),this.setAnimationLoop=function(Q){oe=Q},this.dispose=function(){}}},Px=new st,Rf=new $e;Rf.set(-1,0,0,0,1,0,0,0,1);function Ix(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,zh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,y,E,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,y,E):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Gt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Gt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=e.get(g),E=y.envMap,M=y.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(Px.makeRotationFromEuler(M)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Rf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,E){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=E*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Gt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let y=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Lx(i,e,t,n){let s={},r={};function a(y,E){let M=E.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,E){let M=s[y.id];M===void 0&&(m(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",p));let A=E.program;n.updateUBOMapping(y,A);let x=e.render.frame;r[y.id]!==x&&(c(y),r[y.id]=x)}function l(y){let E=i.createBuffer(),M=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let x=0,_=M.length;x<_;x++){let b=M[x];if(Array.isArray(b))for(let P=0,C=b.length;P<C;P++)h(b[P],x,P,A);else h(b,x,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,E,M,A){if(u(y,E,M,A)===!0){let x=y.__offset,_=y.value;if(Array.isArray(_)){let b=0;for(let P=0;P<_.length;P++){let C=_[P],D=v(C,!0);d(C,y.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,x,y.__data)}}function d(y,E,M){typeof y=="number"||typeof y=="boolean"?E[M]=y:y.isMatrix3?(E[M]=y.elements[0],E[M+1]=y.elements[1],E[M+2]=y.elements[2],E[M+3]=0,E[M+4]=y.elements[3],E[M+5]=y.elements[4],E[M+6]=y.elements[5],E[M+7]=0,E[M+8]=y.elements[6],E[M+9]=y.elements[7],E[M+10]=y.elements[8],E[M+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-M),M):y.toArray(E,M)}function u(y,E,M,A){let x=y.value,_=E+"_"+M;if(Array.isArray(x)){A[_]===void 0&&(A[_]=[]);let b=A[_],P=!1;for(let C=0;C<x.length;C++)f(x[C],b,C)===!0&&(P=!0);return P}return f(x,A,_)}function f(y,E,M){if(E[M]===void 0)return typeof y=="number"||typeof y=="boolean"?E[M]=y:ArrayBuffer.isView(y)?E[M]=y.slice():E[M]=y.clone(),!0;{let A=E[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return E[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function m(y){let E=y.uniforms,M=0,A=16;for(let _=0,b=E.length;_<b;_++){let P=Array.isArray(E[_])?E[_]:[E[_]];for(let C=0,D=P.length;C<D;C++){let I=P[C],W=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(E[_])||Array.isArray(I.value),X=M;for(let q=0,ce=W.length;q<ce;q++){let V=W[q],J=v(V,L),oe=M%A,Me=oe%J.boundary,Ue=oe+Me;M+=Me,Ue!==0&&A-Ue<J.storage&&(M+=A-Ue),q===0&&(X=M),M+=J.storage}let Y=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new Y((M-X)/Float32Array.BYTES_PER_ELEMENT),I.__offset=X}}let x=M%A;return x>0&&(M+=A-x),y.__size=M,y.__cache={},this}function v(y,E){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(y){let E=y.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var Dx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function Nx(){return $n===null&&($n=new Fr(Dx,16,16,Vi,Ct),$n.name="DFG_LUT",$n.minFilter=hn,$n.magFilter=hn,$n.wrapS=Gn,$n.wrapT=Gn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var Hl=class{constructor(e={}){let{canvas:t=Hd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=pn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=f,p=new Set([cl,ll,ol]),g=new Set([pn,Un,Js,hs,sl,rl]),y=new Uint32Array(4),E=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,x=null,_=[],b=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,I=null,W=null,L=null,X=null;this._outputColorSpace=Ft;let Y=0,q=0,ce=null,V=-1,J=null,oe=new vt,Me=new vt,Ue=null,Q=new Te(0),de=0,we=t.width,Ae=t.height,_e=1,Fe=null,gt=null,ke=new vt(0,0,we,Ae),lt=new vt(0,0,we,Ae),ht=!1,Ye=new Di,Rt=new Bo,wt=!1,Ze=!1,pt=new st,ln=new U,B=new vt,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Ve(){return ce===null?_e:1}let k=n;function rt(w,O){return t.getContext(w,O)}let nt,et,be,It,Oe,We,R,S,$,ue,ae,me,ye,ne,ie,ve,N,re,te,xe,fe,ge,Le;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Z,!1),k===null){let O="webgl2";if(k=rt(O,w),k===null)throw rt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}H()}catch(w){throw t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),He("WebGLRenderer: "+w.message),w}function H(){nt=new X_(k),nt.init(),fe=new Ax(k,nt),et=new N_(k,nt,e,fe),be=new Ex(k,nt),et.reversedDepthBuffer&&u&&be.buffers.depth.setReversed(!0),W=k.createFramebuffer(),L=k.createFramebuffer(),X=k.createFramebuffer(),It=new j_(k),Oe=new ux,We=new Tx(k,nt,be,Oe,et,fe,It),R=new W_(C),S=new Zm(k),ge=new L_(k,S),$=new q_(k,S,It,ge),ue=new Z_(k,$,S,ge,It),re=new Y_(k,et,We),ie=new U_(Oe),ae=new hx(C,R,nt,et,ge,ie),me=new Ix(C,Oe),ye=new fx,ne=new xx(nt),N=new I_(C,R,be,ue,m,l),ve=new wx(C,ue,et),Le=new Lx(k,It,et,be),te=new D_(k,nt,It),xe=new $_(k,nt,It),It.programs=ae.programs,C.capabilities=et,C.extensions=nt,C.properties=Oe,C.renderLists=ye,C.shadowMap=ve,C.state=be,C.info=It}v!==pn&&(P=new K_(v,t.width,t.height,o,s,r));let he=new Qh(C,k);this.xr=he,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let w=nt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=nt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(w){w!==void 0&&(_e=w,this.setSize(we,Ae,!1))},this.getSize=function(w){return w.set(we,Ae)},this.setSize=function(w,O,K=!0){if(he.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}we=w,Ae=O,t.width=Math.floor(w*_e),t.height=Math.floor(O*_e),K===!0&&(t.style.width=w+"px",t.style.height=O+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(we*_e,Ae*_e).floor()},this.setDrawingBufferSize=function(w,O,K){we=w,Ae=O,_e=K,t.width=Math.floor(w*K),t.height=Math.floor(O*K),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(v===pn){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(oe)},this.getViewport=function(w){return w.copy(ke)},this.setViewport=function(w,O,K,G){w.isVector4?ke.set(w.x,w.y,w.z,w.w):ke.set(w,O,K,G),be.viewport(oe.copy(ke).multiplyScalar(Ve()).round())},this.getScissor=function(w){return w.copy(lt)},this.setScissor=function(w,O,K,G){w.isVector4?lt.set(w.x,w.y,w.z,w.w):lt.set(w,O,K,G),be.scissor(Me.copy(lt).multiplyScalar(Ve()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(w){be.setScissorTest(ht=w)},this.setOpaqueSort=function(w){Fe=w},this.setTransparentSort=function(w){gt=w},this.getClearColor=function(w){return w.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,K=!0){let G=0;if(w){let T=!1;if(ce!==null){let F=ce.texture.format;T=p.has(F)}if(T){let F=ce.texture.type,z=g.has(F),ee=N.getClearColor(),se=N.getClearAlpha(),pe=ee.r,Be=ee.g,Je=ee.b;z?(y[0]=pe,y[1]=Be,y[2]=Je,y[3]=se,k.clearBufferuiv(k.COLOR,0,y)):(E[0]=pe,E[1]=Be,E[2]=Je,E[3]=se,k.clearBufferiv(k.COLOR,0,E))}else G|=k.COLOR_BUFFER_BIT}O&&(G|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(G|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&k.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),I=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Z,!1),N.dispose(),ye.dispose(),ne.dispose(),We.dispose(),Oe.dispose(),R.dispose(),ue.dispose(),$.dispose(),ge.dispose(),Le.dispose(),ae.dispose(),he.dispose(),he.removeEventListener("sessionstart",_r),he.removeEventListener("sessionend",Ne),ti.stop()};function Ce(w){w.preventDefault(),Oh("WebGLRenderer: Context Lost."),D=!0}function Xe(){Oh("WebGLRenderer: Context Restored."),D=!1;let w=It.autoReset,O=ve.enabled,K=ve.autoUpdate,G=ve.needsUpdate,T=ve.type;H(),It.autoReset=w,ve.enabled=O,ve.autoUpdate=K,ve.needsUpdate=G,ve.type=T}function Z(w){He("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ct(w){let O=w.target;O.removeEventListener("dispose",ct),it(O)}function it(w){Ot(w),Oe.remove(w)}function Ot(w){let O=Oe.get(w).programs;O!==void 0&&(O.forEach(function(K){ae.releaseProgram(K)}),w.isShaderMaterial&&ae.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,K,G,T,F){O===null&&(O=le);let z=T.isMesh&&T.matrixWorld.determinantAffine()<0,ee=Dc(w,O,K,G,T);be.setMaterial(G,z);let se=K.index,pe=1;if(G.wireframe===!0){if(se=$.getWireframeAttribute(K),se===void 0)return;pe=2}let Be=K.drawRange,Je=K.attributes.position,Pe=Be.start*pe,at=(Be.start+Be.count)*pe;F!==null&&(Pe=Math.max(Pe,F.start*pe),at=Math.min(at,(F.start+F.count)*pe)),se!==null?(Pe=Math.max(Pe,0),at=Math.min(at,se.count)):Je!=null&&(Pe=Math.max(Pe,0),at=Math.min(at,Je.count));let Nt=at-Pe;if(Nt<0||Nt===1/0)return;ge.setup(T,G,ee,K,se);let xt,_t=te;if(se!==null&&(xt=S.get(se),_t=xe,_t.setIndex(xt)),T.isMesh)G.wireframe===!0?(be.setLineWidth(G.wireframeLinewidth*Ve()),_t.setMode(k.LINES)):_t.setMode(k.TRIANGLES);else if(T.isLine){let tn=G.linewidth;tn===void 0&&(tn=1),be.setLineWidth(tn*Ve()),T.isLineSegments?_t.setMode(k.LINES):T.isLineLoop?_t.setMode(k.LINE_LOOP):_t.setMode(k.LINE_STRIP)}else T.isPoints?_t.setMode(k.POINTS):T.isSprite&&_t.setMode(k.TRIANGLES);if(T.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))_t.renderMultiDraw(T._multiDrawStarts,T._multiDrawCounts,T._multiDrawCount);else{let tn=T._multiDrawStarts,Ie=T._multiDrawCounts,cn=T._multiDrawCount,ft=se?S.get(se).bytesPerElement:1,$i=Oe.get(G).currentProgram.getUniforms();for(let nn=0;nn<cn;nn++)$i.setValue(k,"_gl_DrawID",nn),_t.render(tn[nn]/ft,Ie[nn])}else if(T.isInstancedMesh)_t.renderInstances(Pe,Nt,T.count);else if(K.isInstancedBufferGeometry){let tn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ie=Math.min(K.instanceCount,tn);_t.renderInstances(Pe,Nt,Ie)}else _t.render(Pe,Nt)};function Oa(w,O,K,G){I!==null&&w.isNodeMaterial&&I.setObject(G,w),wt===!0&&ie.setState(w,K,!1),w.transparent===!0&&w.side===fn&&w.forceSinglePass===!1?(w.side=Gt,w.needsUpdate=!0,yi(w,O,G),w.side=zi,w.needsUpdate=!0,yi(w,O,G),w.side=fn):yi(w,O,G)}this.compile=function(w,O,K=null){K===null&&(K=w),I!==null&&I.renderStart(w,O,K),x=ne.get(K),x.init(O),b.push(x),K.traverseVisible(function(T){T.isLight&&T.layers.test(O.layers)&&(x.pushLight(T),T.castShadow&&x.pushShadow(T))}),w!==K&&w.traverseVisible(function(T){T.isLight&&T.layers.test(O.layers)&&(x.pushLight(T),T.castShadow&&x.pushShadow(T))}),x.setupLights(),I!==null&&I.updateLights(x.state.lightsArray),Ze=this.localClippingEnabled,wt=ie.init(this.clippingPlanes,Ze),wt===!0&&ie.setGlobalState(this.clippingPlanes,O),I!==null&&ve.render(x.state.shadowsArray,K,O);let G=new Set;return w.traverse(function(T){if(!(T.isMesh||T.isPoints||T.isLine||T.isSprite))return;let F=T.material;if(F)if(Array.isArray(F))for(let z=0;z<F.length;z++){let ee=F[z];Oa(ee,K,O,T),G.add(ee)}else Oa(F,K,O,T),G.add(F)}),x=b.pop(),I!==null&&I.renderEnd(),G},this.compileAsync=function(w,O,K=null){let G=this.compile(w,O,K);return new Promise(T=>{function F(){if(G.forEach(function(z){let se=Oe.get(z).currentProgram;(se===void 0||se.isReady())&&G.delete(z)}),G.size===0){T(w);return}setTimeout(F,10)}nt.get("KHR_parallel_shader_compile")!==null?F():setTimeout(F,10)})};let en=null;function Ba(w){en&&en(w)}function _r(){ti.stop()}function Ne(){ti.start()}let ti=new xf;ti.setAnimationLoop(Ba),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(w){en=w,he.setAnimationLoop(w),w===null?ti.stop():ti.start()},he.addEventListener("sessionstart",_r),he.addEventListener("sessionend",Ne),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;I!==null&&I.renderStart(w,O);let K=he.enabled===!0&&he.isPresenting===!0,G=P!==null&&(ce===null||K)&&P.begin(C,ce);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(O),O=he.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,O,ce),x=ne.get(w,b.length),x.init(O),x.state.textureUnits=We.getTextureUnits(),b.push(x),pt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Rt.setFromArrayCamera(O):Ye.setFromProjectionMatrix(pt,Tn,O.reversedDepth),Ze=this.localClippingEnabled,wt=ie.init(this.clippingPlanes,Ze),A=ye.get(w,_.length),A.init(),_.push(A),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let z=C.xr.getDepthSensingMesh();z!==null&&gs(z,O,-1/0,C.sortObjects)}gs(w,O,0,C.sortObjects),A.finish(),I!==null&&I.updateLights(x.state.lightsArray),C.sortObjects===!0&&A.sort(Fe,gt),Re=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Re&&N.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),wt===!0&&ie.beginShadows();let T=x.state.shadowsArray;if(ve.render(T,w,O),wt===!0&&ie.endShadows(),(G&&P.hasRenderPass())===!1){let z=A.opaque,ee=A.transmissive;if(x.setupLights(),O.isArrayCamera){let se=O.cameras;if(ee.length>0)for(let pe=0,Be=se.length;pe<Be;pe++){let Je=se[pe];vr(z,ee,w,Je)}Re&&N.render(w);for(let pe=0,Be=se.length;pe<Be;pe++){let Je=se[pe];za(A,w,Je,Je.viewport)}}else ee.length>0&&vr(z,ee,w,O),Re&&N.render(w),za(A,w,O)}ce!==null&&q===0&&(We.updateMultisampleRenderTarget(ce),We.updateRenderTargetMipmap(ce)),G&&P.end(C),w.isScene===!0&&w.onAfterRender(C,w,O),ge.resetDefaultState(),V=-1,J=null,b.pop(),b.length>0?(x=b[b.length-1],We.setTextureUnits(x.state.textureUnits),wt===!0&&ie.setGlobalState(C.clippingPlanes,x.state.camera)):x=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,I!==null&&I.renderEnd()};function gs(w,O,K,G){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)x.pushLight(w),w.castShadow&&x.pushShadow(w);else if(w.isSprite){let z=O.isArrayCamera?Rt:Ye;if(!w.frustumCulled||w.intersectsFrustum(z)){G&&B.setFromMatrixPosition(w.matrixWorld).applyMatrix4(pt);let ee=ue.update(w),se=w.material;se.visible&&A.push(w,ee,se,K,B.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let z=O.isArrayCamera?Rt:Ye;if(!w.frustumCulled||w.intersectsFrustum(z)){let ee=ue.update(w),se=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),B.copy(w.boundingSphere.center)):(ee.boundingSphere===null&&ee.computeBoundingSphere(),B.copy(ee.boundingSphere.center)),B.applyMatrix4(w.matrixWorld).applyMatrix4(pt)),Array.isArray(se)){let pe=ee.groups;for(let Be=0,Je=pe.length;Be<Je;Be++){let Pe=pe[Be],at=se[Pe.materialIndex];at&&at.visible&&A.push(w,ee,at,K,B.z,Pe,O)}}else se.visible&&A.push(w,ee,se,K,B.z,null,O)}}}let F=w.children;for(let z=0,ee=F.length;z<ee;z++)gs(F[z],O,K,G)}function za(w,O,K,G){let{opaque:T,transmissive:F,transparent:z}=w;x.setupLightsView(K),wt===!0&&ie.setGlobalState(C.clippingPlanes,K),G&&be.viewport(oe.copy(G)),T.length>0&&_s(T,O,K),F.length>0&&_s(F,O,K),z.length>0&&_s(z,O,K),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function vr(w,O,K,G){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[G.id]===void 0){let Pe=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[G.id]=new Mt(1,1,{generateMipmaps:!0,type:Pe?Ct:pn,minFilter:mi,samples:Math.max(4,et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let F=x.state.transmissionRenderTarget[G.id],z=G.viewport||oe;F.setSize(z.z*C.transmissionResolutionScale,z.w*C.transmissionResolutionScale);let ee=C.getRenderTarget(),se=C.getActiveCubeFace(),pe=C.getActiveMipmapLevel();C.setRenderTarget(F),C.getClearColor(Q),de=C.getClearAlpha(),de<1&&C.setClearColor(16777215,.5),C.clear(),Re&&N.render(K);let Be=C.toneMapping;C.toneMapping=qn;let Je=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),x.setupLightsView(G),wt===!0&&ie.setGlobalState(C.clippingPlanes,G),_s(w,K,G),We.updateMultisampleRenderTarget(F),We.updateRenderTargetMipmap(F),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let at=0,Nt=O.length;at<Nt;at++){let xt=O[at],{object:_t,geometry:tn,material:Ie,group:cn}=xt;if(Ie.side===fn&&_t.layers.test(G.layers)){let ft=Ie.side;Ie.side=Gt,Ie.needsUpdate=!0,Va(_t,K,G,tn,Ie,cn),Ie.side=ft,Ie.needsUpdate=!0,Pe=!0}}Pe===!0&&(We.updateMultisampleRenderTarget(F),We.updateRenderTargetMipmap(F))}C.setRenderTarget(ee,se,pe),C.setClearColor(Q,de),Je!==void 0&&(G.viewport=Je),C.toneMapping=Be}function _s(w,O,K){let G=O.isScene===!0?O.overrideMaterial:null;for(let T=0,F=w.length;T<F;T++){let z=w[T],{object:ee,geometry:se,group:pe}=z,Be=z.material;Be.allowOverride===!0&&G!==null&&(Be=G),ee.layers.test(K.layers)&&Va(ee,O,K,se,Be,pe)}}function Va(w,O,K,G,T,F){I!==null&&T.isNodeMaterial&&I.setObject(w,T),w.onBeforeRender(C,O,K,G,T,F),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),T.onBeforeRender(C,O,K,G,w,F),T.transparent===!0&&T.side===fn&&T.forceSinglePass===!1?(T.side=Gt,T.needsUpdate=!0,C.renderBufferDirect(K,O,G,T,w,F),T.side=zi,T.needsUpdate=!0,C.renderBufferDirect(K,O,G,T,w,F),T.side=fn):C.renderBufferDirect(K,O,G,T,w,F),w.onAfterRender(C,O,K,G,T,F)}function Ga(w){let O=0;for(let K of w)K.texture!==null&&O++;return O}function yi(w,O,K){O.isScene!==!0&&(O=le);let G=Oe.get(w),T=x.state.lights,F=x.state.shadowsArray,z=T.state.version,ee=ae.getParameters(w,T.state,F,O,K,x.state.lightProbeGridArray),se=ae.getProgramCacheKey(ee),pe=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,G.fog=O.fog;let Be=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=R.get(w.envMap||G.environment,Be),G.envMapRotation=G.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,pe===void 0&&(w.addEventListener("dispose",ct),pe=new Map,G.programs=pe,G.programVariants=new Map);let Je=pe.get(se);if(Je!==void 0){if(G.currentProgram===Je&&G.lightsStateVersion===z)return Xa(w,ee),Je}else ee.uniforms=ae.getUniforms(w),I!==null&&w.isNodeMaterial&&I.build(w,K,ee),w.onBeforeCompile(ee,C),Je=ae.acquireProgram(ee,se),pe.set(se,Je),G.uniforms=ee.uniforms;let Pe=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Pe.clippingPlanes=ie.uniform),Xa(w,ee),G.needsLights=xr(w),G.lightsStateVersion=z,G.needsLights&&(Pe.ambientLightColor.value=T.state.ambient,Pe.lightProbe.value=T.state.probe,Pe.sunLights.value=T.state.sun,Pe.sunLightShadows.value=T.state.sunShadow,Pe.directionalLights.value=T.state.directional,Pe.directionalLightShadows.value=T.state.directionalShadow,Pe.spotLights.value=T.state.spot,Pe.spotLightShadows.value=T.state.spotShadow,Pe.rectAreaLights.value=T.state.rectArea,Pe.ltc_1.value=T.state.rectAreaLTC1,Pe.ltc_2.value=T.state.rectAreaLTC2,Pe.pointLights.value=T.state.point,Pe.pointLightShadows.value=T.state.pointShadow,Pe.hemisphereLights.value=T.state.hemi,Pe.sunShadowMatrix.value=T.state.sunShadowMatrix,Pe.sunShadowCascade.value=T.state.sunShadowCascade,Pe.directionalShadowMatrix.value=T.state.directionalShadowMatrix,Pe.spotLightMatrix.value=T.state.spotLightMatrix,Pe.spotLightMap.value=T.state.spotLightMap,Pe.pointShadowMatrix.value=T.state.pointShadowMatrix),G.numLightProbeGrids=Ga(x.state.lightProbeGridArray),G.currentProgram=Je,G.uniformsList=null,Je}function Ha(w,O,K,G,T){let F=Oe.get(w),z=F.currentProgram.id+","+G+","+T,ee=F.programVariants.get(z);return ee===void 0?(ee=yi(w,O,K),F.programVariants.set(z,ee)):(F.currentProgram=ee,F.uniformsList=null,F.outputColorSpace=G,F.toneMapping=T),ee}function Wa(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Ks.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Xa(w,O){let K=Oe.get(w);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function Dc(w,O,K,G,T){O.isScene!==!0&&(O=le),We.resetTextureUnits();let F=O.fog,z=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?O.environment:null,ee=ce===null?C.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:tt.workingColorSpace,se=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,pe=R.get(G.envMap||z,se),Be=G.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Je=!!K.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Pe=!!K.morphAttributes.position,at=!!K.morphAttributes.normal,Nt=!!K.morphAttributes.color,xt=qn;G.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(xt=C.toneMapping);let _t=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,tn=_t!==void 0?_t.length:0,Ie=Oe.get(G),cn=x.state.lights;if(wt===!0&&(Ze===!0||w!==J)){let Tt=w===J&&G.id===V;ie.setState(G,w,Tt)}let ft=!1,$i=!1;G.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==cn.state.version||T.isBatchedMesh&&Ie.batching===!1||!T.isBatchedMesh&&Ie.batching===!0||T.isBatchedMesh&&Ie.batchingColor===!0&&T._colorsTexture===null||T.isBatchedMesh&&Ie.batchingColor===!1&&T._colorsTexture!==null||T.isInstancedMesh&&Ie.instancing===!1||!T.isInstancedMesh&&Ie.instancing===!0||T.isSkinnedMesh&&Ie.skinning===!1||!T.isSkinnedMesh&&Ie.skinning===!0||T.isInstancedMesh&&Ie.instancingColor===!0&&T.instanceColor===null||T.isInstancedMesh&&Ie.instancingColor===!1&&T.instanceColor!==null||T.isInstancedMesh&&Ie.instancingMorph===!0&&T.morphTexture===null||T.isInstancedMesh&&Ie.instancingMorph===!1&&T.morphTexture!==null||Ie.envMap!==pe||G.fog===!0&&Ie.fog!==F||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ie.numPlanes||Ie.numIntersection!==ie.numIntersection)||Ie.vertexAlphas!==Be||Ie.vertexTangents!==Je||Ie.morphTargets!==Pe||Ie.morphNormals!==at||Ie.morphColors!==Nt||Ie.morphTargetsCount!==tn||Ie.numLightProbeGrids!==Ga(x.state.lightProbeGridArray)?ft=!0:(Ie.outputColorSpace!==ee||Ie.toneMapping!==xt)&&($i=!0):(ft=!0,Ie.__version=G.version);let nn=Ie.currentProgram;(ft===!0||$i===!0)&&(nn=$i===!0?Ha(G,O,T,ee,xt):yi(G,O,T),I&&G.isNodeMaterial&&I.onUpdateProgram(G,nn,Ie));let ja=!1,Si=!1,ji=!1,ut=nn.getUniforms(),Yt=Ie.uniforms;if(be.useProgram(nn.program)&&(ja=!0,Si=!0,ji=!0),G.id!==V&&(V=G.id,Si=!0),ja||J!==w){be.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ut.setValue(k,"projectionMatrix",w.projectionMatrix),ut.setValue(k,"viewMatrix",w.matrixWorldInverse);let Xt=ut.map.cameraPosition;Xt!==void 0&&Xt.setValue(k,ln.setFromMatrixPosition(w.matrixWorld)),et.logarithmicDepthBuffer&&ut.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ut.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),J!==w&&(J=w,Si=!0,ji=!0)}if(Ie.needsLights&&(cn.state.sunShadowMap.length>0&&ut.setValue(k,"sunShadowMap",cn.state.sunShadowMap,We),cn.state.directionalShadowMap.length>0&&ut.setValue(k,"directionalShadowMap",cn.state.directionalShadowMap,We),cn.state.spotShadowMap.length>0&&ut.setValue(k,"spotShadowMap",cn.state.spotShadowMap,We),cn.state.pointShadowMap.length>0&&ut.setValue(k,"pointShadowMap",cn.state.pointShadowMap,We)),T.isSkinnedMesh){ut.setOptional(k,T,"bindMatrix"),ut.setOptional(k,T,"bindMatrixInverse");let Tt=T.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),ut.setValue(k,"boneTexture",Tt.boneTexture,We))}T.isBatchedMesh&&(ut.setOptional(k,T,"batchingTexture"),ut.setValue(k,"batchingTexture",T._matricesTexture,We),ut.setOptional(k,T,"batchingIdTexture"),ut.setValue(k,"batchingIdTexture",T._indirectTexture,We),ut.setOptional(k,T,"batchingColorTexture"),T._colorsTexture!==null&&ut.setValue(k,"batchingColorTexture",T._colorsTexture,We));let Rn=K.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&re.update(T,K,nn),(Si||Ie.receiveShadow!==T.receiveShadow)&&(Ie.receiveShadow=T.receiveShadow,ut.setValue(k,"receiveShadow",T.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&O.environment!==null&&(Yt.envMapIntensity.value=O.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=Nx()),Si){if(ut.setValue(k,"toneMappingExposure",C.toneMappingExposure),Ie.needsLights&&qa(Yt,ji),F&&G.fog===!0&&me.refreshFogUniforms(Yt,F),me.refreshMaterialUniforms(Yt,G,_e,Ae,x.state.transmissionRenderTarget[w.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let Tt=M,Xt=0;for(let ni of x.state.lightProbeGridArray)ni.texture!==null&&(Tt.textures[Xt]=ni.texture,Tt.min[Xt]=ni.boundingBox.min,Tt.max[Xt]=ni.boundingBox.max,Tt.resolution[Xt]=ni.resolution,Xt++);for(let ni in Tt)Tt[ni].length=Xt;Yt.probesSH.value=Tt.textures,Yt.probesMin.value=Tt.min,Yt.probesMax.value=Tt.max,Yt.probesResolution.value=Tt.resolution}Ks.upload(k,Wa(Ie),Yt,We)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ks.upload(k,Wa(Ie),Yt,We),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ut.setValue(k,"center",T.center),ut.setValue(k,"modelViewMatrix",T.modelViewMatrix),ut.setValue(k,"normalMatrix",T.normalMatrix),ut.setValue(k,"modelMatrix",T.matrixWorld),G.uniformsGroups!==void 0){let Tt=G.uniformsGroups;for(let Xt=0,ni=Tt.length;Xt<ni;Xt++){let Cu=Tt[Xt];Le.update(Cu,nn),Le.bind(Cu,nn)}}return nn}function qa(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function xr(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(w,O,K){let G=Oe.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Oe.get(w.texture).__webglTexture=O,Oe.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:K,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let K=Oe.get(w);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,K=0){ce=w,Y=O,q=K;let G=null,T=!1,F=!1;if(w){let ee=Oe.get(w);if(ee.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(k.FRAMEBUFFER,ee.__webglFramebuffer),oe.copy(w.viewport),Me.copy(w.scissor),Ue=w.scissorTest,be.viewport(oe),be.scissor(Me),be.setScissorTest(Ue),V=-1;return}else if(ee.__webglFramebuffer===void 0)We.setupRenderTarget(w);else if(ee.__hasExternalTextures)We.rebindTextures(w,Oe.get(w.texture).__webglTexture,Oe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Be=w.depthTexture;if(ee.__boundDepthTexture!==Be){if(Be!==null&&Oe.has(Be)&&(w.width!==Be.image.width||w.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(w)}}let se=w.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(F=!0);let pe=Oe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(pe[O])?G=pe[O][K]:G=pe[O],T=!0):w.samples>0&&We.useMultisampledRTT(w)===!1?G=Oe.get(w).__webglMultisampledFramebuffer:Array.isArray(pe)?G=pe[K]:G=pe,oe.copy(w.viewport),Me.copy(w.scissor),Ue=w.scissorTest}else oe.copy(ke).multiplyScalar(_e).floor(),Me.copy(lt).multiplyScalar(_e).floor(),Ue=ht;if(K!==0&&(G=W),be.bindFramebuffer(k.FRAMEBUFFER,G)&&be.drawBuffers(w,G),be.viewport(oe),be.scissor(Me),be.setScissorTest(Ue),T){let ee=Oe.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+O,ee.__webglTexture,K)}else if(F){let ee=O;for(let se=0;se<w.textures.length;se++){let pe=Oe.get(w.textures[se]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+se,pe.__webglTexture,K,ee)}}else if(w!==null&&K!==0){let ee=Oe.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ee.__webglTexture,K)}V=-1};function $a(w){let O=Oe.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=et.textureFormatReadable(w.format),O.__typeReadable=et.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,K,G,T,F,z,ee=0){if(!(w&&w.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=Oe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&z!==void 0&&(se=se[z],Array.isArray(se)&&(se=se[0])),se){be.bindFramebuffer(k.FRAMEBUFFER,se);try{let pe=w.textures[ee],Be=pe.format,Je=pe.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ee);let Pe=$a(pe);if(Pe.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-G&&K>=0&&K<=w.height-T&&k.readPixels(O,K,G,T,fe.convert(Be),fe.convert(Je),F)}finally{let pe=ce!==null?Oe.get(ce).__webglFramebuffer:null;be.bindFramebuffer(k.FRAMEBUFFER,pe)}}},this.readRenderTargetPixelsAsync=async function(w,O,K,G,T,F,z,ee=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=Oe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&z!==void 0&&(se=se[z],Array.isArray(se)&&(se=se[0])),se)if(O>=0&&O<=w.width-G&&K>=0&&K<=w.height-T){be.bindFramebuffer(k.FRAMEBUFFER,se);let pe=w.textures[ee],Be=pe.format,Je=pe.type;w.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+ee);let Pe=$a(pe);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,at),k.bufferData(k.PIXEL_PACK_BUFFER,F.byteLength,k.STREAM_READ),k.readPixels(O,K,G,T,fe.convert(Be),fe.convert(Je),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Nt=ce!==null?Oe.get(ce).__webglFramebuffer:null;be.bindFramebuffer(k.FRAMEBUFFER,Nt);let xt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Xd(k,xt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,at),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,F),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(at),k.deleteSync(xt),F}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,K=0){let G=Math.pow(2,-K),T=Math.floor(w.image.width*G),F=Math.floor(w.image.height*G),z=O!==null?O.x:0,ee=O!==null?O.y:0;We.setTexture2D(w,0),k.copyTexSubImage2D(k.TEXTURE_2D,K,0,0,z,ee,T,F),be.unbindTexture()},this.copyTextureToTexture=function(w,O,K=null,G=null,T=0,F=0){let z,ee,se,pe,Be,Je,Pe,at,Nt,xt=w.isCompressedTexture?w.mipmaps[F]:w.image;if(K!==null)z=K.max.x-K.min.x,ee=K.max.y-K.min.y,se=K.isBox3?K.max.z-K.min.z:1,pe=K.min.x,Be=K.min.y,Je=K.isBox3?K.min.z:0;else{let ut=Math.pow(2,-T);z=Math.floor(xt.width*ut),ee=Math.floor(xt.height*ut),w.isDataArrayTexture?se=xt.depth:w.isData3DTexture?se=Math.floor(xt.depth*ut):se=1,pe=0,Be=0,Je=0}G!==null?(Pe=G.x,at=G.y,Nt=G.z):(Pe=0,at=0,Nt=0);let _t=fe.convert(O.format),tn=fe.convert(O.type),Ie;O.isData3DTexture?(We.setTexture3D(O,0),Ie=k.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(We.setTexture2DArray(O,0),Ie=k.TEXTURE_2D_ARRAY):(We.setTexture2D(O,0),Ie=k.TEXTURE_2D),be.activeTexture(k.TEXTURE0),be.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,O.flipY),be.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),be.pixelStorei(k.UNPACK_ALIGNMENT,O.unpackAlignment);let cn=be.getParameter(k.UNPACK_ROW_LENGTH),ft=be.getParameter(k.UNPACK_IMAGE_HEIGHT),$i=be.getParameter(k.UNPACK_SKIP_PIXELS),nn=be.getParameter(k.UNPACK_SKIP_ROWS),ja=be.getParameter(k.UNPACK_SKIP_IMAGES);be.pixelStorei(k.UNPACK_ROW_LENGTH,xt.width),be.pixelStorei(k.UNPACK_IMAGE_HEIGHT,xt.height),be.pixelStorei(k.UNPACK_SKIP_PIXELS,pe),be.pixelStorei(k.UNPACK_SKIP_ROWS,Be),be.pixelStorei(k.UNPACK_SKIP_IMAGES,Je);let Si=w.isDataArrayTexture||w.isData3DTexture,ji=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let ut=Oe.get(w),Yt=Oe.get(O),Rn=Oe.get(ut.__renderTarget),Tt=Oe.get(Yt.__renderTarget);be.bindFramebuffer(k.READ_FRAMEBUFFER,Rn.__webglFramebuffer),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Xt=0;Xt<se;Xt++)Si&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Oe.get(w).__webglTexture,T,Je+Xt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Oe.get(O).__webglTexture,F,Nt+Xt)),k.blitFramebuffer(pe,Be,pe+z,Be+ee,Pe,at,Pe+z,at+ee,k.DEPTH_BUFFER_BIT,k.NEAREST);be.bindFramebuffer(k.READ_FRAMEBUFFER,null),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(T!==0||w.isRenderTargetTexture||Oe.has(w)){let ut=Oe.get(w),Yt=Oe.get(O);be.bindFramebuffer(k.READ_FRAMEBUFFER,L),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,X);for(let Rn=0;Rn<se;Rn++)Si?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ut.__webglTexture,T,Je+Rn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ut.__webglTexture,T),ji?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Yt.__webglTexture,F,Nt+Rn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Yt.__webglTexture,F),T!==0?k.blitFramebuffer(pe,Be,pe+z,Be+ee,Pe,at,Pe+z,at+ee,k.COLOR_BUFFER_BIT,k.NEAREST):ji?k.copyTexSubImage3D(Ie,F,Pe,at,Nt+Rn,pe,Be,z,ee):k.copyTexSubImage2D(Ie,F,Pe,at,pe,Be,z,ee);be.bindFramebuffer(k.READ_FRAMEBUFFER,null),be.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ji?w.isDataTexture||w.isData3DTexture?k.texSubImage3D(Ie,F,Pe,at,Nt,z,ee,se,_t,tn,xt.data):O.isCompressedArrayTexture?k.compressedTexSubImage3D(Ie,F,Pe,at,Nt,z,ee,se,_t,xt.data):k.texSubImage3D(Ie,F,Pe,at,Nt,z,ee,se,_t,tn,xt):w.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,F,Pe,at,z,ee,_t,tn,xt.data):w.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,F,Pe,at,xt.width,xt.height,_t,xt.data):k.texSubImage2D(k.TEXTURE_2D,F,Pe,at,z,ee,_t,tn,xt);be.pixelStorei(k.UNPACK_ROW_LENGTH,cn),be.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ft),be.pixelStorei(k.UNPACK_SKIP_PIXELS,$i),be.pixelStorei(k.UNPACK_SKIP_ROWS,nn),be.pixelStorei(k.UNPACK_SKIP_IMAGES,ja),F===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&k.generateMipmap(Ie),be.unbindTexture()},this.initRenderTarget=function(w){Oe.get(w).__webglFramebuffer===void 0&&We.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?We.setTextureCube(w,0):w.isData3DTexture?We.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?We.setTexture2DArray(w,0):We.setTexture2D(w,0),be.unbindTexture()},this.resetState=function(){Y=0,q=0,ce=null,be.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var ql=class extends Li{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ui;e.deleteAttribute("uv");let t=new dn({side:Gt}),n=new dn,s=new ss(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Qe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new is(e,n,6),o=new Vt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Qe(e,tr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Qe(e,tr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Qe(e,tr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Qe(e,tr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new Qe(e,tr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new Qe(e,tr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function tr(i){return new Xr({color:0,emissive:16777215,emissiveIntensity:i})}var nr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var un=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ux=new rs(-1,1,1,-1,0,1),eu=class extends Et{constructor(){super(),this.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new mt([0,2,0,0,2,0],2))}},kx=new eu,Yn=class{constructor(e){this._mesh=new Qe(kx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ux)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ir=class extends un{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Pt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Mn.clone(e.uniforms),this.material=new Pt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Yn(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var xa=class extends un{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},$l=class extends un{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var jl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new De);this._width=n.width,this._height=n.height,t=new Mt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ct}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ir(nr),this.copyPass.material.blending=Nn,this.timer=new Zr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}xa!==void 0&&(a instanceof xa?n=!0:a instanceof $l&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new De);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Yl=class extends un{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Te}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Pf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Te(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var sr=class i extends un{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new De(e.x,e.y):new De(256,256),this.clearColor=new Te(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Mt(r,a,{type:Ct,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Mt(r,a,{type:Ct,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Mt(r,a,{type:Ct,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Pf;this.highPassUniforms=Mn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new De(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Mn.clone(nr.uniforms),this.blendMaterial=new Pt({uniforms:this.copyUniforms,vertexShader:nr.vertexShader,fragmentShader:nr.fragmentShader,premultipliedAlpha:!0,blending:Sn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Te,this._oldClearAlpha=1,this._basic=new Dt,this._fsQuad=new Yn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new De(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Pt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new De(.5,.5)},direction:{value:new De(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Pt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};sr.BlurDirectionX=new De(1,0);sr.BlurDirectionY=new De(0,1);var ba={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Zl=class extends un{constructor(){super(),this.isOutputPass=!0,this.uniforms=Mn.clone(ba.uniforms),this.material=new Hs({name:ba.name,uniforms:this.uniforms,vertexShader:ba.vertexShader,fragmentShader:ba.fragmentShader}),this._fsQuad=new Yn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},tt.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Kr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Qr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ea?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ta?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ia?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ls?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===na&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ya={name:"BokehShader",defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#include <common>

		varying vec2 vUv;

		uniform sampler2D tColor;
		uniform sampler2D tDepth;

		uniform float maxblur; // max blur amount
		uniform float aperture; // aperture - bigger values for shallower depth of field

		uniform float nearClip;
		uniform float farClip;

		uniform float focus;
		uniform float aspect;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {
			#if DEPTH_PACKING == 1
			return unpackRGBAToDepth( texture2D( tDepth, screenPosition ) );
			#else
			return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		float getViewZ( const in float depth ) {
			#if PERSPECTIVE_CAMERA == 1
			return perspectiveDepthToViewZ( depth, nearClip, farClip );
			#else
			return orthographicDepthToViewZ( depth, nearClip, farClip );
			#endif
		}


		void main() {

			vec2 aspectcorrect = vec2( 1.0, aspect );

			float viewZ = getViewZ( getDepth( vUv ) );

			float factor = ( focus + viewZ ); // viewZ is <= 0, so this is a difference equation

			vec2 dofblur = vec2 ( clamp( factor * aperture, -maxblur, maxblur ) );

			vec2 dofblur9 = dofblur * 0.9;
			vec2 dofblur7 = dofblur * 0.7;
			vec2 dofblur4 = dofblur * 0.4;

			vec4 col = vec4( 0.0 );

			col += texture2D( tColor, vUv.xy );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15, -0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.15,  0.37 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.37,  0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.37, -0.15 ) * aspectcorrect ) * dofblur9 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.15, -0.37 ) * aspectcorrect ) * dofblur9 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.40,  0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur7 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur7 );

			col += texture2D( tColor, vUv.xy + ( vec2(  0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,  -0.4  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29,  0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.4,   0.0  ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2( -0.29, -0.29 ) * aspectcorrect ) * dofblur4 );
			col += texture2D( tColor, vUv.xy + ( vec2(  0.0,   0.4  ) * aspectcorrect ) * dofblur4 );

			gl_FragColor = col / 41.0;
			gl_FragColor.a = 1.0;

		}`};var Jl=class extends un{constructor(e,t,n){super(),this.scene=e,this.camera=t;let s=n.focus!==void 0?n.focus:1,r=n.aperture!==void 0?n.aperture:.025,a=n.maxblur!==void 0?n.maxblur:1;this._renderTargetDepth=new Mt(1,1,{minFilter:Lt,magFilter:Lt,type:Ct}),this._renderTargetDepth.texture.name="BokehPass.depth",this._materialDepth=new Xs,this._materialDepth.depthPacking=Dh,this._materialDepth.blending=Nn;let o=Mn.clone(ya.uniforms);o.tDepth.value=this._renderTargetDepth.texture,o.focus.value=s,o.aspect.value=t.aspect,o.aperture.value=r,o.maxblur.value=a,o.nearClip.value=t.near,o.farClip.value=t.far,this.materialBokeh=new Pt({defines:Object.assign({},ya.defines),uniforms:o,vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader}),this.uniforms=o,this._fsQuad=new Yn(this.materialBokeh),this._oldClearColor=new Te}render(e,t,n){this.scene.overrideMaterial=this._materialDepth,e.getClearColor(this._oldClearColor);let s=e.getClearAlpha(),r=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this._renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=n.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),e.clear(),this._fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(s),e.autoClear=r}setSize(e,t){this.materialBokeh.uniforms.aspect.value=e/t,this._renderTargetDepth.setSize(e,t)}dispose(){this._renderTargetDepth.dispose(),this._materialDepth.dispose(),this.materialBokeh.dispose(),this._fsQuad.dispose()}};var Sa=class i extends Qe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Te(t.color):new Te(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Jt,d=new U,u=new U,f=new U,m=new st,v=new U(0,0,-1),p=new vt,g=new U,y=new U,E=new vt,M=new st,A=new Mt(r,a,{samples:c,type:Ct}),x=new Pt({name:l.name!==void 0?l.name:"unspecified",uniforms:Mn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});x.uniforms.tDiffuse.value=A.texture,x.uniforms.color.value=s,x.uniforms.textureMatrix.value=M,this.material=x,this.onBeforeRender=function(_,b,P){let C=this.getReflectionCamera(P);if(u.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(P.matrixWorld),m.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),g.subVectors(u,f),g.dot(d)>0===!0&&this.forceUpdate===!1)return;g.reflect(d).negate(),g.add(u),m.extractRotation(P.matrixWorld),v.set(0,0,-1),v.applyMatrix4(m),v.add(f),y.subVectors(u,v),y.reflect(d).negate(),y.add(u),C.position.copy(g),C.up.set(0,1,0),C.up.applyMatrix4(m),C.up.reflect(d),C.lookAt(y),C.far=P.far,C.updateMatrixWorld(),C.projectionMatrix.copy(P.projectionMatrix),C.projectionMatrix.elements[8]*=-1,C.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(C.projectionMatrix),M.multiply(C.matrixWorldInverse),M.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(d,u),h.applyMatrix4(C.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let I=C.projectionMatrix;C.isOrthographicCamera?(E.x=(Math.sign(p.x)+I.elements[8])/I.elements[0],E.y=(Math.sign(p.y)+I.elements[9])/I.elements[5],E.z=-P.far,E.w=1):(E.x=(Math.sign(p.x)+I.elements[8])/I.elements[0],E.y=(Math.sign(p.y)+I.elements[9])/I.elements[5],E.z=-1,E.w=(1+I.elements[10])/I.elements[14]),p.multiplyScalar(2/p.dot(E)),I.elements[2]=p.x,I.elements[6]=p.y,C.isOrthographicCamera?(I.elements[10]=p.z-o,I.elements[14]=p.w-1):(I.elements[10]=p.z+1-o,I.elements[14]=p.w),n.visible=!1;let W=_.getRenderTarget(),L=_.xr.enabled,X=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(A),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(b,C),_.xr.enabled=L,_.shadowMap.autoUpdate=X,_.setRenderTarget(W);let Y=P.viewport;Y!==void 0&&_.state.viewport(Y),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return A},this.dispose=function(){A.dispose(),n.material.dispose()},this.getReflectionCamera=function(_){let b=this._reflectionCameras.get(_);return b===void 0&&(b=_.clone(),this._reflectionCameras.set(_,b)),b}}};Sa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var ec=.66,If=1.25,iu=4.36,Fx=.6,Ox=1.6,Bx=1.96,zx=5.5,Lf=Math.PI*2,Nf=new U(1,0,0),Vx=new U(0,1,0),Gx=new At().setFromAxisAngle(Nf,-Math.PI/2),Kl=new At,Df=new At,ds=new zt,tu=new U,Uf=[];for(let i of[-1,1])for(let e of[-1,1])Uf.push([i*iu,0,e*iu],[i*4,Bx,e*4]);var Ql=(i,e,t)=>Math.min(t,Math.max(e,i)),nu=i=>i-Lf*Math.round(i/Lf);function nc(i,e){return i==="gegenueber"?{gier:0,kipp:e==="w"?ec:-ec}:i==="weitergeben"?{gier:e==="w"?0:Math.PI,kipp:ec}:null}function kf(i,{gier:e,kipp:t,abstand:n,mitteX:s=0,mitteY:r=0,mitteZ:a=0}){Kl.setFromAxisAngle(Vx,e),Df.setFromAxisAngle(Nf,t),Kl.multiply(Df),i.position.set(0,n,0).applyQuaternion(Kl),i.position.x+=s,i.position.y+=r,i.position.z+=a,i.quaternion.copy(Kl).multiply(Gx),i.updateMatrixWorld(!0)}function Hx(i,{gier:e,kipp:t,abstand:n,fovGrad:s,aspekt:r}){return ds.fov=s,ds.aspect=r,ds.near=.1,ds.far=1e3,ds.updateProjectionMatrix(),kf(ds,{gier:e,kipp:t,abstand:n}),tu.set(i[0],i[1],i[2]).project(ds),[tu.x,tu.y]}function Wx(i,e,t,n,s,r=0){let a=-1+2*n.unten/s+.01,o=1-2*n.oben/s-.01,l=d=>Uf.every(u=>{let[f,m]=Hx(u,{gier:r,kipp:t,abstand:d,fovGrad:e,aspekt:i});return Math.abs(f)<=.985&&m>=a&&m<=o}),c=6,h=160;for(let d=0;d<22;d++){let u=(c+h)/2;l(u)?h=u:c=u}return h}var tc=class{gier=0;kipp=ec;zoom=1;schwenk=0;kino=null;mitteX=0;mitteZ=0;#e=null;#n=.03;setzeZiel(e){this.#e=e?{gier:e.gier,kipp:e.kipp}:null}drehe(e,t){this.#e=null,this.gier=nu(this.gier-e*.006),this.kipp=Ql(this.kipp-t*.005,-If,If)}zoome(e){this.zoom=Ql(this.zoom*e,Fx,Ox),this.#t()}verschiebe(e,t){let n=this.#n,s=Math.cos(this.gier),r=Math.sin(this.gier),a=t*n/Math.max(.35,Math.cos(this.kipp));this.mitteX+=-e*n*s+a*-r,this.mitteZ+=-e*n*-r+a*-s,this.#t()}zuruecksetzen(){this.zoom=1,this.mitteX=0,this.mitteZ=0}update(e){if(!this.#e)return!1;let t=nu(this.#e.gier-this.gier),n=this.#e.kipp-this.kipp;if(Math.abs(t)<.002&&Math.abs(n)<.002)return this.gier=this.#e.gier,this.kipp=this.#e.kipp,this.#e=null,!1;let s=1-Math.exp(-e*zx);return this.gier+=t*s,this.kipp+=n*s,!0}anwenden(e,t,n,s){let r=this.gier+this.schwenk,a=Wx(t,e.fov,this.kipp,n,s,r),o={gier:r,kipp:this.kipp,abstand:a/this.zoom,mitteX:this.mitteX,mitteY:0,mitteZ:this.mitteZ},l=this.kino;if(l&&l.anteil>0){let c=Math.min(1,l.anteil),h=(d,u)=>d+(u-d)*c;o={gier:o.gier+nu(l.gier-o.gier)*c,kipp:h(o.kipp,l.kipp),abstand:h(o.abstand,a*l.abstand),mitteX:h(o.mitteX,l.mitteX),mitteY:h(0,l.mitteY),mitteZ:h(o.mitteZ,l.mitteZ)}}this.#n=2*Math.tan(e.fov*Math.PI/360)*o.abstand/s,kf(e,o)}#t(){if(this.zoom<=1){this.mitteX=0,this.mitteZ=0;return}let e=iu*(1-1/this.zoom)+.3;this.mitteX=Ql(this.mitteX,-e,e),this.mitteZ=Ql(this.mitteZ,-e,e)}};var Xx={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},qx={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};function Ff(i){if(typeof Uint8Array.fromBase64=="function")return Uint8Array.fromBase64(i);let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function $x(i){let e=new DataView(i.buffer,i.byteOffset,i.byteLength);if(e.getUint32(0,!0)!==1179937895)throw new Error("Modelldatei ist keine GLB");let t=e.getUint32(12,!0),n=JSON.parse(new TextDecoder().decode(i.subarray(20,20+t))),s=20+t+8;return{json:n,daten:a=>{let o=n.bufferViews[a];return i.subarray(s+(o.byteOffset??0),s+(o.byteOffset??0)+o.byteLength)}}}function ic({json:i,daten:e},t){let n=i.accessors[t],s=e(n.bufferView),r=Xx[n.componentType],a=i.bufferViews[n.bufferView].byteStride,o=a?a/r.BYTES_PER_ELEMENT:qx[n.type],l=s.slice();return new St(new r(l.buffer,0,n.count*o),o,n.normalized??!1)}async function Of(i,e){let t=new Blob([i],{type:e});try{return await createImageBitmap(t,{colorSpaceConversion:"none",premultiplyAlpha:"none"})}catch{return new Promise((n,s)=>{let r=new Image;r.onload=()=>n(r),r.onerror=()=>s(new Error(`Bildformat ${e} wird von diesem Browser nicht unterst\xFCtzt`));let a=new FileReader;a.onload=()=>{r.src=a.result},a.readAsDataURL(t)})}}var jx="AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUEAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAMwAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAEAAAABAAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBIAAAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAO21kYXQSAAoIOAz/20BDQaQyJUTwmMmgADwgAAAAQI4TJ/u3qyE9L7hChG9UThujhgDNGLp99vA=";async function Yx(){try{let i=await Of(Ff(jx),"image/avif"),e=document.createElement("canvas");e.width=e.height=16;let t=e.getContext("2d");return t.drawImage(i,0,0),[[4,4,255,0,0],[12,4,0,255,0],[4,12,0,0,255],[12,12,255,255,255]].every(([n,s,...r])=>{let a=t.getImageData(n,s,1,1).data;return r.every((o,l)=>Math.abs(a[l]-o)<40)})}catch{return!1}}async function Bf(i,{anisotropie:e=4,ersatz:t=null}={}){if(!t)return sc(i,e);if(!await Yx())return sc(t,e);try{return await sc(i,e)}catch(n){return console.warn("Modelldatei nicht lesbar, nehme die JPEG-Fassung:",n),sc(t,e)}}async function sc(i,e){let t=await fetch(i);if(!t.ok)throw new Error(`Modelldatei nicht gefunden (${t.status})`);let n=$x(Ff((await t.json()).glb)),{json:s,daten:r}=n,a=await Promise.all((s.textures??[]).map(async c=>{let h=s.images[c.extensions?.EXT_texture_avif?.source??c.source],d=new Qt(await Of(r(h.bufferView),h.mimeType));return d.flipY=!1,d.anisotropy=e,d.colorSpace=h.name.endsWith("_farbe")?Ft:Fn,d.name=h.name,d.needsUpdate=!0,d})),o=c=>s.meshes[c].primitives.map(h=>{let d=new Et;return d.setAttribute("position",ic(n,h.attributes.POSITION)),d.setAttribute("normal",ic(n,h.attributes.NORMAL)),h.attributes.TEXCOORD_0!==void 0&&d.setAttribute("uv",ic(n,h.attributes.TEXCOORD_0)),d.setIndex(ic(n,h.indices)),d.computeBoundingSphere(),{geometrie:d,material:s.materials[h.material]}}),l=new Map;for(let c of s.scenes[s.scene??0].nodes){let h=s.nodes[c],d=o(h.mesh),u=(h.children??[]).map(v=>s.nodes[v]).find(v=>v.name===`${h.name}_Waffe`),f=d[0].material,m=f.pbrMetallicRoughness?.baseColorTexture&&{farbe:a[f.pbrMetallicRoughness.baseColorTexture.index],masken:a[f.emissiveTexture.index],orm:a[f.occlusionTexture.index],normalen:a[f.normalTexture.index]};l.set(h.name,{teile:d.map(v=>({geometrie:v.geometrie,material:v.material.name})),waffe:u?{geometrie:o(u.mesh)[0].geometrie,spitze:u.extras?.spitze??null}:null,bilder:m})}return l}var Zx=1.3,su={value:1.8},ru={value:1.9},Jx=.09,Kx=.35;function rc(i,e=!0){i.uniforms.uGrenze=su,i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float uGrenze;
vec3 begrenzt(vec3 licht) {
  licht = min(licht, vec3(1000.0));
  float hell = max(licht.r, max(licht.g, licht.b));
  float knie = uGrenze * 0.68;                      // darunter bleibt alles, wie es ist
  return hell <= knie ? licht : licht * (knie + (uGrenze - knie) * (1.0 - exp((knie - hell) / (uGrenze - knie)))) / hell;
}`).replace("#include <opaque_fragment>",`outgoingLight = ${e?"begrenzt(outgoingLight)":"begrenzt(outgoingLight - totalEmissiveRadiance) + totalEmissiveRadiance"};
#include <opaque_fragment>`)}function ac(i,e,t=null){let n=new dn({name:"Figur",map:i.farbe,normalMap:i.normalen,normalMapType:zl,roughnessMap:i.orm,metalnessMap:i.orm,aoMap:i.orm,roughness:1,metalness:1}),s=a=>({value:new Te(a)}),r={uMasken:{value:i.masken},uFell:s(e.fell),uFellGlanz:s(e.fellGlanz),uStoff:s(e.stoff),uStoffGlanz:s(e.stoffGlanz),uGlut:s(e.glut),uGlutKraft:{value:0},uBlitz:{value:0},uRing:ru};return n.userData.glut={get emissiveIntensity(){return r.uGlutKraft.value},set emissiveIntensity(a){r.uGlutKraft.value=a}},n.userData.blitz=r.uBlitz,t&&Object.assign(n,{clippingPlanes:[t],side:fn}),n.customProgramCacheKey=()=>t?"figur-schnitt":"figur",n.onBeforeCompile=a=>{Object.assign(a.uniforms,r),rc(a,!1),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying float vHoehe;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vHoehe = position.y;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uMasken;
uniform vec3 uFell; uniform vec3 uFellGlanz; uniform vec3 uStoff; uniform vec3 uStoffGlanz; uniform vec3 uGlut;
uniform float uGlutKraft; uniform float uBlitz; uniform float uRing; varying float vHoehe;
vec3 maske; float verdeckt;`).replace("#include <map_fragment>",`#include <map_fragment>
maske = texture2D(uMasken, vMapUv).rgb * ${Zx.toFixed(2)};
verdeckt = texture2D(aoMap, vAoMapUv).r;
diffuseColor.rgb += uFell * maske.r + uStoff * maske.g + uGlut * maske.b * 0.55;
diffuseColor.rgb *= mix(1.0, verdeckt, 0.42);          // auch direktes Licht erreicht tiefe Fugen kaum`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += uGlut * maske.b * (uGlutKraft + uRing * max(0.0, uGlutKraft - ${Kx.toFixed(2)}) * (1.0 - step(${Jx}, vHoehe)));`).replace("#include <opaque_fragment>",`{
  float kante = 1.0 - saturate(dot(normal, normalize(vViewPosition)));
  float flaum = kante * kante * kante * verdeckt;
  outgoingLight += (uFellGlanz * maske.r * 0.34 + uStoffGlanz * maske.g * 0.20 + diffuseColor.rgb * 0.10) * flaum;
  outgoingLight = mix(outgoingLight, vec3(1.0, 0.97, 0.92) * 2.6, uBlitz * (0.35 + 0.65 * kante));${t?`
  if (!gl_FrontFacing) outgoingLight = uGlut * 2.6;`:""}
}
#include <opaque_fragment>`)},n}function oc(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new di(n);return s.colorSpace=Ft,s}var lc={transparent:!0,depthWrite:!1,blending:Sn,toneMapped:!1,side:fn};function cc(i){return i.customProgramCacheKey=()=>"nur-brett",i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vBrett;`).replace("#include <project_vertex>",`#include <project_vertex>
vBrett = (modelMatrix * vec4(transformed, 1.0)).xz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vBrett;`).replace("#include <map_fragment>",`if (max(abs(vBrett.x), abs(vBrett.y)) > 4.29) discard;
#include <map_fragment>`)},i}var Ma=class{constructor(e,t){this.anzahl=e;let n=new Et;this.ort=new St(new Float32Array(e*6),3).setUsage(da),this.farbe=new St(new Float32Array(e*6),3).setUsage(da);let s=new Float32Array(e*4),r=[];for(let a=0;a<e;a++)s.set([a/(e-1),0,a/(e-1),1],a*4),a&&r.push(2*a-2,2*a-1,2*a,2*a,2*a-1,2*a+1);n.setAttribute("position",this.ort),n.setAttribute("color",this.farbe),n.setAttribute("uv",new St(s,2)),n.setIndex(r),this.netz=new Qe(n,new Dt({...lc,map:t,vertexColors:!0})),this.netz.frustumCulled=!1,this.netz.visible=!1,this.netz.raycast=()=>{}}setze(e,t,n,s,r){let a=this.anzahl;if(!e||e.length<2){this.netz.visible=!1;return}let o=new U,l=new U,c=new U,h=new U,d=(u,f)=>{let m=Math.min(.99999,Math.max(0,u))*(e.length-1),v=Math.floor(m);return f.lerpVectors(e[v],e[v+1],m-v)};for(let u=0;u<a;u++){let f=u/(a-1);d(f,o),d(Math.min(1,f+.5/a),c),d(Math.max(0,f-.5/a),l),c.sub(l),h.crossVectors(c,l.copy(t.position).sub(o)),h.lengthSq()<1e-12&&h.set(0,1,0),h.normalize().multiplyScalar(s(f)),this.ort.setXYZ(2*u,o.x+h.x,o.y+h.y,o.z+h.z),this.ort.setXYZ(2*u+1,o.x-h.x,o.y-h.y,o.z-h.z);let m=Math.max(0,r(f));this.farbe.setXYZ(2*u,n.r*m,n.g*m,n.b*m),this.farbe.setXYZ(2*u+1,n.r*m,n.g*m,n.b*m)}this.ort.needsUpdate=!0,this.farbe.needsUpdate=!0,this.netz.visible=!0}aus(){this.netz.visible=!1}},hc=class{constructor(e){let t=new Hr(1,0),n=t.attributes.position;for(let s=0;s<n.count;s++){let r=.7+.55*Math.abs(Math.sin(n.getX(s)*12.9+n.getY(s)*7.3+n.getZ(s)*3.7));n.setXYZ(s,n.getX(s)*r,n.getY(s)*r*.8,n.getZ(s)*r)}t.computeVertexNormals(),this.anzahl=e,this.netz=new is(t,new dn({roughness:.55,metalness:.05,flatShading:!0}),e),this.netz.instanceColor=new ns(new Float32Array(e*3).fill(1),3),this.netz.castShadow=!0,this.netz.frustumCulled=!1,this.netz.visible=!1,this.netz.raycast=()=>{},this.belegt=!1}wirf(e,t,n,{kraft:s=2.4,hoch:r=1,richtung:a=null,groesse:o=.06,dauer:l=1500,streu:c=.22,hoehe:h=.6}){let d=this.anzahl,u=new st,f=new At,m=new U,v=[],p=[],g=[],y=[],E=new Te;for(let A=0;A<d;A++){let x=Math.random()*Math.PI*2,_=s*(.35+Math.random()*.8);p.push(new U(t.x+(Math.random()-.5)*c*2,t.y+Math.random()*h,t.z+(Math.random()-.5)*c*2));let b=new U(Math.cos(x)*_,(.6+Math.random()*1.1)*s*r,Math.sin(x)*_);a&&b.addScaledVector(a,s*(.4+Math.random()*.7)),g.push(b),v.push(new U(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize()),y.push(o*(.45+Math.random()*.9)),this.netz.instanceColor.setXYZ(A,...E.setHex(n[A%n.length]).toArray())}this.netz.instanceColor.needsUpdate=!0,this.belegt=!0,this.netz.visible=!0;let M=7.5;e(l,A=>{let x=A*l/1e3,_=A>.72?1-(A-.72)/.28:1;for(let b=0;b<d;b++){let P=y[b]*.5,C=g[b],D=(C.y+Math.sqrt(C.y*C.y+2*M*Math.max(0,p[b].y-P)))/M,I,W=x;if(x<D)I=p[b].y+C.y*x-.5*M*x*x;else{let L=x-D,X=.32*Math.abs(C.y-M*D);I=P+Math.max(0,X*L-.5*M*L*L),W=D+Math.min(L,.35)*.45}m.set(p[b].x+C.x*W,I,p[b].z+C.z*W),f.setFromAxisAngle(v[b],W*(7+b%5*2)),u.compose(m,f,new U().setScalar(y[b]*_)),this.netz.setMatrixAt(b,u)}this.netz.instanceMatrix.needsUpdate=!0},()=>{this.netz.visible=!1,this.belegt=!1})}},uc=class{constructor(e){let t=oc(4,64,(c,h,d)=>{let u=c.createLinearGradient(0,0,0,d);for(let[f,m]of[[0,0],[.3,.16],[.44,.7],[.5,1],[.56,.7],[.7,.16],[1,0]])u.addColorStop(f,`rgba(255,255,255,${m})`);c.fillStyle=u,c.fillRect(0,0,h,d)});this.gruppe=new Kt,this.baender=[new Ma(40,t),new Ma(40,t),new Ma(24,t)];let n=oc(64,128,(c,h,d)=>{let u=c.createLinearGradient(0,0,0,d);for(let[f,m]of[[0,0],[.45,.22],[1,.85]])u.addColorStop(f,`rgba(255,255,255,${m})`);c.fillStyle=u,c.fillRect(0,0,h,d);for(let f=0;f<9;f++)c.fillStyle=`rgba(0,0,0,${.08+f%3*.09})`,c.fillRect(f*7.3%h,0,2+f%3*1.5,d)});n.wrapS=ks,this.saeulen=[.34,.52].map((c,h)=>{let d=new Qe(new Gr(c*.9,c,5,40,1,!0).translate(0,2.5,0),new Dt({...lc,map:n.clone(),opacity:0}));return d.material.map.repeat.set(h?3:2,1),d.visible=!1,d.raycast=()=>{},d});let s=5,r=()=>(s=s*16807%2147483647)/2147483647,a=oc(512,512,(c,h)=>{c.translate(h/2,h/2),c.lineCap="round";let d=(u,f,m,v,p,g)=>{c.beginPath(),c.moveTo(u,f);let y=5;for(let E=0;E<y;E++)if(m+=(r()-.5)*.9,u+=Math.cos(m)*v/y,f+=Math.sin(m)*v/y,c.lineTo(u,f),g&&r()<.45){let[M,A]=[u,f];c.stroke(),d(M,A,m+(r()<.5?.8:-.8),v*.42,p*.55,g-1),c.lineWidth=p,c.beginPath(),c.moveTo(M,A)}c.lineWidth=p,c.stroke()};for(let[u,f,m]of[["rgba(255,255,255,0.32)",13,9],["rgba(255,255,255,1)",4,0]]){s=5,c.strokeStyle=u,c.filter=m?`blur(${m}px)`:"none";for(let v=0;v<11;v++)c.lineWidth=f,d(0,0,v/11*Math.PI*2+r()*.4,130+r()*100,f,2)}});this.riss=new Qe(new bn(1,1).rotateX(-Math.PI/2),cc(new Dt({...lc,map:a,opacity:0}))),this.riss.visible=!1,this.riss.raycast=()=>{},this.riss.renderOrder=3,this.welle=new Qe(new ki(.46,.5,96).rotateX(-Math.PI/2),cc(new Dt({...lc,opacity:0}))),this.welle.visible=!1,this.welle.raycast=()=>{},this.splitter=[new hc(34),new hc(26)];let o=oc(64,64,(c,h)=>{let d=c.createRadialGradient(h/2,h/2,0,h/2,h/2,h/2);for(let[u,f]of[[0,.5],[.5,.22],[1,0]])d.addColorStop(u,`rgba(255,255,255,${f})`);c.fillStyle=d,c.fillRect(0,0,h,h)});this.staubOrt=new St(new Float32Array(90),3).setUsage(da);let l=new Et;l.setAttribute("position",this.staubOrt),this.staub=new Ni(l,new ui({map:o,color:12103894,transparent:!0,opacity:0,depthWrite:!1,size:.6})),this.staub.frustumCulled=!1,this.staub.visible=!1,this.staub.raycast=()=>{},this.gruppe.add(...this.baender.map(c=>c.netz),...this.saeulen,this.riss,this.welle,...this.splitter.map(c=>c.netz),this.staub),e.add(this.gruppe)}nimmAuf(e){e.visible=!1,e.frustumCulled=!1,this.gruppe.add(e)}vorwaermen(e){let t=this.gruppe.children.map(n=>n.visible);for(let n of this.gruppe.children)n.visible=!0;this.gruppe.scale.setScalar(1e-4);try{e()}finally{this.gruppe.scale.setScalar(1),this.gruppe.children.forEach((n,s)=>{n.visible=t[s]})}}werfeSplitter(e,t,n,s={}){(this.splitter.find(r=>!r.belegt)??this.splitter[0]).wirf(e,t,n,s)}werfeStaub(e,t,{weit:n=1.2,dauer:s=900,farbe:r=12103894,kraft:a=.4}={}){let o=this.staubOrt.count,l=Array.from({length:o},(h,d)=>[d/o*Math.PI*2+Math.random()*.4,.35+Math.random()*.65,Math.random()]),c=t.clone();this.staub.material.color.setHex(r),this.staub.visible=!0,e(s,h=>{let d=1-(1-h)**3;for(let u=0;u<o;u++)this.staubOrt.setXYZ(u,c.x+Math.cos(l[u][0])*n*l[u][1]*d,.08+.42*l[u][2]*d,c.z+Math.sin(l[u][0])*n*l[u][1]*d);this.staubOrt.needsUpdate=!0,this.staub.material.opacity=a*(1-h)**1.4,this.staub.material.size=.35+.9*d},()=>{this.staub.visible=!1})}reisseAuf(e,t,n,{gross:s=3.2,dauer:r=1700,drehung:a=Math.random()*6}={}){let o=this.riss;o.position.set(t.x,.018,t.z),o.rotation.y=a,o.material.color.setHex(n).multiplyScalar(2.2),o.visible=!0,e(r,l=>{o.scale.setScalar(s*(.45+.55*(1-(1-Math.min(1,l*5))**3))),o.material.opacity=l<.35?1:(1-(l-.35)/.65)**1.5},()=>{o.visible=!1})}schickeWelle(e,t,n,{gross:s=9,dauer:r=900,verzug:a=0}={}){let o=this.welle;o.position.set(t.x,.024,t.z),o.material.color.setHex(n).multiplyScalar(1.6),e(r+a,l=>{let c=(l*(r+a)-a)/r;o.visible=c>0&&c<1,o.scale.setScalar(.3+s*(1-(1-Math.max(0,c))**2)),o.material.opacity=.8*(1-Math.max(0,c))**1.6},()=>{o.visible=!1})}setzeSaeule(e,t,n,s){this.saeulen.forEach((r,a)=>{r.visible=n>.003,r.visible&&(r.position.set(e.x,.01,e.z),r.scale.set(.55+.45*n,1,.55+.45*n),r.rotation.y=(a?-1:1)*s*.0016,r.material.color.setHex(t).multiplyScalar(a?.8:1.7),r.material.opacity=n*(a?.5:.8))})}ruhe(){for(let e of this.baender)e.aus();for(let e of this.saeulen)e.visible=!1}};var dc={p:{anlauf:220,zeitlupe:760,sturz:1120,einschlag:1240,flug:820,jubel:1980,ende:2750},n:{anlauf:340,zeitlupe:980,sturz:1430,einschlag:1580,flug:840,jubel:2020,ende:2950},b:{anlauf:520,zeitlupe:940,sturz:1240,einschlag:1300,flug:860,jubel:2380,ende:3150},r:{anlauf:320,zeitlupe:920,sturz:1400,einschlag:1580,flug:500,jubel:2350,ende:3050},q:{anlauf:380,zeitlupe:980,sturz:1330,einschlag:1470,flug:1080,jubel:2550,ende:3250},k:{anlauf:560,zeitlupe:980,sturz:1330,einschlag:1470,flug:900,jubel:2420,ende:3150}},Qx=i=>Math.min(1,Math.max(0,i)),Se=(i,e,t)=>Qx((i-e)/(t-e)),je=i=>i<.5?2*i*i:1-(-2*i+2)**2/2,Bn=i=>1-(1-i)**2,eb=i=>1-(1-i)**3,On=(i,e,t)=>i+(e-i)*t,zn=new U(0,1,0),Gi=Math.PI*2,tb=i=>i-Gi*Math.round(i/Gi),fc=(i,e=.3)=>i<=0||i>=1?1:1-e*(1-i)**2*Math.cos(1.5*Math.PI*i),rr=new At,wa=new At,zf=new st,Vf=new U;function ar(i){let{figur:e,opfer:t,d:n,quer:s,dreh:r,vorn:a}=i,{koerper:o,waffe:l}=e.userData;return{stelle(h,d,{kipp:u=0,sy:f=1,dreht:m=0,blick:v=1}={}){e.position.set(h.x,d,h.z),e.scale.set(1/Math.sqrt(f),f,1/Math.sqrt(f)),e.quaternion.setFromAxisAngle(s,u),o.rotation.y=r+tb(a-r)*v+m},bange(h,d,u,f=.2){let m=Se(h,d,u),v=m>0?.024*Math.sin(h*.09)*m:0;t.position.set(i.V.x+s.x*v,0,i.V.z+s.z*v),t.scale.set(1+.05*m,1-.1*m,1+.05*m),t.quaternion.setFromAxisAngle(s,f*m)},fuehre(h,d,u,f){o.updateWorldMatrix(!0,!1),zf.copy(o.matrixWorld).invert(),Vf.copy(h).applyMatrix4(zf),l.position.copy(l.userData.mitte).lerp(Vf,f),o.getWorldQuaternion(rr).invert().multiply(d),l.quaternion.identity().slerp(rr,f),l.scale.setScalar(On(1,u,f))},waffeRuht(){l&&(l.position.copy(l.userData.mitte),l.quaternion.identity(),l.scale.setScalar(1))},zerspringe(h,d={}){let u=i.oseite;i.fx.werfeSplitter(i.effekt,h,[u.fell,u.stoff,2303021,u.stoff,15909198,u.fell],{kraft:2,groesse:.075,...d}),i.funken(h,[u.fell,u.glut,16777215],26,2.2,800)},d:n,quer:s}}function Gf(i,e,t=!1){let n=i.clone().normalize().multiplyScalar(t?-1:1),s=e.clone().addScaledVector(n,-e.dot(n)).normalize(),r=new U().crossVectors(n,s);return new At().setFromRotationMatrix(new st().makeBasis(r,n,s))}function nb(i,e){let t=ar(i),{S:n,T:s,V:r,d:a}=i,o=r.clone().addScaledVector(a,-.6),l=r.clone().addScaledVector(a,-.4),c=e.einschlag+720,h=new U,d=u=>{let f=Se(u,e.einschlag-30,c);return{u:f,y:1.45*Math.sin(Math.PI*f**.78),dreht:.75*(1-f)+Gi*2*(Bn(f)-1),p:l.clone().lerp(s,je(f))}};return{schritt(u){if(u<e.anlauf){let m=je(u/e.anlauf);t.stelle(n,0,{kipp:-.24*m,sy:1-.2*m,blick:m})}else if(u<e.zeitlupe){let m=Se(u,e.anlauf,e.zeitlupe);t.stelle(h.lerpVectors(n,o,Bn(m)),.17*Math.abs(Math.sin(m*Gi)),{kipp:.32*Math.sin(Math.PI*Math.min(1,m*1.25))})}else if(u<e.sturz){let m=je(Se(u,e.zeitlupe,e.sturz-60));t.stelle(o,0,{kipp:.18*m,sy:1-.34*m,dreht:-1.05*m})}else if(u<e.einschlag-30){let m=Se(u,e.sturz,e.einschlag-30);t.stelle(h.lerpVectors(o,l,m),.1*m*m,{kipp:On(.18,-.12,m),sy:On(.66,1.2,m),dreht:On(-1.05,.75,m**1.5)})}else if(u<c){let m=d(u);t.stelle(m.p,m.y,{sy:1+.2*(1-m.u)*Math.min(1,m.u*9),dreht:m.dreht});let v=[];for(let p=0;p<24;p++){let g=d(u-p*13);if(u-p*13<e.einschlag-30)break;let y=i.vorn+g.dreht;v.push(new U(g.p.x-Math.sin(y)*.27,g.y+.55,g.p.z-Math.cos(y)*.27))}i.fx.baender[0].setze(v,i.kamera,i.farbe,p=>.13*(1-p),p=>3.4*(1-p)*(1-m.u*.6))}else{i.fx.baender[0].aus();let m=Se(u,e.jubel+120,e.ende-180);t.stelle(s,.32*Math.sin(Math.PI*m),{sy:fc((u-c)/300,.3),blick:1-je(m),dreht:Gi*je(m)})}if(u<e.einschlag)return t.bange(u,e.zeitlupe,e.einschlag,-.12);let f=Se(u,e.einschlag,e.einschlag+e.flug);return i.opfer.position.set(r.x+a.x*.9*f,2.7*Bn(f),r.z+a.z*.9*f),i.opfer.quaternion.setFromAxisAngle(i.quer,-Math.PI*3.4*Bn(f)),i.opfer.scale.setScalar(1),f},treffer(){i.fx.schickeWelle(i.effekt,r,i.seite.glut,{gross:4.5,dauer:600}),i.funken(r.clone().setY(.5),[16777215,15909198,i.seite.glut],26,2.6,600)},zerlegt:()=>t.zerspringe(i.opfer.position.clone(),{hoch:.5,kraft:2.2}),landung:c,bilder:u=>[[0,u(-.35,.98,.5,n,r,.5,.45)],[e.zeitlupe,u(-.05,1.12,.27,o,r,.5,.5)],[e.sturz,u(.28,1.2,.23,o,r,.5,.45)],[e.einschlag+260,u(.5,1.2,.36,s,r,.5,1.35)],[e.einschlag+e.flug,u(.75,1.02,.5,s,r,.5,1.2)],[e.ende,u(.9,.85,.78,s,null,0,.35)]]}}function ib(i,e){let t=ar(i),{S:n,T:s,V:r}=i,a=2.7,o=new U;return{schritt(l){if(l<e.anlauf){let h=l/e.anlauf,d=.022*Math.sin(l*.16)*h;o.copy(n).addScaledVector(i.quer,d),t.stelle(o,0,{sy:1-.16*je(h),blick:je(h)})}else if(l<e.zeitlupe){let h=Se(l,e.anlauf,e.zeitlupe);t.stelle(o.lerpVectors(n,s,je(h)),a*Bn(h),{sy:1+.12*(1-h),dreht:.9*je(h),kipp:.12*Math.sin(Math.PI*h)})}else if(l<e.sturz){let h=Se(l,e.zeitlupe,e.sturz);t.stelle(s,a+.1*Math.sin(Math.PI*h),{dreht:.9+.5*h,kipp:.1*h})}else if(l<e.einschlag){let h=Se(l,e.sturz,e.einschlag);t.stelle(s,a*(1-h**2.2),{sy:1+.16*h,dreht:1.4*(1-h),kipp:.1*(1-h)});let d=s.clone().setY(a+1.2);i.fx.baender[0].setze([i.figur.position.clone().setY(i.figur.position.y+.3),d],i.kamera,i.farbe,()=>.42,u=>1.1*h*(1-u))}else{i.fx.baender[0].aus();let h=Se(l,e.jubel,e.ende-120);t.stelle(s,.22*Math.sin(Math.PI*h),{sy:fc((l-e.einschlag)/420,.34),blick:1-je(h)})}if(l<e.einschlag)return t.bange(l,e.anlauf,e.einschlag,-.22);let c=Se(l,e.einschlag,e.einschlag+90);return i.opfer.position.copy(r),i.opfer.quaternion.identity(),i.opfer.scale.set(1+.9*c,Math.max(.03,1-c),1+.9*c),c},treffer(){i.fx.reisseAuf(i.effekt,s,i.seite.glut,{gross:3.9}),i.fx.werfeStaub(i.effekt,s,{weit:1.9,dauer:1100,kraft:.5}),i.fx.schickeWelle(i.effekt,s,i.seite.glut,{gross:11,dauer:900,verzug:90}),i.fx.werfeSplitter(i.effekt,s,[7170176,4999264,9275551],{kraft:3.1,groesse:.085,streu:.42,hoehe:.15,dauer:1500})},zerlegt:()=>t.zerspringe(r,{kraft:3.4,hoch:.75,streu:.4,hoehe:.2}),beben:.17,landung:e.einschlag,bilder:l=>[[0,l(-.3,1,.55,n,s,.3,.6)],[e.anlauf,l(-.15,1.12,.42,n,s,.35,.8)],[e.zeitlupe,l(.12,1.22,.6,s,null,0,2.15)],[e.sturz,l(.42,1.25,.56,s,null,0,1.95)],[e.einschlag,l(.5,1.12,.44,s,null,0,.5)],[e.einschlag+600,l(.72,.95,.62,s,null,0,.5)],[e.ende,l(.95,.85,.8,s,null,0,.35)]]}}function sb(i,e){let t=ar(i),{S:n,T:s,V:r,d:a,quer:o}=i,l=1.35+.08*i.weite,c=new U,h=[],d=p=>p<=e.anlauf?0:p<e.zeitlupe?.6*Se(p,e.anlauf,e.zeitlupe)**1.1:p<e.sturz?.6+.13*Se(p,e.zeitlupe,e.sturz):.73+.27*Se(p,e.sturz,e.einschlag)**1.5,u=a.clone().multiplyScalar(.92).setY(-.4).normalize(),f=Gf(u,o),m=new U(.3625,.9,-.25).normalize(),v=f.clone().multiply(new At().setFromUnitVectors(m,zn));return{schritt(p){if(p<e.anlauf){let E=je(p/e.anlauf);t.stelle(n,.05*E,{kipp:-.42*E,blick:E})}else if(p<e.einschlag){let E=d(p);t.stelle(c.lerpVectors(n,s,E),l*4*E*(1-E),{kipp:On(-.48,.42,je(E)),sy:1+.06*Math.sin(Math.PI*E)})}else{let E=Se(p,e.jubel,e.jubel+620);t.stelle(s,.1*Math.sin(Math.PI*E),{sy:fc((p-e.einschlag)/360,.24),kipp:.42*(1-Bn(Se(p,e.einschlag,e.einschlag+260)))-.38*Math.sin(Math.PI*E),blick:1-je(Se(p,e.jubel+380,e.ende-100))})}let g=je(Se(p,e.zeitlupe-180,e.sturz))*(1-je(Se(p,e.einschlag+220,e.jubel+200)));if(g>0){let E=.46*Math.sin(Math.PI*Se(p,e.sturz,e.einschlag+220)),M=i.figur.position.clone().addScaledVector(zn,.62).addScaledVector(a,.3+E).addScaledVector(o,-.14);t.fuehre(M,v,1.25,g)}else t.waffeRuht();if(p>e.sturz-120&&p<e.einschlag+60){let E=i.figur.position.clone().addScaledVector(zn,.62).addScaledVector(a,.3).addScaledVector(u,.75);h.unshift(E),h.length=Math.min(h.length,14)}else h.length&&(h.length-=1);if(i.fx.baender[0].setze(h,i.kamera,i.farbe,E=>.13*(1-E),E=>2.4*(1-E)),p<e.einschlag)return t.bange(p,e.zeitlupe,e.einschlag,.2);let y=Se(p,e.einschlag,e.einschlag+e.flug);return i.opfer.position.set(r.x+a.x*3.5*Bn(y)+o.x*i.seitlich*y,.35+2.6*y*(1.12-y),r.z+a.z*3.5*Bn(y)+o.z*i.seitlich*y),rr.setFromAxisAngle(o,Math.PI*3.2*y),wa.setFromAxisAngle(zn,Math.PI*1.3*y*Math.sign(i.seitlich||1)),i.opfer.quaternion.copy(wa).multiply(rr),i.opfer.scale.setScalar(1),y},treffer(){i.fx.werfeStaub(i.effekt,s,{weit:1.4,dauer:900}),i.fx.schickeWelle(i.effekt,s,i.seite.glut,{gross:6,dauer:700}),i.funken(r.clone().setY(.6),[16777215,15909198,i.seite.glut],34,3,750)},absprung:()=>i.fx.werfeStaub(i.effekt,n,{weit:1,dauer:700}),zerlegt:()=>t.zerspringe(i.opfer.position.clone(),{richtung:a,kraft:1.9}),landung:e.einschlag,bilder:p=>[[0,p(-.35,1,.58,n,s,.4,.55)],[e.anlauf,p(-.12,1.1,.4,n,s,.25,.85)],[e.zeitlupe,p(.15,1.16,.36,n,s,.62,1.45)],[e.sturz,p(.62,1.16,.33,n,s,.85,1.05)],[e.einschlag,p(.72,1.08,.4,s,null,0,.55)],[e.einschlag+e.flug,p(.95,.98,.6,s,i.flugZiel,.3,.7)],[e.ende,p(1.05,.85,.8,s,null,0,.35)]]}}function rb(i,e){let t=ar(i),{S:n,T:s,V:r,d:a,quer:o}=i,{waffe:l}=i.figur.userData,c=l.userData.spitze,h=new U,d=new Te(1,1,1),u=e.einschlag+560,f=e.jubel-120,m=new U,v=new At;return{schritt(p){let g=je(Se(p,u,f)),y=.26*je(Se(p,60,e.anlauf))*(1-je(Se(p,f,e.jubel+160))),E=Se(p,e.jubel+160,e.ende-80);t.stelle(h.lerpVectors(n,s,g),y*(1+.08*Math.sin(p*.006))+.2*Math.sin(Math.PI*E),{kipp:.42*Math.sin(Math.PI*Se(p,u,f)),blick:je(Se(p,0,e.anlauf))*(1-je(E)),sy:1+.05*y});let M=je(Se(p,90,e.anlauf))*(1-je(Se(p,f-60,e.jubel+260))),A=Gi*je(Se(p,120,e.zeitlupe)),x=.62*je(Se(p,e.zeitlupe,e.sturz))*(1-je(Se(p,u-120,u+150)));v.setFromAxisAngle(o,x).multiply(wa.setFromAxisAngle(a,A));let _=i.figur.position.clone().addScaledVector(a,.42).addScaledVector(zn,.86);t.fuehre(_,v,1.12,M),l.updateWorldMatrix(!0,!1),m.copy(c).applyMatrix4(l.matrixWorld);let b=Se(p,e.einschlag-60,e.einschlag+40)*(1-Se(p,e.einschlag+470,e.einschlag+640)),P=i.opfer.position.clone().addScaledVector(zn,.55);if(b>0){let I=[];for(let L=0;L<=14;L++){let X=L/14,Y=.045*Math.sin(X*19-p*.05)*Math.sin(Math.PI*X);I.push(new U().lerpVectors(m,P,X).addScaledVector(o,Y).addScaledVector(zn,Y*.7))}let W=.85+.15*Math.sin(p*.13);i.fx.baender[0].setze(I,i.kamera,i.farbe,()=>.2*b*W,()=>1.6*b),i.fx.baender[1].setze(I,i.kamera,d,()=>.062*b*W,()=>2.6*b)}else{i.fx.baender[0].aus();let I=Se(p,u,f);if(I>0&&I<1){let W=[];for(let L=0;L<16;L++)W.push(new U().lerpVectors(n,s,je(Se(p-L*16,u,f))).setY(.75));i.fx.baender[1].setze(W,i.kamera,i.farbe,L=>.34*(1-L),L=>1*(1-L))}else i.fx.baender[1].aus()}let C=Se(p,e.einschlag-40,e.einschlag+160)*(1-Se(p,e.einschlag+700,e.einschlag+1150));if(i.fx.setzeSaeule(r,i.seite.glut,C,p),i.licht(p<e.einschlag?m:P,p<e.einschlag?5*Se(p,e.anlauf,e.einschlag)**2:0),p<e.einschlag)return t.bange(p,e.zeitlupe,e.einschlag,-.1);let D=Se(p,e.einschlag,e.einschlag+e.flug);return i.opfer.position.set(r.x,1.05*je(D),r.z),i.opfer.quaternion.setFromAxisAngle(zn,5.5*D*D),i.opfer.scale.set(1-.45*D,1+.42*D,1-.45*D),i.opfer.userData.blitz.value=Math.min(1,1.25*D),D},treffer(){i.fx.schickeWelle(i.effekt,r,i.seite.glut,{gross:5,dauer:900}),i.funken(r.clone().setY(.2),[16777215,i.seite.glut],30,1.8,900,-1.6)},zerlegt:()=>{i.funken(i.opfer.position.clone(),[16777215,i.oseite.glut,i.oseite.fell],60,1.5,1300,-2.4)},beben:.05,landung:e.jubel,bilder:p=>[[0,p(-.3,.98,.52,n,r,.2,.65)],[e.anlauf,p(-.05,1.14,.34,n,r,.06,.95)],[e.sturz,p(.2,1.16,.36,n,r,.12,.98)],[e.einschlag+200,p(.45,1.1,.4+.03*i.weite,n,r,.72,.9)],[u+150,p(.7,1.02,.48,r,null,0,.95)],[e.jubel,p(.9,.98,.52,s,null,0,.6)],[e.ende,p(1.05,.85,.8,s,null,0,.35)]]}}function ab(i,e){let t=ar(i),{S:n,T:s,V:r,quer:a}=i,o=new Te(16765562),l=v=>v<=e.anlauf?0:v<e.zeitlupe?.56*je(Se(v,e.anlauf,e.zeitlupe)):v<e.sturz?.56+.16*Se(v,e.zeitlupe,e.sturz):.72+.28*Bn(Se(v,e.sturz,e.einschlag+60)),c=Math.min(.75,.25+.12*i.weite),h=v=>{let p=l(v);return new U().lerpVectors(n,s,p).addScaledVector(a,c*Math.sin(Gi*p)*Math.sin(Math.PI*p)**.5)},d=v=>Gi*(1*Bn(Se(v,80,e.anlauf))+4*l(v)+2*Bn(Se(v,e.einschlag,e.jubel))),u=v=>{let p=Se(v,e.einschlag,e.einschlag+e.flug),g=5.2*Math.PI*p*(.6+.4*p)+i.vorn,y=.95*Math.sin(Math.PI*Math.min(1,p*.62+.05));return{f:p,a:g,p:new U(r.x+Math.cos(g)*y,2.7*p**1.25,r.z+Math.sin(g)*y)}},f=v=>{let p=h(v),g=v*.0135,y=new U(p.x+Math.cos(g)*.62,.85+.12*Math.sin(v*.01),p.z+Math.sin(g)*.62),E=v<e.einschlag?r:u(v).p,M=v<e.einschlag?.35+.9*Se(v,e.zeitlupe,e.einschlag):E.y+.5,A=new U(E.x+Math.cos(g*1.5)*.52,M,E.z+Math.sin(g*1.5)*.52);return y.lerp(A,je(Se(v,e.zeitlupe-120,e.sturz-60))*(1-je(Se(v,e.einschlag+e.flug*.8,e.jubel))))},m=new At;return{schritt(v){let p=h(v),g=Se(v,e.jubel,e.ende-150),y=.14*je(Se(v,0,e.anlauf))*(1-je(Se(v,e.einschlag+200,e.jubel)));t.stelle(p,y,{kipp:.16*Math.sin(Math.PI*Se(v,e.anlauf,e.einschlag))+.24*Math.sin(Math.PI*g),sy:1+.05*Math.sin(v*.02)*(v<e.jubel?1:0),dreht:d(v),blick:1-je(Se(v,e.jubel,e.ende-100))});let E=je(Se(v,40,e.anlauf))*(1-je(Se(v,e.jubel-60,e.jubel+320)));t.fuehre(f(v),m,1.35,E);let M=Math.min(1,E*1.4)*(v<e.jubel?1:0),A=[];for(let P=0;P<30;P++)A.push(f(Math.max(60,v-P*11)));i.fx.baender[0].setze(M>.02?A:null,i.kamera,i.farbe,P=>.15*(1-P),P=>3.6*M*(1-P));let x=Se(v,e.anlauf,e.anlauf+150)*(1-Se(v,e.einschlag+300,e.einschlag+700)),_=[];for(let P=0;P<30;P++){let C=Math.max(0,v-P*10),D=h(C),I=-d(C)*.9;_.push(new U(D.x+Math.cos(I)*.46,.3+.018*P,D.z+Math.sin(I)*.46))}if(i.fx.baender[1].setze(x>.02?_:null,i.kamera,o,P=>.11*(1-P),P=>2.8*x*(1-P)),v<e.einschlag)return t.bange(v,e.zeitlupe,e.einschlag,-.16);let b=u(v);return i.opfer.position.copy(b.p),rr.setFromAxisAngle(zn,-b.a*1.6),wa.setFromAxisAngle(a,1*b.f),i.opfer.quaternion.copy(wa).multiply(rr),i.opfer.scale.setScalar(1-.25*b.f),b.f},treffer(){i.fx.schickeWelle(i.effekt,r,i.seite.glut,{gross:6,dauer:800}),i.fx.werfeStaub(i.effekt,r,{weit:1.2,dauer:1e3,farbe:i.seite.glut,kraft:.35}),i.funken(r.clone().setY(.5),[16777215,15909198,i.seite.glut],40,2.8,900)},zerlegt:()=>{let v=i.opfer.position.clone();t.zerspringe(v,{hoch:.4,kraft:2.4}),i.feuerwerk(v,[i.oseite.fell,i.seite.glut,15909198,16777215])},beben:.07,landung:e.einschlag,bilder:v=>[[0,v(-.35,.96,.55,n,r,.2,.6)],[e.anlauf,v(-.1,1.08,.4,n,r,.15,.75)],[e.zeitlupe,v(.3,1.14,.38+.012*i.weite,n,r,.68,.75)],[e.sturz,v(.65,1.14,.36,n,r,.86,.75)],[e.einschlag+350,v(1,1.12,.46,r,null,0,1.1)],[e.einschlag+e.flug,v(1.35,1.04,.56,r,null,0,1.35)],[e.ende,v(1.5,.85,.8,s,null,0,.35)]]}}function ob(i,e){let t=ar(i),{S:n,T:s,V:r,d:a,quer:o}=i,l=1.75,c=new U,h=new Te(16767370),d=e.einschlag+430,u=e.jubel-60,f=g=>g<e.zeitlupe?On(Math.PI,-.55,je(Se(g,120,e.zeitlupe))):g<e.sturz?-.55-.28*je(Se(g,e.zeitlupe,e.sturz)):g<e.einschlag+70?On(-.83,2.02,Se(g,e.sturz,e.einschlag+70)**1.7):On(2.02,Math.PI,je(Se(g,e.einschlag+330,e.jubel-40))),m=g=>new U().addScaledVector(a,Math.sin(g)).addScaledVector(zn,Math.cos(g)),v=g=>{let y=Se(g,e.sturz,e.einschlag+40);return n.clone().addScaledVector(zn,On(1.75,1.02,y)).addScaledVector(a,On(-.05,.42,y))},p=null;return{schritt(g){let y=Se(g,d,u),E=Se(g,e.jubel,e.ende-120),M=je(Se(g,80,e.zeitlupe))-1.35*Se(g,e.sturz,e.einschlag)+.35*Se(g,e.einschlag,e.einschlag+300);t.stelle(c.lerpVectors(n,s,je(y)),.5*4*y*(1-y)+.16*Math.sin(Math.PI*E),{kipp:-.2*M+.18*Math.sin(Math.PI*y),sy:y>=1?fc((g-u)/320,.18):1+.06*Math.max(0,M),blick:je(Se(g,0,e.anlauf*.7))*(1-je(E))});let A=je(Se(g,60,e.anlauf))*(1-je(Se(g,u-260,e.jubel+120))),x=f(g),_=m(x),b=v(g),P=On(1,l,je(Se(g,120,e.zeitlupe))*(1-je(Se(g,e.einschlag+330,u)))),C=b.clone().addScaledVector(_,.31*P);y>0&&C.add(c.clone().sub(n)),t.fuehre(C,Gf(_,o,!0),P,A);let D=Se(g,e.sturz,e.sturz+40)*(1-Se(g,e.einschlag+90,e.einschlag+330));if(D>0){let L=[],X=[],Y=Math.min(g,e.einschlag+70);for(let q=0;q<22;q++){let ce=Math.max(e.sturz,Y-q*8),V=m(f(ce)),J=v(ce);L.push(J.clone().addScaledVector(V,.92*P)),X.push(J.clone().addScaledVector(V,.68*P))}i.fx.baender[0].setze(L,i.kamera,h,q=>.2*(1-q*.7),q=>2.6*D*(1-q)),i.fx.baender[1].setze(X,i.kamera,i.farbe,q=>.26*(1-q*.7),q=>1.5*D*(1-q))}else i.fx.baender[0].aus(),i.fx.baender[1].aus();if(g<e.einschlag)return t.bange(g,e.anlauf,e.einschlag,-.1);let I=Se(g,e.einschlag,e.einschlag+e.flug);p??=i.schneide(o,r);let W=eb(Se(g,e.einschlag+60,e.einschlag+e.flug));for(let[L,X]of[[0,1],[1,-1]]){let Y=p[L];Y.position.set(r.x+o.x*X*(.02+.62*W),.28*Math.sin(Math.PI*W),r.z+o.z*X*(.02+.62*W)),Y.quaternion.setFromAxisAngle(a,-X*1.15*W),Y.userData.blitz.value=.9*Se(I,.62,1),Y.scale.setScalar(1-.35*Se(I,.75,1))}return I},treffer(){i.fx.reisseAuf(i.effekt,r,16761946,{gross:3.1,dauer:1500}),i.fx.schickeWelle(i.effekt,r,i.seite.glut,{gross:8,dauer:850}),i.fx.werfeStaub(i.effekt,r,{weit:1.3,dauer:900}),i.funken(r.clone().setY(.4),[15909198,16777215,15909198,i.seite.glut],50,3.4,950)},zerlegt:()=>{t.zerspringe(r.clone().addScaledVector(o,.45),{kraft:1.7}),i.funken(r.clone().addScaledVector(o,-.45),[i.oseite.fell,i.oseite.glut,16777215],24,2,800)},beben:.12,landung:u,ende:()=>{p?.forEach(g=>g.removeFromParent())},bilder:g=>[[0,g(-.35,.98,.56,n,r,.4,.75)],[e.anlauf,g(-.15,1.12,.44,n,r,.25,1.15)],[e.zeitlupe,g(.1,1.2,.46,n,r,.35,1.35)],[e.sturz,g(.35,1.2,.42,n,r,.5,1.2)],[e.einschlag,g(.5,1.1,.38,n,r,.8,.7)],[e.einschlag+e.flug,g(.85,1.04,.44,r,s,.3,.6)],[e.ende,g(1,.85,.8,s,null,0,.4)]]}}var lb={p:nb,r:ib,n:sb,b:rb,q:ab,k:ob};function Hf(i){let e=i.figur.userData.typ;return lb[e](i,dc[e])}var Wf={p:"Bauer",r:"Turm",n:"Springer",b:"Laeufer",q:"Dame",k:"Koenig"},cb=30,Xf=280,hb=150,qf=.16,ub=-58*Math.PI/180,Zn=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Hi={w:{fell:7824629,fellGlanz:12167935,stoff:4141e3,stoffGlanz:9405695,glut:10124287},b:{fell:11115172,fellGlanz:15129055,stoff:16747054,stoffGlanz:16761994,glut:16751173}},db=["Inlay","Neon"],fb=[[0,16751173],[.32,14830550],[.62,7824629],[1,3116287]],_i={glut:.35,neon:.42,schein:.22},au={an:{glut:3.8,neon:3.4},aus:{glut:2.4,neon:1.25}},pb=.85,Ea={staerke:.6,radius:.5,schwelle:2.2},Ta=[{dpr:2,spiegel:1024,schatten:2048,unschaerfe:!0},{dpr:1.6,spiegel:768,schatten:2048,unschaerfe:!0},{dpr:1.3,spiegel:512,schatten:1024,unschaerfe:!1},{dpr:1,spiegel:512,schatten:1024,unschaerfe:!1}],mb=24,$f=40;function vi(i){return{x:i.charCodeAt(0)-97-3.5,z:3.5-(Number(i[1])-1)}}function gb(i,e){let t=Math.floor(i+4),n=Math.floor(4-e);return t<0||t>7||n<0||n>7?null:"abcdefgh"[t]+(n+1)}var or=i=>i-2*Math.PI*Math.round(i/(2*Math.PI)),wn=i=>i<.5?2*i*i:1-(-2*i+2)**2/2,_b=(i,e,t,n,s)=>.5*(2*e+(t-i)*s+(2*i-5*e+4*t-n)*s*s+(3*e-i-3*t+n)*s*s*s);function pc(i,e){let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let[n,s]=i[t],[r,a]=i[t+1],o=i[Math.max(0,t-1)][1],l=i[Math.min(i.length-1,t+2)][1],c=Math.min(1,Math.max(0,(e-n)/(r-n))),h={};for(let d of Object.keys(s))h[d]=_b(o[d],s[d],a[d],l[d],c);return h}var jf=i=>1+2.7*(Math.min(1,i)-1)**3+1.7*(Math.min(1,i)-1)**2,vb=i=>i<.55?(i/.55)**2:i<.82?1-.18*Math.sin((i-.55)/.27*Math.PI):1-.06*Math.sin((i-.82)/.18*Math.PI);function xb(){let t=document.createElement("canvas");t.width=2048,t.height=1024;let n=t.getContext("2d"),s=n.createLinearGradient(0,0,0,1024);for(let[c,h]of[[0,"#04030a"],[.38,"#110f28"],[.5,"#1f1a46"],[.58,"#120f27"],[1,"#05040b"]])s.addColorStop(c,h);n.fillStyle=s,n.fillRect(0,0,2048,1024);let r=11,a=()=>(r=r*16807%2147483647)/2147483647;n.globalCompositeOperation="lighter";let o=["119,100,245","226,75,214","66,200,238","255,154,69","47,140,255"];for(let c=0;c<30;c++){let h=a()*2048,d=1024*(.3+a()*.34),u=80+a()*280,f=.05+a()*.11;for(let m of[h-2048,h,h+2048]){if(m+u<0||m-u>2048)continue;let v=n.createRadialGradient(m,d,0,m,d,u);v.addColorStop(0,`rgba(${o[c%o.length]},${f})`),v.addColorStop(1,`rgba(${o[c%o.length]},0)`),n.fillStyle=v,n.fillRect(m-u,d-u,u*2,u*2)}}for(let c=0;c<1100;c++){let h=a()<.05;n.fillStyle=`rgba(255,255,255,${.25+a()*.75})`,n.fillRect(a()*2048,a()**1.5*1024*.62,h?2:1,h?2:1)}let l=new di(t);return l.colorSpace=Ft,l}var bb={name:"Brettspiegel",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
    uniform mat4 textureMatrix;
    varying vec4 vUv;
    varying vec3 vWelt;
    #include <common>
    #include <logdepthbuf_pars_vertex>
    void main() {
      vUv = textureMatrix * vec4(position, 1.0);
      vWelt = (modelMatrix * vec4(position, 1.0)).xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
    uniform sampler2D tDiffuse;
    varying vec4 vUv;
    varying vec3 vWelt;
    #include <logdepthbuf_pars_fragment>
    void main() {
      #include <logdepthbuf_fragment>
      vec4 spiegel = texture2DProj(tDiffuse, vUv);
      float flach = 1.0 - abs(normalize(cameraPosition - vWelt).y);
      float hell = min(1.0, max(spiegel.r, max(spiegel.g, spiegel.b)));
      // Glanzlichter ged\xE4mpft: sonst steht die Schwertklinge als greller Strich auf dem Brett
      gl_FragColor = vec4(min(spiegel.rgb / max(spiegel.a, 0.001), vec3(0.9)), spiegel.a * mix(0.10, 0.46, flach * flach) * (0.75 + 0.25 * hell));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`},yb=`
float h31(vec3 p) { p = fract(p * 0.3183099 + vec3(0.71, 0.113, 0.419)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float rausch(vec3 x) {
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1, 0, 0)), f.x), mix(h31(i + vec3(0, 1, 0)), h31(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(h31(i + vec3(0, 0, 1)), h31(i + vec3(1, 0, 1)), f.x), mix(h31(i + vec3(0, 1, 1)), h31(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { float s = 0.0; float a = 0.5; for (int i = 0; i < 5; i++) { s += a * rausch(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; } return s; }`;function Sb(i,e){i.customProgramCacheKey=()=>`marmor-${e}`,i.onBeforeCompile=t=>{rc(t),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWelt;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWelt = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWelt;
float aderWert = 0.0;
${yb}
float welle(vec3 p) { return (rausch(p) + 0.5 * rausch(p * 2.03 + 3.1) + 0.22 * rausch(p * 4.3 + 7.7)) / 1.72 - 0.5; }
// Ader entlang f = 0: x = Deckung des Kerns, y = weicher Hof darum; breite = halbe Breite im Brettma\xDF, px = Brettma\xDF je Bildpunkt
vec2 ader(float f, float breite, float hof, float px) {
  float d = abs(f) / max(fwidth(f), 1e-5);
  float w = breite / px;
  return vec2((1.0 - smoothstep(max(w, 0.9) * 0.3, max(w, 0.9) + 0.6, d)) * min(w / 0.9, 1.0), exp(-d * px / hof));
}`).replace("#include <color_fragment>",`#include <color_fragment>
      {
        vec2 feld = floor(vWelt.xz);
        // Startwert 18,5: damit gibt es auf keinem Feld geschlossene Kringel (durchprobiert)
        vec3 versatz = vec3(h31(vec3(feld, 19.5)), h31(vec3(feld, 20.5)), h31(vec3(feld, 21.5))) * 40.0;
        vec3 q = vec3(vWelt.x, 0.0, vWelt.z) + versatz;
        float px = max(length(vec2(dFdx(vWelt.x), dFdy(vWelt.x))), length(vec2(dFdx(vWelt.z), dFdy(vWelt.z))));
        vec2 rand = abs(fract(vWelt.xz) - 0.5);
        float zumRand = max(rand.x, rand.y);
        float innen = smoothstep(0.5 - px, 0.5 - px * 3.0, zumRand);      // am Plattenrand springt das Muster: dort keine Adern
        float wolke = fbm(q * 2.1);
        float winkel = h31(vec3(feld, 22.5)) * 6.283;
        vec2 r = vec2(cos(winkel), sin(winkel));
        float zug = welle(q * 1.15);
        float zitter = (rausch(q * 5.5) - 0.5) * 0.10 + (rausch(q * 15.0) - 0.5) * 0.035;
        float haupt = sin(3.1416 * (dot(vWelt.xz, r) * 0.95 + zug * 1.3 + zitter));
        float neben = sin(3.1416 * (dot(vWelt.xz, vec2(r.x * 0.35 - r.y * 0.94, r.y * 0.35 + r.x * 0.94)) * 1.9 + zug * 2.2 + zitter * 1.6 + 0.4));
        float dicke = rausch(q * 3.1 + 5.0);
        vec2 h = ader(haupt, mix(0.0008, 0.0105, dicke * dicke), 0.05, px) * smoothstep(0.25, 0.70, rausch(q * 1.4 + 9.0));
        vec2 n = ader(neben, mix(0.0006, 0.0032, dicke), 0.03, px) * smoothstep(0.35, 0.75, rausch(q * 1.7 + 21.0));
        aderWert = clamp(h.x + n.x * 0.6, 0.0, 1.0) * innen;
        float hof = clamp(h.y + n.y * 0.35, 0.0, 1.0) * innen;
        ${e?`diffuseColor.rgb *= mix(0.80, 1.12, wolke);
        diffuseColor.rgb *= mix(vec3(1.0), vec3(0.46, 0.42, 0.66), clamp(aderWert * 0.75 + hof * 0.20, 0.0, 1.0));`:`diffuseColor.rgb *= mix(0.72, 1.25, wolke);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.40, 0.255, 0.085), clamp(aderWert * 0.72 + hof * 0.035, 0.0, 1.0));`}
        float fuge = smoothstep(0.5 - px * 1.5 - 0.004, 0.5 - 0.002, zumRand);
        diffuseColor.rgb *= 1.0 - fuge * 0.5;
      }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor *= mix(1.0, 1.6, aderWert);`)}}function Mb(i){if(i==="FeldHell"||i==="FeldDunkel"){let t=i==="FeldHell",n=new Ws({name:i,color:t?9604276:2038325,roughness:.34,specularIntensity:.22,envMapIntensity:.55});return Sb(n,t),n}let e=t=>Object.assign(t,{onBeforeCompile:n=>rc(n),customProgramCacheKey:()=>"begrenzt"});return i==="Rahmen"?e(new Ws({name:i,color:921109,roughness:.45,specularIntensity:.4,clearcoat:.45,clearcoatRoughness:.18,envMapIntensity:.6})):i==="Gold"?e(new dn({name:i,color:15909198,roughness:.42,metalness:1})):i==="Schrift"?e(new dn({name:i,color:16775147,roughness:.5,emissive:16775147,emissiveIntensity:.6})):new Dt({name:i,color:8019199})}function wb(i){let e=i.geometry.attributes.position,t=[4376814,7824629,14830550,16751173].map(l=>new Te(l)),n=new Float32Array(e.count*3),s=new Te,r=1/0,a=-1/0,o=l=>e.getX(l)*Math.sign(e.getZ(l));for(let l=0;l<e.count;l++)r=Math.min(r,o(l)),a=Math.max(a,o(l));for(let l=0;l<e.count;l++){let c=(o(l)-r)/(a-r)*(t.length-1),h=Math.min(t.length-2,Math.floor(c));s.copy(t[h]).lerp(t[h+1],c-h).toArray(n,l*3)}i.geometry.setAttribute("color",new St(n,3)),i.material=new Dt({name:"Marke",vertexColors:!0}),i.receiveShadow=!1}var Eb={name:"Filmlook",uniforms:{tDiffuse:{value:null},kino:{value:0},zeit:{value:0},offset:{value:.95},darkness:{value:1.15}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float kino; uniform float zeit; uniform float offset; uniform float darkness;
    varying vec2 vUv;
    void main() {
      vec2 d = vUv - 0.5;
      float saum = kino * 0.006 * dot(d, d) * 4.0;
      vec4 farbe = texture2D(tDiffuse, vUv);
      if (saum > 0.0) {
        farbe.r = texture2D(tDiffuse, vUv + d * saum).r;
        farbe.b = texture2D(tDiffuse, vUv - d * saum).b;
      }
      float rand = smoothstep(0.3, 1.0, length(d) * 1.414 * offset);
      farbe.rgb *= 1.0 - rand * darkness * 0.55;
      float korn = fract(sin(dot(vUv * vec2(1234.5, 987.6) + zeit, vec2(12.9898, 78.233))) * 43758.5453);
      farbe.rgb += (korn - 0.5) * 0.035 * kino;
      gl_FragColor = farbe;
    }`};function Aa(i,e,t=.5,n=.5){let s=document.createElement("canvas");s.width=s.height=i;let r=s.getContext("2d"),a=r.createRadialGradient(i/2,i*t,0,i/2,i*t,i*n);for(let[l,c]of e)a.addColorStop(l,c);r.fillStyle=a,r.fillRect(0,0,i,i);let o=new di(s);return o.colorSpace=Ft,o}var ou=class{rig=new tc;rand={oben:56,unten:56};#e;#n;#t=new Li;#s=new zt(cb,1,.5,300);#r={};#b=[];#i=new Map;#l=new Kt;#D=new Kt;#ue={feld:[],punkt:[],ring:[]};#y=[];#m=[];#v=[];#u=new Map;#V=null;#A=!1;#c=null;#G=null;#N=!0;#M=null;#C=null;#U=null;#d=null;#H=!0;#R=!1;#h=null;#S=null;#Q=!1;#x=0;leuchtstaerke=1;#W=[];#X=1;#P=null;beiGuete=null;#w=null;#k=[];#ee=null;#te=null;#q=au.aus;#$=null;#F=null;#E=null;#g=!1;#j=!0;#ne=!1;#Y=0;#I=0;#f=1;#p=1;#O=1;#Z=new Jr;#de=new Jt(new U(0,1,0),0);#fe=new U;#ie;#_;constructor(e){this.#e=e;let t=new Hl({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.setClearColor(0,0),t.toneMapping=ls,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=as,this.#n=t;let n=new Qs(t);this.#t.environment=n.fromScene(new ql,.04).texture,this.#t.environmentIntensity=.5,n.dispose(),this.#t.background=Aa(256,[[0,"#2c2950"],[.5,"#191827"],[1,"#0c0c12"]],.46,.74);let s=new Qe(new Wr(140,48,24),new Dt({map:xb(),side:Gt,depthWrite:!1,toneMapped:!1}));s.renderOrder=-1,this.#G=s,this.#t.add(s);let r=new pi(10466559,1.7);r.position.set(-2,4.5,10);let a=new pi(16757895,1.5);a.position.set(2,4.5,-10),this.#t.add(r,a,new $r(9275135,1709606,.35));let o=new pi(16774890,2.9);o.position.set(-6,11,1.5);let l=new pi(12568831,.55);l.position.set(7,6,-2),this.#t.add(l),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:2,far:30}),o.shadow.bias=-5e-4,o.shadow.normalBias=.03,o.shadow.radius=3,this.#P=o,this.#t.add(o,this.#l,this.#D);let c=document.createElement("canvas");c.width=128,c.height=4;let h=c.getContext("2d"),d=h.createLinearGradient(0,0,128,0);for(let[f,m]of[[0,0],[.42,.25],[.5,1],[.58,.25],[1,0]])d.addColorStop(f,`rgba(255,255,255,${m})`);h.fillStyle=d,h.fillRect(0,0,128,4),this.#d=new Qe(new bn(2.4,16).rotateX(-Math.PI/2).rotateY(.6),new Dt({map:new di(c),transparent:!0,opacity:0,color:15328511,blending:Sn,depthWrite:!1,toneMapped:!1})),this.#d.visible=!1,this.#d.raycast=()=>{},this.#t.add(this.#d),this.#h=new Qe(new ki(.36,.5,64).rotateX(-Math.PI/2),new Dt({color:16777215,transparent:!0,opacity:0,blending:Sn,depthWrite:!1,toneMapped:!1})),this.#h.visible=!1,this.#h.raycast=()=>{},cc(this.#h.material),this.#S=new ss(16777215,0,7,1.6),this.#t.add(this.#h,this.#S),this.#w=new uc(this.#t),t.localClippingEnabled=!0;let u=new Qe(new bn(13,13).rotateX(-Math.PI/2),new Dt({map:Aa(128,[[0,"rgba(126,104,255,0.6)"],[.6,"rgba(126,104,255,0.34)"],[.8,"rgba(110,90,240,0.1)"],[1,"rgba(110,90,240,0)"]]),transparent:!0,depthWrite:!1,blending:Sn}));u.position.y=-.36,u.material.opacity=_i.schein,this.#$=u,this.#t.add(u)}async lade(e,t){let n=await Bf(e,{ersatz:t,anisotropie:Math.min(4,this.#n.capabilities.getMaxAnisotropy())}),s=new Kt;for(let{geometrie:o,material:l}of n.get("Brett").teile){let c=new Qe(o,Mb(l));c.name=l,c.receiveShadow=!0,db.includes(l)&&this.#pe(c),l==="Marke"&&wb(c),s.add(c)}this.#c=new Sa(new bn(8,8),{textureWidth:1024,textureHeight:1024,clipBias:.002,multisample:0,shader:bb}),this.#c.rotateX(-Math.PI/2),this.#c.position.y=.0015,Object.assign(this.#c.material,{transparent:!0,depthWrite:!1});let r=this.#c.onBeforeRender;this.#c.onBeforeRender=(...o)=>{let l=this.#t.background,c=this.#n.autoClear;this.#t.background=null,this.#G.visible=!1,this.#n.autoClear=!0;try{r.apply(this.#c,o)}finally{this.#n.autoClear=c,this.#t.background=l,this.#G.visible=!0}},this.#c.visible=this.#N,this.#t.add(this.#c),this.#t.add(s);for(let[o,l]of Object.entries(Wf)){let c=n.get(l);if(!c)throw new Error(`Figur ${l} fehlt in der Modelldatei`);let h={koerper:c.teile[0].geometrie,waffe:null,bilder:c.bilder};if(c.waffe){let d=new xn().setFromBufferAttribute(c.waffe.geometrie.attributes.position).getCenter(new U);h.waffe={geometrie:c.waffe.geometrie,mitte:d,spitze:c.waffe.spitze?new U(...c.waffe.spitze).sub(d):new U}}this.#r[o]=h}this.#be(),this.#B(this.#g);let a=new Qe(this.#r.p.koerper,ac(this.#r.p.bilder,Hi.w,new Jt(new U(0,1,0),0)));a.raycast=()=>{},this.#w.nimmAuf(a)}#pe(e){let t=e.geometry.attributes.position,n=new Float32Array(t.count*3),s=fb.map(([a,o])=>[a,new Te(o)]),r=new Te;for(let a=0;a<t.count;a++){let o=Math.min(1,Math.max(0,(t.getZ(a)+4.4)/8.8)),l=1;for(;l<s.length-1&&o>s[l][0];)l++;let[c,h]=s[l-1],[d,u]=s[l];r.copy(h).lerp(u,(o-c)/(d-c)),r.multiplyScalar(1/Math.max(r.r,r.g,r.b)),n.set([r.r,r.g,r.b],a*3)}e.geometry.setAttribute("color",new St(n,3)),e.material=new Dt({vertexColors:!0,name:e.material.name}),e.receiveShadow=!1,this.#b.push(e.material)}set glanz(e){if(this.#g=!!e&&this.#j,this.#g&&!this.#E)try{let t=this.#n.extensions;if(!t.has("EXT_color_buffer_float")&&!t.has("EXT_color_buffer_half_float"))throw new Error("keine HDR-Zwischenbilder");let n=new Mt(1,1,{type:Ct,samples:4}),s=new jl(this.#n,n);s.addPass(new Yl(this.#t,this.#s));let r=new sr(new De(1,1),Ea.staerke,Ea.radius,Ea.schwelle),a=r.materialHighPassFilter,o=a.fragmentShader.replace("vec4 texel = texture2D( tDiffuse, vUv );",`vec4 texel = texture2D( tDiffuse, vUv );
			bool gueltig = texel.r >= 0.0 && texel.g >= 0.0 && texel.b >= 0.0 && texel.r < 64.0 && texel.g < 64.0 && texel.b < 64.0;
			texel = gueltig ? vec4( texel.rgb, 1.0 ) : vec4( 0.0 );`).replace("luminance( texel.xyz )","max( texel.x, max( texel.y, texel.z ) )");if(o===a.fragmentShader)throw new Error("Helligkeitsfilter von three.js hat sich ge\xE4ndert");a.fragmentShader=o,a.needsUpdate=!0,s.addPass(r),this.#U=r,this.#M=new Jl(this.#t,this.#s,{focus:10,aperture:.0016,maxblur:.008}),this.#M.enabled=!1,s.addPass(this.#M),this.#C=new ir(Eb),s.addPass(this.#C),s.addPass(new Zl),s.setPixelRatio(this.#O),s.setSize(this.#f,this.#p),this.#E=s}catch(t){console.warn("Leuchteffekt nicht verf\xFCgbar:",t),this.#j=!1,this.#g=!1}this.#B(this.#g),this.anfordern()}get glanz(){return this.#g}set spiegel(e){this.#N=!!e,this.#c&&(this.#c.visible=this.#N),this.anfordern()}get spiegel(){return this.#N}set guete(e){let t=Math.min(Ta.length-1,Math.max(0,Math.round(e)||0));if(t===this.#x)return;this.#x=t;let n=Ta[t];this.#c?.getRenderTarget().setSize(n.spiegel,n.spiegel),this.#P.shadow.mapSize.x!==n.schatten&&(this.#P.shadow.mapSize.set(n.schatten,n.schatten),this.#P.shadow.map?.dispose(),this.#P.shadow.map=null),this.#f>1&&this.groesse(this.#f,this.#p,this.#X)}get guete(){return this.#x}#me(e){if(window.__ohneIntro!==void 0||this.#x>=Ta.length-1||(this.#W.push(e),this.#W.length<$f))return;this.#W.splice(0).sort((n,s)=>n-s)[$f>>1]>mb&&(this.guete=this.#x+1,this.beiGuete?.(this.#x))}#B(e){this.#q=e?au.an:au.aus,ru.value=e?1.9:0,this.#J("brett",this.#u.get("brett")??0);for(let[t,n]of this.#u)this.#J(t,n)}#J(e,t){if(e==="brett"){for(let n of this.#b)n.color.setScalar(_i.neon+(this.#q.neon-_i.neon)*t);this.#$&&(this.#$.material.opacity=_i.schein+(1-_i.schein)*t)}else e.userData?.glut&&(e.userData.glut.emissiveIntensity=_i.glut+(this.#q.glut-_i.glut)*t)}#a(e,t,n){e&&(this.#v.push({ziel:e,start:performance.now(),dauer:t,form:n}),this.anfordern())}#ge(e,t){let n=new Map,s=this.#V&&this.#i.get(this.#V);s&&n.set(s,pb);for(let a of[...this.#v]){let o=Math.min(1,(t-a.start)/a.dauer);n.set(a.ziel,Math.max(n.get(a.ziel)??0,Math.min(1,Math.max(0,a.form(o))))),o>=1&&this.#v.splice(this.#v.indexOf(a),1)}let r=this.#v.length>0;for(let a of new Set([...this.#u.keys(),...n.keys()])){let o=n.get(a)??0,l=this.#u.get(a)??0,c=l+(o-l)*(1-Math.exp(-e*(o>l?16:4.5)));Math.abs(c-o)<.01&&(c=o),c!==l&&this.#J(a,c),c<=0?this.#u.delete(a):this.#u.set(a,c),c!==o&&(r=!0)}return r}leuchtwerte(){return{brett:this.#u.get("brett")??0,figuren:[...this.#u.keys()].filter(e=>e!=="brett").map(e=>e.userData.feld),neon:this.#b[0]?.color.r??null,glut:[...this.#i.values()].map(e=>e.userData.glut.emissiveIntensity).reduce((e,t)=>Math.max(e,t),0)}}ordnung(){let e=[],t=new U(1,1,1);for(let[s,r]of this.#i){let a=vi(s),{koerper:o,waffe:l,dreh:c,schatten:h,blitz:d}=r.userData;r.visible&&h.visible&&d.value===0&&Math.hypot(r.position.x-a.x,r.position.y,r.position.z-a.z)<.001&&r.scale.distanceTo(t)<.001&&Math.abs(r.quaternion.w)>1-1e-6&&Math.abs(or(o.rotation.y-c))<.001&&(!l||l.position.distanceTo(l.userData.mitte)<.001&&Math.abs(l.quaternion.w)>1-1e-6&&l.scale.distanceTo(t)<.001)||e.push(s)}let n=[...this.#w.gruppe.children,this.#h].filter(s=>s.visible).length;return{schief:e,effekte:n,objekte:this.#t.children.length,kino:this.rig.kino!==null}}#se(e,t){let n=this.#r[e],s=ac(n.bilder,Hi[t]),r=this.#re(e,s),a=r.userData.waffe,{glut:o,blitz:l}=s.userData;o.emissiveIntensity=_i.glut;let c=t==="b"?Math.PI:0;r.rotation.y=c;let h=new Kt;h.add(r),this.#ee??=new bn(1,1).rotateX(-Math.PI/2),this.#te??=new Dt({map:Aa(64,[[0,"rgba(0,0,0,0.62)"],[.55,"rgba(0,0,0,0.3)"],[1,"rgba(0,0,0,0)"]]),transparent:!0,depthWrite:!1,toneMapped:!1});let d=new Qe(this.#ee,this.#te);return d.scale.setScalar(e==="p"?.78:1.02),d.position.y=.003,d.raycast=()=>{},h.add(d),h.userData={typ:e,farbe:t,feld:null,koerper:r,waffe:a,dreh:c,glut:o,blitz:l,schatten:d},h}#re(e,t){let n=this.#r[e],s=new Kt,r=a=>Object.assign(new Qe(a,t),{castShadow:!0,receiveShadow:!0});if(s.add(r(n.koerper)),s.userData.waffe=null,n.waffe){let a=new Kt;a.position.copy(n.waffe.mitte),a.userData={mitte:n.waffe.mitte,spitze:n.waffe.spitze};let o=r(n.waffe.geometrie);o.position.copy(n.waffe.mitte).negate(),a.add(o),s.add(a),s.userData.waffe=a}return s}#_e(e,t,n){return e.visible=!1,[1,-1].map(s=>{let r=new Jt(t.clone().multiplyScalar(s),0),a=r.clone(),o=ac(this.#r[e.userData.typ].bilder,Hi[e.userData.farbe],a);o.userData.glut.emissiveIntensity=_i.glut;let l=this.#re(e.userData.typ,o);l.rotation.y=e.userData.dreh;let c=new Kt;return c.add(l),c.position.set(n.x,0,n.z),c.userData={blitz:o.userData.blitz},l.traverse(h=>{h.isMesh&&(h.onBeforeRender=()=>a.copy(r).applyMatrix4(c.matrixWorld))}),this.#t.add(c),c})}#ve(e){let t=this.#se(e.typ,e.farbe);t.userData.feld=e.feld,this.#ae(t),this.#l.add(t),this.#i.set(e.feld,t)}#ae(e){let t=vi(e.userData.feld);e.position.set(t.x,0,t.z),e.scale.set(1,1,1),e.quaternion.identity(),e.userData.koerper.rotation.set(0,e.userData.dreh,0)}abgleichen(e){this.#le();for(let n of this.#m.filter(s=>s.figur||s.art==="kamera"))this.#z(n);this.rig.kino=null,this.#A=!1,this.#v=this.#v.filter(n=>n.ziel==="brett");let t=new Map(e.map(n=>[n.feld,n]));for(let[n,s]of this.#i){let r=t.get(n);!r||r.typ!==s.userData.typ||r.farbe!==s.userData.farbe?(this.#l.remove(s),this.#i.delete(n)):this.#ae(s)}for(let n of e)this.#i.has(n.feld)||this.#ve(n);for(let n of[...this.#l.children])this.#i.get(n.userData.feld)!==n&&this.#l.remove(n);this.anfordern()}stand(){return[...this.#i.entries()].map(([e,t])=>({feld:e,typ:t.userData.typ,farbe:t.userData.farbe}))}spieleZug(e){let t=this.#i.get(e.von);if(!t)return Promise.resolve();let n=e.geschlagen?this.#i.get(e.geschlagen.feld):null,s=e.rochade?this.#i.get(e.rochade.turmVon):null;for(let A of[t,n,s])A&&this.#K(A);if(n&&this.wirdHeld(e))return this.#xe(e,t,n);let r=t.position.clone(),a=vi(e.nach),o=a.x-r.x,l=a.z-r.z,c=Math.hypot(o,l),h=e.typ==="n",d=h?1:Math.min(4,Math.max(1,Math.round(c/1.7))),u=Zn?h?.75:.14:h?.85:.24,f=h?Xf+130:Xf+55*c,m=Zn?0:hb,v=new U(l,0,-o).normalize(),p=s?.position.clone(),g=s?vi(e.rochade.turmNach):null,y=!1,E=f+m,M=A=>A<.7?1:(1-A)/.3;if(this.#a(t,E+500,M),this.#a(s,E+500,M),n){let A=f*.75/(E+900);this.#a(n,f,x=>x>.45?1:0),this.#a("brett",E+900,x=>x>A?.75*Math.sin(Math.PI*Math.min(1,(x-A)/(1-A))):0)}return this.#oe(f+m,A=>{let x=A*(f+m),_=Math.min(1,x/f),b=wn(_),P=Zn?Math.sin(Math.PI*_):_<1?Math.sin(Math.PI*(b*d%1)):0;if(t.position.set(r.x+o*b,r.y*(1-b)+u*P,r.z+l*b),!Zn){let C=m?Math.min(1,Math.max(0,(x-f)/m)):1,D=_<1?1+.08*P-.14*(1-P)**4*Math.min(1,_/.12):1-.14*(1-C)**2*Math.cos(1.5*Math.PI*C),I=1/Math.sqrt(D);t.scale.set(I,D,I),t.quaternion.setFromAxisAngle(v,.2*Math.sin(Math.PI*_))}if(s&&s.position.set(p.x+(g.x-p.x)*b,.22*Math.sin(Math.PI*_),p.z+(g.z-p.z)*b),n){let C=Math.min(1,Math.max(0,(_-.68)/.32));if(n.scale.set(1+.45*C,Math.max(.02,1-C),1+.45*C),C>.35&&!y){y=!0;let D=Hi[n.userData.farbe];this.#L(n.position,[D.fell,D.glut,16777215],26,2.4)}}},()=>{n&&(this.#l.remove(n),this.#i.delete(e.geschlagen.feld)),this.#i.delete(e.von),t.userData.feld=e.nach,this.#i.set(e.nach,t),s&&(this.#i.delete(e.rochade.turmVon),s.userData.feld=e.rochade.turmNach,this.#i.set(e.rochade.turmNach,s))})}set held(e){this.#H=!!e}get held(){return this.#H}wirdHeld(e){return!!e?.geschlagen&&this.#H&&!Zn&&this.#i.has(e.von)&&this.#i.has(e.geschlagen.feld)}heldPlan(e){let t=dc[e.typ];return{typ:e.typ,zeiten:{...t},dauer:t.ende}}get heldLaeuft(){return this.#R}heldUeberspringen(){this.#R&&this.#le()}#xe(e,t,n){let s=t.userData.typ,r=dc[s];this.#R=!0;let a=t.position.clone().setY(0),o=vi(e.nach),l=new U(o.x,0,o.z),c=n.position.clone().setY(0),h=a.distanceTo(l)||1,d=c.clone().sub(a).normalize(),u=new U(d.z,0,-d.x),{koerper:f,dreh:m}=t.userData,v=Hi[t.userData.farbe],p=Hi[n.userData.farbe],g=(Math.random()-.5)*.9,y=c.clone().addScaledVector(d,3.1).addScaledVector(u,g),E=r.einschlag/r.ende;this.#v=[];for(let V of[...this.#u.keys()])V!=="brett"&&this.#u.set(V,Math.min(.12,this.#u.get(V)));this.#a(t,r.ende,V=>.5*(V<E?Math.min(1,V/.12):V<.8?1:(1-V)/.2)),this.#a(n,r.einschlag+r.flug,V=>.12+.2*Math.abs(Math.sin(V*Math.PI*9))),this.#a("brett",r.ende,V=>V<E?.15:.9*Math.exp(-(V-E)*7)),this.#h.material.color.setHex(v.glut),this.#h.position.set(c.x,.02,c.z),this.#S.color.setHex(v.glut);let M=this.rig.gier+this.rig.schwenk,A=this.rig.kipp,x=A>=0?M:M+Math.PI,_=[1,-1].map(V=>{let J=u.clone().multiplyScalar(V).addScaledVector(d,-.3);return Math.atan2(J.x,J.z)}),b=Math.abs(or(_[0]-x))<=Math.abs(or(_[1]-x))?_[0]:_[1];b=x+or(b-x);let P=Math.sign(or(b-x))||1,C=(V,J,oe,Me,Ue,Q,de)=>{let we=Ue?Me.clone().lerp(Ue,Q):Me,Ae=b+V*P;return{gier:A>=0?Ae:Ae+Math.PI,kipp:A>=0?J:-J,abstand:oe,mitteX:we.x,mitteY:de,mitteZ:we.z}},D=0,I=Hf({figur:t,opfer:n,S:a,T:l,V:c,d,quer:u,weite:h,dreh:m,seite:v,oseite:p,seitlich:g,flugZiel:y,vorn:Math.atan2(-d.x,-d.z)-(s==="n"?ub:0),farbe:new Te(v.glut),fx:this.#w,kamera:this.#s,effekt:(V,J,oe)=>this.#o(V,J,{ende:oe}),funken:(...V)=>this.#L(...V),feuerwerk:(...V)=>this.#ce(...V),licht:(V,J)=>{this.#S.position.copy(V),D=J},schneide:(V,J)=>this.#_e(n,V,J)}),W=I.bilder(C).map(([V,J])=>[V/r.ende,J]),L=I.beben??.09,X=!1,Y=!1,q=!1,ce=[...this.#i.values()].filter(V=>V!==t&&V!==n&&V.position.distanceTo(c)<2.3);return t.userData.schatten.visible=n.userData.schatten.visible=!1,this.#oe(r.ende,V=>{let J=V*r.ende;D=0;let oe=I.schritt(J)??0;if(J>=r.anlauf&&!X&&V<1&&(X=!0,I.absprung?.()),J>=r.einschlag&&!Y&&V<1){Y=!0,I.treffer();for(let de of ce){let we=de.position.distanceTo(c),Ae=we*110,_e=de.position.y;this.#o(Ae+420,Fe=>{let gt=(Fe*(Ae+420)-Ae)/420;gt<=0||(de.position.y=_e+1.6*L*Math.sin(Math.PI*gt)*(1-we/2.6))},{figur:de,ende:()=>{de.position.y=_e}})}}oe>.97&&!q&&V<1&&(q=!0,I.zerlegt(),I.ende?.()),oe>.97&&(n.visible=!1),t.userData.schatten.visible=J>=I.landung&&t.position.y<.2;let Me=(J-r.einschlag)/680;this.#h.visible=Me>0&&Me<1,this.#h.scale.setScalar(.4+5.2*wn(Math.min(1,Math.max(0,Me)))),this.#h.material.opacity=Me>0&&Me<1?.95*(1-Me)**1.5:0,J>=r.einschlag&&this.#S.position.set(c.x,.7,c.z),this.#S.intensity=V>=1?0:J<r.einschlag?D:14*Math.exp(-(J-r.einschlag)/140);let Ue=V<.1?wn(V/.1):V>.84?1-wn((V-.84)/.16):1,Q=pc(W,V);if(J>r.einschlag&&V<1){let de=L*Math.exp(-(J-r.einschlag)/190);Q.mitteX+=de*Math.sin(J*.11),Q.mitteY+=de*Math.sin(J*.17+1),Q.mitteZ+=de*Math.cos(J*.13)}this.rig.kino=V>=1?null:{...Q,anteil:Ue}},()=>{t.position.set(l.x,0,l.z),t.quaternion.identity(),t.scale.setScalar(1),t.userData.schatten.visible=!0,f.rotation.y=m;let{waffe:V}=t.userData;V&&(V.position.copy(V.userData.mitte),V.quaternion.identity(),V.scale.setScalar(1)),I.ende?.(),this.#w.ruhe(),this.#h.visible=!1,this.#S.intensity=0,this.rig.kino=null,this.#l.remove(n),this.#i.delete(e.geschlagen.feld),this.#i.delete(e.von),t.userData.feld=e.nach,this.#i.set(e.nach,t),this.#R=!1,this.anfordern()})}#oe(e,t,n){return new Promise(s=>{this.#y.push({start:performance.now(),dauer:e,schritt:t,ende:n,fertig:s}),this.anfordern()})}#le(){for(let e of this.#y.splice(0))e.schritt(1),e.ende?.(),e.fertig()}get beschaeftigt(){return this.#y.length>0}#o(e,t,{figur:n=null,art:s="",ende:r=null}={}){Zn||(n&&this.#K(n),this.#m.push({start:performance.now(),dauer:e,schritt:t,ende:r,figur:n,art:s}),this.anfordern())}#z(e){let t=this.#m.indexOf(e);t<0||(this.#m.splice(t,1),e.ende?.())}#K(e,t=null){for(let n of this.#m.filter(s=>s.figur===e&&(!t||s.art===t)))this.#z(n)}wackle(e){let t=this.#i.get(e);if(!t||this.beschaeftigt)return;let n=t.userData.koerper;this.#o(480,s=>{t.position.y=qf*jf(s*1.8),n.rotation.z=.17*Math.sin(s*Math.PI*5)*(1-s),t.scale.setScalar(1+.07*Math.sin(Math.PI*Math.min(1,s*2.2)))},{figur:t,art:"wahl",ende:()=>{n.rotation.z=0,t.scale.setScalar(1)}})}zittere(e){let t=e&&this.#i.get(e);if(!t)return;this.#a(t,1200,s=>Math.abs(Math.sin(s*Math.PI*3))*(1-.4*s)),this.#a("brett",900,s=>.45*Math.sin(Math.PI*s));let n=vi(e).x;this.#o(560,s=>{t.position.x=n+.06*Math.sin(s*Math.PI*11)*(1-s)},{figur:t,ende:()=>{t.position.x=n}})}juble(e){let n=[...this.#i.values()],s=n.find(v=>v.userData.farbe===e&&v.userData.typ==="k"),r=s?s.position.clone():new U;for(let v of n)v.userData.farbe===e&&this.#a(v,6e3,p=>.6*(p<.82?.55+.45*Math.abs(Math.sin(p*Math.PI*7)):(1-p)/.18));if(this.#a("brett",6e3,v=>v<.18?v/.18:v<.82?.8+.2*Math.sin(v*Math.PI*10):.8*(1-v)/.18),Zn)return 0;let a=(v,p)=>setTimeout(p,v);for(let v of n){let p=v.userData.koerper,g=v.userData.dreh;if(v===s){let{waffe:y}=v.userData,E=new U(0,y.userData.mitte.y+.33,y.userData.mitte.z),M=A=>{y.quaternion.setFromAxisAngle(new U(1,0,0),Math.PI*A),y.position.copy(y.userData.mitte).sub(E).applyQuaternion(y.quaternion).add(E)};this.#o(4e3,A=>{let x=A*4e3,_=x<600?0:x<1400?wn((x-600)/800):x<3e3?1:x<3650?1-wn((x-3e3)/650):0,b=x>1400&&x<3e3?.05*Math.sin((x-1400)/1600*Math.PI*4):0;v.position.y=.8*_+b,p.rotation.y=g+Math.PI*2*wn(Math.min(1,Math.max(0,(x-600)/1500)));let P=x>3650?Math.sin(Math.PI*(x-3650)/350):0;v.scale.set(1+.1*P,1-.15*P,1+.1*P),M(x<1200?0:x<1800?wn((x-1200)/600):x<3150?1:1-wn(Math.min(1,(x-3150)/450)))},{figur:v,ende:()=>{v.position.y=0,p.rotation.y=g,v.scale.setScalar(1),M(0)}})}else if(v.userData.farbe===e){let y=1400+v.position.distanceTo(r)*150,E=v.userData.typ==="p"?.26:.36;this.#o(y+2200,M=>{let A=(M*(y+2200)-y)/2200;if(A<=0)return;let x=Math.abs(Math.sin(A*Math.PI*3))*(1-.45*A);v.position.y=E*x;let _=1+.08*x-.12*(1-Math.min(1,x*3))*(A<1?1:0);v.scale.set(1/Math.sqrt(_),_,1/Math.sqrt(_)),p.rotation.y=g+.35*Math.sin(A*Math.PI*3)*(1-A)},{figur:v,ende:()=>{v.position.y=0,v.scale.setScalar(1),p.rotation.y=g}})}else if(v.userData.typ==="k"){let y=v.position.x>0?1:-1,E=new U(0,0,1);this.#o(1600,M=>{v.quaternion.setFromAxisAngle(E,y*1.47*vb(Math.max(0,(M*1600-300)/1300)))},{figur:v})}}let o=Hi[e],l=[o.fell,o.glut,15909198,16777215];a(650,()=>this.#L(r,[15909198,16777215,o.glut],44,3.4,1300));for(let[v,p,g,y]of[[1500,-1.9,3,-1.3],[1850,2,3.4,-.5],[2250,.1,3.8,.9],[2700,-2.3,3.2,1.5],[3150,2.3,3.6,1.7],[3600,.5,4,-1.7],[4100,-.9,3.4,.2],[4500,1.4,3.8,.4]])a(v,()=>this.#ce(new U(p,g,y),l));a(3650,()=>this.#L(r,l,40,3.8,1100));let c=this.rig.gier+this.rig.schwenk,h=c+or((e==="w"?Math.PI:0)-c),d=this.rig.kipp,u=r.x,f=r.z,m=[[0,{gier:h-1.2,kipp:1,abstand:.6,mitteX:u*.5,mitteY:.5,mitteZ:f*.5}],[.16,{gier:h-.75,kipp:1.2,abstand:.27,mitteX:u,mitteY:.95,mitteZ:f}],[.3,{gier:h-.2,kipp:1.2,abstand:.34,mitteX:u,mitteY:1.75,mitteZ:f}],[.52,{gier:h+.5,kipp:1.18,abstand:.37,mitteX:u,mitteY:1.9,mitteZ:f}],[.72,{gier:h+1.25,kipp:.62,abstand:1.02,mitteX:0,mitteY:.6,mitteZ:0}],[1,{gier:h+1.6,kipp:Math.abs(d),abstand:1.06,mitteX:0,mitteY:.3,mitteZ:0}]];return this.#o(5600,v=>{let p=v<.16?wn(v/.16):v>.8?1-wn((v-.8)/.2):1;this.rig.kino={...pc(m,v),anteil:p}},{art:"kamera",ende:()=>{this.rig.kino=null}}),5e3}intro(){if(Zn)return 0;let e=8200,t=420,n=280;this.#A=!0,this.#k=[];let s=h=>{let{typ:d,farbe:u}=h.userData,m=(vi(h.userData.feld).x+3.9)/7.8;return u==="w"?d==="p"?.31+m*.07:.3*m:d==="p"?.68+(1-m)*.07:.4+.28*(1-m)};for(let h of this.#i.values()){let d=Math.max(t+60,s(h)*e),u=d-t,f=d+n;this.#k.push({ms:Math.round(d),schwer:h.userData.typ!=="p"}),h.position.y=40,this.#o(f,p=>{let g=p*f;if(g<u){h.position.y=40;return}let y=Math.min(1,(g-u)/t);if(y<1)h.position.y=3.4*(1-y*y),h.scale.set(.93,1.1,.93);else{let E=(g-d)/n,M=Math.sin(Math.PI*E)*(1-E);h.position.y=0,h.scale.set(1+.2*M,1-.26*M,1+.2*M)}},{figur:h,art:"intro",ende:()=>{h.position.y=0,h.scale.setScalar(1)}});let m=f+700,v=d/m;this.#a(h,m,p=>p<v?0:.3*Math.max(0,1-(p-v)/(1-v)))}this.#k.sort((h,d)=>h.ms-d.ms);let r=[0,.7,.1,.9,.2,1];this.#a("brett",e,h=>.4*(h<.06?r[Math.floor(h/.06*r.length)]:h<.75?1:1-(h-.75)/.25)),this.#d.visible=!0,this.#o(e,h=>{let d=(h-.76)/.2;this.#d.visible=d>0&&d<1,this.#d.position.set(-9+18*wn(Math.min(1,Math.max(0,d))),.03,0),this.#d.material.opacity=Math.sin(Math.PI*Math.min(1,Math.max(0,d)))*.55},{art:"intro",ende:()=>{this.#d.visible=!1}});let a=Math.PI*2,o=this.rig.gier+a*Math.round((a-this.rig.gier)/a),l=(h,d,u,f={})=>({gier:h,kipp:1.3,abstand:.3,mitteX:d,mitteY:.72,mitteZ:u,...f}),c=[[0,l(Math.PI+.5,-4.2,3.5)],[.15,l(Math.PI,0,3.5)],[.3,l(Math.PI-.5,4.2,3.5)],[.35,{gier:Math.PI*1.5,kipp:1.05,abstand:.55,mitteX:1.5,mitteY:.3,mitteZ:0}],[.4,l(a+.5,4.2,-3.5)],[.54,l(a,0,-3.5)],[.68,l(a-.5,-4.2,-3.5)],[.8,{gier:o+.55,kipp:1,abstand:.7,mitteX:0,mitteY:.3,mitteZ:-.8}],[1,{gier:o,kipp:this.rig.kipp,abstand:1,mitteX:0,mitteY:0,mitteZ:0}]];return this.rig.kino={...pc(c,0),anteil:1},this.#o(e,h=>{this.rig.kino={...pc(c,h),anteil:h<.88?1:1-wn((h-.88)/.12)}},{art:"kamera",ende:()=>{this.rig.kino=null,this.#A=!1}}),e}get introLandungen(){return this.#k}introUeberspringen(){for(let e of this.#m.filter(t=>t.art==="intro"||t.art==="kamera"))this.#z(e);this.#d.visible=!1,this.rig.kino=null,this.#A=!1,this.anfordern()}get introLaeuft(){return this.#A}#ce(e,t,n=72){if(Zn)return;this.#F??=Aa(64,[[0,"rgba(255,255,255,1)"],[.35,"rgba(255,255,255,0.75)"],[1,"rgba(255,255,255,0)"]]);let s=new Float32Array(n*3),r=new Float32Array(n*3),a=new Te,o=t[Math.floor(Math.random()*2)];for(let f=0;f<n;f++){let m=Math.random()*2-1,v=Math.random()*Math.PI*2,p=1.7+Math.random()*.5,g=Math.sqrt(1-m*m);s.set([g*Math.cos(v)*p,m*p,g*Math.sin(v)*p],f*3),a.setHex(f%3===0?t[2+f%2]:o).multiplyScalar(3),r.set([a.r,a.g,a.b],f*3)}let l=new Et,c=new St(new Float32Array(n*3),3);l.setAttribute("position",c),l.setAttribute("color",new St(r,3));let h=new ui({size:.24,map:this.#F,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Sn}),d=new Ni(l,h);d.frustumCulled=!1,this.#t.add(d);let u=1.6;this.#o(u*1e3,f=>{let m=f*u,v=(1-Math.exp(-2.2*m))/2.2;for(let p=0;p<n*3;p+=3)c.array[p]=e.x+s[p]*v,c.array[p+1]=e.y+s[p+1]*v-.9*m*m,c.array[p+2]=e.z+s[p+2]*v;c.needsUpdate=!0,h.opacity=1-f**3,h.size=.24*(1-.5*f)},{ende:()=>{this.#t.remove(d),l.dispose(),h.dispose()}})}verwandle(e){let t=this.#i.get(e);t&&(this.#L(t.position,[15909198,16777215,Hi[t.userData.farbe].glut],30,2.6,800),this.#a(t,1100,n=>1-n),this.#o(460,n=>{t.scale.setScalar(.25+.75*jf(n))},{figur:t,ende:()=>t.scale.setScalar(1)}))}#L(e,t,n,s,r=700,a=4.2){if(Zn)return;this.#F??=Aa(64,[[0,"rgba(255,255,255,1)"],[.35,"rgba(255,255,255,0.75)"],[1,"rgba(255,255,255,0)"]]);let o=new Float32Array(n*3),l=new Float32Array(n*3),c=new Float32Array(n*3),h=new Te;for(let p=0;p<n;p++){let g=Math.random()*Math.PI*2,y=.35+Math.random()*.65,E=s*(.45+Math.random()*.75);o.set([e.x+(Math.random()-.5)*.3,e.y+.25+Math.random()*.5,e.z+(Math.random()-.5)*.3],p*3),l.set([Math.cos(g)*E*(1-y*.5),E*y*1.3,Math.sin(g)*E*(1-y*.5)],p*3),h.setHex(t[p%t.length]).multiplyScalar(2.6),c.set([h.r,h.g,h.b],p*3)}let d=new Et,u=new St(o.slice(),3);d.setAttribute("position",u),d.setAttribute("color",new St(c,3));let f=new ui({size:.2,map:this.#F,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Sn}),m=new Ni(d,f);m.frustumCulled=!1,this.#t.add(m);let v=r/1e3;this.#o(r,p=>{let g=p*v;for(let y=0;y<n*3;y+=3)u.array[y]=o[y]+l[y]*g,u.array[y+1]=Math.max(.03,o[y+1]+l[y+1]*g-a*g*g),u.array[y+2]=o[y+2]+l[y+2]*g;u.needsUpdate=!0,f.opacity=1-p*p,f.size=.2*(1-.45*p)},{ende:()=>{this.#t.remove(m),d.dispose(),f.dispose()}})}#be(){let e=n=>n.rotateX(-Math.PI/2),t=(n,s)=>new Dt({color:n,opacity:s,transparent:!0,depthWrite:!1,toneMapped:!1});this.#ie={feld:e(new bn(1,1)),punkt:e(new Vr(.17,28)),ring:e(new ki(.4,.485,40))},this.#_={letzter:t(16751173,.34),gewaehlt:t(4376814,.5),schach:t(16731469,.62),punkt:t(4376814,.9),ring:t(16751173,.95),zielFeld:t(4376814,.26),schlagFeld:t(16751173,.3)}}#T(e,t,n,s){let r=this.#ue[e],a=r.find(l=>!l.visible)??(()=>{let l=new Qe(this.#ie[e],t);return l.renderOrder=2,r.push(l),this.#D.add(l),l})(),o=vi(n);a.material=t,a.position.set(o.x,s,o.z),a.visible=!0}versteckeMarken(){for(let e of this.#D.children)e.visible=!1;this.anfordern()}markiere({gewaehlt:e=null,ziele:t=[],letzter:n=null,schach:s=null}={}){for(let r of this.#D.children)r.visible=!1;if(this.#V=e,!this.beschaeftigt)for(let[r,a]of this.#i)r!==e&&this.#K(a,"wahl"),a.position.y=r===e?qf:0;n&&(this.#T("feld",this.#_.letzter,n.von,.004),this.#T("feld",this.#_.letzter,n.nach,.004)),s&&this.#T("feld",this.#_.schach,s,.006),e&&this.#T("feld",this.#_.gewaehlt,e,.008);for(let r of t)this.#T("feld",r.schlag?this.#_.schlagFeld:this.#_.zielFeld,r.nach,.01),this.#T(r.schlag?"ring":"punkt",r.schlag?this.#_.ring:this.#_.punkt,r.nach,.014);this.anfordern()}feldBei(e,t){let n=this.#e.getBoundingClientRect(),s=new De((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1);this.#Z.setFromCamera(s,this.#s);let r=null,a=this.#Z.intersectObjects(this.#l.children,!0)[0];if(a){let c=a.object;for(;c&&!c.userData.feld;)c=c.parent;r=c?.userData.feld??null}let o=this.#Z.ray.intersectPlane(this.#de,this.#fe),l=o?gb(o.x,o.z):null;return{figur:r,boden:l}}bildpunkt(e,t=0){let n=vi(e),s=new U(n.x,t,n.z).project(this.#s),r=this.#e.getBoundingClientRect();return{x:r.left+(s.x+1)/2*r.width,y:r.top+(1-s.y)/2*r.height}}groesse(e,t,n){this.#f=Math.max(1,e),this.#p=Math.max(1,t),this.#X=n||1,this.#O=Math.min(this.#X,Ta[this.#x].dpr),this.#n.setPixelRatio(this.#O),this.#n.setSize(this.#f,this.#p,!1),this.#E?.setPixelRatio(this.#O),this.#E?.setSize(this.#f,this.#p),this.#s.aspect=this.#f/this.#p,this.#s.updateProjectionMatrix(),this.zeichne()}anfordern(){this.#Y||(this.#Y=requestAnimationFrame(this.#ye))}#ye=e=>{this.#Y=0;let t=this.#I===0?.016:Math.min(.25,(e-this.#I)/1e3);this.#I!==0&&t<.25&&this.#me(t*1e3),this.#I=e;let n=this.rig.update(t),s=performance.now();for(let r of[...this.#y]){let a=Math.min(1,(s-r.start)/r.dauer);r.schritt(a),a>=1&&(this.#y.splice(this.#y.indexOf(r),1),r.ende?.(),r.fertig())}for(let r of[...this.#m]){if(!this.#m.includes(r))continue;let a=Math.min(1,(s-r.start)/r.dauer);r.schritt(a),a>=1&&this.#z(r)}n=this.#ge(t,s)||n,n||=this.#y.length>0||this.#m.length>0,this.zeichne(),n?this.anfordern():this.#I=0};zeichne(){this.rig.anwenden(this.#s,this.#f/this.#p,this.rand,this.#p);let e=this.rig.kino;if(su.value=1.8*(64/1.8)**(e?Math.min(1,Math.max(0,e.anteil)):0),this.#M){let t=e&&e.anteil>.4&&e.abstand<.6;if(this.#C&&(this.#C.uniforms.kino.value=e?Math.min(1,e.anteil):0,this.#C.uniforms.zeit.value=performance.now()%1e4/1e3),this.#M.enabled=!!t&&Ta[this.#x].unschaerfe,this.#U){let n=t?Math.min(1,(e.anteil-.4)/.4):0;this.#R&&e&&(n=Math.max(n,Math.min(1,e.anteil))),this.#U.threshold=Ea.schwelle+2.6*n,this.#U.strength=Ea.staerke*(1-.75*n)*this.leuchtstaerke}if(t){let n=new U(e.mitteX,e.mitteY,e.mitteZ);this.#M.uniforms.focus.value=this.#s.position.distanceTo(n)}}!this.#Q&&this.#r.k&&(this.#Q=!0,this.#w.vorwaermen(()=>this.#he())),this.#he()}#he(){this.#g&&this.#E&&(this.#E.render(),!this.#ne&&this.#f>8&&this.#p>8&&(this.#ne=!0,this.#Se()&&(console.warn("Leuchteffekt liefert kein Bild \u2013 abgeschaltet."),this.#j=!1,this.glanz=!1))),this.#g||this.#n.render(this.#t,this.#s)}#Se(){try{this.#n.setRenderTarget(null);let e=this.#n.getContext(),t=new Uint8Array(4),n=0;for(let[s,r]of[[.5,.5],[.25,.3],[.75,.3],[.3,.75],[.7,.7],[.5,.2]])e.readPixels(Math.floor(e.drawingBufferWidth*s),Math.floor(e.drawingBufferHeight*r),1,1,e.RGBA,e.UNSIGNED_BYTE,t),n+=t[0]+t[1]+t[2];return n===0}catch{return!1}}symbolbilder(e=144){let t=this.#n,n={b:this.#f,h:this.#p,dpr:t.getPixelRatio()};this.#B(!1),t.setPixelRatio(1),t.setSize(e,e,!1);let s=new Li;s.environment=this.#t.environment,s.environmentIntensity=1;let r=new pi(16777215,2.2);r.position.set(-3,5,-4),s.add(r);let a=new zt(20,1,.1,60),o={w:{},b:{}},l=new xn,c=new U,h=new U;for(let d of["w","b"])for(let u of Object.keys(Wf)){let f=this.#se(u,d);f.userData.koerper.rotation.y=u==="n"?.35:0,s.add(f),f.userData.schatten.visible=!1,l.setFromObject(f.userData.koerper).getCenter(c),l.getSize(h);let m=Math.max(h.y,h.x*1.15)*.56/Math.tan(a.fov*Math.PI/360);a.position.set(c.x-m*.38,c.y+m*.3,c.z-m*.87),a.lookAt(c),t.render(s,a),o[d][u]=this.#e.toDataURL("image/png"),s.remove(f)}return t.setPixelRatio(n.dpr),t.setSize(n.b,n.h,!1),this.#B(this.#g),o}};async function Yf(i,e,t=null){let n=new ou(i);return await n.lade(e,t),n}function Zf(i,e){let t=new Map,n=null,s=!1,r=!1,a=null,o=0,l=null,c=()=>{let[d,u]=[...t.values()];return{abstand:Math.hypot(d.x-u.x,d.y-u.y),mitte:{x:(d.x+u.x)/2,y:(d.y+u.y)/2}}};i.addEventListener("pointerdown",d=>{d.pointerType==="mouse"&&d.button!==0||(i.setPointerCapture?.(d.pointerId),t.set(d.pointerId,{x:d.clientX,y:d.clientY}),t.size===1?(n={x:d.clientX,y:d.clientY,zeit:performance.now()},s=!1,r=!1):(r=!0,t.size===2&&({abstand:o,mitte:l}=c())))}),i.addEventListener("pointermove",d=>{let u=t.get(d.pointerId);if(!u)return;let f=d.clientX-u.x,m=d.clientY-u.y;if(u.x=d.clientX,u.y=d.clientY,t.size===1&&!r)!s&&Math.hypot(d.clientX-n.x,d.clientY-n.y)>10&&(s=!0),s&&e.ziehen(f,m);else if(t.size===2){let{abstand:v,mitte:p}=c();o>0&&v>0&&e.zoom(v/o),e.verschieben(p.x-l.x,p.y-l.y),o=v,l=p}});let h=d=>{if(!t.delete(d.pointerId)||t.size>0||d.type==="pointercancel"||!(!s&&!r&&n&&performance.now()-n.zeit<450))return;let f=performance.now();if(a&&f-a.zeit<320&&Math.hypot(d.clientX-a.x,d.clientY-a.y)<36){a=null,e.doppeltipp(d.clientX,d.clientY);return}a={x:d.clientX,y:d.clientY,zeit:f},e.tipp(d.clientX,d.clientY)};i.addEventListener("pointerup",h),i.addEventListener("pointercancel",h),i.addEventListener("wheel",d=>{d.preventDefault(),e.zoom(Math.exp(-d.deltaY*.0015))},{passive:!1}),i.addEventListener("contextmenu",d=>d.preventDefault())}var xi=class i{#e;#n=null;#t=0;#s;constructor(e,t=()=>performance.now()){this.minuten=e,this.#s=t,this.#e={w:e*6e4,b:e*6e4}}get aktiv(){return this.minuten>0}get laeuft(){return this.#n}#r(){if(!this.#n)return;let e=this.#s();this.#e[this.#n]=Math.max(0,this.#e[this.#n]-(e-this.#t)),this.#t=e}starte(e){this.aktiv&&(this.#r(),this.#n=e,this.#t=this.#s())}halte(){this.#r(),this.#n=null}rest(e){let t=this.#n===e?this.#s()-this.#t:0;return Math.max(0,this.#e[e]-t)}abgelaufen(){return this.aktiv?["w","b"].find(e=>this.rest(e)<=0)??null:null}zustand(){return{minuten:this.minuten,rest:{w:this.rest("w"),b:this.rest("b")}}}static aus(e,t){let n=r=>typeof r=="number"&&Number.isFinite(r)&&r>=0;if(!e||!n(e.minuten)||!e.rest||!n(e.rest.w)||!n(e.rest.b))return null;let s=new i(e.minuten,t);return s.#e={w:e.rest.w,b:e.rest.b},s}};function Jf(i){if(i<1e4)return`0:0${Math.floor(i/1e3)},${Math.floor(i%1e3/100)}`;let e=Math.ceil(i/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}function Kf(i=()=>performance.now(),e=1e3){let t=i(),n=0;return()=>{let s=i();return n+=Math.min(Math.max(0,s-t),e),t=s,n}}var fs=["de","en","fr","es","nl","it","pt","ca"],mc={de:"Deutsch",en:"English",fr:"Fran\xE7ais",es:"Espa\xF1ol",nl:"Nederlands",it:"Italiano",pt:"Portugu\xEAs",ca:"Catal\xE0"},Qf={de:{"name.w":"Violett","name.b":"Orange",produkt:"REVI Schach 3D",titel:"REVI Schach","intro.text":"JobREVRS \xB7 3D","intro.praesentiert":"JobREVRS pr\xE4sentiert",laden:"Figuren werden aufgestellt \u2026","fehler.titel":"Die 3D-Ansicht konnte nicht geladen werden.","fehler.webgl":"Bitte die Seite neu laden. Hilft das nicht, unterst\xFCtzt dieser Browser kein WebGL.","fehler.kontext":"Das Ger\xE4t hat die Grafik unterbrochen. Bitte die Seite neu laden \u2013 die Partie bleibt erhalten.","figur.q":"Dame","figur.r":"Turm","figur.b":"L\xE4ufer","figur.n":"Springer","figur.p":"Bauer","figur.k":"K\xF6nig","ansicht.gegenueber":"Gegen\xFCber sitzen","ansicht.gegenueber.text":"Die Kamera kippt zum Spieler am Zug.","ansicht.weitergeben":"Handy weitergeben","ansicht.weitergeben.text":"Das Brett dreht sich nach jedem Zug.","ansicht.frei":"Freie Ansicht","ansicht.frei.text":"Die Kamera bleibt, wo du sie hindrehst.","ansicht.computer":"Gegen den Computer bleibt die Ansicht auf deiner Seite.","gegner.mensch":"2 Spieler","gegner.leicht":"Leicht","gegner.mittel":"Mittel","gegner.schwer":"Schwer","stufe.leicht":"leicht","stufe.mittel":"mittel","stufe.schwer":"schwer","zeit.aus":"Aus","zeit.min":"{n} Min","leiste.beute":"Geschlagene Figuren","leiste.uhr":"Bedenkzeit {name}","leiste.zurueck":"Zug zur\xFCck",menue:"Men\xFC","online.gruppe":"Online mit Freunden","online.neu":"Online-Partie erstellen","online.code":"Code oder Link","online.code.label":"Code oder Link der Partie","online.beitreten":"Beitreten","online.einladen":"Freund einladen","online.aufgeben":"Aufgeben","online.aufgeben.frage":"Wirklich aufgeben?","online.aufgeben.ja":"Ja, aufgeben",weiterspielen:"Weiterspielen","online.verlassen":"Online verlassen","online.info":"Partie {code} \xB7 du spielst {name}","partie.gruppe":"Partie",neu:"Neue Partie","neu.runde":"Neue Runde",zugliste:"Zugliste","neu.frage":"Die laufende Partie verwerfen?","neu.ja":"Ja, neu beginnen",abbrechen:"Abbrechen","gegner.gruppe":"Gegner","uhr.gruppe":"Bedenkzeit je Seite","ansicht.gruppe":"Ansicht","ansicht.reset":"Ansicht zur\xFCcksetzen",sonstiges:"Sonstiges","sprache.gruppe":"Sprache","ton.an":"Ton: an","ton.aus":"Ton: aus","glanz.an":"Leuchteffekte: an","glanz.aus":"Leuchteffekte: aus","spiegel.an":"Spiegelungen: an","spiegel.aus":"Spiegelungen: aus","held.an":"Schlag-Szenen: an","held.aus":"Schlag-Szenen: aus","vibration.an":"Vibration: an","vibration.aus":"Vibration: aus","angriff.p":"Kinnhaken","angriff.n":"Lanzensto\xDF","angriff.b":"Lichtgericht","angriff.r":"Meteor","angriff.q":"Wirbeltanz","angriff.k":"K\xF6nigshieb",vollbild:"Vollbild","hinweis.zwei":"Zwei Menschen spielen an diesem Ger\xE4t.","hinweis.computer":"Du spielst {w}, der Computer {b}.","zuege.leer":"Noch kein Zug gespielt.",schliessen:"Schlie\xDFen","einladung.titel":"Freund einladen","einladung.text":"Schick deinem Freund diesen Link. Er \xF6ffnet ihn im Browser \u2013 auf dem iPhone in Safari \u2013 und spielt {b}. Ein Konto braucht er nicht.","einladung.teilen":"Link teilen","einladung.kopieren":"Link kopieren",fertig:"Fertig","einladung.geteilt":"Geteilt.","einladung.kopiert":"Link kopiert \u2013 jetzt einfach in WhatsApp & Co. einf\xFCgen.","einladung.fehlgeschlagen":"Kopieren ging nicht \u2013 halte den Link oben gedr\xFCckt, um ihn zu kopieren.","einladung.nachricht":"Spiel {produkt} mit mir! \xD6ffne den Link \u2013 Code {code}: {link}","einladung.kurz":"Spiel {produkt} mit mir!","einladung.waehler":"Einladung teilen",hinweis:"Hinweis",ok:"OK","umwandlung.titel":"Umwandlung","umwandlung.frage":"In welche Figur soll sich der Bauer verwandeln?","ende.aria":"Spielende","ende.ansehen":"Brett ansehen","lage.zeit":"Zeit abgelaufen","lage.gewonnen":"Gewonnen!","lage.aufgegeben":"aufgegeben","lage.du":"Du","lage.du.sendet":"Du \xB7 sende Zug \u2026","lage.du.schach":"Du \u2013 Schach!","lage.du.amzug":"Du \u2013 am Zug","lage.netz":"keine Verbindung \u2013 versuche weiter \u2026","lage.wartet":"wartet auf deinen Freund \u2026","lage.online":"online","lage.offline":"offline","lage.freund":"Freund \xB7 {da}","lage.freund.schach":"Freund \xB7 Schach! \xB7 {da}","lage.freund.amzug":"Freund ist am Zug \xB7 {da}","lage.matt.sieg":"Schachmatt \u2013 gewonnen!","lage.matt":"Schachmatt","lage.patt":"Patt \u2013 Remis","lage.remis":"Remis","lage.computer":"Computer \xB7 {stufe}","lage.denkt.schach":"Schach \u2013 denkt nach \u2026","lage.denkt":"denkt nach \u2026","lage.schach":"Schach!","lage.amzug":"am Zug","ende.zeit":"Zeit abgelaufen","ende.gewinnt":"{name} gewinnt die Partie.","ende.aufgegeben":"Aufgegeben","ende.gewonnen":"Gewonnen!","ende.du.aufgegeben":"Du hast aufgegeben.","ende.freund.aufgegeben":"Dein Freund hat aufgegeben \u2013 {name} gewinnt.","ende.matt":"Schachmatt","ende.patt":"Patt","ende.patt.text":"Unentschieden \u2013 es gibt keinen erlaubten Zug mehr.","ende.remis":"Remis","ende.wiederholung":"Dreimal dieselbe Stellung.","ende.material":"Zu wenig Material f\xFCr ein Matt.","ende.50":"50 Z\xFCge ohne Schlagen und ohne Bauernzug.","kino.gewinnt":"{name} gewinnt","netz.voll":"Partie ist voll","netz.voll.text":"In dieser Partie spielen schon zwei. Bitte deinen Freund um einen neuen Link.","netz.unbekannt":"Code nicht gefunden","netz.unbekannt.text":"Diese Online-Partie gibt es nicht. Pr\xFCf den Code oder lass dir einen neuen Link schicken.","netz.platz":"Platz verloren","netz.platz.text":"Dieses Ger\xE4t geh\xF6rt nicht mehr zu der Partie. Lass dir einen neuen Link schicken.","netz.aus":"Keine Verbindung","netz.aus.text":"Der Spielserver ist gerade nicht erreichbar. Pr\xFCf das Internet und versuch es noch einmal.","drin.titel":"Du bist drin!","drin.text":"Du spielst {name}. {start}","drin.du":"Du f\xE4ngst an.","drin.freund":"Dein Freund f\xE4ngt an.","code.ungueltig":"Code ung\xFCltig","code.ungueltig.text":"Ein Code hat 6 Zeichen, zum Beispiel K7M2QX. Du kannst auch den ganzen Link einf\xFCgen."},en:{"name.w":"Violet","name.b":"Orange",produkt:"REVI Chess 3D",titel:"REVI Chess","intro.text":"JobREVRS \xB7 3D","intro.praesentiert":"JobREVRS presents",laden:"Setting up the pieces \u2026","fehler.titel":"The 3D view could not be loaded.","fehler.webgl":"Please reload the page. If that does not help, this browser does not support WebGL.","fehler.kontext":"The device interrupted the graphics. Please reload the page \u2013 your game is kept.","figur.q":"Queen","figur.r":"Rook","figur.b":"Bishop","figur.n":"Knight","figur.p":"Pawn","figur.k":"King","ansicht.gegenueber":"Face to face","ansicht.gegenueber.text":"The camera tilts toward the player to move.","ansicht.weitergeben":"Pass the phone","ansicht.weitergeben.text":"The board turns after every move.","ansicht.frei":"Free view","ansicht.frei.text":"The camera stays where you turn it.","ansicht.computer":"Against the computer the view stays on your side.","gegner.mensch":"2 players","gegner.leicht":"Easy","gegner.mittel":"Medium","gegner.schwer":"Hard","stufe.leicht":"easy","stufe.mittel":"medium","stufe.schwer":"hard","zeit.aus":"Off","zeit.min":"{n} min","leiste.beute":"Captured pieces","leiste.uhr":"Clock {name}","leiste.zurueck":"Undo move",menue:"Menu","online.gruppe":"Online with friends","online.neu":"Create online game","online.code":"Code or link","online.code.label":"Code or link of the game","online.beitreten":"Join","online.einladen":"Invite a friend","online.aufgeben":"Resign","online.aufgeben.frage":"Really resign?","online.aufgeben.ja":"Yes, resign",weiterspielen:"Keep playing","online.verlassen":"Leave online game","online.info":"Game {code} \xB7 you play {name}","partie.gruppe":"Game",neu:"New game","neu.runde":"New round",zugliste:"Move list","neu.frage":"Discard the current game?","neu.ja":"Yes, start over",abbrechen:"Cancel","gegner.gruppe":"Opponent","uhr.gruppe":"Time per side","ansicht.gruppe":"View","ansicht.reset":"Reset view",sonstiges:"More","sprache.gruppe":"Language","ton.an":"Sound: on","ton.aus":"Sound: off","glanz.an":"Glow effects: on","glanz.aus":"Glow effects: off","spiegel.an":"Reflections: on","spiegel.aus":"Reflections: off","held.an":"Capture scenes: on","held.aus":"Capture scenes: off","vibration.an":"Vibration: on","vibration.aus":"Vibration: off","angriff.p":"Uppercut","angriff.n":"Lance strike","angriff.b":"Judgement of light","angriff.r":"Meteor","angriff.q":"Whirlwind dance","angriff.k":"Royal slash",vollbild:"Full screen","hinweis.zwei":"Two people play on this device.","hinweis.computer":"You play {w}, the computer plays {b}.","zuege.leer":"No moves played yet.",schliessen:"Close","einladung.titel":"Invite a friend","einladung.text":"Send your friend this link. They open it in the browser \u2013 on iPhone in Safari \u2013 and play {b}. No account needed.","einladung.teilen":"Share link","einladung.kopieren":"Copy link",fertig:"Done","einladung.geteilt":"Shared.","einladung.kopiert":"Link copied \u2013 now just paste it into WhatsApp & co.","einladung.fehlgeschlagen":"Copying did not work \u2013 press and hold the link above to copy it.","einladung.nachricht":"Play {produkt} with me! Open the link \u2013 code {code}: {link}","einladung.kurz":"Play {produkt} with me!","einladung.waehler":"Share invitation",hinweis:"Notice",ok:"OK","umwandlung.titel":"Promotion","umwandlung.frage":"Which piece should the pawn become?","ende.aria":"Game over","ende.ansehen":"View board","lage.zeit":"Time is up","lage.gewonnen":"Won!","lage.aufgegeben":"resigned","lage.du":"You","lage.du.sendet":"You \xB7 sending move \u2026","lage.du.schach":"You \u2013 check!","lage.du.amzug":"You \u2013 to move","lage.netz":"no connection \u2013 still trying \u2026","lage.wartet":"waiting for your friend \u2026","lage.online":"online","lage.offline":"offline","lage.freund":"Friend \xB7 {da}","lage.freund.schach":"Friend \xB7 check! \xB7 {da}","lage.freund.amzug":"Friend to move \xB7 {da}","lage.matt.sieg":"Checkmate \u2013 won!","lage.matt":"Checkmate","lage.patt":"Stalemate \u2013 draw","lage.remis":"Draw","lage.computer":"Computer \xB7 {stufe}","lage.denkt.schach":"Check \u2013 thinking \u2026","lage.denkt":"thinking \u2026","lage.schach":"Check!","lage.amzug":"to move","ende.zeit":"Time is up","ende.gewinnt":"{name} wins the game.","ende.aufgegeben":"Resigned","ende.gewonnen":"Won!","ende.du.aufgegeben":"You resigned.","ende.freund.aufgegeben":"Your friend resigned \u2013 {name} wins.","ende.matt":"Checkmate","ende.patt":"Stalemate","ende.patt.text":"Draw \u2013 there is no legal move left.","ende.remis":"Draw","ende.wiederholung":"The same position three times.","ende.material":"Not enough material to checkmate.","ende.50":"50 moves without a capture or a pawn move.","kino.gewinnt":"{name} wins","netz.voll":"Game is full","netz.voll.text":"Two players are already in this game. Ask your friend for a new link.","netz.unbekannt":"Code not found","netz.unbekannt.text":"This online game does not exist. Check the code or ask for a new link.","netz.platz":"Seat lost","netz.platz.text":"This device no longer belongs to the game. Ask for a new link.","netz.aus":"No connection","netz.aus.text":"The game server cannot be reached right now. Check your internet and try again.","drin.titel":"You are in!","drin.text":"You play {name}. {start}","drin.du":"You start.","drin.freund":"Your friend starts.","code.ungueltig":"Invalid code","code.ungueltig.text":"A code has 6 characters, for example K7M2QX. You can also paste the whole link."},fr:{"name.w":"Violet","name.b":"Orange",produkt:"REVI \xC9checs 3D",titel:"REVI \xC9checs","intro.text":"JobREVRS \xB7 3D","intro.praesentiert":"JobREVRS pr\xE9sente",laden:"Mise en place des pi\xE8ces \u2026","fehler.titel":"La vue 3D n\u2019a pas pu \xEAtre charg\xE9e.","fehler.webgl":"Recharge la page. Si cela ne suffit pas, ce navigateur ne prend pas en charge WebGL.","fehler.kontext":"L\u2019appareil a interrompu l\u2019affichage. Recharge la page \u2013 la partie est conserv\xE9e.","figur.q":"Dame","figur.r":"Tour","figur.b":"Fou","figur.n":"Cavalier","figur.p":"Pion","figur.k":"Roi","ansicht.gegenueber":"Face \xE0 face","ansicht.gegenueber.text":"La cam\xE9ra bascule vers le joueur qui a le trait.","ansicht.weitergeben":"Passer le t\xE9l\xE9phone","ansicht.weitergeben.text":"Le plateau tourne apr\xE8s chaque coup.","ansicht.frei":"Vue libre","ansicht.frei.text":"La cam\xE9ra reste l\xE0 o\xF9 tu la tournes.","ansicht.computer":"Contre l\u2019ordinateur, la vue reste de ton c\xF4t\xE9.","gegner.mensch":"2 joueurs","gegner.leicht":"Facile","gegner.mittel":"Moyen","gegner.schwer":"Difficile","stufe.leicht":"facile","stufe.mittel":"moyen","stufe.schwer":"difficile","zeit.aus":"Non","zeit.min":"{n} min","leiste.beute":"Pi\xE8ces prises","leiste.uhr":"Pendule {name}","leiste.zurueck":"Annuler le coup",menue:"Menu","online.gruppe":"En ligne avec des amis","online.neu":"Cr\xE9er une partie en ligne","online.code":"Code ou lien","online.code.label":"Code ou lien de la partie","online.beitreten":"Rejoindre","online.einladen":"Inviter un ami","online.aufgeben":"Abandonner","online.aufgeben.frage":"Vraiment abandonner ?","online.aufgeben.ja":"Oui, abandonner",weiterspielen:"Continuer","online.verlassen":"Quitter le jeu en ligne","online.info":"Partie {code} \xB7 tu joues {name}","partie.gruppe":"Partie",neu:"Nouvelle partie","neu.runde":"Nouvelle manche",zugliste:"Liste des coups","neu.frage":"Abandonner la partie en cours ?","neu.ja":"Oui, recommencer",abbrechen:"Annuler","gegner.gruppe":"Adversaire","uhr.gruppe":"Temps par joueur","ansicht.gruppe":"Vue","ansicht.reset":"R\xE9initialiser la vue",sonstiges:"Divers","sprache.gruppe":"Langue","ton.an":"Son : activ\xE9","ton.aus":"Son : coup\xE9","glanz.an":"Effets lumineux : activ\xE9s","glanz.aus":"Effets lumineux : d\xE9sactiv\xE9s","spiegel.an":"Reflets : activ\xE9s","spiegel.aus":"Reflets : d\xE9sactiv\xE9s","held.an":"Sc\xE8nes de prise : activ\xE9es","held.aus":"Sc\xE8nes de prise : d\xE9sactiv\xE9es","vibration.an":"Vibration : activ\xE9e","vibration.aus":"Vibration : d\xE9sactiv\xE9e","angriff.p":"Uppercut","angriff.n":"Coup de lance","angriff.b":"Jugement de lumi\xE8re","angriff.r":"M\xE9t\xE9ore","angriff.q":"Danse tourbillon","angriff.k":"Taille royale",vollbild:"Plein \xE9cran","hinweis.zwei":"Deux personnes jouent sur cet appareil.","hinweis.computer":"Tu joues {w}, l\u2019ordinateur joue {b}.","zuege.leer":"Aucun coup jou\xE9 pour l\u2019instant.",schliessen:"Fermer","einladung.titel":"Inviter un ami","einladung.text":"Envoie ce lien \xE0 ton ami. Il l\u2019ouvre dans le navigateur \u2013 sur iPhone dans Safari \u2013 et joue {b}. Aucun compte n\u2019est n\xE9cessaire.","einladung.teilen":"Partager le lien","einladung.kopieren":"Copier le lien",fertig:"Termin\xE9","einladung.geteilt":"Partag\xE9.","einladung.kopiert":"Lien copi\xE9 \u2013 colle-le simplement dans WhatsApp & co.","einladung.fehlgeschlagen":"La copie n\u2019a pas march\xE9 \u2013 appuie longuement sur le lien ci-dessus pour le copier.","einladung.nachricht":"Joue \xE0 {produkt} avec moi ! Ouvre le lien \u2013 code {code} : {link}","einladung.kurz":"Joue \xE0 {produkt} avec moi !","einladung.waehler":"Partager l\u2019invitation",hinweis:"Information",ok:"OK","umwandlung.titel":"Promotion","umwandlung.frage":"En quelle pi\xE8ce le pion doit-il se transformer ?","ende.aria":"Fin de partie","ende.ansehen":"Voir le plateau","lage.zeit":"Temps \xE9coul\xE9","lage.gewonnen":"Gagn\xE9 !","lage.aufgegeben":"abandon","lage.du":"Toi","lage.du.sendet":"Toi \xB7 envoi du coup \u2026","lage.du.schach":"Toi \u2013 \xE9chec !","lage.du.amzug":"Toi \u2013 \xE0 toi de jouer","lage.netz":"pas de connexion \u2013 nouvel essai \u2026","lage.wartet":"en attente de ton ami \u2026","lage.online":"en ligne","lage.offline":"hors ligne","lage.freund":"Ami \xB7 {da}","lage.freund.schach":"Ami \xB7 \xE9chec ! \xB7 {da}","lage.freund.amzug":"\xC0 ton ami de jouer \xB7 {da}","lage.matt.sieg":"\xC9chec et mat \u2013 gagn\xE9 !","lage.matt":"\xC9chec et mat","lage.patt":"Pat \u2013 nulle","lage.remis":"Nulle","lage.computer":"Ordinateur \xB7 {stufe}","lage.denkt.schach":"\xC9chec \u2013 r\xE9fl\xE9chit \u2026","lage.denkt":"r\xE9fl\xE9chit \u2026","lage.schach":"\xC9chec !","lage.amzug":"au trait","ende.zeit":"Temps \xE9coul\xE9","ende.gewinnt":"{name} gagne la partie.","ende.aufgegeben":"Abandon","ende.gewonnen":"Gagn\xE9 !","ende.du.aufgegeben":"Tu as abandonn\xE9.","ende.freund.aufgegeben":"Ton ami a abandonn\xE9 \u2013 {name} gagne.","ende.matt":"\xC9chec et mat","ende.patt":"Pat","ende.patt.text":"Partie nulle \u2013 il n\u2019y a plus aucun coup l\xE9gal.","ende.remis":"Nulle","ende.wiederholung":"Trois fois la m\xEAme position.","ende.material":"Pas assez de mat\xE9riel pour mater.","ende.50":"50 coups sans prise ni coup de pion.","kino.gewinnt":"{name} gagne","netz.voll":"Partie compl\xE8te","netz.voll.text":"Deux joueurs sont d\xE9j\xE0 dans cette partie. Demande un nouveau lien \xE0 ton ami.","netz.unbekannt":"Code introuvable","netz.unbekannt.text":"Cette partie en ligne n\u2019existe pas. V\xE9rifie le code ou demande un nouveau lien.","netz.platz":"Place perdue","netz.platz.text":"Cet appareil ne fait plus partie de la partie. Demande un nouveau lien.","netz.aus":"Pas de connexion","netz.aus.text":"Le serveur de jeu est injoignable pour le moment. V\xE9rifie ta connexion et r\xE9essaie.","drin.titel":"Tu es dans la partie !","drin.text":"Tu joues {name}. {start}","drin.du":"Tu commences.","drin.freund":"Ton ami commence.","code.ungueltig":"Code invalide","code.ungueltig.text":"Un code a 6 caract\xE8res, par exemple K7M2QX. Tu peux aussi coller le lien entier."},es:{"name.w":"Violeta","name.b":"Naranja",produkt:"REVI Ajedrez 3D",titel:"REVI Ajedrez","intro.text":"JobREVRS \xB7 3D","intro.praesentiert":"JobREVRS presenta",laden:"Colocando las piezas \u2026","fehler.titel":"No se pudo cargar la vista 3D.","fehler.webgl":"Vuelve a cargar la p\xE1gina. Si no ayuda, este navegador no admite WebGL.","fehler.kontext":"El dispositivo interrumpi\xF3 los gr\xE1ficos. Vuelve a cargar la p\xE1gina: la partida se conserva.","figur.q":"Dama","figur.r":"Torre","figur.b":"Alfil","figur.n":"Caballo","figur.p":"Pe\xF3n","figur.k":"Rey","ansicht.gegenueber":"Cara a cara","ansicht.gegenueber.text":"La c\xE1mara se inclina hacia el jugador que mueve.","ansicht.weitergeben":"Pasar el m\xF3vil","ansicht.weitergeben.text":"El tablero gira despu\xE9s de cada jugada.","ansicht.frei":"Vista libre","ansicht.frei.text":"La c\xE1mara se queda donde la giras.","ansicht.computer":"Contra el ordenador, la vista se queda de tu lado.","gegner.mensch":"2 jugadores","gegner.leicht":"F\xE1cil","gegner.mittel":"Medio","gegner.schwer":"Dif\xEDcil","stufe.leicht":"f\xE1cil","stufe.mittel":"medio","stufe.schwer":"dif\xEDcil","zeit.aus":"No","zeit.min":"{n} min","leiste.beute":"Piezas capturadas","leiste.uhr":"Reloj {name}","leiste.zurueck":"Deshacer jugada",menue:"Men\xFA","online.gruppe":"En l\xEDnea con amigos","online.neu":"Crear partida en l\xEDnea","online.code":"C\xF3digo o enlace","online.code.label":"C\xF3digo o enlace de la partida","online.beitreten":"Unirse","online.einladen":"Invitar a un amigo","online.aufgeben":"Rendirse","online.aufgeben.frage":"\xBFSeguro que te rindes?","online.aufgeben.ja":"S\xED, rendirse",weiterspielen:"Seguir jugando","online.verlassen":"Salir de la partida en l\xEDnea","online.info":"Partida {code} \xB7 juegas con {name}","partie.gruppe":"Partida",neu:"Nueva partida","neu.runde":"Nueva ronda",zugliste:"Lista de jugadas","neu.frage":"\xBFDescartar la partida actual?","neu.ja":"S\xED, empezar de nuevo",abbrechen:"Cancelar","gegner.gruppe":"Rival","uhr.gruppe":"Tiempo por jugador","ansicht.gruppe":"Vista","ansicht.reset":"Restablecer vista",sonstiges:"Otros","sprache.gruppe":"Idioma","ton.an":"Sonido: s\xED","ton.aus":"Sonido: no","glanz.an":"Efectos de luz: s\xED","glanz.aus":"Efectos de luz: no","spiegel.an":"Reflejos: s\xED","spiegel.aus":"Reflejos: no","held.an":"Escenas de captura: s\xED","held.aus":"Escenas de captura: no","vibration.an":"Vibraci\xF3n: s\xED","vibration.aus":"Vibraci\xF3n: no","angriff.p":"Gancho","angriff.n":"Golpe de lanza","angriff.b":"Juicio de luz","angriff.r":"Meteoro","angriff.q":"Danza torbellino","angriff.k":"Tajo real",vollbild:"Pantalla completa","hinweis.zwei":"Dos personas juegan en este dispositivo.","hinweis.computer":"Juegas con {w}, el ordenador con {b}.","zuege.leer":"Todav\xEDa no hay jugadas.",schliessen:"Cerrar","einladung.titel":"Invitar a un amigo","einladung.text":"Env\xEDa este enlace a tu amigo. Lo abre en el navegador \u2013 en iPhone con Safari \u2013 y juega con {b}. No necesita cuenta.","einladung.teilen":"Compartir enlace","einladung.kopieren":"Copiar enlace",fertig:"Listo","einladung.geteilt":"Compartido.","einladung.kopiert":"Enlace copiado: p\xE9galo en WhatsApp o donde quieras.","einladung.fehlgeschlagen":"No se pudo copiar: mant\xE9n pulsado el enlace de arriba para copiarlo.","einladung.nachricht":"\xA1Juega a {produkt} conmigo! Abre el enlace \u2013 c\xF3digo {code}: {link}","einladung.kurz":"\xA1Juega a {produkt} conmigo!","einladung.waehler":"Compartir invitaci\xF3n",hinweis:"Aviso",ok:"OK","umwandlung.titel":"Coronaci\xF3n","umwandlung.frage":"\xBFEn qu\xE9 pieza se convierte el pe\xF3n?","ende.aria":"Fin de la partida","ende.ansehen":"Ver tablero","lage.zeit":"Tiempo agotado","lage.gewonnen":"\xA1Ganado!","lage.aufgegeben":"se rindi\xF3","lage.du":"T\xFA","lage.du.sendet":"T\xFA \xB7 enviando jugada \u2026","lage.du.schach":"T\xFA \u2013 \xA1jaque!","lage.du.amzug":"T\xFA \u2013 te toca","lage.netz":"sin conexi\xF3n \u2013 reintentando \u2026","lage.wartet":"esperando a tu amigo \u2026","lage.online":"en l\xEDnea","lage.offline":"desconectado","lage.freund":"Amigo \xB7 {da}","lage.freund.schach":"Amigo \xB7 \xA1jaque! \xB7 {da}","lage.freund.amzug":"Le toca a tu amigo \xB7 {da}","lage.matt.sieg":"Jaque mate \u2013 \xA1ganado!","lage.matt":"Jaque mate","lage.patt":"Ahogado \u2013 tablas","lage.remis":"Tablas","lage.computer":"Ordenador \xB7 {stufe}","lage.denkt.schach":"Jaque \u2013 pensando \u2026","lage.denkt":"pensando \u2026","lage.schach":"\xA1Jaque!","lage.amzug":"le toca","ende.zeit":"Tiempo agotado","ende.gewinnt":"{name} gana la partida.","ende.aufgegeben":"Abandono","ende.gewonnen":"\xA1Ganado!","ende.du.aufgegeben":"Te has rendido.","ende.freund.aufgegeben":"Tu amigo se ha rendido: gana {name}.","ende.matt":"Jaque mate","ende.patt":"Ahogado","ende.patt.text":"Tablas: no queda ninguna jugada legal.","ende.remis":"Tablas","ende.wiederholung":"La misma posici\xF3n tres veces.","ende.material":"No hay material suficiente para dar mate.","ende.50":"50 jugadas sin captura ni movimiento de pe\xF3n.","kino.gewinnt":"Gana {name}","netz.voll":"Partida completa","netz.voll.text":"Ya hay dos jugadores en esta partida. Pide a tu amigo un enlace nuevo.","netz.unbekannt":"C\xF3digo no encontrado","netz.unbekannt.text":"Esta partida en l\xEDnea no existe. Revisa el c\xF3digo o pide un enlace nuevo.","netz.platz":"Plaza perdida","netz.platz.text":"Este dispositivo ya no pertenece a la partida. Pide un enlace nuevo.","netz.aus":"Sin conexi\xF3n","netz.aus.text":"No se puede contactar con el servidor del juego. Revisa internet y vuelve a intentarlo.","drin.titel":"\xA1Ya est\xE1s dentro!","drin.text":"Juegas con {name}. {start}","drin.du":"Empiezas t\xFA.","drin.freund":"Empieza tu amigo.","code.ungueltig":"C\xF3digo no v\xE1lido","code.ungueltig.text":"Un c\xF3digo tiene 6 caracteres, por ejemplo K7M2QX. Tambi\xE9n puedes pegar el enlace completo."},nl:{"name.w":"Violet","name.b":"Oranje",produkt:"REVI Schaak 3D",titel:"REVI Schaak","intro.text":"JobREVRS \xB7 3D","intro.praesentiert":"JobREVRS presenteert",laden:"De stukken worden opgesteld \u2026","fehler.titel":"De 3D-weergave kon niet worden geladen.","fehler.webgl":"Laad de pagina opnieuw. Helpt dat niet, dan ondersteunt deze browser geen WebGL.","fehler.kontext":"Het apparaat heeft de weergave onderbroken. Laad de pagina opnieuw \u2013 je partij blijft bewaard.","figur.q":"Dame","figur.r":"Toren","figur.b":"Loper","figur.n":"Paard","figur.p":"Pion","figur.k":"Koning","ansicht.gegenueber":"Tegenover elkaar","ansicht.gegenueber.text":"De camera kantelt naar de speler die aan zet is.","ansicht.weitergeben":"Telefoon doorgeven","ansicht.weitergeben.text":"Het bord draait na elke zet.","ansicht.frei":"Vrije weergave","ansicht.frei.text":"De camera blijft staan waar je hem heen draait.","ansicht.computer":"Tegen de computer kijk je altijd vanaf je eigen kant.","gegner.mensch":"2 spelers","gegner.leicht":"Makkelijk","gegner.mittel":"Normaal","gegner.schwer":"Moeilijk","stufe.leicht":"makkelijk","stufe.mittel":"normaal","stufe.schwer":"moeilijk","zeit.aus":"Uit","zeit.min":"{n} min","leiste.beute":"Geslagen stukken","leiste.uhr":"Bedenktijd {name}","leiste.zurueck":"Zet terugnemen",menue:"Menu","online.gruppe":"Online met vrienden","online.neu":"Online partij maken","online.code":"Code of link","online.code.label":"Code of link van de partij","online.beitreten":"Meedoen","online.einladen":"Vriend uitnodigen","online.aufgeben":"Opgeven","online.aufgeben.frage":"Echt opgeven?","online.aufgeben.ja":"Ja, opgeven",weiterspielen:"Doorspelen","online.verlassen":"Online partij verlaten","online.info":"Partij {code} \xB7 jij speelt {name}","partie.gruppe":"Partij",neu:"Nieuwe partij","neu.runde":"Nieuwe ronde",zugliste:"Zettenlijst","neu.frage":"De lopende partij weggooien?","neu.ja":"Ja, opnieuw beginnen",abbrechen:"Annuleren","gegner.gruppe":"Tegenstander","uhr.gruppe":"Bedenktijd per speler","ansicht.gruppe":"Weergave","ansicht.reset":"Weergave herstellen",sonstiges:"Overig","sprache.gruppe":"Taal","ton.an":"Geluid: aan","ton.aus":"Geluid: uit","glanz.an":"Lichteffecten: aan","glanz.aus":"Lichteffecten: uit","spiegel.an":"Spiegelingen: aan","spiegel.aus":"Spiegelingen: uit","held.an":"Slagsc\xE8nes: aan","held.aus":"Slagsc\xE8nes: uit","vibration.an":"Trillen: aan","vibration.aus":"Trillen: uit","angriff.p":"Uppercut","angriff.n":"Lansstoot","angriff.b":"Oordeel van licht","angriff.r":"Meteoor","angriff.q":"Wervelende dans","angriff.k":"Koningsslag",vollbild:"Volledig scherm","hinweis.zwei":"Twee mensen spelen op dit apparaat.","hinweis.computer":"Jij speelt {w}, de computer {b}.","zuege.leer":"Nog geen zet gedaan.",schliessen:"Sluiten","einladung.titel":"Vriend uitnodigen","einladung.text":"Stuur je vriend deze link. Hij opent hem in de browser \u2013 op de iPhone in Safari \u2013 en speelt {b}. Een account is niet nodig.","einladung.teilen":"Link delen","einladung.kopieren":"Link kopi\xEBren",fertig:"Klaar","einladung.geteilt":"Gedeeld.","einladung.kopiert":"Link gekopieerd \u2013 plak hem nu gewoon in WhatsApp.","einladung.fehlgeschlagen":"Kopi\xEBren lukte niet \u2013 houd de link hierboven ingedrukt om hem te kopi\xEBren.","einladung.nachricht":"Speel {produkt} met mij! Open de link \u2013 code {code}: {link}","einladung.kurz":"Speel {produkt} met mij!","einladung.waehler":"Uitnodiging delen",hinweis:"Let op",ok:"OK","umwandlung.titel":"Promotie","umwandlung.frage":"In welk stuk verandert de pion?","ende.aria":"Einde van de partij","ende.ansehen":"Bord bekijken","lage.zeit":"Tijd is om","lage.gewonnen":"Gewonnen!","lage.aufgegeben":"opgegeven","lage.du":"Jij","lage.du.sendet":"Jij \xB7 zet wordt verstuurd \u2026","lage.du.schach":"Jij \u2013 schaak!","lage.du.amzug":"Jij \u2013 aan zet","lage.netz":"geen verbinding \u2013 blijft proberen \u2026","lage.wartet":"wacht op je vriend \u2026","lage.online":"online","lage.offline":"offline","lage.freund":"Vriend \xB7 {da}","lage.freund.schach":"Vriend \xB7 schaak! \xB7 {da}","lage.freund.amzug":"Vriend is aan zet \xB7 {da}","lage.matt.sieg":"Schaakmat \u2013 gewonnen!","lage.matt":"Schaakmat","lage.patt":"Pat \u2013 remise","lage.remis":"Remise","lage.computer":"Computer \xB7 {stufe}","lage.denkt.schach":"Schaak \u2013 denkt na \u2026","lage.denkt":"denkt na \u2026","lage.schach":"Schaak!","lage.amzug":"aan zet","ende.zeit":"Tijd is om","ende.gewinnt":"{name} wint de partij.","ende.aufgegeben":"Opgegeven","ende.gewonnen":"Gewonnen!","ende.du.aufgegeben":"Je hebt opgegeven.","ende.freund.aufgegeben":"Je vriend heeft opgegeven \u2013 {name} wint.","ende.matt":"Schaakmat","ende.patt":"Pat","ende.patt.text":"Remise \u2013 er is geen geldige zet meer.","ende.remis":"Remise","ende.wiederholung":"Drie keer dezelfde stelling.","ende.material":"Te weinig materiaal voor mat.","ende.50":"50 zetten zonder slaan en zonder pionzet.","kino.gewinnt":"{name} wint","netz.voll":"Partij is vol","netz.voll.text":"In deze partij spelen er al twee. Vraag je vriend om een nieuwe link.","netz.unbekannt":"Code niet gevonden","netz.unbekannt.text":"Deze online partij bestaat niet. Controleer de code of vraag om een nieuwe link.","netz.platz":"Plek kwijt","netz.platz.text":"Dit apparaat hoort niet meer bij de partij. Vraag om een nieuwe link.","netz.aus":"Geen verbinding","netz.aus.text":"De spelserver is nu niet bereikbaar. Controleer je internet en probeer het nog eens.","drin.titel":"Je doet mee!","drin.text":"Jij speelt {name}. {start}","drin.du":"Jij begint.","drin.freund":"Je vriend begint.","code.ungueltig":"Ongeldige code","code.ungueltig.text":"Een code heeft 6 tekens, bijvoorbeeld K7M2QX. Je kunt ook de hele link plakken."},it:{"name.w":"Viola","name.b":"Arancione",produkt:"REVI Scacchi 3D",titel:"REVI Scacchi","intro.text":"JobREVRS \xB7 3D","intro.praesentiert":"JobREVRS presenta",laden:"I pezzi vanno in posizione \u2026","fehler.titel":"Impossibile caricare la vista 3D.","fehler.webgl":"Ricarica la pagina. Se non basta, questo browser non supporta WebGL.","fehler.kontext":"Il dispositivo ha interrotto la grafica. Ricarica la pagina: la partita \xE8 salvata.","figur.q":"Donna","figur.r":"Torre","figur.b":"Alfiere","figur.n":"Cavallo","figur.p":"Pedone","figur.k":"Re","ansicht.gegenueber":"Uno di fronte all\u2019altro","ansicht.gegenueber.text":"La telecamera si inclina verso chi deve muovere.","ansicht.weitergeben":"Passa il telefono","ansicht.weitergeben.text":"La scacchiera gira dopo ogni mossa.","ansicht.frei":"Vista libera","ansicht.frei.text":"La telecamera resta dove la giri.","ansicht.computer":"Contro il computer la vista resta dalla tua parte.","gegner.mensch":"2 giocatori","gegner.leicht":"Facile","gegner.mittel":"Medio","gegner.schwer":"Difficile","stufe.leicht":"facile","stufe.mittel":"medio","stufe.schwer":"difficile","zeit.aus":"No","zeit.min":"{n} min","leiste.beute":"Pezzi catturati","leiste.uhr":"Orologio {name}","leiste.zurueck":"Annulla mossa",menue:"Menu","online.gruppe":"Online con gli amici","online.neu":"Crea partita online","online.code":"Codice o link","online.code.label":"Codice o link della partita","online.beitreten":"Entra","online.einladen":"Invita un amico","online.aufgeben":"Abbandona","online.aufgeben.frage":"Vuoi davvero abbandonare?","online.aufgeben.ja":"S\xEC, abbandona",weiterspielen:"Continua a giocare","online.verlassen":"Esci dalla partita online","online.info":"Partita {code} \xB7 giochi con {name}","partie.gruppe":"Partita",neu:"Nuova partita","neu.runde":"Rivincita",zugliste:"Elenco mosse","neu.frage":"Ricominciare? La partita in corso andr\xE0 persa.","neu.ja":"S\xEC, ricomincia",abbrechen:"Annulla","gegner.gruppe":"Avversario","uhr.gruppe":"Tempo per giocatore","ansicht.gruppe":"Vista","ansicht.reset":"Ripristina vista",sonstiges:"Altro","sprache.gruppe":"Lingua","ton.an":"Audio: s\xEC","ton.aus":"Audio: no","glanz.an":"Effetti di luce: s\xEC","glanz.aus":"Effetti di luce: no","spiegel.an":"Riflessi: s\xEC","spiegel.aus":"Riflessi: no","held.an":"Scene di cattura: s\xEC","held.aus":"Scene di cattura: no","vibration.an":"Vibrazione: s\xEC","vibration.aus":"Vibrazione: no","angriff.p":"Montante","angriff.n":"Colpo di lancia","angriff.b":"Giudizio di luce","angriff.r":"Meteora","angriff.q":"Danza vorticosa","angriff.k":"Fendente reale",vollbild:"Schermo intero","hinweis.zwei":"Due persone giocano su questo dispositivo.","hinweis.computer":"Tu giochi con {w}, il computer con {b}.","zuege.leer":"Nessuna mossa giocata.",schliessen:"Chiudi","einladung.titel":"Invita un amico","einladung.text":"Manda questo link al tuo amico. Lo apre nel browser \u2013 su iPhone in Safari \u2013 e gioca con {b}. Non serve un account.","einladung.teilen":"Condividi link","einladung.kopieren":"Copia link",fertig:"Fatto","einladung.geteilt":"Condiviso.","einladung.kopiert":"Link copiato: ora incollalo in WhatsApp.","einladung.fehlgeschlagen":"Copia non riuscita: tieni premuto il link qui sopra per copiarlo.","einladung.nachricht":"Gioca a {produkt} con me! Apri il link \u2013 codice {code}: {link}","einladung.kurz":"Gioca a {produkt} con me!","einladung.waehler":"Condividi invito",hinweis:"Avviso",ok:"OK","umwandlung.titel":"Promozione","umwandlung.frage":"In quale pezzo si trasforma il pedone?","ende.aria":"Fine della partita","ende.ansehen":"Guarda la scacchiera","lage.zeit":"Tempo scaduto","lage.gewonnen":"Vittoria!","lage.aufgegeben":"ha abbandonato","lage.du":"Tu","lage.du.sendet":"Tu \xB7 invio della mossa \u2026","lage.du.schach":"Tu \u2013 scacco!","lage.du.amzug":"Tocca a te","lage.netz":"nessuna connessione \u2013 riprovo \u2026","lage.wartet":"in attesa del tuo amico \u2026","lage.online":"online","lage.offline":"offline","lage.freund":"Amico \xB7 {da}","lage.freund.schach":"Amico \xB7 scacco! \xB7 {da}","lage.freund.amzug":"Tocca al tuo amico \xB7 {da}","lage.matt.sieg":"Scacco matto \u2013 vittoria!","lage.matt":"Scacco matto","lage.patt":"Stallo \u2013 patta","lage.remis":"Patta","lage.computer":"Computer \xB7 {stufe}","lage.denkt.schach":"Scacco \u2013 sta pensando \u2026","lage.denkt":"sta pensando \u2026","lage.schach":"Scacco!","lage.amzug":"deve muovere","ende.zeit":"Tempo scaduto","ende.gewinnt":"{name} vince la partita.","ende.aufgegeben":"Abbandono","ende.gewonnen":"Vittoria!","ende.du.aufgegeben":"Hai abbandonato.","ende.freund.aufgegeben":"Il tuo amico ha abbandonato \u2013 {name} vince.","ende.matt":"Scacco matto","ende.patt":"Stallo","ende.patt.text":"Patta \u2013 non ci sono pi\xF9 mosse possibili.","ende.remis":"Patta","ende.wiederholung":"La stessa posizione per tre volte.","ende.material":"Materiale insufficiente per il matto.","ende.50":"50 mosse senza catture n\xE9 mosse di pedone.","kino.gewinnt":"{name} vince","netz.voll":"Partita al completo","netz.voll.text":"In questa partita si gioca gi\xE0 in due. Chiedi al tuo amico un nuovo link.","netz.unbekannt":"Codice non trovato","netz.unbekannt.text":"Questa partita online non esiste. Controlla il codice o fatti mandare un nuovo link.","netz.platz":"Posto perso","netz.platz.text":"Questo dispositivo non fa pi\xF9 parte della partita. Fatti mandare un nuovo link.","netz.aus":"Nessuna connessione","netz.aus.text":"Il server di gioco non \xE8 raggiungibile. Controlla la connessione a Internet e riprova.","drin.titel":"Sei dentro!","drin.text":"Giochi con {name}. {start}","drin.du":"Cominci tu.","drin.freund":"Comincia il tuo amico.","code.ungueltig":"Codice non valido","code.ungueltig.text":"Un codice ha 6 caratteri, per esempio K7M2QX. Puoi anche incollare il link intero."},pt:{"name.w":"Violeta","name.b":"Laranja",produkt:"REVI Xadrez 3D",titel:"REVI Xadrez","intro.text":"JobREVRS \xB7 3D","intro.praesentiert":"JobREVRS apresenta",laden:"A colocar as pe\xE7as \u2026","fehler.titel":"N\xE3o foi poss\xEDvel carregar a vista 3D.","fehler.webgl":"Recarrega a p\xE1gina. Se n\xE3o resultar, este navegador n\xE3o suporta WebGL.","fehler.kontext":"O dispositivo interrompeu os gr\xE1ficos. Recarrega a p\xE1gina \u2013 a partida fica guardada.","figur.q":"Dama","figur.r":"Torre","figur.b":"Bispo","figur.n":"Cavalo","figur.p":"Pe\xE3o","figur.k":"Rei","ansicht.gegenueber":"Frente a frente","ansicht.gegenueber.text":"A c\xE2mara inclina-se para quem vai jogar.","ansicht.weitergeben":"Passar o telem\xF3vel","ansicht.weitergeben.text":"O tabuleiro roda depois de cada lance.","ansicht.frei":"Vista livre","ansicht.frei.text":"A c\xE2mara fica onde a deixares.","ansicht.computer":"Contra o computador, a vista fica do teu lado.","gegner.mensch":"2 jogadores","gegner.leicht":"F\xE1cil","gegner.mittel":"M\xE9dio","gegner.schwer":"Dif\xEDcil","stufe.leicht":"f\xE1cil","stufe.mittel":"m\xE9dio","stufe.schwer":"dif\xEDcil","zeit.aus":"N\xE3o","zeit.min":"{n} min","leiste.beute":"Pe\xE7as capturadas","leiste.uhr":"Rel\xF3gio {name}","leiste.zurueck":"Anular lance",menue:"Menu","online.gruppe":"Online com amigos","online.neu":"Criar partida online","online.code":"C\xF3digo ou link","online.code.label":"C\xF3digo ou link da partida","online.beitreten":"Entrar","online.einladen":"Convidar um amigo","online.aufgeben":"Desistir","online.aufgeben.frage":"Queres mesmo desistir?","online.aufgeben.ja":"Sim, desistir",weiterspielen:"Continuar a jogar","online.verlassen":"Sair da partida online","online.info":"Partida {code} \xB7 jogas com {name}","partie.gruppe":"Partida",neu:"Nova partida","neu.runde":"Nova ronda",zugliste:"Lista de lances","neu.frage":"Abandonar a partida em curso?","neu.ja":"Sim, recome\xE7ar",abbrechen:"Cancelar","gegner.gruppe":"Advers\xE1rio","uhr.gruppe":"Tempo por jogador","ansicht.gruppe":"Vista","ansicht.reset":"Repor vista",sonstiges:"Outros","sprache.gruppe":"Idioma","ton.an":"Som: sim","ton.aus":"Som: n\xE3o","glanz.an":"Efeitos de luz: sim","glanz.aus":"Efeitos de luz: n\xE3o","spiegel.an":"Reflexos: sim","spiegel.aus":"Reflexos: n\xE3o","held.an":"Cenas de captura: sim","held.aus":"Cenas de captura: n\xE3o","vibration.an":"Vibra\xE7\xE3o: sim","vibration.aus":"Vibra\xE7\xE3o: n\xE3o","angriff.p":"Gancho","angriff.n":"Golpe de lan\xE7a","angriff.b":"Ju\xEDzo de luz","angriff.r":"Meteoro","angriff.q":"Dan\xE7a em turbilh\xE3o","angriff.k":"Golpe real",vollbild:"Ecr\xE3 inteiro","hinweis.zwei":"Duas pessoas jogam neste dispositivo.","hinweis.computer":"Tu jogas com {w}, o computador com {b}.","zuege.leer":"Ainda n\xE3o h\xE1 lances.",schliessen:"Fechar","einladung.titel":"Convidar um amigo","einladung.text":"Envia este link ao teu amigo. Ele abre-o no navegador \u2013 no iPhone, no Safari \u2013 e joga com {b}. N\xE3o precisa de conta.","einladung.teilen":"Partilhar link","einladung.kopieren":"Copiar link",fertig:"Conclu\xEDdo","einladung.geteilt":"Partilhado.","einladung.kopiert":"Link copiado \u2013 agora \xE9 s\xF3 colar no WhatsApp.","einladung.fehlgeschlagen":"N\xE3o foi poss\xEDvel copiar \u2013 mant\xE9m o link acima premido para o copiar.","einladung.nachricht":"Joga {produkt} comigo! Abre o link \u2013 c\xF3digo {code}: {link}","einladung.kurz":"Joga {produkt} comigo!","einladung.waehler":"Partilhar convite",hinweis:"Aviso",ok:"OK","umwandlung.titel":"Promo\xE7\xE3o","umwandlung.frage":"Em que pe\xE7a se transforma o pe\xE3o?","ende.aria":"Fim da partida","ende.ansehen":"Ver tabuleiro","lage.zeit":"Tempo esgotado","lage.gewonnen":"Vit\xF3ria!","lage.aufgegeben":"desistiu","lage.du":"Tu","lage.du.sendet":"Tu \xB7 a enviar o lance \u2026","lage.du.schach":"Tu \u2013 xeque!","lage.du.amzug":"\xC9 a tua vez","lage.netz":"sem liga\xE7\xE3o \u2013 a tentar de novo \u2026","lage.wartet":"\xE0 espera do teu amigo \u2026","lage.online":"online","lage.offline":"offline","lage.freund":"Amigo \xB7 {da}","lage.freund.schach":"Amigo \xB7 xeque! \xB7 {da}","lage.freund.amzug":"\xC9 a vez do teu amigo \xB7 {da}","lage.matt.sieg":"Xeque-mate \u2013 vit\xF3ria!","lage.matt":"Xeque-mate","lage.patt":"Rei afogado \u2013 empate","lage.remis":"Empate","lage.computer":"Computador \xB7 {stufe}","lage.denkt.schach":"Xeque \u2013 a pensar \u2026","lage.denkt":"a pensar \u2026","lage.schach":"Xeque!","lage.amzug":"a jogar","ende.zeit":"Tempo esgotado","ende.gewinnt":"{name} ganha a partida.","ende.aufgegeben":"Desist\xEAncia","ende.gewonnen":"Vit\xF3ria!","ende.du.aufgegeben":"Desististe.","ende.freund.aufgegeben":"O teu amigo desistiu \u2013 {name} ganha.","ende.matt":"Xeque-mate","ende.patt":"Rei afogado","ende.patt.text":"Empate \u2013 j\xE1 n\xE3o h\xE1 lances poss\xEDveis.","ende.remis":"Empate","ende.wiederholung":"A mesma posi\xE7\xE3o tr\xEAs vezes.","ende.material":"Material insuficiente para dar mate.","ende.50":"50 lances sem capturas nem lances de pe\xE3o.","kino.gewinnt":"{name} ganha","netz.voll":"Partida completa","netz.voll.text":"J\xE1 h\xE1 dois jogadores nesta partida. Pede um novo link ao teu amigo.","netz.unbekannt":"C\xF3digo n\xE3o encontrado","netz.unbekannt.text":"Esta partida online n\xE3o existe. Verifica o c\xF3digo ou pede um novo link.","netz.platz":"Lugar perdido","netz.platz.text":"Este dispositivo j\xE1 n\xE3o pertence \xE0 partida. Pede um novo link.","netz.aus":"Sem liga\xE7\xE3o","netz.aus.text":"O servidor do jogo n\xE3o est\xE1 acess\xEDvel neste momento. Verifica a Internet e tenta de novo.","drin.titel":"Est\xE1s dentro!","drin.text":"Jogas com {name}. {start}","drin.du":"Come\xE7as tu.","drin.freund":"Come\xE7a o teu amigo.","code.ungueltig":"C\xF3digo inv\xE1lido","code.ungueltig.text":"Um c\xF3digo tem 6 caracteres, por exemplo K7M2QX. Tamb\xE9m podes colar o link completo."},ca:{"name.w":"Violeta","name.b":"Taronja",produkt:"REVI Escacs 3D",titel:"REVI Escacs","intro.text":"JobREVRS \xB7 3D","intro.praesentiert":"JobREVRS presenta",laden:"Es col\xB7loquen les peces \u2026","fehler.titel":"No s\u2019ha pogut carregar la vista 3D.","fehler.webgl":"Torna a carregar la p\xE0gina. Si no funciona, aquest navegador no admet WebGL.","fehler.kontext":"El dispositiu ha interromput els gr\xE0fics. Torna a carregar la p\xE0gina \u2013 la partida es conserva.","figur.q":"Dama","figur.r":"Torre","figur.b":"Alfil","figur.n":"Cavall","figur.p":"Pe\xF3","figur.k":"Rei","ansicht.gegenueber":"Cara a cara","ansicht.gegenueber.text":"La c\xE0mera s\u2019inclina cap al jugador que t\xE9 el torn.","ansicht.weitergeben":"Passar el m\xF2bil","ansicht.weitergeben.text":"El tauler gira despr\xE9s de cada jugada.","ansicht.frei":"Vista lliure","ansicht.frei.text":"La c\xE0mera es queda on la gires.","ansicht.computer":"Contra l\u2019ordinador, la vista es queda al teu costat.","gegner.mensch":"2 jugadors","gegner.leicht":"F\xE0cil","gegner.mittel":"Mitj\xE0","gegner.schwer":"Dif\xEDcil","stufe.leicht":"f\xE0cil","stufe.mittel":"mitj\xE0","stufe.schwer":"dif\xEDcil","zeit.aus":"No","zeit.min":"{n} min","leiste.beute":"Peces capturades","leiste.uhr":"Rellotge {name}","leiste.zurueck":"Desfer la jugada",menue:"Men\xFA","online.gruppe":"En l\xEDnia amb amics","online.neu":"Crear partida en l\xEDnia","online.code":"Codi o enlla\xE7","online.code.label":"Codi o enlla\xE7 de la partida","online.beitreten":"Entrar","online.einladen":"Convidar un amic","online.aufgeben":"Abandonar","online.aufgeben.frage":"Segur que vols abandonar?","online.aufgeben.ja":"S\xED, abandonar",weiterspielen:"Continuar jugant","online.verlassen":"Sortir de la partida en l\xEDnia","online.info":"Partida {code} \xB7 jugues amb {name}","partie.gruppe":"Partida",neu:"Nova partida","neu.runde":"Nova ronda",zugliste:"Llista de jugades","neu.frage":"Vols descartar la partida en curs?","neu.ja":"S\xED, tornar a comen\xE7ar",abbrechen:"Cancel\xB7lar","gegner.gruppe":"Adversari","uhr.gruppe":"Temps per jugador","ansicht.gruppe":"Vista","ansicht.reset":"Restablir la vista",sonstiges:"Altres","sprache.gruppe":"Idioma","ton.an":"So: s\xED","ton.aus":"So: no","glanz.an":"Efectes de llum: s\xED","glanz.aus":"Efectes de llum: no","spiegel.an":"Reflexos: s\xED","spiegel.aus":"Reflexos: no","held.an":"Escenes de captura: s\xED","held.aus":"Escenes de captura: no","vibration.an":"Vibraci\xF3: s\xED","vibration.aus":"Vibraci\xF3: no","angriff.p":"Ganxo","angriff.n":"Cop de llan\xE7a","angriff.b":"Judici de llum","angriff.r":"Meteorit","angriff.q":"Dansa del remol\xED","angriff.k":"Cop reial",vollbild:"Pantalla completa","hinweis.zwei":"Dues persones juguen en aquest dispositiu.","hinweis.computer":"Tu jugues amb {w}, l\u2019ordinador amb {b}.","zuege.leer":"Encara no hi ha cap jugada.",schliessen:"Tancar","einladung.titel":"Convidar un amic","einladung.text":"Envia aquest enlla\xE7 al teu amic. L\u2019obre al navegador \u2013 a l\u2019iPhone, amb Safari \u2013 i juga amb {b}. No li cal cap compte.","einladung.teilen":"Compartir enlla\xE7","einladung.kopieren":"Copiar enlla\xE7",fertig:"Fet","einladung.geteilt":"Compartit.","einladung.kopiert":"Enlla\xE7 copiat \u2013 ara nom\xE9s cal enganxar-lo al WhatsApp.","einladung.fehlgeschlagen":"No s\u2019ha pogut copiar \u2013 mant\xE9n premut l\u2019enlla\xE7 de dalt per copiar-lo.","einladung.nachricht":"Juga a {produkt} amb mi! Obre l\u2019enlla\xE7 \u2013 codi {code}: {link}","einladung.kurz":"Juga a {produkt} amb mi!","einladung.waehler":"Compartir la invitaci\xF3",hinweis:"Av\xEDs",ok:"D\u2019acord","umwandlung.titel":"Promoci\xF3","umwandlung.frage":"En quina pe\xE7a es transforma el pe\xF3?","ende.aria":"Final de la partida","ende.ansehen":"Veure el tauler","lage.zeit":"Temps esgotat","lage.gewonnen":"Vict\xF2ria!","lage.aufgegeben":"ha abandonat","lage.du":"Tu","lage.du.sendet":"Tu \xB7 s\u2019envia la jugada \u2026","lage.du.schach":"Tu \u2013 escac!","lage.du.amzug":"Et toca a tu","lage.netz":"sense connexi\xF3 \u2013 es torna a provar \u2026","lage.wartet":"esperant el teu amic \u2026","lage.online":"en l\xEDnia","lage.offline":"fora de l\xEDnia","lage.freund":"Amic \xB7 {da}","lage.freund.schach":"Amic \xB7 escac! \xB7 {da}","lage.freund.amzug":"Li toca al teu amic \xB7 {da}","lage.matt.sieg":"Escac i mat \u2013 vict\xF2ria!","lage.matt":"Escac i mat","lage.patt":"Ofegat \u2013 taules","lage.remis":"Taules","lage.computer":"Ordinador \xB7 {stufe}","lage.denkt.schach":"Escac \u2013 est\xE0 pensant \u2026","lage.denkt":"est\xE0 pensant \u2026","lage.schach":"Escac!","lage.amzug":"li toca jugar","ende.zeit":"Temps esgotat","ende.gewinnt":"{name} guanya la partida.","ende.aufgegeben":"Abandonament","ende.gewonnen":"Vict\xF2ria!","ende.du.aufgegeben":"Has abandonat.","ende.freund.aufgegeben":"El teu amic ha abandonat \u2013 {name} guanya.","ende.matt":"Escac i mat","ende.patt":"Rei ofegat","ende.patt.text":"Taules \u2013 no queda cap jugada legal.","ende.remis":"Taules","ende.wiederholung":"La mateixa posici\xF3 tres vegades.","ende.material":"Material insuficient per fer mat.","ende.50":"50 jugades sense captures ni moviments de pe\xF3.","kino.gewinnt":"{name} guanya","netz.voll":"Partida plena","netz.voll.text":"En aquesta partida ja hi juguen dues persones. Demana un enlla\xE7 nou al teu amic.","netz.unbekannt":"Codi no trobat","netz.unbekannt.text":"Aquesta partida en l\xEDnia no existeix. Comprova el codi o demana un enlla\xE7 nou.","netz.platz":"Lloc perdut","netz.platz.text":"Aquest dispositiu ja no forma part de la partida. Demana un enlla\xE7 nou.","netz.aus":"Sense connexi\xF3","netz.aus.text":"El servidor del joc no est\xE0 disponible ara mateix. Comprova la connexi\xF3 a Internet i torna-ho a provar.","drin.titel":"Ja hi ets!","drin.text":"Jugues amb {name}. {start}","drin.du":"Comences tu.","drin.freund":"Comen\xE7a el teu amic.","code.ungueltig":"Codi no v\xE0lid","code.ungueltig.text":"Un codi t\xE9 6 car\xE0cters, per exemple K7M2QX. Tamb\xE9 pots enganxar l\u2019enlla\xE7 sencer."}},ep={de:{K:"K",Q:"D",R:"T",B:"L",N:"S"},en:{K:"K",Q:"Q",R:"R",B:"B",N:"N"},fr:{K:"R",Q:"D",R:"T",B:"F",N:"C"},es:{K:"R",Q:"D",R:"T",B:"A",N:"C"},nl:{K:"K",Q:"D",R:"T",B:"L",N:"P"},it:{K:"R",Q:"D",R:"T",B:"A",N:"C"},pt:{K:"R",Q:"D",R:"T",B:"B",N:"C"},ca:{K:"R",Q:"D",R:"T",B:"A",N:"C"}},lr="de";function lu(i=typeof navigator=="object"?navigator.languages?.length?navigator.languages:[navigator.language]:[]){for(let e of i){let t=String(e||"").slice(0,2).toLowerCase();if(fs.includes(t))return t}return"en"}function tp(i){return lr=fs.includes(i)?i:"de",typeof document=="object"&&(document.documentElement.lang=lr),lr}function Ca(){return lr}function j(i,e={}){return(Qf[lr][i]??Qf.de[i]??i).replace(/\{(\w+)\}/g,(n,s)=>s in e?String(e[s]):`{${s}}`)}function cu(i,e=lr){if(i.startsWith("O-O"))return i;let t=ep[e]??ep.de;return i.replace(/^[KQRBN]/,n=>t[n]).replace(/=([QRBN])/,(n,s)=>`=${t[s]}`)}var cr={get w(){return j("name.w")},get b(){return j("name.b")}},np=new Proxy({},{get:(i,e)=>j(`figur.${String(e)}`)}),Tb=()=>["gegenueber","weitergeben","frei"].map(i=>[i,j(`ansicht.${i}`),j(`ansicht.${i}.text`)]),Ab=()=>["mensch","leicht","mittel","schwer"].map(i=>[i,j(`gegner.${i}`)]),Cb=()=>[0,5,10,15].map(i=>[i,i?j("zeit.min",{n:i}):j("zeit.aus")]),gc={zurueck:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg>',menue:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',welt:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.7 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.7-3.8-9S9.4 5.6 12 3Z"/></svg>',auf:'<svg class="pfeil" viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>'};function ip(i){return`<div class="leiste" id="leiste-${i}">
    <div class="wer"><span class="punkt"></span><div><div class="name">${cr[i]}</div><div class="lage" data-rolle="lage"></div></div></div>
    <div class="beute" data-rolle="beute" aria-label="${j("leiste.beute")}"></div><span class="plus" data-rolle="plus"></span>
    <span class="uhr" data-rolle="uhr" aria-label="${j("leiste.uhr",{name:cr[i]})}" hidden></span>
    <button class="knopf" data-rolle="zurueck" aria-label="${j("leiste.zurueck")}">${gc.zurueck}</button>
    <button class="knopf" data-rolle="menue" aria-label="${j("menue")}">${gc.menue}</button>
  </div>`}var sp=(i,e)=>`<div class="chips" role="group">${e.map(([t,n])=>`<button data-${i}="${t}" aria-pressed="false">${n}</button>`).join("")}</div>`;function rp(i,e){let t=[];i.innerHTML=`${ip("b")}${ip("w")}
  <div id="kino" aria-hidden="true"><div class="balken oben"></div><div class="balken unten"></div><div class="titel"><h1></h1><p></p></div></div>
  <div class="schleier" id="menue"><div class="karte" role="dialog" aria-label="${j("menue")}">
    <div class="kopfzeile"><h2>${j("menue")}</h2>
      <button class="sprachwahl" data-rolle="sprachwahl" aria-expanded="false" aria-controls="sprachen" aria-label="${j("sprache.gruppe")}: ${mc[Ca()]}">${gc.welt}<span>${mc[Ca()]}</span>${gc.auf}</button></div>
    <div class="sprachen" id="sprachen" role="group" aria-label="${j("sprache.gruppe")}" hidden>${fs.map(x=>`<button data-sprache="${x}" lang="${x}" aria-pressed="false">${mc[x]}</button>`).join("")}</div>
    <div class="gruppe">${j("online.gruppe")}</div>
    <div data-nur-lokal>
      <div class="zeile"><button class="taste haupt" data-rolle="online-neu">${j("online.neu")}</button></div>
      <form class="code-zeile" data-rolle="code-form" autocomplete="off">
        <input data-rolle="code-feld" inputmode="text" autocapitalize="characters" spellcheck="false" maxlength="80" placeholder="${j("online.code")}" aria-label="${j("online.code.label")}">
        <button class="taste" type="submit">${j("online.beitreten")}</button>
      </form>
    </div>
    <div data-nur-online hidden>
      <p class="hinweis" data-rolle="online-info"></p>
      <div class="zeile"><button class="taste haupt" data-rolle="einladen">${j("online.einladen")}</button><button class="taste" data-rolle="aufgeben">${j("online.aufgeben")}</button></div>
      <div data-rolle="aufgeben-frage" hidden><p>${j("online.aufgeben.frage")}</p>
        <div class="zeile"><button class="taste gefahr" data-rolle="aufgeben-ja">${j("online.aufgeben.ja")}</button><button class="taste" data-rolle="aufgeben-nein">${j("weiterspielen")}</button></div></div>
      <div class="zeile" style="margin-top:8px"><button class="taste" data-rolle="online-verlassen">${j("online.verlassen")}</button></div>
    </div>
    <div class="gruppe">${j("partie.gruppe")}</div>
    <div class="zeile" data-rolle="neu-zeile"><button class="taste" data-rolle="neu">${j("neu")}</button><button class="taste" data-rolle="zuege">${j("zugliste")}</button></div>
    <div data-rolle="neu-frage" hidden><p>${j("neu.frage")}</p>
      <div class="zeile"><button class="taste gefahr" data-rolle="neu-ja">${j("neu.ja")}</button><button class="taste" data-rolle="neu-nein">${j("abbrechen")}</button></div></div>
    <div data-nur-lokal>
    <div class="gruppe">${j("gegner.gruppe")}</div>
    ${sp("gegner",Ab())}
    <p class="hinweis" data-rolle="gegner-hinweis"></p>
    <div class="gruppe">${j("uhr.gruppe")}</div>
    ${sp("uhr",Cb())}
    </div>
    <div class="gruppe">${j("ansicht.gruppe")}</div>
    <div class="wahl" data-nur-lokal>${Tb().map(([x,_,b])=>`<button data-ansicht="${x}" aria-pressed="false">${_}<small>${b}</small></button>`).join("")}</div>
    <p class="hinweis" data-rolle="ansicht-hinweis" hidden>${j("ansicht.computer")}</p>
    <div class="zeile" style="margin-top:8px"><button class="taste" data-rolle="ansicht-reset">${j("ansicht.reset")}</button></div>
    <div class="gruppe">${j("sonstiges")}</div>
    <div class="zeile"><button class="taste" data-rolle="ton"></button><button class="taste" data-rolle="glanz"></button><button class="taste" data-rolle="spiegel"></button><button class="taste" data-rolle="held"></button><button class="taste" data-rolle="vibration"></button><button class="taste" data-rolle="vollbild">${j("vollbild")}</button></div>
    <div class="zeile" style="margin-top:14px"><button class="taste haupt" data-rolle="schliessen">${j("weiterspielen")}</button></div>
  </div></div>
  <div class="schleier" id="zuege"><div class="karte" role="dialog" aria-label="${j("zugliste")}">
    <h2>${j("zugliste")}</h2><p data-rolle="zuege-leer">${j("zuege.leer")}</p>
    <ol class="zugliste" data-rolle="zuege-liste"></ol>
    <div class="zeile" style="margin-top:14px"><button class="taste haupt" data-rolle="zuege-zu">${j("schliessen")}</button></div>
  </div></div>
  <div class="schleier" id="einladung"><div class="karte" role="dialog" aria-label="${j("einladung.titel")}">
    <h2>${j("einladung.titel")}</h2>
    <p>${j("einladung.text",{b:cr.b})}</p>
    <div class="code-gross" data-rolle="code"></div>
    <div class="link-text" data-rolle="link"></div>
    <div class="zeile"><button class="taste haupt" data-rolle="teilen">${j("einladung.teilen")}</button><button class="taste" data-rolle="kopieren">${j("einladung.kopieren")}</button></div>
    <p class="hinweis" data-rolle="teilen-status" aria-live="polite"></p>
    <div class="zeile" style="margin-top:12px"><button class="taste" data-rolle="einladung-zu">${j("fertig")}</button></div>
  </div></div>
  <div class="schleier" id="meldung"><div class="karte" role="alertdialog" aria-label="${j("hinweis")}">
    <h2></h2><p></p>
    <div class="zeile"><button class="taste haupt" data-rolle="meldung-zu">${j("ok")}</button></div>
  </div></div>
  <div class="schleier" id="umwandlung"><div class="karte" role="dialog" aria-label="${j("umwandlung.titel")}">
    <h2>${j("umwandlung.titel")}</h2><p>${j("umwandlung.frage")}</p><div class="figuren"></div>
  </div></div>
  <div class="schleier" id="ende"><div class="karte" role="dialog" aria-label="${j("ende.aria")}">
    <h2></h2><p></p>
    <div class="zeile"><button class="taste haupt" data-rolle="ende-neu">${j("neu")}</button><button class="taste" data-rolle="ende-zu">${j("ende.ansehen")}</button></div>
  </div></div>`;let n=(x,_=i)=>_.querySelector(x),s={w:n("#leiste-w"),b:n("#leiste-b")},r=n("#menue"),a=n("#zuege"),o=n("#umwandlung"),l=n("#ende"),c=n("#einladung"),h=n("#meldung"),d=null,u=null,f=()=>!d?.online&&(d?.gegner??"mensch")==="mensch",m=x=>{r.classList.toggle("kopfueber",x),r.classList.add("offen"),e.menue?.(!0)};new ResizeObserver(()=>{for(let x of r.querySelectorAll(".chips"))x.classList.remove("doppelt"),x.classList.toggle("doppelt",x.scrollWidth>x.clientWidth+1)}).observe(r);let v=x=>{n("#sprachen",r).hidden=!x,n("[data-rolle=sprachwahl]",r).setAttribute("aria-expanded",String(x))},p=()=>{r.classList.contains("offen")&&(r.classList.remove("offen"),v(!1),n("[data-rolle=neu-frage]",r).hidden=!0,n("[data-rolle=neu-zeile]",r).hidden=!1,n("[data-rolle=aufgeben-frage]",r).hidden=!0,e.menue?.(!1))};function g(){let x=d?.zuege??[];n("[data-rolle=zuege-leer]",a).hidden=x.length>0;let _=n("[data-rolle=zuege-liste]",a);_.innerHTML=x.map(b=>`<li><span class="nr">${b.nr}.</span><span>${b.w}</span><span>${b.b}</span></li>`).join(""),a.classList.toggle("kopfueber",r.classList.contains("kopfueber")),p(),a.classList.add("offen"),_.scrollTop=_.scrollHeight}for(let x of["w","b"])n("[data-rolle=zurueck]",s[x]).addEventListener("click",()=>e.zurueck()),n("[data-rolle=menue]",s[x]).addEventListener("click",()=>{m(x==="b"&&d?.modus==="gegenueber"&&f())});r.addEventListener("click",x=>{if(x.target===r)return p();let _=x.target.closest("button");if(!_)return;let b=_.dataset;if(b.ansicht)return e.ansicht(b.ansicht);if(b.gegner)return e.gegner(b.gegner);if(b.uhr)return e.uhr(Number(b.uhr));if(b.sprache)return b.sprache===Ca()?void 0:e.sprache(b.sprache);switch(b.rolle){case"sprachwahl":v(n("#sprachen",r).hidden);break;case"neu":d?.partieLaeuft?(n("[data-rolle=neu-frage]",r).hidden=!1,n("[data-rolle=neu-zeile]",r).hidden=!0):(p(),e.neu());break;case"neu-ja":p(),e.neu();break;case"neu-nein":n("[data-rolle=neu-frage]",r).hidden=!0,n("[data-rolle=neu-zeile]",r).hidden=!1;break;case"zuege":g();break;case"online-neu":p(),e.onlineErstellen();break;case"einladen":p(),e.einladen();break;case"aufgeben":n("[data-rolle=aufgeben-frage]",r).hidden=!1;break;case"aufgeben-nein":n("[data-rolle=aufgeben-frage]",r).hidden=!0;break;case"aufgeben-ja":p(),e.aufgeben();break;case"online-verlassen":p(),e.onlineVerlassen();break;case"ansicht-reset":e.ansichtZurueck(),p();break;case"ton":e.ton(!d?.ton);break;case"glanz":e.glanz(!d?.glanz);break;case"spiegel":e.spiegel(!d?.spiegel);break;case"held":e.held(!d?.held);break;case"vibration":e.vibration(!d?.vibration);break;case"vollbild":e.vollbild(),p();break;case"schliessen":p();break}}),n("[data-rolle=code-form]",r).addEventListener("submit",x=>{x.preventDefault();let _=n("[data-rolle=code-feld]",r),b=_.value;_.value="",p(),e.onlineBeitreten(b)});let y=x=>{n("[data-rolle=teilen-status]",c).textContent=x},E={geteilt:j("einladung.geteilt"),kopiert:j("einladung.kopiert"),abgebrochen:"",fehlgeschlagen:j("einladung.fehlgeschlagen")};c.addEventListener("click",x=>{let _=x.target.closest("button")?.dataset.rolle;_==="teilen"&&e.teilen().then(b=>y(E[b]??"")),_==="kopieren"&&e.kopieren().then(b=>y(E[b]??"")),(_==="einladung-zu"||x.target===c)&&c.classList.remove("offen")}),h.addEventListener("click",x=>{(x.target===h||x.target.closest("button")?.dataset.rolle==="meldung-zu")&&h.classList.remove("offen")}),a.addEventListener("click",x=>{(x.target===a||x.target.closest("button")?.dataset.rolle==="zuege-zu")&&a.classList.remove("offen")});let M=x=>{o.classList.remove("offen"),u?.(x),u=null};o.addEventListener("click",x=>{let _=x.target.closest("button[data-typ]");(_||x.target===o)&&M(_?_.dataset.typ:null)}),l.addEventListener("click",x=>{let _=x.target.closest("button")?.dataset.rolle;_==="ende-neu"&&(l.classList.remove("offen"),e.neu()),(_==="ende-zu"||x.target===l)&&l.classList.remove("offen")});function A(x,_){let{ende:b,sieger:P,schach:C}=_.status;if(_.zeit)return x===_.zeit?[j("lage.zeit"),"warnung"]:[j("lage.gewonnen"),"sieg"];let D=_.online;if(D?.aufgegeben)return x===D.aufgegeben?[j("lage.aufgegeben"),"warnung"]:[j("lage.gewonnen"),"sieg"];if(D&&!b){if(x===D.farbe)return _.amZug!==x?[D.wartet?j("lage.du.sendet"):j("lage.du"),""]:C?[j("lage.du.schach"),"warnung"]:[j("lage.du.amzug"),""];if(D.netzFehler)return[j("lage.netz"),"warnung"];if(!D.gegnerBeigetreten)return[j("lage.wartet"),""];let W=D.gegnerDa?j("lage.online"):j("lage.offline");return _.amZug!==x?[j("lage.freund",{da:W}),""]:[C?j("lage.freund.schach",{da:W}):j("lage.freund.amzug",{da:W}),C?"warnung":""]}if(b==="matt")return x===P?[j("lage.matt.sieg"),"sieg"]:[j("lage.matt"),"warnung"];if(b==="patt")return[j("lage.patt"),""];if(b)return[j("lage.remis"),""];let I=_.gegner!=="mensch"&&x==="b";return _.amZug!==x?[I?j("lage.computer",{stufe:j(`stufe.${_.gegner}`)}):"",""]:I?C?[j("lage.denkt.schach"),"warnung"]:[j("lage.denkt"),""]:C?[j("lage.schach"),"warnung"]:[j("lage.amzug"),""]}return{aktualisiere(x){d=x;let _=!!(x.status.ende||x.zeit||x.online?.aufgegeben);for(let C of["w","b"]){let D=s[C],I=C==="w"?"b":"w";D.classList.toggle("am-zug",!_&&x.amZug===C);let[W,L]=A(C,x),X=n("[data-rolle=lage]",D);X.textContent=W,X.className=`lage ${L}`,n("[data-rolle=beute]",D).innerHTML=x.geschlagen[C].map(q=>`<img src="${x.bilder?.[I]?.[q]??""}" alt="${np[q]}">`).join("");let Y=C==="w"?x.vorteil:-x.vorteil;n("[data-rolle=plus]",D).textContent=Y>0?`+${Y}`:"",n("[data-rolle=zurueck]",D).disabled=!x.kannZurueck}s.b.classList.toggle("kopfueber",x.modus==="gegenueber"&&f()),i.classList.toggle("getauscht",x.online?.farbe==="b");for(let C of r.querySelectorAll("[data-nur-lokal]"))C.hidden=!!x.online;for(let C of r.querySelectorAll("[data-nur-online]"))C.hidden=!x.online;x.online?(n("[data-rolle=online-info]",r).textContent=j("online.info",{code:x.online.code,name:cr[x.online.farbe]}),n("[data-rolle=neu]",r).textContent=j("neu.runde")):n("[data-rolle=neu]",r).textContent=j("neu");let b=(C,D)=>{for(let I of r.querySelectorAll(`[data-${C}]`))I.setAttribute("aria-pressed",String(I.dataset[C]===String(D)))};b("ansicht",x.modus),b("gegner",x.gegner),b("uhr",x.uhr),b("sprache",Ca()),n("[data-rolle=gegner-hinweis]",r).textContent=f()?j("hinweis.zwei"):j("hinweis.computer",{w:cr.w,b:cr.b}),n("[data-rolle=ansicht-hinweis]",r).hidden=f()||x.modus==="frei",n("[data-rolle=ton]",r).textContent=x.ton?j("ton.an"):j("ton.aus"),n("[data-rolle=glanz]",r).textContent=x.glanz?j("glanz.an"):j("glanz.aus"),n("[data-rolle=spiegel]",r).textContent=x.spiegel?j("spiegel.an"):j("spiegel.aus"),n("[data-rolle=held]",r).textContent=x.held?j("held.an"):j("held.aus");let P=n("[data-rolle=vibration]",r);P.hidden=x.vibration===null,P.textContent=x.vibration?j("vibration.an"):j("vibration.aus"),_||l.classList.remove("offen")},zeigeUhr(x){for(let _ of["w","b"]){let b=n("[data-rolle=uhr]",s[_]);if(b.hidden=!x,!x)continue;let P=Jf(x[_]);b.textContent!==P&&(b.textContent=P),b.classList.toggle("laeuft",x.laeuft===_),b.classList.toggle("knapp",x[_]<3e4)}},frageUmwandlung(x,_){return u?.(null),n(".figuren",o).innerHTML=["q","r","b","n"].map(b=>`<button data-typ="${b}"><img src="${d?.bilder?.[x]?.[b]??""}" alt="">${np[b]}</button>`).join(""),o.classList.toggle("kopfueber",_),o.classList.add("offen"),new Promise(b=>{u=b})},brichUmwandlungAb(){u&&M(null)},zeigeEinladung({link:x}){let _=x.slice(x.lastIndexOf("#")+1);n("[data-rolle=code]",c).textContent=_,n("[data-rolle=link]",c).textContent=x,y(""),c.classList.add("offen")},meldung(x,_){n("h2",h).textContent=x,n("p",h).textContent=_,h.classList.add("offen")},kino(x,_=0){let b=n("#kino");for(let P of t.splice(0))clearTimeout(P);if(!x){b.classList.remove("an","titel-an");return}n("h1",b).textContent=x.titel,n("p",b).textContent=x.text??"",b.classList.toggle("klein",!!x.klein),b.classList.toggle("kopfueber",!!x.kopfueber),b.classList.add("an"),t.push(setTimeout(()=>b.classList.add("titel-an"),450),setTimeout(()=>b.classList.remove("titel-an"),Math.max(900,_-1e3)),setTimeout(()=>b.classList.remove("an"),Math.max(1200,_-350)))},vorspann(x,_){let b=n("#kino");for(let P of t.splice(0))clearTimeout(P);b.classList.remove("titel-an"),b.classList.add("an");for(let P of x)t.push(setTimeout(()=>{n("h1",b).textContent=P.titel??"",n("p",b).textContent=P.text??"",b.classList.add("titel-an")},P.ab),setTimeout(()=>b.classList.remove("titel-an"),P.bis));t.push(setTimeout(()=>b.classList.remove("an"),Math.max(1200,_-350)))},zeigeEnde(x,_,b){n("h2",l).textContent=x,n("p",l).textContent=_,l.classList.toggle("kopfueber",b),l.classList.add("offen")},raender(){return{oben:s.b.offsetHeight,unten:s.w.offsetHeight}},get menueOffen(){return r.classList.contains("offen")},get dialogOffen(){return[r,a,o,l,c,h].some(x=>x.classList.contains("offen"))}}}var _c=null,vc=null,Ra=null;function du(){try{return _c??=new(window.AudioContext||window.webkitAudioContext),_c.state==="suspended"&&_c.resume(),_c}catch{return null}}function Rb(i){if(Ra)return Ra;Ra=i.createBuffer(1,i.sampleRate,i.sampleRate);let e=Ra.getChannelData(0),t=7;for(let n=0;n<e.length;n++)e[n]=(t=t*16807%2147483647)/2147483647*2-1;return Ra}function Pb(i){if(vc)return vc;let e=i.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=5,e.release.value=.18,e.connect(i.destination);let t=i.createGain();t.connect(e);let n=i.createConvolver(),s=Math.floor(i.sampleRate*1.5),r=i.createBuffer(2,s,i.sampleRate);for(let o=0;o<2;o++){let l=r.getChannelData(o),c=11+o*97,h=0;for(let d=0;d<s;d++){let u=(c=c*16807%2147483647)/2147483647*2-1,f=d/s;h+=(u-h)*(.55-.42*f),l[d]=h*(1-f)**3.2}}n.buffer=r;let a=i.createGain();return a.gain.value=.5,n.connect(a).connect(e),vc={trocken:t,hall:n},vc}var Pa=class{constructor(e,t=.02,n=.35){this.c=e,this.t0=e.currentTime+t,this.bus=e.createGain();let{trocken:s,hall:r}=Pb(e);this.bus.connect(s),this.senden=e.createGain(),this.senden.gain.value=n,this.bus.connect(this.senden).connect(r)}#e(e,t,n,s){let r=this.c.createGain(),a=this.t0+Math.max(0,e);return r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),a+Math.max(.002,s*t)),r.gain.exponentialRampToValueAtTime(1e-4,a+t),r.connect(this.bus),[r,a]}rausch(e,t,n,s,r,{q:a=1,an:o=.5,beben:l=0,art:c="bandpass"}={}){let{c:h}=this,[d,u]=this.#e(e,t,r,o),f=h.createBufferSource();f.buffer=Rb(h),f.loop=!0;let m=h.createBiquadFilter();m.type=c,m.Q.value=a,m.frequency.setValueAtTime(n,u),m.frequency.exponentialRampToValueAtTime(s,u+t);let v=m;l&&(v=this.#n(m,l,u,t)),f.connect(m),v.connect(d),f.start(u,e*7.3%.9),f.stop(u+t+.05)}#n(e,t,n,s){let r=this.c.createGain();r.gain.value=.55;let a=this.c.createOscillator(),o=this.c.createGain();return a.frequency.value=t,o.gain.value=.45,a.connect(o).connect(r.gain),a.start(n),a.stop(n+s+.05),e.connect(r),r}klang(e,t,n,s,r,a,{an:o=.02,tief:l=0,beben:c=0}={}){let{c:h}=this,[d,u]=this.#e(e,t,a,o),f=h.createOscillator();f.type=n,f.frequency.setValueAtTime(s,u),r!==s&&f.frequency.exponentialRampToValueAtTime(r,u+t);let m=f;if(l){let v=h.createBiquadFilter();v.type="lowpass",v.frequency.value=l,m=f.connect(v)}c&&(m=this.#n(m,c,u,t)),m.connect(d),f.start(u),f.stop(u+t+.05)}wumms(e,t=.5,n=120,s=28,r=.7){this.klang(e,r,"sine",n,s,t,{an:.004}),this.rausch(e,Math.min(.3,r*.4),1500,180,t*.55,{an:.01,q:.5,art:"lowpass"})}metall(e,t,n,s){for(let[r,a,o]of[[1,1,1],[1.51,.7,.8],[2.34,.6,.62],[3.17,.42,.45],[4.6,.3,.3],[6.1,.2,.2]])this.klang(e,t*o,"sine",n*r,n*r*.997,s*a*.4,{an:.004})}glocke(e,t,n=.1,s=.9){this.klang(e,s,"sine",t,t,n,{an:.005}),this.klang(e,s*.5,"sine",t*2.76,t*2.76,n*.35,{an:.005})}splitter(e,t=.07,n=12,s=.4){let r=3+n,a=()=>(r=r*16807%2147483647)/2147483647;this.rausch(e,.12,4200,1800,t*1.6,{an:.02,q:.7});for(let o=0;o<n;o++){let l=1800+a()*4200;this.klang(e+a()**1.6*s,.05+a()*.09,"triangle",l,l*.82,t*(.3+a()*.7),{an:.01})}}akkord(e,t,n,s,r=0){t.forEach((a,o)=>{this.klang(e+o*r,n,"sawtooth",a,a,s,{an:.12,tief:1500}),this.klang(e+o*r,n,"sawtooth",a*1.004,a*1.004,s*.7,{an:.12,tief:1100})})}stopp(){try{this.bus.gain.setTargetAtTime(0,this.c.currentTime,.05),setTimeout(()=>{this.bus.disconnect(),this.senden.disconnect()},500)}catch{}}};function Wi(i,e,t=0,n=1){let s=(a,o,l)=>i.rausch(t+a,.035,o,o*.6,l*n,{an:.03,q:1.4}),r=(a,o,l,c)=>i.klang(t+a,l,"sine",o,o*.5,c*n,{an:.01});switch(e){case"n":s(0,1300,.34),r(0,230,.07,.24),s(.085,1050,.4),r(.085,180,.1,.3);break;case"b":s(0,2300,.26),r(0,200,.09,.24),i.glocke(t+.01,1175,.03*n,.6);break;case"r":s(0,900,.42),r(0,120,.2,.5),i.rausch(t,.22,260,90,.3*n,{an:.03,q:.8});break;case"q":s(0,2e3,.3),r(0,170,.12,.32),i.glocke(t+.01,1568,.026*n,.7),i.glocke(t+.06,2093,.02*n,.7);break;case"k":s(0,1100,.38),r(0,105,.22,.5),i.metall(t+.01,.5,620,.03*n);break;default:s(0,1700,.3),r(0,240,.07,.24)}}var Ib={p(i,e){for(let t=0;t<5;t++)Wi(i,"p",e.anlauf+t*.1,.55);i.rausch(e.zeitlupe,e.sturz-e.zeitlupe,900,260,.1,{an:.7}),i.rausch(e.sturz,.18,500,4200,.3,{an:.8}),i.wumms(e.einschlag,.55,210,48,.32),i.rausch(e.einschlag,.07,2600,900,.5,{an:.02,q:.6}),i.klang(e.einschlag+.04,e.flug*.9,"sine",420,1900,.06,{an:.2})},r(i,e){i.rausch(0,e.zeitlupe+.1,70,170,.5,{an:.6,q:1.2,beben:17}),i.klang(e.zeitlupe-.1,e.sturz-e.zeitlupe+.15,"sine",48,40,.3,{an:.4}),i.klang(e.sturz-.1,e.einschlag-e.sturz+.1,"sine",1500,320,.09,{an:.7}),i.rausch(e.sturz,e.einschlag-e.sturz,500,3e3,.25,{an:.9}),i.wumms(e.einschlag,.95,95,21,1.4),i.rausch(e.einschlag,.7,900,130,.6,{an:.01,q:.4,art:"lowpass"});for(let t=0;t<11;t++)i.rausch(e.einschlag+.16+t*.075+t%3*.02,.06,1500-t*70,500,.2*(1-t/13),{an:.03,q:2})},n(i,e){[0,.09,.2].forEach((t,n)=>Wi(i,"n",Math.max(0,e.anlauf-.32)+t,.5+n*.12)),i.rausch(e.anlauf,e.zeitlupe-e.anlauf+.1,300,2100,.2,{an:.6}),i.metall(e.zeitlupe,1,1480,.07),i.rausch(e.sturz-.05,e.einschlag-e.sturz+.08,700,4400,.26,{an:.85}),i.metall(e.einschlag,.7,520,.26),i.wumms(e.einschlag,.65,130,34,.7),Wi(i,"n",e.einschlag+.1,.9)},b(i,e){for(let[t,n]of[[220,.05],[329.6,.045],[440,.04],[554.4,.03],[221.5,.04],[441.8,.03]])i.klang(0,e.einschlag+.5,"triangle",t,t,n,{an:.75,tief:1800,beben:5.2});i.rausch(e.anlauf*.5,e.einschlag-e.anlauf*.5,500,5200,.14,{an:.92,q:6}),i.klang(e.anlauf,e.einschlag-e.anlauf,"sine",300,1760,.05,{an:.9}),i.wumms(e.einschlag,.4,160,50,.6),i.klang(e.einschlag,.62,"sawtooth",110,104,.17,{an:.05,tief:2600,beben:26}),i.klang(e.einschlag,.62,"sawtooth",221,208,.1,{an:.05,tief:3600,beben:31}),i.rausch(e.einschlag,.65,5200,3200,.14,{an:.05,q:.8}),[880,988,1109,1319,1480,1760,1976,2217,2637].forEach((t,n)=>i.glocke(e.einschlag+.35+n*.075,t,.055,.9)),i.rausch(e.einschlag+.6,.5,700,2400,.1,{an:.5})},q(i,e){[523,587,659,784,880,1047,1175,1319,1568,1760].forEach((t,n)=>i.glocke(.05+n*((e.zeitlupe-.05)/10),t,.05,.8)),i.rausch(e.anlauf,e.einschlag-e.anlauf,500,1900,.2,{an:.8,beben:8,q:1.6}),i.wumms(e.einschlag,.5,170,44,.55),i.rausch(e.einschlag,e.flug+.1,450,3400,.26,{an:.6,beben:11,q:1.8}),[1760,1568,1319,1175,1047,1319,1568,1760,2093,2637].forEach((t,n)=>i.glocke(e.einschlag+.08+n*(e.flug/11),t,.045,.7)),i.wumms(e.einschlag+e.flug,.35,220,60,.4)},k(i,e){i.metall(.12,1.3,1180,.13),i.rausch(.1,.5,2400,6400,.08,{an:.4,q:3});for(let t of[65.4,98,130.8])i.klang(.25,e.sturz-.2,"sawtooth",t,t,.12,{an:.85,tief:620});i.rausch(e.sturz,e.einschlag-e.sturz+.02,700,6e3,.42,{an:.9}),i.metall(e.einschlag,.9,760,.24),i.rausch(e.einschlag,.16,7600,3e3,.4,{an:.02,q:.7}),i.wumms(e.einschlag,.8,115,26,.95),Wi(i,"r",e.einschlag+e.flug*.55,.5),Wi(i,"r",e.einschlag+e.flug*.72,.45)}};function Lb(i,{typ:e,zeiten:t}){let n=Object.fromEntries(Object.entries(t).map(([a,o])=>[a,o/1e3])),s=new Pa(i,.03,.45);Ib[e]?.(s,n),e!=="b"&&s.splitter(n.einschlag+(e==="r"?.05:n.flug),.075,14);let r={p:[523.3,784],n:[392,523.3,784],b:[440,554.4,659.3],r:[261.6,392,523.3],q:[523.3,659.3,784,1046.5],k:[261.6,392,523.3,659.3]}[e];return s.akkord(n.jubel,r,.7,.05,.06),s}function Db(i,e,t){let n=e/1e3,s=new Pa(i,.05,.5);for(let[r,a]of[[55,.09],[55.2,.09],[82.4,.07],[110.2,.06],[164.6,.045]])s.klang(0,n,"sawtooth",r,r,a,{an:.55,tief:700});s.klang(n*.3,n*.65,"sawtooth",220,220,.03,{an:.7,tief:1600});for(let[r,a]of[[.35,.9],[.8,1.4]])s.rausch(n*r-a/2,a,300,2600,.2,{an:.5,q:1.2});for(let{ms:r,schwer:a}of t){let o=r/1e3;a?s.wumms(o,.42,130,40,.34):Wi(s,"p",o,.45)}return s.akkord(n*.42,[261.6,329.6,392,523.3],2.6,.045,.07),s.wumms(n*.42,.45,90,30,1),s}var hu=null,uu=null;function xc(i,e=.18){let t=du();if(t)try{i(new Pa(t,.005,e))}catch{}}function ap(i){let e=du();if(!e||e.state!=="running")return null;try{return i(e)}catch{return null}}var jt={an:!0,wecken(){this.an&&du()},zug(i="p"){this.an&&xc(e=>Wi(e,i))},schlag(i="p"){this.an&&xc(e=>{e.wumms(0,.4,170,50,.3),Wi(e,i,.05),e.splitter(.04,.05,9,.25)},.3)},schach(){this.an&&xc(i=>{i.wumms(0,.3,110,45,.5),i.metall(0,.8,660,.09),i.klang(.02,.5,"sawtooth",311,311,.05,{tief:1300}),i.klang(.16,.6,"sawtooth",294,294,.05,{tief:1300})},.5)},intro(i,e=[]){this.an&&(this.introStopp(),hu=ap(t=>Db(t,i,e)))},introStopp(){hu?.stopp(),hu=null},held(i){this.an&&(this.heldStopp(),uu=ap(e=>Lb(e,i)))},heldStopp(){uu?.stopp(),uu=null},ende(){this.an&&xc(i=>{i.wumms(0,.5,100,34,.9),i.akkord(.02,[261.6,392,523.3],.5,.06),i.akkord(.42,[349.2,440,698.5],.5,.06),i.akkord(.84,[392,523.3,659.3,784],1.7,.06),i.metall(.84,1.8,900,.05)},.55)}};var fu=typeof navigator<"u"&&typeof navigator.vibrate=="function",Nb={p:[["anlauf",0,[8,90,8,90,8]],["einschlag",0,[45]]],r:[["anlauf",0,[14,40,14,40,18,40,22]],["einschlag",0,[160,40,70,40,30]]],n:[["anlauf",-260,[14,70,14,90,20]],["einschlag",0,[80,60,25]]],b:[["einschlag",0,[12,18,12,18,14,18,16,18,18,18,20,18,22]]],q:[["anlauf",0,[8,110,8,110,8,110,8]],["einschlag",0,[55,60,14,60,14,60,14]]],k:[["anlauf",0,[20]],["einschlag",0,[120,50,40]]]},op=[];function ps(i){try{navigator.vibrate(i)}catch{}}var Cn={an:!0,moeglich:fu,get aktiv(){return this.an&&fu},tipp(){this.aktiv&&ps(9)},zug(i){this.aktiv&&ps(i==="n"?[12,60,14]:{p:12,b:14,r:26,q:20,k:24}[i]??12)},schlag(){this.aktiv&&ps([40,30,15])},schach(){this.aktiv&&ps([35,60,35])},ende(){this.aktiv&&ps([60,80,60,80,160])},held({typ:i,zeiten:e}){this.aktiv&&(this.stopp(),op=Nb[i].map(([t,n,s])=>setTimeout(()=>ps(s),Math.max(0,e[t]+n))))},stopp(){for(let i of op.splice(0))clearTimeout(i);fu&&ps(0)}};var Sc={leicht:{tiefe:1,ruhe:0,streuung:90},mittel:{tiefe:2,ruhe:2,streuung:0,eroeffnung:12},schwer:{tiefe:4,ruhe:3,streuung:0,eroeffnung:8,zeit:1200}},bc={p:100,n:320,b:330,r:500,q:900,k:0},hp=1e5,lp=i=>"abcdefgh"[i&7]+(8-(i>>4));function Ub(i){let e=i._board,t=0;for(let n=0;n<120;n++){if(n&136){n+=7;continue}let s=e[n];if(!s)continue;let r=n&7,a=n>>4,o=Math.abs(r-3.5)+Math.abs(a-3.5),l=bc[s.type];if(s.type==="p"){let c=s.color==="w"?6-a:a-1;l+=c*7+(r>1&&r<6?c*3:0)}else s.type==="n"||s.type==="b"?l+=(5-o)*7:s.type==="q"?l+=(5-o)*2:s.type==="k"&&(l+=(o-4)*5);t+=s.color==="w"?l:-l}return t}var cp=i=>(i.captured?10*bc[i.captured]-bc[i.piece]+1e3:0)+(i.promotion?bc[i.promotion]:0),pu=i=>i.sort((e,t)=>cp(t)-cp(e)),yc=class extends Error{};function up(i){if((++i.knoten&255)===0&&i.jetzt()>=i.ende)throw new yc}function dp(i,e,t,n,s){up(s);let r=Ub(i)*(i._turn==="w"?1:-1);if(n===0||r>=t)return r;r>e&&(e=r);for(let a of pu(i._moves({legal:!0}).filter(o=>o.captured))){i._makeMove(a);let o=-dp(i,-t,-e,n-1,s);if(i._undoMove(),o>=t)return o;o>e&&(e=o)}return e}function fp(i,e,t,n,s,r,a){up(a);let o=i._moves({legal:!0});if(o.length===0)return i.isCheck()?-hp+s:0;if(e===0)return dp(i,t,n,r,a);for(let l of pu(o)){i._makeMove(l);let c=-fp(i,e-1,-n,-t,s+1,r,a);if(i._undoMove(),c>=n)return c;c>t&&(t=c)}return t}function kb(i,e,t,n,s,r){let a=new Pn(i),o=[],l=-1/0;for(let c of e){a._makeMove(c);let h=-fp(a,t-1,-1/0,-(l-n-1),1,s,r);a._undoMove(),o.push({m:c,wert:h}),h>l&&(l=h)}return o.sort((c,h)=>h.wert-c.wert)}function pp(i,e=Sc.mittel,t=Math.random,n=Date.now){let s=pu(new Pn(i)._moves({legal:!0}));if(s.length===0)return null;let r=Number(i.split(" ")[5])||1,a=(e.streuung??0)+(r<=6?e.eroeffnung??0:0),o=e.zeit==null?1/0:n()+e.zeit,l=null;for(let u=1;u<=e.tiefe;u++){let f={knoten:0,jetzt:n,ende:u===1?1/0:o};try{l=kb(i,s,u,a,e.ruhe,f)}catch(m){if(!(m instanceof yc))throw m;break}if(s=l.map(m=>m.m),l[0].wert>hp-1e3||n()>=o)break}let c=l.filter(u=>u.wert>=l[0].wert-a),h=c[Math.min(c.length-1,Math.floor(t()*c.length))].m,d={von:lp(h.from),nach:lp(h.to)};return h.promotion&&(d.umwandlung=h.promotion),d}var Mc=class{#e;#n=null;#t=!1;#s=0;#r=null;constructor(e="ki-worker.js"){this.#e=e}get mitWorker(){return!this.#t}denke(e,t){return this.abbrechen(),new Promise(n=>{if(this.#r={nr:++this.#s,fen:e,stufe:t,fertig:n},this.#t)return this.#l();try{this.#n??=this.#i(),this.#n.postMessage({nr:this.#r.nr,fen:e,stufe:t})}catch{this.#t=!0,this.#l()}})}abbrechen(){this.#r&&(this.#b(this.#r.nr,null),this.#n?.terminate(),this.#n=null)}#b(e,t){if(this.#r?.nr!==e)return;let{fertig:n}=this.#r;this.#r=null,n(t)}#i(){let e=new Worker(this.#e);return e.onmessage=t=>this.#b(t.data?.nr,t.data?.zug??null),e.onerror=t=>{t.preventDefault?.(),this.#t=!0,e.terminate(),this.#n===e&&(this.#n=null),this.#r&&this.#l()},e}#l(){let{nr:e,fen:t,stufe:n}=this.#r;setTimeout(()=>{if(this.#r?.nr!==e)return;let s=null;try{s=pp(t,Sc[n]??Sc.mittel)}catch{}this.#b(e,s)},30)}};function mp(i,e){let t=[];for(let n=0;n<i.length;n+=2)t.push({nr:n/2+1,w:cu(i[n],e),b:i[n+1]?cu(i[n+1],e):""});return t}var mu=class{constructor(){}static detectEnvironment(){var e;if(typeof WebSocket<"u")return{type:"native",wsConstructor:WebSocket};let t=globalThis;if(typeof globalThis<"u"&&typeof t.WebSocket<"u")return{type:"native",wsConstructor:t.WebSocket};let n=typeof global<"u"?global:void 0;if(n&&typeof n.WebSocket<"u")return{type:"native",wsConstructor:n.WebSocket};if(typeof globalThis<"u"&&typeof t.WebSocketPair<"u"&&typeof globalThis.WebSocket>"u")return{type:"cloudflare",error:"Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",workaround:"Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."};if(typeof globalThis<"u"&&t.EdgeRuntime||typeof navigator<"u"&&(!((e=navigator.userAgent)===null||e===void 0)&&e.includes("Vercel-Edge")))return{type:"unsupported",error:"Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",workaround:"Use serverless functions or a different deployment target for WebSocket functionality."};let s=globalThis.process;if(s){let r=s.versions;if(r&&r.node)return{type:"unsupported",error:"Node.js detected but native WebSocket not found.",workaround:"Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option."}}return{type:"unsupported",error:"Unknown JavaScript runtime without WebSocket support.",workaround:"Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."}}static getWebSocketConstructor(){let e=this.detectEnvironment();if(e.wsConstructor)return e.wsConstructor;let t=e.error||"WebSocket not supported in this environment.";throw e.workaround&&(t+=`

Suggested solution: ${e.workaround}`),new Error(t)}static isWebSocketSupported(){try{return this.detectEnvironment().type==="native"}catch{return!1}}},gu=mu;var gp="2.120.0";var _p=`realtime-js/${gp}`,wc="1.0.0",_u="2.0.0",vp=_u;var xp=1e4,bp=15e3,yp=1e4;var Sp=100;var Jn={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},Ec={close:"phx_close",error:"phx_error",join:"phx_join",reply:"phx_reply",leave:"phx_leave",access_token:"access_token"};var Ia={connecting:"connecting",open:"open",closing:"closing",closed:"closed"};var Tc=class i{constructor(e){this.HEADER_LENGTH=1,this.USER_BROADCAST_PUSH_META_LENGTH=6,this.KINDS={userBroadcastPush:3,userBroadcast:4},this.BINARY_ENCODING=0,this.JSON_ENCODING=1,this.BROADCAST_EVENT="broadcast",this.allowedMetadataKeys=i.DEFAULT_METADATA_KEYS,this.allowedMetadataKeys=e??i.DEFAULT_METADATA_KEYS}encode(e,t){if(e.event===this.BROADCAST_EVENT&&!(e.payload instanceof ArrayBuffer)&&typeof e.payload.event=="string")return t(this._binaryEncodeUserBroadcastPush(e));let n=[e.join_ref,e.ref,e.topic,e.event,e.payload];return t(JSON.stringify(n))}_binaryEncodeUserBroadcastPush(e){var t;return this._isArrayBuffer((t=e.payload)===null||t===void 0?void 0:t.payload)?this._encodeBinaryUserBroadcastPush(e):this._encodeJsonUserBroadcastPush(e)}_encodeBinaryUserBroadcastPush(e){var t,n;let s=(n=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&n!==void 0?n:new ArrayBuffer(0);return this._encodeUserBroadcastPush(e,this.BINARY_ENCODING,s)}_encodeJsonUserBroadcastPush(e){var t,n;let s=(n=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&n!==void 0?n:{},a=new TextEncoder().encode(JSON.stringify(s)).buffer;return this._encodeUserBroadcastPush(e,this.JSON_ENCODING,a)}_encodeUserBroadcastPush(e,t,n){var s,r;let a=new TextEncoder,o=a.encode(e.topic),l=a.encode((s=e.ref)!==null&&s!==void 0?s:""),c=a.encode((r=e.join_ref)!==null&&r!==void 0?r:""),h=a.encode(e.payload.event),d=this.allowedMetadataKeys?this._pick(e.payload,this.allowedMetadataKeys):{},u=a.encode(Object.keys(d).length===0?"":JSON.stringify(d));if(c.length>255)throw new Error(`joinRef length ${c.length} exceeds maximum of 255`);if(l.length>255)throw new Error(`ref length ${l.length} exceeds maximum of 255`);if(o.length>255)throw new Error(`topic length ${o.length} exceeds maximum of 255`);if(h.length>255)throw new Error(`userEvent length ${h.length} exceeds maximum of 255`);if(u.length>255)throw new Error(`metadata length ${u.length} exceeds maximum of 255`);let f=this.USER_BROADCAST_PUSH_META_LENGTH+c.length+l.length+o.length+h.length+u.length,m=new ArrayBuffer(this.HEADER_LENGTH+f),v=new DataView(m),p=new Uint8Array(m),g=0;v.setUint8(g++,this.KINDS.userBroadcastPush),v.setUint8(g++,c.length),v.setUint8(g++,l.length),v.setUint8(g++,o.length),v.setUint8(g++,h.length),v.setUint8(g++,u.length),v.setUint8(g++,t),p.set(c,g),g+=c.length,p.set(l,g),g+=l.length,p.set(o,g),g+=o.length,p.set(h,g),g+=h.length,p.set(u,g),g+=u.length;var y=new Uint8Array(m.byteLength+n.byteLength);return y.set(new Uint8Array(m),0),y.set(new Uint8Array(n),m.byteLength),y.buffer}decode(e,t){if(this._isArrayBuffer(e)){let n=this._binaryDecode(e);return t(n)}if(typeof e=="string"){let n=JSON.parse(e),[s,r,a,o,l]=n;return t({join_ref:s,ref:r,topic:a,event:o,payload:l})}return t({})}_binaryDecode(e){let t=new DataView(e),n=t.getUint8(0),s=new TextDecoder;if(n===this.KINDS.userBroadcast)return this._decodeUserBroadcast(e,t,s)}_decodeUserBroadcast(e,t,n){let s=t.getUint8(1),r=t.getUint8(2),a=t.getUint8(3),o=t.getUint8(4),l=this.HEADER_LENGTH+4,c=n.decode(e.slice(l,l+s));l=l+s;let h=n.decode(e.slice(l,l+r));l=l+r;let d=n.decode(e.slice(l,l+a));l=l+a;let u=e.slice(l,e.byteLength),f=o===this.JSON_ENCODING?JSON.parse(n.decode(u)):u,m={type:this.BROADCAST_EVENT,event:h,payload:f};return a>0&&(m.meta=JSON.parse(d)),{join_ref:null,ref:null,topic:c,event:this.BROADCAST_EVENT,payload:m}}_isArrayBuffer(e){var t;return e instanceof ArrayBuffer||((t=e?.constructor)===null||t===void 0?void 0:t.name)==="ArrayBuffer"}_pick(e,t){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).filter(([n])=>t.includes(n)))}};Tc.DEFAULT_METADATA_KEYS=["persist"];var Mp=Tc;var bt;(function(i){i.abstime="abstime",i.bool="bool",i.date="date",i.daterange="daterange",i.float4="float4",i.float8="float8",i.int2="int2",i.int4="int4",i.int4range="int4range",i.int8="int8",i.int8range="int8range",i.json="json",i.jsonb="jsonb",i.money="money",i.numeric="numeric",i.oid="oid",i.reltime="reltime",i.text="text",i.time="time",i.timestamp="timestamp",i.timestamptz="timestamptz",i.timetz="timetz",i.tsrange="tsrange",i.tstzrange="tstzrange"})(bt||(bt={}));var xu=(i,e,t={})=>{var n;let s=(n=t.skipTypes)!==null&&n!==void 0?n:[];return e?Object.keys(e).reduce((r,a)=>(r[a]=Fb(a,i,e,s),r),{}):{}},Fb=(i,e,t,n)=>{let s=e.find(o=>o.name===i),r=s?.type,a=t[i];return r&&!n.includes(r)?wp(r,a):vu(a)},wp=(i,e)=>{if(i.charAt(0)==="_"){let t=i.slice(1,i.length);return Vb(e,t)}switch(i){case bt.bool:return Ob(e);case bt.float4:case bt.float8:case bt.int2:case bt.int4:case bt.int8:case bt.numeric:case bt.oid:return Bb(e);case bt.json:case bt.jsonb:return zb(e);case bt.timestamp:return Gb(e);case bt.abstime:case bt.date:case bt.daterange:case bt.int4range:case bt.int8range:case bt.money:case bt.reltime:case bt.text:case bt.time:case bt.timestamptz:case bt.timetz:case bt.tsrange:case bt.tstzrange:return vu(e);default:return vu(e)}},vu=i=>i,Ob=i=>{switch(i){case"t":return!0;case"f":return!1;default:return i}},Bb=i=>{if(typeof i=="string"){let e=parseFloat(i);if(!Number.isNaN(e))return e}return i},zb=i=>{if(typeof i=="string")try{return JSON.parse(i)}catch{return i}return i},Vb=(i,e)=>{if(typeof i!="string")return i;let t=i.length-1,n=i[t];if(i[0]==="{"&&n==="}"){let r,a=i.slice(1,t);try{r=JSON.parse("["+a+"]")}catch{r=a?a.split(","):[]}return r.map(o=>wp(e,o))}return i},Gb=i=>typeof i=="string"?i.replace(" ","T"):i,Ac=i=>{let e=new URL(i);return e.protocol=e.protocol.replace(/^ws/i,"http"),e.pathname=e.pathname.replace(/\/+$/,"").replace(/\/socket\/websocket$/i,"").replace(/\/socket$/i,"").replace(/\/websocket$/i,""),e.pathname===""||e.pathname==="/"?e.pathname="/api/broadcast":e.pathname=e.pathname+"/api/broadcast",e.href};var dr=i=>typeof i=="function"?i:function(){return i},Wb=typeof self<"u"?self:null,ur=typeof window<"u"?window:null,Kn=Wb||ur||globalThis,Xb="2.0.0",qb=1e4,$b=1e3,jb=100,Qn={connecting:0,open:1,closing:2,closed:3},mn={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},bi={close:"phx_close",error:"phx_error",join:"phx_join",reply:"phx_reply",leave:"phx_leave"},bu={longpoll:"longpoll",websocket:"websocket"},Yb={complete:4},yu="base64url.bearer.phx.",Cc=class{constructor(i,e,t,n){this.channel=i,this.event=e,this.payload=t||function(){return{}},this.receivedResp=null,this.timeout=n,this.timeoutTimer=null,this.recHooks=[],this.sent=!1,this.ref=void 0}resend(i){this.timeout=i,this.reset(),this.send()}send(){this.hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload(),ref:this.ref,join_ref:this.channel.joinRef()}))}receive(i,e){return this.hasReceived(i)&&e(this.receivedResp.response),this.recHooks.push({status:i,callback:e}),this}reset(){this.cancelRefEvent(),this.ref=null,this.refEvent=null,this.receivedResp=null,this.sent=!1}destroy(){this.cancelRefEvent(),this.cancelTimeout()}matchReceive({status:i,response:e,_ref:t}){this.recHooks.filter(n=>n.status===i).forEach(n=>n.callback(e))}cancelRefEvent(){this.refEvent&&this.channel.off(this.refEvent)}cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=null}startTimeout(){this.timeoutTimer&&this.cancelTimeout(),this.ref=this.channel.socket.makeRef(),this.refEvent=this.channel.replyEventName(this.ref),this.channel.on(this.refEvent,i=>{this.cancelRefEvent(),this.cancelTimeout(),this.receivedResp=i,this.matchReceive(i)}),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}hasReceived(i){return this.receivedResp&&this.receivedResp.status===i}trigger(i,e){this.channel.trigger(this.refEvent,{status:i,response:e})}},Ep=class{constructor(i,e){this.callback=i,this.timerCalc=e,this.timer=void 0,this.tries=0}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}},Zb=class{constructor(i,e,t){this.state=mn.closed,this.topic=i,this.params=dr(e||{}),this.socket=t,this.bindings=[],this.bindingRef=0,this.timeout=this.socket.timeout,this.joinedOnce=!1,this.joinPush=new Cc(this,bi.join,this.params,this.timeout),this.pushBuffer=[],this.stateChangeRefs=[],this.rejoinTimer=new Ep(()=>{this.socket.isConnected()&&this.rejoin()},this.socket.rejoinAfterMs),this.stateChangeRefs.push(this.socket.onError(()=>this.rejoinTimer.reset())),this.stateChangeRefs.push(this.socket.onOpen(()=>{this.rejoinTimer.reset(),this.isErrored()&&this.rejoin()})),this.joinPush.receive("ok",()=>{this.state=mn.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(n=>n.send()),this.pushBuffer=[]}),this.joinPush.receive("error",n=>{this.state=mn.errored,this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,n),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.onClose(()=>{this.rejoinTimer.reset(),this.socket.hasLogger()&&this.socket.log("channel",`close ${this.topic}`),this.state=mn.closed,this.socket.remove(this)}),this.onError(n=>{this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,n),this.isJoining()&&this.joinPush.reset(),this.state=mn.errored,this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.joinPush.receive("timeout",()=>{this.socket.hasLogger()&&this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),new Cc(this,bi.leave,dr({}),this.timeout).send(),this.state=mn.errored,this.joinPush.reset(),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.on(bi.reply,(n,s)=>{this.trigger(this.replyEventName(s),n)})}join(i=this.timeout){if(this.joinedOnce)throw new Error("tried to join multiple times. 'join' can only be called a single time per channel instance");return this.timeout=i,this.joinedOnce=!0,this.rejoin(),this.joinPush}teardown(){this.pushBuffer.forEach(i=>i.destroy()),this.pushBuffer=[],this.rejoinTimer.reset(),this.joinPush.destroy(),this.state=mn.closed,this.bindings=[]}onClose(i){this.on(bi.close,i)}onError(i){return this.on(bi.error,e=>i(e))}on(i,e){let t=this.bindingRef++;return this.bindings.push({event:i,ref:t,callback:e}),t}off(i,e){this.bindings=this.bindings.filter(t=>!(t.event===i&&(typeof e>"u"||e===t.ref)))}canPush(){return this.socket.isConnected()&&this.isJoined()}push(i,e,t=this.timeout){if(e=e||{},!this.joinedOnce)throw new Error(`tried to push '${i}' to '${this.topic}' before joining. Use channel.join() before pushing events`);let n=new Cc(this,i,function(){return e},t);return this.canPush()?n.send():(n.startTimeout(),this.pushBuffer.push(n)),n}leave(i=this.timeout){this.rejoinTimer.reset(),this.joinPush.cancelTimeout(),this.state=mn.leaving;let e=()=>{this.socket.hasLogger()&&this.socket.log("channel",`leave ${this.topic}`),this.trigger(bi.close,"leave")},t=new Cc(this,bi.leave,dr({}),i);return t.receive("ok",()=>e()).receive("timeout",()=>e()),t.send(),this.canPush()||t.trigger("ok",{}),t}onMessage(i,e,t){return e}filterBindings(i,e,t){return!0}isMember(i,e,t,n){return this.topic!==i?!1:n&&n!==this.joinRef()?(this.socket.hasLogger()&&this.socket.log("channel","dropping outdated message",{topic:i,event:e,payload:t,joinRef:n}),!1):!0}joinRef(){return this.joinPush.ref}rejoin(i=this.timeout){this.isLeaving()||(this.socket.leaveOpenTopic(this.topic),this.state=mn.joining,this.joinPush.resend(i))}trigger(i,e,t,n){let s=this.onMessage(i,e,t,n);if(e&&!s)throw new Error("channel onMessage callbacks must return the payload, modified or unmodified");let r=this.bindings.filter(a=>a.event===i&&this.filterBindings(a,e,t));for(let a=0;a<r.length;a++)r[a].callback(s,t,n||this.joinRef())}replyEventName(i){return`chan_reply_${i}`}isClosed(){return this.state===mn.closed}isErrored(){return this.state===mn.errored}isJoined(){return this.state===mn.joined}isJoining(){return this.state===mn.joining}isLeaving(){return this.state===mn.leaving}},Pc=class{static request(i,e,t,n,s,r,a){if(Kn.XDomainRequest){let o=new Kn.XDomainRequest;return this.xdomainRequest(o,i,e,n,s,r,a)}else if(Kn.XMLHttpRequest){let o=new Kn.XMLHttpRequest;return this.xhrRequest(o,i,e,t,n,s,r,a)}else{if(Kn.fetch&&Kn.AbortController)return this.fetchRequest(i,e,t,n,s,r,a);throw new Error("No suitable XMLHttpRequest implementation found")}}static fetchRequest(i,e,t,n,s,r,a){let o={method:i,headers:t,body:n},l=null;if(s){l=new AbortController;let c=setTimeout(()=>l.abort(),s);o.signal=l.signal}return Kn.fetch(e,o).then(c=>c.text()).then(c=>this.parseJSON(c)).then(c=>a&&a(c)).catch(c=>{c.name==="AbortError"&&r?r():a&&a(null)}),l}static xdomainRequest(i,e,t,n,s,r,a){return i.timeout=s,i.open(e,t),i.onload=()=>{let o=this.parseJSON(i.responseText);a&&a(o)},r&&(i.ontimeout=r),i.onprogress=()=>{},i.send(n),i}static xhrRequest(i,e,t,n,s,r,a,o){i.open(e,t,!0),i.timeout=r;for(let[l,c]of Object.entries(n))i.setRequestHeader(l,c);return i.onerror=()=>o&&o(null),i.onreadystatechange=()=>{if(i.readyState===Yb.complete&&o){let l=this.parseJSON(i.responseText);o(l)}},a&&(i.ontimeout=a),i.send(s),i}static parseJSON(i){if(!i||i==="")return null;try{return JSON.parse(i)}catch{return console&&console.log("failed to parse JSON response",i),null}}static serialize(i,e){let t=[];for(var n in i){if(!Object.prototype.hasOwnProperty.call(i,n))continue;let s=e?`${e}[${n}]`:n,r=i[n];typeof r=="object"?t.push(this.serialize(r,s)):t.push(encodeURIComponent(s)+"="+encodeURIComponent(r))}return t.join("&")}static appendParams(i,e){if(Object.keys(e).length===0)return i;let t=i.match(/\?/)?"&":"?";return`${i}${t}${this.serialize(e)}`}},Jb=i=>{let e="",t=new Uint8Array(i),n=t.byteLength;for(let s=0;s<n;s++)e+=String.fromCharCode(t[s]);return btoa(e)},hr=class{constructor(i,e){e&&e.length===2&&e[1].startsWith(yu)&&(this.authToken=atob(e[1].slice(yu.length))),this.endPoint=null,this.token=null,this.skipHeartbeat=!0,this.reqs=new Set,this.awaitingBatchAck=!1,this.currentBatch=null,this.currentBatchTimer=null,this.batchBuffer=[],this.onopen=function(){},this.onerror=function(){},this.onmessage=function(){},this.onclose=function(){},this.pollEndpoint=this.normalizeEndpoint(i),this.readyState=Qn.connecting,setTimeout(()=>this.poll(),0)}normalizeEndpoint(i){return i.replace("ws://","http://").replace("wss://","https://").replace(new RegExp("(.*)/"+bu.websocket),"$1/"+bu.longpoll)}endpointURL(){return Pc.appendParams(this.pollEndpoint,{token:this.token})}closeAndRetry(i,e,t){this.close(i,e,t),this.readyState=Qn.connecting}ontimeout(){this.onerror("timeout"),this.closeAndRetry(1005,"timeout",!1)}isActive(){return this.readyState===Qn.open||this.readyState===Qn.connecting}poll(){let i={Accept:"application/json"};this.authToken&&(i["X-Phoenix-AuthToken"]=this.authToken),this.ajax("GET",i,null,()=>this.ontimeout(),e=>{if(e){var{status:t,token:n,messages:s}=e;if(t===410&&this.token!==null){this.onerror(410),this.closeAndRetry(3410,"session_gone",!1);return}this.token=n}else t=0;switch(t){case 200:s.forEach(r=>{setTimeout(()=>this.onmessage({data:r}),0)}),this.poll();break;case 204:this.poll();break;case 410:this.readyState=Qn.open,this.onopen({}),this.poll();break;case 403:this.onerror(403),this.close(1008,"forbidden",!1);break;case 0:case 500:this.onerror(500),this.closeAndRetry(1011,"internal server error",500);break;default:throw new Error(`unhandled poll status ${t}`)}})}send(i){typeof i!="string"&&(i=Jb(i)),this.currentBatch?this.currentBatch.push(i):this.awaitingBatchAck?this.batchBuffer.push(i):(this.currentBatch=[i],this.currentBatchTimer=setTimeout(()=>{this.batchSend(this.currentBatch),this.currentBatch=null},0))}batchSend(i,e=0){this.awaitingBatchAck=!0;let t=e+jb,n=i.slice(e,t);this.ajax("POST",{"Content-Type":"application/x-ndjson"},n.join(`
`),()=>this.onerror("timeout"),s=>{!s||s.status!==200?(this.awaitingBatchAck=!1,this.onerror(s&&s.status),this.closeAndRetry(1011,"internal server error",!1)):t<i.length?this.batchSend(i,t):this.batchBuffer.length>0?(this.batchSend(this.batchBuffer),this.batchBuffer=[]):this.awaitingBatchAck=!1})}close(i,e,t){for(let s of this.reqs)s.abort();this.readyState=Qn.closed;let n=Object.assign({code:1e3,reason:void 0,wasClean:!0},{code:i,reason:e,wasClean:t});this.batchBuffer=[],clearTimeout(this.currentBatchTimer),this.currentBatchTimer=null,typeof CloseEvent<"u"?this.onclose(new CloseEvent("close",n)):this.onclose(n)}ajax(i,e,t,n,s){let r,a=()=>{this.reqs.delete(r),n()};r=Pc.request(i,this.endpointURL(),e,t,this.timeout,a,o=>{this.reqs.delete(r),this.isActive()&&s(o)}),this.reqs.add(r)}},Tp=class La{constructor(e,t={}){let n=t.events||{state:"presence_state",diff:"presence_diff"};this.state=Object.create(null),this.pendingDiffs=[],this.channel=e,this.joinRef=null,this.caller={onJoin:function(){},onLeave:function(){},onSync:function(){}},this.channel.on(n.state,s=>{let{onJoin:r,onLeave:a,onSync:o}=this.caller;this.joinRef=this.channel.joinRef(),this.state=La.syncState(this.state,s,r,a),this.pendingDiffs.forEach(l=>{this.state=La.syncDiff(this.state,l,r,a)}),this.pendingDiffs=[],o()}),this.channel.on(n.diff,s=>{let{onJoin:r,onLeave:a,onSync:o}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(s):(this.state=La.syncDiff(this.state,s,r,a),o())})}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}list(e){return La.list(this.state,e)}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel.joinRef()}static syncState(e,t,n,s){let r=this.toNullProtoObj(this.clone(e));t=this.toNullProtoObj(t);let a=Object.create(null),o=Object.create(null);return this.map(r,(l,c)=>{t[l]||(o[l]=c)}),this.map(t,(l,c)=>{let h=r[l];if(h){let d=c.metas.map(v=>v.phx_ref),u=h.metas.map(v=>v.phx_ref),f=c.metas.filter(v=>u.indexOf(v.phx_ref)<0),m=h.metas.filter(v=>d.indexOf(v.phx_ref)<0);f.length>0&&(a[l]=c,a[l].metas=f),m.length>0&&(o[l]=this.clone(h),o[l].metas=m)}else a[l]=c}),this.syncDiff(r,{joins:a,leaves:o},n,s)}static syncDiff(e,t,n,s){e=this.toNullProtoObj(e);let{joins:r,leaves:a}=this.clone(t);return n||(n=function(){}),s||(s=function(){}),this.map(r,(o,l)=>{let c=e[o];if(e[o]=this.clone(l),c){let h=e[o].metas.map(u=>u.phx_ref),d=c.metas.filter(u=>h.indexOf(u.phx_ref)<0);e[o].metas.unshift(...d)}n(o,c,l)}),this.map(a,(o,l)=>{let c=e[o];if(!c)return;let h=l.metas.map(d=>d.phx_ref);c.metas=c.metas.filter(d=>h.indexOf(d.phx_ref)<0),s(o,c,l),c.metas.length===0&&delete e[o]}),e}static list(e,t){return t||(t=function(n,s){return s}),this.map(e,(n,s)=>t(n,s))}static map(e,t){return Object.getOwnPropertyNames(e).map(n=>t(n,e[n]))}static toNullProtoObj(e){if(Object.getPrototypeOf(e)===null)return e;let t=Object.create(null);return Object.getOwnPropertyNames(e).forEach(n=>{t[n]=e[n]}),t}static clone(e){return JSON.parse(JSON.stringify(e))}},Rc={HEADER_LENGTH:1,META_LENGTH:4,KINDS:{push:0,reply:1,broadcast:2},encode(i,e){if(i.payload.constructor===ArrayBuffer)return e(this.binaryEncode(i));{let t=[i.join_ref,i.ref,i.topic,i.event,i.payload];return e(JSON.stringify(t))}},decode(i,e){if(i.constructor===ArrayBuffer)return e(this.binaryDecode(i));{let[t,n,s,r,a]=JSON.parse(i);return e({join_ref:t,ref:n,topic:s,event:r,payload:a})}},binaryEncode(i){let{join_ref:e,ref:t,event:n,topic:s,payload:r}=i,a=new TextEncoder,o=a.encode(e),l=a.encode(t),c=a.encode(s),h=a.encode(n);this.assertFieldSize(o.byteLength,"join_ref"),this.assertFieldSize(l.byteLength,"ref"),this.assertFieldSize(c.byteLength,"topic"),this.assertFieldSize(h.byteLength,"event");let d=this.META_LENGTH+o.byteLength+l.byteLength+c.byteLength+h.byteLength,u=new ArrayBuffer(this.HEADER_LENGTH+d),f=new Uint8Array(u),m=new DataView(u),v=0;m.setUint8(v++,this.KINDS.push),m.setUint8(v++,o.byteLength),m.setUint8(v++,l.byteLength),m.setUint8(v++,c.byteLength),m.setUint8(v++,h.byteLength),f.set(o,v),v+=o.byteLength,f.set(l,v),v+=l.byteLength,f.set(c,v),v+=c.byteLength,f.set(h,v),v+=h.byteLength;var p=new Uint8Array(u.byteLength+r.byteLength);return p.set(f,0),p.set(new Uint8Array(r),u.byteLength),p.buffer},assertFieldSize(i,e){if(i>255)throw new Error(`unable to convert ${e} to binary: must be less than or equal to 255 bytes, but is ${i} bytes`)},binaryDecode(i){let e=new DataView(i),t=e.getUint8(0),n=new TextDecoder;switch(t){case this.KINDS.push:return this.decodePush(i,e,n);case this.KINDS.reply:return this.decodeReply(i,e,n);case this.KINDS.broadcast:return this.decodeBroadcast(i,e,n)}},decodePush(i,e,t){let n=e.getUint8(1),s=e.getUint8(2),r=e.getUint8(3),a=this.HEADER_LENGTH+this.META_LENGTH-1,o=t.decode(i.slice(a,a+n));a=a+n;let l=t.decode(i.slice(a,a+s));a=a+s;let c=t.decode(i.slice(a,a+r));a=a+r;let h=i.slice(a,i.byteLength);return{join_ref:o,ref:null,topic:l,event:c,payload:h}},decodeReply(i,e,t){let n=e.getUint8(1),s=e.getUint8(2),r=e.getUint8(3),a=e.getUint8(4),o=this.HEADER_LENGTH+this.META_LENGTH,l=t.decode(i.slice(o,o+n));o=o+n;let c=t.decode(i.slice(o,o+s));o=o+s;let h=t.decode(i.slice(o,o+r));o=o+r;let d=t.decode(i.slice(o,o+a));o=o+a;let u=i.slice(o,i.byteLength),f={status:d,response:u};return{join_ref:l,ref:c,topic:h,event:bi.reply,payload:f}},decodeBroadcast(i,e,t){let n=e.getUint8(1),s=e.getUint8(2),r=this.HEADER_LENGTH+2,a=t.decode(i.slice(r,r+n));r=r+n;let o=t.decode(i.slice(r,r+s));r=r+s;let l=i.slice(r,i.byteLength);return{join_ref:null,ref:null,topic:a,event:o,payload:l}}},Ap=class{constructor(i,e={}){this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.channels=[],this.sendBuffer=[],this.ref=0,this.fallbackRef=null,this.timeout=e.timeout||qb,this.transport=e.transport||Kn.WebSocket||hr,this.conn=void 0,this.primaryPassedHealthCheck=!1,this.longPollFallbackMs=e.longPollFallbackMs,this.fallbackTimer=null;let t=null;try{t=Kn&&Kn.sessionStorage}catch{}this.sessionStore=e.sessionStorage||t,this.establishedConnections=0,this.defaultEncoder=Rc.encode.bind(Rc),this.defaultDecoder=Rc.decode.bind(Rc),this.closeWasClean=!0,this.disconnecting=!1,this.binaryType=e.binaryType||"arraybuffer",this.connectClock=1,this.pageHidden=!1,this.encode=void 0,this.decode=void 0,this.transport!==hr?(this.encode=e.encode||this.defaultEncoder,this.decode=e.decode||this.defaultDecoder):(this.encode=this.defaultEncoder,this.decode=this.defaultDecoder);let n=null;ur&&ur.addEventListener&&(ur.addEventListener("pagehide",s=>{this.conn&&(this.disconnect(),n=this.connectClock)}),ur.addEventListener("pageshow",s=>{n===this.connectClock&&(n=null,this.connect())}),ur.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?this.pageHidden=!0:(this.pageHidden=!1,!this.isConnected()&&!this.closeWasClean&&this.teardown(()=>this.connect()))})),this.heartbeatIntervalMs=e.heartbeatIntervalMs||3e4,this.autoSendHeartbeat=e.autoSendHeartbeat??!0,this.heartbeatCallback=e.heartbeatCallback??(()=>{}),this.rejoinAfterMs=s=>e.rejoinAfterMs?e.rejoinAfterMs(s):[1e3,2e3,5e3][s-1]||1e4,this.reconnectAfterMs=s=>e.reconnectAfterMs?e.reconnectAfterMs(s):[10,50,100,150,200,250,500,1e3,2e3][s-1]||5e3,this.logger=e.logger||null,!this.logger&&e.debug&&(this.logger=(s,r,a)=>{console.log(`${s}: ${r}`,a)}),this.longpollerTimeout=e.longpollerTimeout||2e4,this.params=dr(e.params||{}),this.endPoint=`${i}/${bu.websocket}`,this.vsn=e.vsn||Xb,this.heartbeatTimeoutTimer=null,this.heartbeatTimer=null,this.heartbeatSentAt=null,this.pendingHeartbeatRef=null,this.reconnectTimer=new Ep(()=>{if(this.pageHidden){this.log("Not reconnecting as page is hidden!"),this.teardown();return}this.teardown(async()=>{e.beforeReconnect&&await e.beforeReconnect(),this.connect()})},this.reconnectAfterMs),this.authToken=e.authToken&&dr(e.authToken)}getLongPollTransport(){return hr}replaceTransport(i){this.connectClock++,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.conn&&(this.conn.close(),this.conn=null),this.transport=i}protocol(){return location.protocol.match(/^https/)?"wss":"ws"}endPointURL(){let i=Pc.appendParams(Pc.appendParams(this.endPoint,this.params()),{vsn:this.vsn});return i.charAt(0)!=="/"?i:i.charAt(1)==="/"?`${this.protocol()}:${i}`:`${this.protocol()}://${location.host}${i}`}disconnect(i,e,t){this.connectClock++,this.disconnecting=!0,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.teardown(()=>{this.disconnecting=!1,i&&i()},e,t)}connect(i){i&&(console&&console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor"),this.params=dr(i)),!(this.conn&&!this.disconnecting)&&(this.longPollFallbackMs&&this.transport!==hr?this.connectWithFallback(hr,this.longPollFallbackMs):this.transportConnect())}log(i,e,t){this.logger&&this.logger(i,e,t)}hasLogger(){return this.logger!==null}onOpen(i){let e=this.makeRef();return this.stateChangeCallbacks.open.push([e,i]),e}onClose(i){let e=this.makeRef();return this.stateChangeCallbacks.close.push([e,i]),e}onError(i){let e=this.makeRef();return this.stateChangeCallbacks.error.push([e,i]),e}onMessage(i){let e=this.makeRef();return this.stateChangeCallbacks.message.push([e,i]),e}onHeartbeat(i){this.heartbeatCallback=i}ping(i){if(!this.isConnected())return!1;let e=this.makeRef(),t=Date.now();this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:e});let n=this.onMessage(s=>{s.ref===e&&(this.off([n]),i(Date.now()-t))});return!0}transportName(i){return i===hr?"LongPoll":i.name}transportConnect(){this.connectClock++,this.closeWasClean=!1;let i;this.authToken&&(i=["phoenix",`${yu}${btoa(this.authToken()).replace(/=/g,"")}`]),this.conn=new this.transport(this.endPointURL(),i),this.conn.binaryType=this.binaryType,this.conn.timeout=this.longpollerTimeout,this.conn.onopen=()=>this.onConnOpen(),this.conn.onerror=e=>this.onConnError(e),this.conn.onmessage=e=>this.onConnMessage(e),this.conn.onclose=e=>this.onConnClose(e)}getSession(i){return this.sessionStore&&this.sessionStore.getItem(i)}storeSession(i,e){this.sessionStore&&this.sessionStore.setItem(i,e)}connectWithFallback(i,e=2500){clearTimeout(this.fallbackTimer);let t=!1,n=!0,s,r,a=this.transportName(i),o=l=>{this.log("transport",`falling back to ${a}...`,l),this.off([s,r]),n=!1,this.replaceTransport(i),this.transportConnect()};if(this.getSession(`phx:fallback:${a}`))return o("memorized");this.fallbackTimer=setTimeout(o,e),r=this.onError(l=>{this.log("transport","error",l),n&&!t&&(clearTimeout(this.fallbackTimer),o(l))}),this.fallbackRef&&this.off([this.fallbackRef]),this.fallbackRef=this.onOpen(()=>{if(t=!0,!n){let l=this.transportName(i);return this.primaryPassedHealthCheck||this.storeSession(`phx:fallback:${l}`,"true"),this.log("transport",`established ${l} fallback`)}clearTimeout(this.fallbackTimer),this.fallbackTimer=setTimeout(o,e),this.ping(l=>{this.log("transport","connected to primary after",l),this.primaryPassedHealthCheck=!0,clearTimeout(this.fallbackTimer)})}),this.transportConnect()}clearHeartbeats(){clearTimeout(this.heartbeatTimer),clearTimeout(this.heartbeatTimeoutTimer)}onConnOpen(){this.hasLogger()&&this.log("transport",`connected to ${this.endPointURL()}`),this.closeWasClean=!1,this.disconnecting=!1,this.establishedConnections++,this.flushSendBuffer(),this.reconnectTimer.reset(),this.autoSendHeartbeat&&this.resetHeartbeat(),this.triggerStateCallbacks("open")}heartbeatTimeout(){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.hasLogger()&&this.log("transport","heartbeat timeout. Attempting to re-establish connection");try{this.heartbeatCallback("timeout")}catch(i){this.log("error","error in heartbeat callback",i)}this.triggerChanError(new Error("heartbeat timeout")),this.closeWasClean=!1,this.teardown(()=>this.reconnectTimer.scheduleTimeout(),$b,"heartbeat timeout")}}resetHeartbeat(){this.conn&&this.conn.skipHeartbeat||(this.pendingHeartbeatRef=null,this.clearHeartbeats(),this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}teardown(i,e,t){if(!this.conn)return i&&i();let n=this.conn;this.waitForBufferDone(n,()=>{e?n.close(e,t||""):n.close(),this.waitForSocketClosed(n,()=>{this.conn===n&&(this.conn.onopen=function(){},this.conn.onerror=function(){},this.conn.onmessage=function(){},this.conn.onclose=function(){},this.conn=null),i&&i()})})}waitForBufferDone(i,e,t=1){if(t===5||!i.bufferedAmount){e();return}setTimeout(()=>{this.waitForBufferDone(i,e,t+1)},150*t)}waitForSocketClosed(i,e,t=1){if(t===5||i.readyState===Qn.closed){e();return}setTimeout(()=>{this.waitForSocketClosed(i,e,t+1)},150*t)}onConnClose(i){this.conn&&(this.conn.onclose=()=>{}),this.hasLogger()&&this.log("transport","close",i),this.triggerChanError(i),this.clearHeartbeats(),this.closeWasClean||this.reconnectTimer.scheduleTimeout(),this.triggerStateCallbacks("close",i)}onConnError(i){this.hasLogger()&&this.log("transport","error",i);let e=this.transport,t=this.establishedConnections;this.triggerStateCallbacks("error",i,e,t),(e===this.transport||t>0)&&this.triggerChanError(i)}triggerChanError(i){this.channels.forEach(e=>{e.isErrored()||e.isLeaving()||e.isClosed()||e.trigger(bi.error,i)})}connectionState(){switch(this.conn&&this.conn.readyState){case Qn.connecting:return"connecting";case Qn.open:return"open";case Qn.closing:return"closing";default:return"closed"}}isConnected(){return this.connectionState()==="open"}remove(i){this.off(i.stateChangeRefs),this.channels=this.channels.filter(e=>e!==i)}off(i){for(let e in this.stateChangeCallbacks)this.stateChangeCallbacks[e]=this.stateChangeCallbacks[e].filter(([t])=>i.indexOf(t)===-1)}channel(i,e={}){let t=new Zb(i,e,this);return this.channels.push(t),t}push(i){if(this.hasLogger()){let{topic:e,event:t,payload:n,ref:s,join_ref:r}=i;this.log("push",`${e} ${t} (${r}, ${s})`,n)}this.isConnected()?this.encode(i,e=>this.conn.send(e)):this.sendBuffer.push(()=>this.encode(i,e=>this.conn.send(e)))}makeRef(){let i=this.ref+1;return i===this.ref?this.ref=0:this.ref=i,this.ref.toString()}sendHeartbeat(){if(!this.isConnected()){try{this.heartbeatCallback("disconnected")}catch(i){this.log("error","error in heartbeat callback",i)}return}if(this.pendingHeartbeatRef){this.heartbeatTimeout();return}this.pendingHeartbeatRef=this.makeRef(),this.heartbeatSentAt=Date.now(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef});try{this.heartbeatCallback("sent")}catch(i){this.log("error","error in heartbeat callback",i)}this.heartbeatTimeoutTimer=setTimeout(()=>this.heartbeatTimeout(),this.heartbeatIntervalMs)}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(i=>i()),this.sendBuffer=[])}onConnMessage(i){this.decode(i.data,e=>{let{topic:t,event:n,payload:s,ref:r,join_ref:a}=e;if(r&&r===this.pendingHeartbeatRef){let o=this.heartbeatSentAt?Date.now()-this.heartbeatSentAt:void 0;this.clearHeartbeats();try{this.heartbeatCallback(s.status==="ok"?"ok":"error",o)}catch(l){this.log("error","error in heartbeat callback",l)}this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.autoSendHeartbeat&&(this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}this.hasLogger()&&this.log("receive",`${s.status||""} ${t} ${n} ${r&&"("+r+")"||""}`.trim(),s);for(let o=0;o<this.channels.length;o++){let l=this.channels[o];l.isMember(t,n,s,a)&&l.trigger(n,s,r,a)}this.triggerStateCallbacks("message",e)})}triggerStateCallbacks(i,...e){try{this.stateChangeCallbacks[i].forEach(([t,n])=>{try{n(...e)}catch(s){this.log("error",`error in ${i} callback`,s)}})}catch(t){this.log("error",`error triggering ${i} callbacks`,t)}}leaveOpenTopic(i){let e=this.channels.find(t=>t.topic===i&&(t.isJoined()||t.isJoining()));e&&(this.hasLogger()&&this.log("transport",`leaving duplicate topic "${i}"`),e.leave())}};var Da=class i{constructor(e,t){let n=Qb(t);this.presence=new Tp(e.getChannel(),n),this.presence.onJoin((s,r,a)=>{let o=i.onJoinPayload(s,r,a);e.getChannel().trigger("presence",o)}),this.presence.onLeave((s,r,a)=>{let o=i.onLeavePayload(s,r,a);e.getChannel().trigger("presence",o)}),this.presence.onSync(()=>{e.getChannel().trigger("presence",{event:"sync"})})}get state(){return i.transformState(this.presence.state)}static transformState(e){return e=Kb(e),Object.getOwnPropertyNames(e).reduce((t,n)=>{let s=e[n];return t[n]=Ic(s),t},{})}static onJoinPayload(e,t,n){let s=Cp(t),r=Ic(n);return{event:"join",key:e,currentPresences:s,newPresences:r}}static onLeavePayload(e,t,n){let s=Cp(t),r=Ic(n);return{event:"leave",key:e,currentPresences:s,leftPresences:r}}};function Ic(i){return i.metas.map(e=>{let t=Object.getOwnPropertyDescriptors(e),n=Object.defineProperties({},t);return n.presence_ref=n.phx_ref,delete n.phx_ref,delete n.phx_ref_prev,n})}function Kb(i){return JSON.parse(JSON.stringify(i))}function Qb(i){return i?.events&&{events:i.events}}function Cp(i){return i?.metas?Ic(i):[]}var Su;(function(i){i.SYNC="sync",i.JOIN="join",i.LEAVE="leave"})(Su||(Su={}));var fr=class{get state(){return this.presenceAdapter.state}constructor(e,t){this.channel=e,this.presenceAdapter=new Da(this.channel.channelAdapter,t)}};function Rp(i){if(i instanceof Error)return i;if(typeof i=="string")return new Error(i);if(i&&typeof i=="object"){let e=i;if(typeof e.code=="number"){let t=typeof e.reason=="string"&&e.reason?` (${e.reason})`:"";return new Error(`socket closed: ${e.code}${t}`,{cause:i})}return new Error("channel error: transport failure",{cause:i})}return new Error("channel error: connection lost")}var Na=class{constructor(e,t,n){let s=ey(n);this.channel=e.getSocket().channel(t,s),this.socket=e}get state(){return this.channel.state}set state(e){this.channel.state=e}get joinedOnce(){return this.channel.joinedOnce}get joinPush(){return this.channel.joinPush}get rejoinTimer(){return this.channel.rejoinTimer}on(e,t){return this.channel.on(e,t)}off(e,t){this.channel.off(e,t)}subscribe(e){return this.channel.join(e)}unsubscribe(e){return this.channel.leave(e)}teardown(){this.channel.teardown()}onClose(e){this.channel.onClose(e)}onError(e){return this.channel.onError(e)}push(e,t,n){let s;try{s=this.channel.push(e,t,n)}catch{throw new Error(`tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`)}if(this.channel.pushBuffer.length>Sp){let r=this.channel.pushBuffer.shift();r.cancelTimeout(),this.socket.log("channel",`discarded push due to buffer overflow: ${r.event}`,r.payload())}return s}updateJoinPayload(e){let t=this.channel.joinPush.payload();this.channel.joinPush.payload=()=>Object.assign(Object.assign({},t),e)}canPush(){return this.socket.isConnected()&&this.state===Jn.joined}isJoined(){return this.state===Jn.joined}isJoining(){return this.state===Jn.joining}isClosed(){return this.state===Jn.closed}isLeaving(){return this.state===Jn.leaving}updateFilterBindings(e){this.channel.filterBindings=e}updatePayloadTransform(e){this.channel.onMessage=e}getChannel(){return this.channel}};function ey(i){return{config:Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},i.config)}}var ty=/[,()"\\]/,ny=i=>ty.test(i)||i!==i.trim(),iy=i=>`"${i.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`,Pp=i=>{let e=i===null?"null":String(i);return ny(e)?iy(e):e},sy=i=>i===null?"null":String(i),ry=(i,e)=>{if(i==="in"){let t=Array.isArray(e)?e:[e];if(t.length===0)throw new Error("Realtime `in` filter requires at least one value.");return`in.(${Array.from(new Set(t)).map(s=>Pp(s)).join(",")})`}return i==="is"?`is.${sy(e)}`:`${i}.${Pp(e)}`},pr=class{constructor(){this.filters=[]}add(e,t,n,s=!1){let r=s?"not.":"";return this.filters.push(`${e}=${r}${ry(t,n)}`),this}eq(e,t){return this.add(e,"eq",t)}neq(e,t){return this.add(e,"neq",t)}gt(e,t){return this.add(e,"gt",t)}gte(e,t){return this.add(e,"gte",t)}lt(e,t){return this.add(e,"lt",t)}lte(e,t){return this.add(e,"lte",t)}in(e,t){return this.add(e,"in",t)}like(e,t){return this.add(e,"like",t)}ilike(e,t){return this.add(e,"ilike",t)}match(e,t){return this.add(e,"match",t)}imatch(e,t){return this.add(e,"imatch",t)}is(e,t){return this.add(e,"is",t)}isDistinct(e,t){return this.add(e,"isdistinct",t)}not(e,t,n){return this.add(e,t,n,!0)}build(){return this.filters.join(",")}toString(){return this.build()}};var Mu;(function(i){i.ALL="*",i.INSERT="INSERT",i.UPDATE="UPDATE",i.DELETE="DELETE"})(Mu||(Mu={}));var Xi;(function(i){i.BROADCAST="broadcast",i.PRESENCE="presence",i.POSTGRES_CHANGES="postgres_changes",i.SYSTEM="system"})(Xi||(Xi={}));var ei;(function(i){i.SUBSCRIBED="SUBSCRIBED",i.TIMED_OUT="TIMED_OUT",i.CLOSED="CLOSED",i.CHANNEL_ERROR="CHANNEL_ERROR"})(ei||(ei={}));var mr=class i{get state(){return this.channelAdapter.state}set state(e){this.channelAdapter.state=e}get joinedOnce(){return this.channelAdapter.joinedOnce}get timeout(){return this.socket.timeout}get joinPush(){return this.channelAdapter.joinPush}get rejoinTimer(){return this.channelAdapter.rejoinTimer}constructor(e,t={config:{}},n){var s,r;if(this.topic=e,this.params=t,this.socket=n,this.bindings={},this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},t.config),this.channelAdapter=new Na(this.socket.socketAdapter,e,this.params),this.presence=new fr(this),this._onClose(()=>{this.socket._remove(this)}),this._updateFilterTransform(),this.broadcastEndpointURL=Ac(this.socket.socketAdapter.endPointURL()),this.private=this.params.config.private||!1,!this.private&&(!((r=(s=this.params.config)===null||s===void 0?void 0:s.broadcast)===null||r===void 0)&&r.replay))throw new Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`)}subscribe(e,t=this.timeout){var n,s,r,a;if(this.socket.isConnected()||this.socket.connect(),this.channelAdapter.isClosed()){let{config:{broadcast:o,presence:l,private:c,postgres_changes_options:h}}=this.params,d=(s=(n=this.bindings.postgres_changes)===null||n===void 0?void 0:n.map(p=>p.filter))!==null&&s!==void 0?s:[],u=!!this.bindings[Xi.PRESENCE]&&this.bindings[Xi.PRESENCE].length>0||((r=this.params.config.presence)===null||r===void 0?void 0:r.enabled)===!0,f={},m=Object.assign({broadcast:o,presence:Object.assign(Object.assign({},l),{enabled:u}),postgres_changes:d,private:c},h?{postgres_changes_options:h}:{});this.socket.accessTokenValue&&(f.access_token=this.socket.accessTokenValue),this._onError(p=>{e?.(ei.CHANNEL_ERROR,Rp(p))}),this._onClose(()=>e?.(ei.CLOSED)),this.updateJoinPayload(Object.assign({config:m},f)),this._updateFilterMessage();let v=h?.wait&&d.length>0?Math.max(t,((a=h.timeout)!==null&&a!==void 0?a:bp)+yp):t;this.channelAdapter.subscribe(v).receive("ok",async({postgres_changes:p})=>{if(this.socket._isManualToken()||this.socket.setAuth(),p===void 0){e?.(ei.SUBSCRIBED);return}this._updatePostgresBindings(p,e)}).receive("error",p=>{this.state=Jn.errored;let g=Object.values(p).join(", ")||"error";e?.(ei.CHANNEL_ERROR,new Error(g,{cause:p}))}).receive("timeout",()=>{e?.(ei.TIMED_OUT)})}return this}_updatePostgresBindings(e,t){var n;let s=this.bindings.postgres_changes,r=(n=s?.length)!==null&&n!==void 0?n:0,a=[];for(let o=0;o<r;o++){let l=s[o],{filter:{event:c,schema:h,table:d,filter:u}}=l,f=e&&e[o];if(f&&f.event===c&&i.isFilterValueEqual(f.schema,h)&&i.isFilterValueEqual(f.table,d)&&i.isFilterValueEqual(f.filter,u))a.push(Object.assign(Object.assign({},l),{id:f.id}));else{this.unsubscribe(),this.state=Jn.errored,t?.(ei.CHANNEL_ERROR,new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=a,this.state!=Jn.errored&&t&&t(ei.SUBSCRIBED)}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,n){let s=this.channelAdapter.isJoined()||this.channelAdapter.isJoining(),r=e===Xi.PRESENCE||e===Xi.POSTGRES_CHANGES;if(s&&r)throw this.socket.log("channel",`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`),new Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`);return this._on(e,t,n)}async httpSend(e,t,n={}){var s;if(t==null)return Promise.reject(new Error("Payload is required for httpSend()"));let r=t instanceof ArrayBuffer||ArrayBuffer.isView(t),a={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":r?"application/octet-stream":"application/json"};this.socket.accessTokenValue&&(a.Authorization=`Bearer ${this.socket.accessTokenValue}`);let o=new URL(this.broadcastEndpointURL);if(o.pathname+=`/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`,this.private&&o.searchParams.set("private","true"),n.persist){if(!this.private)return Promise.reject(new Error("Realtime httpSend() cannot store a message on a public channel."));let d=typeof n.persist=="object"?n.persist.ttl:void 0;d===void 0?o.searchParams.set("persist","true"):o.searchParams.set("persist[ttl]",String(d))}let l={method:"POST",headers:a,body:r?t:JSON.stringify(t)},c=await this._fetchWithTimeout(o.toString(),l,(s=n.timeout)!==null&&s!==void 0?s:this.timeout);if(c.status===202)return{success:!0};if(c.status===404)return Promise.reject(new Error("httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md"));let h=c.statusText;try{let d=await c.json();h=d.error||d.message||h}catch{}return Promise.reject(new Error(h))}async send(e,t={}){var n,s;if(e.type==="broadcast"&&e.persist&&(!this.private||this.socket.vsn===wc)){let r=this.private?"Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0.":"Realtime send() cannot store a message on a public channel.";return this.socket.hasLogger()?this.socket.log("channel",r):console.error(r),"error"}if(!this.channelAdapter.canPush()&&e.type==="broadcast"){let r="Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";this.socket.hasLogger()?this.socket.log("channel",r):console.warn(r);let{event:a,payload:o}=e;if(e.persist){let h="Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.";return this.socket.hasLogger()?this.socket.log("channel",h):console.error(h),"error"}let l={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"};this.socket.accessTokenValue&&(l.Authorization=`Bearer ${this.socket.accessTokenValue}`);let c={method:"POST",headers:l,body:JSON.stringify({messages:[{topic:this.subTopic,event:a,payload:o,private:this.private}]})};try{let h=await this._fetchWithTimeout(this.broadcastEndpointURL,c,(n=t.timeout)!==null&&n!==void 0?n:this.timeout);return await((s=h.body)===null||s===void 0?void 0:s.cancel()),h.ok?"ok":"error"}catch(h){return h instanceof Error&&h.name==="AbortError"?"timed out":"error"}}else return new Promise(r=>{var a,o,l;let c=this.channelAdapter.push(e.type,e,t.timeout||this.timeout);e.type==="broadcast"&&!(!((l=(o=(a=this.params)===null||a===void 0?void 0:a.config)===null||o===void 0?void 0:o.broadcast)===null||l===void 0)&&l.ack)&&r("ok"),c.receive("ok",()=>r("ok")),c.receive("error",h=>r(e.persist&&typeof h?.error=="string"?h.error:"error")),c.receive("timeout",()=>r("timed out"))})}updateJoinPayload(e){this.channelAdapter.updateJoinPayload(e)}async unsubscribe(e=this.timeout){return new Promise(t=>{this.channelAdapter.unsubscribe(e).receive("ok",()=>t("ok")).receive("timeout",()=>t("timed out")).receive("error",()=>t("error"))})}teardown(){this.channelAdapter.teardown()}async _fetchWithTimeout(e,t,n){let s=new AbortController,r=setTimeout(()=>s.abort(),n),a=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:s.signal}));return clearTimeout(r),a}_on(e,t,n){var s;let r=e.toLocaleLowerCase(),a=t?.filter;if((a instanceof pr||typeof a=="object"&&a!==null&&typeof a.build=="function")&&(t=Object.assign(Object.assign({},t),{filter:a.build()})),r===Xi.POSTGRES_CHANGES&&((s=this.bindings[r])===null||s===void 0?void 0:s.find(h=>i.isSamePostgresFilter(h.filter,t))))return this.socket.log("error",`duplicate \`postgres_changes\` binding for ${this.topic} ignored`,t),this;let o=this.channelAdapter.on(e,n),l={type:r,filter:t,callback:n,ref:o};return this.bindings[r]?this.bindings[r].push(l):this.bindings[r]=[l],this._updateFilterMessage(),this}_onClose(e){this.channelAdapter.onClose(e)}_onError(e){this.channelAdapter.onError(e)}_updateFilterMessage(){this.channelAdapter.updateFilterBindings((e,t,n)=>{var s,r,a,o,l,c,h;let d=e.event.toLocaleLowerCase();if(this._notThisChannelEvent(d,n))return!1;let u=(s=this.bindings[d])===null||s===void 0?void 0:s.find(f=>f.ref===e.ref);if(!u)return!0;if(["broadcast","presence","postgres_changes"].includes(d))if("id"in u){let f=u.id,m=(r=u.filter)===null||r===void 0?void 0:r.event;return f&&((a=t.ids)===null||a===void 0?void 0:a.includes(f))&&(m==="*"||m?.toLocaleLowerCase()===((o=t.data)===null||o===void 0?void 0:o.type.toLocaleLowerCase()))}else{let f=(c=(l=u?.filter)===null||l===void 0?void 0:l.event)===null||c===void 0?void 0:c.toLocaleLowerCase();return f==="*"||f===((h=t?.event)===null||h===void 0?void 0:h.toLocaleLowerCase())}else return u.type.toLocaleLowerCase()===d})}_notThisChannelEvent(e,t){let{close:n,error:s,leave:r,join:a}=Ec;return t&&[n,s,r,a].includes(e)&&t!==this.joinPush.ref}_updateFilterTransform(){this.channelAdapter.updatePayloadTransform((e,t,n)=>{if(typeof t=="object"&&"ids"in t){let s=t.data,{schema:r,table:a,commit_timestamp:o,type:l,errors:c}=s;return Object.assign(Object.assign({},{schema:r,table:a,commit_timestamp:o,eventType:l,new:{},old:{},errors:c}),this._getPayloadRecords(s))}return t})}copyBindings(e){if(this.joinedOnce)throw new Error("cannot copy bindings into joined channel");for(let t in e.bindings)for(let n of e.bindings[t])this._on(n.type,n.filter,n.callback)}static isFilterValueEqual(e,t){return(e??void 0)===(t??void 0)}static isSamePostgresFilter(e,t){var n,s,r,a;let o=(s=(n=e?.select)===null||n===void 0?void 0:n.join())!==null&&s!==void 0?s:void 0,l=(a=(r=t?.select)===null||r===void 0?void 0:r.join())!==null&&a!==void 0?a:void 0;return e?.event===t?.event&&i.isFilterValueEqual(e?.schema,t?.schema)&&i.isFilterValueEqual(e?.table,t?.table)&&i.isFilterValueEqual(e?.filter,t?.filter)&&o===l}_getPayloadRecords(e){let t={new:{},old:{}};return(e.type==="INSERT"||e.type==="UPDATE")&&(t.new=xu(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(t.old=xu(e.columns,e.old_record)),t}};var Ua=class{constructor(e,t){this.socket=new Ap(e,t)}get timeout(){return this.socket.timeout}get endPoint(){return this.socket.endPoint}get transport(){return this.socket.transport}get heartbeatIntervalMs(){return this.socket.heartbeatIntervalMs}get heartbeatCallback(){return this.socket.heartbeatCallback}set heartbeatCallback(e){this.socket.heartbeatCallback=e}get heartbeatTimer(){return this.socket.heartbeatTimer}get pendingHeartbeatRef(){return this.socket.pendingHeartbeatRef}get reconnectTimer(){return this.socket.reconnectTimer}get vsn(){return this.socket.vsn}get encode(){return this.socket.encode}get decode(){return this.socket.decode}get reconnectAfterMs(){return this.socket.reconnectAfterMs}get sendBuffer(){return this.socket.sendBuffer}get stateChangeCallbacks(){return this.socket.stateChangeCallbacks}connect(){this.socket.connect()}disconnect(e,t,n,s=1e4){return new Promise(r=>{setTimeout(()=>r("timeout"),s),this.socket.disconnect(()=>{e(),r("ok")},t,n)})}push(e){this.socket.push(e)}log(e,t,n){this.socket.log(e,t,n)}hasLogger(){return this.socket.hasLogger()}makeRef(){return this.socket.makeRef()}onOpen(e){this.socket.onOpen(e)}onClose(e){this.socket.onClose(e)}onError(e){this.socket.onError(e)}onMessage(e){this.socket.onMessage(e)}isConnected(){return this.socket.isConnected()}isConnecting(){return this.socket.connectionState()==Ia.connecting}isDisconnecting(){return this.socket.connectionState()==Ia.closing}connectionState(){return this.socket.connectionState()}endPointURL(){return this.socket.endPointURL()}sendHeartbeat(){this.socket.sendHeartbeat()}getSocket(){return this.socket}};var Ip={HEARTBEAT_INTERVAL:25e3,RECONNECT_DELAY:10,HEARTBEAT_TIMEOUT_FALLBACK:100},oy=[1e3,2e3,5e3,1e4],ly=1e4;function cy(){let i=new Map;return{get length(){return i.size},clear(){i.clear()},getItem(e){return i.has(e)?i.get(e):null},key(e){var t;return(t=Array.from(i.keys())[e])!==null&&t!==void 0?t:null},removeItem(e){i.delete(e)},setItem(e,t){i.set(e,String(t))}}}function hy(){try{if(typeof globalThis<"u"&&globalThis.sessionStorage)return globalThis.sessionStorage}catch{}return cy()}var uy=`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`,gr=class{get endPoint(){return this.socketAdapter.endPoint}get timeout(){return this.socketAdapter.timeout}get transport(){return this.socketAdapter.transport}get heartbeatCallback(){return this.socketAdapter.heartbeatCallback}get heartbeatIntervalMs(){return this.socketAdapter.heartbeatIntervalMs}get heartbeatTimer(){return this.worker?this._workerHeartbeatTimer:this.socketAdapter.heartbeatTimer}get pendingHeartbeatRef(){return this.worker?this._pendingWorkerHeartbeatRef:this.socketAdapter.pendingHeartbeatRef}get reconnectTimer(){return this.socketAdapter.reconnectTimer}get vsn(){return this.socketAdapter.vsn}get encode(){return this.socketAdapter.encode}get decode(){return this.socketAdapter.decode}get reconnectAfterMs(){return this.socketAdapter.reconnectAfterMs}get sendBuffer(){return this.socketAdapter.sendBuffer}get stateChangeCallbacks(){return this.socketAdapter.stateChangeCallbacks}constructor(e,t){var n;if(this.channels=new Array,this.accessTokenValue=null,this.accessToken=null,this.apiKey=null,this.httpEndpoint="",this.headers={},this.params={},this.ref=0,this.serializer=new Mp,this._manuallySetToken=!1,this._authPromise=null,this._authGeneration=0,this._workerHeartbeatTimer=void 0,this._pendingWorkerHeartbeatRef=null,this._pendingDisconnectTimer=null,this._disconnectOnEmptyChannelsAfterMs=0,this._resolveFetch=r=>r?(...a)=>r(...a):(...a)=>fetch(...a),!(!((n=t?.params)===null||n===void 0)&&n.apikey))throw new Error("API key is required to connect to Realtime");this.apiKey=t.params.apikey;let s=this._initializeOptions(t);this.socketAdapter=new Ua(e,s),this.httpEndpoint=Ac(e),this.fetch=this._resolveFetch(t?.fetch)}connect(){if(!(this.isConnecting()||this.isDisconnecting()||this.isConnected())){this.accessToken&&!this._authPromise&&this._setAuthSafely("connect"),this._setupConnectionHandlers();try{this.socketAdapter.connect()}catch(e){let t=e.message;throw new Error(`WebSocket not available: ${t}`)}this._handleNodeJsRaceCondition()}}endpointURL(){return this.socketAdapter.endPointURL()}async disconnect(e,t){return this._cancelPendingDisconnect(),this.isDisconnecting()?"ok":await this.socketAdapter.disconnect(()=>{clearInterval(this._workerHeartbeatTimer),this._terminateWorker()},e,t)}getChannels(){return this.channels}async removeChannel(e){let t=await e.unsubscribe();return t==="ok"&&e.teardown(),t}async removeAllChannels(){let e=this.channels.map(async n=>{let s=await n.unsubscribe();return n.teardown(),s}),t=await Promise.all(e);return await this.disconnect(),t}log(e,t,n){this.socketAdapter.log(e,t,n)}hasLogger(){return this.socketAdapter.hasLogger()}connectionState(){return this.socketAdapter.connectionState()||Ia.closed}isConnected(){return this.socketAdapter.isConnected()}isConnecting(){return this.socketAdapter.isConnecting()}isDisconnecting(){return this.socketAdapter.isDisconnecting()}channel(e,t={config:{}}){let n=`realtime:${e}`,s=this.getChannels().find(r=>r.topic===n);if(s)return s;{let r=new mr(`realtime:${e}`,t,this);return this._cancelPendingDisconnect(),this.channels.push(r),r}}push(e){this.socketAdapter.push(e)}async setAuth(e=null){let t=++this._authGeneration,n=this._performAuth(e,t);t===this._authGeneration&&(this._authPromise=n);try{await n}finally{this._authPromise===n&&(this._authPromise=null)}}_isManualToken(){return this._manuallySetToken}async sendHeartbeat(){this.socketAdapter.sendHeartbeat()}onHeartbeat(e){this.socketAdapter.heartbeatCallback=this._wrapHeartbeatCallback(e)}_makeRef(){return this.socketAdapter.makeRef()}_remove(e){this.channels=this.channels.filter(t=>t.topic!==e.topic),this.channels.length===0&&(this.log("transport","no channels remaining, scheduling disconnect"),this._schedulePendingDisconnect())}_schedulePendingDisconnect(){if(this._cancelPendingDisconnect(),this._disconnectOnEmptyChannelsAfterMs===0){this.log("transport","disconnecting immediately - no channels"),this.disconnect();return}this._pendingDisconnectTimer=setTimeout(()=>{this._pendingDisconnectTimer=null,this.channels.length===0&&(this.log("transport","deferred disconnect fired - no channels, disconnecting"),this.disconnect())},this._disconnectOnEmptyChannelsAfterMs),this.log("transport",`deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`)}_cancelPendingDisconnect(){this._pendingDisconnectTimer!==null&&(this.log("transport","pending disconnect cancelled - channel activity detected"),clearTimeout(this._pendingDisconnectTimer),this._pendingDisconnectTimer=null)}async _performAuth(e,t){let n,s=!1;if(e)n=e,s=!0;else if(this.accessToken)try{n=await this.accessToken()}catch(r){this.log("error","Error fetching access token from callback",r),n=this.accessTokenValue}else n=this.accessTokenValue;t===this._authGeneration&&(this.accessToken?this._manuallySetToken=!1:s&&(this._manuallySetToken=!0),this.accessTokenValue!=n&&(this.accessTokenValue=n,this.channels.forEach(r=>{let a={access_token:n,version:_p};r.updateJoinPayload(a),r.joinedOnce&&r.channelAdapter.isJoined()&&r.channelAdapter.push(Ec.access_token,{access_token:n})})))}async _waitForAuthIfNeeded(){this._authPromise&&await this._authPromise}_setAuthSafely(e="general"){this._isManualToken()||this.setAuth().catch(t=>{this.log("error",`Error setting auth in ${e}`,t)})}_setupConnectionHandlers(){this.socketAdapter.onOpen(()=>{(this._authPromise||(this.accessToken&&!this.accessTokenValue?this.setAuth():Promise.resolve())).catch(t=>{this.log("error","error waiting for auth on connect",t)}),this.worker&&!this.workerRef&&this._startWorkerHeartbeat()}),this.socketAdapter.onClose(()=>{this.worker&&this.workerRef&&this._terminateWorker()}),this.socketAdapter.onMessage(e=>{e.ref&&e.ref===this._pendingWorkerHeartbeatRef&&(this._pendingWorkerHeartbeatRef=null)})}_handleNodeJsRaceCondition(){this.socketAdapter.isConnected()&&this.socketAdapter.getSocket().onConnOpen()}_wrapHeartbeatCallback(e){return(t,n)=>{t!=="disconnected"&&(t=="sent"&&this._setAuthSafely(),e&&e(t,n))}}_startWorkerHeartbeat(){this.workerUrl?this.log("worker",`starting worker for from ${this.workerUrl}`):this.log("worker","starting default worker");let e=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(e),this.workerRef.onerror=t=>{this.log("worker","worker error",t.message),this._terminateWorker(),this.disconnect()},this.workerRef.onmessage=t=>{t.data.event==="keepAlive"&&this.sendHeartbeat()},this.workerRef.postMessage({event:"start",interval:this.heartbeatIntervalMs})}_terminateWorker(){this.workerRef&&(this.log("worker","terminating worker"),this.workerRef.terminate(),this.workerRef=void 0)}_workerObjectUrl(e){let t;if(e)t=e;else{let n=new Blob([uy],{type:"application/javascript"});t=URL.createObjectURL(n)}return t}_initializeOptions(e){var t,n,s,r,a,o,l,c,h,d,u,f;this.worker=(t=e?.worker)!==null&&t!==void 0?t:!1,this.accessToken=(n=e?.accessToken)!==null&&n!==void 0?n:null;let m={};m.timeout=(s=e?.timeout)!==null&&s!==void 0?s:xp,m.heartbeatIntervalMs=(r=e?.heartbeatIntervalMs)!==null&&r!==void 0?r:Ip.HEARTBEAT_INTERVAL,this._disconnectOnEmptyChannelsAfterMs=(a=e?.disconnectOnEmptyChannelsAfterMs)!==null&&a!==void 0?a:2*((o=e?.heartbeatIntervalMs)!==null&&o!==void 0?o:Ip.HEARTBEAT_INTERVAL),m.transport=(l=e?.transport)!==null&&l!==void 0?l:gu.getWebSocketConstructor(),m.params=e?.params,m.logger=e?.logger,m.heartbeatCallback=this._wrapHeartbeatCallback(e?.heartbeatCallback),m.sessionStorage=(c=e?.sessionStorage)!==null&&c!==void 0?c:hy(),m.reconnectAfterMs=(h=e?.reconnectAfterMs)!==null&&h!==void 0?h:(y=>oy[y-1]||ly);let v,p,g=(d=e?.vsn)!==null&&d!==void 0?d:vp;switch(g){case wc:v=(y,E)=>E(JSON.stringify(y)),p=(y,E)=>E(JSON.parse(y));break;case _u:v=this.serializer.encode.bind(this.serializer),p=this.serializer.decode.bind(this.serializer);break;default:throw new Error(`Unsupported serializer version: ${g}`)}if(m.vsn=g,m.encode=(u=e?.encode)!==null&&u!==void 0?u:v,m.decode=(f=e?.decode)!==null&&f!==void 0?f:p,m.beforeReconnect=this._reconnectAuth.bind(this),(e?.logLevel||e?.log_level)&&(this.logLevel=e.logLevel||e.log_level,m.params=Object.assign(Object.assign({},m.params),{log_level:this.logLevel})),this.worker){if(typeof window<"u"&&!window.Worker)throw new Error("Web Worker is not supported");this.workerUrl=e?.workerUrl,m.autoSendHeartbeat=!this.worker}return m}async _reconnectAuth(){await this._waitForAuthIfNeeded(),this.isConnected()||this.connect()}};var dy={url:"https://tavsogczidzskufhnfwd.supabase.co",key:"sb_publishable_4dz_GhOfOZTeqgqUbBLXgQ_ZWikF5cY"},wu={verbunden:6e3,getrennt:2e3},ms=class extends Error{constructor(e,t=e){super(t),this.code=e}},Lc=class{#e;#n=null;constructor(e=dy){this.#e=e}async#t(e,t={}){let n;try{n=await fetch(`${this.#e.url}/rest/v1/${e}`,{...t,headers:{apikey:this.#e.key,"Content-Type":"application/json",...t.headers}})}catch(a){throw new ms("netz",String(a?.message??a))}let s=await n.text(),r=null;try{r=s?JSON.parse(s):null}catch{}if(!n.ok){let a=r?.message??`HTTP ${n.status}`;throw new ms(["voll","unbekannt","kein Platz"].includes(a)?a:"netz",a)}return r}#s(e,t){return this.#t(`rpc/${e}`,{method:"POST",body:JSON.stringify(t)})}erstelle(){return this.#s("erstelle_partie",{p_farbe:"w"})}beitrete(e){return this.#s("beitrete_partie",{p_code:e})}async lade(e){return(await this.#t(`partien?code=eq.${encodeURIComponent(e)}&select=*`))?.[0]??null}ziehe(e,t,n){let s={von:t.von,nach:t.nach};return t.umwandlung&&(s.umwandlung=t.umwandlung),this.#s("ziehe",{p_code:e.code,p_token:e.token,p_zug:s,p_anzahl:n})}gibAuf(e){return this.#s("gib_auf",{p_code:e.code,p_token:e.token})}neueRunde(e){return this.#s("neue_runde",{p_code:e.code,p_token:e.token})}beobachte(e,{stand:t,gegner:n,verbindung:s}){let r=e.farbe==="w"?"b":"w",a=!1,o=!1,l=null;try{this.#n??=new gr(`${this.#e.url.replace(/^http/,"ws")}/realtime/v1`,{params:{apikey:this.#e.key}}),l=this.#n.channel(`partie:${e.code}`,{config:{presence:{key:e.farbe}}}),l.on("postgres_changes",{event:"UPDATE",schema:"public",table:"partien",filter:`code=eq.${e.code}`},u=>{!o&&u?.new&&t(u.new)}).on("presence",{event:"sync"},()=>{o||n(Object.keys(l.presenceState()).includes(r))}).subscribe(u=>{o||(a=u==="SUBSCRIBED",a&&l.track({seit:Date.now()}).catch(()=>{}),s(a))})}catch(u){console.warn("Echtzeit nicht verf\xFCgbar, frage nur regelm\xE4\xDFig nach:",u)}let c=0,h=async()=>{if(!o){if(!document.hidden)try{let u=await this.lade(e.code);!o&&u&&t(u)}catch{}o||(c=setTimeout(h,a?wu.verbunden:wu.getrennt))}};c=setTimeout(h,wu.getrennt);let d=()=>{document.hidden||o||(clearTimeout(c),h())};return document.addEventListener("visibilitychange",d),()=>{o=!0,clearTimeout(c),document.removeEventListener("visibilitychange",d),l&&this.#n?.removeChannel(l).catch(()=>{})}}};var fy="ABCDEFGHJKMNPQRSTUVWXYZ23456789",py=new RegExp(`^[${fy}]{6}$`);var my=(i,e)=>i.von===e.von&&i.nach===e.nach&&(i.umwandlung??null)===(e.umwandlung??null);function Lp(i,e){let t=Math.min(i.length,e.length);for(let n=0;n<t;n++)if(!my(i[n],e[n]))return{art:"anders"};return i.length===e.length?{art:"gleich"}:e.length>i.length?{art:"weiter",neu:e.slice(t)}:e.length===0?{art:"anders"}:{art:"zurueck"}}function ka(i){if(typeof i!="string")return null;let e=i.lastIndexOf("#"),t=(e>=0?i.slice(e+1):i).replace(/\s+/g,"").toUpperCase();return py.test(t)?t:null}function Dp(i,e,t=({code:n,link:s})=>`Spiel REVI Schach 3D mit mir! \xD6ffne den Link \u2013 Code ${n}: ${s}`){let n=new URL(i);n.search="",n.hash=e;let s=n.toString();return{link:s,text:t({code:e,link:s})}}var Au="schach3d.einstellungen.v1",Np="schach3d.uhr.v1",gy=["gegenueber","weitergeben","frei"],Fp=["mensch","leicht","mittel","schwer"],Op=[0,5,10,15],_y="b",vy=550,Fa={get w(){return j("name.w")},get b(){return j("name.b")}},xy="https://metanoiaibiza.github.io/revi-schach/",Up=(()=>{try{return new URLSearchParams(location.search).get("profil")?.replace(/[^a-z0-9]/gi,"").slice(0,12)??""}catch{return""}})(),Eu=`schach3d.online.v1${Up?"."+Up:""}`,by={get patt(){return[j("ende.patt"),j("ende.patt.text")]},get"remis-wiederholung"(){return[j("ende.remis"),j("ende.wiederholung")]},get"remis-material"(){return[j("ende.remis"),j("ende.material")]},get"remis-50"(){return[j("ende.remis"),j("ende.50")]}},qi=(()=>{try{let i=window.localStorage;return i.getItem(Au),i}catch{return null}})();function yy(){try{let i=JSON.parse(qi?.getItem(Au)??"null");return{modus:gy.includes(i?.modus)?i.modus:"gegenueber",ton:i?.ton!==!1,gegner:Fp.includes(i?.gegner)?i.gegner:"mensch",uhr:Op.includes(i?.uhr)?i.uhr:0,glanz:i?.glanz!==!1,spiegel:i?.spiegel!==!1,held:i?.held!==!1,vibration:i?.vibration!==!1,guete:Number.isInteger(i?.guete)?Math.min(3,Math.max(0,i.guete)):0,sprache:fs.includes(i?.sprache)?i.sprache:lu()}}catch{return{modus:"gegenueber",ton:!0,gegner:"mensch",uhr:0,glanz:!0,spiegel:!0,held:!0,vibration:!0,guete:0,sprache:lu()}}}var Tu=i=>new Promise(e=>setTimeout(e,i));function kp(i){document.getElementById("laden").style.display="none",document.getElementById("fehlertext").textContent=i,document.getElementById("fehler").style.display="grid"}async function Sy(){let i=document.getElementById("buehne"),e=document.getElementById("brett"),t=new Mr(qi),n=t,s=yy();jt.an=s.ton,Cn.an=s.vibration,tp(s.sprache),document.title=j("produkt"),document.querySelector("#laden > div").innerHTML=`<b>${j("produkt")}</b>${j("laden")}`,document.querySelector("#fehler b").textContent=j("fehler.titel");let r=!1;try{r=sessionStorage.getItem("schach3d.ohneIntro")==="1",sessionStorage.removeItem("schach3d.ohneIntro")}catch{}let a;try{a=await Yf(e,window.__modellUrl??"figuren.json",window.__modellErsatz)}catch(B){throw console.warn("Szene konnte nicht erstellt werden:",B),kp(j("fehler.webgl")),B}e.addEventListener("webglcontextlost",B=>{B.preventDefault(),kp(j("fehler.kontext"))}),a.glanz=s.glanz,a.spiegel=s.spiegel,a.held=s.held,a.guete=s.guete-1,a.beiGuete=B=>{s.guete=B,x()};let o=new Mc,l=null,c=!1,h=!1,d=0,u=null,f=null,m=window.__onlineNetz??new Lc,v=a.symbolbilder(),p=()=>!f&&s.gegner!=="mensch",g=B=>p()&&B===_y,y=B=>!f&&s.modus==="gegenueber"&&B==="b"&&!p(),E=()=>!!(u||f?.aufgegeben||n.status().ende),M=()=>f?f.farbe:p()?"w":null,A=()=>f&&s.modus!=="frei"?"weitergeben":s.modus,x=()=>{try{qi?.setItem(Au,JSON.stringify(s))}catch{}},_=Kf(),b=new xi(s.uhr,_);try{let B=xi.aus(JSON.parse(qi?.getItem(Np)??"null"),_);B&&B.minuten===s.uhr&&n.zugliste().length>0&&(b=B)}catch{}let P=()=>Ze.zeigeUhr(b.aktiv?{w:b.rest("w"),b:b.rest("b"),laeuft:b.laeuft}:null);function C(){if(b.aktiv){n.zugliste().length>0&&!E()&&!Ze.menueOffen&&!document.hidden?b.starte(n.amZug()):b.halte();try{qi?.setItem(Np,JSON.stringify(b.zustand()))}catch{}}P()}function D(B){u=B,J(),Ze.brichUmwandlungAb(),l=null,C(),jt.ende(),I(),L(B==="w"?"b":"w",j("ende.zeit"))}function I(){let B=n.status(),le=n.zugliste();Ze.aktualisiere({amZug:n.amZug(),status:B,zeit:u,geschlagen:n.geschlagen(),vorteil:n.vorteil(),kannZurueck:le.length>0&&!u&&!f,partieLaeuft:le.length>0,modus:s.modus,gegner:s.gegner,uhr:s.uhr,ton:s.ton,glanz:a.glanz,spiegel:a.spiegel,held:a.held,vibration:Cn.moeglich?Cn.an:null,bilder:v,zuege:mp(le),online:f&&{code:f.code,farbe:f.farbe,gegnerBeigetreten:f.gegnerBeigetreten,gegnerDa:f.gegnerDa,wartet:f.wartet,netzFehler:f.netzFehler,aufgegeben:f.aufgegeben}}),a.markiere({gewaehlt:l,ziele:l?n.zielfelder(l):[],letzter:n.letzterZug(),schach:B.koenigsfeld})}function W(B=!1){let le=nc(A(),M()??n.amZug());le&&(B?(a.rig.gier=le.gier,a.rig.kipp=le.kipp):a.rig.setzeZiel(le),a.anfordern())}function L(B,le=j("ende.matt")){let Re=B?a.juble(B):0;if(!Re)return Y();Ze.kino({titel:le,text:j("kino.gewinnt",{name:Fa[B]})},Re+400),setTimeout(()=>{E()&&Y()},Re)}function X(){if(window.__ohneIntro||r){r=!1;return}let B=a.intro();B&&(Ze.vorspann([{text:j("intro.praesentiert"),ab:350,bis:Math.round(B*.27)},{titel:j("titel"),text:j("intro.text"),ab:Math.round(B*.42),bis:Math.round(B*.9)}],B),jt.intro(B,a.introLandungen))}function Y(){let B=n.status();if(u){let le=u==="w"?"b":"w";Ze.zeigeEnde(j("ende.zeit"),j("ende.gewinnt",{name:Fa[le]}),y(le))}else if(f?.aufgegeben){let le=f.aufgegeben===f.farbe;Ze.zeigeEnde(le?j("ende.aufgegeben"):j("ende.gewonnen"),le?j("ende.du.aufgegeben"):j("ende.freund.aufgegeben",{name:Fa[f.farbe]}),!1)}else B.ende==="matt"?Ze.zeigeEnde(j("ende.matt"),j("ende.gewinnt",{name:Fa[B.sieger]}),y(B.sieger)):B.ende&&Ze.zeigeEnde(...by[B.ende],!1)}async function q(B,le,Re){let Ve=n.ziehe(B,le,Re);if(!Ve)return!1;c=!0,l=null,C(),a.versteckeMarken();let k=a.wirdHeld(Ve);if(k){let nt=a.heldPlan(Ve);jt.held(nt),Cn.held(nt);let et=n.amZug()==="w"?"b":"w";Ze.kino({titel:`${j(`figur.${Ve.typ}`)} \xD7 ${j(`figur.${Ve.geschlagen.typ}`)}`,text:j(`angriff.${Ve.typ}`),klein:!0,kopfueber:y(et)},nt.dauer)}try{await a.spieleZug(Ve)}finally{a.abgleichen(n.figuren()),c=!1}let rt=n.status();if(u||(rt.ende?(jt.ende(),Cn.ende()):rt.schach?(jt.schach(),Cn.schach()):Ve.geschlagen&&!k?(jt.schlag(Ve.typ),Cn.schlag()):k||(jt.zug(Ve.typ),Cn.zug(Ve.typ))),I(),u)return!0;if(Ve.umwandlung&&a.verwandle(Ve.nach),rt.ende?(C(),L(rt.sieger)):(rt.schach&&a.zittere(rt.koenigsfeld),W(),V()),f?.ausstehend){let nt=f.ausstehend;f.ausstehend=null,Fe(nt)}return!0}async function ce(B,le){let Re=n.amZug(),Ve;if(le.umwandlung&&(Ve=await Ze.frageUmwandlung(Re,y(Re)),!Ve||E()))return;let k=n.zuege().length,rt=f;if(rt&&Re!==rt.farbe)return;let nt={von:B,nach:le.nach,umwandlung:Ve};rt&&(rt.wartet=!0);let et=q(B,le.nach,Ve);rt&&(n.zuege().length===k+1?gt(rt,nt,k):rt.wartet=!1),await et}async function V(){if(f||!g(n.amZug())||E()||c||h)return;let B=++d;h=!0,I();let[le]=await Promise.all([o.denke(n.fen(),s.gegner),Tu(vy)]);B===d&&(h=!1,(!le||!await q(le.von,le.nach,le.umwandlung))&&I())}function J(){d++,h=!1,o.abbrechen()}async function oe(B,le){if(a.introLaeuft){a.introUeberspringen(),Ze.kino(null),jt.introStopp();return}if(a.heldLaeuft){a.heldUeberspringen(),Ze.kino(null),jt.heldStopp(),Cn.stopp();return}if(c||Ze.dialogOffen)return;if(E())return Y();let Re=n.amZug();if(g(Re)||f&&Re!==f.farbe)return;let Ve=et=>!!et&&n.figuren().some(be=>be.feld===et&&be.farbe===Re),k=l?n.zielfelder(l):[],rt=k.find(et=>et.nach===B);if(rt)return ce(l,rt);if(Ve(B)){l=B===l?null:B,I(),l&&a.wackle(l);return}let nt=k.find(et=>et.nach===le);if(nt)return ce(l,nt);l=Ve(le)&&le!==l?le:null,I(),l&&a.wackle(l)}function Me(B,le){jt.wecken();let{figur:Re,boden:Ve}=a.feldBei(B,le);return oe(Re,Ve)}function Ue(){a.rig.zuruecksetzen(),a.rig.setzeZiel(nc(A(),M()??n.amZug())??nc("weitergeben",M()??"w")),a.anfordern()}function Q(){l=null,a.abgleichen(n.figuren()),C(),I(),W(),V()}let de=B=>{try{B?qi?.setItem(Eu,JSON.stringify({code:B.code,farbe:B.farbe,token:B.token})):qi?.removeItem(Eu)}catch{}},we=()=>{try{let B=JSON.parse(qi?.getItem(Eu)??"null");return B&&ka(B.code)===B.code&&["w","b"].includes(B.farbe)&&typeof B.token=="string"?B:null}catch{return null}},Ae={get voll(){return[j("netz.voll"),j("netz.voll.text")]},get unbekannt(){return[j("netz.unbekannt"),j("netz.unbekannt.text")]},get"kein Platz"(){return[j("netz.platz"),j("netz.platz.text")]},get netz(){return[j("netz.aus"),j("netz.aus.text")]}},_e=B=>{console.warn("Online:",B),Ze.meldung(...Ae[B?.code]??Ae.netz)};async function Fe(B){let le=f;if(!le||B?.code!==le.code||!Array.isArray(B.zuege))return;if(le.netzFehler=!1,c){le.ausstehend=B;return}le.gegnerBeigetreten||=!!B.gast_da;let Re=le.runde!=null&&B.runde!==le.runde;le.runde=B.runde;let Ve=le.aufgegeben;le.aufgegeben=B.aufgegeben??null;let k=Lp(n.zuege(),B.zuege);if(k.art==="weiter"&&k.neu.length===1&&!Re){let rt=k.neu[0];if(await q(rt.von,rt.nach,rt.umwandlung??void 0))return}k.art!=="gleich"&&!(k.art==="zurueck"&&le.wartet)&&le===f&&(Ze.brichUmwandlungAb(),n.setzeZuege(B.zuege)||console.warn("Stand vom Server ist keine g\xFCltige Partie:",B.zuege),Q(),Re&&jt.zug()),I(),le.aufgegeben&&!Ve&&(jt.ende(),L(le.aufgegeben==="w"?"b":"w",j("ende.aufgegeben")))}async function gt(B,le,Re){B.wartet=!0,I();for(let Ve=0;B===f;Ve++)try{let k=await m.ziehe(B,le,Re);B.wartet=!1,B.netzFehler=!1,k?.ok||Fe({code:B.code,zuege:k?.zuege??[],aufgegeben:k?.aufgegeben,runde:k?.runde??B.runde,gast_da:!0}),I();return}catch(k){if(k instanceof ms&&k.code!=="netz"){B.wartet=!1,_e(k);return}B.netzFehler=!0,I(),await Tu(Math.min(8e3,1e3*2**Ve))}}async function ke(B){f&&lt(!1),J(),Ze.brichUmwandlungAb(),de(B),f={code:B.code,farbe:B.farbe,token:B.token,gegnerBeigetreten:B.farbe==="b",gegnerDa:!1,aufgegeben:null,runde:null,wartet:!1,netzFehler:!1,ausstehend:null,abmelden:null};let le=f;n=new Mr(null),u=null,b=new xi(0,_);try{location.hash!=="#"+B.code&&history.replaceState(null,"","#"+B.code)}catch{}Q(),le.abmelden=m.beobachte(B,{stand:Re=>Fe(Re),gegner:Re=>{le.gegnerDa=Re,Re&&(le.gegnerBeigetreten=!0),I()},verbindung:()=>I()});try{let Re=await m.lade(B.code);if(le!==f)return;if(!Re){lt(),_e(new ms("unbekannt"));return}await Fe(Re)}catch{le===f&&(le.netzFehler=!0,I())}}function lt(B=!0){if(f&&(f.abmelden?.(),f=null,!!B)){de(null);try{history.replaceState(null,"",location.pathname+location.search)}catch{}n=t,u=null,b=new xi(s.uhr,_),Q()}}async function ht(B){let le=we();if(le?.code===B)return ke(le);if(f?.code!==B)try{let Re=await m.beitrete(B);await ke(Re),Ze.meldung(j("drin.titel"),j("drin.text",{name:Fa[Re.farbe],start:Re.farbe==="w"?j("drin.du"):j("drin.freund")}))}catch(Re){_e(Re)}}function Ye(B){let le=xy;try{let Re=location.hostname;location.protocol==="https:"&&Re!=="appassets.androidplatform.net"&&!Re.endsWith("claudeusercontent.com")&&!Re.endsWith("claude.ai")&&(le=location.origin+location.pathname)}catch{}return Dp(le,B,Re=>j("einladung.nachricht",{...Re,produkt:j("produkt")}))}async function Rt(B){let{link:le,text:Re}=Ye(B);try{if(window.AndroidApp?.teileMit)return window.AndroidApp.teileMit(Re,j("einladung.waehler")),"geteilt";if(window.AndroidApp?.teile)return window.AndroidApp.teile(Re),"geteilt"}catch{}if(navigator.share)try{return await navigator.share({title:j("produkt"),text:j("einladung.kurz",{produkt:j("produkt")}),url:le}),"geteilt"}catch(Ve){if(Ve?.name==="AbortError")return"abgebrochen"}return wt(le)}async function wt(B){try{return await navigator.clipboard.writeText(B),"kopiert"}catch{try{let le=Object.assign(document.createElement("textarea"),{value:B});le.setAttribute("readonly",""),le.style.cssText="position:fixed;opacity:0",document.body.append(le),le.select();let Re=document.execCommand("copy");return le.remove(),Re?"kopiert":"fehlgeschlagen"}catch{return"fehlgeschlagen"}}}let Ze=rp(document.getElementById("hud"),{zurueck(){if(!(c||u||f)){if(J(),!n.zurueck())return I();g(n.amZug())&&n.zugliste().length>0&&n.zurueck(),jt.zug(),Q()}},neu(){if(!c){if(f){let B=f;m.neueRunde(B).then(()=>m.lade(B.code)).then(le=>le&&Fe(le)).catch(_e);return}J(),n.neu(),u=null,b=new xi(s.uhr,_),Q(),Ze.kino(null),jt.introStopp(),X()}},ansicht(B){s.modus=B,x(),I(),W()},gegner(B){!Fp.includes(B)||B===s.gegner||(J(),s.gegner=B,x(),I(),W(),V())},uhr(B){!Op.includes(B)||B===s.uhr||(s.uhr=B,x(),b=new xi(B,_),u=null,C(),I(),V())},menue:()=>C(),async onlineErstellen(){try{let B=await m.erstelle();await ke(B),Ze.zeigeEinladung(Ye(B.code))}catch(B){_e(B)}},onlineBeitreten(B){let le=ka(B);return le?ht(le):Ze.meldung(j("code.ungueltig"),j("code.ungueltig.text"))},einladen:()=>f&&Ze.zeigeEinladung(Ye(f.code)),teilen:()=>f?Rt(f.code):Promise.resolve("fehlgeschlagen"),kopieren:()=>f?wt(Ye(f.code).link):Promise.resolve("fehlgeschlagen"),aufgeben(){if(!f||E())return;let B=f;m.gibAuf(B).then(()=>m.lade(B.code)).then(le=>le&&Fe(le)).catch(_e)},onlineVerlassen:()=>lt(),sprache(B){if(fs.includes(B)){s.sprache=B,x();try{sessionStorage.setItem("schach3d.ohneIntro","1")}catch{}location.reload()}},vibration(B){s.vibration=Cn.an=B,Cn.tipp(),x(),I()},held(B){s.held=B,a.held=B,x(),I()},spiegel(B){s.spiegel=B,a.spiegel=B,x(),I()},glanz(B){s.glanz=B,a.glanz=B,x(),I()},ansichtZurueck:Ue,ton(B){s.ton=B,jt.an=B,B&&jt.zug(),x(),I()},vollbild(){try{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())?.catch?.(()=>{})}catch{}}});Zf(e,{tipp:Me,doppeltipp(B,le){let{figur:Re,boden:Ve}=a.feldBei(B,le);Re||Ve?Me(B,le):Ue()},ziehen(B,le){a.rig.drehe(B,le),a.anfordern()},zoom(B){a.rig.zoome(B),a.anfordern()},verschieben(B,le){a.rig.verschiebe(B,le),a.anfordern()}});function pt(){let B=i.getBoundingClientRect();a.rand=Ze.raender(),a.groesse(B.width,B.height,window.devicePixelRatio)}new ResizeObserver(pt).observe(i),window.addEventListener("orientationchange",pt),setInterval(()=>{if(_(),!b.aktiv)return;b.laeuft&&P();let B=E()?null:b.abgelaufen();B&&D(B)},200),document.addEventListener("visibilitychange",C),window.addEventListener("pagehide",C),a.abgleichen(n.figuren()),I(),C(),W(!0),pt(),I(),document.getElementById("laden").style.display="none",n.status().ende?Y():X(),V();let ln=ka(location.hash);return ln?ht(ln):we()&&ke(we()),window.addEventListener("hashchange",()=>{let B=ka(location.hash);B&&B!==f?.code&&ht(B)}),{get spiel(){return n},szene:a,einst:s,gegner:o,online:()=>f&&{code:f.code,farbe:f.farbe,gegnerDa:f.gegnerDa,gegnerBeigetreten:f.gegnerBeigetreten,wartet:f.wartet,aufgegeben:f.aufgegeben},uhr:()=>b,tippeFeld:B=>oe(null,B),intro:()=>{window.__ohneIntro=!1,X()},async ruhig(){for(;c||a.beschaeftigt||h||f?.wartet;)await Tu(20)}}}var Bp=Sy();window.__schach={fertig:Bp};Bp.then(i=>Object.defineProperties(window.__schach,Object.getOwnPropertyDescriptors(i)),()=>{});
