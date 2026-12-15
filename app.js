function Xl(n){return n!==null?{comment:n,variations:[]}:{variations:[]}}function $l(n,e,t,i,s){let a={move:n,variations:s};return e&&(a.suffix=e),t&&(a.nag=t),i!==null&&(a.comment=i),a}function Kl(...n){let[e,...t]=n,i=e;for(let s of t)s!==null&&(i.variations=[s,...s.variations],s.variations=[],i=s);return e}function Yl(n,e){if(e.marker&&e.marker.comment){let t=e.root;for(;;){let i=t.variations[0];if(!i){t.comment=e.marker.comment;break}t=i}}return{headers:n,root:e.root,result:(e.marker&&e.marker.result)??void 0}}function Zl(n,e){function t(){this.constructor=n}t.prototype=e.prototype,n.prototype=new t}function T4(n,e,t,i){var s=Error.call(this,n);return Object.setPrototypeOf&&Object.setPrototypeOf(s,T4.prototype),s.expected=e,s.found=t,s.location=i,s.name="SyntaxError",s}Zl(T4,Error);function Bs(n,e,t){return t=t||" ",n.length>e?n:(e-=n.length,t+=t.repeat(e),n+t.slice(0,e))}T4.prototype.format=function(n){var e="Error: "+this.message;if(this.location){var t=null,i;for(i=0;i<n.length;i++)if(n[i].source===this.location.source){t=n[i].text.split(/\r\n|\n|\r/g);break}var s=this.location.start,a=this.location.source&&typeof this.location.source.offset=="function"?this.location.source.offset(s):s,r=this.location.source+":"+a.line+":"+a.column;if(t){var c=this.location.end,o=Bs("",a.line.toString().length," "),l=t[s.line-1],f=s.line===c.line?c.column:l.length+1,u=f-s.column||1;e+=`
 --> `+r+`
`+o+` |
`+a.line+" | "+l+`
`+o+" | "+Bs("",s.column-1," ")+Bs("",u,"^")}else e+=`
 at `+r}return e};T4.buildMessage=function(n,e){var t={literal:function(l){return'"'+s(l.text)+'"'},class:function(l){var f=l.parts.map(function(u){return Array.isArray(u)?a(u[0])+"-"+a(u[1]):a(u)});return"["+(l.inverted?"^":"")+f.join("")+"]"},any:function(){return"any character"},end:function(){return"end of input"},other:function(l){return l.description}};function i(l){return l.charCodeAt(0).toString(16).toUpperCase()}function s(l){return l.replace(/\\/g,"\\\\").replace(/"/g,'\\"').replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(f){return"\\x0"+i(f)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(f){return"\\x"+i(f)})}function a(l){return l.replace(/\\/g,"\\\\").replace(/\]/g,"\\]").replace(/\^/g,"\\^").replace(/-/g,"\\-").replace(/\0/g,"\\0").replace(/\t/g,"\\t").replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/[\x00-\x0F]/g,function(f){return"\\x0"+i(f)}).replace(/[\x10-\x1F\x7F-\x9F]/g,function(f){return"\\x"+i(f)})}function r(l){return t[l.type](l)}function c(l){var f=l.map(r),u,h;if(f.sort(),f.length>0){for(u=1,h=1;u<f.length;u++)f[u-1]!==f[u]&&(f[h]=f[u],h++);f.length=h}switch(f.length){case 1:return f[0];case 2:return f[0]+" or "+f[1];default:return f.slice(0,-1).join(", ")+", or "+f[f.length-1]}}function o(l){return l?'"'+s(l)+'"':"end of input"}return"Expected "+c(n)+" but "+o(e)+" found."};function jl(n,e){e=e!==void 0?e:{};var t={},i=e.grammarSource,s={pgn:L4},a=L4,r="[",c='"',o="]",l=".",f="O-O-O",u="O-O",h="0-0-0",d="0-0",p="$",v="{",m="}",g=";",y="(",T=")",x="1-0",C="0-1",L="1/2-1/2",M="*",b=/^[a-zA-Z]/,F=/^[^"]/,I=/^[0-9]/,P=/^[.]/,V=/^[a-zA-Z1-8\-=]/,Y=/^[+#]/,N=/^[!?]/,$=/^[^}]/,J=/^[^\r\n]/,q=/^[ \t\r\n]/,le=J2("tag pair"),K=Qe("[",!1),ae=Qe('"',!1),ce=Qe("]",!1),ze=J2("tag name"),Fe=D2([["a","z"],["A","Z"]],!1,!1),ee=J2("tag value"),Me=D2(['"'],!0,!1),ye=J2("move number"),Ee=D2([["0","9"]],!1,!1),xe=Qe(".",!1),Be=D2(["."],!1,!1),p2=J2("standard algebraic notation"),Ie=Qe("O-O-O",!1),n2=Qe("O-O",!1),a2=Qe("0-0-0",!1),Re=Qe("0-0",!1),x2=D2([["a","z"],["A","Z"],["1","8"],"-","="],!1,!1),_2=D2(["+","#"],!1,!1),H=J2("suffix annotation"),re=D2(["!","?"],!1,!1),De=J2("NAG"),Xe=Qe("$",!1),Ke=J2("brace comment"),c2=Qe("{",!1),N2=D2(["}"],!0,!1),D=Qe("}",!1),$2=J2("rest of line comment"),m2=Qe(";",!1),h2=D2(["\r",`
`],!0,!1),_e=J2("variation"),C2=Qe("(",!1),ke=Qe(")",!1),Ge=J2("game termination marker"),w=Qe("1-0",!1),_=Qe("0-1",!1),G=Qe("1/2-1/2",!1),fe=Qe("*",!1),se=J2("whitespace"),de=D2([" ","	","\r",`
`],!1,!1),ve=function(z,E){return Yl(z,E)},Q=function(z){return Object.fromEntries(z)},te=function(z,E){return[z,E]},me=function(z,E){return{root:z,marker:E}},A=function(z,E){return Kl(Xl(z),...E.flat())},ne=function(z,E,k,Z,ie){return $l(z,E,k,Z,ie)},j=function(z){return z},ge=function(z){return z.replace(/[\r\n]+/g," ")},he=function(z){return z.trim()},pe=function(z){return z},Ae=function(z,E){return{result:z,comment:E}},O=e.peg$currPos|0,oe=[{line:1,column:1}],be=O,Ve=e.peg$maxFailExpected||[],W=e.peg$silentFails|0,i2;if(e.startRule){if(!(e.startRule in s))throw new Error(`Can't start parsing from rule "`+e.startRule+'".');a=s[e.startRule]}function Qe(z,E){return{type:"literal",text:z,ignoreCase:E}}function D2(z,E,k){return{type:"class",parts:z,inverted:E,ignoreCase:k}}function J3(){return{type:"end"}}function J2(z){return{type:"other",description:z}}function Q3(z){var E=oe[z],k;if(E)return E;if(z>=oe.length)k=oe.length-1;else for(k=z;!oe[--k];);for(E=oe[k],E={line:E.line,column:E.column};k<z;)n.charCodeAt(k)===10?(E.line++,E.column=1):E.column++,k++;return oe[z]=E,E}function I0(z,E,k){var Z=Q3(z),ie=Q3(E),ue={source:i,start:{offset:z,line:Z.line,column:Z.column},end:{offset:E,line:ie.line,column:ie.column}};return ue}function Pe(z){O<be||(O>be&&(be=O,Ve=[]),Ve.push(z))}function Q1(z,E,k){return new T4(T4.buildMessage(z,E),z,E,k)}function L4(){var z,E,k;return z=O,E=ei(),k=ii(),z=ve(E,k),z}function ei(){var z,E,k;for(z=O,E=[],k=D0();k!==t;)E.push(k),k=D0();return k=B(),z=Q(E),z}function D0(){var z,E,k,Z,ie,ue,Ue;return W++,z=O,B(),n.charCodeAt(O)===91?(E=r,O++):(E=t,W===0&&Pe(K)),E!==t?(B(),k=C4(),k!==t?(B(),n.charCodeAt(O)===34?(Z=c,O++):(Z=t,W===0&&Pe(ae)),Z!==t?(ie=ti(),n.charCodeAt(O)===34?(ue=c,O++):(ue=t,W===0&&Pe(ae)),ue!==t?(B(),n.charCodeAt(O)===93?(Ue=o,O++):(Ue=t,W===0&&Pe(ce)),Ue!==t?z=te(k,ie):(O=z,z=t)):(O=z,z=t)):(O=z,z=t)):(O=z,z=t)):(O=z,z=t),W--,z===t&&W===0&&Pe(le),z}function C4(){var z,E,k;if(W++,z=O,E=[],k=n.charAt(O),b.test(k)?O++:(k=t,W===0&&Pe(Fe)),k!==t)for(;k!==t;)E.push(k),k=n.charAt(O),b.test(k)?O++:(k=t,W===0&&Pe(Fe));else E=t;return E!==t?z=n.substring(z,O):z=E,W--,z===t&&(E=t,W===0&&Pe(ze)),z}function ti(){var z,E,k;for(W++,z=O,E=[],k=n.charAt(O),F.test(k)?O++:(k=t,W===0&&Pe(Me));k!==t;)E.push(k),k=n.charAt(O),F.test(k)?O++:(k=t,W===0&&Pe(Me));return z=n.substring(z,O),W--,E=t,W===0&&Pe(ee),z}function ii(){var z,E,k;return z=O,E=Lt(),B(),k=X(),k===t&&(k=null),B(),z=me(E,k),z}function Lt(){var z,E,k,Z;for(z=O,E=k0(),E===t&&(E=null),k=[],Z=ni();Z!==t;)k.push(Z),Z=ni();return z=A(E,k),z}function ni(){var z,E,k,Z,ie,ue,Ue,Ye;if(z=O,B(),si(),B(),E=ai(),E!==t){for(k=Us(),k===t&&(k=null),Z=[],ie=ri();ie!==t;)Z.push(ie),ie=ri();for(ie=B(),ue=k0(),ue===t&&(ue=null),Ue=[],Ye=R();Ye!==t;)Ue.push(Ye),Ye=R();z=ne(E,k,Z,ue,Ue)}else O=z,z=t;return z}function si(){var z,E,k,Z,ie,ue;for(W++,z=O,E=[],k=n.charAt(O),I.test(k)?O++:(k=t,W===0&&Pe(Ee));k!==t;)E.push(k),k=n.charAt(O),I.test(k)?O++:(k=t,W===0&&Pe(Ee));if(n.charCodeAt(O)===46?(k=l,O++):(k=t,W===0&&Pe(xe)),k!==t){for(Z=B(),ie=[],ue=n.charAt(O),P.test(ue)?O++:(ue=t,W===0&&Pe(Be));ue!==t;)ie.push(ue),ue=n.charAt(O),P.test(ue)?O++:(ue=t,W===0&&Pe(Be));E=[E,k,Z,ie],z=E}else O=z,z=t;return W--,z===t&&(E=t,W===0&&Pe(ye)),z}function ai(){var z,E,k,Z,ie,ue;if(W++,z=O,E=O,n.substr(O,5)===f?(k=f,O+=5):(k=t,W===0&&Pe(Ie)),k===t&&(n.substr(O,3)===u?(k=u,O+=3):(k=t,W===0&&Pe(n2)),k===t&&(n.substr(O,5)===h?(k=h,O+=5):(k=t,W===0&&Pe(a2)),k===t&&(n.substr(O,3)===d?(k=d,O+=3):(k=t,W===0&&Pe(Re)),k===t))))if(k=O,Z=n.charAt(O),b.test(Z)?O++:(Z=t,W===0&&Pe(Fe)),Z!==t){if(ie=[],ue=n.charAt(O),V.test(ue)?O++:(ue=t,W===0&&Pe(x2)),ue!==t)for(;ue!==t;)ie.push(ue),ue=n.charAt(O),V.test(ue)?O++:(ue=t,W===0&&Pe(x2));else ie=t;ie!==t?(Z=[Z,ie],k=Z):(O=k,k=t)}else O=k,k=t;return k!==t?(Z=n.charAt(O),Y.test(Z)?O++:(Z=t,W===0&&Pe(_2)),Z===t&&(Z=null),k=[k,Z],E=k):(O=E,E=t),E!==t?z=n.substring(z,O):z=E,W--,z===t&&(E=t,W===0&&Pe(p2)),z}function Us(){var z,E,k;for(W++,z=O,E=[],k=n.charAt(O),N.test(k)?O++:(k=t,W===0&&Pe(re));k!==t;)E.push(k),E.length>=2?k=t:(k=n.charAt(O),N.test(k)?O++:(k=t,W===0&&Pe(re)));return E.length<1?(O=z,z=t):z=E,W--,z===t&&(E=t,W===0&&Pe(H)),z}function ri(){var z,E,k,Z,ie;if(W++,z=O,B(),n.charCodeAt(O)===36?(E=p,O++):(E=t,W===0&&Pe(Xe)),E!==t){if(k=O,Z=[],ie=n.charAt(O),I.test(ie)?O++:(ie=t,W===0&&Pe(Ee)),ie!==t)for(;ie!==t;)Z.push(ie),ie=n.charAt(O),I.test(ie)?O++:(ie=t,W===0&&Pe(Ee));else Z=t;Z!==t?k=n.substring(k,O):k=Z,k!==t?z=j(k):(O=z,z=t)}else O=z,z=t;return W--,z===t&&W===0&&Pe(De),z}function k0(){var z;return z=ci(),z===t&&(z=S()),z}function ci(){var z,E,k,Z,ie;if(W++,z=O,n.charCodeAt(O)===123?(E=v,O++):(E=t,W===0&&Pe(c2)),E!==t){for(k=O,Z=[],ie=n.charAt(O),$.test(ie)?O++:(ie=t,W===0&&Pe(N2));ie!==t;)Z.push(ie),ie=n.charAt(O),$.test(ie)?O++:(ie=t,W===0&&Pe(N2));k=n.substring(k,O),n.charCodeAt(O)===125?(Z=m,O++):(Z=t,W===0&&Pe(D)),Z!==t?z=ge(k):(O=z,z=t)}else O=z,z=t;return W--,z===t&&(E=t,W===0&&Pe(Ke)),z}function S(){var z,E,k,Z,ie;if(W++,z=O,n.charCodeAt(O)===59?(E=g,O++):(E=t,W===0&&Pe(m2)),E!==t){for(k=O,Z=[],ie=n.charAt(O),J.test(ie)?O++:(ie=t,W===0&&Pe(h2));ie!==t;)Z.push(ie),ie=n.charAt(O),J.test(ie)?O++:(ie=t,W===0&&Pe(h2));k=n.substring(k,O),z=he(k)}else O=z,z=t;return W--,z===t&&(E=t,W===0&&Pe($2)),z}function R(){var z,E,k,Z;return W++,z=O,B(),n.charCodeAt(O)===40?(E=y,O++):(E=t,W===0&&Pe(C2)),E!==t?(k=Lt(),k!==t?(B(),n.charCodeAt(O)===41?(Z=T,O++):(Z=t,W===0&&Pe(ke)),Z!==t?z=pe(k):(O=z,z=t)):(O=z,z=t)):(O=z,z=t),W--,z===t&&W===0&&Pe(_e),z}function X(){var z,E,k;return W++,z=O,n.substr(O,3)===x?(E=x,O+=3):(E=t,W===0&&Pe(w)),E===t&&(n.substr(O,3)===C?(E=C,O+=3):(E=t,W===0&&Pe(_)),E===t&&(n.substr(O,7)===L?(E=L,O+=7):(E=t,W===0&&Pe(G)),E===t&&(n.charCodeAt(O)===42?(E=M,O++):(E=t,W===0&&Pe(fe))))),E!==t?(B(),k=k0(),k===t&&(k=null),z=Ae(E,k)):(O=z,z=t),W--,z===t&&(E=t,W===0&&Pe(Ge)),z}function B(){var z,E;for(W++,z=[],E=n.charAt(O),q.test(E)?O++:(E=t,W===0&&Pe(de));E!==t;)z.push(E),E=n.charAt(O),q.test(E)?O++:(E=t,W===0&&Pe(de));return W--,E=t,W===0&&Pe(se),z}if(i2=a(),e.peg$library)return{peg$result:i2,peg$currPos:O,peg$FAILED:t,peg$maxFailExpected:Ve,peg$maxFailPos:be};if(i2!==t&&O===n.length)return i2;throw i2!==t&&O<n.length&&Pe(J3()),Q1(Ve,be<n.length?n.charAt(be):null,be<n.length?I0(be,be+1):I0(be,be))}var fi=0xffffffffffffffffn;function Os(n,e){return(n<<e|n>>64n-e)&0xffffffffffffffffn}function dc(n,e){return n*e&fi}function Jl(n){return function(){let e=BigInt(n&fi),t=BigInt(n>>64n&fi),i=dc(Os(dc(e,5n),7n),9n);return t^=e,e=(Os(e,24n)^t^t<<16n)&fi,t=Os(t,37n),n=t<<64n|e,i}}var ui=Jl(0xa187eb39cdcaed8f31c4b365b102e01en),Ql=Array.from({length:2},()=>Array.from({length:6},()=>Array.from({length:128},()=>ui()))),e8=Array.from({length:8},()=>ui()),t8=Array.from({length:16},()=>ui()),Hs=ui(),t1="w",g1="b",P2="p",Xs="n",hi="b",U0="r",At="q",k2="k",Gs="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",w4=class{color;from;to;piece;captured;promotion;flags;san;lan;before;after;constructor(e,t){let{color:i,piece:s,from:a,to:r,flags:c,captured:o,promotion:l}=t,f=V2(a),u=V2(r);this.color=i,this.piece=s,this.from=f,this.to=u,this.san=e._moveToSan(t,e._moves({legal:!0})),this.lan=f+u,this.before=e.fen(),e._makeMove(t),this.after=e.fen(),e._undoMove(),this.flags="";for(let h in We)We[h]&c&&(this.flags+=e4[h]);o&&(this.captured=o),l&&(this.promotion=l,this.lan+=l)}isCapture(){return this.flags.indexOf(e4.CAPTURE)>-1}isPromotion(){return this.flags.indexOf(e4.PROMOTION)>-1}isEnPassant(){return this.flags.indexOf(e4.EP_CAPTURE)>-1}isKingsideCastle(){return this.flags.indexOf(e4.KSIDE_CASTLE)>-1}isQueensideCastle(){return this.flags.indexOf(e4.QSIDE_CASTLE)>-1}isBigPawn(){return this.flags.indexOf(e4.BIG_PAWN)>-1}},Y2=-1,e4={NORMAL:"n",CAPTURE:"c",BIG_PAWN:"b",EP_CAPTURE:"e",PROMOTION:"p",KSIDE_CASTLE:"k",QSIDE_CASTLE:"q",NULL_MOVE:"-"};var We={NORMAL:1,CAPTURE:2,BIG_PAWN:4,EP_CAPTURE:8,PROMOTION:16,KSIDE_CASTLE:32,QSIDE_CASTLE:64,NULL_MOVE:128},$s={Event:"?",Site:"?",Date:"????.??.??",Round:"?",White:"?",Black:"?",Result:"*"},i8={WhiteTitle:null,BlackTitle:null,WhiteElo:null,BlackElo:null,WhiteUSCF:null,BlackUSCF:null,WhiteNA:null,BlackNA:null,WhiteType:null,BlackType:null,EventDate:null,EventSponsor:null,Section:null,Stage:null,Board:null,Opening:null,Variation:null,SubVariation:null,ECO:null,NIC:null,Time:null,UTCTime:null,UTCDate:null,TimeControl:null,SetUp:null,FEN:null,Termination:null,Annotator:null,Mode:null,PlyCount:null},n8={...$s,...i8},He={a8:0,b8:1,c8:2,d8:3,e8:4,f8:5,g8:6,h8:7,a7:16,b7:17,c7:18,d7:19,e7:20,f7:21,g7:22,h7:23,a6:32,b6:33,c6:34,d6:35,e6:36,f6:37,g6:38,h6:39,a5:48,b5:49,c5:50,d5:51,e5:52,f5:53,g5:54,h5:55,a4:64,b4:65,c4:66,d4:67,e4:68,f4:69,g4:70,h4:71,a3:80,b3:81,c3:82,d3:83,e3:84,f3:85,g3:86,h3:87,a2:96,b2:97,c2:98,d2:99,e2:100,f2:101,g2:102,h2:103,a1:112,b1:113,c1:114,d1:115,e1:116,f1:117,g1:118,h1:119},Vs={b:[16,32,17,15],w:[-16,-32,-17,-15]},pc={n:[-18,-33,-31,-14,18,33,31,14],b:[-17,-15,17,15],r:[-16,1,16,-1],q:[-17,-16,-15,1,17,16,15,-1],k:[-17,-16,-15,1,17,16,15,-1]},s8=[20,0,0,0,0,0,0,24,0,0,0,0,0,0,20,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,24,24,24,24,24,24,56,0,56,24,24,24,24,24,24,0,0,0,0,0,0,2,53,56,53,2,0,0,0,0,0,0,0,0,0,0,0,20,2,24,2,20,0,0,0,0,0,0,0,0,0,0,20,0,0,24,0,0,20,0,0,0,0,0,0,0,0,20,0,0,0,24,0,0,0,20,0,0,0,0,0,0,20,0,0,0,0,24,0,0,0,0,20,0,0,0,0,20,0,0,0,0,0,24,0,0,0,0,0,20,0,0,20,0,0,0,0,0,0,24,0,0,0,0,0,0,20],a8=[17,0,0,0,0,0,0,16,0,0,0,0,0,0,15,0,0,17,0,0,0,0,0,16,0,0,0,0,0,15,0,0,0,0,17,0,0,0,0,16,0,0,0,0,15,0,0,0,0,0,0,17,0,0,0,16,0,0,0,15,0,0,0,0,0,0,0,0,17,0,0,16,0,0,15,0,0,0,0,0,0,0,0,0,0,17,0,16,0,15,0,0,0,0,0,0,0,0,0,0,0,0,17,16,15,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,-1,-1,-1,-1,-1,-1,-1,0,0,0,0,0,0,0,-15,-16,-17,0,0,0,0,0,0,0,0,0,0,0,0,-15,0,-16,0,-17,0,0,0,0,0,0,0,0,0,0,-15,0,0,-16,0,0,-17,0,0,0,0,0,0,0,0,-15,0,0,0,-16,0,0,0,-17,0,0,0,0,0,0,-15,0,0,0,0,-16,0,0,0,0,-17,0,0,0,0,-15,0,0,0,0,0,-16,0,0,0,0,0,-17,0,0,-15,0,0,0,0,0,0,-16,0,0,0,0,0,0,-17],r8={p:1,n:2,b:4,r:8,q:16,k:32},c8="pnbrqkPNBRQK",mc=[Xs,hi,U0,At],o8=7,l8=6,f8=1,h8=0,li={[k2]:We.KSIDE_CASTLE,[At]:We.QSIDE_CASTLE},wt={w:[{square:He.a1,flag:We.QSIDE_CASTLE},{square:He.h1,flag:We.KSIDE_CASTLE}],b:[{square:He.a8,flag:We.QSIDE_CASTLE},{square:He.h8,flag:We.KSIDE_CASTLE}]},u8={b:f8,w:l8},Ws="--";function t4(n){return n>>4}function B0(n){return n&15}function Mc(n){return"0123456789".indexOf(n)!==-1}function V2(n){let e=B0(n),t=t4(n);return"abcdefgh".substring(e,e+1)+"87654321".substring(t,t+1)}function F0(n){return n===t1?g1:t1}function d8(n){let e=n.split(/\s+/);if(e.length!==6)return{ok:!1,error:"Invalid FEN: must contain six space-delimited fields"};let t=parseInt(e[5],10);if(isNaN(t)||t<=0)return{ok:!1,error:"Invalid FEN: move number must be a positive integer"};let i=parseInt(e[4],10);if(isNaN(i)||i<0)return{ok:!1,error:"Invalid FEN: half move counter number must be a non-negative integer"};if(!/^(-|[abcdefgh][36])$/.test(e[3]))return{ok:!1,error:"Invalid FEN: en-passant square is invalid"};if(/[^kKqQ-]/.test(e[2]))return{ok:!1,error:"Invalid FEN: castling availability is invalid"};if(!/^(w|b)$/.test(e[1]))return{ok:!1,error:"Invalid FEN: side-to-move is invalid"};let s=e[0].split("/");if(s.length!==8)return{ok:!1,error:"Invalid FEN: piece data does not contain 8 '/'-delimited rows"};for(let r=0;r<s.length;r++){let c=0,o=!1;for(let l=0;l<s[r].length;l++)if(Mc(s[r][l])){if(o)return{ok:!1,error:"Invalid FEN: piece data is invalid (consecutive number)"};c+=parseInt(s[r][l],10),o=!0}else{if(!/^[prnbqkPRNBQK]$/.test(s[r][l]))return{ok:!1,error:"Invalid FEN: piece data is invalid (invalid piece)"};c+=1,o=!1}if(c!==8)return{ok:!1,error:"Invalid FEN: piece data is invalid (too many squares in rank)"}}if(e[3][1]=="3"&&e[1]=="w"||e[3][1]=="6"&&e[1]=="b")return{ok:!1,error:"Invalid FEN: illegal en-passant square"};let a=[{color:"white",regex:/K/g},{color:"black",regex:/k/g}];for(let{color:r,regex:c}of a){if(!c.test(e[0]))return{ok:!1,error:`Invalid FEN: missing ${r} king`};if((e[0].match(c)||[]).length>1)return{ok:!1,error:`Invalid FEN: too many ${r} kings`}}return Array.from(s[0]+s[7]).some(r=>r.toUpperCase()==="P")?{ok:!1,error:"Invalid FEN: some pawns are on the edge rows"}:{ok:!0}}function p8(n,e){let t=n.from,i=n.to,s=n.piece,a=0,r=0,c=0;for(let o=0,l=e.length;o<l;o++){let f=e[o].from,u=e[o].to,h=e[o].piece;s===h&&t!==f&&i===u&&(a++,t4(t)===t4(f)&&r++,B0(t)===B0(f)&&c++)}return a>0?r>0&&c>0?V2(t):c>0?V2(t).charAt(1):V2(t).charAt(0):""}function Tt(n,e,t,i,s,a=void 0,r=We.NORMAL){let c=t4(i);if(s===P2&&(c===o8||c===h8))for(let o=0;o<mc.length;o++){let l=mc[o];n.push({color:e,from:t,to:i,piece:s,captured:a,promotion:l,flags:r|We.PROMOTION})}else n.push({color:e,from:t,to:i,piece:s,captured:a,flags:r})}function gc(n){let e=n.charAt(0);return e>="a"&&e<="h"?n.match(/[a-h]\d.*[a-h]\d/)?void 0:P2:(e=e.toLowerCase(),e==="o"?k2:e)}function qs(n){return n.replace(/=/,"").replace(/[+#]?[?!]*$/,"")}var R1=class{_board=new Array(128);_turn=t1;_header={};_kings={w:Y2,b:Y2};_epSquare=-1;_halfMoves=0;_moveNumber=0;_history=[];_comments={};_castling={w:0,b:0};_hash=0n;_positionCount=new Map;constructor(e=Gs,{skipValidation:t=!1}={}){this.load(e,{skipValidation:t})}clear({preserveHeaders:e=!1}={}){this._board=new Array(128),this._kings={w:Y2,b:Y2},this._turn=t1,this._castling={w:0,b:0},this._epSquare=Y2,this._halfMoves=0,this._moveNumber=1,this._history=[],this._comments={},this._header=e?this._header:{...n8},this._hash=this._computeHash(),this._positionCount=new Map,this._header.SetUp=null,this._header.FEN=null}load(e,{skipValidation:t=!1,preserveHeaders:i=!1}={}){let s=e.split(/\s+/);if(s.length>=2&&s.length<6){let c=["-","-","0","1"];e=s.concat(c.slice(-(6-s.length))).join(" ")}if(s=e.split(/\s+/),!t){let{ok:c,error:o}=d8(e);if(!c)throw new Error(o)}let a=s[0],r=0;this.clear({preserveHeaders:i});for(let c=0;c<a.length;c++){let o=a.charAt(c);if(o==="/")r+=8;else if(Mc(o))r+=parseInt(o,10);else{let l=o<"a"?t1:g1;this._put({type:o.toLowerCase(),color:l},V2(r)),r++}}this._turn=s[1],s[2].indexOf("K")>-1&&(this._castling.w|=We.KSIDE_CASTLE),s[2].indexOf("Q")>-1&&(this._castling.w|=We.QSIDE_CASTLE),s[2].indexOf("k")>-1&&(this._castling.b|=We.KSIDE_CASTLE),s[2].indexOf("q")>-1&&(this._castling.b|=We.QSIDE_CASTLE),this._epSquare=s[3]==="-"?Y2:He[s[3]],this._halfMoves=parseInt(s[4],10),this._moveNumber=parseInt(s[5],10),this._hash=this._computeHash(),this._updateSetup(e),this._incPositionCount()}fen({forceEnpassantSquare:e=!1}={}){let t=0,i="";for(let r=He.a8;r<=He.h1;r++){if(this._board[r]){t>0&&(i+=t,t=0);let{color:c,type:o}=this._board[r];i+=c===t1?o.toUpperCase():o.toLowerCase()}else t++;r+1&136&&(t>0&&(i+=t),r!==He.h1&&(i+="/"),t=0,r+=8)}let s="";this._castling[t1]&We.KSIDE_CASTLE&&(s+="K"),this._castling[t1]&We.QSIDE_CASTLE&&(s+="Q"),this._castling[g1]&We.KSIDE_CASTLE&&(s+="k"),this._castling[g1]&We.QSIDE_CASTLE&&(s+="q"),s=s||"-";let a="-";if(this._epSquare!==Y2)if(e)a=V2(this._epSquare);else{let r=this._epSquare+(this._turn===t1?16:-16),c=[r+1,r-1];for(let o of c){if(o&136)continue;let l=this._turn;if(this._board[o]?.color===l&&this._board[o]?.type===P2){this._makeMove({color:l,from:o,to:this._epSquare,piece:P2,captured:P2,flags:We.EP_CAPTURE});let f=!this._isKingAttacked(l);if(this._undoMove(),f){a=V2(this._epSquare);break}}}}return[i,this._turn,s,a,this._halfMoves,this._moveNumber].join(" ")}_pieceKey(e){if(!this._board[e])return 0n;let{color:t,type:i}=this._board[e],s={w:0,b:1}[t],a={p:0,n:1,b:2,r:3,q:4,k:5}[i];return Ql[s][a][e]}_epKey(){return this._epSquare===Y2?0n:e8[this._epSquare&7]}_castlingKey(){let e=this._castling.w>>5|this._castling.b>>3;return t8[e]}_computeHash(){let e=0n;for(let t=He.a8;t<=He.h1;t++){if(t&136){t+=7;continue}this._board[t]&&(e^=this._pieceKey(t))}return e^=this._epKey(),e^=this._castlingKey(),this._turn==="b"&&(e^=Hs),e}_updateSetup(e){this._history.length>0||(e!==Gs?(this._header.SetUp="1",this._header.FEN=e):(this._header.SetUp=null,this._header.FEN=null))}reset(){this.load(Gs)}get(e){return this._board[He[e]]}findPiece(e){let t=[];for(let i=He.a8;i<=He.h1;i++){if(i&136){i+=7;continue}!this._board[i]||this._board[i]?.color!==e.color||this._board[i].color===e.color&&this._board[i].type===e.type&&t.push(V2(i))}return t}put({type:e,color:t},i){return this._put({type:e,color:t},i)?(this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),!0):!1}_set(e,t){this._hash^=this._pieceKey(e),this._board[e]=t,this._hash^=this._pieceKey(e)}_put({type:e,color:t},i){if(c8.indexOf(e.toLowerCase())===-1||!(i in He))return!1;let s=He[i];if(e==k2&&!(this._kings[t]==Y2||this._kings[t]==s))return!1;let a=this._board[s];return a&&a.type===k2&&(this._kings[a.color]=Y2),this._set(s,{type:e,color:t}),e===k2&&(this._kings[t]=s),!0}_clear(e){this._hash^=this._pieceKey(e),delete this._board[e]}remove(e){let t=this.get(e);return this._clear(He[e]),t&&t.type===k2&&(this._kings[t.color]=Y2),this._updateCastlingRights(),this._updateEnPassantSquare(),this._updateSetup(this.fen()),t}_updateCastlingRights(){this._hash^=this._castlingKey();let e=this._board[He.e1]?.type===k2&&this._board[He.e1]?.color===t1,t=this._board[He.e8]?.type===k2&&this._board[He.e8]?.color===g1;(!e||this._board[He.a1]?.type!==U0||this._board[He.a1]?.color!==t1)&&(this._castling.w&=-65),(!e||this._board[He.h1]?.type!==U0||this._board[He.h1]?.color!==t1)&&(this._castling.w&=-33),(!t||this._board[He.a8]?.type!==U0||this._board[He.a8]?.color!==g1)&&(this._castling.b&=-65),(!t||this._board[He.h8]?.type!==U0||this._board[He.h8]?.color!==g1)&&(this._castling.b&=-33),this._hash^=this._castlingKey()}_updateEnPassantSquare(){if(this._epSquare===Y2)return;let e=this._epSquare+(this._turn===t1?-16:16),t=this._epSquare+(this._turn===t1?16:-16),i=[t+1,t-1];if(this._board[e]!==null||this._board[this._epSquare]!==null||this._board[t]?.color!==F0(this._turn)||this._board[t]?.type!==P2){this._hash^=this._epKey(),this._epSquare=Y2;return}let s=a=>!(a&136)&&this._board[a]?.color===this._turn&&this._board[a]?.type===P2;i.some(s)||(this._hash^=this._epKey(),this._epSquare=Y2)}_attacked(e,t,i){let s=[];for(let a=He.a8;a<=He.h1;a++){if(a&136){a+=7;continue}if(this._board[a]===void 0||this._board[a].color!==e)continue;let r=this._board[a],c=a-t;if(c===0)continue;let o=c+119;if(s8[o]&r8[r.type]){if(r.type===P2){if(c>0&&r.color===t1||c<=0&&r.color===g1)if(i)s.push(V2(a));else return!0;continue}if(r.type==="n"||r.type==="k")if(i){s.push(V2(a));continue}else return!0;let l=a8[o],f=a+l,u=!1;for(;f!==t;){if(this._board[f]!=null){u=!0;break}f+=l}if(!u)if(i){s.push(V2(a));continue}else return!0}}return i?s:!1}attackers(e,t){return t?this._attacked(t,He[e],!0):this._attacked(this._turn,He[e],!0)}_isKingAttacked(e){let t=this._kings[e];return t===-1?!1:this._attacked(F0(e),t)}hash(){return this._hash.toString(16)}isAttacked(e,t){return this._attacked(t,He[e])}isCheck(){return this._isKingAttacked(this._turn)}inCheck(){return this.isCheck()}isCheckmate(){return this.isCheck()&&this._moves().length===0}isStalemate(){return!this.isCheck()&&this._moves().length===0}isInsufficientMaterial(){let e={b:0,n:0,r:0,q:0,k:0,p:0},t=[],i=0,s=0;for(let a=He.a8;a<=He.h1;a++){if(s=(s+1)%2,a&136){a+=7;continue}let r=this._board[a];r&&(e[r.type]=r.type in e?e[r.type]+1:1,r.type===hi&&t.push(s),i++)}if(i===2)return!0;if(i===3&&(e[hi]===1||e[Xs]===1))return!0;if(i===e[hi]+2){let a=0,r=t.length;for(let c=0;c<r;c++)a+=t[c];if(a===0||a===r)return!0}return!1}isThreefoldRepetition(){return this._getPositionCount(this._hash)>=3}isDrawByFiftyMoves(){return this._halfMoves>=100}isDraw(){return this.isDrawByFiftyMoves()||this.isStalemate()||this.isInsufficientMaterial()||this.isThreefoldRepetition()}isGameOver(){return this.isCheckmate()||this.isDraw()}moves({verbose:e=!1,square:t=void 0,piece:i=void 0}={}){let s=this._moves({square:t,piece:i});return e?s.map(a=>new w4(this,a)):s.map(a=>this._moveToSan(a,s))}_moves({legal:e=!0,piece:t=void 0,square:i=void 0}={}){let s=i?i.toLowerCase():void 0,a=t?.toLowerCase(),r=[],c=this._turn,o=F0(c),l=He.a8,f=He.h1,u=!1;if(s)if(s in He)l=f=He[s],u=!0;else return[];for(let d=l;d<=f;d++){if(d&136){d+=7;continue}if(!this._board[d]||this._board[d].color===o)continue;let{type:p}=this._board[d],v;if(p===P2){if(a&&a!==p)continue;v=d+Vs[c][0],this._board[v]||(Tt(r,c,d,v,P2),v=d+Vs[c][1],u8[c]===t4(d)&&!this._board[v]&&Tt(r,c,d,v,P2,void 0,We.BIG_PAWN));for(let m=2;m<4;m++)v=d+Vs[c][m],!(v&136)&&(this._board[v]?.color===o?Tt(r,c,d,v,P2,this._board[v].type,We.CAPTURE):v===this._epSquare&&Tt(r,c,d,v,P2,P2,We.EP_CAPTURE))}else{if(a&&a!==p)continue;for(let m=0,g=pc[p].length;m<g;m++){let y=pc[p][m];for(v=d;v+=y,!(v&136);){if(!this._board[v])Tt(r,c,d,v,p);else{if(this._board[v].color===c)break;Tt(r,c,d,v,p,this._board[v].type,We.CAPTURE);break}if(p===Xs||p===k2)break}}}}if((a===void 0||a===k2)&&(!u||f===this._kings[c])){if(this._castling[c]&We.KSIDE_CASTLE){let d=this._kings[c],p=d+2;!this._board[d+1]&&!this._board[p]&&!this._attacked(o,this._kings[c])&&!this._attacked(o,d+1)&&!this._attacked(o,p)&&Tt(r,c,this._kings[c],p,k2,void 0,We.KSIDE_CASTLE)}if(this._castling[c]&We.QSIDE_CASTLE){let d=this._kings[c],p=d-2;!this._board[d-1]&&!this._board[d-2]&&!this._board[d-3]&&!this._attacked(o,this._kings[c])&&!this._attacked(o,d-1)&&!this._attacked(o,p)&&Tt(r,c,this._kings[c],p,k2,void 0,We.QSIDE_CASTLE)}}if(!e||this._kings[c]===-1)return r;let h=[];for(let d=0,p=r.length;d<p;d++)this._makeMove(r[d]),this._isKingAttacked(c)||h.push(r[d]),this._undoMove();return h}move(e,{strict:t=!1}={}){let i=null;if(typeof e=="string")i=this._moveFromSan(e,t);else if(e===null)i=this._moveFromSan(Ws,t);else if(typeof e=="object"){let a=this._moves();for(let r=0,c=a.length;r<c;r++)if(e.from===V2(a[r].from)&&e.to===V2(a[r].to)&&(!("promotion"in a[r])||e.promotion===a[r].promotion)){i=a[r];break}}if(!i)throw typeof e=="string"?new Error(`Invalid move: ${e}`):new Error(`Invalid move: ${JSON.stringify(e)}`);if(this.isCheck()&&i.flags&We.NULL_MOVE)throw new Error("Null move not allowed when in check");let s=new w4(this,i);return this._makeMove(i),this._incPositionCount(),s}_push(e){this._history.push({move:e,kings:{b:this._kings.b,w:this._kings.w},turn:this._turn,castling:{b:this._castling.b,w:this._castling.w},epSquare:this._epSquare,halfMoves:this._halfMoves,moveNumber:this._moveNumber})}_movePiece(e,t){this._hash^=this._pieceKey(e),this._board[t]=this._board[e],delete this._board[e],this._hash^=this._pieceKey(t)}_makeMove(e){let t=this._turn,i=F0(t);if(this._push(e),e.flags&We.NULL_MOVE){t===g1&&this._moveNumber++,this._halfMoves++,this._turn=i,this._epSquare=Y2;return}if(this._hash^=this._epKey(),this._hash^=this._castlingKey(),e.captured&&(this._hash^=this._pieceKey(e.to)),this._movePiece(e.from,e.to),e.flags&We.EP_CAPTURE&&(this._turn===g1?this._clear(e.to-16):this._clear(e.to+16)),e.promotion&&(this._clear(e.to),this._set(e.to,{type:e.promotion,color:t})),this._board[e.to].type===k2){if(this._kings[t]=e.to,e.flags&We.KSIDE_CASTLE){let s=e.to-1,a=e.to+1;this._movePiece(a,s)}else if(e.flags&We.QSIDE_CASTLE){let s=e.to+1,a=e.to-2;this._movePiece(a,s)}this._castling[t]=0}if(this._castling[t]){for(let s=0,a=wt[t].length;s<a;s++)if(e.from===wt[t][s].square&&this._castling[t]&wt[t][s].flag){this._castling[t]^=wt[t][s].flag;break}}if(this._castling[i]){for(let s=0,a=wt[i].length;s<a;s++)if(e.to===wt[i][s].square&&this._castling[i]&wt[i][s].flag){this._castling[i]^=wt[i][s].flag;break}}if(this._hash^=this._castlingKey(),e.flags&We.BIG_PAWN){let s;t===g1?s=e.to-16:s=e.to+16,!(e.to-1&136)&&this._board[e.to-1]?.type===P2&&this._board[e.to-1]?.color===i||!(e.to+1&136)&&this._board[e.to+1]?.type===P2&&this._board[e.to+1]?.color===i?(this._epSquare=s,this._hash^=this._epKey()):this._epSquare=Y2}else this._epSquare=Y2;e.piece===P2?this._halfMoves=0:e.flags&(We.CAPTURE|We.EP_CAPTURE)?this._halfMoves=0:this._halfMoves++,t===g1&&this._moveNumber++,this._turn=i,this._hash^=Hs}undo(){let e=this._hash,t=this._undoMove();if(t){let i=new w4(this,t);return this._decPositionCount(e),i}return null}_undoMove(){let e=this._history.pop();if(e===void 0)return null;this._hash^=this._epKey(),this._hash^=this._castlingKey();let t=e.move;this._kings=e.kings,this._turn=e.turn,this._castling=e.castling,this._epSquare=e.epSquare,this._halfMoves=e.halfMoves,this._moveNumber=e.moveNumber,this._hash^=this._epKey(),this._hash^=this._castlingKey(),this._hash^=Hs;let i=this._turn,s=F0(i);if(t.flags&We.NULL_MOVE)return t;if(this._movePiece(t.to,t.from),t.piece&&(this._clear(t.from),this._set(t.from,{type:t.piece,color:i})),t.captured)if(t.flags&We.EP_CAPTURE){let a;i===g1?a=t.to-16:a=t.to+16,this._set(a,{type:P2,color:s})}else this._set(t.to,{type:t.captured,color:s});if(t.flags&(We.KSIDE_CASTLE|We.QSIDE_CASTLE)){let a,r;t.flags&We.KSIDE_CASTLE?(a=t.to+1,r=t.to-1):(a=t.to-2,r=t.to+1),this._movePiece(r,a)}return t}pgn({newline:e=`
`,maxWidth:t=0}={}){let i=[],s=!1;for(let h in this._header)this._header[h]&&i.push(`[${h} "${this._header[h]}"]`+e),s=!0;s&&this._history.length&&i.push(e);let a=h=>{let d=this._comments[this.fen()];if(typeof d<"u"){let p=h.length>0?" ":"";h=`${h}${p}{${d}}`}return h},r=[];for(;this._history.length>0;)r.push(this._undoMove());let c=[],o="";for(r.length===0&&c.push(a(""));r.length>0;){o=a(o);let h=r.pop();if(!h)break;if(!this._history.length&&h.color==="b"){let d=`${this._moveNumber}. ...`;o=o?`${o} ${d}`:d}else h.color==="w"&&(o.length&&c.push(o),o=this._moveNumber+".");o=o+" "+this._moveToSan(h,this._moves({legal:!0})),this._makeMove(h)}if(o.length&&c.push(a(o)),c.push(this._header.Result||"*"),t===0)return i.join("")+c.join(" ");let l=function(){return i.length>0&&i[i.length-1]===" "?(i.pop(),!0):!1},f=function(h,d){for(let p of d.split(" "))if(p){if(h+p.length>t){for(;l();)h--;i.push(e),h=0}i.push(p),h+=p.length,i.push(" "),h++}return l()&&h--,h},u=0;for(let h=0;h<c.length;h++){if(u+c[h].length>t&&c[h].includes("{")){u=f(u,c[h]);continue}u+c[h].length>t&&h!==0?(i[i.length-1]===" "&&i.pop(),i.push(e),u=0):h!==0&&(i.push(" "),u++),i.push(c[h]),u+=c[h].length}return i.join("")}header(...e){for(let t=0;t<e.length;t+=2)typeof e[t]=="string"&&typeof e[t+1]=="string"&&(this._header[e[t]]=e[t+1]);return this._header}setHeader(e,t){return this._header[e]=t??$s[e]??null,this.getHeaders()}removeHeader(e){return e in this._header?(this._header[e]=$s[e]||null,!0):!1}getHeaders(){let e={};for(let[t,i]of Object.entries(this._header))i!==null&&(e[t]=i);return e}loadPgn(e,{strict:t=!1,newlineChar:i=`\r?
`}={}){i!==`\r?
`&&(e=e.replace(new RegExp(i,"g"),`
`));let s=jl(e);this.reset();let a=s.headers,r="";for(let l in a)l.toLowerCase()==="fen"&&(r=a[l]),this.header(l,a[l]);if(!t)r&&this.load(r,{preserveHeaders:!0});else if(a.SetUp==="1"){if(!("FEN"in a))throw new Error("Invalid PGN: FEN tag must be supplied with SetUp tag");this.load(a.FEN,{preserveHeaders:!0})}let c=s.root;for(;c;){if(c.move){let l=this._moveFromSan(c.move,t);if(l==null)throw new Error(`Invalid move in PGN: ${c.move}`);this._makeMove(l),this._incPositionCount()}c.comment!==void 0&&(this._comments[this.fen()]=c.comment),c=c.variations[0]}let o=s.result;o&&Object.keys(this._header).length&&this._header.Result!==o&&this.setHeader("Result",o)}_moveToSan(e,t){let i="";if(e.flags&We.KSIDE_CASTLE)i="O-O";else if(e.flags&We.QSIDE_CASTLE)i="O-O-O";else{if(e.flags&We.NULL_MOVE)return Ws;if(e.piece!==P2){let s=p8(e,t);i+=e.piece.toUpperCase()+s}e.flags&(We.CAPTURE|We.EP_CAPTURE)&&(e.piece===P2&&(i+=V2(e.from)[0]),i+="x"),i+=V2(e.to),e.promotion&&(i+="="+e.promotion.toUpperCase())}return this._makeMove(e),this.isCheck()&&(this.isCheckmate()?i+="#":i+="+"),this._undoMove(),i}_moveFromSan(e,t=!1){let i=qs(e);if(t||(i==="0-0"?i="O-O":i==="0-0-0"&&(i="O-O-O")),i==Ws)return{color:this._turn,from:0,to:0,piece:"k",flags:We.NULL_MOVE};let s=gc(i),a=this._moves({legal:!0,piece:s});for(let h=0,d=a.length;h<d;h++)if(i===qs(this._moveToSan(a[h],a)))return a[h];if(t)return null;let r,c,o,l,f,u=!1;if(c=i.match(/([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/),c?(r=c[1],o=c[2],l=c[3],f=c[4],o.length==1&&(u=!0)):(c=i.match(/([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/),c&&(r=c[1],o=c[2],l=c[3],f=c[4],o.length==1&&(u=!0))),s=gc(i),a=this._moves({legal:!0,piece:r||s}),!l)return null;for(let h=0,d=a.length;h<d;h++)if(o){if((!r||r.toLowerCase()==a[h].piece)&&He[o]==a[h].from&&He[l]==a[h].to&&(!f||f.toLowerCase()==a[h].promotion))return a[h];if(u){let p=V2(a[h].from);if((!r||r.toLowerCase()==a[h].piece)&&He[l]==a[h].to&&(o==p[0]||o==p[1])&&(!f||f.toLowerCase()==a[h].promotion))return a[h]}}else if(i===qs(this._moveToSan(a[h],a)).replace("x",""))return a[h];return null}ascii(){let e=`   +------------------------+
`;for(let t=He.a8;t<=He.h1;t++){if(B0(t)===0&&(e+=" "+"87654321"[t4(t)]+" |"),this._board[t]){let i=this._board[t].type,a=this._board[t].color===t1?i.toUpperCase():i.toLowerCase();e+=" "+a+" "}else e+=" . ";t+1&136&&(e+=`|
`,t+=8)}return e+=`   +------------------------+
`,e+="     a  b  c  d  e  f  g  h",e}perft(e){let t=this._moves({legal:!1}),i=0,s=this._turn;for(let a=0,r=t.length;a<r;a++)this._makeMove(t[a]),this._isKingAttacked(s)||(e-1>0?i+=this.perft(e-1):i++),this._undoMove();return i}setTurn(e){return this._turn==e?!1:(this.move("--"),!0)}turn(){return this._turn}board(){let e=[],t=[];for(let i=He.a8;i<=He.h1;i++)this._board[i]==null?t.push(null):t.push({square:V2(i),type:this._board[i].type,color:this._board[i].color}),i+1&136&&(e.push(t),t=[],i+=8);return e}squareColor(e){if(e in He){let t=He[e];return(t4(t)+B0(t))%2===0?"light":"dark"}return null}history({verbose:e=!1}={}){let t=[],i=[];for(;this._history.length>0;)t.push(this._undoMove());for(;;){let s=t.pop();if(!s)break;e?i.push(new w4(this,s)):i.push(this._moveToSan(s,this._moves())),this._makeMove(s)}return i}_getPositionCount(e){return this._positionCount.get(e)??0}_incPositionCount(){this._positionCount.set(this._hash,(this._positionCount.get(this._hash)??0)+1)}_decPositionCount(e){let t=this._positionCount.get(e)??0;t===1?this._positionCount.delete(e):this._positionCount.set(e,t-1)}_pruneComments(){let e=[],t={},i=s=>{s in this._comments&&(t[s]=this._comments[s])};for(;this._history.length>0;)e.push(this._undoMove());for(i(this.fen());;){let s=e.pop();if(!s)break;this._makeMove(s),i(this.fen())}this._comments=t}getComment(){return this._comments[this.fen()]}setComment(e){this._comments[this.fen()]=e.replace("{","[").replace("}","]")}deleteComment(){return this.removeComment()}removeComment(){let e=this._comments[this.fen()];return delete this._comments[this.fen()],e}getComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>({fen:e,comment:this._comments[e]}))}deleteComments(){return this.removeComments()}removeComments(){return this._pruneComments(),Object.keys(this._comments).map(e=>{let t=this._comments[e];return delete this._comments[e],{fen:e,comment:t}})}setCastlingRights(e,t){for(let s of[k2,At])t[s]!==void 0&&(t[s]?this._castling[e]|=li[s]:this._castling[e]&=~li[s]);this._updateCastlingRights();let i=this.getCastlingRights(e);return(t[k2]===void 0||t[k2]===i[k2])&&(t[At]===void 0||t[At]===i[At])}getCastlingRights(e){return{[k2]:(this._castling[e]&li[k2])!==0,[At]:(this._castling[e]&li[At])!==0}}moveNumber(){return this._moveNumber}};var vc="schach3d.partie.v1",di={p:1,n:3,b:3,r:5,q:9,k:0},m8=["q","r","b","n"];function xc(n){let e={von:n.from,nach:n.to,typ:n.piece,farbe:n.color,san:n.san};if(n.captured){let t=n.flags.includes("e")?n.to[0]+n.from[1]:n.to;e.geschlagen={typ:n.captured,feld:t}}return n.flags.includes("k")&&(e.rochade={turmVon:"h"+n.from[1],turmNach:"f"+n.from[1]}),n.flags.includes("q")&&(e.rochade={turmVon:"a"+n.from[1],turmNach:"d"+n.from[1]}),n.promotion&&(e.umwandlung=n.promotion),e}var O0=class{#e=new R1;#t;constructor(e=null){this.#t=e,this.#a()}amZug(){return this.#e.turn()}fen(){return this.#e.fen()}figuren(){let e=[];for(let t of this.#e.board())for(let i of t)i&&e.push({feld:i.square,typ:i.type,farbe:i.color});return e}zielfelder(e){if(this.#i())return[];let t;try{t=this.#e.moves({square:e,verbose:!0})}catch{return[]}let i=new Map;for(let s of t)i.set(s.to,{nach:s.to,schlag:!!s.captured,umwandlung:!!s.promotion});return[...i.values()].sort((s,a)=>s.nach<a.nach?-1:1)}ziehe(e,t,i){let s=this.zielfelder(e).find(r=>r.nach===t);if(!s||s.umwandlung&&!m8.includes(i))return null;let a;try{a=this.#e.move({from:e,to:t,promotion:s.umwandlung?i:void 0})}catch{return null}return this.#n(),xc(a)}zurueck(){let e=this.#e.undo();return e?(this.#n(),xc(e)):null}neu(){this.#e=new R1,this.#n()}geschlagen(){let e={w:[],b:[]};for(let i of this.#e.history({verbose:!0}))i.captured&&e[i.color].push(i.captured);let t=(i,s)=>di[s]-di[i];return e.w.sort(t),e.b.sort(t),e}vorteil(){let e=0;for(let t of this.figuren())e+=t.farbe==="w"?di[t.typ]:-di[t.typ];return e}status(){let e=this.#e.isCheck(),t=this.#i(),i=this.#e.turn(),s=null;return e&&(s=this.figuren().find(r=>r.typ==="k"&&r.farbe===i).feld),{schach:e,koenigsfeld:s,ende:t,sieger:t==="matt"?i==="w"?"b":"w":null}}letzterZug(){let e=this.#e.history({verbose:!0}).at(-1);return e?{von:e.from,nach:e.to}:null}zugliste(){return this.#e.history()}zuege(){return this.#e.history({verbose:!0}).map(e=>e.promotion?{von:e.from,nach:e.to,umwandlung:e.promotion}:{von:e.from,nach:e.to})}setzeZuege(e){if(!Array.isArray(e))return!1;let t=new R1;try{for(let i of e)t.move({from:i.von,to:i.nach,promotion:i.umwandlung??void 0})}catch{return!1}return this.#e=t,this.#n(),!0}#i(){let e=this.#e;return e.isCheckmate()?"matt":e.isStalemate()?"patt":e.isInsufficientMaterial()?"remis-material":e.isThreefoldRepetition()?"remis-wiederholung":e.isDrawByFiftyMoves()?"remis-50":null}#n(){if(this.#t)try{let e=this.#e.history({verbose:!0}).map(t=>({von:t.from,nach:t.to,umwandlung:t.promotion}));this.#t.setItem(vc,JSON.stringify({v:1,zuege:e}))}catch{}}#a(){if(this.#t)try{let e=this.#t.getItem(vc);if(!e)return;let t=JSON.parse(e);if(t?.v!==1||!Array.isArray(t.zuege))return;let i=new R1;for(let s of t.zuege)i.move({from:s.von,to:s.nach,promotion:s.umwandlung});this.#e=i}catch{this.#e=new R1}}};var fo=0,Ra=1,ho=2;var m4=1,uo=2,u0=3,V1=0,j2=1,w1=2,xt=0,d0=1,qt=2,Pa=3,Ia=4,po=5;var g4=100,mo=101,go=102,Mo=103,vo=104,xo=200,_o=201,So=202,yo=203,Da=204,ka=205,bo=206,zo=207,Lo=208,Co=209,wo=210,To=211,Ao=212,Eo=213,No=214,Wi=0,qi=1,Xi=2,K4=3,$i=4,Ki=5,Yi=6,Zi=7,pn=0,Ro=1,Po=2,W1=0,L3=1,C3=2,w3=3,T3=4,A3=5,E3=6,M4=7,xa="attached",Io="detached",Fa=300,v4=301,p0=302,mn=303,gn=304,kt=1e3,z1=1001,Y4=1002,T2=1003,Mn=1004;var x4=1005;var F2=1006,m0=1007;var T1=1008;var p1=1009,Ua=1010,Ba=1011,g0=1012,vn=1013,k1=1014,_1=1015,B2=1016,xn=1017,_n=1018,_4=1020,Oa=35902,Ha=35899,Ga=1021,Va=1022,A1=1023,lt=1026,_t=1027,Sn=1028,yn=1029,Xt=1030,bn=1031;var zn=1033,N3=33776,R3=33777,P3=33778,I3=33779,Ln=35840,Cn=35841,wn=35842,Tn=35843,An=36196,En=37492,Nn=37496,Rn=37488,Pn=37489,D3=37490,In=37491,Dn=37808,kn=37809,Fn=37810,Un=37811,Bn=37812,On=37813,Hn=37814,Gn=37815,Vn=37816,Wn=37817,qn=37818,Xn=37819,$n=37820,Kn=37821,Yn=36492,Zn=36494,jn=36495,Jn=36283,Qn=36284,k3=36285,es=36286;var c4=2300,o4=2301,Gi=2302,_a=2303,Sa=2400,ya=2401,ba=2402,Do=2500;var Wa=0,F3=1,M0=2,ko=3200;var U3=0,Fo=1,St="",z2="srgb",h1="srgb-linear",t3="linear",r2="srgb";var Vi=7680;var Uo=519,Bo=512,Oo=513,Ho=514,qa=515,Go=516,Vo=517,Xa=518,$a=519,Ka=35044;var Ya="300 es",L1=2e3,Z4=2001;function g8(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function M8(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function j4(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wo(){let n=j4("canvas");return n.style.display="block",n}var _c={},J4=null;function i3(...n){let e="THREE."+n.shift();J4?J4("log",e,...n):console.log(e,...n)}function qo(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ne(...n){n=qo(n);let e="THREE."+n.shift();if(J4)J4("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Oe(...n){n=qo(n);let e="THREE."+n.shift();if(J4)J4("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function r4(...n){let e=n.join(" ");e in _c||(_c[e]=!0,Ne(...n))}function Xo(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var $o={[Wi]:Wi,[Xi]:Yi,[$i]:$i,[K4]:Ki,[qi]:qi,[Yi]:Xi,[Zi]:Zi,[Ki]:K4},B1=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},i1=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sc=1234567,Q0=Math.PI/180,l4=180/Math.PI;function q1(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(i1[n&255]+i1[n>>8&255]+i1[n>>16&255]+i1[n>>24&255]+"-"+i1[e&255]+i1[e>>8&255]+"-"+i1[e>>16&15|64]+i1[e>>24&255]+"-"+i1[t&63|128]+i1[t>>8&255]+"-"+i1[t>>16&255]+i1[t>>24&255]+i1[i&255]+i1[i>>8&255]+i1[i>>16&255]+i1[i>>24&255]).toLowerCase()}function e2(n,e,t){return Math.max(e,Math.min(t,n))}function Za(n,e){return(n%e+e)%e}function v8(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function x8(n,e,t){return n!==e?(t-n)/(e-n):0}function e3(n,e,t){return(1-t)*n+t*e}function _8(n,e,t,i){return e3(n,e,1-Math.exp(-t*i))}function S8(n,e=1){return e-Math.abs(Za(n,e*2)-e)}function y8(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function b8(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function z8(n,e){return n+Math.floor(Math.random()*(e-n+1))}function L8(n,e){return n+Math.random()*(e-n)}function C8(n){return n*(.5-Math.random())}function w8(n){n!==void 0&&(Sc=n);let e=Sc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function T8(n){return n*Q0}function A8(n){return n*l4}function E8(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function N8(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ja(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function R8(n,e,t,i,s){let a=Math.cos,r=Math.sin,c=a(t/2),o=r(t/2),l=a((e+i)/2),f=r((e+i)/2),u=a((e-i)/2),h=r((e-i)/2),d=a((i-e)/2),p=r((i-e)/2);switch(s){case"XYX":n.set(c*f,o*u,o*h,c*l);break;case"YZY":n.set(o*h,c*f,o*u,c*l);break;case"ZXZ":n.set(o*u,o*h,c*f,c*l);break;case"XZX":n.set(c*f,o*p,o*d,c*l);break;case"YXY":n.set(o*d,c*f,o*p,c*l);break;case"ZYZ":n.set(o*p,o*d,c*f,c*l);break;default:Ne("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ts(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ja(n,e){if(e.constructor===Float32Array)return n;let t=ts(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Qa(n,e){if(e.constructor===Float32Array)return n;let t=ts(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var is={DEG2RAD:Q0,RAD2DEG:l4,generateUUID:q1,clamp:e2,euclideanModulo:Za,mapLinear:v8,inverseLerp:x8,lerp:e3,damp:_8,pingpong:S8,smoothstep:y8,smootherstep:b8,randInt:z8,randFloat:L8,randFloatSpread:C8,seededRandom:w8,degToRad:T8,radToDeg:A8,isPowerOfTwo:E8,ceilPowerOfTwo:N8,floorPowerOfTwo:ja,setQuaternionFromProperEuler:R8,normalize:Qa,denormalize:Ja},Le=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=e2(this.x,e.x,t.x),this.y=e2(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=e2(this.x,e,t),this.y=e2(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(e2(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(e2(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Z2=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,c){let o=i[s+0],l=i[s+1],f=i[s+2],u=i[s+3],h=a[r+0],d=a[r+1],p=a[r+2],v=a[r+3];if(u!==v||o!==h||l!==d||f!==p){let m=o*h+l*d+f*p+u*v;m<0&&(h=-h,d=-d,p=-p,v=-v,m=-m);let g=1-c;if(m<.9995){let y=Math.acos(m),T=Math.sin(y);g=Math.sin(g*y)/T,c=Math.sin(c*y)/T,o=o*g+h*c,l=l*g+d*c,f=f*g+p*c,u=u*g+v*c}else{o=o*g+h*c,l=l*g+d*c,f=f*g+p*c,u=u*g+v*c;let y=1/Math.sqrt(o*o+l*l+f*f+u*u);o*=y,l*=y,f*=y,u*=y}}e[t]=o,e[t+1]=l,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,a,r){let c=i[s],o=i[s+1],l=i[s+2],f=i[s+3],u=a[r],h=a[r+1],d=a[r+2],p=a[r+3];return e[t]=c*p+f*u+o*d-l*h,e[t+1]=o*p+f*h+l*u-c*d,e[t+2]=l*p+f*d+c*h-o*u,e[t+3]=f*p-c*u-o*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,a=e._z,r=e._order,c=Math.cos,o=Math.sin,l=c(i/2),f=c(s/2),u=c(a/2),h=o(i/2),d=o(s/2),p=o(a/2);switch(r){case"XYZ":this._x=h*f*u+l*d*p,this._y=l*d*u-h*f*p,this._z=l*f*p+h*d*u,this._w=l*f*u-h*d*p;break;case"YXZ":this._x=h*f*u+l*d*p,this._y=l*d*u-h*f*p,this._z=l*f*p-h*d*u,this._w=l*f*u+h*d*p;break;case"ZXY":this._x=h*f*u-l*d*p,this._y=l*d*u+h*f*p,this._z=l*f*p+h*d*u,this._w=l*f*u-h*d*p;break;case"ZYX":this._x=h*f*u-l*d*p,this._y=l*d*u+h*f*p,this._z=l*f*p-h*d*u,this._w=l*f*u+h*d*p;break;case"YZX":this._x=h*f*u+l*d*p,this._y=l*d*u+h*f*p,this._z=l*f*p-h*d*u,this._w=l*f*u-h*d*p;break;case"XZY":this._x=h*f*u-l*d*p,this._y=l*d*u-h*f*p,this._z=l*f*p+h*d*u,this._w=l*f*u+h*d*p;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],c=t[5],o=t[9],l=t[2],f=t[6],u=t[10],h=i+c+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-o)*d,this._y=(a-l)*d,this._z=(r-s)*d}else if(i>c&&i>u){let d=2*Math.sqrt(1+i-c-u);this._w=(f-o)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(a+l)/d}else if(c>u){let d=2*Math.sqrt(1+c-i-u);this._w=(a-l)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(o+f)/d}else{let d=2*Math.sqrt(1+u-i-c);this._w=(r-s)/d,this._x=(a+l)/d,this._y=(o+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(e2(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,c=t._x,o=t._y,l=t._z,f=t._w;return this._x=i*f+r*c+s*l-a*o,this._y=s*f+r*o+a*c-i*l,this._z=a*f+r*l+i*o-s*c,this._w=r*f-i*c-s*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,c=this.dot(e);c<0&&(i=-i,s=-s,a=-a,r=-r,c=-c);let o=1-t;if(c<.9995){let l=Math.acos(c),f=Math.sin(l);o=Math.sin(o*l)/f,t=Math.sin(t*l)/f,this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+a*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+a*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,c=e.z,o=e.w,l=2*(r*s-c*i),f=2*(c*t-a*s),u=2*(a*i-r*t);return this.x=t+o*l+r*u-c*f,this.y=i+o*f+c*l-a*u,this.z=s+o*u+a*f-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=e2(this.x,e.x,t.x),this.y=e2(this.y,e.y,t.y),this.z=e2(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=e2(this.x,e,t),this.y=e2(this.y,e,t),this.z=e2(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(e2(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,a=e.z,r=t.x,c=t.y,o=t.z;return this.x=s*o-a*c,this.y=a*r-i*o,this.z=i*c-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ks.copy(this).projectOnVector(e),this.sub(Ks)}reflect(e){return this.sub(Ks.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(e2(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ks=new U,yc=new Z2,qe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,a,r,c,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,c,o,l)}set(e,t,i,s,a,r,c,o,l){let f=this.elements;return f[0]=e,f[1]=s,f[2]=c,f[3]=t,f[4]=a,f[5]=o,f[6]=i,f[7]=r,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],c=i[3],o=i[6],l=i[1],f=i[4],u=i[7],h=i[2],d=i[5],p=i[8],v=s[0],m=s[3],g=s[6],y=s[1],T=s[4],x=s[7],C=s[2],L=s[5],M=s[8];return a[0]=r*v+c*y+o*C,a[3]=r*m+c*T+o*L,a[6]=r*g+c*x+o*M,a[1]=l*v+f*y+u*C,a[4]=l*m+f*T+u*L,a[7]=l*g+f*x+u*M,a[2]=h*v+d*y+p*C,a[5]=h*m+d*T+p*L,a[8]=h*g+d*x+p*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],c=e[5],o=e[6],l=e[7],f=e[8];return t*r*f-t*c*l-i*a*f+i*c*o+s*a*l-s*r*o}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],c=e[5],o=e[6],l=e[7],f=e[8],u=f*r-c*l,h=c*o-f*a,d=l*a-r*o,p=t*u+i*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(s*l-f*i)*v,e[2]=(c*i-s*r)*v,e[3]=h*v,e[4]=(f*t-s*o)*v,e[5]=(s*a-c*t)*v,e[6]=d*v,e[7]=(i*o-l*t)*v,e[8]=(r*t-i*a)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,c){let o=Math.cos(a),l=Math.sin(a);return this.set(i*o,i*l,-i*(o*r+l*c)+r+e,-s*l,s*o,-s*(-l*r+o*c)+c+t,0,0,1),this}scale(e,t){return r4("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ys.makeScale(e,t)),this}rotate(e){return r4("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ys.makeRotation(-e)),this}translate(e,t){return r4("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ys.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ys=new qe,bc=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zc=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function P8(){let n={enabled:!0,workingColorSpace:h1,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===r2&&(s.r=ot(s.r),s.g=ot(s.g),s.b=ot(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===r2&&(s.r=$4(s.r),s.g=$4(s.g),s.b=$4(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===St?t3:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[h1]:{primaries:e,whitePoint:i,transfer:t3,toXYZ:bc,fromXYZ:zc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:z2},outputColorSpaceConfig:{drawingBufferColorSpace:z2}},[z2]:{primaries:e,whitePoint:i,transfer:r2,toXYZ:bc,fromXYZ:zc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:z2}}}),n}var Ze=P8();function ot(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $4(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var A4,ji=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{A4===void 0&&(A4=j4("canvas")),A4.width=e.width,A4.height=e.height;let s=A4.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=A4}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=j4("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=ot(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ot(t[i]/255)*255):t[i]=ot(t[i]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},I8=0,Q4=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:I8++}),this.uuid=q1(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,c=s.length;r<c;r++)s[r].isDataTexture?a.push(Zs(s[r].image)):a.push(Zs(s[r]))}else a=Zs(s);i.url=a}return t||(e.images[this.uuid]=i),i}};function Zs(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ji.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var D8=0,js=new U,U2=class n extends B1{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=z1,s=z1,a=F2,r=T1,c=A1,o=p1,l=n.DEFAULT_ANISOTROPY,f=St){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D8++}),this.uuid=q1(),this.name="",this.source=new Q4(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=o,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(js).x}get height(){return this.source.getSize(js).y}get depth(){return this.source.getSize(js).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fa)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kt:e.x=e.x-Math.floor(e.x);break;case z1:e.x=e.x<0?0:1;break;case Y4:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kt:e.y=e.y-Math.floor(e.y);break;case z1:e.y=e.y<0?0:1;break;case Y4:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};U2.DEFAULT_IMAGE=null;U2.DEFAULT_MAPPING=Fa;U2.DEFAULT_ANISOTROPY=1;var l2=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a,o=e.elements,l=o[0],f=o[4],u=o[8],h=o[1],d=o[5],p=o[9],v=o[2],m=o[6],g=o[10];if(Math.abs(f-h)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,x=(d+1)/2,C=(g+1)/2,L=(f+h)/4,M=(u+v)/4,b=(p+m)/4;return T>x&&T>C?T<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(T),s=L/i,a=M/i):x>C?x<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(x),i=L/s,a=b/s):C<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(C),i=M/a,s=b/a),this.set(i,s,a,t),this}let y=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(h-f)*(h-f));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-v)/y,this.z=(h-f)/y,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=e2(this.x,e.x,t.x),this.y=e2(this.y,e.y,t.y),this.z=e2(this.z,e.z,t.z),this.w=e2(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=e2(this.x,e,t),this.y=e2(this.y,e,t),this.z=e2(this.z,e,t),this.w=e2(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(e2(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ji=class extends B1{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:F2,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new l2(0,0,e,t),this.scissorTest=!1,this.viewport=new l2(0,0,e,t),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new U2({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:F2,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Q4(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},A2=class extends Ji{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},n3=class extends U2{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=T2,this.minFilter=T2,this.wrapR=z1,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qi=class extends U2{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=T2,this.minFilter=T2,this.wrapR=z1,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var $e=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,a,r,c,o,l,f,u,h,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,c,o,l,f,u,h,d,p,v,m)}set(e,t,i,s,a,r,c,o,l,f,u,h,d,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=a,g[5]=r,g[9]=c,g[13]=o,g[2]=l,g[6]=f,g[10]=u,g[14]=h,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/E4.setFromMatrixColumn(e,0).length(),a=1/E4.setFromMatrixColumn(e,1).length(),r=1/E4.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),c=Math.sin(i),o=Math.cos(s),l=Math.sin(s),f=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){let h=r*f,d=r*u,p=c*f,v=c*u;t[0]=o*f,t[4]=-o*u,t[8]=l,t[1]=d+p*l,t[5]=h-v*l,t[9]=-c*o,t[2]=v-h*l,t[6]=p+d*l,t[10]=r*o}else if(e.order==="YXZ"){let h=o*f,d=o*u,p=l*f,v=l*u;t[0]=h+v*c,t[4]=p*c-d,t[8]=r*l,t[1]=r*u,t[5]=r*f,t[9]=-c,t[2]=d*c-p,t[6]=v+h*c,t[10]=r*o}else if(e.order==="ZXY"){let h=o*f,d=o*u,p=l*f,v=l*u;t[0]=h-v*c,t[4]=-r*u,t[8]=p+d*c,t[1]=d+p*c,t[5]=r*f,t[9]=v-h*c,t[2]=-r*l,t[6]=c,t[10]=r*o}else if(e.order==="ZYX"){let h=r*f,d=r*u,p=c*f,v=c*u;t[0]=o*f,t[4]=p*l-d,t[8]=h*l+v,t[1]=o*u,t[5]=v*l+h,t[9]=d*l-p,t[2]=-l,t[6]=c*o,t[10]=r*o}else if(e.order==="YZX"){let h=r*o,d=r*l,p=c*o,v=c*l;t[0]=o*f,t[4]=v-h*u,t[8]=p*u+d,t[1]=u,t[5]=r*f,t[9]=-c*f,t[2]=-l*f,t[6]=d*u+p,t[10]=h-v*u}else if(e.order==="XZY"){let h=r*o,d=r*l,p=c*o,v=c*l;t[0]=o*f,t[4]=-u,t[8]=l*f,t[1]=h*u+v,t[5]=r*f,t[9]=d*u-p,t[2]=p*u-d,t[6]=c*f,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(k8,e,F8)}lookAt(e,t,i){let s=this.elements;return M1.subVectors(e,t),M1.lengthSq()===0&&(M1.z=1),M1.normalize(),Et.crossVectors(i,M1),Et.lengthSq()===0&&(Math.abs(i.z)===1?M1.x+=1e-4:M1.z+=1e-4,M1.normalize(),Et.crossVectors(i,M1)),Et.normalize(),pi.crossVectors(M1,Et),s[0]=Et.x,s[4]=pi.x,s[8]=M1.x,s[1]=Et.y,s[5]=pi.y,s[9]=M1.y,s[2]=Et.z,s[6]=pi.z,s[10]=M1.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],c=i[4],o=i[8],l=i[12],f=i[1],u=i[5],h=i[9],d=i[13],p=i[2],v=i[6],m=i[10],g=i[14],y=i[3],T=i[7],x=i[11],C=i[15],L=s[0],M=s[4],b=s[8],F=s[12],I=s[1],P=s[5],V=s[9],Y=s[13],N=s[2],$=s[6],J=s[10],q=s[14],le=s[3],K=s[7],ae=s[11],ce=s[15];return a[0]=r*L+c*I+o*N+l*le,a[4]=r*M+c*P+o*$+l*K,a[8]=r*b+c*V+o*J+l*ae,a[12]=r*F+c*Y+o*q+l*ce,a[1]=f*L+u*I+h*N+d*le,a[5]=f*M+u*P+h*$+d*K,a[9]=f*b+u*V+h*J+d*ae,a[13]=f*F+u*Y+h*q+d*ce,a[2]=p*L+v*I+m*N+g*le,a[6]=p*M+v*P+m*$+g*K,a[10]=p*b+v*V+m*J+g*ae,a[14]=p*F+v*Y+m*q+g*ce,a[3]=y*L+T*I+x*N+C*le,a[7]=y*M+T*P+x*$+C*K,a[11]=y*b+T*V+x*J+C*ae,a[15]=y*F+T*Y+x*q+C*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],c=e[5],o=e[9],l=e[13],f=e[2],u=e[6],h=e[10],d=e[14],p=e[3],v=e[7],m=e[11],g=e[15],y=o*d-l*h,T=c*d-l*u,x=c*h-o*u,C=r*d-l*f,L=r*h-o*f,M=r*u-c*f;return t*(v*y-m*T+g*x)-i*(p*y-m*C+g*L)+s*(p*T-v*C+g*M)-a*(p*x-v*L+m*M)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],c=e[9],o=e[2],l=e[6],f=e[10];return t*(r*f-c*l)-i*(a*f-c*o)+s*(a*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],c=e[5],o=e[6],l=e[7],f=e[8],u=e[9],h=e[10],d=e[11],p=e[12],v=e[13],m=e[14],g=e[15],y=t*c-i*r,T=t*o-s*r,x=t*l-a*r,C=i*o-s*c,L=i*l-a*c,M=s*l-a*o,b=f*v-u*p,F=f*m-h*p,I=f*g-d*p,P=u*m-h*v,V=u*g-d*v,Y=h*g-d*m,N=y*Y-T*V+x*P+C*I-L*F+M*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/N;return e[0]=(c*Y-o*V+l*P)*$,e[1]=(s*V-i*Y-a*P)*$,e[2]=(v*M-m*L+g*C)*$,e[3]=(h*L-u*M-d*C)*$,e[4]=(o*I-r*Y-l*F)*$,e[5]=(t*Y-s*I+a*F)*$,e[6]=(m*x-p*M-g*T)*$,e[7]=(f*M-h*x+d*T)*$,e[8]=(r*V-c*I+l*b)*$,e[9]=(i*I-t*V-a*b)*$,e[10]=(p*L-v*x+g*y)*$,e[11]=(u*x-f*L-d*y)*$,e[12]=(c*F-r*P-o*b)*$,e[13]=(t*P-i*F+s*b)*$,e[14]=(v*T-p*C-m*y)*$,e[15]=(f*C-u*T+h*y)*$,this}scale(e){let t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,c=e.y,o=e.z,l=a*r,f=a*c;return this.set(l*r+i,l*c-s*o,l*o+s*c,0,l*c+s*o,f*c+i,f*o-s*r,0,l*o-s*c,f*o+s*r,a*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,a=t._x,r=t._y,c=t._z,o=t._w,l=a+a,f=r+r,u=c+c,h=a*l,d=a*f,p=a*u,v=r*f,m=r*u,g=c*u,y=o*l,T=o*f,x=o*u,C=i.x,L=i.y,M=i.z;return s[0]=(1-(v+g))*C,s[1]=(d+x)*C,s[2]=(p-T)*C,s[3]=0,s[4]=(d-x)*L,s[5]=(1-(h+g))*L,s[6]=(m+y)*L,s[7]=0,s[8]=(p+T)*M,s[9]=(m-y)*M,s[10]=(1-(h+v))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=E4.set(s[0],s[1],s[2]).length(),c=E4.set(s[4],s[5],s[6]).length(),o=E4.set(s[8],s[9],s[10]).length();a<0&&(r=-r),P1.copy(this);let l=1/r,f=1/c,u=1/o;return P1.elements[0]*=l,P1.elements[1]*=l,P1.elements[2]*=l,P1.elements[4]*=f,P1.elements[5]*=f,P1.elements[6]*=f,P1.elements[8]*=u,P1.elements[9]*=u,P1.elements[10]*=u,t.setFromRotationMatrix(P1),i.x=r,i.y=c,i.z=o,this}makePerspective(e,t,i,s,a,r,c=L1,o=!1){let l=this.elements,f=2*a/(t-e),u=2*a/(i-s),h=(t+e)/(t-e),d=(i+s)/(i-s),p,v;if(o)p=a/(r-a),v=r*a/(r-a);else if(c===L1)p=-(r+a)/(r-a),v=-2*r*a/(r-a);else if(c===Z4)p=-r/(r-a),v=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=f,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,a,r,c=L1,o=!1){let l=this.elements,f=2/(t-e),u=2/(i-s),h=-(t+e)/(t-e),d=-(i+s)/(i-s),p,v;if(o)p=1/(r-a),v=r/(r-a);else if(c===L1)p=-2/(r-a),v=-(r+a)/(r-a);else if(c===Z4)p=-1/(r-a),v=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=f,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},E4=new U,P1=new $e,k8=new U(0,0,0),F8=new U(1,1,1),Et=new U,pi=new U,M1=new U,Lc=new $e,Cc=new Z2,O1=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,a=s[0],r=s[4],c=s[8],o=s[1],l=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(e2(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-e2(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(c,d),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(e2(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(o,a));break;case"ZYX":this._y=Math.asin(-e2(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(o,a)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(e2(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(c,d));break;case"XZY":this._z=Math.asin(-e2(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(c,a)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Lc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cc.setFromEuler(this),this.setFromQuaternion(Cc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};O1.DEFAULT_ORDER="XYZ";var e0=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},U8=0,wc=new U,N4=new Z2,tt=new $e,mi=new U,H0=new U,B8=new U,O8=new Z2,Tc=new U(1,0,0),Ac=new U(0,1,0),Ec=new U(0,0,1),Nc={type:"added"},H8={type:"removed"},R4={type:"childadded",child:null},Js={type:"childremoved",child:null},M2=class n extends B1{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U8++}),this.uuid=q1(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new U,t=new O1,i=new Z2,s=new U(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new qe}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new e0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return N4.setFromAxisAngle(e,t),this.quaternion.multiply(N4),this}rotateOnWorldAxis(e,t){return N4.setFromAxisAngle(e,t),this.quaternion.premultiply(N4),this}rotateX(e){return this.rotateOnAxis(Tc,e)}rotateY(e){return this.rotateOnAxis(Ac,e)}rotateZ(e){return this.rotateOnAxis(Ec,e)}translateOnAxis(e,t){return wc.copy(e).applyQuaternion(this.quaternion),this.position.add(wc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tc,e)}translateY(e){return this.translateOnAxis(Ac,e)}translateZ(e){return this.translateOnAxis(Ec,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tt.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?mi.copy(e):mi.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),H0.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tt.lookAt(H0,mi,this.up):tt.lookAt(mi,H0,this.up),this.quaternion.setFromRotationMatrix(tt),s&&(tt.extractRotation(s.matrixWorld),N4.setFromRotationMatrix(tt),this.quaternion.premultiply(N4.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nc),R4.child=e,this.dispatchEvent(R4),R4.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(H8),Js.child=e,this.dispatchEvent(Js),Js.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tt.multiply(e.parent.matrixWorld)),e.applyMatrix4(tt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nc),R4.child=e,this.dispatchEvent(R4),R4.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(H0,e,B8),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(H0,O8,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let r=0,c=a.length;r<c;r++)a[r].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(c,o){return c[o.uuid]===void 0&&(c[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let o=c.shapes;if(Array.isArray(o))for(let l=0,f=o.length;l<f;l++){let u=o[l];a(e.shapes,u)}else a(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let o=0,l=this.material.length;o<l;o++)c.push(a(e.materials,this.material[o]));s.material=c}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let o=this.animations[c];s.animations.push(a(e.animations,o))}}if(t){let c=r(e.geometries),o=r(e.materials),l=r(e.textures),f=r(e.images),u=r(e.shapes),h=r(e.skeletons),d=r(e.animations),p=r(e.nodes);c.length>0&&(i.geometries=c),o.length>0&&(i.materials=o),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function r(c){let o=[];for(let l in c){let f=c[l];delete f.metadata,o.push(f)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};M2.DEFAULT_UP=new U(0,1,0);M2.DEFAULT_MATRIX_AUTO_UPDATE=!0;M2.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var f1=class extends M2{constructor(){super(),this.isGroup=!0,this.type="Group"}},G8={type:"move"},t0=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new f1,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new f1,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new f1,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null,c=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&h>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(G8)))}return c!==null&&(c.visible=s!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new f1;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Ko={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nt={h:0,s:0,l:0},gi={h:0,s:0,l:0};function Qs(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Te=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=z2){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ze.workingColorSpace){if(e=Za(e,1),t=e2(t,0,1),i=e2(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=Qs(r,a,e+1/3),this.g=Qs(r,a,e),this.b=Qs(r,a,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=z2){function i(a){a!==void 0&&parseFloat(a)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],c=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=z2){let i=Ko[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ot(e.r),this.g=ot(e.g),this.b=ot(e.b),this}copyLinearToSRGB(e){return this.r=$4(e.r),this.g=$4(e.g),this.b=$4(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=z2){return Ze.workingToColorSpace(n1.copy(this),e),Math.round(e2(n1.r*255,0,255))*65536+Math.round(e2(n1.g*255,0,255))*256+Math.round(e2(n1.b*255,0,255))}getHexString(e=z2){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(n1.copy(this),t);let i=n1.r,s=n1.g,a=n1.b,r=Math.max(i,s,a),c=Math.min(i,s,a),o,l,f=(c+r)/2;if(c===r)o=0,l=0;else{let u=r-c;switch(l=f<=.5?u/(r+c):u/(2-r-c),r){case i:o=(s-a)/u+(s<a?6:0);break;case s:o=(a-i)/u+2;break;case a:o=(i-s)/u+4;break}o/=6}return e.h=o,e.s=l,e.l=f,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(n1.copy(this),t),e.r=n1.r,e.g=n1.g,e.b=n1.b,e}getStyle(e=z2){Ze.workingToColorSpace(n1.copy(this),e);let t=n1.r,i=n1.g,s=n1.b;return e!==z2?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Nt),this.setHSL(Nt.h+e,Nt.s+t,Nt.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Nt),e.getHSL(gi);let i=e3(Nt.h,gi.h,t),s=e3(Nt.s,gi.s,t),a=e3(Nt.l,gi.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},n1=new Te;Te.NAMES=Ko;var Ft=class extends M2{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new O1,this.environmentIntensity=1,this.environmentRotation=new O1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},I1=new U,it=new U,ea=new U,nt=new U,P4=new U,I4=new U,Rc=new U,ta=new U,ia=new U,na=new U,sa=new l2,aa=new l2,ra=new l2,ct=class n{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),I1.subVectors(e,t),s.cross(I1);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){I1.subVectors(s,t),it.subVectors(i,t),ea.subVectors(e,t);let r=I1.dot(I1),c=I1.dot(it),o=I1.dot(ea),l=it.dot(it),f=it.dot(ea),u=r*l-c*c;if(u===0)return a.set(0,0,0),null;let h=1/u,d=(l*o-c*f)*h,p=(r*f-c*o)*h;return a.set(1-d-p,p,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,nt)===null?!1:nt.x>=0&&nt.y>=0&&nt.x+nt.y<=1}static getInterpolation(e,t,i,s,a,r,c,o){return this.getBarycoord(e,t,i,s,nt)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(a,nt.x),o.addScaledVector(r,nt.y),o.addScaledVector(c,nt.z),o)}static getInterpolatedAttribute(e,t,i,s,a,r){return sa.setScalar(0),aa.setScalar(0),ra.setScalar(0),sa.fromBufferAttribute(e,t),aa.fromBufferAttribute(e,i),ra.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(sa,a.x),r.addScaledVector(aa,a.y),r.addScaledVector(ra,a.z),r}static isFrontFacing(e,t,i,s){return I1.subVectors(i,t),it.subVectors(e,t),I1.cross(it).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return I1.subVectors(this.c,this.b),it.subVectors(this.a,this.b),I1.cross(it).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,a=this.c,r,c;P4.subVectors(s,i),I4.subVectors(a,i),ta.subVectors(e,i);let o=P4.dot(ta),l=I4.dot(ta);if(o<=0&&l<=0)return t.copy(i);ia.subVectors(e,s);let f=P4.dot(ia),u=I4.dot(ia);if(f>=0&&u<=f)return t.copy(s);let h=o*u-f*l;if(h<=0&&o>=0&&f<=0&&o-f>0)return r=o/(o-f),t.copy(i).addScaledVector(P4,r);na.subVectors(e,a);let d=P4.dot(na),p=I4.dot(na);if(p>=0&&d<=p)return t.copy(a);let v=d*l-o*p;if(v<=0&&l>=0&&p<=0)return c=l/(l-p),t.copy(i).addScaledVector(I4,c);let m=f*p-d*u;if(m<=0&&u-f>=0&&d-p>=0)return Rc.subVectors(a,s),c=(u-f)/(u-f+(d-p)),t.copy(s).addScaledVector(Rc,c);let g=1/(m+v+h);return r=v*g,c=h*g,t.copy(i).addScaledVector(P4,r).addScaledVector(I4,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},s1=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(D1.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(D1.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=D1.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,c=a.count;r<c;r++)e.isMesh===!0?e.getVertexPosition(r,D1):D1.fromBufferAttribute(a,r),D1.applyMatrix4(e.matrixWorld),this.expandByPoint(D1);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mi.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mi.copy(i.boundingBox)),Mi.applyMatrix4(e.matrixWorld),this.union(Mi)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,D1),D1.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(G0),vi.subVectors(this.max,G0),D4.subVectors(e.a,G0),k4.subVectors(e.b,G0),F4.subVectors(e.c,G0),Rt.subVectors(k4,D4),Pt.subVectors(F4,k4),i4.subVectors(D4,F4);let t=[0,-Rt.z,Rt.y,0,-Pt.z,Pt.y,0,-i4.z,i4.y,Rt.z,0,-Rt.x,Pt.z,0,-Pt.x,i4.z,0,-i4.x,-Rt.y,Rt.x,0,-Pt.y,Pt.x,0,-i4.y,i4.x,0];return!ca(t,D4,k4,F4,vi)||(t=[1,0,0,0,1,0,0,0,1],!ca(t,D4,k4,F4,vi))?!1:(xi.crossVectors(Rt,Pt),t=[xi.x,xi.y,xi.z],ca(t,D4,k4,F4,vi))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,D1).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(D1).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(st[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),st[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),st[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),st[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),st[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),st[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),st[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),st[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(st),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},st=[new U,new U,new U,new U,new U,new U,new U,new U],D1=new U,Mi=new s1,D4=new U,k4=new U,F4=new U,Rt=new U,Pt=new U,i4=new U,G0=new U,vi=new U,xi=new U,n4=new U;function ca(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){n4.fromArray(n,a);let c=s.x*Math.abs(n4.x)+s.y*Math.abs(n4.y)+s.z*Math.abs(n4.z),o=e.dot(n4),l=t.dot(n4),f=i.dot(n4);if(Math.max(-Math.max(o,l,f),Math.min(o,l,f))>c)return!1}return!0}var I2=new U,_i=new Le,V8=0,w2=class extends B1{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:V8++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ka,this.updateRanges=[],this.gpuType=_1,this.version=0,this._normalizationScale=e!==void 0?ts(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_i.fromBufferAttribute(this,t),_i.applyMatrix3(e),this.setXY(t,_i.x,_i.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)I2.fromBufferAttribute(this,t),I2.applyMatrix3(e),this.setXYZ(t,I2.x,I2.y,I2.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)I2.fromBufferAttribute(this,t),I2.applyMatrix4(e),this.setXYZ(t,I2.x,I2.y,I2.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)I2.fromBufferAttribute(this,t),I2.applyNormalMatrix(e),this.setXYZ(t,I2.x,I2.y,I2.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)I2.fromBufferAttribute(this,t),I2.transformDirection(e),this.setXYZ(t,I2.x,I2.y,I2.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ja(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qa(e,this.array)}};var s3=class extends w2{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var a3=class extends w2{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var S2=class extends w2{constructor(e,t,i){super(new Float32Array(e),t,i)}},W8=new s1,V0=new U,oa=new U,u1=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):W8.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;V0.subVectors(e,this.center);let t=V0.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(V0,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(V0.copy(e.center).add(oa)),this.expandByPoint(V0.copy(e.center).sub(oa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},q8=0,b1=new $e,la=new M2,U4=new U,v1=new s1,W0=new s1,W2=new U,E2=class n extends B1{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q8++}),this.uuid=q1(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(g8(e)?a3:s3)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new qe().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return b1.makeRotationFromQuaternion(e),this.applyMatrix4(b1),this}rotateX(e){return b1.makeRotationX(e),this.applyMatrix4(b1),this}rotateY(e){return b1.makeRotationY(e),this.applyMatrix4(b1),this}rotateZ(e){return b1.makeRotationZ(e),this.applyMatrix4(b1),this}translate(e,t,i){return b1.makeTranslation(e,t,i),this.applyMatrix4(b1),this}scale(e,t,i){return b1.makeScale(e,t,i),this.applyMatrix4(b1),this}lookAt(e){return la.lookAt(e),la.updateMatrix(),this.applyMatrix4(la.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(U4).negate(),this.translate(U4.x,U4.y,U4.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new S2(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new s1);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let a=t[i];v1.setFromBufferAttribute(a),this.morphTargetsRelative?(W2.addVectors(this.boundingBox.min,v1.min),this.boundingBox.expandByPoint(W2),W2.addVectors(this.boundingBox.max,v1.max),this.boundingBox.expandByPoint(W2)):(this.boundingBox.expandByPoint(v1.min),this.boundingBox.expandByPoint(v1.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new u1);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(v1.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let c=t[a];W0.setFromBufferAttribute(c),this.morphTargetsRelative?(W2.addVectors(v1.min,W0.min),v1.expandByPoint(W2),W2.addVectors(v1.max,W0.max),v1.expandByPoint(W2)):(v1.expandByPoint(W0.min),v1.expandByPoint(W0.max))}v1.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)W2.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(W2));if(t)for(let a=0,r=t.length;a<r;a++){let c=t[a],o=this.morphTargetsRelative;for(let l=0,f=c.count;l<f;l++)W2.fromBufferAttribute(c,l),o&&(U4.fromBufferAttribute(e,l),W2.add(U4)),s=Math.max(s,i.distanceToSquared(W2))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new w2(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let c=[],o=[],l=new Uint8Array(i.count);for(let F=0;F<i.count;F++)c[F]=new U,o[F]=new U;let f=new U,u=new U,h=new U,d=new Le,p=new Le,v=new Le,m=new U,g=new U;function y(F,I,P){l[F]=l[I]=l[P]=1,f.fromBufferAttribute(i,F),u.fromBufferAttribute(i,I),h.fromBufferAttribute(i,P),d.fromBufferAttribute(a,F),p.fromBufferAttribute(a,I),v.fromBufferAttribute(a,P),u.sub(f),h.sub(f),p.sub(d),v.sub(d);let V=1/(p.x*v.y-v.x*p.y);isFinite(V)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(V),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(V),c[F].add(m),c[I].add(m),c[P].add(m),o[F].add(g),o[I].add(g),o[P].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let F=0,I=T.length;F<I;++F){let P=T[F],V=P.start,Y=P.count;for(let N=V,$=V+Y;N<$;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let x=new U,C=new U,L=new U,M=new U;function b(F){L.fromBufferAttribute(s,F),M.copy(L);let I=c[F];x.copy(I),x.sub(L.multiplyScalar(L.dot(I))).normalize(),C.crossVectors(M,I);let V=C.dot(o[F])<0?-1:1;r.setXYZW(F,x.x,x.y,x.z,V)}for(let F=0,I=i.count;F<I;++F)l[F]&&b(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new w2(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new U,a=new U,r=new U,c=new U,o=new U,l=new U,f=new U,u=new U;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),v=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,m),f.subVectors(r,a),u.subVectors(s,a),f.cross(u),c.fromBufferAttribute(i,p),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),c.add(f),o.add(f),l.add(f),i.setXYZ(p,c.x,c.y,c.z),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),f.subVectors(r,a),u.subVectors(s,a),f.cross(u),i.setXYZ(h+0,f.x,f.y,f.z),i.setXYZ(h+1,f.x,f.y,f.z),i.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)W2.fromBufferAttribute(e,t),W2.normalize(),e.setXYZ(t,W2.x,W2.y,W2.z)}toNonIndexed(){function e(c,o){let l=c.array,f=c.itemSize,u=c.normalized,h=new l.constructor(o.length*f),d=0,p=0;for(let v=0,m=o.length;v<m;v++){c.isInterleavedBufferAttribute?d=o[v]*c.data.stride+c.offset:d=o[v]*f;for(let g=0;g<f;g++)h[p++]=l[d++]}return new w2(h,f,u)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let c in s){let o=s[c],l=e(o,i);t.setAttribute(c,l)}let a=this.morphAttributes;for(let c in a){let o=[],l=a[c];for(let f=0,u=l.length;f<u;f++){let h=l[f],d=e(h,i);o.push(d)}t.morphAttributes[c]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let c=0,o=r.length;c<o;c++){let l=r[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(e[l]=o[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let o in i){let l=i[o];e.data.attributes[o]=l.toJSON(e.data)}let s={},a=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],f=[];for(let u=0,h=l.length;u<h;u++){let d=l[u];f.push(d.toJSON(e.data))}f.length>0&&(s[o]=f,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let f=s[l];this.setAttribute(l,f.clone(t))}let a=e.morphAttributes;for(let l in a){let f=[],u=a[l];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,f=r.length;l<f;l++){let u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},f4=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ka,this.updateRanges=[],this.version=0,this.uuid=q1()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,a=this.stride;s<a;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Pc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Pc(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=q1()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var l1=new U,Ut=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?ts(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)l1.fromBufferAttribute(this,t),l1.applyMatrix4(e),this.setXYZ(t,l1.x,l1.y,l1.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)l1.fromBufferAttribute(this,t),l1.applyNormalMatrix(e),this.setXYZ(t,l1.x,l1.y,l1.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)l1.fromBufferAttribute(this,t),l1.transformDirection(e),this.setXYZ(t,l1.x,l1.y,l1.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=a,this}clone(e){if(e===void 0){i3("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return new w2(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){i3("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ja(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qa(e,this.data.array)}},fa=new U,X8=new U,$8=new qe,x1=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=fa.subVectors(i,t).cross(X8.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(fa),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||$8.getNormalMatrix(e),s=this.coplanarPoint(fa).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},K8=0,a1=class extends B1{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K8++}),this.uuid=q1(),this.name="",this.type="Material",this.blending=d0,this.side=V1,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Da,this.blendDst=ka,this.blendEquation=g4,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=K4,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let c in a){let o=a[c];delete o.metadata,r.push(o)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new x1().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Le().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},i0=class extends a1{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},B4,q0=new U,O4=new U,H4=new U,G4=new Le,X0=new Le,Yo=new $e,Si=new U,$0=new U,yi=new U,Ic=new Le,ha=new Le,Dc=new Le,r3=class extends M2{constructor(e=new i0){if(super(),this.isSprite=!0,this.type="Sprite",B4===void 0){B4=new E2;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new f4(t,5);B4.setIndex([0,1,2,0,2,3]),B4.setAttribute("position",new Ut(i,3,0,!1)),B4.setAttribute("uv",new Ut(i,2,3,!1))}this.geometry=B4,this.material=e,this.center=new Le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),O4.setFromMatrixScale(this.matrixWorld),Yo.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),H4.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&O4.multiplyScalar(-H4.z);let i=this.material.rotation,s,a;i!==0&&(a=Math.cos(i),s=Math.sin(i));let r=this.center;bi(Si.set(-.5,-.5,0),H4,r,O4,s,a),bi($0.set(.5,-.5,0),H4,r,O4,s,a),bi(yi.set(.5,.5,0),H4,r,O4,s,a),Ic.set(0,0),ha.set(1,0),Dc.set(1,1);let c=e.ray.intersectTriangle(Si,$0,yi,!1,q0);if(c===null&&(bi($0.set(-.5,.5,0),H4,r,O4,s,a),ha.set(0,1),c=e.ray.intersectTriangle(Si,yi,$0,!1,q0),c===null))return;let o=e.ray.origin.distanceTo(q0);o<e.near||o>e.far||t.push({distance:o,point:q0.clone(),uv:ct.getInterpolation(q0,Si,$0,yi,Ic,ha,Dc,new Le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function bi(n,e,t,i,s,a){G4.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(X0.x=a*G4.x-s*G4.y,X0.y=s*G4.x+a*G4.y):X0.copy(G4),n.copy(e),n.x+=X0.x,n.y+=X0.y,n.applyMatrix4(Yo)}var at=new U,ua=new U,zi=new U,Li=new U,Bt=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,at)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=at.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(at.copy(this.origin).addScaledVector(this.direction,t),at.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ua.copy(e).add(t).multiplyScalar(.5),zi.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(ua);let a=e.distanceTo(t)*.5,r=-this.direction.dot(zi),c=Li.dot(this.direction),o=-Li.dot(zi),l=Li.lengthSq(),f=Math.abs(1-r*r),u,h,d,p;if(f>0)if(u=r*o-c,h=r*c-o,p=a*f,u>=0)if(h>=-p)if(h<=p){let v=1/f;u*=v,h*=v,d=u*(u+r*h+2*c)+h*(r*u+h+2*o)+l}else h=a,u=Math.max(0,-(r*h+c)),d=-u*u+h*(h+2*o)+l;else h=-a,u=Math.max(0,-(r*h+c)),d=-u*u+h*(h+2*o)+l;else h<=-p?(u=Math.max(0,-(-r*a+c)),h=u>0?-a:Math.min(Math.max(-a,-o),a),d=-u*u+h*(h+2*o)+l):h<=p?(u=0,h=Math.min(Math.max(-a,-o),a),d=h*(h+2*o)+l):(u=Math.max(0,-(r*a+c)),h=u>0?a:Math.min(Math.max(-a,-o),a),d=-u*u+h*(h+2*o)+l);else h=r>0?-a:a,u=Math.max(0,-(r*h+c)),d=-u*u+h*(h+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ua).addScaledVector(zi,h),d}intersectSphere(e,t){if(e.radius<0)return null;at.subVectors(e.center,this.origin);let i=at.dot(this.direction),s=at.dot(at)-i*i,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),c=i-r,o=i+r;return o<0?null:c<0?this.at(o,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,c,o,l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),f>=0?(a=(e.min.y-h.y)*f,r=(e.max.y-h.y)*f):(a=(e.max.y-h.y)*f,r=(e.min.y-h.y)*f),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),u>=0?(c=(e.min.z-h.z)*u,o=(e.max.z-h.z)*u):(c=(e.max.z-h.z)*u,o=(e.min.z-h.z)*u),i>o||c>s)||((c>i||i!==i)&&(i=c),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,at)!==null}intersectTriangle(e,t,i,s,a){let r=this.origin,c=this.direction,o=c.x,l=c.y,f=c.z,u=e.x-r.x,h=e.y-r.y,d=e.z-r.z,p=t.x-r.x,v=t.y-r.y,m=t.z-r.z,g=i.x-r.x,y=i.y-r.y,T=i.z-r.z,x=Math.abs(o),C=Math.abs(l),L=Math.abs(f),M,b,F,I,P,V,Y,N,$,J,q,le;if(x>=C&&x>=L?(F=o,V=u,$=p,le=g,o>=0?(M=l,b=f,I=h,P=d,Y=v,N=m,J=y,q=T):(M=f,b=l,I=d,P=h,Y=m,N=v,J=T,q=y)):C>=L?(F=l,V=h,$=v,le=y,l>=0?(M=f,b=o,I=d,P=u,Y=m,N=p,J=T,q=g):(M=o,b=f,I=u,P=d,Y=p,N=m,J=g,q=T)):(F=f,V=d,$=m,le=T,f>=0?(M=o,b=l,I=u,P=h,Y=p,N=v,J=g,q=y):(M=l,b=o,I=h,P=u,Y=v,N=p,J=y,q=g)),F===0)return null;let K=M/F,ae=b/F,ce=1/F,ze=I-K*V,Fe=P-ae*V,ee=Y-K*$,Me=N-ae*$,ye=J-K*le,Ee=q-ae*le,xe=ye*Me-Ee*ee,Be=ze*Ee-Fe*ye,p2=ee*Fe-Me*ze;if(s){if(xe<0||Be<0||p2<0)return null}else if((xe<0||Be<0||p2<0)&&(xe>0||Be>0||p2>0))return null;let Ie=xe+Be+p2;if(Ie===0)return null;let n2=ce*(xe*V+Be*$+p2*le);return(Ie>0?n2<0:n2>0)?null:this.at(n2/Ie,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},r1=class extends a1{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new O1,this.combine=pn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},kc=new $e,s4=new Bt,Ci=new u1,Fc=new U,wi=new U,Ti=new U,Ai=new U,da=new U,Ei=new U,Uc=new U,Ni=new U,f2=class extends M2{constructor(e=new E2,t=new r1){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let c=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let c=this.morphTargetInfluences;if(a&&c){Ei.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let f=c[o],u=a[o];f!==0&&(da.fromBufferAttribute(u,e),r?Ei.addScaledVector(da,f):Ei.addScaledVector(da.sub(t),f))}t.add(Ei)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ci.copy(i.boundingSphere),Ci.applyMatrix4(a),s4.copy(e.ray).recast(e.near),!(Ci.containsPoint(s4.origin)===!1&&(s4.intersectSphere(Ci,Fc)===null||s4.origin.distanceToSquared(Fc)>(e.far-e.near)**2))&&(kc.copy(a).invert(),s4.copy(e.ray).applyMatrix4(kc),!(i.boundingBox!==null&&s4.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,s4)))}_computeIntersections(e,t,i){let s,a=this.geometry,r=this.material,c=a.index,o=a.attributes.position,l=a.attributes.uv,f=a.attributes.uv1,u=a.attributes.normal,h=a.groups,d=a.drawRange;if(c!==null)if(Array.isArray(r))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=r[m.materialIndex],y=Math.max(m.start,d.start),T=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,C=T;x<C;x+=3){let L=c.getX(x),M=c.getX(x+1),b=c.getX(x+2);s=Ri(this,g,e,i,l,f,u,L,M,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let y=c.getX(m),T=c.getX(m+1),x=c.getX(m+2);s=Ri(this,r,e,i,l,f,u,y,T,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(r))for(let p=0,v=h.length;p<v;p++){let m=h[p],g=r[m.materialIndex],y=Math.max(m.start,d.start),T=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let x=y,C=T;x<C;x+=3){let L=x,M=x+1,b=x+2;s=Ri(this,g,e,i,l,f,u,L,M,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let y=m,T=m+1,x=m+2;s=Ri(this,r,e,i,l,f,u,y,T,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Y8(n,e,t,i,s,a,r,c){let o;if(e.side===j2?o=i.intersectTriangle(r,a,s,!0,c):o=i.intersectTriangle(s,a,r,e.side===V1,c),o===null)return null;Ni.copy(c),Ni.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Ni);return l<t.near||l>t.far?null:{distance:l,point:Ni.clone(),object:n}}function Ri(n,e,t,i,s,a,r,c,o,l){n.getVertexPosition(c,wi),n.getVertexPosition(o,Ti),n.getVertexPosition(l,Ai);let f=Y8(n,e,t,i,wi,Ti,Ai,Uc);if(f){let u=new U;ct.getBarycoord(Uc,wi,Ti,Ai,u),s&&(f.uv=ct.getInterpolatedAttribute(s,c,o,l,u,new Le)),a&&(f.uv1=ct.getInterpolatedAttribute(a,c,o,l,u,new Le)),r&&(f.normal=ct.getInterpolatedAttribute(r,c,o,l,u,new U),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let h={a:c,b:o,c:l,normal:new U,materialIndex:0};ct.getNormal(wi,Ti,Ai,h.normal),f.face=h,f.barycoord=u}return f}var K0=new l2,Bc=new l2,Oc=new l2,Z8=new l2,Hc=new $e,Pi=new U,pa=new u1,Gc=new $e,ma=new Bt,c3=class extends f2{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xa,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new s1),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Pi),this.boundingBox.expandByPoint(Pi)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new u1),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Pi),this.boundingSphere.expandByPoint(Pi)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(s),e.ray.intersectsSphere(pa)!==!1&&(Gc.copy(s).invert(),ma.copy(e.ray).applyMatrix4(Gc),!(this.boundingBox!==null&&ma.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ma)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new l2,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let a=1/e.manhattanLength();a!==1/0?e.multiplyScalar(a):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xa?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Io?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ne("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Bc.fromBufferAttribute(s.attributes.skinIndex,e),Oc.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(K0.copy(t),t.set(0,0,0,0)):(K0.set(t.x,t.y,t.z,1),t.set(0,0,0)),K0.applyMatrix4(this.bindMatrix);for(let a=0;a<4;a++){let r=Oc.getComponent(a);if(r!==0){let c=Bc.getComponent(a);Hc.multiplyMatrices(i.bones[c].matrixWorld,i.boneInverses[c]),t.addScaledVector(Z8.copy(K0).applyMatrix4(Hc),r)}}return t.isVector4&&(t.w=K0.w),t.applyMatrix4(this.bindMatrixInverse)}},n0=class extends M2{constructor(){super(),this.isBone=!0,this.type="Bone"}},s0=class extends U2{constructor(e=null,t=1,i=1,s,a,r,c,o,l=T2,f=T2,u,h){super(null,r,c,o,l,f,s,a,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vc=new $e,j8=new $e,o3=class n{constructor(e=[],t=[]){this.uuid=q1(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ne("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new $e;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let a=0,r=e.length;a<r;a++){let c=e[a]?e[a].matrixWorld:j8;Vc.multiplyMatrices(c,t[a]),Vc.toArray(i,a*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new s0(t,e,e,A1,_1);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let a=e.bones[i],r=t[a];r===void 0&&(Ne("Skeleton: No bone found with UUID:",a),r=new n0),this.bones.push(r),this.boneInverses.push(new $e().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,a=t.length;s<a;s++){let r=t[s];e.bones.push(r.uuid);let c=i[s];e.boneInverses.push(c.toArray())}return e}},ft=class extends w2{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},V4=new $e,Wc=new $e,Ii=[],qc=new s1,J8=new $e,Y0=new f2,Z0=new u1,h4=class extends f2{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ft(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,J8)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new s1),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,V4),qc.copy(e.boundingBox).applyMatrix4(V4),this.boundingBox.union(qc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new u1),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,V4),Z0.copy(e.boundingSphere).applyMatrix4(V4),this.boundingSphere.union(Z0)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,a=i.length+1,r=e*a+1;for(let c=0;c<i.length;c++)i[c]=s[r+c]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Y0.geometry=this.geometry,Y0.material=this.material,Y0.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Z0.copy(this.boundingSphere),Z0.applyMatrix4(i),e.ray.intersectsSphere(Z0)!==!1))for(let a=0;a<s;a++){this.getMatrixAt(a,V4),Wc.multiplyMatrices(i,V4),Y0.matrixWorld=Wc,Y0.raycast(e,Ii);for(let r=0,c=Ii.length;r<c;r++){let o=Ii[r];o.instanceId=a,o.object=this,t.push(o)}Ii.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ft(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new s0(new Float32Array(s*this.count),s,this.count,Sn,_1));let a=this.morphTexture.source.data.data,r=0;for(let l=0;l<i.length;l++)r+=i[l];let c=this.geometry.morphTargetsRelative?1:1-r,o=s*e;return a[o]=c,a.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},a4=new u1,Q8=new Le(.5,.5),Di=new U,Ot=class{constructor(e=new x1,t=new x1,i=new x1,s=new x1,a=new x1,r=new x1){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(i),c[3].copy(s),c[4].copy(a),c[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=L1,i=!1){let s=this.planes,a=e.elements,r=a[0],c=a[1],o=a[2],l=a[3],f=a[4],u=a[5],h=a[6],d=a[7],p=a[8],v=a[9],m=a[10],g=a[11],y=a[12],T=a[13],x=a[14],C=a[15];if(s[0].setComponents(l-r,d-f,g-p,C-y).normalize(),s[1].setComponents(l+r,d+f,g+p,C+y).normalize(),s[2].setComponents(l+c,d+u,g+v,C+T).normalize(),s[3].setComponents(l-c,d-u,g-v,C-T).normalize(),i)s[4].setComponents(o,h,m,x).normalize(),s[5].setComponents(l-o,d-h,g-m,C-x).normalize();else if(s[4].setComponents(l-o,d-h,g-m,C-x).normalize(),t===L1)s[5].setComponents(l+o,d+h,g+m,C+x).normalize();else if(t===Z4)s[5].setComponents(o,h,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),a4.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),a4.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(a4)}intersectsSprite(e){a4.center.set(0,0,0);let t=Q8.distanceTo(e.center);return a4.radius=.7071067811865476+t,a4.applyMatrix4(e.matrixWorld),this.intersectsSphere(a4)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Di.x=s.normal.x>0?e.max.x:e.min.x,Di.y=s.normal.y>0?e.max.y:e.min.y,Di.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Di)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xc=new $e,en=class n{constructor(){this.coordinateSystem=L1,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let a=t[s];Xc.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ot),i[s].setFromProjectionMatrix(Xc,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ot),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var a0=class extends a1{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tn=new U,nn=new U,$c=new $e,j0=new Bt,ki=new u1,ga=new U,Kc=new U,u4=class extends M2{constructor(e=new E2,t=new a0){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,a=t.count;s<a;s++)tn.fromBufferAttribute(t,s-1),nn.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=tn.distanceTo(nn);e.setAttribute("lineDistance",new S2(i,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ki.copy(i.boundingSphere),ki.applyMatrix4(s),ki.radius+=a,e.ray.intersectsSphere(ki)===!1)return;$c.copy(s).invert(),j0.copy(e.ray).applyMatrix4($c);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=c*c,l=this.isLineSegments?2:1,f=i.index,h=i.attributes.position;if(f!==null){let d=Math.max(0,r.start),p=Math.min(f.count,r.start+r.count);for(let v=d,m=p-1;v<m;v+=l){let g=f.getX(v),y=f.getX(v+1),T=Fi(this,e,j0,o,g,y,v);T&&t.push(T)}if(this.isLineLoop){let v=f.getX(p-1),m=f.getX(d),g=Fi(this,e,j0,o,v,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,r.start),p=Math.min(h.count,r.start+r.count);for(let v=d,m=p-1;v<m;v+=l){let g=Fi(this,e,j0,o,v,v+1,v);g&&t.push(g)}if(this.isLineLoop){let v=Fi(this,e,j0,o,p-1,d,p-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let c=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}};function Fi(n,e,t,i,s,a,r){let c=n.geometry.attributes.position;if(tn.fromBufferAttribute(c,s),nn.fromBufferAttribute(c,a),t.distanceSqToSegment(tn,nn,ga,Kc)>i)return;ga.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ga);if(!(l<e.near||l>e.far))return{distance:l,point:Kc.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var Yc=new U,Zc=new U,l3=class extends u4{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,a=t.count;s<a;s+=2)Yc.fromBufferAttribute(t,s),Zc.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Yc.distanceTo(Zc);e.setAttribute("lineDistance",new S2(i,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},f3=class extends u4{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ht=class extends a1{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Te(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jc=new $e,za=new Bt,Ui=new u1,Bi=new U,d4=class extends M2{constructor(e=new E2,t=new Ht){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ui.copy(i.boundingSphere),Ui.applyMatrix4(s),Ui.radius+=a,e.ray.intersectsSphere(Ui)===!1)return;jc.copy(s).invert(),za.copy(e.ray).applyMatrix4(jc);let c=a/((this.scale.x+this.scale.y+this.scale.z)/3),o=c*c,l=i.index,u=i.attributes.position;if(l!==null){let h=Math.max(0,r.start),d=Math.min(l.count,r.start+r.count);for(let p=h,v=d;p<v;p++){let m=l.getX(p);Bi.fromBufferAttribute(u,m),Jc(Bi,m,o,s,e,t,this)}}else{let h=Math.max(0,r.start),d=Math.min(u.count,r.start+r.count);for(let p=h,v=d;p<v;p++)Bi.fromBufferAttribute(u,p),Jc(Bi,p,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let c=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=a}}}}};function Jc(n,e,t,i,s,a,r){let c=za.distanceSqToPoint(n);if(c<t){let o=new U;za.closestPointToPoint(n,o),o.applyMatrix4(i);let l=s.ray.origin.distanceTo(o);if(l<s.near||l>s.far)return;a.push({distance:l,distanceToRay:Math.sqrt(c),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var h3=class extends U2{constructor(e=[],t=v4,i,s,a,r,c,o,l,f){super(e,t,i,s,a,r,c,o,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},r0=class extends U2{constructor(e,t,i,s,a,r,c,o,l){super(e,t,i,s,a,r,c,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ht=class extends U2{constructor(e,t,i=k1,s,a,r,c=T2,o=T2,l,f=lt,u=1){if(f!==lt&&f!==_t)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:u};super(h,s,a,r,c,o,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Q4(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},u3=class extends ht{constructor(e,t=k1,i=v4,s,a,r=T2,c=T2,o,l=lt){let f={width:e,height:e,depth:1},u=[f,f,f,f,f,f];super(e,e,t,i,s,a,r,c,o,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},d3=class extends U2{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Gt=class n extends E2{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let c=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let o=[],l=[],f=[],u=[],h=0,d=0;p("z","y","x",-1,-1,i,t,e,r,a,0),p("z","y","x",1,-1,i,t,-e,r,a,1),p("x","z","y",1,1,e,i,t,s,r,2),p("x","z","y",1,-1,e,i,-t,s,r,3),p("x","y","z",1,-1,e,t,i,s,a,4),p("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(o),this.setAttribute("position",new S2(l,3)),this.setAttribute("normal",new S2(f,3)),this.setAttribute("uv",new S2(u,2));function p(v,m,g,y,T,x,C,L,M,b,F){let I=x/M,P=C/b,V=x/2,Y=C/2,N=L/2,$=M+1,J=b+1,q=0,le=0,K=new U;for(let ae=0;ae<J;ae++){let ce=ae*P-Y;for(let ze=0;ze<$;ze++){let Fe=ze*I-V;K[v]=Fe*y,K[m]=ce*T,K[g]=N,l.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[g]=L>0?1:-1,f.push(K.x,K.y,K.z),u.push(ze/M),u.push(1-ae/b),q+=1}}for(let ae=0;ae<b;ae++)for(let ce=0;ce<M;ce++){let ze=h+ce+$*ae,Fe=h+ce+$*(ae+1),ee=h+(ce+1)+$*(ae+1),Me=h+(ce+1)+$*ae;o.push(ze,Fe,Me),o.push(Fe,ee,Me),le+=6}c.addGroup(d,le,F),d+=le,h+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var p3=class n extends E2{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let a=[],r=[],c=[],o=[],l=new U,f=new Le;r.push(0,0,0),c.push(0,0,1),o.push(.5,.5);for(let u=0,h=3;u<=t;u++,h+=3){let d=i+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),r.push(l.x,l.y,l.z),c.push(0,0,1),f.x=(r[h]/e+1)/2,f.y=(r[h+1]/e+1)/2,o.push(f.x,f.y)}for(let u=1;u<=t;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new S2(r,3)),this.setAttribute("normal",new S2(c,3)),this.setAttribute("uv",new S2(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}};var Vt=class n extends E2{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let a=e/2,r=t/2,c=Math.floor(i),o=Math.floor(s),l=c+1,f=o+1,u=e/c,h=t/o,d=[],p=[],v=[],m=[];for(let g=0;g<f;g++){let y=g*h-r;for(let T=0;T<l;T++){let x=T*u-a;p.push(x,-y,0),v.push(0,0,1),m.push(T/c),m.push(1-g/o)}}for(let g=0;g<o;g++)for(let y=0;y<c;y++){let T=y+l*g,x=y+l*(g+1),C=y+1+l*(g+1),L=y+1+l*g;d.push(T,x,L),d.push(x,C,L)}this.setIndex(d),this.setAttribute("position",new S2(p,3)),this.setAttribute("normal",new S2(v,3)),this.setAttribute("uv",new S2(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},m3=class n extends E2{constructor(e=.5,t=1,i=32,s=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:a,thetaLength:r},i=Math.max(3,i),s=Math.max(1,s);let c=[],o=[],l=[],f=[],u=e,h=(t-e)/s,d=new U,p=new Le;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){let g=a+m/i*r;d.x=u*Math.cos(g),d.y=u*Math.sin(g),o.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,f.push(p.x,p.y)}u+=h}for(let v=0;v<s;v++){let m=v*(i+1);for(let g=0;g<i;g++){let y=g+m,T=y,x=y+i+1,C=y+i+2,L=y+1;c.push(T,x,L),c.push(x,C,L)}}this.setIndex(c),this.setAttribute("position",new S2(o,3)),this.setAttribute("normal",new S2(l,3)),this.setAttribute("uv",new S2(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};function S4(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Qc(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Qc(s[0])){let a=[];for(let r=0,c=s.length;r<c;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function c1(n){let e={};for(let t=0;t<n.length;t++){let i=S4(n[t]);for(let s in i)e[s]=i[s]}return e}function Qc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function e5(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function er(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var yt={clone:S4,merge:c1},t5=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i5=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,q2=class extends a1{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t5,this.fragmentShader=i5,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=S4(e.uniforms),this.uniformsGroups=e5(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Te().setHex(s.value);break;case"v2":this.uniforms[i].value=new Le().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new l2().fromArray(s.value);break;case"m3":this.uniforms[i].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new $e().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},c0=class extends q2{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},C1=class extends a1{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=U3,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new O1,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},X2=class extends C1{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return e2(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return r4('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){r4('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var g3=class extends a1{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=U3,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new O1,this.combine=pn,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sn=class extends a1{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ko,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},an=class extends a1{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Dt(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function J0(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function n5(n){function e(s,a){return n[s]-n[a]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function eo(n,e,t){let i=n.length,s=new n.constructor(i);for(let a=0,r=0;r!==i;++a){let c=t[a]*e;for(let o=0;o!==e;++o)s[r++]=n[c+o]}return s}function s5(n,e,t,i){let s=1,a=n[0];for(;a!==void 0&&a[i]===void 0;)a=n[s++];if(a===void 0)return;let r=a[i];if(r!==void 0)if(Array.isArray(r))do r=a[i],r!==void 0&&(e.push(a.time),t.push(...r)),a=n[s++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[i],r!==void 0&&(e.push(a.time),r.toArray(t,t.length)),a=n[s++];while(a!==void 0);else do r=a[i],r!==void 0&&(e.push(a.time),t.push(r)),a=n[s++];while(a!==void 0)}var H1=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],a=t[i-1];i:{e:{let r;t:{n:if(!(e<s)){for(let c=i+2;;){if(s===void 0){if(e<a)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===c)break;if(a=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=a)){let c=t[1];e<c&&(i=2,a=c);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=a,a=t[--i-1],e>=a)break e}r=i,i=0;break t}break i}for(;i<r;){let c=i+r>>>1;e<t[c]?r=c:i=c+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},rn=class extends H1{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sa,endingEnd:Sa}}intervalChanged_(e,t,i){let s=this.parameterPositions,a=e-2,r=e+1,c=s[a],o=s[r];if(c===void 0)switch(this.getSettings_().endingStart){case ya:a=e,c=2*t-i;break;case ba:a=s.length-2,c=t+s[a]-s[a+1];break;default:a=e,c=i}if(o===void 0)switch(this.getSettings_().endingEnd){case ya:r=e,o=2*i-t;break;case ba:r=1,o=i+s[1]-s[0];break;default:r=e-1,o=t}let l=(i-t)*.5,f=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(o-i),this._offsetPrev=a*f,this._offsetNext=r*f}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(i-t)/(s-t),v=p*p,m=v*p,g=-h*m+2*h*v-h*p,y=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*p+1,T=(-1-d)*m+(1.5+d)*v+.5*p,x=d*m-d*v;for(let C=0;C!==c;++C)a[C]=g*r[f+C]+y*r[l+C]+T*r[o+C]+x*r[u+C];return a}},cn=class extends H1{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,f=(i-t)/(s-t),u=1-f;for(let h=0;h!==c;++h)a[h]=r[l+h]*u+r[o+h]*f;return a}},on=class extends H1{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ln=class extends H1{interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,f=this.inTangents,u=this.outTangents;if(!f||!u){let p=(i-t)/(s-t),v=1-p;for(let m=0;m!==c;++m)a[m]=r[l+m]*v+r[o+m]*p;return a}let h=c*2,d=e-1;for(let p=0;p!==c;++p){let v=r[l+p],m=r[o+p],g=d*h+p*2,y=u[g],T=u[g+1],x=e*h+p*2,C=f[x],L=f[x+1],M=r5(i,t,y,C,s);a[p]=Zo(M,v,T,L,m)}return a}};function Zo(n,e,t,i,s){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*s}function a5(n,e,t,i,s){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(s-i)}function r5(n,e,t,i,s){let a=(n-e)/(s-e);for(let r=0;r<8;r++){let c=Zo(a,e,t,i,s)-n;if(Math.abs(c)<1e-10)break;let o=a5(a,e,t,i,s);if(Math.abs(o)<1e-10)break;a=Math.max(0,Math.min(1,a-c/o))}return a}var d1=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Dt(t,this.TimeBufferType),this.values=Dt(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Dt(e.times,Array),values:Dt(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),J0(e.settings)&&(i.settings={inTangents:Dt(e.settings.inTangents,Array),outTangents:Dt(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new on(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cn(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rn(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ln(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case c4:t=this.InterpolantFactoryMethodDiscrete;break;case o4:t=this.InterpolantFactoryMethodLinear;break;case Gi:t=this.InterpolantFactoryMethodSmooth;break;case _a:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ne("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return c4;case this.InterpolantFactoryMethodLinear:return o4;case this.InterpolantFactoryMethodSmooth:return Gi;case this.InterpolantFactoryMethodBezier:return _a}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;J0(this.settings)&&(to(this.settings.inTangents,e),to(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;J0(this.settings)&&(io(this.settings.inTangents,e),io(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let c=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*c,r*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let c=0;c!==a;c++){let o=i[c];if(typeof o=="number"&&isNaN(o)){Oe("KeyframeTrack: Time is not a valid number.",this,c,o),e=!1;break}if(r!==null&&r>o){Oe("KeyframeTrack: Out of order keys.",this,c,o,r),e=!1;break}r=o}if(s!==void 0&&M8(s))for(let c=0,o=s.length;c!==o;++c){let l=s[c];if(isNaN(l)){Oe("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Gi,a=e.length-1,r=1;for(let c=1;c<a;++c){let o=!1,l=e[c],f=e[c+1];if(l!==f&&(c!==1||l!==e[0]))if(s)o=!0;else{let u=c*i,h=u-i,d=u+i;for(let p=0;p!==i;++p){let v=t[u+p];if(v!==t[h+p]||v!==t[d+p]){o=!0;break}}}if(o){if(c!==r){e[r]=e[c];let u=c*i,h=r*i;for(let d=0;d!==i;++d)t[h+d]=t[u+d]}++r}}if(a>0){e[r]=e[a];for(let c=a*i,o=r*i,l=0;l!==i;++l)t[o+l]=t[c+l];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,J0(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function to(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function io(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}d1.prototype.ValueTypeName="";d1.prototype.TimeBufferType=Float32Array;d1.prototype.ValueBufferType=Float32Array;d1.prototype.DefaultInterpolation=o4;var ut=class extends d1{constructor(e,t,i){super(e,t,i)}};ut.prototype.ValueTypeName="bool";ut.prototype.ValueBufferType=Array;ut.prototype.DefaultInterpolation=c4;ut.prototype.InterpolantFactoryMethodLinear=void 0;ut.prototype.InterpolantFactoryMethodSmooth=void 0;var M3=class extends d1{constructor(e,t,i,s){super(e,t,i,s)}};M3.prototype.ValueTypeName="color";var dt=class extends d1{constructor(e,t,i,s){super(e,t,i,s)}};dt.prototype.ValueTypeName="number";var fn=class extends H1{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,c=this.valueSize,o=(i-t)/(s-t),l=e*c;for(let f=l+c;l!==f;l+=4)Z2.slerpFlat(a,0,r,l-c,r,l,o);return a}},pt=class extends d1{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new fn(this.times,this.values,this.getValueSize(),e)}};pt.prototype.ValueTypeName="quaternion";pt.prototype.InterpolantFactoryMethodSmooth=void 0;var mt=class extends d1{constructor(e,t,i){super(e,t,i)}};mt.prototype.ValueTypeName="string";mt.prototype.ValueBufferType=Array;mt.prototype.DefaultInterpolation=c4;mt.prototype.InterpolantFactoryMethodLinear=void 0;mt.prototype.InterpolantFactoryMethodSmooth=void 0;var Wt=class extends d1{constructor(e,t,i,s){super(e,t,i,s)}};Wt.prototype.ValueTypeName="vector";var v3=class{constructor(e="",t=-1,i=[],s=Do){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=q1(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let r=0,c=i.length;r!==c;++r)t.push(o5(i[r]).scale(s));let a=new this(e.name,e.duration,t,e.blendMode);return a.uuid=e.uuid,a.userData=JSON.parse(e.userData||"{}"),a}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let a=0,r=i.length;a!==r;++a)t.push(d1.toJSON(i[a]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let a=t.length,r=[];for(let c=0;c<a;c++){let o=[],l=[];o.push((c+a-1)%a,c,(c+1)%a),l.push(0,1,0);let f=n5(o);o=eo(o,1,f),l=eo(l,1,f),!s&&o[0]===0&&(o.push(a),l.push(l[0])),r.push(new dt(".morphTargetInfluences["+t[c].name+"]",o,l).scale(1/i))}return new this(e,-1,r)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},a=/^([\w-]*?)([\d]+)$/;for(let c=0,o=e.length;c<o;c++){let l=e[c],f=l.name.match(a);if(f&&f.length>1){let u=f[1],h=s[u];h||(s[u]=h=[]),h.push(l)}}let r=[];for(let c in s)r.push(this.CreateFromMorphTargetSequence(c,s[c],t,i));return r}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let a=this.tracks[i];t=Math.max(t,a.times[a.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function c5(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return dt;case"vector":case"vector2":case"vector3":case"vector4":return Wt;case"color":return M3;case"quaternion":return pt;case"bool":case"boolean":return ut;case"string":return mt}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function o5(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=c5(n.type);if(n.times===void 0){let i=[],s=[];s5(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),J0(n.settings)&&(t.settings={inTangents:Dt(n.settings.inTangents,Float32Array),outTangents:Dt(n.settings.outTangents,Float32Array)}),t}var U1={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(no(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!no(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function no(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var hn=class{constructor(e,t,i){let s=this,a=!1,r=0,c=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){c++,a===!1&&s.onStart!==void 0&&s.onStart(f,r,c),a=!0},this.itemEnd=function(f){r++,s.onProgress!==void 0&&s.onProgress(f,r,c),r===c&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),o?o(f):f},this.setURLModifier=function(f){return o=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){let u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=l.length;u<h;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jo=new hn,G1=class{constructor(e){this.manager=e!==void 0?e:jo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};G1.DEFAULT_MATERIAL_NAME="__DEFAULT";var rt={},La=class extends Error{constructor(e,t){super(e),this.response=t}},o0=class extends G1{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=U1.get(`file:${e}`);if(a!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(a),this.manager.itemEnd(e)},0);return}if(rt[e]!==void 0){rt[e].push({onLoad:t,onProgress:i,onError:s});return}rt[e]=[],rt[e].push({onLoad:t,onProgress:i,onError:s});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),c=this.mimeType,o=this.responseType;fetch(r).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ne("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let f=rt[e],u=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,p=d!==0,v=0,m=new ReadableStream({start(g){y();function y(){u.read().then(({done:T,value:x})=>{if(T)g.close();else{v+=x.byteLength;let C=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let L=0,M=f.length;L<M;L++){let b=f[L];b.onProgress&&b.onProgress(C)}g.enqueue(x),y()}},T=>{g.error(T)})}}});return new Response(m)}else throw new La(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(o){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(f=>new DOMParser().parseFromString(f,c));case"json":return l.json();default:if(c==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(c),h=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{U1.add(`file:${e}`,l);let f=rt[e];delete rt[e];for(let u=0,h=f.length;u<h;u++){let d=f[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let f=rt[e];if(f===void 0)throw this.manager.itemError(e),l;delete rt[e];for(let u=0,h=f.length;u<h;u++){let d=f[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var W4=new WeakMap,un=class extends G1{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,r=U1.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)a.manager.itemStart(e),setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);else{let u=W4.get(r);u===void 0&&(u=[],W4.set(r,u)),u.push({onLoad:t,onError:s})}return r}let c=j4("img");function o(){f(),t&&t(this);let u=W4.get(this)||[];for(let h=0;h<u.length;h++){let d=u[h];d.onLoad&&d.onLoad(this)}W4.delete(this),a.manager.itemEnd(e)}function l(u){f(),s&&s(u),U1.remove(`image:${e}`);let h=W4.get(this)||[];for(let d=0;d<h.length;d++){let p=h[d];p.onError&&p.onError(u)}W4.delete(this),a.manager.itemError(e),a.manager.itemEnd(e)}function f(){c.removeEventListener("load",o,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",o,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),U1.add(`image:${e}`,c),a.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var x3=class extends G1{constructor(e){super(e)}load(e,t,i,s){let a=new U2,r=new un(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(c){a.image=c,a.needsUpdate=!0,t!==void 0&&t(a)},i,s),a}},l0=class extends M2{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Ma=new $e,so=new U,ao=new U,f0=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=p1,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ot,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new l2(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;so.setFromMatrixPosition(e.matrixWorld),t.position.copy(so),ao.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ao),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Ma.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ma,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,r=s?s.z/a.x:1,c=s?s.w/a.y:1,o=s?s.x/a.x:0,l=s?s.y/a.y:0;e.coordinateSystem===Z4||e.reversedDepth?t.set(.5*r,0,0,.5*r+o,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*r,0,0,.5*r+o,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(Ma)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oi=new U,Hi=new Z2,F1=new U,_3=class extends M2{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=L1,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oi,Hi,F1),F1.x===1&&F1.y===1&&F1.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oi,Hi,F1.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Oi,Hi,F1),F1.x===1&&F1.y===1&&F1.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oi,Hi,F1.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},It=new U,ro=new Le,co=new Le,L2=class extends _3{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=l4*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Q0*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return l4*2*Math.atan(Math.tan(Q0*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){It.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(It.x,It.y).multiplyScalar(-e/It.z),It.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(It.x,It.y).multiplyScalar(-e/It.z)}getViewSize(e,t){return this.getViewBounds(e,ro,co),t.subVectors(co,ro)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Q0*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let o=r.fullWidth,l=r.fullHeight;a+=r.offsetX*s/o,t-=r.offsetY*i/l,s*=r.width/o,i*=r.height/l}let c=this.filmOffset;c!==0&&(a+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ca=class extends f0{constructor(){super(new L2(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=l4*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||s!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=s,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},S3=class extends l0{constructor(e,t,i=0,s=Math.PI/3,a=0,r=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(M2.DEFAULT_UP),this.updateMatrix(),this.target=new M2,this.distance=i,this.angle=s,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new Ca}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},wa=class extends f0{constructor(){super(new L2(90,1,.5,500)),this.isPointLightShadow=!0}},p4=class extends l0{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new wa}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},gt=class extends _3{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-e,r=i+e,c=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,r=a+l*this.view.width,c-=f*this.view.offsetY,o=c-f*this.view.height}this.projectionMatrix.makeOrthographic(a,r,c,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ta=class extends f0{constructor(){super(new gt(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mt=class extends l0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(M2.DEFAULT_UP),this.updateMatrix(),this.target=new M2,this.shadow=new Ta}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var vt=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var va=new WeakMap,y3=class extends G1{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ne("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ne("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let a=this,r=U1.get(`image-bitmap:${e}`);if(r!==void 0){if(a.manager.itemStart(e),r.then){r.then(l=>{va.has(r)===!0?(s&&s(va.get(r)),a.manager.itemError(e),a.manager.itemEnd(e)):(t&&t(l),a.manager.itemEnd(e))});return}setTimeout(function(){t&&t(r),a.manager.itemEnd(e)},0);return}let c={};c.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",c.headers=this.requestHeader,c.priority=this.priority,c.cache=this.cache,c.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,c).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},a.options,{colorSpaceConversion:"none"}))}).then(function(l){return U1.add(`image-bitmap:${e}`,l),t&&t(l),a.manager.itemEnd(e),l}).catch(function(l){s&&s(l),va.set(o,l),U1.remove(`image-bitmap:${e}`),a.manager.itemError(e),a.manager.itemEnd(e)});U1.add(`image-bitmap:${e}`,o),a.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var q4=-90,X4=1,h0=class extends M2{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new L2(q4,X4,e,t);s.layers=this.layers,this.add(s);let a=new L2(q4,X4,e,t);a.layers=this.layers,this.add(a);let r=new L2(q4,X4,e,t);r.layers=this.layers,this.add(r);let c=new L2(q4,X4,e,t);c.layers=this.layers,this.add(c);let o=new L2(q4,X4,e,t);o.layers=this.layers,this.add(o);let l=new L2(q4,X4,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,c,o]=t;for(let l of t)this.remove(l);if(e===L1)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Z4)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,c,o,l,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(u,h,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},dn=class extends L2{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},b3=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=l5.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function l5(){this._document.hidden===!1&&this.reset()}var tr="\\[\\]\\.:\\/",f5=new RegExp("["+tr+"]","g"),ir="[^"+tr+"]",h5="[^"+tr.replace("\\.","")+"]",u5=/((?:WC+[\/:])*)/.source.replace("WC",ir),d5=/(WCOD+)?/.source.replace("WCOD",h5),p5=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ir),m5=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ir),g5=new RegExp("^"+u5+d5+p5+m5+"$"),M5=["material","materials","bones","map"],Aa=class{constructor(e,t,i){let s=i||d2.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},d2=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(f5,"")}static parseTrackName(e){let t=g5.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);M5.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let r=0;r<a.length;r++){let c=a[r];if(c.name===t||c.uuid===t)return c;let o=i(c.children);if(o)return o}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[s];if(r===void 0){let l=t.nodeName;Oe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(o=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};d2.Composite=Aa;d2.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};d2.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};d2.prototype.GetterByBindingType=[d2.prototype._getValue_direct,d2.prototype._getValue_array,d2.prototype._getValue_arrayElement,d2.prototype._getValue_toArray];d2.prototype.SetterByBindingTypeAndVersioning=[[d2.prototype._setValue_direct,d2.prototype._setValue_direct_setNeedsUpdate,d2.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[d2.prototype._setValue_array,d2.prototype._setValue_array_setNeedsUpdate,d2.prototype._setValue_array_setMatrixWorldNeedsUpdate],[d2.prototype._setValue_arrayElement,d2.prototype._setValue_arrayElement_setNeedsUpdate,d2.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[d2.prototype._setValue_fromArray,d2.prototype._setValue_fromArray_setNeedsUpdate,d2.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Id=new Float32Array(1);var oo=new $e,z3=class{constructor(e,t,i=0,s=1/0){this.ray=new Bt(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new e0,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Oe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return oo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(oo),this}intersectObject(e,t=!0,i=[]){return Ea(e,this,i,t),i.sort(lo),i}intersectObjects(e,t=!0,i=[]){for(let s=0,a=e.length;s<a;s++)Ea(e[s],this,i,t);return i.sort(lo),i}};function lo(n,e){return n.distance-e.distance}function Ea(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let a=n.children;for(let r=0,c=a.length;r<c;r++)Ea(a[r],e,t,!0)}}var Na=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=s,this}};function nr(n,e,t,i){let s=v5(i);switch(t){case Ga:return n*e;case Sn:return n*e/s.components*s.byteLength;case yn:return n*e/s.components*s.byteLength;case Xt:return n*e*2/s.components*s.byteLength;case bn:return n*e*2/s.components*s.byteLength;case Va:return n*e*3/s.components*s.byteLength;case A1:return n*e*4/s.components*s.byteLength;case zn:return n*e*4/s.components*s.byteLength;case N3:case R3:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case P3:case I3:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cn:case Tn:return Math.max(n,16)*Math.max(e,8)/4;case Ln:case wn:return Math.max(n,8)*Math.max(e,8)/2;case An:case En:case Rn:case Pn:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nn:case D3:case In:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dn:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kn:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Fn:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Un:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Bn:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case On:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Hn:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Gn:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Vn:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Wn:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case qn:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Xn:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case $n:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Kn:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Yn:case Zn:case jn:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Jn:case Qn:return Math.ceil(n/4)*Math.ceil(e/4)*8;case k3:case es:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function v5(n){switch(n){case p1:case Ua:return{byteLength:1,components:1};case g0:case Ba:case B2:return{byteLength:2,components:1};case xn:case _n:return{byteLength:2,components:4};case k1:case vn:case _1:return{byteLength:4,components:1};case Oa:case Ha:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function x6(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function _5(n){let e=new WeakMap;function t(c,o){let l=c.array,f=c.usage,u=l.byteLength,h=n.createBuffer();n.bindBuffer(o,h),n.bufferData(o,l,f),c.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=n.HALF_FLOAT;else if(l instanceof Uint16Array)c.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:c.version,size:u}}function i(c,o,l){let f=o.array,u=o.updateRanges;if(n.bindBuffer(l,c),u.length===0)n.bufferSubData(l,0,f);else{u.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<u.length;d++){let p=u[h],v=u[d];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++h,u[h]=v)}u.length=h+1;for(let d=0,p=u.length;d<p;d++){let v=u[d];n.bufferSubData(l,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let o=e.get(c);o&&(n.deleteBuffer(o.buffer),e.delete(c))}function r(c,o){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let l=e.get(c);if(l===void 0)e.set(c,t(c,o));else if(l.version<c.version){if(l.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,c,o),l.version=c.version}}return{get:s,remove:a,update:r}}var S5=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y5=`#ifdef USE_ALPHAHASH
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
#endif`,b5=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z5=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L5=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C5=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w5=`#ifdef USE_AOMAP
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
#endif`,T5=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A5=`#ifdef USE_BATCHING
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
#endif`,E5=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N5=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,R5=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P5=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I5=`#ifdef USE_IRIDESCENCE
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
#endif`,D5=`#ifdef USE_BUMPMAP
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
#endif`,k5=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U5=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B5=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,H5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,G5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,V5=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,W5=`#define PI 3.141592653589793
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
} // validated`,q5=`vec3 transformedNormal = objectNormal;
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
#endif`,X5=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$5=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K5=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y5=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z5="gl_FragColor = linearToOutputTexel( gl_FragColor );",j5=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,J5=`#ifdef USE_ENVMAP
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
#endif`,Q5=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,e7=`#ifdef USE_ENVMAP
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
#endif`,t7=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,i7=`#ifdef USE_ENVMAP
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
#endif`,n7=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,s7=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a7=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r7=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c7=`#ifdef USE_GRADIENTMAP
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
}`,o7=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l7=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f7=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h7=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,u7=`#ifdef USE_ENVMAP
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
#endif`,d7=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,p7=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,m7=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,g7=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M7=`PhysicalMaterial material;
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
#endif`,v7=`uniform sampler2D dfgLUT;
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
}`,x7=`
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
#endif`,_7=`#if defined( RE_IndirectDiffuse )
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
#endif`,S7=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y7=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,b7=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z7=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L7=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C7=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w7=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T7=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A7=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E7=`#if defined( USE_POINTS_UV )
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
#endif`,N7=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R7=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P7=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,I7=`#if defined( USE_MORPHCOLORS )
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
#endif`,D7=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k7=`#ifdef USE_MORPHTARGETS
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
#endif`,F7=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U7=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B7=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O7=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H7=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,G7=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,V7=`#ifdef USE_NORMALMAP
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
#endif`,W7=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,q7=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,X7=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$7=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K7=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y7=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Z7=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j7=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,J7=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Q7=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ef=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,af=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rf=`float getShadowMask() {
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
}`,cf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,of=`#ifdef USE_SKINNING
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
#endif`,lf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ff=`#ifdef USE_SKINNING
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
#endif`,hf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,df=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mf=`#ifdef USE_TRANSMISSION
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
#endif`,gf=`#ifdef USE_TRANSMISSION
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
#endif`,Mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_f=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yf=`uniform sampler2D t2D;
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
}`,bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zf=`uniform float backgroundBlurriness;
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
}`,Lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wf=`#include <common>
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
}`,Tf=`#if DEPTH_PACKING == 3200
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
}`,Af=`#define DISTANCE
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
}`,Ef=`#define DISTANCE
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
}`,Nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pf=`uniform float scale;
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
}`,If=`uniform vec3 diffuse;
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
}`,Df=`#include <common>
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
}`,kf=`uniform vec3 diffuse;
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
}`,Ff=`#define LAMBERT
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
}`,Uf=`#define LAMBERT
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
}`,Bf=`#define MATCAP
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
}`,Of=`#define MATCAP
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
}`,Hf=`#define NORMAL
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
}`,Gf=`#define NORMAL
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
}`,Vf=`#define PHONG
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
}`,Wf=`#define PHONG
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
}`,qf=`#define STANDARD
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
}`,Xf=`#define STANDARD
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
}`,$f=`#define TOON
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
}`,Kf=`#define TOON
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
}`,Yf=`uniform float size;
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
}`,Zf=`uniform vec3 diffuse;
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
}`,jf=`#include <common>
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
}`,Jf=`uniform vec3 color;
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
}`,Qf=`uniform float rotation;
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
}`,e9=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:S5,alphahash_pars_fragment:y5,alphamap_fragment:b5,alphamap_pars_fragment:z5,alphatest_fragment:L5,alphatest_pars_fragment:C5,aomap_fragment:w5,aomap_pars_fragment:T5,batching_pars_vertex:A5,batching_vertex:E5,begin_vertex:N5,beginnormal_vertex:R5,bsdfs:P5,iridescence_fragment:I5,bumpmap_pars_fragment:D5,clipping_planes_fragment:k5,clipping_planes_pars_fragment:F5,clipping_planes_pars_vertex:U5,clipping_planes_vertex:B5,color_fragment:O5,color_pars_fragment:H5,color_pars_vertex:G5,color_vertex:V5,common:W5,defaultnormal_vertex:q5,displacementmap_pars_vertex:X5,displacementmap_vertex:$5,emissivemap_fragment:K5,emissivemap_pars_fragment:Y5,colorspace_fragment:Z5,colorspace_pars_fragment:j5,envmap_fragment:J5,envmap_common_pars_fragment:Q5,envmap_pars_fragment:e7,envmap_pars_vertex:t7,envmap_physical_pars_fragment:u7,envmap_vertex:i7,fog_vertex:n7,fog_pars_vertex:s7,fog_fragment:a7,fog_pars_fragment:r7,gradientmap_pars_fragment:c7,lightmap_pars_fragment:o7,lights_lambert_fragment:l7,lights_lambert_pars_fragment:f7,lights_pars_begin:h7,lights_toon_fragment:d7,lights_toon_pars_fragment:p7,lights_phong_fragment:m7,lights_phong_pars_fragment:g7,lights_physical_fragment:M7,lights_physical_pars_fragment:v7,lights_fragment_begin:x7,lights_fragment_maps:_7,lights_fragment_end:S7,lightprobes_pars_fragment:y7,logdepthbuf_fragment:b7,logdepthbuf_pars_fragment:z7,logdepthbuf_pars_vertex:L7,logdepthbuf_vertex:C7,map_fragment:w7,map_pars_fragment:T7,map_particle_fragment:A7,map_particle_pars_fragment:E7,metalnessmap_fragment:N7,metalnessmap_pars_fragment:R7,morphinstance_vertex:P7,morphcolor_vertex:I7,morphnormal_vertex:D7,morphtarget_pars_vertex:k7,morphtarget_vertex:F7,normal_fragment_begin:U7,normal_fragment_maps:B7,normal_pars_fragment:O7,normal_pars_vertex:H7,normal_vertex:G7,normalmap_pars_fragment:V7,clearcoat_normal_fragment_begin:W7,clearcoat_normal_fragment_maps:q7,clearcoat_pars_fragment:X7,iridescence_pars_fragment:$7,opaque_fragment:K7,packing:Y7,premultiplied_alpha_fragment:Z7,project_vertex:j7,dithering_fragment:J7,dithering_pars_fragment:Q7,roughnessmap_fragment:ef,roughnessmap_pars_fragment:tf,shadowmap_pars_fragment:nf,shadowmap_pars_vertex:sf,shadowmap_vertex:af,shadowmask_pars_fragment:rf,skinbase_vertex:cf,skinning_pars_vertex:of,skinning_vertex:lf,skinnormal_vertex:ff,specularmap_fragment:hf,specularmap_pars_fragment:uf,tonemapping_fragment:df,tonemapping_pars_fragment:pf,transmission_fragment:mf,transmission_pars_fragment:gf,uv_pars_fragment:Mf,uv_pars_vertex:vf,uv_vertex:xf,worldpos_vertex:_f,background_vert:Sf,background_frag:yf,backgroundCube_vert:bf,backgroundCube_frag:zf,cube_vert:Lf,cube_frag:Cf,depth_vert:wf,depth_frag:Tf,distance_vert:Af,distance_frag:Ef,equirect_vert:Nf,equirect_frag:Rf,linedashed_vert:Pf,linedashed_frag:If,meshbasic_vert:Df,meshbasic_frag:kf,meshlambert_vert:Ff,meshlambert_frag:Uf,meshmatcap_vert:Bf,meshmatcap_frag:Of,meshnormal_vert:Hf,meshnormal_frag:Gf,meshphong_vert:Vf,meshphong_frag:Wf,meshphysical_vert:qf,meshphysical_frag:Xf,meshtoon_vert:$f,meshtoon_frag:Kf,points_vert:Yf,points_frag:Zf,shadow_vert:jf,shadow_frag:Jf,sprite_vert:Qf,sprite_frag:e9},Se={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},$1={basic:{uniforms:c1([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:c1([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:c1([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:c1([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:c1([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Te(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:c1([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:c1([Se.points,Se.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:c1([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:c1([Se.common,Se.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:c1([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:c1([Se.sprite,Se.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:c1([Se.common,Se.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:c1([Se.lights,Se.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};$1.physical={uniforms:c1([$1.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var ns={r:0,b:0,g:0},t9=new $e,_6=new qe;_6.set(-1,0,0,0,1,0,0,0,1);function i9(n,e,t,i,s,a){let r=new Te(0),c=s===!0?0:1,o,l,f=null,u=0,h=null;function d(y){let T=y.isScene===!0?y.background:null;if(T&&T.isTexture){let x=y.backgroundBlurriness>0;T=e.get(T,x)}return T}function p(y){let T=!1,x=d(y);x===null?m(r,c):x&&x.isColor&&(m(x,1),T=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(y,T){let x=d(T);x&&x.isCubeTexture?(l===void 0&&(l=new f2(new Gt(1,1,1),new q2({name:"BackgroundCubeMaterial",uniforms:S4($1.backgroundCube.uniforms),vertexShader:$1.backgroundCube.vertexShader,fragmentShader:$1.backgroundCube.fragmentShader,side:j2,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,L,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(t9.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_6),l.material.toneMapped=Ze.getTransfer(x.colorSpace)!==r2,(f!==x||u!==x.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=x,u=x.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(o===void 0&&(o=new f2(new Vt(2,2),new q2({name:"BackgroundMaterial",uniforms:S4($1.background.uniforms),vertexShader:$1.background.vertexShader,fragmentShader:$1.background.fragmentShader,side:V1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=x,o.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,o.material.toneMapped=Ze.getTransfer(x.colorSpace)!==r2,x.matrixAutoUpdate===!0&&x.updateMatrix(),o.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||h!==n.toneMapping)&&(o.material.needsUpdate=!0,f=x,u=x.version,h=n.toneMapping),o.layers.enableAll(),y.unshift(o,o.geometry,o.material,0,0,null))}function m(y,T){y.getRGB(ns,er(n)),t.buffers.color.setClear(ns.r,ns.g,ns.b,T,a)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}return{getClearColor:function(){return r},setClearColor:function(y,T=1){r.set(y),c=T,m(r,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(r,c)},render:p,addToRenderList:v,dispose:g}}function n9(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),a=s,r=!1;function c(P,V,Y,N,$){let J=!1,q=u(P,N,Y,V);a!==q&&(a=q,l(a.object)),J=d(P,N,Y,$),J&&p(P,N,Y,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(J||r)&&(r=!1,x(P,V,Y,N),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function o(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function f(P){return n.deleteVertexArray(P)}function u(P,V,Y,N){let $=N.wireframe===!0,J=i[V.id];J===void 0&&(J={},i[V.id]=J);let q=P.isInstancedMesh===!0?P.id:0,le=J[q];le===void 0&&(le={},J[q]=le);let K=le[Y.id];K===void 0&&(K={},le[Y.id]=K);let ae=K[$];return ae===void 0&&(ae=h(o()),K[$]=ae),ae}function h(P){let V=[],Y=[],N=[];for(let $=0;$<t;$++)V[$]=0,Y[$]=0,N[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:Y,attributeDivisors:N,object:P,attributes:{},index:null}}function d(P,V,Y,N){let $=a.attributes,J=V.attributes,q=0,le=Y.getAttributes();for(let K in le)if(le[K].location>=0){let ce=$[K],ze=J[K];if(ze===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(ze=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(ze=P.instanceColor)),ce===void 0||ce.attribute!==ze||ze&&ce.data!==ze.data)return!0;q++}return a.attributesNum!==q||a.index!==N}function p(P,V,Y,N){let $={},J=V.attributes,q=0,le=Y.getAttributes();for(let K in le)if(le[K].location>=0){let ce=J[K];ce===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(ce=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(ce=P.instanceColor));let ze={};ze.attribute=ce,ce&&ce.data&&(ze.data=ce.data),$[K]=ze,q++}a.attributes=$,a.attributesNum=q,a.index=N}function v(){let P=a.newAttributes;for(let V=0,Y=P.length;V<Y;V++)P[V]=0}function m(P){g(P,0)}function g(P,V){let Y=a.newAttributes,N=a.enabledAttributes,$=a.attributeDivisors;Y[P]=1,N[P]===0&&(n.enableVertexAttribArray(P),N[P]=1),$[P]!==V&&(n.vertexAttribDivisor(P,V),$[P]=V)}function y(){let P=a.newAttributes,V=a.enabledAttributes;for(let Y=0,N=V.length;Y<N;Y++)V[Y]!==P[Y]&&(n.disableVertexAttribArray(Y),V[Y]=0)}function T(P,V,Y,N,$,J,q){q===!0?n.vertexAttribIPointer(P,V,Y,$,J):n.vertexAttribPointer(P,V,Y,N,$,J)}function x(P,V,Y,N){v();let $=N.attributes,J=Y.getAttributes(),q=V.defaultAttributeValues;for(let le in J){let K=J[le];if(K.location>=0){let ae=$[le];if(ae===void 0&&(le==="instanceMatrix"&&P.instanceMatrix&&(ae=P.instanceMatrix),le==="instanceColor"&&P.instanceColor&&(ae=P.instanceColor)),ae!==void 0){let ce=ae.normalized,ze=ae.itemSize,Fe=e.get(ae);if(Fe===void 0)continue;let ee=Fe.buffer,Me=Fe.type,ye=Fe.bytesPerElement,Ee=Me===n.INT||Me===n.UNSIGNED_INT||ae.gpuType===vn;if(ae.isInterleavedBufferAttribute){let xe=ae.data,Be=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,p2=ae.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Ie=0;Ie<K.locationSize;Ie++)g(K.location+Ie,xe.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ie=0;Ie<K.locationSize;Ie++)m(K.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Ie=0;Ie<K.locationSize;Ie++)T(K.location+Ie,ze/K.locationSize,Me,ce,Be*ye,(p2+ze/K.locationSize*Ie)*ye,Ee)}else{if(ae.isInstancedBufferAttribute){for(let xe=0;xe<K.locationSize;xe++)g(K.location+xe,ae.meshPerAttribute);P.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let xe=0;xe<K.locationSize;xe++)m(K.location+xe);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let xe=0;xe<K.locationSize;xe++)T(K.location+xe,ze/K.locationSize,Me,ce,ze*ye,ze/K.locationSize*xe*ye,Ee)}}else if(q!==void 0){let ce=q[le];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(K.location,ce);break;case 3:n.vertexAttrib3fv(K.location,ce);break;case 4:n.vertexAttrib4fv(K.location,ce);break;default:n.vertexAttrib1fv(K.location,ce)}}}}y()}function C(){F();for(let P in i){let V=i[P];for(let Y in V){let N=V[Y];for(let $ in N){let J=N[$];for(let q in J)f(J[q].object),delete J[q];delete N[$]}}delete i[P]}}function L(P){if(i[P.id]===void 0)return;let V=i[P.id];for(let Y in V){let N=V[Y];for(let $ in N){let J=N[$];for(let q in J)f(J[q].object),delete J[q];delete N[$]}}delete i[P.id]}function M(P){for(let V in i){let Y=i[V];for(let N in Y){let $=Y[N];if($[P.id]===void 0)continue;let J=$[P.id];for(let q in J)f(J[q].object),delete J[q];delete $[P.id]}}}function b(P){for(let V in i){let Y=i[V],N=P.isInstancedMesh===!0?P.id:0,$=Y[N];if($!==void 0){for(let J in $){let q=$[J];for(let le in q)f(q[le].object),delete q[le];delete $[J]}delete Y[N],Object.keys(Y).length===0&&delete i[V]}}}function F(){I(),r=!0,a!==s&&(a=s,l(a.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:F,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:L,releaseStatesOfObject:b,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function s9(n,e,t){let i;function s(o){i=o}function a(o,l){n.drawArrays(i,o,l),t.update(l,i,1)}function r(o,l,f){f!==0&&(n.drawArraysInstanced(i,o,l,f),t.update(l,i,f))}function c(o,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,l,0,f);let h=0;for(let d=0;d<f;d++)h+=l[d];t.update(h,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=c}function a9(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(M){return!(M!==A1&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(M){let b=M===B2&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==p1&&M!==_1&&!b&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=o(l);f!==l&&(Ne("WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),L=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:o,textureFormatReadable:r,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:x,maxSamples:C,samples:L}}function r9(n){let e=this,t=null,i=0,s=!1,a=!1,r=new x1,c=new qe,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||i!==0||s;return s=h,i=u.length,d},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,d){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||a&&!m)a?f(null):l();else{let y=a?0:i,T=y*4,x=g.clippingState||null;o.value=x,x=f(p,h,T,d);for(let C=0;C!==T;++C)x[C]=t[C];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,h,d,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=o.value,p!==!0||m===null){let g=d+v*4,y=h.matrixWorldInverse;c.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,x=d;T!==v;++T,x+=4)r.copy(u[T]).applyMatrix4(y,c),r.normal.toArray(m,x),m[x+3]=r.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}var H3=class extends A2{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new h3(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Gt(5,5,5),a=new q2({name:"CubemapFromEquirect",uniforms:S4(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:j2,blending:xt});a.uniforms.tEquirect.value=t;let r=new f2(s,a),c=t.minFilter;return t.minFilter===T1&&(t.minFilter=F2),new h0(1,10,this).update(e,r),t.minFilter=c,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}},Jo=256,c9=3,o9=20,S6=256,y6=16,l9=3,f9=new U,h9=new Te,x0=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new h0(1,10,null),this._boxMesh=new f2(new Gt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){let{size:r=256,position:c=f9}=a,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let u=o.autoClear,h=o.autoClearColor,d=o.autoClearDepth,p=o.autoClearStencil,v=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,v===null&&(e.background=o.getClearColor(h9));let m=new h0(i,s,f);return m.position.copy(c),m.update(o,e),o.autoClear=u,o.autoClearColor=h,o.autoClearDepth=d,o.autoClearStencil=p,e.background=v,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=t6(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=e6(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jo,ja(e))}_fromTexture(e,t){e.mapping===v4||e.mapping===p0?this._setSize(e.image.length===0?Jo:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Qo(e,!1,!1),i=Math.log2(e)-c9;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Qo(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===v4||e.mapping===p0?(this._cubemapMaterial===null&&(this._cubemapMaterial=t6()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=e6()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=u9(),this._integrationMaterial=d9());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/y6);for(let r=0;r<=i;r++){let c=n.lodToRoughness(r,i);if(r>i-l9)a.roughness.value=c,this._renderCube(e,r,this._integrationMaterial);else{let o=c>0?Math.log2(t)+.5*Math.log2(6/(S6*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=o,this._renderCube(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=p9());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(a,0,i)}};function Qo(n,e,t){return new H3(n,{minFilter:T1,generateMipmaps:e,type:B2,colorSpace:h1,depthBuffer:t})}function G3(n,e,t){return new q2({name:n,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:j2,blending:xt,depthTest:!1,depthWrite:!1})}function u9(){return G3("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${S6}u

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
	`)}function d9(){return G3("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:y6}},`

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
	`)}function p9(){return G3("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o9}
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
	`)}function e6(){return G3("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function t6(){return G3("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function m9(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?r(h):a(h)}function a(h){if(h&&h.isTexture){let d=h.mapping;if(d===mn||d===gn)if(e.has(h)){let p=e.get(h).texture;return c(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let v=new H3(p.height);return v.fromEquirectangularTexture(n,h),e.set(h,v),h.addEventListener("dispose",l),c(v.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===mn||d===gn,v=d===v4||d===p0;if(p||v){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new x0(n)),m=p?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let y=h.image;return p&&y&&y.height>0||v&&y&&o(y)?(i===null&&(i=new x0(n)),m=p?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",f),m.texture):null}}}return h}function c(h,d){return d===mn?h.mapping=v4:d===gn&&(h.mapping=p0),h}function o(h){let d=0,p=6;for(let v=0;v<p;v++)h[v]!==void 0&&d++;return d===p}function l(h){let d=h.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(h){let d=h.target;d.removeEventListener("dispose",f);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function g9(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&r4("WebGLRenderer: "+i+" extension not supported."),s}}}function M9(n,e,t,i){let s={},a=new WeakMap,r=new FinalizationRegistry(p=>delete s[p]);function c(p){o(p.target)}function o(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",c),delete s[p.id],r.unregister(p);let v=a.get(p);v&&(e.remove(v),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",c),s[v.id]=new WeakRef(v),r.register(v,v.id,v),t.memory.geometries++),v}function f(p){let v=p.attributes;for(let m in v)e.update(v[m],n.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.array.length:m.array.length/3-1,T=m.count>=65535?a3:s3,x=new T(Math.ceil(y/3)*6,1),C=x.array;if(v!==null){let M=v.array;g=v.version;for(let b=0,F=0;b<y;b+=3){let I=M[b+0],P=M[b+1],V=M[b+2];C[F++]=I,C[F++]=P,C[F++]=P,C[F++]=V,C[F++]=V,C[F++]=I}}else{g=m.version;for(let M=0,b=0;M<y;M+=3){let F=M+0,I=M+1,P=M+2;C[b++]=F,C[b++]=I,C[b++]=I,C[b++]=P,C[b++]=P,C[b++]=F}}x.version=g;let L=a.get(p);L&&e.remove(L),a.set(p,x)}function h(p){let v=a.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return a.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&o(v)}}return{get:l,update:f,getWireframeAttribute:h,dispose:d}}function v9(n,e,t){let i;function s(u){i=u}let a,r;function c(u){a=u.type,r=u.bytesPerElement}function o(u,h){n.drawElements(i,h,a,u*r),t.update(h,i,1)}function l(u,h,d){d!==0&&(n.drawElementsInstanced(i,h,a,u*r,d),t.update(h,i,d))}function f(u,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,a,u,0,d);let v=0;for(let m=0;m<d;m++)v+=h[m];t.update(v,i,1)}this.setMode=s,this.setIndex=c,this.render=o,this.renderInstances=l,this.renderMultiDraw=f}function x9(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,c){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=c*(a/3);break;case n.LINES:t.lines+=c*(a/2);break;case n.LINE_STRIP:t.lines+=c*(a-1);break;case n.LINE_LOOP:t.lines+=c*a;break;case n.POINTS:t.points+=c*a;break;default:Oe("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function _9(n,e,t){let i=new WeakMap,s=new l2;function a(r,c,o){let l=r.morphTargetInfluences,f=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,u=f!==void 0?f.length:0,h=i.get(c);if(h===void 0||h.count!==u){let F=function(){M.dispose(),i.delete(c),c.removeEventListener("dispose",F)};h!==void 0&&h.texture.dispose();let d=c.morphAttributes.position!==void 0,p=c.morphAttributes.normal!==void 0,v=c.morphAttributes.color!==void 0,m=c.morphAttributes.position||[],g=c.morphAttributes.normal||[],y=c.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),v===!0&&(T=3);let x=c.attributes.position.count*T,C=1;x>e.maxTextureSize&&(C=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let L=new Float32Array(x*C*4*u),M=new n3(L,x,C,u);M.type=_1,M.needsUpdate=!0;let b=T*4;for(let I=0;I<u;I++){let P=m[I],V=g[I],Y=y[I],N=x*C*4*I;for(let $=0;$<P.count;$++){let J=$*b;d===!0&&(s.fromBufferAttribute(P,$),L[N+J+0]=s.x,L[N+J+1]=s.y,L[N+J+2]=s.z,L[N+J+3]=0),p===!0&&(s.fromBufferAttribute(V,$),L[N+J+4]=s.x,L[N+J+5]=s.y,L[N+J+6]=s.z,L[N+J+7]=0),v===!0&&(s.fromBufferAttribute(Y,$),L[N+J+8]=s.x,L[N+J+9]=s.y,L[N+J+10]=s.z,L[N+J+11]=Y.itemSize===4?s.w:1)}}h={count:u,texture:M,size:new Le(x,C)},i.set(c,h),c.addEventListener("dispose",F)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let p=c.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",l)}o.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:a}}function S9(n,e,t,i,s){let a=new WeakMap;function r(l){let f=s.render.frame,u=l.geometry,h=e.get(l,u);if(a.get(h)!==f&&(e.update(h),a.set(h,f)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==f&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,f))),l.isSkinnedMesh){let d=l.skeleton;a.get(d)!==f&&(d.update(),a.set(d,f))}return h}function c(){a=new WeakMap}function o(l){let f=l.target;f.removeEventListener("dispose",o),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:r,dispose:c}}var y9={[L3]:"LINEAR_TONE_MAPPING",[C3]:"REINHARD_TONE_MAPPING",[w3]:"CINEON_TONE_MAPPING",[T3]:"ACES_FILMIC_TONE_MAPPING",[E3]:"AGX_TONE_MAPPING",[M4]:"NEUTRAL_TONE_MAPPING",[A3]:"CUSTOM_TONE_MAPPING"};function b9(n,e,t,i,s,a){let r=new A2(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,o=null,l=null,f=new E2;f.setAttribute("position",new S2([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new S2([0,2,0,0,2,0],2));let u=new c0({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new f2(f,u),d=new gt(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,y=null,T=[],x=!1;this.setSize=function(C,L){r.setSize(C,L),c!==null&&c.setSize(C,L),o!==null&&o.setSize(C,L);for(let M=0;M<T.length;M++){let b=T[M];b.setSize&&b.setSize(C,L)}},this.setEffects=function(C){T=C,x=T.length>0&&T[0].isRenderPass===!0;let L=r.width,M=r.height;T.length>0&&c===null&&(c=new A2(L,M,{type:B2,depthBuffer:!1,stencilBuffer:!1}),o=new A2(L,M,{type:B2,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&T.some(F=>F.needsDepthTexture===!0);b!==(r.depthTexture!==null)&&(b===!0&&l===null&&(l=new ht(L,M),a===!0&&(l.format=_t,l.type=_4)),r.dispose(),r.depthTexture=b?l:null,r.resolveDepthBuffer=b,r.storeMultisampledDepthBuffer=b);for(let F=0;F<T.length;F++){let I=T[F];I.setSize&&I.setSize(L,M),b&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(C,L){if(m||C.toneMapping===W1&&T.length===0)return!1;if(y=L,L!==null){let M=L.width,b=L.height;(r.width!==M||r.height!==b)&&this.setSize(M,b)}return x===!1&&C.setRenderTarget(r),g=C.toneMapping,C.toneMapping=W1,!0},this.hasRenderPass=function(){return x},this.end=function(C,L){C.toneMapping=g,m=!0;let M=r,b=c;for(let F=0;F<T.length;F++){let I=T[F];I.enabled!==!1&&(I.render(C,b,M,L),I.needsSwap!==!1&&(M=b,b=b===c?o:c))}if(p!==C.outputColorSpace||v!==C.toneMapping){p=C.outputColorSpace,v=C.toneMapping,u.defines={},Ze.getTransfer(p)===r2&&(u.defines.SRGB_TRANSFER="");let F=y9[v];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=M.texture,C.setRenderTarget(y),C.render(h,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),f.dispose(),u.dispose()}}var b6=new U2,z6=new ht(1,1),L6=new u3(1),C6=new n3,w6=new Qi,T6=new h3,i6=[],n6=[],s6=new Float32Array(16),a6=new Float32Array(9),r6=new Float32Array(4);function _0(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,a=i6[s];if(a===void 0&&(a=new Float32Array(s),i6[s]=a),e!==0){i.toArray(a,0);for(let r=1,c=0;r!==e;++r)c+=t,n[r].toArray(a,c)}return a}function O2(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function H2(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function rs(n,e){let t=n6[e];t===void 0&&(t=new Int32Array(e),n6[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function z9(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function L9(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(O2(t,e))return;n.uniform2fv(this.addr,e),H2(t,e)}}function C9(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(O2(t,e))return;n.uniform3fv(this.addr,e),H2(t,e)}}function w9(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(O2(t,e))return;n.uniform4fv(this.addr,e),H2(t,e)}}function T9(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(O2(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),H2(t,e)}else{if(O2(t,i))return;r6.set(i),n.uniformMatrix2fv(this.addr,!1,r6),H2(t,i)}}function A9(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(O2(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),H2(t,e)}else{if(O2(t,i))return;a6.set(i),n.uniformMatrix3fv(this.addr,!1,a6),H2(t,i)}}function E9(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(O2(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),H2(t,e)}else{if(O2(t,i))return;s6.set(i),n.uniformMatrix4fv(this.addr,!1,s6),H2(t,i)}}function N9(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function R9(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(O2(t,e))return;n.uniform2iv(this.addr,e),H2(t,e)}}function P9(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(O2(t,e))return;n.uniform3iv(this.addr,e),H2(t,e)}}function I9(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(O2(t,e))return;n.uniform4iv(this.addr,e),H2(t,e)}}function D9(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function k9(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(O2(t,e))return;n.uniform2uiv(this.addr,e),H2(t,e)}}function F9(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(O2(t,e))return;n.uniform3uiv(this.addr,e),H2(t,e)}}function U9(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(O2(t,e))return;n.uniform4uiv(this.addr,e),H2(t,e)}}function cs(n){return n.version===0&&(n.compareFunction=$a,n.needsUpdate=!0),n}function B9(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=cs(z6):a=b6,t.setTexture2D(e||a,s)}function O9(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||w6,s)}function H9(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=cs(L6):a=T6,t.setTextureCube(e||a,s)}function G9(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||C6,s)}function V9(n){switch(n){case 5126:return z9;case 35664:return L9;case 35665:return C9;case 35666:return w9;case 35674:return T9;case 35675:return A9;case 35676:return E9;case 5124:case 35670:return N9;case 35667:case 35671:return R9;case 35668:case 35672:return P9;case 35669:case 35673:return I9;case 5125:return D9;case 36294:return k9;case 36295:return F9;case 36296:return U9;case 35678:case 36198:case 36298:case 36306:case 35682:return B9;case 35679:case 36299:case 36307:return O9;case 35680:case 36300:case 36308:case 36293:return H9;case 36289:case 36303:case 36311:case 36292:return G9}}function W9(n,e){n.uniform1fv(this.addr,e)}function q9(n,e){let t=_0(e,this.size,2);n.uniform2fv(this.addr,t)}function X9(n,e){let t=_0(e,this.size,3);n.uniform3fv(this.addr,t)}function $9(n,e){let t=_0(e,this.size,4);n.uniform4fv(this.addr,t)}function K9(n,e){let t=_0(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Y9(n,e){let t=_0(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Z9(n,e){let t=_0(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function j9(n,e){n.uniform1iv(this.addr,e)}function J9(n,e){n.uniform2iv(this.addr,e)}function Q9(n,e){n.uniform3iv(this.addr,e)}function eh(n,e){n.uniform4iv(this.addr,e)}function th(n,e){n.uniform1uiv(this.addr,e)}function ih(n,e){n.uniform2uiv(this.addr,e)}function nh(n,e){n.uniform3uiv(this.addr,e)}function sh(n,e){n.uniform4uiv(this.addr,e)}function ah(n,e,t){let i=this.cache,s=e.length,a=rs(t,s);O2(i,a)||(n.uniform1iv(this.addr,a),H2(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=cs(z6):r=b6;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||r,a[c])}function rh(n,e,t){let i=this.cache,s=e.length,a=rs(t,s);O2(i,a)||(n.uniform1iv(this.addr,a),H2(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||w6,a[r])}function ch(n,e,t){let i=this.cache,s=e.length,a=rs(t,s);O2(i,a)||(n.uniform1iv(this.addr,a),H2(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=cs(L6):r=T6;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||r,a[c])}function oh(n,e,t){let i=this.cache,s=e.length,a=rs(t,s);O2(i,a)||(n.uniform1iv(this.addr,a),H2(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||C6,a[r])}function lh(n){switch(n){case 5126:return W9;case 35664:return q9;case 35665:return X9;case 35666:return $9;case 35674:return K9;case 35675:return Y9;case 35676:return Z9;case 5124:case 35670:return j9;case 35667:case 35671:return J9;case 35668:case 35672:return Q9;case 35669:case 35673:return eh;case 5125:return th;case 36294:return ih;case 36295:return nh;case 36296:return sh;case 35678:case 36198:case 36298:case 36306:case 35682:return ah;case 35679:case 36299:case 36307:return rh;case 35680:case 36300:case 36308:case 36293:return ch;case 36289:case 36303:case 36311:case 36292:return oh}}var rr=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=V9(t.type)}},cr=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lh(t.type)}},or=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let c=s[a];c.setValue(e,t[c.id],i)}}},sr=/(\w+)(\])?(\[|\.)?/g;function c6(n,e){n.seq.push(e),n.map[e.id]=e}function fh(n,e,t){let i=n.name,s=i.length;for(sr.lastIndex=0;;){let a=sr.exec(i),r=sr.lastIndex,c=a[1],o=a[2]==="]",l=a[3];if(o&&(c=c|0),l===void 0||l==="["&&r+2===s){c6(t,l===void 0?new rr(c,n,e):new cr(c,n,e));break}else{let u=t.map[c];u===void 0&&(u=new or(c),c6(t,u)),t=u}}}var v0=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let c=e.getActiveUniform(t,r),o=e.getUniformLocation(t,c.name);fh(c,o,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){let a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){let c=t[a],o=i[c.id];o.needsUpdate!==!1&&c.setValue(e,o.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function o6(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var hh=37297,uh=0;function dh(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let c=r+1;i.push(`${c===e?">":" "} ${c}: ${t[r]}`)}return i.join(`
`)}var l6=new qe;function ph(n){Ze._getMatrix(l6,Ze.workingColorSpace,n);let e=`mat3( ${l6.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case t3:return[e,"LinearTransferOETF"];case r2:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function f6(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let c=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+dh(n.getShaderSource(e),c)}else return a}function mh(n,e){let t=ph(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gh={[L3]:"Linear",[C3]:"Reinhard",[w3]:"Cineon",[T3]:"ACESFilmic",[E3]:"AgX",[M4]:"Neutral",[A3]:"Custom"};function Mh(n,e){let t=gh[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ss=new U;function vh(){Ze.getLuminanceCoefficients(ss);let n=ss.x.toFixed(4),e=ss.y.toFixed(4),t=ss.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xh(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(O3).join(`
`)}function _h(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Sh(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=n.getActiveAttrib(e,s),r=a.name,c=1;a.type===n.FLOAT_MAT2&&(c=2),a.type===n.FLOAT_MAT3&&(c=3),a.type===n.FLOAT_MAT4&&(c=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:c}}return t}function O3(n){return n!==""}function h6(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function u6(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yh=/^[ \t]*#include +<([\w\d./]+)>/gm;function lr(n){return n.replace(yh,bh)}function bh(n,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return lr(t)}var zh=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function d6(n){return n.replace(zh,Lh)}function Lh(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function p6(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ch={[m4]:"SHADOWMAP_TYPE_PCF",[u0]:"SHADOWMAP_TYPE_VSM"};function wh(n){return Ch[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Th={[p0]:"ENVMAP_MODE_REFRACTION"};function Ah(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Th[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Eh={[pn]:"ENVMAP_BLENDING_MULTIPLY",[Ro]:"ENVMAP_BLENDING_MIX",[Po]:"ENVMAP_BLENDING_ADD"};function Nh(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Eh[n.combine]||"ENVMAP_BLENDING_NONE"}function Rh(n,e,t,i){let s=n.getContext(),a=t.defines,r=t.vertexShader,c=t.fragmentShader,o=wh(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Ah(t),u=Nh(t),h=xh(t),d=_h(a),p=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(O3).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(O3).join(`
`),m.length>0&&(m+=`
`)):(v=[p6(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(O3).join(`
`),m=[p6(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==W1?"#define TONE_MAPPING":"",t.toneMapping!==W1?je.tonemapping_pars_fragment:"",t.toneMapping!==W1?Mh("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,mh("linearToOutputTexel",t.outputColorSpace),vh(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(O3).join(`
`)),r=lr(r),r=h6(r,t),r=u6(r,t),c=lr(c),c=h6(c,t),c=u6(c,t),r=d6(r),c=d6(c),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Ya?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ya?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+r,T=g+m+c,x=o6(s,s.VERTEX_SHADER,y),C=o6(s,s.FRAGMENT_SHADER,T);s.attachShader(p,x),s.attachShader(p,C),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function L(I){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",V=s.getShaderInfoLog(x)||"",Y=s.getShaderInfoLog(C)||"",N=P.trim(),$=V.trim(),J=Y.trim(),q=!0,le=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,x,C);else{let K=f6(s,x,"vertex"),ae=f6(s,C,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+K+`
`+ae)}else N!==""?Ne("WebGLProgram: Program Info Log:",N):($===""||J==="")&&(le=!1);le&&(I.diagnostics={runnable:q,programLog:N,vertexShader:{log:$,prefix:v},fragmentShader:{log:J,prefix:m}})}s.deleteShader(x),s.deleteShader(C),M=new v0(s,p),b=Sh(s,p)}let M;this.getUniforms=function(){return M===void 0&&L(this),M};let b;this.getAttributes=function(){return b===void 0&&L(this),b};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(p,hh)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uh++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=C,this}var Ph=0,fr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new hr(e),t.set(e,i)),i}},hr=class{constructor(e){this.id=Ph++,this.code=e,this.usedTimes=0}};function Ih(n){return n===Xt||n===D3||n===k3}function Dh(n,e,t,i,s,a){let r=new e0,c=new fr,o=new Set,l=[],f=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(M){return o.add(M),M===0?"uv":`uv${M}`}function p(M,b,F,I,P,V){let Y=I.fog,N=P.geometry,$=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,J=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,q=e.get(M.envMap||$,J),le=h[M.type],K=i.precision;M.precision!==null&&(K=i.getMaxPrecision(M.precision),K!==M.precision&&Ne("WebGLProgram.getParameters:",M.precision,"not supported, using",K,"instead."));let ae=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ce=ae!==void 0?ae.length:0,ze=0;N.morphAttributes.position!==void 0&&(ze=1),N.morphAttributes.normal!==void 0&&(ze=2),N.morphAttributes.color!==void 0&&(ze=3);let Fe,ee,Me,ye;if(le){let W=$1[le];Fe=W.vertexShader,ee=W.fragmentShader}else{Fe=M.vertexShader,ee=M.fragmentShader;let W=c.getVertexShaderStage(M),i2=c.getFragmentShaderStage(M);c.update(M,W,i2),Me=W.id,ye=i2.id}let Ee=n.getRenderTarget(),xe=n.state.buffers.depth.getReversed(),Be=P.isInstancedMesh===!0,p2=P.isBatchedMesh===!0,Ie=!!M.map,n2=!!M.matcap,a2=!!q,Re=a2&&q.isPMREMTexture===!0,x2=!!M.aoMap,_2=!!M.lightMap,H=!!M.bumpMap&&M.wireframe===!1,re=!!M.normalMap,De=!!M.displacementMap,Xe=!!M.emissiveMap,Ke=!!M.metalnessMap,c2=!!M.roughnessMap,N2=M.anisotropy>0,D=M.clearcoat>0,$2=M.diffuseRoughness>0,m2=M.dispersion>0,h2=M.retroreflectivity>0,_e=M.iridescence>0,C2=M.sheen>0,ke=M.transmission>0,Ge=N2&&!!M.anisotropyMap,w=D&&!!M.clearcoatMap,_=D&&!!M.clearcoatNormalMap,G=D&&!!M.clearcoatRoughnessMap,fe=$2&&!!M.diffuseRoughnessMap,se=_e&&!!M.iridescenceMap,de=_e&&!!M.iridescenceThicknessMap,ve=C2&&!!M.sheenColorMap,Q=C2&&!!M.sheenRoughnessMap,te=!!M.specularMap,me=!!M.specularColorMap,A=!!M.specularIntensityMap,ne=ke&&!!M.transmissionMap,j=ke&&!!M.thicknessMap,ge=!!M.gradientMap,he=!!M.alphaMap,pe=M.alphaTest>0,Ae=!!M.alphaHash,O=!!M.extensions,oe=W1;M.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(oe=n.toneMapping);let be=Re?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ve={shaderID:le,shaderType:M.type,shaderName:M.name,vertexShader:Fe,fragmentShader:ee,defines:M.defines,customVertexShaderID:Me,customFragmentShaderID:ye,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:K,batching:p2,batchingColor:p2&&P._colorsTexture!==null,instancing:Be,instancingColor:Be&&P.instanceColor!==null,instancingMorph:Be&&P.morphTexture!==null,outputColorSpace:Ee===null?n.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Ie,matcap:n2,envMap:a2,envMapMode:a2&&q.mapping,envMapPMREM:Re,envMapMaxLod:Re?be.length-1:null,envMapSize:Re?be[0].width:null,aoMap:x2,lightMap:_2,bumpMap:H,normalMap:re,displacementMap:De,emissiveMap:Xe,normalMapObjectSpace:re&&M.normalMapType===Fo,normalMapTangentSpace:re&&M.normalMapType===U3,packedNormalMap:re&&M.normalMapType===U3&&Ih(M.normalMap.format),metalnessMap:Ke,roughnessMap:c2,anisotropy:N2,anisotropyMap:Ge,clearcoat:D,clearcoatMap:w,clearcoatNormalMap:_,clearcoatRoughnessMap:G,diffuseRoughness:$2,diffuseRoughnessMap:fe,dispersion:m2,retroreflection:h2,iridescence:_e,iridescenceMap:se,iridescenceThicknessMap:de,sheen:C2,sheenColorMap:ve,sheenRoughnessMap:Q,specularMap:te,specularColorMap:me,specularIntensityMap:A,transmission:ke,transmissionMap:ne,thicknessMap:j,gradientMap:ge,opaque:M.transparent===!1&&M.blending===d0&&M.alphaToCoverage===!1,alphaMap:he,alphaTest:pe,alphaHash:Ae,combine:M.combine,mapUv:Ie&&d(M.map.channel),aoMapUv:x2&&d(M.aoMap.channel),lightMapUv:_2&&d(M.lightMap.channel),bumpMapUv:H&&d(M.bumpMap.channel),normalMapUv:re&&d(M.normalMap.channel),displacementMapUv:De&&d(M.displacementMap.channel),emissiveMapUv:Xe&&d(M.emissiveMap.channel),metalnessMapUv:Ke&&d(M.metalnessMap.channel),roughnessMapUv:c2&&d(M.roughnessMap.channel),anisotropyMapUv:Ge&&d(M.anisotropyMap.channel),clearcoatMapUv:w&&d(M.clearcoatMap.channel),clearcoatNormalMapUv:_&&d(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&d(M.diffuseRoughnessMap.channel),iridescenceMapUv:se&&d(M.iridescenceMap.channel),iridescenceThicknessMapUv:de&&d(M.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&d(M.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(M.sheenRoughnessMap.channel),specularMapUv:te&&d(M.specularMap.channel),specularColorMapUv:me&&d(M.specularColorMap.channel),specularIntensityMapUv:A&&d(M.specularIntensityMap.channel),transmissionMapUv:ne&&d(M.transmissionMap.channel),thicknessMapUv:j&&d(M.thicknessMap.channel),alphaMapUv:he&&d(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(re||N2),vertexNormals:!!N.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!N.attributes.uv&&(Ie||he),fog:!!Y,useFog:M.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||N.attributes.normal===void 0&&re===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:ze,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:V.filter(W=>W.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:Ie&&M.map.isVideoTexture===!0&&Ze.getTransfer(M.map.colorSpace)===r2,decodeVideoTextureEmissive:Xe&&M.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(M.emissiveMap.colorSpace)===r2,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===w1,flipSided:M.side===j2,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:O&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(O&&M.extensions.multiDraw===!0||p2)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ve.vertexUv1s=o.has(1),Ve.vertexUv2s=o.has(2),Ve.vertexUv3s=o.has(3),o.clear(),Ve}function v(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let F in M.defines)b.push(F),b.push(M.defines[F]);return M.isRawShaderMaterial===!1&&(m(b,M),g(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function m(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapPMREM),M.push(b.envMapMaxLod),M.push(b.envMapSize),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.diffuseRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.numSunLights),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numSunLightShadows),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.numLightProbeGrids),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function g(M,b){r.disableAll(),b.instancing&&r.enable(0),b.instancingColor&&r.enable(1),b.instancingMorph&&r.enable(2),b.matcap&&r.enable(3),b.envMap&&r.enable(4),b.normalMapObjectSpace&&r.enable(5),b.normalMapTangentSpace&&r.enable(6),b.clearcoat&&r.enable(7),b.iridescence&&r.enable(8),b.alphaTest&&r.enable(9),b.vertexColors&&r.enable(10),b.vertexAlphas&&r.enable(11),b.vertexUv1s&&r.enable(12),b.vertexUv2s&&r.enable(13),b.vertexUv3s&&r.enable(14),b.vertexTangents&&r.enable(15),b.anisotropy&&r.enable(16),b.alphaHash&&r.enable(17),b.batching&&r.enable(18),b.dispersion&&r.enable(19),b.retroreflection&&r.enable(24),b.diffuseRoughness&&r.enable(25),b.batchingColor&&r.enable(20),b.gradientMap&&r.enable(21),b.packedNormalMap&&r.enable(22),b.vertexNormals&&r.enable(23),M.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reversedDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),b.numLightProbeGrids>0&&r.enable(22),b.hasPositionAttribute&&r.enable(23),M.push(r.mask)}function y(M){let b=h[M.type],F;if(b){let I=$1[b];F=yt.clone(I.uniforms)}else F=M.uniforms;return F}function T(M,b){let F=f.get(b);return F!==void 0?++F.usedTimes:(F=new Rh(n,b,M,s),l.push(F),f.set(b,F)),F}function x(M){if(--M.usedTimes===0){let b=l.indexOf(M);l[b]=l[l.length-1],l.pop(),f.delete(M.cacheKey),M.destroy()}}function C(M){c.remove(M)}function L(){c.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:T,releaseProgram:x,releaseShaderCache:C,programs:l,dispose:L}}function kh(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let c=n.get(r);return c===void 0&&(c={},n.set(r,c)),c}function i(r){n.delete(r)}function s(r,c,o){n.get(r)[c]=o}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function Fh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function m6(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function g6(){let n=[],e=0,t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function c(h,d,p,v,m,g){let y=n[e];return y===void 0?(y={id:h.id,object:h,geometry:d,material:p,materialVariant:r(h),groupOrder:v,renderOrder:h.renderOrder,z:m,group:g},n[e]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=p,y.materialVariant=r(h),y.groupOrder=v,y.renderOrder=h.renderOrder,y.z=m,y.group=g),e++,y}function o(h,d,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);let T=c(h,d,p,v,m,g);p.transmission>0?i.push(T):p.transparent===!0?s.push(T):t.push(T)}function l(h,d,p,v,m,g){let y=c(h,d,p,v,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function f(h,d){t.length>1&&t.sort(h||Fh),i.length>1&&i.sort(d||m6),s.length>1&&s.sort(d||m6)}function u(){for(let h=e,d=n.length;h<d;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:o,unshift:l,finish:u,sort:f}}function Uh(){let n=new WeakMap;function e(i,s){let a=n.get(i),r;return a===void 0?(r=new g6,n.set(i,[r])):s>=a.length?(r=new g6,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Bh(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Te};break;case"SpotLight":t={position:new U,direction:new U,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new U,halfWidth:new U,halfHeight:new U};break}return n[e.id]=t,t}}}function Oh(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Hh=0;function Gh(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Vh(n){let e=new Bh,t=Oh(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new U);let s=new U,a=new $e,r=new $e;function c(l){let f=0,u=0,h=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let d=0,p=0,v=0,m=0,g=0,y=0,T=0,x=0,C=0,L=0,M=0,b=0,F=0,I=0;l.sort(Gh);for(let V=0,Y=l.length;V<Y;V++){let N=l[V],$=N.color,J=N.intensity,q=N.distance,le=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Xt?le=N.shadow.map.texture:le=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)f+=$.r*J,u+=$.g*J,h+=$.b*J;else if(N.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(N.sh.coefficients[K],J);I++}else if(N.isSunLight){let K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ae=N.shadow,ce=t.get(N);ce.shadowIntensity=ae.intensity,ce.shadowBias=ae.bias,ce.shadowNormalBias=ae.normalBias,ce.shadowRadius=ae.radius,ce.shadowMapSize.copy(ae.mapSize).multiply(ae.getFrameExtents()),i.sunShadow[p]=ce,i.sunShadowMap[p]=le;let ze=ae.getViewportCount();for(let Fe=0;Fe<ze;Fe++)i.sunShadowMatrix[v+Fe]=ae.getMatrix(Fe),i.sunShadowCascade[v+Fe]=ae._cascadeData[Fe];v+=ze,p++}i.sun[d]=K,d++}else if(N.isDirectionalLight){let K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ae=N.shadow,ce=t.get(N);ce.shadowIntensity=ae.intensity,ce.shadowBias=ae.bias,ce.shadowNormalBias=ae.normalBias,ce.shadowRadius=ae.radius,ce.shadowMapSize=ae.mapSize,i.directionalShadow[m]=ce,i.directionalShadowMap[m]=le,i.directionalShadowMatrix[m]=N.shadow.matrix,C++}i.directional[m]=K,m++}else if(N.isSpotLight){let K=e.get(N);K.position.setFromMatrixPosition(N.matrixWorld),K.color.copy($).multiplyScalar(J),K.distance=q,K.coneCos=Math.cos(N.angle),K.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),K.decay=N.decay,i.spot[y]=K;let ae=N.shadow;if(N.map&&(i.spotLightMap[b]=N.map,b++,ae.updateMatrices(N),N.castShadow&&F++),i.spotLightMatrix[y]=ae.matrix,N.castShadow){let ce=t.get(N);ce.shadowIntensity=ae.intensity,ce.shadowBias=ae.bias,ce.shadowNormalBias=ae.normalBias,ce.shadowRadius=ae.radius,ce.shadowMapSize=ae.mapSize,i.spotShadow[y]=ce,i.spotShadowMap[y]=le,M++}y++}else if(N.isRectAreaLight){let K=e.get(N);K.color.copy($).multiplyScalar(J),K.halfWidth.set(N.width*.5,0,0),K.halfHeight.set(0,N.height*.5,0),i.rectArea[T]=K,T++}else if(N.isPointLight){let K=e.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),K.distance=N.distance,K.decay=N.decay,N.castShadow){let ae=N.shadow,ce=t.get(N);ce.shadowIntensity=ae.intensity,ce.shadowBias=ae.bias,ce.shadowNormalBias=ae.normalBias,ce.shadowRadius=ae.radius,ce.shadowMapSize=ae.mapSize,ce.shadowCameraNear=ae.camera.near,ce.shadowCameraFar=ae.camera.far,i.pointShadow[g]=ce,i.pointShadowMap[g]=le,i.pointShadowMatrix[g]=N.shadow.matrix,L++}i.point[g]=K,g++}else if(N.isHemisphereLight){let K=e.get(N);K.skyColor.copy(N.color).multiplyScalar(J),K.groundColor.copy(N.groundColor).multiplyScalar(J),i.hemi[x]=K,x++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=h;let P=i.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==y||P.rectAreaLength!==T||P.hemiLength!==x||P.numSunShadows!==p||P.numDirectionalShadows!==C||P.numPointShadows!==L||P.numSpotShadows!==M||P.numSpotMaps!==b||P.numLightProbes!==I)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=T,i.point.length=g,i.hemi.length=x,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=L,i.pointShadowMap.length=L,i.pointShadowMatrix.length=L,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+b-F,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=I,P.sunLength=d,P.directionalLength=m,P.pointLength=g,P.spotLength=y,P.rectAreaLength=T,P.hemiLength=x,P.numSunShadows=p,P.numDirectionalShadows=C,P.numPointShadows=L,P.numSpotShadows=M,P.numSpotMaps=b,P.numLightProbes=I,i.version=Hh++)}function o(l,f){let u=0,h=0,d=0,p=0,v=0,m=0,g=f.matrixWorldInverse;for(let y=0,T=l.length;y<T;y++){let x=l[y];if(x.isSunLight){let C=i.sun[u];C.direction.setFromMatrixPosition(x.matrixWorld),C.direction.transformDirection(g),u++}else if(x.isDirectionalLight){let C=i.directional[h];C.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),h++}else if(x.isSpotLight){let C=i.spot[p];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),p++}else if(x.isRectAreaLight){let C=i.rectArea[v];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(g),r.identity(),a.copy(x.matrixWorld),a.premultiply(g),r.extractRotation(a),C.halfWidth.set(x.width*.5,0,0),C.halfHeight.set(0,x.height*.5,0),C.halfWidth.applyMatrix4(r),C.halfHeight.applyMatrix4(r),v++}else if(x.isPointLight){let C=i.point[d];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){let C=i.hemi[m];C.direction.setFromMatrixPosition(x.matrixWorld),C.direction.transformDirection(g),m++}}}return{setup:c,setupView:o,state:i}}function M6(n){let e=new Vh(n),t=[],i=[],s=[];function a(u){f.camera=u,t.length=0,i.length=0,s.length=0}function r(u){u.isLightProbeGrid?s.push(u):t.push(u)}function c(u){i.push(u)}function o(){e.setup(t),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function l(u){e.setupView(t,u)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:f,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:c}}function Wh(n){let e=new WeakMap;function t(s,a=0){let r=e.get(s),c;return r===void 0?(c=new M6(n),e.set(s,[c])):a>=r.length?(c=new M6(n),r.push(c)):c=r[a],c}function i(){e=new WeakMap}return{get:t,dispose:i}}var qh=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xh=`uniform sampler2D shadow_pass;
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
}`,$h=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Kh=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],v6=new $e,B3=new U,ar=new U;function Yh(n,e,t){let i=new Ot,s=new Le,a=new Le,r=new l2,c=new sn,o=new an,l={},f=t.maxTextureSize,u={[V1]:j2,[j2]:V1,[w1]:w1},h=new q2({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:qh,fragmentShader:Xh}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new E2;p.setAttribute("position",new w2(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new f2(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=m4;let g=this.type;this.render=function(L,M,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;this.type===uo&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=m4);let F=n.getRenderTarget(),I=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),V=n.state;V.setBlending(xt),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let Y=g!==this.type;Y&&M.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach($=>$.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,$=L.length;N<$;N++){let J=L[N],q=J.shadow;if(q===void 0){Ne("WebGLShadowMap:",J,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let le=q.getFrameExtents();s.multiply(le),a.copy(q.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/le.x),s.x=a.x*le.x,q.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/le.y),s.y=a.y*le.y,q.mapSize.y=a.y));let K=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=K,q.map===null||Y===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===u0){if(J.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new A2(s.x,s.y,{format:Xt,type:B2,minFilter:F2,magFilter:F2,generateMipmaps:!1}),q.map.texture.name=J.name+".shadowMap",q.map.depthTexture=new ht(s.x,s.y,_1),q.map.depthTexture.name=J.name+".shadowMapDepth",q.map.depthTexture.format=lt,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=T2,q.map.depthTexture.magFilter=T2}else J.isPointLight?(q.map=new H3(s.x),q.map.depthTexture=new u3(s.x,k1)):(q.map=new A2(s.x,s.y),q.map.depthTexture=new ht(s.x,s.y,k1)),q.map.depthTexture.name=J.name+".shadowMap",q.map.depthTexture.format=lt,this.type===m4?(q.map.depthTexture.compareFunction=K?Xa:qa,q.map.depthTexture.minFilter=F2,q.map.depthTexture.magFilter=F2):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=T2,q.map.depthTexture.magFilter=T2);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let ae=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();J.isPointLight!==!0&&q.updateMatrices(J,b);let ce=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:b.layers;for(let ze=0;ze<ae;ze++){let Fe=q.getCamera(ze);if(J.isPointLight){let ee=q.camera,Me=q.matrix,ye=J.distance||ee.far;ye!==ee.far&&(ee.far=ye,ee.updateProjectionMatrix()),B3.setFromMatrixPosition(J.matrixWorld),ee.position.copy(B3),ar.copy(ee.position),ar.add($h[ze]),ee.up.copy(Kh[ze]),ee.lookAt(ar),ee.updateMatrixWorld(),Me.makeTranslation(-B3.x,-B3.y,-B3.z),v6.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),q._frustum.setFromProjectionMatrix(v6,ee.coordinateSystem,ee.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,ze),n.clear();else{ze===0&&(n.setRenderTarget(q.map),n.clear());let ee=q.getViewport(ze);r.set(a.x*ee.x,a.y*ee.y,a.x*ee.z,a.y*ee.w),V.viewport(r)}i=q.getFrustum(ze),x(M,b,Fe,J,ce,this.type)}q.isPointLightShadow!==!0&&this.type===u0&&y(q,b),q.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(F,I,P)};function y(L,M){let b=e.update(v);h.defines.VSM_SAMPLES!==L.blurSamples&&(h.defines.VSM_SAMPLES=L.blurSamples,d.defines.VSM_SAMPLES=L.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),L.mapPass===null?L.mapPass=new A2(s.x,s.y,{format:Xt,type:B2}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),h.uniforms.shadow_pass.value=L.map.depthTexture,h.uniforms.resolution.value.set(L.map.width,L.map.height),h.uniforms.radius.value=L.radius,n.setRenderTarget(L.mapPass),n.clear(),n.renderBufferDirect(M,null,b,h,v,null),d.uniforms.shadow_pass.value=L.mapPass.texture,d.uniforms.resolution.value.set(L.map.width,L.map.height),d.uniforms.radius.value=L.radius,n.setRenderTarget(L.map),n.clear(),n.renderBufferDirect(M,null,b,d,v,null)}function T(L,M,b,F){let I=null,P=b.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(P!==void 0)I=P;else if(I=b.isPointLight===!0?o:c,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let V=I.uuid,Y=M.uuid,N=l[V];N===void 0&&(N={},l[V]=N);let $=N[Y];$===void 0&&($=I.clone(),N[Y]=$,M.addEventListener("dispose",C)),I=$}if(I.visible=M.visible,I.wireframe=M.wireframe,F===u0?I.side=M.shadowSide!==null?M.shadowSide:M.side:I.side=M.shadowSide!==null?M.shadowSide:u[M.side],I.alphaMap=M.alphaMap,I.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,I.map=M.map,I.clipShadows=M.clipShadows,I.clippingPlanes=M.clippingPlanes,I.clipIntersection=M.clipIntersection,I.displacementMap=M.displacementMap,I.displacementScale=M.displacementScale,I.displacementBias=M.displacementBias,I.wireframeLinewidth=M.wireframeLinewidth,I.linewidth=M.linewidth,b.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let V=n.properties.get(I);V.light=b}return I}function x(L,M,b,F,I,P){if(L.visible===!1)return;if(L.layers.test(I)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&P===u0)&&(!L.frustumCulled||L.intersectsFrustum(i))){L.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,L.matrixWorld);let N=e.update(L),$=L.material;if(Array.isArray($)){let J=N.groups;for(let q=0,le=J.length;q<le;q++){let K=J[q],ae=$[K.materialIndex];if(ae&&ae.visible){let ce=T(L,ae,F,P);L.onBeforeShadow(n,L,M,b,N,ce,K),n.renderBufferDirect(b,null,N,ce,L,K),L.onAfterShadow(n,L,M,b,N,ce,K)}}}else if($.visible){let J=T(L,$,F,P);L.onBeforeShadow(n,L,M,b,N,J,null),n.renderBufferDirect(b,null,N,J,L,null),L.onAfterShadow(n,L,M,b,N,J,null)}}let Y=L.children;for(let N=0,$=Y.length;N<$;N++)x(Y[N],M,b,F,I,P)}function C(L){L.target.removeEventListener("dispose",C);for(let b in l){let F=l[b],I=L.target.uuid;I in F&&(F[I].dispose(),delete F[I])}}}function Zh(n,e){function t(){let A=!1,ne=new l2,j=null,ge=new l2(0,0,0,0);return{setMask:function(he){j!==he&&!A&&(n.colorMask(he,he,he,he),j=he)},setLocked:function(he){A=he},setClear:function(he,pe,Ae,O,oe){oe===!0&&(he*=O,pe*=O,Ae*=O),ne.set(he,pe,Ae,O),ge.equals(ne)===!1&&(n.clearColor(he,pe,Ae,O),ge.copy(ne))},reset:function(){A=!1,j=null,ge.set(-1,0,0,0)}}}function i(){let A=!1,ne=!1,j=null,ge=null,he=null;return{setReversed:function(pe){if(ne!==pe){let Ae=e.get("EXT_clip_control");pe?Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT):Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT),ne=pe;let O=he;he=null,this.setClear(O)}},getReversed:function(){return ne},setTest:function(pe){pe?xe(n.DEPTH_TEST):Be(n.DEPTH_TEST)},setMask:function(pe){j!==pe&&!A&&(n.depthMask(pe),j=pe)},setFunc:function(pe){if(ne&&(pe=$o[pe]),ge!==pe){switch(pe){case Wi:n.depthFunc(n.NEVER);break;case qi:n.depthFunc(n.ALWAYS);break;case Xi:n.depthFunc(n.LESS);break;case K4:n.depthFunc(n.LEQUAL);break;case $i:n.depthFunc(n.EQUAL);break;case Ki:n.depthFunc(n.GEQUAL);break;case Yi:n.depthFunc(n.GREATER);break;case Zi:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=pe}},setLocked:function(pe){A=pe},setClear:function(pe){he!==pe&&(he=pe,ne&&(pe=1-pe),n.clearDepth(pe))},reset:function(){A=!1,j=null,ge=null,he=null,ne=!1}}}function s(){let A=!1,ne=null,j=null,ge=null,he=null,pe=null,Ae=null,O=null,oe=null;return{setTest:function(be){A||(be?xe(n.STENCIL_TEST):Be(n.STENCIL_TEST))},setMask:function(be){ne!==be&&!A&&(n.stencilMask(be),ne=be)},setFunc:function(be,Ve,W){(j!==be||ge!==Ve||he!==W)&&(n.stencilFunc(be,Ve,W),j=be,ge=Ve,he=W)},setOp:function(be,Ve,W){(pe!==be||Ae!==Ve||O!==W)&&(n.stencilOp(be,Ve,W),pe=be,Ae=Ve,O=W)},setLocked:function(be){A=be},setClear:function(be){oe!==be&&(n.clearStencil(be),oe=be)},reset:function(){A=!1,ne=null,j=null,ge=null,he=null,pe=null,Ae=null,O=null,oe=null}}}let a=new t,r=new i,c=new s,o={},l=new WeakMap,f={},u={},h={},d=new WeakMap,p=[],v=null,m=!1,g=null,y=null,T=null,x=null,C=null,L=null,M=null,b=new Te(0,0,0),F=0,I=!1,P=null,V=null,Y=null,N=null,$=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,le=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(K)[1]),q=le>=1):K.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),q=le>=2);let ae=null,ce={},ze=n.getParameter(n.SCISSOR_BOX),Fe=n.getParameter(n.VIEWPORT),ee=new l2().fromArray(ze),Me=new l2().fromArray(Fe);function ye(A,ne,j,ge){let he=new Uint8Array(4),pe=n.createTexture();n.bindTexture(A,pe),n.texParameteri(A,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(A,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ae=0;Ae<j;Ae++)A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,ge,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(ne+Ae,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return pe}let Ee={};Ee[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),c.setClear(0),xe(n.DEPTH_TEST),r.setFunc(K4),H(!1),re(Ra),xe(n.CULL_FACE),x2(xt);function xe(A){f[A]!==!0&&(n.enable(A),f[A]=!0)}function Be(A){f[A]!==!1&&(n.disable(A),f[A]=!1)}function p2(A,ne){return h[A]!==ne?(n.bindFramebuffer(A,ne),h[A]=ne,A===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ne),A===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function Ie(A,ne){let j=p,ge=!1;if(A){j=d.get(ne),j===void 0&&(j=[],d.set(ne,j));let he=A.textures;if(j.length!==he.length||j[0]!==n.COLOR_ATTACHMENT0){for(let pe=0,Ae=he.length;pe<Ae;pe++)j[pe]=n.COLOR_ATTACHMENT0+pe;j.length=he.length,ge=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,ge=!0);ge&&n.drawBuffers(j)}function n2(A){return v!==A?(n.useProgram(A),v=A,!0):!1}let a2={[g4]:n.FUNC_ADD,[mo]:n.FUNC_SUBTRACT,[go]:n.FUNC_REVERSE_SUBTRACT};a2[Mo]=n.MIN,a2[vo]=n.MAX;let Re={[xo]:n.ZERO,[_o]:n.ONE,[So]:n.SRC_COLOR,[Da]:n.SRC_ALPHA,[wo]:n.SRC_ALPHA_SATURATE,[Lo]:n.DST_COLOR,[bo]:n.DST_ALPHA,[yo]:n.ONE_MINUS_SRC_COLOR,[ka]:n.ONE_MINUS_SRC_ALPHA,[Co]:n.ONE_MINUS_DST_COLOR,[zo]:n.ONE_MINUS_DST_ALPHA,[To]:n.CONSTANT_COLOR,[Ao]:n.ONE_MINUS_CONSTANT_COLOR,[Eo]:n.CONSTANT_ALPHA,[No]:n.ONE_MINUS_CONSTANT_ALPHA};function x2(A,ne,j,ge,he,pe,Ae,O,oe,be){if(A===xt){m===!0&&(Be(n.BLEND),m=!1);return}if(m===!1&&(xe(n.BLEND),m=!0),A!==po){if(A!==g||be!==I){if((y!==g4||C!==g4)&&(n.blendEquation(n.FUNC_ADD),y=g4,C=g4),be)switch(A){case d0:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qt:n.blendFunc(n.ONE,n.ONE);break;case Pa:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ia:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Oe("WebGLState: Invalid blending: ",A);break}else switch(A){case d0:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qt:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Pa:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ia:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",A);break}T=null,x=null,L=null,M=null,b.set(0,0,0),F=0,g=A,I=be}return}he=he||ne,pe=pe||j,Ae=Ae||ge,(ne!==y||he!==C)&&(n.blendEquationSeparate(a2[ne],a2[he]),y=ne,C=he),(j!==T||ge!==x||pe!==L||Ae!==M)&&(n.blendFuncSeparate(Re[j],Re[ge],Re[pe],Re[Ae]),T=j,x=ge,L=pe,M=Ae),(O.equals(b)===!1||oe!==F)&&(n.blendColor(O.r,O.g,O.b,oe),b.copy(O),F=oe),g=A,I=!1}function _2(A,ne){A.side===w1?Be(n.CULL_FACE):xe(n.CULL_FACE);let j=A.side===j2;ne&&(j=!j),H(j),A.blending===d0&&A.transparent===!1?x2(xt):x2(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),r.setFunc(A.depthFunc),r.setTest(A.depthTest),r.setMask(A.depthWrite),a.setMask(A.colorWrite);let ge=A.stencilWrite;c.setTest(ge),ge&&(c.setMask(A.stencilWriteMask),c.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),c.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),Xe(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?xe(n.SAMPLE_ALPHA_TO_COVERAGE):Be(n.SAMPLE_ALPHA_TO_COVERAGE)}function H(A){P!==A&&(A?n.frontFace(n.CW):n.frontFace(n.CCW),P=A)}function re(A){A!==fo?(xe(n.CULL_FACE),A!==V&&(A===Ra?n.cullFace(n.BACK):A===ho?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Be(n.CULL_FACE),V=A}function De(A){A!==Y&&(q&&n.lineWidth(A),Y=A)}function Xe(A,ne,j){A?(xe(n.POLYGON_OFFSET_FILL),(N!==ne||$!==j)&&(N=ne,$=j,r.getReversed()&&(ne=-ne,j=-j),n.polygonOffset(ne,j))):Be(n.POLYGON_OFFSET_FILL)}function Ke(A){A?xe(n.SCISSOR_TEST):Be(n.SCISSOR_TEST)}function c2(A){A===void 0&&(A=n.TEXTURE0+J-1),ae!==A&&(n.activeTexture(A),ae=A)}function N2(A,ne,j){j===void 0&&(ae===null?j=n.TEXTURE0+J-1:j=ae);let ge=ce[j];ge===void 0&&(ge={type:void 0,texture:void 0},ce[j]=ge),(ge.type!==A||ge.texture!==ne)&&(ae!==j&&(n.activeTexture(j),ae=j),n.bindTexture(A,ne||Ee[A]),ge.type=A,ge.texture=ne)}function D(){let A=ce[ae];A!==void 0&&A.type!==void 0&&(n.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function $2(){try{n.compressedTexImage2D(...arguments)}catch(A){Oe("WebGLState:",A)}}function m2(){try{n.compressedTexImage3D(...arguments)}catch(A){Oe("WebGLState:",A)}}function h2(){try{n.texSubImage2D(...arguments)}catch(A){Oe("WebGLState:",A)}}function _e(){try{n.texSubImage3D(...arguments)}catch(A){Oe("WebGLState:",A)}}function C2(){try{n.compressedTexSubImage2D(...arguments)}catch(A){Oe("WebGLState:",A)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(A){Oe("WebGLState:",A)}}function Ge(){try{n.texStorage2D(...arguments)}catch(A){Oe("WebGLState:",A)}}function w(){try{n.texStorage3D(...arguments)}catch(A){Oe("WebGLState:",A)}}function _(){try{n.texImage2D(...arguments)}catch(A){Oe("WebGLState:",A)}}function G(){try{n.texImage3D(...arguments)}catch(A){Oe("WebGLState:",A)}}function fe(A){return u[A]!==void 0?u[A]:n.getParameter(A)}function se(A,ne){u[A]!==ne&&(n.pixelStorei(A,ne),u[A]=ne)}function de(A){ee.equals(A)===!1&&(n.scissor(A.x,A.y,A.z,A.w),ee.copy(A))}function ve(A){Me.equals(A)===!1&&(n.viewport(A.x,A.y,A.z,A.w),Me.copy(A))}function Q(A,ne){let j=l.get(ne);j===void 0&&(j=new WeakMap,l.set(ne,j));let ge=j.get(A);ge===void 0&&(ge=n.getUniformBlockIndex(ne,A.name),n.uniformBlockBinding(ne,ge,ge),j.set(A,ge))}function te(A,ne,j){let he=l.get(ne).get(A);o[he]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,he,j),o[he]=j)}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},u={},ae=null,ce={},h={},o={},d=new WeakMap,p=[],v=null,m=!1,g=null,y=null,T=null,x=null,C=null,L=null,M=null,b=new Te(0,0,0),F=0,I=!1,P=null,V=null,Y=null,N=null,$=null,ee.set(0,0,n.canvas.width,n.canvas.height),Me.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),c.reset()}return{buffers:{color:a,depth:r,stencil:c},enable:xe,disable:Be,bindFramebuffer:p2,drawBuffers:Ie,useProgram:n2,setBlending:x2,setMaterial:_2,setFlipSided:H,setCullFace:re,setLineWidth:De,setPolygonOffset:Xe,setScissorTest:Ke,activeTexture:c2,bindTexture:N2,unbindTexture:D,compressedTexImage2D:$2,compressedTexImage3D:m2,texImage2D:_,texImage3D:G,pixelStorei:se,getParameter:fe,updateUBOMapping:Q,uniformBlockBinding:te,texStorage2D:Ge,texStorage3D:w,texSubImage2D:h2,texSubImage3D:_e,compressedTexSubImage2D:C2,compressedTexSubImage3D:ke,scissor:de,viewport:ve,reset:me}}function jh(n,e,t,i,s,a,r){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,f=new WeakMap,u=new Set,h,d=new WeakMap,p=new Set,v=new FinalizationRegistry(w=>p.delete(w)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,_){return m?new OffscreenCanvas(w,_):j4("canvas")}function y(w,_,G){let fe=1,se=Ge(w);if((se.width>G||se.height>G)&&(fe=G/Math.max(se.width,se.height)),fe<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let de=Math.floor(fe*se.width),ve=Math.floor(fe*se.height);h===void 0&&(h=g(de,ve));let Q=_?g(de,ve):h;return Q.width=de,Q.height=ve,Q.getContext("2d").drawImage(w,0,0,de,ve),Ne("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+de+"x"+ve+")."),Q}else return"data"in w&&Ne("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),w;return w}function T(w){return w.generateMipmaps}function x(w){n.generateMipmap(w)}function C(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function L(w,_,G,fe,se,de=!1){if(w!==null){if(n[w]!==void 0)return n[w];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ve;fe&&(ve=e.get("EXT_texture_norm16"),ve||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=_;if(_===n.RED&&(G===n.FLOAT&&(Q=n.R32F),G===n.HALF_FLOAT&&(Q=n.R16F),G===n.UNSIGNED_BYTE&&(Q=n.R8),G===n.UNSIGNED_SHORT&&ve&&(Q=ve.R16_EXT),G===n.SHORT&&ve&&(Q=ve.R16_SNORM_EXT)),_===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.R8UI),G===n.UNSIGNED_SHORT&&(Q=n.R16UI),G===n.UNSIGNED_INT&&(Q=n.R32UI),G===n.BYTE&&(Q=n.R8I),G===n.SHORT&&(Q=n.R16I),G===n.INT&&(Q=n.R32I)),_===n.RG&&(G===n.FLOAT&&(Q=n.RG32F),G===n.HALF_FLOAT&&(Q=n.RG16F),G===n.UNSIGNED_BYTE&&(Q=n.RG8),G===n.UNSIGNED_SHORT&&ve&&(Q=ve.RG16_EXT),G===n.SHORT&&ve&&(Q=ve.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RG8UI),G===n.UNSIGNED_SHORT&&(Q=n.RG16UI),G===n.UNSIGNED_INT&&(Q=n.RG32UI),G===n.BYTE&&(Q=n.RG8I),G===n.SHORT&&(Q=n.RG16I),G===n.INT&&(Q=n.RG32I)),_===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),G===n.UNSIGNED_INT&&(Q=n.RGB32UI),G===n.BYTE&&(Q=n.RGB8I),G===n.SHORT&&(Q=n.RGB16I),G===n.INT&&(Q=n.RGB32I)),_===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),G===n.UNSIGNED_INT&&(Q=n.RGBA32UI),G===n.BYTE&&(Q=n.RGBA8I),G===n.SHORT&&(Q=n.RGBA16I),G===n.INT&&(Q=n.RGBA32I)),_===n.RGB&&(G===n.UNSIGNED_SHORT&&ve&&(Q=ve.RGB16_EXT),G===n.SHORT&&ve&&(Q=ve.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),_===n.RGBA){let te=de?t3:Ze.getTransfer(se);G===n.FLOAT&&(Q=n.RGBA32F),G===n.HALF_FLOAT&&(Q=n.RGBA16F),G===n.UNSIGNED_BYTE&&(Q=te===r2?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&ve&&(Q=ve.RGBA16_EXT),G===n.SHORT&&ve&&(Q=ve.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function M(w,_){let G;return w?_===null||_===k1||_===_4?G=n.DEPTH24_STENCIL8:_===_1?G=n.DEPTH32F_STENCIL8:_===g0&&(G=n.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===k1||_===_4?G=n.DEPTH_COMPONENT24:_===_1?G=n.DEPTH_COMPONENT32F:_===g0&&(G=n.DEPTH_COMPONENT16),G}function b(w,_){return T(w)===!0||w.isFramebufferTexture&&w.minFilter!==T2&&w.minFilter!==F2?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function F(w){let _=new WeakRef(w);i.get(w).__ref=_,p.add(_),v.register(w,_,_)}function I(w){let _=i.get(w).__ref;_!==void 0&&(p.delete(_),v.unregister(_))}function P(w){Y(w.target)}function V(w){N(w.target)}function Y(w){w.removeEventListener("dispose",P),I(w),J(w),w.isVideoTexture&&f.delete(w),w.isHTMLTexture&&u.delete(w)}function N(w){w.removeEventListener("dispose",V),I(w),le(w)}function $(){for(let w of p){let _=w.deref();_!==void 0&&(_.isRenderTarget===!0?N(_):Y(_))}p.clear(),u.clear()}function J(w){let _=i.get(w);if(_.__webglInit===void 0)return;let G=w.source,fe=d.get(G);if(fe){let se=fe[_.__cacheKey];se.usedTimes--,se.usedTimes===0&&q(w),Object.keys(fe).length===0&&d.delete(G)}i.remove(w)}function q(w){let _=i.get(w);n.deleteTexture(_.__webglTexture);let G=w.source,fe=d.get(G);delete fe[_.__cacheKey],r.memory.textures--}function le(w){let _=i.get(w);_.__depthDisposeCallback&&_.__depthDisposeCallback();let G=w.depthTexture;if(G&&G.renderTarget===w&&Y(G),w.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(_.__webglFramebuffer[se]))for(let de=0;de<_.__webglFramebuffer[se].length;de++)n.deleteFramebuffer(_.__webglFramebuffer[se][de]);else n.deleteFramebuffer(_.__webglFramebuffer[se]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[se])}else{if(Array.isArray(_.__webglFramebuffer))for(let se=0;se<_.__webglFramebuffer.length;se++)n.deleteFramebuffer(_.__webglFramebuffer[se]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let se=0;se<_.__webglColorRenderbuffer.length;se++)_.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[se]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let fe=w.textures;for(let se=0,de=fe.length;se<de;se++){let ve=i.get(fe[se]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),r.memory.textures--),i.remove(fe[se])}i.remove(w)}let K=0;function ae(){K=0}function ce(){return K}function ze(w){K=w}function Fe(){let w=K;return w>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,w}function ee(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.mipmapsAutoUpdate),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function Me(w,_){let G=i.get(w);if(w.isVideoTexture&&C2(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&G.__version!==w.version){let fe=w.image;if(fe===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{_2(G,w,_);return}}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+_)}function ye(w,_){let G=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){_2(G,w,_);return}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+_)}function Ee(w,_){let G=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){_2(G,w,_);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+_)}function xe(w,_){let G=i.get(w);if(w.version>0&&G.__version!==w.version){H(G,w,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+_)}let Be={[kt]:n.REPEAT,[z1]:n.CLAMP_TO_EDGE,[Y4]:n.MIRRORED_REPEAT},p2={[T2]:n.NEAREST,[Mn]:n.NEAREST_MIPMAP_NEAREST,[x4]:n.NEAREST_MIPMAP_LINEAR,[F2]:n.LINEAR,[m0]:n.LINEAR_MIPMAP_NEAREST,[T1]:n.LINEAR_MIPMAP_LINEAR},Ie={[Bo]:n.NEVER,[$a]:n.ALWAYS,[Oo]:n.LESS,[qa]:n.LEQUAL,[Ho]:n.EQUAL,[Xa]:n.GEQUAL,[Go]:n.GREATER,[Vo]:n.NOTEQUAL};function n2(w,_){if(_.type===_1&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===F2||_.magFilter===m0||_.magFilter===x4||_.magFilter===T1||_.minFilter===F2||_.minFilter===m0||_.minFilter===x4||_.minFilter===T1)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,Be[_.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,Be[_.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,Be[_.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,p2[_.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,p2[_.minFilter]),_.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Ie[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===T2||_.minFilter!==x4&&_.minFilter!==T1||_.type===_1&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function a2(w,_){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",P),F(_));let fe=_.source,se=d.get(fe);se===void 0&&(se={},d.set(fe,se));let de=ee(_);if(de!==w.__cacheKey){se[de]===void 0&&(se[de]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,G=!0),se[de].usedTimes++;let ve=se[w.__cacheKey];ve!==void 0&&(se[w.__cacheKey].usedTimes--,ve.usedTimes===0&&q(_)),w.__cacheKey=de,w.__webglTexture=se[de].texture}return G}function Re(w,_,G){return Math.floor(Math.floor(w/G)/_)}function x2(w,_,G,fe){let de=w.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,G,fe,_.data);else{de.sort((A,ne)=>A.start-ne.start);let ve=0;for(let A=1;A<de.length;A++){let ne=de[ve],j=de[A],ge=ne.start+ne.count,he=Re(j.start,_.width,4),pe=Re(ne.start,_.width,4);j.start<=ge+1&&he===pe&&Re(j.start+j.count-1,_.width,4)===he?ne.count=Math.max(ne.count,j.start+j.count-ne.start):(++ve,de[ve]=j)}de.length=ve+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),me=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let A=0,ne=de.length;A<ne;A++){let j=de[A],ge=Math.floor(j.start/4),he=Math.ceil(j.count/4),pe=ge%_.width,Ae=Math.floor(ge/_.width),O=he,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(n.TEXTURE_2D,0,pe,Ae,O,oe,G,fe,_.data)}w.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,me)}}function _2(w,_,G){let fe=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(fe=n.TEXTURE_3D);let se=a2(w,_),de=_.source;t.bindTexture(fe,w.__webglTexture,n.TEXTURE0+G);let ve=i.get(de);if(de.version!==ve.__version||se===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let oe=Ze.getPrimaries(Ze.workingColorSpace),be=_.colorSpace===St?null:Ze.getPrimaries(_.colorSpace),Ve=_.colorSpace===St||oe===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let te=y(_.image,!1,s.maxTextureSize);te=ke(_,te);let me=a.convert(_.format,_.colorSpace),A=a.convert(_.type),ne=L(_.internalFormat,me,A,_.normalized,_.colorSpace,_.isVideoTexture);n2(fe,_);let j,ge=_.mipmaps,he=_.isVideoTexture!==!0,pe=ve.__version===void 0||se===!0,Ae=de.dataReady,O=b(_,te);if(_.isDepthTexture)ne=M(_.format===_t,_.type),pe&&(he?t.texStorage2D(n.TEXTURE_2D,1,ne,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,ne,te.width,te.height,0,me,A,null));else if(_.isDataTexture)if(ge.length>0){he&&pe&&t.texStorage2D(n.TEXTURE_2D,O,ne,ge[0].width,ge[0].height);for(let oe=0,be=ge.length;oe<be;oe++)j=ge[oe],he?Ae&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,j.width,j.height,me,A,j.data):t.texImage2D(n.TEXTURE_2D,oe,ne,j.width,j.height,0,me,A,j.data);_.generateMipmaps=!1}else he?(pe&&t.texStorage2D(n.TEXTURE_2D,O,ne,te.width,te.height),Ae&&x2(_,te,me,A)):t.texImage2D(n.TEXTURE_2D,0,ne,te.width,te.height,0,me,A,te.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){he&&pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,O,ne,ge[0].width,ge[0].height,te.depth);for(let oe=0,be=ge.length;oe<be;oe++)if(j=ge[oe],_.format!==A1)if(me!==null)if(he){if(Ae)if(_.layerUpdates.size>0){let Ve=nr(j.width,j.height,_.format,_.type);for(let W of _.layerUpdates){let i2=j.data.subarray(W*Ve/j.data.BYTES_PER_ELEMENT,(W+1)*Ve/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,W,j.width,j.height,1,me,i2)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,te.depth,me,j.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,ne,j.width,j.height,te.depth,0,j.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?Ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,j.width,j.height,te.depth,me,A,j.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,ne,j.width,j.height,te.depth,0,me,A,j.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{he&&pe&&t.texStorage2D(n.TEXTURE_2D,O,ne,ge[0].width,ge[0].height);for(let oe=0,be=ge.length;oe<be;oe++)j=ge[oe],_.format!==A1?me!==null?he?Ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,j.width,j.height,me,j.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,ne,j.width,j.height,0,j.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?Ae&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,j.width,j.height,me,A,j.data):t.texImage2D(n.TEXTURE_2D,oe,ne,j.width,j.height,0,me,A,j.data)}else if(_.isDataArrayTexture)if(he){if(pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,O,ne,te.width,te.height,te.depth),Ae)if(_.layerUpdates.size>0){let oe=nr(te.width,te.height,_.format,_.type);for(let be of _.layerUpdates){let Ve=te.data.subarray(be*oe/te.data.BYTES_PER_ELEMENT,(be+1)*oe/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,be,te.width,te.height,1,me,A,Ve)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,me,A,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,te.width,te.height,te.depth,0,me,A,te.data);else if(_.isData3DTexture)he?(pe&&t.texStorage3D(n.TEXTURE_3D,O,ne,te.width,te.height,te.depth),Ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,me,A,te.data)):t.texImage3D(n.TEXTURE_3D,0,ne,te.width,te.height,te.depth,0,me,A,te.data);else if(_.isFramebufferTexture){if(pe)if(he)t.texStorage2D(n.TEXTURE_2D,O,ne,te.width,te.height);else{let oe=te.width,be=te.height;for(let Ve=0;Ve<O;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,ne,oe,be,0,me,A,null),oe>>=1,be>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){let oe=n.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),te.parentNode!==oe){oe.appendChild(te),u.add(_),oe.onpaint=be=>{let Ve=be.changedElements;for(let W of u)Ve.includes(W.image)&&(W.needsUpdate=!0)},oe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,te);else{let Ve=n.RGBA,W=n.RGBA,i2=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ve,W,i2,te)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ge.length>0){if(he&&pe){let oe=Ge(ge[0]);t.texStorage2D(n.TEXTURE_2D,O,ne,oe.width,oe.height)}for(let oe=0,be=ge.length;oe<be;oe++)j=ge[oe],he?Ae&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,me,A,j):t.texImage2D(n.TEXTURE_2D,oe,ne,me,A,j);_.generateMipmaps=!1}else if(he){if(pe){let oe=Ge(te);t.texStorage2D(n.TEXTURE_2D,O,ne,oe.width,oe.height)}Ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,A,te)}else t.texImage2D(n.TEXTURE_2D,0,ne,me,A,te);T(_)&&_.mipmapsAutoUpdate===!0&&x(fe),ve.__version=de.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function H(w,_,G){if(_.image.length!==6)return;let fe=a2(w,_),se=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+G);let de=i.get(se);if(se.version!==de.__version||fe===!0){t.activeTexture(n.TEXTURE0+G);let ve=Ze.getPrimaries(Ze.workingColorSpace),Q=_.colorSpace===St?null:Ze.getPrimaries(_.colorSpace),te=_.colorSpace===St||ve===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let me=_.isCompressedTexture||_.image[0].isCompressedTexture,A=_.image[0]&&_.image[0].isDataTexture,ne=[];for(let W=0;W<6;W++)!me&&!A?ne[W]=y(_.image[W],!0,s.maxCubemapSize):ne[W]=A?_.image[W].image:_.image[W],ne[W]=ke(_,ne[W]);let j=ne[0],ge=a.convert(_.format,_.colorSpace),he=a.convert(_.type),pe=L(_.internalFormat,ge,he,_.normalized,_.colorSpace),Ae=_.isVideoTexture!==!0,O=de.__version===void 0||fe===!0,oe=se.dataReady,be=b(_,j);n2(n.TEXTURE_CUBE_MAP,_);let Ve;if(_.isDepthTexture){if(pe=M(_.format===_t,_.type),O)if(Ae)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,pe,j.width,j.height);else for(let W=0;W<6;W++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,pe,j.width,j.height,0,ge,he,null)}else if(me){Ae&&O&&t.texStorage2D(n.TEXTURE_CUBE_MAP,be,pe,j.width,j.height);for(let W=0;W<6;W++){Ve=ne[W].mipmaps;for(let i2=0;i2<Ve.length;i2++){let Qe=Ve[i2];_.format!==A1?ge!==null?Ae?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,i2,0,0,Qe.width,Qe.height,ge,Qe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,i2,pe,Qe.width,Qe.height,0,Qe.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,i2,0,0,Qe.width,Qe.height,ge,he,Qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,i2,pe,Qe.width,Qe.height,0,ge,he,Qe.data)}}}else{if(Ve=_.mipmaps,Ae&&O){Ve.length>0&&be++;let W=Ge(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,be,pe,W.width,W.height)}for(let W=0;W<6;W++)if(A){Ae?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,ne[W].width,ne[W].height,ge,he,ne[W].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,pe,ne[W].width,ne[W].height,0,ge,he,ne[W].data);for(let i2=0;i2<Ve.length;i2++){let D2=Ve[i2].image[W].image;Ae?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,i2+1,0,0,D2.width,D2.height,ge,he,D2.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,i2+1,pe,D2.width,D2.height,0,ge,he,D2.data)}}else{Ae?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,ge,he,ne[W]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,pe,ge,he,ne[W]);for(let i2=0;i2<Ve.length;i2++){let Qe=Ve[i2];Ae?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,i2+1,0,0,ge,he,Qe.image[W]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+W,i2+1,pe,ge,he,Qe.image[W])}}}T(_)&&_.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),de.__version=se.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function re(w,_,G,fe,se,de){let ve=a.convert(G.format,G.colorSpace),Q=a.convert(G.type),te=L(G.internalFormat,ve,Q,G.normalized,G.colorSpace),me=i.get(_),A=i.get(G);if(A.__renderTarget=_,!me.__hasExternalTextures){let ne=Math.max(1,_.width>>de),j=Math.max(1,_.height>>de);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,de,te,ne,j,_.depth,0,ve,Q,null):t.texImage2D(se,de,te,ne,j,0,ve,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),_e(_)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,se,A.__webglTexture,0,h2(_)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,se,A.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function De(w,_,G){if(n.bindRenderbuffer(n.RENDERBUFFER,w),_.depthBuffer){let fe=_.depthTexture,se=fe&&fe.isDepthTexture?fe.type:null,de=M(_.stencilBuffer,se),ve=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_e(_)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,h2(_),de,_.width,_.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,h2(_),de,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,de,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,w)}else{let fe=_.textures;for(let se=0;se<fe.length;se++){let de=fe[se],ve=a.convert(de.format,de.colorSpace),Q=a.convert(de.type),te=L(de.internalFormat,ve,Q,de.normalized,de.colorSpace);_e(_)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,h2(_),te,_.width,_.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,h2(_),te,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,te,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Xe(w,_,G){let fe=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=i.get(_.depthTexture);se.__renderTarget=_;let de=fe?_.depthTexture.image[0]:_.depthTexture.image;(!se.__webglTexture||de.width!==_.width||de.height!==_.height)&&(de.width=_.width,de.height=_.height,_.depthTexture.needsUpdate=!0),fe?xe(_.depthTexture,0):Me(_.depthTexture,0);let ve=se.__webglTexture,Q=h2(_),te=fe?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,me=_.depthTexture.format===_t?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===lt)_e(_)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,te,ve,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,me,te,ve,0);else if(_.depthTexture.format===_t)_e(_)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,te,ve,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,me,te,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ke(w){let _=i.get(w),G=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let fe=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),fe){let se=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,fe.removeEventListener("dispose",se)};fe.addEventListener("dispose",se),_.__depthDisposeCallback=se}_.__boundDepthTexture=fe}if(w.depthTexture&&!_.__autoAllocateDepthBuffer)if(G)for(let fe=0;fe<6;fe++)Xe(_.__webglFramebuffer[fe],w,fe);else w.texture.mipmaps.length>0?Xe(_.__webglFramebuffer[0],w,0):Xe(_.__webglFramebuffer,w,0);else if(G){_.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[fe]),_.__webglDepthbuffer[fe]===void 0)_.__webglDepthbuffer[fe]=n.createRenderbuffer(),De(_.__webglDepthbuffer[fe],w,!1);else{let se=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=_.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,de)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),De(_.__webglDepthbuffer,w,!1);else{let se=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function c2(w,_,G){let fe=i.get(w);_!==void 0&&re(fe.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Ke(w)}function N2(w){let _=w.texture,G=i.get(w),fe=i.get(_);w.addEventListener("dispose",V),F(w);let se=w.textures,de=w.isWebGLCubeRenderTarget===!0,ve=se.length>1;if(ve||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=_.version,r.memory.textures++),de){G.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(_.mipmaps.length>0){G.__webglFramebuffer[Q]=[];for(let te=0;te<_.mipmaps.length;te++)G.__webglFramebuffer[Q][te]=n.createFramebuffer()}else G.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(_.mipmaps.length>0){G.__webglFramebuffer=[];for(let Q=0;Q<_.mipmaps.length;Q++)G.__webglFramebuffer[Q]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ve)for(let Q=0,te=se.length;Q<te;Q++){let me=i.get(se[Q]);me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture(),r.memory.textures++)}if(w.samples>0&&_e(w)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let Q=0;Q<se.length;Q++){let te=se[Q];G.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[Q]);let me=a.convert(te.format,te.colorSpace),A=a.convert(te.type),ne=L(te.internalFormat,me,A,te.normalized,te.colorSpace,w.isXRRenderTarget===!0),j=h2(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,ne,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,G.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),De(G.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),n2(n.TEXTURE_CUBE_MAP,_);for(let Q=0;Q<6;Q++)if(_.mipmaps.length>0)for(let te=0;te<_.mipmaps.length;te++)re(G.__webglFramebuffer[Q][te],w,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,te);else re(G.__webglFramebuffer[Q],w,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);T(_)?x(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let Q=0,te=se.length;Q<te;Q++){let me=se[Q],A=i.get(me),ne=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ne=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,A.__webglTexture),n2(ne,me),re(G.__webglFramebuffer,w,me,n.COLOR_ATTACHMENT0+Q,ne,0),T(me)&&x(ne)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Q=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,fe.__webglTexture),n2(Q,_),_.mipmaps.length>0)for(let te=0;te<_.mipmaps.length;te++)re(G.__webglFramebuffer[te],w,_,n.COLOR_ATTACHMENT0,Q,te);else re(G.__webglFramebuffer,w,_,n.COLOR_ATTACHMENT0,Q,0);T(_)?x(Q):_.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&Ke(w)}function D(w){let _=w.textures;for(let G=0,fe=_.length;G<fe;G++){let se=_[G];if(T(se)&&se.mipmapsAutoUpdate===!0){let de=C(w),ve=i.get(se).__webglTexture;t.bindTexture(de,ve),x(de),t.unbindTexture()}}}let $2=[];function m2(w){if(w.samples>0){if(_e(w)===!1){let _=w.textures,G=w.width,fe=w.height,se=n.COLOR_BUFFER_BIT,de=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(w),Q=_.length>1;if(Q)for(let me=0;me<_.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let me=0;me<_.length;me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);let A=i.get(_[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,A,0)}n.blitFramebuffer(0,0,G,fe,0,0,G,fe,se,n.NEAREST),o===!0&&($2.length=0,$2.push(n.COLOR_ATTACHMENT0+me),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&$2.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$2))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let me=0;me<_.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,ve.__webglColorRenderbuffer[me]);let A=i.get(_[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,A,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&o){let _=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function h2(w){return Math.min(s.maxSamples,w.samples)}function _e(w){let _=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function C2(w){let _=r.render.frame;f.get(w)!==_&&(f.set(w,_),w.update())}function ke(w,_){let G=w.colorSpace,fe=w.format,se=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==h1&&G!==St&&(Ze.getTransfer(G)===r2?(fe!==A1||se!==p1)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",G)),_}function Ge(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=Fe,this.resetTextureUnits=ae,this.getTextureUnits=ce,this.setTextureUnits=ze,this.setTexture2D=Me,this.setTexture2DArray=ye,this.setTexture3D=Ee,this.setTextureCube=xe,this.rebindTextures=c2,this.setupRenderTarget=N2,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=m2,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=re,this.useMultisampledRTT=_e,this.dispose=$}function Jh(n,e){function t(i,s=St){let a,r=Ze.getTransfer(s);if(i===p1)return n.UNSIGNED_BYTE;if(i===xn)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_n)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Oa)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ha)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ua)return n.BYTE;if(i===Ba)return n.SHORT;if(i===g0)return n.UNSIGNED_SHORT;if(i===vn)return n.INT;if(i===k1)return n.UNSIGNED_INT;if(i===_1)return n.FLOAT;if(i===B2)return n.HALF_FLOAT;if(i===Ga)return n.ALPHA;if(i===Va)return n.RGB;if(i===A1)return n.RGBA;if(i===lt)return n.DEPTH_COMPONENT;if(i===_t)return n.DEPTH_STENCIL;if(i===Sn)return n.RED;if(i===yn)return n.RED_INTEGER;if(i===Xt)return n.RG;if(i===bn)return n.RG_INTEGER;if(i===zn)return n.RGBA_INTEGER;if(i===N3||i===R3||i===P3||i===I3)if(r===r2)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===N3)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===R3)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===P3)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===I3)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===N3)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===R3)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===P3)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===I3)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ln||i===Cn||i===wn||i===Tn)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Ln)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Cn)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wn)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Tn)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===An||i===En||i===Nn||i===Rn||i===Pn||i===D3||i===In)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===An||i===En)return r===r2?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Nn)return r===r2?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Rn)return a.COMPRESSED_R11_EAC;if(i===Pn)return a.COMPRESSED_SIGNED_R11_EAC;if(i===D3)return a.COMPRESSED_RG11_EAC;if(i===In)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Dn||i===kn||i===Fn||i===Un||i===Bn||i===On||i===Hn||i===Gn||i===Vn||i===Wn||i===qn||i===Xn||i===$n||i===Kn)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Dn)return r===r2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kn)return r===r2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fn)return r===r2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Un)return r===r2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bn)return r===r2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===On)return r===r2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hn)return r===r2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gn)return r===r2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vn)return r===r2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Wn)return r===r2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qn)return r===r2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xn)return r===r2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$n)return r===r2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kn)return r===r2?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yn||i===Zn||i===jn)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Yn)return r===r2?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zn)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jn)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jn||i===Qn||i===k3||i===es)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Jn)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Qn)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===k3)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===es)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_4?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Qh=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eu=`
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

}`,ur=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new d3(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new q2({vertexShader:Qh,fragmentShader:eu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new f2(new Vt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dr=class extends B1{constructor(e,t){super();let i=this,s=null,a=1,r=null,c="local-floor",o=1,l=null,f=null,u=null,h=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new ur,g={},y=t.getContextAttributes(),T=null,x=null,C=[],L=[],M=new Le,b=null,F=null,I=new L2;I.viewport=new l2;let P=new L2;P.viewport=new l2;let V=[I,P],Y=new dn,N=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let Me=C[ee];return Me===void 0&&(Me=new t0,C[ee]=Me),Me.getTargetRaySpace()},this.getControllerGrip=function(ee){let Me=C[ee];return Me===void 0&&(Me=new t0,C[ee]=Me),Me.getGripSpace()},this.getHand=function(ee){let Me=C[ee];return Me===void 0&&(Me=new t0,C[ee]=Me),Me.getHandSpace()};function J(ee){let Me=L.indexOf(ee.inputSource);if(Me===-1)return;let ye=C[Me];ye!==void 0&&(ye.update(ee.inputSource,ee.frame,l||r),ye.dispatchEvent({type:ee.type,data:ee.inputSource}))}function q(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",le);for(let ee=0;ee<C.length;ee++){let Me=L[ee];Me!==null&&(L[ee]=null,C[ee].disconnect(Me))}N=null,$=null,m.reset();for(let ee in g)delete g[ee];if(e.setRenderTarget(T),d=null,h=null,u=null,s=null,x=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(M.width,M.height,!1),F!==null){let ee=F.camera;ee.fov=F.fov,ee.zoom=F.zoom,ee.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){a=ee,i.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){c=ee,i.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",q),s.addEventListener("inputsourceschange",le),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Ee=null,xe=null;y.depth&&(xe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=y.stencil?_t:lt,Ee=y.stencil?_4:k1);let Be={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:a};u=this.getBinding(),h=u.createProjectionLayer(Be),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new A2(h.textureWidth,h.textureHeight,{format:A1,type:p1,depthTexture:new ht(h.textureWidth,h.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ye={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(s,t,ye),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new A2(d.framebufferWidth,d.framebufferHeight,{format:A1,type:p1,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await s.requestReferenceSpace(c),Fe.setContext(s),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function le(ee){for(let Me=0;Me<ee.removed.length;Me++){let ye=ee.removed[Me],Ee=L.indexOf(ye);Ee>=0&&(L[Ee]=null,C[Ee].disconnect(ye))}for(let Me=0;Me<ee.added.length;Me++){let ye=ee.added[Me],Ee=L.indexOf(ye);if(Ee===-1){for(let Be=0;Be<C.length;Be++)if(Be>=L.length){L.push(ye),Ee=Be;break}else if(L[Be]===null){L[Be]=ye,Ee=Be;break}if(Ee===-1)break}let xe=C[Ee];xe&&xe.connect(ye)}}function K(ee,Me){Me===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(Me.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let Me=ee.near,ye=ee.far;m.texture!==null&&(m.depthNear>0&&(Me=m.depthNear),m.depthFar>0&&(ye=m.depthFar)),Y.near=P.near=I.near=Me,Y.far=P.far=I.far=ye,(N!==Y.near||$!==Y.far)&&(s.updateRenderState({depthNear:Y.near,depthFar:Y.far}),N=Y.near,$=Y.far),Y.layers.mask=ee.layers.mask|6,I.layers.mask=Y.layers.mask&-5,P.layers.mask=Y.layers.mask&-3;let Ee=ee.parent,xe=Y.cameras;K(Y,Ee);for(let Be=0;Be<xe.length;Be++)K(xe[Be],Ee);Y.projectionMatrix.copy(I.projectionMatrix),Y.projectionMatrixInverse.copy(I.projectionMatrixInverse),F===null&&ee.isPerspectiveCamera&&(F={camera:ee,fov:ee.fov,zoom:ee.zoom}),ae(ee,Y,Ee)};function ae(ee,Me,ye){ye===null?ee.matrix.copy(Me.matrixWorld):(ee.matrix.copy(ye.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(Me.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(Me.projectionMatrix),ee.projectionMatrixInverse.copy(Me.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=l4*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return Y},this.getFoveation=function(){if(!(h===null&&d===null))return o},this.setFoveation=function(ee){o=ee,h!==null&&(h.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Y)},this.getCameraTexture=function(ee){return g[ee]};let ce=null;function ze(ee,Me){if(f=Me.getViewerPose(l||r),p=Me,f!==null){let ye=f.views;d!==null&&(e.setRenderTargetFramebuffer(x,d.framebuffer),e.setRenderTarget(x));let Ee=!1;ye.length!==Y.cameras.length&&(Y.cameras.length=0,Ee=!0);for(let Ie=0;Ie<ye.length;Ie++){let n2=ye[Ie],a2=null;if(d!==null)a2=d.getViewport(n2);else{let x2=u.getViewSubImage(h,n2);a2=x2.viewport,Ie===0&&(e.setRenderTargetTextures(x,x2.colorTexture,x2.depthStencilTexture),e.setRenderTarget(x))}let Re=V[Ie];Re===void 0&&(Re=new L2,Re.layers.enable(Ie),Re.viewport=new l2,V[Ie]=Re),Re.matrix.fromArray(n2.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(n2.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(a2.x,a2.y,a2.width,a2.height),Ie===0&&(Y.matrix.copy(Re.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale)),Ee===!0&&Y.cameras.push(Re)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Ie=u.getDepthInformation(ye[0]);Ie&&Ie.isValid&&Ie.texture&&m.init(Ie,s.renderState)}if(xe&&xe.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let Ie=0;Ie<ye.length;Ie++){let n2=ye[Ie].camera;if(n2){let a2=g[n2];a2||(a2=new d3,g[n2]=a2);let Re=u.getCameraImage(n2);a2.sourceTexture=Re}}}}for(let ye=0;ye<C.length;ye++){let Ee=L[ye],xe=C[ye];Ee!==null&&xe!==void 0&&xe.update(Ee,Me,l||r)}ce&&ce(ee,Me),Me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Me}),p=null}let Fe=new x6;Fe.setAnimationLoop(ze),this.setAnimationLoop=function(ee){ce=ee},this.dispose=function(){}}},tu=new $e,A6=new qe;A6.set(-1,0,0,0,1,0,0,0,1);function iu(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,er(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,T,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(m,g):g.isMeshLambertMaterial?(a(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(m,g),u(m,g)):g.isMeshPhongMaterial?(a(m,g),f(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(m,g),h(m,g),g.isMeshPhysicalMaterial&&d(m,g,x)):g.isMeshMatcapMaterial?(a(m,g),p(m,g)):g.isMeshDepthMaterial?a(m,g):g.isMeshDistanceMaterial?(a(m,g),v(m,g)):g.isMeshNormalMaterial?a(m,g):g.isLineBasicMaterial?(r(m,g),g.isLineDashedMaterial&&c(m,g)):g.isPointsMaterial?o(m,g,y,T):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===j2&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===j2&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),T=y.envMap,x=y.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(tu.makeRotationFromEuler(x)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(A6),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function r(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function c(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function o(m,g,y,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function f(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===j2&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function nu(n,e,t,i){let s={},a={};function r(y,T){let x=T.program;i.uniformBlockBinding(y,x,s[y.id])}function c(y,T){let x=s[y.id];x===void 0&&(p(y),x=o(y),s[y.id]=x,y.addEventListener("dispose",m));let C=T.program;i.updateUBOMapping(y,C);let L=e.render.frame;a[y.id]!==L&&(l(y),a[y.id]=L)}function o(y){let T=n.createBuffer(),x=y.__size,C=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,x,C),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function l(y){let T=s[y.id],x=y.uniforms,C=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let L=0,M=x.length;L<M;L++){let b=x[L];if(Array.isArray(b))for(let F=0,I=b.length;F<I;F++)f(b[F],L,F,C);else f(b,L,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,T,x,C){if(h(y,T,x,C)===!0){let L=y.__offset,M=y.value;if(Array.isArray(M)){let b=0;for(let F=0;F<M.length;F++){let I=M[F],P=v(I,!0);u(I,y.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,L,y.__data)}}function u(y,T,x){typeof y=="number"||typeof y=="boolean"?T[x]=y:y.isMatrix3?(T[x]=y.elements[0],T[x+1]=y.elements[1],T[x+2]=y.elements[2],T[x+3]=0,T[x+4]=y.elements[3],T[x+5]=y.elements[4],T[x+6]=y.elements[5],T[x+7]=0,T[x+8]=y.elements[6],T[x+9]=y.elements[7],T[x+10]=y.elements[8],T[x+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-x),x):y.toArray(T,x)}function h(y,T,x,C){let L=y.value,M=T+"_"+x;if(Array.isArray(L)){C[M]===void 0&&(C[M]=[]);let b=C[M],F=!1;for(let I=0;I<L.length;I++)d(L[I],b,I)===!0&&(F=!0);return F}return d(L,C,M)}function d(y,T,x){if(T[x]===void 0)return typeof y=="number"||typeof y=="boolean"?T[x]=y:ArrayBuffer.isView(y)?T[x]=y.slice():T[x]=y.clone(),!0;{let C=T[x];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return T[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function p(y){let T=y.uniforms,x=0,C=16;for(let M=0,b=T.length;M<b;M++){let F=Array.isArray(T[M])?T[M]:[T[M]];for(let I=0,P=F.length;I<P;I++){let V=F[I],Y=Array.isArray(V.value)?V.value:[V.value],N=Array.isArray(T[M])||Array.isArray(V.value),$=x;for(let q=0,le=Y.length;q<le;q++){let K=Y[q],ae=v(K,N),ce=x%C,ze=ce%ae.boundary,Fe=ce+ze;x+=ze,Fe!==0&&C-Fe<ae.storage&&(x+=C-Fe),q===0&&($=x),x+=ae.storage}let J=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new J((x-$)/Float32Array.BYTES_PER_ELEMENT),V.__offset=$}}let L=x%C;return L>0&&(x+=C-L),y.__size=x,y.__cache={},this}function v(y,T){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(y){let T=y.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete a[T.id]}function g(){for(let y in s)n.deleteBuffer(s[y]);s={},a={}}return{bind:r,update:c,dispose:g}}var su=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),X1=null;function au(){return X1===null&&(X1=new s0(su,16,16,Xt,B2),X1.name="DFG_LUT",X1.minFilter=F2,X1.magFilter=F2,X1.wrapS=z1,X1.wrapT=z1,X1.generateMipmaps=!1,X1.needsUpdate=!0),X1}var as=class{constructor(e={}){let{canvas:t=Wo(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:c=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=p1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=r;let v=d,m=new Set([zn,bn,yn]),g=new Set([p1,k1,g0,_4,xn,_n]),y=new Uint32Array(4),T=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},C=null,L=null,M=[],b=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=W1,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,P=!1,V=null,Y=null,N=null,$=null;this._outputColorSpace=z2;let J=0,q=0,le=null,K=-1,ae=null,ce=new l2,ze=new l2,Fe=null,ee=new Te(0),Me=0,ye=t.width,Ee=t.height,xe=1,Be=null,p2=null,Ie=new l2(0,0,ye,Ee),n2=new l2(0,0,ye,Ee),a2=!1,Re=new Ot,x2=new en,_2=!1,H=!1,re=new $e,De=new U,Xe=new l2,Ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},c2=!1;function N2(){return le===null?xe:1}let D=i;function $2(S,R){return t.getContext(S,R)}let m2,h2,_e,C2,ke,Ge,w,_,G,fe,se,de,ve,Q,te,me,A,ne,j,ge,he,pe,Ae;try{let S={alpha:!0,depth:s,stencil:a,antialias:c,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",W,!1),D===null){let R="webgl2";if(D=$2(R,S),D===null)throw $2(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}O()}catch(S){throw t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",W,!1),Oe("WebGLRenderer: "+S.message),S}function O(){m2=new g9(D),m2.init(),he=new Jh(D,m2),h2=new a9(D,m2,e,he),_e=new Zh(D,m2),h2.reversedDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),Y=D.createFramebuffer(),N=D.createFramebuffer(),$=D.createFramebuffer(),C2=new x9(D),ke=new kh,Ge=new jh(D,m2,_e,ke,h2,he,C2),w=new m9(I),_=new _5(D),pe=new n9(D,_),G=new M9(D,_,C2,pe),fe=new S9(D,G,_,pe,C2),ne=new _9(D,h2,Ge),te=new r9(ke),se=new Dh(I,w,m2,h2,pe,te),de=new iu(I,ke),ve=new Uh,Q=new Wh(m2),A=new i9(I,w,_e,fe,p,o),me=new Yh(I,fe,h2),Ae=new nu(D,C2,h2,_e),j=new s9(D,m2,C2),ge=new v9(D,m2,C2),C2.programs=se.programs,I.capabilities=h2,I.extensions=m2,I.properties=ke,I.renderLists=ve,I.shadowMap=me,I.state=_e,I.info=C2}v!==p1&&(F=new b9(v,t.width,t.height,c,s,a));let oe=new dr(I,D);this.xr=oe,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let S=m2.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=m2.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(S){S!==void 0&&(xe=S,this.setSize(ye,Ee,!1))},this.getSize=function(S){return S.set(ye,Ee)},this.setSize=function(S,R,X=!0){if(oe.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=S,Ee=R,t.width=Math.floor(S*xe),t.height=Math.floor(R*xe),X===!0&&(t.style.width=S+"px",t.style.height=R+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,S,R)},this.getDrawingBufferSize=function(S){return S.set(ye*xe,Ee*xe).floor()},this.setDrawingBufferSize=function(S,R,X){ye=S,Ee=R,xe=X,t.width=Math.floor(S*X),t.height=Math.floor(R*X),this.setViewport(0,0,S,R)},this.setEffects=function(S){if(v===p1){Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let R=0;R<S.length;R++)if(S[R].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ce)},this.getViewport=function(S){return S.copy(Ie)},this.setViewport=function(S,R,X,B){S.isVector4?Ie.set(S.x,S.y,S.z,S.w):Ie.set(S,R,X,B),_e.viewport(ce.copy(Ie).multiplyScalar(N2()).round())},this.getScissor=function(S){return S.copy(n2)},this.setScissor=function(S,R,X,B){S.isVector4?n2.set(S.x,S.y,S.z,S.w):n2.set(S,R,X,B),_e.scissor(ze.copy(n2).multiplyScalar(N2()).round())},this.getScissorTest=function(){return a2},this.setScissorTest=function(S){_e.setScissorTest(a2=S)},this.setOpaqueSort=function(S){Be=S},this.setTransparentSort=function(S){p2=S},this.getClearColor=function(S){return S.copy(A.getClearColor())},this.setClearColor=function(){A.setClearColor(...arguments)},this.getClearAlpha=function(){return A.getClearAlpha()},this.setClearAlpha=function(){A.setClearAlpha(...arguments)},this.clear=function(S=!0,R=!0,X=!0){let B=0;if(S){let z=!1;if(le!==null){let E=le.texture.format;z=m.has(E)}if(z){let E=le.texture.type,k=g.has(E),Z=A.getClearColor(),ie=A.getClearAlpha(),ue=Z.r,Ue=Z.g,Ye=Z.b;k?(y[0]=ue,y[1]=Ue,y[2]=Ye,y[3]=ie,D.clearBufferuiv(D.COLOR,0,y)):(T[0]=ue,T[1]=Ue,T[2]=Ye,T[3]=ie,D.clearBufferiv(D.COLOR,0,T))}else B|=D.COLOR_BUFFER_BIT}R&&(B|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(B|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&D.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),V=S},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",W,!1),A.dispose(),ve.dispose(),Q.dispose(),Ge.dispose(),ke.dispose(),w.dispose(),fe.dispose(),G.dispose(),pe.dispose(),Ae.dispose(),se.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",I0),oe.removeEventListener("sessionend",Pe),Q1.stop()};function be(S){S.preventDefault(),i3("WebGLRenderer: Context Lost."),P=!0}function Ve(){i3("WebGLRenderer: Context Restored."),P=!1;let S=C2.autoReset,R=me.enabled,X=me.autoUpdate,B=me.needsUpdate,z=me.type;O(),C2.autoReset=S,me.enabled=R,me.autoUpdate=X,me.needsUpdate=B,me.type=z}function W(S){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function i2(S){let R=S.target;R.removeEventListener("dispose",i2),Qe(R)}function Qe(S){D2(S),ke.remove(S)}function D2(S){let R=ke.get(S).programs;R!==void 0&&(R.forEach(function(X){se.releaseProgram(X)}),S.isShaderMaterial&&se.releaseShaderCache(S))}this.renderBufferDirect=function(S,R,X,B,z,E){R===null&&(R=Ke);let k=z.isMesh&&z.matrixWorld.determinantAffine()<0,Z=Us(S,R,X,B,z);_e.setMaterial(B,k);let ie=X.index,ue=1;if(B.wireframe===!0){if(ie=G.getWireframeAttribute(X),ie===void 0)return;ue=2}let Ue=X.drawRange,Ye=X.attributes.position,Ce=Ue.start*ue,t2=(Ue.start+Ue.count)*ue;E!==null&&(Ce=Math.max(Ce,E.start*ue),t2=Math.min(t2,(E.start+E.count)*ue)),ie!==null?(Ce=Math.max(Ce,0),t2=Math.min(t2,ie.count)):Ye!=null&&(Ce=Math.max(Ce,0),t2=Math.min(t2,Ye.count));let R2=t2-Ce;if(R2<0||R2===1/0)return;pe.setup(z,B,Z,X,ie);let g2,u2=j;if(ie!==null&&(g2=_.get(ie),u2=ge,u2.setIndex(g2)),z.isMesh)B.wireframe===!0?(_e.setLineWidth(B.wireframeLinewidth*N2()),u2.setMode(D.LINES)):u2.setMode(D.TRIANGLES);else if(z.isLine){let Q2=B.linewidth;Q2===void 0&&(Q2=1),_e.setLineWidth(Q2*N2()),z.isLineSegments?u2.setMode(D.LINES):z.isLineLoop?u2.setMode(D.LINE_LOOP):u2.setMode(D.LINE_STRIP)}else z.isPoints?u2.setMode(D.POINTS):z.isSprite&&u2.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(m2.get("WEBGL_multi_draw"))u2.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Q2=z._multiDrawStarts,we=z._multiDrawCounts,o1=z._multiDrawCount,o2=ie?_.get(ie).bytesPerElement:1,Jt=ke.get(B).currentProgram.getUniforms();for(let e1=0;e1<o1;e1++)Jt.setValue(D,"_gl_DrawID",e1),u2.render(Q2[e1]/o2,we[e1])}else if(z.isInstancedMesh)u2.renderInstances(Ce,R2,z.count);else if(X.isInstancedBufferGeometry){let Q2=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,we=Math.min(X.instanceCount,Q2);u2.renderInstances(Ce,R2,we)}else u2.render(Ce,R2)};function J3(S,R,X,B){V!==null&&S.isNodeMaterial&&V.setObject(B,S),_2===!0&&te.setState(S,X,!1),S.transparent===!0&&S.side===w1&&S.forceSinglePass===!1?(S.side=j2,S.needsUpdate=!0,Lt(S,R,B),S.side=V1,S.needsUpdate=!0,Lt(S,R,B),S.side=w1):Lt(S,R,B)}this.compile=function(S,R,X=null){X===null&&(X=S),V!==null&&V.renderStart(S,R,X),L=Q.get(X),L.init(R),b.push(L),X.traverseVisible(function(z){z.isLight&&z.layers.test(R.layers)&&(L.pushLight(z),z.castShadow&&L.pushShadow(z))}),S!==X&&S.traverseVisible(function(z){z.isLight&&z.layers.test(R.layers)&&(L.pushLight(z),z.castShadow&&L.pushShadow(z))}),L.setupLights(),V!==null&&V.updateLights(L.state.lightsArray),H=this.localClippingEnabled,_2=te.init(this.clippingPlanes,H),_2===!0&&te.setGlobalState(this.clippingPlanes,R),V!==null&&me.render(L.state.shadowsArray,X,R);let B=new Set;return S.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let E=z.material;if(E)if(Array.isArray(E))for(let k=0;k<E.length;k++){let Z=E[k];J3(Z,X,R,z),B.add(Z)}else J3(E,X,R,z),B.add(E)}),L=b.pop(),V!==null&&V.renderEnd(),B},this.compileAsync=function(S,R,X=null){let B=this.compile(S,R,X);return new Promise(z=>{function E(){if(B.forEach(function(k){let ie=ke.get(k).currentProgram;(ie===void 0||ie.isReady())&&B.delete(k)}),B.size===0){z(S);return}setTimeout(E,10)}m2.get("KHR_parallel_shader_compile")!==null?E():setTimeout(E,10)})};let J2=null;function Q3(S){J2&&J2(S)}function I0(){Q1.stop()}function Pe(){Q1.start()}let Q1=new x6;Q1.setAnimationLoop(Q3),typeof self<"u"&&Q1.setContext(self),this.setAnimationLoop=function(S){J2=S,oe.setAnimationLoop(S),S===null?Q1.stop():Q1.start()},oe.addEventListener("sessionstart",I0),oe.addEventListener("sessionend",Pe),this.render=function(S,R){if(R!==void 0&&R.isCamera!==!0){Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;V!==null&&V.renderStart(S,R);let X=oe.enabled===!0&&oe.isPresenting===!0,B=F!==null&&(le===null||X)&&F.begin(I,le);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(R),R=oe.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,R,le),L=Q.get(S,b.length),L.init(R),L.state.textureUnits=Ge.getTextureUnits(),b.push(L),re.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?x2.setFromArrayCamera(R):Re.setFromProjectionMatrix(re,L1,R.reversedDepth),H=this.localClippingEnabled,_2=te.init(this.clippingPlanes,H),C=ve.get(S,M.length),C.init(),M.push(C),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let k=I.xr.getDepthSensingMesh();k!==null&&L4(k,R,-1/0,I.sortObjects)}L4(S,R,0,I.sortObjects),C.finish(),V!==null&&V.updateLights(L.state.lightsArray),I.sortObjects===!0&&C.sort(Be,p2),c2=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,c2&&A.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),_2===!0&&te.beginShadows();let z=L.state.shadowsArray;if(me.render(z,S,R),_2===!0&&te.endShadows(),(B&&F.hasRenderPass())===!1){let k=C.opaque,Z=C.transmissive;if(L.setupLights(),R.isArrayCamera){let ie=R.cameras;if(Z.length>0)for(let ue=0,Ue=ie.length;ue<Ue;ue++){let Ye=ie[ue];D0(k,Z,S,Ye)}c2&&A.render(S);for(let ue=0,Ue=ie.length;ue<Ue;ue++){let Ye=ie[ue];ei(C,S,Ye,Ye.viewport)}}else Z.length>0&&D0(k,Z,S,R),c2&&A.render(S),ei(C,S,R)}le!==null&&q===0&&(Ge.updateMultisampleRenderTarget(le),Ge.updateRenderTargetMipmap(le)),B&&F.end(I),S.isScene===!0&&S.onAfterRender(I,S,R),pe.resetDefaultState(),K=-1,ae=null,b.pop(),b.length>0?(L=b[b.length-1],Ge.setTextureUnits(L.state.textureUnits),_2===!0&&te.setGlobalState(I.clippingPlanes,L.state.camera)):L=null,M.pop(),M.length>0?C=M[M.length-1]:C=null,V!==null&&V.renderEnd()};function L4(S,R,X,B){if(S.visible===!1)return;if(S.layers.test(R.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(R);else if(S.isLight)L.pushLight(S),S.castShadow&&L.pushShadow(S);else if(S.isSprite){let k=R.isArrayCamera?x2:Re;if(!S.frustumCulled||S.intersectsFrustum(k)){B&&Xe.setFromMatrixPosition(S.matrixWorld).applyMatrix4(re);let Z=fe.update(S),ie=S.material;ie.visible&&C.push(S,Z,ie,X,Xe.z,null,R)}}else if(S.isMesh||S.isLine||S.isPoints){let k=R.isArrayCamera?x2:Re;if(!S.frustumCulled||S.intersectsFrustum(k)){let Z=fe.update(S),ie=S.material;if(B&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Xe.copy(S.boundingSphere.center)):(Z.boundingSphere===null&&Z.computeBoundingSphere(),Xe.copy(Z.boundingSphere.center)),Xe.applyMatrix4(S.matrixWorld).applyMatrix4(re)),Array.isArray(ie)){let ue=Z.groups;for(let Ue=0,Ye=ue.length;Ue<Ye;Ue++){let Ce=ue[Ue],t2=ie[Ce.materialIndex];t2&&t2.visible&&C.push(S,Z,t2,X,Xe.z,Ce,R)}}else ie.visible&&C.push(S,Z,ie,X,Xe.z,null,R)}}}let E=S.children;for(let k=0,Z=E.length;k<Z;k++)L4(E[k],R,X,B)}function ei(S,R,X,B){let{opaque:z,transmissive:E,transparent:k}=S;L.setupLightsView(X),_2===!0&&te.setGlobalState(I.clippingPlanes,X),B&&_e.viewport(ce.copy(B)),z.length>0&&C4(z,R,X),E.length>0&&C4(E,R,X),k.length>0&&C4(k,R,X),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function D0(S,R,X,B){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[B.id]===void 0){let Ce=m2.has("EXT_color_buffer_half_float")||m2.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[B.id]=new A2(1,1,{generateMipmaps:!0,type:Ce?B2:p1,minFilter:T1,samples:Math.max(4,h2.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let E=L.state.transmissionRenderTarget[B.id],k=B.viewport||ce;E.setSize(k.z*I.transmissionResolutionScale,k.w*I.transmissionResolutionScale);let Z=I.getRenderTarget(),ie=I.getActiveCubeFace(),ue=I.getActiveMipmapLevel();I.setRenderTarget(E),I.getClearColor(ee),Me=I.getClearAlpha(),Me<1&&I.setClearColor(16777215,.5),I.clear(),c2&&A.render(X);let Ue=I.toneMapping;I.toneMapping=W1;let Ye=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),L.setupLightsView(B),_2===!0&&te.setGlobalState(I.clippingPlanes,B),C4(S,X,B),Ge.updateMultisampleRenderTarget(E),Ge.updateRenderTargetMipmap(E),m2.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let t2=0,R2=R.length;t2<R2;t2++){let g2=R[t2],{object:u2,geometry:Q2,material:we,group:o1}=g2;if(we.side===w1&&u2.layers.test(B.layers)){let o2=we.side;we.side=j2,we.needsUpdate=!0,ti(u2,X,B,Q2,we,o1),we.side=o2,we.needsUpdate=!0,Ce=!0}}Ce===!0&&(Ge.updateMultisampleRenderTarget(E),Ge.updateRenderTargetMipmap(E))}I.setRenderTarget(Z,ie,ue),I.setClearColor(ee,Me),Ye!==void 0&&(B.viewport=Ye),I.toneMapping=Ue}function C4(S,R,X){let B=R.isScene===!0?R.overrideMaterial:null;for(let z=0,E=S.length;z<E;z++){let k=S[z],{object:Z,geometry:ie,group:ue}=k,Ue=k.material;Ue.allowOverride===!0&&B!==null&&(Ue=B),Z.layers.test(X.layers)&&ti(Z,R,X,ie,Ue,ue)}}function ti(S,R,X,B,z,E){V!==null&&z.isNodeMaterial&&V.setObject(S,z),S.onBeforeRender(I,R,X,B,z,E),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),z.onBeforeRender(I,R,X,B,S,E),z.transparent===!0&&z.side===w1&&z.forceSinglePass===!1?(z.side=j2,z.needsUpdate=!0,I.renderBufferDirect(X,R,B,z,S,E),z.side=V1,z.needsUpdate=!0,I.renderBufferDirect(X,R,B,z,S,E),z.side=w1):I.renderBufferDirect(X,R,B,z,S,E),S.onAfterRender(I,R,X,B,z,E)}function ii(S){let R=0;for(let X of S)X.texture!==null&&R++;return R}function Lt(S,R,X){R.isScene!==!0&&(R=Ke);let B=ke.get(S),z=L.state.lights,E=L.state.shadowsArray,k=z.state.version,Z=se.getParameters(S,z.state,E,R,X,L.state.lightProbeGridArray),ie=se.getProgramCacheKey(Z),ue=B.programs;B.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?R.environment:null,B.fog=R.fog;let Ue=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;B.envMap=w.get(S.envMap||B.environment,Ue),B.envMapRotation=B.environment!==null&&S.envMap===null?R.environmentRotation:S.envMapRotation,ue===void 0&&(S.addEventListener("dispose",i2),ue=new Map,B.programs=ue,B.programVariants=new Map);let Ye=ue.get(ie);if(Ye!==void 0){if(B.currentProgram===Ye&&B.lightsStateVersion===k)return ai(S,Z),Ye}else Z.uniforms=se.getUniforms(S),V!==null&&S.isNodeMaterial&&V.build(S,X,Z),S.onBeforeCompile(Z,I),Ye=se.acquireProgram(Z,ie),ue.set(ie,Ye),B.uniforms=Z.uniforms;let Ce=B.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ce.clippingPlanes=te.uniform),ai(S,Z),B.needsLights=k0(S),B.lightsStateVersion=k,B.needsLights&&(Ce.ambientLightColor.value=z.state.ambient,Ce.lightProbe.value=z.state.probe,Ce.sunLights.value=z.state.sun,Ce.sunLightShadows.value=z.state.sunShadow,Ce.directionalLights.value=z.state.directional,Ce.directionalLightShadows.value=z.state.directionalShadow,Ce.spotLights.value=z.state.spot,Ce.spotLightShadows.value=z.state.spotShadow,Ce.rectAreaLights.value=z.state.rectArea,Ce.ltc_1.value=z.state.rectAreaLTC1,Ce.ltc_2.value=z.state.rectAreaLTC2,Ce.pointLights.value=z.state.point,Ce.pointLightShadows.value=z.state.pointShadow,Ce.hemisphereLights.value=z.state.hemi,Ce.sunShadowMatrix.value=z.state.sunShadowMatrix,Ce.sunShadowCascade.value=z.state.sunShadowCascade,Ce.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ce.spotLightMatrix.value=z.state.spotLightMatrix,Ce.spotLightMap.value=z.state.spotLightMap,Ce.pointShadowMatrix.value=z.state.pointShadowMatrix),B.numLightProbeGrids=ii(L.state.lightProbeGridArray),B.currentProgram=Ye,B.uniformsList=null,Ye}function ni(S,R,X,B,z){let E=ke.get(S),k=E.currentProgram.id+","+B+","+z,Z=E.programVariants.get(k);return Z===void 0?(Z=Lt(S,R,X),E.programVariants.set(k,Z)):(E.currentProgram=Z,E.uniformsList=null,E.outputColorSpace=B,E.toneMapping=z),Z}function si(S){if(S.uniformsList===null){let R=S.currentProgram.getUniforms();S.uniformsList=v0.seqWithValue(R.seq,S.uniforms)}return S.uniformsList}function ai(S,R){let X=ke.get(S);X.outputColorSpace=R.outputColorSpace,X.batching=R.batching,X.batchingColor=R.batchingColor,X.instancing=R.instancing,X.instancingColor=R.instancingColor,X.instancingMorph=R.instancingMorph,X.skinning=R.skinning,X.morphTargets=R.morphTargets,X.morphNormals=R.morphNormals,X.morphColors=R.morphColors,X.morphTargetsCount=R.morphTargetsCount,X.numClippingPlanes=R.numClippingPlanes,X.numIntersection=R.numClipIntersection,X.vertexAlphas=R.vertexAlphas,X.vertexTangents=R.vertexTangents,X.toneMapping=R.toneMapping}function Us(S,R,X,B,z){R.isScene!==!0&&(R=Ke),Ge.resetTextureUnits();let E=R.fog,k=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?R.environment:null,Z=le===null?I.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Ze.workingColorSpace,ie=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,ue=w.get(B.envMap||k,ie),Ue=B.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ye=!!X.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Ce=!!X.morphAttributes.position,t2=!!X.morphAttributes.normal,R2=!!X.morphAttributes.color,g2=W1;B.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(g2=I.toneMapping);let u2=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Q2=u2!==void 0?u2.length:0,we=ke.get(B),o1=L.state.lights;if(_2===!0&&(H===!0||S!==ae)){let y2=S===ae&&B.id===K;te.setState(B,S,y2)}let o2=!1,Jt=!1;B.version===we.__version?we.needsLights&&we.lightsStateVersion!==o1.state.version||z.isBatchedMesh&&we.batching===!1||!z.isBatchedMesh&&we.batching===!0||z.isBatchedMesh&&we.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&we.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&we.instancing===!1||!z.isInstancedMesh&&we.instancing===!0||z.isSkinnedMesh&&we.skinning===!1||!z.isSkinnedMesh&&we.skinning===!0||z.isInstancedMesh&&we.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&we.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&we.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&we.instancingMorph===!1&&z.morphTexture!==null||we.envMap!==ue||B.fog===!0&&we.fog!==E||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==te.numPlanes||we.numIntersection!==te.numIntersection)||we.vertexAlphas!==Ue||we.vertexTangents!==Ye||we.morphTargets!==Ce||we.morphNormals!==t2||we.morphColors!==R2||we.morphTargetsCount!==Q2||we.numLightProbeGrids!==ii(L.state.lightProbeGridArray)?o2=!0:(we.outputColorSpace!==Z||we.toneMapping!==g2)&&(Jt=!0):(o2=!0,we.__version=B.version);let e1=we.currentProgram;(o2===!0||Jt===!0)&&(e1=Jt===!0?ni(B,R,z,Z,g2):Lt(B,R,z),V&&B.isNodeMaterial&&V.onUpdateProgram(B,e1,we));let oi=!1,Ct=!1,Qt=!1,s2=e1.getUniforms(),K2=we.uniforms;if(_e.useProgram(e1.program)&&(oi=!0,Ct=!0,Qt=!0),B.id!==K&&(K=B.id,Ct=!0),oi||ae!==S){_e.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),s2.setValue(D,"projectionMatrix",S.projectionMatrix),s2.setValue(D,"viewMatrix",S.matrixWorldInverse);let G2=s2.map.cameraPosition;G2!==void 0&&G2.setValue(D,De.setFromMatrixPosition(S.matrixWorld)),h2.logarithmicDepthBuffer&&s2.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&s2.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),ae!==S&&(ae=S,Ct=!0,Qt=!0)}if(we.needsLights&&(o1.state.sunShadowMap.length>0&&s2.setValue(D,"sunShadowMap",o1.state.sunShadowMap,Ge),o1.state.directionalShadowMap.length>0&&s2.setValue(D,"directionalShadowMap",o1.state.directionalShadowMap,Ge),o1.state.spotShadowMap.length>0&&s2.setValue(D,"spotShadowMap",o1.state.spotShadowMap,Ge),o1.state.pointShadowMap.length>0&&s2.setValue(D,"pointShadowMap",o1.state.pointShadowMap,Ge)),z.isSkinnedMesh){s2.setOptional(D,z,"bindMatrix"),s2.setOptional(D,z,"bindMatrixInverse");let y2=z.skeleton;y2&&(y2.boneTexture===null&&y2.computeBoneTexture(),s2.setValue(D,"boneTexture",y2.boneTexture,Ge))}z.isBatchedMesh&&(s2.setOptional(D,z,"batchingTexture"),s2.setValue(D,"batchingTexture",z._matricesTexture,Ge),s2.setOptional(D,z,"batchingIdTexture"),s2.setValue(D,"batchingIdTexture",z._indirectTexture,Ge),s2.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&s2.setValue(D,"batchingColorTexture",z._colorsTexture,Ge));let N1=X.morphAttributes;if((N1.position!==void 0||N1.normal!==void 0||N1.color!==void 0)&&ne.update(z,X,e1),(Ct||we.receiveShadow!==z.receiveShadow)&&(we.receiveShadow=z.receiveShadow,s2.setValue(D,"receiveShadow",z.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&R.environment!==null&&(K2.envMapIntensity.value=R.environmentIntensity),K2.dfgLUT!==void 0&&(K2.dfgLUT.value=au()),Ct){if(s2.setValue(D,"toneMappingExposure",I.toneMappingExposure),we.needsLights&&ri(K2,Qt),E&&B.fog===!0&&de.refreshFogUniforms(K2,E),de.refreshMaterialUniforms(K2,B,xe,Ee,L.state.transmissionRenderTarget[S.id]),we.needsLights&&we.numLightProbeGrids>0){let y2=x,G2=0;for(let et of L.state.lightProbeGridArray)et.texture!==null&&(y2.textures[G2]=et.texture,y2.min[G2]=et.boundingBox.min,y2.max[G2]=et.boundingBox.max,y2.resolution[G2]=et.resolution,G2++);for(let et in y2)y2[et].length=G2;K2.probesSH.value=y2.textures,K2.probesMin.value=y2.min,K2.probesMax.value=y2.max,K2.probesResolution.value=y2.resolution}v0.upload(D,si(we),K2,Ge)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(v0.upload(D,si(we),K2,Ge),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&s2.setValue(D,"center",z.center),s2.setValue(D,"modelViewMatrix",z.modelViewMatrix),s2.setValue(D,"normalMatrix",z.normalMatrix),s2.setValue(D,"modelMatrix",z.matrixWorld),B.uniformsGroups!==void 0){let y2=B.uniformsGroups;for(let G2=0,et=y2.length;G2<et;G2++){let uc=y2[G2];Ae.update(uc,e1),Ae.bind(uc,e1)}}return e1}function ri(S,R){S.ambientLightColor.needsUpdate=R,S.lightProbe.needsUpdate=R,S.sunLights.needsUpdate=R,S.sunLightShadows.needsUpdate=R,S.directionalLights.needsUpdate=R,S.directionalLightShadows.needsUpdate=R,S.pointLights.needsUpdate=R,S.pointLightShadows.needsUpdate=R,S.spotLights.needsUpdate=R,S.spotLightShadows.needsUpdate=R,S.rectAreaLights.needsUpdate=R,S.hemisphereLights.needsUpdate=R}function k0(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(S,R,X){let B=ke.get(S);B.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),ke.get(S.texture).__webglTexture=R,ke.get(S.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:X,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,R){let X=ke.get(S);X.__webglFramebuffer=R,X.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(S,R=0,X=0){le=S,J=R,q=X;let B=null,z=!1,E=!1;if(S){let Z=ke.get(S);if(Z.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(D.FRAMEBUFFER,Z.__webglFramebuffer),ce.copy(S.viewport),ze.copy(S.scissor),Fe=S.scissorTest,_e.viewport(ce),_e.scissor(ze),_e.setScissorTest(Fe),K=-1;return}else if(Z.__webglFramebuffer===void 0)Ge.setupRenderTarget(S);else if(Z.__hasExternalTextures)Ge.rebindTextures(S,ke.get(S.texture).__webglTexture,ke.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ue=S.depthTexture;if(Z.__boundDepthTexture!==Ue){if(Ue!==null&&ke.has(Ue)&&(S.width!==Ue.image.width||S.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(S)}}let ie=S.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(E=!0);let ue=ke.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ue[R])?B=ue[R][X]:B=ue[R],z=!0):S.samples>0&&Ge.useMultisampledRTT(S)===!1?B=ke.get(S).__webglMultisampledFramebuffer:Array.isArray(ue)?B=ue[X]:B=ue,ce.copy(S.viewport),ze.copy(S.scissor),Fe=S.scissorTest}else ce.copy(Ie).multiplyScalar(xe).floor(),ze.copy(n2).multiplyScalar(xe).floor(),Fe=a2;if(X!==0&&(B=Y),_e.bindFramebuffer(D.FRAMEBUFFER,B)&&_e.drawBuffers(S,B),_e.viewport(ce),_e.scissor(ze),_e.setScissorTest(Fe),z){let Z=ke.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+R,Z.__webglTexture,X)}else if(E){let Z=R;for(let ie=0;ie<S.textures.length;ie++){let ue=ke.get(S.textures[ie]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ie,ue.__webglTexture,X,Z)}}else if(S!==null&&X!==0){let Z=ke.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Z.__webglTexture,X)}K=-1};function ci(S){let R=ke.get(S);return(R.__readFormat!==S.format||R.__readType!==S.type)&&(R.__readFormat=S.format,R.__readType=S.type,R.__formatReadable=h2.textureFormatReadable(S.format),R.__typeReadable=h2.textureTypeReadable(S.type)),R}this.readRenderTargetPixels=function(S,R,X,B,z,E,k,Z=0){if(!(S&&S.isWebGLRenderTarget)){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ie=ke.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&k!==void 0&&(ie=ie[k],Array.isArray(ie)&&(ie=ie[0])),ie){_e.bindFramebuffer(D.FRAMEBUFFER,ie);try{let ue=S.textures[Z],Ue=ue.format,Ye=ue.type;S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Z);let Ce=ci(ue);if(Ce.__formatReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=S.width-B&&X>=0&&X<=S.height-z&&D.readPixels(R,X,B,z,he.convert(Ue),he.convert(Ye),E)}finally{let ue=le!==null?ke.get(le).__webglFramebuffer:null;_e.bindFramebuffer(D.FRAMEBUFFER,ue)}}},this.readRenderTargetPixelsAsync=async function(S,R,X,B,z,E,k,Z=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ie=ke.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&k!==void 0&&(ie=ie[k],Array.isArray(ie)&&(ie=ie[0])),ie)if(R>=0&&R<=S.width-B&&X>=0&&X<=S.height-z){_e.bindFramebuffer(D.FRAMEBUFFER,ie);let ue=S.textures[Z],Ue=ue.format,Ye=ue.type;S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Z);let Ce=ci(ue);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let t2=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,t2),D.bufferData(D.PIXEL_PACK_BUFFER,E.byteLength,D.STREAM_READ),D.readPixels(R,X,B,z,he.convert(Ue),he.convert(Ye),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let R2=le!==null?ke.get(le).__webglFramebuffer:null;_e.bindFramebuffer(D.FRAMEBUFFER,R2);let g2=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Xo(D,g2,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,t2),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,E),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(t2),D.deleteSync(g2),E}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,R=null,X=0){let B=Math.pow(2,-X),z=Math.floor(S.image.width*B),E=Math.floor(S.image.height*B),k=R!==null?R.x:0,Z=R!==null?R.y:0;Ge.setTexture2D(S,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,k,Z,z,E),_e.unbindTexture()},this.copyTextureToTexture=function(S,R,X=null,B=null,z=0,E=0){let k,Z,ie,ue,Ue,Ye,Ce,t2,R2,g2=S.isCompressedTexture?S.mipmaps[E]:S.image;if(X!==null)k=X.max.x-X.min.x,Z=X.max.y-X.min.y,ie=X.isBox3?X.max.z-X.min.z:1,ue=X.min.x,Ue=X.min.y,Ye=X.isBox3?X.min.z:0;else{let s2=Math.pow(2,-z);k=Math.floor(g2.width*s2),Z=Math.floor(g2.height*s2),S.isDataArrayTexture?ie=g2.depth:S.isData3DTexture?ie=Math.floor(g2.depth*s2):ie=1,ue=0,Ue=0,Ye=0}B!==null?(Ce=B.x,t2=B.y,R2=B.z):(Ce=0,t2=0,R2=0);let u2=he.convert(R.format),Q2=he.convert(R.type),we;R.isData3DTexture?(Ge.setTexture3D(R,0),we=D.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(Ge.setTexture2DArray(R,0),we=D.TEXTURE_2D_ARRAY):(Ge.setTexture2D(R,0),we=D.TEXTURE_2D),_e.activeTexture(D.TEXTURE0),_e.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,R.flipY),_e.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),_e.pixelStorei(D.UNPACK_ALIGNMENT,R.unpackAlignment);let o1=_e.getParameter(D.UNPACK_ROW_LENGTH),o2=_e.getParameter(D.UNPACK_IMAGE_HEIGHT),Jt=_e.getParameter(D.UNPACK_SKIP_PIXELS),e1=_e.getParameter(D.UNPACK_SKIP_ROWS),oi=_e.getParameter(D.UNPACK_SKIP_IMAGES);_e.pixelStorei(D.UNPACK_ROW_LENGTH,g2.width),_e.pixelStorei(D.UNPACK_IMAGE_HEIGHT,g2.height),_e.pixelStorei(D.UNPACK_SKIP_PIXELS,ue),_e.pixelStorei(D.UNPACK_SKIP_ROWS,Ue),_e.pixelStorei(D.UNPACK_SKIP_IMAGES,Ye);let Ct=S.isDataArrayTexture||S.isData3DTexture,Qt=R.isDataArrayTexture||R.isData3DTexture;if(S.isDepthTexture){let s2=ke.get(S),K2=ke.get(R),N1=ke.get(s2.__renderTarget),y2=ke.get(K2.__renderTarget);_e.bindFramebuffer(D.READ_FRAMEBUFFER,N1.__webglFramebuffer),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,y2.__webglFramebuffer);for(let G2=0;G2<ie;G2++)Ct&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ke.get(S).__webglTexture,z,Ye+G2),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ke.get(R).__webglTexture,E,R2+G2)),D.blitFramebuffer(ue,Ue,ue+k,Ue+Z,Ce,t2,Ce+k,t2+Z,D.DEPTH_BUFFER_BIT,D.NEAREST);_e.bindFramebuffer(D.READ_FRAMEBUFFER,null),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||S.isRenderTargetTexture||ke.has(S)){let s2=ke.get(S),K2=ke.get(R);_e.bindFramebuffer(D.READ_FRAMEBUFFER,N),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,$);for(let N1=0;N1<ie;N1++)Ct?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,s2.__webglTexture,z,Ye+N1):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,s2.__webglTexture,z),Qt?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,K2.__webglTexture,E,R2+N1):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,K2.__webglTexture,E),z!==0?D.blitFramebuffer(ue,Ue,ue+k,Ue+Z,Ce,t2,Ce+k,t2+Z,D.COLOR_BUFFER_BIT,D.NEAREST):Qt?D.copyTexSubImage3D(we,E,Ce,t2,R2+N1,ue,Ue,k,Z):D.copyTexSubImage2D(we,E,Ce,t2,ue,Ue,k,Z);_e.bindFramebuffer(D.READ_FRAMEBUFFER,null),_e.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Qt?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(we,E,Ce,t2,R2,k,Z,ie,u2,Q2,g2.data):R.isCompressedArrayTexture?D.compressedTexSubImage3D(we,E,Ce,t2,R2,k,Z,ie,u2,g2.data):D.texSubImage3D(we,E,Ce,t2,R2,k,Z,ie,u2,Q2,g2):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,E,Ce,t2,k,Z,u2,Q2,g2.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,E,Ce,t2,g2.width,g2.height,u2,g2.data):D.texSubImage2D(D.TEXTURE_2D,E,Ce,t2,k,Z,u2,Q2,g2);_e.pixelStorei(D.UNPACK_ROW_LENGTH,o1),_e.pixelStorei(D.UNPACK_IMAGE_HEIGHT,o2),_e.pixelStorei(D.UNPACK_SKIP_PIXELS,Jt),_e.pixelStorei(D.UNPACK_SKIP_ROWS,e1),_e.pixelStorei(D.UNPACK_SKIP_IMAGES,oi),E===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&D.generateMipmap(we),_e.unbindTexture()},this.initRenderTarget=function(S){ke.get(S).__webglFramebuffer===void 0&&Ge.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ge.setTextureCube(S,0):S.isData3DTexture?Ge.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ge.setTexture2DArray(S,0):Ge.setTexture2D(S,0),_e.unbindTexture()},this.resetState=function(){J=0,q=0,le=null,_e.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return L1}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};function pr(n,e){if(e===Wa)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===M0||e===F3){let t=n.getIndex();if(t===null){let a=[],r=n.getAttribute("position");if(r!==void 0){for(let c=0;c<r.count;c++)a.push(c);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===M0)for(let a=1;a<=i;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function E6(n){let e=new Map,t=new Map,i=n.clone();return N6(n,i,function(s,a){e.set(a,s),t.set(s,a)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let a=s,r=e.get(s),c=r.skeleton.bones;a.skeleton=r.skeleton.clone(),a.bindMatrix.copy(r.bindMatrix),a.skeleton.bones=c.map(function(o){return t.get(o)}),a.bind(a.skeleton,a.bindMatrix)}),i}function N6(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)N6(n.children[i],e.children[i],t)}var os=class extends G1{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Sr(t)}),this.register(function(t){return new yr(t)}),this.register(function(t){return new br(t)}),this.register(function(t){return new Rr(t)}),this.register(function(t){return new Pr(t)}),this.register(function(t){return new Ir(t)}),this.register(function(t){return new Lr(t)}),this.register(function(t){return new Cr(t)}),this.register(function(t){return new wr(t)}),this.register(function(t){return new Tr(t)}),this.register(function(t){return new _r(t)}),this.register(function(t){return new Ar(t)}),this.register(function(t){return new zr(t)}),this.register(function(t){return new Nr(t)}),this.register(function(t){return new Er(t)}),this.register(function(t){return new vr(t)}),this.register(function(t){return new ls(t,Je.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new ls(t,Je.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Dr(t)})}load(e,t,i,s){let a=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let l=vt.extractUrlBase(e);r=vt.resolveURL(l,this.path)}else r=vt.extractUrlBase(e);this.manager.itemStart(e);let c=function(l){s?s(l):console.error(l),a.manager.itemError(e),a.manager.itemEnd(e)},o=new o0(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{a.parse(l,r,function(f){t(f),a.manager.itemEnd(e)},c)}catch(f){c(f)}},i,c)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let a,r={},c={},o=new TextDecoder;if(typeof e=="string")a=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===k6){try{r[Je.KHR_BINARY_GLTF]=new kr(e)}catch(u){s&&s(u);return}a=JSON.parse(r[Je.KHR_BINARY_GLTF].content)}else a=JSON.parse(o.decode(e));else a=e;if(a.asset===void 0||a.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Vr(a,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let u=this.pluginCallbacks[f](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[u.name]=u,r[u.name]=!0}if(a.extensionsUsed)for(let f=0;f<a.extensionsUsed.length;++f){let u=a.extensionsUsed[f],h=a.extensionsRequired||[];switch(u){case Je.KHR_MATERIALS_UNLIT:r[u]=new xr;break;case Je.KHR_DRACO_MESH_COMPRESSION:r[u]=new Fr(a,this.dracoLoader);break;case Je.KHR_TEXTURE_TRANSFORM:r[u]=new Ur;break;case Je.KHR_MESH_QUANTIZATION:r[u]=new Br;break;default:h.indexOf(u)>=0&&c[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(r),l.setPlugins(c),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,a){i.parse(e,t,s,a)})}};function cu(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function b2(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var Je={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vr=class{constructor(e){this.parser=e,this.name=Je.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let a=t[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let a=t.json,o=((a.extensions&&a.extensions[this.name]||{}).lights||[])[e],l,f=new Te(16777215);o.color!==void 0&&f.setRGB(o.color[0],o.color[1],o.color[2],h1);let u=o.range!==void 0?o.range:0;switch(o.type){case"directional":l=new Mt(f),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new p4(f),l.distance=u;break;case"spot":l=new S3(f),l.distance=u,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,l.angle=o.spot.outerConeAngle,l.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}return l.position.set(0,0,0),K1(l,o),o.intensity!==void 0&&(l.intensity=o.intensity),l.name=t.createUniqueName(o.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,a=i.json.nodes[e],c=(a.extensions&&a.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(o){return i._getNodeRef(t.cache,c,o)})}},xr=class{constructor(){this.name=Je.KHR_MATERIALS_UNLIT}getMaterialType(){return r1}extendParams(e,t,i){let s=[];e.color=new Te(1,1,1),e.opacity=1;let a=t.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){let r=a.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],h1),e.opacity=r[3]}a.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",a.baseColorTexture,z2))}return Promise.all(s)}},_r=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=b2(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Sr=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return b2(this.parser,e,this.name)!==null?X2:null}extendMaterialParams(e,t){let i=b2(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let a=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Le(a,a)}return Promise.all(s)}},yr=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return b2(this.parser,e,this.name)!==null?X2:null}extendMaterialParams(e,t){let i=b2(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},br=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_DISPERSION}getMaterialType(e){return b2(this.parser,e,this.name)!==null?X2:null}extendMaterialParams(e,t){let i=b2(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},zr=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return b2(this.parser,e,this.name)!==null?X2:null}extendMaterialParams(e,t){let i=b2(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},Lr=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SHEEN}getMaterialType(e){return b2(this.parser,e,this.name)!==null?X2:null}extendMaterialParams(e,t){let i=b2(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new Te(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let a=i.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],h1)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,z2)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},Cr=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return b2(this.parser,e,this.name)!==null?X2:null}extendMaterialParams(e,t){let i=b2(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},wr=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_VOLUME}getMaterialType(e){return b2(this.parser,e,this.name)!==null?X2:null}extendMaterialParams(e,t){let i=b2(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let a=i.attenuationColor||[1,1,1];return t.attenuationColor=new Te().setRGB(a[0],a[1],a[2],h1),Promise.all(s)}},Tr=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_IOR}getMaterialType(e){return b2(this.parser,e,this.name)!==null?X2:null}extendMaterialParams(e,t){let i=b2(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Ar=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_SPECULAR}getMaterialType(e){return b2(this.parser,e,this.name)!==null?X2:null}extendMaterialParams(e,t){let i=b2(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let a=i.specularColorFactor||[1,1,1];return t.specularColor=new Te().setRGB(a[0],a[1],a[2],h1),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,z2)),Promise.all(s)}},Er=class{constructor(e){this.parser=e,this.name=Je.EXT_MATERIALS_BUMP}getMaterialType(e){return b2(this.parser,e,this.name)!==null?X2:null}extendMaterialParams(e,t){let i=b2(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},Nr=class{constructor(e){this.parser=e,this.name=Je.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return b2(this.parser,e,this.name)!==null?X2:null}extendMaterialParams(e,t){let i=b2(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},Rr=class{constructor(e){this.parser=e,this.name=Je.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let a=s.extensions[this.name],r=t.options.ktx2Loader;if(!r){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,a.source,r)}},Pr=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;let r=a.extensions[t],c=s.images[r.source],o=i.textureLoader;if(c.uri){let l=i.options.manager.getHandler(c.uri);l!==null&&(o=l)}return i.loadTextureImage(e,r.source,o)}},Ir=class{constructor(e){this.parser=e,this.name=Je.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,a=s.textures[e];if(!a.extensions||!a.extensions[t])return null;let r=a.extensions[t],c=s.images[r.source],o=i.textureLoader;if(c.uri){let l=i.options.manager.getHandler(c.uri);l!==null&&(o=l)}return i.loadTextureImage(e,r.source,o)}},ls=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],a=this.parser.getDependency("buffer",s.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(c){let o=s.byteOffset||0,l=s.byteLength||0,f=s.count,u=s.byteStride,h=new Uint8Array(c,o,l);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(f,u,h,s.mode,s.filter).then(function(d){return d.buffer}):r.ready.then(function(){let d=new ArrayBuffer(f*u);return r.decodeGltfBuffer(new Uint8Array(d),f,u,h,s.mode,s.filter),d})})}else return null}},Dr=class{constructor(e){this.name=Je.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==E1.TRIANGLES&&l.mode!==E1.TRIANGLE_STRIP&&l.mode!==E1.TRIANGLE_FAN&&l.mode!==void 0)return null;let r=i.extensions[this.name].attributes,c=[],o={};for(let l in r)c.push(this.parser.getDependency("accessor",r[l]).then(f=>(o[l]=f,o[l])));return c.length<1?null:(c.push(this.parser.createNodeMesh(e)),Promise.all(c).then(l=>{let f=l.pop(),u=f.isGroup?f.children:[f],h=l[0].count,d=[];for(let p of u){let v=new $e,m=new U,g=new Z2,y=new U(1,1,1),T=new h4(p.geometry,p.material,h);for(let C=0;C<h;C++)o.TRANSLATION&&m.fromBufferAttribute(o.TRANSLATION,C),o.ROTATION&&g.fromBufferAttribute(o.ROTATION,C),o.SCALE&&y.fromBufferAttribute(o.SCALE,C),T.setMatrixAt(C,v.compose(m,g,y));let x=null;for(let C in o)if(C==="_COLOR_0"){let L=o[C];T.instanceColor=new ft(L.array,L.itemSize,L.normalized)}else if(C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"){if(x===null){let M=T.geometry;x=new E2,x.name=M.name;for(let b in M.attributes)x.setAttribute(b,M.attributes[b]);for(let b in M.morphAttributes)x.morphAttributes[b]=M.morphAttributes[b];M.index!==null&&x.setIndex(M.index),x.morphTargetsRelative=M.morphTargetsRelative;for(let b of M.groups)x.addGroup(b.start,b.count,b.materialIndex);M.boundingBox!==null&&(x.boundingBox=M.boundingBox.clone()),M.boundingSphere!==null&&(x.boundingSphere=M.boundingSphere.clone()),x.drawRange.start=M.drawRange.start,x.drawRange.count=M.drawRange.count,x.userData=Object.assign({},M.userData),T.geometry=x}let L=o[C];x.setAttribute(C,new ft(L.array,L.itemSize,L.normalized))}M2.prototype.copy.call(T,p),this.parser.assignFinalMaterial(T),d.push(T)}return f.isGroup?(f.clear(),f.add(...d),f):d[0]}))}},k6="glTF",V3=12,R6={JSON:1313821514,BIN:5130562},kr=class{constructor(e){this.name=Je.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,V3),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==k6)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-V3,a=new DataView(e,V3),r=0;for(;r<s;){let c=a.getUint32(r,!0);r+=4;let o=a.getUint32(r,!0);if(r+=4,o===R6.JSON){let l=new Uint8Array(e,V3+r,c);this.content=i.decode(l)}else if(o===R6.BIN){let l=V3+r;this.body=e.slice(l,l+c)}r+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Fr=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Je.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,a=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,c={},o={},l={};for(let f in r){let u=Hr[f]||f.toLowerCase();c[u]=r[f]}for(let f in e.attributes){let u=Hr[f]||f.toLowerCase();if(r[f]!==void 0){let h=i.accessors[e.attributes[f]],d=S0[h.componentType];l[u]=d.name,o[u]=h.normalized===!0}}return t.getDependency("bufferView",a).then(function(f){return new Promise(function(u,h){s.decodeDracoFile(f,function(d){for(let p in d.attributes){let v=d.attributes[p],m=o[p];m!==void 0&&(v.normalized=m)}u(d)},c,l,h1,h)})})}},Ur=class{constructor(){this.name=Je.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Br=class{constructor(){this.name=Je.KHR_MESH_QUANTIZATION}},fs=class extends H1{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s*3+s;for(let r=0;r!==s;r++)t[r]=i[a+r];return t}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,c=this.valueSize,o=c*2,l=c*3,f=s-t,u=(i-t)/f,h=u*u,d=h*u,p=e*l,v=p-l,m=-2*d+3*h,g=d-h,y=1-m,T=g-h+u;for(let x=0;x!==c;x++){let C=r[v+x+c],L=r[v+x+o]*f,M=r[p+x+c],b=r[p+x]*f;a[x]=y*C+T*L+m*M+g*b}return a}},ou=new Z2,Or=class extends fs{interpolate_(e,t,i,s){let a=super.interpolate_(e,t,i,s);return ou.fromArray(a).normalize().toArray(a),a}},E1={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},S0={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},P6={9728:T2,9729:F2,9984:Mn,9985:m0,9986:x4,9987:T1},I6={33071:z1,33648:Y4,10497:kt},mr={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Hr={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},$t={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},lu={CUBICSPLINE:void 0,LINEAR:o4,STEP:c4},gr={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function fu(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new C1({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:V1})),n.DefaultMaterial}function y4(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function K1(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function hu(n,e,t){let i=!1,s=!1,a=!1;for(let l=0,f=e.length;l<f;l++){let u=e[l];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(a=!0),i&&s&&a)break}if(!i&&!s&&!a)return Promise.resolve(n);let r=[],c=[],o=[];for(let l=0,f=e.length;l<f;l++){let u=e[l];if(i){let h=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;r.push(h)}if(s){let h=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;c.push(h)}if(a){let h=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;o.push(h)}}return Promise.all([Promise.all(r),Promise.all(c),Promise.all(o)]).then(function(l){let f=l[0],u=l[1],h=l[2];return i&&(n.morphAttributes.position=f),s&&(n.morphAttributes.normal=u),a&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function uu(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function du(n){let e,t=n.extensions&&n.extensions[Je.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Mr(t.attributes):e=n.indices+":"+Mr(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Mr(n.targets[i]);return e}function Mr(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Gr(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function pu(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var mu=new $e,Vr=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new cu,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,a=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let c=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(c)===!0;let o=c.match(/Version\/(\d+)/);s=i&&o?parseInt(o[1],10):-1,a=c.indexOf("Firefox")>-1,r=a?c.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||a&&r<98?(this.textureLoader=new x3(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new y3(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new o0(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(r){let c={scene:r[0][s.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:s.asset,parser:i,userData:{}};return y4(a,c,s),K1(c,s),Promise.all(i._invokeAll(function(o){return o.afterRoot&&o.afterRoot(c)})).then(function(){for(let o of c.scenes)o.updateMatrixWorld();e(c)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,a=t.length;s<a;s++){let r=t[s].joints;for(let c=0,o=r.length;c<o;c++)e[r[c]].isBone=!0}for(let s=0,a=e.length;s<a;s++){let r=e[s];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(i[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),a=(r,c)=>{let o=this.associations.get(r);o!=null&&this.associations.set(c,o);for(let[l,f]of r.children.entries())a(f,c.children[l])};return a(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let a=e(t[s]);a&&i.push(a)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(a){return a.loadNode&&a.loadNode(t)});break;case"mesh":s=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(a,r){return i.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Je.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(a,r){i.load(vt.resolveURL(t.uri,s.path),a,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,a=t.byteOffset||0;return i.slice(a,a+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let r=mr[s.type],c=S0[s.componentType],o=s.normalized===!0,l=new c(s.count*r);return Promise.resolve(new w2(l,r,o))}let a=[];return s.bufferView!==void 0?a.push(this.getDependency("bufferView",s.bufferView)):a.push(null),s.sparse!==void 0&&(a.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(a).then(function(r){let c=r[0],o=mr[s.type],l=S0[s.componentType],f=l.BYTES_PER_ELEMENT,u=f*o,h=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,v,m;if(d&&d!==u){let g=Math.floor(h/d),y="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,T=t.cache.get(y);T||(v=new l(c,g*d,s.count*d/f),T=new f4(v,d/f),t.cache.add(y,T)),m=new Ut(T,o,h%d/f,p)}else c===null?v=new l(s.count*o):v=new l(c,h,s.count*o),m=new w2(v,o,p);if(s.sparse!==void 0){let g=mr.SCALAR,y=S0[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,x=s.sparse.values.byteOffset||0,C=new y(r[1],T,s.sparse.count*g),L=new l(r[2],x,s.sparse.count*o);c!==null&&(m=new w2(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let M=0,b=C.length;M<b;M++){let F=C[M];if(m.setX(F,L[M*o]),o>=2&&m.setY(F,L[M*o+1]),o>=3&&m.setZ(F,L[M*o+2]),o>=4&&m.setW(F,L[M*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,i=this.options,a=t.textures[e].source,r=t.images[a],c=this.textureLoader;if(r.uri){let o=i.manager.getHandler(r.uri);o!==null&&(c=o)}return this.loadTextureImage(e,a,c)}loadTextureImage(e,t,i){let s=this,a=this.json,r=a.textures[e],c=a.images[t],o=(c.uri||c.bufferView)+":"+r.sampler;if(this.textureCache[o])return this.textureCache[o];let l=this.loadImageSource(t,i).then(function(f){f.flipY=!1,f.name=r.name||c.name||"",f.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(f.name=c.uri);let h=(a.samplers||{})[r.sampler]||{};return f.magFilter=P6[h.magFilter]||F2,f.minFilter=P6[h.minFilter]||T1,f.wrapS=I6[h.wrapS]||kt,f.wrapT=I6[h.wrapT]||kt,f.generateMipmaps=!f.isCompressedTexture&&f.minFilter!==T2&&f.minFilter!==F2,s.associations.set(f,{textures:e}),f}).catch(function(){return null});return this.textureCache[o]=l,l}loadImageSource(e,t){let i=this,s=this.json,a=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let r=s.images[e],c=self.URL||self.webkitURL,o=r.uri||"",l=!1,f;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)f=i.getDependency("bufferView",r.bufferView).then(function(h){return new Promise(function(d,p){t.parse(h,d,p)})});else{if(r.bufferView!==void 0)o=i.getDependency("bufferView",r.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:r.mimeType});return o=c.createObjectURL(d),o});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");f=Promise.resolve(o).then(function(h){return new Promise(function(d,p){let v=d;t.isImageBitmapLoader===!0&&(v=function(m){let g=new U2(m);g.needsUpdate=!0,d(g)}),t.load(vt.resolveURL(h,a.path),v,void 0,p)})})}let u=f.then(function(h){return l===!0&&c.revokeObjectURL(o),K1(h,r),h.userData.mimeType=r.mimeType||pu(r.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),h});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let a=this;return this.getDependency("texture",i.index).then(function(r){if(!r)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(r=r.clone(),r.channel=i.texCoord),a.extensions[Je.KHR_TEXTURE_TRANSFORM]){let c=i.extensions!==void 0?i.extensions[Je.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let o=a.associations.get(r);r=a.extensions[Je.KHR_TEXTURE_TRANSFORM].extendTexture(r,c),a.associations.set(r,o)}}return s!==void 0&&(r.colorSpace=s),e[t]=r,r})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,a=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let c="PointsMaterial:"+i.uuid,o=this.cache.get(c);o||(o=new Ht,a1.prototype.copy.call(o,i),o.color.copy(i.color),o.map=i.map,o.sizeAttenuation=!1,this.cache.add(c,o)),i=o}else if(e.isLine){let c="LineBasicMaterial:"+i.uuid,o=this.cache.get(c);o||(o=new a0,a1.prototype.copy.call(o,i),o.color.copy(i.color),o.map=i.map,this.cache.add(c,o)),i=o}if(s||a||r){let c="ClonedMaterial:"+i.uuid+":";s&&(c+="derivative-tangents:"),a&&(c+="vertex-colors:"),r&&(c+="flat-shading:");let o=this.cache.get(c);o||(o=i.clone(),a&&(o.vertexColors=!0),r&&(o.flatShading=!0),s&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(c,o),this.associations.set(o,this.associations.get(i))),i=o}e.material=i}getMaterialType(){return C1}loadMaterial(e){let t=this,i=this.json,s=this.extensions,a=i.materials[e],r,c={},o=a.extensions||{},l=[];if(o[Je.KHR_MATERIALS_UNLIT]){let u=s[Je.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),l.push(u.extendParams(c,a,t))}else{let u=a.pbrMetallicRoughness||{};if(c.color=new Te(1,1,1),c.opacity=1,Array.isArray(u.baseColorFactor)){let h=u.baseColorFactor;c.color.setRGB(h[0],h[1],h[2],h1),c.opacity=h[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(c,"map",u.baseColorTexture,z2)),c.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,c.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(c,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(c,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,c)})))}a.doubleSided===!0&&(c.side=w1);let f=a.alphaMode||gr.OPAQUE;if(f===gr.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,f===gr.MASK&&(c.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&r!==r1&&(l.push(t.assignTexture(c,"normalMap",a.normalTexture)),c.normalScale=new Le(1,1),a.normalTexture.scale!==void 0)){let u=a.normalTexture.scale;c.normalScale.set(u,u)}if(a.occlusionTexture!==void 0&&r!==r1&&(l.push(t.assignTexture(c,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&r!==r1){let u=a.emissiveFactor;c.emissive=new Te().setRGB(u[0],u[1],u[2],h1)}return a.emissiveTexture!==void 0&&r!==r1&&l.push(t.assignTexture(c,"emissiveMap",a.emissiveTexture,z2)),Promise.all(l).then(function(){let u=new r(c);return a.name&&(u.name=a.name),K1(u,a),t.associations.set(u,{materials:e}),a.extensions&&y4(s,u,a),u})}createUniqueName(e){let t=d2.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function a(c){return i[Je.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,t).then(function(o){return D6(o,c,t)})}let r=[];for(let c=0,o=e.length;c<o;c++){let l=e[c],f=du(l),u=s[f];if(u)r.push(u.promise);else{let h;l.extensions&&l.extensions[Je.KHR_DRACO_MESH_COMPRESSION]?h=a(l):h=D6(new E2,l,t),l.mode===E1.TRIANGLE_STRIP?h=h.then(d=>pr(d,F3)):l.mode===E1.TRIANGLE_FAN&&(h=h.then(d=>pr(d,M0))),s[f]={primitive:l,promise:h},r.push(h)}}return Promise.all(r)}loadMesh(e){let t=this,i=this.json,s=this.extensions,a=i.meshes[e],r=a.primitives,c=[];for(let o=0,l=r.length;o<l;o++){let f=r[o].material===void 0?fu(this.cache):this.getDependency("material",r[o].material);c.push(f)}return c.push(t.loadGeometries(r)),Promise.all(c).then(async function(o){let l=o.slice(0,o.length-1),f=o[o.length-1],u=[];for(let d=0,p=f.length;d<p;d++){let v=f[d],m=r[d],g,y=l[d];if(m.mode===E1.TRIANGLES||m.mode===E1.TRIANGLE_STRIP||m.mode===E1.TRIANGLE_FAN||m.mode===void 0){let T=a.isSkinnedMesh===!0,x=v.hasAttribute("skinIndex")&&v.hasAttribute("skinWeight");T&&x===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=T&&x?new c3(v,y):new f2(v,y),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===E1.LINES)g=new l3(v,y);else if(m.mode===E1.LINE_STRIP)g=new u4(v,y);else if(m.mode===E1.LINE_LOOP)g=new f3(v,y);else if(m.mode===E1.POINTS)g=new d4(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&uu(g,a),g.name=t.createUniqueName(a.name||"mesh_"+e),K1(g,a),m.extensions&&y4(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return a.extensions&&y4(s,u[0],a),u[0];let h=new f1;a.extensions&&y4(s,h,a),t.associations.set(h,{meshes:e});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new L2(is.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new gt(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),K1(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,a=t.joints.length;s<a;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let a=s.pop(),r=s,c=[],o=[];for(let l=0,f=r.length;l<f;l++){let u=r[l];if(u){c.push(u);let h=new $e;a!==null&&h.fromArray(a.array,l*16),o.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new o3(c,o)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],a=s.name?s.name:"animation_"+e,r=[],c=[],o=[],l=[],f=[];for(let u=0,h=s.channels.length;u<h;u++){let d=s.channels[u],p=s.samplers[d.sampler],v=d.target,m=v.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,y=s.parameters!==void 0?s.parameters[p.output]:p.output;v.node!==void 0&&(r.push(this.getDependency("node",m)),c.push(this.getDependency("accessor",g)),o.push(this.getDependency("accessor",y)),l.push(p),f.push(v))}return Promise.all([Promise.all(r),Promise.all(c),Promise.all(o),Promise.all(l),Promise.all(f)]).then(function(u){let h=u[0],d=u[1],p=u[2],v=u[3],m=u[4],g=[];for(let T=0,x=h.length;T<x;T++){let C=h[T],L=d[T],M=p[T],b=v[T],F=m[T];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let I=i._createAnimationTracks(C,L,M,b,F);if(I)for(let P=0;P<I.length;P++)g.push(I[P])}let y=new v3(a,void 0,g);return K1(y,s),y})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(a){let r=i._getNodeRef(i.meshCache,s.mesh,a);return s.weights!==void 0&&r.traverse(function(c){if(c.isMesh)for(let o=0,l=s.weights.length;o<l;o++)c.morphTargetInfluences[o]=s.weights[o]}),r})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],a=i._loadNodeShallow(e),r=[],c=s.children||[];for(let l=0,f=c.length;l<f;l++)r.push(i.getDependency("node",c[l]));let o=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([a,Promise.all(r),o]).then(function(l){let f=l[0],u=l[1],h=l[2];h!==null&&f.traverse(function(d){d.isSkinnedMesh&&d.bind(h,mu)});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);if(f.userData.pivot!==void 0&&u.length>0){let d=f.userData.pivot,p=u[0];f.pivot=new U().fromArray(d),f.position.x-=d[0],f.position.y-=d[1],f.position.z-=d[2],p.position.set(0,0,0),delete f.userData.pivot}return f})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let a=t.nodes[e],r=a.name?s.createUniqueName(a.name):"",c=[],o=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return o&&c.push(o),a.camera!==void 0&&c.push(s.getDependency("camera",a.camera).then(function(l){return s._getNodeRef(s.cameraCache,a.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){c.push(l)}),this.nodeCache[e]=Promise.all(c).then(function(l){let f;if(a.isBone===!0?f=new n0:l.length>1?f=new f1:l.length===1?f=l[0]:f=new M2,f!==l[0])for(let u=0,h=l.length;u<h;u++)f.add(l[u]);if(a.name&&(f.userData.name=a.name,f.name=r),K1(f,a),a.extensions&&y4(i,f,a),a.matrix!==void 0){let u=new $e;u.fromArray(a.matrix),f.applyMatrix4(u)}else a.translation!==void 0&&f.position.fromArray(a.translation),a.rotation!==void 0&&f.quaternion.fromArray(a.rotation),a.scale!==void 0&&f.scale.fromArray(a.scale);if(!s.associations.has(f))s.associations.set(f,{});else if(a.mesh!==void 0&&s.meshCache.refs[a.mesh]>1){let u=s.associations.get(f);s.associations.set(f,{...u})}return s.associations.get(f).nodes=e,f}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,a=new f1;i.name&&(a.name=s.createUniqueName(i.name)),K1(a,i),i.extensions&&y4(t,a,i);let r=i.nodes||[],c=[];for(let o=0,l=r.length;o<l;o++)c.push(s.getDependency("node",r[o]));return Promise.all(c).then(function(o){for(let f=0,u=o.length;f<u;f++){let h=o[f];h.parent!==null?a.add(E6(h)):a.add(h)}let l=f=>{let u=new Map;for(let[h,d]of s.associations)(h instanceof a1||h instanceof U2)&&u.set(h,d);return f.traverse(h=>{let d=s.associations.get(h);d!=null&&u.set(h,d)}),u};return s.associations=l(a),a})}_createAnimationTracks(e,t,i,s,a){let r=[],c=e.name?e.name:e.uuid,o=[];function l(d){d.morphTargetInfluences&&o.push(d.name?d.name:d.uuid)}$t[a.path]===$t.weights?(l(e),e.isGroup&&e.children.forEach(l)):o.push(c);let f;switch($t[a.path]){case $t.weights:f=dt;break;case $t.rotation:f=pt;break;case $t.translation:case $t.scale:f=Wt;break;default:i.itemSize===1?f=dt:f=Wt;break}let u=s.interpolation!==void 0?lu[s.interpolation]:o4,h=this._getArrayFromAccessor(i);for(let d=0,p=o.length;d<p;d++){let v=new f(o[d]+"."+$t[a.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(v),r.push(v)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Gr(t.constructor),s=new Float32Array(t.length);for(let a=0,r=t.length;a<r;a++)s[a]=t[a]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof pt?Or:fs;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function gu(n,e,t){let i=e.attributes,s=new s1;if(i.POSITION!==void 0){let c=t.json.accessors[i.POSITION],o=c.min,l=c.max;if(o!==void 0&&l!==void 0){if(s.set(new U(o[0],o[1],o[2]),new U(l[0],l[1],l[2])),c.normalized){let f=Gr(S0[c.componentType]);s.min.multiplyScalar(f),s.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let a=e.targets;if(a!==void 0){let c=new U,o=new U;for(let l=0,f=a.length;l<f;l++){let u=a[l];if(u.POSITION!==void 0){let h=t.json.accessors[u.POSITION],d=h.min,p=h.max;if(d!==void 0&&p!==void 0){if(o.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),o.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),o.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),h.normalized){let v=Gr(S0[h.componentType]);o.multiplyScalar(v)}c.max(o)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(c)}n.boundingBox=s;let r=new u1;s.getCenter(r.center),r.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=r}function D6(n,e,t){let i=e.attributes,s=[];function a(r,c){return t.getDependency("accessor",r).then(function(o){n.setAttribute(c,o)})}for(let r in i){let c=Hr[r]||r.toLowerCase();c in n.attributes||s.push(a(i[r],c))}if(e.indices!==void 0&&!n.index){let r=t.getDependency("accessor",e.indices).then(function(c){n.setIndex(c)});s.push(r)}return Ze.workingColorSpace!==h1&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ze.workingColorSpace}" not supported.`),K1(n,e),gu(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?hu(n,e.targets,t):n})}var hs=class extends Ft{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Gt;e.deleteAttribute("uv");let t=new C1({side:j2}),i=new C1,s=new p4(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let a=new f2(e,t);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let r=new h4(e,i,6),c=new M2;c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),c.updateMatrix(),r.setMatrixAt(0,c.matrix),c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),c.updateMatrix(),r.setMatrixAt(1,c.matrix),c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),c.updateMatrix(),r.setMatrixAt(2,c.matrix),c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),c.updateMatrix(),r.setMatrixAt(3,c.matrix),c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),c.updateMatrix(),r.setMatrixAt(4,c.matrix),c.position.set(-2.193,-.369,-5.547),c.rotation.set(0,.516,0),c.scale.set(3.875,3.487,2.986),c.updateMatrix(),r.setMatrixAt(5,c.matrix),this.add(r);let o=new f2(e,y0(50));o.position.set(-16.116,14.37,8.208),o.scale.set(.1,2.428,2.739),this.add(o);let l=new f2(e,y0(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let f=new f2(e,y0(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let u=new f2(e,y0(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let h=new f2(e,y0(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);let d=new f2(e,y0(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function y0(n){return new g3({color:0,emissive:16777215,emissiveIntensity:n})}var b0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var S1=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Mu=new gt(-1,1,1,-1,0,1),Wr=class extends E2{constructor(){super(),this.setAttribute("position",new S2([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new S2([0,2,0,0,2,0],2))}},vu=new Wr,Kt=class{constructor(e){this._mesh=new f2(vu,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Mu)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var us=class extends S1{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof q2?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=yt.clone(e.uniforms),this.material=new q2({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Kt(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var W3=class extends S1{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,c;this.inverse?(r=0,c=1):(r=1,c=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),a.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),a.buffers.stencil.setClear(c),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(s.EQUAL,1,4294967295),a.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),a.buffers.stencil.setLocked(!0)}},ds=class extends S1{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ps=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Le);this._width=i.width,this._height=i.height,t=new A2(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:B2}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new us(b0),this.copyPass.material.blending=xt,this.timer=new b3}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,a=this.passes.length;s<a;s++){let r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),r.needsSwap){if(i){let c=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(c.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(c.EQUAL,1,4294967295)}this.swapBuffers()}W3!==void 0&&(r instanceof W3?i=!0:r instanceof ds&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ms=class extends S1{constructor(e,t,i=null,s=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Te}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}};var F6={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Te(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var z0=class n extends S1{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Le(e.x,e.y):new Le(256,256),this.clearColor=new Te(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new A2(a,r,{type:B2,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let u=new A2(a,r,{type:B2,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+f,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let h=new A2(a,r,{type:B2,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+f,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),a=Math.round(a/2),r=Math.round(r/2)}let c=F6;this.highPassUniforms=yt.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new q2({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Le(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=yt.clone(b0.uniforms),this.blendMaterial=new q2({uniforms:this.copyUniforms,vertexShader:b0.vertexShader,fragmentShader:b0.fragmentShader,premultipliedAlpha:!0,blending:qt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Te,this._oldClearAlpha=1,this._basic=new r1,this._fsQuad=new Kt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,s),this.renderTargetsVertical[a].setSize(i,s),this.separableBlurMaterials[a].uniforms.invSize.value=new Le(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let c=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=c.texture,this.separableBlurMaterials[o].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),c=this.renderTargetsVertical[o];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(i*i))/i);let s=[],a=[];for(let r=1;r<e;r+=2){let c=t[r],o=r+1<e?t[r+1]:0,l=c+o;s.push((r*c+(r+1)*o)/l),a.push(l)}return new q2({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Le(.5,.5)},direction:{value:new Le(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:a}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new q2({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};z0.BlurDirectionX=new Le(1,0);z0.BlurDirectionY=new Le(0,1);var q3={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var gs=class extends S1{constructor(){super(),this.isOutputPass=!0,this.uniforms=yt.clone(q3.uniforms),this.material=new c0({name:q3.name,uniforms:this.uniforms,vertexShader:q3.vertexShader,fragmentShader:q3.fragmentShader}),this._fsQuad=new Kt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ze.getTransfer(this._outputColorSpace)===r2&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===L3?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===C3?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===w3?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===T3?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===E3?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===M4?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===A3&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var U6={prefix:"fas",iconName:"chess-queen",icon:[512,512,[9819],"f445","M256 80a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM5.5 185L128 384 71.8 454.3c-5 6.3-7.8 14.1-7.8 22.2 0 19.6 15.9 35.5 35.5 35.5l312.9 0c19.6 0 35.5-15.9 35.5-35.5 0-8.1-2.7-15.9-7.8-22.2L384 384 506.5 185c3.6-5.9 5.5-12.7 5.5-19.6l0-.6c0-20.3-16.5-36.8-36.8-36.8-7.3 0-14.4 2.2-20.4 6.2l-16.9 11.3c-12.7 8.5-29.6 6.8-40.4-4l-34.1-34.1C356.1 100.1 346.2 96 336 96s-20.1 4.1-27.3 11.3l-30.1 30.1c-12.5 12.5-32.8 12.5-45.3 0l-30.1-30.1C196.1 100.1 186.2 96 176 96s-20.1 4.1-27.3 11.3l-34.1 34.1c-10.8 10.8-27.7 12.5-40.4 4L57.3 134.2c-6.1-4-13.2-6.2-20.4-6.2-20.3 0-36.8 16.5-36.8 36.8l0 .6c0 6.9 1.9 13.7 5.5 19.6z"]};var B6={prefix:"fas",iconName:"chess-pawn",icon:[384,512,[9823],"f443","M192-32c66.3 0 120 53.7 120 120 0 27-8.9 51.9-24 72 17.7 0 32 14.3 32 32s-14.3 32-32 32l-10.7 0 26.7 160 56.2 70.3c5 6.3 7.8 14.1 7.8 22.2 0 19.6-15.9 35.5-35.5 35.5L51.5 512c-19.6 0-35.5-15.9-35.5-35.5 0-8.1 2.7-15.9 7.8-22.2L80 384 106.7 224 96 224c-17.7 0-32-14.3-32-32s14.3-32 32-32c-15.1-20.1-24-45-24-72 0-66.3 53.7-120 120-120z"]};var O6={prefix:"fas",iconName:"chess-bishop",icon:[320,512,[9821],"f43a","M64 384L48.3 368.3C17.4 337.4 0 295.4 0 251.7 0 213.1 13.5 175.8 38.2 146.1L106.7 64 96 64C78.3 64 64 49.7 64 32S78.3 0 96 0L224 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-10.7 0 47.6 57.1-85.9 85.9c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l82.3-82.3c18.7 27.3 28.7 59.7 28.7 93 0 43.7-17.4 85.7-48.3 116.6L256 384 312.2 454.3c5 6.3 7.8 14.1 7.8 22.2 0 19.6-15.9 35.5-35.5 35.5L35.5 512c-19.6 0-35.5-15.9-35.5-35.5 0-8.1 2.7-15.9 7.8-22.2L64 384z"]};var H6={prefix:"fas",iconName:"chess-rook",icon:[384,512,[9820],"f447","M0 32L0 133.5c0 17 6.7 33.3 18.7 45.3L64 224 64 384 7.8 454.3C2.7 460.6 0 468.4 0 476.5 0 496.1 15.9 512 35.5 512l312.9 0c19.6 0 35.5-15.9 35.5-35.5 0-8.1-2.7-15.9-7.8-22.2l-56.2-70.3 0-160 45.3-45.3c12-12 18.7-28.3 18.7-45.3L384 32c0-17.7-14.3-32-32-32L320 0c-17.7 0-32 14.3-32 32l0 32-48 0 0-32c0-17.7-14.3-32-32-32L176 0c-17.7 0-32 14.3-32 32l0 32-48 0 0-32C96 14.3 81.7 0 64 0L32 0C14.3 0 0 14.3 0 32z"]};var G6={prefix:"fas",iconName:"chess-king",icon:[448,512,[9818],"f43f","M224-32c17.7 0 32 14.3 32 32l0 32 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 64 153.8 0c21.1 0 38.2 17.1 38.2 38.2 0 6.4-1.6 12.7-4.7 18.3L352 384 408.2 454.3c5 6.3 7.8 14.1 7.8 22.2 0 19.6-15.9 35.5-35.5 35.5L67.5 512c-19.6 0-35.5-15.9-35.5-35.5 0-8.1 2.7-15.9 7.8-22.2L96 384 4.7 216.6C1.6 210.9 0 204.6 0 198.2 0 177.1 17.1 160 38.2 160l153.8 0 0-64-32 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-32c0-17.7 14.3-32 32-32z"]};var V6={prefix:"fas",iconName:"chess-knight",icon:[384,512,[9822],"f441","M192-32c106 0 192 86 192 192l0 133.5c0 17-6.8 33.2-18.7 45.2L320 384 370.8 434.7c8.5 8.5 13.2 20 13.2 32 0 25-20.3 45.2-45.2 45.3L45.3 512c-25 0-45.2-20.3-45.2-45.3 0-12 4.8-23.5 13.2-32L64 384 64 349.4c0-18.7 8.2-36.4 22.3-48.6l89.7-76.8-48 0-12.1 12.1c-12.7 12.7-30 19.9-48 19.9-37.5 0-67.9-30.4-67.9-67.9l0-8.7c0-22.8 8.2-44.9 23.1-62.3L96 32 96 0c0-17.7 14.3-32 32-32l64 0zM160 72a24 24 0 1 0 0 48 24 24 0 1 0 0-48z"]};var xs=.66,W6=1.25,Xr=4.36,xu=.6,_u=1.6,Su=1.9,yu=5.5,q6=Math.PI*2,K6=new U(1,0,0),bu=new U(0,1,0),zu=new Z2().setFromAxisAngle(K6,-Math.PI/2),Ms=new Z2,X6=new Z2,b4=new L2,qr=new U,Y6=[];for(let n of[-1,1])for(let e of[-1,1])Y6.push([n*Xr,0,e*Xr],[n*4,Su,e*4]);var vs=(n,e,t)=>Math.min(t,Math.max(e,n)),$6=n=>n-q6*Math.round(n/q6);function Ss(n,e){return n==="gegenueber"?{gier:0,kipp:e==="w"?xs:-xs}:n==="weitergeben"?{gier:e==="w"?0:Math.PI,kipp:xs}:null}function Z6(n,{gier:e,kipp:t,abstand:i,mitteX:s=0,mitteZ:a=0}){Ms.setFromAxisAngle(bu,e),X6.setFromAxisAngle(K6,t),Ms.multiply(X6),n.position.set(0,i,0).applyQuaternion(Ms),n.position.x+=s,n.position.z+=a,n.quaternion.copy(Ms).multiply(zu),n.updateMatrixWorld(!0)}function Lu(n,{gier:e,kipp:t,abstand:i,fovGrad:s,aspekt:a}){return b4.fov=s,b4.aspect=a,b4.near=.1,b4.far=1e3,b4.updateProjectionMatrix(),Z6(b4,{gier:e,kipp:t,abstand:i}),qr.set(n[0],n[1],n[2]).project(b4),[qr.x,qr.y]}function Cu(n,e,t,i,s,a=0){let r=-1+2*i.unten/s+.01,c=1-2*i.oben/s-.01,o=u=>Y6.every(h=>{let[d,p]=Lu(h,{gier:a,kipp:t,abstand:u,fovGrad:e,aspekt:n});return Math.abs(d)<=.985&&p>=r&&p<=c}),l=6,f=160;for(let u=0;u<22;u++){let h=(l+f)/2;o(h)?f=h:l=h}return f}var _s=class{gier=0;kipp=xs;zoom=1;mitteX=0;mitteZ=0;#e=null;#t=.03;setzeZiel(e){this.#e=e?{gier:e.gier,kipp:e.kipp}:null}drehe(e,t){this.#e=null,this.gier=$6(this.gier-e*.006),this.kipp=vs(this.kipp-t*.005,-W6,W6)}zoome(e){this.zoom=vs(this.zoom*e,xu,_u),this.#i()}verschiebe(e,t){let i=this.#t,s=Math.cos(this.gier),a=Math.sin(this.gier),r=t*i/Math.max(.35,Math.cos(this.kipp));this.mitteX+=-e*i*s+r*-a,this.mitteZ+=-e*i*-a+r*-s,this.#i()}zuruecksetzen(){this.zoom=1,this.mitteX=0,this.mitteZ=0}update(e){if(!this.#e)return!1;let t=$6(this.#e.gier-this.gier),i=this.#e.kipp-this.kipp;if(Math.abs(t)<.002&&Math.abs(i)<.002)return this.gier=this.#e.gier,this.kipp=this.#e.kipp,this.#e=null,!1;let s=1-Math.exp(-e*yu);return this.gier+=t*s,this.kipp+=i*s,!0}anwenden(e,t,i,s){let a=Cu(t,e.fov,this.kipp,i,s,this.gier)/this.zoom;this.#t=2*Math.tan(e.fov*Math.PI/360)*a/s,Z6(e,{gier:this.gier,kipp:this.kipp,abstand:a,mitteX:this.mitteX,mitteZ:this.mitteZ})}#i(){if(this.zoom<=1){this.mitteX=0,this.mitteZ=0;return}let e=Xr*(1-1/this.zoom)+.3;this.mitteX=vs(this.mitteX,-e,e),this.mitteZ=vs(this.mitteZ,-e,e)}};var j6={p:"Bauer",r:"Turm",n:"Springer",b:"Laeufer",q:"Dame",k:"Koenig"},wu={p:B6,r:H6,n:V6,b:O6,q:U6,k:G6},J6=.4,Tu=.2,Au=30,Q6=280,Eu=150,el=.16,Nu=-.8,L0=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,ys={w:{fell:7824629,fellGlanz:12167935,stoff:3089556,stoffGlanz:8353008,glut:10124287},b:{fell:11115172,fellGlanz:15129055,stoff:16747054,stoffGlanz:16761994,glut:16751173}},Ru={FeldHell:{color:11906283,roughness:.5},FeldDunkel:{color:2499384,roughness:.45},Rahmen:{color:1184280,roughness:.4},Sockel:{color:1381659,roughness:.5},Gold:{color:15909198,roughness:.3,metalness:1},AkzentCyan:{color:4376814,roughness:.4},AkzentOrange:{color:16751173,roughness:.5},AkzentPink:{color:14830550,roughness:.4},Charcoal:{color:2105642,roughness:.5},Weiss:{color:16777215,roughness:.6},Schrift:{color:16775147,roughness:.5,emissive:16775147,emissiveIntensity:.9}},Pu=["Inlay","Neon"],Iu=[[0,16751173],[.32,14830550],[.62,7824629],[1,3116287]],$r={an:{glut:3.3,neon:2.9},aus:{glut:2.4,neon:1.25}},Kr={staerke:.55,radius:.5,schwelle:1.6};function C0(n){return{x:n.charCodeAt(0)-97-3.5,z:3.5-(Number(n[1])-1)}}function Du(n,e){let t=Math.floor(n+4),i=Math.floor(4-e);return t<0||t>7||i<0||i>7?null:"abcdefgh"[t]+(i+1)}var ku=n=>n<.5?2*n*n:1-(-2*n+2)**2/2,tl=n=>1+2.7*(Math.min(1,n)-1)**3+1.7*(Math.min(1,n)-1)**2,Fu=n=>n<.55?(n/.55)**2:n<.82?1-.18*Math.sin((n-.55)/.27*Math.PI):1-.06*Math.sin((n-.82)/.18*Math.PI);function Yr(n,e,t=.5,i=.5){let s=document.createElement("canvas");s.width=s.height=n;let a=s.getContext("2d"),r=a.createRadialGradient(n/2,n*t,0,n/2,n*t,n*i);for(let[o,l]of e)r.addColorStop(o,l);a.fillStyle=r,a.fillRect(0,0,n,n);let c=new r0(s);return c.colorSpace=z2,c}var Zr=class{rig=new _s;rand={oben:56,unten:56};#e;#t;#i=new Ft;#n=new L2(Au,1,.5,300);#a={};#h={};#v=[];#u={};#E={};#x=!0;#s=new Map;#d=new f1;#_=new f1;#k={feld:[],punkt:[],ring:[]};#p=[];#l=[];#N=null;#m=null;#r=!1;#z=!0;#R=!1;#L=0;#S=0;#f=1;#c=1;#y=1;#C=new z3;#F=new x1(new U(0,1,0),0);#U=new U;#P;#o;constructor(e){this.#e=e;let t=new as({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"});t.setClearColor(0,0),t.toneMapping=M4,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=m4,this.#t=t;let i=new x0(t);this.#i.environment=i.fromScene(new hs,.04).texture,this.#i.environmentIntensity=.5,i.dispose(),this.#i.background=Yr(256,[[0,"#2c2950"],[.5,"#191827"],[1,"#0c0c12"]],.46,.74);let s=new Mt(16774890,2.9);s.position.set(-6,11,1.5);let a=new Mt(12568831,.55);a.position.set(7,6,-2),this.#i.add(a),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),Object.assign(s.shadow.camera,{left:-7,right:7,top:7,bottom:-7,near:2,far:30}),s.shadow.bias=-5e-4,s.shadow.normalBias=.03,s.shadow.radius=3,this.#i.add(s,this.#d,this.#_);let r=new f2(new Vt(13,13).rotateX(-Math.PI/2),new r1({map:Yr(128,[[0,"rgba(126,104,255,0.6)"],[.6,"rgba(126,104,255,0.34)"],[.8,"rgba(110,90,240,0.1)"],[1,"rgba(110,90,240,0)"]]),transparent:!0,depthWrite:!1,blending:qt}));r.position.y=-.36,this.#i.add(r)}async lade(e){let t=await fetch(e);if(!t.ok)throw new Error(`Modelldatei nicht gefunden (${t.status})`);let{glb:i}=await t.json(),s=Uint8Array.from(atob(i),o=>o.charCodeAt(0)),a=await new os().parseAsync(s.buffer,""),r=new Set;a.scene.traverse(o=>{if(!o.isMesh)return;o.castShadow=!0,o.receiveShadow=!0;let l=Ru[o.material.name];l&&!r.has(o.material)&&(o.material.color.setHex(l.color),o.material.roughness=l.roughness,o.material.metalness=l.metalness??0,o.material.emissive.setHex(l.emissive??0),o.material.emissiveIntensity=l.emissiveIntensity??1,r.add(o.material))});let c=a.scene.getObjectByName("Brett");if(!c)throw new Error("Brett fehlt in der Modelldatei");c.position.set(0,0,0),c.traverse(o=>{o.castShadow=!1,o.isMesh&&Pu.includes(o.material.name)&&this.#B(o)}),this.#i.add(c);for(let[o,l]of Object.entries(j6)){let f=a.scene.getObjectByName(l);if(!f)throw new Error(`Figur ${l} fehlt in der Modelldatei`);f.position.set(0,0,0),this.#a[o]=f,this.#E[o]=new s1().setFromObject(f).max.y}this.#O();for(let o of["w","b"]){let l=ys[o];this.#h[o]={Fell:new X2({color:l.fell,roughness:.72,sheen:1,sheenRoughness:.45,sheenColor:l.fellGlanz,name:"Fell"}),Stoff:new X2({color:l.stoff,roughness:.6,sheen:.8,sheenRoughness:.5,sheenColor:l.stoffGlanz,name:"Stoff"}),Glut:new C1({color:l.glut,emissive:l.glut,emissiveIntensity:$r.aus.glut,roughness:.4,name:"Glut"})}}this.#W(),this.#b(this.#r)}#B(e){let t=e.geometry.attributes.position,i=new Float32Array(t.count*3),s=Iu.map(([r,c])=>[r,new Te(c)]),a=new Te;for(let r=0;r<t.count;r++){let c=Math.min(1,Math.max(0,(t.getZ(r)+4.4)/8.8)),o=1;for(;o<s.length-1&&c>s[o][0];)o++;let[l,f]=s[o-1],[u,h]=s[o];a.copy(f).lerp(h,(c-l)/(u-l)),a.multiplyScalar(1/Math.max(a.r,a.g,a.b)),i.set([a.r,a.g,a.b],r*3)}e.geometry.setAttribute("color",new w2(i,3)),e.material=new r1({vertexColors:!0,name:e.material.name}),e.receiveShadow=!1,this.#v.push(e.material)}set glanz(e){if(this.#r=!!e&&this.#z,this.#r&&!this.#m)try{let t=this.#t.extensions;if(!t.has("EXT_color_buffer_float")&&!t.has("EXT_color_buffer_half_float"))throw new Error("keine HDR-Zwischenbilder");let i=new A2(1,1,{type:B2,samples:4}),s=new ps(this.#t,i);s.addPass(new ms(this.#i,this.#n));let a=new z0(new Le(1,1),Kr.staerke,Kr.radius,Kr.schwelle),r=a.materialHighPassFilter,c=r.fragmentShader.replace("luminance( texel.xyz )","max( texel.x, max( texel.y, texel.z ) )");if(c===r.fragmentShader)throw new Error("Helligkeitsfilter von three.js hat sich ge\xE4ndert");r.fragmentShader=c,r.needsUpdate=!0,s.addPass(a),s.addPass(new gs),s.setPixelRatio(this.#y),s.setSize(this.#f,this.#c),this.#m=s}catch(t){console.warn("Leuchteffekt nicht verf\xFCgbar:",t),this.#z=!1,this.#r=!1}this.#b(this.#r),this.anfordern()}get glanz(){return this.#r}#b(e){let t=e?$r.an:$r.aus;for(let i of this.#v)i.color.setScalar(t.neon);for(let i of Object.values(this.#h))i.Glut.emissiveIntensity=t.glut}#O(){let e={w:["#8f7fff","#4b3bc4"],b:["#ffae63","#c4601a"]};for(let t of["w","b"]){this.#u[t]={};for(let[i,s]of Object.entries(wu)){let r=document.createElement("canvas");r.width=r.height=128;let c=r.getContext("2d"),o=c.createLinearGradient(0,0,0,128);o.addColorStop(0,e[t][0]),o.addColorStop(1,e[t][1]),c.beginPath(),c.arc(128/2,128/2,128/2-5,0,Math.PI*2),c.fillStyle=o,c.fill(),c.lineWidth=6,c.strokeStyle="rgba(16,16,24,0.9)",c.stroke();let[l,f,,,u]=s.icon,h=128*.56/Math.max(l,f);c.save(),c.translate(128/2-l*h/2,128/2-f*h/2),c.scale(h,h),c.fillStyle="#ffffff",c.shadowColor="rgba(0,0,0,0.35)",c.shadowBlur=8,c.fill(new Path2D(Array.isArray(u)?u.join(" "):u)),c.restore();let d=new r0(r);d.colorSpace=z2,d.anisotropy=4,this.#u[t][i]=new i0({map:d,depthTest:!1,depthWrite:!1,transparent:!0,toneMapped:!1})}}}set symbole(e){this.#x=!!e;for(let t of this.#s.values())t.userData.symbol&&(t.userData.symbol.visible=this.#x);this.anfordern()}get symbole(){return this.#x}#I(e,t){let i=this.#a[e].clone(!0);i.traverse(c=>{let o=c.isMesh&&this.#h[t][c.material.name];o&&(c.material=o)});let s=(t==="b"?Math.PI:0)+(e==="n"?Nu:0);i.rotation.y=s;let a=new f1;a.add(i);let r=new r3(this.#u[t][e]);return r.scale.setScalar(J6),r.position.y=this.#E[e]+Tu+J6/2,r.renderOrder=10,r.raycast=()=>{},r.visible=this.#x,a.add(r),a.userData={typ:e,farbe:t,feld:null,koerper:i,dreh:s,symbol:r},a}#H(e){let t=this.#I(e.typ,e.farbe);t.userData.feld=e.feld,this.#D(t),this.#d.add(t),this.#s.set(e.feld,t)}#D(e){let t=C0(e.userData.feld);e.position.set(t.x,0,t.z),e.scale.set(1,1,1),e.quaternion.identity(),e.userData.koerper.rotation.set(0,e.userData.dreh,0)}abgleichen(e){this.#V();for(let i of this.#l.filter(s=>s.figur))this.#w(i);let t=new Map(e.map(i=>[i.feld,i]));for(let[i,s]of this.#s){let a=t.get(i);!a||a.typ!==s.userData.typ||a.farbe!==s.userData.farbe?(this.#d.remove(s),this.#s.delete(i)):this.#D(s)}for(let i of e)this.#s.has(i.feld)||this.#H(i);for(let i of[...this.#d.children])this.#s.get(i.userData.feld)!==i&&this.#d.remove(i);this.anfordern()}stand(){return[...this.#s.entries()].map(([e,t])=>({feld:e,typ:t.userData.typ,farbe:t.userData.farbe}))}spieleZug(e){let t=this.#s.get(e.von);if(!t)return Promise.resolve();let i=e.geschlagen?this.#s.get(e.geschlagen.feld):null,s=e.rochade?this.#s.get(e.rochade.turmVon):null;for(let T of[t,i,s])T&&this.#T(T);let a=t.position.clone(),r=C0(e.nach),c=r.x-a.x,o=r.z-a.z,l=Math.hypot(c,o),f=e.typ==="n",u=f?1:Math.min(4,Math.max(1,Math.round(l/1.7))),h=L0?f?.75:.14:f?.85:.24,d=f?Q6+130:Q6+55*l,p=L0?0:Eu,v=new U(o,0,-c).normalize(),m=s?.position.clone(),g=s?C0(e.rochade.turmNach):null,y=!1;return this.#G(d+p,T=>{let x=T*(d+p),C=Math.min(1,x/d),L=ku(C),M=L0?Math.sin(Math.PI*C):C<1?Math.sin(Math.PI*(L*u%1)):0;if(t.position.set(a.x+c*L,a.y*(1-L)+h*M,a.z+o*L),!L0){let b=p?Math.min(1,Math.max(0,(x-d)/p)):1,F=C<1?1+.08*M-.14*(1-M)**4*Math.min(1,C/.12):1-.14*(1-b)**2*Math.cos(1.5*Math.PI*b),I=1/Math.sqrt(F);t.scale.set(I,F,I),t.quaternion.setFromAxisAngle(v,.2*Math.sin(Math.PI*C))}if(s&&s.position.set(m.x+(g.x-m.x)*L,.22*Math.sin(Math.PI*C),m.z+(g.z-m.z)*L),i){let b=Math.min(1,Math.max(0,(C-.68)/.32));if(i.scale.set(1+.45*b,Math.max(.02,1-b),1+.45*b),b>.35&&!y){y=!0;let F=ys[i.userData.farbe];this.#A(i.position,[F.fell,F.glut,16777215],26,2.4)}}},()=>{i&&(this.#d.remove(i),this.#s.delete(e.geschlagen.feld)),this.#s.delete(e.von),t.userData.feld=e.nach,this.#s.set(e.nach,t),s&&(this.#s.delete(e.rochade.turmVon),s.userData.feld=e.rochade.turmNach,this.#s.set(e.rochade.turmNach,s))})}#G(e,t,i){return new Promise(s=>{this.#p.push({start:performance.now(),dauer:e,schritt:t,ende:i,fertig:s}),this.anfordern()})}#V(){for(let e of this.#p.splice(0))e.schritt(1),e.ende?.(),e.fertig()}get beschaeftigt(){return this.#p.length>0}#g(e,t,{figur:i=null,art:s="",ende:a=null}={}){L0||(i&&this.#T(i),this.#l.push({start:performance.now(),dauer:e,schritt:t,ende:a,figur:i,art:s}),this.anfordern())}#w(e){let t=this.#l.indexOf(e);t<0||(this.#l.splice(t,1),e.ende?.())}#T(e,t=null){for(let i of this.#l.filter(s=>s.figur===e&&(!t||s.art===t)))this.#w(i)}wackle(e){let t=this.#s.get(e);if(!t||this.beschaeftigt)return;let i=t.userData.koerper;this.#g(480,s=>{t.position.y=el*tl(s*1.8),i.rotation.z=.17*Math.sin(s*Math.PI*5)*(1-s),t.scale.setScalar(1+.07*Math.sin(Math.PI*Math.min(1,s*2.2)))},{figur:t,art:"wahl",ende:()=>{i.rotation.z=0,t.scale.setScalar(1)}})}zittere(e){let t=e&&this.#s.get(e);if(!t)return;let i=C0(e).x;this.#g(560,s=>{t.position.x=i+.06*Math.sin(s*Math.PI*11)*(1-s)},{figur:t,ende:()=>{t.position.x=i}})}juble(e){for(let i of this.#s.values())if(i.userData.farbe===e){let s=Math.random()*.22,a=.3+Math.random()*.22;this.#g(2800,r=>{let c=Math.max(0,(r-s)/(1-s)),o=Math.abs(Math.sin(c*Math.PI*5))*(1-.55*c);i.position.y=a*o;let l=1+.07*o-.1*(1-Math.min(1,o*3))*(c>0&&c<1?1:0);i.scale.set(1/Math.sqrt(l),l,1/Math.sqrt(l))},{figur:i,ende:()=>{i.position.y=0,i.scale.setScalar(1)}})}else if(i.userData.typ==="k"){let s=i.position.x>0?1:-1,a=new U(0,0,1);this.#g(900,r=>{i.quaternion.setFromAxisAngle(a,s*1.47*Fu(r))},{figur:i})}let t=ys[e];for(let[i,s]of[[-2.2,0],[2.2,0],[0,-2.2],[0,2.2]])this.#A(new U(i,.4,s),[t.fell,t.glut,15909198,16777215],34,4.6,1300)}verwandle(e){let t=this.#s.get(e);t&&(this.#A(t.position,[15909198,16777215,ys[t.userData.farbe].glut],30,2.6,800),this.#g(460,i=>{t.scale.setScalar(.25+.75*tl(i))},{figur:t,ende:()=>t.scale.setScalar(1)}))}#A(e,t,i,s,a=700){if(L0)return;this.#N??=Yr(64,[[0,"rgba(255,255,255,1)"],[.35,"rgba(255,255,255,0.75)"],[1,"rgba(255,255,255,0)"]]);let r=new Float32Array(i*3),c=new Float32Array(i*3),o=new Float32Array(i*3),l=new Te;for(let v=0;v<i;v++){let m=Math.random()*Math.PI*2,g=.35+Math.random()*.65,y=s*(.45+Math.random()*.75);r.set([e.x+(Math.random()-.5)*.3,e.y+.25+Math.random()*.5,e.z+(Math.random()-.5)*.3],v*3),c.set([Math.cos(m)*y*(1-g*.5),y*g*1.3,Math.sin(m)*y*(1-g*.5)],v*3),l.setHex(t[v%t.length]).multiplyScalar(1.6),o.set([l.r,l.g,l.b],v*3)}let f=new E2,u=new w2(r.slice(),3);f.setAttribute("position",u),f.setAttribute("color",new w2(o,3));let h=new Ht({size:.2,map:this.#N,vertexColors:!0,transparent:!0,depthWrite:!1,blending:qt}),d=new d4(f,h);d.frustumCulled=!1,this.#i.add(d);let p=a/1e3;this.#g(a,v=>{let m=v*p;for(let g=0;g<i*3;g+=3)u.array[g]=r[g]+c[g]*m,u.array[g+1]=Math.max(.03,r[g+1]+c[g+1]*m-4.2*m*m),u.array[g+2]=r[g+2]+c[g+2]*m;u.needsUpdate=!0,h.opacity=1-v*v,h.size=.2*(1-.45*v)},{ende:()=>{this.#i.remove(d),f.dispose(),h.dispose()}})}#W(){let e=i=>i.rotateX(-Math.PI/2),t=(i,s)=>new r1({color:i,opacity:s,transparent:!0,depthWrite:!1,toneMapped:!1});this.#P={feld:e(new Vt(1,1)),punkt:e(new p3(.17,28)),ring:e(new m3(.4,.485,40))},this.#o={letzter:t(16751173,.34),gewaehlt:t(4376814,.5),schach:t(16731469,.62),punkt:t(4376814,.9),ring:t(16751173,.95),zielFeld:t(4376814,.26),schlagFeld:t(16751173,.3)}}#M(e,t,i,s){let a=this.#k[e],r=a.find(o=>!o.visible)??(()=>{let o=new f2(this.#P[e],t);return o.renderOrder=2,a.push(o),this.#_.add(o),o})(),c=C0(i);r.material=t,r.position.set(c.x,s,c.z),r.visible=!0}versteckeMarken(){for(let e of this.#_.children)e.visible=!1;this.anfordern()}markiere({gewaehlt:e=null,ziele:t=[],letzter:i=null,schach:s=null}={}){for(let a of this.#_.children)a.visible=!1;if(!this.beschaeftigt)for(let[a,r]of this.#s)a!==e&&this.#T(r,"wahl"),r.position.y=a===e?el:0;i&&(this.#M("feld",this.#o.letzter,i.von,.004),this.#M("feld",this.#o.letzter,i.nach,.004)),s&&this.#M("feld",this.#o.schach,s,.006),e&&this.#M("feld",this.#o.gewaehlt,e,.008);for(let a of t)this.#M("feld",a.schlag?this.#o.schlagFeld:this.#o.zielFeld,a.nach,.01),this.#M(a.schlag?"ring":"punkt",a.schlag?this.#o.ring:this.#o.punkt,a.nach,.014);this.anfordern()}feldBei(e,t){let i=this.#e.getBoundingClientRect(),s=new Le((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1);this.#C.setFromCamera(s,this.#n);let a=null,r=this.#C.intersectObjects(this.#d.children,!0)[0];if(r){let l=r.object;for(;l&&!l.userData.feld;)l=l.parent;a=l?.userData.feld??null}let c=this.#C.ray.intersectPlane(this.#F,this.#U),o=c?Du(c.x,c.z):null;return{figur:a,boden:o}}bildpunkt(e,t=0){let i=C0(e),s=new U(i.x,t,i.z).project(this.#n),a=this.#e.getBoundingClientRect();return{x:a.left+(s.x+1)/2*a.width,y:a.top+(1-s.y)/2*a.height}}groesse(e,t,i){this.#f=Math.max(1,e),this.#c=Math.max(1,t),this.#y=Math.min(i||1,2),this.#t.setPixelRatio(this.#y),this.#t.setSize(this.#f,this.#c,!1),this.#m?.setPixelRatio(this.#y),this.#m?.setSize(this.#f,this.#c),this.#n.aspect=this.#f/this.#c,this.#n.updateProjectionMatrix(),this.zeichne()}anfordern(){this.#L||(this.#L=requestAnimationFrame(this.#q))}#q=e=>{this.#L=0;let t=this.#S===0?.016:Math.min(.25,(e-this.#S)/1e3);this.#S=e;let i=this.rig.update(t),s=performance.now();for(let a of[...this.#p]){let r=Math.min(1,(s-a.start)/a.dauer);a.schritt(r),r>=1&&(this.#p.splice(this.#p.indexOf(a),1),a.ende?.(),a.fertig())}for(let a of[...this.#l]){if(!this.#l.includes(a))continue;let r=Math.min(1,(s-a.start)/a.dauer);a.schritt(r),r>=1&&this.#w(a)}i||=this.#p.length>0||this.#l.length>0,this.zeichne(),i?this.anfordern():this.#S=0};zeichne(){this.rig.anwenden(this.#n,this.#f/this.#c,this.rand,this.#c),this.#r&&this.#m&&(this.#m.render(),!this.#R&&this.#f>8&&this.#c>8&&(this.#R=!0,this.#X()&&(console.warn("Leuchteffekt liefert kein Bild \u2013 abgeschaltet."),this.#z=!1,this.glanz=!1))),this.#r||this.#t.render(this.#i,this.#n)}#X(){try{this.#t.setRenderTarget(null);let e=this.#t.getContext(),t=new Uint8Array(4),i=0;for(let[s,a]of[[.5,.5],[.25,.3],[.75,.3],[.3,.75],[.7,.7],[.5,.2]])e.readPixels(Math.floor(e.drawingBufferWidth*s),Math.floor(e.drawingBufferHeight*a),1,1,e.RGBA,e.UNSIGNED_BYTE,t),i+=t[0]+t[1]+t[2];return i===0}catch{return!1}}symbolbilder(e=144){let t=this.#t,i={b:this.#f,h:this.#c,dpr:t.getPixelRatio()};this.#b(!1),t.setPixelRatio(1),t.setSize(e,e,!1);let s=new Ft;s.environment=this.#i.environment,s.environmentIntensity=1;let a=new Mt(16777215,2.2);a.position.set(-3,5,-4),s.add(a);let r=new L2(20,1,.1,60),c={w:{},b:{}},o=new s1,l=new U,f=new U;for(let u of["w","b"])for(let h of Object.keys(j6)){let d=this.#I(h,u);d.userData.symbol.visible=!1,d.userData.koerper.rotation.y=h==="n"?.25:0,s.add(d),o.setFromObject(d).getCenter(l),o.getSize(f);let p=Math.max(f.y,f.x*1.15)*.56/Math.tan(r.fov*Math.PI/360);r.position.set(l.x-p*.38,l.y+p*.3,l.z-p*.87),r.lookAt(l),t.render(s,r),c[u][h]=this.#e.toDataURL("image/png"),s.remove(d)}return t.setPixelRatio(i.dpr),t.setSize(i.b,i.h,!1),this.#b(this.#r),c}};async function il(n,e){let t=new Zr(n);return await t.lade(e),t}function nl(n,e){let t=new Map,i=null,s=!1,a=!1,r=null,c=0,o=null,l=()=>{let[u,h]=[...t.values()];return{abstand:Math.hypot(u.x-h.x,u.y-h.y),mitte:{x:(u.x+h.x)/2,y:(u.y+h.y)/2}}};n.addEventListener("pointerdown",u=>{u.pointerType==="mouse"&&u.button!==0||(n.setPointerCapture?.(u.pointerId),t.set(u.pointerId,{x:u.clientX,y:u.clientY}),t.size===1?(i={x:u.clientX,y:u.clientY,zeit:performance.now()},s=!1,a=!1):(a=!0,t.size===2&&({abstand:c,mitte:o}=l())))}),n.addEventListener("pointermove",u=>{let h=t.get(u.pointerId);if(!h)return;let d=u.clientX-h.x,p=u.clientY-h.y;if(h.x=u.clientX,h.y=u.clientY,t.size===1&&!a)!s&&Math.hypot(u.clientX-i.x,u.clientY-i.y)>10&&(s=!0),s&&e.ziehen(d,p);else if(t.size===2){let{abstand:v,mitte:m}=l();c>0&&v>0&&e.zoom(v/c),e.verschieben(m.x-o.x,m.y-o.y),c=v,o=m}});let f=u=>{if(!t.delete(u.pointerId)||t.size>0||u.type==="pointercancel"||!(!s&&!a&&i&&performance.now()-i.zeit<450))return;let d=performance.now();if(r&&d-r.zeit<320&&Math.hypot(u.clientX-r.x,u.clientY-r.y)<36){r=null,e.doppeltipp(u.clientX,u.clientY);return}r={x:u.clientX,y:u.clientY,zeit:d},e.tipp(u.clientX,u.clientY)};n.addEventListener("pointerup",f),n.addEventListener("pointercancel",f),n.addEventListener("wheel",u=>{u.preventDefault(),e.zoom(Math.exp(-u.deltaY*.0015))},{passive:!1}),n.addEventListener("contextmenu",u=>u.preventDefault())}var bt=class n{#e;#t=null;#i=0;#n;constructor(e,t=()=>performance.now()){this.minuten=e,this.#n=t,this.#e={w:e*6e4,b:e*6e4}}get aktiv(){return this.minuten>0}get laeuft(){return this.#t}#a(){if(!this.#t)return;let e=this.#n();this.#e[this.#t]=Math.max(0,this.#e[this.#t]-(e-this.#i)),this.#i=e}starte(e){this.aktiv&&(this.#a(),this.#t=e,this.#i=this.#n())}halte(){this.#a(),this.#t=null}rest(e){let t=this.#t===e?this.#n()-this.#i:0;return Math.max(0,this.#e[e]-t)}abgelaufen(){return this.aktiv?["w","b"].find(e=>this.rest(e)<=0)??null:null}zustand(){return{minuten:this.minuten,rest:{w:this.rest("w"),b:this.rest("b")}}}static aus(e,t){let i=a=>typeof a=="number"&&Number.isFinite(a)&&a>=0;if(!e||!i(e.minuten)||!e.rest||!i(e.rest.w)||!i(e.rest.b))return null;let s=new n(e.minuten,t);return s.#e={w:e.rest.w,b:e.rest.b},s}};function sl(n){if(n<1e4)return`0:0${Math.floor(n/1e3)},${Math.floor(n%1e3/100)}`;let e=Math.ceil(n/1e3);return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`}function al(n=()=>performance.now(),e=1e3){let t=n(),i=0;return()=>{let s=n();return i+=Math.min(Math.max(0,s-t),e),t=s,i}}var jr={w:"Violett",b:"Orange"},rl={q:"Dame",r:"Turm",b:"L\xE4ufer",n:"Springer",p:"Bauer",k:"K\xF6nig"},Uu=[["gegenueber","Gegen\xFCber sitzen","Die Kamera kippt zum Spieler am Zug."],["weitergeben","Handy weitergeben","Das Brett dreht sich nach jedem Zug."],["frei","Freie Ansicht","Die Kamera bleibt, wo du sie hindrehst."]],Bu=[["mensch","2 Spieler"],["leicht","Leicht"],["mittel","Mittel"],["schwer","Schwer"]],Ou={leicht:"leicht",mittel:"mittel",schwer:"schwer"},Hu=[[0,"Aus"],[5,"5 Min"],[10,"10 Min"],[15,"15 Min"]],Gu="Gegen den Computer bleibt die Ansicht auf deiner Seite.",cl={zurueck:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg>',menue:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'};function ol(n){return`<div class="leiste" id="leiste-${n}">
    <div class="wer"><span class="punkt"></span><div><div class="name">${jr[n]}</div><div class="lage" data-rolle="lage"></div></div></div>
    <div class="beute" data-rolle="beute" aria-label="Geschlagene Figuren"></div><span class="plus" data-rolle="plus"></span>
    <span class="uhr" data-rolle="uhr" aria-label="Bedenkzeit ${jr[n]}" hidden></span>
    <button class="knopf" data-rolle="zurueck" aria-label="Zug zur\xFCck">${cl.zurueck}</button>
    <button class="knopf" data-rolle="menue" aria-label="Men\xFC">${cl.menue}</button>
  </div>`}var ll=(n,e)=>`<div class="chips" role="group">${e.map(([t,i])=>`<button data-${n}="${t}" aria-pressed="false">${i}</button>`).join("")}</div>`;function fl(n,e){n.innerHTML=`${ol("b")}${ol("w")}
  <div class="schleier" id="menue"><div class="karte" role="dialog" aria-label="Men\xFC">
    <h2>Men\xFC</h2>
    <div class="gruppe">Online mit Freunden</div>
    <div data-nur-lokal>
      <div class="zeile"><button class="taste haupt" data-rolle="online-neu">Online-Partie erstellen</button></div>
      <form class="code-zeile" data-rolle="code-form" autocomplete="off">
        <input data-rolle="code-feld" inputmode="text" autocapitalize="characters" spellcheck="false" maxlength="80" placeholder="Code oder Link" aria-label="Code oder Link der Partie">
        <button class="taste" type="submit">Beitreten</button>
      </form>
    </div>
    <div data-nur-online hidden>
      <p class="hinweis" data-rolle="online-info"></p>
      <div class="zeile"><button class="taste haupt" data-rolle="einladen">Freund einladen</button><button class="taste" data-rolle="aufgeben">Aufgeben</button></div>
      <div data-rolle="aufgeben-frage" hidden><p>Wirklich aufgeben?</p>
        <div class="zeile"><button class="taste gefahr" data-rolle="aufgeben-ja">Ja, aufgeben</button><button class="taste" data-rolle="aufgeben-nein">Weiterspielen</button></div></div>
      <div class="zeile" style="margin-top:8px"><button class="taste" data-rolle="online-verlassen">Online verlassen</button></div>
    </div>
    <div class="gruppe">Partie</div>
    <div class="zeile" data-rolle="neu-zeile"><button class="taste" data-rolle="neu">Neue Partie</button><button class="taste" data-rolle="zuege">Zugliste</button></div>
    <div data-rolle="neu-frage" hidden><p>Die laufende Partie verwerfen?</p>
      <div class="zeile"><button class="taste gefahr" data-rolle="neu-ja">Ja, neu beginnen</button><button class="taste" data-rolle="neu-nein">Abbrechen</button></div></div>
    <div data-nur-lokal>
    <div class="gruppe">Gegner</div>
    ${ll("gegner",Bu)}
    <p class="hinweis" data-rolle="gegner-hinweis"></p>
    <div class="gruppe">Bedenkzeit je Seite</div>
    ${ll("uhr",Hu)}
    </div>
    <div class="gruppe">Ansicht</div>
    <div class="wahl" data-nur-lokal>${Uu.map(([x,C,L])=>`<button data-ansicht="${x}" aria-pressed="false">${C}<small>${L}</small></button>`).join("")}</div>
    <p class="hinweis" data-rolle="ansicht-hinweis" hidden>${Gu}</p>
    <div class="zeile" style="margin-top:8px"><button class="taste" data-rolle="ansicht-reset">Ansicht zur\xFCcksetzen</button></div>
    <div class="gruppe">Sonstiges</div>
    <div class="zeile"><button class="taste" data-rolle="ton"></button><button class="taste" data-rolle="symbole"></button><button class="taste" data-rolle="glanz"></button><button class="taste" data-rolle="vollbild">Vollbild</button></div>
    <div class="zeile" style="margin-top:14px"><button class="taste haupt" data-rolle="schliessen">Weiterspielen</button></div>
    <p class="hinweis klein">Schachsymbole: Font Awesome Free, Lizenz CC BY 4.0 (fontawesome.com)</p>
  </div></div>
  <div class="schleier" id="zuege"><div class="karte" role="dialog" aria-label="Zugliste">
    <h2>Zugliste</h2><p data-rolle="zuege-leer">Noch kein Zug gespielt.</p>
    <ol class="zugliste" data-rolle="zuege-liste"></ol>
    <div class="zeile" style="margin-top:14px"><button class="taste haupt" data-rolle="zuege-zu">Schlie\xDFen</button></div>
  </div></div>
  <div class="schleier" id="einladung"><div class="karte" role="dialog" aria-label="Freund einladen">
    <h2>Freund einladen</h2>
    <p>Schick deinem Freund diesen Link. Er \xF6ffnet ihn im Browser \u2013 auf dem iPhone in Safari \u2013 und spielt Orange. Ein Konto braucht er nicht.</p>
    <div class="code-gross" data-rolle="code"></div>
    <div class="link-text" data-rolle="link"></div>
    <div class="zeile"><button class="taste haupt" data-rolle="teilen">Link teilen</button><button class="taste" data-rolle="kopieren">Link kopieren</button></div>
    <p class="hinweis" data-rolle="teilen-status" aria-live="polite"></p>
    <div class="zeile" style="margin-top:12px"><button class="taste" data-rolle="einladung-zu">Fertig</button></div>
  </div></div>
  <div class="schleier" id="meldung"><div class="karte" role="alertdialog" aria-label="Hinweis">
    <h2></h2><p></p>
    <div class="zeile"><button class="taste haupt" data-rolle="meldung-zu">OK</button></div>
  </div></div>
  <div class="schleier" id="umwandlung"><div class="karte" role="dialog" aria-label="Bauernumwandlung">
    <h2>Umwandlung</h2><p>In welche Figur soll sich der Bauer verwandeln?</p><div class="figuren"></div>
  </div></div>
  <div class="schleier" id="ende"><div class="karte" role="dialog" aria-label="Spielende">
    <h2></h2><p></p>
    <div class="zeile"><button class="taste haupt" data-rolle="ende-neu">Neue Partie</button><button class="taste" data-rolle="ende-zu">Brett ansehen</button></div>
  </div></div>`;let t=(x,C=n)=>C.querySelector(x),i={w:t("#leiste-w"),b:t("#leiste-b")},s=t("#menue"),a=t("#zuege"),r=t("#umwandlung"),c=t("#ende"),o=t("#einladung"),l=t("#meldung"),f=null,u=null,h=()=>!f?.online&&(f?.gegner??"mensch")==="mensch",d=x=>{s.classList.toggle("kopfueber",x),s.classList.add("offen"),e.menue?.(!0)},p=()=>{s.classList.contains("offen")&&(s.classList.remove("offen"),t("[data-rolle=neu-frage]",s).hidden=!0,t("[data-rolle=neu-zeile]",s).hidden=!1,t("[data-rolle=aufgeben-frage]",s).hidden=!0,e.menue?.(!1))};function v(){let x=f?.zuege??[];t("[data-rolle=zuege-leer]",a).hidden=x.length>0;let C=t("[data-rolle=zuege-liste]",a);C.innerHTML=x.map(L=>`<li><span class="nr">${L.nr}.</span><span>${L.w}</span><span>${L.b}</span></li>`).join(""),a.classList.toggle("kopfueber",s.classList.contains("kopfueber")),p(),a.classList.add("offen"),C.scrollTop=C.scrollHeight}for(let x of["w","b"])t("[data-rolle=zurueck]",i[x]).addEventListener("click",()=>e.zurueck()),t("[data-rolle=menue]",i[x]).addEventListener("click",()=>{d(x==="b"&&f?.modus==="gegenueber"&&h())});s.addEventListener("click",x=>{if(x.target===s)return p();let C=x.target.closest("button");if(!C)return;let L=C.dataset;if(L.ansicht)return e.ansicht(L.ansicht);if(L.gegner)return e.gegner(L.gegner);if(L.uhr)return e.uhr(Number(L.uhr));switch(L.rolle){case"neu":f?.partieLaeuft?(t("[data-rolle=neu-frage]",s).hidden=!1,t("[data-rolle=neu-zeile]",s).hidden=!0):(p(),e.neu());break;case"neu-ja":p(),e.neu();break;case"neu-nein":t("[data-rolle=neu-frage]",s).hidden=!0,t("[data-rolle=neu-zeile]",s).hidden=!1;break;case"zuege":v();break;case"online-neu":p(),e.onlineErstellen();break;case"einladen":p(),e.einladen();break;case"aufgeben":t("[data-rolle=aufgeben-frage]",s).hidden=!1;break;case"aufgeben-nein":t("[data-rolle=aufgeben-frage]",s).hidden=!0;break;case"aufgeben-ja":p(),e.aufgeben();break;case"online-verlassen":p(),e.onlineVerlassen();break;case"ansicht-reset":e.ansichtZurueck(),p();break;case"ton":e.ton(!f?.ton);break;case"glanz":e.glanz(!f?.glanz);break;case"symbole":e.symbole(!f?.symbole);break;case"vollbild":e.vollbild(),p();break;case"schliessen":p();break}}),t("[data-rolle=code-form]",s).addEventListener("submit",x=>{x.preventDefault();let C=t("[data-rolle=code-feld]",s),L=C.value;C.value="",p(),e.onlineBeitreten(L)});let m=x=>{t("[data-rolle=teilen-status]",o).textContent=x},g={geteilt:"Geteilt.",kopiert:"Link kopiert \u2013 jetzt einfach in WhatsApp & Co. einf\xFCgen.",abgebrochen:"",fehlgeschlagen:"Kopieren ging nicht \u2013 halte den Link oben gedr\xFCckt, um ihn zu kopieren."};o.addEventListener("click",x=>{let C=x.target.closest("button")?.dataset.rolle;C==="teilen"&&e.teilen().then(L=>m(g[L]??"")),C==="kopieren"&&e.kopieren().then(L=>m(g[L]??"")),(C==="einladung-zu"||x.target===o)&&o.classList.remove("offen")}),l.addEventListener("click",x=>{(x.target===l||x.target.closest("button")?.dataset.rolle==="meldung-zu")&&l.classList.remove("offen")}),a.addEventListener("click",x=>{(x.target===a||x.target.closest("button")?.dataset.rolle==="zuege-zu")&&a.classList.remove("offen")});let y=x=>{r.classList.remove("offen"),u?.(x),u=null};r.addEventListener("click",x=>{let C=x.target.closest("button[data-typ]");(C||x.target===r)&&y(C?C.dataset.typ:null)}),c.addEventListener("click",x=>{let C=x.target.closest("button")?.dataset.rolle;C==="ende-neu"&&(c.classList.remove("offen"),e.neu()),(C==="ende-zu"||x.target===c)&&c.classList.remove("offen")});function T(x,C){let{ende:L,sieger:M,schach:b}=C.status;if(C.zeit)return x===C.zeit?["Zeit abgelaufen","warnung"]:["Gewonnen!","sieg"];let F=C.online;if(F?.aufgegeben)return x===F.aufgegeben?["aufgegeben","warnung"]:["Gewonnen!","sieg"];if(F&&!L){if(x===F.farbe)return C.amZug!==x?[F.wartet?"Du \xB7 sende Zug \u2026":"Du",""]:b?["Du \u2013 Schach!","warnung"]:["Du \u2013 am Zug",""];if(F.netzFehler)return["keine Verbindung \u2013 versuche weiter \u2026","warnung"];if(!F.gegnerBeigetreten)return["wartet auf deinen Freund \u2026",""];let P=F.gegnerDa?"online":"offline";return C.amZug!==x?[`Freund \xB7 ${P}`,""]:[b?`Freund \xB7 Schach! \xB7 ${P}`:`Freund ist am Zug \xB7 ${P}`,b?"warnung":""]}if(L==="matt")return x===M?["Schachmatt \u2013 gewonnen!","sieg"]:["Schachmatt","warnung"];if(L==="patt")return["Patt \u2013 Remis",""];if(L)return["Remis",""];let I=C.gegner!=="mensch"&&x==="b";return C.amZug!==x?[I?`Computer \xB7 ${Ou[C.gegner]}`:"",""]:I?b?["Schach \u2013 denkt nach \u2026","warnung"]:["denkt nach \u2026",""]:b?["Schach!","warnung"]:["am Zug",""]}return{aktualisiere(x){f=x;let C=!!(x.status.ende||x.zeit);for(let M of["w","b"]){let b=i[M],F=M==="w"?"b":"w";b.classList.toggle("am-zug",!C&&x.amZug===M);let[I,P]=T(M,x),V=t("[data-rolle=lage]",b);V.textContent=I,V.className=`lage ${P}`,t("[data-rolle=beute]",b).innerHTML=x.geschlagen[M].map(N=>`<img src="${x.bilder?.[F]?.[N]??""}" alt="${rl[N]}">`).join("");let Y=M==="w"?x.vorteil:-x.vorteil;t("[data-rolle=plus]",b).textContent=Y>0?`+${Y}`:"",t("[data-rolle=zurueck]",b).disabled=!x.kannZurueck}i.b.classList.toggle("kopfueber",x.modus==="gegenueber"&&h()),n.classList.toggle("getauscht",x.online?.farbe==="b");for(let M of s.querySelectorAll("[data-nur-lokal]"))M.hidden=!!x.online;for(let M of s.querySelectorAll("[data-nur-online]"))M.hidden=!x.online;x.online?(t("[data-rolle=online-info]",s).textContent=`Partie ${x.online.code} \xB7 du spielst ${jr[x.online.farbe]}`,t("[data-rolle=neu]",s).textContent="Neue Runde"):t("[data-rolle=neu]",s).textContent="Neue Partie";let L=(M,b)=>{for(let F of s.querySelectorAll(`[data-${M}]`))F.setAttribute("aria-pressed",String(F.dataset[M]===String(b)))};L("ansicht",x.modus),L("gegner",x.gegner),L("uhr",x.uhr),t("[data-rolle=gegner-hinweis]",s).textContent=h()?"Zwei Menschen spielen an diesem Ger\xE4t.":"Du spielst Violett, der Computer Orange.",t("[data-rolle=ansicht-hinweis]",s).hidden=h()||x.modus==="frei",t("[data-rolle=ton]",s).textContent=x.ton?"Ton: an":"Ton: aus",t("[data-rolle=glanz]",s).textContent=x.glanz?"Leuchten: an":"Leuchten: aus",t("[data-rolle=symbole]",s).textContent=x.symbole?"Symbole: an":"Symbole: aus",C||c.classList.remove("offen")},zeigeUhr(x){for(let C of["w","b"]){let L=t("[data-rolle=uhr]",i[C]);if(L.hidden=!x,!x)continue;let M=sl(x[C]);L.textContent!==M&&(L.textContent=M),L.classList.toggle("laeuft",x.laeuft===C),L.classList.toggle("knapp",x[C]<3e4)}},frageUmwandlung(x,C){return u?.(null),t(".figuren",r).innerHTML=["q","r","b","n"].map(L=>`<button data-typ="${L}"><img src="${f?.bilder?.[x]?.[L]??""}" alt="">${rl[L]}</button>`).join(""),r.classList.toggle("kopfueber",C),r.classList.add("offen"),new Promise(L=>{u=L})},brichUmwandlungAb(){u&&y(null)},zeigeEinladung({link:x}){let C=x.slice(x.lastIndexOf("#")+1);t("[data-rolle=code]",o).textContent=C,t("[data-rolle=link]",o).textContent=x,m(""),o.classList.add("offen")},meldung(x,C){t("h2",l).textContent=x,t("p",l).textContent=C,l.classList.add("offen")},zeigeEnde(x,C,L){t("h2",c).textContent=x,t("p",c).textContent=C,c.classList.toggle("kopfueber",L),c.classList.add("offen")},raender(){return{oben:i.b.offsetHeight,unten:i.w.offsetHeight}},get menueOffen(){return s.classList.contains("offen")},get dialogOffen(){return[s,a,r,c,o,l].some(x=>x.classList.contains("offen"))}}}var bs=null;function hl(){try{return bs??=new(window.AudioContext||window.webkitAudioContext),bs.state==="suspended"&&bs.resume(),bs}catch{return null}}function Yt(n,e,t,i=0){let s=hl();if(!s)return;let a=s.currentTime+i,r=s.createOscillator(),c=s.createGain();r.type="triangle",r.frequency.setValueAtTime(n,a),r.frequency.exponentialRampToValueAtTime(n*.55,a+e),c.gain.setValueAtTime(t,a),c.gain.exponentialRampToValueAtTime(1e-4,a+e),r.connect(c).connect(s.destination),r.start(a),r.stop(a+e+.02)}var y1={an:!0,wecken(){this.an&&hl()},zug(){this.an&&Yt(420,.09,.22)},schlag(){this.an&&(Yt(300,.1,.26),Yt(190,.14,.22,.05))},schach(){this.an&&(Yt(660,.16,.16),Yt(880,.2,.14,.1))},ende(){this.an&&(Yt(523,.3,.16),Yt(659,.3,.14,.14),Yt(784,.5,.14,.28))}};var Cs={leicht:{tiefe:1,ruhe:0,streuung:90},mittel:{tiefe:2,ruhe:2,streuung:0,eroeffnung:12},schwer:{tiefe:4,ruhe:3,streuung:0,eroeffnung:8,zeit:1200}},zs={p:100,n:320,b:330,r:500,q:900,k:0},pl=1e5,ul=n=>"abcdefgh"[n&7]+(8-(n>>4));function Vu(n){let e=n._board,t=0;for(let i=0;i<120;i++){if(i&136){i+=7;continue}let s=e[i];if(!s)continue;let a=i&7,r=i>>4,c=Math.abs(a-3.5)+Math.abs(r-3.5),o=zs[s.type];if(s.type==="p"){let l=s.color==="w"?6-r:r-1;o+=l*7+(a>1&&a<6?l*3:0)}else s.type==="n"||s.type==="b"?o+=(5-c)*7:s.type==="q"?o+=(5-c)*2:s.type==="k"&&(o+=(c-4)*5);t+=s.color==="w"?o:-o}return t}var dl=n=>(n.captured?10*zs[n.captured]-zs[n.piece]+1e3:0)+(n.promotion?zs[n.promotion]:0),Jr=n=>n.sort((e,t)=>dl(t)-dl(e)),Ls=class extends Error{};function ml(n){if((++n.knoten&255)===0&&n.jetzt()>=n.ende)throw new Ls}function gl(n,e,t,i,s){ml(s);let a=Vu(n)*(n._turn==="w"?1:-1);if(i===0||a>=t)return a;a>e&&(e=a);for(let r of Jr(n._moves({legal:!0}).filter(c=>c.captured))){n._makeMove(r);let c=-gl(n,-t,-e,i-1,s);if(n._undoMove(),c>=t)return c;c>e&&(e=c)}return e}function Ml(n,e,t,i,s,a,r){ml(r);let c=n._moves({legal:!0});if(c.length===0)return n.isCheck()?-pl+s:0;if(e===0)return gl(n,t,i,a,r);for(let o of Jr(c)){n._makeMove(o);let l=-Ml(n,e-1,-i,-t,s+1,a,r);if(n._undoMove(),l>=i)return l;l>t&&(t=l)}return t}function Wu(n,e,t,i,s,a){let r=new R1(n),c=[],o=-1/0;for(let l of e){r._makeMove(l);let f=-Ml(r,t-1,-1/0,-(o-i-1),1,s,a);r._undoMove(),c.push({m:l,wert:f}),f>o&&(o=f)}return c.sort((l,f)=>f.wert-l.wert)}function vl(n,e=Cs.mittel,t=Math.random,i=Date.now){let s=Jr(new R1(n)._moves({legal:!0}));if(s.length===0)return null;let a=Number(n.split(" ")[5])||1,r=(e.streuung??0)+(a<=6?e.eroeffnung??0:0),c=e.zeit==null?1/0:i()+e.zeit,o=null;for(let h=1;h<=e.tiefe;h++){let d={knoten:0,jetzt:i,ende:h===1?1/0:c};try{o=Wu(n,s,h,r,e.ruhe,d)}catch(p){if(!(p instanceof Ls))throw p;break}if(s=o.map(p=>p.m),o[0].wert>pl-1e3||i()>=c)break}let l=o.filter(h=>h.wert>=o[0].wert-r),f=l[Math.min(l.length-1,Math.floor(t()*l.length))].m,u={von:ul(f.from),nach:ul(f.to)};return f.promotion&&(u.umwandlung=f.promotion),u}var ws=class{#e;#t=null;#i=!1;#n=0;#a=null;constructor(e="ki-worker.js"){this.#e=e}get mitWorker(){return!this.#i}denke(e,t){return this.abbrechen(),new Promise(i=>{if(this.#a={nr:++this.#n,fen:e,stufe:t,fertig:i},this.#i)return this.#u();try{this.#t??=this.#v(),this.#t.postMessage({nr:this.#a.nr,fen:e,stufe:t})}catch{this.#i=!0,this.#u()}})}abbrechen(){this.#a&&(this.#h(this.#a.nr,null),this.#t?.terminate(),this.#t=null)}#h(e,t){if(this.#a?.nr!==e)return;let{fertig:i}=this.#a;this.#a=null,i(t)}#v(){let e=new Worker(this.#e);return e.onmessage=t=>this.#h(t.data?.nr,t.data?.zug??null),e.onerror=t=>{t.preventDefault?.(),this.#i=!0,e.terminate(),this.#t===e&&(this.#t=null),this.#a&&this.#u()},e}#u(){let{nr:e,fen:t,stufe:i}=this.#a;setTimeout(()=>{if(this.#a?.nr!==e)return;let s=null;try{s=vl(t,Cs[i]??Cs.mittel)}catch{}this.#h(e,s)},30)}};var xl={K:"K",Q:"D",R:"T",B:"L",N:"S"};function _l(n){return n.startsWith("O-O")?n:n.replace(/^[KQRBN]/,e=>xl[e]).replace(/=([QRBN])/,(e,t)=>`=${xl[t]}`)}function Sl(n){let e=[];for(let t=0;t<n.length;t+=2)e.push({nr:t/2+1,w:_l(n[t]),b:n[t+1]?_l(n[t+1]):""});return e}var Qr=class{constructor(){}static detectEnvironment(){var e;if(typeof WebSocket<"u")return{type:"native",wsConstructor:WebSocket};let t=globalThis;if(typeof globalThis<"u"&&typeof t.WebSocket<"u")return{type:"native",wsConstructor:t.WebSocket};let i=typeof global<"u"?global:void 0;if(i&&typeof i.WebSocket<"u")return{type:"native",wsConstructor:i.WebSocket};if(typeof globalThis<"u"&&typeof t.WebSocketPair<"u"&&typeof globalThis.WebSocket>"u")return{type:"cloudflare",error:"Cloudflare Workers detected. WebSocket clients are not supported in Cloudflare Workers.",workaround:"Use Cloudflare Workers WebSocket API for server-side WebSocket handling, or deploy to a different runtime."};if(typeof globalThis<"u"&&t.EdgeRuntime||typeof navigator<"u"&&(!((e=navigator.userAgent)===null||e===void 0)&&e.includes("Vercel-Edge")))return{type:"unsupported",error:"Edge runtime detected (Vercel Edge/Netlify Edge). WebSockets are not supported in edge functions.",workaround:"Use serverless functions or a different deployment target for WebSocket functionality."};let s=globalThis.process;if(s){let a=s.versions;if(a&&a.node)return{type:"unsupported",error:"Node.js detected but native WebSocket not found.",workaround:"Ensure you are running Node.js 22+ or provide a WebSocket implementation via the transport option."}}return{type:"unsupported",error:"Unknown JavaScript runtime without WebSocket support.",workaround:"Ensure you're running in a supported environment (browser, Node.js, Deno) or provide a custom WebSocket implementation."}}static getWebSocketConstructor(){let e=this.detectEnvironment();if(e.wsConstructor)return e.wsConstructor;let t=e.error||"WebSocket not supported in this environment.";throw e.workaround&&(t+=`

Suggested solution: ${e.workaround}`),new Error(t)}static isWebSocketSupported(){try{return this.detectEnvironment().type==="native"}catch{return!1}}},ec=Qr;var yl="2.120.0";var bl=`realtime-js/${yl}`,Ts="1.0.0",tc="2.0.0",zl=tc;var Ll=1e4,Cl=15e3,wl=1e4;var Tl=100;var Y1={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},As={close:"phx_close",error:"phx_error",join:"phx_join",reply:"phx_reply",leave:"phx_leave",access_token:"access_token"};var X3={connecting:"connecting",open:"open",closing:"closing",closed:"closed"};var Es=class n{constructor(e){this.HEADER_LENGTH=1,this.USER_BROADCAST_PUSH_META_LENGTH=6,this.KINDS={userBroadcastPush:3,userBroadcast:4},this.BINARY_ENCODING=0,this.JSON_ENCODING=1,this.BROADCAST_EVENT="broadcast",this.allowedMetadataKeys=n.DEFAULT_METADATA_KEYS,this.allowedMetadataKeys=e??n.DEFAULT_METADATA_KEYS}encode(e,t){if(e.event===this.BROADCAST_EVENT&&!(e.payload instanceof ArrayBuffer)&&typeof e.payload.event=="string")return t(this._binaryEncodeUserBroadcastPush(e));let i=[e.join_ref,e.ref,e.topic,e.event,e.payload];return t(JSON.stringify(i))}_binaryEncodeUserBroadcastPush(e){var t;return this._isArrayBuffer((t=e.payload)===null||t===void 0?void 0:t.payload)?this._encodeBinaryUserBroadcastPush(e):this._encodeJsonUserBroadcastPush(e)}_encodeBinaryUserBroadcastPush(e){var t,i;let s=(i=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&i!==void 0?i:new ArrayBuffer(0);return this._encodeUserBroadcastPush(e,this.BINARY_ENCODING,s)}_encodeJsonUserBroadcastPush(e){var t,i;let s=(i=(t=e.payload)===null||t===void 0?void 0:t.payload)!==null&&i!==void 0?i:{},r=new TextEncoder().encode(JSON.stringify(s)).buffer;return this._encodeUserBroadcastPush(e,this.JSON_ENCODING,r)}_encodeUserBroadcastPush(e,t,i){var s,a;let r=new TextEncoder,c=r.encode(e.topic),o=r.encode((s=e.ref)!==null&&s!==void 0?s:""),l=r.encode((a=e.join_ref)!==null&&a!==void 0?a:""),f=r.encode(e.payload.event),u=this.allowedMetadataKeys?this._pick(e.payload,this.allowedMetadataKeys):{},h=r.encode(Object.keys(u).length===0?"":JSON.stringify(u));if(l.length>255)throw new Error(`joinRef length ${l.length} exceeds maximum of 255`);if(o.length>255)throw new Error(`ref length ${o.length} exceeds maximum of 255`);if(c.length>255)throw new Error(`topic length ${c.length} exceeds maximum of 255`);if(f.length>255)throw new Error(`userEvent length ${f.length} exceeds maximum of 255`);if(h.length>255)throw new Error(`metadata length ${h.length} exceeds maximum of 255`);let d=this.USER_BROADCAST_PUSH_META_LENGTH+l.length+o.length+c.length+f.length+h.length,p=new ArrayBuffer(this.HEADER_LENGTH+d),v=new DataView(p),m=new Uint8Array(p),g=0;v.setUint8(g++,this.KINDS.userBroadcastPush),v.setUint8(g++,l.length),v.setUint8(g++,o.length),v.setUint8(g++,c.length),v.setUint8(g++,f.length),v.setUint8(g++,h.length),v.setUint8(g++,t),m.set(l,g),g+=l.length,m.set(o,g),g+=o.length,m.set(c,g),g+=c.length,m.set(f,g),g+=f.length,m.set(h,g),g+=h.length;var y=new Uint8Array(p.byteLength+i.byteLength);return y.set(new Uint8Array(p),0),y.set(new Uint8Array(i),p.byteLength),y.buffer}decode(e,t){if(this._isArrayBuffer(e)){let i=this._binaryDecode(e);return t(i)}if(typeof e=="string"){let i=JSON.parse(e),[s,a,r,c,o]=i;return t({join_ref:s,ref:a,topic:r,event:c,payload:o})}return t({})}_binaryDecode(e){let t=new DataView(e),i=t.getUint8(0),s=new TextDecoder;if(i===this.KINDS.userBroadcast)return this._decodeUserBroadcast(e,t,s)}_decodeUserBroadcast(e,t,i){let s=t.getUint8(1),a=t.getUint8(2),r=t.getUint8(3),c=t.getUint8(4),o=this.HEADER_LENGTH+4,l=i.decode(e.slice(o,o+s));o=o+s;let f=i.decode(e.slice(o,o+a));o=o+a;let u=i.decode(e.slice(o,o+r));o=o+r;let h=e.slice(o,e.byteLength),d=c===this.JSON_ENCODING?JSON.parse(i.decode(h)):h,p={type:this.BROADCAST_EVENT,event:f,payload:d};return r>0&&(p.meta=JSON.parse(u)),{join_ref:null,ref:null,topic:l,event:this.BROADCAST_EVENT,payload:p}}_isArrayBuffer(e){var t;return e instanceof ArrayBuffer||((t=e?.constructor)===null||t===void 0?void 0:t.name)==="ArrayBuffer"}_pick(e,t){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).filter(([i])=>t.includes(i)))}};Es.DEFAULT_METADATA_KEYS=["persist"];var Al=Es;var v2;(function(n){n.abstime="abstime",n.bool="bool",n.date="date",n.daterange="daterange",n.float4="float4",n.float8="float8",n.int2="int2",n.int4="int4",n.int4range="int4range",n.int8="int8",n.int8range="int8range",n.json="json",n.jsonb="jsonb",n.money="money",n.numeric="numeric",n.oid="oid",n.reltime="reltime",n.text="text",n.time="time",n.timestamp="timestamp",n.timestamptz="timestamptz",n.timetz="timetz",n.tsrange="tsrange",n.tstzrange="tstzrange"})(v2||(v2={}));var nc=(n,e,t={})=>{var i;let s=(i=t.skipTypes)!==null&&i!==void 0?i:[];return e?Object.keys(e).reduce((a,r)=>(a[r]=qu(r,n,e,s),a),{}):{}},qu=(n,e,t,i)=>{let s=e.find(c=>c.name===n),a=s?.type,r=t[n];return a&&!i.includes(a)?El(a,r):ic(r)},El=(n,e)=>{if(n.charAt(0)==="_"){let t=n.slice(1,n.length);return Yu(e,t)}switch(n){case v2.bool:return Xu(e);case v2.float4:case v2.float8:case v2.int2:case v2.int4:case v2.int8:case v2.numeric:case v2.oid:return $u(e);case v2.json:case v2.jsonb:return Ku(e);case v2.timestamp:return Zu(e);case v2.abstime:case v2.date:case v2.daterange:case v2.int4range:case v2.int8range:case v2.money:case v2.reltime:case v2.text:case v2.time:case v2.timestamptz:case v2.timetz:case v2.tsrange:case v2.tstzrange:return ic(e);default:return ic(e)}},ic=n=>n,Xu=n=>{switch(n){case"t":return!0;case"f":return!1;default:return n}},$u=n=>{if(typeof n=="string"){let e=parseFloat(n);if(!Number.isNaN(e))return e}return n},Ku=n=>{if(typeof n=="string")try{return JSON.parse(n)}catch{return n}return n},Yu=(n,e)=>{if(typeof n!="string")return n;let t=n.length-1,i=n[t];if(n[0]==="{"&&i==="}"){let a,r=n.slice(1,t);try{a=JSON.parse("["+r+"]")}catch{a=r?r.split(","):[]}return a.map(c=>El(e,c))}return n},Zu=n=>typeof n=="string"?n.replace(" ","T"):n,Ns=n=>{let e=new URL(n);return e.protocol=e.protocol.replace(/^ws/i,"http"),e.pathname=e.pathname.replace(/\/+$/,"").replace(/\/socket\/websocket$/i,"").replace(/\/socket$/i,"").replace(/\/websocket$/i,""),e.pathname===""||e.pathname==="/"?e.pathname="/api/broadcast":e.pathname=e.pathname+"/api/broadcast",e.href};var A0=n=>typeof n=="function"?n:function(){return n},Ju=typeof self<"u"?self:null,T0=typeof window<"u"?window:null,Z1=Ju||T0||globalThis,Qu="2.0.0",ed=1e4,td=1e3,id=100,j1={connecting:0,open:1,closing:2,closed:3},m1={closed:"closed",errored:"errored",joined:"joined",joining:"joining",leaving:"leaving"},zt={close:"phx_close",error:"phx_error",join:"phx_join",reply:"phx_reply",leave:"phx_leave"},sc={longpoll:"longpoll",websocket:"websocket"},nd={complete:4},ac="base64url.bearer.phx.",Rs=class{constructor(n,e,t,i){this.channel=n,this.event=e,this.payload=t||function(){return{}},this.receivedResp=null,this.timeout=i,this.timeoutTimer=null,this.recHooks=[],this.sent=!1,this.ref=void 0}resend(n){this.timeout=n,this.reset(),this.send()}send(){this.hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload(),ref:this.ref,join_ref:this.channel.joinRef()}))}receive(n,e){return this.hasReceived(n)&&e(this.receivedResp.response),this.recHooks.push({status:n,callback:e}),this}reset(){this.cancelRefEvent(),this.ref=null,this.refEvent=null,this.receivedResp=null,this.sent=!1}destroy(){this.cancelRefEvent(),this.cancelTimeout()}matchReceive({status:n,response:e,_ref:t}){this.recHooks.filter(i=>i.status===n).forEach(i=>i.callback(e))}cancelRefEvent(){this.refEvent&&this.channel.off(this.refEvent)}cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=null}startTimeout(){this.timeoutTimer&&this.cancelTimeout(),this.ref=this.channel.socket.makeRef(),this.refEvent=this.channel.replyEventName(this.ref),this.channel.on(this.refEvent,n=>{this.cancelRefEvent(),this.cancelTimeout(),this.receivedResp=n,this.matchReceive(n)}),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}hasReceived(n){return this.receivedResp&&this.receivedResp.status===n}trigger(n,e){this.channel.trigger(this.refEvent,{status:n,response:e})}},Nl=class{constructor(n,e){this.callback=n,this.timerCalc=e,this.timer=void 0,this.tries=0}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}},sd=class{constructor(n,e,t){this.state=m1.closed,this.topic=n,this.params=A0(e||{}),this.socket=t,this.bindings=[],this.bindingRef=0,this.timeout=this.socket.timeout,this.joinedOnce=!1,this.joinPush=new Rs(this,zt.join,this.params,this.timeout),this.pushBuffer=[],this.stateChangeRefs=[],this.rejoinTimer=new Nl(()=>{this.socket.isConnected()&&this.rejoin()},this.socket.rejoinAfterMs),this.stateChangeRefs.push(this.socket.onError(()=>this.rejoinTimer.reset())),this.stateChangeRefs.push(this.socket.onOpen(()=>{this.rejoinTimer.reset(),this.isErrored()&&this.rejoin()})),this.joinPush.receive("ok",()=>{this.state=m1.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(i=>i.send()),this.pushBuffer=[]}),this.joinPush.receive("error",i=>{this.state=m1.errored,this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,i),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.onClose(()=>{this.rejoinTimer.reset(),this.socket.hasLogger()&&this.socket.log("channel",`close ${this.topic}`),this.state=m1.closed,this.socket.remove(this)}),this.onError(i=>{this.socket.hasLogger()&&this.socket.log("channel",`error ${this.topic}`,i),this.isJoining()&&this.joinPush.reset(),this.state=m1.errored,this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.joinPush.receive("timeout",()=>{this.socket.hasLogger()&&this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),new Rs(this,zt.leave,A0({}),this.timeout).send(),this.state=m1.errored,this.joinPush.reset(),this.socket.isConnected()&&this.rejoinTimer.scheduleTimeout()}),this.on(zt.reply,(i,s)=>{this.trigger(this.replyEventName(s),i)})}join(n=this.timeout){if(this.joinedOnce)throw new Error("tried to join multiple times. 'join' can only be called a single time per channel instance");return this.timeout=n,this.joinedOnce=!0,this.rejoin(),this.joinPush}teardown(){this.pushBuffer.forEach(n=>n.destroy()),this.pushBuffer=[],this.rejoinTimer.reset(),this.joinPush.destroy(),this.state=m1.closed,this.bindings=[]}onClose(n){this.on(zt.close,n)}onError(n){return this.on(zt.error,e=>n(e))}on(n,e){let t=this.bindingRef++;return this.bindings.push({event:n,ref:t,callback:e}),t}off(n,e){this.bindings=this.bindings.filter(t=>!(t.event===n&&(typeof e>"u"||e===t.ref)))}canPush(){return this.socket.isConnected()&&this.isJoined()}push(n,e,t=this.timeout){if(e=e||{},!this.joinedOnce)throw new Error(`tried to push '${n}' to '${this.topic}' before joining. Use channel.join() before pushing events`);let i=new Rs(this,n,function(){return e},t);return this.canPush()?i.send():(i.startTimeout(),this.pushBuffer.push(i)),i}leave(n=this.timeout){this.rejoinTimer.reset(),this.joinPush.cancelTimeout(),this.state=m1.leaving;let e=()=>{this.socket.hasLogger()&&this.socket.log("channel",`leave ${this.topic}`),this.trigger(zt.close,"leave")},t=new Rs(this,zt.leave,A0({}),n);return t.receive("ok",()=>e()).receive("timeout",()=>e()),t.send(),this.canPush()||t.trigger("ok",{}),t}onMessage(n,e,t){return e}filterBindings(n,e,t){return!0}isMember(n,e,t,i){return this.topic!==n?!1:i&&i!==this.joinRef()?(this.socket.hasLogger()&&this.socket.log("channel","dropping outdated message",{topic:n,event:e,payload:t,joinRef:i}),!1):!0}joinRef(){return this.joinPush.ref}rejoin(n=this.timeout){this.isLeaving()||(this.socket.leaveOpenTopic(this.topic),this.state=m1.joining,this.joinPush.resend(n))}trigger(n,e,t,i){let s=this.onMessage(n,e,t,i);if(e&&!s)throw new Error("channel onMessage callbacks must return the payload, modified or unmodified");let a=this.bindings.filter(r=>r.event===n&&this.filterBindings(r,e,t));for(let r=0;r<a.length;r++)a[r].callback(s,t,i||this.joinRef())}replyEventName(n){return`chan_reply_${n}`}isClosed(){return this.state===m1.closed}isErrored(){return this.state===m1.errored}isJoined(){return this.state===m1.joined}isJoining(){return this.state===m1.joining}isLeaving(){return this.state===m1.leaving}},Is=class{static request(n,e,t,i,s,a,r){if(Z1.XDomainRequest){let c=new Z1.XDomainRequest;return this.xdomainRequest(c,n,e,i,s,a,r)}else if(Z1.XMLHttpRequest){let c=new Z1.XMLHttpRequest;return this.xhrRequest(c,n,e,t,i,s,a,r)}else{if(Z1.fetch&&Z1.AbortController)return this.fetchRequest(n,e,t,i,s,a,r);throw new Error("No suitable XMLHttpRequest implementation found")}}static fetchRequest(n,e,t,i,s,a,r){let c={method:n,headers:t,body:i},o=null;if(s){o=new AbortController;let l=setTimeout(()=>o.abort(),s);c.signal=o.signal}return Z1.fetch(e,c).then(l=>l.text()).then(l=>this.parseJSON(l)).then(l=>r&&r(l)).catch(l=>{l.name==="AbortError"&&a?a():r&&r(null)}),o}static xdomainRequest(n,e,t,i,s,a,r){return n.timeout=s,n.open(e,t),n.onload=()=>{let c=this.parseJSON(n.responseText);r&&r(c)},a&&(n.ontimeout=a),n.onprogress=()=>{},n.send(i),n}static xhrRequest(n,e,t,i,s,a,r,c){n.open(e,t,!0),n.timeout=a;for(let[o,l]of Object.entries(i))n.setRequestHeader(o,l);return n.onerror=()=>c&&c(null),n.onreadystatechange=()=>{if(n.readyState===nd.complete&&c){let o=this.parseJSON(n.responseText);c(o)}},r&&(n.ontimeout=r),n.send(s),n}static parseJSON(n){if(!n||n==="")return null;try{return JSON.parse(n)}catch{return console&&console.log("failed to parse JSON response",n),null}}static serialize(n,e){let t=[];for(var i in n){if(!Object.prototype.hasOwnProperty.call(n,i))continue;let s=e?`${e}[${i}]`:i,a=n[i];typeof a=="object"?t.push(this.serialize(a,s)):t.push(encodeURIComponent(s)+"="+encodeURIComponent(a))}return t.join("&")}static appendParams(n,e){if(Object.keys(e).length===0)return n;let t=n.match(/\?/)?"&":"?";return`${n}${t}${this.serialize(e)}`}},ad=n=>{let e="",t=new Uint8Array(n),i=t.byteLength;for(let s=0;s<i;s++)e+=String.fromCharCode(t[s]);return btoa(e)},w0=class{constructor(n,e){e&&e.length===2&&e[1].startsWith(ac)&&(this.authToken=atob(e[1].slice(ac.length))),this.endPoint=null,this.token=null,this.skipHeartbeat=!0,this.reqs=new Set,this.awaitingBatchAck=!1,this.currentBatch=null,this.currentBatchTimer=null,this.batchBuffer=[],this.onopen=function(){},this.onerror=function(){},this.onmessage=function(){},this.onclose=function(){},this.pollEndpoint=this.normalizeEndpoint(n),this.readyState=j1.connecting,setTimeout(()=>this.poll(),0)}normalizeEndpoint(n){return n.replace("ws://","http://").replace("wss://","https://").replace(new RegExp("(.*)/"+sc.websocket),"$1/"+sc.longpoll)}endpointURL(){return Is.appendParams(this.pollEndpoint,{token:this.token})}closeAndRetry(n,e,t){this.close(n,e,t),this.readyState=j1.connecting}ontimeout(){this.onerror("timeout"),this.closeAndRetry(1005,"timeout",!1)}isActive(){return this.readyState===j1.open||this.readyState===j1.connecting}poll(){let n={Accept:"application/json"};this.authToken&&(n["X-Phoenix-AuthToken"]=this.authToken),this.ajax("GET",n,null,()=>this.ontimeout(),e=>{if(e){var{status:t,token:i,messages:s}=e;if(t===410&&this.token!==null){this.onerror(410),this.closeAndRetry(3410,"session_gone",!1);return}this.token=i}else t=0;switch(t){case 200:s.forEach(a=>{setTimeout(()=>this.onmessage({data:a}),0)}),this.poll();break;case 204:this.poll();break;case 410:this.readyState=j1.open,this.onopen({}),this.poll();break;case 403:this.onerror(403),this.close(1008,"forbidden",!1);break;case 0:case 500:this.onerror(500),this.closeAndRetry(1011,"internal server error",500);break;default:throw new Error(`unhandled poll status ${t}`)}})}send(n){typeof n!="string"&&(n=ad(n)),this.currentBatch?this.currentBatch.push(n):this.awaitingBatchAck?this.batchBuffer.push(n):(this.currentBatch=[n],this.currentBatchTimer=setTimeout(()=>{this.batchSend(this.currentBatch),this.currentBatch=null},0))}batchSend(n,e=0){this.awaitingBatchAck=!0;let t=e+id,i=n.slice(e,t);this.ajax("POST",{"Content-Type":"application/x-ndjson"},i.join(`
`),()=>this.onerror("timeout"),s=>{!s||s.status!==200?(this.awaitingBatchAck=!1,this.onerror(s&&s.status),this.closeAndRetry(1011,"internal server error",!1)):t<n.length?this.batchSend(n,t):this.batchBuffer.length>0?(this.batchSend(this.batchBuffer),this.batchBuffer=[]):this.awaitingBatchAck=!1})}close(n,e,t){for(let s of this.reqs)s.abort();this.readyState=j1.closed;let i=Object.assign({code:1e3,reason:void 0,wasClean:!0},{code:n,reason:e,wasClean:t});this.batchBuffer=[],clearTimeout(this.currentBatchTimer),this.currentBatchTimer=null,typeof CloseEvent<"u"?this.onclose(new CloseEvent("close",i)):this.onclose(i)}ajax(n,e,t,i,s){let a,r=()=>{this.reqs.delete(a),i()};a=Is.request(n,this.endpointURL(),e,t,this.timeout,r,c=>{this.reqs.delete(a),this.isActive()&&s(c)}),this.reqs.add(a)}},Rl=class $3{constructor(e,t={}){let i=t.events||{state:"presence_state",diff:"presence_diff"};this.state=Object.create(null),this.pendingDiffs=[],this.channel=e,this.joinRef=null,this.caller={onJoin:function(){},onLeave:function(){},onSync:function(){}},this.channel.on(i.state,s=>{let{onJoin:a,onLeave:r,onSync:c}=this.caller;this.joinRef=this.channel.joinRef(),this.state=$3.syncState(this.state,s,a,r),this.pendingDiffs.forEach(o=>{this.state=$3.syncDiff(this.state,o,a,r)}),this.pendingDiffs=[],c()}),this.channel.on(i.diff,s=>{let{onJoin:a,onLeave:r,onSync:c}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(s):(this.state=$3.syncDiff(this.state,s,a,r),c())})}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}list(e){return $3.list(this.state,e)}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel.joinRef()}static syncState(e,t,i,s){let a=this.toNullProtoObj(this.clone(e));t=this.toNullProtoObj(t);let r=Object.create(null),c=Object.create(null);return this.map(a,(o,l)=>{t[o]||(c[o]=l)}),this.map(t,(o,l)=>{let f=a[o];if(f){let u=l.metas.map(v=>v.phx_ref),h=f.metas.map(v=>v.phx_ref),d=l.metas.filter(v=>h.indexOf(v.phx_ref)<0),p=f.metas.filter(v=>u.indexOf(v.phx_ref)<0);d.length>0&&(r[o]=l,r[o].metas=d),p.length>0&&(c[o]=this.clone(f),c[o].metas=p)}else r[o]=l}),this.syncDiff(a,{joins:r,leaves:c},i,s)}static syncDiff(e,t,i,s){e=this.toNullProtoObj(e);let{joins:a,leaves:r}=this.clone(t);return i||(i=function(){}),s||(s=function(){}),this.map(a,(c,o)=>{let l=e[c];if(e[c]=this.clone(o),l){let f=e[c].metas.map(h=>h.phx_ref),u=l.metas.filter(h=>f.indexOf(h.phx_ref)<0);e[c].metas.unshift(...u)}i(c,l,o)}),this.map(r,(c,o)=>{let l=e[c];if(!l)return;let f=o.metas.map(u=>u.phx_ref);l.metas=l.metas.filter(u=>f.indexOf(u.phx_ref)<0),s(c,l,o),l.metas.length===0&&delete e[c]}),e}static list(e,t){return t||(t=function(i,s){return s}),this.map(e,(i,s)=>t(i,s))}static map(e,t){return Object.getOwnPropertyNames(e).map(i=>t(i,e[i]))}static toNullProtoObj(e){if(Object.getPrototypeOf(e)===null)return e;let t=Object.create(null);return Object.getOwnPropertyNames(e).forEach(i=>{t[i]=e[i]}),t}static clone(e){return JSON.parse(JSON.stringify(e))}},Ps={HEADER_LENGTH:1,META_LENGTH:4,KINDS:{push:0,reply:1,broadcast:2},encode(n,e){if(n.payload.constructor===ArrayBuffer)return e(this.binaryEncode(n));{let t=[n.join_ref,n.ref,n.topic,n.event,n.payload];return e(JSON.stringify(t))}},decode(n,e){if(n.constructor===ArrayBuffer)return e(this.binaryDecode(n));{let[t,i,s,a,r]=JSON.parse(n);return e({join_ref:t,ref:i,topic:s,event:a,payload:r})}},binaryEncode(n){let{join_ref:e,ref:t,event:i,topic:s,payload:a}=n,r=new TextEncoder,c=r.encode(e),o=r.encode(t),l=r.encode(s),f=r.encode(i);this.assertFieldSize(c.byteLength,"join_ref"),this.assertFieldSize(o.byteLength,"ref"),this.assertFieldSize(l.byteLength,"topic"),this.assertFieldSize(f.byteLength,"event");let u=this.META_LENGTH+c.byteLength+o.byteLength+l.byteLength+f.byteLength,h=new ArrayBuffer(this.HEADER_LENGTH+u),d=new Uint8Array(h),p=new DataView(h),v=0;p.setUint8(v++,this.KINDS.push),p.setUint8(v++,c.byteLength),p.setUint8(v++,o.byteLength),p.setUint8(v++,l.byteLength),p.setUint8(v++,f.byteLength),d.set(c,v),v+=c.byteLength,d.set(o,v),v+=o.byteLength,d.set(l,v),v+=l.byteLength,d.set(f,v),v+=f.byteLength;var m=new Uint8Array(h.byteLength+a.byteLength);return m.set(d,0),m.set(new Uint8Array(a),h.byteLength),m.buffer},assertFieldSize(n,e){if(n>255)throw new Error(`unable to convert ${e} to binary: must be less than or equal to 255 bytes, but is ${n} bytes`)},binaryDecode(n){let e=new DataView(n),t=e.getUint8(0),i=new TextDecoder;switch(t){case this.KINDS.push:return this.decodePush(n,e,i);case this.KINDS.reply:return this.decodeReply(n,e,i);case this.KINDS.broadcast:return this.decodeBroadcast(n,e,i)}},decodePush(n,e,t){let i=e.getUint8(1),s=e.getUint8(2),a=e.getUint8(3),r=this.HEADER_LENGTH+this.META_LENGTH-1,c=t.decode(n.slice(r,r+i));r=r+i;let o=t.decode(n.slice(r,r+s));r=r+s;let l=t.decode(n.slice(r,r+a));r=r+a;let f=n.slice(r,n.byteLength);return{join_ref:c,ref:null,topic:o,event:l,payload:f}},decodeReply(n,e,t){let i=e.getUint8(1),s=e.getUint8(2),a=e.getUint8(3),r=e.getUint8(4),c=this.HEADER_LENGTH+this.META_LENGTH,o=t.decode(n.slice(c,c+i));c=c+i;let l=t.decode(n.slice(c,c+s));c=c+s;let f=t.decode(n.slice(c,c+a));c=c+a;let u=t.decode(n.slice(c,c+r));c=c+r;let h=n.slice(c,n.byteLength),d={status:u,response:h};return{join_ref:o,ref:l,topic:f,event:zt.reply,payload:d}},decodeBroadcast(n,e,t){let i=e.getUint8(1),s=e.getUint8(2),a=this.HEADER_LENGTH+2,r=t.decode(n.slice(a,a+i));a=a+i;let c=t.decode(n.slice(a,a+s));a=a+s;let o=n.slice(a,n.byteLength);return{join_ref:null,ref:null,topic:r,event:c,payload:o}}},Pl=class{constructor(n,e={}){this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this.channels=[],this.sendBuffer=[],this.ref=0,this.fallbackRef=null,this.timeout=e.timeout||ed,this.transport=e.transport||Z1.WebSocket||w0,this.conn=void 0,this.primaryPassedHealthCheck=!1,this.longPollFallbackMs=e.longPollFallbackMs,this.fallbackTimer=null;let t=null;try{t=Z1&&Z1.sessionStorage}catch{}this.sessionStore=e.sessionStorage||t,this.establishedConnections=0,this.defaultEncoder=Ps.encode.bind(Ps),this.defaultDecoder=Ps.decode.bind(Ps),this.closeWasClean=!0,this.disconnecting=!1,this.binaryType=e.binaryType||"arraybuffer",this.connectClock=1,this.pageHidden=!1,this.encode=void 0,this.decode=void 0,this.transport!==w0?(this.encode=e.encode||this.defaultEncoder,this.decode=e.decode||this.defaultDecoder):(this.encode=this.defaultEncoder,this.decode=this.defaultDecoder);let i=null;T0&&T0.addEventListener&&(T0.addEventListener("pagehide",s=>{this.conn&&(this.disconnect(),i=this.connectClock)}),T0.addEventListener("pageshow",s=>{i===this.connectClock&&(i=null,this.connect())}),T0.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?this.pageHidden=!0:(this.pageHidden=!1,!this.isConnected()&&!this.closeWasClean&&this.teardown(()=>this.connect()))})),this.heartbeatIntervalMs=e.heartbeatIntervalMs||3e4,this.autoSendHeartbeat=e.autoSendHeartbeat??!0,this.heartbeatCallback=e.heartbeatCallback??(()=>{}),this.rejoinAfterMs=s=>e.rejoinAfterMs?e.rejoinAfterMs(s):[1e3,2e3,5e3][s-1]||1e4,this.reconnectAfterMs=s=>e.reconnectAfterMs?e.reconnectAfterMs(s):[10,50,100,150,200,250,500,1e3,2e3][s-1]||5e3,this.logger=e.logger||null,!this.logger&&e.debug&&(this.logger=(s,a,r)=>{console.log(`${s}: ${a}`,r)}),this.longpollerTimeout=e.longpollerTimeout||2e4,this.params=A0(e.params||{}),this.endPoint=`${n}/${sc.websocket}`,this.vsn=e.vsn||Qu,this.heartbeatTimeoutTimer=null,this.heartbeatTimer=null,this.heartbeatSentAt=null,this.pendingHeartbeatRef=null,this.reconnectTimer=new Nl(()=>{if(this.pageHidden){this.log("Not reconnecting as page is hidden!"),this.teardown();return}this.teardown(async()=>{e.beforeReconnect&&await e.beforeReconnect(),this.connect()})},this.reconnectAfterMs),this.authToken=e.authToken&&A0(e.authToken)}getLongPollTransport(){return w0}replaceTransport(n){this.connectClock++,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.conn&&(this.conn.close(),this.conn=null),this.transport=n}protocol(){return location.protocol.match(/^https/)?"wss":"ws"}endPointURL(){let n=Is.appendParams(Is.appendParams(this.endPoint,this.params()),{vsn:this.vsn});return n.charAt(0)!=="/"?n:n.charAt(1)==="/"?`${this.protocol()}:${n}`:`${this.protocol()}://${location.host}${n}`}disconnect(n,e,t){this.connectClock++,this.disconnecting=!0,this.closeWasClean=!0,clearTimeout(this.fallbackTimer),this.reconnectTimer.reset(),this.teardown(()=>{this.disconnecting=!1,n&&n()},e,t)}connect(n){n&&(console&&console.log("passing params to connect is deprecated. Instead pass :params to the Socket constructor"),this.params=A0(n)),!(this.conn&&!this.disconnecting)&&(this.longPollFallbackMs&&this.transport!==w0?this.connectWithFallback(w0,this.longPollFallbackMs):this.transportConnect())}log(n,e,t){this.logger&&this.logger(n,e,t)}hasLogger(){return this.logger!==null}onOpen(n){let e=this.makeRef();return this.stateChangeCallbacks.open.push([e,n]),e}onClose(n){let e=this.makeRef();return this.stateChangeCallbacks.close.push([e,n]),e}onError(n){let e=this.makeRef();return this.stateChangeCallbacks.error.push([e,n]),e}onMessage(n){let e=this.makeRef();return this.stateChangeCallbacks.message.push([e,n]),e}onHeartbeat(n){this.heartbeatCallback=n}ping(n){if(!this.isConnected())return!1;let e=this.makeRef(),t=Date.now();this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:e});let i=this.onMessage(s=>{s.ref===e&&(this.off([i]),n(Date.now()-t))});return!0}transportName(n){return n===w0?"LongPoll":n.name}transportConnect(){this.connectClock++,this.closeWasClean=!1;let n;this.authToken&&(n=["phoenix",`${ac}${btoa(this.authToken()).replace(/=/g,"")}`]),this.conn=new this.transport(this.endPointURL(),n),this.conn.binaryType=this.binaryType,this.conn.timeout=this.longpollerTimeout,this.conn.onopen=()=>this.onConnOpen(),this.conn.onerror=e=>this.onConnError(e),this.conn.onmessage=e=>this.onConnMessage(e),this.conn.onclose=e=>this.onConnClose(e)}getSession(n){return this.sessionStore&&this.sessionStore.getItem(n)}storeSession(n,e){this.sessionStore&&this.sessionStore.setItem(n,e)}connectWithFallback(n,e=2500){clearTimeout(this.fallbackTimer);let t=!1,i=!0,s,a,r=this.transportName(n),c=o=>{this.log("transport",`falling back to ${r}...`,o),this.off([s,a]),i=!1,this.replaceTransport(n),this.transportConnect()};if(this.getSession(`phx:fallback:${r}`))return c("memorized");this.fallbackTimer=setTimeout(c,e),a=this.onError(o=>{this.log("transport","error",o),i&&!t&&(clearTimeout(this.fallbackTimer),c(o))}),this.fallbackRef&&this.off([this.fallbackRef]),this.fallbackRef=this.onOpen(()=>{if(t=!0,!i){let o=this.transportName(n);return this.primaryPassedHealthCheck||this.storeSession(`phx:fallback:${o}`,"true"),this.log("transport",`established ${o} fallback`)}clearTimeout(this.fallbackTimer),this.fallbackTimer=setTimeout(c,e),this.ping(o=>{this.log("transport","connected to primary after",o),this.primaryPassedHealthCheck=!0,clearTimeout(this.fallbackTimer)})}),this.transportConnect()}clearHeartbeats(){clearTimeout(this.heartbeatTimer),clearTimeout(this.heartbeatTimeoutTimer)}onConnOpen(){this.hasLogger()&&this.log("transport",`connected to ${this.endPointURL()}`),this.closeWasClean=!1,this.disconnecting=!1,this.establishedConnections++,this.flushSendBuffer(),this.reconnectTimer.reset(),this.autoSendHeartbeat&&this.resetHeartbeat(),this.triggerStateCallbacks("open")}heartbeatTimeout(){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.hasLogger()&&this.log("transport","heartbeat timeout. Attempting to re-establish connection");try{this.heartbeatCallback("timeout")}catch(n){this.log("error","error in heartbeat callback",n)}this.triggerChanError(new Error("heartbeat timeout")),this.closeWasClean=!1,this.teardown(()=>this.reconnectTimer.scheduleTimeout(),td,"heartbeat timeout")}}resetHeartbeat(){this.conn&&this.conn.skipHeartbeat||(this.pendingHeartbeatRef=null,this.clearHeartbeats(),this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}teardown(n,e,t){if(!this.conn)return n&&n();let i=this.conn;this.waitForBufferDone(i,()=>{e?i.close(e,t||""):i.close(),this.waitForSocketClosed(i,()=>{this.conn===i&&(this.conn.onopen=function(){},this.conn.onerror=function(){},this.conn.onmessage=function(){},this.conn.onclose=function(){},this.conn=null),n&&n()})})}waitForBufferDone(n,e,t=1){if(t===5||!n.bufferedAmount){e();return}setTimeout(()=>{this.waitForBufferDone(n,e,t+1)},150*t)}waitForSocketClosed(n,e,t=1){if(t===5||n.readyState===j1.closed){e();return}setTimeout(()=>{this.waitForSocketClosed(n,e,t+1)},150*t)}onConnClose(n){this.conn&&(this.conn.onclose=()=>{}),this.hasLogger()&&this.log("transport","close",n),this.triggerChanError(n),this.clearHeartbeats(),this.closeWasClean||this.reconnectTimer.scheduleTimeout(),this.triggerStateCallbacks("close",n)}onConnError(n){this.hasLogger()&&this.log("transport","error",n);let e=this.transport,t=this.establishedConnections;this.triggerStateCallbacks("error",n,e,t),(e===this.transport||t>0)&&this.triggerChanError(n)}triggerChanError(n){this.channels.forEach(e=>{e.isErrored()||e.isLeaving()||e.isClosed()||e.trigger(zt.error,n)})}connectionState(){switch(this.conn&&this.conn.readyState){case j1.connecting:return"connecting";case j1.open:return"open";case j1.closing:return"closing";default:return"closed"}}isConnected(){return this.connectionState()==="open"}remove(n){this.off(n.stateChangeRefs),this.channels=this.channels.filter(e=>e!==n)}off(n){for(let e in this.stateChangeCallbacks)this.stateChangeCallbacks[e]=this.stateChangeCallbacks[e].filter(([t])=>n.indexOf(t)===-1)}channel(n,e={}){let t=new sd(n,e,this);return this.channels.push(t),t}push(n){if(this.hasLogger()){let{topic:e,event:t,payload:i,ref:s,join_ref:a}=n;this.log("push",`${e} ${t} (${a}, ${s})`,i)}this.isConnected()?this.encode(n,e=>this.conn.send(e)):this.sendBuffer.push(()=>this.encode(n,e=>this.conn.send(e)))}makeRef(){let n=this.ref+1;return n===this.ref?this.ref=0:this.ref=n,this.ref.toString()}sendHeartbeat(){if(!this.isConnected()){try{this.heartbeatCallback("disconnected")}catch(n){this.log("error","error in heartbeat callback",n)}return}if(this.pendingHeartbeatRef){this.heartbeatTimeout();return}this.pendingHeartbeatRef=this.makeRef(),this.heartbeatSentAt=Date.now(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef});try{this.heartbeatCallback("sent")}catch(n){this.log("error","error in heartbeat callback",n)}this.heartbeatTimeoutTimer=setTimeout(()=>this.heartbeatTimeout(),this.heartbeatIntervalMs)}flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(n=>n()),this.sendBuffer=[])}onConnMessage(n){this.decode(n.data,e=>{let{topic:t,event:i,payload:s,ref:a,join_ref:r}=e;if(a&&a===this.pendingHeartbeatRef){let c=this.heartbeatSentAt?Date.now()-this.heartbeatSentAt:void 0;this.clearHeartbeats();try{this.heartbeatCallback(s.status==="ok"?"ok":"error",c)}catch(o){this.log("error","error in heartbeat callback",o)}this.pendingHeartbeatRef=null,this.heartbeatSentAt=null,this.autoSendHeartbeat&&(this.heartbeatTimer=setTimeout(()=>this.sendHeartbeat(),this.heartbeatIntervalMs))}this.hasLogger()&&this.log("receive",`${s.status||""} ${t} ${i} ${a&&"("+a+")"||""}`.trim(),s);for(let c=0;c<this.channels.length;c++){let o=this.channels[c];o.isMember(t,i,s,r)&&o.trigger(i,s,a,r)}this.triggerStateCallbacks("message",e)})}triggerStateCallbacks(n,...e){try{this.stateChangeCallbacks[n].forEach(([t,i])=>{try{i(...e)}catch(s){this.log("error",`error in ${n} callback`,s)}})}catch(t){this.log("error",`error triggering ${n} callbacks`,t)}}leaveOpenTopic(n){let e=this.channels.find(t=>t.topic===n&&(t.isJoined()||t.isJoining()));e&&(this.hasLogger()&&this.log("transport",`leaving duplicate topic "${n}"`),e.leave())}};var K3=class n{constructor(e,t){let i=cd(t);this.presence=new Rl(e.getChannel(),i),this.presence.onJoin((s,a,r)=>{let c=n.onJoinPayload(s,a,r);e.getChannel().trigger("presence",c)}),this.presence.onLeave((s,a,r)=>{let c=n.onLeavePayload(s,a,r);e.getChannel().trigger("presence",c)}),this.presence.onSync(()=>{e.getChannel().trigger("presence",{event:"sync"})})}get state(){return n.transformState(this.presence.state)}static transformState(e){return e=rd(e),Object.getOwnPropertyNames(e).reduce((t,i)=>{let s=e[i];return t[i]=Ds(s),t},{})}static onJoinPayload(e,t,i){let s=Il(t),a=Ds(i);return{event:"join",key:e,currentPresences:s,newPresences:a}}static onLeavePayload(e,t,i){let s=Il(t),a=Ds(i);return{event:"leave",key:e,currentPresences:s,leftPresences:a}}};function Ds(n){return n.metas.map(e=>{let t=Object.getOwnPropertyDescriptors(e),i=Object.defineProperties({},t);return i.presence_ref=i.phx_ref,delete i.phx_ref,delete i.phx_ref_prev,i})}function rd(n){return JSON.parse(JSON.stringify(n))}function cd(n){return n?.events&&{events:n.events}}function Il(n){return n?.metas?Ds(n):[]}var rc;(function(n){n.SYNC="sync",n.JOIN="join",n.LEAVE="leave"})(rc||(rc={}));var E0=class{get state(){return this.presenceAdapter.state}constructor(e,t){this.channel=e,this.presenceAdapter=new K3(this.channel.channelAdapter,t)}};function Dl(n){if(n instanceof Error)return n;if(typeof n=="string")return new Error(n);if(n&&typeof n=="object"){let e=n;if(typeof e.code=="number"){let t=typeof e.reason=="string"&&e.reason?` (${e.reason})`:"";return new Error(`socket closed: ${e.code}${t}`,{cause:n})}return new Error("channel error: transport failure",{cause:n})}return new Error("channel error: connection lost")}var Y3=class{constructor(e,t,i){let s=od(i);this.channel=e.getSocket().channel(t,s),this.socket=e}get state(){return this.channel.state}set state(e){this.channel.state=e}get joinedOnce(){return this.channel.joinedOnce}get joinPush(){return this.channel.joinPush}get rejoinTimer(){return this.channel.rejoinTimer}on(e,t){return this.channel.on(e,t)}off(e,t){this.channel.off(e,t)}subscribe(e){return this.channel.join(e)}unsubscribe(e){return this.channel.leave(e)}teardown(){this.channel.teardown()}onClose(e){this.channel.onClose(e)}onError(e){return this.channel.onError(e)}push(e,t,i){let s;try{s=this.channel.push(e,t,i)}catch{throw new Error(`tried to push '${e}' to '${this.channel.topic}' before joining. Use channel.subscribe() before pushing events`)}if(this.channel.pushBuffer.length>Tl){let a=this.channel.pushBuffer.shift();a.cancelTimeout(),this.socket.log("channel",`discarded push due to buffer overflow: ${a.event}`,a.payload())}return s}updateJoinPayload(e){let t=this.channel.joinPush.payload();this.channel.joinPush.payload=()=>Object.assign(Object.assign({},t),e)}canPush(){return this.socket.isConnected()&&this.state===Y1.joined}isJoined(){return this.state===Y1.joined}isJoining(){return this.state===Y1.joining}isClosed(){return this.state===Y1.closed}isLeaving(){return this.state===Y1.leaving}updateFilterBindings(e){this.channel.filterBindings=e}updatePayloadTransform(e){this.channel.onMessage=e}getChannel(){return this.channel}};function od(n){return{config:Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},n.config)}}var ld=/[,()"\\]/,fd=n=>ld.test(n)||n!==n.trim(),hd=n=>`"${n.replace(/\\/g,"\\\\").replace(/"/g,'\\"')}"`,kl=n=>{let e=n===null?"null":String(n);return fd(e)?hd(e):e},ud=n=>n===null?"null":String(n),dd=(n,e)=>{if(n==="in"){let t=Array.isArray(e)?e:[e];if(t.length===0)throw new Error("Realtime `in` filter requires at least one value.");return`in.(${Array.from(new Set(t)).map(s=>kl(s)).join(",")})`}return n==="is"?`is.${ud(e)}`:`${n}.${kl(e)}`},N0=class{constructor(){this.filters=[]}add(e,t,i,s=!1){let a=s?"not.":"";return this.filters.push(`${e}=${a}${dd(t,i)}`),this}eq(e,t){return this.add(e,"eq",t)}neq(e,t){return this.add(e,"neq",t)}gt(e,t){return this.add(e,"gt",t)}gte(e,t){return this.add(e,"gte",t)}lt(e,t){return this.add(e,"lt",t)}lte(e,t){return this.add(e,"lte",t)}in(e,t){return this.add(e,"in",t)}like(e,t){return this.add(e,"like",t)}ilike(e,t){return this.add(e,"ilike",t)}match(e,t){return this.add(e,"match",t)}imatch(e,t){return this.add(e,"imatch",t)}is(e,t){return this.add(e,"is",t)}isDistinct(e,t){return this.add(e,"isdistinct",t)}not(e,t,i){return this.add(e,t,i,!0)}build(){return this.filters.join(",")}toString(){return this.build()}};var cc;(function(n){n.ALL="*",n.INSERT="INSERT",n.UPDATE="UPDATE",n.DELETE="DELETE"})(cc||(cc={}));var Zt;(function(n){n.BROADCAST="broadcast",n.PRESENCE="presence",n.POSTGRES_CHANGES="postgres_changes",n.SYSTEM="system"})(Zt||(Zt={}));var J1;(function(n){n.SUBSCRIBED="SUBSCRIBED",n.TIMED_OUT="TIMED_OUT",n.CLOSED="CLOSED",n.CHANNEL_ERROR="CHANNEL_ERROR"})(J1||(J1={}));var R0=class n{get state(){return this.channelAdapter.state}set state(e){this.channelAdapter.state=e}get joinedOnce(){return this.channelAdapter.joinedOnce}get timeout(){return this.socket.timeout}get joinPush(){return this.channelAdapter.joinPush}get rejoinTimer(){return this.channelAdapter.rejoinTimer}constructor(e,t={config:{}},i){var s,a;if(this.topic=e,this.params=t,this.socket=i,this.bindings={},this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:"",enabled:!1},private:!1},t.config),this.channelAdapter=new Y3(this.socket.socketAdapter,e,this.params),this.presence=new E0(this),this._onClose(()=>{this.socket._remove(this)}),this._updateFilterTransform(),this.broadcastEndpointURL=Ns(this.socket.socketAdapter.endPointURL()),this.private=this.params.config.private||!1,!this.private&&(!((a=(s=this.params.config)===null||s===void 0?void 0:s.broadcast)===null||a===void 0)&&a.replay))throw new Error(`tried to use replay on public channel '${this.topic}'. It must be a private channel.`)}subscribe(e,t=this.timeout){var i,s,a,r;if(this.socket.isConnected()||this.socket.connect(),this.channelAdapter.isClosed()){let{config:{broadcast:c,presence:o,private:l,postgres_changes_options:f}}=this.params,u=(s=(i=this.bindings.postgres_changes)===null||i===void 0?void 0:i.map(m=>m.filter))!==null&&s!==void 0?s:[],h=!!this.bindings[Zt.PRESENCE]&&this.bindings[Zt.PRESENCE].length>0||((a=this.params.config.presence)===null||a===void 0?void 0:a.enabled)===!0,d={},p=Object.assign({broadcast:c,presence:Object.assign(Object.assign({},o),{enabled:h}),postgres_changes:u,private:l},f?{postgres_changes_options:f}:{});this.socket.accessTokenValue&&(d.access_token=this.socket.accessTokenValue),this._onError(m=>{e?.(J1.CHANNEL_ERROR,Dl(m))}),this._onClose(()=>e?.(J1.CLOSED)),this.updateJoinPayload(Object.assign({config:p},d)),this._updateFilterMessage();let v=f?.wait&&u.length>0?Math.max(t,((r=f.timeout)!==null&&r!==void 0?r:Cl)+wl):t;this.channelAdapter.subscribe(v).receive("ok",async({postgres_changes:m})=>{if(this.socket._isManualToken()||this.socket.setAuth(),m===void 0){e?.(J1.SUBSCRIBED);return}this._updatePostgresBindings(m,e)}).receive("error",m=>{this.state=Y1.errored;let g=Object.values(m).join(", ")||"error";e?.(J1.CHANNEL_ERROR,new Error(g,{cause:m}))}).receive("timeout",()=>{e?.(J1.TIMED_OUT)})}return this}_updatePostgresBindings(e,t){var i;let s=this.bindings.postgres_changes,a=(i=s?.length)!==null&&i!==void 0?i:0,r=[];for(let c=0;c<a;c++){let o=s[c],{filter:{event:l,schema:f,table:u,filter:h}}=o,d=e&&e[c];if(d&&d.event===l&&n.isFilterValueEqual(d.schema,f)&&n.isFilterValueEqual(d.table,u)&&n.isFilterValueEqual(d.filter,h))r.push(Object.assign(Object.assign({},o),{id:d.id}));else{this.unsubscribe(),this.state=Y1.errored,t?.(J1.CHANNEL_ERROR,new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=r,this.state!=Y1.errored&&t&&t(J1.SUBSCRIBED)}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,i){let s=this.channelAdapter.isJoined()||this.channelAdapter.isJoining(),a=e===Zt.PRESENCE||e===Zt.POSTGRES_CHANGES;if(s&&a)throw this.socket.log("channel",`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`),new Error(`cannot add \`${e}\` callbacks for ${this.topic} after \`subscribe()\`.`);return this._on(e,t,i)}async httpSend(e,t,i={}){var s;if(t==null)return Promise.reject(new Error("Payload is required for httpSend()"));let a=t instanceof ArrayBuffer||ArrayBuffer.isView(t),r={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":a?"application/octet-stream":"application/json"};this.socket.accessTokenValue&&(r.Authorization=`Bearer ${this.socket.accessTokenValue}`);let c=new URL(this.broadcastEndpointURL);if(c.pathname+=`/${encodeURIComponent(this.subTopic)}/events/${encodeURIComponent(e)}`,this.private&&c.searchParams.set("private","true"),i.persist){if(!this.private)return Promise.reject(new Error("Realtime httpSend() cannot store a message on a public channel."));let u=typeof i.persist=="object"?i.persist.ttl:void 0;u===void 0?c.searchParams.set("persist","true"):c.searchParams.set("persist[ttl]",String(u))}let o={method:"POST",headers:r,body:a?t:JSON.stringify(t)},l=await this._fetchWithTimeout(c.toString(),o,(s=i.timeout)!==null&&s!==void 0?s:this.timeout);if(l.status===202)return{success:!0};if(l.status===404)return Promise.reject(new Error("httpSend() requires Realtime server v2.97.0 or newer; the endpoint returned 404. Update your Supabase CLI to a recent version, or upgrade the Realtime server in your self-hosted setup. See https://github.com/supabase/supabase-js/blob/master/packages/core/realtime-js/migrations/httpsend-server-version.md"));let f=l.statusText;try{let u=await l.json();f=u.error||u.message||f}catch{}return Promise.reject(new Error(f))}async send(e,t={}){var i,s;if(e.type==="broadcast"&&e.persist&&(!this.private||this.socket.vsn===Ts)){let a=this.private?"Realtime send() cannot store a message with protocol 1.0.0. Use httpSend() or connect with vsn 2.0.0.":"Realtime send() cannot store a message on a public channel.";return this.socket.hasLogger()?this.socket.log("channel",a):console.error(a),"error"}if(!this.channelAdapter.canPush()&&e.type==="broadcast"){let a="Realtime send() is automatically falling back to REST API. This behavior will be deprecated in the future. Please use httpSend() explicitly for REST delivery.";this.socket.hasLogger()?this.socket.log("channel",a):console.warn(a);let{event:r,payload:c}=e;if(e.persist){let f="Realtime send() fell back to REST and cannot store this message. The batch endpoint does not support persistence. Use httpSend() or send after the channel is connected and subscribed.";return this.socket.hasLogger()?this.socket.log("channel",f):console.error(f),"error"}let o={apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"};this.socket.accessTokenValue&&(o.Authorization=`Bearer ${this.socket.accessTokenValue}`);let l={method:"POST",headers:o,body:JSON.stringify({messages:[{topic:this.subTopic,event:r,payload:c,private:this.private}]})};try{let f=await this._fetchWithTimeout(this.broadcastEndpointURL,l,(i=t.timeout)!==null&&i!==void 0?i:this.timeout);return await((s=f.body)===null||s===void 0?void 0:s.cancel()),f.ok?"ok":"error"}catch(f){return f instanceof Error&&f.name==="AbortError"?"timed out":"error"}}else return new Promise(a=>{var r,c,o;let l=this.channelAdapter.push(e.type,e,t.timeout||this.timeout);e.type==="broadcast"&&!(!((o=(c=(r=this.params)===null||r===void 0?void 0:r.config)===null||c===void 0?void 0:c.broadcast)===null||o===void 0)&&o.ack)&&a("ok"),l.receive("ok",()=>a("ok")),l.receive("error",f=>a(e.persist&&typeof f?.error=="string"?f.error:"error")),l.receive("timeout",()=>a("timed out"))})}updateJoinPayload(e){this.channelAdapter.updateJoinPayload(e)}async unsubscribe(e=this.timeout){return new Promise(t=>{this.channelAdapter.unsubscribe(e).receive("ok",()=>t("ok")).receive("timeout",()=>t("timed out")).receive("error",()=>t("error"))})}teardown(){this.channelAdapter.teardown()}async _fetchWithTimeout(e,t,i){let s=new AbortController,a=setTimeout(()=>s.abort(),i),r=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:s.signal}));return clearTimeout(a),r}_on(e,t,i){var s;let a=e.toLocaleLowerCase(),r=t?.filter;if((r instanceof N0||typeof r=="object"&&r!==null&&typeof r.build=="function")&&(t=Object.assign(Object.assign({},t),{filter:r.build()})),a===Zt.POSTGRES_CHANGES&&((s=this.bindings[a])===null||s===void 0?void 0:s.find(f=>n.isSamePostgresFilter(f.filter,t))))return this.socket.log("error",`duplicate \`postgres_changes\` binding for ${this.topic} ignored`,t),this;let c=this.channelAdapter.on(e,i),o={type:a,filter:t,callback:i,ref:c};return this.bindings[a]?this.bindings[a].push(o):this.bindings[a]=[o],this._updateFilterMessage(),this}_onClose(e){this.channelAdapter.onClose(e)}_onError(e){this.channelAdapter.onError(e)}_updateFilterMessage(){this.channelAdapter.updateFilterBindings((e,t,i)=>{var s,a,r,c,o,l,f;let u=e.event.toLocaleLowerCase();if(this._notThisChannelEvent(u,i))return!1;let h=(s=this.bindings[u])===null||s===void 0?void 0:s.find(d=>d.ref===e.ref);if(!h)return!0;if(["broadcast","presence","postgres_changes"].includes(u))if("id"in h){let d=h.id,p=(a=h.filter)===null||a===void 0?void 0:a.event;return d&&((r=t.ids)===null||r===void 0?void 0:r.includes(d))&&(p==="*"||p?.toLocaleLowerCase()===((c=t.data)===null||c===void 0?void 0:c.type.toLocaleLowerCase()))}else{let d=(l=(o=h?.filter)===null||o===void 0?void 0:o.event)===null||l===void 0?void 0:l.toLocaleLowerCase();return d==="*"||d===((f=t?.event)===null||f===void 0?void 0:f.toLocaleLowerCase())}else return h.type.toLocaleLowerCase()===u})}_notThisChannelEvent(e,t){let{close:i,error:s,leave:a,join:r}=As;return t&&[i,s,a,r].includes(e)&&t!==this.joinPush.ref}_updateFilterTransform(){this.channelAdapter.updatePayloadTransform((e,t,i)=>{if(typeof t=="object"&&"ids"in t){let s=t.data,{schema:a,table:r,commit_timestamp:c,type:o,errors:l}=s;return Object.assign(Object.assign({},{schema:a,table:r,commit_timestamp:c,eventType:o,new:{},old:{},errors:l}),this._getPayloadRecords(s))}return t})}copyBindings(e){if(this.joinedOnce)throw new Error("cannot copy bindings into joined channel");for(let t in e.bindings)for(let i of e.bindings[t])this._on(i.type,i.filter,i.callback)}static isFilterValueEqual(e,t){return(e??void 0)===(t??void 0)}static isSamePostgresFilter(e,t){var i,s,a,r;let c=(s=(i=e?.select)===null||i===void 0?void 0:i.join())!==null&&s!==void 0?s:void 0,o=(r=(a=t?.select)===null||a===void 0?void 0:a.join())!==null&&r!==void 0?r:void 0;return e?.event===t?.event&&n.isFilterValueEqual(e?.schema,t?.schema)&&n.isFilterValueEqual(e?.table,t?.table)&&n.isFilterValueEqual(e?.filter,t?.filter)&&c===o}_getPayloadRecords(e){let t={new:{},old:{}};return(e.type==="INSERT"||e.type==="UPDATE")&&(t.new=nc(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(t.old=nc(e.columns,e.old_record)),t}};var Z3=class{constructor(e,t){this.socket=new Pl(e,t)}get timeout(){return this.socket.timeout}get endPoint(){return this.socket.endPoint}get transport(){return this.socket.transport}get heartbeatIntervalMs(){return this.socket.heartbeatIntervalMs}get heartbeatCallback(){return this.socket.heartbeatCallback}set heartbeatCallback(e){this.socket.heartbeatCallback=e}get heartbeatTimer(){return this.socket.heartbeatTimer}get pendingHeartbeatRef(){return this.socket.pendingHeartbeatRef}get reconnectTimer(){return this.socket.reconnectTimer}get vsn(){return this.socket.vsn}get encode(){return this.socket.encode}get decode(){return this.socket.decode}get reconnectAfterMs(){return this.socket.reconnectAfterMs}get sendBuffer(){return this.socket.sendBuffer}get stateChangeCallbacks(){return this.socket.stateChangeCallbacks}connect(){this.socket.connect()}disconnect(e,t,i,s=1e4){return new Promise(a=>{setTimeout(()=>a("timeout"),s),this.socket.disconnect(()=>{e(),a("ok")},t,i)})}push(e){this.socket.push(e)}log(e,t,i){this.socket.log(e,t,i)}hasLogger(){return this.socket.hasLogger()}makeRef(){return this.socket.makeRef()}onOpen(e){this.socket.onOpen(e)}onClose(e){this.socket.onClose(e)}onError(e){this.socket.onError(e)}onMessage(e){this.socket.onMessage(e)}isConnected(){return this.socket.isConnected()}isConnecting(){return this.socket.connectionState()==X3.connecting}isDisconnecting(){return this.socket.connectionState()==X3.closing}connectionState(){return this.socket.connectionState()}endPointURL(){return this.socket.endPointURL()}sendHeartbeat(){this.socket.sendHeartbeat()}getSocket(){return this.socket}};var Fl={HEARTBEAT_INTERVAL:25e3,RECONNECT_DELAY:10,HEARTBEAT_TIMEOUT_FALLBACK:100},md=[1e3,2e3,5e3,1e4],gd=1e4;function Md(){let n=new Map;return{get length(){return n.size},clear(){n.clear()},getItem(e){return n.has(e)?n.get(e):null},key(e){var t;return(t=Array.from(n.keys())[e])!==null&&t!==void 0?t:null},removeItem(e){n.delete(e)},setItem(e,t){n.set(e,String(t))}}}function vd(){try{if(typeof globalThis<"u"&&globalThis.sessionStorage)return globalThis.sessionStorage}catch{}return Md()}var xd=`
  addEventListener("message", (e) => {
    if (e.data.event === "start") {
      setInterval(() => postMessage({ event: "keepAlive" }), e.data.interval);
    }
  });`,P0=class{get endPoint(){return this.socketAdapter.endPoint}get timeout(){return this.socketAdapter.timeout}get transport(){return this.socketAdapter.transport}get heartbeatCallback(){return this.socketAdapter.heartbeatCallback}get heartbeatIntervalMs(){return this.socketAdapter.heartbeatIntervalMs}get heartbeatTimer(){return this.worker?this._workerHeartbeatTimer:this.socketAdapter.heartbeatTimer}get pendingHeartbeatRef(){return this.worker?this._pendingWorkerHeartbeatRef:this.socketAdapter.pendingHeartbeatRef}get reconnectTimer(){return this.socketAdapter.reconnectTimer}get vsn(){return this.socketAdapter.vsn}get encode(){return this.socketAdapter.encode}get decode(){return this.socketAdapter.decode}get reconnectAfterMs(){return this.socketAdapter.reconnectAfterMs}get sendBuffer(){return this.socketAdapter.sendBuffer}get stateChangeCallbacks(){return this.socketAdapter.stateChangeCallbacks}constructor(e,t){var i;if(this.channels=new Array,this.accessTokenValue=null,this.accessToken=null,this.apiKey=null,this.httpEndpoint="",this.headers={},this.params={},this.ref=0,this.serializer=new Al,this._manuallySetToken=!1,this._authPromise=null,this._authGeneration=0,this._workerHeartbeatTimer=void 0,this._pendingWorkerHeartbeatRef=null,this._pendingDisconnectTimer=null,this._disconnectOnEmptyChannelsAfterMs=0,this._resolveFetch=a=>a?(...r)=>a(...r):(...r)=>fetch(...r),!(!((i=t?.params)===null||i===void 0)&&i.apikey))throw new Error("API key is required to connect to Realtime");this.apiKey=t.params.apikey;let s=this._initializeOptions(t);this.socketAdapter=new Z3(e,s),this.httpEndpoint=Ns(e),this.fetch=this._resolveFetch(t?.fetch)}connect(){if(!(this.isConnecting()||this.isDisconnecting()||this.isConnected())){this.accessToken&&!this._authPromise&&this._setAuthSafely("connect"),this._setupConnectionHandlers();try{this.socketAdapter.connect()}catch(e){let t=e.message;throw new Error(`WebSocket not available: ${t}`)}this._handleNodeJsRaceCondition()}}endpointURL(){return this.socketAdapter.endPointURL()}async disconnect(e,t){return this._cancelPendingDisconnect(),this.isDisconnecting()?"ok":await this.socketAdapter.disconnect(()=>{clearInterval(this._workerHeartbeatTimer),this._terminateWorker()},e,t)}getChannels(){return this.channels}async removeChannel(e){let t=await e.unsubscribe();return t==="ok"&&e.teardown(),t}async removeAllChannels(){let e=this.channels.map(async i=>{let s=await i.unsubscribe();return i.teardown(),s}),t=await Promise.all(e);return await this.disconnect(),t}log(e,t,i){this.socketAdapter.log(e,t,i)}hasLogger(){return this.socketAdapter.hasLogger()}connectionState(){return this.socketAdapter.connectionState()||X3.closed}isConnected(){return this.socketAdapter.isConnected()}isConnecting(){return this.socketAdapter.isConnecting()}isDisconnecting(){return this.socketAdapter.isDisconnecting()}channel(e,t={config:{}}){let i=`realtime:${e}`,s=this.getChannels().find(a=>a.topic===i);if(s)return s;{let a=new R0(`realtime:${e}`,t,this);return this._cancelPendingDisconnect(),this.channels.push(a),a}}push(e){this.socketAdapter.push(e)}async setAuth(e=null){let t=++this._authGeneration,i=this._performAuth(e,t);t===this._authGeneration&&(this._authPromise=i);try{await i}finally{this._authPromise===i&&(this._authPromise=null)}}_isManualToken(){return this._manuallySetToken}async sendHeartbeat(){this.socketAdapter.sendHeartbeat()}onHeartbeat(e){this.socketAdapter.heartbeatCallback=this._wrapHeartbeatCallback(e)}_makeRef(){return this.socketAdapter.makeRef()}_remove(e){this.channels=this.channels.filter(t=>t.topic!==e.topic),this.channels.length===0&&(this.log("transport","no channels remaining, scheduling disconnect"),this._schedulePendingDisconnect())}_schedulePendingDisconnect(){if(this._cancelPendingDisconnect(),this._disconnectOnEmptyChannelsAfterMs===0){this.log("transport","disconnecting immediately - no channels"),this.disconnect();return}this._pendingDisconnectTimer=setTimeout(()=>{this._pendingDisconnectTimer=null,this.channels.length===0&&(this.log("transport","deferred disconnect fired - no channels, disconnecting"),this.disconnect())},this._disconnectOnEmptyChannelsAfterMs),this.log("transport",`deferred disconnect scheduled in ${this._disconnectOnEmptyChannelsAfterMs}ms`)}_cancelPendingDisconnect(){this._pendingDisconnectTimer!==null&&(this.log("transport","pending disconnect cancelled - channel activity detected"),clearTimeout(this._pendingDisconnectTimer),this._pendingDisconnectTimer=null)}async _performAuth(e,t){let i,s=!1;if(e)i=e,s=!0;else if(this.accessToken)try{i=await this.accessToken()}catch(a){this.log("error","Error fetching access token from callback",a),i=this.accessTokenValue}else i=this.accessTokenValue;t===this._authGeneration&&(this.accessToken?this._manuallySetToken=!1:s&&(this._manuallySetToken=!0),this.accessTokenValue!=i&&(this.accessTokenValue=i,this.channels.forEach(a=>{let r={access_token:i,version:bl};a.updateJoinPayload(r),a.joinedOnce&&a.channelAdapter.isJoined()&&a.channelAdapter.push(As.access_token,{access_token:i})})))}async _waitForAuthIfNeeded(){this._authPromise&&await this._authPromise}_setAuthSafely(e="general"){this._isManualToken()||this.setAuth().catch(t=>{this.log("error",`Error setting auth in ${e}`,t)})}_setupConnectionHandlers(){this.socketAdapter.onOpen(()=>{(this._authPromise||(this.accessToken&&!this.accessTokenValue?this.setAuth():Promise.resolve())).catch(t=>{this.log("error","error waiting for auth on connect",t)}),this.worker&&!this.workerRef&&this._startWorkerHeartbeat()}),this.socketAdapter.onClose(()=>{this.worker&&this.workerRef&&this._terminateWorker()}),this.socketAdapter.onMessage(e=>{e.ref&&e.ref===this._pendingWorkerHeartbeatRef&&(this._pendingWorkerHeartbeatRef=null)})}_handleNodeJsRaceCondition(){this.socketAdapter.isConnected()&&this.socketAdapter.getSocket().onConnOpen()}_wrapHeartbeatCallback(e){return(t,i)=>{t!=="disconnected"&&(t=="sent"&&this._setAuthSafely(),e&&e(t,i))}}_startWorkerHeartbeat(){this.workerUrl?this.log("worker",`starting worker for from ${this.workerUrl}`):this.log("worker","starting default worker");let e=this._workerObjectUrl(this.workerUrl);this.workerRef=new Worker(e),this.workerRef.onerror=t=>{this.log("worker","worker error",t.message),this._terminateWorker(),this.disconnect()},this.workerRef.onmessage=t=>{t.data.event==="keepAlive"&&this.sendHeartbeat()},this.workerRef.postMessage({event:"start",interval:this.heartbeatIntervalMs})}_terminateWorker(){this.workerRef&&(this.log("worker","terminating worker"),this.workerRef.terminate(),this.workerRef=void 0)}_workerObjectUrl(e){let t;if(e)t=e;else{let i=new Blob([xd],{type:"application/javascript"});t=URL.createObjectURL(i)}return t}_initializeOptions(e){var t,i,s,a,r,c,o,l,f,u,h,d;this.worker=(t=e?.worker)!==null&&t!==void 0?t:!1,this.accessToken=(i=e?.accessToken)!==null&&i!==void 0?i:null;let p={};p.timeout=(s=e?.timeout)!==null&&s!==void 0?s:Ll,p.heartbeatIntervalMs=(a=e?.heartbeatIntervalMs)!==null&&a!==void 0?a:Fl.HEARTBEAT_INTERVAL,this._disconnectOnEmptyChannelsAfterMs=(r=e?.disconnectOnEmptyChannelsAfterMs)!==null&&r!==void 0?r:2*((c=e?.heartbeatIntervalMs)!==null&&c!==void 0?c:Fl.HEARTBEAT_INTERVAL),p.transport=(o=e?.transport)!==null&&o!==void 0?o:ec.getWebSocketConstructor(),p.params=e?.params,p.logger=e?.logger,p.heartbeatCallback=this._wrapHeartbeatCallback(e?.heartbeatCallback),p.sessionStorage=(l=e?.sessionStorage)!==null&&l!==void 0?l:vd(),p.reconnectAfterMs=(f=e?.reconnectAfterMs)!==null&&f!==void 0?f:(y=>md[y-1]||gd);let v,m,g=(u=e?.vsn)!==null&&u!==void 0?u:zl;switch(g){case Ts:v=(y,T)=>T(JSON.stringify(y)),m=(y,T)=>T(JSON.parse(y));break;case tc:v=this.serializer.encode.bind(this.serializer),m=this.serializer.decode.bind(this.serializer);break;default:throw new Error(`Unsupported serializer version: ${g}`)}if(p.vsn=g,p.encode=(h=e?.encode)!==null&&h!==void 0?h:v,p.decode=(d=e?.decode)!==null&&d!==void 0?d:m,p.beforeReconnect=this._reconnectAuth.bind(this),(e?.logLevel||e?.log_level)&&(this.logLevel=e.logLevel||e.log_level,p.params=Object.assign(Object.assign({},p.params),{log_level:this.logLevel})),this.worker){if(typeof window<"u"&&!window.Worker)throw new Error("Web Worker is not supported");this.workerUrl=e?.workerUrl,p.autoSendHeartbeat=!this.worker}return p}async _reconnectAuth(){await this._waitForAuthIfNeeded(),this.isConnected()||this.connect()}};var _d={url:"https://tavsogczidzskufhnfwd.supabase.co",key:"sb_publishable_4dz_GhOfOZTeqgqUbBLXgQ_ZWikF5cY"},oc={verbunden:6e3,getrennt:2e3},z4=class extends Error{constructor(e,t=e){super(t),this.code=e}},ks=class{#e;#t=null;constructor(e=_d){this.#e=e}async#i(e,t={}){let i;try{i=await fetch(`${this.#e.url}/rest/v1/${e}`,{...t,headers:{apikey:this.#e.key,"Content-Type":"application/json",...t.headers}})}catch(r){throw new z4("netz",String(r?.message??r))}let s=await i.text(),a=null;try{a=s?JSON.parse(s):null}catch{}if(!i.ok){let r=a?.message??`HTTP ${i.status}`;throw new z4(["voll","unbekannt","kein Platz"].includes(r)?r:"netz",r)}return a}#n(e,t){return this.#i(`rpc/${e}`,{method:"POST",body:JSON.stringify(t)})}erstelle(){return this.#n("erstelle_partie",{p_farbe:"w"})}beitrete(e){return this.#n("beitrete_partie",{p_code:e})}async lade(e){return(await this.#i(`partien?code=eq.${encodeURIComponent(e)}&select=*`))?.[0]??null}ziehe(e,t,i){let s={von:t.von,nach:t.nach};return t.umwandlung&&(s.umwandlung=t.umwandlung),this.#n("ziehe",{p_code:e.code,p_token:e.token,p_zug:s,p_anzahl:i})}gibAuf(e){return this.#n("gib_auf",{p_code:e.code,p_token:e.token})}neueRunde(e){return this.#n("neue_runde",{p_code:e.code,p_token:e.token})}beobachte(e,{stand:t,gegner:i,verbindung:s}){let a=e.farbe==="w"?"b":"w",r=!1,c=!1,o=null;try{this.#t??=new P0(`${this.#e.url.replace(/^http/,"ws")}/realtime/v1`,{params:{apikey:this.#e.key}}),o=this.#t.channel(`partie:${e.code}`,{config:{presence:{key:e.farbe}}}),o.on("postgres_changes",{event:"UPDATE",schema:"public",table:"partien",filter:`code=eq.${e.code}`},h=>{!c&&h?.new&&t(h.new)}).on("presence",{event:"sync"},()=>{c||i(Object.keys(o.presenceState()).includes(a))}).subscribe(h=>{c||(r=h==="SUBSCRIBED",r&&o.track({seit:Date.now()}).catch(()=>{}),s(r))})}catch(h){console.warn("Echtzeit nicht verf\xFCgbar, frage nur regelm\xE4\xDFig nach:",h)}let l=0,f=async()=>{if(!c){if(!document.hidden)try{let h=await this.lade(e.code);!c&&h&&t(h)}catch{}c||(l=setTimeout(f,r?oc.verbunden:oc.getrennt))}};l=setTimeout(f,oc.getrennt);let u=()=>{document.hidden||c||(clearTimeout(l),f())};return document.addEventListener("visibilitychange",u),()=>{c=!0,clearTimeout(l),document.removeEventListener("visibilitychange",u),o&&this.#t?.removeChannel(o).catch(()=>{})}}};var Sd="ABCDEFGHJKMNPQRSTUVWXYZ23456789",yd=new RegExp(`^[${Sd}]{6}$`);var bd=(n,e)=>n.von===e.von&&n.nach===e.nach&&(n.umwandlung??null)===(e.umwandlung??null);function Ul(n,e){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++)if(!bd(n[i],e[i]))return{art:"anders"};return n.length===e.length?{art:"gleich"}:e.length>n.length?{art:"weiter",neu:e.slice(t)}:e.length===0?{art:"anders"}:{art:"zurueck"}}function j3(n){if(typeof n!="string")return null;let e=n.lastIndexOf("#"),t=(e>=0?n.slice(e+1):n).replace(/\s+/g,"").toUpperCase();return yd.test(t)?t:null}function Bl(n,e){let t=new URL(n);t.search="",t.hash=e;let i=t.toString();return{link:i,text:`Spiel REVI Schach 3D mit mir! \xD6ffne den Link \u2013 Code ${e}: ${i}`}}var hc="schach3d.einstellungen.v1",Ol="schach3d.uhr.v1",zd=["gegenueber","weitergeben","frei"],Vl=["mensch","leicht","mittel","schwer"],Wl=[0,5,10,15],Ld="b",Cd=550,Fs={w:"Violett",b:"Orange"},wd="https://metanoiaibiza.github.io/revi-schach/",Hl=(()=>{try{return new URLSearchParams(location.search).get("profil")?.replace(/[^a-z0-9]/gi,"").slice(0,12)??""}catch{return""}})(),lc=`schach3d.online.v1${Hl?"."+Hl:""}`,Td={patt:["Patt","Unentschieden \u2013 es gibt keinen erlaubten Zug mehr."],"remis-wiederholung":["Remis","Dreimal dieselbe Stellung."],"remis-material":["Remis","Zu wenig Material f\xFCr ein Matt."],"remis-50":["Remis","50 Z\xFCge ohne Schlagen und ohne Bauernzug."]},jt=(()=>{try{let n=window.localStorage;return n.getItem(hc),n}catch{return null}})();function Ad(){try{let n=JSON.parse(jt?.getItem(hc)??"null");return{modus:zd.includes(n?.modus)?n.modus:"gegenueber",ton:n?.ton!==!1,gegner:Vl.includes(n?.gegner)?n.gegner:"mensch",uhr:Wl.includes(n?.uhr)?n.uhr:0,glanz:n?.glanz!==!1,symbole:n?.symbole!==!1}}catch{return{modus:"gegenueber",ton:!0,gegner:"mensch",uhr:0,glanz:!0,symbole:!0}}}var fc=n=>new Promise(e=>setTimeout(e,n));function Gl(n){document.getElementById("laden").style.display="none",document.getElementById("fehlertext").textContent=n,document.getElementById("fehler").style.display="grid"}async function Ed(){let n=document.getElementById("buehne"),e=document.getElementById("brett"),t=new O0(jt),i=t,s=Ad();y1.an=s.ton;let a;try{a=await il(e,window.__modellUrl??"figuren.json")}catch(H){throw console.warn("Szene konnte nicht erstellt werden:",H),Gl("Bitte die Seite neu laden. Hilft das nicht, unterst\xFCtzt dieser Browser kein WebGL."),H}e.addEventListener("webglcontextlost",H=>{H.preventDefault(),Gl("Das Ger\xE4t hat die Grafik unterbrochen. Bitte die Seite neu laden \u2013 die Partie bleibt erhalten.")}),a.glanz=s.glanz,a.symbole=s.symbole;let r=new ws,c=null,o=!1,l=!1,f=0,u=null,h=null,d=window.__onlineNetz??new ks,p=a.symbolbilder(),v=()=>!h&&s.gegner!=="mensch",m=H=>v()&&H===Ld,g=H=>!h&&s.modus==="gegenueber"&&H==="b"&&!v(),y=()=>!!(u||h?.aufgegeben||i.status().ende),T=()=>h?h.farbe:v()?"w":null,x=()=>h&&s.modus!=="frei"?"weitergeben":s.modus,C=()=>{try{jt?.setItem(hc,JSON.stringify(s))}catch{}},L=al(),M=new bt(s.uhr,L);try{let H=bt.aus(JSON.parse(jt?.getItem(Ol)??"null"),L);H&&H.minuten===s.uhr&&i.zugliste().length>0&&(M=H)}catch{}let b=()=>Re.zeigeUhr(M.aktiv?{w:M.rest("w"),b:M.rest("b"),laeuft:M.laeuft}:null);function F(){if(M.aktiv){i.zugliste().length>0&&!y()&&!Re.menueOffen&&!document.hidden?M.starte(i.amZug()):M.halte();try{jt?.setItem(Ol,JSON.stringify(M.zustand()))}catch{}}b()}function I(H){u=H,q(),Re.brichUmwandlungAb(),c=null,F(),y1.ende(),P(),Y()}function P(){let H=i.status(),re=i.zugliste();Re.aktualisiere({amZug:i.amZug(),status:H,zeit:u,geschlagen:i.geschlagen(),vorteil:i.vorteil(),kannZurueck:re.length>0&&!u&&!h,partieLaeuft:re.length>0,modus:s.modus,gegner:s.gegner,uhr:s.uhr,ton:s.ton,glanz:a.glanz,symbole:s.symbole,bilder:p,zuege:Sl(re),online:h&&{code:h.code,farbe:h.farbe,gegnerBeigetreten:h.gegnerBeigetreten,gegnerDa:h.gegnerDa,wartet:h.wartet,netzFehler:h.netzFehler,aufgegeben:h.aufgegeben}}),a.markiere({gewaehlt:c,ziele:c?i.zielfelder(c):[],letzter:i.letzterZug(),schach:H.koenigsfeld})}function V(H=!1){let re=Ss(x(),T()??i.amZug());re&&(H?(a.rig.gier=re.gier,a.rig.kipp=re.kipp):a.rig.setzeZiel(re),a.anfordern())}function Y(){let H=i.status();if(u){let re=u==="w"?"b":"w";Re.zeigeEnde("Zeit abgelaufen",`${Fs[re]} gewinnt die Partie.`,g(re))}else if(h?.aufgegeben){let re=h.aufgegeben===h.farbe;Re.zeigeEnde(re?"Aufgegeben":"Gewonnen!",re?"Du hast aufgegeben.":`Dein Freund hat aufgegeben \u2013 ${Fs[h.farbe]} gewinnt.`,!1)}else H.ende==="matt"?Re.zeigeEnde("Schachmatt",`${Fs[H.sieger]} gewinnt die Partie.`,g(H.sieger)):H.ende&&Re.zeigeEnde(...Td[H.ende],!1)}async function N(H,re,De){let Xe=i.ziehe(H,re,De);if(!Xe)return!1;o=!0,c=null,F(),a.versteckeMarken();try{await a.spieleZug(Xe)}finally{a.abgleichen(i.figuren()),o=!1}let Ke=i.status();if(u||(Ke.ende?y1.ende():Ke.schach?y1.schach():Xe.geschlagen?y1.schlag():y1.zug()),P(),u)return!0;if(Xe.umwandlung&&a.verwandle(Xe.nach),Ke.ende?(F(),Ke.sieger&&a.juble(Ke.sieger),Y()):(Ke.schach&&a.zittere(Ke.koenigsfeld),V(),J()),h?.ausstehend){let c2=h.ausstehend;h.ausstehend=null,ye(c2)}return!0}async function $(H,re){let De=i.amZug(),Xe;if(re.umwandlung&&(Xe=await Re.frageUmwandlung(De,g(De)),!Xe||y()))return;let Ke=i.zuege().length,c2=h;if(c2&&De!==c2.farbe)return;let N2={von:H,nach:re.nach,umwandlung:Xe};c2&&(c2.wartet=!0);let D=N(H,re.nach,Xe);c2&&(i.zuege().length===Ke+1?Ee(c2,N2,Ke):c2.wartet=!1),await D}async function J(){if(h||!m(i.amZug())||y()||o||l)return;let H=++f;l=!0,P();let[re]=await Promise.all([r.denke(i.fen(),s.gegner),fc(Cd)]);H===f&&(l=!1,(!re||!await N(re.von,re.nach,re.umwandlung))&&P())}function q(){f++,l=!1,r.abbrechen()}async function le(H,re){if(o||Re.dialogOffen)return;if(y())return Y();let De=i.amZug();if(m(De)||h&&De!==h.farbe)return;let Xe=D=>!!D&&i.figuren().some($2=>$2.feld===D&&$2.farbe===De),Ke=c?i.zielfelder(c):[],c2=Ke.find(D=>D.nach===H);if(c2)return $(c,c2);if(Xe(H)){c=H===c?null:H,P(),c&&a.wackle(c);return}let N2=Ke.find(D=>D.nach===re);if(N2)return $(c,N2);c=Xe(re)&&re!==c?re:null,P(),c&&a.wackle(c)}function K(H,re){y1.wecken();let{figur:De,boden:Xe}=a.feldBei(H,re);return le(De,Xe)}function ae(){a.rig.zuruecksetzen(),a.rig.setzeZiel(Ss(x(),T()??i.amZug())??Ss("weitergeben",T()??"w")),a.anfordern()}function ce(){c=null,a.abgleichen(i.figuren()),F(),P(),V(),J()}let ze=H=>{try{H?jt?.setItem(lc,JSON.stringify({code:H.code,farbe:H.farbe,token:H.token})):jt?.removeItem(lc)}catch{}},Fe=()=>{try{let H=JSON.parse(jt?.getItem(lc)??"null");return H&&j3(H.code)===H.code&&["w","b"].includes(H.farbe)&&typeof H.token=="string"?H:null}catch{return null}},ee={voll:["Partie ist voll","In dieser Partie spielen schon zwei. Bitte deinen Freund um einen neuen Link."],unbekannt:["Code nicht gefunden","Diese Online-Partie gibt es nicht. Pr\xFCf den Code oder lass dir einen neuen Link schicken."],"kein Platz":["Platz verloren","Dieses Ger\xE4t geh\xF6rt nicht mehr zu der Partie. Lass dir einen neuen Link schicken."],netz:["Keine Verbindung","Der Spielserver ist gerade nicht erreichbar. Pr\xFCf das Internet und versuch es noch einmal."]},Me=H=>{console.warn("Online:",H),Re.meldung(...ee[H?.code]??ee.netz)};async function ye(H){let re=h;if(!re||H?.code!==re.code||!Array.isArray(H.zuege))return;if(o){re.ausstehend=H;return}re.gegnerBeigetreten||=!!H.gast_da;let De=re.runde!=null&&H.runde!==re.runde;re.runde=H.runde;let Xe=re.aufgegeben;re.aufgegeben=H.aufgegeben??null;let Ke=Ul(i.zuege(),H.zuege);if(Ke.art==="weiter"&&Ke.neu.length===1&&!De){let c2=Ke.neu[0];if(await N(c2.von,c2.nach,c2.umwandlung??void 0))return}Ke.art!=="gleich"&&!(Ke.art==="zurueck"&&re.wartet)&&re===h&&(Re.brichUmwandlungAb(),i.setzeZuege(H.zuege)||console.warn("Stand vom Server ist keine g\xFCltige Partie:",H.zuege),ce(),De&&y1.zug()),P(),re.aufgegeben&&!Xe&&(y1.ende(),a.juble(re.aufgegeben==="w"?"b":"w"),Y())}async function Ee(H,re,De){H.wartet=!0,P();for(let Xe=0;H===h;Xe++)try{let Ke=await d.ziehe(H,re,De);H.wartet=!1,H.netzFehler=!1,Ke?.ok||ye({code:H.code,zuege:Ke?.zuege??[],aufgegeben:Ke?.aufgegeben,runde:Ke?.runde??H.runde,gast_da:!0}),P();return}catch(Ke){if(Ke instanceof z4&&Ke.code!=="netz"){H.wartet=!1,Me(Ke);return}H.netzFehler=!0,P(),await fc(Math.min(8e3,1e3*2**Xe))}}async function xe(H){h&&Be(!1),q(),Re.brichUmwandlungAb(),ze(H),h={code:H.code,farbe:H.farbe,token:H.token,gegnerBeigetreten:H.farbe==="b",gegnerDa:!1,aufgegeben:null,runde:null,wartet:!1,netzFehler:!1,ausstehend:null,abmelden:null};let re=h;i=new O0(null),u=null,M=new bt(0,L);try{location.hash!=="#"+H.code&&history.replaceState(null,"","#"+H.code)}catch{}ce(),re.abmelden=d.beobachte(H,{stand:De=>ye(De),gegner:De=>{re.gegnerDa=De,De&&(re.gegnerBeigetreten=!0),P()},verbindung:()=>P()});try{let De=await d.lade(H.code);if(re!==h)return;if(!De){Be(),Me(new z4("unbekannt"));return}await ye(De)}catch{re===h&&(re.netzFehler=!0,P())}}function Be(H=!0){if(h&&(h.abmelden?.(),h=null,!!H)){ze(null);try{history.replaceState(null,"",location.pathname+location.search)}catch{}i=t,u=null,M=new bt(s.uhr,L),ce()}}async function p2(H){let re=Fe();if(re?.code===H)return xe(re);if(h?.code!==H)try{let De=await d.beitrete(H);await xe(De),Re.meldung("Du bist drin!",`Du spielst ${Fs[De.farbe]}. ${De.farbe==="w"?"Du f\xE4ngst an.":"Dein Freund f\xE4ngt an."}`)}catch(De){Me(De)}}function Ie(H){let re=wd;try{let De=location.hostname;location.protocol==="https:"&&De!=="appassets.androidplatform.net"&&!De.endsWith("claudeusercontent.com")&&!De.endsWith("claude.ai")&&(re=location.origin+location.pathname)}catch{}return Bl(re,H)}async function n2(H){let{link:re,text:De}=Ie(H);try{if(window.AndroidApp?.teile)return window.AndroidApp.teile(De),"geteilt"}catch{}if(navigator.share)try{return await navigator.share({title:"REVI Schach 3D",text:"Spiel REVI Schach 3D mit mir!",url:re}),"geteilt"}catch(Xe){if(Xe?.name==="AbortError")return"abgebrochen"}return a2(re)}async function a2(H){try{return await navigator.clipboard.writeText(H),"kopiert"}catch{try{let re=Object.assign(document.createElement("textarea"),{value:H});re.setAttribute("readonly",""),re.style.cssText="position:fixed;opacity:0",document.body.append(re),re.select();let De=document.execCommand("copy");return re.remove(),De?"kopiert":"fehlgeschlagen"}catch{return"fehlgeschlagen"}}}let Re=fl(document.getElementById("hud"),{zurueck(){if(!(o||u||h)){if(q(),!i.zurueck())return P();m(i.amZug())&&i.zugliste().length>0&&i.zurueck(),y1.zug(),ce()}},neu(){if(!o){if(h){let H=h;d.neueRunde(H).then(()=>d.lade(H.code)).then(re=>re&&ye(re)).catch(Me);return}q(),i.neu(),u=null,M=new bt(s.uhr,L),ce()}},ansicht(H){s.modus=H,C(),P(),V()},gegner(H){!Vl.includes(H)||H===s.gegner||(q(),s.gegner=H,C(),P(),V(),J())},uhr(H){!Wl.includes(H)||H===s.uhr||(s.uhr=H,C(),M=new bt(H,L),u=null,F(),P(),J())},menue:()=>F(),async onlineErstellen(){try{let H=await d.erstelle();await xe(H),Re.zeigeEinladung(Ie(H.code))}catch(H){Me(H)}},onlineBeitreten(H){let re=j3(H);return re?p2(re):Re.meldung("Code ung\xFCltig","Ein Code hat 6 Zeichen, zum Beispiel K7M2QX. Du kannst auch den ganzen Link einf\xFCgen.")},einladen:()=>h&&Re.zeigeEinladung(Ie(h.code)),teilen:()=>h?n2(h.code):Promise.resolve("fehlgeschlagen"),kopieren:()=>h?a2(Ie(h.code).link):Promise.resolve("fehlgeschlagen"),aufgeben(){if(!h||y())return;let H=h;d.gibAuf(H).then(()=>d.lade(H.code)).then(re=>re&&ye(re)).catch(Me)},onlineVerlassen:()=>Be(),symbole(H){s.symbole=H,a.symbole=H,C(),P()},glanz(H){s.glanz=H,a.glanz=H,C(),P()},ansichtZurueck:ae,ton(H){s.ton=H,y1.an=H,H&&y1.zug(),C(),P()},vollbild(){try{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())?.catch?.(()=>{})}catch{}}});nl(e,{tipp:K,doppeltipp(H,re){let{figur:De,boden:Xe}=a.feldBei(H,re);De||Xe?K(H,re):ae()},ziehen(H,re){a.rig.drehe(H,re),a.anfordern()},zoom(H){a.rig.zoome(H),a.anfordern()},verschieben(H,re){a.rig.verschiebe(H,re),a.anfordern()}});function x2(){let H=n.getBoundingClientRect();a.rand=Re.raender(),a.groesse(H.width,H.height,window.devicePixelRatio)}new ResizeObserver(x2).observe(n),window.addEventListener("orientationchange",x2),setInterval(()=>{if(L(),!M.aktiv)return;M.laeuft&&b();let H=y()?null:M.abgelaufen();H&&I(H)},200),document.addEventListener("visibilitychange",F),window.addEventListener("pagehide",F),a.abgleichen(i.figuren()),P(),F(),V(!0),x2(),P(),document.getElementById("laden").style.display="none",i.status().ende&&Y(),J();let _2=j3(location.hash);return _2?p2(_2):Fe()&&xe(Fe()),window.addEventListener("hashchange",()=>{let H=j3(location.hash);H&&H!==h?.code&&p2(H)}),{get spiel(){return i},szene:a,einst:s,gegner:r,online:()=>h&&{code:h.code,farbe:h.farbe,gegnerDa:h.gegnerDa,gegnerBeigetreten:h.gegnerBeigetreten,wartet:h.wartet,aufgegeben:h.aufgegeben},uhr:()=>M,tippeFeld:H=>le(null,H),async ruhig(){for(;o||a.beschaeftigt||l||h?.wartet;)await fc(20)}}}var ql=Ed();window.__schach={fertig:ql};ql.then(n=>Object.defineProperties(window.__schach,Object.getOwnPropertyDescriptors(n)),()=>{});
