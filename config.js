/* Configuração do portal Fast Start 2027, usada por index.html e admin.html. */

// Endereço do App da Web do Fast Start. Não use o do Desafio Q4.
var API_URL = 'https://script.google.com/macros/s/AKfycbyHzlLqzWkMH9kDyYKfaekBmutJ06WyNkr5h1gRaUfpOwhgzNuUMhMmY06rACM3xsaksg/exec';

var PCOR = {'Sabores':'#FFC84A','Retornáveis':'#D3202B','Refri Single':'#FF5A5F','Sucos':'#3DBE4E','Powerade':'#3B8BFF','Aperitivos':'#B07BFF'};
// Imagens dos pilares, as mesmas da apresentação do incentivo.
var PIMG = {'Sabores':'img/sabores.webp','Retornáveis':'img/retornaveis.webp','Refri Single':'img/refri-single.webp','Sucos':'img/sucos.webp','Powerade':'img/powerade.webp','Aperitivos':'img/aperitivos.svg'};
var GRUPO_NOME = {'GC':'Gerentes Comerciais','Mista':'Supervisores mista','Segmentada':'Supervisores segmentada'};

function api(fn){
  var args = Array.prototype.slice.call(arguments,1);
  if(!API_URL) return Promise.reject(new Error('Falta colar o endereço do App da Web no arquivo config.js.'));
  return fetch(API_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({fn:fn,args:args})})
    .then(function(r){ if(!r.ok) throw new Error('O portal não respondeu. Tente de novo.'); return r.json(); },function(){ throw new Error('Sem conexão com o portal. Confira a internet e tente de novo.'); })
    .then(function(x){ if(x&&x.ok) return x; throw new Error(x&&x.erro||'Não foi possível concluir. Tente de novo.'); });
}
function pilaresEmComum(pilares,tipoA,tipoB){
  var b = pilares[tipoB]||[];
  return (pilares[tipoA]||[]).filter(function(p){ return b.indexOf(p)>=0; });
}
