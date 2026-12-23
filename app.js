function Fp(i){return i!==null?{comment:i,variations:[]}:{variations:[]}}function Op(i,e,t,n,s){let r={move:i,variations:s};return e&&(r.suffix=e),t&&(r.nag=t),n!==null&&(r.comment=n),r}function kp(...i){let[e,...t]=i,n=e;for(let s of t)s!==null&&(n.variations=[s,...s.variations],s.variations=[],n=s);return e}function Bp(i,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){let n=t.variations[0];if(!n){t.comment=e.marker.comment;break}t=n}}return{headers:i,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function zp(i,e){function t(){this.constructor=i}t.prototype=e.prototype,i.prototype=new t}function xs(i,e,t,n){var s=Error.call(this,i);return Object.setPrototypeOf&&Object.setPrototypeOf(s,xs.prototype),s.expected=e,s.found=t,s.location=n,s.name="SyntaxError",s}zp(xs,Error);function Pc(i,e,t){return t=t||" ",i.length>e?i:(e-=i.length,t+=t.repeat(e),i+t.slice(0,e))}xs.prototype.format=function(i){var e="Error: "+this.message;if(this.location){var t=null,n;for(n=0;n<i.length;n++)if(i[n].source===this.location.source){t=i[n].text.split(/\r\n|\n|\r/g);break}var s=this.location.start,r=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(s):s,a=this.location.source+":"+r.line+":"+r.column;if(t){var o=this.location.end,l=Pc("",r.line.toString().length," "),c=t[s.line-1],h=s.line===o.line?o.column:c.length+1,d=h-s.column||1;e+=`
 --> `+a+`
`+l+` |
`+r.line+" | "+c+`
`+l+" | "+Pc("",s.column-1," ")+Pc("",d,"^")}else e+=`
 at `+a}return e};xs.buildMessage=function(i,e){var t={literal:function(c){return'"'+s(c.text)+'"'},class:function(c){var h=c.parts.map(function(d){return Array.isArray(d)?r(d[0])+"-"+r(d[1]):r(d)});return"["+(c.inverted?"^":"")+h.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(c){return c.description}};function n(c){return c.charCodeAt(0).toString(16).toUpperCase()}function s(c){return c.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function r(c){return c.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(h){return"\\x0"+n(h)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(h){return"\\x"+n(h)})}function a(c){return t[c.type](c)}function o(c){var h=c.map(a),d,u;if(h.sort(),h.length>0){for(d=1,u=1;d<h.length;d++)h[d-1]!==h[d]&&(h[u]=h[d],u++);h.length=u}switch(h.length){case 1:return h[0];case 2:return h[0]+" or "+h[1];default:return h.slice(0,-1).join(", ")+", or "+h[h.length-1]}}function l(c){return c?'"'+s(c)+'"':"end of input"}return"Expected "+o(i)+" but "+l(e)+" found."};function Vp(i,e){e=e!==void 0?e:{};var t={},n=e.grammarSource,s={pgn:gs},r=gs,a="[",o='"',l="]",c=".",h="O-O-O",d="O-O",u="0-0-0",f="0-0",m="$",v="{",p="}",g=";",x="(",T=")",w="1-0",y="0-1",S="1/2-1/2",_="*",b=/^[a-zA-Z]/,P=/^[^"]/,C=/^[0-9]/,D=/^[.]/,I=/^[a-zA-Z1-8\-=]/,W=/^[+#]/,L=/^[!?]/,X=/^[^}]/,Z=/^[^\r\n]/,$=/^[ \t\r\n]/,le=en("tag pair"),V=it("[",!1),K=it('"',!1),oe=it("]",!1),Me=en("tag name"),Ue=kt([["a","z"],["A","Z"]],!1,!1),Q=en("tag value"),de=kt(['"'],!0,!1),we=en("move number"),Ae=kt([["0","9"]],!1,!1),_e=it(".",!1),Oe=kt(["."],!1,!1),gt=en("standard algebraic notation"),Fe=it("O-O-O",!1),lt=it("O-O",!1),ht=it("0-0-0",!1),Ze=it("0-0",!1),Rt=kt([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),wt=kt(["+","#"],!1,!1),je=en("suffix annotation"),pt=kt(["!","?"],!1,!1),ln=en("NAG"),B=it("$",!1),ce=en("brace comment"),Re=it("{",!1),Ve=kt(["}"],!0,!1),F=it("}",!1),rt=en("rest of line comment"),nt=it(";",!1),et=kt(["\r",`
`],!0,!1),ye=en("variation"),It=it("(",!1),ke=it(")",!1),We=en("game termination marker"),R=it("1-0",!1),M=it("0-1",!1),q=it("1/2-1/2",!1),ue=it("*",!1),ae=en("whitespace"),me=kt([" ","	","\r",`
`],!1,!1),be=function(A,O){return Bp(A,O)},ne=function(A){return Object.fromEntries(A)},ie=function(A,O){return[A,O]},ve=function(A,O){return{root:A,marker:O}},N=function(A,O){return kp(Fp(A),...O.flat())},re=function(A,O,z,ee,se){return Op(A,O,z,ee,se)},te=function(A){return A},xe=function(A){return A.replace(/[\r\n]+/g," ")},fe=function(A){return A.trim()},ge=function(A){return A},Le=function(A,O){return{result:A,comment:O}},H=e.peg$currPos|0,he=[{line:1,column:1}],Ce=H,Xe=e.peg$maxFailExpected||[],j=e.peg$silentFails|0,ct;if(e.startRule){if(!(e.startRule in s))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');r=s[e.startRule]}function it(A,O){return{type:"literal",text:A,ignoreCase:O}}function kt(A,O,z){return{type:"class",parts:A,inverted:O,ignoreCase:z}}function Oa(){return{type:"end"}}function en(A){return{type:"other",description:A}}function ka(A){var O=he[A],z;if(O)return O;if(A>=he.length)z=he.length-1;else for(z=A;!he[--z];);for(O=he[z],O={line:O.line,column:O.column};z<A;)i.charCodeAt(z)===10?(O.line++,O.column=1):O.column++,z++;return he[A]=O,O}function _r(A,O,z){var ee=ka(A),se=ka(O),pe={source:n,start:{offset:A,line:ee.line,column:ee.column},end:{offset:O,line:se.line,column:se.column}};return pe}function Ne(A){H<Ce||(H>Ce&&(Ce=H,Xe=[]),Xe.push(A))}function ti(A,O,z){return new xs(xs.buildMessage(A,O),A,O,z)}function gs(){var A,O,z;return A=H,O=Ba(),z=Va(),A=be(O,z),A}function Ba(){var A,O,z;for(A=H,O=[],z=vr();z!==t;)O.push(z),z=vr();return z=G(),A=ne(O),A}function vr(){var A,O,z,ee,se,pe,Be;return j++,A=H,G(),i.charCodeAt(H)===91?(O=a,H++):(O=t,j===0&&Ne(V)),O!==t?(G(),z=_s(),z!==t?(G(),i.charCodeAt(H)===34?(ee=o,H++):(ee=t,j===0&&Ne(K)),ee!==t?(se=za(),i.charCodeAt(H)===34?(pe=o,H++):(pe=t,j===0&&Ne(K)),pe!==t?(G(),i.charCodeAt(H)===93?(Be=l,H++):(Be=t,j===0&&Ne(oe)),Be!==t?A=ie(z,se):(H=A,A=t)):(H=A,A=t)):(H=A,A=t)):(H=A,A=t)):(H=A,A=t),j--,A===t&&j===0&&Ne(le),A}function _s(){var A,O,z;if(j++,A=H,O=[],z=i.charAt(H),b.test(z)?H++:(z=t,j===0&&Ne(Ue)),z!==t)for(;z!==t;)O.push(z),z=i.charAt(H),b.test(z)?H++:(z=t,j===0&&Ne(Ue));else O=t;return O!==t?A=i.substring(A,H):A=O,j--,A===t&&(O=t,j===0&&Ne(Me)),A}function za(){var A,O,z;for(j++,A=H,O=[],z=i.charAt(H),P.test(z)?H++:(z=t,j===0&&Ne(de));z!==t;)O.push(z),z=i.charAt(H),P.test(z)?H++:(z=t,j===0&&Ne(de));return A=i.substring(A,H),j--,O=t,j===0&&Ne(Q),A}function Va(){var A,O,z;return A=H,O=bi(),G(),z=J(),z===t&&(z=null),G(),A=ve(O,z),A}function bi(){var A,O,z,ee;for(A=H,O=xr(),O===t&&(O=null),z=[],ee=Ga();ee!==t;)z.push(ee),ee=Ga();return A=N(O,z),A}function Ga(){var A,O,z,ee,se,pe,Be,Ke;if(A=H,G(),Ha(),G(),O=Wa(),O!==t){for(z=Rc(),z===t&&(z=null),ee=[],se=Xa();se!==t;)ee.push(se),se=Xa();for(se=G(),pe=xr(),pe===t&&(pe=null),Be=[],Ke=k();Ke!==t;)Be.push(Ke),Ke=k();A=re(O,z,ee,pe,Be)}else H=A,A=t;return A}function Ha(){var A,O,z,ee,se,pe;for(j++,A=H,O=[],z=i.charAt(H),C.test(z)?H++:(z=t,j===0&&Ne(Ae));z!==t;)O.push(z),z=i.charAt(H),C.test(z)?H++:(z=t,j===0&&Ne(Ae));if(i.charCodeAt(H)===46?(z=c,H++):(z=t,j===0&&Ne(_e)),z!==t){for(ee=G(),se=[],pe=i.charAt(H),D.test(pe)?H++:(pe=t,j===0&&Ne(Oe));pe!==t;)se.push(pe),pe=i.charAt(H),D.test(pe)?H++:(pe=t,j===0&&Ne(Oe));O=[O,z,ee,se],A=O}else H=A,A=t;return j--,A===t&&(O=t,j===0&&Ne(we)),A}function Wa(){var A,O,z,ee,se,pe;if(j++,A=H,O=H,i.substr(H,5)===h?(z=h,H+=5):(z=t,j===0&&Ne(Fe)),z===t&&(i.substr(H,3)===d?(z=d,H+=3):(z=t,j===0&&Ne(lt)),z===t&&(i.substr(H,5)===u?(z=u,H+=5):(z=t,j===0&&Ne(ht)),z===t&&(i.substr(H,3)===f?(z=f,H+=3):(z=t,j===0&&Ne(Ze)),z===t))))if(z=H,ee=i.charAt(H),b.test(ee)?H++:(ee=t,j===0&&Ne(Ue)),ee!==t){if(se=[],pe=i.charAt(H),I.test(pe)?H++:(pe=t,j===0&&Ne(Rt)),pe!==t)for(;pe!==t;)se.push(pe),pe=i.charAt(H),I.test(pe)?H++:(pe=t,j===0&&Ne(Rt));else se=t;se!==t?(ee=[ee,se],z=ee):(H=z,z=t)}else H=z,z=t;return z!==t?(ee=i.charAt(H),W.test(ee)?H++:(ee=t,j===0&&Ne(wt)),ee===t&&(ee=null),z=[z,ee],O=z):(H=O,O=t),O!==t?A=i.substring(A,H):A=O,j--,A===t&&(O=t,j===0&&Ne(gt)),A}function Rc(){var A,O,z;for(j++,A=H,O=[],z=i.charAt(H),L.test(z)?H++:(z=t,j===0&&Ne(pt));z!==t;)O.push(z),O.length>=2?z=t:(z=i.charAt(H),L.test(z)?H++:(z=t,j===0&&Ne(pt)));return O.length<1?(H=A,A=t):A=O,j--,A===t&&(O=t,j===0&&Ne(je)),A}function Xa(){var A,O,z,ee,se;if(j++,A=H,G(),i.charCodeAt(H)===36?(O=m,H++):(O=t,j===0&&Ne(B)),O!==t){if(z=H,ee=[],se=i.charAt(H),C.test(se)?H++:(se=t,j===0&&Ne(Ae)),se!==t)for(;se!==t;)ee.push(se),se=i.charAt(H),C.test(se)?H++:(se=t,j===0&&Ne(Ae));else ee=t;ee!==t?z=i.substring(z,H):z=ee,z!==t?A=te(z):(H=A,A=t)}else H=A,A=t;return j--,A===t&&j===0&&Ne(ln),A}function xr(){var A;return A=qa(),A===t&&(A=E()),A}function qa(){var A,O,z,ee,se;if(j++,A=H,i.charCodeAt(H)===123?(O=v,H++):(O=t,j===0&&Ne(Re)),O!==t){for(z=H,ee=[],se=i.charAt(H),X.test(se)?H++:(se=t,j===0&&Ne(Ve));se!==t;)ee.push(se),se=i.charAt(H),X.test(se)?H++:(se=t,j===0&&Ne(Ve));z=i.substring(z,H),i.charCodeAt(H)===125?(ee=p,H++):(ee=t,j===0&&Ne(F)),ee!==t?A=xe(z):(H=A,A=t)}else H=A,A=t;return j--,A===t&&(O=t,j===0&&Ne(ce)),A}function E(){var A,O,z,ee,se;if(j++,A=H,i.charCodeAt(H)===59?(O=g,H++):(O=t,j===0&&Ne(nt)),O!==t){for(z=H,ee=[],se=i.charAt(H),Z.test(se)?H++:(se=t,j===0&&Ne(et));se!==t;)ee.push(se),se=i.charAt(H),Z.test(se)?H++:(se=t,j===0&&Ne(et));z=i.substring(z,H),A=fe(z)}else H=A,A=t;return j--,A===t&&(O=t,j===0&&Ne(rt)),A}function k(){var A,O,z,ee;return j++,A=H,G(),i.charCodeAt(H)===40?(O=x,H++):(O=t,j===0&&Ne(It)),O!==t?(z=bi(),z!==t?(G(),i.charCodeAt(H)===41?(ee=T,H++):(ee=t,j===0&&Ne(ke)),ee!==t?A=ge(z):(H=A,A=t)):(H=A,A=t)):(H=A,A=t),j--,A===t&&j===0&&Ne(ye),A}function J(){var A,O,z;return j++,A=H,i.substr(H,3)===w?(O=w,H+=3):(O=t,j===0&&Ne(R)),O===t&&(i.substr(H,3)===y?(O=y,H+=3):(O=t,j===0&&Ne(M)),O===t&&(i.substr(H,7)===S?(O=S,H+=7):(O=t,j===0&&Ne(q)),O===t&&(i.charCodeAt(H)===42?(O=_,H++):(O=t,j===0&&Ne(ue))))),O!==t?(G(),z=xr(),z===t&&(z=null),A=Le(O,z)):(H=A,A=t),j--,A===t&&(O=t,j===0&&Ne(We)),A}function G(){var A,O;for(j++,A=[],O=i.charAt(H),$.test(O)?H++:(O=t,j===0&&Ne(me));O!==t;)A.push(O),O=i.charAt(H),$.test(O)?H++:(O=t,j===0&&Ne(me));return j--,O=t,j===0&&Ne(ae),A}if(ct=r(),e.peg$library)return{peg$result:ct,peg$currPos:H,peg$FAILED:t,peg$maxFailExpected:Xe,peg$maxFailPos:Ce};if(ct!==t&&H===i.length)return ct;throw ct!==t&&H<i.length&&Ne(Oa()),ti(Xe,Ce<i.length?i.charAt(Ce):null,Ce<i.length?_r(Ce,Ce+1):_r(Ce,Ce))}var Za=0xffffffffffffffffn;function Ic(i,e){return(i<<e|i>>64n-e)&0xffffffffffffffffn}function Eu(i,e){return i*e&Za}function Gp(i){return function(){let e=BigInt(i&Za),t=BigInt(i>>64n&Za),n=Eu(Ic(Eu(e,5n),7n),9n);return t^=e,e=(Ic(e,24n)^t^t<<16n)&Za,t=Ic(t,37n),i=t<<64n|e,n}}var Ka=Gp(0xa187eb39cdcaed8f31c4b365b102e01en),Hp=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>Ka()))),Wp=Array.from({length:8},()=>Ka()),Xp=Array.from({length:16},()=>Ka()),Lc=Ka(),sn="w",gn="b",Ut="p",Oc="n",ja="b",br="r",Ei="q",Bt="k",Dc="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",vs=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){let{color:n,piece:s,from:r,to:a,flags:o,captured:l,promotion:c}=t,h=qt(r),d=qt(a);this.color=n,this.piece=s,this.from=h,this.to=d,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=h+d,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(let u in qe)qe[u]&o&&(this.flags+=Zi[u]);l&&(this.captured=l),c&&(this.promotion=c,this.lan+=c)}isCapture(){return this.flags.indexOf(Zi.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(Zi.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(Zi.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(Zi.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(Zi.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(Zi.BIG_PAWN)>-1}},jt=-1,Zi={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var qe={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},kc={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},qp={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},$p={...kc,...qp},Ge={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},Nc={b:[16,32,17,15],w:[-16,-32,-17,-15]},Tu={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},Yp=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],Zp=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],jp={p:1,n:2,b:4,r:8,q:16,k:32},Kp="pnbrqkPNBRQK",Au=[Oc,ja,br,Ei],Jp=7,Qp=6,em=1,tm=0,Ya={[Bt]:qe.KSIDE_CASTLE,[Ei]:qe.QSIDE_CASTLE},Mi={w:[{square:Ge.a1,flag:qe.QSIDE_CASTLE},{square:Ge.h1,flag:qe.KSIDE_CASTLE}],b:[{square:Ge.a8,flag:qe.QSIDE_CASTLE},{square:Ge.h8,flag:qe.KSIDE_CASTLE}]},nm={b:em,w:Qp},Uc="--";function ji(i){return i>>4}function Sr(i){return i&15}function Ru(i){return"0123456789".indexOf(i)!==-1}function qt(i){let e=Sr(i),t=ji(i);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function yr(i){return i===sn?gn:sn}function im(i){let e=i.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let n=parseInt(e[4],10);if(isNaN(n)||n<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let s=e[0].split("/");if(s.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let a=0;a<s.length;a++){let o=0,l=!1;for(let c=0;c<s[a].length;c++)if(Ru(s[a][c])){if(l)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};o+=parseInt(s[a][c],10),l=!0}else{if(!/^[prnbqkPRNBQK]$/.test(s[a][c]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};o+=1,l=!1}if(o!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let r=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:a,regex:o}of r){if(!o.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${a} king`};if((e[0].match(o)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${a} kings`}}return Array.from(s[0]+s[7]).some(a=>a.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function sm(i,e){let t=i.from,n=i.to,s=i.piece,r=0,a=0,o=0;for(let l=0,c=e.length;l<c;l++){let h=e[l].from,d=e[l].to,u=e[l].piece;s===u&&t!==h&&n===d&&(r++,ji(t)===ji(h)&&a++,Sr(t)===Sr(h)&&o++)}return r>0?a>0&&o>0?qt(t):o>0?qt(t).charAt(1):qt(t).charAt(0):""}function wi(i,e,t,n,s,r=void 0,a=qe.NORMAL){let o=ji(n);if(s===Ut&&(o===Jp||o===tm))for(let l=0;l<Au.length;l++){let c=Au[l];i.push({color:e,from:t,to:n,piece:s,captured:r,promotion:c,flags:a|qe.PROMOTION})}else i.push({color:e,from:t,to:n,piece:s,captured:r,flags:a})}function Cu(i){let e=i.charAt(0);return e>="a"&&e<="h"?i.match(/[a-h]\d.*[a-h]\d/)?void 0:Ut:(e=e.toLowerCase(),e==="o"?Bt:e)}function Fc(i){return i.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var Pn=class{_board=new Array(128);_turn=sn;_header={};_kings={w:jt,b:jt};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=Dc,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:jt,b:jt},this._turn=sn,this._castling={w:0,b:0},this._epSquare=jt,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...$p},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:n=!1}={}){let s=e.split(/\s+/);if(s.length>=2&&s.length<6){let o=["-","-","0","1"];e=s.concat(o.slice(-(6-s.length))).join(" ")}if(s=e.split(/\s+/),!t){let{ok:o,error:l}=im(e);if(!o)throw new Error(l)}let r=s[0],a=0;this.clear({preserveHeaders:n});for(let o=0;o<r.length;o++){let l=r.charAt(o);if(l==="/")a+=8;else if(Ru(l))a+=parseInt(l,10);else{let c=l<"a"?sn:gn;this._put({type:l.toLowerCase(),color:c},qt(a)),a++}}this._turn=s[1],s[2].indexOf("K")>-1&&(this._castling.w|=qe.KSIDE_CASTLE),s[2].indexOf("Q")>-1&&(this._castling.w|=qe.QSIDE_CASTLE),s[2].indexOf("k")>-1&&(this._castling.b|=qe.KSIDE_CASTLE),s[2].indexOf("q")>-1&&(this._castling.b|=qe.QSIDE_CASTLE),this._epSquare=s[3]==="-"?jt:Ge[s[3]],this._halfMoves=parseInt(s[4],10),this._moveNumber=parseInt(s[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,n="";for(let a=Ge.a8;a<=Ge.h1;a++){if(this._board[a]){t>0&&(n+=t,t=0);let{color:o,type:l}=this._board[a];n+=o===sn?l.toUpperCase():l.toLowerCase()}else t++;a+1&136&&(t>0&&(n+=t),a!==Ge.h1&&(n+="/"),t=0,a+=8)}let s="";this._castling[sn]&qe.KSIDE_CASTLE&&(s+="K"),this._castling[sn]&qe.QSIDE_CASTLE&&(s+="Q"),this._castling[gn]&qe.KSIDE_CASTLE&&(s+="k"),this._castling[gn]&qe.QSIDE_CASTLE&&(s+="q"),s=s||"-";let r="-";if(this._epSquare!==jt)if(e)r=qt(this._epSquare);else{let a=this._epSquare+(this._turn===sn?16:-16),o=[a+1,a-1];for(let l of o){if(l&136)continue;let c=this._turn;if(this._board[l]?.color===c&&this._board[l]?.type===Ut){this._makeMove({color:c,from:l,to:this._epSquare,piece:Ut,captured:Ut,flags:qe.EP_CAPTURE});let h=!this._isKingAttacked(c);if(this._undoMove(),h){r=qt(this._epSquare);break}}}}return[n,this._turn,s,r,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;let{color:t,type:n}=this._board[e],s={w:0,b:1}[t],r={p:0,n:1,b:2,r:3,q:4,k:5}[n];return Hp[s][r][e]}_epKey(){return this._epSquare===jt?0n:Wp[this._epSquare&7]}_castlingKey(){let e=this._castling.w>>5|this._castling.b>>3;return Xp[e]}_computeHash(){let e=0n;for(let t=Ge.a8;t<=Ge.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=Lc),e}_updateSetup(e){this._history.length>0||(e!==Dc?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(Dc)}get(e){return this._board[Ge[e]]}findPiece(e){let t=[];for(let n=Ge.a8;n<=Ge.h1;n++){if(n&136){n+=7;continue}!this._board[n]||this._board[n]?.color!==e.color||this._board[n].color===e.color&&this._board[n].type===e.type&&t.push(qt(n))}return t}put({type:e,color:t},n){return this._put({type:e,color:t},n)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},n){if(Kp.indexOf(e.toLowerCase())===-1||!(n in Ge))return!1;let s=Ge[n];if(e==Bt&&!(this._kings[t]==jt||this._kings[t]==s))return!1;let r=this._board[s];return r&&r.type===Bt&&(this._kings[r.color]=jt),this._set(s,{type:e,color:t}),e===Bt&&(this._kings[t]=s),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){let t=this.get(e);return this._clear(Ge[e]),t&&t.type===Bt&&(this._kings[t.color]=jt),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();let e=this._board[Ge.e1]?.type===Bt&&this._board[Ge.e1]?.color===sn,t=this._board[Ge.e8]?.type===Bt&&this._board[Ge.e8]?.color===gn;(!e||this._board[Ge.a1]?.type!==br||this._board[Ge.a1]?.color!==sn)&&(this._castling.w&=-65),(!e||this._board[Ge.h1]?.type!==br||this._board[Ge.h1]?.color!==sn)&&(this._castling.w&=-33),(!t||this._board[Ge.a8]?.type!==br||this._board[Ge.a8]?.color!==gn)&&(this._castling.b&=-65),(!t||this._board[Ge.h8]?.type!==br||this._board[Ge.h8]?.color!==gn)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===jt)return;let e=this._epSquare+(this._turn===sn?-16:16),t=this._epSquare+(this._turn===sn?16:-16),n=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==yr(this._turn)||this._board[t]?.type!==Ut){this._hash^=this._epKey(),this._epSquare=jt;return}let s=r=>!(r&136)&&this._board[r]?.color===this._turn&&this._board[r]?.type===Ut;n.some(s)||(this._hash^=this._epKey(),this._epSquare=jt)}_attacked(e,t,n){let s=[];for(let r=Ge.a8;r<=Ge.h1;r++){if(r&136){r+=7;continue}if(this._board[r]===void 0||this._board[r].color!==e)continue;let a=this._board[r],o=r-t;if(o===0)continue;let l=o+119;if(Yp[l]&jp[a.type]){if(a.type===Ut){if(o>0&&a.color===sn||o<=0&&a.color===gn)if(n)s.push(qt(r));else return!0;continue}if(a.type==="n"||a.type==="k")if(n){s.push(qt(r));continue}else return!0;let c=Zp[l],h=r+c,d=!1;for(;h!==t;){if(this._board[h]!=null){d=!0;break}h+=c}if(!d)if(n){s.push(qt(r));continue}else return!0}}return n?s:!1}attackers(e,t){return t?this._attacked(t,Ge[e],!0):this._attacked(this._turn,Ge[e],!0)}_isKingAttacked(e){let t=this._kings[e];return t===-1?!1:this._attacked(yr(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,Ge[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let e={b:0,n:0,r:0,q:0,k:0,p:0},t=[],n=0,s=0;for(let r=Ge.a8;r<=Ge.h1;r++){if(s=(s+1)%2,r&136){r+=7;continue}let a=this._board[r];a&&(e[a.type]=a.type in e?e[a.type]+1:1,a.type===ja&&t.push(s),n++)}if(n===2)return!0;if(n===3&&(e[ja]===1||e[Oc]===1))return!0;if(n===e[ja]+2){let r=0,a=t.length;for(let o=0;o<a;o++)r+=t[o];if(r===0||r===a)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:n=void 0}={}){let s=this._moves({square:t,piece:n});return e?s.map(r=>new vs(this,r)):s.map(r=>this._moveToSan(r,s))}_moves({legal:e=!0,piece:t=void 0,square:n=void 0}={}){let s=n?n.toLowerCase():void 0,r=t?.toLowerCase(),a=[],o=this._turn,l=yr(o),c=Ge.a8,h=Ge.h1,d=!1;if(s)if(s in Ge)c=h=Ge[s],d=!0;else return[];for(let f=c;f<=h;f++){if(f&136){f+=7;continue}if(!this._board[f]||this._board[f].color===l)continue;let{type:m}=this._board[f],v;if(m===Ut){if(r&&r!==m)continue;v=f+Nc[o][0],this._board[v]||(wi(a,o,f,v,Ut),v=f+Nc[o][1],nm[o]===ji(f)&&!this._board[v]&&wi(a,o,f,v,Ut,void 0,qe.BIG_PAWN));for(let p=2;p<4;p++)v=f+Nc[o][p],!(v&136)&&(this._board[v]?.color===l?wi(a,o,f,v,Ut,this._board[v].type,qe.CAPTURE):v===this._epSquare&&wi(a,o,f,v,Ut,Ut,qe.EP_CAPTURE))}else{if(r&&r!==m)continue;for(let p=0,g=Tu[m].length;p<g;p++){let x=Tu[m][p];for(v=f;v+=x,!(v&136);){if(!this._board[v])wi(a,o,f,v,m);else{if(this._board[v].color===o)break;wi(a,o,f,v,m,this._board[v].type,qe.CAPTURE);break}if(m===Oc||m===Bt)break}}}}if((r===void 0||r===Bt)&&(!d||h===this._kings[o])){if(this._castling[o]&qe.KSIDE_CASTLE){let f=this._kings[o],m=f+2;!this._board[f+1]&&!this._board[m]&&!this._attacked(l,this._kings[o])&&!this._attacked(l,f+1)&&!this._attacked(l,m)&&wi(a,o,this._kings[o],m,Bt,void 0,qe.KSIDE_CASTLE)}if(this._castling[o]&qe.QSIDE_CASTLE){let f=this._kings[o],m=f-2;!this._board[f-1]&&!this._board[f-2]&&!this._board[f-3]&&!this._attacked(l,this._kings[o])&&!this._attacked(l,f-1)&&!this._attacked(l,m)&&wi(a,o,this._kings[o],m,Bt,void 0,qe.QSIDE_CASTLE)}}if(!e||this._kings[o]===-1)return a;let u=[];for(let f=0,m=a.length;f<m;f++)this._makeMove(a[f]),this._isKingAttacked(o)||u.push(a[f]),this._undoMove();return u}move(e,{strict:t=!1}={}){let n=null;if(typeof e=="string")n=this._moveFromSan(e,t);else if(e===null)n=this._moveFromSan(Uc,t);else if(typeof e=="object"){let r=this._moves();for(let a=0,o=r.length;a<o;a++)if(e.from===qt(r[a].from)&&e.to===qt(r[a].to)&&(!("promotion"in r[a])||e.promotion===r[a].promotion)){n=r[a];break}}if(!n)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&n.flags&qe.NULL_MOVE)throw new Error("Null move not allowed when in check");let s=new vs(this,n);return this._makeMove(n),this._incPositionCount(),s}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){let t=this._turn,n=yr(t);if(this._push(e),e.flags&qe.NULL_MOVE){t===gn&&this._moveNumber++,this._halfMoves++,this._turn=n,this._epSquare=jt;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&qe.EP_CAPTURE&&(this._turn===gn?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===Bt){if(this._kings[t]=e.to,e.flags&qe.KSIDE_CASTLE){let s=e.to-1,r=e.to+1;this._movePiece(r,s)}else if(e.flags&qe.QSIDE_CASTLE){let s=e.to+1,r=e.to-2;this._movePiece(r,s)}this._castling[t]=0}if(this._castling[t]){for(let s=0,r=Mi[t].length;s<r;s++)if(e.from===Mi[t][s].square&&this._castling[t]&Mi[t][s].flag){this._castling[t]^=Mi[t][s].flag;break}}if(this._castling[n]){for(let s=0,r=Mi[n].length;s<r;s++)if(e.to===Mi[n][s].square&&this._castling[n]&Mi[n][s].flag){this._castling[n]^=Mi[n][s].flag;break}}if(this._hash^=this._castlingKey(),e.flags&qe.BIG_PAWN){let s;t===gn?s=e.to-16:s=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===Ut&&this._board[e.to-1]?.color===n||!(e.to+1&136)&&this._board[e.to+1]?.type===Ut&&this._board[e.to+1]?.color===n?(this._epSquare=s,this._hash^=this._epKey()):this._epSquare=jt}else this._epSquare=jt;e.piece===Ut?this._halfMoves=0:e.flags&(qe.CAPTURE|qe.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===gn&&this._moveNumber++,this._turn=n,this._hash^=Lc}undo(){let e=this._hash,t=this._undoMove();if(t){let n=new vs(this,t);return this._decPositionCount(e),n}return null}_undoMove(){let e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=Lc;let n=this._turn,s=yr(n);if(t.flags&qe.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:n})),t.captured)if(t.flags&qe.EP_CAPTURE){let r;n===gn?r=t.to-16:r=t.to+16,this._set(r,{type:Ut,color:s})}else this._set(t.to,{type:t.captured,color:s});if(t.flags&(qe.KSIDE_CASTLE|qe.QSIDE_CASTLE)){let r,a;t.flags&qe.KSIDE_CASTLE?(r=t.to+1,a=t.to-1):(r=t.to-2,a=t.to+1),this._movePiece(a,r)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){let n=[],s=!1;for(let u in this._header)this._header[u]&&n.push(`[${u} "${this._header[u]}"]`+e),s=!0;s&&this._history.length&&n.push(e);let r=u=>{let f=this._comments[this.fen()];if(typeof f<"u"){let m=u.length>0?" ":"";u=`${u}${m}{${f}}`}return u},a=[];for(;this._history.length>0;)a.push(this._undoMove());let o=[],l="";for(a.length===0&&o.push(r(""));a.length>0;){l=r(l);let u=a.pop();if(!u)break;if(!this._history.length&&u.color==="b"){let f=`${this._moveNumber}. ...`;l=l?`${l} ${f}`:f}else u.color==="w"&&(l.length&&o.push(l),l=this._moveNumber+".");l=l+" "+this._moveToSan(u,this._moves({legal:!0})),this._makeMove(u)}if(l.length&&o.push(r(l)),o.push(this._header.Result||"*"),t===0)return n.join("")+o.join(" ");let c=function(){return n.length>0&&n[n.length-1]===" "?(n.pop(),!0):!1},h=function(u,f){for(let m of f.split(" "))if(m){if(u+m.length>t){for(;c();)u--;n.push(e),u=0}n.push(m),u+=m.length,n.push(" "),u++}return c()&&u--,u},d=0;for(let u=0;u<o.length;u++){if(d+o[u].length>t&&o[u].includes("{")){d=h(d,o[u]);continue}d+o[u].length>t&&u!==0?(n[n.length-1]===" "&&n.pop(),n.push(e),d=0):u!==0&&(n.push(" "),d++),n.push(o[u]),d+=o[u].length}return n.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??kc[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=kc[e]||null,!0):!1}getHeaders(){let e={};for(let[t,n]of Object.entries(this._header))n!==null&&(e[t]=n);return e}loadPgn(e,{strict:t=!1,newlineChar:n=`\r?
`}={}){n!==`\r?
`&&(e=e.replace(new RegExp(n,"g"),`
`));let s=Vp(e);this.reset();let r=s.headers,a="";for(let c in r)c.toLowerCase()==="fen"&&(a=r[c]),this.header(c,r[c]);if(!t)a&&this.load(a,{preserveHeaders:!0});else if(r.SetUp==="1"){if(!("FEN"in r))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(r.FEN,{preserveHeaders:!0})}let o=s.root;for(;o;){if(o.move){let c=this._moveFromSan(o.move,t);if(c==null)throw new Error(`Invalid move in PGN: ${o.move}`);this._makeMove(c),this._incPositionCount()}o.comment!==void 0&&(this._comments[this.fen()]=o.comment),o=o.variations[0]}let l=s.result;l&&Object.keys(this._header).length&&this._header.Result!==l&&this.setHeader("Result",l)}_moveToSan(e,t){let n="";if(e.flags&qe.KSIDE_CASTLE)n="O-O";else if(e.flags&qe.QSIDE_CASTLE)n="O-O-O";else{if(e.flags&qe.NULL_MOVE)return Uc;if(e.piece!==Ut){let s=sm(e,t);n+=e.piece.toUpperCase()+s}e.flags&(qe.CAPTURE|qe.EP_CAPTURE)&&(e.piece===Ut&&(n+=qt(e.from)[0]),n+="x"),n+=qt(e.to),e.promotion&&(n+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?n+="#":n+="+"),this._undoMove(),n}_moveFromSan(e,t=!1){let n=Fc(e);if(t||(n==="0-0"?n="O-O":n==="0-0-0"&&(n="O-O-O")),n==Uc)return{color:this._turn,from:0,to:0,piece:"k",flags:qe.NULL_MOVE};let s=Cu(n),r=this._moves({legal:!0,piece:s});for(let u=0,f=r.length;u<f;u++)if(n===Fc(this._moveToSan(r[u],r)))return r[u];if(t)return null;let a,o,l,c,h,d=!1;if(o=n.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),o?(a=o[1],l=o[2],c=o[3],h=o[4],l.length==1&&(d=!0)):(o=n.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),o&&(a=o[1],l=o[2],c=o[3],h=o[4],l.length==1&&(d=!0))),s=Cu(n),r=this._moves({legal:!0,piece:a||s}),!c)return null;for(let u=0,f=r.length;u<f;u++)if(l){if((!a||a.toLowerCase()==r[u].piece)&&Ge[l]==r[u].from&&Ge[c]==r[u].to&&(!h||h.toLowerCase()==r[u].promotion))return r[u];if(d){let m=qt(r[u].from);if((!a||a.toLowerCase()==r[u].piece)&&Ge[c]==r[u].to&&(l==m[0]||l==m[1])&&(!h||h.toLowerCase()==r[u].promotion))return r[u]}}else if(n===Fc(this._moveToSan(r[u],r)).replace("x",""))return r[u];return null}ascii(){let e=`   +------------------------+
`;for(let t=Ge.a8;t<=Ge.h1;t++){if(Sr(t)===0&&(e+=" "+"87654321"[ji(t)]+" |"),this._board[t]){let n=this._board[t].type,r=this._board[t].color===sn?n.toUpperCase():n.toLowerCase();e+=" "+r+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){let t=this._moves({legal:!1}),n=0,s=this._turn;for(let r=0,a=t.length;r<a;r++)this._makeMove(t[r]),this._isKingAttacked(s)||(e-1>0?n+=this.perft(e-1):n++),this._undoMove();return n}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let e=[],t=[];for(let n=Ge.a8;n<=Ge.h1;n++)this._board[n]==null?t.push(null):t.push({square:qt(n),type:this._board[n].type,color:this._board[n].color}),n+1&136&&(e.push(t),t=[],n+=8);return e}squareColor(e){if(e in Ge){let t=Ge[e];return(ji(t)+Sr(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){let t=[],n=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){let s=t.pop();if(!s)break;e?n.push(new vs(this,s)):n.push(this._moveToSan(s,this._moves())),this._makeMove(s)}return n}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){let t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){let e=[],t={},n=s=>{s in this._comments&&(t[s]=this._comments[s])};for(;this._history.length>0;)e.push(this._undoMove());for(n(this.fen());;){let s=e.pop();if(!s)break;this._makeMove(s),n(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{let t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(let s of[Bt,Ei])t[s]!==void 0&&(t[s]?this._castling[e]|=Ya[s]:this._castling[e]&=~Ya[s]);this._updateCastlingRights();let n=this.getCastlingRights(e);return(t[Bt]===void 0||t[Bt]===n[Bt])&&(t[Ei]===void 0||t[Ei]===n[Ei])}getCastlingRights(e){return{[Bt]:(this._castling[e]&Ya[Bt])!==0,[Ei]:(this._castling[e]&Ya[Ei])!==0}}moveNumber(){return this._moveNumber}};var Pu="schach3d.partie.v1",Ja={p:1,n:3,b:3,r:5,q:9,k:0},rm=["q","r","b","n"];function Iu(i){let e={von:i.from,nach:i.to,typ:i.piece,farbe:i.color,san:i.san};if(i.captured){let t=i.flags.includes("e")?i.to[0]+i.from[1]:i.to;e.geschlagen={typ:i.captured,feld:t}}return i.flags.includes("k")&&(e.rochade={turmVon:"h"+i.from[1],turmNach:"f"+i.from[1]}),i.flags.includes("q")&&(e.rochade={turmVon:"a"+i.from[1],turmNach:"d"+i.from[1]}),i.promotion&&(e.umwandlung=i.promotion),e}var Mr=class{#e=new Pn;#n;constructor(e=null){this.#n=e,this.#r()}amZug(){return this.#e.turn()}fen(){return this.#e.fen()}figuren(){let e=[];for(let t of this.#e.board())for(let n of t)n&&e.push({feld:n.square,typ:n.type,farbe:n.color});return e}zielfelder(e){if(this.#t())return[];let t;try{t=this.#e.moves({square:e,verbose:!0})}catch{return[]}let n=new Map;for(let s of t)n.set(s.to,{nach:s.to,schlag:!!s.captured,umwandlung:!!s.promotion});return[...n.values()].sort((s,r)=>s.nach<r.nach?-1:1)}ziehe(e,t,n){let s=this.zielfelder(e).find(a=>a.nach===t);if(!s||s.umwandlung&&!rm.includes(n))return null;let r;try{r=this.#e.move({from:e,to:t,promotion:s.umwandlung?n:void 0})}catch{return null}return this.#s(),Iu(r)}zurueck(){let e=this.#e.undo();return e?(this.#s(),Iu(e)):null}neu(){this.#e=new Pn,this.#s()}geschlagen(){let e={w:[],b:[]};for(let n of this.#e.history({verbose:!0}))n.captured&&e[n.color].push(n.captured);let t=(n,s)=>Ja[s]-Ja[n];return e.w.sort(t),e.b.sort(t),e}vorteil(){let e=0;for(let t of this.figuren())e+=t.farbe==="w"?Ja[t.typ]:-Ja[t.typ];return e}status(){let e=this.#e.isCheck(),t=this.#t(),n=this.#e.turn(),s=null;return e&&(s=this.figuren().find(a=>a.typ==="k"&&a.farbe===n).feld),{schach:e,koenigsfeld:s,ende:t,sieger:t==="matt"?n==="w"?"b":"w":null}}letzterZug(){let e=this.#e.history({verbose:!0}).at(-1);return e?{von:e.from,nach:e.to}:null}zugliste(){return this.#e.history()}zuege(){return this.#e.history({verbose:!0}).map(e=>e.promotion?{von:e.from,nach:e.to,umwandlung:e.promotion}:{von:e.from,nach:e.to})}setzeZuege(e){if(!Array.isArray(e))return!1;let t=new Pn;try{for(let n of e)t.move({from:n.von,to:n.nach,promotion:n.umwandlung??void 0})}catch{return!1}return this.#e=t,this.#s(),!0}#t(){let e=this.#e;return e.isCheckmate()?"matt":e.isStalemate()?"patt":e.isInsufficientMaterial()?"remis-material":e.isThreefoldRepetition()?"remis-wiederholung":e.isDrawByFiftyMoves()?"remis-50":null}#s(){if(this.#n)try{let e=this.#e.history({verbose:!0}).map(t=>({von:t.from,nach:t.to,umwandlung:t.promotion}));this.#n.setItem(Pu,JSON.stringify({v:1,zuege:e}))}catch{}}#r(){if(this.#n)try{let e=this.#n.getItem(Pu);if(!e)return;let t=JSON.parse(e);if(t?.v!==1||!Array.isArray(t.zuege))return;let n=new Pn;for(let s of t.zuege)n.move({from:s.von,to:s.nach,promotion:s.umwandlung});this.#e=n}catch{this.#e=new Pn}}};var od=0,_h=1,ld=2;var as=1,cd=2,Ys=3,zi=0,Gt=1,fn=2,Nn=0,Zs=1,Sn=2,vh=3,xh=4,hd=5;var os=100,ud=101,dd=102,fd=103,pd=104,md=200,gd=201,_d=202,vd=203,yh=204,bh=205,xd=206,yd=207,bd=208,Sd=209,Md=210,wd=211,Ed=212,Td=213,Ad=214,Eo=0,To=1,Ao=2,Us=3,Co=4,Ro=5,Po=6,Io=7,Jo=0,Cd=1,Rd=2,qn=0,Jr=1,Qr=2,ea=3,ta=4,na=5,ia=6,ls=7;var Sh=300,cs=301,js=302,Qo=303,el=304,Fs=1e3,Gn=1001,Lo=1002,Lt=1003,Pd=1004;var sa=1005;var hn=1006,tl=1007;var mi=1008;var pn=1009,Mh=1010,wh=1011,Ks=1012,nl=1013,Un=1014,An=1015,Ct=1016,il=1017,sl=1018,hs=1020,Eh=35902,Th=35899,Ah=1021,Ch=1022,Fn=1023,ci=1026,gi=1027,rl=1028,al=1029,Vi=1030,ol=1031;var ll=1033,ra=33776,aa=33777,oa=33778,la=33779,cl=35840,hl=35841,ul=35842,dl=35843,fl=36196,pl=37492,ml=37496,gl=37488,_l=37489,ca=37490,vl=37491,xl=37808,yl=37809,bl=37810,Sl=37811,Ml=37812,wl=37813,El=37814,Tl=37815,Al=37816,Cl=37817,Rl=37818,Pl=37819,Il=37820,Ll=37821,Dl=36492,Nl=36494,Ul=36495,Fl=36283,Ol=36284,ha=36285,kl=36286;var Pr=2300,Do=2301,Mo=2302,oh=2303,lh=2400,ch=2401,hh=2402;var Id=3200,Rh=3201;var ua=0,Bl=1,On="",Ot="srgb",Ir="srgb-linear",Lr="linear",dt="srgb";var wo=7680;var Ld=519,Dd=512,Nd=513,Ud=514,Ph=515,Fd=516,Od=517,Ih=518,Lh=519,kd=35044,da=35048;var Dh="300 es",Tn=2e3,Os=2001;function am(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function om(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bd(){let i=Dr("canvas");return i.style.display="block",i}var Lu={},ks=null;function Nh(...i){let e="THREE."+i.shift();ks?ks("log",e,...i):console.log(e,...i)}function zd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ze(...i){i=zd(i);let e="THREE."+i.shift();if(ks)ks("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function He(...i){i=zd(i);let e="THREE."+i.shift();if(ks)ks("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ts(...i){let e=i.join(" ");e in Lu||(Lu[e]=!0,ze(...i))}function Vd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Gd={[Eo]:Eo,[Ao]:Po,[Co]:Co,[Us]:Ro,[To]:To,[Po]:Ao,[Io]:Io,[Ro]:Us},Hn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Bc=Math.PI/180,No=180/Math.PI;function fa(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function lm(i,e){return(i%e+e)%e}function zc(i,e,t){return(1-t)*i+t*e}function Hd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Uh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cm(i,e){if(e.constructor===Float32Array)return i;let t=Uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function hm(i,e){if(e.constructor===Float32Array)return i;let t=Uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var De=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==f||h!==m){let p=l*u+c*f+h*m+d*v;p<0&&(u=-u,f=-f,m=-m,v=-v,p=-p);let g=1-o;if(p<.9995){let x=Math.acos(p),T=Math.sin(x);g=Math.sin(g*x)/T,o=Math.sin(o*x)/T,l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+v*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+m*o,d=d*g+v*o;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*d+l*f-c*u,e[t+1]=l*m+h*u+c*d-o*f,e[t+2]=c*m+h*f+o*u-l*d,e[t+3]=h*m-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"YXZ":this._x=u*h*d+c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"ZXY":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d-u*f*m;break;case"ZYX":this._x=u*h*d-c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d+u*f*m;break;case"YZX":this._x=u*h*d+c*f*m,this._y=c*f*d+u*h*m,this._z=c*h*m-u*f*d,this._w=c*h*d-u*f*m;break;case"XZY":this._x=u*h*d-c*f*m,this._y=c*f*d-u*h*m,this._z=c*h*m+u*f*d,this._w=c*h*d+u*f*m;break;default:ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Du.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Du.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Vc.copy(this).projectOnVector(e),this.sub(Vc)}reflect(e){return this.sub(Vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vc=new U,Du=new At,$e=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],m=n[8],v=s[0],p=s[3],g=s[6],x=s[1],T=s[4],w=s[7],y=s[2],S=s[5],_=s[8];return r[0]=a*v+o*x+l*y,r[3]=a*p+o*T+l*S,r[6]=a*g+o*w+l*_,r[1]=c*v+h*x+d*y,r[4]=c*p+h*T+d*S,r[7]=c*g+h*w+d*_,r[2]=u*v+f*x+m*y,r[5]=u*p+f*T+m*S,r[8]=u*g+f*w+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,m=t*d+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=d*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ts("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gc.makeScale(e,t)),this}rotate(e){return ts("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gc.makeRotation(-e)),this}translate(e,t){return ts("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gc=new $e,Nu=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uu=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function um(){let i={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===dt&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===dt&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===On?Lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ir]:{primaries:e,whitePoint:n,transfer:Lr,toXYZ:Nu,fromXYZ:Uu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:Nu,fromXYZ:Uu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}var tt=um();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ys,Uo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ys===void 0&&(ys=Dr("canvas")),ys.width=e.width,ys.height=e.height;let s=ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(li(t[n]/255)*255):t[n]=li(t[n]);return{data:t,width:e.width,height:e.height}}else return ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dm=0,Bs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=fa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Hc(s[a].image)):r.push(Hc(s[a]))}else r=Hc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Hc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ze("Texture: Unable to serialize Texture."),{})}var fm=0,Wc=new U,Qt=class i extends Hn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=hn,a=mi,o=Fn,l=pn,c=i.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=fa(),this.name="",this.source=new Bs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wc).x}get height(){return this.source.getSize(Wc).y}get depth(){return this.source.getSize(Wc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fs:e.x=e.x-Math.floor(e.x);break;case Gn:e.x=e.x<0?0:1;break;case Lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fs:e.y=e.y-Math.floor(e.y);break;case Gn:e.y=e.y<0?0:1;break;case Lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Sh;Qt.DEFAULT_ANISOTROPY=1;var vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,w=(f+1)/2,y=(g+1)/2,S=(h+u)/4,_=(d+v)/4,b=(m+p)/4;return T>w&&T>y?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=S/n,r=_/n):w>y?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=S/s,r=b/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=_/r,s=b/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-m)*(p-m)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(d-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Fo=class extends Hn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Bs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mt=class extends Fo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Nr=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oo=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var st=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,d,u,f,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,u,f,m,v,p)}set(e,t,n,s,r,a,o,l,c,h,d,u,f,m,v,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/bs.setFromMatrixColumn(e,0).length(),r=1/bs.setFromMatrixColumn(e,1).length(),a=1/bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,m=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,m=c*h,v=c*d;t[0]=u+v*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,m=c*h,v=c*d;t[0]=u-v*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,m=o*h,v=o*d;t[0]=l*h,t[4]=m*c-f,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,m=o*l,v=o*c;t[0]=l*h,t[4]=v-u*d,t[8]=m*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+m,t[10]=u-v*d}else if(e.order==="XZY"){let u=a*l,f=a*c,m=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=a*h,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pm,e,mm)}lookAt(e,t,n){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ti.crossVectors(n,_n),Ti.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ti.crossVectors(n,_n)),Ti.normalize(),Qa.crossVectors(_n,Ti),s[0]=Ti.x,s[4]=Qa.x,s[8]=_n.x,s[1]=Ti.y,s[5]=Qa.y,s[9]=_n.y,s[2]=Ti.z,s[6]=Qa.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],m=n[2],v=n[6],p=n[10],g=n[14],x=n[3],T=n[7],w=n[11],y=n[15],S=s[0],_=s[4],b=s[8],P=s[12],C=s[1],D=s[5],I=s[9],W=s[13],L=s[2],X=s[6],Z=s[10],$=s[14],le=s[3],V=s[7],K=s[11],oe=s[15];return r[0]=a*S+o*C+l*L+c*le,r[4]=a*_+o*D+l*X+c*V,r[8]=a*b+o*I+l*Z+c*K,r[12]=a*P+o*W+l*$+c*oe,r[1]=h*S+d*C+u*L+f*le,r[5]=h*_+d*D+u*X+f*V,r[9]=h*b+d*I+u*Z+f*K,r[13]=h*P+d*W+u*$+f*oe,r[2]=m*S+v*C+p*L+g*le,r[6]=m*_+v*D+p*X+g*V,r[10]=m*b+v*I+p*Z+g*K,r[14]=m*P+v*W+p*$+g*oe,r[3]=x*S+T*C+w*L+y*le,r[7]=x*_+T*D+w*X+y*V,r[11]=x*b+T*I+w*Z+y*K,r[15]=x*P+T*W+w*$+y*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],m=e[3],v=e[7],p=e[11],g=e[15],x=l*f-c*u,T=o*f-c*d,w=o*u-l*d,y=a*f-c*h,S=a*u-l*h,_=a*d-o*h;return t*(v*x-p*T+g*w)-n*(m*x-p*y+g*S)+s*(m*T-v*y+g*_)-r*(m*w-v*S+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],m=e[12],v=e[13],p=e[14],g=e[15],x=t*o-n*a,T=t*l-s*a,w=t*c-r*a,y=n*l-s*o,S=n*c-r*o,_=s*c-r*l,b=h*v-d*m,P=h*p-u*m,C=h*g-f*m,D=d*p-u*v,I=d*g-f*v,W=u*g-f*p,L=x*W-T*I+w*D+y*C-S*P+_*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/L;return e[0]=(o*W-l*I+c*D)*X,e[1]=(s*I-n*W-r*D)*X,e[2]=(v*_-p*S+g*y)*X,e[3]=(u*S-d*_-f*y)*X,e[4]=(l*C-a*W-c*P)*X,e[5]=(t*W-s*C+r*P)*X,e[6]=(p*w-m*_-g*T)*X,e[7]=(h*_-u*w+f*T)*X,e[8]=(a*I-o*C+c*b)*X,e[9]=(n*C-t*I-r*b)*X,e[10]=(m*S-v*w+g*x)*X,e[11]=(d*w-h*S-f*x)*X,e[12]=(o*P-a*D-l*b)*X,e[13]=(t*D-n*P+s*b)*X,e[14]=(v*T-m*y-p*x)*X,e[15]=(h*y-d*T+u*x)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,m=r*d,v=a*h,p=a*d,g=o*d,x=l*c,T=l*h,w=l*d,y=n.x,S=n.y,_=n.z;return s[0]=(1-(v+g))*y,s[1]=(f+w)*y,s[2]=(m-T)*y,s[3]=0,s[4]=(f-w)*S,s[5]=(1-(u+g))*S,s[6]=(p+x)*S,s[7]=0,s[8]=(m+T)*_,s[9]=(p-x)*_,s[10]=(1-(u+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=bs.set(s[0],s[1],s[2]).length(),o=bs.set(s[4],s[5],s[6]).length(),l=bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),In.copy(this);let c=1/a,h=1/o,d=1/l;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=h,In.elements[5]*=h,In.elements[6]*=h,In.elements[8]*=d,In.elements[9]*=d,In.elements[10]*=d,t.setFromRotationMatrix(In),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Tn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===Tn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Os)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Tn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===Tn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===Os)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bs=new U,In=new st,pm=new U(0,0,0),mm=new U(1,1,1),Ti=new U,Qa=new U,_n=new U,Fu=new st,Ou=new At,Wn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var zs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gm=0,ku=new U,Ss=new At,ii=new st,eo=new U,wr=new U,_m=new U,vm=new At,Bu=new U(1,0,0),zu=new U(0,1,0),Vu=new U(0,0,1),Gu={type:"added"},xm={type:"removed"},Ms={type:"childadded",child:null},Xc={type:"childremoved",child:null},Vt=class i extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=fa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Wn,n=new At,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new $e}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.multiply(Ss),this}rotateOnWorldAxis(e,t){return Ss.setFromAxisAngle(e,t),this.quaternion.premultiply(Ss),this}rotateX(e){return this.rotateOnAxis(Bu,e)}rotateY(e){return this.rotateOnAxis(zu,e)}rotateZ(e){return this.rotateOnAxis(Vu,e)}translateOnAxis(e,t){return ku.copy(e).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bu,e)}translateY(e){return this.translateOnAxis(zu,e)}translateZ(e){return this.translateOnAxis(Vu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?eo.copy(e):eo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(wr,eo,this.up):ii.lookAt(eo,wr,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),Ss.setFromRotationMatrix(ii),this.quaternion.premultiply(Ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(He("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):He("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xm),Xc.child=e,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gu),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,e,_m),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,vm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Vt.DEFAULT_UP=new U(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jt=class extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ym={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&u>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ym)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},to={h:0,s:0,l:0};function qc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Te=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=lm(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=qc(a,r,e+1/3),this.g=qc(a,r,e),this.b=qc(a,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&ze("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ze("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=Wd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=li(e.r),this.g=li(e.g),this.b=li(e.b),this}copyLinearToSRGB(e){return this.r=Ns(e.r),this.g=Ns(e.g),this.b=Ns(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return tt.workingToColorSpace(an.copy(this),e),Math.round(ot(an.r*255,0,255))*65536+Math.round(ot(an.g*255,0,255))*256+Math.round(ot(an.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(an.copy(this),t);let n=an.r,s=an.g,r=an.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Ot){tt.workingToColorSpace(an.copy(this),e);let t=an.r,n=an.g,s=an.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(to);let n=zc(Ai.h,to.h,t),s=zc(Ai.s,to.s,t),r=zc(Ai.l,to.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Te;Te.NAMES=Wd;var Li=class extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ln=new U,si=new U,$c=new U,ri=new U,ws=new U,Es=new U,Hu=new U,Yc=new U,Zc=new U,jc=new U,Kc=new vt,Jc=new vt,Qc=new vt,Ii=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ln.subVectors(e,t),s.cross(Ln);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ln.subVectors(s,t),si.subVectors(n,t),$c.subVectors(e,t);let a=Ln.dot(Ln),o=Ln.dot(si),l=Ln.dot($c),c=si.dot(si),h=si.dot($c),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Kc.setScalar(0),Jc.setScalar(0),Qc.setScalar(0),Kc.fromBufferAttribute(e,t),Jc.fromBufferAttribute(e,n),Qc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Kc,r.x),a.addScaledVector(Jc,r.y),a.addScaledVector(Qc,r.z),a}static isFrontFacing(e,t,n,s){return Ln.subVectors(n,t),si.subVectors(e,t),Ln.cross(si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Ln.cross(si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ws.subVectors(s,n),Es.subVectors(r,n),Yc.subVectors(e,n);let l=ws.dot(Yc),c=Es.dot(Yc);if(l<=0&&c<=0)return t.copy(n);Zc.subVectors(e,s);let h=ws.dot(Zc),d=Es.dot(Zc);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ws,a);jc.subVectors(e,r);let f=ws.dot(jc),m=Es.dot(jc);if(m>=0&&f<=m)return t.copy(r);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Es,o);let p=h*m-f*d;if(p<=0&&d-h>=0&&f-m>=0)return Hu.subVectors(r,s),o=(d-h)/(d-h+(f-m)),t.copy(s).addScaledVector(Hu,o);let g=1/(p+v+u);return a=v*g,o=u*g,t.copy(n).addScaledVector(ws,a).addScaledVector(Es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Dn):Dn.fromBufferAttribute(r,a),Dn.applyMatrix4(e.matrixWorld),this.expandByPoint(Dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),no.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(e.matrixWorld),this.union(no)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Dn),Dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),io.subVectors(this.max,Er),Ts.subVectors(e.a,Er),As.subVectors(e.b,Er),Cs.subVectors(e.c,Er),Ci.subVectors(As,Ts),Ri.subVectors(Cs,As),Ki.subVectors(Ts,Cs);let t=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-Ki.z,Ki.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,Ki.z,0,-Ki.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-Ki.y,Ki.x,0];return!eh(t,Ts,As,Cs,io)||(t=[1,0,0,0,1,0,0,0,1],!eh(t,Ts,As,Cs,io))?!1:(so.crossVectors(Ci,Ri),t=[so.x,so.y,so.z],eh(t,Ts,As,Cs,io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ai),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ai=[new U,new U,new U,new U,new U,new U,new U,new U],Dn=new U,no=new xn,Ts=new U,As=new U,Cs=new U,Ci=new U,Ri=new U,Ki=new U,Er=new U,io=new U,so=new U,Ji=new U;function eh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ji.fromArray(i,r);let o=s.x*Math.abs(Ji.x)+s.y*Math.abs(Ji.y)+s.z*Math.abs(Ji.z),l=e.dot(Ji),c=t.dot(Ji),h=n.dot(Ji);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ft=new U,ro=new De,bm=0,St=class extends Hn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=kd,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=e!==void 0?Uh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):cm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hm(e,this.array)}};var Ur=class extends St{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fr=class extends St{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var mt=class extends St{constructor(e,t,n){super(new Float32Array(e),t,n)}},Sm=new xn,Tr=new U,th=new U,hi=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Sm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(th)),this.expandByPoint(Tr.copy(e.center).sub(th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mm=0,En=new st,nh=new Vt,Rs=new U,vn=new xn,Ar=new xn,$t=new U,Et=class i extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=fa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(am(e)?Fr:Ur)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $e().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return nh.lookAt(e),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&He('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){He("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?($t.addVectors(vn.min,Ar.min),vn.expandByPoint($t),$t.addVectors(vn.max,Ar.max),vn.expandByPoint($t)):(vn.expandByPoint(Ar.min),vn.expandByPoint(Ar.max))}vn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($t));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)$t.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(e,c),$t.add(Rs)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&He('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){He("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new St(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new U,l[P]=new U;let h=new U,d=new U,u=new U,f=new De,m=new De,v=new De,p=new U,g=new U;function x(P,C,D){c[P]=c[C]=c[D]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,D),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,C),v.fromBufferAttribute(r,D),d.sub(h),u.sub(h),m.sub(f),v.sub(f);let I=1/(m.x*v.y-v.x*m.y);isFinite(I)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(I),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-v.x).multiplyScalar(I),o[P].add(p),o[C].add(p),o[D].add(p),l[P].add(g),l[C].add(g),l[D].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,C=T.length;P<C;++P){let D=T[P],I=D.start,W=D.count;for(let L=I,X=I+W;L<X;L+=3)x(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let w=new U,y=new U,S=new U,_=new U;function b(P){S.fromBufferAttribute(s,P),_.copy(S);let C=o[P];w.copy(C),w.sub(S.multiplyScalar(S.dot(C))).normalize(),y.crossVectors(_,C);let I=y.dot(l[P])<0?-1:1;a.setXYZW(P,w.x,w.y,w.z,I)}for(let P=0,C=n.count;P<C;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,m=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let g=0;g<h;g++)u[m++]=c[f++]}return new St(u,h,d)}if(this.index===null)return ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ih=new U,wm=new U,Em=new $e,Kt=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ih.subVectors(n,t).cross(wm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ih),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Em.getNormalMatrix(e),s=this.coplanarPoint(ih).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tm=0,Xn=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=fa(),this.name="",this.type="Material",this.blending=Zs,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yh,this.blendDst=bh,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=Us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wo,this.stencilZFail=wo,this.stencilZPass=wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ze(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Kt().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new De().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var oi=new U,sh=new U,ao=new U,oo=new U,Gs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){sh.copy(e).add(t).multiplyScalar(.5),ao.copy(t).sub(e).normalize(),oo.copy(this.origin).sub(sh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ao),o=oo.dot(this.direction),l=-oo.dot(ao),c=oo.lengthSq(),h=Math.abs(1-a*a),d,u,f,m;if(h>0)if(d=a*l-o,u=a*o-l,m=r*h,d>=0)if(u>=-m)if(u<=m){let v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=m?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(sh).addScaledVector(ao,u),f}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,m=t.x-a.x,v=t.y-a.y,p=t.z-a.z,g=n.x-a.x,x=n.y-a.y,T=n.z-a.z,w=Math.abs(l),y=Math.abs(c),S=Math.abs(h),_,b,P,C,D,I,W,L,X,Z,$,le;if(w>=y&&w>=S?(P=l,I=d,X=m,le=g,l>=0?(_=c,b=h,C=u,D=f,W=v,L=p,Z=x,$=T):(_=h,b=c,C=f,D=u,W=p,L=v,Z=T,$=x)):y>=S?(P=c,I=u,X=v,le=x,c>=0?(_=h,b=l,C=f,D=d,W=p,L=m,Z=T,$=g):(_=l,b=h,C=d,D=f,W=m,L=p,Z=g,$=T)):(P=h,I=f,X=p,le=T,h>=0?(_=l,b=c,C=d,D=u,W=m,L=v,Z=g,$=x):(_=c,b=l,C=u,D=d,W=v,L=m,Z=x,$=g)),P===0)return null;let V=_/P,K=b/P,oe=1/P,Me=C-V*I,Ue=D-K*I,Q=W-V*X,de=L-K*X,we=Z-V*le,Ae=$-K*le,_e=we*de-Ae*Q,Oe=Me*Ae-Ue*we,gt=Q*Ue-de*Me;if(s){if(_e<0||Oe<0||gt<0)return null}else if((_e<0||Oe<0||gt<0)&&(_e>0||Oe>0||gt>0))return null;let Fe=_e+Oe+gt;if(Fe===0)return null;let lt=oe*(_e*I+Oe*X+gt*le);return(Fe>0?lt<0:lt>0)?null:this.at(lt/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wu=new st,Qi=new Gs,lo=new hi,Xu=new U,co=new U,ho=new U,uo=new U,rh=new U,fo=new U,qu=new U,po=new U,Qe=class extends Vt{constructor(e=new Et,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){fo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(rh.fromBufferAttribute(d,e),a?fo.addScaledVector(rh,h):fo.addScaledVector(rh.sub(t),h))}t.add(fo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(r),Qi.copy(e.ray).recast(e.near),!(lo.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(lo,Xu)===null||Qi.origin.distanceToSquared(Xu)>(e.far-e.near)**2))&&(Wu.copy(r).invert(),Qi.copy(e.ray).applyMatrix4(Wu),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let p=u[m],g=a[p.materialIndex],x=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let w=x,y=T;w<y;w+=3){let S=o.getX(w),_=o.getX(w+1),b=o.getX(w+2);s=mo(this,g,e,n,c,h,d,S,_,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){let x=o.getX(p),T=o.getX(p+1),w=o.getX(p+2);s=mo(this,a,e,n,c,h,d,x,T,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=u.length;m<v;m++){let p=u[m],g=a[p.materialIndex],x=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let w=x,y=T;w<y;w+=3){let S=w,_=w+1,b=w+2;s=mo(this,g,e,n,c,h,d,S,_,b),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){let x=p,T=p+1,w=p+2;s=mo(this,a,e,n,c,h,d,x,T,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Am(i,e,t,n,s,r,a,o){let l;if(e.side===Gt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===zi,o),l===null)return null;po.copy(o),po.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(po);return c<t.near||c>t.far?null:{distance:c,point:po.clone(),object:i}}function mo(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,co),i.getVertexPosition(l,ho),i.getVertexPosition(c,uo);let h=Am(i,e,t,n,co,ho,uo,qu);if(h){let d=new U;Ii.getBarycoord(qu,co,ho,uo,d),s&&(h.uv=Ii.getInterpolatedAttribute(s,o,l,c,d,new De)),r&&(h.uv1=Ii.getInterpolatedAttribute(r,o,l,c,d,new De)),a&&(h.normal=Ii.getInterpolatedAttribute(a,o,l,c,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};Ii.getNormal(co,ho,uo,u.normal),h.face=u,h.barycoord=d}return h}var Or=class extends Qt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Lt,h=Lt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ns=class extends St{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ps=new st,$u=new st,go=[],Yu=new xn,Cm=new st,Cr=new Qe,Rr=new hi,is=class extends Qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ns(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),Yu.copy(e.boundingBox).applyMatrix4(Ps),this.boundingBox.union(Yu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),Rr.copy(e.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(Rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Cr.geometry=this.geometry,Cr.material=this.material,Cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Rr.copy(this.boundingSphere),Rr.applyMatrix4(n),e.ray.intersectsSphere(Rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),$u.multiplyMatrices(n,Ps),Cr.matrixWorld=$u,Cr.raycast(e,go);for(let a=0,o=go.length;a<o;a++){let l=go[a];l.instanceId=r,l.object=this,t.push(l)}go.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ns(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Or(new Float32Array(s*this.count),s,this.count,rl,An));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},es=new hi,Rm=new De(.5,.5),_o=new U,Di=class{constructor(e=new Kt,t=new Kt,n=new Kt,s=new Kt,r=new Kt,a=new Kt){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],m=r[8],v=r[9],p=r[10],g=r[11],x=r[12],T=r[13],w=r[14],y=r[15];if(s[0].setComponents(c-a,f-h,g-m,y-x).normalize(),s[1].setComponents(c+a,f+h,g+m,y+x).normalize(),s[2].setComponents(c+o,f+d,g+v,y+T).normalize(),s[3].setComponents(c-o,f-d,g-v,y-T).normalize(),n)s[4].setComponents(l,u,p,w).normalize(),s[5].setComponents(c-l,f-u,g-p,y-w).normalize();else if(s[4].setComponents(c-l,f-u,g-p,y-w).normalize(),t===Tn)s[5].setComponents(c+l,f+u,g+p,y+w).normalize();else if(t===Os)s[5].setComponents(l,u,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);let t=Rm.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_o.x=s.normal.x>0?e.max.x:e.min.x,_o.y=s.normal.y>0?e.max.y:e.min.y,_o.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_o)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zu=new st,ko=class i{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Zu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Di),n[s].setFromProjectionMatrix(Zu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Di),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ui=class extends Xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ju=new st,uh=new Gs,vo=new hi,xo=new U,Ni=class extends Vt{constructor(e=new Et,t=new ui){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(s),vo.radius+=r,e.ray.intersectsSphere(vo)===!1)return;ju.copy(s).invert(),uh.copy(e.ray).applyMatrix4(ju);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=u,v=f;m<v;m++){let p=c.getX(m);xo.fromBufferAttribute(d,p),Ku(xo,p,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=u,v=f;m<v;m++)xo.fromBufferAttribute(d,m),Ku(xo,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ku(i,e,t,n,s,r,a){let o=uh.distanceSqToPoint(i);if(o<t){let l=new U;uh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var kr=class extends Qt{constructor(e=[],t=cs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},di=class extends Qt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class extends Qt{constructor(e,t,n=Un,s,r,a,o=Lt,l=Lt,c,h=ci,d=1){if(h!==ci&&h!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Br=class extends fi{constructor(e,t=Un,n=cs,s,r,a=Lt,o=Lt,l,c=ci){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},zr=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ui=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(d,2));function m(v,p,g,x,T,w,y,S,_,b,P){let C=w/_,D=y/b,I=w/2,W=y/2,L=S/2,X=_+1,Z=b+1,$=0,le=0,V=new U;for(let K=0;K<Z;K++){let oe=K*D-W;for(let Me=0;Me<X;Me++){let Ue=Me*C-I;V[v]=Ue*x,V[p]=oe*T,V[g]=L,c.push(V.x,V.y,V.z),V[v]=0,V[p]=0,V[g]=S>0?1:-1,h.push(V.x,V.y,V.z),d.push(Me/_),d.push(1-K/b),$+=1}}for(let K=0;K<b;K++)for(let oe=0;oe<_;oe++){let Me=u+oe+X*K,Ue=u+oe+X*(K+1),Q=u+(oe+1)+X*(K+1),de=u+(oe+1)+X*K;l.push(Me,Ue,de),l.push(Ue,Q,de),le+=6}o.addGroup(f,le,P),f+=le,u+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Vr=class i extends Et{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,h=new De;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=n+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new mt(a,3)),this.setAttribute("normal",new mt(o,3)),this.setAttribute("uv",new mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Gr=class i extends Et{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],m=0,v=[],p=n/2,g=0;x(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new mt(d,3)),this.setAttribute("normal",new mt(u,3)),this.setAttribute("uv",new mt(f,2));function x(){let w=new U,y=new U,S=0,_=(t-e)/n;for(let b=0;b<=r;b++){let P=[],C=b/r,D=C*(t-e)+e;for(let I=0;I<=s;I++){let W=I/s,L=W*l+o,X=Math.sin(L),Z=Math.cos(L);y.x=D*X,y.y=-C*n+p,y.z=D*Z,d.push(y.x,y.y,y.z),w.set(X,_,Z).normalize(),u.push(w.x,w.y,w.z),f.push(W,1-C),P.push(m++)}v.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let C=v[P][b],D=v[P+1][b],I=v[P+1][b+1],W=v[P][b+1];(e>0||P!==0)&&(h.push(C,D,W),S+=3),(t>0||P!==r-1)&&(h.push(D,I,W),S+=3)}c.addGroup(g,S,0),g+=S}function T(w){let y=m,S=new De,_=new U,b=0,P=w===!0?e:t,C=w===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,p*C,0),u.push(0,C,0),f.push(.5,.5),m++;let D=m;for(let I=0;I<=s;I++){let L=I/s*l+o,X=Math.cos(L),Z=Math.sin(L);_.x=P*Z,_.y=p*C,_.z=P*X,d.push(_.x,_.y,_.z),u.push(0,C,0),S.x=X*.5+.5,S.y=Z*.5*C+.5,f.push(S.x,S.y),m++}for(let I=0;I<s;I++){let W=y+I,L=D+I;w===!0?h.push(L,L+1,W):h.push(L+1,L,W),b+=3}c.addGroup(g,b,w===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Bo=class i extends Et{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new mt(r,3)),this.setAttribute("normal",new mt(r.slice(),3)),this.setAttribute("uv",new mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let T=new U,w=new U,y=new U;for(let S=0;S<t.length;S+=3)f(t[S+0],T),f(t[S+1],w),f(t[S+2],y),l(T,w,y,x)}function l(x,T,w,y){let S=y+1,_=[];for(let b=0;b<=S;b++){_[b]=[];let P=x.clone().lerp(w,b/S),C=T.clone().lerp(w,b/S),D=S-b;for(let I=0;I<=D;I++)I===0&&b===S?_[b][I]=P:_[b][I]=P.clone().lerp(C,I/D)}for(let b=0;b<S;b++)for(let P=0;P<2*(S-b)-1;P++){let C=Math.floor(P/2);P%2===0?(u(_[b][C+1]),u(_[b+1][C]),u(_[b][C])):(u(_[b][C+1]),u(_[b+1][C+1]),u(_[b+1][C]))}}function c(x){let T=new U;for(let w=0;w<r.length;w+=3)T.x=r[w+0],T.y=r[w+1],T.z=r[w+2],T.normalize().multiplyScalar(x),r[w+0]=T.x,r[w+1]=T.y,r[w+2]=T.z}function h(){let x=new U;for(let T=0;T<r.length;T+=3){x.x=r[T+0],x.y=r[T+1],x.z=r[T+2];let w=p(x)/2/Math.PI+.5,y=g(x)/Math.PI+.5;a.push(w,1-y)}m(),d()}function d(){for(let x=0;x<a.length;x+=6){let T=a[x+0],w=a[x+2],y=a[x+4],S=Math.max(T,w,y),_=Math.min(T,w,y);S>.9&&_<.1&&(T<.2&&(a[x+0]+=1),w<.2&&(a[x+2]+=1),y<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,T){let w=x*3;T.x=e[w+0],T.y=e[w+1],T.z=e[w+2]}function m(){let x=new U,T=new U,w=new U,y=new U,S=new De,_=new De,b=new De;for(let P=0,C=0;P<r.length;P+=9,C+=6){x.set(r[P+0],r[P+1],r[P+2]),T.set(r[P+3],r[P+4],r[P+5]),w.set(r[P+6],r[P+7],r[P+8]),S.set(a[C+0],a[C+1]),_.set(a[C+2],a[C+3]),b.set(a[C+4],a[C+5]),y.copy(x).add(T).add(w).divideScalar(3);let D=p(y);v(S,C+0,x,D),v(_,C+2,T,D),v(b,C+4,w,D)}}function v(x,T,w,y){y<0&&x.x===1&&(a[T]=x.x-1),w.x===0&&w.z===0&&(a[T]=y/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Hr=class i extends Bo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var yn=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let x=g*u-a;for(let T=0;T<c;T++){let w=T*d-r;m.push(w,-x,0),v.push(0,0,1),p.push(T/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let T=x+c*g,w=x+c*(g+1),y=x+1+c*(g+1),S=x+1+c*g;f.push(T,w,S),f.push(w,y,S)}this.setIndex(f),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Fi=class i extends Et{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new U,m=new De;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){let g=r+p/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let v=0;v<s;v++){let p=v*(n+1);for(let g=0;g<n;g++){let x=g+p,T=x,w=x+n+1,y=x+n+2,S=x+1;o.push(T,w,S),o.push(w,y,S)}}this.setIndex(o),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Wr=class i extends Et{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new U,u=new U,f=[],m=[],v=[],p=[];for(let g=0;g<=n;g++){let x=[],T=g/n,w=a+T*o,y=e*Math.cos(w),S=Math.sqrt(e*e-y*y),_=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let b=0;b<=t;b++){let P=b/t,C=s+P*r;d.x=-S*Math.cos(C),d.y=y,d.z=S*Math.sin(C),m.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),p.push(P+_,1-T),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let T=h[g][x+1],w=h[g][x],y=h[g+1][x],S=h[g+1][x+1];(g!==0||a>0)&&f.push(T,w,S),(g!==n-1||l<Math.PI)&&f.push(w,y,S)}this.setIndex(f),this.setAttribute("position",new mt(m,3)),this.setAttribute("normal",new mt(v,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function us(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ju(s))s.isRenderTargetTexture?(ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ju(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=us(i[t]);for(let s in n)e[s]=n[s]}return e}function Ju(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Pm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Fh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Mn={clone:us,merge:on},Im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Im,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=Pm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Te().setHex(s.value);break;case"v2":this.uniforms[n].value=new De().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[n].value=new st().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Hs=class extends Pt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dn=class extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ws=class extends dn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ts('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ts('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Xr=class extends Xn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Jo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xs=class extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zo=class extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Is(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function yo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vo=class extends Oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ch:r=e,o=2*t-n;break;case hh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ch:a=e,l=2*n-t;break;case hh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),v=m*m,p=v*m,g=-u*p+2*u*v-u*m,x=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*m+1,T=(-1-f)*p+(1.5+f)*v+.5*m,w=f*p-f*v;for(let y=0;y!==o;++y)r[y]=g*a[h+y]+x*a[c+y]+T*a[l+y]+w*a[d+y];return r}},Go=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Ho=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wo=class extends Oi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-t)/(s-t),v=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*m;return r}let u=o*2,f=e-1;for(let m=0;m!==o;++m){let v=a[c+m],p=a[l+m],g=f*u+m*2,x=d[g],T=d[g+1],w=e*u+m*2,y=h[w],S=h[w+1],_=Nm(n,t,x,y,s);r[m]=Xd(_,v,T,S,p)}return r}};function Xd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Dm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Nm(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Xd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Dm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Is(t,this.TimeBufferType),this.values=Is(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Is(e.times,Array),values:Is(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),yo(e.settings)&&(n.settings={inTangents:Is(e.settings.inTangents,Array),outTangents:Is(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pr:t=this.InterpolantFactoryMethodDiscrete;break;case Do:t=this.InterpolantFactoryMethodLinear;break;case Mo:t=this.InterpolantFactoryMethodSmooth;break;case oh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return Mo;case this.InterpolantFactoryMethodBezier:return oh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;yo(this.settings)&&(Qu(this.settings.inTangents,e),Qu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;yo(this.settings)&&(ed(this.settings.inTangents,e),ed(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(He("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(He("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){He("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){He("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&om(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){He("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Mo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let m=0;m!==n;++m){let v=t[d+m];if(v!==t[u+m]||v!==t[f+m]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Qu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ed(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=Do;var ki=class extends bn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Pr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Xo.prototype.ValueTypeName="color";var qo=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};qo.prototype.ValueTypeName="number";var $o=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)At.slerpFlat(r,0,a,c-o,a,c,l);return r}},qr=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new $o(this.times,this.values,this.getValueSize(),e)}};qr.prototype.ValueTypeName="quaternion";qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends bn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Pr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends bn{constructor(e,t,n,s){super(e,t,n,s)}};Yo.prototype.ValueTypeName="vector";var Zo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qd=new Zo,jo=class{constructor(e){this.manager=e!==void 0?e:qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};jo.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=class extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},$r=class extends qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ah=new st,td=new U,nd=new U,Yr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;td.setFromMatrixPosition(e.matrixWorld),t.position.copy(td),nd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(nd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ah.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ah,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Os||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bo=new U,So=new At,Vn=new U,Zr=class extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bo,So,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,So,Vn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(bo,So,Vn),Vn.x===1&&Vn.y===1&&Vn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bo,So,Vn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Pi=new U,id=new De,sd=new De,zt=class extends Zr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=No*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return No*2*Math.atan(Math.tan(Bc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,id,sd),t.subVectors(sd,id)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var dh=class extends Yr{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0}},ss=class extends qs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new dh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rs=class extends Zr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fh=class extends Yr{constructor(){super(new rs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pi=class extends qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new fh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ls=-90,Ds=1,$s=class extends Vt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(Ls,Ds,e,t);s.layers=this.layers,this.add(s);let r=new zt(Ls,Ds,e,t);r.layers=this.layers,this.add(r);let a=new zt(Ls,Ds,e,t);a.layers=this.layers,this.add(a);let o=new zt(Ls,Ds,e,t);o.layers=this.layers,this.add(o);let l=new zt(Ls,Ds,e,t);l.layers=this.layers,this.add(l);let c=new zt(Ls,Ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Tn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ko=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},jr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Um.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Um(){this._document.hidden===!1&&this.reset()}var Oh="\\[\\]\\.:\\/",Fm=new RegExp("["+Oh+"]","g"),kh="[^"+Oh+"]",Om="[^"+Oh.replace("\\.","")+"]",km=/((?:WC+[\/:])*)/.source.replace("WC",kh),Bm=/(WCOD+)?/.source.replace("WCOD",Om),zm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),Vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),Gm=new RegExp("^"+km+Bm+zm+Vm+"$"),Hm=["material","materials","bones","map"],ph=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fm,"")}static parseTrackName(e){let t=Gm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Hm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){He("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){He("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){He("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){He("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){He("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){He("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;He("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){He("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=ph;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yb=new Float32Array(1);var rd=new st,Kr=class{constructor(e,t,n=0,s=1/0){this.ray=new Gs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new zs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):He("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return rd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rd),this}intersectObject(e,t=!0,n=[]){return mh(e,this,n,t),n.sort(ad),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)mh(e[s],this,n,t);return n.sort(ad),n}};function ad(i,e){return i.distance-e.distance}function mh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)mh(r[a],e,t,!0)}}var gh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Bh(i,e,t,n){let s=Wm(n);switch(t){case Ah:return i*e;case rl:return i*e/s.components*s.byteLength;case al:return i*e/s.components*s.byteLength;case Vi:return i*e*2/s.components*s.byteLength;case ol:return i*e*2/s.components*s.byteLength;case Ch:return i*e*3/s.components*s.byteLength;case Fn:return i*e*4/s.components*s.byteLength;case ll:return i*e*4/s.components*s.byteLength;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oa:case la:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hl:case dl:return Math.max(i,16)*Math.max(e,8)/4;case cl:case ul:return Math.max(i,8)*Math.max(e,8)/2;case fl:case pl:case gl:case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ml:case ca:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Dl:case Nl:case Ul:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fl:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ha:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wm(i){switch(i){case pn:case Mh:return{byteLength:1,components:1};case Ks:case wh:case Ct:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case Un:case nl:case An:return{byteLength:4,components:1};case Eh:case Th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function mf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function qm(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<d.length;f++){let m=d[u],v=d[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,m=d.length;f<m;f++){let v=d[f];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var $m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ym=`#ifdef USE_ALPHAHASH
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
#endif`,Zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qm=`#ifdef USE_AOMAP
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
#endif`,eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tg=`#ifdef USE_BATCHING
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
#endif`,ng=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ig=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ag=`#ifdef USE_IRIDESCENCE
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
#endif`,og=`#ifdef USE_BUMPMAP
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gg=`#define PI 3.141592653589793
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
} // validated`,_g=`vec3 transformedNormal = objectNormal;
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
#endif`,vg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wg=`#ifdef USE_ENVMAP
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
#endif`,Eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dg=`#ifdef USE_GRADIENTMAP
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
}`,Ng=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Og=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kg=`#ifdef USE_ENVMAP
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
#endif`,Bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hg=`PhysicalMaterial material;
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
#endif`,Wg=`uniform sampler2D dfgLUT;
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
}`,Xg=`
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
#endif`,qg=`#if defined( RE_IndirectDiffuse )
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n0=`#if defined( USE_POINTS_UV )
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
#endif`,i0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,s0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a0=`#if defined( USE_MORPHCOLORS )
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
#endif`,o0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`#ifdef USE_MORPHTARGETS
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
#endif`,c0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,d0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,m0=`#ifdef USE_NORMALMAP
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
#endif`,g0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,T0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,A0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,I0=`float getShadowMask() {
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
}`,L0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,D0=`#ifdef USE_SKINNING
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
#endif`,N0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,U0=`#ifdef USE_SKINNING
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
#endif`,F0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,O0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z0=`#ifdef USE_TRANSMISSION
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
#endif`,V0=`#ifdef USE_TRANSMISSION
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$0=`uniform sampler2D t2D;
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`uniform float backgroundBlurriness;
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`#include <common>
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
}`,Q0=`#if DEPTH_PACKING == 3200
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
}`,e_=`#define DISTANCE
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
}`,t_=`#define DISTANCE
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s_=`uniform float scale;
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
}`,r_=`uniform vec3 diffuse;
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
}`,a_=`#include <common>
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
}`,o_=`uniform vec3 diffuse;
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
}`,l_=`#define LAMBERT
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
}`,c_=`#define LAMBERT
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
}`,h_=`#define MATCAP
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
}`,u_=`#define MATCAP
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
}`,d_=`#define NORMAL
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
}`,f_=`#define NORMAL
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
}`,p_=`#define PHONG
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
}`,m_=`#define PHONG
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
}`,g_=`#define STANDARD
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
}`,__=`#define STANDARD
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
}`,v_=`#define TOON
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
}`,x_=`#define TOON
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
}`,y_=`uniform float size;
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
}`,b_=`uniform vec3 diffuse;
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
}`,S_=`#include <common>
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
}`,M_=`uniform vec3 color;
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
}`,w_=`uniform float rotation;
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
}`,E_=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:$m,alphahash_pars_fragment:Ym,alphamap_fragment:Zm,alphamap_pars_fragment:jm,alphatest_fragment:Km,alphatest_pars_fragment:Jm,aomap_fragment:Qm,aomap_pars_fragment:eg,batching_pars_vertex:tg,batching_vertex:ng,begin_vertex:ig,beginnormal_vertex:sg,bsdfs:rg,iridescence_fragment:ag,bumpmap_pars_fragment:og,clipping_planes_fragment:lg,clipping_planes_pars_fragment:cg,clipping_planes_pars_vertex:hg,clipping_planes_vertex:ug,color_fragment:dg,color_pars_fragment:fg,color_pars_vertex:pg,color_vertex:mg,common:gg,defaultnormal_vertex:_g,displacementmap_pars_vertex:vg,displacementmap_vertex:xg,emissivemap_fragment:yg,emissivemap_pars_fragment:bg,colorspace_fragment:Sg,colorspace_pars_fragment:Mg,envmap_fragment:wg,envmap_common_pars_fragment:Eg,envmap_pars_fragment:Tg,envmap_pars_vertex:Ag,envmap_physical_pars_fragment:kg,envmap_vertex:Cg,fog_vertex:Rg,fog_pars_vertex:Pg,fog_fragment:Ig,fog_pars_fragment:Lg,gradientmap_pars_fragment:Dg,lightmap_pars_fragment:Ng,lights_lambert_fragment:Ug,lights_lambert_pars_fragment:Fg,lights_pars_begin:Og,lights_toon_fragment:Bg,lights_toon_pars_fragment:zg,lights_phong_fragment:Vg,lights_phong_pars_fragment:Gg,lights_physical_fragment:Hg,lights_physical_pars_fragment:Wg,lights_fragment_begin:Xg,lights_fragment_maps:qg,lights_fragment_end:$g,lightprobes_pars_fragment:Yg,logdepthbuf_fragment:Zg,logdepthbuf_pars_fragment:jg,logdepthbuf_pars_vertex:Kg,logdepthbuf_vertex:Jg,map_fragment:Qg,map_pars_fragment:e0,map_particle_fragment:t0,map_particle_pars_fragment:n0,metalnessmap_fragment:i0,metalnessmap_pars_fragment:s0,morphinstance_vertex:r0,morphcolor_vertex:a0,morphnormal_vertex:o0,morphtarget_pars_vertex:l0,morphtarget_vertex:c0,normal_fragment_begin:h0,normal_fragment_maps:u0,normal_pars_fragment:d0,normal_pars_vertex:f0,normal_vertex:p0,normalmap_pars_fragment:m0,clearcoat_normal_fragment_begin:g0,clearcoat_normal_fragment_maps:_0,clearcoat_pars_fragment:v0,iridescence_pars_fragment:x0,opaque_fragment:y0,packing:b0,premultiplied_alpha_fragment:S0,project_vertex:M0,dithering_fragment:w0,dithering_pars_fragment:E0,roughnessmap_fragment:T0,roughnessmap_pars_fragment:A0,shadowmap_pars_fragment:C0,shadowmap_pars_vertex:R0,shadowmap_vertex:P0,shadowmask_pars_fragment:I0,skinbase_vertex:L0,skinning_pars_vertex:D0,skinning_vertex:N0,skinnormal_vertex:U0,specularmap_fragment:F0,specularmap_pars_fragment:O0,tonemapping_fragment:k0,tonemapping_pars_fragment:B0,transmission_fragment:z0,transmission_pars_fragment:V0,uv_pars_fragment:G0,uv_pars_vertex:H0,uv_vertex:W0,worldpos_vertex:X0,background_vert:q0,background_frag:$0,backgroundCube_vert:Y0,backgroundCube_frag:Z0,cube_vert:j0,cube_frag:K0,depth_vert:J0,depth_frag:Q0,distance_vert:e_,distance_frag:t_,equirect_vert:n_,equirect_frag:i_,linedashed_vert:s_,linedashed_frag:r_,meshbasic_vert:a_,meshbasic_frag:o_,meshlambert_vert:l_,meshlambert_frag:c_,meshmatcap_vert:h_,meshmatcap_frag:u_,meshnormal_vert:d_,meshnormal_frag:f_,meshphong_vert:p_,meshphong_frag:m_,meshphysical_vert:g_,meshphysical_frag:__,meshtoon_vert:v_,meshtoon_frag:x_,points_vert:y_,points_frag:b_,shadow_vert:S_,shadow_frag:M_,sprite_vert:w_,sprite_frag:E_},Ee={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},Yn={basic:{uniforms:on([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:on([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:on([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:on([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:on([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new Te(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:on([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:on([Ee.points,Ee.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:on([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:on([Ee.common,Ee.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:on([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:on([Ee.sprite,Ee.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:on([Ee.common,Ee.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:on([Ee.lights,Ee.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Yn.physical={uniforms:on([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var zl={r:0,b:0,g:0},T_=new st,gf=new $e;gf.set(-1,0,0,0,1,0,0,0,1);function A_(i,e,t,n,s,r){let a=new Te(0),o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(x){let T=x.isScene===!0?x.background:null;if(T&&T.isTexture){let w=x.backgroundBlurriness>0;T=e.get(T,w)}return T}function m(x){let T=!1,w=f(x);w===null?p(a,o):w&&w.isColor&&(p(w,1),T=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,T){let w=f(T);w&&w.isCubeTexture?(c===void 0&&(c=new Qe(new Ui(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:us(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:Gt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,S,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(T_.makeRotationFromEuler(T.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(gf),c.material.toneMapped=tt.getTransfer(w.colorSpace)!==dt,(h!==w||d!==w.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=w,d=w.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new Qe(new yn(2,2),new Pt({name:"BackgroundMaterial",uniforms:us(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=tt.getTransfer(w.colorSpace)!==dt,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=w,d=w.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,T){x.getRGB(zl,Fh(i)),t.buffers.color.setClear(zl.r,zl.g,zl.b,T,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,T=1){a.set(x),o=T,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,p(a,o)},render:m,addToRenderList:v,dispose:g}}function C_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(D,I,W,L,X){let Z=!1,$=d(D,L,W,I);r!==$&&(r=$,c(r.object)),Z=f(D,L,W,X),Z&&m(D,L,W,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,w(D,I,W,L),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function d(D,I,W,L){let X=L.wireframe===!0,Z=n[I.id];Z===void 0&&(Z={},n[I.id]=Z);let $=D.isInstancedMesh===!0?D.id:0,le=Z[$];le===void 0&&(le={},Z[$]=le);let V=le[W.id];V===void 0&&(V={},le[W.id]=V);let K=V[X];return K===void 0&&(K=u(l()),V[X]=K),K}function u(D){let I=[],W=[],L=[];for(let X=0;X<t;X++)I[X]=0,W[X]=0,L[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:W,attributeDivisors:L,object:D,attributes:{},index:null}}function f(D,I,W,L){let X=r.attributes,Z=I.attributes,$=0,le=W.getAttributes();for(let V in le)if(le[V].location>=0){let oe=X[V],Me=Z[V];if(Me===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(Me=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(Me=D.instanceColor)),oe===void 0||oe.attribute!==Me||Me&&oe.data!==Me.data)return!0;$++}return r.attributesNum!==$||r.index!==L}function m(D,I,W,L){let X={},Z=I.attributes,$=0,le=W.getAttributes();for(let V in le)if(le[V].location>=0){let oe=Z[V];oe===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(oe=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(oe=D.instanceColor));let Me={};Me.attribute=oe,oe&&oe.data&&(Me.data=oe.data),X[V]=Me,$++}r.attributes=X,r.attributesNum=$,r.index=L}function v(){let D=r.newAttributes;for(let I=0,W=D.length;I<W;I++)D[I]=0}function p(D){g(D,0)}function g(D,I){let W=r.newAttributes,L=r.enabledAttributes,X=r.attributeDivisors;W[D]=1,L[D]===0&&(i.enableVertexAttribArray(D),L[D]=1),X[D]!==I&&(i.vertexAttribDivisor(D,I),X[D]=I)}function x(){let D=r.newAttributes,I=r.enabledAttributes;for(let W=0,L=I.length;W<L;W++)I[W]!==D[W]&&(i.disableVertexAttribArray(W),I[W]=0)}function T(D,I,W,L,X,Z,$){$===!0?i.vertexAttribIPointer(D,I,W,X,Z):i.vertexAttribPointer(D,I,W,L,X,Z)}function w(D,I,W,L){v();let X=L.attributes,Z=W.getAttributes(),$=I.defaultAttributeValues;for(let le in Z){let V=Z[le];if(V.location>=0){let K=X[le];if(K===void 0&&(le==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),le==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){let oe=K.normalized,Me=K.itemSize,Ue=e.get(K);if(Ue===void 0)continue;let Q=Ue.buffer,de=Ue.type,we=Ue.bytesPerElement,Ae=de===i.INT||de===i.UNSIGNED_INT||K.gpuType===nl;if(K.isInterleavedBufferAttribute){let _e=K.data,Oe=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,gt=K.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Fe=0;Fe<V.locationSize;Fe++)g(V.location+Fe,_e.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Fe=0;Fe<V.locationSize;Fe++)p(V.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Fe=0;Fe<V.locationSize;Fe++)T(V.location+Fe,Me/V.locationSize,de,oe,Oe*we,(gt+Me/V.locationSize*Fe)*we,Ae)}else{if(K.isInstancedBufferAttribute){for(let _e=0;_e<V.locationSize;_e++)g(V.location+_e,K.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let _e=0;_e<V.locationSize;_e++)p(V.location+_e);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let _e=0;_e<V.locationSize;_e++)T(V.location+_e,Me/V.locationSize,de,oe,Me*we,Me/V.locationSize*_e*we,Ae)}}else if($!==void 0){let oe=$[le];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(V.location,oe);break;case 3:i.vertexAttrib3fv(V.location,oe);break;case 4:i.vertexAttrib4fv(V.location,oe);break;default:i.vertexAttrib1fv(V.location,oe)}}}}x()}function y(){P();for(let D in n){let I=n[D];for(let W in I){let L=I[W];for(let X in L){let Z=L[X];for(let $ in Z)h(Z[$].object),delete Z[$];delete L[X]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let I=n[D.id];for(let W in I){let L=I[W];for(let X in L){let Z=L[X];for(let $ in Z)h(Z[$].object),delete Z[$];delete L[X]}}delete n[D.id]}function _(D){for(let I in n){let W=n[I];for(let L in W){let X=W[L];if(X[D.id]===void 0)continue;let Z=X[D.id];for(let $ in Z)h(Z[$].object),delete Z[$];delete X[D.id]}}}function b(D){for(let I in n){let W=n[I],L=D.isInstancedMesh===!0?D.id:0,X=W[L];if(X!==void 0){for(let Z in X){let $=X[Z];for(let le in $)h($[le].object),delete $[le];delete X[Z]}delete W[L],Object.keys(W).length===0&&delete n[I]}}}function P(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:y,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function R_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function P_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Fn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===Ct&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==pn&&_!==An&&!b&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:T,maxFragmentUniforms:w,maxSamples:y,samples:S}}function I_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Kt,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let m=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let x=r?0:n,T=x*4,w=g.clippingState||null;l.value=w,w=h(m,u,T,f);for(let y=0;y!==T;++y)w[y]=t[y];g.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,f,m){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=l.value,m!==!0||p===null){let g=f+v*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let T=0,w=f;T!==v;++T,w+=4)a.copy(d[T]).applyMatrix4(x,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var ga=class extends Mt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new kr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ui(5,5,5),r=new Pt({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gt,blending:Nn});r.uniforms.tEquirect.value=t;let a=new Qe(s,r),o=t.minFilter;return t.minFilter===mi&&(t.minFilter=hn),new $s(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},$d=256,L_=3,D_=20,_f=256,vf=16,N_=3,U_=new U,F_=new Te,Qs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new $s(1,10,null),this._boxMesh=new Qe(new Ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=U_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(F_));let p=new $s(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=m,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($d,Hd(e))}_fromTexture(e,t){e.mapping===cs||e.mapping===js?this._setSize(e.image.length===0?$d:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Yd(e,!1,!1),n=Math.log2(e)-L_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Yd(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===cs||e.mapping===js?(this._cubemapMaterial===null&&(this._cubemapMaterial=jd()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zd()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=O_(),this._integrationMaterial=k_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-N_)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(_f*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=B_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Yd(i,e,t){return new ga(i,{minFilter:mi,generateMipmaps:e,type:Ct,colorSpace:Ir,depthBuffer:t})}function _a(i,e,t){return new Pt({name:i,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:Gt,blending:Nn,depthTest:!1,depthWrite:!1})}function O_(){return _a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${_f}u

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
	`)}function k_(){return _a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vf}},`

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
	`)}function B_(){return _a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${D_}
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
	`)}function Zd(){return _a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jd(){return _a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function z_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Qo||f===el)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new ga(m.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,m=f===Qo||f===el,v=f===cs||f===js;if(m||v){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Qs(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let x=u.image;return m&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new Qs(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===Qo?u.mapping=cs:f===el&&(u.mapping=js),u}function l(u){let f=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&f++;return f===m}function c(u){let f=u.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function V_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ts("WebGLRenderer: "+n+" extension not supported."),s}}}function G_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(m){let v=m.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function d(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let x=v!==null?v.array.length:p.array.length/3-1,T=p.count>=65535?Fr:Ur,w=new T(Math.ceil(x/3)*6,1),y=w.array;if(v!==null){let _=v.array;g=v.version;for(let b=0,P=0;b<x;b+=3){let C=_[b+0],D=_[b+1],I=_[b+2];y[P++]=C,y[P++]=D,y[P++]=D,y[P++]=I,y[P++]=I,y[P++]=C}}else{g=p.version;for(let _=0,b=0;_<x;_+=3){let P=_+0,C=_+1,D=_+2;y[b++]=P,y[b++]=C,y[b++]=C,y[b++]=D,y[b++]=D,y[b++]=P}}w.version=g;let S=r.get(m);S&&e.remove(S),r.set(m,w)}function u(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&d(m)}else d(m);return r.get(m)}function f(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function H_(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),t.update(u,n,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let v=0;for(let p=0;p<f;p++)v+=u[p];t.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function W_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:He("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function X_(i,e,t){let n=new WeakMap,s=new vt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let P=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],T=0;f===!0&&(T=1),m===!0&&(T=2),v===!0&&(T=3);let w=o.attributes.position.count*T,y=1;w>e.maxTextureSize&&(y=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let S=new Float32Array(w*y*4*d),_=new Nr(S,w,y,d);_.type=An,_.needsUpdate=!0;let b=T*4;for(let C=0;C<d;C++){let D=p[C],I=g[C],W=x[C],L=w*y*4*C;for(let X=0;X<D.count;X++){let Z=X*b;f===!0&&(s.fromBufferAttribute(D,X),S[L+Z+0]=s.x,S[L+Z+1]=s.y,S[L+Z+2]=s.z,S[L+Z+3]=0),m===!0&&(s.fromBufferAttribute(I,X),S[L+Z+4]=s.x,S[L+Z+5]=s.y,S[L+Z+6]=s.z,S[L+Z+7]=0),v===!0&&(s.fromBufferAttribute(W,X),S[L+Z+8]=s.x,S[L+Z+9]=s.y,S[L+Z+10]=s.z,S[L+Z+11]=W.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new De(w,y)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function q_(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var $_={[Jr]:"LINEAR_TONE_MAPPING",[Qr]:"REINHARD_TONE_MAPPING",[ea]:"CINEON_TONE_MAPPING",[ta]:"ACES_FILMIC_TONE_MAPPING",[ia]:"AGX_TONE_MAPPING",[ls]:"NEUTRAL_TONE_MAPPING",[na]:"CUSTOM_TONE_MAPPING"};function Y_(i,e,t,n,s,r){let a=new Mt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Et;h.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mt([0,2,0,0,2,0],2));let d=new Hs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Qe(h,d),f=new rs(-1,1,1,-1,0,1),m=null,v=null,p=!1,g,x=null,T=[],w=!1;this.setSize=function(y,S){a.setSize(y,S),o!==null&&o.setSize(y,S),l!==null&&l.setSize(y,S);for(let _=0;_<T.length;_++){let b=T[_];b.setSize&&b.setSize(y,S)}},this.setEffects=function(y){T=y,w=T.length>0&&T[0].isRenderPass===!0;let S=a.width,_=a.height;T.length>0&&o===null&&(o=new Mt(S,_,{type:Ct,depthBuffer:!1,stencilBuffer:!1}),l=new Mt(S,_,{type:Ct,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&T.some(P=>P.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new fi(S,_),r===!0&&(c.format=gi,c.type=hs)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let P=0;P<T.length;P++){let C=T[P];C.setSize&&C.setSize(S,_),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(y,S){if(p||y.toneMapping===qn&&T.length===0)return!1;if(x=S,S!==null){let _=S.width,b=S.height;(a.width!==_||a.height!==b)&&this.setSize(_,b)}return w===!1&&y.setRenderTarget(a),g=y.toneMapping,y.toneMapping=qn,!0},this.hasRenderPass=function(){return w},this.end=function(y,S){y.toneMapping=g,p=!0;let _=a,b=o;for(let P=0;P<T.length;P++){let C=T[P];C.enabled!==!1&&(C.render(y,b,_,S),C.needsSwap!==!1&&(_=b,b=b===o?l:o))}if(m!==y.outputColorSpace||v!==y.toneMapping){m=y.outputColorSpace,v=y.toneMapping,d.defines={},tt.getTransfer(m)===dt&&(d.defines.SRGB_TRANSFER="");let P=$_[v];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,y.setRenderTarget(x),y.render(u,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var xf=new Qt,yf=new fi(1,1),bf=new Br(1),Sf=new Nr,Mf=new Oo,wf=new kr,Kd=[],Jd=[],Qd=new Float32Array(16),ef=new Float32Array(9),tf=new Float32Array(4);function er(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kd[s];if(r===void 0&&(r=new Float32Array(s),Kd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hl(i,e){let t=Jd[e];t===void 0&&(t=new Int32Array(e),Jd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Z_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function j_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function K_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function J_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function Q_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;tf.set(n),i.uniformMatrix2fv(this.addr,!1,tf),Wt(t,n)}}function ev(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;ef.set(n),i.uniformMatrix3fv(this.addr,!1,ef),Wt(t,n)}}function tv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;Qd.set(n),i.uniformMatrix4fv(this.addr,!1,Qd),Wt(t,n)}}function nv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function av(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function lv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function Wl(i){return i.version===0&&(i.compareFunction=Lh,i.needsUpdate=!0),i}function hv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wl(yf):r=xf,t.setTexture2D(e||r,s)}function uv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mf,s)}function dv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wl(bf):r=wf,t.setTextureCube(e||r,s)}function fv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Sf,s)}function pv(i){switch(i){case 5126:return Z_;case 35664:return j_;case 35665:return K_;case 35666:return J_;case 35674:return Q_;case 35675:return ev;case 35676:return tv;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return sv;case 35669:case 35673:return rv;case 5125:return av;case 36294:return ov;case 36295:return lv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return hv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return fv}}function mv(i,e){i.uniform1fv(this.addr,e)}function gv(i,e){let t=er(e,this.size,2);i.uniform2fv(this.addr,t)}function _v(i,e){let t=er(e,this.size,3);i.uniform3fv(this.addr,t)}function vv(i,e){let t=er(e,this.size,4);i.uniform4fv(this.addr,t)}function xv(i,e){let t=er(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function yv(i,e){let t=er(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function bv(i,e){let t=er(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Sv(i,e){i.uniform1iv(this.addr,e)}function Mv(i,e){i.uniform2iv(this.addr,e)}function wv(i,e){i.uniform3iv(this.addr,e)}function Ev(i,e){i.uniform4iv(this.addr,e)}function Tv(i,e){i.uniform1uiv(this.addr,e)}function Av(i,e){i.uniform2uiv(this.addr,e)}function Cv(i,e){i.uniform3uiv(this.addr,e)}function Rv(i,e){i.uniform4uiv(this.addr,e)}function Pv(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wl(yf):a=xf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Iv(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Mf,r[a])}function Lv(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wl(bf):a=wf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Dv(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Sf,r[a])}function Nv(i){switch(i){case 5126:return mv;case 35664:return gv;case 35665:return _v;case 35666:return vv;case 35674:return xv;case 35675:return yv;case 35676:return bv;case 5124:case 35670:return Sv;case 35667:case 35671:return Mv;case 35668:case 35672:return wv;case 35669:case 35673:return Ev;case 5125:return Tv;case 36294:return Av;case 36295:return Cv;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Pv;case 35679:case 36299:case 36307:return Iv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Dv}}var Gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=pv(t.type)}},Hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nv(t.type)}},Wh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},zh=/(\w+)(\])?(\[|\.)?/g;function nf(i,e){i.seq.push(e),i.map[e.id]=e}function Uv(i,e,t){let n=i.name,s=n.length;for(zh.lastIndex=0;;){let r=zh.exec(n),a=zh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){nf(t,c===void 0?new Gh(o,i,e):new Hh(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Wh(o),nf(t,d)),t=d}}}var Js=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Uv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function sf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Fv=37297,Ov=0;function kv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var rf=new $e;function Bv(i){tt._getMatrix(rf,tt.workingColorSpace,i);let e=`mat3( ${rf.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Lr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return ze("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function af(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+kv(i.getShaderSource(e),o)}else return r}function zv(i,e){let t=Bv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Vv={[Jr]:"Linear",[Qr]:"Reinhard",[ea]:"Cineon",[ta]:"ACESFilmic",[ia]:"AgX",[ls]:"Neutral",[na]:"Custom"};function Gv(i,e){let t=Vv[e];return t===void 0?(ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Vl=new U;function Hv(){tt.getLuminanceCoefficients(Vl);let i=Vl.x.toFixed(4),e=Vl.y.toFixed(4),t=Vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function Xv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function qv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ma(i){return i!==""}function of(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var $v=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xh(i){return i.replace($v,Yv)}function Yv(i,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xh(t)}var Zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cf(i){return i.replace(Zv,jv)}function jv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Kv={[as]:"SHADOWMAP_TYPE_PCF",[Ys]:"SHADOWMAP_TYPE_VSM"};function Jv(i){return Kv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qv={[js]:"ENVMAP_MODE_REFRACTION"};function ex(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Qv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tx={[Jo]:"ENVMAP_BLENDING_MULTIPLY",[Cd]:"ENVMAP_BLENDING_MIX",[Rd]:"ENVMAP_BLENDING_ADD"};function nx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":tx[i.combine]||"ENVMAP_BLENDING_NONE"}function ix(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Jv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ex(t),d=nx(t),u=Wv(t),f=Xv(r),m=s.createProgram(),v,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ma).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ma).join(`
`),p.length>0&&(p+=`
`)):(v=[hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),p=[hf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?Je.tonemapping_pars_fragment:"",t.toneMapping!==qn?Gv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,zv("linearToOutputTexel",t.outputColorSpace),Hv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ma).join(`
`)),a=Xh(a),a=of(a,t),a=lf(a,t),o=Xh(o),o=of(o,t),o=lf(o,t),a=cf(a),o=cf(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=g+v+a,T=g+p+o,w=sf(s,s.VERTEX_SHADER,x),y=sf(s,s.FRAGMENT_SHADER,T);s.attachShader(m,w),s.attachShader(m,y),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(C){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(m)||"",I=s.getShaderInfoLog(w)||"",W=s.getShaderInfoLog(y)||"",L=D.trim(),X=I.trim(),Z=W.trim(),$=!0,le=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,w,y);else{let V=af(s,w,"vertex"),K=af(s,y,"fragment");He("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+V+`
`+K)}else L!==""?ze("WebGLProgram: Program Info Log:",L):(X===""||Z==="")&&(le=!1);le&&(C.diagnostics={runnable:$,programLog:L,vertexShader:{log:X,prefix:v},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(w),s.deleteShader(y),_=new Js(s,m),b=qv(s,m)}let _;this.getUniforms=function(){return _===void 0&&S(this),_};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(m,Fv)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ov++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=y,this}var sx=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $h(e),t.set(e,n)),n}},$h=class{constructor(e){this.id=sx++,this.code=e,this.usedTimes=0}};function rx(i){return i===Vi||i===ca||i===ha}function ax(i,e,t,n,s,r){let a=new zs,o=new qh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,b,P,C,D,I){let W=C.fog,L=D.geometry,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,Z=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,$=e.get(_.envMap||X,Z),le=u[_.type],V=n.precision;_.precision!==null&&(V=n.getMaxPrecision(_.precision),V!==_.precision&&ze("WebGLProgram.getParameters:",_.precision,"not supported, using",V,"instead."));let K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,oe=K!==void 0?K.length:0,Me=0;L.morphAttributes.position!==void 0&&(Me=1),L.morphAttributes.normal!==void 0&&(Me=2),L.morphAttributes.color!==void 0&&(Me=3);let Ue,Q,de,we;if(le){let j=Yn[le];Ue=j.vertexShader,Q=j.fragmentShader}else{Ue=_.vertexShader,Q=_.fragmentShader;let j=o.getVertexShaderStage(_),ct=o.getFragmentShaderStage(_);o.update(_,j,ct),de=j.id,we=ct.id}let Ae=i.getRenderTarget(),_e=i.state.buffers.depth.getReversed(),Oe=D.isInstancedMesh===!0,gt=D.isBatchedMesh===!0,Fe=!!_.map,lt=!!_.matcap,ht=!!$,Ze=ht&&$.isPMREMTexture===!0,Rt=!!_.aoMap,wt=!!_.lightMap,je=!!_.bumpMap&&_.wireframe===!1,pt=!!_.normalMap,ln=!!_.displacementMap,B=!!_.emissiveMap,ce=!!_.metalnessMap,Re=!!_.roughnessMap,Ve=_.anisotropy>0,F=_.clearcoat>0,rt=_.diffuseRoughness>0,nt=_.dispersion>0,et=_.retroreflectivity>0,ye=_.iridescence>0,It=_.sheen>0,ke=_.transmission>0,We=Ve&&!!_.anisotropyMap,R=F&&!!_.clearcoatMap,M=F&&!!_.clearcoatNormalMap,q=F&&!!_.clearcoatRoughnessMap,ue=rt&&!!_.diffuseRoughnessMap,ae=ye&&!!_.iridescenceMap,me=ye&&!!_.iridescenceThicknessMap,be=It&&!!_.sheenColorMap,ne=It&&!!_.sheenRoughnessMap,ie=!!_.specularMap,ve=!!_.specularColorMap,N=!!_.specularIntensityMap,re=ke&&!!_.transmissionMap,te=ke&&!!_.thicknessMap,xe=!!_.gradientMap,fe=!!_.alphaMap,ge=_.alphaTest>0,Le=!!_.alphaHash,H=!!_.extensions,he=qn;_.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(he=i.toneMapping);let Ce=Ze?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Xe={shaderID:le,shaderType:_.type,shaderName:_.name,vertexShader:Ue,fragmentShader:Q,defines:_.defines,customVertexShaderID:de,customFragmentShaderID:we,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:V,batching:gt,batchingColor:gt&&D._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&D.instanceColor!==null,instancingMorph:Oe&&D.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Fe,matcap:lt,envMap:ht,envMapMode:ht&&$.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?Ce.length-1:null,envMapSize:Ze?Ce[0].width:null,aoMap:Rt,lightMap:wt,bumpMap:je,normalMap:pt,displacementMap:ln,emissiveMap:B,normalMapObjectSpace:pt&&_.normalMapType===Bl,normalMapTangentSpace:pt&&_.normalMapType===ua,packedNormalMap:pt&&_.normalMapType===ua&&rx(_.normalMap.format),metalnessMap:ce,roughnessMap:Re,anisotropy:Ve,anisotropyMap:We,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:q,diffuseRoughness:rt,diffuseRoughnessMap:ue,dispersion:nt,retroreflection:et,iridescence:ye,iridescenceMap:ae,iridescenceThicknessMap:me,sheen:It,sheenColorMap:be,sheenRoughnessMap:ne,specularMap:ie,specularColorMap:ve,specularIntensityMap:N,transmission:ke,transmissionMap:re,thicknessMap:te,gradientMap:xe,opaque:_.transparent===!1&&_.blending===Zs&&_.alphaToCoverage===!1,alphaMap:fe,alphaTest:ge,alphaHash:Le,combine:_.combine,mapUv:Fe&&f(_.map.channel),aoMapUv:Rt&&f(_.aoMap.channel),lightMapUv:wt&&f(_.lightMap.channel),bumpMapUv:je&&f(_.bumpMap.channel),normalMapUv:pt&&f(_.normalMap.channel),displacementMapUv:ln&&f(_.displacementMap.channel),emissiveMapUv:B&&f(_.emissiveMap.channel),metalnessMapUv:ce&&f(_.metalnessMap.channel),roughnessMapUv:Re&&f(_.roughnessMap.channel),anisotropyMapUv:We&&f(_.anisotropyMap.channel),clearcoatMapUv:R&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:me&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:be&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(_.sheenRoughnessMap.channel),specularMapUv:ie&&f(_.specularMap.channel),specularColorMapUv:ve&&f(_.specularColorMap.channel),specularIntensityMapUv:N&&f(_.specularIntensityMap.channel),transmissionMapUv:re&&f(_.transmissionMap.channel),thicknessMapUv:te&&f(_.thicknessMap.channel),alphaMapUv:fe&&f(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(pt||Ve),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(Fe||fe),fog:!!W,useFog:_.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&pt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_e,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Me,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:I.filter(j=>j.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:Fe&&_.map.isVideoTexture===!0&&tt.getTransfer(_.map.colorSpace)===dt,decodeVideoTextureEmissive:B&&_.emissiveMap.isVideoTexture===!0&&tt.getTransfer(_.emissiveMap.colorSpace)===dt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===fn,flipSided:_.side===Gt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:H&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(H&&_.extensions.multiDraw===!0||gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function v(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let P in _.defines)b.push(P),b.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(p(b,_),g(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function p(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function g(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){let b=u[_.type],P;if(b){let C=Yn[b];P=Mn.clone(C.uniforms)}else P=_.uniforms;return P}function T(_,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new ix(i,b,_,s),c.push(P),h.set(b,P)),P}function w(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function y(_){o.remove(_)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:x,acquireProgram:T,releaseProgram:w,releaseShaderCache:y,programs:c,dispose:S}}function ox(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function lx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function uf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function df(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,m,v,p,g){let x=i[e];return x===void 0?(x={id:u.id,object:u,geometry:f,material:m,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:g},i[e]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=m,x.materialVariant=a(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=p,x.group=g),e++,x}function l(u,f,m,v,p,g,x){x.reversedDepth===!0&&(p=-p);let T=o(u,f,m,v,p,g);m.transmission>0?n.push(T):m.transparent===!0?s.push(T):t.push(T)}function c(u,f,m,v,p,g){let x=o(u,f,m,v,p,g);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function h(u,f){t.length>1&&t.sort(u||lx),n.length>1&&n.sort(f||uf),s.length>1&&s.sort(f||uf)}function d(){for(let u=e,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function cx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new df,i.set(n,[a])):s>=r.length?(a=new df,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Te};break;case"SpotLight":t={position:new U,direction:new U,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function ux(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var dx=0;function fx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function px(i){let e=new hx,t=ux(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new st,a=new st;function o(c){let h=0,d=0,u=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let f=0,m=0,v=0,p=0,g=0,x=0,T=0,w=0,y=0,S=0,_=0,b=0,P=0,C=0;c.sort(fx);for(let I=0,W=c.length;I<W;I++){let L=c[I],X=L.color,Z=L.intensity,$=L.distance,le=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Vi?le=L.shadow.map.texture:le=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=X.r*Z,d+=X.g*Z,u+=X.b*Z;else if(L.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(L.sh.coefficients[V],Z);C++}else if(L.isSunLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,oe=t.get(L);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[m]=oe,n.sunShadowMap[m]=le;let Me=K.getViewportCount();for(let Ue=0;Ue<Me;Ue++)n.sunShadowMatrix[v+Ue]=K.getMatrix(Ue),n.sunShadowCascade[v+Ue]=K._cascadeData[Ue];v+=Me,m++}n.sun[f]=V,f++}else if(L.isDirectionalLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,oe=t.get(L);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize=K.mapSize,n.directionalShadow[p]=oe,n.directionalShadowMap[p]=le,n.directionalShadowMatrix[p]=L.shadow.matrix,y++}n.directional[p]=V,p++}else if(L.isSpotLight){let V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(X).multiplyScalar(Z),V.distance=$,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,n.spot[x]=V;let K=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,K.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[x]=K.matrix,L.castShadow){let oe=t.get(L);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize=K.mapSize,n.spotShadow[x]=oe,n.spotShadowMap[x]=le,_++}x++}else if(L.isRectAreaLight){let V=e.get(L);V.color.copy(X).multiplyScalar(Z),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),n.rectArea[T]=V,T++}else if(L.isPointLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let K=L.shadow,oe=t.get(L);oe.shadowIntensity=K.intensity,oe.shadowBias=K.bias,oe.shadowNormalBias=K.normalBias,oe.shadowRadius=K.radius,oe.shadowMapSize=K.mapSize,oe.shadowCameraNear=K.camera.near,oe.shadowCameraFar=K.camera.far,n.pointShadow[g]=oe,n.pointShadowMap[g]=le,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=V,g++}else if(L.isHemisphereLight){let V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(Z),V.groundColor.copy(L.groundColor).multiplyScalar(Z),n.hemi[w]=V,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let D=n.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==T||D.hemiLength!==w||D.numSunShadows!==m||D.numDirectionalShadows!==y||D.numPointShadows!==S||D.numSpotShadows!==_||D.numSpotMaps!==b||D.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=p,n.spot.length=x,n.rectArea.length=T,n.point.length=g,n.hemi.length=w,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+b-P,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,D.sunLength=f,D.directionalLength=p,D.pointLength=g,D.spotLength=x,D.rectAreaLength=T,D.hemiLength=w,D.numSunShadows=m,D.numDirectionalShadows=y,D.numPointShadows=S,D.numSpotShadows=_,D.numSpotMaps=b,D.numLightProbes=C,n.version=dx++)}function l(c,h){let d=0,u=0,f=0,m=0,v=0,p=0,g=h.matrixWorldInverse;for(let x=0,T=c.length;x<T;x++){let w=c[x];if(w.isSunLight){let y=n.sun[d];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(g),d++}else if(w.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(w.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),m++}else if(w.isRectAreaLight){let y=n.rectArea[v];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(w.width*.5,0,0),y.halfHeight.set(0,w.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(w.matrixWorld),y.position.applyMatrix4(g),f++}else if(w.isHemisphereLight){let y=n.hemi[p];y.direction.setFromMatrixPosition(w.matrixWorld),y.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function ff(i){let e=new px(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function mx(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ff(i),e.set(s,[o])):r>=a.length?(o=new ff(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var gx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_x=`uniform sampler2D shadow_pass;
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
}`,vx=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],xx=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],pf=new st,pa=new U,Vh=new U;function yx(i,e,t){let n=new Di,s=new De,r=new De,a=new vt,o=new Xs,l=new zo,c={},h=t.maxTextureSize,d={[zi]:Gt,[Gt]:zi,[fn]:fn},u=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:gx,fragmentShader:_x}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new Et;m.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Qe(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=as;let g=this.type;this.render=function(S,_,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===cd&&(ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=as);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Nn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let W=g!==this.type;W&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(X=>X.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,X=S.length;L<X;L++){let Z=S[L],$=Z.shadow;if($===void 0){ze("WebGLShadowMap:",Z,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let le=$.getFrameExtents();s.multiply(le),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,$.mapSize.y=r.y));let V=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=V,$.map===null||W===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Ys){if(Z.isPointLight){ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Mt(s.x,s.y,{format:Vi,type:Ct,minFilter:hn,magFilter:hn,generateMipmaps:!1}),$.map.texture.name=Z.name+".shadowMap",$.map.depthTexture=new fi(s.x,s.y,An),$.map.depthTexture.name=Z.name+".shadowMapDepth",$.map.depthTexture.format=ci,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Lt,$.map.depthTexture.magFilter=Lt}else Z.isPointLight?($.map=new ga(s.x),$.map.depthTexture=new Br(s.x,Un)):($.map=new Mt(s.x,s.y),$.map.depthTexture=new fi(s.x,s.y,Un)),$.map.depthTexture.name=Z.name+".shadowMap",$.map.depthTexture.format=ci,this.type===as?($.map.depthTexture.compareFunction=V?Ih:Ph,$.map.depthTexture.minFilter=hn,$.map.depthTexture.magFilter=hn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Lt,$.map.depthTexture.magFilter=Lt);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let K=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();Z.isPointLight!==!0&&$.updateMatrices(Z,b);let oe=($.camera.layers.mask&4294967294)!==0?$.camera.layers:b.layers;for(let Me=0;Me<K;Me++){let Ue=$.getCamera(Me);if(Z.isPointLight){let Q=$.camera,de=$.matrix,we=Z.distance||Q.far;we!==Q.far&&(Q.far=we,Q.updateProjectionMatrix()),pa.setFromMatrixPosition(Z.matrixWorld),Q.position.copy(pa),Vh.copy(Q.position),Vh.add(vx[Me]),Q.up.copy(xx[Me]),Q.lookAt(Vh),Q.updateMatrixWorld(),de.makeTranslation(-pa.x,-pa.y,-pa.z),pf.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),$._frustum.setFromProjectionMatrix(pf,Q.coordinateSystem,Q.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Me),i.clear();else{Me===0&&(i.setRenderTarget($.map),i.clear());let Q=$.getViewport(Me);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),I.viewport(a)}n=$.getFrustum(Me),w(_,b,Ue,Z,oe,this.type)}$.isPointLightShadow!==!0&&this.type===Ys&&x($,b),$.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(P,C,D)};function x(S,_){let b=e.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new Mt(s.x,s.y,{format:Vi,type:Ct}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(_,null,b,u,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(_,null,b,f,v,null)}function T(S,_,b,P){let C=null,D=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)C=D;else if(C=b.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let I=C.uuid,W=_.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let X=L[W];X===void 0&&(X=C.clone(),L[W]=X,_.addEventListener("dispose",y)),C=X}if(C.visible=_.visible,C.wireframe=_.wireframe,P===Ys?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:d[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let I=i.properties.get(C);I.light=b}return C}function w(S,_,b,P,C,D){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Ys)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let L=e.update(S),X=S.material;if(Array.isArray(X)){let Z=L.groups;for(let $=0,le=Z.length;$<le;$++){let V=Z[$],K=X[V.materialIndex];if(K&&K.visible){let oe=T(S,K,P,D);S.onBeforeShadow(i,S,_,b,L,oe,V),i.renderBufferDirect(b,null,L,oe,S,V),S.onAfterShadow(i,S,_,b,L,oe,V)}}}else if(X.visible){let Z=T(S,X,P,D);S.onBeforeShadow(i,S,_,b,L,Z,null),i.renderBufferDirect(b,null,L,Z,S,null),S.onAfterShadow(i,S,_,b,L,Z,null)}}let W=S.children;for(let L=0,X=W.length;L<X;L++)w(W[L],_,b,P,C,D)}function y(S){S.target.removeEventListener("dispose",y);for(let b in c){let P=c[b],C=S.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function bx(i,e){function t(){let N=!1,re=new vt,te=null,xe=new vt(0,0,0,0);return{setMask:function(fe){te!==fe&&!N&&(i.colorMask(fe,fe,fe,fe),te=fe)},setLocked:function(fe){N=fe},setClear:function(fe,ge,Le,H,he){he===!0&&(fe*=H,ge*=H,Le*=H),re.set(fe,ge,Le,H),xe.equals(re)===!1&&(i.clearColor(fe,ge,Le,H),xe.copy(re))},reset:function(){N=!1,te=null,xe.set(-1,0,0,0)}}}function n(){let N=!1,re=!1,te=null,xe=null,fe=null;return{setReversed:function(ge){if(re!==ge){let Le=e.get("EXT_clip_control");ge?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),re=ge;let H=fe;fe=null,this.setClear(H)}},getReversed:function(){return re},setTest:function(ge){ge?_e(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(ge){te!==ge&&!N&&(i.depthMask(ge),te=ge)},setFunc:function(ge){if(re&&(ge=Gd[ge]),xe!==ge){switch(ge){case Eo:i.depthFunc(i.NEVER);break;case To:i.depthFunc(i.ALWAYS);break;case Ao:i.depthFunc(i.LESS);break;case Us:i.depthFunc(i.LEQUAL);break;case Co:i.depthFunc(i.EQUAL);break;case Ro:i.depthFunc(i.GEQUAL);break;case Po:i.depthFunc(i.GREATER);break;case Io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=ge}},setLocked:function(ge){N=ge},setClear:function(ge){fe!==ge&&(fe=ge,re&&(ge=1-ge),i.clearDepth(ge))},reset:function(){N=!1,te=null,xe=null,fe=null,re=!1}}}function s(){let N=!1,re=null,te=null,xe=null,fe=null,ge=null,Le=null,H=null,he=null;return{setTest:function(Ce){N||(Ce?_e(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(Ce){re!==Ce&&!N&&(i.stencilMask(Ce),re=Ce)},setFunc:function(Ce,Xe,j){(te!==Ce||xe!==Xe||fe!==j)&&(i.stencilFunc(Ce,Xe,j),te=Ce,xe=Xe,fe=j)},setOp:function(Ce,Xe,j){(ge!==Ce||Le!==Xe||H!==j)&&(i.stencilOp(Ce,Xe,j),ge=Ce,Le=Xe,H=j)},setLocked:function(Ce){N=Ce},setClear:function(Ce){he!==Ce&&(i.clearStencil(Ce),he=Ce)},reset:function(){N=!1,re=null,te=null,xe=null,fe=null,ge=null,Le=null,H=null,he=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,m=[],v=null,p=!1,g=null,x=null,T=null,w=null,y=null,S=null,_=null,b=new Te(0,0,0),P=0,C=!1,D=null,I=null,W=null,L=null,X=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,le=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(V)[1]),$=le>=1):V.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),$=le>=2);let K=null,oe={},Me=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),Q=new vt().fromArray(Me),de=new vt().fromArray(Ue);function we(N,re,te,xe){let fe=new Uint8Array(4),ge=i.createTexture();i.bindTexture(N,ge),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<te;Le++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(re+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return ge}let Ae={};Ae[i.TEXTURE_2D]=we(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=we(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=we(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=we(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(i.DEPTH_TEST),a.setFunc(Us),je(!1),pt(_h),_e(i.CULL_FACE),Rt(Nn);function _e(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Oe(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function gt(N,re){return u[N]!==re?(i.bindFramebuffer(N,re),u[N]=re,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=re),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=re),!0):!1}function Fe(N,re){let te=m,xe=!1;if(N){te=f.get(re),te===void 0&&(te=[],f.set(re,te));let fe=N.textures;if(te.length!==fe.length||te[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Le=fe.length;ge<Le;ge++)te[ge]=i.COLOR_ATTACHMENT0+ge;te.length=fe.length,xe=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,xe=!0);xe&&i.drawBuffers(te)}function lt(N){return v!==N?(i.useProgram(N),v=N,!0):!1}let ht={[os]:i.FUNC_ADD,[ud]:i.FUNC_SUBTRACT,[dd]:i.FUNC_REVERSE_SUBTRACT};ht[fd]=i.MIN,ht[pd]=i.MAX;let Ze={[md]:i.ZERO,[gd]:i.ONE,[_d]:i.SRC_COLOR,[yh]:i.SRC_ALPHA,[Md]:i.SRC_ALPHA_SATURATE,[bd]:i.DST_COLOR,[xd]:i.DST_ALPHA,[vd]:i.ONE_MINUS_SRC_COLOR,[bh]:i.ONE_MINUS_SRC_ALPHA,[Sd]:i.ONE_MINUS_DST_COLOR,[yd]:i.ONE_MINUS_DST_ALPHA,[wd]:i.CONSTANT_COLOR,[Ed]:i.ONE_MINUS_CONSTANT_COLOR,[Td]:i.CONSTANT_ALPHA,[Ad]:i.ONE_MINUS_CONSTANT_ALPHA};function Rt(N,re,te,xe,fe,ge,Le,H,he,Ce){if(N===Nn){p===!0&&(Oe(i.BLEND),p=!1);return}if(p===!1&&(_e(i.BLEND),p=!0),N!==hd){if(N!==g||Ce!==C){if((x!==os||y!==os)&&(i.blendEquation(i.FUNC_ADD),x=os,y=os),Ce)switch(N){case Zs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFunc(i.ONE,i.ONE);break;case vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:He("WebGLState: Invalid blending: ",N);break}else switch(N){case Zs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vh:He("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:He("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:He("WebGLState: Invalid blending: ",N);break}T=null,w=null,S=null,_=null,b.set(0,0,0),P=0,g=N,C=Ce}return}fe=fe||re,ge=ge||te,Le=Le||xe,(re!==x||fe!==y)&&(i.blendEquationSeparate(ht[re],ht[fe]),x=re,y=fe),(te!==T||xe!==w||ge!==S||Le!==_)&&(i.blendFuncSeparate(Ze[te],Ze[xe],Ze[ge],Ze[Le]),T=te,w=xe,S=ge,_=Le),(H.equals(b)===!1||he!==P)&&(i.blendColor(H.r,H.g,H.b,he),b.copy(H),P=he),g=N,C=!1}function wt(N,re){N.side===fn?Oe(i.CULL_FACE):_e(i.CULL_FACE);let te=N.side===Gt;re&&(te=!te),je(te),N.blending===Zs&&N.transparent===!1?Rt(Nn):Rt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let xe=N.stencilWrite;o.setTest(xe),xe&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),B(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?_e(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function je(N){D!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),D=N)}function pt(N){N!==od?(_e(i.CULL_FACE),N!==I&&(N===_h?i.cullFace(i.BACK):N===ld?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),I=N}function ln(N){N!==W&&($&&i.lineWidth(N),W=N)}function B(N,re,te){N?(_e(i.POLYGON_OFFSET_FILL),(L!==re||X!==te)&&(L=re,X=te,a.getReversed()&&(re=-re,te=-te),i.polygonOffset(re,te))):Oe(i.POLYGON_OFFSET_FILL)}function ce(N){N?_e(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function Re(N){N===void 0&&(N=i.TEXTURE0+Z-1),K!==N&&(i.activeTexture(N),K=N)}function Ve(N,re,te){te===void 0&&(K===null?te=i.TEXTURE0+Z-1:te=K);let xe=oe[te];xe===void 0&&(xe={type:void 0,texture:void 0},oe[te]=xe),(xe.type!==N||xe.texture!==re)&&(K!==te&&(i.activeTexture(te),K=te),i.bindTexture(N,re||Ae[N]),xe.type=N,xe.texture=re)}function F(){let N=oe[K];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function rt(){try{i.compressedTexImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function et(){try{i.texSubImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function ye(){try{i.texSubImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function It(){try{i.compressedTexSubImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function We(){try{i.texStorage2D(...arguments)}catch(N){He("WebGLState:",N)}}function R(){try{i.texStorage3D(...arguments)}catch(N){He("WebGLState:",N)}}function M(){try{i.texImage2D(...arguments)}catch(N){He("WebGLState:",N)}}function q(){try{i.texImage3D(...arguments)}catch(N){He("WebGLState:",N)}}function ue(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function ae(N,re){d[N]!==re&&(i.pixelStorei(N,re),d[N]=re)}function me(N){Q.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Q.copy(N))}function be(N){de.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),de.copy(N))}function ne(N,re){let te=c.get(re);te===void 0&&(te=new WeakMap,c.set(re,te));let xe=te.get(N);xe===void 0&&(xe=i.getUniformBlockIndex(re,N.name),i.uniformBlockBinding(re,xe,xe),te.set(N,xe))}function ie(N,re,te){let fe=c.get(re).get(N);l[fe]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,te),l[fe]=te)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},K=null,oe={},u={},l={},f=new WeakMap,m=[],v=null,p=!1,g=null,x=null,T=null,w=null,y=null,S=null,_=null,b=new Te(0,0,0),P=0,C=!1,D=null,I=null,W=null,L=null,X=null,Q.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_e,disable:Oe,bindFramebuffer:gt,drawBuffers:Fe,useProgram:lt,setBlending:Rt,setMaterial:wt,setFlipSided:je,setCullFace:pt,setLineWidth:ln,setPolygonOffset:B,setScissorTest:ce,activeTexture:Re,bindTexture:Ve,unbindTexture:F,compressedTexImage2D:rt,compressedTexImage3D:nt,texImage2D:M,texImage3D:q,pixelStorei:ae,getParameter:ue,updateUBOMapping:ne,uniformBlockBinding:ie,texStorage2D:We,texStorage3D:R,texSubImage2D:et,texSubImage3D:ye,compressedTexSubImage2D:It,compressedTexSubImage3D:ke,scissor:me,viewport:be,reset:ve}}function Sx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,h=new WeakMap,d=new Set,u,f=new WeakMap,m=new Set,v=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return p?new OffscreenCanvas(R,M):Dr("canvas")}function x(R,M,q){let ue=1,ae=We(R);if((ae.width>q||ae.height>q)&&(ue=q/Math.max(ae.width,ae.height)),ue<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let me=Math.floor(ue*ae.width),be=Math.floor(ue*ae.height);u===void 0&&(u=g(me,be));let ne=M?g(me,be):u;return ne.width=me,ne.height=be,ne.getContext("2d").drawImage(R,0,0,me,be),ze("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+me+"x"+be+")."),ne}else return"data"in R&&ze("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),R;return R}function T(R){return R.generateMipmaps}function w(R){i.generateMipmap(R)}function y(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,M,q,ue,ae,me=!1){if(R!==null){if(i[R]!==void 0)return i[R];ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let be;ue&&(be=e.get("EXT_texture_norm16"),be||ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=M;if(M===i.RED&&(q===i.FLOAT&&(ne=i.R32F),q===i.HALF_FLOAT&&(ne=i.R16F),q===i.UNSIGNED_BYTE&&(ne=i.R8),q===i.UNSIGNED_SHORT&&be&&(ne=be.R16_EXT),q===i.SHORT&&be&&(ne=be.R16_SNORM_EXT)),M===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.R8UI),q===i.UNSIGNED_SHORT&&(ne=i.R16UI),q===i.UNSIGNED_INT&&(ne=i.R32UI),q===i.BYTE&&(ne=i.R8I),q===i.SHORT&&(ne=i.R16I),q===i.INT&&(ne=i.R32I)),M===i.RG&&(q===i.FLOAT&&(ne=i.RG32F),q===i.HALF_FLOAT&&(ne=i.RG16F),q===i.UNSIGNED_BYTE&&(ne=i.RG8),q===i.UNSIGNED_SHORT&&be&&(ne=be.RG16_EXT),q===i.SHORT&&be&&(ne=be.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.RG8UI),q===i.UNSIGNED_SHORT&&(ne=i.RG16UI),q===i.UNSIGNED_INT&&(ne=i.RG32UI),q===i.BYTE&&(ne=i.RG8I),q===i.SHORT&&(ne=i.RG16I),q===i.INT&&(ne=i.RG32I)),M===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),q===i.UNSIGNED_INT&&(ne=i.RGB32UI),q===i.BYTE&&(ne=i.RGB8I),q===i.SHORT&&(ne=i.RGB16I),q===i.INT&&(ne=i.RGB32I)),M===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),q===i.UNSIGNED_INT&&(ne=i.RGBA32UI),q===i.BYTE&&(ne=i.RGBA8I),q===i.SHORT&&(ne=i.RGBA16I),q===i.INT&&(ne=i.RGBA32I)),M===i.RGB&&(q===i.UNSIGNED_SHORT&&be&&(ne=be.RGB16_EXT),q===i.SHORT&&be&&(ne=be.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),M===i.RGBA){let ie=me?Lr:tt.getTransfer(ae);q===i.FLOAT&&(ne=i.RGBA32F),q===i.HALF_FLOAT&&(ne=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ne=ie===dt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&be&&(ne=be.RGBA16_EXT),q===i.SHORT&&be&&(ne=be.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(R,M){let q;return R?M===null||M===Un||M===hs?q=i.DEPTH24_STENCIL8:M===An?q=i.DEPTH32F_STENCIL8:M===Ks&&(q=i.DEPTH24_STENCIL8,ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Un||M===hs?q=i.DEPTH_COMPONENT24:M===An?q=i.DEPTH_COMPONENT32F:M===Ks&&(q=i.DEPTH_COMPONENT16),q}function b(R,M){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Lt&&R.minFilter!==hn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function P(R){let M=new WeakRef(R);n.get(R).__ref=M,m.add(M),v.register(R,M,M)}function C(R){let M=n.get(R).__ref;M!==void 0&&(m.delete(M),v.unregister(M))}function D(R){W(R.target)}function I(R){L(R.target)}function W(R){R.removeEventListener("dispose",D),C(R),Z(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function L(R){R.removeEventListener("dispose",I),C(R),le(R)}function X(){for(let R of m){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?L(M):W(M))}m.clear(),d.clear()}function Z(R){let M=n.get(R);if(M.__webglInit===void 0)return;let q=R.source,ue=f.get(q);if(ue){let ae=ue[M.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&$(R),Object.keys(ue).length===0&&f.delete(q)}n.remove(R)}function $(R){let M=n.get(R);i.deleteTexture(M.__webglTexture);let q=R.source,ue=f.get(q);delete ue[M.__cacheKey],a.memory.textures--}function le(R){let M=n.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&W(q),R.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(M.__webglFramebuffer[ae]))for(let me=0;me<M.__webglFramebuffer[ae].length;me++)i.deleteFramebuffer(M.__webglFramebuffer[ae][me]);else i.deleteFramebuffer(M.__webglFramebuffer[ae]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ae])}else{if(Array.isArray(M.__webglFramebuffer))for(let ae=0;ae<M.__webglFramebuffer.length;ae++)i.deleteFramebuffer(M.__webglFramebuffer[ae]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ae=0;ae<M.__webglColorRenderbuffer.length;ae++)M.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ae]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ue=R.textures;for(let ae=0,me=ue.length;ae<me;ae++){let be=n.get(ue[ae]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),a.memory.textures--),n.remove(ue[ae])}n.remove(R)}let V=0;function K(){V=0}function oe(){return V}function Me(R){V=R}function Ue(){let R=V;return R>=s.maxTextures&&ze("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,R}function Q(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function de(R,M){let q=n.get(R);if(R.isVideoTexture&&It(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let ue=R.image;if(ue===null)ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)ze("WebGLRenderer: Texture marked for update but image is incomplete");else{wt(q,R,M);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+M)}function we(R,M){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){wt(q,R,M);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+M)}function Ae(R,M){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){wt(q,R,M);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+M)}function _e(R,M){let q=n.get(R);if(R.version>0&&q.__version!==R.version){je(q,R,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+M)}let Oe={[Fs]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[Lo]:i.MIRRORED_REPEAT},gt={[Lt]:i.NEAREST,[Pd]:i.NEAREST_MIPMAP_NEAREST,[sa]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[tl]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},Fe={[Dd]:i.NEVER,[Lh]:i.ALWAYS,[Nd]:i.LESS,[Ph]:i.LEQUAL,[Ud]:i.EQUAL,[Ih]:i.GEQUAL,[Fd]:i.GREATER,[Od]:i.NOTEQUAL};function lt(R,M){if(M.type===An&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===hn||M.magFilter===tl||M.magFilter===sa||M.magFilter===mi||M.minFilter===hn||M.minFilter===tl||M.minFilter===sa||M.minFilter===mi)&&ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Oe[M.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Oe[M.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Oe[M.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,gt[M.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,gt[M.minFilter]),M.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Fe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Lt||M.minFilter!==sa&&M.minFilter!==mi||M.type===An&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ht(R,M){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",D),P(M));let ue=M.source,ae=f.get(ue);ae===void 0&&(ae={},f.set(ue,ae));let me=Q(M);if(me!==R.__cacheKey){ae[me]===void 0&&(ae[me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ae[me].usedTimes++;let be=ae[R.__cacheKey];be!==void 0&&(ae[R.__cacheKey].usedTimes--,be.usedTimes===0&&$(M)),R.__cacheKey=me,R.__webglTexture=ae[me].texture}return q}function Ze(R,M,q){return Math.floor(Math.floor(R/q)/M)}function Rt(R,M,q,ue){let me=R.updateRanges;if(me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,q,ue,M.data);else{me.sort((N,re)=>N.start-re.start);let be=0;for(let N=1;N<me.length;N++){let re=me[be],te=me[N],xe=re.start+re.count,fe=Ze(te.start,M.width,4),ge=Ze(re.start,M.width,4);te.start<=xe+1&&fe===ge&&Ze(te.start+te.count-1,M.width,4)===fe?re.count=Math.max(re.count,te.start+te.count-re.start):(++be,me[be]=te)}me.length=be+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),ie=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let N=0,re=me.length;N<re;N++){let te=me[N],xe=Math.floor(te.start/4),fe=Math.ceil(te.count/4),ge=xe%M.width,Le=Math.floor(xe/M.width),H=fe,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(i.TEXTURE_2D,0,ge,Le,H,he,q,ue,M.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function wt(R,M,q){let ue=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ue=i.TEXTURE_3D);let ae=ht(R,M),me=M.source;t.bindTexture(ue,R.__webglTexture,i.TEXTURE0+q);let be=n.get(me);if(me.version!==be.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let he=tt.getPrimaries(tt.workingColorSpace),Ce=M.colorSpace===On?null:tt.getPrimaries(M.colorSpace),Xe=M.colorSpace===On||he===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ie=x(M.image,!1,s.maxTextureSize);ie=ke(M,ie);let ve=r.convert(M.format,M.colorSpace),N=r.convert(M.type),re=S(M.internalFormat,ve,N,M.normalized,M.colorSpace,M.isVideoTexture);lt(ue,M);let te,xe=M.mipmaps,fe=M.isVideoTexture!==!0,ge=be.__version===void 0||ae===!0,Le=me.dataReady,H=b(M,ie);if(M.isDepthTexture)re=_(M.format===gi,M.type),ge&&(fe?t.texStorage2D(i.TEXTURE_2D,1,re,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,re,ie.width,ie.height,0,ve,N,null));else if(M.isDataTexture)if(xe.length>0){fe&&ge&&t.texStorage2D(i.TEXTURE_2D,H,re,xe[0].width,xe[0].height);for(let he=0,Ce=xe.length;he<Ce;he++)te=xe[he],fe?Le&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,te.width,te.height,ve,N,te.data):t.texImage2D(i.TEXTURE_2D,he,re,te.width,te.height,0,ve,N,te.data);M.generateMipmaps=!1}else fe?(ge&&t.texStorage2D(i.TEXTURE_2D,H,re,ie.width,ie.height),Le&&Rt(M,ie,ve,N)):t.texImage2D(i.TEXTURE_2D,0,re,ie.width,ie.height,0,ve,N,ie.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){fe&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,H,re,xe[0].width,xe[0].height,ie.depth);for(let he=0,Ce=xe.length;he<Ce;he++)if(te=xe[he],M.format!==Fn)if(ve!==null)if(fe){if(Le)if(M.layerUpdates.size>0){let Xe=Bh(te.width,te.height,M.format,M.type);for(let j of M.layerUpdates){let ct=te.data.subarray(j*Xe/te.data.BYTES_PER_ELEMENT,(j+1)*Xe/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,j,te.width,te.height,1,ve,ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,te.width,te.height,ie.depth,ve,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,re,te.width,te.height,ie.depth,0,te.data,0,0);else ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,te.width,te.height,ie.depth,ve,N,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,re,te.width,te.height,ie.depth,0,ve,N,te.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{fe&&ge&&t.texStorage2D(i.TEXTURE_2D,H,re,xe[0].width,xe[0].height);for(let he=0,Ce=xe.length;he<Ce;he++)te=xe[he],M.format!==Fn?ve!==null?fe?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,te.width,te.height,ve,te.data):t.compressedTexImage2D(i.TEXTURE_2D,he,re,te.width,te.height,0,te.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Le&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,te.width,te.height,ve,N,te.data):t.texImage2D(i.TEXTURE_2D,he,re,te.width,te.height,0,ve,N,te.data)}else if(M.isDataArrayTexture)if(fe){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,H,re,ie.width,ie.height,ie.depth),Le)if(M.layerUpdates.size>0){let he=Bh(ie.width,ie.height,M.format,M.type);for(let Ce of M.layerUpdates){let Xe=ie.data.subarray(Ce*he/ie.data.BYTES_PER_ELEMENT,(Ce+1)*he/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ce,ie.width,ie.height,1,ve,N,Xe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,ve,N,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,ie.width,ie.height,ie.depth,0,ve,N,ie.data);else if(M.isData3DTexture)fe?(ge&&t.texStorage3D(i.TEXTURE_3D,H,re,ie.width,ie.height,ie.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,ve,N,ie.data)):t.texImage3D(i.TEXTURE_3D,0,re,ie.width,ie.height,ie.depth,0,ve,N,ie.data);else if(M.isFramebufferTexture){if(ge)if(fe)t.texStorage2D(i.TEXTURE_2D,H,re,ie.width,ie.height);else{let he=ie.width,Ce=ie.height;for(let Xe=0;Xe<H;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,re,he,Ce,0,ve,N,null),he>>=1,Ce>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in i){let he=i.canvas;if(he.hasAttribute("layoutsubtree")||he.setAttribute("layoutsubtree","true"),ie.parentNode!==he){he.appendChild(ie),d.add(M),he.onpaint=Ce=>{let Xe=Ce.changedElements;for(let j of d)Xe.includes(j.image)&&(j.needsUpdate=!0)},he.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ie);else{let Xe=i.RGBA,j=i.RGBA,ct=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Xe,j,ct,ie)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(fe&&ge){let he=We(xe[0]);t.texStorage2D(i.TEXTURE_2D,H,re,he.width,he.height)}for(let he=0,Ce=xe.length;he<Ce;he++)te=xe[he],fe?Le&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ve,N,te):t.texImage2D(i.TEXTURE_2D,he,re,ve,N,te);M.generateMipmaps=!1}else if(fe){if(ge){let he=We(ie);t.texStorage2D(i.TEXTURE_2D,H,re,he.width,he.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,N,ie)}else t.texImage2D(i.TEXTURE_2D,0,re,ve,N,ie);T(M)&&M.mipmapsAutoUpdate===!0&&w(ue),be.__version=me.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function je(R,M,q){if(M.image.length!==6)return;let ue=ht(R,M),ae=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+q);let me=n.get(ae);if(ae.version!==me.__version||ue===!0){t.activeTexture(i.TEXTURE0+q);let be=tt.getPrimaries(tt.workingColorSpace),ne=M.colorSpace===On?null:tt.getPrimaries(M.colorSpace),ie=M.colorSpace===On||be===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ve=M.isCompressedTexture||M.image[0].isCompressedTexture,N=M.image[0]&&M.image[0].isDataTexture,re=[];for(let j=0;j<6;j++)!ve&&!N?re[j]=x(M.image[j],!0,s.maxCubemapSize):re[j]=N?M.image[j].image:M.image[j],re[j]=ke(M,re[j]);let te=re[0],xe=r.convert(M.format,M.colorSpace),fe=r.convert(M.type),ge=S(M.internalFormat,xe,fe,M.normalized,M.colorSpace),Le=M.isVideoTexture!==!0,H=me.__version===void 0||ue===!0,he=ae.dataReady,Ce=b(M,te);lt(i.TEXTURE_CUBE_MAP,M);let Xe;if(M.isDepthTexture){if(ge=_(M.format===gi,M.type),H)if(Le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,te.width,te.height);else for(let j=0;j<6;j++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ge,te.width,te.height,0,xe,fe,null)}else if(ve){Le&&H&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,ge,te.width,te.height);for(let j=0;j<6;j++){Xe=re[j].mipmaps;for(let ct=0;ct<Xe.length;ct++){let it=Xe[ct];M.format!==Fn?xe!==null?Le?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct,0,0,it.width,it.height,xe,it.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct,ge,it.width,it.height,0,it.data):ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct,0,0,it.width,it.height,xe,fe,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct,ge,it.width,it.height,0,xe,fe,it.data)}}}else{if(Xe=M.mipmaps,Le&&H){Xe.length>0&&Ce++;let j=We(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,ge,j.width,j.height)}for(let j=0;j<6;j++)if(N){Le?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,re[j].width,re[j].height,xe,fe,re[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ge,re[j].width,re[j].height,0,xe,fe,re[j].data);for(let ct=0;ct<Xe.length;ct++){let kt=Xe[ct].image[j].image;Le?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct+1,0,0,kt.width,kt.height,xe,fe,kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct+1,ge,kt.width,kt.height,0,xe,fe,kt.data)}}else{Le?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,xe,fe,re[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ge,xe,fe,re[j]);for(let ct=0;ct<Xe.length;ct++){let it=Xe[ct];Le?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct+1,0,0,xe,fe,it.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ct+1,ge,xe,fe,it.image[j])}}}T(M)&&M.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),me.__version=ae.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function pt(R,M,q,ue,ae,me){let be=r.convert(q.format,q.colorSpace),ne=r.convert(q.type),ie=S(q.internalFormat,be,ne,q.normalized,q.colorSpace),ve=n.get(M),N=n.get(q);if(N.__renderTarget=M,!ve.__hasExternalTextures){let re=Math.max(1,M.width>>me),te=Math.max(1,M.height>>me);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,me,ie,re,te,M.depth,0,be,ne,null):t.texImage2D(ae,me,ie,re,te,0,be,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ye(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,ae,N.__webglTexture,0,et(M)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,ae,N.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ln(R,M,q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),M.depthBuffer){let ue=M.depthTexture,ae=ue&&ue.isDepthTexture?ue.type:null,me=_(M.stencilBuffer,ae),be=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(M),me,M.width,M.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(M),me,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,me,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,R)}else{let ue=M.textures;for(let ae=0;ae<ue.length;ae++){let me=ue[ae],be=r.convert(me.format,me.colorSpace),ne=r.convert(me.type),ie=S(me.internalFormat,be,ne,me.normalized,me.colorSpace);ye(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et(M),ie,M.width,M.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,et(M),ie,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ie,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function B(R,M,q){let ue=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(M.depthTexture);ae.__renderTarget=M;let me=ue?M.depthTexture.image[0]:M.depthTexture.image;(!ae.__webglTexture||me.width!==M.width||me.height!==M.height)&&(me.width=M.width,me.height=M.height,M.depthTexture.needsUpdate=!0),ue?_e(M.depthTexture,0):de(M.depthTexture,0);let be=ae.__webglTexture,ne=et(M),ie=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,ve=M.depthTexture.format===gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===ci)ye(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ie,be,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ie,be,0);else if(M.depthTexture.format===gi)ye(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ie,be,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,ve,ie,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(R){let M=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let ue=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ue){let ae=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ue.removeEventListener("dispose",ae)};ue.addEventListener("dispose",ae),M.__depthDisposeCallback=ae}M.__boundDepthTexture=ue}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(q)for(let ue=0;ue<6;ue++)B(M.__webglFramebuffer[ue],R,ue);else R.texture.mipmaps.length>0?B(M.__webglFramebuffer[0],R,0):B(M.__webglFramebuffer,R,0);else if(q){M.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ue]),M.__webglDepthbuffer[ue]===void 0)M.__webglDepthbuffer[ue]=i.createRenderbuffer(),ln(M.__webglDepthbuffer[ue],R,!1);else{let ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=M.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,me)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),ln(M.__webglDepthbuffer,R,!1);else{let ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(R,M,q){let ue=n.get(R);M!==void 0&&pt(ue.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ce(R)}function Ve(R){let M=R.texture,q=n.get(R),ue=n.get(M);R.addEventListener("dispose",I),P(R);let ae=R.textures,me=R.isWebGLCubeRenderTarget===!0,be=ae.length>1;if(be||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=M.version,a.memory.textures++),me){q.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(M.mipmaps.length>0){q.__webglFramebuffer[ne]=[];for(let ie=0;ie<M.mipmaps.length;ie++)q.__webglFramebuffer[ne][ie]=i.createFramebuffer()}else q.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(M.mipmaps.length>0){q.__webglFramebuffer=[];for(let ne=0;ne<M.mipmaps.length;ne++)q.__webglFramebuffer[ne]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(be)for(let ne=0,ie=ae.length;ne<ie;ne++){let ve=n.get(ae[ne]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&ye(R)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ne=0;ne<ae.length;ne++){let ie=ae[ne];q.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ne]);let ve=r.convert(ie.format,ie.colorSpace),N=r.convert(ie.type),re=S(ie.internalFormat,ve,N,ie.normalized,ie.colorSpace,R.isXRRenderTarget===!0),te=et(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,re,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,q.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ln(q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),lt(i.TEXTURE_CUBE_MAP,M);for(let ne=0;ne<6;ne++)if(M.mipmaps.length>0)for(let ie=0;ie<M.mipmaps.length;ie++)pt(q.__webglFramebuffer[ne][ie],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else pt(q.__webglFramebuffer[ne],R,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);T(M)?w(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(be){for(let ne=0,ie=ae.length;ne<ie;ne++){let ve=ae[ne],N=n.get(ve),re=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(re=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,N.__webglTexture),lt(re,ve),pt(q.__webglFramebuffer,R,ve,i.COLOR_ATTACHMENT0+ne,re,0),T(ve)&&w(re)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ne=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,ue.__webglTexture),lt(ne,M),M.mipmaps.length>0)for(let ie=0;ie<M.mipmaps.length;ie++)pt(q.__webglFramebuffer[ie],R,M,i.COLOR_ATTACHMENT0,ne,ie);else pt(q.__webglFramebuffer,R,M,i.COLOR_ATTACHMENT0,ne,0);T(M)?w(ne):M.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&ce(R)}function F(R){let M=R.textures;for(let q=0,ue=M.length;q<ue;q++){let ae=M[q];if(T(ae)&&ae.mipmapsAutoUpdate===!0){let me=y(R),be=n.get(ae).__webglTexture;t.bindTexture(me,be),w(me),t.unbindTexture()}}}let rt=[];function nt(R){if(R.samples>0){if(ye(R)===!1){let M=R.textures,q=R.width,ue=R.height,ae=i.COLOR_BUFFER_BIT,me=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(R),ne=M.length>1;if(ne)for(let ve=0;ve<M.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ve=0;ve<M.length;ve++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[ve]);let N=n.get(M[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,q,ue,0,0,q,ue,ae,i.NEAREST),l===!0&&(rt.length=0,rt.push(i.COLOR_ATTACHMENT0+ve),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&rt.push(me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,rt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let ve=0;ve<M.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,be.__webglColorRenderbuffer[ve]);let N=n.get(M[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function et(R){return Math.min(s.maxSamples,R.samples)}function ye(R){let M=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function It(R){let M=a.render.frame;h.get(R)!==M&&(h.set(R,M),R.update())}function ke(R,M){let q=R.colorSpace,ue=R.format,ae=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==Ir&&q!==On&&(tt.getTransfer(q)===dt?(ue!==Fn||ae!==pn)&&ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):He("WebGLTextures: Unsupported texture color space:",q)),M}function We(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Ue,this.resetTextureUnits=K,this.getTextureUnits=oe,this.setTextureUnits=Me,this.setTexture2D=de,this.setTexture2DArray=we,this.setTexture3D=Ae,this.setTextureCube=_e,this.rebindTextures=Re,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ye,this.dispose=X}function Mx(i,e){function t(n,s=On){let r,a=tt.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Mh)return i.BYTE;if(n===wh)return i.SHORT;if(n===Ks)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===Un)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===Ct)return i.HALF_FLOAT;if(n===Ah)return i.ALPHA;if(n===Ch)return i.RGB;if(n===Fn)return i.RGBA;if(n===ci)return i.DEPTH_COMPONENT;if(n===gi)return i.DEPTH_STENCIL;if(n===rl)return i.RED;if(n===al)return i.RED_INTEGER;if(n===Vi)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===ra||n===aa||n===oa||n===la)if(a===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===ul||n===dl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fl||n===pl||n===ml||n===gl||n===_l||n===ca||n===vl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fl||n===pl)return a===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gl)return r.COMPRESSED_R11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ca)return r.COMPRESSED_RG11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xl||n===yl||n===bl||n===Sl||n===Ml||n===wl||n===El||n===Tl||n===Al||n===Cl||n===Rl||n===Pl||n===Il||n===Ll)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ml)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===El)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Al)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pl)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ll)return a===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dl||n===Nl||n===Ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Dl)return a===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===Ol||n===ha||n===kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ex=`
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

}`,Yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new zr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:wx,fragmentShader:Ex,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qe(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends Hn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,m=null,v=typeof XRWebGLBinding<"u",p=new Yh,g={},x=t.getContextAttributes(),T=null,w=null,y=[],S=[],_=new De,b=null,P=null,C=new zt;C.viewport=new vt;let D=new zt;D.viewport=new vt;let I=[C,D],W=new Ko,L=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let de=y[Q];return de===void 0&&(de=new Vs,y[Q]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Q){let de=y[Q];return de===void 0&&(de=new Vs,y[Q]=de),de.getGripSpace()},this.getHand=function(Q){let de=y[Q];return de===void 0&&(de=new Vs,y[Q]=de),de.getHandSpace()};function Z(Q){let de=S.indexOf(Q.inputSource);if(de===-1)return;let we=y[de];we!==void 0&&(we.update(Q.inputSource,Q.frame,c||a),we.dispatchEvent({type:Q.type,data:Q.inputSource}))}function $(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",le);for(let Q=0;Q<y.length;Q++){let de=S[Q];de!==null&&(S[Q]=null,y[Q].disconnect(de))}L=null,X=null,p.reset();for(let Q in g)delete g[Q];if(e.setRenderTarget(T),f=null,u=null,d=null,s=null,w=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(_.width,_.height,!1),P!==null){let Q=P.camera;Q.fov=P.fov,Q.zoom=P.zoom,Q.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",$),s.addEventListener("inputsourceschange",le),x.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ae=null,_e=null;x.depth&&(_e=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=x.stencil?gi:ci,Ae=x.stencil?hs:Un);let Oe={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Oe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Mt(u.textureWidth,u.textureHeight,{format:Fn,type:pn,depthTexture:new fi(u.textureWidth,u.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let we={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,we),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Mt(f.framebufferWidth,f.framebufferHeight,{format:Fn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ue.setContext(s),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function le(Q){for(let de=0;de<Q.removed.length;de++){let we=Q.removed[de],Ae=S.indexOf(we);Ae>=0&&(S[Ae]=null,y[Ae].disconnect(we))}for(let de=0;de<Q.added.length;de++){let we=Q.added[de],Ae=S.indexOf(we);if(Ae===-1){for(let Oe=0;Oe<y.length;Oe++)if(Oe>=S.length){S.push(we),Ae=Oe;break}else if(S[Oe]===null){S[Oe]=we,Ae=Oe;break}if(Ae===-1)break}let _e=y[Ae];_e&&_e.connect(we)}}function V(Q,de){de===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(de.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let de=Q.near,we=Q.far;p.texture!==null&&(p.depthNear>0&&(de=p.depthNear),p.depthFar>0&&(we=p.depthFar)),W.near=D.near=C.near=de,W.far=D.far=C.far=we,(L!==W.near||X!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),L=W.near,X=W.far),W.layers.mask=Q.layers.mask|6,C.layers.mask=W.layers.mask&-5,D.layers.mask=W.layers.mask&-3;let Ae=Q.parent,_e=W.cameras;V(W,Ae);for(let Oe=0;Oe<_e.length;Oe++)V(_e[Oe],Ae);W.projectionMatrix.copy(C.projectionMatrix),W.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&Q.isPerspectiveCamera&&(P={camera:Q,fov:Q.fov,zoom:Q.zoom}),K(Q,W,Ae)};function K(Q,de,we){we===null?Q.matrix.copy(de.matrixWorld):(Q.matrix.copy(we.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(de.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(de.projectionMatrix),Q.projectionMatrixInverse.copy(de.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=No*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(Q){l=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(W)},this.getCameraTexture=function(Q){return g[Q]};let oe=null;function Me(Q,de){if(h=de.getViewerPose(c||a),m=de,h!==null){let we=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let Ae=!1;we.length!==W.cameras.length&&(W.cameras.length=0,Ae=!0);for(let Fe=0;Fe<we.length;Fe++){let lt=we[Fe],ht=null;if(f!==null)ht=f.getViewport(lt);else{let Rt=d.getViewSubImage(u,lt);ht=Rt.viewport,Fe===0&&(e.setRenderTargetTextures(w,Rt.colorTexture,Rt.depthStencilTexture),e.setRenderTarget(w))}let Ze=I[Fe];Ze===void 0&&(Ze=new zt,Ze.layers.enable(Fe),Ze.viewport=new vt,I[Fe]=Ze),Ze.matrix.fromArray(lt.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(lt.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(ht.x,ht.y,ht.width,ht.height),Fe===0&&(W.matrix.copy(Ze.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Ae===!0&&W.cameras.push(Ze)}let _e=s.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=n.getBinding();let Fe=d.getDepthInformation(we[0]);Fe&&Fe.isValid&&Fe.texture&&p.init(Fe,s.renderState)}if(_e&&_e.includes("camera-access")&&v){e.state.unbindTexture(),d=n.getBinding();for(let Fe=0;Fe<we.length;Fe++){let lt=we[Fe].camera;if(lt){let ht=g[lt];ht||(ht=new zr,g[lt]=ht);let Ze=d.getCameraImage(lt);ht.sourceTexture=Ze}}}}for(let we=0;we<y.length;we++){let Ae=S[we],_e=y[we];Ae!==null&&_e!==void 0&&_e.update(Ae,de,c||a)}oe&&oe(Q,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),m=null}let Ue=new mf;Ue.setAnimationLoop(Me),this.setAnimationLoop=function(Q){oe=Q},this.dispose=function(){}}},Tx=new st,Ef=new $e;Ef.set(-1,0,0,0,1,0,0,0,1);function Ax(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Fh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,T,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,w)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,x,T):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Gt&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Gt&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=e.get(g),T=x.envMap,w=x.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Tx.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Ef),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,T){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=T*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Gt&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let x=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cx(i,e,t,n){let s={},r={};function a(x,T){let w=T.program;n.uniformBlockBinding(x,w,s[x.id])}function o(x,T){let w=s[x.id];w===void 0&&(m(x),w=l(x),s[x.id]=w,x.addEventListener("dispose",p));let y=T.program;n.updateUBOMapping(x,y);let S=e.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){let T=i.createBuffer(),w=x.__size,y=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,y),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(x){let T=s[x.id],w=x.uniforms,y=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,_=w.length;S<_;S++){let b=w[S];if(Array.isArray(b))for(let P=0,C=b.length;P<C;P++)h(b[P],S,P,y);else h(b,S,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,T,w,y){if(u(x,T,w,y)===!0){let S=x.__offset,_=x.value;if(Array.isArray(_)){let b=0;for(let P=0;P<_.length;P++){let C=_[P],D=v(C,!0);d(C,x.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function d(x,T,w){typeof x=="number"||typeof x=="boolean"?T[w]=x:x.isMatrix3?(T[w]=x.elements[0],T[w+1]=x.elements[1],T[w+2]=x.elements[2],T[w+3]=0,T[w+4]=x.elements[3],T[w+5]=x.elements[4],T[w+6]=x.elements[5],T[w+7]=0,T[w+8]=x.elements[6],T[w+9]=x.elements[7],T[w+10]=x.elements[8],T[w+11]=0):ArrayBuffer.isView(x)?T.set(x.subarray(0,T.length-w),w):x.toArray(T,w)}function u(x,T,w,y){let S=x.value,_=T+"_"+w;if(Array.isArray(S)){y[_]===void 0&&(y[_]=[]);let b=y[_],P=!1;for(let C=0;C<S.length;C++)f(S[C],b,C)===!0&&(P=!0);return P}return f(S,y,_)}function f(x,T,w){if(T[w]===void 0)return typeof x=="number"||typeof x=="boolean"?T[w]=x:ArrayBuffer.isView(x)?T[w]=x.slice():T[w]=x.clone(),!0;{let y=T[w];if(typeof x=="number"||typeof x=="boolean"){if(y!==x)return T[w]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(y.equals(x)===!1)return y.copy(x),!0}}return!1}function m(x){let T=x.uniforms,w=0,y=16;for(let _=0,b=T.length;_<b;_++){let P=Array.isArray(T[_])?T[_]:[T[_]];for(let C=0,D=P.length;C<D;C++){let I=P[C],W=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(T[_])||Array.isArray(I.value),X=w;for(let $=0,le=W.length;$<le;$++){let V=W[$],K=v(V,L),oe=w%y,Me=oe%K.boundary,Ue=oe+Me;w+=Me,Ue!==0&&y-Ue<K.storage&&(w+=y-Ue),$===0&&(X=w),w+=K.storage}let Z=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new Z((w-X)/Float32Array.BYTES_PER_ELEMENT),I.__offset=X}}let S=w%y;return S>0&&(w+=y-S),x.__size=w,x.__cache={},this}function v(x,T){let w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=16,w.storage=48):x.isMatrix4?(w.boundary=16,w.storage=64):x.isTexture?ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(w.boundary=16,w.storage=x.byteLength):ze("WebGLRenderer: Unsupported uniform value type.",x),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(x){let T=x.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}var Rx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function Px(){return $n===null&&($n=new Or(Rx,16,16,Vi,Ct),$n.name="DFG_LUT",$n.minFilter=hn,$n.magFilter=hn,$n.wrapS=Gn,$n.wrapT=Gn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var Gl=class{constructor(e={}){let{canvas:t=Bd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=pn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=f,p=new Set([ll,ol,al]),g=new Set([pn,Un,Ks,hs,il,sl]),x=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},y=null,S=null,_=[],b=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,I=null,W=null,L=null,X=null;this._outputColorSpace=Ot;let Z=0,$=0,le=null,V=-1,K=null,oe=new vt,Me=new vt,Ue=null,Q=new Te(0),de=0,we=t.width,Ae=t.height,_e=1,Oe=null,gt=null,Fe=new vt(0,0,we,Ae),lt=new vt(0,0,we,Ae),ht=!1,Ze=new Di,Rt=new ko,wt=!1,je=!1,pt=new st,ln=new U,B=new vt,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Ve(){return le===null?_e:1}let F=n;function rt(E,k){return t.getContext(E,k)}let nt,et,ye,It,ke,We,R,M,q,ue,ae,me,be,ne,ie,ve,N,re,te,xe,fe,ge,Le;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",j,!1),F===null){let k="webgl2";if(F=rt(k,E),F===null)throw rt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}H()}catch(E){throw t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",j,!1),He("WebGLRenderer: "+E.message),E}function H(){nt=new V_(F),nt.init(),fe=new Mx(F,nt),et=new P_(F,nt,e,fe),ye=new bx(F,nt),et.reversedDepthBuffer&&u&&ye.buffers.depth.setReversed(!0),W=F.createFramebuffer(),L=F.createFramebuffer(),X=F.createFramebuffer(),It=new W_(F),ke=new ox,We=new Sx(F,nt,ye,ke,et,fe,It),R=new z_(C),M=new qm(F),ge=new C_(F,M),q=new G_(F,M,It,ge),ue=new q_(F,q,M,ge,It),re=new X_(F,et,We),ie=new I_(ke),ae=new ax(C,R,nt,et,ge,ie),me=new Ax(C,ke),be=new cx,ne=new mx(nt),N=new A_(C,R,ye,ue,m,l),ve=new yx(C,ue,et),Le=new Cx(F,It,et,ye),te=new R_(F,nt,It),xe=new H_(F,nt,It),It.programs=ae.programs,C.capabilities=et,C.extensions=nt,C.properties=ke,C.renderLists=be,C.shadowMap=ve,C.state=ye,C.info=It}v!==pn&&(P=new Y_(v,t.width,t.height,o,s,r));let he=new Zh(C,F);this.xr=he,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=nt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=nt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(E){E!==void 0&&(_e=E,this.setSize(we,Ae,!1))},this.getSize=function(E){return E.set(we,Ae)},this.setSize=function(E,k,J=!0){if(he.isPresenting){ze("WebGLRenderer: Can't change size while VR device is presenting.");return}we=E,Ae=k,t.width=Math.floor(E*_e),t.height=Math.floor(k*_e),J===!0&&(t.style.width=E+"px",t.style.height=k+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(we*_e,Ae*_e).floor()},this.setDrawingBufferSize=function(E,k,J){we=E,Ae=k,_e=J,t.width=Math.floor(E*J),t.height=Math.floor(k*J),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(v===pn){He("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(oe)},this.getViewport=function(E){return E.copy(Fe)},this.setViewport=function(E,k,J,G){E.isVector4?Fe.set(E.x,E.y,E.z,E.w):Fe.set(E,k,J,G),ye.viewport(oe.copy(Fe).multiplyScalar(Ve()).round())},this.getScissor=function(E){return E.copy(lt)},this.setScissor=function(E,k,J,G){E.isVector4?lt.set(E.x,E.y,E.z,E.w):lt.set(E,k,J,G),ye.scissor(Me.copy(lt).multiplyScalar(Ve()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(E){ye.setScissorTest(ht=E)},this.setOpaqueSort=function(E){Oe=E},this.setTransparentSort=function(E){gt=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,J=!0){let G=0;if(E){let A=!1;if(le!==null){let O=le.texture.format;A=p.has(O)}if(A){let O=le.texture.type,z=g.has(O),ee=N.getClearColor(),se=N.getClearAlpha(),pe=ee.r,Be=ee.g,Ke=ee.b;z?(x[0]=pe,x[1]=Be,x[2]=Ke,x[3]=se,F.clearBufferuiv(F.COLOR,0,x)):(T[0]=pe,T[1]=Be,T[2]=Ke,T[3]=se,F.clearBufferiv(F.COLOR,0,T))}else G|=F.COLOR_BUFFER_BIT}k&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",j,!1),N.dispose(),be.dispose(),ne.dispose(),We.dispose(),ke.dispose(),R.dispose(),ue.dispose(),q.dispose(),ge.dispose(),Le.dispose(),ae.dispose(),he.dispose(),he.removeEventListener("sessionstart",_r),he.removeEventListener("sessionend",Ne),ti.stop()};function Ce(E){E.preventDefault(),Nh("WebGLRenderer: Context Lost."),D=!0}function Xe(){Nh("WebGLRenderer: Context Restored."),D=!1;let E=It.autoReset,k=ve.enabled,J=ve.autoUpdate,G=ve.needsUpdate,A=ve.type;H(),It.autoReset=E,ve.enabled=k,ve.autoUpdate=J,ve.needsUpdate=G,ve.type=A}function j(E){He("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ct(E){let k=E.target;k.removeEventListener("dispose",ct),it(k)}function it(E){kt(E),ke.remove(E)}function kt(E){let k=ke.get(E).programs;k!==void 0&&(k.forEach(function(J){ae.releaseProgram(J)}),E.isShaderMaterial&&ae.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,J,G,A,O){k===null&&(k=ce);let z=A.isMesh&&A.matrixWorld.determinantAffine()<0,ee=Rc(E,k,J,G,A);ye.setMaterial(G,z);let se=J.index,pe=1;if(G.wireframe===!0){if(se=q.getWireframeAttribute(J),se===void 0)return;pe=2}let Be=J.drawRange,Ke=J.attributes.position,Pe=Be.start*pe,at=(Be.start+Be.count)*pe;O!==null&&(Pe=Math.max(Pe,O.start*pe),at=Math.min(at,(O.start+O.count)*pe)),se!==null?(Pe=Math.max(Pe,0),at=Math.min(at,se.count)):Ke!=null&&(Pe=Math.max(Pe,0),at=Math.min(at,Ke.count));let Nt=at-Pe;if(Nt<0||Nt===1/0)return;ge.setup(A,G,ee,J,se);let xt,_t=te;if(se!==null&&(xt=M.get(se),_t=xe,_t.setIndex(xt)),A.isMesh)G.wireframe===!0?(ye.setLineWidth(G.wireframeLinewidth*Ve()),_t.setMode(F.LINES)):_t.setMode(F.TRIANGLES);else if(A.isLine){let tn=G.linewidth;tn===void 0&&(tn=1),ye.setLineWidth(tn*Ve()),A.isLineSegments?_t.setMode(F.LINES):A.isLineLoop?_t.setMode(F.LINE_LOOP):_t.setMode(F.LINE_STRIP)}else A.isPoints?_t.setMode(F.POINTS):A.isSprite&&_t.setMode(F.TRIANGLES);if(A.isBatchedMesh)if(nt.get("WEBGL_multi_draw"))_t.renderMultiDraw(A._multiDrawStarts,A._multiDrawCounts,A._multiDrawCount);else{let tn=A._multiDrawStarts,Ie=A._multiDrawCounts,cn=A._multiDrawCount,ft=se?M.get(se).bytesPerElement:1,$i=ke.get(G).currentProgram.getUniforms();for(let nn=0;nn<cn;nn++)$i.setValue(F,"_gl_DrawID",nn),_t.render(tn[nn]/ft,Ie[nn])}else if(A.isInstancedMesh)_t.renderInstances(Pe,Nt,A.count);else if(J.isInstancedBufferGeometry){let tn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ie=Math.min(J.instanceCount,tn);_t.renderInstances(Pe,Nt,Ie)}else _t.render(Pe,Nt)};function Oa(E,k,J,G){I!==null&&E.isNodeMaterial&&I.setObject(G,E),wt===!0&&ie.setState(E,J,!1),E.transparent===!0&&E.side===fn&&E.forceSinglePass===!1?(E.side=Gt,E.needsUpdate=!0,bi(E,k,G),E.side=zi,E.needsUpdate=!0,bi(E,k,G),E.side=fn):bi(E,k,G)}this.compile=function(E,k,J=null){J===null&&(J=E),I!==null&&I.renderStart(E,k,J),S=ne.get(J),S.init(k),b.push(S),J.traverseVisible(function(A){A.isLight&&A.layers.test(k.layers)&&(S.pushLight(A),A.castShadow&&S.pushShadow(A))}),E!==J&&E.traverseVisible(function(A){A.isLight&&A.layers.test(k.layers)&&(S.pushLight(A),A.castShadow&&S.pushShadow(A))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),je=this.localClippingEnabled,wt=ie.init(this.clippingPlanes,je),wt===!0&&ie.setGlobalState(this.clippingPlanes,k),I!==null&&ve.render(S.state.shadowsArray,J,k);let G=new Set;return E.traverse(function(A){if(!(A.isMesh||A.isPoints||A.isLine||A.isSprite))return;let O=A.material;if(O)if(Array.isArray(O))for(let z=0;z<O.length;z++){let ee=O[z];Oa(ee,J,k,A),G.add(ee)}else Oa(O,J,k,A),G.add(O)}),S=b.pop(),I!==null&&I.renderEnd(),G},this.compileAsync=function(E,k,J=null){let G=this.compile(E,k,J);return new Promise(A=>{function O(){if(G.forEach(function(z){let se=ke.get(z).currentProgram;(se===void 0||se.isReady())&&G.delete(z)}),G.size===0){A(E);return}setTimeout(O,10)}nt.get("KHR_parallel_shader_compile")!==null?O():setTimeout(O,10)})};let en=null;function ka(E){en&&en(E)}function _r(){ti.stop()}function Ne(){ti.start()}let ti=new mf;ti.setAnimationLoop(ka),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(E){en=E,he.setAnimationLoop(E),E===null?ti.stop():ti.start()},he.addEventListener("sessionstart",_r),he.addEventListener("sessionend",Ne),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){He("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;I!==null&&I.renderStart(E,k);let J=he.enabled===!0&&he.isPresenting===!0,G=P!==null&&(le===null||J)&&P.begin(C,le);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(k),k=he.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,k,le),S=ne.get(E,b.length),S.init(k),S.state.textureUnits=We.getTextureUnits(),b.push(S),pt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Rt.setFromArrayCamera(k):Ze.setFromProjectionMatrix(pt,Tn,k.reversedDepth),je=this.localClippingEnabled,wt=ie.init(this.clippingPlanes,je),y=be.get(E,_.length),y.init(),_.push(y),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let z=C.xr.getDepthSensingMesh();z!==null&&gs(z,k,-1/0,C.sortObjects)}gs(E,k,0,C.sortObjects),y.finish(),I!==null&&I.updateLights(S.state.lightsArray),C.sortObjects===!0&&y.sort(Oe,gt),Re=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,Re&&N.addToRenderList(y,E),this.info.autoReset===!0&&this.info.reset(),wt===!0&&ie.beginShadows();let A=S.state.shadowsArray;if(ve.render(A,E,k),wt===!0&&ie.endShadows(),(G&&P.hasRenderPass())===!1){let z=y.opaque,ee=y.transmissive;if(S.setupLights(),k.isArrayCamera){let se=k.cameras;if(ee.length>0)for(let pe=0,Be=se.length;pe<Be;pe++){let Ke=se[pe];vr(z,ee,E,Ke)}Re&&N.render(E);for(let pe=0,Be=se.length;pe<Be;pe++){let Ke=se[pe];Ba(y,E,Ke,Ke.viewport)}}else ee.length>0&&vr(z,ee,E,k),Re&&N.render(E),Ba(y,E,k)}le!==null&&$===0&&(We.updateMultisampleRenderTarget(le),We.updateRenderTargetMipmap(le)),G&&P.end(C),E.isScene===!0&&E.onAfterRender(C,E,k),ge.resetDefaultState(),V=-1,K=null,b.pop(),b.length>0?(S=b[b.length-1],We.setTextureUnits(S.state.textureUnits),wt===!0&&ie.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,_.pop(),_.length>0?y=_[_.length-1]:y=null,I!==null&&I.renderEnd()};function gs(E,k,J,G){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)J=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let z=k.isArrayCamera?Rt:Ze;if(!E.frustumCulled||E.intersectsFrustum(z)){G&&B.setFromMatrixPosition(E.matrixWorld).applyMatrix4(pt);let ee=ue.update(E),se=E.material;se.visible&&y.push(E,ee,se,J,B.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){let z=k.isArrayCamera?Rt:Ze;if(!E.frustumCulled||E.intersectsFrustum(z)){let ee=ue.update(E),se=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),B.copy(E.boundingSphere.center)):(ee.boundingSphere===null&&ee.computeBoundingSphere(),B.copy(ee.boundingSphere.center)),B.applyMatrix4(E.matrixWorld).applyMatrix4(pt)),Array.isArray(se)){let pe=ee.groups;for(let Be=0,Ke=pe.length;Be<Ke;Be++){let Pe=pe[Be],at=se[Pe.materialIndex];at&&at.visible&&y.push(E,ee,at,J,B.z,Pe,k)}}else se.visible&&y.push(E,ee,se,J,B.z,null,k)}}}let O=E.children;for(let z=0,ee=O.length;z<ee;z++)gs(O[z],k,J,G)}function Ba(E,k,J,G){let{opaque:A,transmissive:O,transparent:z}=E;S.setupLightsView(J),wt===!0&&ie.setGlobalState(C.clippingPlanes,J),G&&ye.viewport(oe.copy(G)),A.length>0&&_s(A,k,J),O.length>0&&_s(O,k,J),z.length>0&&_s(z,k,J),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function vr(E,k,J,G){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let Pe=nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new Mt(1,1,{generateMipmaps:!0,type:Pe?Ct:pn,minFilter:mi,samples:Math.max(4,et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let O=S.state.transmissionRenderTarget[G.id],z=G.viewport||oe;O.setSize(z.z*C.transmissionResolutionScale,z.w*C.transmissionResolutionScale);let ee=C.getRenderTarget(),se=C.getActiveCubeFace(),pe=C.getActiveMipmapLevel();C.setRenderTarget(O),C.getClearColor(Q),de=C.getClearAlpha(),de<1&&C.setClearColor(16777215,.5),C.clear(),Re&&N.render(J);let Be=C.toneMapping;C.toneMapping=qn;let Ke=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),wt===!0&&ie.setGlobalState(C.clippingPlanes,G),_s(E,J,G),We.updateMultisampleRenderTarget(O),We.updateRenderTargetMipmap(O),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let at=0,Nt=k.length;at<Nt;at++){let xt=k[at],{object:_t,geometry:tn,material:Ie,group:cn}=xt;if(Ie.side===fn&&_t.layers.test(G.layers)){let ft=Ie.side;Ie.side=Gt,Ie.needsUpdate=!0,za(_t,J,G,tn,Ie,cn),Ie.side=ft,Ie.needsUpdate=!0,Pe=!0}}Pe===!0&&(We.updateMultisampleRenderTarget(O),We.updateRenderTargetMipmap(O))}C.setRenderTarget(ee,se,pe),C.setClearColor(Q,de),Ke!==void 0&&(G.viewport=Ke),C.toneMapping=Be}function _s(E,k,J){let G=k.isScene===!0?k.overrideMaterial:null;for(let A=0,O=E.length;A<O;A++){let z=E[A],{object:ee,geometry:se,group:pe}=z,Be=z.material;Be.allowOverride===!0&&G!==null&&(Be=G),ee.layers.test(J.layers)&&za(ee,k,J,se,Be,pe)}}function za(E,k,J,G,A,O){I!==null&&A.isNodeMaterial&&I.setObject(E,A),E.onBeforeRender(C,k,J,G,A,O),E.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),A.onBeforeRender(C,k,J,G,E,O),A.transparent===!0&&A.side===fn&&A.forceSinglePass===!1?(A.side=Gt,A.needsUpdate=!0,C.renderBufferDirect(J,k,G,A,E,O),A.side=zi,A.needsUpdate=!0,C.renderBufferDirect(J,k,G,A,E,O),A.side=fn):C.renderBufferDirect(J,k,G,A,E,O),E.onAfterRender(C,k,J,G,A,O)}function Va(E){let k=0;for(let J of E)J.texture!==null&&k++;return k}function bi(E,k,J){k.isScene!==!0&&(k=ce);let G=ke.get(E),A=S.state.lights,O=S.state.shadowsArray,z=A.state.version,ee=ae.getParameters(E,A.state,O,k,J,S.state.lightProbeGridArray),se=ae.getProgramCacheKey(ee),pe=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,G.fog=k.fog;let Be=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=R.get(E.envMap||G.environment,Be),G.envMapRotation=G.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,pe===void 0&&(E.addEventListener("dispose",ct),pe=new Map,G.programs=pe,G.programVariants=new Map);let Ke=pe.get(se);if(Ke!==void 0){if(G.currentProgram===Ke&&G.lightsStateVersion===z)return Wa(E,ee),Ke}else ee.uniforms=ae.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,J,ee),E.onBeforeCompile(ee,C),Ke=ae.acquireProgram(ee,se),pe.set(se,Ke),G.uniforms=ee.uniforms;let Pe=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pe.clippingPlanes=ie.uniform),Wa(E,ee),G.needsLights=xr(E),G.lightsStateVersion=z,G.needsLights&&(Pe.ambientLightColor.value=A.state.ambient,Pe.lightProbe.value=A.state.probe,Pe.sunLights.value=A.state.sun,Pe.sunLightShadows.value=A.state.sunShadow,Pe.directionalLights.value=A.state.directional,Pe.directionalLightShadows.value=A.state.directionalShadow,Pe.spotLights.value=A.state.spot,Pe.spotLightShadows.value=A.state.spotShadow,Pe.rectAreaLights.value=A.state.rectArea,Pe.ltc_1.value=A.state.rectAreaLTC1,Pe.ltc_2.value=A.state.rectAreaLTC2,Pe.pointLights.value=A.state.point,Pe.pointLightShadows.value=A.state.pointShadow,Pe.hemisphereLights.value=A.state.hemi,Pe.sunShadowMatrix.value=A.state.sunShadowMatrix,Pe.sunShadowCascade.value=A.state.sunShadowCascade,Pe.directionalShadowMatrix.value=A.state.directionalShadowMatrix,Pe.spotLightMatrix.value=A.state.spotLightMatrix,Pe.spotLightMap.value=A.state.spotLightMap,Pe.pointShadowMatrix.value=A.state.pointShadowMatrix),G.numLightProbeGrids=Va(S.state.lightProbeGridArray),G.currentProgram=Ke,G.uniformsList=null,Ke}function Ga(E,k,J,G,A){let O=ke.get(E),z=O.currentProgram.id+","+G+","+A,ee=O.programVariants.get(z);return ee===void 0?(ee=bi(E,k,J),O.programVariants.set(z,ee)):(O.currentProgram=ee,O.uniformsList=null,O.outputColorSpace=G,O.toneMapping=A),ee}function Ha(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Js.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Wa(E,k){let J=ke.get(E);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.batchingColor=k.batchingColor,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.instancingMorph=k.instancingMorph,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function Rc(E,k,J,G,A){k.isScene!==!0&&(k=ce),We.resetTextureUnits();let O=k.fog,z=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?k.environment:null,ee=le===null?C.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:tt.workingColorSpace,se=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,pe=R.get(G.envMap||z,se),Be=G.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ke=!!J.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Pe=!!J.morphAttributes.position,at=!!J.morphAttributes.normal,Nt=!!J.morphAttributes.color,xt=qn;G.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(xt=C.toneMapping);let _t=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,tn=_t!==void 0?_t.length:0,Ie=ke.get(G),cn=S.state.lights;if(wt===!0&&(je===!0||E!==K)){let Tt=E===K&&G.id===V;ie.setState(G,E,Tt)}let ft=!1,$i=!1;G.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==cn.state.version||A.isBatchedMesh&&Ie.batching===!1||!A.isBatchedMesh&&Ie.batching===!0||A.isBatchedMesh&&Ie.batchingColor===!0&&A._colorsTexture===null||A.isBatchedMesh&&Ie.batchingColor===!1&&A._colorsTexture!==null||A.isInstancedMesh&&Ie.instancing===!1||!A.isInstancedMesh&&Ie.instancing===!0||A.isSkinnedMesh&&Ie.skinning===!1||!A.isSkinnedMesh&&Ie.skinning===!0||A.isInstancedMesh&&Ie.instancingColor===!0&&A.instanceColor===null||A.isInstancedMesh&&Ie.instancingColor===!1&&A.instanceColor!==null||A.isInstancedMesh&&Ie.instancingMorph===!0&&A.morphTexture===null||A.isInstancedMesh&&Ie.instancingMorph===!1&&A.morphTexture!==null||Ie.envMap!==pe||G.fog===!0&&Ie.fog!==O||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==ie.numPlanes||Ie.numIntersection!==ie.numIntersection)||Ie.vertexAlphas!==Be||Ie.vertexTangents!==Ke||Ie.morphTargets!==Pe||Ie.morphNormals!==at||Ie.morphColors!==Nt||Ie.morphTargetsCount!==tn||Ie.numLightProbeGrids!==Va(S.state.lightProbeGridArray)?ft=!0:(Ie.outputColorSpace!==ee||Ie.toneMapping!==xt)&&($i=!0):(ft=!0,Ie.__version=G.version);let nn=Ie.currentProgram;(ft===!0||$i===!0)&&(nn=$i===!0?Ga(G,k,A,ee,xt):bi(G,k,A),I&&G.isNodeMaterial&&I.onUpdateProgram(G,nn,Ie));let $a=!1,Si=!1,Yi=!1,ut=nn.getUniforms(),Zt=Ie.uniforms;if(ye.useProgram(nn.program)&&($a=!0,Si=!0,Yi=!0),G.id!==V&&(V=G.id,Si=!0),$a||K!==E){ye.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ut.setValue(F,"projectionMatrix",E.projectionMatrix),ut.setValue(F,"viewMatrix",E.matrixWorldInverse);let Xt=ut.map.cameraPosition;Xt!==void 0&&Xt.setValue(F,ln.setFromMatrixPosition(E.matrixWorld)),et.logarithmicDepthBuffer&&ut.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ut.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),K!==E&&(K=E,Si=!0,Yi=!0)}if(Ie.needsLights&&(cn.state.sunShadowMap.length>0&&ut.setValue(F,"sunShadowMap",cn.state.sunShadowMap,We),cn.state.directionalShadowMap.length>0&&ut.setValue(F,"directionalShadowMap",cn.state.directionalShadowMap,We),cn.state.spotShadowMap.length>0&&ut.setValue(F,"spotShadowMap",cn.state.spotShadowMap,We),cn.state.pointShadowMap.length>0&&ut.setValue(F,"pointShadowMap",cn.state.pointShadowMap,We)),A.isSkinnedMesh){ut.setOptional(F,A,"bindMatrix"),ut.setOptional(F,A,"bindMatrixInverse");let Tt=A.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),ut.setValue(F,"boneTexture",Tt.boneTexture,We))}A.isBatchedMesh&&(ut.setOptional(F,A,"batchingTexture"),ut.setValue(F,"batchingTexture",A._matricesTexture,We),ut.setOptional(F,A,"batchingIdTexture"),ut.setValue(F,"batchingIdTexture",A._indirectTexture,We),ut.setOptional(F,A,"batchingColorTexture"),A._colorsTexture!==null&&ut.setValue(F,"batchingColorTexture",A._colorsTexture,We));let Rn=J.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&re.update(A,J,nn),(Si||Ie.receiveShadow!==A.receiveShadow)&&(Ie.receiveShadow=A.receiveShadow,ut.setValue(F,"receiveShadow",A.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&k.environment!==null&&(Zt.envMapIntensity.value=k.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=Px()),Si){if(ut.setValue(F,"toneMappingExposure",C.toneMappingExposure),Ie.needsLights&&Xa(Zt,Yi),O&&G.fog===!0&&me.refreshFogUniforms(Zt,O),me.refreshMaterialUniforms(Zt,G,_e,Ae,S.state.transmissionRenderTarget[E.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let Tt=w,Xt=0;for(let ni of S.state.lightProbeGridArray)ni.texture!==null&&(Tt.textures[Xt]=ni.texture,Tt.min[Xt]=ni.boundingBox.min,Tt.max[Xt]=ni.boundingBox.max,Tt.resolution[Xt]=ni.resolution,Xt++);for(let ni in Tt)Tt[ni].length=Xt;Zt.probesSH.value=Tt.textures,Zt.probesMin.value=Tt.min,Zt.probesMax.value=Tt.max,Zt.probesResolution.value=Tt.resolution}Js.upload(F,Ha(Ie),Zt,We)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Js.upload(F,Ha(Ie),Zt,We),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ut.setValue(F,"center",A.center),ut.setValue(F,"modelViewMatrix",A.modelViewMatrix),ut.setValue(F,"normalMatrix",A.normalMatrix),ut.setValue(F,"modelMatrix",A.matrixWorld),G.uniformsGroups!==void 0){let Tt=G.uniformsGroups;for(let Xt=0,ni=Tt.length;Xt<ni;Xt++){let wu=Tt[Xt];Le.update(wu,nn),Le.bind(wu,nn)}}return nn}function Xa(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function xr(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(E,k,J){let G=ke.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),ke.get(E.texture).__webglTexture=k,ke.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:J,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let J=ke.get(E);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,J=0){le=E,Z=k,$=J;let G=null,A=!1,O=!1;if(E){let ee=ke.get(E);if(ee.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(F.FRAMEBUFFER,ee.__webglFramebuffer),oe.copy(E.viewport),Me.copy(E.scissor),Ue=E.scissorTest,ye.viewport(oe),ye.scissor(Me),ye.setScissorTest(Ue),V=-1;return}else if(ee.__webglFramebuffer===void 0)We.setupRenderTarget(E);else if(ee.__hasExternalTextures)We.rebindTextures(E,ke.get(E.texture).__webglTexture,ke.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Be=E.depthTexture;if(ee.__boundDepthTexture!==Be){if(Be!==null&&ke.has(Be)&&(E.width!==Be.image.width||E.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(E)}}let se=E.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(O=!0);let pe=ke.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(pe[k])?G=pe[k][J]:G=pe[k],A=!0):E.samples>0&&We.useMultisampledRTT(E)===!1?G=ke.get(E).__webglMultisampledFramebuffer:Array.isArray(pe)?G=pe[J]:G=pe,oe.copy(E.viewport),Me.copy(E.scissor),Ue=E.scissorTest}else oe.copy(Fe).multiplyScalar(_e).floor(),Me.copy(lt).multiplyScalar(_e).floor(),Ue=ht;if(J!==0&&(G=W),ye.bindFramebuffer(F.FRAMEBUFFER,G)&&ye.drawBuffers(E,G),ye.viewport(oe),ye.scissor(Me),ye.setScissorTest(Ue),A){let ee=ke.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,ee.__webglTexture,J)}else if(O){let ee=k;for(let se=0;se<E.textures.length;se++){let pe=ke.get(E.textures[se]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+se,pe.__webglTexture,J,ee)}}else if(E!==null&&J!==0){let ee=ke.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ee.__webglTexture,J)}V=-1};function qa(E){let k=ke.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=et.textureFormatReadable(E.format),k.__typeReadable=et.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,J,G,A,O,z,ee=0){if(!(E&&E.isWebGLRenderTarget)){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&z!==void 0&&(se=se[z],Array.isArray(se)&&(se=se[0])),se){ye.bindFramebuffer(F.FRAMEBUFFER,se);try{let pe=E.textures[ee],Be=pe.format,Ke=pe.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ee);let Pe=qa(pe);if(Pe.__formatReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){He("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-G&&J>=0&&J<=E.height-A&&F.readPixels(k,J,G,A,fe.convert(Be),fe.convert(Ke),O)}finally{let pe=le!==null?ke.get(le).__webglFramebuffer:null;ye.bindFramebuffer(F.FRAMEBUFFER,pe)}}},this.readRenderTargetPixelsAsync=async function(E,k,J,G,A,O,z,ee=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=ke.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&z!==void 0&&(se=se[z],Array.isArray(se)&&(se=se[0])),se)if(k>=0&&k<=E.width-G&&J>=0&&J<=E.height-A){ye.bindFramebuffer(F.FRAMEBUFFER,se);let pe=E.textures[ee],Be=pe.format,Ke=pe.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ee);let Pe=qa(pe);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,at),F.bufferData(F.PIXEL_PACK_BUFFER,O.byteLength,F.STREAM_READ),F.readPixels(k,J,G,A,fe.convert(Be),fe.convert(Ke),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Nt=le!==null?ke.get(le).__webglFramebuffer:null;ye.bindFramebuffer(F.FRAMEBUFFER,Nt);let xt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Vd(F,xt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,at),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,O),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(at),F.deleteSync(xt),O}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,J=0){let G=Math.pow(2,-J),A=Math.floor(E.image.width*G),O=Math.floor(E.image.height*G),z=k!==null?k.x:0,ee=k!==null?k.y:0;We.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,J,0,0,z,ee,A,O),ye.unbindTexture()},this.copyTextureToTexture=function(E,k,J=null,G=null,A=0,O=0){let z,ee,se,pe,Be,Ke,Pe,at,Nt,xt=E.isCompressedTexture?E.mipmaps[O]:E.image;if(J!==null)z=J.max.x-J.min.x,ee=J.max.y-J.min.y,se=J.isBox3?J.max.z-J.min.z:1,pe=J.min.x,Be=J.min.y,Ke=J.isBox3?J.min.z:0;else{let ut=Math.pow(2,-A);z=Math.floor(xt.width*ut),ee=Math.floor(xt.height*ut),E.isDataArrayTexture?se=xt.depth:E.isData3DTexture?se=Math.floor(xt.depth*ut):se=1,pe=0,Be=0,Ke=0}G!==null?(Pe=G.x,at=G.y,Nt=G.z):(Pe=0,at=0,Nt=0);let _t=fe.convert(k.format),tn=fe.convert(k.type),Ie;k.isData3DTexture?(We.setTexture3D(k,0),Ie=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(We.setTexture2DArray(k,0),Ie=F.TEXTURE_2D_ARRAY):(We.setTexture2D(k,0),Ie=F.TEXTURE_2D),ye.activeTexture(F.TEXTURE0),ye.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),ye.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ye.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);let cn=ye.getParameter(F.UNPACK_ROW_LENGTH),ft=ye.getParameter(F.UNPACK_IMAGE_HEIGHT),$i=ye.getParameter(F.UNPACK_SKIP_PIXELS),nn=ye.getParameter(F.UNPACK_SKIP_ROWS),$a=ye.getParameter(F.UNPACK_SKIP_IMAGES);ye.pixelStorei(F.UNPACK_ROW_LENGTH,xt.width),ye.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xt.height),ye.pixelStorei(F.UNPACK_SKIP_PIXELS,pe),ye.pixelStorei(F.UNPACK_SKIP_ROWS,Be),ye.pixelStorei(F.UNPACK_SKIP_IMAGES,Ke);let Si=E.isDataArrayTexture||E.isData3DTexture,Yi=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let ut=ke.get(E),Zt=ke.get(k),Rn=ke.get(ut.__renderTarget),Tt=ke.get(Zt.__renderTarget);ye.bindFramebuffer(F.READ_FRAMEBUFFER,Rn.__webglFramebuffer),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Xt=0;Xt<se;Xt++)Si&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ke.get(E).__webglTexture,A,Ke+Xt),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ke.get(k).__webglTexture,O,Nt+Xt)),F.blitFramebuffer(pe,Be,pe+z,Be+ee,Pe,at,Pe+z,at+ee,F.DEPTH_BUFFER_BIT,F.NEAREST);ye.bindFramebuffer(F.READ_FRAMEBUFFER,null),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(A!==0||E.isRenderTargetTexture||ke.has(E)){let ut=ke.get(E),Zt=ke.get(k);ye.bindFramebuffer(F.READ_FRAMEBUFFER,L),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,X);for(let Rn=0;Rn<se;Rn++)Si?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ut.__webglTexture,A,Ke+Rn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ut.__webglTexture,A),Yi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Zt.__webglTexture,O,Nt+Rn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Zt.__webglTexture,O),A!==0?F.blitFramebuffer(pe,Be,pe+z,Be+ee,Pe,at,Pe+z,at+ee,F.COLOR_BUFFER_BIT,F.NEAREST):Yi?F.copyTexSubImage3D(Ie,O,Pe,at,Nt+Rn,pe,Be,z,ee):F.copyTexSubImage2D(Ie,O,Pe,at,pe,Be,z,ee);ye.bindFramebuffer(F.READ_FRAMEBUFFER,null),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Yi?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Ie,O,Pe,at,Nt,z,ee,se,_t,tn,xt.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(Ie,O,Pe,at,Nt,z,ee,se,_t,xt.data):F.texSubImage3D(Ie,O,Pe,at,Nt,z,ee,se,_t,tn,xt):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,O,Pe,at,z,ee,_t,tn,xt.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,O,Pe,at,xt.width,xt.height,_t,xt.data):F.texSubImage2D(F.TEXTURE_2D,O,Pe,at,z,ee,_t,tn,xt);ye.pixelStorei(F.UNPACK_ROW_LENGTH,cn),ye.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ft),ye.pixelStorei(F.UNPACK_SKIP_PIXELS,$i),ye.pixelStorei(F.UNPACK_SKIP_ROWS,nn),ye.pixelStorei(F.UNPACK_SKIP_IMAGES,$a),O===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&F.generateMipmap(Ie),ye.unbindTexture()},this.initRenderTarget=function(E){ke.get(E).__webglFramebuffer===void 0&&We.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?We.setTextureCube(E,0):E.isData3DTexture?We.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?We.setTexture2DArray(E,0):We.setTexture2D(E,0),ye.unbindTexture()},this.resetState=function(){Z=0,$=0,le=null,ye.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var Xl=class extends Li{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ui;e.deleteAttribute("uv");let t=new dn({side:Gt}),n=new dn,s=new ss(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Qe(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new is(e,n,6),o=new Vt;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Qe(e,tr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Qe(e,tr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Qe(e,tr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new Qe(e,tr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new Qe(e,tr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new Qe(e,tr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function tr(i){return new Xr({color:0,emissive:16777215,emissiveIntensity:i})}var nr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var un=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ix=new rs(-1,1,1,-1,0,1),jh=class extends Et{constructor(){super(),this.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new mt([0,2,0,0,2,0],2))}},Lx=new jh,Zn=class{constructor(e){this._mesh=new Qe(Lx,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ix)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ir=class extends un{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Pt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Mn.clone(e.uniforms),this.material=new Pt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Zn(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var xa=class extends un{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ql=class extends un{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var $l=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new De);this._width=n.width,this._height=n.height,t=new Mt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ct}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ir(nr),this.copyPass.material.blending=Nn,this.timer=new jr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}xa!==void 0&&(a instanceof xa?n=!0:a instanceof ql&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new De);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Yl=class extends un{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Te}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Tf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Te(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var sr=class i extends un{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new De(e.x,e.y):new De(256,256),this.clearColor=new Te(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Mt(r,a,{type:Ct,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Mt(r,a,{type:Ct,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Mt(r,a,{type:Ct,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Tf;this.highPassUniforms=Mn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new De(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Mn.clone(nr.uniforms),this.blendMaterial=new Pt({uniforms:this.copyUniforms,vertexShader:nr.vertexShader,fragmentShader:nr.fragmentShader,premultipliedAlpha:!0,blending:Sn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Te,this._oldClearAlpha=1,this._basic=new Dt,this._fsQuad=new Zn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new De(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Pt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new De(.5,.5)},direction:{value:new De(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};sr.BlurDirectionX=new De(1,0);sr.BlurDirectionY=new De(0,1);var ya={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Zl=class extends un{constructor(){super(),this.isOutputPass=!0,this.uniforms=Mn.clone(ya.uniforms),this.material=new Hs({name:ya.name,uniforms:this.uniforms,vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader}),this._fsQuad=new Zn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},tt.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Jr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Qr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ea?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ta?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ia?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ls?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===na&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ba={name:"BokehShader",defines:{DEPTH_PACKING:1,PERSPECTIVE_CAMERA:1},uniforms:{tColor:{value:null},tDepth:{value:null},focus:{value:1},aspect:{value:1},aperture:{value:.025},maxblur:{value:.01},nearClip:{value:1},farClip:{value:1e3}},vertexShader:`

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

		}`};var jl=class extends un{constructor(e,t,n){super(),this.scene=e,this.camera=t;let s=n.focus!==void 0?n.focus:1,r=n.aperture!==void 0?n.aperture:.025,a=n.maxblur!==void 0?n.maxblur:1;this._renderTargetDepth=new Mt(1,1,{minFilter:Lt,magFilter:Lt,type:Ct}),this._renderTargetDepth.texture.name="BokehPass.depth",this._materialDepth=new Xs,this._materialDepth.depthPacking=Rh,this._materialDepth.blending=Nn;let o=Mn.clone(ba.uniforms);o.tDepth.value=this._renderTargetDepth.texture,o.focus.value=s,o.aspect.value=t.aspect,o.aperture.value=r,o.maxblur.value=a,o.nearClip.value=t.near,o.farClip.value=t.far,this.materialBokeh=new Pt({defines:Object.assign({},ba.defines),uniforms:o,vertexShader:ba.vertexShader,fragmentShader:ba.fragmentShader}),this.uniforms=o,this._fsQuad=new Zn(this.materialBokeh),this._oldClearColor=new Te}render(e,t,n){this.scene.overrideMaterial=this._materialDepth,e.getClearColor(this._oldClearColor);let s=e.getClearAlpha(),r=e.autoClear;e.autoClear=!1,e.setClearColor(16777215),e.setClearAlpha(1),e.setRenderTarget(this._renderTargetDepth),e.clear(),e.render(this.scene,this.camera),this.uniforms.tColor.value=n.texture,this.uniforms.nearClip.value=this.camera.near,this.uniforms.farClip.value=this.camera.far,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),e.clear(),this._fsQuad.render(e)),this.scene.overrideMaterial=null,e.setClearColor(this._oldClearColor),e.setClearAlpha(s),e.autoClear=r}setSize(e,t){this.materialBokeh.uniforms.aspect.value=e/t,this._renderTargetDepth.setSize(e,t)}dispose(){this._renderTargetDepth.dispose(),this._materialDepth.dispose(),this.materialBokeh.dispose(),this._fsQuad.dispose()}};var Sa=class i extends Qe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Te(t.color):new Te(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Kt,d=new U,u=new U,f=new U,m=new st,v=new U(0,0,-1),p=new vt,g=new U,x=new U,T=new vt,w=new st,y=new Mt(r,a,{samples:c,type:Ct}),S=new Pt({name:l.name!==void 0?l.name:"unspecified",uniforms:Mn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});S.uniforms.tDiffuse.value=y.texture,S.uniforms.color.value=s,S.uniforms.textureMatrix.value=w,this.material=S,this.onBeforeRender=function(_,b,P){let C=this.getReflectionCamera(P);if(u.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(P.matrixWorld),m.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),g.subVectors(u,f),g.dot(d)>0===!0&&this.forceUpdate===!1)return;g.reflect(d).negate(),g.add(u),m.extractRotation(P.matrixWorld),v.set(0,0,-1),v.applyMatrix4(m),v.add(f),x.subVectors(u,v),x.reflect(d).negate(),x.add(u),C.position.copy(g),C.up.set(0,1,0),C.up.applyMatrix4(m),C.up.reflect(d),C.lookAt(x),C.far=P.far,C.updateMatrixWorld(),C.projectionMatrix.copy(P.projectionMatrix),C.projectionMatrix.elements[8]*=-1,C.projectionMatrix.elements[12]*=-1,w.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),w.multiply(C.projectionMatrix),w.multiply(C.matrixWorldInverse),w.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(d,u),h.applyMatrix4(C.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let I=C.projectionMatrix;C.isOrthographicCamera?(T.x=(Math.sign(p.x)+I.elements[8])/I.elements[0],T.y=(Math.sign(p.y)+I.elements[9])/I.elements[5],T.z=-P.far,T.w=1):(T.x=(Math.sign(p.x)+I.elements[8])/I.elements[0],T.y=(Math.sign(p.y)+I.elements[9])/I.elements[5],T.z=-1,T.w=(1+I.elements[10])/I.elements[14]),p.multiplyScalar(2/p.dot(T)),I.elements[2]=p.x,I.elements[6]=p.y,C.isOrthographicCamera?(I.elements[10]=p.z-o,I.elements[14]=p.w-1):(I.elements[10]=p.z+1-o,I.elements[14]=p.w),n.visible=!1;let W=_.getRenderTarget(),L=_.xr.enabled,X=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(y),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(b,C),_.xr.enabled=L,_.shadowMap.autoUpdate=X,_.setRenderTarget(W);let Z=P.viewport;Z!==void 0&&_.state.viewport(Z),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return y},this.dispose=function(){y.dispose(),n.material.dispose()},this.getReflectionCamera=function(_){let b=this._reflectionCameras.get(_);return b===void 0&&(b=_.clone(),this._reflectionCameras.set(_,b)),b}}};Sa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Ql=.66,Af=1.25,Qh=4.36,Dx=.6,Nx=1.6,Ux=1.96,Fx=5.5,Cf=Math.PI*2,Pf=new U(1,0,0),Ox=new U(0,1,0),kx=new At().setFromAxisAngle(Pf,-Math.PI/2),Kl=new At,Rf=new At,ds=new zt,Kh=new U,If=[];for(let i of[-1,1])for(let e of[-1,1])If.push([i*Qh,0,e*Qh],[i*4,Ux,e*4]);var Jl=(i,e,t)=>Math.min(t,Math.max(e,i)),Jh=i=>i-Cf*Math.round(i/Cf);function tc(i,e){return i==="gegenueber"?{gier:0,kipp:e==="w"?Ql:-Ql}:i==="weitergeben"?{gier:e==="w"?0:Math.PI,kipp:Ql}:null}function Lf(i,{gier:e,kipp:t,abstand:n,mitteX:s=0,mitteY:r=0,mitteZ:a=0}){Kl.setFromAxisAngle(Ox,e),Rf.setFromAxisAngle(Pf,t),Kl.multiply(Rf),i.position.set(0,n,0).applyQuaternion(Kl),i.position.x+=s,i.position.y+=r,i.position.z+=a,i.quaternion.copy(Kl).multiply(kx),i.updateMatrixWorld(!0)}function Bx(i,{gier:e,kipp:t,abstand:n,fovGrad:s,aspekt:r}){return ds.fov=s,ds.aspect=r,ds.near=.1,ds.far=1e3,ds.updateProjectionMatrix(),Lf(ds,{gier:e,kipp:t,abstand:n}),Kh.set(i[0],i[1],i[2]).project(ds),[Kh.x,Kh.y]}function zx(i,e,t,n,s,r=0){let a=-1+2*n.unten/s+.01,o=1-2*n.oben/s-.01,l=d=>If.every(u=>{let[f,m]=Bx(u,{gier:r,kipp:t,abstand:d,fovGrad:e,aspekt:i});return Math.abs(f)<=.985&&m>=a&&m<=o}),c=6,h=160;for(let d=0;d<22;d++){let u=(c+h)/2;l(u)?h=u:c=u}return h}var ec=class{gier=0;kipp=Ql;zoom=1;schwenk=0;kino=null;mitteX=0;mitteZ=0;#e=null;#n=.03;setzeZiel(e){this.#e=e?{gier:e.gier,kipp:e.kipp}:null}drehe(e,t){this.#e=null,this.gier=Jh(this.gier-e*.006),this.kipp=Jl(this.kipp-t*.005,-Af,Af)}zoome(e){this.zoom=Jl(this.zoom*e,Dx,Nx),this.#t()}verschiebe(e,t){let n=this.#n,s=Math.cos(this.gier),r=Math.sin(this.gier),a=t*n/Math.max(.35,Math.cos(this.kipp));this.mitteX+=-e*n*s+a*-r,this.mitteZ+=-e*n*-r+a*-s,this.#t()}zuruecksetzen(){this.zoom=1,this.mitteX=0,this.mitteZ=0}update(e){if(!this.#e)return!1;let t=Jh(this.#e.gier-this.gier),n=this.#e.kipp-this.kipp;if(Math.abs(t)<.002&&Math.abs(n)<.002)return this.gier=this.#e.gier,this.kipp=this.#e.kipp,this.#e=null,!1;let s=1-Math.exp(-e*Fx);return this.gier+=t*s,this.kipp+=n*s,!0}anwenden(e,t,n,s){let r=this.gier+this.schwenk,a=zx(t,e.fov,this.kipp,n,s,r),o={gier:r,kipp:this.kipp,abstand:a/this.zoom,mitteX:this.mitteX,mitteY:0,mitteZ:this.mitteZ},l=this.kino;if(l&&l.anteil>0){let c=Math.min(1,l.anteil),h=(d,u)=>d+(u-d)*c;o={gier:o.gier+Jh(l.gier-o.gier)*c,kipp:h(o.kipp,l.kipp),abstand:h(o.abstand,a*l.abstand),mitteX:h(o.mitteX,l.mitteX),mitteY:h(0,l.mitteY),mitteZ:h(o.mitteZ,l.mitteZ)}}this.#n=2*Math.tan(e.fov*Math.PI/360)*o.abstand/s,Lf(e,o)}#t(){if(this.zoom<=1){this.mitteX=0,this.mitteZ=0;return}let e=Qh*(1-1/this.zoom)+.3;this.mitteX=Jl(this.mitteX,-e,e),this.mitteZ=Jl(this.mitteZ,-e,e)}};var Vx={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Gx={SCALAR:1,VEC2:2,VEC3:3,VEC4:4};function Df(i){if(typeof Uint8Array.fromBase64=="function")return Uint8Array.fromBase64(i);let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function Hx(i){let e=new DataView(i.buffer,i.byteOffset,i.byteLength);if(e.getUint32(0,!0)!==1179937895)throw new Error("Modelldatei ist keine GLB");let t=e.getUint32(12,!0),n=JSON.parse(new TextDecoder().decode(i.subarray(20,20+t))),s=20+t+8;return{json:n,daten:a=>{let o=n.bufferViews[a];return i.subarray(s+(o.byteOffset??0),s+(o.byteOffset??0)+o.byteLength)}}}function nc({json:i,daten:e},t){let n=i.accessors[t],s=e(n.bufferView),r=Vx[n.componentType],a=i.bufferViews[n.bufferView].byteStride,o=a?a/r.BYTES_PER_ELEMENT:Gx[n.type],l=s.slice();return new St(new r(l.buffer,0,n.count*o),o,n.normalized??!1)}async function Nf(i,e){let t=new Blob([i],{type:e});try{return await createImageBitmap(t,{colorSpaceConversion:"none",premultiplyAlpha:"none"})}catch{return new Promise((n,s)=>{let r=new Image;r.onload=()=>n(r),r.onerror=()=>s(new Error(`Bildformat ${e} wird von diesem Browser nicht unterst\xFCtzt`));let a=new FileReader;a.onload=()=>{r.src=a.result},a.readAsDataURL(t)})}}var Wx="AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUEAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAMwAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAEAAAABAAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBIAAAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAO21kYXQSAAoIOAz/20BDQaQyJUTwmMmgADwgAAAAQI4TJ/u3qyE9L7hChG9UThujhgDNGLp99vA=";async function Xx(){try{let i=await Nf(Df(Wx),"image/avif"),e=document.createElement("canvas");e.width=e.height=16;let t=e.getContext("2d");return t.drawImage(i,0,0),[[4,4,255,0,0],[12,4,0,255,0],[4,12,0,0,255],[12,12,255,255,255]].every(([n,s,...r])=>{let a=t.getImageData(n,s,1,1).data;return r.every((o,l)=>Math.abs(a[l]-o)<40)})}catch{return!1}}async function Uf(i,{anisotropie:e=4,ersatz:t=null}={}){if(!t)return ic(i,e);if(!await Xx())return ic(t,e);try{return await ic(i,e)}catch(n){return console.warn("Modelldatei nicht lesbar, nehme die JPEG-Fassung:",n),ic(t,e)}}async function ic(i,e){let t=await fetch(i);if(!t.ok)throw new Error(`Modelldatei nicht gefunden (${t.status})`);let n=Hx(Df((await t.json()).glb)),{json:s,daten:r}=n,a=await Promise.all((s.textures??[]).map(async c=>{let h=s.images[c.extensions?.EXT_texture_avif?.source??c.source],d=new Qt(await Nf(r(h.bufferView),h.mimeType));return d.flipY=!1,d.anisotropy=e,d.colorSpace=h.name.endsWith("_farbe")?Ot:On,d.name=h.name,d.needsUpdate=!0,d})),o=c=>s.meshes[c].primitives.map(h=>{let d=new Et;return d.setAttribute("position",nc(n,h.attributes.POSITION)),d.setAttribute("normal",nc(n,h.attributes.NORMAL)),h.attributes.TEXCOORD_0!==void 0&&d.setAttribute("uv",nc(n,h.attributes.TEXCOORD_0)),d.setIndex(nc(n,h.indices)),d.computeBoundingSphere(),{geometrie:d,material:s.materials[h.material]}}),l=new Map;for(let c of s.scenes[s.scene??0].nodes){let h=s.nodes[c],d=o(h.mesh),u=(h.children??[]).map(v=>s.nodes[v]).find(v=>v.name===`${h.name}_Waffe`),f=d[0].material,m=f.pbrMetallicRoughness?.baseColorTexture&&{farbe:a[f.pbrMetallicRoughness.baseColorTexture.index],masken:a[f.emissiveTexture.index],orm:a[f.occlusionTexture.index],normalen:a[f.normalTexture.index]};l.set(h.name,{teile:d.map(v=>({geometrie:v.geometrie,material:v.material.name})),waffe:u?{geometrie:o(u.mesh)[0].geometrie,spitze:u.extras?.spitze??null}:null,bilder:m})}return l}var qx=1.3;function sc(i,e,t=null){let n=new dn({name:"Figur",map:i.farbe,normalMap:i.normalen,normalMapType:Bl,roughnessMap:i.orm,metalnessMap:i.orm,aoMap:i.orm,roughness:1,metalness:1}),s=a=>({value:new Te(a)}),r={uMasken:{value:i.masken},uFell:s(e.fell),uFellGlanz:s(e.fellGlanz),uStoff:s(e.stoff),uStoffGlanz:s(e.stoffGlanz),uGlut:s(e.glut),uGlutKraft:{value:0},uBlitz:{value:0}};return n.userData.glut={get emissiveIntensity(){return r.uGlutKraft.value},set emissiveIntensity(a){r.uGlutKraft.value=a}},n.userData.blitz=r.uBlitz,t&&Object.assign(n,{clippingPlanes:[t],side:fn}),n.customProgramCacheKey=()=>t?"figur-schnitt":"figur",n.onBeforeCompile=a=>{Object.assign(a.uniforms,r),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uMasken;
uniform vec3 uFell; uniform vec3 uFellGlanz; uniform vec3 uStoff; uniform vec3 uStoffGlanz; uniform vec3 uGlut;
uniform float uGlutKraft; uniform float uBlitz;
vec3 maske; float verdeckt;`).replace("#include <map_fragment>",`#include <map_fragment>
maske = texture2D(uMasken, vMapUv).rgb * ${qx.toFixed(2)};
verdeckt = texture2D(aoMap, vAoMapUv).r;
diffuseColor.rgb += uFell * maske.r + uStoff * maske.g + uGlut * maske.b * 0.55;
diffuseColor.rgb *= mix(1.0, verdeckt, 0.42);          // auch direktes Licht erreicht tiefe Fugen kaum`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += uGlut * maske.b * uGlutKraft;`).replace("#include <opaque_fragment>",`{
  float kante = 1.0 - saturate(dot(normal, normalize(vViewPosition)));
  float flaum = kante * kante * kante * verdeckt;
  outgoingLight += (uFellGlanz * maske.r * 0.34 + uStoffGlanz * maske.g * 0.20 + diffuseColor.rgb * 0.10) * flaum;
  outgoingLight = mix(outgoingLight, vec3(1.0, 0.97, 0.92) * 2.6, uBlitz * (0.35 + 0.65 * kante));${t?`
  if (!gl_FrontFacing) outgoingLight = uGlut * 2.6;`:""}
}
#include <opaque_fragment>`)},n}function rc(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new di(n);return s.colorSpace=Ot,s}var ac={transparent:!0,depthWrite:!1,blending:Sn,toneMapped:!1,side:fn};function oc(i){return i.customProgramCacheKey=()=>"nur-brett",i.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vBrett;`).replace("#include <project_vertex>",`#include <project_vertex>
vBrett = (modelMatrix * vec4(transformed, 1.0)).xz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vBrett;`).replace("#include <map_fragment>",`if (max(abs(vBrett.x), abs(vBrett.y)) > 4.29) discard;
#include <map_fragment>`)},i}var Ma=class{constructor(e,t){this.anzahl=e;let n=new Et;this.ort=new St(new Float32Array(e*6),3).setUsage(da),this.farbe=new St(new Float32Array(e*6),3).setUsage(da);let s=new Float32Array(e*4),r=[];for(let a=0;a<e;a++)s.set([a/(e-1),0,a/(e-1),1],a*4),a&&r.push(2*a-2,2*a-1,2*a,2*a,2*a-1,2*a+1);n.setAttribute("position",this.ort),n.setAttribute("color",this.farbe),n.setAttribute("uv",new St(s,2)),n.setIndex(r),this.netz=new Qe(n,new Dt({...ac,map:t,vertexColors:!0})),this.netz.frustumCulled=!1,this.netz.visible=!1,this.netz.raycast=()=>{}}setze(e,t,n,s,r){let a=this.anzahl;if(!e||e.length<2){this.netz.visible=!1;return}let o=new U,l=new U,c=new U,h=new U,d=(u,f)=>{let m=Math.min(.99999,Math.max(0,u))*(e.length-1),v=Math.floor(m);return f.lerpVectors(e[v],e[v+1],m-v)};for(let u=0;u<a;u++){let f=u/(a-1);d(f,o),d(Math.min(1,f+.5/a),c),d(Math.max(0,f-.5/a),l),c.sub(l),h.crossVectors(c,l.copy(t.position).sub(o)),h.lengthSq()<1e-12&&h.set(0,1,0),h.normalize().multiplyScalar(s(f)),this.ort.setXYZ(2*u,o.x+h.x,o.y+h.y,o.z+h.z),this.ort.setXYZ(2*u+1,o.x-h.x,o.y-h.y,o.z-h.z);let m=Math.max(0,r(f));this.farbe.setXYZ(2*u,n.r*m,n.g*m,n.b*m),this.farbe.setXYZ(2*u+1,n.r*m,n.g*m,n.b*m)}this.ort.needsUpdate=!0,this.farbe.needsUpdate=!0,this.netz.visible=!0}aus(){this.netz.visible=!1}},lc=class{constructor(e){let t=new Hr(1,0),n=t.attributes.position;for(let s=0;s<n.count;s++){let r=.7+.55*Math.abs(Math.sin(n.getX(s)*12.9+n.getY(s)*7.3+n.getZ(s)*3.7));n.setXYZ(s,n.getX(s)*r,n.getY(s)*r*.8,n.getZ(s)*r)}t.computeVertexNormals(),this.anzahl=e,this.netz=new is(t,new dn({roughness:.55,metalness:.05,flatShading:!0}),e),this.netz.instanceColor=new ns(new Float32Array(e*3).fill(1),3),this.netz.castShadow=!0,this.netz.frustumCulled=!1,this.netz.visible=!1,this.netz.raycast=()=>{},this.belegt=!1}wirf(e,t,n,{kraft:s=2.4,hoch:r=1,richtung:a=null,groesse:o=.06,dauer:l=1500,streu:c=.22,hoehe:h=.6}){let d=this.anzahl,u=new st,f=new At,m=new U,v=[],p=[],g=[],x=[],T=new Te;for(let y=0;y<d;y++){let S=Math.random()*Math.PI*2,_=s*(.35+Math.random()*.8);p.push(new U(t.x+(Math.random()-.5)*c*2,t.y+Math.random()*h,t.z+(Math.random()-.5)*c*2));let b=new U(Math.cos(S)*_,(.6+Math.random()*1.1)*s*r,Math.sin(S)*_);a&&b.addScaledVector(a,s*(.4+Math.random()*.7)),g.push(b),v.push(new U(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize()),x.push(o*(.45+Math.random()*.9)),this.netz.instanceColor.setXYZ(y,...T.setHex(n[y%n.length]).toArray())}this.netz.instanceColor.needsUpdate=!0,this.belegt=!0,this.netz.visible=!0;let w=7.5;e(l,y=>{let S=y*l/1e3,_=y>.72?1-(y-.72)/.28:1;for(let b=0;b<d;b++){let P=x[b]*.5,C=g[b],D=(C.y+Math.sqrt(C.y*C.y+2*w*Math.max(0,p[b].y-P)))/w,I,W=S;if(S<D)I=p[b].y+C.y*S-.5*w*S*S;else{let L=S-D,X=.32*Math.abs(C.y-w*D);I=P+Math.max(0,X*L-.5*w*L*L),W=D+Math.min(L,.35)*.45}m.set(p[b].x+C.x*W,I,p[b].z+C.z*W),f.setFromAxisAngle(v[b],W*(7+b%5*2)),u.compose(m,f,new U().setScalar(x[b]*_)),this.netz.setMatrixAt(b,u)}this.netz.instanceMatrix.needsUpdate=!0},()=>{this.netz.visible=!1,this.belegt=!1})}},cc=class{constructor(e){let t=rc(4,64,(c,h,d)=>{let u=c.createLinearGradient(0,0,0,d);for(let[f,m]of[[0,0],[.3,.16],[.44,.7],[.5,1],[.56,.7],[.7,.16],[1,0]])u.addColorStop(f,`rgba(255,255,255,${m})`);c.fillStyle=u,c.fillRect(0,0,h,d)});this.gruppe=new Jt,this.baender=[new Ma(40,t),new Ma(40,t),new Ma(24,t)];let n=rc(64,128,(c,h,d)=>{let u=c.createLinearGradient(0,0,0,d);for(let[f,m]of[[0,0],[.45,.22],[1,.85]])u.addColorStop(f,`rgba(255,255,255,${m})`);c.fillStyle=u,c.fillRect(0,0,h,d);for(let f=0;f<9;f++)c.fillStyle=`rgba(0,0,0,${.08+f%3*.09})`,c.fillRect(f*7.3%h,0,2+f%3*1.5,d)});n.wrapS=Fs,this.saeulen=[.34,.52].map((c,h)=>{let d=new Qe(new Gr(c*.9,c,5,40,1,!0).translate(0,2.5,0),new Dt({...ac,map:n.clone(),opacity:0}));return d.material.map.repeat.set(h?3:2,1),d.visible=!1,d.raycast=()=>{},d});let s=5,r=()=>(s=s*16807%2147483647)/2147483647,a=rc(512,512,(c,h)=>{c.translate(h/2,h/2),c.lineCap="round";let d=(u,f,m,v,p,g)=>{c.beginPath(),c.moveTo(u,f);let x=5;for(let T=0;T<x;T++)if(m+=(r()-.5)*.9,u+=Math.cos(m)*v/x,f+=Math.sin(m)*v/x,c.lineTo(u,f),g&&r()<.45){let[w,y]=[u,f];c.stroke(),d(w,y,m+(r()<.5?.8:-.8),v*.42,p*.55,g-1),c.lineWidth=p,c.beginPath(),c.moveTo(w,y)}c.lineWidth=p,c.stroke()};for(let[u,f,m]of[["rgba(255,255,255,0.32)",13,9],["rgba(255,255,255,1)",4,0]]){s=5,c.strokeStyle=u,c.filter=m?`blur(${m}px)`:"none";for(let v=0;v<11;v++)c.lineWidth=f,d(0,0,v/11*Math.PI*2+r()*.4,130+r()*100,f,2)}});this.riss=new Qe(new yn(1,1).rotateX(-Math.PI/2),oc(new Dt({...ac,map:a,opacity:0}))),this.riss.visible=!1,this.riss.raycast=()=>{},this.riss.renderOrder=3,this.welle=new Qe(new Fi(.46,.5,96).rotateX(-Math.PI/2),oc(new Dt({...ac,opacity:0}))),this.welle.visible=!1,this.welle.raycast=()=>{},this.splitter=[new lc(34),new lc(26)];let o=rc(64,64,(c,h)=>{let d=c.createRadialGradient(h/2,h/2,0,h/2,h/2,h/2);for(let[u,f]of[[0,.5],[.5,.22],[1,0]])d.addColorStop(u,`rgba(255,255,255,${f})`);c.fillStyle=d,c.fillRect(0,0,h,h)});this.staubOrt=new St(new Float32Array(90),3).setUsage(da);let l=new Et;l.setAttribute("position",this.staubOrt),this.staub=new Ni(l,new ui({map:o,color:12103894,transparent:!0,opacity:0,depthWrite:!1,size:.6})),this.staub.frustumCulled=!1,this.staub.visible=!1,this.staub.raycast=()=>{},this.gruppe.add(...this.baender.map(c=>c.netz),...this.saeulen,this.riss,this.welle,...this.splitter.map(c=>c.netz),this.staub),e.add(this.gruppe)}nimmAuf(e){e.visible=!1,e.frustumCulled=!1,this.gruppe.add(e)}vorwaermen(e){let t=this.gruppe.children.map(n=>n.visible);for(let n of this.gruppe.children)n.visible=!0;this.gruppe.scale.setScalar(1e-4);try{e()}finally{this.gruppe.scale.setScalar(1),this.gruppe.children.forEach((n,s)=>{n.visible=t[s]})}}werfeSplitter(e,t,n,s={}){(this.splitter.find(r=>!r.belegt)??this.splitter[0]).wirf(e,t,n,s)}werfeStaub(e,t,{weit:n=1.2,dauer:s=900,farbe:r=12103894,kraft:a=.4}={}){let o=this.staubOrt.count,l=Array.from({length:o},(h,d)=>[d/o*Math.PI*2+Math.random()*.4,.35+Math.random()*.65,Math.random()]),c=t.clone();this.staub.material.color.setHex(r),this.staub.visible=!0,e(s,h=>{let d=1-(1-h)**3;for(let u=0;u<o;u++)this.staubOrt.setXYZ(u,c.x+Math.cos(l[u][0])*n*l[u][1]*d,.08+.42*l[u][2]*d,c.z+Math.sin(l[u][0])*n*l[u][1]*d);this.staubOrt.needsUpdate=!0,this.staub.material.opacity=a*(1-h)**1.4,this.staub.material.size=.35+.9*d},()=>{this.staub.visible=!1})}reisseAuf(e,t,n,{gross:s=3.2,dauer:r=1700,drehung:a=Math.random()*6}={}){let o=this.riss;o.position.set(t.x,.018,t.z),o.rotation.y=a,o.material.color.setHex(n).multiplyScalar(2.2),o.visible=!0,e(r,l=>{o.scale.setScalar(s*(.45+.55*(1-(1-Math.min(1,l*5))**3))),o.material.opacity=l<.35?1:(1-(l-.35)/.65)**1.5},()=>{o.visible=!1})}schickeWelle(e,t,n,{gross:s=9,dauer:r=900,verzug:a=0}={}){let o=this.welle;o.position.set(t.x,.024,t.z),o.material.color.setHex(n).multiplyScalar(1.6),e(r+a,l=>{let c=(l*(r+a)-a)/r;o.visible=c>0&&c<1,o.scale.setScalar(.3+s*(1-(1-Math.max(0,c))**2)),o.material.opacity=.8*(1-Math.max(0,c))**1.6},()=>{o.visible=!1})}setzeSaeule(e,t,n,s){this.saeulen.forEach((r,a)=>{r.visible=n>.003,r.visible&&(r.position.set(e.x,.01,e.z),r.scale.set(.55+.45*n,1,.55+.45*n),r.rotation.y=(a?-1:1)*s*.0016,r.material.color.setHex(t).multiplyScalar(a?.8:1.7),r.material.opacity=n*(a?.5:.8))})}ruhe(){for(let e of this.baender)e.aus();for(let e of this.saeulen)e.visible=!1}};var hc={p:{anlauf:220,zeitlupe:760,sturz:1120,einschlag:1240,flug:820,jubel:1980,ende:2750},n:{anlauf:340,zeitlupe:980,sturz:1430,einschlag:1580,flug:840,jubel:2020,ende:2950},b:{anlauf:520,zeitlupe:940,sturz:1240,einschlag:1300,flug:860,jubel:2380,ende:3150},r:{anlauf:320,zeitlupe:920,sturz:1400,einschlag:1580,flug:500,jubel:2350,ende:3050},q:{anlauf:380,zeitlupe:980,sturz:1330,einschlag:1470,flug:1080,jubel:2550,ende:3250},k:{anlauf:560,zeitlupe:980,sturz:1330,einschlag:1470,flug:900,jubel:2420,ende:3150}},$x=i=>Math.min(1,Math.max(0,i)),Se=(i,e,t)=>$x((i-e)/(t-e)),Ye=i=>i<.5?2*i*i:1-(-2*i+2)**2/2,Bn=i=>1-(1-i)**2,Yx=i=>1-(1-i)**3,kn=(i,e,t)=>i+(e-i)*t,zn=new U(0,1,0),Gi=Math.PI*2,Zx=i=>i-Gi*Math.round(i/Gi),uc=(i,e=.3)=>i<=0||i>=1?1:1-e*(1-i)**2*Math.cos(1.5*Math.PI*i),rr=new At,wa=new At,Ff=new st,Of=new U;function ar(i){let{figur:e,opfer:t,d:n,quer:s,dreh:r,vorn:a}=i,{koerper:o,waffe:l}=e.userData;return{stelle(h,d,{kipp:u=0,sy:f=1,dreht:m=0,blick:v=1}={}){e.position.set(h.x,d,h.z),e.scale.set(1/Math.sqrt(f),f,1/Math.sqrt(f)),e.quaternion.setFromAxisAngle(s,u),o.rotation.y=r+Zx(a-r)*v+m},bange(h,d,u,f=.2){let m=Se(h,d,u),v=m>0?.024*Math.sin(h*.09)*m:0;t.position.set(i.V.x+s.x*v,0,i.V.z+s.z*v),t.scale.set(1+.05*m,1-.1*m,1+.05*m),t.quaternion.setFromAxisAngle(s,f*m)},fuehre(h,d,u,f){o.updateWorldMatrix(!0,!1),Ff.copy(o.matrixWorld).invert(),Of.copy(h).applyMatrix4(Ff),l.position.copy(l.userData.mitte).lerp(Of,f),o.getWorldQuaternion(rr).invert().multiply(d),l.quaternion.identity().slerp(rr,f),l.scale.setScalar(kn(1,u,f))},waffeRuht(){l&&(l.position.copy(l.userData.mitte),l.quaternion.identity(),l.scale.setScalar(1))},zerspringe(h,d={}){let u=i.oseite;i.fx.werfeSplitter(i.effekt,h,[u.fell,u.stoff,2303021,u.stoff,15909198,u.fell],{kraft:2,groesse:.075,...d}),i.funken(h,[u.fell,u.glut,16777215],26,2.2,800)},d:n,quer:s}}function kf(i,e,t=!1){let n=i.clone().normalize().multiplyScalar(t?-1:1),s=e.clone().addScaledVector(n,-e.dot(n)).normalize(),r=new U().crossVectors(n,s);return new At().setFromRotationMatrix(new st().makeBasis(r,n,s))}function jx(i,e){let t=ar(i),{S:n,T:s,V:r,d:a}=i,o=r.clone().addScaledVector(a,-.6),l=r.clone().addScaledVector(a,-.4),c=e.einschlag+720,h=new U,d=u=>{let f=Se(u,e.einschlag-30,c);return{u:f,y:1.45*Math.sin(Math.PI*f**.78),dreht:.75*(1-f)+Gi*2*(Bn(f)-1),p:l.clone().lerp(s,Ye(f))}};return{schritt(u){if(u<e.anlauf){let m=Ye(u/e.anlauf);t.stelle(n,0,{kipp:-.24*m,sy:1-.2*m,blick:m})}else if(u<e.zeitlupe){let m=Se(u,e.anlauf,e.zeitlupe);t.stelle(h.lerpVectors(n,o,Bn(m)),.17*Math.abs(Math.sin(m*Gi)),{kipp:.32*Math.sin(Math.PI*Math.min(1,m*1.25))})}else if(u<e.sturz){let m=Ye(Se(u,e.zeitlupe,e.sturz-60));t.stelle(o,0,{kipp:.18*m,sy:1-.34*m,dreht:-1.05*m})}else if(u<e.einschlag-30){let m=Se(u,e.sturz,e.einschlag-30);t.stelle(h.lerpVectors(o,l,m),.1*m*m,{kipp:kn(.18,-.12,m),sy:kn(.66,1.2,m),dreht:kn(-1.05,.75,m**1.5)})}else if(u<c){let m=d(u);t.stelle(m.p,m.y,{sy:1+.2*(1-m.u)*Math.min(1,m.u*9),dreht:m.dreht});let v=[];for(let p=0;p<24;p++){let g=d(u-p*13);if(u-p*13<e.einschlag-30)break;let x=i.vorn+g.dreht;v.push(new U(g.p.x-Math.sin(x)*.27,g.y+.55,g.p.z-Math.cos(x)*.27))}i.fx.baender[0].setze(v,i.kamera,i.farbe,p=>.13*(1-p),p=>3.4*(1-p)*(1-m.u*.6))}else{i.fx.baender[0].aus();let m=Se(u,e.jubel+120,e.ende-180);t.stelle(s,.32*Math.sin(Math.PI*m),{sy:uc((u-c)/300,.3),blick:1-Ye(m),dreht:Gi*Ye(m)})}if(u<e.einschlag)return t.bange(u,e.zeitlupe,e.einschlag,-.12);let f=Se(u,e.einschlag,e.einschlag+e.flug);return i.opfer.position.set(r.x+a.x*.9*f,2.7*Bn(f),r.z+a.z*.9*f),i.opfer.quaternion.setFromAxisAngle(i.quer,-Math.PI*3.4*Bn(f)),i.opfer.scale.setScalar(1),f},treffer(){i.fx.schickeWelle(i.effekt,r,i.seite.glut,{gross:4.5,dauer:600}),i.funken(r.clone().setY(.5),[16777215,15909198,i.seite.glut],26,2.6,600)},zerlegt:()=>t.zerspringe(i.opfer.position.clone(),{hoch:.5,kraft:2.2}),landung:c,bilder:u=>[[0,u(-.35,.98,.5,n,r,.5,.45)],[e.zeitlupe,u(-.05,1.12,.27,o,r,.5,.5)],[e.sturz,u(.28,1.2,.23,o,r,.5,.45)],[e.einschlag+260,u(.5,1.2,.36,s,r,.5,1.35)],[e.einschlag+e.flug,u(.75,1.02,.5,s,r,.5,1.2)],[e.ende,u(.9,.85,.78,s,null,0,.35)]]}}function Kx(i,e){let t=ar(i),{S:n,T:s,V:r}=i,a=2.7,o=new U;return{schritt(l){if(l<e.anlauf){let h=l/e.anlauf,d=.022*Math.sin(l*.16)*h;o.copy(n).addScaledVector(i.quer,d),t.stelle(o,0,{sy:1-.16*Ye(h),blick:Ye(h)})}else if(l<e.zeitlupe){let h=Se(l,e.anlauf,e.zeitlupe);t.stelle(o.lerpVectors(n,s,Ye(h)),a*Bn(h),{sy:1+.12*(1-h),dreht:.9*Ye(h),kipp:.12*Math.sin(Math.PI*h)})}else if(l<e.sturz){let h=Se(l,e.zeitlupe,e.sturz);t.stelle(s,a+.1*Math.sin(Math.PI*h),{dreht:.9+.5*h,kipp:.1*h})}else if(l<e.einschlag){let h=Se(l,e.sturz,e.einschlag);t.stelle(s,a*(1-h**2.2),{sy:1+.16*h,dreht:1.4*(1-h),kipp:.1*(1-h)});let d=s.clone().setY(a+1.2);i.fx.baender[0].setze([i.figur.position.clone().setY(i.figur.position.y+.3),d],i.kamera,i.farbe,()=>.42,u=>1.1*h*(1-u))}else{i.fx.baender[0].aus();let h=Se(l,e.jubel,e.ende-120);t.stelle(s,.22*Math.sin(Math.PI*h),{sy:uc((l-e.einschlag)/420,.34),blick:1-Ye(h)})}if(l<e.einschlag)return t.bange(l,e.anlauf,e.einschlag,-.22);let c=Se(l,e.einschlag,e.einschlag+90);return i.opfer.position.copy(r),i.opfer.quaternion.identity(),i.opfer.scale.set(1+.9*c,Math.max(.03,1-c),1+.9*c),c},treffer(){i.fx.reisseAuf(i.effekt,s,i.seite.glut,{gross:3.9}),i.fx.werfeStaub(i.effekt,s,{weit:1.9,dauer:1100,kraft:.5}),i.fx.schickeWelle(i.effekt,s,i.seite.glut,{gross:11,dauer:900,verzug:90}),i.fx.werfeSplitter(i.effekt,s,[7170176,4999264,9275551],{kraft:3.1,groesse:.085,streu:.42,hoehe:.15,dauer:1500})},zerlegt:()=>t.zerspringe(r,{kraft:3.4,hoch:.75,streu:.4,hoehe:.2}),beben:.17,landung:e.einschlag,bilder:l=>[[0,l(-.3,1,.55,n,s,.3,.6)],[e.anlauf,l(-.15,1.12,.42,n,s,.35,.8)],[e.zeitlupe,l(.12,1.22,.6,s,null,0,2.15)],[e.sturz,l(.42,1.25,.56,s,null,0,1.95)],[e.einschlag,l(.5,1.12,.44,s,null,0,.5)],[e.einschlag+600,l(.72,.95,.62,s,null,0,.5)],[e.ende,l(.95,.85,.8,s,null,0,.35)]]}}function Jx(i,e){let t=ar(i),{S:n,T:s,V:r,d:a,quer:o}=i,l=1.35+.08*i.weite,c=new U,h=[],d=p=>p<=e.anlauf?0:p<e.zeitlupe?.6*Se(p,e.anlauf,e.zeitlupe)**1.1:p<e.sturz?.6+.13*Se(p,e.zeitlupe,e.sturz):.73+.27*Se(p,e.sturz,e.einschlag)**1.5,u=a.clone().multiplyScalar(.92).setY(-.4).normalize(),f=kf(u,o),m=new U(.3625,.9,-.25).normalize(),v=f.clone().multiply(new At().setFromUnitVectors(m,zn));return{schritt(p){if(p<e.anlauf){let T=Ye(p/e.anlauf);t.stelle(n,.05*T,{kipp:-.42*T,blick:T})}else if(p<e.einschlag){let T=d(p);t.stelle(c.lerpVectors(n,s,T),l*4*T*(1-T),{kipp:kn(-.48,.42,Ye(T)),sy:1+.06*Math.sin(Math.PI*T)})}else{let T=Se(p,e.jubel,e.jubel+620);t.stelle(s,.1*Math.sin(Math.PI*T),{sy:uc((p-e.einschlag)/360,.24),kipp:.42*(1-Bn(Se(p,e.einschlag,e.einschlag+260)))-.38*Math.sin(Math.PI*T),blick:1-Ye(Se(p,e.jubel+380,e.ende-100))})}let g=Ye(Se(p,e.zeitlupe-180,e.sturz))*(1-Ye(Se(p,e.einschlag+220,e.jubel+200)));if(g>0){let T=.46*Math.sin(Math.PI*Se(p,e.sturz,e.einschlag+220)),w=i.figur.position.clone().addScaledVector(zn,.62).addScaledVector(a,.3+T).addScaledVector(o,-.14);t.fuehre(w,v,1.25,g)}else t.waffeRuht();if(p>e.sturz-120&&p<e.einschlag+60){let T=i.figur.position.clone().addScaledVector(zn,.62).addScaledVector(a,.3).addScaledVector(u,.75);h.unshift(T),h.length=Math.min(h.length,14)}else h.length&&(h.length-=1);if(i.fx.baender[0].setze(h,i.kamera,i.farbe,T=>.13*(1-T),T=>2.4*(1-T)),p<e.einschlag)return t.bange(p,e.zeitlupe,e.einschlag,.2);let x=Se(p,e.einschlag,e.einschlag+e.flug);return i.opfer.position.set(r.x+a.x*3.5*Bn(x)+o.x*i.seitlich*x,.35+2.6*x*(1.12-x),r.z+a.z*3.5*Bn(x)+o.z*i.seitlich*x),rr.setFromAxisAngle(o,Math.PI*3.2*x),wa.setFromAxisAngle(zn,Math.PI*1.3*x*Math.sign(i.seitlich||1)),i.opfer.quaternion.copy(wa).multiply(rr),i.opfer.scale.setScalar(1),x},treffer(){i.fx.werfeStaub(i.effekt,s,{weit:1.4,dauer:900}),i.fx.schickeWelle(i.effekt,s,i.seite.glut,{gross:6,dauer:700}),i.funken(r.clone().setY(.6),[16777215,15909198,i.seite.glut],34,3,750)},absprung:()=>i.fx.werfeStaub(i.effekt,n,{weit:1,dauer:700}),zerlegt:()=>t.zerspringe(i.opfer.position.clone(),{richtung:a,kraft:1.9}),landung:e.einschlag,bilder:p=>[[0,p(-.35,1,.58,n,s,.4,.55)],[e.anlauf,p(-.12,1.1,.4,n,s,.25,.85)],[e.zeitlupe,p(.15,1.16,.36,n,s,.62,1.45)],[e.sturz,p(.62,1.16,.33,n,s,.85,1.05)],[e.einschlag,p(.72,1.08,.4,s,null,0,.55)],[e.einschlag+e.flug,p(.95,.98,.6,s,i.flugZiel,.3,.7)],[e.ende,p(1.05,.85,.8,s,null,0,.35)]]}}function Qx(i,e){let t=ar(i),{S:n,T:s,V:r,d:a,quer:o}=i,{waffe:l}=i.figur.userData,c=l.userData.spitze,h=new U,d=new Te(1,1,1),u=e.einschlag+560,f=e.jubel-120,m=new U,v=new At;return{schritt(p){let g=Ye(Se(p,u,f)),x=.26*Ye(Se(p,60,e.anlauf))*(1-Ye(Se(p,f,e.jubel+160))),T=Se(p,e.jubel+160,e.ende-80);t.stelle(h.lerpVectors(n,s,g),x*(1+.08*Math.sin(p*.006))+.2*Math.sin(Math.PI*T),{kipp:.42*Math.sin(Math.PI*Se(p,u,f)),blick:Ye(Se(p,0,e.anlauf))*(1-Ye(T)),sy:1+.05*x});let w=Ye(Se(p,90,e.anlauf))*(1-Ye(Se(p,f-60,e.jubel+260))),y=Gi*Ye(Se(p,120,e.zeitlupe)),S=.62*Ye(Se(p,e.zeitlupe,e.sturz))*(1-Ye(Se(p,u-120,u+150)));v.setFromAxisAngle(o,S).multiply(wa.setFromAxisAngle(a,y));let _=i.figur.position.clone().addScaledVector(a,.42).addScaledVector(zn,.86);t.fuehre(_,v,1.12,w),l.updateWorldMatrix(!0,!1),m.copy(c).applyMatrix4(l.matrixWorld);let b=Se(p,e.einschlag-60,e.einschlag+40)*(1-Se(p,e.einschlag+470,e.einschlag+640)),P=i.opfer.position.clone().addScaledVector(zn,.55);if(b>0){let I=[];for(let L=0;L<=14;L++){let X=L/14,Z=.045*Math.sin(X*19-p*.05)*Math.sin(Math.PI*X);I.push(new U().lerpVectors(m,P,X).addScaledVector(o,Z).addScaledVector(zn,Z*.7))}let W=.85+.15*Math.sin(p*.13);i.fx.baender[0].setze(I,i.kamera,i.farbe,()=>.2*b*W,()=>1.6*b),i.fx.baender[1].setze(I,i.kamera,d,()=>.062*b*W,()=>2.6*b)}else{i.fx.baender[0].aus();let I=Se(p,u,f);if(I>0&&I<1){let W=[];for(let L=0;L<16;L++)W.push(new U().lerpVectors(n,s,Ye(Se(p-L*16,u,f))).setY(.75));i.fx.baender[1].setze(W,i.kamera,i.farbe,L=>.34*(1-L),L=>1*(1-L))}else i.fx.baender[1].aus()}let C=Se(p,e.einschlag-40,e.einschlag+160)*(1-Se(p,e.einschlag+700,e.einschlag+1150));if(i.fx.setzeSaeule(r,i.seite.glut,C,p),i.licht(p<e.einschlag?m:P,p<e.einschlag?5*Se(p,e.anlauf,e.einschlag)**2:0),p<e.einschlag)return t.bange(p,e.zeitlupe,e.einschlag,-.1);let D=Se(p,e.einschlag,e.einschlag+e.flug);return i.opfer.position.set(r.x,1.05*Ye(D),r.z),i.opfer.quaternion.setFromAxisAngle(zn,5.5*D*D),i.opfer.scale.set(1-.45*D,1+.42*D,1-.45*D),i.opfer.userData.blitz.value=Math.min(1,1.25*D),D},treffer(){i.fx.schickeWelle(i.effekt,r,i.seite.glut,{gross:5,dauer:900}),i.funken(r.clone().setY(.2),[16777215,i.seite.glut],30,1.8,900,-1.6)},zerlegt:()=>{i.funken(i.opfer.position.clone(),[16777215,i.oseite.glut,i.oseite.fell],60,1.5,1300,-2.4)},beben:.05,landung:e.jubel,bilder:p=>[[0,p(-.3,.98,.52,n,r,.2,.65)],[e.anlauf,p(-.05,1.14,.34,n,r,.06,.95)],[e.sturz,p(.2,1.16,.36,n,r,.12,.98)],[e.einschlag+200,p(.45,1.1,.4+.03*i.weite,n,r,.72,.9)],[u+150,p(.7,1.02,.48,r,null,0,.95)],[e.jubel,p(.9,.98,.52,s,null,0,.6)],[e.ende,p(1.05,.85,.8,s,null,0,.35)]]}}function ey(i,e){let t=ar(i),{S:n,T:s,V:r,quer:a}=i,o=new Te(16765562),l=v=>v<=e.anlauf?0:v<e.zeitlupe?.56*Ye(Se(v,e.anlauf,e.zeitlupe)):v<e.sturz?.56+.16*Se(v,e.zeitlupe,e.sturz):.72+.28*Bn(Se(v,e.sturz,e.einschlag+60)),c=Math.min(.75,.25+.12*i.weite),h=v=>{let p=l(v);return new U().lerpVectors(n,s,p).addScaledVector(a,c*Math.sin(Gi*p)*Math.sin(Math.PI*p)**.5)},d=v=>Gi*(1*Bn(Se(v,80,e.anlauf))+4*l(v)+2*Bn(Se(v,e.einschlag,e.jubel))),u=v=>{let p=Se(v,e.einschlag,e.einschlag+e.flug),g=5.2*Math.PI*p*(.6+.4*p)+i.vorn,x=.95*Math.sin(Math.PI*Math.min(1,p*.62+.05));return{f:p,a:g,p:new U(r.x+Math.cos(g)*x,2.7*p**1.25,r.z+Math.sin(g)*x)}},f=v=>{let p=h(v),g=v*.0135,x=new U(p.x+Math.cos(g)*.62,.85+.12*Math.sin(v*.01),p.z+Math.sin(g)*.62),T=v<e.einschlag?r:u(v).p,w=v<e.einschlag?.35+.9*Se(v,e.zeitlupe,e.einschlag):T.y+.5,y=new U(T.x+Math.cos(g*1.5)*.52,w,T.z+Math.sin(g*1.5)*.52);return x.lerp(y,Ye(Se(v,e.zeitlupe-120,e.sturz-60))*(1-Ye(Se(v,e.einschlag+e.flug*.8,e.jubel))))},m=new At;return{schritt(v){let p=h(v),g=Se(v,e.jubel,e.ende-150),x=.14*Ye(Se(v,0,e.anlauf))*(1-Ye(Se(v,e.einschlag+200,e.jubel)));t.stelle(p,x,{kipp:.16*Math.sin(Math.PI*Se(v,e.anlauf,e.einschlag))+.24*Math.sin(Math.PI*g),sy:1+.05*Math.sin(v*.02)*(v<e.jubel?1:0),dreht:d(v),blick:1-Ye(Se(v,e.jubel,e.ende-100))});let T=Ye(Se(v,40,e.anlauf))*(1-Ye(Se(v,e.jubel-60,e.jubel+320)));t.fuehre(f(v),m,1.35,T);let w=Math.min(1,T*1.4)*(v<e.jubel?1:0),y=[];for(let P=0;P<30;P++)y.push(f(Math.max(60,v-P*11)));i.fx.baender[0].setze(w>.02?y:null,i.kamera,i.farbe,P=>.15*(1-P),P=>3.6*w*(1-P));let S=Se(v,e.anlauf,e.anlauf+150)*(1-Se(v,e.einschlag+300,e.einschlag+700)),_=[];for(let P=0;P<30;P++){let C=Math.max(0,v-P*10),D=h(C),I=-d(C)*.9;_.push(new U(D.x+Math.cos(I)*.46,.3+.018*P,D.z+Math.sin(I)*.46))}if(i.fx.baender[1].setze(S>.02?_:null,i.kamera,o,P=>.11*(1-P),P=>2.8*S*(1-P)),v<e.einschlag)return t.bange(v,e.zeitlupe,e.einschlag,-.16);let b=u(v);return i.opfer.position.copy(b.p),rr.setFromAxisAngle(zn,-b.a*1.6),wa.setFromAxisAngle(a,1*b.f),i.opfer.quaternion.copy(wa).multiply(rr),i.opfer.scale.setScalar(1-.25*b.f),b.f},treffer(){i.fx.schickeWelle(i.effekt,r,i.seite.glut,{gross:6,dauer:800}),i.fx.werfeStaub(i.effekt,r,{weit:1.2,dauer:1e3,farbe:i.seite.glut,kraft:.35}),i.funken(r.clone().setY(.5),[16777215,15909198,i.seite.glut],40,2.8,900)},zerlegt:()=>{let v=i.opfer.position.clone();t.zerspringe(v,{hoch:.4,kraft:2.4}),i.feuerwerk(v,[i.oseite.fell,i.seite.glut,15909198,16777215])},beben:.07,landung:e.einschlag,bilder:v=>[[0,v(-.35,.96,.55,n,r,.2,.6)],[e.anlauf,v(-.1,1.08,.4,n,r,.15,.75)],[e.zeitlupe,v(.3,1.14,.38+.012*i.weite,n,r,.68,.75)],[e.sturz,v(.65,1.14,.36,n,r,.86,.75)],[e.einschlag+350,v(1,1.12,.46,r,null,0,1.1)],[e.einschlag+e.flug,v(1.35,1.04,.56,r,null,0,1.35)],[e.ende,v(1.5,.85,.8,s,null,0,.35)]]}}function ty(i,e){let t=ar(i),{S:n,T:s,V:r,d:a,quer:o}=i,l=1.75,c=new U,h=new Te(16767370),d=e.einschlag+430,u=e.jubel-60,f=g=>g<e.zeitlupe?kn(Math.PI,-.55,Ye(Se(g,120,e.zeitlupe))):g<e.sturz?-.55-.28*Ye(Se(g,e.zeitlupe,e.sturz)):g<e.einschlag+70?kn(-.83,2.02,Se(g,e.sturz,e.einschlag+70)**1.7):kn(2.02,Math.PI,Ye(Se(g,e.einschlag+330,e.jubel-40))),m=g=>new U().addScaledVector(a,Math.sin(g)).addScaledVector(zn,Math.cos(g)),v=g=>{let x=Se(g,e.sturz,e.einschlag+40);return n.clone().addScaledVector(zn,kn(1.75,1.02,x)).addScaledVector(a,kn(-.05,.42,x))},p=null;return{schritt(g){let x=Se(g,d,u),T=Se(g,e.jubel,e.ende-120),w=Ye(Se(g,80,e.zeitlupe))-1.35*Se(g,e.sturz,e.einschlag)+.35*Se(g,e.einschlag,e.einschlag+300);t.stelle(c.lerpVectors(n,s,Ye(x)),.5*4*x*(1-x)+.16*Math.sin(Math.PI*T),{kipp:-.2*w+.18*Math.sin(Math.PI*x),sy:x>=1?uc((g-u)/320,.18):1+.06*Math.max(0,w),blick:Ye(Se(g,0,e.anlauf*.7))*(1-Ye(T))});let y=Ye(Se(g,60,e.anlauf))*(1-Ye(Se(g,u-260,e.jubel+120))),S=f(g),_=m(S),b=v(g),P=kn(1,l,Ye(Se(g,120,e.zeitlupe))*(1-Ye(Se(g,e.einschlag+330,u)))),C=b.clone().addScaledVector(_,.31*P);x>0&&C.add(c.clone().sub(n)),t.fuehre(C,kf(_,o,!0),P,y);let D=Se(g,e.sturz,e.sturz+40)*(1-Se(g,e.einschlag+90,e.einschlag+330));if(D>0){let L=[],X=[],Z=Math.min(g,e.einschlag+70);for(let $=0;$<22;$++){let le=Math.max(e.sturz,Z-$*8),V=m(f(le)),K=v(le);L.push(K.clone().addScaledVector(V,.92*P)),X.push(K.clone().addScaledVector(V,.68*P))}i.fx.baender[0].setze(L,i.kamera,h,$=>.2*(1-$*.7),$=>2.6*D*(1-$)),i.fx.baender[1].setze(X,i.kamera,i.farbe,$=>.26*(1-$*.7),$=>1.5*D*(1-$))}else i.fx.baender[0].aus(),i.fx.baender[1].aus();if(g<e.einschlag)return t.bange(g,e.anlauf,e.einschlag,-.1);let I=Se(g,e.einschlag,e.einschlag+e.flug);p??=i.schneide(o,r);let W=Yx(Se(g,e.einschlag+60,e.einschlag+e.flug));for(let[L,X]of[[0,1],[1,-1]]){let Z=p[L];Z.position.set(r.x+o.x*X*(.02+.62*W),.28*Math.sin(Math.PI*W),r.z+o.z*X*(.02+.62*W)),Z.quaternion.setFromAxisAngle(a,-X*1.15*W),Z.userData.blitz.value=.9*Se(I,.62,1),Z.scale.setScalar(1-.35*Se(I,.75,1))}return I},treffer(){i.fx.reisseAuf(i.effekt,r,16761946,{gross:3.1,dauer:1500}),i.fx.schickeWelle(i.effekt,r,i.seite.glut,{gross:8,dauer:850}),i.fx.werfeStaub(i.effekt,r,{weit:1.3,dauer:900}),i.funken(r.clone().setY(.4),[15909198,16777215,15909198,i.seite.glut],50,3.4,950)},zerlegt:()=>{t.zerspringe(r.clone().addScaledVector(o,.45),{kraft:1.7}),i.funken(r.clone().addScaledVector(o,-.45),[i.oseite.fell,i.oseite.glut,16777215],24,2,800)},beben:.12,landung:u,ende:()=>{p?.forEach(g=>g.removeFromParent())},bilder:g=>[[0,g(-.35,.98,.56,n,r,.4,.75)],[e.anlauf,g(-.15,1.12,.44,n,r,.25,1.15)],[e.zeitlupe,g(.1,1.2,.46,n,r,.35,1.35)],[e.sturz,g(.35,1.2,.42,n,r,.5,1.2)],[e.einschlag,g(.5,1.1,.38,n,r,.8,.7)],[e.einschlag+e.flug,g(.85,1.04,.44,r,s,.3,.6)],[e.ende,g(1,.85,.8,s,null,0,.4)]]}}var ny={p:jx,r:Kx,n:Jx,b:Qx,q:ey,k:ty};function Bf(i){let e=i.figur.userData.typ;return ny[e](i,hc[e])}var zf={p:"Bauer",r:"Turm",n:"Springer",b:"Laeufer",q:"Dame",k:"Koenig"},iy=30,Vf=280,sy=150,Gf=.16,ry=-58*Math.PI/180,jn=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,Hi={w:{fell:7824629,fellGlanz:12167935,stoff:4141e3,stoffGlanz:9405695,glut:10124287},b:{fell:11115172,fellGlanz:15129055,stoff:16747054,stoffGlanz:16761994,glut:16751173}},ay=["Inlay","Neon"],oy=[[0,16751173],[.32,14830550],[.62,7824629],[1,3116287]],_i={glut:.35,neon:.42,schein:.22},eu={an:{glut:3.8,neon:3.4},aus:{glut:2.4,neon:1.25}},ly=.85,Ea={staerke:.6,radius:.5,schwelle:2.2},Ta=[{dpr:2,spiegel:1024,schatten:2048,unschaerfe:!0},{dpr:1.6,spiegel:768,schatten:2048,unschaerfe:!0},{dpr:1.3,spiegel:512,schatten:1024,unschaerfe:!1},{dpr:1,spiegel:512,schatten:1024,unschaerfe:!1}],cy=24,Hf=40;function vi(i){return{x:i.charCodeAt(0)-97-3.5,z:3.5-(Number(i[1])-1)}}function hy(i,e){let t=Math.floor(i+4),n=Math.floor(4-e);return t<0||t>7||n<0||n>7?null:"abcdefgh"[t]+(n+1)}var or=i=>i-2*Math.PI*Math.round(i/(2*Math.PI)),wn=i=>i<.5?2*i*i:1-(-2*i+2)**2/2,uy=(i,e,t,n,s)=>.5*(2*e+(t-i)*s+(2*i-5*e+4*t-n)*s*s+(3*e-i-3*t+n)*s*s*s);function dc(i,e){let t=0;for(;t<i.length-2&&e>i[t+1][0];)t++;let[n,s]=i[t],[r,a]=i[t+1],o=i[Math.max(0,t-1)][1],l=i[Math.min(i.length-1,t+2)][1],c=Math.min(1,Math.max(0,(e-n)/(r-n))),h={};for(let d of Object.keys(s))h[d]=uy(o[d],s[d],a[d],l[d],c);return h}var Wf=i=>1+2.7*(Math.min(1,i)-1)**3+1.7*(Math.min(1,i)-1)**2,dy=i=>i<.55?(i/.55)**2:i<.82?1-.18*Math.sin((i-.55)/.27*Math.PI):1-.06*Math.sin((i-.82)/.18*Math.PI);function fy(){let t=document.createElement("canvas");t.width=2048,t.height=1024;let n=t.getContext("2d"),s=n.createLinearGradient(0,0,0,1024);for(let[c,h]of[[0,"#04030a"],[.38,"#110f28"],[.5,"#1f1a46"],[.58,"#120f27"],[1,"#05040b"]])s.addColorStop(c,h);n.fillStyle=s,n.fillRect(0,0,2048,1024);let r=11,a=()=>(r=r*16807%2147483647)/2147483647;n.globalCompositeOperation="lighter";let o=["119,100,245","226,75,214","66,200,238","255,154,69","47,140,255"];for(let c=0;c<30;c++){let h=a()*2048,d=1024*(.3+a()*.34),u=80+a()*280,f=.05+a()*.11;for(let m of[h-2048,h,h+2048]){if(m+u<0||m-u>2048)continue;let v=n.createRadialGradient(m,d,0,m,d,u);v.addColorStop(0,`rgba(${o[c%o.length]},${f})`),v.addColorStop(1,`rgba(${o[c%o.length]},0)`),n.fillStyle=v,n.fillRect(m-u,d-u,u*2,u*2)}}for(let c=0;c<1100;c++){let h=a()<.05;n.fillStyle=`rgba(255,255,255,${.25+a()*.75})`,n.fillRect(a()*2048,a()**1.5*1024*.62,h?2:1,h?2:1)}let l=new di(t);return l.colorSpace=Ot,l}var py={name:"Brettspiegel",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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
    }`},my=`
float h31(vec3 p) { p = fract(p * 0.3183099 + vec3(0.71, 0.113, 0.419)); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float rausch(vec3 x) {
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1, 0, 0)), f.x), mix(h31(i + vec3(0, 1, 0)), h31(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(h31(i + vec3(0, 0, 1)), h31(i + vec3(1, 0, 1)), f.x), mix(h31(i + vec3(0, 1, 1)), h31(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { float s = 0.0; float a = 0.5; for (int i = 0; i < 5; i++) { s += a * rausch(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; } return s; }`;function gy(i,e){i.customProgramCacheKey=()=>`marmor-${e}`,i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWelt;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWelt = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWelt;
float aderWert = 0.0;
${my}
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
roughnessFactor *= mix(1.0, 1.6, aderWert);`)}}function _y(i){if(i==="FeldHell"||i==="FeldDunkel"){let e=i==="FeldHell",t=new Ws({name:i,color:e?9604276:2038325,roughness:.34,specularIntensity:.22,envMapIntensity:.55});return gy(t,e),t}return i==="Rahmen"?new Ws({name:i,color:921109,roughness:.45,specularIntensity:.4,clearcoat:.45,clearcoatRoughness:.18,envMapIntensity:.6}):i==="Gold"?new dn({name:i,color:15909198,roughness:.42,metalness:1}):i==="Schrift"?new dn({name:i,color:16775147,roughness:.5,emissive:16775147,emissiveIntensity:.6}):new Dt({name:i,color:8019199})}function vy(i){let e=i.geometry.attributes.position,t=[4376814,7824629,14830550,16751173].map(l=>new Te(l)),n=new Float32Array(e.count*3),s=new Te,r=1/0,a=-1/0,o=l=>e.getX(l)*Math.sign(e.getZ(l));for(let l=0;l<e.count;l++)r=Math.min(r,o(l)),a=Math.max(a,o(l));for(let l=0;l<e.count;l++){let c=(o(l)-r)/(a-r)*(t.length-1),h=Math.min(t.length-2,Math.floor(c));s.copy(t[h]).lerp(t[h+1],c-h).toArray(n,l*3)}i.geometry.setAttribute("color",new St(n,3)),i.material=new Dt({name:"Marke",vertexColors:!0}),i.receiveShadow=!1}var xy={name:"Filmlook",uniforms:{tDiffuse:{value:null},kino:{value:0},zeit:{value:0},offset:{value:.95},darkness:{value:1.15}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
    }`};function Aa(i,e,t=.5,n=.5){let s=document.createElement("canvas");s.width=s.height=i;let r=s.getContext("2d"),a=r.createRadialGradient(i/2,i*t,0,i/2,i*t,i*n);for(let[l,c]of e)a.addColorStop(l,c);r.fillStyle=a,r.fillRect(0,0,i,i);let o=new di(s);return o.colorSpace=Ot,o}var tu=class{rig=new ec;rand={oben:56,unten:56};#e;#n;#t=new Li;#s=new zt(iy,1,.5,300);#r={};#y=[];#i=new Map;#l=new Jt;#D=new Jt;#ue={feld:[],punkt:[],ring:[]};#b=[];#m=[];#v=[];#u=new Map;#V=null;#A=!1;#c=null;#G=null;#N=!0;#M=null;#C=null;#U=null;#d=null;#H=!0;#R=!1;#h=null;#S=null;#Q=!1;#x=0;#W=[];#X=1;#P=null;beiGuete=null;#w=null;#F=[];#ee=null;#te=null;#q=eu.aus;#$=null;#O=null;#E=null;#g=!1;#Y=!0;#ne=!1;#Z=0;#I=0;#f=1;#p=1;#k=1;#j=new Kr;#de=new Kt(new U(0,1,0),0);#fe=new U;#ie;#_;constructor(e){this.#e=e;let t=new Gl({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.setClearColor(0,0),t.toneMapping=ls,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=as,this.#n=t;let n=new Qs(t);this.#t.environment=n.fromScene(new Xl,.04).texture,this.#t.environmentIntensity=.5,n.dispose(),this.#t.background=Aa(256,[[0,"#2c2950"],[.5,"#191827"],[1,"#0c0c12"]],.46,.74);let s=new Qe(new Wr(140,48,24),new Dt({map:fy(),side:Gt,depthWrite:!1,toneMapped:!1}));s.renderOrder=-1,this.#G=s,this.#t.add(s);let r=new pi(10466559,1.7);r.position.set(-2,4.5,10);let a=new pi(16757895,1.5);a.position.set(2,4.5,-10),this.#t.add(r,a,new $r(9275135,1709606,.35));let o=new pi(16774890,2.9);o.position.set(-6,11,1.5);let l=new pi(12568831,.55);l.position.set(7,6,-2),this.#t.add(l),o.castShadow=!0,o.shadow.mapSize.set(2048,2048),Object.assign(o.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:2,far:30}),o.shadow.bias=-5e-4,o.shadow.normalBias=.03,o.shadow.radius=3,this.#P=o,this.#t.add(o,this.#l,this.#D);let c=document.createElement("canvas");c.width=128,c.height=4;let h=c.getContext("2d"),d=h.createLinearGradient(0,0,128,0);for(let[f,m]of[[0,0],[.42,.25],[.5,1],[.58,.25],[1,0]])d.addColorStop(f,`rgba(255,255,255,${m})`);h.fillStyle=d,h.fillRect(0,0,128,4),this.#d=new Qe(new yn(2.4,16).rotateX(-Math.PI/2).rotateY(.6),new Dt({map:new di(c),transparent:!0,opacity:0,color:15328511,blending:Sn,depthWrite:!1,toneMapped:!1})),this.#d.visible=!1,this.#d.raycast=()=>{},this.#t.add(this.#d),this.#h=new Qe(new Fi(.36,.5,64).rotateX(-Math.PI/2),new Dt({color:16777215,transparent:!0,opacity:0,blending:Sn,depthWrite:!1,toneMapped:!1})),this.#h.visible=!1,this.#h.raycast=()=>{},oc(this.#h.material),this.#S=new ss(16777215,0,7,1.6),this.#t.add(this.#h,this.#S),this.#w=new cc(this.#t),t.localClippingEnabled=!0;let u=new Qe(new yn(13,13).rotateX(-Math.PI/2),new Dt({map:Aa(128,[[0,"rgba(126,104,255,0.6)"],[.6,"rgba(126,104,255,0.34)"],[.8,"rgba(110,90,240,0.1)"],[1,"rgba(110,90,240,0)"]]),transparent:!0,depthWrite:!1,blending:Sn}));u.position.y=-.36,u.material.opacity=_i.schein,this.#$=u,this.#t.add(u)}async lade(e,t){let n=await Uf(e,{ersatz:t,anisotropie:Math.min(4,this.#n.capabilities.getMaxAnisotropy())}),s=new Jt;for(let{geometrie:o,material:l}of n.get("Brett").teile){let c=new Qe(o,_y(l));c.name=l,c.receiveShadow=!0,ay.includes(l)&&this.#pe(c),l==="Marke"&&vy(c),s.add(c)}this.#c=new Sa(new yn(8,8),{textureWidth:1024,textureHeight:1024,clipBias:.002,multisample:0,shader:py}),this.#c.rotateX(-Math.PI/2),this.#c.position.y=.0015,Object.assign(this.#c.material,{transparent:!0,depthWrite:!1});let r=this.#c.onBeforeRender;this.#c.onBeforeRender=(...o)=>{let l=this.#t.background,c=this.#n.autoClear;this.#t.background=null,this.#G.visible=!1,this.#n.autoClear=!0;try{r.apply(this.#c,o)}finally{this.#n.autoClear=c,this.#t.background=l,this.#G.visible=!0}},this.#c.visible=this.#N,this.#t.add(this.#c),this.#t.add(s);for(let[o,l]of Object.entries(zf)){let c=n.get(l);if(!c)throw new Error(`Figur ${l} fehlt in der Modelldatei`);let h={koerper:c.teile[0].geometrie,waffe:null,bilder:c.bilder};if(c.waffe){let d=new xn().setFromBufferAttribute(c.waffe.geometrie.attributes.position).getCenter(new U);h.waffe={geometrie:c.waffe.geometrie,mitte:d,spitze:c.waffe.spitze?new U(...c.waffe.spitze).sub(d):new U}}this.#r[o]=h}this.#ye(),this.#B(this.#g);let a=new Qe(this.#r.p.koerper,sc(this.#r.p.bilder,Hi.w,new Kt(new U(0,1,0),0)));a.raycast=()=>{},this.#w.nimmAuf(a)}#pe(e){let t=e.geometry.attributes.position,n=new Float32Array(t.count*3),s=oy.map(([a,o])=>[a,new Te(o)]),r=new Te;for(let a=0;a<t.count;a++){let o=Math.min(1,Math.max(0,(t.getZ(a)+4.4)/8.8)),l=1;for(;l<s.length-1&&o>s[l][0];)l++;let[c,h]=s[l-1],[d,u]=s[l];r.copy(h).lerp(u,(o-c)/(d-c)),r.multiplyScalar(1/Math.max(r.r,r.g,r.b)),n.set([r.r,r.g,r.b],a*3)}e.geometry.setAttribute("color",new St(n,3)),e.material=new Dt({vertexColors:!0,name:e.material.name}),e.receiveShadow=!1,this.#y.push(e.material)}set glanz(e){if(this.#g=!!e&&this.#Y,this.#g&&!this.#E)try{let t=this.#n.extensions;if(!t.has("EXT_color_buffer_float")&&!t.has("EXT_color_buffer_half_float"))throw new Error("keine HDR-Zwischenbilder");let n=new Mt(1,1,{type:Ct,samples:4}),s=new $l(this.#n,n);s.addPass(new Yl(this.#t,this.#s));let r=new sr(new De(1,1),Ea.staerke,Ea.radius,Ea.schwelle),a=r.materialHighPassFilter,o=a.fragmentShader.replace("vec4 texel = texture2D( tDiffuse, vUv );",`vec4 texel = texture2D( tDiffuse, vUv );
			bool gueltig = texel.r >= 0.0 && texel.g >= 0.0 && texel.b >= 0.0 && texel.r < 64.0 && texel.g < 64.0 && texel.b < 64.0;
			texel = gueltig ? vec4( texel.rgb, 1.0 ) : vec4( 0.0 );`).replace("luminance( texel.xyz )","max( texel.x, max( texel.y, texel.z ) )");if(o===a.fragmentShader)throw new Error("Helligkeitsfilter von three.js hat sich ge\xE4ndert");a.fragmentShader=o,a.needsUpdate=!0,s.addPass(r),this.#U=r,this.#M=new jl(this.#t,this.#s,{focus:10,aperture:.0016,maxblur:.008}),this.#M.enabled=!1,s.addPass(this.#M),this.#C=new ir(xy),s.addPass(this.#C),s.addPass(new Zl),s.setPixelRatio(this.#k),s.setSize(this.#f,this.#p),this.#E=s}catch(t){console.warn("Leuchteffekt nicht verf\xFCgbar:",t),this.#Y=!1,this.#g=!1}this.#B(this.#g),this.anfordern()}get glanz(){return this.#g}set spiegel(e){this.#N=!!e,this.#c&&(this.#c.visible=this.#N),this.anfordern()}get spiegel(){return this.#N}set guete(e){let t=Math.min(Ta.length-1,Math.max(0,Math.round(e)||0));if(t===this.#x)return;this.#x=t;let n=Ta[t];this.#c?.getRenderTarget().setSize(n.spiegel,n.spiegel),this.#P.shadow.mapSize.x!==n.schatten&&(this.#P.shadow.mapSize.set(n.schatten,n.schatten),this.#P.shadow.map?.dispose(),this.#P.shadow.map=null),this.#f>1&&this.groesse(this.#f,this.#p,this.#X)}get guete(){return this.#x}#me(e){if(window.__ohneIntro!==void 0||this.#x>=Ta.length-1||(this.#W.push(e),this.#W.length<Hf))return;this.#W.splice(0).sort((n,s)=>n-s)[Hf>>1]>cy&&(this.guete=this.#x+1,this.beiGuete?.(this.#x))}#B(e){this.#q=e?eu.an:eu.aus,this.#K("brett",this.#u.get("brett")??0);for(let[t,n]of this.#u)this.#K(t,n)}#K(e,t){if(e==="brett"){for(let n of this.#y)n.color.setScalar(_i.neon+(this.#q.neon-_i.neon)*t);this.#$&&(this.#$.material.opacity=_i.schein+(1-_i.schein)*t)}else e.userData?.glut&&(e.userData.glut.emissiveIntensity=_i.glut+(this.#q.glut-_i.glut)*t)}#a(e,t,n){e&&(this.#v.push({ziel:e,start:performance.now(),dauer:t,form:n}),this.anfordern())}#ge(e,t){let n=new Map,s=this.#V&&this.#i.get(this.#V);s&&n.set(s,ly);for(let a of[...this.#v]){let o=Math.min(1,(t-a.start)/a.dauer);n.set(a.ziel,Math.max(n.get(a.ziel)??0,Math.min(1,Math.max(0,a.form(o))))),o>=1&&this.#v.splice(this.#v.indexOf(a),1)}let r=this.#v.length>0;for(let a of new Set([...this.#u.keys(),...n.keys()])){let o=n.get(a)??0,l=this.#u.get(a)??0,c=l+(o-l)*(1-Math.exp(-e*(o>l?16:4.5)));Math.abs(c-o)<.01&&(c=o),c!==l&&this.#K(a,c),c<=0?this.#u.delete(a):this.#u.set(a,c),c!==o&&(r=!0)}return r}leuchtwerte(){return{brett:this.#u.get("brett")??0,figuren:[...this.#u.keys()].filter(e=>e!=="brett").map(e=>e.userData.feld),neon:this.#y[0]?.color.r??null,glut:[...this.#i.values()].map(e=>e.userData.glut.emissiveIntensity).reduce((e,t)=>Math.max(e,t),0)}}ordnung(){let e=[],t=new U(1,1,1);for(let[s,r]of this.#i){let a=vi(s),{koerper:o,waffe:l,dreh:c,schatten:h,blitz:d}=r.userData;r.visible&&h.visible&&d.value===0&&Math.hypot(r.position.x-a.x,r.position.y,r.position.z-a.z)<.001&&r.scale.distanceTo(t)<.001&&Math.abs(r.quaternion.w)>1-1e-6&&Math.abs(or(o.rotation.y-c))<.001&&(!l||l.position.distanceTo(l.userData.mitte)<.001&&Math.abs(l.quaternion.w)>1-1e-6&&l.scale.distanceTo(t)<.001)||e.push(s)}let n=[...this.#w.gruppe.children,this.#h].filter(s=>s.visible).length;return{schief:e,effekte:n,objekte:this.#t.children.length,kino:this.rig.kino!==null}}#se(e,t){let n=this.#r[e],s=sc(n.bilder,Hi[t]),r=this.#re(e,s),a=r.userData.waffe,{glut:o,blitz:l}=s.userData;o.emissiveIntensity=_i.glut;let c=t==="b"?Math.PI:0;r.rotation.y=c;let h=new Jt;h.add(r),this.#ee??=new yn(1,1).rotateX(-Math.PI/2),this.#te??=new Dt({map:Aa(64,[[0,"rgba(0,0,0,0.62)"],[.55,"rgba(0,0,0,0.3)"],[1,"rgba(0,0,0,0)"]]),transparent:!0,depthWrite:!1,toneMapped:!1});let d=new Qe(this.#ee,this.#te);return d.scale.setScalar(e==="p"?.78:1.02),d.position.y=.003,d.raycast=()=>{},h.add(d),h.userData={typ:e,farbe:t,feld:null,koerper:r,waffe:a,dreh:c,glut:o,blitz:l,schatten:d},h}#re(e,t){let n=this.#r[e],s=new Jt,r=a=>Object.assign(new Qe(a,t),{castShadow:!0,receiveShadow:!0});if(s.add(r(n.koerper)),s.userData.waffe=null,n.waffe){let a=new Jt;a.position.copy(n.waffe.mitte),a.userData={mitte:n.waffe.mitte,spitze:n.waffe.spitze};let o=r(n.waffe.geometrie);o.position.copy(n.waffe.mitte).negate(),a.add(o),s.add(a),s.userData.waffe=a}return s}#_e(e,t,n){return e.visible=!1,[1,-1].map(s=>{let r=new Kt(t.clone().multiplyScalar(s),0),a=r.clone(),o=sc(this.#r[e.userData.typ].bilder,Hi[e.userData.farbe],a);o.userData.glut.emissiveIntensity=_i.glut;let l=this.#re(e.userData.typ,o);l.rotation.y=e.userData.dreh;let c=new Jt;return c.add(l),c.position.set(n.x,0,n.z),c.userData={blitz:o.userData.blitz},l.traverse(h=>{h.isMesh&&(h.onBeforeRender=()=>a.copy(r).applyMatrix4(c.matrixWorld))}),this.#t.add(c),c})}#ve(e){let t=this.#se(e.typ,e.farbe);t.userData.feld=e.feld,this.#ae(t),this.#l.add(t),this.#i.set(e.feld,t)}#ae(e){let t=vi(e.userData.feld);e.position.set(t.x,0,t.z),e.scale.set(1,1,1),e.quaternion.identity(),e.userData.koerper.rotation.set(0,e.userData.dreh,0)}abgleichen(e){this.#le();for(let n of this.#m.filter(s=>s.figur||s.art==="kamera"))this.#z(n);this.rig.kino=null,this.#A=!1,this.#v=this.#v.filter(n=>n.ziel==="brett");let t=new Map(e.map(n=>[n.feld,n]));for(let[n,s]of this.#i){let r=t.get(n);!r||r.typ!==s.userData.typ||r.farbe!==s.userData.farbe?(this.#l.remove(s),this.#i.delete(n)):this.#ae(s)}for(let n of e)this.#i.has(n.feld)||this.#ve(n);for(let n of[...this.#l.children])this.#i.get(n.userData.feld)!==n&&this.#l.remove(n);this.anfordern()}stand(){return[...this.#i.entries()].map(([e,t])=>({feld:e,typ:t.userData.typ,farbe:t.userData.farbe}))}spieleZug(e){let t=this.#i.get(e.von);if(!t)return Promise.resolve();let n=e.geschlagen?this.#i.get(e.geschlagen.feld):null,s=e.rochade?this.#i.get(e.rochade.turmVon):null;for(let y of[t,n,s])y&&this.#J(y);if(n&&this.wirdHeld(e))return this.#xe(e,t,n);let r=t.position.clone(),a=vi(e.nach),o=a.x-r.x,l=a.z-r.z,c=Math.hypot(o,l),h=e.typ==="n",d=h?1:Math.min(4,Math.max(1,Math.round(c/1.7))),u=jn?h?.75:.14:h?.85:.24,f=h?Vf+130:Vf+55*c,m=jn?0:sy,v=new U(l,0,-o).normalize(),p=s?.position.clone(),g=s?vi(e.rochade.turmNach):null,x=!1,T=f+m,w=y=>y<.7?1:(1-y)/.3;if(this.#a(t,T+500,w),this.#a(s,T+500,w),n){let y=f*.75/(T+900);this.#a(n,f,S=>S>.45?1:0),this.#a("brett",T+900,S=>S>y?.75*Math.sin(Math.PI*Math.min(1,(S-y)/(1-y))):0)}return this.#oe(f+m,y=>{let S=y*(f+m),_=Math.min(1,S/f),b=wn(_),P=jn?Math.sin(Math.PI*_):_<1?Math.sin(Math.PI*(b*d%1)):0;if(t.position.set(r.x+o*b,r.y*(1-b)+u*P,r.z+l*b),!jn){let C=m?Math.min(1,Math.max(0,(S-f)/m)):1,D=_<1?1+.08*P-.14*(1-P)**4*Math.min(1,_/.12):1-.14*(1-C)**2*Math.cos(1.5*Math.PI*C),I=1/Math.sqrt(D);t.scale.set(I,D,I),t.quaternion.setFromAxisAngle(v,.2*Math.sin(Math.PI*_))}if(s&&s.position.set(p.x+(g.x-p.x)*b,.22*Math.sin(Math.PI*_),p.z+(g.z-p.z)*b),n){let C=Math.min(1,Math.max(0,(_-.68)/.32));if(n.scale.set(1+.45*C,Math.max(.02,1-C),1+.45*C),C>.35&&!x){x=!0;let D=Hi[n.userData.farbe];this.#L(n.position,[D.fell,D.glut,16777215],26,2.4)}}},()=>{n&&(this.#l.remove(n),this.#i.delete(e.geschlagen.feld)),this.#i.delete(e.von),t.userData.feld=e.nach,this.#i.set(e.nach,t),s&&(this.#i.delete(e.rochade.turmVon),s.userData.feld=e.rochade.turmNach,this.#i.set(e.rochade.turmNach,s))})}set held(e){this.#H=!!e}get held(){return this.#H}wirdHeld(e){return!!e?.geschlagen&&this.#H&&!jn&&this.#i.has(e.von)&&this.#i.has(e.geschlagen.feld)}heldPlan(e){let t=hc[e.typ];return{typ:e.typ,zeiten:{...t},dauer:t.ende}}get heldLaeuft(){return this.#R}heldUeberspringen(){this.#R&&this.#le()}#xe(e,t,n){let s=t.userData.typ,r=hc[s];this.#R=!0;let a=t.position.clone().setY(0),o=vi(e.nach),l=new U(o.x,0,o.z),c=n.position.clone().setY(0),h=a.distanceTo(l)||1,d=c.clone().sub(a).normalize(),u=new U(d.z,0,-d.x),{koerper:f,dreh:m}=t.userData,v=Hi[t.userData.farbe],p=Hi[n.userData.farbe],g=(Math.random()-.5)*.9,x=c.clone().addScaledVector(d,3.1).addScaledVector(u,g),T=r.einschlag/r.ende;this.#v=[];for(let V of[...this.#u.keys()])V!=="brett"&&this.#u.set(V,Math.min(.12,this.#u.get(V)));this.#a(t,r.ende,V=>.5*(V<T?Math.min(1,V/.12):V<.8?1:(1-V)/.2)),this.#a(n,r.einschlag+r.flug,V=>.12+.2*Math.abs(Math.sin(V*Math.PI*9))),this.#a("brett",r.ende,V=>V<T?.15:.9*Math.exp(-(V-T)*7)),this.#h.material.color.setHex(v.glut),this.#h.position.set(c.x,.02,c.z),this.#S.color.setHex(v.glut);let w=this.rig.gier+this.rig.schwenk,y=this.rig.kipp,S=y>=0?w:w+Math.PI,_=[1,-1].map(V=>{let K=u.clone().multiplyScalar(V).addScaledVector(d,-.3);return Math.atan2(K.x,K.z)}),b=Math.abs(or(_[0]-S))<=Math.abs(or(_[1]-S))?_[0]:_[1];b=S+or(b-S);let P=Math.sign(or(b-S))||1,C=(V,K,oe,Me,Ue,Q,de)=>{let we=Ue?Me.clone().lerp(Ue,Q):Me,Ae=b+V*P;return{gier:y>=0?Ae:Ae+Math.PI,kipp:y>=0?K:-K,abstand:oe,mitteX:we.x,mitteY:de,mitteZ:we.z}},D=0,I=Bf({figur:t,opfer:n,S:a,T:l,V:c,d,quer:u,weite:h,dreh:m,seite:v,oseite:p,seitlich:g,flugZiel:x,vorn:Math.atan2(-d.x,-d.z)-(s==="n"?ry:0),farbe:new Te(v.glut),fx:this.#w,kamera:this.#s,effekt:(V,K,oe)=>this.#o(V,K,{ende:oe}),funken:(...V)=>this.#L(...V),feuerwerk:(...V)=>this.#ce(...V),licht:(V,K)=>{this.#S.position.copy(V),D=K},schneide:(V,K)=>this.#_e(n,V,K)}),W=I.bilder(C).map(([V,K])=>[V/r.ende,K]),L=I.beben??.09,X=!1,Z=!1,$=!1,le=[...this.#i.values()].filter(V=>V!==t&&V!==n&&V.position.distanceTo(c)<2.3);return t.userData.schatten.visible=n.userData.schatten.visible=!1,this.#oe(r.ende,V=>{let K=V*r.ende;D=0;let oe=I.schritt(K)??0;if(K>=r.anlauf&&!X&&V<1&&(X=!0,I.absprung?.()),K>=r.einschlag&&!Z&&V<1){Z=!0,I.treffer();for(let de of le){let we=de.position.distanceTo(c),Ae=we*110,_e=de.position.y;this.#o(Ae+420,Oe=>{let gt=(Oe*(Ae+420)-Ae)/420;gt<=0||(de.position.y=_e+1.6*L*Math.sin(Math.PI*gt)*(1-we/2.6))},{figur:de,ende:()=>{de.position.y=_e}})}}oe>.97&&!$&&V<1&&($=!0,I.zerlegt(),I.ende?.()),oe>.97&&(n.visible=!1),t.userData.schatten.visible=K>=I.landung&&t.position.y<.2;let Me=(K-r.einschlag)/680;this.#h.visible=Me>0&&Me<1,this.#h.scale.setScalar(.4+5.2*wn(Math.min(1,Math.max(0,Me)))),this.#h.material.opacity=Me>0&&Me<1?.95*(1-Me)**1.5:0,K>=r.einschlag&&this.#S.position.set(c.x,.7,c.z),this.#S.intensity=V>=1?0:K<r.einschlag?D:14*Math.exp(-(K-r.einschlag)/140);let Ue=V<.1?wn(V/.1):V>.84?1-wn((V-.84)/.16):1,Q=dc(W,V);if(K>r.einschlag&&V<1){let de=L*Math.exp(-(K-r.einschlag)/190);Q.mitteX+=de*Math.sin(K*.11),Q.mitteY+=de*Math.sin(K*.17+1),Q.mitteZ+=de*Math.cos(K*.13)}this.rig.kino=V>=1?null:{...Q,anteil:Ue}},()=>{t.position.set(l.x,0,l.z),t.quaternion.identity(),t.scale.setScalar(1),t.userData.schatten.visible=!0,f.rotation.y=m;let{waffe:V}=t.userData;V&&(V.position.copy(V.userData.mitte),V.quaternion.identity(),V.scale.setScalar(1)),I.ende?.(),this.#w.ruhe(),this.#h.visible=!1,this.#S.intensity=0,this.rig.kino=null,this.#l.remove(n),this.#i.delete(e.geschlagen.feld),this.#i.delete(e.von),t.userData.feld=e.nach,this.#i.set(e.nach,t),this.#R=!1,this.anfordern()})}#oe(e,t,n){return new Promise(s=>{this.#b.push({start:performance.now(),dauer:e,schritt:t,ende:n,fertig:s}),this.anfordern()})}#le(){for(let e of this.#b.splice(0))e.schritt(1),e.ende?.(),e.fertig()}get beschaeftigt(){return this.#b.length>0}#o(e,t,{figur:n=null,art:s="",ende:r=null}={}){jn||(n&&this.#J(n),this.#m.push({start:performance.now(),dauer:e,schritt:t,ende:r,figur:n,art:s}),this.anfordern())}#z(e){let t=this.#m.indexOf(e);t<0||(this.#m.splice(t,1),e.ende?.())}#J(e,t=null){for(let n of this.#m.filter(s=>s.figur===e&&(!t||s.art===t)))this.#z(n)}wackle(e){let t=this.#i.get(e);if(!t||this.beschaeftigt)return;let n=t.userData.koerper;this.#o(480,s=>{t.position.y=Gf*Wf(s*1.8),n.rotation.z=.17*Math.sin(s*Math.PI*5)*(1-s),t.scale.setScalar(1+.07*Math.sin(Math.PI*Math.min(1,s*2.2)))},{figur:t,art:"wahl",ende:()=>{n.rotation.z=0,t.scale.setScalar(1)}})}zittere(e){let t=e&&this.#i.get(e);if(!t)return;this.#a(t,1200,s=>Math.abs(Math.sin(s*Math.PI*3))*(1-.4*s)),this.#a("brett",900,s=>.45*Math.sin(Math.PI*s));let n=vi(e).x;this.#o(560,s=>{t.position.x=n+.06*Math.sin(s*Math.PI*11)*(1-s)},{figur:t,ende:()=>{t.position.x=n}})}juble(e){let n=[...this.#i.values()],s=n.find(v=>v.userData.farbe===e&&v.userData.typ==="k"),r=s?s.position.clone():new U;for(let v of n)v.userData.farbe===e&&this.#a(v,6e3,p=>p<.82?.55+.45*Math.abs(Math.sin(p*Math.PI*7)):(1-p)/.18);if(this.#a("brett",6e3,v=>v<.18?v/.18:v<.82?.8+.2*Math.sin(v*Math.PI*10):.8*(1-v)/.18),jn)return 0;let a=(v,p)=>setTimeout(p,v);for(let v of n){let p=v.userData.koerper,g=v.userData.dreh;if(v===s){let{waffe:x}=v.userData,T=new U(0,x.userData.mitte.y+.33,x.userData.mitte.z),w=y=>{x.quaternion.setFromAxisAngle(new U(1,0,0),Math.PI*y),x.position.copy(x.userData.mitte).sub(T).applyQuaternion(x.quaternion).add(T)};this.#o(4e3,y=>{let S=y*4e3,_=S<600?0:S<1400?wn((S-600)/800):S<3e3?1:S<3650?1-wn((S-3e3)/650):0,b=S>1400&&S<3e3?.05*Math.sin((S-1400)/1600*Math.PI*4):0;v.position.y=.8*_+b,p.rotation.y=g+Math.PI*2*wn(Math.min(1,Math.max(0,(S-600)/1500)));let P=S>3650?Math.sin(Math.PI*(S-3650)/350):0;v.scale.set(1+.1*P,1-.15*P,1+.1*P),w(S<1200?0:S<1800?wn((S-1200)/600):S<3150?1:1-wn(Math.min(1,(S-3150)/450)))},{figur:v,ende:()=>{v.position.y=0,p.rotation.y=g,v.scale.setScalar(1),w(0)}})}else if(v.userData.farbe===e){let x=1400+v.position.distanceTo(r)*150,T=v.userData.typ==="p"?.26:.36;this.#o(x+2200,w=>{let y=(w*(x+2200)-x)/2200;if(y<=0)return;let S=Math.abs(Math.sin(y*Math.PI*3))*(1-.45*y);v.position.y=T*S;let _=1+.08*S-.12*(1-Math.min(1,S*3))*(y<1?1:0);v.scale.set(1/Math.sqrt(_),_,1/Math.sqrt(_)),p.rotation.y=g+.35*Math.sin(y*Math.PI*3)*(1-y)},{figur:v,ende:()=>{v.position.y=0,v.scale.setScalar(1),p.rotation.y=g}})}else if(v.userData.typ==="k"){let x=v.position.x>0?1:-1,T=new U(0,0,1);this.#o(1600,w=>{v.quaternion.setFromAxisAngle(T,x*1.47*dy(Math.max(0,(w*1600-300)/1300)))},{figur:v})}}let o=Hi[e],l=[o.fell,o.glut,15909198,16777215];a(650,()=>this.#L(r,[15909198,16777215,o.glut],44,3.4,1300));for(let[v,p,g,x]of[[1500,-1.9,3,-1.3],[1850,2,3.4,-.5],[2250,.1,3.8,.9],[2700,-2.3,3.2,1.5],[3150,2.3,3.6,1.7],[3600,.5,4,-1.7],[4100,-.9,3.4,.2],[4500,1.4,3.8,.4]])a(v,()=>this.#ce(new U(p,g,x),l));a(3650,()=>this.#L(r,l,40,3.8,1100));let c=this.rig.gier+this.rig.schwenk,h=c+or((e==="w"?Math.PI:0)-c),d=this.rig.kipp,u=r.x,f=r.z,m=[[0,{gier:h-1.2,kipp:1,abstand:.6,mitteX:u*.5,mitteY:.5,mitteZ:f*.5}],[.16,{gier:h-.75,kipp:1.2,abstand:.27,mitteX:u,mitteY:.95,mitteZ:f}],[.3,{gier:h-.2,kipp:1.2,abstand:.34,mitteX:u,mitteY:1.75,mitteZ:f}],[.52,{gier:h+.5,kipp:1.18,abstand:.37,mitteX:u,mitteY:1.9,mitteZ:f}],[.72,{gier:h+1.25,kipp:.62,abstand:1.02,mitteX:0,mitteY:.6,mitteZ:0}],[1,{gier:h+1.6,kipp:Math.abs(d),abstand:1.06,mitteX:0,mitteY:.3,mitteZ:0}]];return this.#o(5600,v=>{let p=v<.16?wn(v/.16):v>.8?1-wn((v-.8)/.2):1;this.rig.kino={...dc(m,v),anteil:p}},{art:"kamera",ende:()=>{this.rig.kino=null}}),5e3}intro(){if(jn)return 0;let e=8200,t=420,n=280;this.#A=!0,this.#F=[];let s=h=>{let{typ:d,farbe:u}=h.userData,m=(vi(h.userData.feld).x+3.9)/7.8;return u==="w"?d==="p"?.31+m*.07:.3*m:d==="p"?.68+(1-m)*.07:.4+.28*(1-m)};for(let h of this.#i.values()){let d=Math.max(t+60,s(h)*e),u=d-t,f=d+n;this.#F.push({ms:Math.round(d),schwer:h.userData.typ!=="p"}),h.position.y=40,this.#o(f,p=>{let g=p*f;if(g<u){h.position.y=40;return}let x=Math.min(1,(g-u)/t);if(x<1)h.position.y=3.4*(1-x*x),h.scale.set(.93,1.1,.93);else{let T=(g-d)/n,w=Math.sin(Math.PI*T)*(1-T);h.position.y=0,h.scale.set(1+.2*w,1-.26*w,1+.2*w)}},{figur:h,art:"intro",ende:()=>{h.position.y=0,h.scale.setScalar(1)}});let m=f+700,v=d/m;this.#a(h,m,p=>p<v?0:.3*Math.max(0,1-(p-v)/(1-v)))}this.#F.sort((h,d)=>h.ms-d.ms);let r=[0,.7,.1,.9,.2,1];this.#a("brett",e,h=>.4*(h<.06?r[Math.floor(h/.06*r.length)]:h<.75?1:1-(h-.75)/.25)),this.#d.visible=!0,this.#o(e,h=>{let d=(h-.76)/.2;this.#d.visible=d>0&&d<1,this.#d.position.set(-9+18*wn(Math.min(1,Math.max(0,d))),.03,0),this.#d.material.opacity=Math.sin(Math.PI*Math.min(1,Math.max(0,d)))*.55},{art:"intro",ende:()=>{this.#d.visible=!1}});let a=Math.PI*2,o=this.rig.gier+a*Math.round((a-this.rig.gier)/a),l=(h,d,u,f={})=>({gier:h,kipp:1.3,abstand:.3,mitteX:d,mitteY:.72,mitteZ:u,...f}),c=[[0,l(Math.PI+.5,-4.2,3.5)],[.15,l(Math.PI,0,3.5)],[.3,l(Math.PI-.5,4.2,3.5)],[.35,{gier:Math.PI*1.5,kipp:1.05,abstand:.55,mitteX:1.5,mitteY:.3,mitteZ:0}],[.4,l(a+.5,4.2,-3.5)],[.54,l(a,0,-3.5)],[.68,l(a-.5,-4.2,-3.5)],[.8,{gier:o+.55,kipp:1,abstand:.7,mitteX:0,mitteY:.3,mitteZ:-.8}],[1,{gier:o,kipp:this.rig.kipp,abstand:1,mitteX:0,mitteY:0,mitteZ:0}]];return this.rig.kino={...dc(c,0),anteil:1},this.#o(e,h=>{this.rig.kino={...dc(c,h),anteil:h<.88?1:1-wn((h-.88)/.12)}},{art:"kamera",ende:()=>{this.rig.kino=null,this.#A=!1}}),e}get introLandungen(){return this.#F}introUeberspringen(){for(let e of this.#m.filter(t=>t.art==="intro"||t.art==="kamera"))this.#z(e);this.#d.visible=!1,this.rig.kino=null,this.#A=!1,this.anfordern()}get introLaeuft(){return this.#A}#ce(e,t,n=72){if(jn)return;this.#O??=Aa(64,[[0,"rgba(255,255,255,1)"],[.35,"rgba(255,255,255,0.75)"],[1,"rgba(255,255,255,0)"]]);let s=new Float32Array(n*3),r=new Float32Array(n*3),a=new Te,o=t[Math.floor(Math.random()*2)];for(let f=0;f<n;f++){let m=Math.random()*2-1,v=Math.random()*Math.PI*2,p=1.7+Math.random()*.5,g=Math.sqrt(1-m*m);s.set([g*Math.cos(v)*p,m*p,g*Math.sin(v)*p],f*3),a.setHex(f%3===0?t[2+f%2]:o).multiplyScalar(3),r.set([a.r,a.g,a.b],f*3)}let l=new Et,c=new St(new Float32Array(n*3),3);l.setAttribute("position",c),l.setAttribute("color",new St(r,3));let h=new ui({size:.24,map:this.#O,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Sn}),d=new Ni(l,h);d.frustumCulled=!1,this.#t.add(d);let u=1.6;this.#o(u*1e3,f=>{let m=f*u,v=(1-Math.exp(-2.2*m))/2.2;for(let p=0;p<n*3;p+=3)c.array[p]=e.x+s[p]*v,c.array[p+1]=e.y+s[p+1]*v-.9*m*m,c.array[p+2]=e.z+s[p+2]*v;c.needsUpdate=!0,h.opacity=1-f**3,h.size=.24*(1-.5*f)},{ende:()=>{this.#t.remove(d),l.dispose(),h.dispose()}})}verwandle(e){let t=this.#i.get(e);t&&(this.#L(t.position,[15909198,16777215,Hi[t.userData.farbe].glut],30,2.6,800),this.#a(t,1100,n=>1-n),this.#o(460,n=>{t.scale.setScalar(.25+.75*Wf(n))},{figur:t,ende:()=>t.scale.setScalar(1)}))}#L(e,t,n,s,r=700,a=4.2){if(jn)return;this.#O??=Aa(64,[[0,"rgba(255,255,255,1)"],[.35,"rgba(255,255,255,0.75)"],[1,"rgba(255,255,255,0)"]]);let o=new Float32Array(n*3),l=new Float32Array(n*3),c=new Float32Array(n*3),h=new Te;for(let p=0;p<n;p++){let g=Math.random()*Math.PI*2,x=.35+Math.random()*.65,T=s*(.45+Math.random()*.75);o.set([e.x+(Math.random()-.5)*.3,e.y+.25+Math.random()*.5,e.z+(Math.random()-.5)*.3],p*3),l.set([Math.cos(g)*T*(1-x*.5),T*x*1.3,Math.sin(g)*T*(1-x*.5)],p*3),h.setHex(t[p%t.length]).multiplyScalar(2.6),c.set([h.r,h.g,h.b],p*3)}let d=new Et,u=new St(o.slice(),3);d.setAttribute("position",u),d.setAttribute("color",new St(c,3));let f=new ui({size:.2,map:this.#O,vertexColors:!0,transparent:!0,depthWrite:!1,blending:Sn}),m=new Ni(d,f);m.frustumCulled=!1,this.#t.add(m);let v=r/1e3;this.#o(r,p=>{let g=p*v;for(let x=0;x<n*3;x+=3)u.array[x]=o[x]+l[x]*g,u.array[x+1]=Math.max(.03,o[x+1]+l[x+1]*g-a*g*g),u.array[x+2]=o[x+2]+l[x+2]*g;u.needsUpdate=!0,f.opacity=1-p*p,f.size=.2*(1-.45*p)},{ende:()=>{this.#t.remove(m),d.dispose(),f.dispose()}})}#ye(){let e=n=>n.rotateX(-Math.PI/2),t=(n,s)=>new Dt({color:n,opacity:s,transparent:!0,depthWrite:!1,toneMapped:!1});this.#ie={feld:e(new yn(1,1)),punkt:e(new Vr(.17,28)),ring:e(new Fi(.4,.485,40))},this.#_={letzter:t(16751173,.34),gewaehlt:t(4376814,.5),schach:t(16731469,.62),punkt:t(4376814,.9),ring:t(16751173,.95),zielFeld:t(4376814,.26),schlagFeld:t(16751173,.3)}}#T(e,t,n,s){let r=this.#ue[e],a=r.find(l=>!l.visible)??(()=>{let l=new Qe(this.#ie[e],t);return l.renderOrder=2,r.push(l),this.#D.add(l),l})(),o=vi(n);a.material=t,a.position.set(o.x,s,o.z),a.visible=!0}versteckeMarken(){for(let e of this.#D.children)e.visible=!1;this.anfordern()}markiere({gewaehlt:e=null,ziele:t=[],letzter:n=null,schach:s=null}={}){for(let r of this.#D.children)r.visible=!1;if(this.#V=e,!this.beschaeftigt)for(let[r,a]of this.#i)r!==e&&this.#J(a,"wahl"),a.position.y=r===e?Gf:0;n&&(this.#T("feld",this.#_.letzter,n.von,.004),this.#T("feld",this.#_.letzter,n.nach,.004)),s&&this.#T("feld",this.#_.schach,s,.006),e&&this.#T("feld",this.#_.gewaehlt,e,.008);for(let r of t)this.#T("feld",r.schlag?this.#_.schlagFeld:this.#_.zielFeld,r.nach,.01),this.#T(r.schlag?"ring":"punkt",r.schlag?this.#_.ring:this.#_.punkt,r.nach,.014);this.anfordern()}feldBei(e,t){let n=this.#e.getBoundingClientRect(),s=new De((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1);this.#j.setFromCamera(s,this.#s);let r=null,a=this.#j.intersectObjects(this.#l.children,!0)[0];if(a){let c=a.object;for(;c&&!c.userData.feld;)c=c.parent;r=c?.userData.feld??null}let o=this.#j.ray.intersectPlane(this.#de,this.#fe),l=o?hy(o.x,o.z):null;return{figur:r,boden:l}}bildpunkt(e,t=0){let n=vi(e),s=new U(n.x,t,n.z).project(this.#s),r=this.#e.getBoundingClientRect();return{x:r.left+(s.x+1)/2*r.width,y:r.top+(1-s.y)/2*r.height}}groesse(e,t,n){this.#f=Math.max(1,e),this.#p=Math.max(1,t),this.#X=n||1,this.#k=Math.min(this.#X,Ta[this.#x].dpr),this.#n.setPixelRatio(this.#k),this.#n.setSize(this.#f,this.#p,!1),this.#E?.setPixelRatio(this.#k),this.#E?.setSize(this.#f,this.#p),this.#s.aspect=this.#f/this.#p,this.#s.updateProjectionMatrix(),this.zeichne()}anfordern(){this.#Z||(this.#Z=requestAnimationFrame(this.#be))}#be=e=>{this.#Z=0;let t=this.#I===0?.016:Math.min(.25,(e-this.#I)/1e3);this.#I!==0&&t<.25&&this.#me(t*1e3),this.#I=e;let n=this.rig.update(t),s=performance.now();for(let r of[...this.#b]){let a=Math.min(1,(s-r.start)/r.dauer);r.schritt(a),a>=1&&(this.#b.splice(this.#b.indexOf(r),1),r.ende?.(),r.fertig())}for(let r of[...this.#m]){if(!this.#m.includes(r))continue;let a=Math.min(1,(s-r.start)/r.dauer);r.schritt(a),a>=1&&this.#z(r)}n=this.#ge(t,s)||n,n||=this.#b.length>0||this.#m.length>0,this.zeichne(),n?this.anfordern():this.#I=0};zeichne(){if(this.rig.anwenden(this.#s,this.#f/this.#p,this.rand,this.#p),this.#M){let e=this.rig.kino,t=e&&e.anteil>.4&&e.abstand<.6;if(this.#C&&(this.#C.uniforms.kino.value=e?Math.min(1,e.anteil):0,this.#C.uniforms.zeit.value=performance.now()%1e4/1e3),this.#M.enabled=!!t&&Ta[this.#x].unschaerfe,this.#U){let n=t?Math.min(1,(e.anteil-.4)/.4):0;this.#R&&e&&(n=Math.max(n,Math.min(1,e.anteil))),this.#U.threshold=Ea.schwelle+2.6*n,this.#U.strength=Ea.staerke*(1-.75*n)}if(t){let n=new U(e.mitteX,e.mitteY,e.mitteZ);this.#M.uniforms.focus.value=this.#s.position.distanceTo(n)}}!this.#Q&&this.#r.k&&(this.#Q=!0,this.#w.vorwaermen(()=>this.#he())),this.#he()}#he(){this.#g&&this.#E&&(this.#E.render(),!this.#ne&&this.#f>8&&this.#p>8&&(this.#ne=!0,this.#Se()&&(console.warn("Leuchteffekt liefert kein Bild \u2013 abgeschaltet."),this.#Y=!1,this.glanz=!1))),this.#g||this.#n.render(this.#t,this.#s)}#Se(){try{this.#n.setRenderTarget(null);let e=this.#n.getContext(),t=new Uint8Array(4),n=0;for(let[s,r]of[[.5,.5],[.25,.3],[.75,.3],[.3,.75],[.7,.7],[.5,.2]])e.readPixels(Math.floor(e.drawingBufferWidth*s),Math.floor(e.drawingBufferHeight*r),1,1,e.RGBA,e.UNSIGNED_BYTE,t),n+=t[0]+t[1]+t[2];return n===0}catch{return!1}}symbolbilder(e=144){let t=this.#n,n={b:this.#f,h:this.#p,dpr:t.getPixelRatio()};this.#B(!1),t.setPixelRatio(1),t.setSize(e,e,!1);let s=new Li;s.environment=this.#t.environment,s.environmentIntensity=1;let r=new pi(16777215,2.2);r.position.set(-3,5,-4),s.add(r);let a=new zt(20,1,.1,60),o={w:{},b:{}},l=new xn,c=new U,h=new U;for(let d of["w","b"])for(let u of Object.keys(zf)){let f=this.#se(u,d);f.userData.koerper.rotation.y=u==="n"?.35:0,s.add(f),f.userData.schatten.visible=!1,l.setFromObject(f.userData.koerper).getCenter(c),l.getSize(h);let m=Math.max(h.y,h.x*1.15)*.56/Math.tan(a.fov*Math.PI/360);a.position.set(c.x-m*.38,c.y+m*.3,c.z-m*.87),a.lookAt(c),t.render(s,a),o[d][u]=this.#e.toDataURL("image/png"),s.remove(f)}return t.setPixelRatio(n.dpr),t.setSize(n.b,n.h,!1),this.#B(this.#g),o}};async function Xf(i,e,t=null){let n=new tu(i);return await n.lade(e,t),n}function qf(i,e){let t=new Map,n=null,s=!1,r=!1,a=null,o=0,l=null,c=()=>{let[d,u]=[...t.values()];return{abstand:Math.hypot(d.x-u.x,d.y-u.y),mitte:{x:(d.x+u.x)/2,y:(d.y+u.y)/2}}};i.addEventListener("pointerdown",d=>{d.pointerType==="mouse"&&d.button!==0||(i.setPointerCapture?.(d.pointerId),t.set(d.pointerId,{x:d.clientX,y:d.clientY}),t.size===1?(n={x:d.clientX,y:d.clientY,zeit:performance.now()},s=!1,r=!1):(r=!0,t.size===2&&({abstand:o,mitte:l}=c())))}),i.addEventListener("pointermove",d=>{let u=t.get(d.pointerId);if(!u)return;let f=d.clientX-u.x,m=d.clientY-u.y;if(u.x=d.clientX,u.y=d.clientY,t.size===1&&!r)!s&&Math.hypot(d.clientX-n.x,d.clientY-n.y)>10&&(s=!0),s&&e.ziehen(f,m);else if(t.size===2){let{abstand:v,mitte:p}=c();o>0&&v>0&&e.zoom(v/o),e.verschieben(p.x-l.x,p.y-l.y),o=v,l=p}});let h=d=>{if(!t.delete(d.pointerId)||t.size>0||d.type==="pointercancel"||!(!s&&!r&&n&&performance.now()-n.zeit<450))return;let f=performance.now();if(a&&f-a.zeit<320&&Math.hypot(d.clientX-a.x,d.clientY-a.y)<36){a=null,e.doppeltipp(d.clientX,d.clientY);return}a={x:d.clientX,y:d.clientY,zeit:f},e.tipp(d.clientX,d.clientY)};i.addEventListener("pointerup",h),i.addEventListener("pointercancel",h),i.addEventListener("wheel",d=>{d.preventDefault(),e.zoom(Math.exp(-d.deltaY*.0015))},{passive:!1}),i.addEventListener("contextmenu",d=>d.preventDefault())}var xi=class i{#e;#n=null;#t=0;#s;constructor(e,t=()=>performance.now()){this.minuten=e,this.#s=t,this.#e={w:e*6e4,b:e*6e4}}get aktiv(){return this.minuten>0}get laeuft(){return this.#n}#r(){if(!this.#n)return;let e=this.#s();this.#e[this.#n]=Math.max(0,this.#e[this.#n]-(e-this.#t)),this.#t=e}starte(e){this.aktiv&&(this.#r(),this.#n=e,this.#t=this.#s())}halte(){this.#r(),this.#n=null}rest(e){let t=this.#n===e?this.#s()-this.#t:0;return Math.max(0,this.#e[e]-t)}abgelaufen(){return this.aktiv?["w","b"].find(e=>this.rest(e)<=0)??null:null}zustand(){return{minuten:this.minuten,rest:{w:this.rest("w"),b:this.rest("b")}}}static aus(e,t){let n=r=>typeof r=="number"&&Number.isFinite(r)&&r>=0;if(!e||!n(e.minuten)||!e.rest||!n(e.rest.w)||!n(e.rest.b))return null;let s=new i(e.minuten,t);return s.#e={w:e.rest.w,b:e.rest.b},s}};function $f(i){if(i<1e4)return`0:0${Math.floor(i/1e3)},${Math.floor(i%1e3/100)}`;let e=Math.ceil(i/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}function Yf(i=()=>performance.now(),e=1e3){let t=i(),n=0;return()=>{let s=i();return n+=Math.min(Math.max(0,s-t),e),t=s,n}}var fs=["de","en","fr","es"];var Zf={de:{"name.w":"Violett","name.b":"Orange",produkt:"REVI Schach 3D",titel:"REVI Schach","intro.text":"JobREVRS \xB7 3D","intro.praesentiert":"JobREVRS pr\xE4sentiert",laden:"Figuren werden aufgestellt \u2026","fehler.titel":"Die 3D-Ansicht konnte nicht geladen werden.","fehler.webgl":"Bitte die Seite neu laden. Hilft das nicht, unterst\xFCtzt dieser Browser kein WebGL.","fehler.kontext":"Das Ger\xE4t hat die Grafik unterbrochen. Bitte die Seite neu laden \u2013 die Partie bleibt erhalten.","figur.q":"Dame","figur.r":"Turm","figur.b":"L\xE4ufer","figur.n":"Springer","figur.p":"Bauer","figur.k":"K\xF6nig","ansicht.gegenueber":"Gegen\xFCber sitzen","ansicht.gegenueber.text":"Die Kamera kippt zum Spieler am Zug.","ansicht.weitergeben":"Handy weitergeben","ansicht.weitergeben.text":"Das Brett dreht sich nach jedem Zug.","ansicht.frei":"Freie Ansicht","ansicht.frei.text":"Die Kamera bleibt, wo du sie hindrehst.","ansicht.computer":"Gegen den Computer bleibt die Ansicht auf deiner Seite.","gegner.mensch":"2 Spieler","gegner.leicht":"Leicht","gegner.mittel":"Mittel","gegner.schwer":"Schwer","stufe.leicht":"leicht","stufe.mittel":"mittel","stufe.schwer":"schwer","zeit.aus":"Aus","zeit.min":"{n} Min","leiste.beute":"Geschlagene Figuren","leiste.uhr":"Bedenkzeit {name}","leiste.zurueck":"Zug zur\xFCck",menue:"Men\xFC","online.gruppe":"Online mit Freunden","online.neu":"Online-Partie erstellen","online.code":"Code oder Link","online.code.label":"Code oder Link der Partie","online.beitreten":"Beitreten","online.einladen":"Freund einladen","online.aufgeben":"Aufgeben","online.aufgeben.frage":"Wirklich aufgeben?","online.aufgeben.ja":"Ja, aufgeben",weiterspielen:"Weiterspielen","online.verlassen":"Online verlassen","online.info":"Partie {code} \xB7 du spielst {name}","partie.gruppe":"Partie",neu:"Neue Partie","neu.runde":"Neue Runde",zugliste:"Zugliste","neu.frage":"Die laufende Partie verwerfen?","neu.ja":"Ja, neu beginnen",abbrechen:"Abbrechen","gegner.gruppe":"Gegner","uhr.gruppe":"Bedenkzeit je Seite","ansicht.gruppe":"Ansicht","ansicht.reset":"Ansicht zur\xFCcksetzen",sonstiges:"Sonstiges","sprache.gruppe":"Sprache","ton.an":"Ton: an","ton.aus":"Ton: aus","glanz.an":"Leuchteffekte: an","glanz.aus":"Leuchteffekte: aus","spiegel.an":"Spiegelungen: an","spiegel.aus":"Spiegelungen: aus","held.an":"Schlag-Szenen: an","held.aus":"Schlag-Szenen: aus","vibration.an":"Vibration: an","vibration.aus":"Vibration: aus","angriff.p":"Kinnhaken","angriff.n":"Lanzensto\xDF","angriff.b":"Lichtgericht","angriff.r":"Meteor","angriff.q":"Wirbeltanz","angriff.k":"K\xF6nigshieb",vollbild:"Vollbild","hinweis.zwei":"Zwei Menschen spielen an diesem Ger\xE4t.","hinweis.computer":"Du spielst {w}, der Computer {b}.","zuege.leer":"Noch kein Zug gespielt.",schliessen:"Schlie\xDFen","einladung.titel":"Freund einladen","einladung.text":"Schick deinem Freund diesen Link. Er \xF6ffnet ihn im Browser \u2013 auf dem iPhone in Safari \u2013 und spielt {b}. Ein Konto braucht er nicht.","einladung.teilen":"Link teilen","einladung.kopieren":"Link kopieren",fertig:"Fertig","einladung.geteilt":"Geteilt.","einladung.kopiert":"Link kopiert \u2013 jetzt einfach in WhatsApp & Co. einf\xFCgen.","einladung.fehlgeschlagen":"Kopieren ging nicht \u2013 halte den Link oben gedr\xFCckt, um ihn zu kopieren.","einladung.nachricht":"Spiel {produkt} mit mir! \xD6ffne den Link \u2013 Code {code}: {link}","einladung.kurz":"Spiel {produkt} mit mir!","einladung.waehler":"Einladung teilen",hinweis:"Hinweis",ok:"OK","umwandlung.titel":"Umwandlung","umwandlung.frage":"In welche Figur soll sich der Bauer verwandeln?","ende.aria":"Spielende","ende.ansehen":"Brett ansehen","lage.zeit":"Zeit abgelaufen","lage.gewonnen":"Gewonnen!","lage.aufgegeben":"aufgegeben","lage.du":"Du","lage.du.sendet":"Du \xB7 sende Zug \u2026","lage.du.schach":"Du \u2013 Schach!","lage.du.amzug":"Du \u2013 am Zug","lage.netz":"keine Verbindung \u2013 versuche weiter \u2026","lage.wartet":"wartet auf deinen Freund \u2026","lage.online":"online","lage.offline":"offline","lage.freund":"Freund \xB7 {da}","lage.freund.schach":"Freund \xB7 Schach! \xB7 {da}","lage.freund.amzug":"Freund ist am Zug \xB7 {da}","lage.matt.sieg":"Schachmatt \u2013 gewonnen!","lage.matt":"Schachmatt","lage.patt":"Patt \u2013 Remis","lage.remis":"Remis","lage.computer":"Computer \xB7 {stufe}","lage.denkt.schach":"Schach \u2013 denkt nach \u2026","lage.denkt":"denkt nach \u2026","lage.schach":"Schach!","lage.amzug":"am Zug","ende.zeit":"Zeit abgelaufen","ende.gewinnt":"{name} gewinnt die Partie.","ende.aufgegeben":"Aufgegeben","ende.gewonnen":"Gewonnen!","ende.du.aufgegeben":"Du hast aufgegeben.","ende.freund.aufgegeben":"Dein Freund hat aufgegeben \u2013 {name} gewinnt.","ende.matt":"Schachmatt","ende.patt":"Patt","ende.patt.text":"Unentschieden \u2013 es gibt keinen erlaubten Zug mehr.","ende.remis":"Remis","ende.wiederholung":"Dreimal dieselbe Stellung.","ende.material":"Zu wenig Material f\xFCr ein Matt.","ende.50":"50 Z\xFCge ohne Schlagen und ohne Bauernzug.","kino.gewinnt":"{name} gewinnt","netz.voll":"Partie ist voll","netz.voll.text":"In dieser Partie spielen schon zwei. Bitte deinen Freund um einen neuen Link.","netz.unbekannt":"Code nicht gefunden","netz.unbekannt.text":"Diese Online-Partie gibt es nicht. Pr\xFCf den Code oder lass dir einen neuen Link schicken.","netz.platz":"Platz verloren","netz.platz.text":"Dieses Ger\xE4t geh\xF6rt nicht mehr zu der Partie. Lass dir einen neuen Link schicken.","netz.aus":"Keine Verbindung","netz.aus.text":"Der Spielserver ist gerade nicht erreichbar. Pr\xFCf das Internet und versuch es noch einmal.","drin.titel":"Du bist drin!","drin.text":"Du spielst {name}. {start}","drin.du":"Du f\xE4ngst an.","drin.freund":"Dein Freund f\xE4ngt an.","code.ungueltig":"Code ung\xFCltig","code.ungueltig.text":"Ein Code hat 6 Zeichen, zum Beispiel K7M2QX. Du kannst auch den ganzen Link einf\xFCgen."},en:{"name.w":"Violet","name.b":"Orange",produkt:"REVI Chess 3D",titel:"REVI Chess","intro.text":"JobREVRS \xB7 3D","intro.praesentiert":"JobREVRS presents",laden:"Setting up the pieces \u2026","fehler.titel":"The 3D view could not be loaded.","fehler.webgl":"Please reload the page. If that does not help, this browser does not support WebGL.","fehler.kontext":"The device interrupted the graphics. Please reload the page \u2013 your game is kept.","figur.q":"Queen","figur.r":"Rook","figur.b":"Bishop","figur.n":"Knight","figur.p":"Pawn","figur.k":"King","ansicht.gegenueber":"Face to face","ansicht.gegenueber.text":"The camera tilts toward the player to move.","ansicht.weitergeben":"Pass the phone","ansicht.weitergeben.text":"The board turns after every move.","ansicht.frei":"Free view","ansicht.frei.text":"The camera stays where you turn it.","ansicht.computer":"Against the computer the view stays on your side.","gegner.mensch":"2 players","gegner.leicht":"Easy","gegner.mittel":"Medium","gegner.schwer":"Hard","stufe.leicht":"easy","stufe.mittel":"medium","stufe.schwer":"hard","zeit.aus":"Off","zeit.min":"{n} min","leiste.beute":"Captured pieces","leiste.uhr":"Clock {name}","leiste.zurueck":"Undo move",menue:"Menu","online.gruppe":"Online with friends","online.neu":"Create online game","online.code":"Code or link","online.code.label":"Code or link of the game","online.beitreten":"Join","online.einladen":"Invite a friend","online.aufgeben":"Resign","online.aufgeben.frage":"Really resign?","online.aufgeben.ja":"Yes, resign",weiterspielen:"Keep playing","online.verlassen":"Leave online game","online.info":"Game {code} \xB7 you play {name}","partie.gruppe":"Game",neu:"New game","neu.runde":"New round",zugliste:"Move list","neu.frage":"Discard the current game?","neu.ja":"Yes, start over",abbrechen:"Cancel","gegner.gruppe":"Opponent","uhr.gruppe":"Time per side","ansicht.gruppe":"View","ansicht.reset":"Reset view",sonstiges:"More","sprache.gruppe":"Language","ton.an":"Sound: on","ton.aus":"Sound: off","glanz.an":"Glow effects: on","glanz.aus":"Glow effects: off","spiegel.an":"Reflections: on","spiegel.aus":"Reflections: off","held.an":"Capture scenes: on","held.aus":"Capture scenes: off","vibration.an":"Vibration: on","vibration.aus":"Vibration: off","angriff.p":"Uppercut","angriff.n":"Lance strike","angriff.b":"Judgement of light","angriff.r":"Meteor","angriff.q":"Whirlwind dance","angriff.k":"Royal slash",vollbild:"Full screen","hinweis.zwei":"Two people play on this device.","hinweis.computer":"You play {w}, the computer plays {b}.","zuege.leer":"No moves played yet.",schliessen:"Close","einladung.titel":"Invite a friend","einladung.text":"Send your friend this link. They open it in the browser \u2013 on iPhone in Safari \u2013 and play {b}. No account needed.","einladung.teilen":"Share link","einladung.kopieren":"Copy link",fertig:"Done","einladung.geteilt":"Shared.","einladung.kopiert":"Link copied \u2013 now just paste it into WhatsApp & co.","einladung.fehlgeschlagen":"Copying did not work \u2013 press and hold the link above to copy it.","einladung.nachricht":"Play {produkt} with me! Open the link \u2013 code {code}: {link}","einladung.kurz":"Play {produkt} with me!","einladung.waehler":"Share invitation",hinweis:"Notice",ok:"OK","umwandlung.titel":"Promotion","umwandlung.frage":"Which piece should the pawn become?","ende.aria":"Game over","ende.ansehen":"View board","lage.zeit":"Time is up","lage.gewonnen":"Won!","lage.aufgegeben":"resigned","lage.du":"You","lage.du.sendet":"You \xB7 sending move \u2026","lage.du.schach":"You \u2013 check!","lage.du.amzug":"You \u2013 to move","lage.netz":"no connection \u2013 still trying \u2026","lage.wartet":"waiting for your friend \u2026","lage.online":"online","lage.offline":"offline","lage.freund":"Friend \xB7 {da}","lage.freund.schach":"Friend \xB7 check! \xB7 {da}","lage.freund.amzug":"Friend to move \xB7 {da}","lage.matt.sieg":"Checkmate \u2013 won!","lage.matt":"Checkmate","lage.patt":"Stalemate \u2013 draw","lage.remis":"Draw","lage.computer":"Computer \xB7 {stufe}","lage.denkt.schach":"Check \u2013 thinking \u2026","lage.denkt":"thinking \u2026","lage.schach":"Check!","lage.amzug":"to move","ende.zeit":"Time is up","ende.gewinnt":"{name} wins the game.","ende.aufgegeben":"Resigned","ende.gewonnen":"Won!","ende.du.aufgegeben":"You resigned.","ende.freund.aufgegeben":"Your friend resigned \u2013 {name} wins.","ende.matt":"Checkmate","ende.patt":"Stalemate","ende.patt.text":"Draw \u2013 there is no legal move left.","ende.remis":"Draw","ende.wiederholung":"The same position three times.","ende.material":"Not enough material to checkmate.","ende.50":"50 moves without a capture or a pawn move.","kino.gewinnt":"{name} wins","netz.voll":"Game is full","netz.voll.text":"Two players are already in this game. Ask your friend for a new link.","netz.unbekannt":"Code not found","netz.unbekannt.text":"This online game does not exist. Check the code or ask for a new link.","netz.platz":"Seat lost","netz.platz.text":"This device no longer belongs to the game. Ask for a new link.","netz.aus":"No connection","netz.aus.text":"The game server cannot be reached right now. Check your internet and try again.","drin.titel":"You are in!","drin.text":"You play {name}. {start}","drin.du":"You start.","drin.freund":"Your friend starts.","code.ungueltig":"Invalid code","code.ungueltig.text":"A code has 6 characters, for example K7M2QX. You can also paste the whole link."},fr:{"name.w":"Violet","name.b":"Orange",produkt:"REVI \xC9checs 3D",titel:"REVI \xC9checs","intro.text":"JobREVRS \xB7 3D","intro.praesentiert":"JobREVRS pr\xE9sente",laden:"Mise en place des pi\xE8ces \u2026","fehler.titel":"La vue 3D n\u2019a pas pu \xEAtre charg\xE9e.","fehler.webgl":"Recharge la page. Si cela ne suffit pas, ce navigateur ne prend pas en charge WebGL.","fehler.kontext":"L\u2019appareil a interrompu l\u2019affichage. Recharge la page \u2013 la partie est conserv\xE9e.","figur.q":"Dame","figur.r":"Tour","figur.b":"Fou","figur.n":"Cavalier","figur.p":"Pion","figur.k":"Roi","ansicht.gegenueber":"Face \xE0 face","ansicht.gegenueber.text":"La cam\xE9ra bascule vers le joueur qui a le trait.","ansicht.weitergeben":"Passer le t\xE9l\xE9phone","ansicht.weitergeben.text":"Le plateau tourne apr\xE8s chaque coup.","ansicht.frei":"Vue libre","ansicht.frei.text":"La cam\xE9ra reste l\xE0 o\xF9 tu la tournes.","ansicht.computer":"Contre l\u2019ordinateur, la vue reste de ton c\xF4t\xE9.","gegner.mensch":"2 joueurs","gegner.leicht":"Facile","gegner.mittel":"Moyen","gegner.schwer":"Difficile","stufe.leicht":"facile","stufe.mittel":"moyen","stufe.schwer":"difficile","zeit.aus":"Non","zeit.min":"{n} min","leiste.beute":"Pi\xE8ces prises","leiste.uhr":"Pendule {name}","leiste.zurueck":"Annuler le coup",menue:"Menu","online.gruppe":"En ligne avec des amis","online.neu":"Cr\xE9er une partie en ligne","online.code":"Code ou lien","online.code.label":"Code ou lien de la partie","online.beitreten":"Rejoindre","online.einladen":"Inviter un ami","online.aufgeben":"Abandonner","online.aufgeben.frage":"Vraiment abandonner ?","online.aufgeben.ja":"Oui, abandonner",weiterspielen:"Continuer","online.verlassen":"Quitter le jeu en ligne","online.info":"Partie {code} \xB7 tu joues {name}","partie.gruppe":"Partie",neu:"Nouvelle partie","neu.runde":"Nouvelle manche",zugliste:"Liste des coups","neu.frage":"Abandonner la partie en cours ?","neu.ja":"Oui, recommencer",abbrechen:"Annuler","gegner.gruppe":"Adversaire","uhr.gruppe":"Temps par joueur","ansicht.gruppe":"Vue","ansicht.reset":"R\xE9initialiser la vue",sonstiges:"Divers","sprache.gruppe":"Langue","ton.an":"Son : activ\xE9","ton.aus":"Son : coup\xE9","glanz.an":"Effets lumineux : activ\xE9s","glanz.aus":"Effets lumineux : d\xE9sactiv\xE9s","spiegel.an":"Reflets : activ\xE9s","spiegel.aus":"Reflets : d\xE9sactiv\xE9s","held.an":"Sc\xE8nes de prise : activ\xE9es","held.aus":"Sc\xE8nes de prise : d\xE9sactiv\xE9es","vibration.an":"Vibration : activ\xE9e","vibration.aus":"Vibration : d\xE9sactiv\xE9e","angriff.p":"Uppercut","angriff.n":"Coup de lance","angriff.b":"Jugement de lumi\xE8re","angriff.r":"M\xE9t\xE9ore","angriff.q":"Danse tourbillon","angriff.k":"Taille royale",vollbild:"Plein \xE9cran","hinweis.zwei":"Deux personnes jouent sur cet appareil.","hinweis.computer":"Tu joues {w}, l\u2019ordinateur joue {b}.","zuege.leer":"Aucun coup jou\xE9 pour l\u2019instant.",schliessen:"Fermer","einladung.titel":"Inviter un ami","einladung.text":"Envoie ce lien \xE0 ton ami. Il l\u2019ouvre dans le navigateur \u2013 sur iPhone dans Safari \u2013 et joue {b}. Aucun compte n\u2019est n\xE9cessaire.","einladung.teilen":"Partager le lien","einladung.kopieren":"Copier le lien",fertig:"Termin\xE9","einladung.geteilt":"Partag\xE9.","einladung.kopiert":"Lien copi\xE9 \u2013 colle-le simplement dans WhatsApp & co.","einladung.fehlgeschlagen":"La copie n\u2019a pas march\xE9 \u2013 appuie longuement sur le lien ci-dessus pour le copier.","einladung.nachricht":"Joue \xE0 {produkt} avec moi ! Ouvre le lien \u2013 code {code} : {link}","einladung.kurz":"Joue \xE0 {produkt} avec moi !","einladung.waehler":"Partager l\u2019invitation",hinweis:"Information",ok:"OK","umwandlung.titel":"Promotion","umwandlung.frage":"En quelle pi\xE8ce le pion doit-il se transformer ?","ende.aria":"Fin de partie","ende.ansehen":"Voir le plateau","lage.zeit":"Temps \xE9coul\xE9","lage.gewonnen":"Gagn\xE9 !","lage.aufgegeben":"abandon","lage.du":"Toi","lage.du.sendet":"Toi \xB7 envoi du coup \u2026","lage.du.schach":"Toi \u2013 \xE9chec !","lage.du.amzug":"Toi \u2013 \xE0 toi de jouer","lage.netz":"pas de connexion \u2013 nouvel essai \u2026","lage.wartet":"en attente de ton ami \u2026","lage.online":"en ligne","lage.offline":"hors ligne","lage.freund":"Ami \xB7 {da}","lage.freund.schach":"Ami \xB7 \xE9chec ! \xB7 {da}","lage.freund.amzug":"\xC0 ton ami de jouer \xB7 {da}","lage.matt.sieg":"\xC9chec et mat \u2013 gagn\xE9 !","lage.matt":"\xC9chec et mat","lage.patt":"Pat \u2013 nulle","lage.remis":"Nulle","lage.computer":"Ordinateur \xB7 {stufe}","lage.denkt.schach":"\xC9chec \u2013 r\xE9fl\xE9chit \u2026","lage.denkt":"r\xE9fl\xE9chit \u2026","lage.schach":"\xC9chec !","lage.amzug":"au trait","ende.zeit":"Temps \xE9coul\xE9","ende.gewinnt":"{name} gagne la partie.","ende.aufgegeben":"Abandon","ende.gewonnen":"Gagn\xE9 !","ende.du.aufgegeben":"Tu as abandonn\xE9.","ende.freund.aufgegeben":"Ton ami a abandonn\xE9 \u2013 {name} gagne.","ende.matt":"\xC9chec et mat","ende.patt":"Pat","ende.patt.text":"Partie nulle \u2013 il n\u2019y a plus aucun coup l\xE9gal.","ende.remis":"Nulle","ende.wiederholung":"Trois fois la m\xEAme position.","ende.material":"Pas assez de mat\xE9riel pour mater.","ende.50":"50 coups sans prise ni coup de pion.","kino.gewinnt":"{name} gagne","netz.voll":"Partie compl\xE8te","netz.voll.text":"Deux joueurs sont d\xE9j\xE0 dans cette partie. Demande un nouveau lien \xE0 ton ami.","netz.unbekannt":"Code introuvable","netz.unbekannt.text":"Cette partie en ligne n\u2019existe pas. V\xE9rifie le code ou demande un nouveau lien.","netz.platz":"Place perdue","netz.platz.text":"Cet appareil ne fait plus partie de la partie. Demande un nouveau lien.","netz.aus":"Pas de connexion","netz.aus.text":"Le serveur de jeu est injoignable pour le moment. V\xE9rifie ta connexion et r\xE9essaie.","drin.titel":"Tu es dans la partie !","drin.text":"Tu joues {name}. {start}","drin.du":"Tu commences.","drin.freund":"Ton ami commence.","code.ungueltig":"Code invalide","code.ungueltig.text":"Un code a 6 caract\xE8res, par exemple K7M2QX. Tu peux aussi coller le lien entier."},es:{"name.w":"Violeta","name.b":"Naranja",produkt:"REVI Ajedrez 3D",titel:"REVI Ajedrez","intro.text":"JobREVRS \xB7 3D","intro.praesentiert":"JobREVRS presenta",laden:"Colocando las piezas \u2026","fehler.titel":"No se pudo cargar la vista 3D.","fehler.webgl":"Vuelve a cargar la p\xE1gina. Si no ayuda, este navegador no admite WebGL.","fehler.kontext":"El dispositivo interrumpi\xF3 los gr\xE1ficos. Vuelve a cargar la p\xE1gina: la partida se conserva.","figur.q":"Dama","figur.r":"Torre","figur.b":"Alfil","figur.n":"Caballo","figur.p":"Pe\xF3n","figur.k":"Rey","ansicht.gegenueber":"Cara a cara","ansicht.gegenueber.text":"La c\xE1mara se inclina hacia el jugador que mueve.","ansicht.weitergeben":"Pasar el m\xF3vil","ansicht.weitergeben.text":"El tablero gira despu\xE9s de cada jugada.","ansicht.frei":"Vista libre","ansicht.frei.text":"La c\xE1mara se queda donde la giras.","ansicht.computer":"Contra el ordenador, la vista se queda de tu lado.","gegner.mensch":"2 jugadores","gegner.leicht":"F\xE1cil","gegner.mittel":"Medio","gegner.schwer":"Dif\xEDcil","stufe.leicht":"f\xE1cil","stufe.mittel":"medio","stufe.schwer":"dif\xEDcil","zeit.aus":"No","zeit.min":"{n} min","leiste.beute":"Piezas capturadas","leiste.uhr":"Reloj {name}","leiste.zurueck":"Deshacer jugada",menue:"Men\xFA","online.gruppe":"En l\xEDnea con amigos","online.neu":"Crear partida en l\xEDnea","online.code":"C\xF3digo o enlace","online.code.label":"C\xF3digo o enlace de la partida","online.beitreten":"Unirse","online.einladen":"Invitar a un amigo","online.aufgeben":"Rendirse","online.aufgeben.frage":"\xBFSeguro que te rindes?","online.aufgeben.ja":"S\xED, rendirse",weiterspielen:"Seguir jugando","online.verlassen":"Salir de la partida en l\xEDnea","online.info":"Partida {code} \xB7 juegas con {name}","partie.gruppe":"Partida",neu:"Nueva partida","neu.runde":"Nueva ronda",zugliste:"Lista de jugadas","neu.frage":"\xBFDescartar la partida actual?","neu.ja":"S\xED, empezar de nuevo",abbrechen:"Cancelar","gegner.gruppe":"Rival","uhr.gruppe":"Tiempo por jugador","ansicht.gruppe":"Vista","ansicht.reset":"Restablecer vista",sonstiges:"Otros","sprache.gruppe":"Idioma","ton.an":"Sonido: s\xED","ton.aus":"Sonido: no","glanz.an":"Efectos de luz: s\xED","glanz.aus":"Efectos de luz: no","spiegel.an":"Reflejos: s\xED","spiegel.aus":"Reflejos: no","held.an":"Escenas de captura: s\xED","held.aus":"Escenas de captura: no","vibration.an":"Vibraci\xF3n: s\xED","vibration.aus":"Vibraci\xF3n: no","angriff.p":"Gancho","angriff.n":"Golpe de lanza","angriff.b":"Juicio de luz","angriff.r":"Meteoro","angriff.q":"Danza torbellino","angriff.k":"Tajo real",vollbild:"Pantalla completa","hinweis.zwei":"Dos personas juegan en este dispositivo.","hinweis.computer":"Juegas con {w}, el ordenador con {b}.","zuege.leer":"Todav\xEDa no hay jugadas.",schliessen:"Cerrar","einladung.titel":"Invitar a un amigo","einladung.text":"Env\xEDa este enlace a tu amigo. Lo abre en el navegador \u2013 en iPhone con Safari \u2013 y juega con {b}. No necesita cuenta.","einladung.teilen":"Compartir enlace","einladung.kopieren":"Copiar enlace",fertig:"Listo","einladung.geteilt":"Compartido.","einladung.kopiert":"Enlace copiado: p\xE9galo en WhatsApp o donde quieras.","einladung.fehlgeschlagen":"No se pudo copiar: mant\xE9n pulsado el enlace de arriba para copiarlo.","einladung.nachricht":"\xA1Juega a {produkt} conmigo! Abre el enlace \u2013 c\xF3digo {code}: {link}","einladung.kurz":"\xA1Juega a {produkt} conmigo!","einladung.waehler":"Compartir invitaci\xF3n",hinweis:"Aviso",ok:"OK","umwandlung.titel":"Coronaci\xF3n","umwandlung.frage":"\xBFEn qu\xE9 pieza se convierte el pe\xF3n?","ende.aria":"Fin de la partida","ende.ansehen":"Ver tablero","lage.zeit":"Tiempo agotado","lage.gewonnen":"\xA1Ganado!","lage.aufgegeben":"se rindi\xF3","lage.du":"T\xFA","lage.du.sendet":"T\xFA \xB7 enviando jugada \u2026","lage.du.schach":"T\xFA \u2013 \xA1jaque!","lage.du.amzug":"T\xFA \u2013 te toca","lage.netz":"sin conexi\xF3n \u2013 reintentando \u2026","lage.wartet":"esperando a tu amigo \u2026","lage.online":"en l\xEDnea","lage.offline":"desconectado","lage.freund":"Amigo \xB7 {da}","lage.freund.schach":"Amigo \xB7 \xA1jaque! \xB7 {da}","lage.freund.amzug":"Le toca a tu amigo \xB7 {da}","lage.matt.sieg":"Jaque mate \u2013 \xA1ganado!","lage.matt":"Jaque mate","lage.patt":"Ahogado \u2013 tablas","lage.remis":"Tablas","lage.computer":"Ordenador \xB7 {stufe}","lage.denkt.schach":"Jaque \u2013 pensando \u2026","lage.denkt":"pensando \u2026","lage.schach":"\xA1Jaque!","lage.amzug":"le toca","ende.zeit":"Tiempo agotado","ende.gewinnt":"{name} gana la partida.","ende.aufgegeben":"Abandono","ende.gewonnen":"\xA1Ganado!","ende.du.aufgegeben":"Te has rendido.","ende.freund.aufgegeben":"Tu amigo se ha rendido: gana {name}.","ende.matt":"Jaque mate","ende.patt":"Ahogado","ende.patt.text":"Tablas: no queda ninguna jugada legal.","ende.remis":"Tablas","ende.wiederholung":"La misma posici\xF3n tres veces.","ende.material":"No hay material suficiente para dar mate.","ende.50":"50 jugadas sin captura ni movimiento de pe\xF3n.","kino.gewinnt":"Gana {name}","netz.voll":"Partida completa","netz.voll.text":"Ya hay dos jugadores en esta partida. Pide a tu amigo un enlace nuevo.","netz.unbekannt":"C\xF3digo no encontrado","netz.unbekannt.text":"Esta partida en l\xEDnea no existe. Revisa el c\xF3digo o pide un enlace nuevo.","netz.platz":"Plaza perdida","netz.platz.text":"Este dispositivo ya no pertenece a la partida. Pide un enlace nuevo.","netz.aus":"Sin conexi\xF3n","netz.aus.text":"No se puede contactar con el servidor del juego. Revisa internet y vuelve a intentarlo.","drin.titel":"\xA1Ya est\xE1s dentro!","drin.text":"Juegas con {name}. {start}","drin.du":"Empiezas t\xFA.","drin.freund":"Empieza tu amigo.","code.ungueltig":"C\xF3digo no v\xE1lido","code.ungueltig.text":"Un c\xF3digo tiene 6 caracteres, por ejemplo K7M2QX. Tambi\xE9n puedes pegar el enlace completo."}},jf={de:{K:"K",Q:"D",R:"T",B:"L",N:"S"},en:{K:"K",Q:"Q",R:"R",B:"B",N:"N"},fr:{K:"R",Q:"D",R:"T",B:"F",N:"C"},es:{K:"R",Q:"D",R:"T",B:"A",N:"C"}},lr="de";function nu(i=typeof navigator=="object"?navigator.languages?.length?navigator.languages:[navigator.language]:[]){for(let e of i){let t=String(e||"").slice(0,2).toLowerCase();if(fs.includes(t))return t}return"en"}function Kf(i){return lr=fs.includes(i)?i:"de",typeof document=="object"&&(document.documentElement.lang=lr),lr}function iu(){return lr}function Y(i,e={}){return(Zf[lr][i]??Zf.de[i]??i).replace(/\{(\w+)\}/g,(n,s)=>s in e?String(e[s]):`{${s}}`)}function su(i,e=lr){if(i.startsWith("O-O"))return i;let t=jf[e]??jf.de;return i.replace(/^[KQRBN]/,n=>t[n]).replace(/=([QRBN])/,(n,s)=>`=${t[s]}`)}var cr={get w(){return Y("name.w")},get b(){return Y("name.b")}},Jf=new Proxy({},{get:(i,e)=>Y(`figur.${String(e)}`)}),yy=()=>["gegenueber","weitergeben","frei"].map(i=>[i,Y(`ansicht.${i}`),Y(`ansicht.${i}.text`)]),by=()=>["mensch","leicht","mittel","schwer"].map(i=>[i,Y(`gegner.${i}`)]),Sy=()=>[0,5,10,15].map(i=>[i,i?Y("zeit.min",{n:i}):Y("zeit.aus")]),Qf={zurueck:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg>',menue:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'};function ep(i){return`<div class="leiste" id="leiste-${i}">
    <div class="wer"><span class="punkt"></span><div><div class="name">${cr[i]}</div><div class="lage" data-rolle="lage"></div></div></div>
    <div class="beute" data-rolle="beute" aria-label="${Y("leiste.beute")}"></div><span class="plus" data-rolle="plus"></span>
    <span class="uhr" data-rolle="uhr" aria-label="${Y("leiste.uhr",{name:cr[i]})}" hidden></span>
    <button class="knopf" data-rolle="zurueck" aria-label="${Y("leiste.zurueck")}">${Qf.zurueck}</button>
    <button class="knopf" data-rolle="menue" aria-label="${Y("menue")}">${Qf.menue}</button>
  </div>`}var ru=(i,e)=>`<div class="chips" role="group">${e.map(([t,n])=>`<button data-${i}="${t}" aria-pressed="false">${n}</button>`).join("")}</div>`;function tp(i,e){let t=[];i.innerHTML=`${ep("b")}${ep("w")}
  <div id="kino" aria-hidden="true"><div class="balken oben"></div><div class="balken unten"></div><div class="titel"><h1></h1><p></p></div></div>
  <div class="schleier" id="menue"><div class="karte" role="dialog" aria-label="${Y("menue")}">
    <h2>${Y("menue")}</h2>
    <div class="gruppe">${Y("online.gruppe")}</div>
    <div data-nur-lokal>
      <div class="zeile"><button class="taste haupt" data-rolle="online-neu">${Y("online.neu")}</button></div>
      <form class="code-zeile" data-rolle="code-form" autocomplete="off">
        <input data-rolle="code-feld" inputmode="text" autocapitalize="characters" spellcheck="false" maxlength="80" placeholder="${Y("online.code")}" aria-label="${Y("online.code.label")}">
        <button class="taste" type="submit">${Y("online.beitreten")}</button>
      </form>
    </div>
    <div data-nur-online hidden>
      <p class="hinweis" data-rolle="online-info"></p>
      <div class="zeile"><button class="taste haupt" data-rolle="einladen">${Y("online.einladen")}</button><button class="taste" data-rolle="aufgeben">${Y("online.aufgeben")}</button></div>
      <div data-rolle="aufgeben-frage" hidden><p>${Y("online.aufgeben.frage")}</p>
        <div class="zeile"><button class="taste gefahr" data-rolle="aufgeben-ja">${Y("online.aufgeben.ja")}</button><button class="taste" data-rolle="aufgeben-nein">${Y("weiterspielen")}</button></div></div>
      <div class="zeile" style="margin-top:8px"><button class="taste" data-rolle="online-verlassen">${Y("online.verlassen")}</button></div>
    </div>
    <div class="gruppe">${Y("partie.gruppe")}</div>
    <div class="zeile" data-rolle="neu-zeile"><button class="taste" data-rolle="neu">${Y("neu")}</button><button class="taste" data-rolle="zuege">${Y("zugliste")}</button></div>
    <div data-rolle="neu-frage" hidden><p>${Y("neu.frage")}</p>
      <div class="zeile"><button class="taste gefahr" data-rolle="neu-ja">${Y("neu.ja")}</button><button class="taste" data-rolle="neu-nein">${Y("abbrechen")}</button></div></div>
    <div data-nur-lokal>
    <div class="gruppe">${Y("gegner.gruppe")}</div>
    ${ru("gegner",by())}
    <p class="hinweis" data-rolle="gegner-hinweis"></p>
    <div class="gruppe">${Y("uhr.gruppe")}</div>
    ${ru("uhr",Sy())}
    </div>
    <div class="gruppe">${Y("ansicht.gruppe")}</div>
    <div class="wahl" data-nur-lokal>${yy().map(([y,S,_])=>`<button data-ansicht="${y}" aria-pressed="false">${S}<small>${_}</small></button>`).join("")}</div>
    <p class="hinweis" data-rolle="ansicht-hinweis" hidden>${Y("ansicht.computer")}</p>
    <div class="zeile" style="margin-top:8px"><button class="taste" data-rolle="ansicht-reset">${Y("ansicht.reset")}</button></div>
    <div class="gruppe">${Y("sprache.gruppe")}</div>
    ${ru("sprache",fs.map(y=>[y,y.toUpperCase()]))}
    <div class="gruppe">${Y("sonstiges")}</div>
    <div class="zeile"><button class="taste" data-rolle="ton"></button><button class="taste" data-rolle="glanz"></button><button class="taste" data-rolle="spiegel"></button><button class="taste" data-rolle="held"></button><button class="taste" data-rolle="vibration"></button><button class="taste" data-rolle="vollbild">${Y("vollbild")}</button></div>
    <div class="zeile" style="margin-top:14px"><button class="taste haupt" data-rolle="schliessen">${Y("weiterspielen")}</button></div>
  </div></div>
  <div class="schleier" id="zuege"><div class="karte" role="dialog" aria-label="${Y("zugliste")}">
    <h2>${Y("zugliste")}</h2><p data-rolle="zuege-leer">${Y("zuege.leer")}</p>
    <ol class="zugliste" data-rolle="zuege-liste"></ol>
    <div class="zeile" style="margin-top:14px"><button class="taste haupt" data-rolle="zuege-zu">${Y("schliessen")}</button></div>
  </div></div>
  <div class="schleier" id="einladung"><div class="karte" role="dialog" aria-label="${Y("einladung.titel")}">
    <h2>${Y("einladung.titel")}</h2>
    <p>${Y("einladung.text",{b:cr.b})}</p>
    <div class="code-gross" data-rolle="code"></div>
    <div class="link-text" data-rolle="link"></div>
    <div class="zeile"><button class="taste haupt" data-rolle="teilen">${Y("einladung.teilen")}</button><button class="taste" data-rolle="kopieren">${Y("einladung.kopieren")}</button></div>
    <p class="hinweis" data-rolle="teilen-status" aria-live="polite"></p>
    <div class="zeile" style="margin-top:12px"><button class="taste" data-rolle="einladung-zu">${Y("fertig")}</button></div>
  </div></div>
  <div class="schleier" id="meldung"><div class="karte" role="alertdialog" aria-label="${Y("hinweis")}">
    <h2></h2><p></p>
    <div class="zeile"><button class="taste haupt" data-rolle="meldung-zu">${Y("ok")}</button></div>
  </div></div>
  <div class="schleier" id="umwandlung"><div class="karte" role="dialog" aria-label="${Y("umwandlung.titel")}">
    <h2>${Y("umwandlung.titel")}</h2><p>${Y("umwandlung.frage")}</p><div class="figuren"></div>
  </div></div>
  <div class="schleier" id="ende"><div class="karte" role="dialog" aria-label="${Y("ende.aria")}">
    <h2></h2><p></p>
    <div class="zeile"><button class="taste haupt" data-rolle="ende-neu">${Y("neu")}</button><button class="taste" data-rolle="ende-zu">${Y("ende.ansehen")}</button></div>
  </div></div>`;let n=(y,S=i)=>S.querySelector(y),s={w:n("#leiste-w"),b:n("#leiste-b")},r=n("#menue"),a=n("#zuege"),o=n("#umwandlung"),l=n("#ende"),c=n("#einladung"),h=n("#meldung"),d=null,u=null,f=()=>!d?.online&&(d?.gegner??"mensch")==="mensch",m=y=>{r.classList.toggle("kopfueber",y),r.classList.add("offen"),e.menue?.(!0)},v=()=>{r.classList.contains("offen")&&(r.classList.remove("offen"),n("[data-rolle=neu-frage]",r).hidden=!0,n("[data-rolle=neu-zeile]",r).hidden=!1,n("[data-rolle=aufgeben-frage]",r).hidden=!0,e.menue?.(!1))};function p(){let y=d?.zuege??[];n("[data-rolle=zuege-leer]",a).hidden=y.length>0;let S=n("[data-rolle=zuege-liste]",a);S.innerHTML=y.map(_=>`<li><span class="nr">${_.nr}.</span><span>${_.w}</span><span>${_.b}</span></li>`).join(""),a.classList.toggle("kopfueber",r.classList.contains("kopfueber")),v(),a.classList.add("offen"),S.scrollTop=S.scrollHeight}for(let y of["w","b"])n("[data-rolle=zurueck]",s[y]).addEventListener("click",()=>e.zurueck()),n("[data-rolle=menue]",s[y]).addEventListener("click",()=>{m(y==="b"&&d?.modus==="gegenueber"&&f())});r.addEventListener("click",y=>{if(y.target===r)return v();let S=y.target.closest("button");if(!S)return;let _=S.dataset;if(_.ansicht)return e.ansicht(_.ansicht);if(_.gegner)return e.gegner(_.gegner);if(_.uhr)return e.uhr(Number(_.uhr));if(_.sprache)return _.sprache===iu()?void 0:e.sprache(_.sprache);switch(_.rolle){case"neu":d?.partieLaeuft?(n("[data-rolle=neu-frage]",r).hidden=!1,n("[data-rolle=neu-zeile]",r).hidden=!0):(v(),e.neu());break;case"neu-ja":v(),e.neu();break;case"neu-nein":n("[data-rolle=neu-frage]",r).hidden=!0,n("[data-rolle=neu-zeile]",r).hidden=!1;break;case"zuege":p();break;case"online-neu":v(),e.onlineErstellen();break;case"einladen":v(),e.einladen();break;case"aufgeben":n("[data-rolle=aufgeben-frage]",r).hidden=!1;break;case"aufgeben-nein":n("[data-rolle=aufgeben-frage]",r).hidden=!0;break;case"aufgeben-ja":v(),e.aufgeben();break;case"online-verlassen":v(),e.onlineVerlassen();break;case"ansicht-reset":e.ansichtZurueck(),v();break;case"ton":e.ton(!d?.ton);break;case"glanz":e.glanz(!d?.glanz);break;case"spiegel":e.spiegel(!d?.spiegel);break;case"held":e.held(!d?.held);break;case"vibration":e.vibration(!d?.vibration);break;case"vollbild":e.vollbild(),v();break;case"schliessen":v();break}}),n("[data-rolle=code-form]",r).addEventListener("submit",y=>{y.preventDefault();let S=n("[data-rolle=code-feld]",r),_=S.value;S.value="",v(),e.onlineBeitreten(_)});let g=y=>{n("[data-rolle=teilen-status]",c).textContent=y},x={geteilt:Y("einladung.geteilt"),kopiert:Y("einladung.kopiert"),abgebrochen:"",fehlgeschlagen:Y("einladung.fehlgeschlagen")};c.addEventListener("click",y=>{let S=y.target.closest("button")?.dataset.rolle;S==="teilen"&&e.teilen().then(_=>g(x[_]??"")),S==="kopieren"&&e.kopieren().then(_=>g(x[_]??"")),(S==="einladung-zu"||y.target===c)&&c.classList.remove("offen")}),h.addEventListener("click",y=>{(y.target===h||y.target.closest("button")?.dataset.rolle==="meldung-zu")&&h.classList.remove("offen")}),a.addEventListener("click",y=>{(y.target===a||y.target.closest("button")?.dataset.rolle==="zuege-zu")&&a.classList.remove("offen")});let T=y=>{o.classList.remove("offen"),u?.(y),u=null};o.addEventListener("click",y=>{let S=y.target.closest("button[data-typ]");(S||y.target===o)&&T(S?S.dataset.typ:null)}),l.addEventListener("click",y=>{let S=y.target.closest("button")?.dataset.rolle;S==="ende-neu"&&(l.classList.remove("offen"),e.neu()),(S==="ende-zu"||y.target===l)&&l.classList.remove("offen")});function w(y,S){let{ende:_,sieger:b,schach:P}=S.status;if(S.zeit)return y===S.zeit?[Y("lage.zeit"),"warnung"]:[Y("lage.gewonnen"),"sieg"];let C=S.online;if(C?.aufgegeben)return y===C.aufgegeben?[Y("lage.aufgegeben"),"warnung"]:[Y("lage.gewonnen"),"sieg"];if(C&&!_){if(y===C.farbe)return S.amZug!==y?[C.wartet?Y("lage.du.sendet"):Y("lage.du"),""]:P?[Y("lage.du.schach"),"warnung"]:[Y("lage.du.amzug"),""];if(C.netzFehler)return[Y("lage.netz"),"warnung"];if(!C.gegnerBeigetreten)return[Y("lage.wartet"),""];let I=C.gegnerDa?Y("lage.online"):Y("lage.offline");return S.amZug!==y?[Y("lage.freund",{da:I}),""]:[P?Y("lage.freund.schach",{da:I}):Y("lage.freund.amzug",{da:I}),P?"warnung":""]}if(_==="matt")return y===b?[Y("lage.matt.sieg"),"sieg"]:[Y("lage.matt"),"warnung"];if(_==="patt")return[Y("lage.patt"),""];if(_)return[Y("lage.remis"),""];let D=S.gegner!=="mensch"&&y==="b";return S.amZug!==y?[D?Y("lage.computer",{stufe:Y(`stufe.${S.gegner}`)}):"",""]:D?P?[Y("lage.denkt.schach"),"warnung"]:[Y("lage.denkt"),""]:P?[Y("lage.schach"),"warnung"]:[Y("lage.amzug"),""]}return{aktualisiere(y){d=y;let S=!!(y.status.ende||y.zeit);for(let P of["w","b"]){let C=s[P],D=P==="w"?"b":"w";C.classList.toggle("am-zug",!S&&y.amZug===P);let[I,W]=w(P,y),L=n("[data-rolle=lage]",C);L.textContent=I,L.className=`lage ${W}`,n("[data-rolle=beute]",C).innerHTML=y.geschlagen[P].map(Z=>`<img src="${y.bilder?.[D]?.[Z]??""}" alt="${Jf[Z]}">`).join("");let X=P==="w"?y.vorteil:-y.vorteil;n("[data-rolle=plus]",C).textContent=X>0?`+${X}`:"",n("[data-rolle=zurueck]",C).disabled=!y.kannZurueck}s.b.classList.toggle("kopfueber",y.modus==="gegenueber"&&f()),i.classList.toggle("getauscht",y.online?.farbe==="b");for(let P of r.querySelectorAll("[data-nur-lokal]"))P.hidden=!!y.online;for(let P of r.querySelectorAll("[data-nur-online]"))P.hidden=!y.online;y.online?(n("[data-rolle=online-info]",r).textContent=Y("online.info",{code:y.online.code,name:cr[y.online.farbe]}),n("[data-rolle=neu]",r).textContent=Y("neu.runde")):n("[data-rolle=neu]",r).textContent=Y("neu");let _=(P,C)=>{for(let D of r.querySelectorAll(`[data-${P}]`))D.setAttribute("aria-pressed",String(D.dataset[P]===String(C)))};_("ansicht",y.modus),_("gegner",y.gegner),_("uhr",y.uhr),_("sprache",iu()),n("[data-rolle=gegner-hinweis]",r).textContent=f()?Y("hinweis.zwei"):Y("hinweis.computer",{w:cr.w,b:cr.b}),n("[data-rolle=ansicht-hinweis]",r).hidden=f()||y.modus==="frei",n("[data-rolle=ton]",r).textContent=y.ton?Y("ton.an"):Y("ton.aus"),n("[data-rolle=glanz]",r).textContent=y.glanz?Y("glanz.an"):Y("glanz.aus"),n("[data-rolle=spiegel]",r).textContent=y.spiegel?Y("spiegel.an"):Y("spiegel.aus"),n("[data-rolle=held]",r).textContent=y.held?Y("held.an"):Y("held.aus");let b=n("[data-rolle=vibration]",r);b.hidden=y.vibration===null,b.textContent=y.vibration?Y("vibration.an"):Y("vibration.aus"),S||l.classList.remove("offen")},zeigeUhr(y){for(let S of["w","b"]){let _=n("[data-rolle=uhr]",s[S]);if(_.hidden=!y,!y)continue;let b=$f(y[S]);_.textContent!==b&&(_.textContent=b),_.classList.toggle("laeuft",y.laeuft===S),_.classList.toggle("knapp",y[S]<3e4)}},frageUmwandlung(y,S){return u?.(null),n(".figuren",o).innerHTML=["q","r","b","n"].map(_=>`<button data-typ="${_}"><img src="${d?.bilder?.[y]?.[_]??""}" alt="">${Jf[_]}</button>`).join(""),o.classList.toggle("kopfueber",S),o.classList.add("offen"),new Promise(_=>{u=_})},brichUmwandlungAb(){u&&T(null)},zeigeEinladung({link:y}){let S=y.slice(y.lastIndexOf("#")+1);n("[data-rolle=code]",c).textContent=S,n("[data-rolle=link]",c).textContent=y,g(""),c.classList.add("offen")},meldung(y,S){n("h2",h).textContent=y,n("p",h).textContent=S,h.classList.add("offen")},kino(y,S=0){let _=n("#kino");for(let b of t.splice(0))clearTimeout(b);if(!y){_.classList.remove("an","titel-an");return}n("h1",_).textContent=y.titel,n("p",_).textContent=y.text??"",_.classList.toggle("klein",!!y.klein),_.classList.toggle("kopfueber",!!y.kopfueber),_.classList.add("an"),t.push(setTimeout(()=>_.classList.add("titel-an"),450),setTimeout(()=>_.classList.remove("titel-an"),Math.max(900,S-1e3)),setTimeout(()=>_.classList.remove("an"),Math.max(1200,S-350)))},vorspann(y,S){let _=n("#kino");for(let b of t.splice(0))clearTimeout(b);_.classList.remove("titel-an"),_.classList.add("an");for(let b of y)t.push(setTimeout(()=>{n("h1",_).textContent=b.titel??"",n("p",_).textContent=b.text??"",_.classList.add("titel-an")},b.ab),setTimeout(()=>_.classList.remove("titel-an"),b.bis));t.push(setTimeout(()=>_.classList.remove("an"),Math.max(1200,S-350)))},zeigeEnde(y,S,_){n("h2",l).textContent=y,n("p",l).textContent=S,l.classList.toggle("kopfueber",_),l.classList.add("offen")},raender(){return{oben:s.b.offsetHeight,unten:s.w.offsetHeight}},get menueOffen(){return r.classList.contains("offen")},get dialogOffen(){return[r,a,o,l,c,h].some(y=>y.classList.contains("offen"))}}}var fc=null,pc=null,Ca=null;function lu(){try{return fc??=new(window.AudioContext||window.webkitAudioContext),fc.state==="suspended"&&fc.resume(),fc}catch{return null}}function My(i){if(Ca)return Ca;Ca=i.createBuffer(1,i.sampleRate,i.sampleRate);let e=Ca.getChannelData(0),t=7;for(let n=0;n<e.length;n++)e[n]=(t=t*16807%2147483647)/2147483647*2-1;return Ca}function wy(i){if(pc)return pc;let e=i.createDynamicsCompressor();e.threshold.value=-14,e.ratio.value=5,e.release.value=.18,e.connect(i.destination);let t=i.createGain();t.connect(e);let n=i.createConvolver(),s=Math.floor(i.sampleRate*1.5),r=i.createBuffer(2,s,i.sampleRate);for(let o=0;o<2;o++){let l=r.getChannelData(o),c=11+o*97,h=0;for(let d=0;d<s;d++){let u=(c=c*16807%2147483647)/2147483647*2-1,f=d/s;h+=(u-h)*(.55-.42*f),l[d]=h*(1-f)**3.2}}n.buffer=r;let a=i.createGain();return a.gain.value=.5,n.connect(a).connect(e),pc={trocken:t,hall:n},pc}var Ra=class{constructor(e,t=.02,n=.35){this.c=e,this.t0=e.currentTime+t,this.bus=e.createGain();let{trocken:s,hall:r}=wy(e);this.bus.connect(s),this.senden=e.createGain(),this.senden.gain.value=n,this.bus.connect(this.senden).connect(r)}#e(e,t,n,s){let r=this.c.createGain(),a=this.t0+Math.max(0,e);return r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(Math.max(2e-4,n),a+Math.max(.002,s*t)),r.gain.exponentialRampToValueAtTime(1e-4,a+t),r.connect(this.bus),[r,a]}rausch(e,t,n,s,r,{q:a=1,an:o=.5,beben:l=0,art:c="bandpass"}={}){let{c:h}=this,[d,u]=this.#e(e,t,r,o),f=h.createBufferSource();f.buffer=My(h),f.loop=!0;let m=h.createBiquadFilter();m.type=c,m.Q.value=a,m.frequency.setValueAtTime(n,u),m.frequency.exponentialRampToValueAtTime(s,u+t);let v=m;l&&(v=this.#n(m,l,u,t)),f.connect(m),v.connect(d),f.start(u,e*7.3%.9),f.stop(u+t+.05)}#n(e,t,n,s){let r=this.c.createGain();r.gain.value=.55;let a=this.c.createOscillator(),o=this.c.createGain();return a.frequency.value=t,o.gain.value=.45,a.connect(o).connect(r.gain),a.start(n),a.stop(n+s+.05),e.connect(r),r}klang(e,t,n,s,r,a,{an:o=.02,tief:l=0,beben:c=0}={}){let{c:h}=this,[d,u]=this.#e(e,t,a,o),f=h.createOscillator();f.type=n,f.frequency.setValueAtTime(s,u),r!==s&&f.frequency.exponentialRampToValueAtTime(r,u+t);let m=f;if(l){let v=h.createBiquadFilter();v.type="lowpass",v.frequency.value=l,m=f.connect(v)}c&&(m=this.#n(m,c,u,t)),m.connect(d),f.start(u),f.stop(u+t+.05)}wumms(e,t=.5,n=120,s=28,r=.7){this.klang(e,r,"sine",n,s,t,{an:.004}),this.rausch(e,Math.min(.3,r*.4),1500,180,t*.55,{an:.01,q:.5,art:"lowpass"})}metall(e,t,n,s){for(let[r,a,o]of[[1,1,1],[1.51,.7,.8],[2.34,.6,.62],[3.17,.42,.45],[4.6,.3,.3],[6.1,.2,.2]])this.klang(e,t*o,"sine",n*r,n*r*.997,s*a*.4,{an:.004})}glocke(e,t,n=.1,s=.9){this.klang(e,s,"sine",t,t,n,{an:.005}),this.klang(e,s*.5,"sine",t*2.76,t*2.76,n*.35,{an:.005})}splitter(e,t=.07,n=12,s=.4){let r=3+n,a=()=>(r=r*16807%2147483647)/2147483647;this.rausch(e,.12,4200,1800,t*1.6,{an:.02,q:.7});for(let o=0;o<n;o++){let l=1800+a()*4200;this.klang(e+a()**1.6*s,.05+a()*.09,"triangle",l,l*.82,t*(.3+a()*.7),{an:.01})}}akkord(e,t,n,s,r=0){t.forEach((a,o)=>{this.klang(e+o*r,n,"sawtooth",a,a,s,{an:.12,tief:1500}),this.klang(e+o*r,n,"sawtooth",a*1.004,a*1.004,s*.7,{an:.12,tief:1100})})}stopp(){try{this.bus.gain.setTargetAtTime(0,this.c.currentTime,.05),setTimeout(()=>{this.bus.disconnect(),this.senden.disconnect()},500)}catch{}}};function Wi(i,e,t=0,n=1){let s=(a,o,l)=>i.rausch(t+a,.035,o,o*.6,l*n,{an:.03,q:1.4}),r=(a,o,l,c)=>i.klang(t+a,l,"sine",o,o*.5,c*n,{an:.01});switch(e){case"n":s(0,1300,.34),r(0,230,.07,.24),s(.085,1050,.4),r(.085,180,.1,.3);break;case"b":s(0,2300,.26),r(0,200,.09,.24),i.glocke(t+.01,1175,.03*n,.6);break;case"r":s(0,900,.42),r(0,120,.2,.5),i.rausch(t,.22,260,90,.3*n,{an:.03,q:.8});break;case"q":s(0,2e3,.3),r(0,170,.12,.32),i.glocke(t+.01,1568,.026*n,.7),i.glocke(t+.06,2093,.02*n,.7);break;case"k":s(0,1100,.38),r(0,105,.22,.5),i.metall(t+.01,.5,620,.03*n);break;default:s(0,1700,.3),r(0,240,.07,.24)}}var Ey={p(i,e){for(let t=0;t<5;t++)Wi(i,"p",e.anlauf+t*.1,.55);i.rausch(e.zeitlupe,e.sturz-e.zeitlupe,900,260,.1,{an:.7}),i.rausch(e.sturz,.18,500,4200,.3,{an:.8}),i.wumms(e.einschlag,.55,210,48,.32),i.rausch(e.einschlag,.07,2600,900,.5,{an:.02,q:.6}),i.klang(e.einschlag+.04,e.flug*.9,"sine",420,1900,.06,{an:.2})},r(i,e){i.rausch(0,e.zeitlupe+.1,70,170,.5,{an:.6,q:1.2,beben:17}),i.klang(e.zeitlupe-.1,e.sturz-e.zeitlupe+.15,"sine",48,40,.3,{an:.4}),i.klang(e.sturz-.1,e.einschlag-e.sturz+.1,"sine",1500,320,.09,{an:.7}),i.rausch(e.sturz,e.einschlag-e.sturz,500,3e3,.25,{an:.9}),i.wumms(e.einschlag,.95,95,21,1.4),i.rausch(e.einschlag,.7,900,130,.6,{an:.01,q:.4,art:"lowpass"});for(let t=0;t<11;t++)i.rausch(e.einschlag+.16+t*.075+t%3*.02,.06,1500-t*70,500,.2*(1-t/13),{an:.03,q:2})},n(i,e){[0,.09,.2].forEach((t,n)=>Wi(i,"n",Math.max(0,e.anlauf-.32)+t,.5+n*.12)),i.rausch(e.anlauf,e.zeitlupe-e.anlauf+.1,300,2100,.2,{an:.6}),i.metall(e.zeitlupe,1,1480,.07),i.rausch(e.sturz-.05,e.einschlag-e.sturz+.08,700,4400,.26,{an:.85}),i.metall(e.einschlag,.7,520,.26),i.wumms(e.einschlag,.65,130,34,.7),Wi(i,"n",e.einschlag+.1,.9)},b(i,e){for(let[t,n]of[[220,.05],[329.6,.045],[440,.04],[554.4,.03],[221.5,.04],[441.8,.03]])i.klang(0,e.einschlag+.5,"triangle",t,t,n,{an:.75,tief:1800,beben:5.2});i.rausch(e.anlauf*.5,e.einschlag-e.anlauf*.5,500,5200,.14,{an:.92,q:6}),i.klang(e.anlauf,e.einschlag-e.anlauf,"sine",300,1760,.05,{an:.9}),i.wumms(e.einschlag,.4,160,50,.6),i.klang(e.einschlag,.62,"sawtooth",110,104,.17,{an:.05,tief:2600,beben:26}),i.klang(e.einschlag,.62,"sawtooth",221,208,.1,{an:.05,tief:3600,beben:31}),i.rausch(e.einschlag,.65,5200,3200,.14,{an:.05,q:.8}),[880,988,1109,1319,1480,1760,1976,2217,2637].forEach((t,n)=>i.glocke(e.einschlag+.35+n*.075,t,.055,.9)),i.rausch(e.einschlag+.6,.5,700,2400,.1,{an:.5})},q(i,e){[523,587,659,784,880,1047,1175,1319,1568,1760].forEach((t,n)=>i.glocke(.05+n*((e.zeitlupe-.05)/10),t,.05,.8)),i.rausch(e.anlauf,e.einschlag-e.anlauf,500,1900,.2,{an:.8,beben:8,q:1.6}),i.wumms(e.einschlag,.5,170,44,.55),i.rausch(e.einschlag,e.flug+.1,450,3400,.26,{an:.6,beben:11,q:1.8}),[1760,1568,1319,1175,1047,1319,1568,1760,2093,2637].forEach((t,n)=>i.glocke(e.einschlag+.08+n*(e.flug/11),t,.045,.7)),i.wumms(e.einschlag+e.flug,.35,220,60,.4)},k(i,e){i.metall(.12,1.3,1180,.13),i.rausch(.1,.5,2400,6400,.08,{an:.4,q:3});for(let t of[65.4,98,130.8])i.klang(.25,e.sturz-.2,"sawtooth",t,t,.12,{an:.85,tief:620});i.rausch(e.sturz,e.einschlag-e.sturz+.02,700,6e3,.42,{an:.9}),i.metall(e.einschlag,.9,760,.24),i.rausch(e.einschlag,.16,7600,3e3,.4,{an:.02,q:.7}),i.wumms(e.einschlag,.8,115,26,.95),Wi(i,"r",e.einschlag+e.flug*.55,.5),Wi(i,"r",e.einschlag+e.flug*.72,.45)}};function Ty(i,{typ:e,zeiten:t}){let n=Object.fromEntries(Object.entries(t).map(([a,o])=>[a,o/1e3])),s=new Ra(i,.03,.45);Ey[e]?.(s,n),e!=="b"&&s.splitter(n.einschlag+(e==="r"?.05:n.flug),.075,14);let r={p:[523.3,784],n:[392,523.3,784],b:[440,554.4,659.3],r:[261.6,392,523.3],q:[523.3,659.3,784,1046.5],k:[261.6,392,523.3,659.3]}[e];return s.akkord(n.jubel,r,.7,.05,.06),s}function Ay(i,e,t){let n=e/1e3,s=new Ra(i,.05,.5);for(let[r,a]of[[55,.09],[55.2,.09],[82.4,.07],[110.2,.06],[164.6,.045]])s.klang(0,n,"sawtooth",r,r,a,{an:.55,tief:700});s.klang(n*.3,n*.65,"sawtooth",220,220,.03,{an:.7,tief:1600});for(let[r,a]of[[.35,.9],[.8,1.4]])s.rausch(n*r-a/2,a,300,2600,.2,{an:.5,q:1.2});for(let{ms:r,schwer:a}of t){let o=r/1e3;a?s.wumms(o,.42,130,40,.34):Wi(s,"p",o,.45)}return s.akkord(n*.42,[261.6,329.6,392,523.3],2.6,.045,.07),s.wumms(n*.42,.45,90,30,1),s}var au=null,ou=null;function mc(i,e=.18){let t=lu();if(t)try{i(new Ra(t,.005,e))}catch{}}function np(i){let e=lu();if(!e||e.state!=="running")return null;try{return i(e)}catch{return null}}var Yt={an:!0,wecken(){this.an&&lu()},zug(i="p"){this.an&&mc(e=>Wi(e,i))},schlag(i="p"){this.an&&mc(e=>{e.wumms(0,.4,170,50,.3),Wi(e,i,.05),e.splitter(.04,.05,9,.25)},.3)},schach(){this.an&&mc(i=>{i.wumms(0,.3,110,45,.5),i.metall(0,.8,660,.09),i.klang(.02,.5,"sawtooth",311,311,.05,{tief:1300}),i.klang(.16,.6,"sawtooth",294,294,.05,{tief:1300})},.5)},intro(i,e=[]){this.an&&(this.introStopp(),au=np(t=>Ay(t,i,e)))},introStopp(){au?.stopp(),au=null},held(i){this.an&&(this.heldStopp(),ou=np(e=>Ty(e,i)))},heldStopp(){ou?.stopp(),ou=null},ende(){this.an&&mc(i=>{i.wumms(0,.5,100,34,.9),i.akkord(.02,[261.6,392,523.3],.5,.06),i.akkord(.42,[349.2,440,698.5],.5,.06),i.akkord(.84,[392,523.3,659.3,784],1.7,.06),i.metall(.84,1.8,900,.05)},.55)}};var cu=typeof navigator<"u"&&typeof navigator.vibrate=="function",Cy={p:[["anlauf",0,[8,90,8,90,8]],["einschlag",0,[45]]],r:[["anlauf",0,[14,40,14,40,18,40,22]],["einschlag",0,[160,40,70,40,30]]],n:[["anlauf",-260,[14,70,14,90,20]],["einschlag",0,[80,60,25]]],b:[["einschlag",0,[12,18,12,18,14,18,16,18,18,18,20,18,22]]],q:[["anlauf",0,[8,110,8,110,8,110,8]],["einschlag",0,[55,60,14,60,14,60,14]]],k:[["anlauf",0,[20]],["einschlag",0,[120,50,40]]]},ip=[];function ps(i){try{navigator.vibrate(i)}catch{}}var Cn={an:!0,moeglich:cu,get aktiv(){return this.an&&cu},tipp(){this.aktiv&&ps(9)},zug(i){this.aktiv&&ps(i==="n"?[12,60,14]:{p:12,b:14,r:26,q:20,k:24}[i]??12)},schlag(){this.aktiv&&ps([40,30,15])},schach(){this.aktiv&&ps([35,60,35])},ende(){this.aktiv&&ps([60,80,60,80,160])},held({typ:i,zeiten:e}){this.aktiv&&(this.stopp(),ip=Cy[i].map(([t,n,s])=>setTimeout(()=>ps(s),Math.max(0,e[t]+n))))},stopp(){for(let i of ip.splice(0))clearTimeout(i);cu&&ps(0)}};var vc={leicht:{tiefe:1,ruhe:0,streuung:90},mittel:{tiefe:2,ruhe:2,streuung:0,eroeffnung:12},schwer:{tiefe:4,ruhe:3,streuung:0,eroeffnung:8,zeit:1200}},gc={p:100,n:320,b:330,r:500,q:900,k:0},ap=1e5,sp=i=>"abcdefgh"[i&7]+(8-(i>>4));function Ry(i){let e=i._board,t=0;for(let n=0;n<120;n++){if(n&136){n+=7;continue}let s=e[n];if(!s)continue;let r=n&7,a=n>>4,o=Math.abs(r-3.5)+Math.abs(a-3.5),l=gc[s.type];if(s.type==="p"){let c=s.color==="w"?6-a:a-1;l+=c*7+(r>1&&r<6?c*3:0)}else s.type==="n"||s.type==="b"?l+=(5-o)*7:s.type==="q"?l+=(5-o)*2:s.type==="k"&&(l+=(o-4)*5);t+=s.color==="w"?l:-l}return t}var rp=i=>(i.captured?10*gc[i.captured]-gc[i.piece]+1e3:0)+(i.promotion?gc[i.promotion]:0),hu=i=>i.sort((e,t)=>rp(t)-rp(e)),_c=class extends Error{};function op(i){if((++i.knoten&255)===0&&i.jetzt()>=i.ende)throw new _c}function lp(i,e,t,n,s){op(s);let r=Ry(i)*(i._turn==="w"?1:-1);if(n===0||r>=t)return r;r>e&&(e=r);for(let a of hu(i._moves({legal:!0}).filter(o=>o.captured))){i._makeMove(a);let o=-lp(i,-t,-e,n-1,s);if(i._undoMove(),o>=t)return o;o>e&&(e=o)}return e}function cp(i,e,t,n,s,r,a){op(a);let o=i._moves({legal:!0});if(o.length===0)return i.isCheck()?-ap+s:0;if(e===0)return lp(i,t,n,r,a);for(let l of hu(o)){i._makeMove(l);let c=-cp(i,e-1,-n,-t,s+1,r,a);if(i._undoMove(),c>=n)return c;c>t&&(t=c)}return t}function Py(i,e,t,n,s,r){let a=new Pn(i),o=[],l=-1/0;for(let c of e){a._makeMove(c);let h=-cp(a,t-1,-1/0,-(l-n-1),1,s,r);a._undoMove(),o.push({m:c,wert:h}),h>l&&(l=h)}return o.sort((c,h)=>h.wert-c.wert)}function hp(i,e=vc.mittel,t=Math.random,n=Date.now){let s=hu(new Pn(i)._moves({legal:!0}));if(s.length===0)return null;let r=Number(i.split(" ")[5])||1,a=(e.streuung??0)+(r<=6?e.eroeffnung??0:0),o=e.zeit==null?1/0:n()+e.zeit,l=null;for(let u=1;u<=e.tiefe;u++){let f={knoten:0,jetzt:n,ende:u===1?1/0:o};try{l=Py(i,s,u,a,e.ruhe,f)}catch(m){if(!(m instanceof _c))throw m;break}if(s=l.map(m=>m.m),l[0].wert>ap-1e3||n()>=o)break}let c=l.filter(u=>u.wert>=l[0].wert-a),h=c[Math.min(c.length-1,Math.floor(t()*c.length))].m,d={von:sp(h.from),nach:sp(h.to)};return h.promotion&&(d.umwandlung=h.promotion),d}var xc=class{#e;#n=null;#t=!1;#s=0;#r=null;constructor(e="ki-worker.js"){this.#e=e}get mitWorker(){return!this.#t}denke(e,t){return this.abbrechen(),new Promise(n=>{if(this.#r={nr:++this.#s,fen:e,stufe:t,fertig:n},this.#t)return this.#l();try{this.#n??=this.#i(),this.#n.postMessage({nr:this.#r.nr,fen:e,stufe:t})}catch{this.#t=!0,this.#l()}})}abbrechen(){this.#r&&(this.#y(this.#r.nr,null),this.#n?.terminate(),this.#n=null)}#y(e,t){if(this.#r?.nr!==e)return;let{fertig:n}=this.#r;this.#r=null,n(t)}#i(){let e=new Worker(this.#e);return e.onmessage=t=>this.#y(t.data?.nr,t.data?.zug??null),e.onerror=t=>{t.preventDefault?.(),this.#t=!0,e.terminate(),this.#n===e&&(this.#n=null),this.#r&&this.#l()},e}#l(){let{nr:e,fen:t,stufe:n}=this.#r;setTimeout(()=>{if(this.#r?.nr!==e)return;let s=null;try{s=hp(t,vc[n]??vc.mittel)}catch{}this.#y(e,s)},30)}};function up(i,e){let t=[];for(let n=0;n<i.length;n+=2)t.push({nr:n/2+1,w:su(i[n],e),b:i[n+1]?su(i[n+1],e):""});return t}var uu=class{constructor(){}static detectEnvironment(){var e;if(typeof WebSocket<"u")return{type:"native",wsConstructor:WebSocket};let t=globalThis;if(typeof globalThis<"u"&&typeof t.WebSocket<"u")return{type:"native",wsConstructor:t.WebSocket};let n=typeof global<"u"?global:void 0;if(n&&typeof n.WebSocket<"u")return{type:"native",wsConstructor:n.WebSocket};if(typeof globalThis<"u"&&typeof t.WebSocketPair<"u"&&typeof globalThis.WebSocket>"u")return{type:"cloudflare",error:"Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",workaround:"Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."};if(typeof globalThis<"u"&&t.EdgeRuntime||typeof navigator<"u"&&(!((e=navigator.userAgent)===null||e===void 0)&&e.includes("Vercel-Edge")))return{type:"unsupported",error:"Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",workaround:"Use serverless functions or a different deployment target for WebSocket functionality."};let s=globalThis.process;if(s){let r=s.versions;if(r&&r.node)return{type:"unsupported",error:"Node.js detected but native WebSocket not found.",workaround:"Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option."}}return{type:"unsupported",error:"Unknown JavaScript runtime without WebSocket support.",workaround:"Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."}}static getWebSocketConstructor(){let e=this.detectEnvironment();if(e.wsConstructor)return e.wsConstructor;let t=e.error||"WebSocket not supported in this environment.";throw e.workaround&&(t+=`

Suggested solution: ${e.workaround}`),new Error(t)}static isWebSocketSupported(){try{return this.detectEnvironment().type==="native"}catch{return!1}}},du=uu;var dp="2.120.0";var fp=`realtime-js/${dp}`,yc="1.0.0",fu="2.0.0",pp=fu;var mp=1e4,gp=15e3,_p=1e4;var vp=100;var Kn={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},bc={close:"phx_close",error:"phx_error",join:"phx_join",reply:"phx_reply",leave:"phx_leave",access_token:"access_token"};var Pa={connecting:"connecting",open:"open",closing:"closing",closed:"closed"};var Sc=class i{constructor(e){this.HEADER_LENGTH=1,this.USER_BROADCAST_PUSH_META_LENGTH=6,this.KINDS={userBroadcastPush:3,userBroadcast:4},this.BINARY_ENCODING=0,this.JSON_ENCODING=1,this.BROADCAST_EVENT="broadcast",this.allowedMetadataKeys=i.DEFAULT_METADATA_KEYS,this.allowedMetadataKeys=e??i.DEFAULT_METADATA_KEYS}encode(e,t){if(e.event===this.BROADCAST_EVENT&&!(e.payload instanceof ArrayBuffer)&&typeof e.payload.event=="string")return t(this._binaryEncodeUserBroadcastPush(e));let n=[e.join_ref,e.ref,e.topic,e.event,e.payload];return t(JSON.stringify(n))}_binaryEncodeUserBroadcastPush(e){var t;return this._isArrayBuffer((t=e.payload)===null||t===void 0?void 0:t.payload)?this._encodeBinaryUserBroadcastPush(e):this._encodeJsonUserBroadcastPush(e)}_encodeBinaryUserBroadcastPush(e){var t,n;let s=(n=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&n!==void 0?n:new ArrayBuffer(0);return this._encodeUserBroadcastPush(e,this.BINARY_ENCODING,s)}_encodeJsonUserBroadcastPush(e){var t,n;let s=(n=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&n!==void 0?n:{},a=new TextEncoder().encode(JSON.stringify(s)).buffer;return this._encodeUserBroadcastPush(e,this.JSON_ENCODING,a)}_encodeUserBroadcastPush(e,t,n){var s,r;let a=new TextEncoder,o=a.encode(e.topic),l=a.encode((s=e.ref)!==null&&s!==void 0?s:""),c=a.encode((r=e.join_ref)!==null&&r!==void 0?r:""),h=a.encode(e.payload.event),d=this.allowedMetadataKeys?this._pick(e.payload,this.allowedMetadataKeys):{},u=a.encode(Object.keys(d).length===0?"":JSON.stringify(d));if(c.length>255)throw new Error(`joinRef length ${c.length} exceeds maximum of 255`);if(l.length>255)throw new Error(`ref length ${l.length} exceeds maximum of 255`);if(o.length>255)throw new Error(`topic length ${o.length} exceeds maximum of 255`);if(h.length>255)throw new Error(`userEvent length ${h.length} exceeds maximum of 255`);if(u.length>255)throw new Error(`metadata length ${u.length} exceeds maximum of 255`);let f=this.USER_BROADCAST_PUSH_META_LENGTH+c.length+l.length+o.length+h.length+u.length,m=new ArrayBuffer(this.HEADER_LENGTH+f),v=new DataView(m),p=new Uint8Array(m),g=0;v.setUint8(g++,this.KINDS.userBroadcastPush),v.setUint8(g++,c.length),v.setUint8(g++,l.length),v.setUint8(g++,o.length),v.setUint8(g++,h.length),v.setUint8(g++,u.length),v.setUint8(g++,t),p.set(c,g),g+=c.length,p.set(l,g),g+=l.length,p.set(o,g),g+=o.length,p.set(h,g),g+=h.length,p.set(u,g),g+=u.length;var x=new Uint8Array(m.byteLength+n.byteLength);return x.set(new Uint8Array(m),0),x.set(new Uint8Array(n),m.byteLength),x.buffer}decode(e,t){if(this._isArrayBuffer(e)){let n=this._binaryDecode(e);return t(n)}if(typeof e=="string"){let n=JSON.parse(e),[s,r,a,o,l]=n;return t({join_ref:s,ref:r,topic:a,event:o,payload:l})}return t({})}_binaryDecode(e){let t=new DataView(e),n=t.getUint8(0),s=new TextDecoder;if(n===this.KINDS.userBroadcast)return this._decodeUserBroadcast(e,t,s)}_decodeUserBroadcast(e,t,n){let s=t.getUint8(1),r=t.getUint8(2),a=t.getUint8(3),o=t.getUint8(4),l=this.HEADER_LENGTH+4,c=n.decode(e.slice(l,l+s));l=l+s;let h=n.decode(e.slice(l,l+r));l=l+r;let d=n.decode(e.slice(l,l+a));l=l+a;let u=e.slice(l,e.byteLength),f=o===this.JSON_ENCODING?JSON.parse(n.decode(u)):u,m={type:this.BROADCAST_EVENT,event:h,payload:f};return a>0&&(m.meta=JSON.parse(d)),{join_ref:null,ref:null,topic:c,event:this.BROADCAST_EVENT,payload:m}}_isArrayBuffer(e){var t;return e instanceof ArrayBuffer||((t=e?.constructor)===null||t===void 0?void 0:t.name)==="ArrayBuffer"}_pick(e,t){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).filter(([n])=>t.includes(n)))}};Sc.DEFAULT_METADATA_KEYS=["persist"];var xp=Sc;var yt;(function(i){i.abstime="abstime",i.bool="bool",i.date="date",i.daterange="daterange",i.float4="float4",i.float8="float8",i.int2="int2",i.int4="int4",i.int4range="int4range",i.int8="int8",i.int8range="int8range",i.json="json",i.jsonb="jsonb",i.money="money",i.numeric="numeric",i.oid="oid",i.reltime="reltime",i.text="text",i.time="time",i.timestamp="timestamp",i.timestamptz="timestamptz",i.timetz="timetz",i.tsrange="tsrange",i.tstzrange="tstzrange"})(yt||(yt={}));var mu=(i,e,t={})=>{var n;let s=(n=t.skipTypes)!==null&&n!==void 0?n:[];return e?Object.keys(e).reduce((r,a)=>(r[a]=Iy(a,i,e,s),r),{}):{}},Iy=(i,e,t,n)=>{let s=e.find(o=>o.name===i),r=s?.type,a=t[i];return r&&!n.includes(r)?yp(r,a):pu(a)},yp=(i,e)=>{if(i.charAt(0)==="_"){let t=i.slice(1,i.length);return Uy(e,t)}switch(i){case yt.bool:return Ly(e);case yt.float4:case yt.float8:case yt.int2:case yt.int4:case yt.int8:case yt.numeric:case yt.oid:return Dy(e);case yt.json:case yt.jsonb:return Ny(e);case yt.timestamp:return Fy(e);case yt.abstime:case yt.date:case yt.daterange:case yt.int4range:case yt.int8range:case yt.money:case yt.reltime:case yt.text:case yt.time:case yt.timestamptz:case yt.timetz:case yt.tsrange:case yt.tstzrange:return pu(e);default:return pu(e)}},pu=i=>i,Ly=i=>{switch(i){case"t":return!0;case"f":return!1;default:return i}},Dy=i=>{if(typeof i=="string"){let e=parseFloat(i);if(!Number.isNaN(e))return e}return i},Ny=i=>{if(typeof i=="string")try{return JSON.parse(i)}catch{return i}return i},Uy=(i,e)=>{if(typeof i!="string")return i;let t=i.length-1,n=i[t];if(i[0]==="{"&&n==="}"){let r,a=i.slice(1,t);try{r=JSON.parse("["+a+"]")}catch{r=a?a.split(","):[]}return r.map(o=>yp(e,o))}return i},Fy=i=>typeof i=="string"?i.replace(" ","T"):i,Mc=i=>{let e=new URL(i);return e.protocol=e.protocol.replace(/^ws/i,"http"),e.pathname=e.pathname.replace(/\/+$/,"").replace(/\/socket\/websocket$/i,"").replace(/\/socket$/i,"").replace(/\/websocket$/i,""),e.pathname===""||e.pathname==="/"?e.pathname="/api/broadcast":e.pathname=e.pathname+"/api/broadcast",e.href};var dr=i=>typeof i=="function"?i:function(){return i},ky=typeof self<"u"?self:null,ur=typeof window<"u"?window:null,Jn=ky||ur||globalThis,By="2.0.0",zy=1e4,Vy=1e3,Gy=100,Qn={connecting:0,open:1,closing:2,closed:3},mn={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},yi={close:"phx_close",error:"phx_error",join:"phx_join",reply:"phx_reply",leave:"phx_leave"},gu={longpoll:"longpoll",websocket:"websocket"},Hy={complete:4},_u="base64url.bearer.phx.",wc=class{constructor(i,e,t,n){this.channel=i,this.event=e,this.payload=t||function(){return{}},this.receivedResp=null,this.timeout=n,this.timeoutTimer=null,this.recHooks=[],this.sent=!1,this.ref=void 0}resend(i){this.timeout=i,this.reset(),this.send()}send(){this.hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload(),ref:this.ref,join_ref:this.channel.joinRef()}))}receive(i,e){return this.hasReceived(i)&&e(this.receivedResp.response),this.recHooks.push({status:i,callback:e}),this}reset(){this.cancelRefEvent(),this.ref=null,this.refEvent=null,this.receivedResp=null,this.sent=!1}destroy(){this.cancelRefEvent(),this.cancelTimeout()}matchReceive({status:i,response:e,_ref:t}){this.recHooks.filter(n=>n.status===i).forEach(n=>n.callback(e))}cancelRefEvent(){this.refEvent&&this.channel.off(this.refEvent)}cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=null}startTimeout(){this.timeoutTimer&&this.cancelTimeout(),this.ref=this.channel.socket.makeRef(),this.refEvent=this.channel.replyEventName(this.ref),this.channel.on(this.refEvent,i=>{this.cancelRefEvent(),this.cancelTimeout(),this.receivedResp=i,this.matchReceive(i)}),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}hasReceived(i){return this.receivedResp&&this.receivedResp.status===i}trigger(i,e){this.channel.trigger(this.refEvent,{status:i,response:e})}},bp=class{constructor(i,e){this.callback=i,this.timerCalc=e,this.timer=void 0,this.tries=0}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}},Wy=class{constructor(i,e,t){this.state=mn.closed,this.topic=i,this.params=dr(e||{}),this.socket=t,this.bindings=[],this.bindingRef=0,this.timeout=this.socket.timeout,this.joinedOnce=!1,this.joinPush=new wc(this,yi.join,this.params,this.timeout),this.pushBuffer=[],this.stateChangeRefs=[],this.rejoinTimer=new bp(()=>{this.socket.isConnected()&&this.rejoin()},this.socket.rejoinAfterMs),this.stateChangeRefs.push(this.socket.onError(()=>this.rejoinTimer.reset())),this.stateChangeRefs.push(this.socket.onOpen(()=>{this.rejoinTimer.reset(),this.isErrored()&&this.rejoin()})),this.joinPush.receive("ok",()=>{this.state=mn.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(n=>n.send()),this.pushBuffer=[]}),this.joinPush.receive("error",n=>{this.state=mn.errored,this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,n),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.onClose(()=>{this.rejoinTimer.reset(),this.socket.hasLogger()&&this.socket.log("channel",`close ${this.topic}`),this.state=mn.closed,this.socket.remove(this)}),this.onError(n=>{this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,n),this.isJoining()&&this.joinPush.reset(),this.state=mn.errored,this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.joinPush.receive("timeout",()=>{this.socket.hasLogger()&&this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),new wc(this,yi.leave,dr({}),this.timeout).send(),this.state=mn.errored,this.joinPush.reset(),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.on(yi.reply,(n,s)=>{this.trigger(this.replyEventName(s),n)})}join(i=this.timeout){if(this.joinedOnce)throw new Error("tried to join multiple times. 'join' can only be called a single time per channel instance");return this.timeout=i,this.joinedOnce=!0,this.rejoin(),this.joinPush}teardown(){this.pushBuffer.forEach(i=>i.destroy()),this.pushBuffer=[],this.rejoinTimer.reset(),this.joinPush.destroy(),this.state=mn.closed,this.bindings=[]}onClose(i){this.on(yi.close,i)}onError(i){return this.on(yi.error,e=>i(e))}on(i,e){let t=this.bindingRef++;return this.bindings.push({event:i,ref:t,callback:e}),t}off(i,e){this.bindings=this.bindings.filter(t=>!(t.event===i&&(typeof e>"u"||e===t.ref)))}canPush(){return this.socket.isConnected()&&this.isJoined()}push(i,e,t=this.timeout){if(e=e||{},!this.joinedOnce)throw new Error(`tried to push '${i}' to '${this.topic}' before joining. Use channel.join() before pushing events`);let n=new wc(this,i,function(){return e},t);return this.canPush()?n.send():(n.startTimeout(),this.pushBuffer.push(n)),n}leave(i=this.timeout){this.rejoinTimer.reset(),this.joinPush.cancelTimeout(),this.state=mn.leaving;let e=()=>{this.socket.hasLogger()&&this.socket.log("channel",`leave ${this.topic}`),this.trigger(yi.close,"leave")},t=new wc(this,yi.leave,dr({}),i);return t.receive("ok",()=>e()).receive("timeout",()=>e()),t.send(),this.canPush()||t.trigger("ok",{}),t}onMessage(i,e,t){return e}filterBindings(i,e,t){return!0}isMember(i,e,t,n){return this.topic!==i?!1:n&&n!==this.joinRef()?(this.socket.hasLogger()&&this.socket.log("channel","dropping outdated message",{topic:i,event:e,payload:t,joinRef:n}),!1):!0}joinRef(){return this.joinPush.ref}rejoin(i=this.timeout){this.isLeaving()||(this.socket.leaveOpenTopic(this.topic),this.state=mn.joining,this.joinPush.resend(i))}trigger(i,e,t,n){let s=this.onMessage(i,e,t,n);if(e&&!s)throw new Error("channel onMessage callbacks must return the payload, modified or unmodified");let r=this.bindings.filter(a=>a.event===i&&this.filterBindings(a,e,t));for(let a=0;a<r.length;a++)r[a].callback(s,t,n||this.joinRef())}replyEventName(i){return`chan_reply_${i}`}isClosed(){return this.state===mn.closed}isErrored(){return this.state===mn.errored}isJoined(){return this.state===mn.joined}isJoining(){return this.state===mn.joining}isLeaving(){return this.state===mn.leaving}},Tc=class{static request(i,e,t,n,s,r,a){if(Jn.XDomainRequest){let o=new Jn.XDomainRequest;return this.xdomainRequest(o,i,e,n,s,r,a)}else if(Jn.XMLHttpRequest){let o=new Jn.XMLHttpRequest;return this.xhrRequest(o,i,e,t,n,s,r,a)}else{if(Jn.fetch&&Jn.AbortController)return this.fetchRequest(i,e,t,n,s,r,a);throw new Error("No suitable XMLHttpRequest implementation found")}}static fetchRequest(i,e,t,n,s,r,a){let o={method:i,headers:t,body:n},l=null;if(s){l=new AbortController;let c=setTimeout(()=>l.abort(),s);o.signal=l.signal}return Jn.fetch(e,o).then(c=>c.text()).then(c=>this.parseJSON(c)).then(c=>a&&a(c)).catch(c=>{c.name==="AbortError"&&r?r():a&&a(null)}),l}static xdomainRequest(i,e,t,n,s,r,a){return i.timeout=s,i.open(e,t),i.onload=()=>{let o=this.parseJSON(i.responseText);a&&a(o)},r&&(i.ontimeout=r),i.onprogress=()=>{},i.send(n),i}static xhrRequest(i,e,t,n,s,r,a,o){i.open(e,t,!0),i.timeout=r;for(let[l,c]of Object.entries(n))i.setRequestHeader(l,c);return i.onerror=()=>o&&o(null),i.onreadystatechange=()=>{if(i.readyState===Hy.complete&&o){let l=this.parseJSON(i.responseText);o(l)}},a&&(i.ontimeout=a),i.send(s),i}static parseJSON(i){if(!i||i==="")return null;try{return JSON.parse(i)}catch{return console&&console.log("failed to parse JSON response",i),null}}static serialize(i,e){let t=[];for(var n in i){if(!Object.prototype.hasOwnProperty.call(i,n))continue;let s=e?`${e}[${n}]`:n,r=i[n];typeof r=="object"?t.push(this.serialize(r,s)):t.push(encodeURIComponent(s)+"="+encodeURIComponent(r))}return t.join("&")}static appendParams(i,e){if(Object.keys(e).length===0)return i;let t=i.match(/\?/)?"&":"?";return`${i}${t}${this.serialize(e)}`}},Xy=i=>{let e="",t=new Uint8Array(i),n=t.byteLength;for(let s=0;s<n;s++)e+=String.fromCharCode(t[s]);return btoa(e)},hr=class{constructor(i,e){e&&e.length===2&&e[1].startsWith(_u)&&(this.authToken=atob(e[1].slice(_u.length))),this.endPoint=null,this.token=null,this.skipHeartbeat=!0,this.reqs=new Set,this.awaitingBatchAck=!1,this.currentBatch=null,this.currentBatchTimer=null,this.batchBuffer=[],this.onopen=function(){},this.onerror=function(){},this.onmessage=function(){},this.onclose=function(){},this.pollEndpoint=this.normalizeEndpoint(i),this.readyState=Qn.connecting,setTimeout(()=>this.poll(),0)}normalizeEndpoint(i){return i.replace("ws://","http://").replace("wss://","https://").replace(new RegExp("(.*)/"+gu.websocket),"$1/"+gu.longpoll)}endpointURL(){return Tc.appendParams(this.pollEndpoint,{token:this.token})}closeAndRetry(i,e,t){this.close(i,e,t),this.readyState=Qn.connecting}ontimeout(){this.onerror("timeout"),this.closeAndRetry(1005,"timeout",!1)}isActive(){return this.readyState===Qn.open||this.readyState===Qn.connecting}poll(){let i={Accept:"application/json"};this.authToken&&(i["X-Phoenix-AuthToken"]=this.authToken),this.ajax("GET",i,null,()=>this.ontimeout(),e=>{if(e){var{status:t,token:n,messages:s}=e;if(t===410&&this.token!==null){this.onerror(410),this.closeAndRetry(3410,"session_gone",!1);return}this.token=n}else t=0;switch(t){case 200:s.forEach(r=>{setTimeout(()=>this.onmessage({data:r}),0)}),this.poll();break;case 204:this.poll();break;case 410:this.readyState=Qn.open,this.onopen({}),this.poll();break;case 403:this.onerror(403),this.close(1008,"forbidden",!1);break;case 0:case 500:this.onerror(500),this.closeAndRetry(1011,"internal server error",500);break;default:throw new Error(`unhandled poll status ${t}`)}})}send(i){typeof i!="string"&&(i=Xy(i)),this.currentBatch?this.currentBatch.push(i):this.awaitingBatchAck?this.batchBuffer.push(i):(this.currentBatch=[i],this.currentBatchTimer=setTimeout(()=>{this.batchSend(this.currentBatch),this.currentBatch=null},0))}batchSend(i,e=0){this.awaitingBatchAck=!0;let t=e+Gy,n=i.slice(e,t);this.ajax("POST",{"Content-Type":"application/x-ndjson"},n.join(`
`),()=>this.onerror("timeout"),s=>{!s||s.status!==200?(this.awaitingBatchAck=!1,this.onerror(s&&s.status),this.closeAndRetry(1011,"internal server error",!1)):t<i.length?this.batchSend(i,t):this.batchBuffer.length>0?(this.batchSend(this.batchBuffer),this.batchBuffer=[]):this.awaitingBatchAck=!1})}close(i,e,t){for(let s of this.reqs)s.abort();this.readyState=Qn.closed;let n=Object.assign({code:1e3,reason:void 0,wasClean:!0},{code:i,reason:e,wasClean:t});this.batchBuffer=[],clearTimeout(this.currentBatchTimer),this.currentBatchTimer=null,typeof CloseEvent<"u"?this.onclose(new CloseEvent("close",n)):this.onclose(n)}ajax(i,e,t,n,s){let r,a=()=>{this.reqs.delete(r),n()};r=Tc.request(i,this.endpointURL(),e,t,this.timeout,a,o=>{this.reqs.delete(r),this.isActive()&&s(o)}),this.reqs.add(r)}},Sp=class Ia{constructor(e,t={}){let n=t.events||{state:"presence_state",diff:"presence_diff"};this.state=Object.create(null),this.pendingDiffs=[],this.channel=e,this.joinRef=null,this.caller={onJoin:function(){},onLeave:function(){},onSync:function(){}},this.channel.on(n.state,s=>{let{onJoin:r,onLeave:a,onSync:o}=this.caller;this.joinRef=this.channel.joinRef(),this.state=Ia.syncState(this.state,s,r,a),this.pendingDiffs.forEach(l=>{this.state=Ia.syncDiff(this.state,l,r,a)}),this.pendingDiffs=[],o()}),this.channel.on(n.diff,s=>{let{onJoin:r,onLeave:a,onSync:o}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(s):(this.state=Ia.syncDiff(this.state,s,r,a),o())})}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}list(e){return Ia.list(this.state,e)}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel.joinRef()}static syncState(e,t,n,s){let r=this.toNullProtoObj(this.clone(e));t=this.toNullProtoObj(t);let a=Object.create(null),o=Object.create(null);return this.map(r,(l,c)=>{t[l]||(o[l]=c)}),this.map(t,(l,c)=>{let h=r[l];if(h){let d=c.metas.map(v=>v.phx_ref),u=h.metas.map(v=>v.phx_ref),f=c.metas.filter(v=>u.indexOf(v.phx_ref)<0),m=h.metas.filter(v=>d.indexOf(v.phx_ref)<0);f.length>0&&(a[l]=c,a[l].metas=f),m.length>0&&(o[l]=this.clone(h),o[l].metas=m)}else a[l]=c}),this.syncDiff(r,{joins:a,leaves:o},n,s)}static syncDiff(e,t,n,s){e=this.toNullProtoObj(e);let{joins:r,leaves:a}=this.clone(t);return n||(n=function(){}),s||(s=function(){}),this.map(r,(o,l)=>{let c=e[o];if(e[o]=this.clone(l),c){let h=e[o].metas.map(u=>u.phx_ref),d=c.metas.filter(u=>h.indexOf(u.phx_ref)<0);e[o].metas.unshift(...d)}n(o,c,l)}),this.map(a,(o,l)=>{let c=e[o];if(!c)return;let h=l.metas.map(d=>d.phx_ref);c.metas=c.metas.filter(d=>h.indexOf(d.phx_ref)<0),s(o,c,l),c.metas.length===0&&delete e[o]}),e}static list(e,t){return t||(t=function(n,s){return s}),this.map(e,(n,s)=>t(n,s))}static map(e,t){return Object.getOwnPropertyNames(e).map(n=>t(n,e[n]))}static toNullProtoObj(e){if(Object.getPrototypeOf(e)===null)return e;let t=Object.create(null);return Object.getOwnPropertyNames(e).forEach(n=>{t[n]=e[n]}),t}static clone(e){return JSON.parse(JSON.stringify(e))}},Ec={HEADER_LENGTH:1,META_LENGTH:4,KINDS:{push:0,reply:1,broadcast:2},encode(i,e){if(i.payload.constructor===ArrayBuffer)return e(this.binaryEncode(i));{let t=[i.join_ref,i.ref,i.topic,i.event,i.payload];return e(JSON.stringify(t))}},decode(i,e){if(i.constructor===ArrayBuffer)return e(this.binaryDecode(i));{let[t,n,s,r,a]=JSON.parse(i);return e({join_ref:t,ref:n,topic:s,event:r,payload:a})}},binaryEncode(i){let{join_ref:e,ref:t,event:n,topic:s,payload:r}=i,a=new TextEncoder,o=a.encode(e),l=a.encode(t),c=a.encode(s),h=a.encode(n);this.assertFieldSize(o.byteLength,"join_ref"),this.assertFieldSize(l.byteLength,"ref"),this.assertFieldSize(c.byteLength,"topic"),this.assertFieldSize(h.byteLength,"event");let d=this.META_LENGTH+o.byteLength+l.byteLength+c.byteLength+h.byteLength,u=new ArrayBuffer(this.HEADER_LENGTH+d),f=new Uint8Array(u),m=new DataView(u),v=0;m.setUint8(v++,this.KINDS.push),m.setUint8(v++,o.byteLength),m.setUint8(v++,l.byteLength),m.setUint8(v++,c.byteLength),m.setUint8(v++,h.byteLength),f.set(o,v),v+=o.byteLength,f.set(l,v),v+=l.byteLength,f.set(c,v),v+=c.byteLength,f.set(h,v),v+=h.byteLength;var p=new Uint8Array(u.byteLength+r.byteLength);return p.set(f,0),p.set(new Uint8Array(r),u.byteLength),p.buffer},assertFieldSize(i,e){if(i>255)throw new Error(`unable to convert ${e} to binary: must be less than or equal to 255 bytes, but is ${i} bytes`)},binaryDecode(i){let e=new DataView(i),t=e.getUint8(0),n=new TextDecoder;switch(t){case this.KINDS.push:return this.decodePush(i,e,n);case this.KINDS.reply:return this.decodeReply(i,e,n);case this.KINDS.broadcast:return this.decodeBroadcast(i,e,n)}},decodePush(i,e,t){let n=e.getUint8(1),s=e.getUint8(2),r=e.getUint8(3),a=this.HEADER_LENGTH+this.META_LENGTH-1,o=t.decode(i.slice(a,a+n));a=a+n;let l=t.decode(i.slice(a,a+s));a=a+s;let c=t.decode(i.slice(a,a+r));a=a+r;let h=i.slice(a,i.byteLength);return{join_ref:o,ref:null,topic:l,event:c,payload:h}},decodeReply(i,e,t){let n=e.getUint8(1),s=e.getUint8(2),r=e.getUint8(3),a=e.getUint8(4),o=this.HEADER_LENGTH+this.META_LENGTH,l=t.decode(i.slice(o,o+n));o=o+n;let c=t.decode(i.slice(o,o+s));o=o+s;let h=t.decode(i.slice(o,o+r));o=o+r;let d=t.decode(i.slice(o,o+a));o=o+a;let u=i.slice(o,i.byteLength),f={status:d,response:u};return{join_ref:l,ref:c,topic:h,event:yi.reply,payload:f}},decodeBroadcast(i,e,t){let n=e.getUint8(1),s=e.getUint8(2),r=this.HEADER_LENGTH+2,a=t.decode(i.slice(r,r+n));r=r+n;let o=t.decode(i.slice(r,r+s));r=r+s;let l=i.slice(r,i.byteLength);return{join_ref:null,ref:null,topic:a,event:o,payload:l}}},Mp=class{constructor(i,e={}){this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.channels=[],this.sendBuffer=[],this.ref=0,this.fallbackRef=null,this.timeout=e.timeout||zy,this.transport=e.transport||Jn.WebSocket||hr,this.conn=void 0,this.primaryPassedHealthCheck=!1,this.longPollFallbackMs=e.longPollFallbackMs,this.fallbackTimer=null;let t=null;try{t=Jn&&Jn.sessionStorage}catch{}this.sessionStore=e.sessionStorage||t,this.establishedConnections=0,this.defaultEncoder=Ec.encode.bind(Ec),this.defaultDecoder=Ec.decode.bind(Ec),this.closeWasClean=!0,this.disconnecting=!1,this.binaryType=e.binaryType||"arraybuffer",this.connectClock=1,this.pageHidden=!1,this.encode=void 0,this.decode=void 0,this.transport!==hr?(this.encode=e.encode||this.defaultEncoder,this.decode=e.decode||this.defaultDecoder):(this.encode=this.defaultEncoder,this.decode=this.defaultDecoder);let n=null;ur&&ur.addEventListener&&(ur.addEventListener("pagehide",s=>{this.conn&&(this.disconnect(),n=this.connectClock)}),ur.addEventListener("pageshow",s=>{n===this.connectClock&&(n=null,this.connect())}),ur.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?this.pageHidden=!0:(this.pageHidden=!1,!this.isConnected()&&!this.closeWasClean&&this.teardown(()=>this.connect()))})),this.heartbeatIntervalMs=e.heartbeatIntervalMs||3e4,this.autoSendHeartbeat=e.autoSendHeartbeat??!0,this.heartbeatCallback=e.heartbeatCallback??(()=>{}),this.rejoinAfterMs=s=>e.rejoinAfterMs?e.rejoinAfterMs(s):[1e3,2e3,5e3][s-1]||1e4,this.reconnectAfterMs=s=>e.reconnectAfterMs?e.reconnectAfterMs(s):[10,50,100,150,200,250,500,1e3,2e3][s-1]||5e3,this.logger=e.logger||null,!this.logger&&e.debug&&(this.logger=(s,r,a)=>{console.log(`${s}: ${r}`,a)}),this.longpollerTimeout=e.longpollerTimeout||2e4,this.params=dr(e.params||{}),this.endPoint=`${i}/${gu.websocket}`,this.vsn=e.vsn||By,this.heartbeatTimeoutTimer=null,this.heartbeatTimer=null,this.heartbeatSentAt=null,this.pendingHeartbeatRef=null,this.reconnectTimer=new bp(()=>{if(this.pageHidden){this.log("Not reconnecting as page is hidden!"),this.teardown();return}this.teardown(async()=>{e.beforeReconnect&&await e.beforeReconnect(),this.connect()})},this.reconnectAfterMs),this.authToken=e.authToken&&dr(e.authToken)}getLongPollTransport(){return hr}replaceTransport(i){this.connectClock++,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.conn&&(this.conn.close(),this.conn=null),this.transport=i}protocol(){return location.protocol.match(/^https/)?"wss":"ws"}endPointURL(){let i=Tc.appendParams(Tc.appendParams(this.endPoint,this.params()),{vsn:this.vsn});return i.charAt(0)!=="/"?i:i.charAt(1)==="/"?`${this.protocol()}:${i}`:`${this.protocol()}://${location.host}${i}`}disconnect(i,e,t){this.connectClock++,this.disconnecting=!0,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.teardown(()=>{this.disconnecting=!1,i&&i()},e,t)}connect(i){i&&(console&&console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor"),this.params=dr(i)),!(this.conn&&!this.disconnecting)&&(this.longPollFallbackMs&&this.transport!==hr?this.connectWithFallback(hr,this.longPollFallbackMs):this.transportConnect())}log(i,e,t){this.logger&&this.logger(i,e,t)}hasLogger(){return this.logger!==null}onOpen(i){let e=this.makeRef();return this.stateChangeCallbacks.open.push([e,i]),e}onClose(i){let e=this.makeRef();return this.stateChangeCallbacks.close.push([e,i]),e}onError(i){let e=this.makeRef();return this.stateChangeCallbacks.error.push([e,i]),e}onMessage(i){let e=this.makeRef();return this.stateChangeCallbacks.message.push([e,i]),e}onHeartbeat(i){this.heartbeatCallback=i}ping(i){if(!this.isConnected())return!1;let e=this.makeRef(),t=Date.now();this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:e});let n=this.onMessage(s=>{s.ref===e&&(this.off([n]),i(Date.now()-t))});return!0}transportName(i){return i===hr?"LongPoll":i.name}transportConnect(){this.connectClock++,this.closeWasClean=!1;let i;this.authToken&&(i=["phoenix",`${_u}${btoa(this.authToken()).replace(/=/g,"")}`]),this.conn=new this.transport(this.endPointURL(),i),this.conn.binaryType=this.binaryType,this.conn.timeout=this.longpollerTimeout,this.conn.onopen=()=>this.onConnOpen(),this.conn.onerror=e=>this.onConnError(e),this.conn.onmessage=e=>this.onConnMessage(e),this.conn.onclose=e=>this.onConnClose(e)}getSession(i){return this.sessionStore&&this.sessionStore.getItem(i)}storeSession(i,e){this.sessionStore&&this.sessionStore.setItem(i,e)}connectWithFallback(i,e=2500){clearTimeout(this.fallbackTimer);let t=!1,n=!0,s,r,a=this.transportName(i),o=l=>{this.log("transport",`falling back to ${a}...`,l),this.off([s,r]),n=!1,this.replaceTransport(i),this.transportConnect()};if(this.getSession(`phx:fallback:${a}`))return o("memorized");this.fallbackTimer=setTimeout(o,e),r=this.onError(l=>{this.log("transport","error",l),n&&!t&&(clearTimeout(this.fallbackTimer),o(l))}),this.fallbackRef&&this.off([this.fallbackRef]),this.fallbackRef=this.onOpen(()=>{if(t=!0,!n){let l=this.transportName(i);return this.primaryPassedHealthCheck||this.storeSession(`phx:fallback:${l}`,"true"),this.log("transport",`established ${l} fallback`)}clearTimeout(this.fallbackTimer),this.fallbackTimer=setTimeout(o,e),this.ping(l=>{this.log("transport","connected to primary after",l),this.primaryPassedHealthCheck=!0,clearTimeout(this.fallbackTimer)})}),this.transportConnect()}clearHeartbeats(){clearTimeout(this.heartbeatTimer),clearTimeout(this.heartbeatTimeoutTimer)}onConnOpen(){this.hasLogger()&&this.log("transport",`connected to ${this.endPointURL()}`),this.closeWasClean=!1,this.disconnecting=!1,this.establishedConnections++,this.flushSendBuffer(),this.reconnectTimer.reset(),this.autoSendHeartbeat&&this.resetHeartbeat(),this.triggerStateCallbacks("open")}heartbeatTimeout(){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.hasLogger()&&this.log("transport","heartbeat timeout. Attempting to re-establish connection");try{this.heartbeatCallback("timeout")}catch(i){this.log("error","error in heartbeat callback",i)}this.triggerChanError(new Error("heartbeat timeout")),this.closeWasClean=!1,this.teardown(()=>this.reconnectTimer.scheduleTimeout(),Vy,"heartbeat timeout")}}resetHeartbeat(){this.conn&&this.conn.skipHeartbeat||(this.pendingHeartbeatRef=null,this.clearHeartbeats(),this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}teardown(i,e,t){if(!this.conn)return i&&i();let n=this.conn;this.waitForBufferDone(n,()=>{e?n.close(e,t||""):n.close(),this.waitForSocketClosed(n,()=>{this.conn===n&&(this.conn.onopen=function(){},this.conn.onerror=function(){},this.conn.onmessage=function(){},this.conn.onclose=function(){},this.conn=null),i&&i()})})}waitForBufferDone(i,e,t=1){if(t===5||!i.bufferedAmount){e();return}setTimeout(()=>{this.waitForBufferDone(i,e,t+1)},150*t)}waitForSocketClosed(i,e,t=1){if(t===5||i.readyState===Qn.closed){e();return}setTimeout(()=>{this.waitForSocketClosed(i,e,t+1)},150*t)}onConnClose(i){this.conn&&(this.conn.onclose=()=>{}),this.hasLogger()&&this.log("transport","close",i),this.triggerChanError(i),this.clearHeartbeats(),this.closeWasClean||this.reconnectTimer.scheduleTimeout(),this.triggerStateCallbacks("close",i)}onConnError(i){this.hasLogger()&&this.log("transport","error",i);let e=this.transport,t=this.establishedConnections;this.triggerStateCallbacks("error",i,e,t),(e===this.transport||t>0)&&this.triggerChanError(i)}triggerChanError(i){this.channels.forEach(e=>{e.isErrored()||e.isLeaving()||e.isClosed()||e.trigger(yi.error,i)})}connectionState(){switch(this.conn&&this.conn.readyState){case Qn.connecting:return"connecting";case Qn.open:return"open";case Qn.closing:return"closing";default:return"closed"}}isConnected(){return this.connectionState()==="open"}remove(i){this.off(i.stateChangeRefs),this.channels=this.channels.filter(e=>e!==i)}off(i){for(let e in this.stateChangeCallbacks)this.stateChangeCallbacks[e]=this.stateChangeCallbacks[e].filter(([t])=>i.indexOf(t)===-1)}channel(i,e={}){let t=new Wy(i,e,this);return this.channels.push(t),t}push(i){if(this.hasLogger()){let{topic:e,event:t,payload:n,ref:s,join_ref:r}=i;this.log("push",`${e} ${t} (${r}, ${s})`,n)}this.isConnected()?this.encode(i,e=>this.conn.send(e)):this.sendBuffer.push(()=>this.encode(i,e=>this.conn.send(e)))}makeRef(){let i=this.ref+1;return i===this.ref?this.ref=0:this.ref=i,this.ref.toString()}sendHeartbeat(){if(!this.isConnected()){try{this.heartbeatCallback("disconnected")}catch(i){this.log("error","error in heartbeat callback",i)}return}if(this.pendingHeartbeatRef){this.heartbeatTimeout();return}this.pendingHeartbeatRef=this.makeRef(),this.heartbeatSentAt=Date.now(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef});try{this.heartbeatCallback("sent")}catch(i){this.log("error","error in heartbeat callback",i)}this.heartbeatTimeoutTimer=setTimeout(()=>this.heartbeatTimeout(),this.heartbeatIntervalMs)}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(i=>i()),this.sendBuffer=[])}onConnMessage(i){this.decode(i.data,e=>{let{topic:t,event:n,payload:s,ref:r,join_ref:a}=e;if(r&&r===this.pendingHeartbeatRef){let o=this.heartbeatSentAt?Date.now()-this.heartbeatSentAt:void 0;this.clearHeartbeats();try{this.heartbeatCallback(s.status==="ok"?"ok":"error",o)}catch(l){this.log("error","error in heartbeat callback",l)}this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.autoSendHeartbeat&&(this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}this.hasLogger()&&this.log("receive",`${s.status||""} ${t} ${n} ${r&&"("+r+")"||""}`.trim(),s);for(let o=0;o<this.channels.length;o++){let l=this.channels[o];l.isMember(t,n,s,a)&&l.trigger(n,s,r,a)}this.triggerStateCallbacks("message",e)})}triggerStateCallbacks(i,...e){try{this.stateChangeCallbacks[i].forEach(([t,n])=>{try{n(...e)}catch(s){this.log("error",`error in ${i} callback`,s)}})}catch(t){this.log("error",`error triggering ${i} callbacks`,t)}}leaveOpenTopic(i){let e=this.channels.find(t=>t.topic===i&&(t.isJoined()||t.isJoining()));e&&(this.hasLogger()&&this.log("transport",`leaving duplicate topic "${i}"`),e.leave())}};var La=class i{constructor(e,t){let n=$y(t);this.presence=new Sp(e.getChannel(),n),this.presence.onJoin((s,r,a)=>{let o=i.onJoinPayload(s,r,a);e.getChannel().trigger("presence",o)}),this.presence.onLeave((s,r,a)=>{let o=i.onLeavePayload(s,r,a);e.getChannel().trigger("presence",o)}),this.presence.onSync(()=>{e.getChannel().trigger("presence",{event:"sync"})})}get state(){return i.transformState(this.presence.state)}static transformState(e){return e=qy(e),Object.getOwnPropertyNames(e).reduce((t,n)=>{let s=e[n];return t[n]=Ac(s),t},{})}static onJoinPayload(e,t,n){let s=wp(t),r=Ac(n);return{event:"join",key:e,currentPresences:s,newPresences:r}}static onLeavePayload(e,t,n){let s=wp(t),r=Ac(n);return{event:"leave",key:e,currentPresences:s,leftPresences:r}}};function Ac(i){return i.metas.map(e=>{let t=Object.getOwnPropertyDescriptors(e),n=Object.defineProperties({},t);return n.presence_ref=n.phx_ref,delete n.phx_ref,delete n.phx_ref_prev,n})}function qy(i){return JSON.parse(JSON.stringify(i))}function $y(i){return i?.events&&{events:i.events}}function wp(i){return i?.metas?Ac(i):[]}var vu;(function(i){i.SYNC="sync",i.JOIN="join",i.LEAVE="leave"})(vu||(vu={}));var fr=class{get state(){return this.presenceAdapter.state}constructor(e,t){this.channel=e,this.presenceAdapter=new La(this.channel.channelAdapter,t)}};function Ep(i){if(i instanceof Error)return i;if(typeof i=="string")return new Error(i);if(i&&typeof i=="object"){let e=i;if(typeof e.code=="number"){let t=typeof e.reason=="string"&&e.reason?` (${e.reason})`:"";return new Error(`socket closed: ${e.code}${t}`,{cause:i})}return new Error("channel error: transport failure",{cause:i})}return new Error("channel error: connection lost")}var Da=class{constructor(e,t,n){let s=Yy(n);this.channel=e.getSocket().channel(t,s),this.socket=e}get state(){return this.channel.state}set state(e){this.channel.state=e}get joinedOnce(){return this.channel.joinedOnce}get joinPush(){return this.channel.joinPush}get rejoinTimer(){return this.channel.rejoinTimer}on(e,t){return this.channel.on(e,t)}off(e,t){this.channel.off(e,t)}subscribe(e){return this.channel.join(e)}unsubscribe(e){return this.channel.leave(e)}teardown(){this.channel.teardown()}onClose(e){this.channel.onClose(e)}onError(e){return this.channel.onError(e)}push(e,t,n){let s;try{s=this.channel.push(e,t,n)}catch{throw new Error(`tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`)}if(this.channel.pushBuffer.length>vp){let r=this.channel.pushBuffer.shift();r.cancelTimeout(),this.socket.log("channel",`discarded push due to buffer overflow: ${r.event}`,r.payload())}return s}updateJoinPayload(e){let t=this.channel.joinPush.payload();this.channel.joinPush.payload=()=>Object.assign(Object.assign({},t),e)}canPush(){return this.socket.isConnected()&&this.state===Kn.joined}isJoined(){return this.state===Kn.joined}isJoining(){return this.state===Kn.joining}isClosed(){return this.state===Kn.closed}isLeaving(){return this.state===Kn.leaving}updateFilterBindings(e){this.channel.filterBindings=e}updatePayloadTransform(e){this.channel.onMessage=e}getChannel(){return this.channel}};function Yy(i){return{config:Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},i.config)}}var Zy=/[,()"\\]/,jy=i=>Zy.test(i)||i!==i.trim(),Ky=i=>`"${i.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`,Tp=i=>{let e=i===null?"null":String(i);return jy(e)?Ky(e):e},Jy=i=>i===null?"null":String(i),Qy=(i,e)=>{if(i==="in"){let t=Array.isArray(e)?e:[e];if(t.length===0)throw new Error("Realtime `in` filter requires at least one value.");return`in.(${Array.from(new Set(t)).map(s=>Tp(s)).join(",")})`}return i==="is"?`is.${Jy(e)}`:`${i}.${Tp(e)}`},pr=class{constructor(){this.filters=[]}add(e,t,n,s=!1){let r=s?"not.":"";return this.filters.push(`${e}=${r}${Qy(t,n)}`),this}eq(e,t){return this.add(e,"eq",t)}neq(e,t){return this.add(e,"neq",t)}gt(e,t){return this.add(e,"gt",t)}gte(e,t){return this.add(e,"gte",t)}lt(e,t){return this.add(e,"lt",t)}lte(e,t){return this.add(e,"lte",t)}in(e,t){return this.add(e,"in",t)}like(e,t){return this.add(e,"like",t)}ilike(e,t){return this.add(e,"ilike",t)}match(e,t){return this.add(e,"match",t)}imatch(e,t){return this.add(e,"imatch",t)}is(e,t){return this.add(e,"is",t)}isDistinct(e,t){return this.add(e,"isdistinct",t)}not(e,t,n){return this.add(e,t,n,!0)}build(){return this.filters.join(",")}toString(){return this.build()}};var xu;(function(i){i.ALL="*",i.INSERT="INSERT",i.UPDATE="UPDATE",i.DELETE="DELETE"})(xu||(xu={}));var Xi;(function(i){i.BROADCAST="broadcast",i.PRESENCE="presence",i.POSTGRES_CHANGES="postgres_changes",i.SYSTEM="system"})(Xi||(Xi={}));var ei;(function(i){i.SUBSCRIBED="SUBSCRIBED",i.TIMED_OUT="TIMED_OUT",i.CLOSED="CLOSED",i.CHANNEL_ERROR="CHANNEL_ERROR"})(ei||(ei={}));var mr=class i{get state(){return this.channelAdapter.state}set state(e){this.channelAdapter.state=e}get joinedOnce(){return this.channelAdapter.joinedOnce}get timeout(){return this.socket.timeout}get joinPush(){return this.channelAdapter.joinPush}get rejoinTimer(){return this.channelAdapter.rejoinTimer}constructor(e,t={config:{}},n){var s,r;if(this.topic=e,this.params=t,this.socket=n,this.bindings={},this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},t.config),this.channelAdapter=new Da(this.socket.socketAdapter,e,this.params),this.presence=new fr(this),this._onClose(()=>{this.socket._remove(this)}),this._updateFilterTransform(),this.broadcastEndpointURL=Mc(this.socket.socketAdapter.endPointURL()),this.private=this.params.config.private||!1,!this.private&&(!((r=(s=this.params.config)===null||s===void 0?void 0:s.broadcast)===null||r===void 0)&&r.replay))throw new Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`)}subscribe(e,t=this.timeout){var n,s,r,a;if(this.socket.isConnected()||this.socket.connect(),this.channelAdapter.isClosed()){let{config:{broadcast:o,presence:l,private:c,postgres_changes_options:h}}=this.params,d=(s=(n=this.bindings.postgres_changes)===null||n===void 0?void 0:n.map(p=>p.filter))!==null&&s!==void 0?s:[],u=!!this.bindings[Xi.PRESENCE]&&this.bindings[Xi.PRESENCE].length>0||((r=this.params.config.presence)===null||r===void 0?void 0:r.enabled)===!0,f={},m=Object.assign({broadcast:o,presence:Object.assign(Object.assign({},l),{enabled:u}),postgres_changes:d,private:c},h?{postgres_changes_options:h}:{});this.socket.accessTokenValue&&(f.access_token=this.socket.accessTokenValue),this._onError(p=>{e?.(ei.CHANNEL_ERROR,Ep(p))}),this._onClose(()=>e?.(ei.CLOSED)),this.updateJoinPayload(Object.assign({config:m},f)),this._updateFilterMessage();let v=h?.wait&&d.length>0?Math.max(t,((a=h.timeout)!==null&&a!==void 0?a:gp)+_p):t;this.channelAdapter.subscribe(v).receive("ok",async({postgres_changes:p})=>{if(this.socket._isManualToken()||this.socket.setAuth(),p===void 0){e?.(ei.SUBSCRIBED);return}this._updatePostgresBindings(p,e)}).receive("error",p=>{this.state=Kn.errored;let g=Object.values(p).join(", ")||"error";e?.(ei.CHANNEL_ERROR,new Error(g,{cause:p}))}).receive("timeout",()=>{e?.(ei.TIMED_OUT)})}return this}_updatePostgresBindings(e,t){var n;let s=this.bindings.postgres_changes,r=(n=s?.length)!==null&&n!==void 0?n:0,a=[];for(let o=0;o<r;o++){let l=s[o],{filter:{event:c,schema:h,table:d,filter:u}}=l,f=e&&e[o];if(f&&f.event===c&&i.isFilterValueEqual(f.schema,h)&&i.isFilterValueEqual(f.table,d)&&i.isFilterValueEqual(f.filter,u))a.push(Object.assign(Object.assign({},l),{id:f.id}));else{this.unsubscribe(),this.state=Kn.errored,t?.(ei.CHANNEL_ERROR,new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=a,this.state!=Kn.errored&&t&&t(ei.SUBSCRIBED)}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,n){let s=this.channelAdapter.isJoined()||this.channelAdapter.isJoining(),r=e===Xi.PRESENCE||e===Xi.POSTGRES_CHANGES;if(s&&r)throw this.socket.log("channel",`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`),new Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`);return this._on(e,t,n)}async httpSend(e,t,n={}){var s;if(t==null)return Promise.reject(new Error("Payload is required for httpSend()"));let r=t instanceof ArrayBuffer||ArrayBuffer.isView(t),a={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":r?"application/octet-stream":"application/json"};this.socket.accessTokenValue&&(a.Authorization=`Bearer ${this.socket.accessTokenValue}`);let o=new URL(this.broadcastEndpointURL);if(o.pathname+=`/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`,this.private&&o.searchParams.set("private","true"),n.persist){if(!this.private)return Promise.reject(new Error("Realtime httpSend() cannot store a message on a public channel."));let d=typeof n.persist=="object"?n.persist.ttl:void 0;d===void 0?o.searchParams.set("persist","true"):o.searchParams.set("persist[ttl]",String(d))}let l={method:"POST",headers:a,body:r?t:JSON.stringify(t)},c=await this._fetchWithTimeout(o.toString(),l,(s=n.timeout)!==null&&s!==void 0?s:this.timeout);if(c.status===202)return{success:!0};if(c.status===404)return Promise.reject(new Error("httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md"));let h=c.statusText;try{let d=await c.json();h=d.error||d.message||h}catch{}return Promise.reject(new Error(h))}async send(e,t={}){var n,s;if(e.type==="broadcast"&&e.persist&&(!this.private||this.socket.vsn===yc)){let r=this.private?"Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0.":"Realtime send() cannot store a message on a public channel.";return this.socket.hasLogger()?this.socket.log("channel",r):console.error(r),"error"}if(!this.channelAdapter.canPush()&&e.type==="broadcast"){let r="Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";this.socket.hasLogger()?this.socket.log("channel",r):console.warn(r);let{event:a,payload:o}=e;if(e.persist){let h="Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.";return this.socket.hasLogger()?this.socket.log("channel",h):console.error(h),"error"}let l={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"};this.socket.accessTokenValue&&(l.Authorization=`Bearer ${this.socket.accessTokenValue}`);let c={method:"POST",headers:l,body:JSON.stringify({messages:[{topic:this.subTopic,event:a,payload:o,private:this.private}]})};try{let h=await this._fetchWithTimeout(this.broadcastEndpointURL,c,(n=t.timeout)!==null&&n!==void 0?n:this.timeout);return await((s=h.body)===null||s===void 0?void 0:s.cancel()),h.ok?"ok":"error"}catch(h){return h instanceof Error&&h.name==="AbortError"?"timed out":"error"}}else return new Promise(r=>{var a,o,l;let c=this.channelAdapter.push(e.type,e,t.timeout||this.timeout);e.type==="broadcast"&&!(!((l=(o=(a=this.params)===null||a===void 0?void 0:a.config)===null||o===void 0?void 0:o.broadcast)===null||l===void 0)&&l.ack)&&r("ok"),c.receive("ok",()=>r("ok")),c.receive("error",h=>r(e.persist&&typeof h?.error=="string"?h.error:"error")),c.receive("timeout",()=>r("timed out"))})}updateJoinPayload(e){this.channelAdapter.updateJoinPayload(e)}async unsubscribe(e=this.timeout){return new Promise(t=>{this.channelAdapter.unsubscribe(e).receive("ok",()=>t("ok")).receive("timeout",()=>t("timed out")).receive("error",()=>t("error"))})}teardown(){this.channelAdapter.teardown()}async _fetchWithTimeout(e,t,n){let s=new AbortController,r=setTimeout(()=>s.abort(),n),a=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:s.signal}));return clearTimeout(r),a}_on(e,t,n){var s;let r=e.toLocaleLowerCase(),a=t?.filter;if((a instanceof pr||typeof a=="object"&&a!==null&&typeof a.build=="function")&&(t=Object.assign(Object.assign({},t),{filter:a.build()})),r===Xi.POSTGRES_CHANGES&&((s=this.bindings[r])===null||s===void 0?void 0:s.find(h=>i.isSamePostgresFilter(h.filter,t))))return this.socket.log("error",`duplicate \`postgres_changes\` binding for ${this.topic} ignored`,t),this;let o=this.channelAdapter.on(e,n),l={type:r,filter:t,callback:n,ref:o};return this.bindings[r]?this.bindings[r].push(l):this.bindings[r]=[l],this._updateFilterMessage(),this}_onClose(e){this.channelAdapter.onClose(e)}_onError(e){this.channelAdapter.onError(e)}_updateFilterMessage(){this.channelAdapter.updateFilterBindings((e,t,n)=>{var s,r,a,o,l,c,h;let d=e.event.toLocaleLowerCase();if(this._notThisChannelEvent(d,n))return!1;let u=(s=this.bindings[d])===null||s===void 0?void 0:s.find(f=>f.ref===e.ref);if(!u)return!0;if(["broadcast","presence","postgres_changes"].includes(d))if("id"in u){let f=u.id,m=(r=u.filter)===null||r===void 0?void 0:r.event;return f&&((a=t.ids)===null||a===void 0?void 0:a.includes(f))&&(m==="*"||m?.toLocaleLowerCase()===((o=t.data)===null||o===void 0?void 0:o.type.toLocaleLowerCase()))}else{let f=(c=(l=u?.filter)===null||l===void 0?void 0:l.event)===null||c===void 0?void 0:c.toLocaleLowerCase();return f==="*"||f===((h=t?.event)===null||h===void 0?void 0:h.toLocaleLowerCase())}else return u.type.toLocaleLowerCase()===d})}_notThisChannelEvent(e,t){let{close:n,error:s,leave:r,join:a}=bc;return t&&[n,s,r,a].includes(e)&&t!==this.joinPush.ref}_updateFilterTransform(){this.channelAdapter.updatePayloadTransform((e,t,n)=>{if(typeof t=="object"&&"ids"in t){let s=t.data,{schema:r,table:a,commit_timestamp:o,type:l,errors:c}=s;return Object.assign(Object.assign({},{schema:r,table:a,commit_timestamp:o,eventType:l,new:{},old:{},errors:c}),this._getPayloadRecords(s))}return t})}copyBindings(e){if(this.joinedOnce)throw new Error("cannot copy bindings into joined channel");for(let t in e.bindings)for(let n of e.bindings[t])this._on(n.type,n.filter,n.callback)}static isFilterValueEqual(e,t){return(e??void 0)===(t??void 0)}static isSamePostgresFilter(e,t){var n,s,r,a;let o=(s=(n=e?.select)===null||n===void 0?void 0:n.join())!==null&&s!==void 0?s:void 0,l=(a=(r=t?.select)===null||r===void 0?void 0:r.join())!==null&&a!==void 0?a:void 0;return e?.event===t?.event&&i.isFilterValueEqual(e?.schema,t?.schema)&&i.isFilterValueEqual(e?.table,t?.table)&&i.isFilterValueEqual(e?.filter,t?.filter)&&o===l}_getPayloadRecords(e){let t={new:{},old:{}};return(e.type==="INSERT"||e.type==="UPDATE")&&(t.new=mu(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(t.old=mu(e.columns,e.old_record)),t}};var Na=class{constructor(e,t){this.socket=new Mp(e,t)}get timeout(){return this.socket.timeout}get endPoint(){return this.socket.endPoint}get transport(){return this.socket.transport}get heartbeatIntervalMs(){return this.socket.heartbeatIntervalMs}get heartbeatCallback(){return this.socket.heartbeatCallback}set heartbeatCallback(e){this.socket.heartbeatCallback=e}get heartbeatTimer(){return this.socket.heartbeatTimer}get pendingHeartbeatRef(){return this.socket.pendingHeartbeatRef}get reconnectTimer(){return this.socket.reconnectTimer}get vsn(){return this.socket.vsn}get encode(){return this.socket.encode}get decode(){return this.socket.decode}get reconnectAfterMs(){return this.socket.reconnectAfterMs}get sendBuffer(){return this.socket.sendBuffer}get stateChangeCallbacks(){return this.socket.stateChangeCallbacks}connect(){this.socket.connect()}disconnect(e,t,n,s=1e4){return new Promise(r=>{setTimeout(()=>r("timeout"),s),this.socket.disconnect(()=>{e(),r("ok")},t,n)})}push(e){this.socket.push(e)}log(e,t,n){this.socket.log(e,t,n)}hasLogger(){return this.socket.hasLogger()}makeRef(){return this.socket.makeRef()}onOpen(e){this.socket.onOpen(e)}onClose(e){this.socket.onClose(e)}onError(e){this.socket.onError(e)}onMessage(e){this.socket.onMessage(e)}isConnected(){return this.socket.isConnected()}isConnecting(){return this.socket.connectionState()==Pa.connecting}isDisconnecting(){return this.socket.connectionState()==Pa.closing}connectionState(){return this.socket.connectionState()}endPointURL(){return this.socket.endPointURL()}sendHeartbeat(){this.socket.sendHeartbeat()}getSocket(){return this.socket}};var Ap={HEARTBEAT_INTERVAL:25e3,RECONNECT_DELAY:10,HEARTBEAT_TIMEOUT_FALLBACK:100},tb=[1e3,2e3,5e3,1e4],nb=1e4;function ib(){let i=new Map;return{get length(){return i.size},clear(){i.clear()},getItem(e){return i.has(e)?i.get(e):null},key(e){var t;return(t=Array.from(i.keys())[e])!==null&&t!==void 0?t:null},removeItem(e){i.delete(e)},setItem(e,t){i.set(e,String(t))}}}function sb(){try{if(typeof globalThis<"u"&&globalThis.sessionStorage)return globalThis.sessionStorage}catch{}return ib()}var rb=`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`,gr=class{get endPoint(){return this.socketAdapter.endPoint}get timeout(){return this.socketAdapter.timeout}get transport(){return this.socketAdapter.transport}get heartbeatCallback(){return this.socketAdapter.heartbeatCallback}get heartbeatIntervalMs(){return this.socketAdapter.heartbeatIntervalMs}get heartbeatTimer(){return this.worker?this._workerHeartbeatTimer:this.socketAdapter.heartbeatTimer}get pendingHeartbeatRef(){return this.worker?this._pendingWorkerHeartbeatRef:this.socketAdapter.pendingHeartbeatRef}get reconnectTimer(){return this.socketAdapter.reconnectTimer}get vsn(){return this.socketAdapter.vsn}get encode(){return this.socketAdapter.encode}get decode(){return this.socketAdapter.decode}get reconnectAfterMs(){return this.socketAdapter.reconnectAfterMs}get sendBuffer(){return this.socketAdapter.sendBuffer}get stateChangeCallbacks(){return this.socketAdapter.stateChangeCallbacks}constructor(e,t){var n;if(this.channels=new Array,this.accessTokenValue=null,this.accessToken=null,this.apiKey=null,this.httpEndpoint="",this.headers={},this.params={},this.ref=0,this.serializer=new xp,this._manuallySetToken=!1,this._authPromise=null,this._authGeneration=0,this._workerHeartbeatTimer=void 0,this._pendingWorkerHeartbeatRef=null,this._pendingDisconnectTimer=null,this._disconnectOnEmptyChannelsAfterMs=0,this._resolveFetch=r=>r?(...a)=>r(...a):(...a)=>fetch(...a),!(!((n=t?.params)===null||n===void 0)&&n.apikey))throw new Error("API key is required to connect to Realtime");this.apiKey=t.params.apikey;let s=this._initializeOptions(t);this.socketAdapter=new Na(e,s),this.httpEndpoint=Mc(e),this.fetch=this._resolveFetch(t?.fetch)}connect(){if(!(this.isConnecting()||this.isDisconnecting()||this.isConnected())){this.accessToken&&!this._authPromise&&this._setAuthSafely("connect"),this._setupConnectionHandlers();try{this.socketAdapter.connect()}catch(e){let t=e.message;throw new Error(`WebSocket not available: ${t}`)}this._handleNodeJsRaceCondition()}}endpointURL(){return this.socketAdapter.endPointURL()}async disconnect(e,t){return this._cancelPendingDisconnect(),this.isDisconnecting()?"ok":await this.socketAdapter.disconnect(()=>{clearInterval(this._workerHeartbeatTimer),this._terminateWorker()},e,t)}getChannels(){return this.channels}async removeChannel(e){let t=await e.unsubscribe();return t==="ok"&&e.teardown(),t}async removeAllChannels(){let e=this.channels.map(async n=>{let s=await n.unsubscribe();return n.teardown(),s}),t=await Promise.all(e);return await this.disconnect(),t}log(e,t,n){this.socketAdapter.log(e,t,n)}hasLogger(){return this.socketAdapter.hasLogger()}connectionState(){return this.socketAdapter.connectionState()||Pa.closed}isConnected(){return this.socketAdapter.isConnected()}isConnecting(){return this.socketAdapter.isConnecting()}isDisconnecting(){return this.socketAdapter.isDisconnecting()}channel(e,t={config:{}}){let n=`realtime:${e}`,s=this.getChannels().find(r=>r.topic===n);if(s)return s;{let r=new mr(`realtime:${e}`,t,this);return this._cancelPendingDisconnect(),this.channels.push(r),r}}push(e){this.socketAdapter.push(e)}async setAuth(e=null){let t=++this._authGeneration,n=this._performAuth(e,t);t===this._authGeneration&&(this._authPromise=n);try{await n}finally{this._authPromise===n&&(this._authPromise=null)}}_isManualToken(){return this._manuallySetToken}async sendHeartbeat(){this.socketAdapter.sendHeartbeat()}onHeartbeat(e){this.socketAdapter.heartbeatCallback=this._wrapHeartbeatCallback(e)}_makeRef(){return this.socketAdapter.makeRef()}_remove(e){this.channels=this.channels.filter(t=>t.topic!==e.topic),this.channels.length===0&&(this.log("transport","no channels remaining, scheduling disconnect"),this._schedulePendingDisconnect())}_schedulePendingDisconnect(){if(this._cancelPendingDisconnect(),this._disconnectOnEmptyChannelsAfterMs===0){this.log("transport","disconnecting immediately - no channels"),this.disconnect();return}this._pendingDisconnectTimer=setTimeout(()=>{this._pendingDisconnectTimer=null,this.channels.length===0&&(this.log("transport","deferred disconnect fired - no channels, disconnecting"),this.disconnect())},this._disconnectOnEmptyChannelsAfterMs),this.log("transport",`deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`)}_cancelPendingDisconnect(){this._pendingDisconnectTimer!==null&&(this.log("transport","pending disconnect cancelled - channel activity detected"),clearTimeout(this._pendingDisconnectTimer),this._pendingDisconnectTimer=null)}async _performAuth(e,t){let n,s=!1;if(e)n=e,s=!0;else if(this.accessToken)try{n=await this.accessToken()}catch(r){this.log("error","Error fetching access token from callback",r),n=this.accessTokenValue}else n=this.accessTokenValue;t===this._authGeneration&&(this.accessToken?this._manuallySetToken=!1:s&&(this._manuallySetToken=!0),this.accessTokenValue!=n&&(this.accessTokenValue=n,this.channels.forEach(r=>{let a={access_token:n,version:fp};r.updateJoinPayload(a),r.joinedOnce&&r.channelAdapter.isJoined()&&r.channelAdapter.push(bc.access_token,{access_token:n})})))}async _waitForAuthIfNeeded(){this._authPromise&&await this._authPromise}_setAuthSafely(e="general"){this._isManualToken()||this.setAuth().catch(t=>{this.log("error",`Error setting auth in ${e}`,t)})}_setupConnectionHandlers(){this.socketAdapter.onOpen(()=>{(this._authPromise||(this.accessToken&&!this.accessTokenValue?this.setAuth():Promise.resolve())).catch(t=>{this.log("error","error waiting for auth on connect",t)}),this.worker&&!this.workerRef&&this._startWorkerHeartbeat()}),this.socketAdapter.onClose(()=>{this.worker&&this.workerRef&&this._terminateWorker()}),this.socketAdapter.onMessage(e=>{e.ref&&e.ref===this._pendingWorkerHeartbeatRef&&(this._pendingWorkerHeartbeatRef=null)})}_handleNodeJsRaceCondition(){this.socketAdapter.isConnected()&&this.socketAdapter.getSocket().onConnOpen()}_wrapHeartbeatCallback(e){return(t,n)=>{t!=="disconnected"&&(t=="sent"&&this._setAuthSafely(),e&&e(t,n))}}_startWorkerHeartbeat(){this.workerUrl?this.log("worker",`starting worker for from ${this.workerUrl}`):this.log("worker","starting default worker");let e=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(e),this.workerRef.onerror=t=>{this.log("worker","worker error",t.message),this._terminateWorker(),this.disconnect()},this.workerRef.onmessage=t=>{t.data.event==="keepAlive"&&this.sendHeartbeat()},this.workerRef.postMessage({event:"start",interval:this.heartbeatIntervalMs})}_terminateWorker(){this.workerRef&&(this.log("worker","terminating worker"),this.workerRef.terminate(),this.workerRef=void 0)}_workerObjectUrl(e){let t;if(e)t=e;else{let n=new Blob([rb],{type:"application/javascript"});t=URL.createObjectURL(n)}return t}_initializeOptions(e){var t,n,s,r,a,o,l,c,h,d,u,f;this.worker=(t=e?.worker)!==null&&t!==void 0?t:!1,this.accessToken=(n=e?.accessToken)!==null&&n!==void 0?n:null;let m={};m.timeout=(s=e?.timeout)!==null&&s!==void 0?s:mp,m.heartbeatIntervalMs=(r=e?.heartbeatIntervalMs)!==null&&r!==void 0?r:Ap.HEARTBEAT_INTERVAL,this._disconnectOnEmptyChannelsAfterMs=(a=e?.disconnectOnEmptyChannelsAfterMs)!==null&&a!==void 0?a:2*((o=e?.heartbeatIntervalMs)!==null&&o!==void 0?o:Ap.HEARTBEAT_INTERVAL),m.transport=(l=e?.transport)!==null&&l!==void 0?l:du.getWebSocketConstructor(),m.params=e?.params,m.logger=e?.logger,m.heartbeatCallback=this._wrapHeartbeatCallback(e?.heartbeatCallback),m.sessionStorage=(c=e?.sessionStorage)!==null&&c!==void 0?c:sb(),m.reconnectAfterMs=(h=e?.reconnectAfterMs)!==null&&h!==void 0?h:(x=>tb[x-1]||nb);let v,p,g=(d=e?.vsn)!==null&&d!==void 0?d:pp;switch(g){case yc:v=(x,T)=>T(JSON.stringify(x)),p=(x,T)=>T(JSON.parse(x));break;case fu:v=this.serializer.encode.bind(this.serializer),p=this.serializer.decode.bind(this.serializer);break;default:throw new Error(`Unsupported serializer version: ${g}`)}if(m.vsn=g,m.encode=(u=e?.encode)!==null&&u!==void 0?u:v,m.decode=(f=e?.decode)!==null&&f!==void 0?f:p,m.beforeReconnect=this._reconnectAuth.bind(this),(e?.logLevel||e?.log_level)&&(this.logLevel=e.logLevel||e.log_level,m.params=Object.assign(Object.assign({},m.params),{log_level:this.logLevel})),this.worker){if(typeof window<"u"&&!window.Worker)throw new Error("Web Worker is not supported");this.workerUrl=e?.workerUrl,m.autoSendHeartbeat=!this.worker}return m}async _reconnectAuth(){await this._waitForAuthIfNeeded(),this.isConnected()||this.connect()}};var ab={url:"https://tavsogczidzskufhnfwd.supabase.co",key:"sb_publishable_4dz_GhOfOZTeqgqUbBLXgQ_ZWikF5cY"},yu={verbunden:6e3,getrennt:2e3},ms=class extends Error{constructor(e,t=e){super(t),this.code=e}},Cc=class{#e;#n=null;constructor(e=ab){this.#e=e}async#t(e,t={}){let n;try{n=await fetch(`${this.#e.url}/rest/v1/${e}`,{...t,headers:{apikey:this.#e.key,"Content-Type":"application/json",...t.headers}})}catch(a){throw new ms("netz",String(a?.message??a))}let s=await n.text(),r=null;try{r=s?JSON.parse(s):null}catch{}if(!n.ok){let a=r?.message??`HTTP ${n.status}`;throw new ms(["voll","unbekannt","kein Platz"].includes(a)?a:"netz",a)}return r}#s(e,t){return this.#t(`rpc/${e}`,{method:"POST",body:JSON.stringify(t)})}erstelle(){return this.#s("erstelle_partie",{p_farbe:"w"})}beitrete(e){return this.#s("beitrete_partie",{p_code:e})}async lade(e){return(await this.#t(`partien?code=eq.${encodeURIComponent(e)}&select=*`))?.[0]??null}ziehe(e,t,n){let s={von:t.von,nach:t.nach};return t.umwandlung&&(s.umwandlung=t.umwandlung),this.#s("ziehe",{p_code:e.code,p_token:e.token,p_zug:s,p_anzahl:n})}gibAuf(e){return this.#s("gib_auf",{p_code:e.code,p_token:e.token})}neueRunde(e){return this.#s("neue_runde",{p_code:e.code,p_token:e.token})}beobachte(e,{stand:t,gegner:n,verbindung:s}){let r=e.farbe==="w"?"b":"w",a=!1,o=!1,l=null;try{this.#n??=new gr(`${this.#e.url.replace(/^http/,"ws")}/realtime/v1`,{params:{apikey:this.#e.key}}),l=this.#n.channel(`partie:${e.code}`,{config:{presence:{key:e.farbe}}}),l.on("postgres_changes",{event:"UPDATE",schema:"public",table:"partien",filter:`code=eq.${e.code}`},u=>{!o&&u?.new&&t(u.new)}).on("presence",{event:"sync"},()=>{o||n(Object.keys(l.presenceState()).includes(r))}).subscribe(u=>{o||(a=u==="SUBSCRIBED",a&&l.track({seit:Date.now()}).catch(()=>{}),s(a))})}catch(u){console.warn("Echtzeit nicht verf\xFCgbar, frage nur regelm\xE4\xDFig nach:",u)}let c=0,h=async()=>{if(!o){if(!document.hidden)try{let u=await this.lade(e.code);!o&&u&&t(u)}catch{}o||(c=setTimeout(h,a?yu.verbunden:yu.getrennt))}};c=setTimeout(h,yu.getrennt);let d=()=>{document.hidden||o||(clearTimeout(c),h())};return document.addEventListener("visibilitychange",d),()=>{o=!0,clearTimeout(c),document.removeEventListener("visibilitychange",d),l&&this.#n?.removeChannel(l).catch(()=>{})}}};var ob="ABCDEFGHJKMNPQRSTUVWXYZ23456789",lb=new RegExp(`^[${ob}]{6}$`);var cb=(i,e)=>i.von===e.von&&i.nach===e.nach&&(i.umwandlung??null)===(e.umwandlung??null);function Cp(i,e){let t=Math.min(i.length,e.length);for(let n=0;n<t;n++)if(!cb(i[n],e[n]))return{art:"anders"};return i.length===e.length?{art:"gleich"}:e.length>i.length?{art:"weiter",neu:e.slice(t)}:e.length===0?{art:"anders"}:{art:"zurueck"}}function Ua(i){if(typeof i!="string")return null;let e=i.lastIndexOf("#"),t=(e>=0?i.slice(e+1):i).replace(/\s+/g,"").toUpperCase();return lb.test(t)?t:null}function Rp(i,e,t=({code:n,link:s})=>`Spiel REVI Schach 3D mit mir! \xD6ffne den Link \u2013 Code ${n}: ${s}`){let n=new URL(i);n.search="",n.hash=e;let s=n.toString();return{link:s,text:t({code:e,link:s})}}var Mu="schach3d.einstellungen.v1",Pp="schach3d.uhr.v1",hb=["gegenueber","weitergeben","frei"],Dp=["mensch","leicht","mittel","schwer"],Np=[0,5,10,15],ub="b",db=550,Fa={get w(){return Y("name.w")},get b(){return Y("name.b")}},fb="https://metanoiaibiza.github.io/revi-schach/",Ip=(()=>{try{return new URLSearchParams(location.search).get("profil")?.replace(/[^a-z0-9]/gi,"").slice(0,12)??""}catch{return""}})(),bu=`schach3d.online.v1${Ip?"."+Ip:""}`,pb={get patt(){return[Y("ende.patt"),Y("ende.patt.text")]},get"remis-wiederholung"(){return[Y("ende.remis"),Y("ende.wiederholung")]},get"remis-material"(){return[Y("ende.remis"),Y("ende.material")]},get"remis-50"(){return[Y("ende.remis"),Y("ende.50")]}},qi=(()=>{try{let i=window.localStorage;return i.getItem(Mu),i}catch{return null}})();function mb(){try{let i=JSON.parse(qi?.getItem(Mu)??"null");return{modus:hb.includes(i?.modus)?i.modus:"gegenueber",ton:i?.ton!==!1,gegner:Dp.includes(i?.gegner)?i.gegner:"mensch",uhr:Np.includes(i?.uhr)?i.uhr:0,glanz:i?.glanz!==!1,spiegel:i?.spiegel!==!1,held:i?.held!==!1,vibration:i?.vibration!==!1,guete:Number.isInteger(i?.guete)?Math.min(3,Math.max(0,i.guete)):0,sprache:fs.includes(i?.sprache)?i.sprache:nu()}}catch{return{modus:"gegenueber",ton:!0,gegner:"mensch",uhr:0,glanz:!0,spiegel:!0,held:!0,vibration:!0,guete:0,sprache:nu()}}}var Su=i=>new Promise(e=>setTimeout(e,i));function Lp(i){document.getElementById("laden").style.display="none",document.getElementById("fehlertext").textContent=i,document.getElementById("fehler").style.display="grid"}async function gb(){let i=document.getElementById("buehne"),e=document.getElementById("brett"),t=new Mr(qi),n=t,s=mb();Yt.an=s.ton,Cn.an=s.vibration,Kf(s.sprache),document.title=Y("produkt"),document.querySelector("#laden > div").innerHTML=`<b>${Y("produkt")}</b>${Y("laden")}`,document.querySelector("#fehler b").textContent=Y("fehler.titel");let r=!1;try{r=sessionStorage.getItem("schach3d.ohneIntro")==="1",sessionStorage.removeItem("schach3d.ohneIntro")}catch{}let a;try{a=await Xf(e,window.__modellUrl??"figuren.json",window.__modellErsatz)}catch(B){throw console.warn("Szene konnte nicht erstellt werden:",B),Lp(Y("fehler.webgl")),B}e.addEventListener("webglcontextlost",B=>{B.preventDefault(),Lp(Y("fehler.kontext"))}),a.glanz=s.glanz,a.spiegel=s.spiegel,a.held=s.held,a.guete=s.guete-1,a.beiGuete=B=>{s.guete=B,S()};let o=new xc,l=null,c=!1,h=!1,d=0,u=null,f=null,m=window.__onlineNetz??new Cc,v=a.symbolbilder(),p=()=>!f&&s.gegner!=="mensch",g=B=>p()&&B===ub,x=B=>!f&&s.modus==="gegenueber"&&B==="b"&&!p(),T=()=>!!(u||f?.aufgegeben||n.status().ende),w=()=>f?f.farbe:p()?"w":null,y=()=>f&&s.modus!=="frei"?"weitergeben":s.modus,S=()=>{try{qi?.setItem(Mu,JSON.stringify(s))}catch{}},_=Yf(),b=new xi(s.uhr,_);try{let B=xi.aus(JSON.parse(qi?.getItem(Pp)??"null"),_);B&&B.minuten===s.uhr&&n.zugliste().length>0&&(b=B)}catch{}let P=()=>je.zeigeUhr(b.aktiv?{w:b.rest("w"),b:b.rest("b"),laeuft:b.laeuft}:null);function C(){if(b.aktiv){n.zugliste().length>0&&!T()&&!je.menueOffen&&!document.hidden?b.starte(n.amZug()):b.halte();try{qi?.setItem(Pp,JSON.stringify(b.zustand()))}catch{}}P()}function D(B){u=B,K(),je.brichUmwandlungAb(),l=null,C(),Yt.ende(),I(),L(B==="w"?"b":"w",Y("ende.zeit"))}function I(){let B=n.status(),ce=n.zugliste();je.aktualisiere({amZug:n.amZug(),status:B,zeit:u,geschlagen:n.geschlagen(),vorteil:n.vorteil(),kannZurueck:ce.length>0&&!u&&!f,partieLaeuft:ce.length>0,modus:s.modus,gegner:s.gegner,uhr:s.uhr,ton:s.ton,glanz:a.glanz,spiegel:a.spiegel,held:a.held,vibration:Cn.moeglich?Cn.an:null,bilder:v,zuege:up(ce),online:f&&{code:f.code,farbe:f.farbe,gegnerBeigetreten:f.gegnerBeigetreten,gegnerDa:f.gegnerDa,wartet:f.wartet,netzFehler:f.netzFehler,aufgegeben:f.aufgegeben}}),a.markiere({gewaehlt:l,ziele:l?n.zielfelder(l):[],letzter:n.letzterZug(),schach:B.koenigsfeld})}function W(B=!1){let ce=tc(y(),w()??n.amZug());ce&&(B?(a.rig.gier=ce.gier,a.rig.kipp=ce.kipp):a.rig.setzeZiel(ce),a.anfordern())}function L(B,ce=Y("ende.matt")){let Re=B?a.juble(B):0;if(!Re)return Z();je.kino({titel:ce,text:Y("kino.gewinnt",{name:Fa[B]})},Re+400),setTimeout(()=>{T()&&Z()},Re)}function X(){if(window.__ohneIntro||r){r=!1;return}let B=a.intro();B&&(je.vorspann([{text:Y("intro.praesentiert"),ab:350,bis:Math.round(B*.27)},{titel:Y("titel"),text:Y("intro.text"),ab:Math.round(B*.42),bis:Math.round(B*.9)}],B),Yt.intro(B,a.introLandungen))}function Z(){let B=n.status();if(u){let ce=u==="w"?"b":"w";je.zeigeEnde(Y("ende.zeit"),Y("ende.gewinnt",{name:Fa[ce]}),x(ce))}else if(f?.aufgegeben){let ce=f.aufgegeben===f.farbe;je.zeigeEnde(ce?Y("ende.aufgegeben"):Y("ende.gewonnen"),ce?Y("ende.du.aufgegeben"):Y("ende.freund.aufgegeben",{name:Fa[f.farbe]}),!1)}else B.ende==="matt"?je.zeigeEnde(Y("ende.matt"),Y("ende.gewinnt",{name:Fa[B.sieger]}),x(B.sieger)):B.ende&&je.zeigeEnde(...pb[B.ende],!1)}async function $(B,ce,Re){let Ve=n.ziehe(B,ce,Re);if(!Ve)return!1;c=!0,l=null,C(),a.versteckeMarken();let F=a.wirdHeld(Ve);if(F){let nt=a.heldPlan(Ve);Yt.held(nt),Cn.held(nt);let et=n.amZug()==="w"?"b":"w";je.kino({titel:`${Y(`figur.${Ve.typ}`)} \xD7 ${Y(`figur.${Ve.geschlagen.typ}`)}`,text:Y(`angriff.${Ve.typ}`),klein:!0,kopfueber:x(et)},nt.dauer)}try{await a.spieleZug(Ve)}finally{a.abgleichen(n.figuren()),c=!1}let rt=n.status();if(u||(rt.ende?(Yt.ende(),Cn.ende()):rt.schach?(Yt.schach(),Cn.schach()):Ve.geschlagen&&!F?(Yt.schlag(Ve.typ),Cn.schlag()):F||(Yt.zug(Ve.typ),Cn.zug(Ve.typ))),I(),u)return!0;if(Ve.umwandlung&&a.verwandle(Ve.nach),rt.ende?(C(),L(rt.sieger)):(rt.schach&&a.zittere(rt.koenigsfeld),W(),V()),f?.ausstehend){let nt=f.ausstehend;f.ausstehend=null,Oe(nt)}return!0}async function le(B,ce){let Re=n.amZug(),Ve;if(ce.umwandlung&&(Ve=await je.frageUmwandlung(Re,x(Re)),!Ve||T()))return;let F=n.zuege().length,rt=f;if(rt&&Re!==rt.farbe)return;let nt={von:B,nach:ce.nach,umwandlung:Ve};rt&&(rt.wartet=!0);let et=$(B,ce.nach,Ve);rt&&(n.zuege().length===F+1?gt(rt,nt,F):rt.wartet=!1),await et}async function V(){if(f||!g(n.amZug())||T()||c||h)return;let B=++d;h=!0,I();let[ce]=await Promise.all([o.denke(n.fen(),s.gegner),Su(db)]);B===d&&(h=!1,(!ce||!await $(ce.von,ce.nach,ce.umwandlung))&&I())}function K(){d++,h=!1,o.abbrechen()}async function oe(B,ce){if(a.introLaeuft){a.introUeberspringen(),je.kino(null),Yt.introStopp();return}if(a.heldLaeuft){a.heldUeberspringen(),je.kino(null),Yt.heldStopp(),Cn.stopp();return}if(c||je.dialogOffen)return;if(T())return Z();let Re=n.amZug();if(g(Re)||f&&Re!==f.farbe)return;let Ve=et=>!!et&&n.figuren().some(ye=>ye.feld===et&&ye.farbe===Re),F=l?n.zielfelder(l):[],rt=F.find(et=>et.nach===B);if(rt)return le(l,rt);if(Ve(B)){l=B===l?null:B,I(),l&&a.wackle(l);return}let nt=F.find(et=>et.nach===ce);if(nt)return le(l,nt);l=Ve(ce)&&ce!==l?ce:null,I(),l&&a.wackle(l)}function Me(B,ce){Yt.wecken();let{figur:Re,boden:Ve}=a.feldBei(B,ce);return oe(Re,Ve)}function Ue(){a.rig.zuruecksetzen(),a.rig.setzeZiel(tc(y(),w()??n.amZug())??tc("weitergeben",w()??"w")),a.anfordern()}function Q(){l=null,a.abgleichen(n.figuren()),C(),I(),W(),V()}let de=B=>{try{B?qi?.setItem(bu,JSON.stringify({code:B.code,farbe:B.farbe,token:B.token})):qi?.removeItem(bu)}catch{}},we=()=>{try{let B=JSON.parse(qi?.getItem(bu)??"null");return B&&Ua(B.code)===B.code&&["w","b"].includes(B.farbe)&&typeof B.token=="string"?B:null}catch{return null}},Ae={get voll(){return[Y("netz.voll"),Y("netz.voll.text")]},get unbekannt(){return[Y("netz.unbekannt"),Y("netz.unbekannt.text")]},get"kein Platz"(){return[Y("netz.platz"),Y("netz.platz.text")]},get netz(){return[Y("netz.aus"),Y("netz.aus.text")]}},_e=B=>{console.warn("Online:",B),je.meldung(...Ae[B?.code]??Ae.netz)};async function Oe(B){let ce=f;if(!ce||B?.code!==ce.code||!Array.isArray(B.zuege))return;if(c){ce.ausstehend=B;return}ce.gegnerBeigetreten||=!!B.gast_da;let Re=ce.runde!=null&&B.runde!==ce.runde;ce.runde=B.runde;let Ve=ce.aufgegeben;ce.aufgegeben=B.aufgegeben??null;let F=Cp(n.zuege(),B.zuege);if(F.art==="weiter"&&F.neu.length===1&&!Re){let rt=F.neu[0];if(await $(rt.von,rt.nach,rt.umwandlung??void 0))return}F.art!=="gleich"&&!(F.art==="zurueck"&&ce.wartet)&&ce===f&&(je.brichUmwandlungAb(),n.setzeZuege(B.zuege)||console.warn("Stand vom Server ist keine g\xFCltige Partie:",B.zuege),Q(),Re&&Yt.zug()),I(),ce.aufgegeben&&!Ve&&(Yt.ende(),L(ce.aufgegeben==="w"?"b":"w",Y("ende.aufgegeben")))}async function gt(B,ce,Re){B.wartet=!0,I();for(let Ve=0;B===f;Ve++)try{let F=await m.ziehe(B,ce,Re);B.wartet=!1,B.netzFehler=!1,F?.ok||Oe({code:B.code,zuege:F?.zuege??[],aufgegeben:F?.aufgegeben,runde:F?.runde??B.runde,gast_da:!0}),I();return}catch(F){if(F instanceof ms&&F.code!=="netz"){B.wartet=!1,_e(F);return}B.netzFehler=!0,I(),await Su(Math.min(8e3,1e3*2**Ve))}}async function Fe(B){f&&lt(!1),K(),je.brichUmwandlungAb(),de(B),f={code:B.code,farbe:B.farbe,token:B.token,gegnerBeigetreten:B.farbe==="b",gegnerDa:!1,aufgegeben:null,runde:null,wartet:!1,netzFehler:!1,ausstehend:null,abmelden:null};let ce=f;n=new Mr(null),u=null,b=new xi(0,_);try{location.hash!=="#"+B.code&&history.replaceState(null,"","#"+B.code)}catch{}Q(),ce.abmelden=m.beobachte(B,{stand:Re=>Oe(Re),gegner:Re=>{ce.gegnerDa=Re,Re&&(ce.gegnerBeigetreten=!0),I()},verbindung:()=>I()});try{let Re=await m.lade(B.code);if(ce!==f)return;if(!Re){lt(),_e(new ms("unbekannt"));return}await Oe(Re)}catch{ce===f&&(ce.netzFehler=!0,I())}}function lt(B=!0){if(f&&(f.abmelden?.(),f=null,!!B)){de(null);try{history.replaceState(null,"",location.pathname+location.search)}catch{}n=t,u=null,b=new xi(s.uhr,_),Q()}}async function ht(B){let ce=we();if(ce?.code===B)return Fe(ce);if(f?.code!==B)try{let Re=await m.beitrete(B);await Fe(Re),je.meldung(Y("drin.titel"),Y("drin.text",{name:Fa[Re.farbe],start:Re.farbe==="w"?Y("drin.du"):Y("drin.freund")}))}catch(Re){_e(Re)}}function Ze(B){let ce=fb;try{let Re=location.hostname;location.protocol==="https:"&&Re!=="appassets.androidplatform.net"&&!Re.endsWith("claudeusercontent.com")&&!Re.endsWith("claude.ai")&&(ce=location.origin+location.pathname)}catch{}return Rp(ce,B,Re=>Y("einladung.nachricht",{...Re,produkt:Y("produkt")}))}async function Rt(B){let{link:ce,text:Re}=Ze(B);try{if(window.AndroidApp?.teileMit)return window.AndroidApp.teileMit(Re,Y("einladung.waehler")),"geteilt";if(window.AndroidApp?.teile)return window.AndroidApp.teile(Re),"geteilt"}catch{}if(navigator.share)try{return await navigator.share({title:Y("produkt"),text:Y("einladung.kurz",{produkt:Y("produkt")}),url:ce}),"geteilt"}catch(Ve){if(Ve?.name==="AbortError")return"abgebrochen"}return wt(ce)}async function wt(B){try{return await navigator.clipboard.writeText(B),"kopiert"}catch{try{let ce=Object.assign(document.createElement("textarea"),{value:B});ce.setAttribute("readonly",""),ce.style.cssText="position:fixed;opacity:0",document.body.append(ce),ce.select();let Re=document.execCommand("copy");return ce.remove(),Re?"kopiert":"fehlgeschlagen"}catch{return"fehlgeschlagen"}}}let je=tp(document.getElementById("hud"),{zurueck(){if(!(c||u||f)){if(K(),!n.zurueck())return I();g(n.amZug())&&n.zugliste().length>0&&n.zurueck(),Yt.zug(),Q()}},neu(){if(!c){if(f){let B=f;m.neueRunde(B).then(()=>m.lade(B.code)).then(ce=>ce&&Oe(ce)).catch(_e);return}K(),n.neu(),u=null,b=new xi(s.uhr,_),Q(),je.kino(null),Yt.introStopp(),X()}},ansicht(B){s.modus=B,S(),I(),W()},gegner(B){!Dp.includes(B)||B===s.gegner||(K(),s.gegner=B,S(),I(),W(),V())},uhr(B){!Np.includes(B)||B===s.uhr||(s.uhr=B,S(),b=new xi(B,_),u=null,C(),I(),V())},menue:()=>C(),async onlineErstellen(){try{let B=await m.erstelle();await Fe(B),je.zeigeEinladung(Ze(B.code))}catch(B){_e(B)}},onlineBeitreten(B){let ce=Ua(B);return ce?ht(ce):je.meldung(Y("code.ungueltig"),Y("code.ungueltig.text"))},einladen:()=>f&&je.zeigeEinladung(Ze(f.code)),teilen:()=>f?Rt(f.code):Promise.resolve("fehlgeschlagen"),kopieren:()=>f?wt(Ze(f.code).link):Promise.resolve("fehlgeschlagen"),aufgeben(){if(!f||T())return;let B=f;m.gibAuf(B).then(()=>m.lade(B.code)).then(ce=>ce&&Oe(ce)).catch(_e)},onlineVerlassen:()=>lt(),sprache(B){if(fs.includes(B)){s.sprache=B,S();try{sessionStorage.setItem("schach3d.ohneIntro","1")}catch{}location.reload()}},vibration(B){s.vibration=Cn.an=B,Cn.tipp(),S(),I()},held(B){s.held=B,a.held=B,S(),I()},spiegel(B){s.spiegel=B,a.spiegel=B,S(),I()},glanz(B){s.glanz=B,a.glanz=B,S(),I()},ansichtZurueck:Ue,ton(B){s.ton=B,Yt.an=B,B&&Yt.zug(),S(),I()},vollbild(){try{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())?.catch?.(()=>{})}catch{}}});qf(e,{tipp:Me,doppeltipp(B,ce){let{figur:Re,boden:Ve}=a.feldBei(B,ce);Re||Ve?Me(B,ce):Ue()},ziehen(B,ce){a.rig.drehe(B,ce),a.anfordern()},zoom(B){a.rig.zoome(B),a.anfordern()},verschieben(B,ce){a.rig.verschiebe(B,ce),a.anfordern()}});function pt(){let B=i.getBoundingClientRect();a.rand=je.raender(),a.groesse(B.width,B.height,window.devicePixelRatio)}new ResizeObserver(pt).observe(i),window.addEventListener("orientationchange",pt),setInterval(()=>{if(_(),!b.aktiv)return;b.laeuft&&P();let B=T()?null:b.abgelaufen();B&&D(B)},200),document.addEventListener("visibilitychange",C),window.addEventListener("pagehide",C),a.abgleichen(n.figuren()),I(),C(),W(!0),pt(),I(),document.getElementById("laden").style.display="none",n.status().ende?Z():X(),V();let ln=Ua(location.hash);return ln?ht(ln):we()&&Fe(we()),window.addEventListener("hashchange",()=>{let B=Ua(location.hash);B&&B!==f?.code&&ht(B)}),{get spiel(){return n},szene:a,einst:s,gegner:o,online:()=>f&&{code:f.code,farbe:f.farbe,gegnerDa:f.gegnerDa,gegnerBeigetreten:f.gegnerBeigetreten,wartet:f.wartet,aufgegeben:f.aufgegeben},uhr:()=>b,tippeFeld:B=>oe(null,B),intro:()=>{window.__ohneIntro=!1,X()},async ruhig(){for(;c||a.beschaeftigt||h||f?.wartet;)await Su(20)}}}var Up=gb();window.__schach={fertig:Up};Up.then(i=>Object.defineProperties(window.__schach,Object.getOwnPropertyDescriptors(i)),()=>{});
