// Без висящих предлогов: короткие слова склеиваются со следующим неразрывным пробелом.
const TP_WORDS='а|без|безо|бы|в|во|вы|где|да|для|до|его|её|если|за|и|из|изо|или|их|к|как|ко|на|над|не|ни|но|о|об|обо|он|от|ото|по|под|при|про|с|со|так|то|у|уж|чем|что|я|ты|мы|же|ли|даже|уже|ещё|чтобы|когда|перед|через|между';
const TP_RE=new RegExp('(^|[\\s\\u00a0(«„"])('+TP_WORDS+'|\\d+) +','gi');
function typo(root){
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
 while((n=w.nextNode())){if(/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))continue;
  let t=n.nodeValue.replace(TP_RE,'$1$2\u00a0').replace(TP_RE,'$1$2\u00a0').replace(/ +([—–])/g,'\u00a0$1').replace(/ +(же|ли|бы)(?![а-яё])/gi,'\u00a0$1');
  if(t!==n.nodeValue)n.nodeValue=t}
}
