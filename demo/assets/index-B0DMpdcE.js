const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/es-D8KoIRzH.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/src-B-t0x91v.js"])))=>i.map(i=>d[i]);
import{n as e,r as t,t as n}from"./rolldown-runtime-BLXQ4ufn.js";import{a as r,i,n as a,r as o,t as s}from"./src-B-t0x91v.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var c;{let e=c||={};e.ElementExample=`element-example`,e.Page=`page`,e.Root=`root`}function l(e,t=e=>e){let n=new Map;return e.filter(e=>{let r=t(e);return!n.get(r)&&(n.set(r,e),!0)})}var u=class{diff(e,t,n={}){let r;typeof n==`function`?(r=n,n={}):`callback`in n&&(r=n.callback);let i=this.castInput(e,n),a=this.castInput(t,n),o=this.removeEmpty(this.tokenize(i,n)),s=this.removeEmpty(this.tokenize(a,n));return this.diffWithOptionsObj(o,s,n,r)}diffWithOptionsObj(e,t,n,r){let i=e=>{if(e=this.postProcess(e,n),r)setTimeout(function(){r(e)},0);else return e},a=t.length,o=e.length,s=1,c=a+o;n.maxEditLength!=null&&(c=Math.min(c,n.maxEditLength));let l=n.timeout??1/0,u=Date.now()+l,d=[{oldPos:-1,lastComponent:void 0}],f=this.extractCommon(d[0],t,e,0,n);if(d[0].oldPos+1>=o&&f+1>=a)return i(this.buildValues(d[0].lastComponent,t,e));let p=-1/0,m=1/0,h=()=>{for(let r=Math.max(p,-s);r<=Math.min(m,s);r+=2){let s,c=d[r-1],l=d[r+1];c&&(d[r-1]=void 0);let u=!1;if(l){let e=l.oldPos-r;u=l&&0<=e&&e<a}let h=c&&c.oldPos+1<o;if(!u&&!h)d[r]=void 0;else{if(s=!h||u&&c.oldPos<l.oldPos?this.addToPath(l,!0,!1,0,n):this.addToPath(c,!1,!0,1,n),f=this.extractCommon(s,t,e,r,n),s.oldPos+1>=o&&f+1>=a)return i(this.buildValues(s.lastComponent,t,e))||!0;d[r]=s,s.oldPos+1>=o&&(m=Math.min(m,r-1)),f+1>=a&&(p=Math.max(p,r+1))}}s++};if(r)(function e(){setTimeout(function(){if(s>c||Date.now()>u)return r(void 0);h()||e()},0)})();else for(;s<=c&&Date.now()<=u;){let e=h();if(e)return e}}addToPath(e,t,n,r,i){let a=e.lastComponent;return a&&!i.oneChangePerToken&&a.added===t&&a.removed===n?{oldPos:e.oldPos+r,lastComponent:{count:a.count+1,added:t,removed:n,previousComponent:a.previousComponent}}:{oldPos:e.oldPos+r,lastComponent:{count:1,added:t,removed:n,previousComponent:a}}}extractCommon(e,t,n,r,i){let a=t.length,o=n.length,s=e.oldPos,c=s-r,l=0;for(;c+1<a&&s+1<o&&this.equals(n[s+1],t[c+1],i);)c++,s++,l++,i.oneChangePerToken&&(e.lastComponent={count:1,previousComponent:e.lastComponent,added:!1,removed:!1});return l&&!i.oneChangePerToken&&(e.lastComponent={count:l,previousComponent:e.lastComponent,added:!1,removed:!1}),e.oldPos=s,c}equals(e,t,n){return n.comparator?n.comparator(e,t):e===t||!!n.ignoreCase&&e.toLowerCase()===t.toLowerCase()}removeEmpty(e){let t=[];for(let n=0;n<e.length;n++)e[n]&&t.push(e[n]);return t}castInput(e,t){return e}tokenize(e,t){return Array.from(e)}join(e){return e.join(``)}postProcess(e,t){return e}get useLongestToken(){return!1}buildValues(e,t,n){let r=[],i;for(;e;)r.push(e),i=e.previousComponent,delete e.previousComponent,e=i;r.reverse();let a=r.length,o=0,s=0,c=0;for(;o<a;o++){let e=r[o];if(e.removed)e.value=this.join(n.slice(c,c+e.count)),c+=e.count;else{if(!e.added&&this.useLongestToken){let r=t.slice(s,s+e.count);r=r.map(function(e,t){let r=n[c+t];return r.length>e.length?r:e}),e.value=this.join(r)}else e.value=this.join(t.slice(s,s+e.count));s+=e.count,e.added||(c+=e.count)}}return r}};function d(e,t){let n=0;for(;n<e.length&&n<t.length;n++)if(e[n]!=t[n])return e.slice(0,n);return e.slice(0,n)}function f(e,t){let n;if(!e||!t||e[e.length-1]!=t[t.length-1])return``;for(n=0;n<e.length&&n<t.length;n++)if(e[e.length-(n+1)]!=t[t.length-(n+1)])return e.slice(-n);return e.slice(-n)}function p(e,t,n){if(e.slice(0,t.length)!=t)throw Error(`string ${JSON.stringify(e)} doesn't start with prefix ${JSON.stringify(t)}; this is a bug`);return n+e.slice(t.length)}function m(e,t,n){if(!t)return e+n;if(e.slice(-t.length)!=t)throw Error(`string ${JSON.stringify(e)} doesn't end with suffix ${JSON.stringify(t)}; this is a bug`);return e.slice(0,-t.length)+n}function h(e,t){return p(e,t,``)}function g(e,t){return m(e,t,``)}function _(e,t){return t.slice(0,ee(e,t))}function ee(e,t){let n=0;e.length>t.length&&(n=e.length-t.length);let r=t.length;e.length<t.length&&(r=e.length);let i=Array(r),a=0;i[0]=0;for(let e=1;e<r;e++){for(t[e]==t[a]?i[e]=i[a]:i[e]=a;a>0&&t[e]!=t[a];)a=i[a];t[e]==t[a]&&a++}a=0;for(let r=n;r<e.length;r++){for(;a>0&&e[r]!=t[a];)a=i[a];e[r]==t[a]&&a++}return a}function te(e,t){let n=[];for(let r of Array.from(t.segment(e))){let e=r.segment;n.length&&/\s/.test(n[n.length-1])&&/\s/.test(e)?n[n.length-1]+=e:n.push(e)}return n}function ne(e,t){if(t)return ie(e,t)[1];let n;for(n=e.length-1;n>=0&&e[n].match(/\s/);n--);return e.substring(n+1)}function re(e,t){if(t)return ie(e,t)[0];let n=e.match(/^\s*/);return n?n[0]:``}function ie(e,t){if(!t)return[re(e),ne(e)];if(t.resolvedOptions().granularity!=`word`)throw Error(`The segmenter passed must have a granularity of "word"`);let n=te(e,t),r=n[0],i=n[n.length-1];return[/\s/.test(r)?r:``,/\s/.test(i)?i:``]}var ae=`a-zA-Z0-9_\\u{AD}\\u{C0}-\\u{D6}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}`,oe=RegExp(`[${ae}]+|\\s+|[^${ae}]`,`ug`),se=new class extends u{equals(e,t,n){return n.ignoreCase&&(e=e.toLowerCase(),t=t.toLowerCase()),e.trim()===t.trim()}tokenize(e,t={}){let n;if(t.intlSegmenter){let r=t.intlSegmenter;if(r.resolvedOptions().granularity!=`word`)throw Error(`The segmenter passed must have a granularity of "word"`);n=te(e,r)}else n=e.match(oe)||[];let r=[],i=null;return n.forEach(e=>{/\s/.test(e)?i==null?r.push(e):r.push(r.pop()+e):i!=null&&/\s/.test(i)?r[r.length-1]==i?r.push(r.pop()+e):r.push(i+e):r.push(e),i=e}),r}join(e){return e.map((e,t)=>t==0?e:e.replace(/^\s+/,``)).join(``)}postProcess(e,t){if(!e||t.oneChangePerToken)return e;let n=null,r=null,i=null;return e.forEach(e=>{e.added?r=e:e.removed?i=e:((r||i)&&le(n,i,r,e,t.intlSegmenter),n=e,r=null,i=null)}),(r||i)&&le(n,i,r,null,t.intlSegmenter),e}};function ce(e,t,n){return n?.ignoreWhitespace!=null&&!n.ignoreWhitespace?function(e,t,n){return ue.diff(e,t,n)}(e,t,n):se.diff(e,t,n)}function le(e,t,n,r,i){if(t&&n){let[a,o]=ie(t.value,i),[s,c]=ie(n.value,i);if(e){let r=d(a,s);e.value=m(e.value,s,r),t.value=h(t.value,r),n.value=h(n.value,r)}if(r){let e=f(o,c);r.value=p(r.value,c,e),t.value=g(t.value,e),n.value=g(n.value,e)}}else if(n){if(e){let e=re(n.value,i);n.value=n.value.substring(e.length)}if(r){let e=re(r.value,i);r.value=r.value.substring(e.length)}}else if(e&&r){let n=re(r.value,i),[a,o]=ie(t.value,i),s=d(n,a);t.value=h(t.value,s);let c=f(h(n,s),o);t.value=g(t.value,c),r.value=p(r.value,n,c),e.value=m(e.value,n,n.slice(0,n.length-c.length))}else if(r){let e=re(r.value,i),n=_(ne(t.value,i),e);t.value=g(t.value,n)}else if(e){let n=_(ne(e.value,i),re(t.value,i));t.value=h(t.value,n)}}var ue=new class extends u{tokenize(e){let t=RegExp(`(\\r?\\n)|[${ae}]+|[^\\S\\n\\r]+|[^${ae}]`,`ug`);return e.match(t)||[]}},de=new class extends u{constructor(){super(...arguments),this.tokenize=pe}equals(e,t,n){return n.ignoreWhitespace?(n.newlineIsToken&&e.includes(`
`)||(e=e.trim()),n.newlineIsToken&&t.includes(`
`)||(t=t.trim())):n.ignoreNewlineAtEof&&!n.newlineIsToken&&(e.endsWith(`
`)&&(e=e.slice(0,-1)),t.endsWith(`
`)&&(t=t.slice(0,-1))),super.equals(e,t,n)}};function fe(e,t,n){return de.diff(e,t,n)}function pe(e,t){t.stripTrailingCr&&(e=e.replace(/\r\n/g,`
`));let n=[],r=e.split(/(\n|\r\n)/);r[r.length-1]||r.pop();for(let e=0;e<r.length;e++){let i=r[e];e%2&&!t.newlineIsToken?n[n.length-1]+=i:n.push(i)}return n}new class extends u{constructor(){super(...arguments),this.tokenize=pe}get useLongestToken(){return!0}castInput(e,t){let{undefinedReplacement:n,stringifyReplacer:r=(e,t)=>t===void 0?n:t}=t;return typeof e==`string`?e:JSON.stringify(me(e,null,null,r),null,`  `)}equals(e,t,n){return super.equals(e.replace(/,([\r\n])/g,`$1`),t.replace(/,([\r\n])/g,`$1`),n)}};function me(e,t,n,r,i){t||=[],n||=[],r&&(e=r(i===void 0?``:i,e));let a=0,o;for(;a<t.length;a+=1)if(t[a]===e)return n[a];if(Object.prototype.toString.call(e)===`[object Array]`){for(t.push(e),o=Array(e.length),n.push(o),a=0;a<e.length;a+=1)o[a]=me(e[a],t,n,r,String(a));return t.pop(),n.pop(),o}if(e&&e.toJSON&&(e=e.toJSON()),typeof e==`object`&&e){t.push(e),o={},n.push(o);let i=[],s;for(s in e)Object.prototype.hasOwnProperty.call(e,s)&&i.push(s);for(i.sort(),a=0;a<i.length;a+=1)s=i[a],o[s]=me(e[s],t,n,r,s);t.pop(),n.pop()}else o=e;return o}function he(e,t,n){t===`__proto__`?Object.defineProperty(e,t,{value:n,enumerable:!0,writable:!0,configurable:!0}):e[t]=n}function ge(e,t){return _e(e,new Map,t)}function _e(e,t,n){if(e&&typeof e==`object`&&!Array.isArray(e)&&e.constructor===Object){if(t.has(e))return t.get(e);let r={};return t.set(e,r),Object.entries(e).sort((e,t)=>n?n({key:e[0],value:e[1]},{key:t[0],value:t[1]}):e[0].localeCompare(t[0])).forEach(([e,i])=>{he(r,e,_e(i,t,n))}),r}return e}var v=t(n(((e,t,n)=>{var r;(function(n,i){typeof e==`object`&&t!==void 0?t.exports=i():typeof r==`function`&&r.amd?r(i):n.JSON5=i()})(n,(function(){function e(e,t){return t={exports:{}},e(t,t.exports),t.exports}var t=e(function(e){var t=e.exports=typeof window<`u`&&window.Math==Math?window:typeof self<`u`&&self.Math==Math?self:Function(`return this`)();typeof __g==`number`&&(__g=t)}),n=e(function(e){var t=e.exports={version:`2.6.5`};typeof __e==`number`&&(__e=t)});n.version;var r=function(e){return typeof e==`object`?e!==null:typeof e==`function`},i=function(e){if(!r(e))throw TypeError(e+` is not an object!`);return e},a=function(e){try{return!!e()}catch{return!0}},o=!a(function(){return Object.defineProperty({},"a",{get:function(){return 7}}).a!=7}),s=t.document,c=r(s)&&r(s.createElement),l=function(e){return c?s.createElement(e):{}},u=!o&&!a(function(){return Object.defineProperty(l(`div`),"a",{get:function(){return 7}}).a!=7}),d=function(e,t){if(!r(e))return e;var n,i;if(t&&typeof(n=e.toString)==`function`&&!r(i=n.call(e))||typeof(n=e.valueOf)==`function`&&!r(i=n.call(e))||!t&&typeof(n=e.toString)==`function`&&!r(i=n.call(e)))return i;throw TypeError(`Can't convert object to primitive value`)},f=Object.defineProperty,p={f:o?Object.defineProperty:function(e,t,n){if(i(e),t=d(t,!0),i(n),u)try{return f(e,t,n)}catch{}if(`get`in n||`set`in n)throw TypeError(`Accessors not supported!`);return`value`in n&&(e[t]=n.value),e}},m=function(e,t){return{enumerable:!(e&1),configurable:!(e&2),writable:!(e&4),value:t}},h=o?function(e,t,n){return p.f(e,t,m(1,n))}:function(e,t,n){return e[t]=n,e},g={}.hasOwnProperty,_=function(e,t){return g.call(e,t)},ee=0,te=Math.random(),ne=function(e){return`Symbol(`.concat(e===void 0?``:e,`)_`,(++ee+te).toString(36))},re=e(function(e){var r=`__core-js_shared__`,i=t[r]||(t[r]={});(e.exports=function(e,t){return i[e]||(i[e]=t===void 0?{}:t)})(`versions`,[]).push({version:n.version,mode:`global`,copyright:`© 2019 Denis Pushkarev (zloirock.ru)`})})(`native-function-to-string`,Function.toString),ie=e(function(e){var r=ne(`src`),i=`toString`,a=(``+re).split(i);n.inspectSource=function(e){return re.call(e)},(e.exports=function(e,n,i,o){var s=typeof i==`function`;s&&(_(i,`name`)||h(i,`name`,n)),e[n]!==i&&(s&&(_(i,r)||h(i,r,e[n]?``+e[n]:a.join(String(n)))),e===t?e[n]=i:o?e[n]?e[n]=i:h(e,n,i):(delete e[n],h(e,n,i)))})(Function.prototype,i,function(){return typeof this==`function`&&this[r]||re.call(this)})}),ae=function(e){if(typeof e!=`function`)throw TypeError(e+` is not a function!`);return e},oe=function(e,t,n){if(ae(e),t===void 0)return e;switch(n){case 1:return function(n){return e.call(t,n)};case 2:return function(n,r){return e.call(t,n,r)};case 3:return function(n,r,i){return e.call(t,n,r,i)}}return function(){return e.apply(t,arguments)}},se=`prototype`,ce=function(e,r,i){var a=e&ce.F,o=e&ce.G,s=e&ce.S,c=e&ce.P,l=e&ce.B,u=o?t:s?t[r]||(t[r]={}):(t[r]||{})[se],d=o?n:n[r]||(n[r]={}),f=d[se]||(d[se]={}),p,m,g,_;for(p in o&&(i=r),i)m=!a&&u&&u[p]!==void 0,g=(m?u:i)[p],_=l&&m?oe(g,t):c&&typeof g==`function`?oe(Function.call,g):g,u&&ie(u,p,g,e&ce.U),d[p]!=g&&h(d,p,_),c&&f[p]!=g&&(f[p]=g)};t.core=n,ce.F=1,ce.G=2,ce.S=4,ce.P=8,ce.B=16,ce.W=32,ce.U=64,ce.R=128;var le=ce,ue=Math.ceil,de=Math.floor,fe=function(e){return isNaN(e=+e)?0:(e>0?de:ue)(e)},pe=function(e){if(e==null)throw TypeError(`Can't call method on  `+e);return e},me=function(e,t){var n=String(pe(e)),r=fe(t),i=n.length,a,o;return r<0||r>=i?void 0:(a=n.charCodeAt(r))<55296||a>56319||r+1===i||(o=n.charCodeAt(r+1))<56320||o>57343?a:(a-55296<<10)+(o-56320)+65536};le(le.P,`String`,{codePointAt:function(e){return me(this,e)}}),n.String.codePointAt;var he=Math.max,ge=Math.min,_e=function(e,t){return(e=fe(e))<0?he(e+t,0):ge(e,t)},v=String.fromCharCode,ve=String.fromCodePoint;le(le.S+le.F*(!!ve&&ve.length!=1),`String`,{fromCodePoint:function(e){for(var t=arguments,n=[],r=arguments.length,i=0,a;r>i;){if(a=+t[i++],_e(a,1114111)!==a)throw RangeError(a+` is not a valid code point`);n.push(a<65536?v(a):v(((a-=65536)>>10)+55296,a%1024+56320))}return n.join(``)}}),n.String.fromCodePoint;var ye={Space_Separator:/[\u1680\u2000-\u200A\u202F\u205F\u3000]/,ID_Start:/[\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u05D0-\u05EA\u05F0-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u08A0-\u08B4\u08B6-\u08BD\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1711\u1720-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1877\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4B\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C88\u1CE9-\u1CEC\u1CEE-\u1CF1\u1CF5\u1CF6\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312E\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FEA\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AE\uA7B0-\uA7B7\uA7F7-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE33\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2]|\uD804[\uDC03-\uDC37\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDF00-\uDF19]|\uD806[\uDCA0-\uDCDF\uDCFF\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE83\uDE86-\uDE89\uDEC0-\uDEF8]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|[\uD80C\uD81C-\uD820\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2E]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDF00-\uDF44\uDF50\uDF93-\uDF9F\uDFE0\uDFE1]|\uD821[\uDC00-\uDFEC]|\uD822[\uDC00-\uDEF2]|\uD82C[\uDC00-\uDD1E\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDED6\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF34\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0]|\uD87E[\uDC00-\uDE1D]/,ID_Continue:/[\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u0487\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u05D0-\u05EA\u05F0-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u0800-\u082D\u0840-\u085B\u0860-\u086A\u08A0-\u08B4\u08B6-\u08BD\u08D4-\u08E1\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u09FC\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9-\u0AFF\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BEF\u0C00-\u0C03\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C60-\u0C63\u0C66-\u0C6F\u0C80-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1\u0CF2\u0D00-\u0D03\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D54-\u0D57\u0D5F-\u0D63\u0D66-\u0D6F\u0D7A-\u0D7F\u0D82\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB9\u0EBB-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECD\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1714\u1720-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u180B-\u180D\u1810-\u1819\u1820-\u1877\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19D9\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ABD\u1B00-\u1B4B\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C88\u1CD0-\u1CD2\u1CD4-\u1CF9\u1D00-\u1DF9\u1DFB-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u203F\u2040\u2054\u2071\u207F\u2090-\u209C\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u2E2F\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099\u309A\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312E\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FEA\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66F\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AE\uA7B0-\uA7B7\uA7F7-\uA827\uA840-\uA873\uA880-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD\uA900-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF3F\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDDFD\uDE80-\uDE9C\uDEA0-\uDED0\uDEE0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF7A\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE33\uDE38-\uDE3A\uDE3F\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE6\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2]|\uD804[\uDC00-\uDC46\uDC66-\uDC6F\uDC7F-\uDCBA\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD00-\uDD34\uDD36-\uDD3F\uDD50-\uDD73\uDD76\uDD80-\uDDC4\uDDCA-\uDDCC\uDDD0-\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE37\uDE3E\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEEA\uDEF0-\uDEF9\uDF00-\uDF03\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3C-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF50\uDF57\uDF5D-\uDF63\uDF66-\uDF6C\uDF70-\uDF74]|\uD805[\uDC00-\uDC4A\uDC50-\uDC59\uDC80-\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDB5\uDDB8-\uDDC0\uDDD8-\uDDDD\uDE00-\uDE40\uDE44\uDE50-\uDE59\uDE80-\uDEB7\uDEC0-\uDEC9\uDF00-\uDF19\uDF1D-\uDF2B\uDF30-\uDF39]|\uD806[\uDCA0-\uDCE9\uDCFF\uDE00-\uDE3E\uDE47\uDE50-\uDE83\uDE86-\uDE99\uDEC0-\uDEF8]|\uD807[\uDC00-\uDC08\uDC0A-\uDC36\uDC38-\uDC40\uDC50-\uDC59\uDC72-\uDC8F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD47\uDD50-\uDD59]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|[\uD80C\uD81C-\uD820\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2E]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDED0-\uDEED\uDEF0-\uDEF4\uDF00-\uDF36\uDF40-\uDF43\uDF50-\uDF59\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDF00-\uDF44\uDF50-\uDF7E\uDF8F-\uDF9F\uDFE0\uDFE1]|\uD821[\uDC00-\uDFEC]|\uD822[\uDC00-\uDEF2]|\uD82C[\uDC00-\uDD1E\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9D\uDC9E]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A]|\uD83A[\uDC00-\uDCC4\uDCD0-\uDCD6\uDD00-\uDD4A\uDD50-\uDD59]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDED6\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF34\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0]|\uD87E[\uDC00-\uDE1D]|\uDB40[\uDD00-\uDDEF]/},y={isSpaceSeparator:function(e){return typeof e==`string`&&ye.Space_Separator.test(e)},isIdStartChar:function(e){return typeof e==`string`&&(e>=`a`&&e<=`z`||e>=`A`&&e<=`Z`||e===`$`||e===`_`||ye.ID_Start.test(e))},isIdContinueChar:function(e){return typeof e==`string`&&(e>=`a`&&e<=`z`||e>=`A`&&e<=`Z`||e>=`0`&&e<=`9`||e===`$`||e===`_`||e===`‌`||e===`‍`||ye.ID_Continue.test(e))},isDigit:function(e){return typeof e==`string`&&/[0-9]/.test(e)},isHexDigit:function(e){return typeof e==`string`&&/[0-9A-Fa-f]/.test(e)}},b,be,x,xe,Se,Ce,we,Te,Ee,et=function(e,t){b=String(e),be=`start`,x=[],xe=0,Se=1,Ce=0,Ee=Te=we=void 0;do we=at(),ft[be]();while(we.type!==`eof`);return typeof t==`function`?tt({"":Ee},``,t):Ee};function tt(e,t,n){var r=e[t];if(typeof r==`object`&&r){if(Array.isArray(r))for(var i=0;i<r.length;i++){var a=String(i),o=tt(r,a,n);o===void 0?delete r[a]:Object.defineProperty(r,a,{value:o,writable:!0,enumerable:!0,configurable:!0})}else for(var s in r){var c=tt(r,s,n);c===void 0?delete r[s]:Object.defineProperty(r,s,{value:c,writable:!0,enumerable:!0,configurable:!0})}}return n.call(e,t,r)}var S,nt,rt,it,C;function at(){for(S=`default`,nt=``,rt=!1,it=1;;){C=w();var e=ot[S]();if(e)return e}}function w(){if(b[xe])return String.fromCodePoint(b.codePointAt(xe))}function T(){var e=w();return e===`
`?(Se++,Ce=0):e?Ce+=e.length:Ce++,e&&(xe+=e.length),e}var ot={default:function(){switch(C){case`	`:case`\v`:case`\f`:case` `:case`\xA0`:case`﻿`:case`
`:case`\r`:case`\u2028`:case`\u2029`:T();return;case`/`:T(),S=`comment`;return;case void 0:return T(),st(`eof`)}if(y.isSpaceSeparator(C))T();else return ot[be]()},comment:function(){switch(C){case`*`:T(),S=`multiLineComment`;return;case`/`:T(),S=`singleLineComment`;return}throw mt(T())},multiLineComment:function(){switch(C){case`*`:T(),S=`multiLineCommentAsterisk`;return;case void 0:throw mt(T())}T()},multiLineCommentAsterisk:function(){switch(C){case`*`:T();return;case`/`:T(),S=`default`;return;case void 0:throw mt(T())}T(),S=`multiLineComment`},singleLineComment:function(){switch(C){case`
`:case`\r`:case`\u2028`:case`\u2029`:T(),S=`default`;return;case void 0:return T(),st(`eof`)}T()},value:function(){switch(C){case`{`:case`[`:return st(`punctuator`,T());case`n`:return T(),ct(`ull`),st(`null`,null);case`t`:return T(),ct(`rue`),st(`boolean`,!0);case`f`:return T(),ct(`alse`),st(`boolean`,!1);case`-`:case`+`:T()===`-`&&(it=-1),S=`sign`;return;case`.`:nt=T(),S=`decimalPointLeading`;return;case`0`:nt=T(),S=`zero`;return;case`1`:case`2`:case`3`:case`4`:case`5`:case`6`:case`7`:case`8`:case`9`:nt=T(),S=`decimalInteger`;return;case`I`:return T(),ct(`nfinity`),st(`numeric`,1/0);case`N`:return T(),ct(`aN`),st(`numeric`,NaN);case`"`:case`'`:rt=T()===`"`,nt=``,S=`string`;return}throw mt(T())},identifierNameStartEscape:function(){if(C!==`u`)throw mt(T());T();var e=dt();switch(e){case`$`:case`_`:break;default:if(!y.isIdStartChar(e))throw gt()}nt+=e,S=`identifierName`},identifierName:function(){switch(C){case`$`:case`_`:case`‌`:case`‍`:nt+=T();return;case`\\`:T(),S=`identifierNameEscape`;return}if(y.isIdContinueChar(C))nt+=T();else return st(`identifier`,nt)},identifierNameEscape:function(){if(C!==`u`)throw mt(T());T();var e=dt();switch(e){case`$`:case`_`:case`‌`:case`‍`:break;default:if(!y.isIdContinueChar(e))throw gt()}nt+=e,S=`identifierName`},sign:function(){switch(C){case`.`:nt=T(),S=`decimalPointLeading`;return;case`0`:nt=T(),S=`zero`;return;case`1`:case`2`:case`3`:case`4`:case`5`:case`6`:case`7`:case`8`:case`9`:nt=T(),S=`decimalInteger`;return;case`I`:return T(),ct(`nfinity`),st(`numeric`,it*(1/0));case`N`:return T(),ct(`aN`),st(`numeric`,NaN)}throw mt(T())},zero:function(){switch(C){case`.`:nt+=T(),S=`decimalPoint`;return;case`e`:case`E`:nt+=T(),S=`decimalExponent`;return;case`x`:case`X`:nt+=T(),S=`hexadecimal`;return}return st(`numeric`,it*0)},decimalInteger:function(){switch(C){case`.`:nt+=T(),S=`decimalPoint`;return;case`e`:case`E`:nt+=T(),S=`decimalExponent`;return}if(y.isDigit(C))nt+=T();else return st(`numeric`,it*Number(nt))},decimalPointLeading:function(){if(y.isDigit(C))nt+=T(),S=`decimalFraction`;else throw mt(T())},decimalPoint:function(){switch(C){case`e`:case`E`:nt+=T(),S=`decimalExponent`;return}if(y.isDigit(C))nt+=T(),S=`decimalFraction`;else return st(`numeric`,it*Number(nt))},decimalFraction:function(){switch(C){case`e`:case`E`:nt+=T(),S=`decimalExponent`;return}if(y.isDigit(C))nt+=T();else return st(`numeric`,it*Number(nt))},decimalExponent:function(){switch(C){case`+`:case`-`:nt+=T(),S=`decimalExponentSign`;return}if(y.isDigit(C))nt+=T(),S=`decimalExponentInteger`;else throw mt(T())},decimalExponentSign:function(){if(y.isDigit(C))nt+=T(),S=`decimalExponentInteger`;else throw mt(T())},decimalExponentInteger:function(){if(y.isDigit(C))nt+=T();else return st(`numeric`,it*Number(nt))},hexadecimal:function(){if(y.isHexDigit(C))nt+=T(),S=`hexadecimalInteger`;else throw mt(T())},hexadecimalInteger:function(){if(y.isHexDigit(C))nt+=T();else return st(`numeric`,it*Number(nt))},string:function(){switch(C){case`\\`:T(),nt+=lt();return;case`"`:if(rt)return T(),st(`string`,nt);nt+=T();return;case`'`:if(!rt)return T(),st(`string`,nt);nt+=T();return;case`
`:case`\r`:throw mt(T());case`\u2028`:case`\u2029`:_t(C);break;case void 0:throw mt(T())}nt+=T()},start:function(){switch(C){case`{`:case`[`:return st(`punctuator`,T())}S=`value`},beforePropertyName:function(){switch(C){case`$`:case`_`:nt=T(),S=`identifierName`;return;case`\\`:T(),S=`identifierNameStartEscape`;return;case`}`:return st(`punctuator`,T());case`"`:case`'`:rt=T()===`"`,S=`string`;return}if(y.isIdStartChar(C))nt+=T(),S=`identifierName`;else throw mt(T())},afterPropertyName:function(){if(C===`:`)return st(`punctuator`,T());throw mt(T())},beforePropertyValue:function(){S=`value`},afterPropertyValue:function(){switch(C){case`,`:case`}`:return st(`punctuator`,T())}throw mt(T())},beforeArrayValue:function(){if(C===`]`)return st(`punctuator`,T());S=`value`},afterArrayValue:function(){switch(C){case`,`:case`]`:return st(`punctuator`,T())}throw mt(T())},end:function(){throw mt(T())}};function st(e,t){return{type:e,value:t,line:Se,column:Ce}}function ct(e){for(var t=0,n=e;t<n.length;t+=1){var r=n[t];if(w()!==r)throw mt(T());T()}}function lt(){switch(w()){case`b`:return T(),`\b`;case`f`:return T(),`\f`;case`n`:return T(),`
`;case`r`:return T(),`\r`;case`t`:return T(),`	`;case`v`:return T(),`\v`;case`0`:if(T(),y.isDigit(w()))throw mt(T());return`\0`;case`x`:return T(),ut();case`u`:return T(),dt();case`
`:case`\u2028`:case`\u2029`:return T(),``;case`\r`:return T(),w()===`
`&&T(),``;case`1`:case`2`:case`3`:case`4`:case`5`:case`6`:case`7`:case`8`:case`9`:case void 0:throw mt(T())}return T()}function ut(){var e=``,t=w();if(!y.isHexDigit(t)||(e+=T(),t=w(),!y.isHexDigit(t)))throw mt(T());return e+=T(),String.fromCodePoint(parseInt(e,16))}function dt(){for(var e=``,t=4;t-->0;){var n=w();if(!y.isHexDigit(n))throw mt(T());e+=T()}return String.fromCodePoint(parseInt(e,16))}var ft={start:function(){if(we.type===`eof`)throw ht();pt()},beforePropertyName:function(){switch(we.type){case`identifier`:case`string`:Te=we.value,be=`afterPropertyName`;return;case`punctuator`:E();return;case`eof`:throw ht()}},afterPropertyName:function(){if(we.type===`eof`)throw ht();be=`beforePropertyValue`},beforePropertyValue:function(){if(we.type===`eof`)throw ht();pt()},beforeArrayValue:function(){if(we.type===`eof`)throw ht();we.type===`punctuator`&&we.value===`]`?E():pt()},afterPropertyValue:function(){if(we.type===`eof`)throw ht();switch(we.value){case`,`:be=`beforePropertyName`;return;case`}`:E()}},afterArrayValue:function(){if(we.type===`eof`)throw ht();switch(we.value){case`,`:be=`beforeArrayValue`;return;case`]`:E()}},end:function(){}};function pt(){var e;switch(we.type){case`punctuator`:switch(we.value){case`{`:e={};break;case`[`:e=[]}break;case`null`:case`boolean`:case`numeric`:case`string`:e=we.value}if(Ee===void 0)Ee=e;else{var t=x[x.length-1];Array.isArray(t)?t.push(e):Object.defineProperty(t,Te,{value:e,writable:!0,enumerable:!0,configurable:!0})}if(typeof e==`object`&&e)x.push(e),be=Array.isArray(e)?`beforeArrayValue`:`beforePropertyName`;else{var n=x[x.length-1];be=n==null?`end`:Array.isArray(n)?`afterArrayValue`:`afterPropertyValue`}}function E(){x.pop();var e=x[x.length-1];be=e==null?`end`:Array.isArray(e)?`afterArrayValue`:`afterPropertyValue`}function mt(e){return yt(e===void 0?`JSON5: invalid end of input at `+Se+`:`+Ce:`JSON5: invalid character '`+vt(e)+`' at `+Se+`:`+Ce)}function ht(){return yt(`JSON5: invalid end of input at `+Se+`:`+Ce)}function gt(){return Ce-=5,yt(`JSON5: invalid identifier character at `+Se+`:`+Ce)}function _t(e){console.warn(`JSON5: '`+vt(e)+`' in strings is not valid ECMAScript; consider escaping`)}function vt(e){var t={"'":`\\'`,'"':`\\"`,"\\":`\\\\`,"\b":`\\b`,"\f":`\\f`,"\n":`\\n`,"\r":`\\r`,"	":`\\t`,"\v":`\\v`,"\0":`\\0`,"\u2028":`\\u2028`,"\u2029":`\\u2029`};if(t[e])return t[e];if(e<` `){var n=e.charCodeAt(0).toString(16);return`\\x`+(`00`+n).substring(n.length)}return e}function yt(e){var t=SyntaxError(e);return t.lineNumber=Se,t.columnNumber=Ce,t}return{parse:et,stringify:function(e,t,n){var r=[],i=``,a,o,s=``,c;if(typeof t==`object`&&t&&!Array.isArray(t)&&(n=t.space,c=t.quote,t=t.replacer),typeof t==`function`)o=t;else if(Array.isArray(t)){a=[];for(var l=0,u=t;l<u.length;l+=1){var d=u[l],f=void 0;typeof d==`string`?f=d:(typeof d==`number`||d instanceof String||d instanceof Number)&&(f=String(d)),f!==void 0&&a.indexOf(f)<0&&a.push(f)}}return n instanceof Number?n=Number(n):n instanceof String&&(n=String(n)),typeof n==`number`?n>0&&(n=Math.min(10,Math.floor(n)),s=`          `.substr(0,n)):typeof n==`string`&&(s=n.substr(0,10)),p(``,{"":e});function p(e,t){var n=t[e];switch(n!=null&&(typeof n.toJSON5==`function`?n=n.toJSON5(e):typeof n.toJSON==`function`&&(n=n.toJSON(e))),o&&(n=o.call(t,e,n)),n instanceof Number?n=Number(n):n instanceof String?n=String(n):n instanceof Boolean&&(n=n.valueOf()),n){case null:return`null`;case!0:return`true`;case!1:return`false`}if(typeof n==`string`)return m(n,!1);if(typeof n==`number`)return String(n);if(typeof n==`object`)return Array.isArray(n)?_(n):h(n)}function m(e){for(var t={"'":.1,'"':.2},n={"'":`\\'`,'"':`\\"`,"\\":`\\\\`,"\b":`\\b`,"\f":`\\f`,"\n":`\\n`,"\r":`\\r`,"	":`\\t`,"\v":`\\v`,"\0":`\\0`,"\u2028":`\\u2028`,"\u2029":`\\u2029`},r=``,i=0;i<e.length;i++){var a=e[i];switch(a){case`'`:case`"`:t[a]++,r+=a;continue;case`\0`:if(y.isDigit(e[i+1])){r+=`\\x00`;continue}}if(n[a])r+=n[a];else if(a<` `){var o=a.charCodeAt(0).toString(16);r+=`\\x`+(`00`+o).substring(o.length)}else r+=a}var s=c||Object.keys(t).reduce(function(e,n){return t[e]<t[n]?e:n});return r=r.replace(new RegExp(s,`g`),n[s]),s+r+s}function h(e){if(r.indexOf(e)>=0)throw TypeError(`Converting circular structure to JSON5`);r.push(e);var t=i;i+=s;for(var n=a||Object.keys(e),o=[],c=0,l=n;c<l.length;c+=1){var u=l[c],d=p(u,e);if(d!==void 0){var f=g(u)+`:`;s!==``&&(f+=` `),f+=d,o.push(f)}}var m;if(o.length===0)m=`{}`;else{var h;if(s===``)h=o.join(`,`),m=`{`+h+`}`;else{var _=`,
`+i;h=o.join(_),m=`{
`+i+h+`,
`+t+`}`}}return r.pop(),i=t,m}function g(e){if(e.length===0)return m(e,!0);var t=String.fromCodePoint(e.codePointAt(0));if(!y.isIdStartChar(t))return m(e,!0);for(var n=t.length;n<e.length;n++)if(!y.isIdContinueChar(String.fromCodePoint(e.codePointAt(n))))return m(e,!0);return e}function _(e){if(r.indexOf(e)>=0)throw TypeError(`Converting circular structure to JSON5`);r.push(e);var t=i;i+=s;for(var n=[],a=0;a<e.length;a++){var o=p(String(a),e);n.push(o===void 0?`null`:o)}var c;if(n.length===0)c=`[]`;else if(s===``)c=`[`+n.join(`,`)+`]`;else{var l=`,
`+i,u=n.join(l);c=`[
`+i+u+`,
`+t+`]`}return r.pop(),i=t,c}}}}))}))(),1),ve=`__@@augment-vir-undefined-sentinel@@__`,ye=RegExp(`['"]${ve}['"]`);function y(e,t){if(typeof e==`string`)return e;try{return v.default.stringify(e,(e,t)=>t===void 0?ve:typeof t==`bigint`?Number(t):t,t||void 0).split(ye).join(`undefined`)}catch{return String(e)}}typeof window<`u`&&window.document;var b=typeof process<`u`&&process.versions!=null&&process.versions.node!=null;typeof self==`object`&&self.constructor&&self.constructor.name,typeof window<`u`&&window.name===`nodejs`||typeof navigator<`u`&&`userAgent`in navigator&&typeof navigator.userAgent==`string`&&(navigator.userAgent.includes(`Node.js`)||navigator.userAgent.includes(`jsdom`)),typeof Deno<`u`&&Deno.version!==void 0&&Deno.version.deno,typeof process<`u`&&process.versions!=null&&process.versions.bun;var be;{let e=be||={};e.Node=`node`,e.Web=`web`}var x=b?be.Node:be.Web;function xe(e){return x===e}function Se(e){return e[x]()}function Ce({actual:e,expected:t}){let n=typeof t==`string`&&typeof e==`string`,r=typeof t!=`string`||typeof e!=`string`,i=Ee(r,(r?fe:ce)([n?``:`
`,y(t&&typeof t==`object`&&!Array.isArray(t)?ge(t):t,4),`
`].join(``),[n?``:`
`,y(e&&typeof e==`object`&&!Array.isArray(e)?ge(e):e,4),`
`].join(``))),a=xe(be.Node);return[[a?we.Green:``,` +added (unexpected, added in actual)`,a?we.Red:``,` -missing (expected, missing from actual)`,a?we.Reset:``].join(``),n?`

`:`
`,i].join(``)}var we;{let e=we||={};e.Green=`\x1B[32m`,e.Red=`\x1B[31m`,e.Reset=`\x1B[0m`}var Te;{let e=Te||={};e.Added=`+`,e.Removed=`-`}function Ee(e,t){return e?t.flatMap(e=>e.value.split(`
`).map(t=>et(t,e)).join(`
`)).join(``):t.map(e=>et(void 0,e)).join(``)}function et(e,t){if(e!=null&&!e)return``;let n=xe(be.Node),r=t.added?Te.Added:t.removed?Te.Removed:e==null?``:` `,i=t.added?we.Green:t.removed?we.Red:we.Reset;return[n?i:``,r,e??t.value,we.Reset].join(``)}function tt(e){let t;try{t=Reflect.ownKeys(e)}catch{}return t??[...Object.keys(e),...Object.getOwnPropertySymbols(e)]}function S(e){return function(e){return tt(e).filter(e=>isNaN(Number(e)))}(e).map(t=>e[t])}var nt=[`.`,`:`,`;`,`,`,`?`,`!`];RegExp(`[${nt.join(``)}]+`);var rt=RegExp(`[${nt.join(``)}]+$`);function it(e){return e.replace(rt,``)}function C(e){return e==null||e===``||e===`undefined`||e===`null`?``:typeof e==`string`?e:e instanceof Error?e.message:typeof e==`object`&&`message`in e?String(e.message):y(e)}function at(...e){let t=e.map(e=>C(e)).filter(e=>!!it(e)),n=t[t.length-1]?.endsWith(`.`),r=t.map(e=>it(C(e)));return(r.length<2?r[0]||``:r.join(`: `))+(n?`.`:``)}function w(e){return e instanceof Error?e:Error(C(e))}function T(e,t){let n=w(e),r=at(t,n.message);try{return n.message=r,n}catch{return Error(r,{cause:e})}}var ot=class extends Error{},st=class extends ot{constructor(e){super(`Invalid DateTime: ${e.toMessage()}`)}},ct=class extends ot{constructor(e){super(`Invalid Interval: ${e.toMessage()}`)}},lt=class extends ot{constructor(e){super(`Invalid Duration: ${e.toMessage()}`)}},ut=class extends ot{},dt=class extends ot{constructor(e){super(`Invalid unit ${e}`)}},ft=class extends ot{},pt=class extends ot{constructor(){super(`Zone is an abstract class`)}},E=`numeric`,mt=`short`,ht=`long`,gt={year:E,month:E,day:E},_t={year:E,month:mt,day:E},vt={year:E,month:mt,day:E,weekday:mt},yt={year:E,month:ht,day:E},bt={year:E,month:ht,day:E,weekday:ht},xt={hour:E,minute:E},St={hour:E,minute:E,second:E},Ct={hour:E,minute:E,second:E,timeZoneName:mt},wt={hour:E,minute:E,second:E,timeZoneName:ht},Tt={hour:E,minute:E,hourCycle:`h23`},Et={hour:E,minute:E,second:E,hourCycle:`h23`},en={hour:E,minute:E,second:E,hourCycle:`h23`,timeZoneName:mt},tn={hour:E,minute:E,second:E,hourCycle:`h23`,timeZoneName:ht},nn={year:E,month:E,day:E,hour:E,minute:E},rn={year:E,month:E,day:E,hour:E,minute:E,second:E},an={year:E,month:mt,day:E,hour:E,minute:E},on={year:E,month:mt,day:E,hour:E,minute:E,second:E},sn={year:E,month:mt,day:E,weekday:mt,hour:E,minute:E},cn={year:E,month:ht,day:E,hour:E,minute:E,timeZoneName:mt},ln={year:E,month:ht,day:E,hour:E,minute:E,second:E,timeZoneName:mt},un={year:E,month:ht,day:E,weekday:ht,hour:E,minute:E,timeZoneName:ht},dn={year:E,month:ht,day:E,weekday:ht,hour:E,minute:E,second:E,timeZoneName:ht},fn=class{get type(){throw new pt}get name(){throw new pt}get ianaName(){return this.name}get isUniversal(){throw new pt}offsetName(e,t){throw new pt}formatOffset(e,t){throw new pt}offset(e){throw new pt}equals(e){throw new pt}get isValid(){throw new pt}},pn=null,mn=class e extends fn{static get instance(){return pn===null&&(pn=new e),pn}get type(){return`system`}get name(){return new Intl.DateTimeFormat().resolvedOptions().timeZone}get isUniversal(){return!1}offsetName(e,{format:t,locale:n}){return Ta(e,t,n)}formatOffset(e,t){return no(this.offset(e),t)}offset(e){return-new Date(e).getTimezoneOffset()}equals(e){return e.type===`system`}get isValid(){return!0}},hn=new Map;function gn(e){let t=hn.get(e);return t===void 0&&(t=new Intl.DateTimeFormat(`en-US`,{hour12:!1,timeZone:e,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`,era:`short`}),hn.set(e,t)),t}var _n={year:0,month:1,day:2,era:3,hour:4,minute:5,second:6};function vn(e,t){let n=e.format(t).replace(/\u200E/g,``),[,r,i,a,o,s,c,l]=/(\d+)\/(\d+)\/(\d+) (AD|BC),? (\d+):(\d+):(\d+)/.exec(n);return[a,r,i,o,s,c,l]}function yn(e,t){let n=e.formatToParts(t),r=[];for(let e=0;e<n.length;e++){let{type:t,value:i}=n[e],a=_n[t];t===`era`?r[a]=i:D(a)||(r[a]=parseInt(i,10))}return r}var bn=new Map,xn=class e extends fn{static create(t){let n=bn.get(t);return n===void 0&&bn.set(t,n=new e(t)),n}static resetCache(){bn.clear(),hn.clear()}static isValidSpecifier(e){return this.isValidZone(e)}static isValidZone(e){if(!e)return!1;try{return new Intl.DateTimeFormat(`en-US`,{timeZone:e}).format(),!0}catch{return!1}}constructor(t){super(),this.zoneName=t,this.valid=e.isValidZone(t)}get type(){return`iana`}get name(){return this.zoneName}get isUniversal(){return!1}offsetName(e,{format:t,locale:n}){return Ta(e,t,n,this.name)}formatOffset(e,t){return no(this.offset(e),t)}offset(e){if(!this.valid)return NaN;let t=new Date(e);if(isNaN(t))return NaN;let n=gn(this.name),[r,i,a,o,s,c,l]=n.formatToParts?yn(n,t):vn(n,t);o===`BC`&&(r=-Math.abs(r)+1);let u=xa({year:r,month:i,day:a,hour:s===24?0:s,minute:c,second:l,millisecond:0}),d=+t,f=d%1e3;return d-=f>=0?f:1e3+f,(u-d)/6e4}equals(e){return e.type===`iana`&&e.name===this.name}get isValid(){return this.valid}},Sn={};function Cn(e,t={}){let n=JSON.stringify([e,t]),r=Sn[n];return r||(r=new Intl.ListFormat(e,t),Sn[n]=r),r}var wn=new Map;function Tn(e,t={}){let n=JSON.stringify([e,t]),r=wn.get(n);return r===void 0&&(r=new Intl.DateTimeFormat(e,t),wn.set(n,r)),r}var En=new Map;function er(e,t={}){let n=JSON.stringify([e,t]),r=En.get(n);return r===void 0&&(r=new Intl.NumberFormat(e,t),En.set(n,r)),r}var tr=new Map;function nr(e,t={}){let{base:n,...r}=t,i=JSON.stringify([e,r]),a=tr.get(i);return a===void 0&&(a=new Intl.RelativeTimeFormat(e,t),tr.set(i,a)),a}var rr=null;function ir(){return rr||=new Intl.DateTimeFormat().resolvedOptions().locale}var ar=new Map;function or(e){let t=ar.get(e);return t===void 0&&(t=new Intl.DateTimeFormat(e).resolvedOptions(),ar.set(e,t)),t}var sr=new Map;function cr(e){let t=sr.get(e);if(!t){let n=new Intl.Locale(e);t=`getWeekInfo`in n?n.getWeekInfo():n.weekInfo,`minimalDays`in t||(t={...vr,...t}),sr.set(e,t)}return t}function lr(e){let t=e.indexOf(`-x-`);t!==-1&&(e=e.substring(0,t));let n=e.indexOf(`-u-`);if(n===-1)return[e];{let t,r;try{t=Tn(e).resolvedOptions(),r=e}catch{let i=e.substring(0,n);t=Tn(i).resolvedOptions(),r=i}let{numberingSystem:i,calendar:a}=t;return[r,i,a]}}function ur(e,t,n){return(n||t)&&(e.includes(`-u-`)||(e+=`-u`),n&&(e+=`-ca-${n}`),t&&(e+=`-nu-${t}`)),e}function dr(e){let t=[];for(let n=1;n<=12;n++){let r=pd.utc(2009,n,1);t.push(e(r))}return t}function fr(e){let t=[];for(let n=1;n<=7;n++){let r=pd.utc(2016,11,13+n);t.push(e(r))}return t}function pr(e,t,n,r){let i=e.listingMode();return i===`error`?null:i===`en`?n(t):r(t)}function mr(e){return e.numberingSystem&&e.numberingSystem!==`latn`?!1:e.numberingSystem===`latn`||!e.locale||e.locale.startsWith(`en`)||or(e.locale).numberingSystem===`latn`}var hr=class{constructor(e,t,n){this.padTo=n.padTo||0,this.floor=n.floor||!1;let{padTo:r,floor:i,...a}=n;if(!t||Object.keys(a).length>0){let t={useGrouping:!1,...n};n.padTo>0&&(t.minimumIntegerDigits=n.padTo),this.inf=er(e,t)}}format(e){if(this.inf){let t=this.floor?Math.floor(e):e;return this.inf.format(t)}return pa(this.floor?Math.floor(e):_a(e,3),this.padTo)}},gr=class{constructor(e,t,n){this.opts=n,this.originalZone=void 0;let r;if(this.opts.timeZone)this.dt=e;else if(e.zone.type===`fixed`){let t=-1*(e.offset/60),n=t>=0?`Etc/GMT+${t}`:`Etc/GMT${t}`;e.offset!==0&&xn.create(n).valid?(r=n,this.dt=e):(r=`UTC`,this.dt=e.offset===0?e:e.setZone(`UTC`).plus({minutes:e.offset}),this.originalZone=e.zone)}else e.zone.type===`system`?this.dt=e:e.zone.type===`iana`?(this.dt=e,r=e.zone.name):(r=`UTC`,this.dt=e.setZone(`UTC`).plus({minutes:e.offset}),this.originalZone=e.zone);let i={...this.opts};i.timeZone=i.timeZone||r,this.dtf=Tn(t,i)}format(){return this.originalZone?this.formatToParts().map(({value:e})=>e).join(``):this.dtf.format(this.dt.toJSDate())}formatToParts(){let e=this.dtf.formatToParts(this.dt.toJSDate());return this.originalZone?e.map(e=>{if(e.type===`timeZoneName`){let t=this.originalZone.offsetName(this.dt.ts,{locale:this.dt.locale,format:this.opts.timeZoneName});return{...e,value:t}}return e}):e}resolvedOptions(){return this.dtf.resolvedOptions()}},_r=class{constructor(e,t,n){this.opts={style:`long`,...n},!t&&oa()&&(this.rtf=nr(e,n))}format(e,t){return this.rtf?this.rtf.format(e,t):So(t,e,this.opts.numeric,this.opts.style!==`long`)}formatToParts(e,t){return this.rtf?this.rtf.formatToParts(e,t):[]}},vr={firstDay:1,minimalDays:4,weekend:[6,7]},yr=class e{static fromOpts(t){return e.create(t.locale,t.numberingSystem,t.outputCalendar,t.weekSettings,t.defaultToEN)}static create(t,n,r,i,a=!1){let o=t||fi.defaultLocale,s=o||(a?`en-US`:ir()),c=n||fi.defaultNumberingSystem,l=r||fi.defaultOutputCalendar,u=da(i)||fi.defaultWeekSettings;return new e(s,c,l,u,o)}static resetCache(){rr=null,wn.clear(),En.clear(),tr.clear(),ar.clear(),sr.clear()}static fromObject({locale:t,numberingSystem:n,outputCalendar:r,weekSettings:i}={}){return e.create(t,n,r,i)}constructor(e,t,n,r,i){let[a,o,s]=lr(e);this.locale=a,this.numberingSystem=t||o||null,this.outputCalendar=n||s||null,this.weekSettings=r,this.intl=ur(this.locale,this.numberingSystem,this.outputCalendar),this.weekdaysCache={format:{},standalone:{}},this.monthsCache={format:{},standalone:{}},this.meridiemCache=null,this.eraCache={},this.specifiedLocale=i,this.fastNumbersCached=null}get fastNumbers(){return this.fastNumbersCached??=mr(this),this.fastNumbersCached}listingMode(){let e=this.isEnglish(),t=(this.numberingSystem===null||this.numberingSystem===`latn`)&&(this.outputCalendar===null||this.outputCalendar===`gregory`);return e&&t?`en`:`intl`}clone(t){return!t||Object.getOwnPropertyNames(t).length===0?this:e.create(t.locale||this.specifiedLocale,t.numberingSystem||this.numberingSystem,t.outputCalendar||this.outputCalendar,da(t.weekSettings)||this.weekSettings,t.defaultToEN||!1)}redefaultToEN(e={}){return this.clone({...e,defaultToEN:!0})}redefaultToSystem(e={}){return this.clone({...e,defaultToEN:!1})}months(e,t=!1){return pr(this,e,so,()=>{let n=this.intl===`ja`||this.intl.startsWith(`ja-`);t&=!n;let r=t?{month:e,day:`numeric`}:{month:e},i=t?`format`:`standalone`;if(!this.monthsCache[i][e]){let t=n?e=>this.dtFormatter(e,r).format():e=>this.extract(e,r,`month`);this.monthsCache[i][e]=dr(t)}return this.monthsCache[i][e]})}weekdays(e,t=!1){return pr(this,e,fo,()=>{let n=t?{weekday:e,year:`numeric`,month:`long`,day:`numeric`}:{weekday:e},r=t?`format`:`standalone`;return this.weekdaysCache[r][e]||(this.weekdaysCache[r][e]=fr(e=>this.extract(e,n,`weekday`))),this.weekdaysCache[r][e]})}meridiems(){return pr(this,void 0,()=>po,()=>{if(!this.meridiemCache){let e={hour:`numeric`,hourCycle:`h12`};this.meridiemCache=[pd.utc(2016,11,13,9),pd.utc(2016,11,13,19)].map(t=>this.extract(t,e,`dayperiod`))}return this.meridiemCache})}eras(e){return pr(this,e,_o,()=>{let t={era:e};return this.eraCache[e]||(this.eraCache[e]=[pd.utc(-40,1,1),pd.utc(2017,1,1)].map(e=>this.extract(e,t,`era`))),this.eraCache[e]})}extract(e,t,n){let r=this.dtFormatter(e,t).formatToParts().find(e=>e.type.toLowerCase()===n);return r?r.value:null}numberFormatter(e={}){return new hr(this.intl,e.forceSimple||this.fastNumbers,e)}dtFormatter(e,t={}){return new gr(e,this.intl,t)}relFormatter(e={}){return new _r(this.intl,this.isEnglish(),e)}listFormatter(e={}){return Cn(this.intl,e)}isEnglish(){return this.locale===`en`||this.locale.toLowerCase()===`en-us`||or(this.intl).locale.startsWith(`en-us`)}getWeekSettings(){return this.weekSettings?this.weekSettings:sa()?cr(this.locale):vr}getStartOfWeek(){return this.getWeekSettings().firstDay}getMinDaysInFirstWeek(){return this.getWeekSettings().minimalDays}getWeekendDays(){return this.getWeekSettings().weekend}equals(e){return this.locale===e.locale&&this.numberingSystem===e.numberingSystem&&this.outputCalendar===e.outputCalendar}toString(){return`Locale(${this.locale}, ${this.numberingSystem}, ${this.outputCalendar})`}},br=null,xr=class e extends fn{static get utcInstance(){return br===null&&(br=new e(0)),br}static instance(t){return t===0?e.utcInstance:new e(t)}static parseSpecifier(t){if(t){let n=t.match(/^utc(?:([+-]\d{1,2})(?::(\d{2}))?)?$/i);if(n)return new e(Ea(n[1],n[2]))}return null}constructor(e){super(),this.fixed=e}get type(){return`fixed`}get name(){return this.fixed===0?`UTC`:`UTC${no(this.fixed,`narrow`)}`}get ianaName(){return this.fixed===0?`Etc/UTC`:`Etc/GMT${no(-this.fixed,`narrow`)}`}offsetName(){return this.name}formatOffset(e,t){return no(this.fixed,t)}get isUniversal(){return!0}offset(){return this.fixed}equals(e){return e.type===`fixed`&&e.fixed===this.fixed}get isValid(){return!0}},Sr=class extends fn{constructor(e){super(),this.zoneName=e}get type(){return`invalid`}get name(){return this.zoneName}get isUniversal(){return!1}offsetName(){return null}formatOffset(){return``}offset(){return NaN}equals(){return!1}get isValid(){return!1}};function Cr(e,t){if(D(e)||e===null)return t;if(e instanceof fn)return e;if(function(e){return typeof e==`string`}(e)){let n=e.toLowerCase();return n==="default"?t:n===`local`||n===`system`?mn.instance:n===`utc`||n===`gmt`?xr.utcInstance:xr.parseSpecifier(n)||xn.create(e)}return ra(e)?xr.instance(e):typeof e==`object`&&`offset`in e&&typeof e.offset==`function`?e:new Sr(e)}var wr={arab:`[٠-٩]`,arabext:`[۰-۹]`,bali:`[᭐-᭙]`,beng:`[০-৯]`,deva:`[०-९]`,fullwide:`[０-９]`,gujr:`[૦-૯]`,hanidec:`[〇|一|二|三|四|五|六|七|八|九]`,khmr:`[០-៩]`,knda:`[೦-೯]`,laoo:`[໐-໙]`,limb:`[᥆-᥏]`,mlym:`[൦-൯]`,mong:`[᠐-᠙]`,mymr:`[၀-၉]`,orya:`[୦-୯]`,tamldec:`[௦-௯]`,telu:`[౦-౯]`,thai:`[๐-๙]`,tibt:`[༠-༩]`,latn:`\\d`},Tr={arab:[1632,1641],arabext:[1776,1785],bali:[6992,7001],beng:[2534,2543],deva:[2406,2415],fullwide:[65296,65303],gujr:[2790,2799],khmr:[6112,6121],knda:[3302,3311],laoo:[3792,3801],limb:[6470,6479],mlym:[3430,3439],mong:[6160,6169],mymr:[4160,4169],orya:[2918,2927],tamldec:[3046,3055],telu:[3174,3183],thai:[3664,3673],tibt:[3872,3881]},Er=wr.hanidec.replace(/[\[|\]]/g,``).split(``);function ei(e){let t=parseInt(e,10);if(isNaN(t)){t=``;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);if(e[n].search(wr.hanidec)!==-1)t+=Er.indexOf(e[n]);else for(let e in Tr){let[n,i]=Tr[e];r>=n&&r<=i&&(t+=r-n)}}return parseInt(t,10)}return t}var ti=new Map;function ni(){ti.clear()}function ri({numberingSystem:e},t=``){let n=e||`latn`,r=ti.get(n);r===void 0&&(r=new Map,ti.set(n,r));let i=r.get(t);return i===void 0&&(i=RegExp(`${wr[n]}${t}`),r.set(t,i)),i}var ii=()=>Date.now(),ai=`system`,oi=null,si=null,ci=null,li=60,ui,di=null,fi=class{static get now(){return ii}static set now(e){ii=e}static set defaultZone(e){ai=e}static get defaultZone(){return Cr(ai,mn.instance)}static get defaultLocale(){return oi}static set defaultLocale(e){oi=e}static get defaultNumberingSystem(){return si}static set defaultNumberingSystem(e){si=e}static get defaultOutputCalendar(){return ci}static set defaultOutputCalendar(e){ci=e}static get defaultWeekSettings(){return di}static set defaultWeekSettings(e){di=da(e)}static get twoDigitCutoffYear(){return li}static set twoDigitCutoffYear(e){li=e%100}static get throwOnInvalid(){return ui}static set throwOnInvalid(e){ui=e}static resetCaches(){yr.resetCache(),xn.resetCache(),pd.resetCache(),ni()}},pi=class{constructor(e,t){this.reason=e,this.explanation=t}toMessage(){return this.explanation?`${this.reason}: ${this.explanation}`:this.reason}},mi=[0,31,59,90,120,151,181,212,243,273,304,334],hi=[0,31,60,91,121,152,182,213,244,274,305,335];function gi(e,t){return new pi(`unit out of range`,`you specified ${t} (of type ${typeof t}) as a ${e}, which is invalid`)}function _i(e,t,n){let r=new Date(Date.UTC(e,t-1,n));e<100&&e>=0&&r.setUTCFullYear(r.getUTCFullYear()-1900);let i=r.getUTCDay();return i===0?7:i}function vi(e,t,n){return n+(va(e)?hi:mi)[t-1]}function yi(e,t){let n=va(e)?hi:mi,r=n.findIndex(e=>e<t),i=t-n[r];return{month:r+1,day:i}}function bi(e,t){return(e-t+7)%7+1}function xi(e,t=4,n=1){let{year:r,month:i,day:a}=e,o=vi(r,i,a),s=bi(_i(r,i,a),n),c=Math.floor((o-s+14-t)/7),l;return c<1?(l=r-1,c=Ca(l,t,n)):c>Ca(r,t,n)?(l=r+1,c=1):l=r,{weekYear:l,weekNumber:c,weekday:s,...ro(e)}}function Si(e,t=4,n=1){let{weekYear:r,weekNumber:i,weekday:a}=e,o=bi(_i(r,1,t),n),s=ya(r),c=i*7+a-o-7+t,l;c<1?(l=r-1,c+=ya(l)):c>s?(l=r+1,c-=ya(r)):l=r;let{month:u,day:d}=yi(l,c);return{year:l,month:u,day:d,...ro(e)}}function Ci(e){let{year:t,month:n,day:r}=e;return{year:t,ordinal:vi(t,n,r),...ro(e)}}function wi(e){let{year:t,ordinal:n}=e,{month:r,day:i}=yi(t,n);return{year:t,month:r,day:i,...ro(e)}}function Ti(e,t){if(!D(e.localWeekday)||!D(e.localWeekNumber)||!D(e.localWeekYear)){if(!D(e.weekday)||!D(e.weekNumber)||!D(e.weekYear))throw new ut(`Cannot mix locale-based week fields with ISO-based week fields`);return D(e.localWeekday)||(e.weekday=e.localWeekday),D(e.localWeekNumber)||(e.weekNumber=e.localWeekNumber),D(e.localWeekYear)||(e.weekYear=e.localWeekYear),delete e.localWeekday,delete e.localWeekNumber,delete e.localWeekYear,{minDaysInFirstWeek:t.getMinDaysInFirstWeek(),startOfWeek:t.getStartOfWeek()}}return{minDaysInFirstWeek:4,startOfWeek:1}}function Ei(e,t=4,n=1){let r=ia(e.weekYear),i=fa(e.weekNumber,1,Ca(e.weekYear,t,n)),a=fa(e.weekday,1,7);return r?i?!a&&gi(`weekday`,e.weekday):gi(`week`,e.weekNumber):gi(`weekYear`,e.weekYear)}function ea(e){let t=ia(e.year),n=fa(e.ordinal,1,ya(e.year));return t?!n&&gi(`ordinal`,e.ordinal):gi(`year`,e.year)}function ta(e){let t=ia(e.year),n=fa(e.month,1,12),r=fa(e.day,1,ba(e.year,e.month));return t?n?!r&&gi(`day`,e.day):gi(`month`,e.month):gi(`year`,e.year)}function na(e){let{hour:t,minute:n,second:r,millisecond:i}=e,a=fa(t,0,23)||t===24&&n===0&&r===0&&i===0,o=fa(n,0,59),s=fa(r,0,59),c=fa(i,0,999);return a?o?s?!c&&gi(`millisecond`,i):gi(`second`,r):gi(`minute`,n):gi(`hour`,t)}function D(e){return e===void 0}function ra(e){return typeof e==`number`}function ia(e){return typeof e==`number`&&e%1==0}function aa(e){return Object.prototype.toString.call(e)===`[object Date]`}function oa(){try{return typeof Intl<`u`&&!!Intl.RelativeTimeFormat}catch{return!1}}function sa(){try{return typeof Intl<`u`&&!!Intl.Locale&&(`weekInfo`in Intl.Locale.prototype||`getWeekInfo`in Intl.Locale.prototype)}catch{return!1}}function ca(e){return Array.isArray(e)?e:[e]}function la(e,t,n){if(e.length!==0)return e.reduce((e,r)=>{let i=[t(r),r];return e&&n(e[0],i[0])===e[0]?e:i},null)[1]}function ua(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function da(e){if(e==null)return null;if(typeof e!=`object`)throw new ft(`Week settings must be an object`);if(!fa(e.firstDay,1,7)||!fa(e.minimalDays,1,7)||!Array.isArray(e.weekend)||e.weekend.some(e=>!fa(e,1,7)))throw new ft(`Invalid week settings`);return{firstDay:e.firstDay,minimalDays:e.minimalDays,weekend:Array.from(e.weekend)}}function fa(e,t,n){return ia(e)&&e>=t&&e<=n}function pa(e,t=2){return e<0?`-`+(``+-e).padStart(t,`0`):(``+e).padStart(t,`0`)}function ma(e){if(!(D(e)||e===null||e===``))return parseInt(e,10)}function ha(e){if(!(D(e)||e===null||e===``))return parseFloat(e)}function ga(e){if(!(D(e)||e===null||e===``)){let t=parseFloat(`0.`+e)*1e3;return Math.floor(t)}}function _a(e,t,n=`round`){let r=10**t;switch(n){case`expand`:return e>0?Math.ceil(e*r)/r:Math.floor(e*r)/r;case`trunc`:return Math.trunc(e*r)/r;case`round`:return Math.round(e*r)/r;case`floor`:return Math.floor(e*r)/r;case`ceil`:return Math.ceil(e*r)/r;default:throw RangeError(`Value rounding ${n} is out of range`)}}function va(e){return e%4==0&&(e%100!=0||e%400==0)}function ya(e){return va(e)?366:365}function ba(e,t){let n=function(e,t){return e-t*Math.floor(e/t)}(t-1,12)+1,r=e+(t-n)/12;return n===2?va(r)?29:28:[31,null,31,30,31,30,31,31,30,31,30,31][n-1]}function xa(e){let t=Date.UTC(e.year,e.month-1,e.day,e.hour,e.minute,e.second,e.millisecond);return e.year<100&&e.year>=0&&(t=new Date(t)).setUTCFullYear(e.year,e.month-1,e.day),+t}function Sa(e,t,n){return-bi(_i(e,1,t),n)+t-1}function Ca(e,t=4,n=1){let r=Sa(e,t,n),i=Sa(e+1,t,n);return(ya(e)-r+i)/7}function wa(e){return e>99?e:e>fi.twoDigitCutoffYear?1900+e:2e3+e}function Ta(e,t,n,r=null){let i=new Date(e),a={hourCycle:`h23`,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`};r&&(a.timeZone=r);let o={timeZoneName:t,...a},s=new Intl.DateTimeFormat(n,o).formatToParts(i).find(e=>e.type.toLowerCase()===`timezonename`);return s?s.value:null}function Ea(e,t){let n=parseInt(e,10);Number.isNaN(n)&&(n=0);let r=parseInt(t,10)||0,i=n<0||Object.is(n,-0)?-r:r;return n*60+i}function eo(e){let t=Number(e);if(typeof e==`boolean`||e===``||!Number.isFinite(t))throw new ft(`Invalid unit value ${e}`);return t}function to(e,t){let n={};for(let r in e)if(ua(e,r)){let i=e[r];if(i==null)continue;n[t(r)]=eo(i)}return n}function no(e,t){let n=Math.trunc(Math.abs(e/60)),r=Math.trunc(Math.abs(e%60)),i=e>=0?`+`:`-`;switch(t){case`short`:return`${i}${pa(n,2)}:${pa(r,2)}`;case`narrow`:return`${i}${n}${r>0?`:${r}`:``}`;case`techie`:return`${i}${pa(n,2)}${pa(r,2)}`;default:throw RangeError(`Value format ${t} is out of range for property format`)}}function ro(e){return function(e,t){return t.reduce((t,n)=>(t[n]=e[n],t),{})}(e,[`hour`,`minute`,`second`,`millisecond`])}var io=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],ao=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],oo=[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`];function so(e){switch(e){case`narrow`:return[...oo];case`short`:return[...ao];case`long`:return[...io];case`numeric`:return[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`];case`2-digit`:return[`01`,`02`,`03`,`04`,`05`,`06`,`07`,`08`,`09`,`10`,`11`,`12`];default:return null}}var co=[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],lo=[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`,`Sun`],uo=[`M`,`T`,`W`,`T`,`F`,`S`,`S`];function fo(e){switch(e){case`narrow`:return[...uo];case`short`:return[...lo];case`long`:return[...co];case`numeric`:return[`1`,`2`,`3`,`4`,`5`,`6`,`7`];default:return null}}var po=[`AM`,`PM`],mo=[`Before Christ`,`Anno Domini`],ho=[`BC`,`AD`],go=[`B`,`A`];function _o(e){switch(e){case`narrow`:return[...go];case`short`:return[...ho];case`long`:return[...mo];default:return null}}function vo(e){return po[e.hour<12?0:1]}function yo(e,t){return fo(t)[e.weekday-1]}function bo(e,t){return so(t)[e.month-1]}function xo(e,t){return _o(t)[e.year<0?0:1]}function So(e,t,n=`always`,r=!1){let i={years:[`year`,`yr.`],quarters:[`quarter`,`qtr.`],months:[`month`,`mo.`],weeks:[`week`,`wk.`],days:[`day`,`day`,`days`],hours:[`hour`,`hr.`],minutes:[`minute`,`min.`],seconds:[`second`,`sec.`]},a=[`hours`,`minutes`,`seconds`].indexOf(e)===-1;if(n===`auto`&&a){let n=e===`days`;switch(t){case 1:return n?`tomorrow`:`next ${i[e][0]}`;case-1:return n?`yesterday`:`last ${i[e][0]}`;case 0:return n?`today`:`this ${i[e][0]}`}}let o=Object.is(t,-0)||t<0,s=Math.abs(t),c=s===1,l=i[e],u=r?c?l[1]:l[2]||l[1]:c?i[e][0]:e;return o?`${s} ${u} ago`:`in ${s} ${u}`}function Co(e,t){let n=``;for(let r of e)r.literal?n+=r.val:n+=t(r.val);return n}var wo={D:gt,DD:_t,DDD:yt,DDDD:bt,t:xt,tt:St,ttt:Ct,tttt:wt,T:Tt,TT:Et,TTT:en,TTTT:tn,f:nn,ff:an,fff:cn,ffff:un,F:rn,FF:on,FFF:ln,FFFF:dn},To=class e{static create(t,n={}){return new e(t,n)}static parseFormat(e){let t=null,n=``,r=!1,i=[];for(let a=0;a<e.length;a++){let o=e.charAt(a);o===`'`?((n.length>0||r)&&i.push({literal:r||/^\s+$/.test(n),val:n===``?`'`:n}),t=null,n=``,r=!r):r||o===t?n+=o:(n.length>0&&i.push({literal:/^\s+$/.test(n),val:n}),t=n=o)}return n.length>0&&i.push({literal:r||/^\s+$/.test(n),val:n}),i}static macroTokenToFormatOpts(e){return wo[e]}constructor(e,t){this.opts=t,this.loc=e,this.systemLoc=null}formatWithSystemDefault(e,t){return this.systemLoc===null&&(this.systemLoc=this.loc.redefaultToSystem()),this.systemLoc.dtFormatter(e,{...this.opts,...t}).format()}dtFormatter(e,t={}){return this.loc.dtFormatter(e,{...this.opts,...t})}formatDateTime(e,t){return this.dtFormatter(e,t).format()}formatDateTimeParts(e,t){return this.dtFormatter(e,t).formatToParts()}formatInterval(e,t){return this.dtFormatter(e.start,t).dtf.formatRange(e.start.toJSDate(),e.end.toJSDate())}resolvedOptions(e,t){return this.dtFormatter(e,t).resolvedOptions()}num(e,t=0,n=void 0){if(this.opts.forceSimple)return pa(e,t);let r={...this.opts};return t>0&&(r.padTo=t),n&&(r.signDisplay=n),this.loc.numberFormatter(r).format(e)}formatDateTimeFromString(t,n){let r=this.loc.listingMode()===`en`,i=this.loc.outputCalendar&&this.loc.outputCalendar!==`gregory`,a=(e,n)=>this.loc.extract(t,e,n),o=e=>t.isOffsetFixed&&t.offset===0&&e.allowZ?`Z`:t.isValid?t.zone.formatOffset(t.ts,e.format):``,s=()=>r?vo(t):a({hour:`numeric`,hourCycle:`h12`},`dayperiod`),c=(e,n)=>r?bo(t,e):a(n?{month:e}:{month:e,day:`numeric`},`month`),l=(e,n)=>r?yo(t,e):a(n?{weekday:e}:{weekday:e,month:`long`,day:`numeric`},`weekday`),u=n=>{let r=e.macroTokenToFormatOpts(n);return r?this.formatWithSystemDefault(t,r):n},d=e=>r?xo(t,e):a({era:e},`era`);return Co(e.parseFormat(n),e=>{switch(e){case`S`:return this.num(t.millisecond);case`u`:case`SSS`:return this.num(t.millisecond,3);case`s`:return this.num(t.second);case`ss`:return this.num(t.second,2);case`uu`:return this.num(Math.floor(t.millisecond/10),2);case`uuu`:return this.num(Math.floor(t.millisecond/100));case`m`:return this.num(t.minute);case`mm`:return this.num(t.minute,2);case`h`:return this.num(t.hour%12==0?12:t.hour%12);case`hh`:return this.num(t.hour%12==0?12:t.hour%12,2);case`H`:return this.num(t.hour);case`HH`:return this.num(t.hour,2);case`Z`:return o({format:`narrow`,allowZ:this.opts.allowZ});case`ZZ`:return o({format:`short`,allowZ:this.opts.allowZ});case`ZZZ`:return o({format:`techie`,allowZ:this.opts.allowZ});case`ZZZZ`:return t.zone.offsetName(t.ts,{format:`short`,locale:this.loc.locale});case`ZZZZZ`:return t.zone.offsetName(t.ts,{format:`long`,locale:this.loc.locale});case`z`:return t.zoneName;case`a`:return s();case`d`:return i?a({day:`numeric`},`day`):this.num(t.day);case`dd`:return i?a({day:`2-digit`},`day`):this.num(t.day,2);case`c`:return this.num(t.weekday);case`ccc`:return l(`short`,!0);case`cccc`:return l(`long`,!0);case`ccccc`:return l(`narrow`,!0);case`E`:return this.num(t.weekday);case`EEE`:return l(`short`,!1);case`EEEE`:return l(`long`,!1);case`EEEEE`:return l(`narrow`,!1);case`L`:return i?a({month:`numeric`,day:`numeric`},`month`):this.num(t.month);case`LL`:return i?a({month:`2-digit`,day:`numeric`},`month`):this.num(t.month,2);case`LLL`:return c(`short`,!0);case`LLLL`:return c(`long`,!0);case`LLLLL`:return c(`narrow`,!0);case`M`:return i?a({month:`numeric`},`month`):this.num(t.month);case`MM`:return i?a({month:`2-digit`},`month`):this.num(t.month,2);case`MMM`:return c(`short`,!1);case`MMMM`:return c(`long`,!1);case`MMMMM`:return c(`narrow`,!1);case`y`:return i?a({year:`numeric`},`year`):this.num(t.year);case`yy`:return i?a({year:`2-digit`},`year`):this.num(t.year.toString().slice(-2),2);case`yyyy`:return i?a({year:`numeric`},`year`):this.num(t.year,4);case`yyyyyy`:return i?a({year:`numeric`},`year`):this.num(t.year,6);case`G`:return d(`short`);case`GG`:return d(`long`);case`GGGGG`:return d(`narrow`);case`kk`:return this.num(t.weekYear.toString().slice(-2),2);case`kkkk`:return this.num(t.weekYear,4);case`W`:return this.num(t.weekNumber);case`WW`:return this.num(t.weekNumber,2);case`n`:return this.num(t.localWeekNumber);case`nn`:return this.num(t.localWeekNumber,2);case`ii`:return this.num(t.localWeekYear.toString().slice(-2),2);case`iiii`:return this.num(t.localWeekYear,4);case`o`:return this.num(t.ordinal);case`ooo`:return this.num(t.ordinal,3);case`q`:return this.num(t.quarter);case`qq`:return this.num(t.quarter,2);case`X`:return this.num(Math.floor(t.ts/1e3));case`x`:return this.num(t.ts);default:return u(e)}})}formatDurationFromString(t,n){let r=this.opts.signMode===`negativeLargestOnly`?-1:1,i=e=>{switch(e[0]){case`S`:return`milliseconds`;case`s`:return`seconds`;case`m`:return`minutes`;case`h`:return`hours`;case`d`:return`days`;case`w`:return`weeks`;case`M`:return`months`;case`y`:return`years`;default:return null}},a=(e,t)=>n=>{let a=i(n);if(a){let i=t.isNegativeDuration&&a!==t.largestUnit?r:1,o;return o=this.opts.signMode===`negativeLargestOnly`&&a!==t.largestUnit?`never`:this.opts.signMode===`all`?`always`:`auto`,this.num(e.get(a)*i,n.length,o)}return n},o=e.parseFormat(n),s=o.reduce((e,{literal:t,val:n})=>t?e:e.concat(n),[]),c=t.shiftTo(...s.map(i).filter(e=>e));return Co(o,a(c,{isNegativeDuration:c<0,largestUnit:Object.keys(c.values)[0]}))}},Eo=/[A-Za-z_+-]{1,256}(?::?\/[A-Za-z0-9_+-]{1,256}(?:\/[A-Za-z0-9_+-]{1,256})?)?/;function es(...e){let t=e.reduce((e,t)=>e+t.source,``);return RegExp(`^${t}$`)}function ts(...e){return t=>e.reduce(([e,n,r],i)=>{let[a,o,s]=i(t,r);return[{...e,...a},o||n,s]},[{},null,1]).slice(0,2)}function ns(e,...t){if(e==null)return[null,null];for(let[n,r]of t){let t=n.exec(e);if(t)return r(t)}return[null,null]}function rs(...e){return(t,n)=>{let r={},i=0;for(;i<e.length;i++)r[e[i]]=ma(t[n+i]);return[r,null,n+i]}}var is=/(?:([Zz])|([+-]\d\d)(?::?(\d\d))?)/,as=`(?:${is.source}?(?:\\[(${Eo.source})\\])?)?`,os=/(\d\d)(?::?(\d\d)(?::?(\d\d)(?:[.,](\d{1,30}))?)?)?/,ss=RegExp(`${os.source}${as}`),cs=RegExp(`(?:[Tt]${ss.source})?`),ls=/([+-]\d{6}|\d{4})(?:-?(\d\d)(?:-?(\d\d))?)?/,us=/(\d{4})-?W(\d\d)(?:-?(\d))?/,ds=/(\d{4})-?(\d{3})/,fs=rs(`weekYear`,`weekNumber`,`weekDay`),ps=rs(`year`,`ordinal`),ms=/(\d{4})-(\d\d)-(\d\d)/,hs=RegExp(`${os.source} ?(?:${is.source}|(${Eo.source}))?`),gs=RegExp(`(?: ${hs.source})?`);function _s(e,t,n){let r=e[t];return D(r)?n:ma(r)}function vs(e,t){return[{hours:_s(e,t,0),minutes:_s(e,t+1,0),seconds:_s(e,t+2,0),milliseconds:ga(e[t+3])},null,t+4]}function ys(e,t){let n=!e[t]&&!e[t+1],r=Ea(e[t+1],e[t+2]);return[{},n?null:xr.instance(r),t+3]}function bs(e,t){return[{},e[t]?xn.create(e[t]):null,t+1]}var xs=RegExp(`^T?${os.source}$`),Ss=/^-?P(?:(?:(-?\d{1,20}(?:\.\d{1,20})?)Y)?(?:(-?\d{1,20}(?:\.\d{1,20})?)M)?(?:(-?\d{1,20}(?:\.\d{1,20})?)W)?(?:(-?\d{1,20}(?:\.\d{1,20})?)D)?(?:T(?:(-?\d{1,20}(?:\.\d{1,20})?)H)?(?:(-?\d{1,20}(?:\.\d{1,20})?)M)?(?:(-?\d{1,20})(?:[.,](-?\d{1,20}))?S)?)?)$/;function Cs(e){let[t,n,r,i,a,o,s,c,l]=e,u=t[0]===`-`,d=c&&c[0]===`-`,f=(e,t=!1)=>e!==void 0&&(t||e&&u)?-e:e;return[{years:f(ha(n)),months:f(ha(r)),weeks:f(ha(i)),days:f(ha(a)),hours:f(ha(o)),minutes:f(ha(s)),seconds:f(ha(c),c===`-0`),milliseconds:f(ga(l),d)}]}var ws={GMT:0,EDT:-240,EST:-300,CDT:-300,CST:-360,MDT:-360,MST:-420,PDT:-420,PST:-480};function Ts(e,t,n,r,i,a,o){let s={year:t.length===2?wa(ma(t)):ma(t),month:ao.indexOf(n)+1,day:ma(r),hour:ma(i),minute:ma(a)};return o&&(s.second=ma(o)),e&&(s.weekday=e.length>3?co.indexOf(e)+1:lo.indexOf(e)+1),s}var Es=/^(?:(Mon|Tue|Wed|Thu|Fri|Sat|Sun),\s)?(\d{1,2})\s(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s(\d{2,4})\s(\d\d):(\d\d)(?::(\d\d))?\s(?:(UT|GMT|[ECMP][SD]T)|([Zz])|(?:([+-]\d\d)(\d\d)))$/;function ec(e){let[,t,n,r,i,a,o,s,c,l,u,d]=e,f=Ts(t,i,r,n,a,o,s),p;return p=c?ws[c]:l?0:Ea(u,d),[f,new xr(p)]}var tc=/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d\d) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d\d):(\d\d):(\d\d) GMT$/,nc=/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d\d)-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d\d) (\d\d):(\d\d):(\d\d) GMT$/,rc=/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( \d|\d\d) (\d\d):(\d\d):(\d\d) (\d{4})$/;function ic(e){let[,t,n,r,i,a,o,s]=e;return[Ts(t,i,r,n,a,o,s),xr.utcInstance]}function ac(e){let[,t,n,r,i,a,o,s]=e;return[Ts(t,s,n,r,i,a,o),xr.utcInstance]}var oc=es(ls,cs),sc=es(us,cs),cc=es(ds,cs),lc=es(ss),uc=ts(function(e,t){return[{year:_s(e,t),month:_s(e,t+1,1),day:_s(e,t+2,1)},null,t+3]},vs,ys,bs),dc=ts(fs,vs,ys,bs),fc=ts(ps,vs,ys,bs),pc=ts(vs,ys,bs);function mc(e){return ns(e,[oc,uc],[sc,dc],[cc,fc],[lc,pc])}function hc(e){return ns(e.replace(/\([^()]*\)|[\n\t]/g,` `).replace(/(\s\s+)/g,` `).trim(),[Es,ec])}function gc(e){return ns(e,[tc,ic],[nc,ic],[rc,ac])}function _c(e){return ns(e,[Ss,Cs])}var vc=ts(vs);function yc(e){return ns(e,[xs,vc])}var bc=es(ms,gs),xc=es(hs),Sc=ts(vs,ys,bs);function Cc(e){return ns(e,[bc,uc],[xc,Sc])}var wc=`Invalid Duration`,Tc={weeks:{days:7,hours:168,minutes:10080,seconds:604800,milliseconds:6048e5},days:{hours:24,minutes:1440,seconds:86400,milliseconds:864e5},hours:{minutes:60,seconds:3600,milliseconds:36e5},minutes:{seconds:60,milliseconds:6e4},seconds:{milliseconds:1e3}},Ec={years:{quarters:4,months:12,weeks:52,days:365,hours:8760,minutes:525600,seconds:31536e3,milliseconds:31536e6},quarters:{months:3,weeks:13,days:91,hours:2184,minutes:131040,seconds:7862400,milliseconds:78624e5},months:{weeks:4,days:30,hours:720,minutes:43200,seconds:2592e3,milliseconds:2592e6},...Tc},el=365.2425,tl=30.436875,nl={years:{quarters:4,months:12,weeks:el/7,days:el,hours:el*24,minutes:el*24*60,seconds:el*24*60*60,milliseconds:el*24*60*60*1e3},quarters:{months:3,weeks:el/28,days:el/4,hours:el*24/4,minutes:el*24*60/4,seconds:el*24*60*60/4,milliseconds:el*24*60*60*1e3/4},months:{weeks:tl/7,days:tl,hours:tl*24,minutes:tl*24*60,seconds:tl*24*60*60,milliseconds:tl*24*60*60*1e3},...Tc},rl=[`years`,`quarters`,`months`,`weeks`,`days`,`hours`,`minutes`,`seconds`,`milliseconds`],il=rl.slice(0).reverse();function al(e,t,n=!1){return new ll({values:n?t.values:{...e.values,...t.values||{}},loc:e.loc.clone(t.loc),conversionAccuracy:t.conversionAccuracy||e.conversionAccuracy,matrix:t.matrix||e.matrix})}function ol(e,t){let n=t.milliseconds??0;for(let r of il.slice(1))t[r]&&(n+=t[r]*e[r].milliseconds);return n}function sl(e,t){let n=ol(e,t)<0?-1:1;rl.reduceRight((r,i)=>{if(D(t[i]))return r;if(r){let a=t[r]*n,o=e[i][r],s=Math.floor(a/o);t[i]+=s*n,t[r]-=s*o*n}return i},null),rl.reduce((n,r)=>{if(D(t[r]))return n;if(n){let i=t[n]%1;t[n]-=i,t[r]+=i*e[n][r]}return r},null)}function cl(e){let t={};for(let[n,r]of Object.entries(e))r!==0&&(t[n]=r);return t}var ll=class e{constructor(e){let t=e.conversionAccuracy===`longterm`||!1,n=t?nl:Ec;e.matrix&&(n=e.matrix),this.values=e.values,this.loc=e.loc||yr.create(),this.conversionAccuracy=t?`longterm`:`casual`,this.invalid=e.invalid||null,this.matrix=n,this.isLuxonDuration=!0}static fromMillis(t,n){return e.fromObject({milliseconds:t},n)}static fromObject(t,n={}){if(typeof t!=`object`||!t)throw new ft(`Duration.fromObject: argument expected to be an object, got ${t===null?`null`:typeof t}`);return new e({values:to(t,e.normalizeUnit),loc:yr.fromObject(n),conversionAccuracy:n.conversionAccuracy,matrix:n.matrix})}static fromDurationLike(t){if(ra(t))return e.fromMillis(t);if(e.isDuration(t))return t;if(typeof t==`object`)return e.fromObject(t);throw new ft(`Unknown duration argument ${t} of type ${typeof t}`)}static fromISO(t,n){let[r]=_c(t);return r?e.fromObject(r,n):e.invalid(`unparsable`,`the input "${t}" can't be parsed as ISO 8601`)}static fromISOTime(t,n){let[r]=yc(t);return r?e.fromObject(r,n):e.invalid(`unparsable`,`the input "${t}" can't be parsed as ISO 8601`)}static invalid(t,n=null){if(!t)throw new ft(`need to specify a reason the Duration is invalid`);let r=t instanceof pi?t:new pi(t,n);if(fi.throwOnInvalid)throw new lt(r);return new e({invalid:r})}static normalizeUnit(e){let t={year:`years`,years:`years`,quarter:`quarters`,quarters:`quarters`,month:`months`,months:`months`,week:`weeks`,weeks:`weeks`,day:`days`,days:`days`,hour:`hours`,hours:`hours`,minute:`minutes`,minutes:`minutes`,second:`seconds`,seconds:`seconds`,millisecond:`milliseconds`,milliseconds:`milliseconds`}[e&&e.toLowerCase()];if(!t)throw new dt(e);return t}static isDuration(e){return e&&e.isLuxonDuration||!1}get locale(){return this.isValid?this.loc.locale:null}get numberingSystem(){return this.isValid?this.loc.numberingSystem:null}toFormat(e,t={}){let n={...t,floor:t.round!==!1&&t.floor!==!1};return this.isValid?To.create(this.loc,n).formatDurationFromString(this,e):wc}toHuman(e={}){if(!this.isValid)return wc;let t=e.showZeros!==!1,n=rl.map(n=>{let r=this.values[n];return D(r)||r===0&&!t?null:this.loc.numberFormatter({style:`unit`,unitDisplay:`long`,...e,unit:n.slice(0,-1)}).format(r)}).filter(e=>e);return this.loc.listFormatter({type:`conjunction`,style:e.listStyle||`narrow`,...e}).format(n)}toObject(){return this.isValid?{...this.values}:{}}toISO(){if(!this.isValid)return null;let e=`P`;return this.years!==0&&(e+=this.years+`Y`),(this.months!==0||this.quarters!==0)&&(e+=this.months+this.quarters*3+`M`),this.weeks!==0&&(e+=this.weeks+`W`),this.days!==0&&(e+=this.days+`D`),(this.hours!==0||this.minutes!==0||this.seconds!==0||this.milliseconds!==0)&&(e+=`T`),this.hours!==0&&(e+=this.hours+`H`),this.minutes!==0&&(e+=this.minutes+`M`),(this.seconds!==0||this.milliseconds!==0)&&(e+=_a(this.seconds+this.milliseconds/1e3,3)+`S`),e===`P`&&(e+=`T0S`),e}toISOTime(e={}){if(!this.isValid)return null;let t=this.toMillis();return t<0||t>=864e5?null:(e={suppressMilliseconds:!1,suppressSeconds:!1,includePrefix:!1,format:`extended`,...e,includeOffset:!1},pd.fromMillis(t,{zone:`UTC`}).toISOTime(e))}toJSON(){return this.toISO()}toString(){return this.toISO()}[Symbol.for(`nodejs.util.inspect.custom`)](){return this.isValid?`Duration { values: ${JSON.stringify(this.values)} }`:`Duration { Invalid, reason: ${this.invalidReason} }`}toMillis(){return this.isValid?ol(this.matrix,this.values):NaN}valueOf(){return this.toMillis()}plus(t){if(!this.isValid)return this;let n=e.fromDurationLike(t),r={};for(let e of rl)(ua(n.values,e)||ua(this.values,e))&&(r[e]=n.get(e)+this.get(e));return al(this,{values:r},!0)}minus(t){if(!this.isValid)return this;let n=e.fromDurationLike(t);return this.plus(n.negate())}mapUnits(e){if(!this.isValid)return this;let t={};for(let n of Object.keys(this.values))t[n]=eo(e(this.values[n],n));return al(this,{values:t},!0)}get(t){return this[e.normalizeUnit(t)]}set(t){if(!this.isValid)return this;let n={...this.values,...to(t,e.normalizeUnit)};return al(this,{values:n})}reconfigure({locale:e,numberingSystem:t,conversionAccuracy:n,matrix:r}={}){let i={loc:this.loc.clone({locale:e,numberingSystem:t}),matrix:r,conversionAccuracy:n};return al(this,i)}as(e){return this.isValid?this.shiftTo(e).get(e):NaN}normalize(){if(!this.isValid)return this;let e=this.toObject();return sl(this.matrix,e),al(this,{values:e},!0)}rescale(){if(!this.isValid)return this;let e=cl(this.normalize().shiftToAll().toObject());return al(this,{values:e},!0)}shiftTo(...t){if(!this.isValid||t.length===0)return this;t=t.map(t=>e.normalizeUnit(t));let n={},r={},i=this.toObject(),a;for(let e of rl)if(t.indexOf(e)>=0){a=e;let t=0;for(let n in r)t+=this.matrix[n][e]*r[n],r[n]=0;ra(i[e])&&(t+=i[e]);let o=Math.trunc(t);n[e]=o,r[e]=(t*1e3-o*1e3)/1e3}else ra(i[e])&&(r[e]=i[e]);for(let e in r)r[e]!==0&&(n[a]+=e===a?r[e]:r[e]/this.matrix[a][e]);return sl(this.matrix,n),al(this,{values:n},!0)}shiftToAll(){return this.isValid?this.shiftTo(`years`,`months`,`weeks`,`days`,`hours`,`minutes`,`seconds`,`milliseconds`):this}negate(){if(!this.isValid)return this;let e={};for(let t of Object.keys(this.values))e[t]=this.values[t]===0?0:-this.values[t];return al(this,{values:e},!0)}removeZeros(){if(!this.isValid)return this;let e=cl(this.values);return al(this,{values:e},!0)}get years(){return this.isValid?this.values.years||0:NaN}get quarters(){return this.isValid?this.values.quarters||0:NaN}get months(){return this.isValid?this.values.months||0:NaN}get weeks(){return this.isValid?this.values.weeks||0:NaN}get days(){return this.isValid?this.values.days||0:NaN}get hours(){return this.isValid?this.values.hours||0:NaN}get minutes(){return this.isValid?this.values.minutes||0:NaN}get seconds(){return this.isValid?this.values.seconds||0:NaN}get milliseconds(){return this.isValid?this.values.milliseconds||0:NaN}get isValid(){return this.invalid===null}get invalidReason(){return this.invalid?this.invalid.reason:null}get invalidExplanation(){return this.invalid?this.invalid.explanation:null}equals(e){if(!this.isValid||!e.isValid||!this.loc.equals(e.loc))return!1;function t(e,t){return e===void 0||e===0?t===void 0||t===0:e===t}for(let n of rl)if(!t(this.values[n],e.values[n]))return!1;return!0}},ul=`Invalid Interval`;function dl(e,t){return!e||!e.isValid?fl.invalid(`missing or invalid start`):!t||!t.isValid?fl.invalid(`missing or invalid end`):t<e?fl.invalid(`end before start`,`The end of an interval must be after its start, but you had start=${e.toISO()} and end=${t.toISO()}`):null}var fl=class e{constructor(e){this.s=e.start,this.e=e.end,this.invalid=e.invalid||null,this.isLuxonInterval=!0}static invalid(t,n=null){if(!t)throw new ft(`need to specify a reason the Interval is invalid`);let r=t instanceof pi?t:new pi(t,n);if(fi.throwOnInvalid)throw new ct(r);return new e({invalid:r})}static fromDateTimes(t,n){let r=md(t),i=md(n);return dl(r,i)??new e({start:r,end:i})}static after(t,n){let r=ll.fromDurationLike(n),i=md(t);return e.fromDateTimes(i,i.plus(r))}static before(t,n){let r=ll.fromDurationLike(n),i=md(t);return e.fromDateTimes(i.minus(r),i)}static fromISO(t,n){let[r,i]=(t||``).split(`/`,2);if(r&&i){let t,a,o,s;try{t=pd.fromISO(r,n),a=t.isValid}catch{a=!1}try{o=pd.fromISO(i,n),s=o.isValid}catch{s=!1}if(a&&s)return e.fromDateTimes(t,o);if(a){let r=ll.fromISO(i,n);if(r.isValid)return e.after(t,r)}else if(s){let t=ll.fromISO(r,n);if(t.isValid)return e.before(o,t)}}return e.invalid(`unparsable`,`the input "${t}" can't be parsed as ISO 8601`)}static isInterval(e){return e&&e.isLuxonInterval||!1}get start(){return this.isValid?this.s:null}get end(){return this.isValid?this.e:null}get lastDateTime(){return this.isValid&&this.e?this.e.minus(1):null}get isValid(){return this.invalidReason===null}get invalidReason(){return this.invalid?this.invalid.reason:null}get invalidExplanation(){return this.invalid?this.invalid.explanation:null}length(e=`milliseconds`){return this.isValid?this.toDuration(e).get(e):NaN}count(e=`milliseconds`,t){if(!this.isValid)return NaN;let n=this.start.startOf(e,t),r;return r=t?.useLocaleWeeks?this.end.reconfigure({locale:n.locale}):this.end,r=r.startOf(e,t),Math.floor(r.diff(n,e).get(e))+(r.valueOf()!==this.end.valueOf())}hasSame(e){return this.isValid?this.isEmpty()||this.e.minus(1).hasSame(this.s,e):!1}isEmpty(){return this.s.valueOf()===this.e.valueOf()}isAfter(e){return this.isValid?this.s>e:!1}isBefore(e){return this.isValid?this.e<=e:!1}contains(e){return this.isValid?this.s<=e&&this.e>e:!1}set({start:t,end:n}={}){return this.isValid?e.fromDateTimes(t||this.s,n||this.e):this}splitAt(...t){if(!this.isValid)return[];let n=t.map(md).filter(e=>this.contains(e)).sort((e,t)=>e.toMillis()-t.toMillis()),r=[],{s:i}=this,a=0;for(;i<this.e;){let t=n[a]||this.e,o=+t>+this.e?this.e:t;r.push(e.fromDateTimes(i,o)),i=o,a+=1}return r}splitBy(t){let n=ll.fromDurationLike(t);if(!this.isValid||!n.isValid||n.as(`milliseconds`)===0)return[];let{s:r}=this,i=1,a,o=[];for(;r<this.e;){let t=this.start.plus(n.mapUnits(e=>e*i));a=+t>+this.e?this.e:t,o.push(e.fromDateTimes(r,a)),r=a,i+=1}return o}divideEqually(e){return this.isValid?this.splitBy(this.length()/e).slice(0,e):[]}overlaps(e){return this.e>e.s&&this.s<e.e}abutsStart(e){return this.isValid?+this.e==+e.s:!1}abutsEnd(e){return this.isValid?+e.e==+this.s:!1}engulfs(e){return this.isValid?this.s<=e.s&&this.e>=e.e:!1}equals(e){return!this.isValid||!e.isValid?!1:this.s.equals(e.s)&&this.e.equals(e.e)}intersection(t){if(!this.isValid)return this;let n=this.s>t.s?this.s:t.s,r=this.e<t.e?this.e:t.e;return n>=r?null:e.fromDateTimes(n,r)}union(t){if(!this.isValid)return this;let n=this.s<t.s?this.s:t.s,r=this.e>t.e?this.e:t.e;return e.fromDateTimes(n,r)}static merge(e){let[t,n]=e.sort((e,t)=>e.s-t.s).reduce(([e,t],n)=>t?t.overlaps(n)||t.abutsStart(n)?[e,t.union(n)]:[e.concat([t]),n]:[e,n],[[],null]);return n&&t.push(n),t}static xor(t){let n=null,r=0,i=[],a=t.map(e=>[{time:e.s,type:`s`},{time:e.e,type:`e`}]),o=Array.prototype.concat(...a).sort((e,t)=>e.time-t.time);for(let t of o)(r+=t.type===`s`?1:-1)===1?n=t.time:(n&&+n!=+t.time&&i.push(e.fromDateTimes(n,t.time)),n=null);return e.merge(i)}difference(...t){return e.xor([this].concat(t)).map(e=>this.intersection(e)).filter(e=>e&&!e.isEmpty())}toString(){return this.isValid?`[${this.s.toISO()} – ${this.e.toISO()})`:ul}[Symbol.for(`nodejs.util.inspect.custom`)](){return this.isValid?`Interval { start: ${this.s.toISO()}, end: ${this.e.toISO()} }`:`Interval { Invalid, reason: ${this.invalidReason} }`}toLocaleString(e=gt,t={}){return this.isValid?To.create(this.s.loc.clone(t),e).formatInterval(this):ul}toISO(e){return this.isValid?`${this.s.toISO(e)}/${this.e.toISO(e)}`:ul}toISODate(){return this.isValid?`${this.s.toISODate()}/${this.e.toISODate()}`:ul}toISOTime(e){return this.isValid?`${this.s.toISOTime(e)}/${this.e.toISOTime(e)}`:ul}toFormat(e,{separator:t=` – `}={}){return this.isValid?`${this.s.toFormat(e)}${t}${this.e.toFormat(e)}`:ul}toDuration(e,t){return this.isValid?this.e.diff(this.s,e,t):ll.invalid(this.invalidReason)}mapEndpoints(t){return e.fromDateTimes(t(this.s),t(this.e))}},pl=class{static hasDST(e=fi.defaultZone){let t=pd.now().setZone(e).set({month:12});return!e.isUniversal&&t.offset!==t.set({month:6}).offset}static isValidIANAZone(e){return xn.isValidZone(e)}static normalizeZone(e){return Cr(e,fi.defaultZone)}static getStartOfWeek({locale:e=null,locObj:t=null}={}){return(t||yr.create(e)).getStartOfWeek()}static getMinimumDaysInFirstWeek({locale:e=null,locObj:t=null}={}){return(t||yr.create(e)).getMinDaysInFirstWeek()}static getWeekendWeekdays({locale:e=null,locObj:t=null}={}){return(t||yr.create(e)).getWeekendDays().slice()}static months(e=`long`,{locale:t=null,numberingSystem:n=null,locObj:r=null,outputCalendar:i=`gregory`}={}){return(r||yr.create(t,n,i)).months(e)}static monthsFormat(e=`long`,{locale:t=null,numberingSystem:n=null,locObj:r=null,outputCalendar:i=`gregory`}={}){return(r||yr.create(t,n,i)).months(e,!0)}static weekdays(e=`long`,{locale:t=null,numberingSystem:n=null,locObj:r=null}={}){return(r||yr.create(t,n,null)).weekdays(e)}static weekdaysFormat(e=`long`,{locale:t=null,numberingSystem:n=null,locObj:r=null}={}){return(r||yr.create(t,n,null)).weekdays(e,!0)}static meridiems({locale:e=null}={}){return yr.create(e).meridiems()}static eras(e=`short`,{locale:t=null}={}){return yr.create(t,null,`gregory`).eras(e)}static features(){return{relative:oa(),localeWeek:sa()}}};function ml(e,t){let n=e=>e.toUTC(0,{keepLocalTime:!0}).startOf(`day`).valueOf(),r=n(t)-n(e);return Math.floor(ll.fromMillis(r).as(`days`))}function hl(e,t,n){let r=[[`years`,(e,t)=>t.year-e.year],[`quarters`,(e,t)=>t.quarter-e.quarter+(t.year-e.year)*4],[`months`,(e,t)=>t.month-e.month+(t.year-e.year)*12],[`weeks`,(e,t)=>{let n=ml(e,t);return(n-n%7)/7}],[`days`,ml]],i={},a=e,o,s;for(let[c,l]of r)n.indexOf(c)>=0&&(o=c,i[c]=l(e,t),(s=a.plus(i))>t?(i[c]--,(e=a.plus(i))>t&&(s=e,i[c]--,e=a.plus(i))):e=s);return[e,i,s,o]}function gl(e,t,n,r){let[i,a,o,s]=hl(e,t,n),c=t-i,l=n.filter(e=>[`hours`,`minutes`,`seconds`,`milliseconds`].indexOf(e)>=0);l.length===0&&(o<t&&(o=i.plus({[s]:1})),o!==i&&(a[s]=(a[s]||0)+c/(o-i)));let u=ll.fromObject(a,r);return l.length>0?ll.fromMillis(c,r).shiftTo(...l).plus(u):u}var _l=`missing Intl.DateTimeFormat.formatToParts support`;function vl(e,t=e=>e){return{regex:e,deser:([e])=>t(ei(e))}}var yl=`[ \xA0]`,bl=new RegExp(yl,`g`);function xl(e){return e.replace(/\./g,`\\.?`).replace(bl,yl)}function Sl(e){return e.replace(/\./g,``).replace(bl,` `).toLowerCase()}function Cl(e,t){return e===null?null:{regex:RegExp(e.map(xl).join(`|`)),deser:([n])=>e.findIndex(e=>Sl(n)===Sl(e))+t}}function wl(e,t){return{regex:e,deser:([,e,t])=>Ea(e,t),groups:t}}function Tl(e){return{regex:e,deser:([e])=>e}}function El(e,t){let n=ri(t),r=ri(t,`{2}`),i=ri(t,`{3}`),a=ri(t,`{4}`),o=ri(t,`{6}`),s=ri(t,`{1,2}`),c=ri(t,`{1,3}`),l=ri(t,`{1,6}`),u=ri(t,`{1,9}`),d=ri(t,`{2,4}`),f=ri(t,`{4,6}`),p=e=>({regex:RegExp(e.val.replace(/[\-\[\]{}()*+?.,\\\^$|#\s]/g,`\\$&`)),deser:([e])=>e,literal:!0}),m=(m=>{if(e.literal)return p(m);switch(m.val){case`G`:return Cl(t.eras(`short`),0);case`GG`:return Cl(t.eras(`long`),0);case`y`:return vl(l);case`yy`:return vl(d,wa);case`yyyy`:return vl(a);case`yyyyy`:return vl(f);case`yyyyyy`:return vl(o);case`M`:return vl(s);case`MM`:return vl(r);case`MMM`:return Cl(t.months(`short`,!0),1);case`MMMM`:return Cl(t.months(`long`,!0),1);case`L`:return vl(s);case`LL`:return vl(r);case`LLL`:return Cl(t.months(`short`,!1),1);case`LLLL`:return Cl(t.months(`long`,!1),1);case`d`:return vl(s);case`dd`:return vl(r);case`o`:return vl(c);case`ooo`:return vl(i);case`HH`:return vl(r);case`H`:return vl(s);case`hh`:return vl(r);case`h`:return vl(s);case`mm`:return vl(r);case`m`:case`q`:return vl(s);case`qq`:return vl(r);case`s`:return vl(s);case`ss`:return vl(r);case`S`:return vl(c);case`SSS`:return vl(i);case`u`:return Tl(u);case`uu`:return Tl(s);case`uuu`:return vl(n);case`a`:return Cl(t.meridiems(),0);case`kkkk`:return vl(a);case`kk`:return vl(d,wa);case`W`:return vl(s);case`WW`:return vl(r);case`E`:case`c`:return vl(n);case`EEE`:return Cl(t.weekdays(`short`,!1),1);case`EEEE`:return Cl(t.weekdays(`long`,!1),1);case`ccc`:return Cl(t.weekdays(`short`,!0),1);case`cccc`:return Cl(t.weekdays(`long`,!0),1);case`Z`:case`ZZ`:return wl(RegExp(`([+-]${s.source})(?::(${r.source}))?`),2);case`ZZZ`:return wl(RegExp(`([+-]${s.source})(${r.source})?`),2);case`z`:return Tl(/[a-z_+-/]{1,256}?/i);case` `:return Tl(/[^\S\n\r]/);default:return p(m)}})(e)||{invalidReason:_l};return m.token=e,m}var eu={year:{"2-digit":`yy`,numeric:`yyyyy`},month:{numeric:`M`,"2-digit":`MM`,short:`MMM`,long:`MMMM`},day:{numeric:`d`,"2-digit":`dd`},weekday:{short:`EEE`,long:`EEEE`},dayperiod:`a`,dayPeriod:`a`,hour12:{numeric:`h`,"2-digit":`hh`},hour24:{numeric:`H`,"2-digit":`HH`},minute:{numeric:`m`,"2-digit":`mm`},second:{numeric:`s`,"2-digit":`ss`},timeZoneName:{long:`ZZZZZ`,short:`ZZZ`}};function tu(e,t,n){let{type:r,value:i}=e;if(r===`literal`){let e=/^\s+$/.test(i);return{literal:!e,val:e?` `:i}}let a=t[r],o=r;r===`hour`&&(o=t.hour12==null?t.hourCycle==null?n.hour12?`hour12`:`hour24`:t.hourCycle===`h11`||t.hourCycle===`h12`?`hour12`:`hour24`:t.hour12?`hour12`:`hour24`);let s=eu[o];if(typeof s==`object`&&(s=s[a]),s)return{literal:!1,val:s}}function nu(e){return[`^${e.map(e=>e.regex).reduce((e,t)=>`${e}(${t.source})`,``)}$`,e]}function ru(e,t,n){let r=e.match(t);if(r){let e={},t=1;for(let i in n)if(ua(n,i)){let a=n[i],o=a.groups?a.groups+1:1;!a.literal&&a.token&&(e[a.token.val[0]]=a.deser(r.slice(t,t+o))),t+=o}return[r,e]}return[r,{}]}function iu(e){let t=e=>{switch(e){case`S`:return`millisecond`;case`s`:return`second`;case`m`:return`minute`;case`h`:case`H`:return`hour`;case`d`:return`day`;case`o`:return`ordinal`;case`L`:case`M`:return`month`;case`y`:return`year`;case`E`:case`c`:return`weekday`;case`W`:return`weekNumber`;case`k`:return`weekYear`;case`q`:return`quarter`;default:return null}},n=null,r;return D(e.z)||(n=xn.create(e.z)),D(e.Z)||(n||=new xr(e.Z),r=e.Z),D(e.q)||(e.M=(e.q-1)*3+1),D(e.h)||(e.h<12&&e.a===1?e.h+=12:e.h===12&&e.a===0&&(e.h=0)),e.G===0&&e.y&&(e.y=-e.y),D(e.u)||(e.S=ga(e.u)),[Object.keys(e).reduce((n,r)=>{let i=t(r);return i&&(n[i]=e[r]),n},{}),n,r]}var au=null;function ou(e,t){if(e.literal)return e;let n=du(To.macroTokenToFormatOpts(e.val),t);return n==null||n.includes(void 0)?e:n}function su(e,t){return Array.prototype.concat(...e.map(e=>ou(e,t)))}var cu=class{constructor(e,t){if(this.locale=e,this.format=t,this.tokens=su(To.parseFormat(t),e),this.units=this.tokens.map(t=>El(t,e)),this.disqualifyingUnit=this.units.find(e=>e.invalidReason),!this.disqualifyingUnit){let[e,t]=nu(this.units);this.regex=RegExp(e,`i`),this.handlers=t}}explainFromTokens(e){if(this.isValid){let[t,n]=ru(e,this.regex,this.handlers),[r,i,a]=n?iu(n):[null,null,void 0];if(ua(n,`a`)&&ua(n,`H`))throw new ut(`Can't include meridiem when specifying 24-hour format`);return{input:e,tokens:this.tokens,regex:this.regex,rawMatches:t,matches:n,result:r,zone:i,specificOffset:a}}return{input:e,tokens:this.tokens,invalidReason:this.invalidReason}}get isValid(){return!this.disqualifyingUnit}get invalidReason(){return this.disqualifyingUnit?this.disqualifyingUnit.invalidReason:null}};function lu(e,t,n){return new cu(e,n).explainFromTokens(t)}function uu(e,t,n){let{result:r,zone:i,specificOffset:a,invalidReason:o}=lu(e,t,n);return[r,i,a,o]}function du(e,t){if(!e)return null;let n=To.create(t,e).dtFormatter(au||=pd.fromMillis(0x16a2e5618e3)),r=n.formatToParts(),i=n.resolvedOptions();return r.map(t=>tu(t,e,i))}var fu=`Invalid DateTime`,pu=864e13;function mu(e){return new pi(`unsupported zone`,`the zone "${e.name}" is not supported`)}function hu(e){return e.weekData===null&&(e.weekData=xi(e.c)),e.weekData}function gu(e){return e.localWeekData===null&&(e.localWeekData=xi(e.c,e.loc.getMinDaysInFirstWeek(),e.loc.getStartOfWeek())),e.localWeekData}function _u(e,t){let n={ts:e.ts,zone:e.zone,c:e.c,o:e.o,loc:e.loc,invalid:e.invalid};return new pd({...n,...t,old:n})}function vu(e,t,n){let r=e-t*60*1e3,i=n.offset(r);if(t===i)return[r,t];r-=(i-t)*60*1e3;let a=n.offset(r);return i===a?[r,i]:[e-Math.min(i,a)*60*1e3,Math.max(i,a)]}function yu(e,t){e+=t*60*1e3;let n=new Date(e);return{year:n.getUTCFullYear(),month:n.getUTCMonth()+1,day:n.getUTCDate(),hour:n.getUTCHours(),minute:n.getUTCMinutes(),second:n.getUTCSeconds(),millisecond:n.getUTCMilliseconds()}}function bu(e,t,n){return vu(xa(e),t,n)}function xu(e,t){let n=e.o,r=e.c.year+Math.trunc(t.years),i=e.c.month+Math.trunc(t.months)+Math.trunc(t.quarters)*3,a={...e.c,year:r,month:i,day:Math.min(e.c.day,ba(r,i))+Math.trunc(t.days)+Math.trunc(t.weeks)*7},o=ll.fromObject({years:t.years-Math.trunc(t.years),quarters:t.quarters-Math.trunc(t.quarters),months:t.months-Math.trunc(t.months),weeks:t.weeks-Math.trunc(t.weeks),days:t.days-Math.trunc(t.days),hours:t.hours,minutes:t.minutes,seconds:t.seconds,milliseconds:t.milliseconds}).as(`milliseconds`),[s,c]=vu(xa(a),n,e.zone);return o!==0&&(s+=o,c=e.zone.offset(s)),{ts:s,o:c}}function Su(e,t,n,r,i,a){let{setZone:o,zone:s}=n;if(e&&Object.keys(e).length!==0||t){let r=t||s,i=pd.fromObject(e,{...n,zone:r,specificOffset:a});return o?i:i.setZone(s)}return pd.invalid(new pi(`unparsable`,`the input "${i}" can't be parsed as ${r}`))}function Cu(e,t,n=!0){return e.isValid?To.create(yr.create(`en-US`),{allowZ:n,forceSimple:!0}).formatDateTimeFromString(e,t):null}function wu(e,t,n){let r=e.c.year>9999||e.c.year<0,i=``;if(r&&e.c.year>=0&&(i+=`+`),i+=pa(e.c.year,r?6:4),n===`year`)return i;if(t){if(i+=`-`,i+=pa(e.c.month),n===`month`)return i;i+=`-`}else if(i+=pa(e.c.month),n===`month`)return i;return i+=pa(e.c.day)}function Tu(e,t,n,r,i,a,o){let s=!n||e.c.millisecond!==0||e.c.second!==0,c=``;switch(o){case`day`:case`month`:case`year`:break;default:if(c+=pa(e.c.hour),o===`hour`)break;if(t){if(c+=`:`,c+=pa(e.c.minute),o===`minute`)break;s&&(c+=`:`,c+=pa(e.c.second))}else{if(c+=pa(e.c.minute),o===`minute`)break;s&&(c+=pa(e.c.second))}if(o===`second`)break;s&&(!r||e.c.millisecond!==0)&&(c+=`.`,c+=pa(e.c.millisecond,3))}return i&&(e.isOffsetFixed&&e.offset===0&&!a?c+=`Z`:e.o<0?(c+=`-`,c+=pa(Math.trunc(-e.o/60)),c+=`:`,c+=pa(Math.trunc(-e.o%60))):(c+=`+`,c+=pa(Math.trunc(e.o/60)),c+=`:`,c+=pa(Math.trunc(e.o%60)))),a&&(c+=`[`+e.zone.ianaName+`]`),c}var Eu={month:1,day:1,hour:0,minute:0,second:0,millisecond:0},ed={weekNumber:1,weekday:1,hour:0,minute:0,second:0,millisecond:0},td={ordinal:1,hour:0,minute:0,second:0,millisecond:0},nd=[`year`,`month`,`day`,`hour`,`minute`,`second`,`millisecond`],rd=[`weekYear`,`weekNumber`,`weekday`,`hour`,`minute`,`second`,`millisecond`],id=[`year`,`ordinal`,`hour`,`minute`,`second`,`millisecond`];function ad(e){let t={year:`year`,years:`year`,month:`month`,months:`month`,day:`day`,days:`day`,hour:`hour`,hours:`hour`,minute:`minute`,minutes:`minute`,quarter:`quarter`,quarters:`quarter`,second:`second`,seconds:`second`,millisecond:`millisecond`,milliseconds:`millisecond`,weekday:`weekday`,weekdays:`weekday`,weeknumber:`weekNumber`,weeksnumber:`weekNumber`,weeknumbers:`weekNumber`,weekyear:`weekYear`,weekyears:`weekYear`,ordinal:`ordinal`}[e.toLowerCase()];if(!t)throw new dt(e);return t}function od(e){switch(e.toLowerCase()){case`localweekday`:case`localweekdays`:return`localWeekday`;case`localweeknumber`:case`localweeknumbers`:return`localWeekNumber`;case`localweekyear`:case`localweekyears`:return`localWeekYear`;default:return ad(e)}}function sd(e){if(dd===void 0&&(dd=fi.now()),e.type!==`iana`)return e.offset(dd);let t=e.name,n=fd.get(t);return n===void 0&&(n=e.offset(dd),fd.set(t,n)),n}function cd(e,t){let n=Cr(t.zone,fi.defaultZone);if(!n.isValid)return pd.invalid(mu(n));let r=yr.fromObject(t),i,a;if(D(e.year))i=fi.now();else{for(let t of nd)D(e[t])&&(e[t]=Eu[t]);let t=ta(e)||na(e);if(t)return pd.invalid(t);let r=sd(n);[i,a]=bu(e,r,n)}return new pd({ts:i,zone:n,loc:r,o:a})}function ld(e,t,n){let r=D(n.round)?!0:n.round,i=D(n.rounding)?`trunc`:n.rounding,a=(e,a)=>(e=_a(e,r||n.calendary?0:2,n.calendary?`round`:i),t.loc.clone(n).relFormatter(n).format(e,a)),o=r=>n.calendary?t.hasSame(e,r)?0:t.startOf(r).diff(e.startOf(r),r).get(r):t.diff(e,r).get(r);if(n.unit)return a(o(n.unit),n.unit);for(let e of n.units){let t=o(e);if(Math.abs(t)>=1)return a(t,e)}return a(e>t?-0:0,n.units[n.units.length-1])}function ud(e){let t={},n;return e.length>0&&typeof e[e.length-1]==`object`?(t=e[e.length-1],n=Array.from(e).slice(0,e.length-1)):n=Array.from(e),[t,n]}var dd,fd=new Map,pd=class e{constructor(e){let t=e.zone||fi.defaultZone,n=e.invalid||(Number.isNaN(e.ts)?new pi(`invalid input`):null)||(t.isValid?null:mu(t));this.ts=D(e.ts)?fi.now():e.ts;let r=null,i=null;if(!n){if(e.old&&e.old.ts===this.ts&&e.old.zone.equals(t))[r,i]=[e.old.c,e.old.o];else{let a=ra(e.o)&&!e.old?e.o:t.offset(this.ts);r=yu(this.ts,a),n=Number.isNaN(r.year)?new pi(`invalid input`):null,r=n?null:r,i=n?null:a}}this._zone=t,this.loc=e.loc||yr.create(),this.invalid=n,this.weekData=null,this.localWeekData=null,this.c=r,this.o=i,this.isLuxonDateTime=!0}static now(){return new e({})}static local(){let[e,t]=ud(arguments),[n,r,i,a,o,s,c]=t;return cd({year:n,month:r,day:i,hour:a,minute:o,second:s,millisecond:c},e)}static utc(){let[e,t]=ud(arguments),[n,r,i,a,o,s,c]=t;return e.zone=xr.utcInstance,cd({year:n,month:r,day:i,hour:a,minute:o,second:s,millisecond:c},e)}static fromJSDate(t,n={}){let r=aa(t)?t.valueOf():NaN;if(Number.isNaN(r))return e.invalid(`invalid input`);let i=Cr(n.zone,fi.defaultZone);return i.isValid?new e({ts:r,zone:i,loc:yr.fromObject(n)}):e.invalid(mu(i))}static fromMillis(t,n={}){if(!ra(t))throw new ft(`fromMillis requires a numerical input, but received a ${typeof t} with value ${t}`);return t<-864e13||t>pu?e.invalid(`Timestamp out of range`):new e({ts:t,zone:Cr(n.zone,fi.defaultZone),loc:yr.fromObject(n)})}static fromSeconds(t,n={}){if(ra(t))return new e({ts:t*1e3,zone:Cr(n.zone,fi.defaultZone),loc:yr.fromObject(n)});throw new ft(`fromSeconds requires a numerical input`)}static fromObject(t,n={}){t||={};let r=Cr(n.zone,fi.defaultZone);if(!r.isValid)return e.invalid(mu(r));let i=yr.fromObject(n),a=to(t,od),{minDaysInFirstWeek:o,startOfWeek:s}=Ti(a,i),c=fi.now(),l=D(n.specificOffset)?r.offset(c):n.specificOffset,u=!D(a.ordinal),d=!D(a.year),f=!D(a.month)||!D(a.day),p=d||f,m=a.weekYear||a.weekNumber;if((p||u)&&m)throw new ut(`Can't mix weekYear/weekNumber units with year/month/day or ordinals`);if(f&&u)throw new ut(`Can't mix ordinal dates with month/day`);let h=m||a.weekday&&!p,g,_,ee=yu(c,l);h?(g=rd,_=ed,ee=xi(ee,o,s)):u?(g=id,_=td,ee=Ci(ee)):(g=nd,_=Eu);let te=!1;for(let e of g)D(a[e])?a[e]=te?_[e]:ee[e]:te=!0;let ne=(h?Ei(a,o,s):u?ea(a):ta(a))||na(a);if(ne)return e.invalid(ne);let[re,ie]=bu(h?Si(a,o,s):u?wi(a):a,l,r),ae=new e({ts:re,zone:r,o:ie,loc:i});return a.weekday&&p&&t.weekday!==ae.weekday?e.invalid(`mismatched weekday`,`you can't specify both a weekday of ${a.weekday} and a date of ${ae.toISO()}`):ae.isValid?ae:e.invalid(ae.invalid)}static fromISO(e,t={}){let[n,r]=mc(e);return Su(n,r,t,`ISO 8601`,e)}static fromRFC2822(e,t={}){let[n,r]=hc(e);return Su(n,r,t,`RFC 2822`,e)}static fromHTTP(e,t={}){let[n,r]=gc(e);return Su(n,r,t,`HTTP`,t)}static fromFormat(t,n,r={}){if(D(t)||D(n))throw new ft(`fromFormat requires an input string and a format`);let{locale:i=null,numberingSystem:a=null}=r,[o,s,c,l]=uu(yr.fromOpts({locale:i,numberingSystem:a,defaultToEN:!0}),t,n);return l?e.invalid(l):Su(o,s,r,`format ${n}`,t,c)}static fromString(t,n,r={}){return e.fromFormat(t,n,r)}static fromSQL(e,t={}){let[n,r]=Cc(e);return Su(n,r,t,`SQL`,e)}static invalid(t,n=null){if(!t)throw new ft(`need to specify a reason the DateTime is invalid`);let r=t instanceof pi?t:new pi(t,n);if(fi.throwOnInvalid)throw new st(r);return new e({invalid:r})}static isDateTime(e){return e&&e.isLuxonDateTime||!1}static parseFormatForOpts(e,t={}){let n=du(e,yr.fromObject(t));return n?n.map(e=>e?e.val:null).join(``):null}static expandFormat(e,t={}){return su(To.parseFormat(e),yr.fromObject(t)).map(e=>e.val).join(``)}static resetCache(){dd=void 0,fd.clear()}get(e){return this[e]}get isValid(){return this.invalid===null}get invalidReason(){return this.invalid?this.invalid.reason:null}get invalidExplanation(){return this.invalid?this.invalid.explanation:null}get locale(){return this.isValid?this.loc.locale:null}get numberingSystem(){return this.isValid?this.loc.numberingSystem:null}get outputCalendar(){return this.isValid?this.loc.outputCalendar:null}get zone(){return this._zone}get zoneName(){return this.isValid?this.zone.name:null}get year(){return this.isValid?this.c.year:NaN}get quarter(){return this.isValid?Math.ceil(this.c.month/3):NaN}get month(){return this.isValid?this.c.month:NaN}get day(){return this.isValid?this.c.day:NaN}get hour(){return this.isValid?this.c.hour:NaN}get minute(){return this.isValid?this.c.minute:NaN}get second(){return this.isValid?this.c.second:NaN}get millisecond(){return this.isValid?this.c.millisecond:NaN}get weekYear(){return this.isValid?hu(this).weekYear:NaN}get weekNumber(){return this.isValid?hu(this).weekNumber:NaN}get weekday(){return this.isValid?hu(this).weekday:NaN}get isWeekend(){return this.isValid&&this.loc.getWeekendDays().includes(this.weekday)}get localWeekday(){return this.isValid?gu(this).weekday:NaN}get localWeekNumber(){return this.isValid?gu(this).weekNumber:NaN}get localWeekYear(){return this.isValid?gu(this).weekYear:NaN}get ordinal(){return this.isValid?Ci(this.c).ordinal:NaN}get monthShort(){return this.isValid?pl.months(`short`,{locObj:this.loc})[this.month-1]:null}get monthLong(){return this.isValid?pl.months(`long`,{locObj:this.loc})[this.month-1]:null}get weekdayShort(){return this.isValid?pl.weekdays(`short`,{locObj:this.loc})[this.weekday-1]:null}get weekdayLong(){return this.isValid?pl.weekdays(`long`,{locObj:this.loc})[this.weekday-1]:null}get offset(){return this.isValid?+this.o:NaN}get offsetNameShort(){return this.isValid?this.zone.offsetName(this.ts,{format:`short`,locale:this.locale}):null}get offsetNameLong(){return this.isValid?this.zone.offsetName(this.ts,{format:`long`,locale:this.locale}):null}get isOffsetFixed(){return this.isValid?this.zone.isUniversal:null}get isInDST(){return this.isOffsetFixed?!1:this.offset>this.set({month:1,day:1}).offset||this.offset>this.set({month:5}).offset}getPossibleOffsets(){if(!this.isValid||this.isOffsetFixed)return[this];let e=864e5,t=6e4,n=xa(this.c),r=this.zone.offset(n-e),i=this.zone.offset(n+e),a=this.zone.offset(n-r*t),o=this.zone.offset(n-i*t);if(a===o)return[this];let s=n-a*t,c=n-o*t,l=yu(s,a),u=yu(c,o);return l.hour===u.hour&&l.minute===u.minute&&l.second===u.second&&l.millisecond===u.millisecond?[_u(this,{ts:s}),_u(this,{ts:c})]:[this]}get isInLeapYear(){return va(this.year)}get daysInMonth(){return ba(this.year,this.month)}get daysInYear(){return this.isValid?ya(this.year):NaN}get weeksInWeekYear(){return this.isValid?Ca(this.weekYear):NaN}get weeksInLocalWeekYear(){return this.isValid?Ca(this.localWeekYear,this.loc.getMinDaysInFirstWeek(),this.loc.getStartOfWeek()):NaN}resolvedLocaleOptions(e={}){let{locale:t,numberingSystem:n,calendar:r}=To.create(this.loc.clone(e),e).resolvedOptions(this);return{locale:t,numberingSystem:n,outputCalendar:r}}toUTC(e=0,t={}){return this.setZone(xr.instance(e),t)}toLocal(){return this.setZone(fi.defaultZone)}setZone(t,{keepLocalTime:n=!1,keepCalendarTime:r=!1}={}){if((t=Cr(t,fi.defaultZone)).equals(this.zone))return this;if(t.isValid){let e=this.ts;if(n||r){let n=t.offset(this.ts),r=this.toObject();[e]=bu(r,n,t)}return _u(this,{ts:e,zone:t})}return e.invalid(mu(t))}reconfigure({locale:e,numberingSystem:t,outputCalendar:n}={}){let r=this.loc.clone({locale:e,numberingSystem:t,outputCalendar:n});return _u(this,{loc:r})}setLocale(e){return this.reconfigure({locale:e})}set(e){if(!this.isValid)return this;let t=to(e,od),{minDaysInFirstWeek:n,startOfWeek:r}=Ti(t,this.loc),i=!D(t.weekYear)||!D(t.weekNumber)||!D(t.weekday),a=!D(t.ordinal),o=!D(t.year),s=!D(t.month)||!D(t.day),c=o||s,l=t.weekYear||t.weekNumber,u;if((c||a)&&l)throw new ut(`Can't mix weekYear/weekNumber units with year/month/day or ordinals`);if(s&&a)throw new ut(`Can't mix ordinal dates with month/day`);i?u=Si({...xi(this.c,n,r),...t},n,r):D(t.ordinal)?(u={...this.toObject(),...t},D(t.day)&&(u.day=Math.min(ba(u.year,u.month),u.day))):u=wi({...Ci(this.c),...t});let[d,f]=bu(u,this.o,this.zone);return _u(this,{ts:d,o:f})}plus(e){if(!this.isValid)return this;let t=ll.fromDurationLike(e);return _u(this,xu(this,t))}minus(e){if(!this.isValid)return this;let t=ll.fromDurationLike(e).negate();return _u(this,xu(this,t))}startOf(e,{useLocaleWeeks:t=!1}={}){if(!this.isValid)return this;let n={},r=ll.normalizeUnit(e);switch(r){case`years`:n.month=1;case`quarters`:case`months`:n.day=1;case`weeks`:case`days`:n.hour=0;case`hours`:n.minute=0;case`minutes`:n.second=0;case`seconds`:n.millisecond=0}if(r===`weeks`){if(t){let e=this.loc.getStartOfWeek(),{weekday:t}=this;t<e&&(n.weekNumber=this.weekNumber-1),n.weekday=e}else n.weekday=1}return r===`quarters`&&(n.month=(Math.ceil(this.month/3)-1)*3+1),this.set(n)}endOf(e,t){return this.isValid?this.plus({[e]:1}).startOf(e,t).minus(1):this}toFormat(e,t={}){return this.isValid?To.create(this.loc.redefaultToEN(t)).formatDateTimeFromString(this,e):fu}toLocaleString(e=gt,t={}){return this.isValid?To.create(this.loc.clone(t),e).formatDateTime(this):fu}toLocaleParts(e={}){return this.isValid?To.create(this.loc.clone(e),e).formatDateTimeParts(this):[]}toISO({format:e=`extended`,suppressSeconds:t=!1,suppressMilliseconds:n=!1,includeOffset:r=!0,extendedZone:i=!1,precision:a=`milliseconds`}={}){if(!this.isValid)return null;a=ad(a);let o=e===`extended`,s=wu(this,o,a);return nd.indexOf(a)>=3&&(s+=`T`),s+=Tu(this,o,t,n,r,i,a)}toISODate({format:e=`extended`,precision:t=`day`}={}){return this.isValid?wu(this,e===`extended`,ad(t)):null}toISOWeekDate(){return Cu(this,`kkkk-'W'WW-c`)}toISOTime({suppressMilliseconds:e=!1,suppressSeconds:t=!1,includeOffset:n=!0,includePrefix:r=!1,extendedZone:i=!1,format:a=`extended`,precision:o=`milliseconds`}={}){return this.isValid?(o=ad(o),(r&&nd.indexOf(o)>=3?`T`:``)+Tu(this,a===`extended`,t,e,n,i,o)):null}toRFC2822(){return Cu(this,`EEE, dd LLL yyyy HH:mm:ss ZZZ`,!1)}toHTTP(){return Cu(this.toUTC(),`EEE, dd LLL yyyy HH:mm:ss 'GMT'`)}toSQLDate(){return this.isValid?wu(this,!0):null}toSQLTime({includeOffset:e=!0,includeZone:t=!1,includeOffsetSpace:n=!0}={}){let r=`HH:mm:ss.SSS`;return(t||e)&&(n&&(r+=` `),t?r+=`z`:e&&(r+=`ZZ`)),Cu(this,r,!0)}toSQL(e={}){return this.isValid?`${this.toSQLDate()} ${this.toSQLTime(e)}`:null}toString(){return this.isValid?this.toISO():fu}[Symbol.for(`nodejs.util.inspect.custom`)](){return this.isValid?`DateTime { ts: ${this.toISO()}, zone: ${this.zone.name}, locale: ${this.locale} }`:`DateTime { Invalid, reason: ${this.invalidReason} }`}valueOf(){return this.toMillis()}toMillis(){return this.isValid?this.ts:NaN}toSeconds(){return this.isValid?this.ts/1e3:NaN}toUnixInteger(){return this.isValid?Math.floor(this.ts/1e3):NaN}toJSON(){return this.toISO()}toBSON(){return this.toJSDate()}toObject(e={}){if(!this.isValid)return{};let t={...this.c};return e.includeConfig&&(t.outputCalendar=this.outputCalendar,t.numberingSystem=this.loc.numberingSystem,t.locale=this.loc.locale),t}toJSDate(){return new Date(this.isValid?this.ts:NaN)}diff(e,t=`milliseconds`,n={}){if(!this.isValid||!e.isValid)return ll.invalid(`created by diffing an invalid DateTime`);let r={locale:this.locale,numberingSystem:this.numberingSystem,...n},i=ca(t).map(ll.normalizeUnit),a=e.valueOf()>this.valueOf(),o=gl(a?this:e,a?e:this,i,r);return a?o.negate():o}diffNow(t=`milliseconds`,n={}){return this.diff(e.now(),t,n)}until(e){return this.isValid?fl.fromDateTimes(this,e):this}hasSame(e,t,n){if(!this.isValid)return!1;let r=e.valueOf(),i=this.setZone(e.zone,{keepLocalTime:!0});return i.startOf(t,n)<=r&&r<=i.endOf(t,n)}equals(e){return this.isValid&&e.isValid&&this.valueOf()===e.valueOf()&&this.zone.equals(e.zone)&&this.loc.equals(e.loc)}toRelative(t={}){if(!this.isValid)return null;let n=t.base||e.fromObject({},{zone:this.zone}),r=t.padding?this<n?-t.padding:t.padding:0,i=[`years`,`months`,`days`,`hours`,`minutes`,`seconds`],a=t.unit;return Array.isArray(t.unit)&&(i=t.unit,a=void 0),ld(n,this.plus(r),{...t,numeric:`always`,units:i,unit:a})}toRelativeCalendar(t={}){return this.isValid?ld(t.base||e.fromObject({},{zone:this.zone}),this,{...t,numeric:`auto`,units:[`years`,`months`,`days`],calendary:!0}):null}static min(...t){if(!t.every(e.isDateTime))throw new ft(`min requires all arguments be DateTimes`);return la(t,e=>e.valueOf(),Math.min)}static max(...t){if(!t.every(e.isDateTime))throw new ft(`max requires all arguments be DateTimes`);return la(t,e=>e.valueOf(),Math.max)}static fromFormatExplain(e,t,n={}){let{locale:r=null,numberingSystem:i=null}=n;return lu(yr.fromOpts({locale:r,numberingSystem:i,defaultToEN:!0}),e,t)}static fromStringExplain(t,n,r={}){return e.fromFormatExplain(t,n,r)}static buildFormatParser(e,t={}){let{locale:n=null,numberingSystem:r=null}=t;return new cu(yr.fromOpts({locale:n,numberingSystem:r,defaultToEN:!0}),e)}static fromFormatParser(t,n,r={}){if(D(t)||D(n))throw new ft(`fromFormatParser requires an input string and a format parser`);let{locale:i=null,numberingSystem:a=null}=r,o=yr.fromOpts({locale:i,numberingSystem:a,defaultToEN:!0});if(!o.equals(n.locale))throw new ft(`fromFormatParser called with a locale of ${o}, but the format parser was created for ${n.locale}`);let{result:s,zone:c,specificOffset:l,invalidReason:u}=n.explainFromTokens(t);return u?e.invalid(u):Su(s,c,r,`format ${n.format}`,t,l)}static get DATE_SHORT(){return gt}static get DATE_MED(){return _t}static get DATE_MED_WITH_WEEKDAY(){return vt}static get DATE_FULL(){return yt}static get DATE_HUGE(){return bt}static get TIME_SIMPLE(){return xt}static get TIME_WITH_SECONDS(){return St}static get TIME_WITH_SHORT_OFFSET(){return Ct}static get TIME_WITH_LONG_OFFSET(){return wt}static get TIME_24_SIMPLE(){return Tt}static get TIME_24_WITH_SECONDS(){return Et}static get TIME_24_WITH_SHORT_OFFSET(){return en}static get TIME_24_WITH_LONG_OFFSET(){return tn}static get DATETIME_SHORT(){return nn}static get DATETIME_SHORT_WITH_SECONDS(){return rn}static get DATETIME_MED(){return an}static get DATETIME_MED_WITH_SECONDS(){return on}static get DATETIME_MED_WITH_WEEKDAY(){return sn}static get DATETIME_FULL(){return cn}static get DATETIME_FULL_WITH_SECONDS(){return ln}static get DATETIME_HUGE(){return un}static get DATETIME_HUGE_WITH_SECONDS(){return dn}};function md(e){if(pd.isDateTime(e))return e;if(e&&e.valueOf&&ra(e.valueOf()))return pd.fromJSDate(e);if(e&&typeof e==`object`)return pd.fromObject(e);throw new ft(`Unknown datetime argument: ${e}, of type ${typeof e}`)}new Intl.DateTimeFormat().resolvedOptions().locale;var hd;{let e=hd||={};e.Year=`year`,e.Month=`month`,e.Week=`week`,e.Day=`day`,e.Hour=`hour`,e.Minute=`minute`,e.Second=`second`,e.Millisecond=`millisecond`}hd.Year,hd.Hour,hd.Minute,hd.Second,hd.Millisecond,hd.Month,hd.Week,hd.Day,hd.Millisecond,hd.Second,hd.Minute,hd.Hour,hd.Day,hd.Week,hd.Month,hd.Year;var gd;{let e=gd||={};e.Years=`years`,e.Months=`months`,e.Weeks=`weeks`,e.Days=`days`,e.Hours=`hours`,e.Minutes=`minutes`,e.Seconds=`seconds`,e.Milliseconds=`milliseconds`}var _d=[gd.Milliseconds,gd.Seconds,gd.Minutes,gd.Hours,gd.Days,gd.Weeks,gd.Months,gd.Years];gd.Milliseconds,gd.Seconds,gd.Minutes,gd.Hours,gd.Days,gd.Weeks,gd.Months,gd.Years,gd.Years,hd.Year,gd.Months,hd.Month,gd.Weeks,hd.Week,gd.Days,hd.Day,gd.Hours,hd.Hour,gd.Minutes,hd.Minute,gd.Seconds,hd.Second,gd.Milliseconds,hd.Millisecond,hd.Year,gd.Years,hd.Month,gd.Months,hd.Week,gd.Weeks,hd.Day,gd.Days,hd.Hour,gd.Hours,hd.Minute,gd.Minutes,hd.Second,gd.Seconds,hd.Millisecond,gd.Milliseconds;function vd(e,{decimalCount:t}){if(t==null)return e;let n=10**t,r=e*n;return Number((Math.round(r)/n).toFixed(t))}function yd(e){return e===0?0:Math.sign(e)}function bd(e,t,n={}){let r={},i={decimalCount:n.decimalCount==null?void 0:Math.round(Math.abs(n.decimalCount))},a=Object.values(e).includes(1/0),o=Object.values(e).includes(-1/0),s=function(e){return _d.filter(t=>e[t])}(t).reverse();if(a||o)return s.forEach(e=>{r[e]=a?1/0:-1/0}),r;let c=ll.fromObject(e).as(gd.Milliseconds),l=yd(c);return s.forEach((e,t)=>{let n=t===s.length-1;if(e===gd.Milliseconds)r.milliseconds=vd(c,i);else{let t=ll.fromObject({milliseconds:c}).as(e),a=Math.sign(t),o=Math.abs(t),s=n?vd(o,i):Math.floor(i.decimalCount==null?o:function(e){return vd(Math.max(e-.4,0),{decimalCount:0})}(o)),u=s===0?0:s*a;r[e]=u,c-=ll.fromObject({[e]:u}).as(gd.Milliseconds),l!==yd(c)&&(c=0)}}),r}var xd;{let e=xd||={};e.Sunday=`sunday`,e.Monday=`monday`,e.Tuesday=`tuesday`,e.Wednesday=`wednesday`,e.Thursday=`thursday`,e.Friday=`friday`,e.Saturday=`saturday`}xd.Sunday,xd.Monday,xd.Tuesday,xd.Wednesday,xd.Thursday,xd.Friday,xd.Saturday,xd.Sunday,xd.Monday,xd.Tuesday,xd.Wednesday,xd.Thursday,xd.Friday,xd.Saturday;var Sd;{let e=Sd||={};e.January=`january`,e.February=`february`,e.March=`march`,e.April=`april`,e.May=`may`,e.June=`june`,e.July=`july`,e.August=`august`,e.September=`september`,e.October=`october`,e.November=`november`,e.December=`december`}Sd.January,Sd.February,Sd.March,Sd.April,Sd.May,Sd.June,Sd.July,Sd.August,Sd.September,Sd.October,Sd.November,Sd.December;var Cd={milliseconds:2**31-1};function wd(e,t){let{milliseconds:n}=bd(t,{milliseconds:!0});if(n<0||n>Cd.milliseconds)throw RangeError(`Timeout must be between 0 and ${Cd.milliseconds} milliseconds but got ${n} milliseconds.`);return setTimeout(e,n)}var O={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableContent:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511},k;{let e=k||={};e.Information=`information`,e.Success=`success`,e.Redirect=`redirect`,e.ClientError=`clientError`,e.ServerError=`serverError`}k.ClientError,k.ServerError,O.Continue,k.Information,O.SwitchingProtocols,k.Information,O.Processing,k.Information,O.EarlyHints,k.Information,O.Ok,k.Success,O.Created,k.Success,O.Accepted,k.Success,O.NonAuthoritativeInformation,k.Success,O.NoContent,k.Success,O.ResetContent,k.Success,O.PartialContent,k.Success,O.MultiStatus,k.Success,O.AlreadyReported,k.Success,O.ImUsed,k.Success,O.MultipleChoices,k.Redirect,O.MovedPermanently,k.Redirect,O.Found,k.Redirect,O.SeeOther,k.Redirect,O.NotModified,k.Redirect,O.UseProxy,k.Redirect,O.Unused,k.Redirect,O.TemporaryRedirect,k.Redirect,O.PermanentRedirect,k.Redirect,O.BadRequest,k.ClientError,O.Unauthorized,k.ClientError,O.PaymentRequired,k.ClientError,O.Forbidden,k.ClientError,O.NotFound,k.ClientError,O.MethodNotAllowed,k.ClientError,O.NotAcceptable,k.ClientError,O.ProxyAuthenticationRequired,k.ClientError,O.RequestTimeout,k.ClientError,O.Conflict,k.ClientError,O.Gone,k.ClientError,O.LengthRequired,k.ClientError,O.PreconditionFailed,k.ClientError,O.PayloadTooLarge,k.ClientError,O.UriTooLong,k.ClientError,O.UnsupportedMediaType,k.ClientError,O.RangeNotSatisfiable,k.ClientError,O.ExpectationFailed,k.ClientError,O.ImATeapot,k.ClientError,O.MisdirectedRequest,k.ClientError,O.UnprocessableContent,k.ClientError,O.Locked,k.ClientError,O.FailedDependency,k.ClientError,O.TooEarly,k.ClientError,O.UpgradeRequired,k.ClientError,O.PreconditionRequired,k.ClientError,O.TooManyRequests,k.ClientError,O.RequestHeaderFieldsTooLarge,k.ClientError,O.UnavailableForLegalReasons,k.ClientError,O.InternalServerError,k.ServerError,O.NotImplemented,k.ServerError,O.BadGateway,k.ServerError,O.ServiceUnavailable,k.ServerError,O.GatewayTimeout,k.ServerError,O.HttpVersionNotSupported,k.ServerError,O.VariantAlsoNegotiates,k.ServerError,O.InsufficientStorage,k.ServerError,O.LoopDetected,k.ServerError,O.NotExtended,k.ServerError,O.NetworkAuthenticationRequired,k.ServerError;var Td={[k.Information]:[O.Continue,O.SwitchingProtocols,O.Processing,O.EarlyHints],[k.Success]:[O.Ok,O.Created,O.Accepted,O.NonAuthoritativeInformation,O.NoContent,O.ResetContent,O.PartialContent,O.MultiStatus,O.AlreadyReported,O.ImUsed],[k.Redirect]:[O.MultipleChoices,O.MovedPermanently,O.Found,O.SeeOther,O.NotModified,O.UseProxy,O.Unused,O.TemporaryRedirect,O.PermanentRedirect],[k.ClientError]:[O.BadRequest,O.Unauthorized,O.PaymentRequired,O.Forbidden,O.NotFound,O.MethodNotAllowed,O.NotAcceptable,O.ProxyAuthenticationRequired,O.RequestTimeout,O.Conflict,O.Gone,O.LengthRequired,O.PreconditionFailed,O.PayloadTooLarge,O.UriTooLong,O.UnsupportedMediaType,O.RangeNotSatisfiable,O.ExpectationFailed,O.ImATeapot,O.MisdirectedRequest,O.UnprocessableContent,O.Locked,O.FailedDependency,O.TooEarly,O.UpgradeRequired,O.PreconditionRequired,O.TooManyRequests,O.RequestHeaderFieldsTooLarge,O.UnavailableForLegalReasons],[k.ServerError]:[O.InternalServerError,O.NotImplemented,O.BadGateway,O.ServiceUnavailable,O.GatewayTimeout,O.HttpVersionNotSupported,O.VariantAlsoNegotiates,O.InsufficientStorage,O.LoopDetected,O.NotExtended,O.NetworkAuthenticationRequired]};function Ed({min:e,max:t}){return e>t?{min:t,max:e}:{min:e,max:t}}function ef(e){return e===null||typeof e!=`object`&&typeof e!=`function`}var tf=class{promise;resolve;reject;isSettled=!1;constructor(){this.promise=new Promise((e,t)=>{this.resolve=t=>(this.isSettled=!0,e(t)),this.reject=e=>{this.isSettled=!0,t(w(e))}})}};async function nf(e){let t=new tf;return wd(()=>{t.resolve()},{milliseconds:Math.max(0,bd(e,{milliseconds:!0}).milliseconds)}),t.promise}function rf(...e){let t=e.join(``),n=l(Array.from(t));return Array.from(n).join(``)}function af(e){return e.replaceAll(/[\^$\\.*+?()[\]{}|]/g,String.raw`\$&`)}function of(e,t){return sf(e,rf([typeof e==`string`?``:e.flags,t].join(``).toLowerCase()))}function sf(e,t){let n=rf(t);return typeof e==`string`?new RegExp(af(e),n):new RegExp(e.source,n)}function cf(e,{caseSensitive:t}){let n=typeof e==`string`?``:e.flags.toLowerCase();return sf(e,t?n.replaceAll(`i`,``):rf(n+`i`))}function lf(e,t=1){return e.split(`
`).map(e=>[`    `.repeat(Math.round(t)),e].join(``)).join(`
`)}function uf(e,t){return t?typeof t==`string`?!!new RegExp(af(t),`i`).exec(e):!!of(t,`i`).exec(e):!1}var A=class extends Error{name=`AssertionError`;constructor(e,t){super(at(t,e)||`Assertion failed.`)}},df={interval:{milliseconds:100},timeout:{seconds:10}},ff=Symbol(`not set`);async function pf(e,t,n){let{callback:r,extraAssertionArgs:i,failureMessage:a,options:o}=mf(t),s=bd(o.timeout,{milliseconds:!0}).milliseconds,c=bd(o.interval,{milliseconds:!0}),l=ff,u;async function d(){try{l=n?r():await r(),e(l,...i)}catch(e){l=ff,u=w(e)}}let f=Date.now();for(;l===ff;)if(await d(),await nf(c),Date.now()-f>=s){let e=`${a?`${a}: `:``}Timeout of '${s}' milliseconds exceeded waiting for callback value to match expectations`;throw T(u,e)}return l}function j(e,t=!1){return((...n)=>pf(e,n,t))}function mf(e){let t={extraAssertionArgs:[],options:void 0,failureMessage:void 0};if(e.toReversed().forEach(e=>{if(t.callback)t.extraAssertionArgs.push(e);else if(typeof e==`function`)t.callback=e;else if(typeof e==`string`)t.failureMessage=e;else if(typeof e==`object`)t.options=e;else if(e!==void 0)throw TypeError(`Unexpected waitUntil arg: ${JSON.stringify(e)}`)}),!t.callback)throw TypeError(`Missing waitUntil callback.`);return{callback:t.callback,options:hf(t.options),extraAssertionArgs:t.extraAssertionArgs.toReversed(),failureMessage:t.failureMessage}}function hf(e){return{interval:e?.interval||df.interval,timeout:e?.timeout||df.timeout}}var gf={isFalse(e,t){if(e!==!1)throw new A(`'${y(e)}' is not false.`,t)},isFalsy(e,t){if(e)throw new A(`'${y(e)}' is not falsy.`,t)},isTrue(e,t){if(e!==!0)throw new A(`'${y(e)}' is not true.`,t)},isTruthy(e,t){if(!e)throw new A(`'${y(e)}' is not truthy.`,t)}},_f={assert:gf,check:{isFalse(e){return e===!1},isFalsy(e){return!e},isTrue(e){return e===!0},isTruthy(e){return!!e}},assertWrap:{isFalse(e,t){if(e===!1)return e;throw new A(`'${y(e)}' is not false.`,t)},isFalsy(e,t){if(e)throw new A(`'${y(e)}' is not falsy.`,t);return e},isTrue(e,t){if(e===!0)return e;throw new A(`'${y(e)}' is not true.`,t)},isTruthy(e,t){if(e)return e;throw new A(`'${y(e)}' is not truthy.`,t)}},checkWrap:{isFalse(e){if(e===!1)return e},isFalsy(e){if(!e)return e},isTrue(e){if(e===!0)return e},isTruthy(e){if(e)return e}},waitUntil:{isFalse:j(gf.isFalse),isFalsy:j(gf.isFalsy),isTrue:j(gf.isTrue),isTruthy:j(gf.isTruthy)}},vf={endsWith:function(e,t,n){if(typeof e==`string`){if(!e.endsWith(t))throw new A(`${y(e)} does not end with ${y(t)}}`,n)}else if(e[e.length-1]!==t)throw new A(`${y(e)} does not end with ${y(t)}}`,n)},endsWithout:function(e,t,n){if(typeof e==`string`){if(e.endsWith(t))throw new A(`${y(e)} ends with ${y(t)}}`,n)}else if(e[e.length-1]===t)throw new A(`${y(e)} ends with ${y(t)}}`,n)},startsWith:function(e,t,n){if(typeof e==`string`){if(!e.startsWith(t))throw new A(`${y(e)} does not start with ${y(t)}}`,n)}else if(e[0]!==t)throw new A(`${y(e)} does not start with ${y(t)}}`,n)},startsWithout:function(e,t,n){if(typeof e==`string`){if(e.startsWith(t))throw new A(`${y(e)} starts with ${y(t)}}`,n)}else if(e[0]===t)throw new A(`${y(e)} starts with ${y(t)}}`,n)}},yf={assert:vf,check:{endsWith:((e,t)=>typeof e==`string`?e.endsWith(t):e[e.length-1]===t),endsWithout:((e,t)=>typeof e==`string`?!e.endsWith(t):e[e.length-1]!==t),startsWith:((e,t)=>typeof e==`string`?e.startsWith(t):e[0]===t),startsWithout:((e,t)=>typeof e==`string`?!e.startsWith(t):e[0]!==t)},assertWrap:{endsWith:((e,t,n)=>{if(typeof e==`string`){if(!e.endsWith(t))throw new A(`${y(e)} does not end with ${y(t)}}`,n)}else if(e[e.length-1]!==t)throw new A(`${y(e)} does not end with ${y(t)}}`,n);return e}),endsWithout:((e,t,n)=>{if(typeof e==`string`){if(e.endsWith(t))throw new A(`${y(e)} ends with ${y(t)}}`,n)}else if(e[e.length-1]===t)throw new A(`${y(e)} ends with ${y(t)}}`,n);return e}),startsWith:((e,t,n)=>{if(typeof e==`string`){if(!e.startsWith(t))throw new A(`${y(e)} does not start with ${y(t)}}`,n)}else if(e[0]!==t)throw new A(`${y(e)} does not start with ${y(t)}}`,n);return e}),startsWithout:((e,t,n)=>{if(typeof e==`string`){if(e.startsWith(t))throw new A(`${y(e)} starts with ${y(t)}}`,n)}else if(e[0]===t)throw new A(`${y(e)} starts with ${y(t)}}`,n);return e})},checkWrap:{endsWith:((e,t)=>{if(typeof e==`string`)return e.endsWith(t)?e:void 0;if(e[e.length-1]===t)return e}),endsWithout:((e,t)=>{if(typeof e==`string`)return e.endsWith(t)?void 0:e;if(e[e.length-1]!==t)return e}),startsWith:((e,t)=>{if(typeof e==`string`)return e.startsWith(t)?e:void 0;if(e[0]===t)return e}),startsWithout:((e,t)=>{if(typeof e==`string`)return e.startsWith(t)?void 0:e;if(e[0]!==t)return e})},waitUntil:{endsWith:j(vf.endsWith),endsWithout:j(vf.endsWithout),startsWith:j(vf.startsWith),startsWithout:j(vf.startsWithout)}};function bf(e,t){return S(t).includes(e)}var xf={isEnumValue(e,t,n){(function(e,t,n){let r=S(t);if(!r.includes(e))throw new A(`${String(e)} is not an enum value in '${r.join(`,`)}'.`,n)})(e,t,n)},isNotEnumValue(e,t,n){let r=S(t);if(r.includes(e))throw new A(`${String(e)} is an enum value in '${r.join(`,`)}'.`,n)}},Sf={assert:xf,check:{isEnumValue:bf,isNotEnumValue(e,t){return!S(t).includes(e)}},assertWrap:{isEnumValue(e,t,n){let r=S(t);if(!r.includes(e))throw new A(`${String(e)} is not an enum value in '${r.join(`,`)}'.`,n);return e},isNotEnumValue(e,t,n){let r=S(t);if(r.includes(e))throw new A(`${String(e)} is not an enum value in '${r.join(`,`)}'.`,n);return e}},checkWrap:{isEnumValue(e,t){if(S(t).includes(e))return e},isNotEnumValue(e,t){if(!S(t).includes(e))return e}},waitUntil:{isEnumValue:j(xf.isEnumValue),isNotEnumValue:j(xf.isNotEnumValue)}},Cf={entriesEqual(e,t,n){if(!e||typeof e!=`object`)throw new A(`${y(e)} is not an object.`,n);if(!t||typeof t!=`object`)throw new A(`${y(t)} is not an object.`,n);Array.from(new Set([...Reflect.ownKeys(e),...Reflect.ownKeys(t)])).forEach(r=>{if(e[r]!==t[r])throw new A(`Entries are not equal at key '${String(r)}'.`,n)})},notEntriesEqual(e,t,n){if(e&&typeof e==`object`&&t&&typeof t==`object`&&!Array.from(new Set([...Reflect.ownKeys(e),...Reflect.ownKeys(t)])).some(n=>e[n]!==t[n]))throw new A(`Entries are equal.`,n)}},wf={assert:Cf,check:{entriesEqual(e,t){return!e||typeof e!=`object`||!t||typeof t!=`object`?!1:Array.from(new Set([...Reflect.ownKeys(e),...Reflect.ownKeys(t)])).every(n=>e[n]===t[n])},notEntriesEqual(e,t){return!e||typeof e!=`object`||!t||typeof t!=`object`||Array.from(new Set([...Reflect.ownKeys(e),...Reflect.ownKeys(t)])).some(n=>e[n]!==t[n])}},assertWrap:{entriesEqual(e,t,n){if(!e||typeof e!=`object`)throw new A(`${y(e)} is not an object.`,n);if(!t||typeof t!=`object`)throw new A(`${y(t)} is not an object.`,n);return Array.from(new Set([...Reflect.ownKeys(e),...Reflect.ownKeys(t)])).forEach(r=>{if(e[r]!==t[r])throw new A(`Entries are not equal at key '${String(r)}'.`,n)}),e},notEntriesEqual(e,t,n){if(!e||typeof e!=`object`||!t||typeof t!=`object`||Array.from(new Set([...Reflect.ownKeys(e),...Reflect.ownKeys(t)])).some(n=>e[n]!==t[n]))return e;throw new A(`Entries are equal.`,n)}},checkWrap:{entriesEqual(e,t){if(e&&typeof e==`object`&&t&&typeof t==`object`&&Array.from(new Set([...Reflect.ownKeys(e),...Reflect.ownKeys(t)])).every(n=>e[n]===t[n]))return e},notEntriesEqual(e,t){if(!e||typeof e!=`object`||!t||typeof t!=`object`||Array.from(new Set([...Reflect.ownKeys(e),...Reflect.ownKeys(t)])).some(n=>e[n]!==t[n]))return e}},waitUntil:{entriesEqual:j(Cf.entriesEqual),notEntriesEqual:j(Cf.notEntriesEqual)}};function Tf(e,t){return JSON.stringify(e)===JSON.stringify(t)}function Ef(e,t){if(!(e===t||Tf(e,t))){if(e!=null&&t!=null&&typeof e==`object`&&typeof t==`object`){let n=Object.keys(e).sort(),r=Object.keys(t).sort();if(n.length!==r.length)throw Error(`Values are not JSON equal.`);if(!Tf(n,r))throw Error(`Values are JSON equal.`);Object.keys(e).forEach(n=>{try{Ef(e[n],t[n])}catch(e){throw T(e,`JSON objects are not equal at key '${n}'.`)}})}throw Error(`Values are not JSON equal.`)}}function ep(e,t){if(e===t||Tf(e,t))return!0;if(e!=null&&t!=null&&typeof e==`object`&&typeof t==`object`){let n=Object.keys(e).sort(),r=Object.keys(t).sort();return n.length!==r.length||!Tf(n,r)?!1:Object.keys(e).every(n=>ep(e[n],t[n]))}return!1}var tp={jsonEquals(e,t,n){try{Ef(e,t)}catch(e){throw new A(C(e),n)}},notJsonEquals(e,t,n){try{Ef(e,t)}catch{return}throw new A(`Values are JSON equal.`,n)}},np={assert:tp,check:{jsonEquals(e,t){return ep(e,t)},notJsonEquals(e,t){return!ep(e,t)}},assertWrap:{jsonEquals(e,t,n){try{return Ef(e,t),e}catch(e){throw new A(C(e),n)}},notJsonEquals(e,t,n){try{Ef(e,t)}catch{return e}throw new A(`Values are JSON equal.`,n)}},checkWrap:{jsonEquals(e,t){if(ep(e,t))return e},notJsonEquals(e,t){if(!ep(e,t))return e}},waitUntil:{jsonEquals:j(tp.jsonEquals),notJsonEquals:j(tp.notJsonEquals)}};function rp(e){if(e===void 0)return`undefined`;if(e===null)return`null`;let t=e[Symbol.toStringTag];return typeof t==`string`?t:Object.prototype.toString.call(e).slice(8,-1)}function ip(){this._key=`chai/deep-eql__`+Math.random()+Date.now()}ip.prototype={get:function(e){return e[this._key]},set:function(e,t){Object.isExtensible(e)&&Object.defineProperty(e,this._key,{value:t,configurable:!0})}};var ap=typeof WeakMap==`function`?WeakMap:ip;function op(e,t,n){if(!n||Cp(e)||Cp(t))return null;var r=n.get(e);if(r){var i=r.get(t);if(typeof i==`boolean`)return i}return null}function sp(e,t,n,r){if(!(!n||Cp(e)||Cp(t))){var i=n.get(e);i?i.set(t,r):((i=new ap).set(t,r),n.set(e,i))}}var cp=lp;function lp(e,t,n){if(n&&n.comparator)return dp(e,t,n);var r=up(e,t);return r===null?dp(e,t,n):r}function up(e,t){return e===t?e!==0||1/e==1/t:e!==e&&t!==t?!0:Cp(e)||Cp(t)?!1:null}function dp(e,t,n){n||={},n.memoize=n.memoize===!1?!1:n.memoize||new ap;var r=n&&n.comparator,i=op(e,t,n.memoize);if(i!==null)return i;var a=op(t,e,n.memoize);if(a!==null)return a;if(r){var o=r(e,t);if(o===!1||o===!0)return sp(e,t,n.memoize,o),o;var s=up(e,t);if(s!==null)return s}var c=rp(e);if(c!==rp(t))return sp(e,t,n.memoize,!1),!1;sp(e,t,n.memoize,!0);var l=fp(e,t,c,n);return sp(e,t,n.memoize,l),l}function fp(e,t,n,r){switch(n){case`String`:case`Number`:case`Boolean`:case`Date`:return lp(e.valueOf(),t.valueOf());case`Promise`:case`Symbol`:case`function`:case`WeakMap`:case`WeakSet`:return e===t;case`Error`:return xp(e,t,[`name`,`message`,`code`],r);case`Arguments`:case`Int8Array`:case`Uint8Array`:case`Uint8ClampedArray`:case`Int16Array`:case`Uint16Array`:case`Int32Array`:case`Uint32Array`:case`Float32Array`:case`Float64Array`:case`Array`:return hp(e,t,r);case`RegExp`:return pp(e,t);case`Generator`:return gp(e,t,r);case`DataView`:return hp(new Uint8Array(e.buffer),new Uint8Array(t.buffer),r);case`ArrayBuffer`:return hp(new Uint8Array(e),new Uint8Array(t),r);case`Set`:case`Map`:return mp(e,t,r);case`Temporal.PlainDate`:case`Temporal.PlainTime`:case`Temporal.PlainDateTime`:case`Temporal.Instant`:case`Temporal.ZonedDateTime`:case`Temporal.PlainYearMonth`:case`Temporal.PlainMonthDay`:return e.equals(t);case`Temporal.Duration`:return e.total(`nanoseconds`)===t.total(`nanoseconds`);case`Temporal.TimeZone`:case`Temporal.Calendar`:return e.toString()===t.toString();default:return Sp(e,t,r)}}function pp(e,t){return e.toString()===t.toString()}function mp(e,t,n){try{if(e.size!==t.size)return!1;if(e.size===0)return!0}catch{return!1}var r=[],i=[];return e.forEach(function(e,t){r.push([e,t])}),t.forEach(function(e,t){i.push([e,t])}),hp(r.sort(),i.sort(),n)}function hp(e,t,n){var r=e.length;if(r!==t.length)return!1;if(r===0)return!0;for(var i=-1;++i<r;)if(lp(e[i],t[i],n)===!1)return!1;return!0}function gp(e,t,n){return hp(vp(e),vp(t),n)}function _p(e){if(typeof Symbol<`u`&&typeof e==`object`&&Symbol.iterator!==void 0&&typeof e[Symbol.iterator]==`function`)try{return vp(e[Symbol.iterator]())}catch{return[]}return[]}function vp(e){for(var t=e.next(),n=[t.value];t.done===!1;)t=e.next(),n.push(t.value);return n}function yp(e){var t=[];for(var n in e)t.push(n);return t}function bp(e){for(var t=[],n=Object.getOwnPropertySymbols(e),r=0;r<n.length;r+=1){var i=n[r];Object.getOwnPropertyDescriptor(e,i).enumerable&&t.push(i)}return t}function xp(e,t,n,r){var i=n.length;if(i===0)return!0;for(var a=0;a<i;a+=1)if(lp(e[n[a]],t[n[a]],r)===!1)return!1;return!0}function Sp(e,t,n){var r=yp(e),i=yp(t),a=bp(e),o=bp(t);if(r=r.concat(a),i=i.concat(o),r.length&&r.length===i.length)return hp(wp(r).sort(),wp(i).sort())!==!1&&xp(e,t,r,n);var s=_p(e),c=_p(t);return s.length&&s.length===c.length?(s.sort(),c.sort(),hp(s,c,n)):r.length===0&&s.length===0&&i.length===0&&c.length===0}function Cp(e){return typeof e!=`object`||!e}function wp(e){return e.map(function(e){return typeof e==`symbol`?e.toString():e})}var Tp=class extends A{name=`DiffError`;constructor(e,t,n,r){let i=Ce({actual:t,expected:n});super([e,lf(i)].join(`
`),r)}};function Ep(e,t){return typeof e==`function`&&typeof t==`function`||null}var em={strictEquals(e,t,n){if(e!==t)throw typeof e==`object`&&e||typeof t==`object`&&t?new A(`Strict reference equality failed for 

${y(t)}

.`,n):new Tp(`Not strictly equal.`,e,t,n)},notStrictEquals(e,t,n){if(e===t)throw typeof e==`object`&&e?new A(`Strict reference INequality failed for 

${y(t)}

.`,n):new A(`

${y(e)}

strictly equals

${y(t)}

`,n)},looseEquals(e,t,n){if(e!=t)throw typeof e==`object`&&e||typeof t==`object`&&t?new A(`Loose reference equality failed for 

${y(t)}

.`,n):new Tp(`Not loosely equal.`,e,t,n)},notLooseEquals(e,t,n){if(e==t)throw typeof e==`object`&&e?new A(`Loose reference INequality failed for 

${y(t)}

.`,n):new A(`

${y(e)}

loosely equals

${y(t)}

`,n)},deepEquals(e,t,n){if(!cp(e,t,{comparator:Ep}))throw new Tp(`Not deeply equal.`,e,t,n)},notDeepEquals(e,t,n){if(cp(e,t,{comparator:Ep}))throw new A(`

${y(e)}

deeply equals

${y(t)}

`,n)}},tm=em.deepEquals,nm={assert:em,check:{strictEquals(e,t){return e===t},notStrictEquals(e,t){return e!==t},looseEquals(e,t){return e==t},notLooseEquals(e,t){return e!=t},deepEquals(e,t){return cp(e,t,{comparator:Ep})},notDeepEquals(e,t){return!cp(e,t,{comparator:Ep})}},assertWrap:{strictEquals(e,t,n){if(e===t)return e;throw typeof e==`object`&&e||typeof t==`object`&&t?new A(`Strict reference equality failed for 

${y(t)}

.`,n):new Tp(`Not strictly equal.`,e,t,n)},notStrictEquals(e,t,n){if(e===t)throw typeof e==`object`&&e?new A(`Strict reference INequality failed for 

${y(t)}

.`,n):new A(`

${y(e)}

strictly equals

${y(t)}

`,n);return e},looseEquals(e,t,n){if(e==t)return e;throw typeof e==`object`&&e||typeof t==`object`&&t?new A(`Loose reference equality failed for 

${y(t)}

.`,n):new Tp(`Not loosely equal.`,e,t,n)},notLooseEquals(e,t,n){if(e==t)throw typeof e==`object`&&e?new A(`Loose reference INequality failed for 

${y(t)}

.`,n):new A(`

${y(e)}

loosely equals

${y(t)}

`,n);return e},deepEquals(e,t,n){if(cp(e,t,{comparator:Ep}))return e;throw new Tp(`Not deeply equal.`,e,t,n)},notDeepEquals(e,t,n){if(cp(e,t,{comparator:Ep}))throw new A(`

${y(e)}

deeply equals

${y(t)}

`,n);return e}},checkWrap:{strictEquals(e,t){if(e===t)return e},notStrictEquals(e,t){if(e!==t)return e},looseEquals(e,t){if(e==t)return e},notLooseEquals(e,t){if(e!==t)return e},deepEquals(e,t){if(cp(e,t,{comparator:Ep}))return e},notDeepEquals(e,t){if(!cp(e,t,{comparator:Ep}))return e}},waitUntil:{strictEquals:j(em.strictEquals),notStrictEquals:j(em.notStrictEquals),looseEquals:j(em.looseEquals),notLooseEquals:j(em.notLooseEquals),deepEquals:j(em.deepEquals),notDeepEquals:j(em.notDeepEquals)}};function rm(e){return Array.isArray(e)?e:Reflect.ownKeys(e).map(t=>e[t])}function im(e,t){if(typeof e==`string`)return typeof t==`string`&&e.includes(t);try{return rm(e).includes(t)}catch{return!1}}function am(e,t){return typeof t==`string`?t.includes(e):im(t,e)}var om={hasValue(e,t,n){if(!im(e,t))throw new A(`'${y(e)}' does not have value '${y(t)}'.`,n)},lacksValue(e,t,n){if(im(e,t))throw new A(`'${y(e)}' has value '${y(t)}'.`,n)},hasValues(e,t,n){let r;if(typeof e==`string`)r=t.filter(t=>!(typeof t==`string`&&e.includes(t)));else try{let n=rm(e);r=t.filter(e=>!n.includes(e))}catch{throw new A(`'${y(e)}' does not have values '${y(t)}'.`,n)}if(r.length)throw new A(`'${y(e)}' does not have values '${y(r)}'.`,n)},lacksValues(e,t,n){let r=[];if(typeof e==`string`)r=t.filter(t=>typeof t==`string`&&e.includes(t));else try{let n=rm(e);r=t.filter(e=>n.includes(e))}catch{}if(r.length)throw new A(`'${y(e)}' has values '${y(r)}'.`,n)},isIn(e,t,n){if(!am(e,t))throw new A(`'${y(e)}'

is not in

${y(t)}.`,n)},isNotIn(e,t,n){if(am(e,t))throw new A(`'${y(e)}'

is in

${y(t)}.`,n)},isEmpty(e,t){if(typeof e!=`string`&&typeof e!=`object`)throw new A(`'${y(e)}' is not empty.`,t);if(typeof e==`string`&&!e){if(!e)return}else if(Array.isArray(e)){if(!e.length)return}else if(e instanceof Map||e instanceof Set){if(!e.size)return}else if(typeof e==`object`&&!Object.keys(e).length)return;throw new A(`'${y(e)}' is not empty.`,t)},isNotEmpty(e,t){if(typeof e==`string`||typeof e==`object`){if(typeof e==`string`&&!e){if(!e)throw new A(`'${y(e)}' is not empty.`,t)}else if(Array.isArray(e)){if(!e.length)throw new A(`'${y(e)}' is not empty.`,t)}else if(e instanceof Map||e instanceof Set){if(!e.size)throw new A(`'${y(e)}' is not empty.`,t)}else if(typeof e==`object`&&!Object.keys(e).length)throw new A(`'${y(e)}' is not empty.`,t)}}},sm={assert:om,check:{hasValue(e,t){return im(e,t)},lacksValue(e,t){return!im(e,t)},hasValues(e,t){return t.every(t=>im(e,t))},lacksValues(e,t){return t.every(t=>!im(e,t))},isIn(e,t){return am(e,t)},isNotIn(e,t){return!am(e,t)},isEmpty(e){return typeof e!=`string`&&typeof e!=`object`?!1:typeof e==`string`?!e:Array.isArray(e)?!e.length:e instanceof Map||e instanceof Set?!e.size:!Object.keys(e).length},isNotEmpty(e){return typeof e!=`string`&&typeof e!=`object`?!0:typeof e==`string`?!!e:Array.isArray(e)?!!e.length:e instanceof Map||e instanceof Set?!!e.size:!!Object.keys(e).length}},assertWrap:{hasValue(e,t,n){if(!im(e,t))throw new A(`'${y(e)}' does not have value '${y(t)}'.`,n);return e},lacksValue(e,t,n){if(im(e,t))throw new A(`'${y(e)}' has value '${y(t)}'.`,n);return e},hasValues(e,t,n){let r;if(typeof e==`string`)r=t.filter(t=>!(typeof t==`string`&&e.includes(t)));else try{let n=rm(e);r=t.filter(e=>!n.includes(e))}catch{throw new A(`'${y(e)}' does not have values '${y(t)}'.`,n)}if(r.length)throw new A(`'${y(e)}' does not have values '${y(r)}'.`,n);return e},lacksValues(e,t,n){let r=[];if(typeof e==`string`)r=t.filter(t=>typeof t==`string`&&e.includes(t));else try{let n=rm(e);r=t.filter(e=>n.includes(e))}catch{}if(r.length)throw new A(`'${y(e)}' has values '${y(r)}'.`,n);return e},isIn(e,t,n){if(!am(e,t))throw new A(`'${y(e)}'

is not in

${y(t)}.`,n);return e},isNotIn(e,t,n){if(am(e,t))throw new A(`'${y(e)}'

is in

${y(t)}.`,n);return e},isEmpty(e,t){if(typeof e!=`string`&&typeof e!=`object`)throw new A(`'${y(e)}' is not empty.`,t);if(typeof e==`string`&&!e){if(!e)return e}else if(Array.isArray(e)){if(!e.length)return e}else if(e instanceof Map||e instanceof Set){if(!e.size)return e}else if(typeof e==`object`&&!Object.keys(e).length)return e;throw new A(`'${y(e)}' is not empty.`,t)},isNotEmpty(e,t){if(typeof e!=`string`&&typeof e!=`object`)return e;if(typeof e==`string`&&!e){if(!e)throw new A(`'${y(e)}' is empty.`,t)}else if(Array.isArray(e)){if(!e.length)throw new A(`'${y(e)}' is empty.`,t)}else if(e instanceof Map||e instanceof Set){if(!e.size)throw new A(`'${y(e)}' is empty.`,t)}else if(typeof e==`object`&&!Object.keys(e).length)throw new A(`'${y(e)}' is empty.`,t);return e}},checkWrap:{hasValue(e,t){if(im(e,t))return e},lacksValue(e,t){if(!im(e,t))return e},hasValues(e,t){if(t.every(t=>im(e,t)))return e},lacksValues(e,t){if(!t.every(t=>im(e,t)))return e},isIn(e,t){if(am(e,t))return e},isNotIn(e,t){if(!am(e,t))return e},isEmpty(e){if(typeof e==`string`||typeof e==`object`){if(typeof e==`string`){if(!e)return e}else if(Array.isArray(e)){if(!e.length)return e}else if(e instanceof Map||e instanceof Set){if(!e.size)return e}else if(typeof e==`object`&&!Object.keys(e).length)return e}},isNotEmpty(e){if(typeof e!=`string`&&typeof e!=`object`)return e;if(typeof e==`string`){if(!e)return}else if(Array.isArray(e)){if(!e.length)return}else if(e instanceof Map||e instanceof Set){if(!e.size)return}else if(typeof e==`object`&&!Object.keys(e).length)return;return e}},waitUntil:{hasValue:j(om.hasValue),lacksValue:j(om.lacksValue),hasValues:j(om.hasValues),lacksValues:j(om.lacksValues),isIn:j(om.isIn),isNotIn:j(om.isNotIn),isEmpty:j(om.isEmpty),isNotEmpty:j(om.isNotEmpty)}},cm={isHttpStatus(e,t){if(!bf(e,O))throw new A(`${y(e)} is not a valid HTTP status.`,t)},isHttpStatusCategory(e,t,n){if(!bf(e,O))throw new A(`${y(e)} is not a valid HTTP status.`,n);if(!am(e,Td[t]))throw new A(`${y(e)} is not a '${t}' HTTP status.`,n)}},lm={assert:cm,check:{isHttpStatus(e){return bf(e,O)},isHttpStatusCategory(e,t){return bf(e,O)&&am(e,Td[t])}},assertWrap:{isHttpStatus(e,t){if(!bf(e,O))throw new A(`${y(e)} is not a valid HTTP status.`,t);return e},isHttpStatusCategory(e,t,n){if(!bf(e,O))throw new A(`${y(e)} is not a valid HTTP status.`,n);if(am(e,Td[t]))return e;throw new A(`${y(e)} is not a '${t}' HTTP status.`,n)}},checkWrap:{isHttpStatus(e){if(bf(e,O))return e},isHttpStatusCategory(e,t){if(bf(e,O)&&am(e,Td[t]))return e}},waitUntil:{isHttpStatus:j(cm.isHttpStatus),isHttpStatusCategory:j(cm.isHttpStatusCategory)}},um={instanceOf(e,t,n){if(!(e instanceof t))throw new A(`'${y(e)}' is not an instance of '${t.name}'`,n)},notInstanceOf(e,t,n){if(e instanceof t)throw new A(`'${y(e)}' is an instance of '${t.name}'`,n)}},dm={assert:um,check:{instanceOf(e,t){return e instanceof t},notInstanceOf(e,t){return!(e instanceof t)}},assertWrap:{instanceOf(e,t,n){if(e instanceof t)return e;throw new A(`'${y(e)}' is not an instance of '${t.name}'`,n)},notInstanceOf(e,t,n){if(e instanceof t)throw new A(`'${y(e)}' is an instance of '${t.name}'`,n);return e}},checkWrap:{instanceOf(e,t){if(e instanceof t)return e},notInstanceOf(e,t){if(!(e instanceof t))return e}},waitUntil:{instanceOf:j(um.instanceOf),notInstanceOf:j(um.notInstanceOf)}},fm=[(e,t)=>t in e,(e,t)=>t in e.constructor.prototype];function pm(e,t){return e!=null&&(typeof e==`object`||typeof e==`function`?fm:fm.slice(1)).some(n=>{try{return n(e,t)}catch{return!1}})}var mm={isKeyOf(e,t,n){if(!pm(t,e))throw new A(`'${String(e)}' is not a key of '${y(t)}'.`,n)},isNotKeyOf(e,t,n){if(pm(t,e))throw new A(`'${String(e)}' is a key of '${y(t)}'.`,n)},hasKey(e,t,n){if(!pm(e,t))throw new A(`'${y(e)}' does not have key '${String(t)}'.`,n)},lacksKey(e,t,n){if(pm(e,t))throw new A(`'${y(e)}' has key '${String(t)}'.`,n)},hasKeys(e,t,n){let r=t.filter(t=>!pm(e,t));if(r.length)throw new A(`'${y(e)}' does not have keys '${r.join(`,`)}'.`,n)},lacksKeys(e,t,n){let r=t.filter(t=>pm(e,t));if(r.length)throw new A(`'${y(e)}' does not lack keys '${r.join(`,`)}'.`,n)},hasDefinedProperty(e,t,n){if(e[t]==null)throw new A(`'${y(e)}' does not have a defined property '${String(t)}'.`,n)},hasDefinedProperties(e,t,n){let r=t.filter(t=>e[t]==null);if(r.length)throw new A(`'${y(e)}' does not have defined properties '${r.join(`,`)}'.`,n)}},hm={assert:mm,check:{isKeyOf(e,t){return pm(t,e)},isNotKeyOf(e,t){return!pm(t,e)},hasKey:pm,lacksKey(e,t){return!pm(e,t)},hasKeys(e,t){return t.every(t=>pm(e,t))},lacksKeys(e,t){return t.every(t=>!pm(e,t))},hasDefinedProperty(e,t){return e[t]!=null},hasDefinedProperties(e,t){return t.every(t=>e[t]!=null)}},assertWrap:{isKeyOf(e,t,n){if(!pm(t,e))throw new A(`'${String(e)}' is not a key of '${y(t)}'.`,n);return e},isNotKeyOf(e,t,n){if(pm(t,e))throw new A(`'${String(e)}' is a key of '${y(t)}'.`,n);return e},hasKey(e,t,n){if(!pm(e,t))throw new A(`'${y(e)}' does not have key '${String(t)}'.`,n);return e},lacksKey(e,t,n){if(pm(e,t))throw new A(`'${y(e)}' has key '${String(t)}'.`,n);return e},hasKeys(e,t,n){let r=t.filter(t=>!pm(e,t));if(r.length)throw new A(`'${y(e)}' does not have keys '${r.join(`,`)}'.`,n);return e},lacksKeys(e,t,n){let r=t.filter(t=>pm(e,t));if(r.length)throw new A(`'${y(e)}' does not lack keys '${r.join(`,`)}'.`,n);return e},hasDefinedProperty(e,t,n){if(e[t]==null)throw new A(`'${y(e)}' does not have a defined property '${String(t)}'.`,n);return e},hasDefinedProperties(e,t,n){let r=t.filter(t=>e[t]==null);if(r.length)throw new A(`'${y(e)}' does not have defined properties '${r.join(`,`)}'.`,n);return e}},checkWrap:{isKeyOf(e,t){if(pm(t,e))return e},isNotKeyOf(e,t){if(!pm(t,e))return e},hasKey(e,t){if(pm(e,t))return e},lacksKey(e,t){if(!pm(e,t))return e},hasKeys(e,t){if(t.every(t=>pm(e,t)))return e},lacksKeys(e,t){if(t.every(t=>!pm(e,t)))return e},hasDefinedProperty(e,t){if(e[t]!=null)return e},hasDefinedProperties(e,t){if(t.every(t=>e[t]!=null))return e}},waitUntil:{isKeyOf:j(mm.isKeyOf),isNotKeyOf:j(mm.isNotKeyOf),hasKey:j(mm.hasKey),lacksKey:j(mm.lacksKey),hasKeys:j(mm.hasKeys),lacksKeys:j(mm.lacksKeys),hasDefinedProperty:j(mm.hasDefinedProperty),hasDefinedProperties:j(mm.hasDefinedProperties)}},gm={isLengthAtLeast:function(e,t,n){if((Array.isArray(e)||typeof e==`string`?e.length:tt(e).length)<t)throw new A(`Length '${e.length}' is not at least '${t}'.`,n)},isLengthExactly:function(e,t,n){if((Array.isArray(e)||typeof e==`string`?e.length:tt(e).length)!==t)throw new A(`Length '${e.length}' is not exactly '${t}'.`,n)}},_m={assert:gm,check:{isLengthAtLeast:((e,t)=>(Array.isArray(e)||typeof e==`string`?e.length:tt(e).length)>=t),isLengthExactly:((e,t)=>(Array.isArray(e)||typeof e==`string`?e.length:tt(e).length)===t)},assertWrap:{isLengthAtLeast:((e,t,n)=>{if((Array.isArray(e)||typeof e==`string`?e.length:tt(e).length)<t)throw new A(`Length '${e.length}' is not at least '${t}'.`,n);return e}),isLengthExactly:((e,t,n)=>{if((Array.isArray(e)||typeof e==`string`?e.length:tt(e).length)!==t)throw new A(`Length '${e.length}' is not exactly '${t}'.`,n);return e})},checkWrap:{isLengthAtLeast:((e,t)=>{if((Array.isArray(e)||typeof e==`string`?e.length:tt(e).length)>=t)return e}),isLengthExactly:((e,t)=>{if((Array.isArray(e)||typeof e==`string`?e.length:tt(e).length)===t)return e})},waitUntil:{isLengthAtLeast:j(gm.isLengthAtLeast),isLengthExactly:j(gm.isLengthExactly)}},vm={assert:{never(e){throw new A(`This code should not have executed.`,e)}},assertWrap:{},check:{},checkWrap:{},waitUntil:{}},ym={isDefined(e,t){if(e==null)throw new A(`'${y(e)}' is not defined.`,t)},isNullish(e,t){if(e!=null)throw new A(`'${y(e)}' is not a nullish.`,t)}},bm={assert:ym,check:{isDefined(e){return e!=null},isNullish(e){return e==null}},assertWrap:{isDefined(e,t){if(e==null)throw new A(`'${y(e)}' is not defined.`,t);return e},isNullish(e,t){if(e==null)return e;throw new A(`'${y(e)}' is not nullish.`,t)}},checkWrap:{isDefined:void 0,isNullish:void 0},waitUntil:{isDefined:j(ym.isDefined),isNullish:j(ym.isNullish)}},xm={isInBounds(e,{max:t,min:n},r){if(e<n||t<e)throw new A(`${e} is not within the bounds ${y({min:n,max:t})}`,r)},isOutBounds(e,{min:t,max:n},r){if(t<=e&&e<=n)throw new A(`${e} is not outside the bounds ${y({min:t,max:n})}`,r)},isInteger(e,t){if(typeof e!=`number`||isNaN(e)||!Number.isInteger(e))throw new A(`${e} is not an integer.`,t)},isNotInteger(e,t){if(Number.isInteger(e))throw new A(`${e} is an integer.`,t)},isAbove(e,t,n){if(e<=t)throw new A(`${e} is not above ${t}`,n)},isAtLeast(e,t,n){if(e<t)throw new A(`${e} is not at least ${t}`,n)},isBelow(e,t,n){if(e>=t)throw new A(`${e} is not below ${t}`,n)},isAtMost(e,t,n){if(e>t)throw new A(`${e} is not at most ${t}`,n)},isNaN(e,t){if(!isNaN(e))throw new A(`${e} is not NaN`,t)},isFinite(e,t){if(isNaN(e)||e===1/0||e===-1/0)throw new A(`${e} is not finite`,t)},isInfinite(e,t){if(e!==1/0&&e!==-1/0)throw new A(`${e} is not infinite`,t)},isApproximately(e,t,n,r){if(e<t-n||e>t+n)throw new A(`${e} is not within ±${n} of ${t}`,r)},isNotApproximately(e,t,n,r){if(e>=t-n&&e<=t+n)throw new A(`${e} is within ±${n} of ${t}`,r)}},Sm={assert:xm,check:{isInBounds(e,{max:t,min:n}){return n<=e&&e<=t},isOutBounds(e,{max:t,min:n}){return e<n||t<e},isInteger(e){return typeof e==`number`&&!isNaN(e)&&Number.isInteger(e)},isNotInteger(e){return typeof e!=`number`||isNaN(e)||!Number.isInteger(e)},isAbove(e,t){return e>t},isAtLeast(e,t){return e>=t},isBelow(e,t){return e<t},isAtMost(e,t){return e<=t},isNaN(e){return isNaN(e)},isFinite(e){return!isNaN(e)&&e!==1/0&&e!==-1/0},isInfinite(e){return e===1/0||e===-1/0},isApproximately(e,t,n){return t-n<=e&&e<=t+n},isNotApproximately(e,t,n){return e<t-n||e>t+n}},assertWrap:{isInBounds(e,{max:t,min:n},r){if(e<n||t<e)throw new A(`${e} is not within the bounds ${y({min:n,max:t})}`,r);return e},isOutBounds(e,{min:t,max:n},r){if(t<=e&&e<=n)throw new A(`${e} is not outside the bounds ${y({min:t,max:n})}`,r);return e},isInteger(e,t){if(typeof e!=`number`||isNaN(e)||!Number.isInteger(e))throw new A(`${e} is not an integer.`,t);return e},isNotInteger(e,t){if(Number.isInteger(e))throw new A(`${e} is an integer.`,t);return e},isAbove(e,t,n){if(e<=t)throw new A(`${e} is not above ${t}`,n);return e},isAtLeast(e,t,n){if(e<t)throw new A(`${e} is not at least ${t}`,n);return e},isBelow(e,t,n){if(e>=t)throw new A(`${e} is not below ${t}`,n);return e},isAtMost(e,t,n){if(e>t)throw new A(`${e} is not at most ${t}`,n);return e},isNaN(e,t){if(!isNaN(e))throw new A(`${e} is not NaN`,t);return e},isFinite(e,t){if(isNaN(e)||e===1/0||e===-1/0)throw new A(`${e} is not finite`,t);return e},isInfinite(e,t){if(e!==1/0&&e!==-1/0)throw new A(`${e} is not infinite`,t);return e},isApproximately(e,t,n,r){if(e<t-n||e>t+n)throw new A(`${e} is not within ±${n} of ${t}`,r);return e},isNotApproximately(e,t,n,r){if(e>=t-n&&e<=t+n)throw new A(`${e} is within ±${n} of ${t}`,r);return e}},checkWrap:{isInBounds(e,{max:t,min:n}){if(n<=e&&e<=t)return e},isOutBounds(e,{max:t,min:n}){if(e<n||t<e)return e},isInteger(e){if(typeof e==`number`&&!isNaN(e)&&Number.isInteger(e))return e},isNotInteger(e){if(typeof e!=`number`||isNaN(e)||!Number.isInteger(e))return e},isAbove(e,t){if(e>t)return e},isAtLeast(e,t){if(e>=t)return e},isBelow(e,t){if(e<t)return e},isAtMost(e,t){if(e<=t)return e},isNaN(e){if(isNaN(e))return e},isFinite(e){if(!(isNaN(e)||e===1/0||e===-1/0))return e},isInfinite(e){if(e===1/0||e===-1/0)return e},isApproximately(e,t,n){if(t-n<=e&&e<=t+n)return e},isNotApproximately(e,t,n){if(e<t-n||e>t+n)return e}},waitUntil:{isInBounds:j(xm.isInBounds),isOutBounds:j(xm.isOutBounds),isInteger:j(xm.isInteger),isNotInteger:j(xm.isNotInteger),isAbove:j(xm.isAbove),isAtLeast:j(xm.isAtLeast),isBelow:j(xm.isBelow),isAtMost:j(xm.isAtMost),isNaN:j(xm.isNaN),isFinite:j(xm.isFinite),isInfinite:j(xm.isInfinite),isApproximately:j(xm.isApproximately),isNotApproximately:j(xm.isNotApproximately)}};function Cm(e,t,n,r,i){let a=Array.isArray(n);return[a?e:tm,a?t:e,a?n:t,a?r:n,a?i:r]}function wm(e,t,n,r,i,a){let o=t(...n);if(o instanceof Promise)return new Promise(async(n,s)=>{try{let t=await o;e(t,r),a?n(t):n()}catch(e){s(new A(`Output from '${t.name}' did not produce expected output. ${C(e)}`,i))}});try{return e(o,r),a?o:void 0}catch(e){throw new A(`Output from '${t.name}' did not produce expected output. ${C(e)}`,i)}}var Tm=Symbol(`not set`),Em={assert:{output:function(e,t,n,r,i){return wm(...Cm(e,t,n,r,i),!1)}},check:{output:function(e,t,n,r,i){try{let a=wm(...Cm(e,t,n,r,i),!1);return a instanceof Promise?new Promise(async e=>{try{await a,e(!0)}catch{e(!1)}}):!0}catch{return!1}}},assertWrap:{output:function(e,t,n,r,i){return wm(...Cm(e,t,n,r,i),!0)}},checkWrap:{output:function(e,t,n,r,i){try{let a=wm(...Cm(e,t,n,r,i),!0);return a instanceof Promise?new Promise(async e=>{try{e(await a)}catch{e(void 0)}}):a}catch{}}},waitUntil:{output:async function(e,t,n,r,i,a){let o=Array.isArray(n),s=o?e:tm,c=o?t:e,l=o?n:t,u=o?r:n,d=hf(o?i:r),f=o?a:i,p=bd(d.timeout,{milliseconds:!0}).milliseconds,m=bd(d.interval,{milliseconds:!0}),h=Tm,g;async function _(){try{h=await wm(s,c,l,u,void 0,!0)}catch(e){h=Tm,g=w(e)}}let ee=Date.now();for(;h===Tm;)if(await _(),await nf(m),Date.now()-ee>=p)throw T(g,at(f,`Timeout of '${p}' milliseconds exceeded waiting for callback value to match expectations`));return h}}},eh={isPropertyKey(e,t){if(typeof e!=`string`&&typeof e!=`number`&&typeof e!=`symbol`)throw new A(`'${y(e)}' is not a PropertyKey.`,t)},isNotPropertyKey(e,t){if(typeof e==`string`||typeof e==`number`||typeof e==`symbol`)throw new A(`'${y(e)}' is a PropertyKey.`,t)},isPrimitive(e,t){if(!ef(e))throw new A(`'${y(e)}' is not a Primitive.`,t)},isNotPrimitive(e,t){if(ef(e))throw new A(`'${y(e)}' is not a Primitive.`,t)}},th={assert:eh,check:{isNotPrimitive(e){return!ef(e)},isNotPropertyKey(e){return typeof e!=`string`&&typeof e!=`number`&&typeof e!=`symbol`},isPrimitive(e){return ef(e)},isPropertyKey(e){return typeof e==`string`||typeof e==`number`||typeof e==`symbol`}},assertWrap:{isNotPrimitive(e,t){if(ef(e))throw new A(`'${y(e)}' is not a Primitive.`,t);return e},isNotPropertyKey(e,t){if(typeof e==`string`||typeof e==`number`||typeof e==`symbol`)throw new A(`'${y(e)}' is a PropertyKey.`,t);return e},isPrimitive(e,t){if(!ef(e))throw new A(`'${y(e)}' is not a Primitive.`,t);return e},isPropertyKey(e,t){if(typeof e!=`string`&&typeof e!=`number`&&typeof e!=`symbol`)throw new A(`'${y(e)}' is not a PropertyKey.`,t);return e}},checkWrap:{isNotPrimitive(e){if(!ef(e))return e},isNotPropertyKey(e){if(typeof e!=`string`&&typeof e!=`number`&&typeof e!=`symbol`)return e},isPrimitive(e){if(ef(e))return e},isPropertyKey(e){if(typeof e==`string`||typeof e==`number`||typeof e==`symbol`)return e}},waitUntil:{isNotPrimitive:j(eh.isNotPrimitive),isNotPropertyKey:j(eh.isNotPropertyKey),isPrimitive:j(eh.isPrimitive),isPropertyKey:j(eh.isPropertyKey)}},nh={isPromiseLike(e,t){if(!(e instanceof Promise)&&!(e&&typeof e==`object`&&`then`in e&&typeof e.then==`function`))throw new A(`'${y(e)}' is not a PromiseLike.`,t)},isNotPromiseLike(e,t){if(e instanceof Promise||e&&typeof e==`object`&&`then`in e&&typeof e.then==`function`)throw new A(`'${y(e)}' is a PromiseLike.`,t)},isPromise(e,t){if(!(e instanceof Promise))throw new A(`'${y(e)}' is not a Promise.`,t)},isNotPromise(e,t){if(e instanceof Promise)throw new A(`'${y(e)}' is a Promise.`,t)}},rh={assert:nh,check:{isPromiseLike(e){return e instanceof Promise||e&&typeof e==`object`&&`then`in e&&typeof e.then==`function`},isNotPromiseLike(e){return!(e instanceof Promise||e&&typeof e==`object`&&`then`in e&&typeof e.then==`function`)},isPromise(e){return e instanceof Promise},isNotPromise(e){return!(e instanceof Promise)}},assertWrap:{isPromiseLike(e,t){if(!(e instanceof Promise)&&!(e&&typeof e==`object`&&`then`in e&&typeof e.then==`function`))throw new A(`'${y(e)}' is not a PromiseLike.`,t);return e},isNotPromiseLike(e,t){if(e instanceof Promise||e&&typeof e==`object`&&`then`in e&&typeof e.then==`function`)throw new A(`'${y(e)}' is a PromiseLike.`,t);return e},isPromise(e,t){if(!(e instanceof Promise))throw new A(`'${y(e)}' is not a Promise.`,t);return e},isNotPromise(e,t){if(e instanceof Promise)throw new A(`'${y(e)}' is a Promise.`,t);return e}},checkWrap:{isPromiseLike(e){if(e instanceof Promise||e&&typeof e==`object`&&`then`in e&&typeof e.then==`function`)return e},isNotPromiseLike(e){if(!(e instanceof Promise||e&&typeof e==`object`&&`then`in e&&typeof e.then==`function`))return e},isPromise(e){if(e instanceof Promise)return e},isNotPromise(e){if(!(e instanceof Promise))return e}},waitUntil:{isPromiseLike:j(nh.isPromiseLike,!0),isNotPromiseLike:j(nh.isNotPromiseLike,!0),isPromise:j(nh.isPromise,!0),isNotPromise:j(nh.isNotPromise,!0)}},ih={matches(e,t,n){if(!t.test(e))throw new A(`'${e}' does not match ${t}`,n)},mismatches(e,t,n){if(t.test(e))throw new A(`'${e}' matches ${t}`,n)}},ah={assert:ih,check:{matches(e,t){return t.test(e)},mismatches(e,t){return!t.test(e)}},assertWrap:{matches(e,t,n){if(!t.test(e))throw new A(`'${e}' does not match ${t}`,n);return e},mismatches(e,t,n){if(t.test(e))throw new A(`'${e}' matches ${t}`,n);return e}},checkWrap:{matches(e,t){if(t.test(e))return e},mismatches(e,t){if(!t.test(e))return e}},waitUntil:{matches:j(ih.matches,!0),mismatches:j(ih.mismatches,!0)}},oh={isArray(e,t){if(!Array.isArray(e))throw new A(`'${y(e)}' is not an array.`,t)},isBigInt(e,t){if(typeof e!=`bigint`)throw new A(`'${y(e)}' is not a bigint.`,t)},isBoolean(e,t){if(typeof e!=`boolean`)throw new A(`'${y(e)}' is not a boolean.`,t)},isFunction(e,t){if(typeof e!=`function`)throw new A(`'${y(e)}' is not a function.`,t)},isNull(e,t){if(e!==null)throw new A(`'${y(e)}' is not nul.`,t)},isNumber(e,t){if(typeof e!=`number`||isNaN(e))throw new A(`'${y(e)}' is not a number.`,t)},isObject(e,t){if(Array.isArray(e)||typeof e!=`object`||!e)throw new A(`'${y(e)}' is not a non-null object.`,t)},isPlainObject(e,t){let n=Object.getPrototypeOf(e);if(typeof e!=`object`||!e||n!=null&&n!==Object.prototype&&Object.getPrototypeOf(n)!=null||Symbol.toStringTag in e||Symbol.iterator in e)throw new A(`'${y(e)}' is not a plain object.`,t)},isString(e,t){if(typeof e!=`string`)throw new A(`'${y(e)}' is not a string.`,t)},isSymbol(e,t){if(typeof e!=`symbol`)throw new A(`'${y(e)}' is not a symbol.`,t)},isUndefined(e,t){if(e!==void 0)throw new A(`'${y(e)}' is not a undefined.`,t)},isNotArray(e,t){if(Array.isArray(e))throw new A(`'${y(e)}' is an array.`,t)},isNotBigInt(e,t){if(typeof e==`bigint`)throw new A(`'${y(e)}' is a bigint.`,t)},isNotBoolean(e,t){if(typeof e==`boolean`)throw new A(`'${y(e)}' is a boolean.`,t)},isNotFunction(e,t){if(typeof e==`function`)throw new A(`'${y(e)}' is a function.`,t)},isNotNull(e,t){if(e===null)throw new A(`'${y(e)}' is a null.`,t)},isNotNumber(e,t){if(typeof e==`number`&&!isNaN(e))throw new A(`'${y(e)}' is a number.`,t)},isNotObject(e,t){if(!Array.isArray(e)&&typeof e==`object`&&e)throw new A(`'${y(e)}' is a non-null object.`,t)},isNotPlainObject(e,t){let n=Object.getPrototypeOf(e);if(!(typeof e!=`object`||!e||n!=null&&n!==Object.prototype&&Object.getPrototypeOf(n)!=null||Symbol.toStringTag in e||Symbol.iterator in e))throw new A(`'${y(e)}' is a plain object.`,t)},isNotString(e,t){if(typeof e==`string`)throw new A(`'${y(e)}' is a string.`,t)},isNotSymbol(e,t){if(typeof e==`symbol`)throw new A(`'${y(e)}' is a symbol.`,t)},isNotUndefined(e,t){if(e===void 0)throw new A(`'${y(e)}' is a undefined.`,t)}},sh={assert:oh,check:{isArray(e){return Array.isArray(e)},isBigInt(e){return typeof e==`bigint`},isBoolean(e){return typeof e==`boolean`},isFunction(e){return typeof e==`function`},isNull(e){return e===null},isNumber(e){return typeof e==`number`&&!isNaN(e)},isObject(e){return!Array.isArray(e)&&typeof e==`object`&&!!e},isPlainObject(e){if(typeof e!=`object`||!e)return!1;let t=Object.getPrototypeOf(e);return(t==null||t===Object.prototype||Object.getPrototypeOf(t)==null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)},isString(e){return typeof e==`string`},isSymbol(e){return typeof e==`symbol`},isUndefined(e){return e===void 0},isNotArray(e){return!Array.isArray(e)},isNotBigInt(e){return typeof e!=`bigint`},isNotBoolean(e){return typeof e!=`boolean`},isNotFunction(e){return typeof e!=`function`},isNotNull(e){return e!==null},isNotNumber(e){return typeof e!=`number`||isNaN(e)},isNotObject(e){return Array.isArray(e)||typeof e!=`object`||!e},isNotPlainObject(e){if(typeof e!=`object`||!e)return!0;let t=Object.getPrototypeOf(e);return t!=null&&t!==Object.prototype&&Object.getPrototypeOf(t)!=null||Symbol.toStringTag in e||Symbol.iterator in e},isNotString(e){return typeof e!=`string`},isNotSymbol(e){return typeof e!=`symbol`},isNotUndefined(e){return e!==void 0}},assertWrap:{isArray(e,t){if(!Array.isArray(e))throw new A(`'${y(e)}' is not an array.`,t);return e},isBigInt(e,t){if(typeof e!=`bigint`)throw new A(`'${y(e)}' is not a bigint.`,t);return e},isBoolean(e,t){if(typeof e!=`boolean`)throw new A(`'${y(e)}' is not a boolean.`,t);return e},isFunction(e,t){if(typeof e!=`function`)throw new A(`'${y(e)}' is not a function.`,t);return e},isNull(e,t){if(e!==null)throw new A(`'${y(e)}' is not nul.`,t);return e},isNumber(e,t){if(typeof e!=`number`||isNaN(e))throw new A(`'${y(e)}' is not a number.`,t);return e},isObject(e,t){if(Array.isArray(e)||typeof e!=`object`||!e)throw new A(`'${y(e)}' is not a non-null object.`,t);return e},isPlainObject(e,t){let n=Object.getPrototypeOf(e);if(typeof e!=`object`||!e||n!=null&&n!==Object.prototype&&Object.getPrototypeOf(n)!=null||Symbol.toStringTag in e||Symbol.iterator in e)throw new A(`'${y(e)}' is not a plain object.`,t);return e},isString(e,t){if(typeof e!=`string`)throw new A(`'${y(e)}' is not a string.`,t);return e},isSymbol(e,t){if(typeof e!=`symbol`)throw new A(`'${y(e)}' is not a symbol.`,t);return e},isUndefined(e,t){if(e!==void 0)throw new A(`'${y(e)}' is not a undefined.`,t);return e},isNotArray(e,t){if(Array.isArray(e))throw new A(`'${y(e)}' is an array.`,t);return e},isNotBigInt(e,t){if(typeof e==`bigint`)throw new A(`'${y(e)}' is a bigint.`,t);return e},isNotBoolean(e,t){if(typeof e==`boolean`)throw new A(`'${y(e)}' is a boolean.`,t);return e},isNotFunction(e,t){if(typeof e==`function`)throw new A(`'${y(e)}' is a function.`,t);return e},isNotNull(e,t){if(e===null)throw new A(`'${y(e)}' is a null.`,t);return e},isNotNumber(e,t){if(typeof e==`number`&&!isNaN(e))throw new A(`'${y(e)}' is a number.`,t);return e},isNotObject(e,t){if(!Array.isArray(e)&&typeof e==`object`&&e)throw new A(`'${y(e)}' is a non-null object.`,t);return e},isNotPlainObject(e,t){let n=Object.getPrototypeOf(e);if(typeof e!=`object`||!e||n!=null&&n!==Object.prototype&&Object.getPrototypeOf(n)!=null||Symbol.toStringTag in e||Symbol.iterator in e)return e;throw new A(`'${y(e)}' is a plain object.`,t)},isNotString(e,t){if(typeof e==`string`)throw new A(`'${y(e)}' is a string.`,t);return e},isNotSymbol(e,t){if(typeof e==`symbol`)throw new A(`'${y(e)}' is a symbol.`,t);return e},isNotUndefined(e,t){if(e===void 0)throw new A(`'${y(e)}' is a undefined.`,t);return e}},checkWrap:{isArray(e){if(Array.isArray(e))return e},isBigInt(e){if(typeof e==`bigint`)return e},isBoolean(e){if(typeof e==`boolean`)return e},isFunction(e){if(typeof e==`function`)return e},isNull(e){if(e===null)return e},isNumber(e){if(typeof e==`number`&&!isNaN(e))return e},isObject(e){if(!Array.isArray(e)&&typeof e==`object`&&e)return e},isPlainObject(e){if(typeof e!=`object`||!e)return;let t=Object.getPrototypeOf(e);if((t==null||t===Object.prototype||Object.getPrototypeOf(t)==null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e))return e},isString(e){if(typeof e==`string`)return e},isSymbol(e){if(typeof e==`symbol`)return e},isNotArray(e){if(!Array.isArray(e))return e},isNotBigInt(e){if(typeof e!=`bigint`)return e},isNotBoolean(e){if(typeof e!=`boolean`)return e},isNotFunction(e){if(typeof e!=`function`)return e},isNotNull(e){if(e!==null)return e},isNotNumber(e){if(typeof e!=`number`||isNaN(e))return e},isNotObject(e){if(Array.isArray(e)||typeof e!=`object`||!e)return e},isNotPlainObject(e){if(typeof e!=`object`||!e)return e;let t=Object.getPrototypeOf(e);if(t!=null&&t!==Object.prototype&&Object.getPrototypeOf(t)!=null||Symbol.toStringTag in e||Symbol.iterator in e)return e},isNotString(e){if(typeof e!=`string`)return e},isNotSymbol(e){if(typeof e!=`symbol`)return e}},waitUntil:{isArray:j(oh.isArray),isBigInt:j(oh.isBigInt),isBoolean:j(oh.isBoolean),isFunction:j(oh.isFunction),isNull:j(oh.isNull),isNumber:j(oh.isNumber),isObject:j(oh.isObject),isPlainObject:j(oh.isPlainObject),isString:j(oh.isString),isSymbol:j(oh.isSymbol),isUndefined:j(oh.isUndefined),isNotArray:j(oh.isNotArray),isNotBigInt:j(oh.isNotBigInt),isNotBoolean:j(oh.isNotBoolean),isNotFunction:j(oh.isNotFunction),isNotNull:j(oh.isNotNull),isNotNumber:j(oh.isNotNumber),isNotObject:j(oh.isNotObject),isNotPlainObject:j(oh.isNotPlainObject),isNotString:j(oh.isNotString),isNotSymbol:j(oh.isNotSymbol),isNotUndefined:j(oh.isNotUndefined)}},ch;{let e=ch||={};e.Assert=`assert`,e.AssertWrap=`assert-wrap`,e.CheckWrap=`check-wrap`,e.Check=`check`}function lh(e,t,n){dh(e,{noError:`No error.`,notInstance:`'${y(e)}' is not an error instance.`},t,n)}function uh(e,t,n){dh(e,{noError:`No Error was thrown.`,notInstance:`Thrown value '${y(e)}' is not an error instance.`},t,n)}function dh(e,t,n,r){if(!e)throw new A(t.noError,r);if(!(e instanceof Error))throw new A(t.notInstance,r);if(n?.matchConstructor&&!(e instanceof n.matchConstructor))throw new A(`Error constructor '${e.constructor.name}' did not match expected constructor '${n.matchConstructor.name}'.`,r);if(n?.matchMessage){let t=C(e);if(typeof n.matchMessage==`string`){if(!uf(t,n.matchMessage))throw new A(`Error message

'${t}'

does not contain

'${n.matchMessage}'.`,r)}else if(!t.match(n.matchMessage))throw new A(`Error message

'${t}'

does not match RegExp

'${n.matchMessage}'.`,r)}}function fh(e,t){if(!e||!(e instanceof Error)||t?.matchConstructor&&!(e instanceof t.matchConstructor))return!1;if(t?.matchMessage){let n=C(e);if(typeof t.matchMessage==`string`){if(!uf(n,t.matchMessage))return!1}else if(!n.match(t.matchMessage))return!1}return!0}function ph(e,t,n,r){let i;try{let a=t instanceof Promise?t:t();if(a instanceof Promise)return new Promise(async(t,o)=>{try{await a}catch(e){i=w(e)}try{uh(i,n,r),e===ch.Assert?t():e===ch.Check?t(!0):t(i)}catch(n){e===ch.CheckWrap?t(void 0):e===ch.Check?t(!1):o(w(n))}})}catch(e){i=w(e)}try{return uh(i,n,r),e===ch.Check?!0:e===ch.Assert?void 0:i}catch(t){if(e===ch.CheckWrap)return;if(e===ch.Check)return!1;throw t}}function mh(e,t,n){try{let r=t instanceof Promise?t:t();return r instanceof Promise?new Promise(async(t,i)=>{try{let n=await r;e===ch.Check?t(!0):e===ch.Assert?t():t(n)}catch(r){let a=w(r);e===ch.CheckWrap?t(void 0):e===ch.Check?t(!1):i(new A(`Expected no error but got '${C(a)}'.`,n))}}):e===ch.Check?!0:e===ch.Assert?void 0:r}catch(t){let r=w(t);if(e===ch.CheckWrap)return;if(e===ch.Check)return!1;throw new A(`Expected no error but got '${C(r)}'.`,n)}}var hh=j(lh),gh=j(function(e){}),_h={assert:{throws:function(e,t,n){return ph(ch.Assert,e,t,n)},doesNotThrow:function(e,t){return mh(ch.Assert,e,t)},isError:lh},check:{throws:function(e,t){return ph(ch.Check,e,t)},doesNotThrow:function(e){return mh(ch.Check,e)},isError(e,t){return fh(e,t)}},assertWrap:{throws:function(e,t,n){return ph(ch.AssertWrap,e,t,n)},doesNotThrow:function(e,t){return mh(ch.AssertWrap,e,t)},isError(e,t,n){return dh(e,{noError:`No error.`,notInstance:`'${y(e)}' is not an error instance.`},t,n),e}},checkWrap:{throws:function(e,t,n){return ph(ch.CheckWrap,e,t,n)},doesNotThrow:function(e,t){return mh(ch.CheckWrap,e,t)},isError(e,t){if(fh(e,t))return e}},waitUntil:{throws:function(e,t,n,r){let i=typeof e==`function`||e instanceof Promise?void 0:e,a=i?t:e,o=typeof n==`object`?r:n,s=typeof n==`object`?n:t;if(typeof a!=`function`)throw TypeError(`Callback is not a function, got '${y(a)}'`);return hh(i,async()=>{try{await a()}catch(e){return w(e)}},s,o)},doesNotThrow:gh,isError:j(lh)}},vh=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12}$/i,yh={isUuid(e,t){if(!String(e).match(vh))throw new A(`'${String(e)}' is not a UUID.`,t)},isNotUuid(e,t){if(String(e).match(vh))throw new A(`'${String(e)}' is a UUID.`,t)}},bh={assert:yh,check:{isUuid(e){return!!String(e).match(vh)},isNotUuid(e){return!String(e).match(vh)}},assertWrap:{isUuid(e,t){if(!String(e).match(vh))throw new A(`'${String(e)}' is not a UUID.`,t);return e},isNotUuid(e,t){if(String(e).match(vh))throw new A(`'${String(e)}' is a UUID.`,t);return e}},checkWrap:{isUuid(e){if(String(e).match(vh))return e},isNotUuid(e){if(!String(e).match(vh))return e}},waitUntil:{isUuid:j(yh.isUuid),isNotUuid:j(yh.isNotUuid)}},xh={...vm.assert,..._f.assert,...yf.assert,...wf.assert,...Sf.assert,...lm.assert,...dm.assert,...np.assert,...hm.assert,..._m.assert,...bm.assert,...Sm.assert,...Em.assert,...th.assert,...rh.assert,...ah.assert,...sh.assert,...nm.assert,..._h.assert,...bh.assert,...sm.assert},Sh=[_f,yf,wf,Sf,lm,dm,np,hm,_m,vm,bm,Sm,Em,th,rh,ah,sh,nm,_h,bh,sm],Ch=Object.assign({},...Sh.map(e=>e.check)),M=Object.assign(function(e){return!!e},Ch);function wh(e,t,n){let r=n.get(e)||new Set;return r.has(t)?!0:(r.add(t),n.set(e,r),!1)}function Th(e,t,n,r){if(e=Eh(e),t=Eh(t),M.isObject(e)&&M.isObject(t)){if(wh(e,t,r))return!0;if(!Th(tt(e).sort(),tt(t).sort(),n,r))return!1;let i=!1,a=tt(e).map(a=>{let o=Th(e[a],t[a],n,r);return M.isPromise(o)&&(i=!0),o});return eg(i,a)}if(M.isArray(e)&&M.isArray(t)){if(wh(e,t,r))return!0;if(e.length!==t.length)return!1;let i=!1,a=e.map((e,a)=>{let o=Th(e,t[a],n,r);return M.isPromise(o)&&(i=!0),o});return eg(i,a)}return n(e,t)}function Eh(e){return e instanceof Set?Array.from(e.entries()).sort():e instanceof Map?Object.fromEntries(e.entries()):e instanceof RegExp?e.source:e}function eg(e,t){return e?new Promise(async(e,n)=>{try{e((await Promise.all(t)).every(M.isTrue))}catch(e){n(w(e))}}):t.every(M.isTrue)}var tg=Object.assign({},...Sh.map(e=>e.assertWrap)),ng=Object.assign(function(e,t){if(!e)throw new A(`Assertion failed.`,t);return e},tg),rg={assert:{tsType:function(e){return{equals(){},notEquals(){},matches(){},notMatches(){},slowEquals(){}}}},assertWrap:{tsType:void 0},check:{tsType:void 0},checkWrap:{tsType:void 0},waitUntil:{tsType:void 0}},ig={fail(e){throw new A(`Failure triggered.`,e)}},ag={...rg.assert,...xh,...ig},og=Object.assign(function(e,t){if(!e)throw new A(`Assertion failed.`,t)},ag),sg=Object.assign({},...Sh.map(e=>e.checkWrap)),cg=Object.assign(function(e){if(e)return e},sg);function lg(e,t){return e.controlType===t}var ug;{let e=ug||={};e.Checkbox=`checkbox`,e.Color=`color`,e.Custom=`custom`,e.Dropdown=`dropdown`,e.Hidden=`hidden`,e.Number=`number`,e.Text=`text`}var dg=Symbol(`any-type`),fg={[ug.Checkbox]:!1,[ug.Color]:``,[ug.Custom]:void 0,[ug.Dropdown]:``,[ug.Hidden]:dg,[ug.Number]:0,[ug.Text]:``};function pg(e,t){if(!e)return[];let n=[];return Object.entries(e).forEach(([e,r])=>{if(r.controlType===ug.Custom)return;let i=fg[r.controlType];i!==dg&&(typeof i!=typeof r.initValue&&n.push(Error(`Control '${e}' in page '${t}' has invalid initValue '${r.initValue}': expected initValue of type ${typeof i} because the control is of type ${r.controlType}.`)),e||n.push(Error(`'${t}' cannot have an empty control name.`)))}),n}function mg(e,t){let n=t.chunkSize||(t.chunkCount?Math.ceil(e.length/t.chunkCount):0);if(!n)return[[...e]];let r=[];for(let t=0;t<e.length;t+=n)r.push(e.slice(t,t+n));return r}function hg(e,t,n){let r=t;if(e.has(r))return e.get(r);{let t=n();return M.isPromise(t)?new Promise(async(n,i)=>{try{let i=await t;e.set(r,i),n(i)}catch(e){i(w(e))}}):(e.set(r,t),t)}}function gg(e,t,n){if(Object.hasOwn(e,t))return e[t];{let r=n();return M.isPromise(r)?new Promise(async(n,i)=>{try{let i=await r;he(e,t,i),n(i)}catch(e){i(w(e))}}):(t===`__proto__`?he(e,t,r):e[t]=r,r)}}function _g(e){return tt(e).map(t=>[t,e[t]])}function vg(e){return Object.fromEntries(e)}function yg(e,t,n){return e.reduce((e,r,i,a)=>{let o=t(r,i,a);return n(o,r,i,a)&&e.push(o),e},[])}function bg(e,t,n={}){try{let n=!1,r=e.map((e,r,i)=>{let a=t(e,r,i);if(a instanceof Promise)return n=!0,a;if(a)return[a.key,a.value]}).filter(M.isTruthy);return n?new Promise(async(e,t)=>{try{e(vg(yg(await Promise.all(r),e=>{if(e)return Array.isArray(e)?e:[e.key,e.value]},M.isTruthy)))}catch(e){t(w(e))}}):vg(r)}catch(e){throw w(e)}}async function xg(e,t){return await e.reduce(async(e,n,r,i)=>{let a=await e,o=await t(n,r,i);return a.push(o),a},Promise.resolve([]))}async function Sg(e,t){await xg(e,t)}function Cg(e,t){let n=[],r=!1;for(let i=0;i<e;i++){let e=t(i);M.isPromise(e)&&(r=!0),n.push(e)}return r?Promise.all(n):n}function wg(e){return Array.isArray(e)?e:[e]}function Tg({min:e,max:t}){let{min:n,max:r}=Ed({min:Math.floor(e),max:Math.floor(t)}),i=r-n+1,a=Math.ceil(Math.ceil(Math.log2(i))/8);if(a>65e3)throw RangeError(`Cannot create a random integer so large. ({min: ${n}, max: ${r}})`);let o=Math.floor(256**a/i)*i,s=new Uint8Array(a),c;do crypto.getRandomValues(s),c=s.reduce((e,t,n)=>e+t*256**n,0);while(c>=o);return n+c%i}function Eg(e){return M.isLengthAtLeast(e,1)?e.length===1?e[0]:Error(e.map(e=>C(e).trim()).join(`
`)):Error()}function e_(e,t={}){try{let n=e();return n instanceof Promise?n.catch(e=>t.handleError?t.handleError(e):M.hasKey(t,`fallbackValue`)?t.fallbackValue:w(e)):n}catch(e){return t.handleError?t.handleError(e):M.hasKey(t,`fallbackValue`)?t.fallbackValue:w(e)}}function t_(e){try{return JSON.parse(JSON.stringify(e))}catch(t){throw console.error(`Failed to JSON copy for:`,e),T(t,`Failed JSON copy`)}}var n_=`modulepreload`,r_=function(e){return`/structured-render/demo/`+e},i_={},a_={},o_=function(e){return e.pathname.endsWith(`.css`)},s_=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},c_=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=r_(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=o_(i);return s_(i_,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?a_[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:n_,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete a_[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(a_[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},l_;{let e=l_||={};e.Standard=`stdout`,e.Error=`stderr`}var u_;{let e=u_||={};e.Bold=`bold`,e.Debug=`debug`,e.Error=`error`,e.Faint=`faint`,e.Info=`info`,e.Mutate=`mutate`,e.NormalWeight=`normalWeight`,e.Plain=`plain`,e.Reset=`reset`,e.Success=`success`,e.Warning=`warning`}var d_=await async function(){return await Se({async[be.Node](){let e=(await c_(async()=>{let{default:e}=await import(`./ansi-styles-BDMRA9oT.js`);return{default:e}},[])).default;return{[u_.Bold]:e.bold.open,[u_.Debug]:e.blueBright.open,[u_.Error]:e.red.open,[u_.Faint]:e.gray.open,[u_.Info]:e.cyan.open,[u_.Mutate]:e.magenta.open,[u_.NormalWeight]:`\x1B[22m`,[u_.Plain]:``,[u_.Reset]:e.reset.open,[u_.Success]:e.green.open,[u_.Warning]:e.yellow.open}},[be.Web](){return Promise.resolve({[u_.Bold]:`font-weight: bold`,[u_.Debug]:`color: blue`,[u_.Error]:`color: red`,[u_.Faint]:`color: grey`,[u_.Info]:`color: teal`,[u_.Mutate]:`color: magenta`,[u_.NormalWeight]:``,[u_.Plain]:``,[u_.Reset]:``,[u_.Success]:`color: green`,[u_.Warning]:`color: orange`})}})}(),f_={[u_.Bold]:{colors:[d_.bold],logType:l_.Standard},[u_.Debug]:{colors:[d_.debug],logType:l_.Standard},[u_.Faint]:{colors:[d_.faint],logType:l_.Standard},[u_.Info]:{colors:[d_.info],logType:l_.Standard},[u_.Mutate]:{colors:[d_.mutate,d_.bold],logType:l_.Standard},[u_.NormalWeight]:{colors:[d_.normalWeight],logType:l_.Standard},[u_.Plain]:{colors:[],logType:l_.Standard},[u_.Reset]:{colors:[d_.reset],logType:l_.Standard},[u_.Success]:{colors:[d_.success,d_.bold],logType:l_.Standard},[u_.Error]:{colors:[d_.error,d_.bold],logType:l_.Error},[u_.Warning]:{colors:[d_.warning],logType:l_.Error}};function p_({value:e,prefix:t}){return String(e).startsWith(t)?String(e):`${t}${String(e)}`}function m_({value:e,prefix:t}){return e.startsWith(t)?e.slice(t.length):e}function h_(e,t){try{let n=!1,r=_g(e).map(([r,i])=>{let a=t(r,i,e);if(a instanceof Promise)return n=!0,a;if(a)return[a.key,a.value]}).filter(M.isTruthy);return n?new Promise(async(e,t)=>{try{e(vg(yg(await Promise.all(r),e=>{if(e)return Array.isArray(e)?e:[e.key,e.value]},M.isTruthy)))}catch(e){t(w(e))}}):vg(r)}catch(e){throw w(e)}}function g_(e,t){return h_(e,(n,r)=>{let i=r,a=t(r,e);return a instanceof Promise?a.then(e=>({key:i,value:e})):{key:i,value:a}})}function __(e,...t){let n={...e};return t.forEach(e=>{e&&_g(e).forEach(([e,t])=>{t!=null&&(e===`__proto__`?he(n,e,t):n[e]=t)})}),n}function v_(e){return y_({value:e,suffix:`px`})}function y_({value:e,suffix:t}){return String(e).endsWith(t)?String(e):`${String(e)}${t}`}function b_({value:e,suffix:t}){return e.endsWith(t)?e.slice(0,Math.max(0,e.length-t.length)):e}var x_=await async function(){return await Se({async[be.Node](){let{inspect:e}=await c_(async()=>{let{inspect:e}=await import(`node:util`);return{inspect:e}},[]);return({args:t,colorKey:n,options:r})=>{let i=t.map(t=>typeof t==`string`?t:e(t));return{text:[r.omitColors?``:r.colorConfig[n].colors.join(``),i.join(`
`),r.omitColors?``:r.colorConfig[u_.Reset].colors.join(``)].join(``),css:void 0}}},[be.Web](){return({args:e,colorKey:t,options:n})=>{let r=n.omitColors?void 0:yg(n.colorConfig[t].colors,e=>b_({value:e,suffix:`;`}),M.isTruthy).join(`; `);return{text:[e.map(e=>typeof e==`string`?e:e instanceof Error?C(e):y(e)).join(`
`),n.omitColors?``:n.colorConfig[u_.Reset].colors.join(``)].join(``),css:r}}}})}(),S_={colorConfig:f_,omitColors:!1},C_=w_({[l_.Error](){},[l_.Standard](){}});function w_(e,t){let n=__(S_,t),r=g_(u_,t=>(...r)=>function(t){e[n.colorConfig[t.colorKey].logType](x_({...t,options:n}))}({args:r,colorKey:t}));return{...r,if(e){return e?r:C_}}}var T_=w_(xe(be.Node)?{[l_.Error]({text:e}){process.stderr.write(e+`
`)},[l_.Standard]({text:e}){process.stdout.write(e+`
`)}}:{[l_.Error]({text:e,css:t}){console.error(p_({value:e,prefix:`%c`}),t)},[l_.Standard]({text:e,css:t}){console.log(p_({value:e,prefix:`%c`}),t)}});function E_(e,{digits:t}){if(t==null)return e;let n=10**t,r=e*n;return Number((Math.round(r)/n).toFixed(t))}function e1({searchIn:e,searchFor:t,caseSensitive:n,includeLength:r}){let i=of(cf(t,{caseSensitive:n}),`g`),a=[],o=[];return e.replace(i,(...n)=>{let r=n[n.length-2];if(typeof r!=`number`)throw TypeError(`Match index "${r}" is not a number. Searching for "${t}" in "${e}".`);let i=n[0];if(typeof i!=`string`)throw TypeError(`regExpMatch should've been a string but was ${typeof i}!`);o.push({index:r,length:i.length}),a.push(r);let s=n[0];if(typeof s!=`string`)throw TypeError(`Original match when searching for "${t}" in "${e}" at index ${r} is not a string.`);return s}),r?o:a}function t1(e,t,{caseSensitive:n}){let r=e1({searchIn:e,searchFor:t,caseSensitive:n,includeLength:!0}),i=cf(t,{caseSensitive:n});return e.split(i).flatMap((t,n)=>{let i=r[n];return i?[t,e.slice(i.index,i.index+i.length)]:[t]})}function n1({value:e,splitter:t}){return e.split(t)}function r1(e,t){let{min:n,max:r}=Ed(t);if(t.takeOverflow){let t=r-n+1,i=(e-n)%t;return i<0?n+t+i:n+i}return e>r?n:e<n?r:e}function i1(e){return e}function a1(e,t){let n=!1,r=tt(e).reduce((r,i)=>{let a=t(i,e[i],e);return a instanceof Promise&&(n=!0),i===`__proto__`?he(r,i,a):r[i]=a,r},{});return n?new Promise(async(e,t)=>{try{await Promise.all(tt(r).map(async e=>{r[e]=await r[e]})),e(r)}catch(e){t(w(e))}}):r}function o1(e,t){return vg(_g(e).filter(([n,r])=>t(n,r,e)))}function s1(e,t){return o1(e,e=>!t.includes(e))}function c1(e){return tt(e).map(t=>e[t])}function l1(e,{keepNewLines:t}={}){return t?e.trim().replaceAll(/[^\S\r\n]+/g,` `).replaceAll(/[^\S\r\n]?\n+[^\S\r\n]?/g,`
`):e.trim().replaceAll(/\s+/g,` `)}var u1=`abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`.split(``);function d1(e=16){let t=``;for(let n=0;n<e;n++){let e=Tg({min:0,max:u1.length-1});t+=u1[e]}return t}var f1;{let e=f1||={};e.Upper=`upper`,e.Lower=`lower`}var p1={firstLetterCase:f1.Lower};function m1(e,t){if(!e.length)return``;let n=e[0];return(t===f1.Upper?n.toUpperCase():n.toLowerCase())+e.slice(1)}function h1(e,t={}){let n=e.toLowerCase();return n.length?m1(n.replace(/^-+/,``).replace(/-{2,}/g,`-`).replace(/-(?:.|$)/g,e=>{let t=e[1];return t?t.toUpperCase():``}),__(p1,t).firstLetterCase):``}function g1(e,t=`and`){if(e.length<2)return e.join(``);let n=e.length>2?`, `:` `;return`${e.slice(0,-1).join(n)}${n}${t} ${e[e.length-1]}`}function _1({value:e,wrapper:t}){return p_({value:y_({value:e,suffix:t}),prefix:t})}function v1(){return function(e){return class extends CustomEvent{static type=e;constructor(t){super(e,{bubbles:!0,composed:!0,...t})}}}}function y1(e,t){let n=t??Event;return class extends n{static type=e;constructor(t){super(e,{bubbles:!0,composed:!0,...t})}}}var b1=class{listeners={};universalListeners=new Map;getListenerCount(){return c1(this.listeners).map(e=>e.size||0).reduce((e,t)=>e+t,0)+this.universalListeners.size}listenToAll(e,t={}){let n=()=>this.universalListeners.delete(e)||!1;return this.universalListeners.set(e,{listener:function(r,i){t.once&&n(),e(r,i)},removeListener:n}),n}removeUniversalListener(e){return!!this.universalListeners.get(e)?.removeListener()}listen(e,t,n={}){let r=M.isString(e)?e:e.type,i=()=>this.listeners[r]?.delete(t)||!1;return gg(this.listeners,r,()=>new Map).set(t,{listener:function(e,r){n.once&&i(),t(e,r)},removeListener:i}),i}removeListener(e,t){let n=M.isString(e)?e:e.type,r=this.listeners[n];if(!r)return!1;let i=r.get(t);return i?i.removeListener():!1}dispatch(e){let t=this.listeners[e.type];e.target??Object.defineProperty(e,"target",{writable:!1,value:this});let n=t?.size||0;return t?.forEach(t=>{t.listener(e,t.removeListener)}),this.universalListeners.forEach(t=>{t.listener(e,t.removeListener)}),n+this.universalListeners.size}removeAllListeners(){let e=c1(this.listeners).reduce((e,t)=>{let n=t.size||0;return t.clear(),e+n},0)+this.universalListeners.size;return this.listeners={},this.universalListeners.clear(),e}destroy(){this.removeAllListeners()}},x1=class extends b1{};function S1(e,t,n,r){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)}function C1(e,t,n){return S1(globalThis,e,t,n)}function w1(e,t){let n=T1(e.title);return e.parent?[...w1(e.parent,!1),T1(e.parent.title)].concat(t?[n]:[]):t?[n]:[]}function T1(e){return l1(e).toLowerCase().replaceAll(/\s/g,`-`)}function E1({searchFor:e,searchIn:t}){return e.every((e,n)=>t[n]===e)}var e0=/[/?#&=]/;function t0(e){let t=e.match(e0);return e.trim()?T1(e)?t?Error(`Book page title has invalid character '${t[0]}'.`):void 0:Error(`Book page title resolved to empty breadcrumb.`):Error(`Cannot define an element-book page with an empty title.`)}var n0={[c.ElementExample](){return[]},[c.Page](e){return[t0(e.title),...pg(e.controls,e.title)].filter(M.isTruthy)},[c.Root](){return[]}},r0=`_isBookTreeNode`,i0=new Map;function a0(e,t){return o0(e)&&e.entry.entryType===t}function o0(e){return!!(M.hasKeys(e,[`_isBookTreeNode`,`entry`])&&e._isBookTreeNode)}function s0({entries:e,debug:t}){let n=function(e){return i0.get(e)}(e);if(n)return n;let r={[r0]:!0,entry:{entryType:c.Root,title:``,parent:void 0,errors:[],descriptionParagraphs:[]},urlBreadcrumb:``,fullUrlBreadcrumbs:[],children:{},manuallyAdded:!0};e.forEach(e=>l0({tree:r,newEntry:e,debug:t,manuallyAdded:!0}));let i={tree:r,flattenedNodes:d0(r)};return function(e,t){hg(i0,e,()=>t)}(e,i),t&&console.info(`element-book tree:`,r),i}function c0(e,t,n){if(!t.parent)return e;let r=u0(t,e);if(r)return r;n&&console.info(`parent of ${t.title} not found in tree; adding it now.`),l0({tree:e,newEntry:t.parent,debug:n,manuallyAdded:!1});let i=u0(t,e);if(!i)throw Error(`Failed to find node despite having just added it: ${w1(t,!1).join(` > `)}`);return i}function l0({tree:e,newEntry:t,debug:n,manuallyAdded:r}){let i=n0[t.entryType](t);t.errors.push(...i);let a=c0(e,t,n),o=T1(t.title),s=a.children[o];if(s){if(r){if(s.manuallyAdded){s.entry.errors.push(Error(`Cannot create duplicate '${o}'${a.urlBreadcrumb?` in parent '${a.urlBreadcrumb}'.`:``}`));return}s.manuallyAdded=!0}return}let l={[r0]:!0,children:{},urlBreadcrumb:o,fullUrlBreadcrumbs:[...a.fullUrlBreadcrumbs,o],entry:t,manuallyAdded:r};a.children[o]=l,function(e,t){return M.hasKey(e,`entryType`)&&e.entryType===t}(t,c.Page)&&Object.values(t.elementExamples).length&&Object.values(t.elementExamples).forEach(t=>l0({tree:e,newEntry:t,debug:n,manuallyAdded:r}))}function u0(e,t){let n=o0(e)?e.fullUrlBreadcrumbs.slice(0,-1):w1(e,!1);if(n.length)return n.reduce((e,t)=>{if(e)return e.children[t]},t)}function d0(e){return[e,...e.entry.errors.length?[]:Object.values(e.children).map(e=>d0(e))].flat()}function f0(e,t){return p0(e,[``,...t],void 0)}function p0(e,t,n){let r=t.slice(1),i=r[0];!i&&n&&(e.controls=n);let a=e.children[i||``],o=a&&p0(a,r,n);return{...e.controls,...o}}function m0(e,t,n){let r={...e};return p0(r,[``,...t],n),r}function h0(e,t){let n=t?.controls||(a0(e,c.Page)?a1(e.entry.controls,(e,t)=>t.initValue):{});return{children:a1(e.children,(e,n)=>h0(n,t?.children?.[n.urlBreadcrumb])),controls:n}}function g0(e){let t={...e,entryType:c.Page,useVerticalExamples:!!e.useVerticalExamples,elementExamples:{},descriptionParagraphs:e.descriptionParagraphs??[],controls:e.controls??{},errors:[]},n=new Set;return e.defineExamples&&e.defineExamples({defineExample(r){let i={...r,isVertical:t.useVerticalExamples,entryType:c.ElementExample,parent:t,descriptionParagraphs:r.descriptionParagraphs??[],errors:[n.has(r.title)&&Error(`Example title '${r.title}' in page '${e.title}' is already taken.`),t0(r.title)].filter(M.isTruthy)};n.add(r.title),t.elementExamples[T1(i.title)]=i}}),t}var _0;{let e=_0||={};e.Search=`search`,e.Book=`book`}function v0(e){return e[0]===_0.Book?``:e[1]?decodeURIComponent(e[1]):``}var y0={hash:void 0,paths:[_0.Book],search:void 0},b0=new class e{static cssPropertyDefinitionSupported=!!(globalThis.CSS&&globalThis.CSS.registerProperty);registry=new Map;constructor(){let t=e.cssPropertyDefinitionSupported?globalThis.CSS.registerProperty.bind(globalThis.CSS):void 0;t&&(globalThis.CSS.registerProperty=e=>(b0.registry.set(e.name,e),t(e)))}canRegisterCssProperty(t){return e.cssPropertyDefinitionSupported&&!this.registry.has(t)}registerProperty(e){if(!this.canRegisterCssProperty(e.name))return!1;try{return globalThis.CSS.registerProperty(e),!0}catch(t){throw T(t,`Failed to define CSS var: ${y(e,4)}

`)}}},x0=globalThis,S0=x0.ShadowRoot&&(x0.ShadyCSS===void 0||x0.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,C0=Symbol(),w0=new WeakMap,T0=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==C0)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(S0&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=w0.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&w0.set(t,e))}return e}toString(){return this.cssText}},N=e=>new T0(typeof e==`string`?e:e+``,void 0,C0),E0=(e,...t)=>new T0(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,C0),ev=(e,t)=>{if(S0)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=x0.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},tv=S0?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return N(t)})(e):e,{is:nv,defineProperty:rv,getOwnPropertyDescriptor:iv,getOwnPropertyNames:av,getOwnPropertySymbols:ov,getPrototypeOf:sv}=Object,cv=globalThis,lv=cv.trustedTypes,uv=lv?lv.emptyScript:``,dv=cv.reactiveElementPolyfillSupport,fv=(e,t)=>e,pv={toAttribute(e,t){switch(t){case Boolean:e=e?uv:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},mv=(e,t)=>!nv(e,t),hv={attribute:!0,type:String,converter:pv,reflect:!1,useDefault:!1,hasChanged:mv};Symbol.metadata??=Symbol(`metadata`),cv.litPropertyMetadata??=new WeakMap;var gv=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=hv){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&rv(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=iv(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??hv}static _$Ei(){if(this.hasOwnProperty(fv(`elementProperties`)))return;let e=sv(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(fv(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(fv(`properties`))){let e=this.properties,t=[...av(e),...ov(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(tv(e))}else e!==void 0&&t.push(tv(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ev(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?pv:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?pv:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??mv)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{(e=this.shouldUpdate(t))?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};gv.elementStyles=[],gv.shadowRootOptions={mode:`open`},gv[fv(`elementProperties`)]=new Map,gv[fv(`finalized`)]=new Map,dv?.({ReactiveElement:gv}),(cv.reactiveElementVersions??=[]).push(`2.1.2`);var _v=globalThis,vv=e=>e,yv=_v.trustedTypes,bv=yv?yv.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,xv=`$lit$`,Sv=`lit$${Math.random().toFixed(9).slice(2)}$`,Cv=`?`+Sv,wv=`<${Cv}>`,Tv=document,Ev=()=>Tv.createComment(``),ey=e=>e===null||typeof e!=`object`&&typeof e!=`function`,ty=Array.isArray,ny=e=>ty(e)||typeof e?.[Symbol.iterator]==`function`,ry=`[ 	
\f\r]`,iy=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ay=/-->/g,oy=/>/g,sy=RegExp(`>|${ry}(?:([^\\s"'>=/]+)(${ry}*=${ry}*(?:[^ 	
\r"'\`<>=]|("|')|))|$)`,`g`),cy=/'/g,ly=/"/g,uy=/^(?:script|style|textarea|title)$/i,dy=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),fy=Symbol.for(`lit-noChange`),P=Symbol.for(`lit-nothing`),py=new WeakMap,my=Tv.createTreeWalker(Tv,129);function hy(e,t){if(!ty(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return bv===void 0?t:bv.createHTML(t)}var gy=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=iy;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,(c=o.exec(n))!==null);)u=o.lastIndex,o===iy?c[1]===`!--`?o=ay:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=sy):(uy.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=sy):o=oy:o===sy?c[0]===`>`?(o=i??iy,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?sy:c[3]===`"`?ly:cy):o===ly||o===cy?o=sy:o===ay||o===oy?o=iy:(o=sy,i=void 0);let d=o===sy&&e[t+1].startsWith(`/>`)?` `:``;a+=o===iy?n+wv:l>=0?(r.push(s),n.slice(0,l)+xv+n.slice(l)+Sv+d):n+Sv+(l===-2?t:d)}return[hy(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},_y=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=gy(t,n);if(this.el=e.createElement(l,r),my.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=my.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(xv)){let t=u[o++],n=i.getAttribute(e).split(Sv),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?Sy:r[1]===`?`?Cy:r[1]===`@`?wy:xy}),i.removeAttribute(e)}else e.startsWith(Sv)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(uy.test(i.tagName)){let e=i.textContent.split(Sv),t=e.length-1;if(t>0){i.textContent=yv?yv.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],Ev()),my.nextNode(),c.push({type:2,index:++a});i.append(e[t],Ev())}}}else if(i.nodeType===8){if(i.data===Cv)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(Sv,e+1))!==-1;)c.push({type:7,index:a}),e+=Sv.length-1}}a++}}static createElement(e,t){let n=Tv.createElement(`template`);return n.innerHTML=e,n}};function vy(e,t,n=e,r){if(t===fy)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=ey(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e))._$AT(e,n,r),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=vy(e,i._$AS(e,t.values),i,r)),t}var yy=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??Tv).importNode(t,!0);my.currentNode=r;let i=my.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new by(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new Ty(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=my.nextNode(),a++)}return my.currentNode=Tv,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},by=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=P,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=vy(this,e,t),ey(e)?e===P||e==null||e===``?(this._$AH!==P&&this._$AR(),this._$AH=P):e!==this._$AH&&e!==fy&&this._(e):e._$litType$===void 0?e.nodeType===void 0?ny(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==P&&ey(this._$AH)?this._$AA.nextSibling.data=e:this.T(Tv.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=_y.createElement(hy(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new yy(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=py.get(e.strings);return t===void 0&&py.set(e.strings,t=new _y(e)),t}k(t){ty(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(Ev()),this.O(Ev()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=vv(e).nextSibling;vv(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},xy=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=P,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=P}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=vy(this,e,t,0),(a=!ey(e)||e!==this._$AH&&e!==fy)&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)(s=vy(this,r[n+o],t,o))===fy&&(s=this._$AH[o]),a||=!ey(s)||s!==this._$AH[o],s===P?e=P:e!==P&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===P?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},Sy=class extends xy{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===P?void 0:e}},Cy=class extends xy{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==P)}},wy=class extends xy{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=vy(this,e,t,0)??P)===fy)return;let n=this._$AH,r=e===P&&n!==P||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==P&&(n===P||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Ty=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){vy(this,e)}},Ey={M:xv,P:Sv,A:Cv,C:1,L:gy,R:yy,D:ny,V:vy,I:by,H:xy,N:Cy,U:wy,B:Sy,F:Ty};(0,_v.litHtmlPolyfillSupport)?.(_y,by),(_v.litHtmlVersions??=[]).push(`3.3.3`);var e2=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new by(t.insertBefore(Ev(),e),e,void 0,n??{})}return i._$AI(e),i},t2=globalThis,n2=class extends gv{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=e2(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return fy}};n2._$litElement$=!0,n2.finalized=!0,t2.litElementHydrateSupport?.({LitElement:n2}),(0,t2.litElementPolyfillSupport)?.({LitElement:n2}),(t2.litElementVersions??=[]).push(`4.2.2`);function r2({onElement:e,toValue:t,forCssVar:n}){e.style.setProperty(String(n.name),String(t))}function i2(e,t=document.head){if(e.match(/\s/))throw Error(`Cannot use a style key with white space in it: '${e}'`);let n=t.querySelector(`style#${e}`);if(n instanceof HTMLStyleElement)return n;{let n=globalThis.document.createElement(`style`);return n.id=e,t.append(n),n}}function a2(e,t,n=document.head){let r=i2(t,n);return r.textContent=`:root {
    ${_g(e).flatMap(([e,t])=>t==null||t===``?[]:[`    ${p_({value:e,prefix:`--`})}: ${t};`]).join(`
    `)}
}`,r}var o2;{let e=o2||={};e.Url=`<url>`,e.TransformList=`<transform-list>`,e.TransformFunction=`<transform-function>`,e.Time=`<time>`,e.String=`<string>`,e.Resolution=`<resolution>`,e.Percentage=`<percentage>`,e.Number=`<number>`,e.LengthPercentage=`<length-percentage>`,e.Length=`<length>`,e.Integer=`<integer>`,e.Image=`<image>`,e.CustomIdent=`<custom-ident>`,e.Color=`<color>`,e.Angle=`<angle>`,e.Any=`*`}var s2;{let e=s2||={};e.Space=`+`,e.Comma=`#`}function c2(e){return a1(e,(e,t)=>{l2(e);let n=t,r=M.isObject(n)&&!(n instanceof T0)&&M.lacksKey(n,`name`),i=M.isString(n)||M.isNumber(n)||n instanceof T0?String(n):String(n.default),a=M.isString(n)||M.isNumber(n)||n instanceof T0?String(n):String(`initialValue`in n&&n.initialValue||n.default),o=N(p_({value:e.replace(/^-+/,``),prefix:`--`})),s={name:o,value:E0`var(${o}, ${N(i)})`,syntax:M.isString(n)||M.isNumber(n)||n instanceof T0?o2.Any:u2(`syntax`in n?n.syntax:void 0),default:i},c=String(s.name);if(!a)throw Error(`Initial value for CSS var ${c} cannot be empty.`);return r&&b0.registerProperty({inherits:!0,name:c,initialValue:a,syntax:s.syntax})&&globalThis.document?.documentElement&&r2({forCssVar:s,onElement:globalThis.document.documentElement,toValue:i}),s})}function l2(e){try{if(!M.isString(e))throw TypeError(`Must be string.`);if(!e.includes(`-`))throw Error(`Must have at least one dash (-).`);if(e.toLowerCase()!==e)throw Error(`Must be lowercase.`)}catch(t){throw Error(at(`Invalid CSS var name.`,t,`Got '${y(e)}'`),{cause:t})}}function u2(e){return e?M.isString(e)?e:e.union?e.union.map(e=>u2(e)).join(` | `):e.list?`${u2(e.list.values)}${e.list.separator}`:e.raw:o2.Any}var d2=c2({"element-book-nav-hover-background-color":`magenta`,"element-book-nav-hover-foreground-color":`magenta`,"element-book-nav-active-background-color":`magenta`,"element-book-nav-active-foreground-color":`magenta`,"element-book-nav-selected-background-color":`magenta`,"element-book-nav-selected-foreground-color":`magenta`,"element-book-accent-icon-color":`magenta`}),f2={nav:{hover:{background:d2[`element-book-nav-hover-background-color`],foreground:d2[`element-book-nav-hover-foreground-color`]},active:{background:d2[`element-book-nav-active-background-color`],foreground:d2[`element-book-nav-active-foreground-color`]},selected:{background:d2[`element-book-nav-selected-background-color`],foreground:d2[`element-book-nav-selected-foreground-color`]}},accent:{icon:d2[`element-book-accent-icon-color`]}};function p2(e,t){g2(e,t,f2)}function m2(e){return M.hasKey(e,`_$cssResult$`)}function h2(e){return M.hasKeys(e,[`name`,`value`,`default`])&&M.isString(e.default)&&m2(e.name)&&m2(e.value)}function g2(e,t,n){Object.entries(t).forEach(([t,r])=>{let i=n[t];if(!i)throw Error(`no nestedCssVar at key '${t}'`);if(m2(r)){if(!h2(i))throw Error(`got a CSS result at '${t}' but no CSS var`);r2({forCssVar:i,onElement:e,toValue:String(r)})}else{if(h2(i))throw Error(`got no CSS result at '${t}' but did find a CSS var`);g2(e,r,i)}})}function _2(e,t){let n=e.length,r,i,a=!1,o=!1;Array.isArray(e[0])?r=e:(r=[e],n=r.length,a=!0),Array.isArray(t[0])?i=t:(i=t.length>0?t.map(e=>[e]):[[]],o=!0);let s=i[0].length,c=i[0].map((e,t)=>i.map(e=>e[t])),l=r.map(e=>c.map(t=>{let n=0;if(!Array.isArray(e)){for(let r of t)n+=e*r;return n}for(let r=0;r<e.length;r++)n+=e[r]*(t[r]||0);return n}));return n===1&&a&&(l=l[0]),s===1&&o?n===1&&a?l[0]:l.map(e=>e[0]):l}function v2(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function y2(e,t,n=[0,0,0]){let r=v2(e,t[0]),i=v2(e,t[1]),a=v2(e,t[2]);return n[0]=r,n[1]=i,n[2]=a,n}var b2=e({bisectLeft:()=>s4,clamp:()=>r4,copySign:()=>i4,diag:()=>l4,interpolate:()=>e4,interpolateInv:()=>t4,inv:()=>h4,isInstance:()=>c4,isNone:()=>w2,isString:()=>x2,lu:()=>u4,mapRange:()=>n4,multiplyMatrices:()=>_2,multiply_v3_m3x3:()=>y2,serializeNumber:()=>C2,skipNone:()=>T2,solve:()=>g4,spow:()=>a4,toPrecision:()=>E2,type:()=>S2,zdiv:()=>o4});function x2(e){return S2(e)===`string`}function S2(e){return(Object.prototype.toString.call(e).match(/^\[object\s+(.*?)\]$/)[1]||``).toLowerCase()}function C2(e,{precision:t=16,unit:n}){return w2(e)?`none`:(e=+E2(e,t))+(n??``)}function w2(e){return e===null}function T2(e){return w2(e)?0:e}function E2(e,t){if(e===0)return 0;let n=~~e,r=0;n&&t&&(r=~~Math.log10(Math.abs(n))+1);let i=10**(t-r);return Math.floor(e*i+.5)/i}function e4(e,t,n){return w2(e)||isNaN(e)?t:w2(t)||isNaN(t)?e:e+(t-e)*n}function t4(e,t,n){return(n-e)/(t-e)}function n4(e,t,n){return!e||!t||e===t||e[0]===t[0]&&e[1]===t[1]||isNaN(n)||n===null?n:e4(t[0],t[1],t4(e[0],e[1],n))}function r4(e,t,n){return Math.max(Math.min(n,t),e)}function i4(e,t){return Math.sign(e)===Math.sign(t)?e:-e}function a4(e,t){return i4(Math.abs(e)**t,e)}function o4(e,t){return t===0?0:e/t}function s4(e,t,n=0,r=e.length){for(;n<r;){let i=n+r>>1;e[i]<t?n=i+1:r=i}return n}function c4(e,t){if(e instanceof t)return!0;let n=t.name;for(;e;){let t=Object.getPrototypeOf(e),r=t?.constructor?.name;if(r===n)return!0;if(!r||r===`Object`)return!1;e=t}return!1}function l4(e){let t=e.length,n=[];for(let r=0;r<t;r++){n[r]=[];for(let i=0;i<t;i++)n[r][i]=r===i?e[r]:0}return n}function u4(e,{pIndices:t=!1}={}){let n,r,i,a,o=e.length;t?(n=Array.from({length:o},(e,t)=>t),i=l4(Array(o).fill(1))):(r=l4(Array(o).fill(1)),i=structuredClone(r)),a=structuredClone(e);for(let e=0;e<o-1;e++){let s=e,c=Math.abs(a[e][e]);for(let t=e+1;t<o;t++){let n=Math.abs(a[t][e]);n>c&&(s=t,c=n)}if(s!=e){if([a[e],a[s]]=[a[s],a[e]],t?[n[e],n[s]]=[n[s],n[e]]:[r[e],r[s]]=[r[s],r[e]],e)for(let t=0;t<e;t++)[i[e][t],i[s][t]]=[i[s][t],i[e][t]]}else if(!c)continue;for(let t=e+1;t<o;t++){let n=a[t][e]/a[e][e];for(let r=e;r<o;r++)a[t][r]+=-a[e][r]*n,i[t][r]+=i[e][r]*n}}return t?[n,i,a]:[r,i,a]}function d4(e,t,n){for(let r=0;r<n;r++){let i=t[r];for(let a=0;a<r;a++)for(let o=0;o<n;o++)i[o]-=e[r][a]*t[a][o];for(let t=0;t<n;t++)i[t]/=e[r][r]}return t}function f4(e,t,n){for(let i=n-1;i>-1;i--){let a=t[i];for(let o=i+1;o<n;o++)for(var r=0;r<n;r++)a[r]-=e[i][o]*t[o][r];for(let r=0;r<n;r++)t[i][r]/=e[i][i]}return t}function p4(e,t,n){for(let r=0;r<n;r++){let n=t[r];for(let i=0;i<r;i++)n-=e[r][i]*t[i];t[r]=n/e[r][r]}return t}function m4(e,t,n){for(let r=n-1;r>-1;r--){let i=t[r];for(let a=r+1;a<n;a++)i-=e[r][a]*t[a];t[r]=i/e[r][r]}return t}function h4(e){let[t,n,r]=u4(e),i=n.length;if(n.map((e,t)=>e[t]*r[t][t]).reduce((e,t)=>e*t,1)===0)throw Error(`Matrix is singular`);return f4(r,d4(n,t,i),i)}function g4(e,t){let[n,r,i]=u4(e,{pIndices:!0}),a=r.length;if(r.map((e,t)=>e[t]*i[t][t]).reduce((e,t)=>e*t,1)===0)throw Error(`Matrix is singular`);return m4(i,p4(r,n.map(e=>t[e]),a),a)}var _4=new class{add(e,t,n){if(typeof arguments[0]!=`string`)for(var e in arguments[0])this.add(e,arguments[0][e],arguments[1]);else(Array.isArray(e)?e:[e]).forEach(function(e){this[e]=this[e]||[],t&&this[e][n?`unshift`:`push`](t)},this)}run(e,t){this[e]=this[e]||[],this[e].forEach(function(e){e.call(t&&t.context?t.context:t,t)})}},v4={gamut_mapping:`css`,precision:5,deltaE:`76`,verbose:!0,warn:function(e){this.verbose&&globalThis?.console?.warn?.(e)}},y4=class{type;coordMeta;coordRange;range;constructor(e,t){if(typeof e==`object`&&(this.coordMeta=e),t&&(this.coordMeta=t,this.coordRange=t.range??t.refRange),typeof e==`string`){let t=e.trim().match(/^(?<type><[a-z]+>)(\[(?<min>-?[.\d]+),\s*(?<max>-?[.\d]+)\])?$/);if(!t)throw TypeError(`Cannot parse ${e} as a type definition.`);this.type=t.groups.type;let{min:n,max:r}=t.groups;(n||r)&&(this.range=[+n,+r])}}get computedRange(){return this.range?this.range:this.type===`<percentage>`?this.percentageRange():this.type===`<angle>`?[0,360]:null}get unit(){return this.type===`<percentage>`?`%`:this.type===`<angle>`?`deg`:``}resolve(e){if(this.type===`<angle>`)return e;let t=this.computedRange,n=this.coordRange;return this.type===`<percentage>`&&(n??=this.percentageRange()),n4(t,n,e)}serialize(e,t){let n=this.type===`<percentage>`?this.percentageRange(100):this.computedRange,r=this.unit;return e=n4(this.coordRange,n,e),C2(e,{unit:r,precision:t})}toString(){let e=this.type;if(this.range){let[t=``,n=``]=this.range;e+=`[${t},${n}]`}return e}percentageRange(e=1){let t;return t=this.coordMeta&&this.coordMeta.range||this.coordRange&&this.coordRange[0]>=0?[0,1]:[-1,1],[t[0]*e,t[1]*e]}static get(e,t){return c4(e,this)?e:new this(e,t)}},b4=Symbol(`instance`),x4=class e{type;name;spaceCoords;coords;id;alpha;constructor(e,t=e.space){e[b4]=this,this.type=`function`,this.name=`color`,Object.assign(this,e),this.space=t,this.type!==`custom`&&(this.spaceCoords=Object.values(t.coords),this.coords||=this.spaceCoords.map(e=>{let t=[`<number>`,`<percentage>`];return e.type===`angle`&&t.push(`<angle>`),t}),this.coords=this.coords.map((e,t)=>{let n=this.spaceCoords[t];return typeof e==`string`&&(e=e.trim().split(/\s*\|\s*/)),e.map(e=>y4.get(e,n))}))}serializeCoords(e,t,n){return n=e.map((e,t)=>y4.get(n?.[t]??this.coords[t][0],this.spaceCoords[t])),e.map((e,r)=>n[r].serialize(e,t))}coerceCoords(e,t){return Object.entries(this.space.coords).map(([n,r],i)=>{let a=e[i];if(w2(a)||isNaN(a))return a;let o=t[i],s=this.coords[i].find(e=>e.type==o);if(!s){let e=r.name||n;throw TypeError(`${o??a?.raw??a} not allowed for ${e} in ${this.name}()`)}return a=s.resolve(a),s.range&&(t[i]=s.toString()),a})}canSerialize(){return this.type===`function`||this.serialize}parse(e){return null}static get(t,...n){return!t||c4(t,this)?t:t[b4]?t[b4]:new e(t,...n)}},S4={D50:[.3457/.3585,1,.2958/.3585],D65:[.3127/.329,1,.3583/.329]};function C4(e){return Array.isArray(e)?e:S4[e]}function w4(e,t,n,r={}){if(e=C4(e),t=C4(t),!e||!t)throw TypeError(`Missing white point to convert ${e?``:`from`}${!e&&!t?`/`:``}${t?``:`to`}`);if(e===t)return n;let i={W1:e,W2:t,XYZ:n,options:r};if(_4.run(`chromatic-adaptation-start`,i),i.M||(i.W1===S4.D65&&i.W2===S4.D50?i.M=[[1.0479297925449969,.022946870601609652,-.05019226628920524],[.02962780877005599,.9904344267538799,-.017073799063418826],[-.009243040646204504,.015055191490298152,.7518742814281371]]:i.W1===S4.D50&&i.W2===S4.D65&&(i.M=[[.955473421488075,-.02309845494876471,.06325924320057072],[-.0283697093338637,1.0099953980813041,.021041441191917323],[.012314014864481998,-.020507649298898964,1.330365926242124]])),_4.run(`chromatic-adaptation-end`,i),i.M)return y2(i.XYZ,i.M);throw TypeError(`Only Bradford CAT with white points D50 and D65 supported for now.`)}function T4(e,t){let n={str:String(e)?.trim(),options:t};if(_4.run(`parse-start`,n),n.color)return n.color;n.parsed=n3(n.str);let r,i=n.options?n.options.parseMeta??n.options.meta:null;if(n.parsed){let t=n.parsed.name,a,o,s=n.parsed.args,c=s.map((e,t)=>n.parsed.argMeta[t]?.type);if(t===`color`){let r=s.shift();c.shift();let i=r.startsWith(`--`)?r.substring(2):`--${r}`,l=[r,i];if(!(a=F.findFormat({name:t,id:l,type:`function`}))){let t,a=r in F.registry?r:i;if(a in F.registry){let n=F.registry[a].formats?.color?.id;n&&(t=`Did you mean ${e.replace(`color(`+r,`color(`+n)}?`)}throw TypeError(`Cannot parse ${n.str}. `+(t??`Missing a plugin?`))}o=a.space,a.id.startsWith(`--`)&&!r.startsWith(`--`)&&v4.warn(`${o.name} is a non-standard space and not currently supported in the CSS spec. Use prefixed color(${a.id}) instead of color(${r}).`),r.startsWith(`--`)&&!a.id.startsWith(`--`)&&v4.warn(`${o.name} is a standard space and supported in the CSS spec. Use color(${a.id}) instead of prefixed color(${r}).`)}else a=F.findFormat({name:t,type:`function`}),o=a.space;i&&Object.assign(i,{format:a,formatId:a.name,types:c,commas:n.parsed.commas});let l=1;n.parsed.lastAlpha&&(l=n.parsed.args.pop(),i&&(i.alphaType=c.pop()));let u=a.coords.length;if(s.length!==u)throw TypeError(`Expected ${u} coordinates for ${o.id} in ${n.str}), got ${s.length}`);s=a.coerceCoords(s,c),r={spaceId:o.id,coords:s,alpha:l}}else e:for(let e of F.all)for(let t in e.formats){let a=e.formats[t];if(a.type!==`custom`||a.test&&!a.test(n.str))continue;let o=e.getFormat(a),s=o.parse(n.str);if(s){i&&Object.assign(i,{format:o,formatId:t}),r=s;break e}}if(!r)throw TypeError(`Could not parse ${e} as a color. Missing a plugin?`);return r.alpha=w2(r.alpha)?r.alpha:r.alpha===void 0?1:r4(0,r.alpha,1),r}var E4={"%":.01,deg:1,grad:.9,rad:180/Math.PI,turn:360},e3={function:/^([a-z]+)\(((?:calc\(NaN\)|.)+?)\)$/i,number:/^([-+]?(?:[0-9]*\.)?[0-9]+(e[-+]?[0-9]+)?)$/i,unitValue:RegExp(`(${Object.keys(E4).join(`|`)})$`),singleArgument:/\/?\s*(none|NaN|calc\(NaN\)|[-+\w.]+(?:%|deg|g?rad|turn)?)/g};function t3(e){let t={},n=e.match(e3.unitValue)?.[0],r=t.raw=e;return n?(t.type=n===`%`?`<percentage>`:`<angle>`,t.unit=n,t.unitless=Number(r.slice(0,-n.length)),r=t.unitless*E4[n]):e3.number.test(r)?(r=Number(r),t.type=`<number>`):r===`none`?r=null:r===`NaN`||r===`calc(NaN)`?(r=NaN,t.type=`<number>`):t.type=`<ident>`,{value:r,meta:t}}function n3(e){if(!e)return;e=e.trim();let t=e.match(e3.function);if(t){let e=[],n=[],r=!1,i=t[1].toLowerCase(),a=t[2].replace(e3.singleArgument,(t,a)=>{let{value:o,meta:s}=t3(a);return(t.startsWith(`/`)||i!==`color`&&e.length===3)&&(r=!0),e.push(o),n.push(s),``});return{name:i,args:e,argMeta:n,lastAlpha:r,commas:a.includes(`,`),rawName:t[1],rawArgs:t[2]}}}function r3(e,t){if(Array.isArray(e))return e.map(e=>r3(e,t));if(!e)throw TypeError(`Empty color reference`);x2(e)&&(e=T4(e,t));let n=e.space||e.spaceId;return typeof n==`string`&&(e.space=F.get(n)),e.alpha===void 0&&(e.alpha=1),e}var i3=75e-6,F=class e{constructor(t){this.id=t.id,this.name=t.name,this.base=t.base?e.get(t.base):null,this.aliases=t.aliases,this.displaySpaces=t.displaySpaces?.map(t=>e.get(t)),this.bases=[];for(let e=this.base;e;e=e.base)this.bases.push(e);t.rgbGamut&&(this.rgbGamut=t.rgbGamut),t.linearGamut&&(this.linearGamut=t.linearGamut),this.base&&(t.fromBase&&(this.fromBase=t.fromBase),t.toBase&&(this.toBase=t.toBase));let n=t.coords??this.base.coords;for(let e in n)`name`in n[e]||(n[e].name=e);this.coords=n;let r=t.white??this.base.white??`D65`;this.white=C4(r),this.formats=t.formats??{};for(let e in this.formats){let t=this.formats[e];t.type||=`function`,t.name||=e}this.formats.color?.id||(this.formats.color={...this.formats.color??{},id:t.cssId||this.id}),this.gamutSpace=t.gamutSpace?t.gamutSpace===`self`?this:e.get(t.gamutSpace):this.isPolar?this.base:this,this.gamutSpace.isUnbounded&&(this.inGamut=(e,t)=>!0),this.M=t.M??{},this.referred=t.referred,Object.defineProperty(this,"path",{value:a3(this).reverse(),writable:!1,enumerable:!0,configurable:!0}),_4.run(`colorspace-init-end`,this)}inGamut(e,{epsilon:t=i3}={}){if(!this.equals(this.gamutSpace))return e=this.to(this.gamutSpace,e),this.gamutSpace.inGamut(e,{epsilon:t});let n=Object.values(this.coords);return e.every((e,r)=>{let i=n[r];if(i.type!==`angle`&&i.range){if(w2(e))return!0;let[n,r]=i.range;return(n===void 0||e>=n-t)&&(r===void 0||e<=r+t)}return!0})}get isUnbounded(){return Object.values(this.coords).every(e=>!(`range`in e))}get cssId(){return this.formats?.color?.id||this.id}get hueId(){for(let e in this.coords)if(this.coords[e].type===`angle`)return e;return null}get hueIndex(){return Object.keys(this.coords).findIndex(e=>this.coords[e].type===`angle`)}get isPolar(){return this.hueId!==null}getFormat(e){if(!e)return null;e==="default"?e=Object.values(this.formats)[0]:typeof e==`string`&&(e=this.formats[e]);let t=x4.get(e,this);return t!==e&&e.name in this.formats&&(this.formats[e.name]=t),t}equals(e){return e?this===e||this.id===e||this.id===e.id:!1}to(t,n){if(arguments.length===1){let e=r3(t);[t,n]=[e.space,e.coords]}if(t=e.get(t),this.equals(t))return n;n=n.map(e=>w2(e)?0:e);let r=this.path,i=t.path,a,o;for(let e=0;e<r.length&&r[e].equals(i[e]);e++)a=r[e],o=e;if(!a)throw Error(`Cannot convert between color spaces ${this} and ${t}: no connection space was found`);for(let e=r.length-1;e>o;e--)n=r[e].toBase(n);for(let e=o+1;e<i.length;e++)n=i[e].fromBase(n);return n}from(t,n){if(arguments.length===1){let e=r3(t);[t,n]=[e.space,e.coords]}return(t=e.get(t)).to(this,n)}toString(){return`${this.name} (${this.id})`}getMinCoords(){let e=[];for(let t in this.coords){let n=this.coords[t],r=n.range||n.refRange;e.push(r?.min??0)}return e}static registry={};static get all(){return[...new Set(Object.values(e.registry))]}static register(e,t){if(arguments.length===1&&(t=arguments[0],e=t.id),t=this.get(t),this.registry[e]&&this.registry[e]!==t)throw Error(`Duplicate color space registration: '${e}'`);if(this.registry[e]=t,arguments.length===1&&t.aliases)for(let e of t.aliases)this.register(e,t);return t}static get(t,...n){if(!t||c4(t,this))return t;if(S2(t)===`string`){let n=e.registry[t.toLowerCase()];if(!n)throw TypeError(`No color space found with id = "${t}"`);return n}if(n.length)return e.get(...n);throw TypeError(`${t} is not a valid color space`)}static findFormat(t,n=e.all){if(!t)return null;typeof t==`string`&&(t={name:t});for(let e of n)for(let[n,r]of Object.entries(e.formats)){r.name??=n,r.type??=`function`;let i=(!t.name||r.name===t.name)&&(!t.type||r.type===t.type);if(t.id){let e=r.ids||[r.id],n=Array.isArray(t.id)?t.id:[t.id];i&&=n.some(t=>e.includes(t))}if(i){let t=x4.get(r,e);return t!==r&&(e.formats[r.name]=t),t}}return null}static resolveCoord(t,n){let r=S2(t),i,a;if(r===`string`?t.includes(`.`)?[i,a]=t.split(`.`):[i,a]=[,t]:Array.isArray(t)?[i,a]=t:(i=t.space,a=t.coordId),i=e.get(i),!(i||=n))throw TypeError(`Cannot resolve coordinate reference ${t}: No color space specified and relative references are not allowed here`);if((r=S2(a))===`number`||r===`string`&&a>=0){let e=Object.entries(i.coords)[a];if(e)return{space:i,id:e[0],index:a,...e[1]}}i=e.get(i);let o=a.toLowerCase(),s=0;for(let e in i.coords){let t=i.coords[e];if(e.toLowerCase()===o||t.name?.toLowerCase()===o)return{space:i,id:e,index:s,...t};s++}throw TypeError(`No "${a}" coordinate found in ${i.name}. Its coordinates are: ${Object.keys(i.coords).join(`, `)}`)}static DEFAULT_FORMAT={type:`functions`,name:`color`}};function a3(e){let t=[e];for(let n=e;n=n.base;)t.push(n);return t}var o3=new F({id:`xyz-d65`,name:`XYZ D65`,coords:{x:{refRange:[0,1],name:`X`},y:{refRange:[0,1],name:`Y`},z:{refRange:[0,1],name:`Z`}},white:`D65`,formats:{color:{ids:[`xyz-d65`,`xyz`]}},aliases:[`xyz`]}),s3=class extends F{constructor(e){e.coords||={r:{range:[0,1],name:`Red`},g:{range:[0,1],name:`Green`},b:{range:[0,1],name:`Blue`}},e.base||=o3;let t=e.toXYZ_M??e.M?.toXYZ,n=e.fromXYZ_M??e.M?.fromXYZ;e.referred??=`display`,super(e),t&&n&&(this.M.toXYZ=t,this.M.fromXYZ=n)}toBase(e){let t=y2(e,this.M.toXYZ);return this.white!==this.base.white&&(t=w4(this.white,this.base.white,t)),t}fromBase(e){return e=w4(this.base.white,this.white,e),y2(e,this.M.fromXYZ)}},c3=new F({id:`xyz-d50`,name:`XYZ D50`,white:`D50`,base:o3,fromBase:e=>w4(o3.white,`D50`,e),toBase:e=>w4(`D50`,o3.white,e)}),l3=216/24389,u3=24/116,d3=24389/27,f3=S4.D50,p3=new F({id:`lab`,name:`Lab`,coords:{l:{refRange:[0,100],name:`Lightness`},a:{refRange:[-125,125]},b:{refRange:[-125,125]}},white:f3,base:c3,fromBase(e){let t=e.map((e,t)=>e/f3[t]).map(e=>e>l3?Math.cbrt(e):(d3*e+16)/116);return[116*t[1]-16,500*(t[0]-t[1]),200*(t[1]-t[2])]},toBase(e){let[t,n,r]=e,i=[];return i[1]=(t+16)/116,i[0]=n/500+i[1],i[2]=i[1]-r/200,[i[0]>u3?i[0]**3:(116*i[0]-16)/d3,e[0]>8?((e[0]+16)/116)**3:e[0]/d3,i[2]>u3?i[2]**3:(116*i[2]-16)/d3].map((e,t)=>e*f3[t])},formats:{lab:{coords:[`<percentage> | <number>`,`<number> | <percentage>`,`<number> | <percentage>`]}}});function m3(e){return typeof e==`number`?(e%360+360)%360:e}function h3(e,t){let[n,r]=t,i=w2(n),a=w2(r);if(i&&a)return[n,r];if(i?n=r:a&&(r=n),e===`raw`)return t;n=m3(n),r=m3(r);let o=r-n;return e===`increasing`?o<0&&(r+=360):e===`decreasing`?o>0&&(n+=360):e===`longer`?-180<o&&o<180&&(o>0?n+=360:r+=360):e===`shorter`&&(o>180?n+=360:o<-180&&(r+=360)),[n,r]}var g3=new F({id:`lch`,name:`LCH`,coords:{l:{refRange:[0,100],name:`Lightness`},c:{refRange:[0,150],name:`Chroma`},h:{refRange:[0,360],type:`angle`,name:`Hue`}},base:p3,fromBase(e){if(this.ε===void 0){let e=Object.values(this.base.coords)[1].refRange,t=e[1]-e[0];this.ε=t/1e5}let[t,n,r]=e,i=Math.abs(n)<this.ε&&Math.abs(r)<this.ε,a=i?null:m3(Math.atan2(r,n)*180/Math.PI);return[t,i?0:Math.sqrt(n**2+r**2),a]},toBase(e){let[t,n,r]=e,i=null,a=null;return w2(r)||(n=n<0?0:n,i=n*Math.cos(r*Math.PI/180),a=n*Math.sin(r*Math.PI/180)),[t,i,a]},formats:{lch:{coords:[`<percentage> | <number>`,`<number> | <percentage>`,`<number> | <angle>`]}}}),_3=25**7,v3=Math.PI,y3=180/v3,b3=v3/180;function x3(e){let t=e*e;return t*t*t*e}function S3(e,t,{kL:n=1,kC:r=1,kH:i=1}={}){[e,t]=r3([e,t]);let[a,o,s]=p3.from(e),c=g3.from(p3,[a,o,s])[1],[l,u,d]=p3.from(t),f=g3.from(p3,[l,u,d])[1];c<0&&(c=0),f<0&&(f=0);let p=x3((c+f)/2),m=.5*(1-Math.sqrt(p/(p+_3))),h=(1+m)*o,g=(1+m)*u,_=Math.sqrt(h**2+s**2),ee=Math.sqrt(g**2+d**2),te=h===0&&s===0?0:Math.atan2(s,h),ne=g===0&&d===0?0:Math.atan2(d,g);te<0&&(te+=2*v3),ne<0&&(ne+=2*v3),te*=y3,ne*=y3;let re=l-a,ie=ee-_,ae=ne-te,oe=te+ne,se=Math.abs(ae),ce;_*ee===0?ce=0:se<=180?ce=ae:ae>180?ce=ae-360:ae<-180?ce=ae+360:v4.warn(`the unthinkable has happened`);let le=2*Math.sqrt(ee*_)*Math.sin(ce*b3/2),ue=(a+l)/2,de=(_+ee)/2,fe=x3(de),pe;pe=_*ee===0?oe:se<=180?oe/2:oe<360?(oe+360)/2:(oe-360)/2;let me=(ue-50)**2,he=1+.015*me/Math.sqrt(20+me),ge=1+.045*de,_e=1;_e-=.17*Math.cos((pe-30)*b3),_e+=.24*Math.cos(2*pe*b3),_e+=.32*Math.cos((3*pe+6)*b3),_e-=.2*Math.cos((4*pe-63)*b3);let v=1+.015*de*_e,ve=30*Math.exp(-1*((pe-275)/25)**2),ye=2*Math.sqrt(fe/(fe+_3)),y=-1*Math.sin(2*ve*b3)*ye,b=(re/(n*he))**2;return b+=(ie/(r*ge))**2,b+=(le/(i*v))**2,b+=y*(ie/(r*ge))*(le/(i*v)),Math.sqrt(b)}var C3={XYZtoLMS:[[.819022437996703,.3619062600528904,-.1288737815209879],[.0329836539323885,.9292868615863434,.0361446663506424],[.0481771893596242,.2642395317527308,.6335478284694309]],LMStoXYZ:[[1.2268798758459243,-.5578149944602171,.2813910456659647],[-.0405757452148008,1.112286803280317,-.0717110580655164],[-.0763729366746601,-.4214933324022432,1.5869240198367816]],LMStoLab:[[.210454268309314,.7936177747023054,-.0040720430116193],[1.9779985324311684,-2.42859224204858,.450593709617411],[.0259040424655478,.7827717124575296,-.8086757549230774]],LabtoLMS:[[1,.3963377773761749,.2158037573099136],[1,-.1055613458156586,-.0638541728258133],[1,-.0894841775298119,-1.2914855480194092]]},w3=new F({id:`oklab`,name:`Oklab`,coords:{l:{refRange:[0,1],name:`Lightness`},a:{refRange:[-.4,.4]},b:{refRange:[-.4,.4]}},white:`D65`,base:o3,M:C3,fromBase(e){let t=y2(e,C3.XYZtoLMS);return t[0]=Math.cbrt(t[0]),t[1]=Math.cbrt(t[1]),t[2]=Math.cbrt(t[2]),y2(t,C3.LMStoLab,t)},toBase(e){let t=y2(e,C3.LabtoLMS);return t[0]**=3,t[1]**=3,t[2]**=3,y2(t,C3.LMStoXYZ,t)},formats:{oklab:{coords:[`<percentage> | <number>`,`<number> | <percentage>`,`<number> | <percentage>`]}}});function T3(e,t){[e,t]=r3([e,t]);let[n,r,i]=w3.from(e),[a,o,s]=w3.from(t),c=n-a,l=r-o,u=i-s;return Math.sqrt(c**2+l**2+u**2)}var E3=75e-6;function e6(e,t,{epsilon:n=E3}={}){e=r3(e),t||=e.space,t=F.get(t);let r=e.coords;return t!==e.space&&(r=t.from(e)),t.inGamut(r,{epsilon:n})}function t6(e,t,{inGamut:n}={}){e=r3(e),t=F.get(t);let r=t.from(e),i={space:t,coords:r,alpha:e.alpha};return n&&(i=d7(i,n===!0?void 0:n)),i}t6.returns=`color`;function n6(e,t){e=r3(e);let n=F.get(t,t?.space),r=t?.precision,i;return i=!n||e.space.equals(n)?e.coords.slice():n.from(e),r===void 0?i:i.map(e=>E2(e,r))}function r6(e,t){if(e=r3(e),t===`alpha`)return e.alpha??1;let{space:n,index:r}=F.resolveCoord(t,e.space);return n6(e,n)[r]}var i6=new F({id:`oklch`,name:`OkLCh`,coords:{l:{refRange:[0,1],name:`Lightness`},c:{refRange:[0,.4],name:`Chroma`},h:{refRange:[0,360],type:`angle`,name:`Hue`}},white:`D65`,base:w3,fromBase:g3.fromBase,toBase:g3.toBase,formats:{oklch:{coords:[`<percentage> | <number>`,`<number> | <percentage>`,`<number> | <angle>`]}}});function a6(e,t,n,r){return e=r3(e),Array.isArray(t)&&([t,n,r]=[e.space,t,n]),t=F.get(t),e.coords=t===e.space?n.slice():t.to(e.space,n),r!==void 0&&(e.alpha=r),e}a6.returns=`color`;function o6(e,t,n){if(e=r3(e),arguments.length===2&&S2(arguments[1])===`object`){let t=arguments[1];for(let n in t)o6(e,n,t[n])}else if(typeof n==`function`&&(n=n(r6(e,t))),t===`alpha`)e.alpha=n;else{let{space:r,index:i}=F.resolveCoord(t,e.space),a=n6(e,r);a[i]=n,a6(e,r,a)}return e}o6.returns=`color`;function s6(e){return{space:e.space,coords:e.coords.slice(),alpha:e.alpha}}function c6(e,t,n=`lab`){n=F.get(n);let r=n.from(e),i=n.from(t);return Math.sqrt(r.reduce((e,t,n)=>{let r=i[n];return w2(t)||w2(r)?e:e+(r-t)**2},0))}var l6=Math.PI/180,u6=203,d6=new F({id:`xyz-abs-d65`,cssId:`--xyz-abs-d65`,name:`Absolute XYZ D65`,coords:{x:{refRange:[0,9504.7],name:`Xa`},y:{refRange:[0,1e4],name:`Ya`},z:{refRange:[0,10888.3],name:`Za`}},base:o3,fromBase(e){return e.map(e=>e*u6)},toBase(e){return e.map(e=>e/u6)}}),f6=1.15,p6=.66,m6=2610/2**14,h6=2**14/2610,g6=.8359375,_6=2413/128,v6=18.6875,y6=1.7*2523/32,b6=32/(1.7*2523),x6=-.56,S6=16295499532821565e-27,C6={XYZtoCone:[[.41478972,.579999,.014648],[-.20151,1.120649,.0531008],[-.0166008,.2648,.6684799]],ConetoXYZ:[[1.9242264357876067,-1.0047923125953657,.037651404030618],[.35031676209499907,.7264811939316552,-.06538442294808501],[-.09098281098284752,-.3127282905230739,1.5227665613052603]],ConetoIab:[[.5,.5,0],[3.524,-4.066708,.542708],[.199076,1.096799,-1.295875]],IabtoCone:[[1,.13860504327153927,.05804731615611883],[1,-.1386050432715393,-.058047316156118904],[1,-.09601924202631895,-.811891896056039]]},w6=new F({id:`jzazbz`,name:`Jzazbz`,coords:{jz:{refRange:[0,1],name:`Jz`},az:{refRange:[-.21,.21]},bz:{refRange:[-.21,.21]}},base:d6,M:C6,fromBase(e){let[t,n,r]=e,[i,a,o]=y2(y2([f6*t-.1499999999999999*r,p6*n- -.33999999999999997*t,r],C6.XYZtoCone).map(function(e){return a4((g6+_6*a4(e/1e4,m6))/(1+v6*a4(e/1e4,m6)),y6)}),C6.ConetoIab);return[.43999999999999995*i/(1+x6*i)-S6,a,o]},toBase(e){let[t,n,r]=e,[i,a,o]=y2(y2([(t+S6)/(.43999999999999995-x6*(t+S6)),n,r],C6.IabtoCone).map(function(e){return 1e4*a4((g6-a4(e,b6))/(v6*a4(e,b6)-_6),h6)}),C6.ConetoXYZ),s=(i+.1499999999999999*o)/f6;return[s,(a+-.33999999999999997*s)/p6,o]},formats:{jzazbz:{coords:[`<percentage> | <number>`,`<number> | <percentage>`,`<number> | <percentage>`]}}}),T6=new F({id:`jzczhz`,name:`JzCzHz`,coords:{jz:{refRange:[0,1],name:`Jz`},cz:{refRange:[0,.26],name:`Chroma`},hz:{refRange:[0,360],type:`angle`,name:`Hue`}},base:w6,fromBase:g3.fromBase,toBase:g3.toBase,formats:{jzczhz:{coords:[`<percentage> | <number>`,`<number> | <percentage>`,`<number> | <angle>`]}}}),E6=.8359375,eb=2413/128,tb=18.6875,nb=2610/16384,rb=2523/32,ib=16384/2610,ab=32/2523,ob={XYZtoLMS:[[.3592832590121217,.6976051147779502,-.035891593232029],[-.1920808463704993,1.100476797037432,.0753748658519118],[.0070797844607479,.0748396662186362,.8433265453898765]],LMStoIPT:[[.5,.5,0],[6610/4096,-13613/4096,7003/4096],[17933/4096,-17390/4096,-543/4096]],IPTtoLMS:[[.9999999999999998,.0086090370379328,.111029625003026],[.9999999999999998,-.0086090370379328,-.1110296250030259],[.9999999999999998,.5600313357106791,-.3206271749873188]],LMStoXYZ:[[2.0701522183894223,-1.3263473389671563,.2066510476294053],[.3647385209748072,.6805660249472273,-.0453045459220347],[-.0497472075358123,-.0492609666966131,1.1880659249923042]]},sb=new F({id:`ictcp`,name:`ICTCP`,coords:{i:{refRange:[0,1],name:`I`},ct:{refRange:[-.5,.5],name:`CT`},cp:{refRange:[-.5,.5],name:`CP`}},base:d6,M:ob,fromBase(e){return function(e){return y2(e.map(function(e){return((E6+eb*(e/1e4)**nb)/(1+tb*(e/1e4)**nb))**rb}),ob.LMStoIPT)}(y2(e,ob.XYZtoLMS))},toBase(e){return y2(function(e){return y2(e,ob.IPTtoLMS).map(function(e){return 1e4*(Math.max(e**ab-E6,0)/(eb-tb*e**ab))**ib})}(e),ob.LMStoXYZ)},formats:{ictcp:{coords:[`<percentage> | <number>`,`<number> | <percentage>`,`<number> | <percentage>`]}}}),cb=S4.D65,lb=.42,ub=1/lb,db=2*Math.PI,fb={cat16:[[.401288,.650173,-.051461],[-.250268,1.204414,.045854],[-.002079,.048952,.953127]],cat16Inv:[[1.8620678550872327,-1.0112546305316843,.14918677544445175],[.38752654323613717,.6214474419314753,-.008973985167612518],[-.015841498849333856,-.03412293802851557,1.0499644368778496]],m1:[[460,451,288],[460,-891,-261],[460,-220,-6300]]},pb={dark:[.8,.525,.8],dim:[.9,.59,.9],average:[1,.69,1]},mb={h:[20.14,90,164.25,237.53,380.14],e:[.8,.7,1,1.2,.8],H:[0,100,200,300,400]},hb=180/Math.PI,gb=Math.PI/180;function _b(e,t){return e.map(e=>{let n=a4(t*Math.abs(e)*.01,lb);return 400*i4(n,e)/(n+27.13)})}function vb(e,t){let n=100/t*27.13**ub;return e.map(e=>{let t=Math.abs(e);return i4(n*a4(t/(400-t),ub),e)})}function yb(e){let t=m3(e);t<=mb.h[0]&&(t+=360);let n=s4(mb.h,t)-1,[r,i]=mb.h.slice(n,n+2),[a,o]=mb.e.slice(n,n+2),s=mb.H[n],c=(t-r)/a;return s+100*c/(c+(i-t)/o)}function bb(e){let t=(e%400+400)%400,n=Math.floor(.01*t);t%=100;let[r,i]=mb.h.slice(n,n+2),[a,o]=mb.e.slice(n,n+2);return m3((t*(o*r-a*i)-100*r*o)/(t*(o-a)-100*o))}function xb(e,t,n,r,i){let a={};a.discounting=i,a.refWhite=e,a.surround=r;let o=e.map(e=>e*100);a.la=t,a.yb=n;let s=o[1],c=y2(o,fb.cat16),l=pb[a.surround],u=l[0];a.c=l[1],a.nc=l[2];let d=(1/(5*a.la+1))**4;a.fl=d*a.la+.1*(1-d)*(1-d)*Math.cbrt(5*a.la),a.flRoot=a.fl**.25,a.n=a.yb/s,a.z=1.48+Math.sqrt(a.n),a.nbb=.725*a.n**-.2,a.ncb=a.nbb;let f=i?1:Math.max(Math.min(u*(1-1/3.6*Math.exp((-a.la-42)/92)),1),0);a.dRgb=c.map(e=>e4(1,s/e,f)),a.dRgbInv=a.dRgb.map(e=>1/e);let p=_b(c.map((e,t)=>e*a.dRgb[t]),a.fl);return a.aW=a.nbb*(2*p[0]+p[1]+.05*p[2]),a}var Sb=xb(cb,64/Math.PI*.2,20,`average`,!1);function Cb(e,t){if(!(e.J!==void 0^e.Q!==void 0))throw Error(`Conversion requires one and only one: 'J' or 'Q'`);if(!(e.C!==void 0^e.M!==void 0^e.s!==void 0))throw Error(`Conversion requires one and only one: 'C', 'M' or 's'`);if(!(e.h!==void 0^e.H!==void 0))throw Error(`Conversion requires one and only one: 'h' or 'H'`);if(e.J===0||e.Q===0)return[0,0,0];let n=0;n=e.h===void 0?bb(e.H)*gb:m3(e.h)*gb;let r=Math.cos(n),i=Math.sin(n),a=0;e.J===void 0?e.Q!==void 0&&(a=.25*t.c*e.Q/((t.aW+4)*t.flRoot)):a=a4(e.J,.5)*.1;let o=0;e.C===void 0?e.M===void 0?e.s!==void 0&&(o=4e-4*e.s**2*(t.aW+4)/t.c):o=e.M/t.flRoot/a:o=e.C/a;let s=a4(o*(1.64-.29**t.n)**-.73,10/9),c=.25*(Math.cos(n+2)+3.8),l=t.aW*a4(a,2/t.c/t.z),u=5e4/13*t.nc*t.ncb*c,d=l/t.nbb,f=23*(d+.305)*o4(s,23*u+s*(11*r+108*i));return y2(vb(y2([d,f*r,f*i],fb.m1).map(e=>e/1403),t.fl).map((e,n)=>e*t.dRgbInv[n]),fb.cat16Inv).map(e=>e/100)}function wb(e,t){let n=_b(y2(e.map(e=>e*100),fb.cat16).map((e,n)=>e*t.dRgb[n]),t.fl),r=n[0]+(-12*n[1]+n[2])/11,i=(n[0]+n[1]-2*n[2])/9,a=(Math.atan2(i,r)%db+db)%db,o=.25*(Math.cos(a+2)+3.8),s=a4(5e4/13*t.nc*t.ncb*o4(o*Math.sqrt(r**2+i**2),n[0]+n[1]+1.05*n[2]+.305),.9)*(1.64-.29**t.n)**.73,c=a4(t.nbb*(2*n[0]+n[1]+.05*n[2])/t.aW,.5*t.c*t.z),l=100*a4(c,2),u=4/t.c*c*(t.aW+4)*t.flRoot,d=s*c,f=d*t.flRoot,p=m3(a*hb),m=yb(p);return{J:l,C:d,h:p,s:50*a4(t.c*s/(t.aW+4),.5),Q:u,M:f,H:m}}var Tb=new F({id:`cam16-jmh`,cssId:`--cam16-jmh`,name:`CAM16-JMh`,coords:{j:{refRange:[0,100],name:`J`},m:{refRange:[0,105],name:`Colorfulness`},h:{refRange:[0,360],type:`angle`,name:`Hue`}},base:o3,M:fb,fromBase(e){this.ε===void 0&&(this.ε=Object.values(this.coords)[1].refRange[1]/1e5);let t=wb(e,Sb),n=Math.abs(t.M)<this.ε;return[t.J,n?0:t.M,n?null:t.h]},toBase(e){return Cb({J:e[0],M:e[1],h:e[2]},Sb)}}),Eb=S4.D65,e8=216/24389,t8=24389/27;function n8(e){return e>8?((e+16)/116)**3:e/t8}function r8(e,t){let[n,r,i]=e,a=[],o=0;if(i===0)return[0,0,0];let s=n8(i);o=i>0?.00379058511492914*i**2+.608983189401032*i+.9155088574762233:9514440756550361e-21*i**2+.08693057439788597*i-21.928975842194614;let c=0,l=1/0,u=[0,0,0];for(;c<=15;){a=Cb({J:o,C:r,h:n},t);let e=Math.abs(a[1]-s);if(e<l){if(e<=2e-12)return a;u=a,l=e}o-=(a[1]-s)*o/(2*a[1]),c+=1}return u}function i8(e,t){var n=e[1];let r=116*(n>e8?Math.cbrt(n):(t8*n+16)/116)-16;if(r===0)return[0,0,0];let i=wb(e,a8);return[m3(i.h),i.C,r]}var a8=xb(Eb,200/Math.PI*n8(50),n8(50)*100,`average`,!1),o8=new F({id:`hct`,name:`HCT`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},c:{refRange:[0,145],name:`Colorfulness`},t:{refRange:[0,100],name:`Tone`}},base:o3,fromBase(e){this.ε===void 0&&(this.ε=Object.values(this.coords)[1].refRange[1]/1e5);let t=i8(e,a8);return t[1]<this.ε&&(t[1]=0,t[0]=null),t},toBase(e){return r8(e,a8)},formats:{color:{id:`--hct`,coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]}}}),s8=Math.PI/180,c8=[1,.007,.0228];function l8(e){e[1]<0&&(e=o8.fromBase(o8.toBase(e)));let t=Math.log(Math.max(1+c8[2]*e[1]*a8.flRoot,1))/c8[2],n=e[0]*s8,r=t*Math.cos(n),i=t*Math.sin(n);return[e[2],r,i]}var{cos:u8,sin:d8,sqrt:f8,atan2:p8,exp:m8,abs:h8,pow:g8,PI:_8}=Math,v8=[[1.000042977349746,20718877053183e-18,-4361018085669474e-20],[26946201090235744e-21,.9999906145080147,-14898828405401079e-21],[-7941753620756204e-21,12875204405137254e-21,.9997859822609763]],y8=[[.9999570254019492,-2071874272730964e-20,4361733292468361e-20],[-2694517763358666e-20,1.000009385946497,1490098223546482e-20],[7943459292954202e-21,-1287824596735154e-20,1.000214063706999]],b8=[[.7212986433113499,.45344826541531813,-.19288975751942616],[-.788211869495579,1.795241376757236,.0876172451181785],[-.0917700599912156,.45765588659459255,1.2922045513917677]],x8=[[1.065107295808859,-.3150044075301121,.1803492381741039],[.4721107713837796,.4271995765962455,.04150680489380985],[-.09156391926309541,-.1736709363194979,.7719790382558294]],S8=[.47229813098762524,.5149184096354483,.5113233386366979],C8=[2.1173067060606283,1.9420552485353544,1.9557096741686448],w8={CAT_TO_HELM:v8,CAT_FROM_HELM:y8,M1:b8,M1_INV:x8,M2:[[-.26355622180094096,.4168322883703174,.4926763141656403],[1.8897570508777322,-3.1212232034205774,1.0421666921060384],[.3585108617962056,1.7694028193790368,-1.4120626067695372]],M2_INV:[[.9183897822815021,.5232051237088666,.7065804598090856],[1.0899090574433026,.07005324849041904,.4319776874787044],[1.598895729264209,.22061850068770233,.012506037355220951]]},T8=-.02833024015436984,E8=-.21131429516166544,ex=.2189784817615645,tx=-.06871898981942523,nx=.005506053349515315,rx=-.0641329861299175,ix=-.053592461436994296,ax=-.00954137464208059,ox=.2676231133101982,sx=.8934892185255707,cx=.7173169828841472,lx=.6915224124600773,ux=.48647127559605596,dx=.9853124591201782,fx=.5385456675962418,px=.12508858146241716,mx=.6768950256217603,hx=-.4963251525324449,gx=-.09564696283240552,_x=-.029053748937210654,vx=1.3346761652952872,yx=-.1698908144723919,bx=-.195370576218515,xx=.5330819227283227,Sx=.08863325582067766,Cx=.9365540137751136,wx=.13789738139719568,Tx=.061650260197979936,Ex=.0641970862504494,e5=-.027401052793571013,t5=-.09900209889026965,n5=.059635520647228726,r5=-.013586499967803128,i5=.2253393118474472,a5=-1.5239477450767043,o5=-1.751157310240011,s5=-.43576378069144767,c5=1.060094063845983,l5=.47931193034584496,u5=-.2622579649434462,d5=.13610794232685908,f5=.1168702235362288,p5=-.01617739641422492,m5=.038145638815030566,h5=-28.2*_8/180,g5=u8(h5),_5=d8(h5);function v5(e){return T8*u8(e)+E8*d8(e)+ex*u8(2*e)+tx*d8(2*e)+nx*u8(3*e)+rx*d8(3*e)+ix*u8(4*e)+ax*d8(4*e)}function y5(e){return .02833024015436984*d8(e)+E8*u8(e)+-2*ex*d8(2*e)+2*tx*u8(2*e)+-3*nx*d8(3*e)+3*rx*u8(3*e)+-4*ix*d8(4*e)+4*ax*u8(4*e)}function b5(e){return m8(bx*u8(e)+xx*d8(e)+Sx*u8(2*e)+Cx*d8(2*e)+wx*u8(3*e)+Tx*d8(3*e)+Ex*u8(4*e)+e5*d8(4*e))}function x5(e){let t=e-.5;return m8(r4(-30,a5*t+o5*t*t,30))}function S5(e,t){let n=s5*u8(e)+c5*d8(e)+l5*u8(2*e)+u5*d8(2*e);return m8(r4(-30,(t-.5)*n,30))}function C5(e){return m8(d5*u8(e)+f5*d8(e)+p5*u8(2*e)+m5*d8(2*e))}function w5(e){return 1+t5*u8(e)+n5*d8(e)+r5*u8(2*e)+i5*d8(2*e)}function T5(e,t){let n=hx*u8(t)+gx*d8(t),r=e;for(let t=0;t<15;t++){let t=r*(1-r),i=1-2*r,a=r+(fx+n)*t+px*t*(.5-r)+mx*t*t-e,o=1+(fx+n)*i+px*(i*(.5-r)-t)+mx*2*t*i;h8(o)<1e-10&&(o=1),r-=a/o}return r}function E5(e,t){let n=_x+vx*u8(t)+yx*d8(t),r=e;for(let t=0;t<12;t++){let t=r<1?1-r:0,i=m8(r4(-30,n*r*t*t,30)),a=r*i-e,o=n*t*(1-3*r),s=i*(1+r*o);h8(s)<1e-10&&(s=1),r-=a/s}return r}var e7=function(e){let[t,n,r]=y2(y2(e,w8.CAT_TO_HELM),w8.M1),[i,a,o]=y2([a4(t,S8[0]),a4(n,S8[1]),a4(r,S8[2])],w8.M2),s=p8(o,a),c=f8(a*a+o*o),l=v5(s),u=s+l;a=c*u8(u),o=c*d8(u);let d=ox*g8(f8(a*a+o*o),r4(.01,sx,10)),f=p8(o,a),p=1+cx*u8(f)+lx*d8(f)+ux*u8(2*f)+dx*d8(2*f);i+=d*p,s=p8(o,a),i=function(e,t){let n=e*(1-e),r=e+fx*n+px*n*(.5-e)+mx*n*n;return r+=n*(hx*u8(t)+gx*d8(t))}(i,s),s=p8(o,a),i=function(e,t){let n=_x+vx*u8(t)+yx*d8(t),r=e<1?1-e:0;return e*m8(r4(-30,n*e*r*r,30))}(i,s),s=p8(o,a);let m=b5(s);a*=m,o*=m,s=p8(o,a),c=f8(a*a+o*o);let h=w5(s),g=c>0?g8(c,h):0;a=g*u8(s),o=g*d8(s);let _=x5(i);a*=_,o*=_,s=p8(o,a);let ee=S5(s,i);a*=ee,o*=ee,s=p8(o,a),i*=C5(s);let te=a*g5-o*_5,ne=a*_5+o*g5;return[i,te,ne]},t7=function(e){let[t,n,r]=e,i=n*g5+r*_5,a=-n*_5+r*g5;n=i,r=a;let o=p8(r,n);t/=C5(o),o=p8(r,n);let s=S5(o,t);n/=s,r/=s;let c=x5(t);n/=c,r/=c,o=p8(r,n);let l=f8(n*n+r*r),u=w5(o),d=l>0?g8(l,1/u):0;n=d*u8(o),r=d*d8(o),o=p8(r,n);let f=b5(o);n/=f,r/=f,o=p8(r,n),t=E5(t,o),o=p8(r,n),t=T5(t,o);let p=ox*g8(f8(n*n+r*r),r4(.01,sx,10)),m=p8(r,n),h=1+cx*u8(m)+lx*d8(m)+ux*u8(2*m)+dx*d8(2*m);t-=p*h;let g=p8(r,n);l=f8(n*n+r*r);let _=g;for(let e=0;e<8;e++){let e=_+v5(_)-g,t=1+y5(_);h8(t)<1e-10&&(t=1),_-=e/t}n=l*u8(_),r=l*d8(_);let[ee,te,ne]=y2([t,n,r],w8.M2_INV);return y2(y2([a4(ee,C8[0]),a4(te,C8[1]),a4(ne,C8[2])],w8.M1_INV),w8.CAT_FROM_HELM)},n7=new F({id:`helmlab-metric`,name:`Helmlab MetricSpace`,cssId:`--helmlab-metric`,coords:{l:{refRange:[0,1.6],name:`Lightness`},a:{refRange:[-1.5,1.5]},b:{refRange:[-1.5,1.5]}},white:`D65`,base:o3,M:w8,fromBase(e){return e7(e)},toBase(e){return t7(e)}}),r7=-.9155125151657894,i7=2.9268353744941558,a7=3.966003089807536,o7=1.9737081170404969,s7=52.473130649294724,c7=.47897301074925214,l7={deltaE76:function(e,t){return c6(e,t,`lab`)},deltaECMC:function(e,t,{l:n=2,c:r=1}={}){[e,t]=r3([e,t]);let[i,a,o]=p3.from(e),[,s,c]=g3.from(p3,[i,a,o]),[l,u,d]=p3.from(t),f=g3.from(p3,[l,u,d])[1];s<0&&(s=0),f<0&&(f=0);let p=i-l,m=s-f,h=a-u,g=o-d,_=h**2+g**2-m**2,ee=.511;i>=16&&(ee=.040975*i/(1+.01765*i));let te=.0638*s/(1+.0131*s)+.638,ne;w2(c)&&(c=0),ne=c>=164&&c<=345?.56+Math.abs(.2*Math.cos((c+168)*l6)):.36+Math.abs(.4*Math.cos((c+35)*l6));let re=s**4,ie=Math.sqrt(re/(re+1900)),ae=te*(ie*ne+1-ie),oe=(p/(n*ee))**2;return oe+=(m/(r*te))**2,oe+=_/ae**2,Math.sqrt(oe)},deltaE2000:S3,deltaEJz:function(e,t){[e,t]=r3([e,t]);let[n,r,i]=T6.from(e),[a,o,s]=T6.from(t),c=n-a,l=r-o;w2(i)&&w2(s)?s=i=0:w2(i)?i=s:w2(s)&&(s=i);let u=i-s,d=2*Math.sqrt(r*o)*Math.sin(u/2*(Math.PI/180));return Math.sqrt(c**2+l**2+d**2)},deltaEITP:function(e,t){[e,t]=r3([e,t]);let[n,r,i]=sb.from(e),[a,o,s]=sb.from(t);return 720*Math.sqrt((n-a)**2+.25*(r-o)**2+(i-s)**2)},deltaEOK:T3,deltaEOK2:function(e,t){[e,t]=r3([e,t]);let[n,r,i]=w3.from(e),[a,o,s]=w3.from(t),c=n-a,l=2*(r-o),u=2*(i-s);return Math.sqrt(c**2+l**2+u**2)},deltaEHCT:function(e,t){[e,t]=r3([e,t]);let[n,r,i]=l8(o8.from(e)),[a,o,s]=l8(o8.from(t));return Math.sqrt((n-a)**2+(r-o)**2+(i-s)**2)},deltaEHelmlab:function(e,t){[e,t]=r3([e,t]);let[n,r,i]=n7.from(e),[a,o,s]=n7.from(t),c=n-a,l=r-o,u=i-s,d=1+r7*((n+a)*.5-.5)**2,f=1+i7*((Math.sqrt(r**2+i**2)+Math.sqrt(o**2+s**2))*.5),p=(c**2/d**2+a7*(l**2+u**2)/f**2)**(o7/2);return(p/(1+s7*p))**c7}},u7={hct:{method:`hct.c`,jnd:2,deltaEMethod:`hct`,blackWhiteClamp:{}},"hct-tonal":{method:`hct.c`,jnd:0,deltaEMethod:`hct`,blackWhiteClamp:{channel:`hct.t`,min:0,max:100}}};function d7(e,{method:t=v4.gamut_mapping,space:n=void 0,deltaEMethod:r=``,jnd:i=2,blackWhiteClamp:a=void 0}={}){if(e=r3(e),x2(arguments[1])?n=arguments[1]:n||=e.space,n=F.get(n),e6(e,n,{epsilon:0}))return e;let o;if(t===`css`)o=p7(e,{space:n});else if(t===`raytrace`)o=h7(e,{space:n});else{if(t!==`clip`){Object.prototype.hasOwnProperty.call(u7,t)&&({method:t,jnd:i,deltaEMethod:r,blackWhiteClamp:a}=u7[t]);let s=S3;if(r!==``){for(let e in l7)if(`deltae`+r.toLowerCase()===e.toLowerCase()){s=l7[e];break}}i===0&&(i=1e-16);let c=d7(t6(e,n),{method:`clip`,space:n});if(s(e,c)>i){if(a&&Object.keys(a).length===3){let t=F.resolveCoord(a.channel),n=r6(t6(e,t.space),t.id);if(w2(n)&&(n=0),n>=a.max)return t6({space:`xyz-d65`,coords:S4.D65},e.space);if(n<=a.min)return t6({space:`xyz-d65`,coords:[0,0,0]},e.space)}let r=F.resolveCoord(t),c=r.space,l=r.id,u=t6(e,c);u.coords.forEach((e,t)=>{w2(e)&&(u.coords[t]=0)});let d=(r.range||r.refRange)[0],f=function(e){return Math.max(parseFloat(`1e${(e?Math.floor(Math.log10(Math.abs(e))):0)-2}`),1e-6)}(i),p=d,m=r6(u,l);for(;m-p>f;){let e=s6(u);e=d7(e,{space:n,method:`clip`}),s(u,e)-i<f?p=r6(u,l):m=r6(u,l),o6(u,l,(p+m)/2)}o=t6(u,n)}else o=c}else o=t6(e,n);if(t===`clip`||!e6(o,n,{epsilon:0})){let e=Object.values(n.coords).map(e=>e.range||[]);o.coords=o.coords.map((t,n)=>{let[r,i]=e[n];return r!==void 0&&(t=Math.max(r,t)),i!==void 0&&(t=Math.min(t,i)),t})}}return n!==e.space&&(o=t6(o,e.space)),e.coords=o.coords,e}d7.returns=`color`;var f7={WHITE:{space:w3,coords:[1,0,0],alpha:1},BLACK:{space:w3,coords:[0,0,0],alpha:1}};function p7(e,{space:t}={}){let n=.02,r=1e-4;if(e=r3(e),t||=e.space,(t=F.get(t)).isUnbounded)return t6(e,t);let i=t6(e,i6),a=i.coords[0];if(a>=1){let n=t6(f7.WHITE,t);return n.alpha=e.alpha,t6(n,t)}if(a<=0){let n=t6(f7.BLACK,t);return n.alpha=e.alpha,t6(n,t)}if(e6(i,t,{epsilon:0}))return t6(i,t);function o(e){let n=t6(e,t),r=Object.values(t.coords);return n.coords=n.coords.map((e,t)=>{if(`range`in r[t]){let[n,i]=r[t].range;return r4(n,e,i)}return e}),n}let s=0,c=i.coords[1],l=!0,u=s6(i),d=o(u),f=T3(d,u);if(f<n)return d;for(;c-s>r;){let e=(s+c)/2;if(u.coords[1]=e,l&&e6(u,t,{epsilon:0}))s=e;else if(d=o(u),(f=T3(d,u))<n){if(n-f<r)break;l=!1,s=e}else c=e}return d}function m7(e,t,n=[0,0,0],r=[1,1,1]){let i=1/0,a=-1/0,o=[];for(let s=0;s<3;s++){let c=e[s],l=t[s]-c,u=n[s],d=r[s];if(o.push(l),Math.abs(l)>1e-12){let e=1/l,t=(u-c)*e,n=(d-c)*e;a=Math.max(Math.min(t,n),a),i=Math.min(Math.max(t,n),i)}else if(c<u||c>d)return[]}return a>i||i<0||(a<0&&(a=i),!isFinite(a))?[]:[e[0]+o[0]*a,e[1]+o[1]*a,e[2]+o[2]*a]}function h7(e,{space:t}={}){if(e=r3(e),t||=e.space,(t=F.get(t)).isUnbounded)return t6(e,t);let n=t6(e,i6),[r,i,a]=n.coords;if(r>=1){let n=t6(f7.WHITE,t);return n.alpha=e.alpha,t6(n,t)}if(r<=0){let n=t6(f7.BLACK,t);return n.alpha=e.alpha,t6(n,t)}let o=t,s=t.rgbGamut;if(s!==void 0&&(t=s),!c4(t,s3))throw Error(`An RGB gamut is required`);let[c,l]=Object.values(t.coords)[0].range,u=[l,l,l],d=t.linearGamut;d!==void 0&&(l=t6({space:t,coords:u,alpha:e.alpha},d).coords[0],u=[l,l,l],t=d,c=Object.values(t.coords)[0].range[0]);let f=[c,c,c],p=t6(n,t);if(!p.coords.every(e=>c<=e&&e<=l)){let e=t6({space:i6,coords:[r,0,a]},t).coords,n=c+1e-12,i=l-1e-12,o=p.coords;for(let s=0;s<4;s++){if(s){let e=t6(p,i6);e.coords[0]=r,e.coords[2]=a,p=t6(e,t)}let c=m7(e,p.coords,f,u);if(c.length===0){p.coords=[...o];break}s&&p.coords.every(e=>n<e&&e<i)&&(e=[...p.coords]),o=c,p.coords=[...c]}}p=t6(p,o);let m=Object.values(o.coords);return p.coords=p.coords.map((e,t)=>{if(`range`in m[t]){let[n,r]=m[t].range;return r4(n,e,r)}return e}),p}var g7=class extends F{constructor(e){let t=F.get(e.base),n=e.chroma??`c`,r=Object.keys(t.coords),i=r.indexOf(n);if(i===-1)throw TypeError(`GamutRelativeColorSpace needs a "${n}" coordinate, got ${t.id}`);let a=Object.fromEntries(Object.entries(t.coords).map(([e,t])=>[e,{...t}]));a[n].range=[0,1],delete a[n].refRange,e.coords??=a,e.formats??={color:{coords:r.map(e=>{if(t.coords[e].type===`angle`)return`<number> | <angle>`;let[r,i]=t.coords[e].range??t.coords[e].refRange??[];return e===n||r===0&&i===1?`<percentage> | <number>`:`<number> | <percentage>`})}},super(e),this.chromaIndex=i,this.method=`${t.id}.${n}`;let o=[[0,0,1],[0,1,0],[0,1,1],[1,0,0],[1,0,1],[1,1,0]];this.oogChroma=1.01*Math.max(...o.map(e=>t.from(this.gamutSpace,e)[this.chromaIndex]||0))}maxChroma(e){let t=[...e];return t[this.chromaIndex]=this.oogChroma,d7({space:this.base,coords:t},{space:this.gamutSpace,method:this.method,deltaEMethod:`OK`,jnd:0}).coords[this.chromaIndex]}toBase(e){return(e=[...e]).some((e,t)=>t!==this.chromaIndex&&w2(e))?e[this.chromaIndex]!==0&&(e[this.chromaIndex]=null):w2(e[this.chromaIndex])||(e[this.chromaIndex]*=this.maxChroma(e)),e}fromBase(e){if((e=[...e]).some((e,t)=>t!==this.chromaIndex&&w2(e)))e[this.chromaIndex]!==0&&(e[this.chromaIndex]=null);else if(!w2(e[this.chromaIndex])){let t=this.maxChroma(e);e[this.chromaIndex]=t?e[this.chromaIndex]/t:0}return e}};function _7(e,t={}){if(Array.isArray(e))return e.map(e=>_7(e,t));let{cssProperty:n=`background-color`,element:r,...i}=t,a=null;try{return r3(e,i)}catch(e){a=e}let{CSS:o,getComputedStyle:s}=globalThis;if(x2(e)&&r&&o&&s&&o.supports(n,e)){let t=r.style[n];e!==t&&(r.style[n]=e);let o=s(r).getPropertyValue(n);if(e!==t&&(r.style[n]=t),o!==e)try{return r3(o,i)}catch(e){a=e}else a={message:`Color value is a valid CSS color, but it could not be resolved :(`}}return t.errorMeta&&(t.errorMeta.error=a),null}function v7(e,t={}){let{precision:n=v4.precision,format:r,inGamut:i=!0,coords:a,alpha:o,commas:s}=t,c,l=r3(e),u=r,d=l.parseMeta;d&&!r&&(d.format.canSerialize()&&(r=d.format,u=d.formatId),a??=d.types,o??=d.alphaType,s??=d.commas),u&&(r=l.space.getFormat(r)??F.findFormat(u)),r||(r=l.space.getFormat(`default`)??F.DEFAULT_FORMAT,u=r.name),r&&r.space&&r.space!==l.space&&(l=t6(l,r.space));let f=l.coords.slice();if((i||=r.toGamut)&&!e6(l)&&(f=d7(s6(l),i===!0?void 0:i).coords),r.type===`custom`){if(r.serialize)c=r.serialize(f,l.alpha,t);else throw TypeError(`format ${u} can only be used to parse colors, not for serialization`)}else{let e=r.name||`color`,t=r.serializeCoords(f,n,a);if(e===`color`){let e=r.id||r.ids?.[0]||l.space.cssId||l.space.id;t.unshift(e)}let i=l.alpha;o!==void 0&&typeof o!=`object`&&(o=typeof o==`string`?{type:o}:{include:o});let u=o?.type??`<number>`,d=o?.include===!0||r.alpha===!0||o?.include!==!1&&r.alpha!==!1&&i<1,p=``;if(s??=r.commas,d){if(n!==null){let e;u===`<percentage>`&&(e=`%`,i*=100),i=C2(i,{precision:n,unit:e})}p=`${s?`,`:` /`} ${i}`}c=`${e}(${t.join(s?`, `:` `)}${p})`}return c}var y7={toXYZ:[[.6369580483012914,.14461690358620832,.1688809751641721],[.2627002120112671,.6779980715188708,.05930171646986196],[0,.028072693049087428,1.060985057710791]],fromXYZ:[[1.716651187971268,-.355670783776392,-.25336628137366],[-.666684351832489,1.616481236634939,.0157685458139111],[.017639857445311,-.042770613257809,.942103121235474]]},b7=new s3({id:`rec2020-linear`,cssId:`--rec2020-linear`,name:`Linear REC.2020`,white:`D65`,M:y7}),x7=new s3({id:`rec2020`,name:`REC.2020`,base:b7,linearGamut:b7,toBase(e){return e.map(function(e){let t=e<0?-1:1;return t*(e*t)**2.4})},fromBase(e){return e.map(function(e){let t=e<0?-1:1;return t*(e*t)**(1/2.4)})}}),S7=new s3({id:`p3-linear`,cssId:`display-p3-linear`,name:`Linear P3`,white:`D65`,M:{toXYZ:[[.4865709486482162,.26566769316909306,.1982172852343625],[.2289745640697488,.6917385218365064,.079286914093745],[0,.04511338185890264,1.043944368900976]],fromXYZ:[[2.493496911941425,-.9313836179191239,-.40271078445071684],[-.8294889695615747,1.7626640603183463,.023624685841943577],[.03584583024378447,-.07617238926804182,.9568845240076872]]}}),C7={toXYZ:[[.41239079926595934,.357584339383878,.1804807884018343],[.21263900587151027,.715168678767756,.07219231536073371],[.01933081871559182,.11919477979462598,.9505321522496607]],fromXYZ:[[3.2409699419045226,-1.537383177570094,-.4986107602930034],[-.9692436362808796,1.8759675015077202,.04155505740717559],[.05563007969699366,-.20397695888897652,1.0569715142428786]]},w7=new s3({id:`srgb-linear`,name:`Linear sRGB`,white:`D65`,M:C7}),T7={aliceblue:[240/255,248/255,1],antiquewhite:[250/255,235/255,215/255],aqua:[0,1,1],aquamarine:[127/255,1,212/255],azure:[240/255,1,1],beige:[245/255,245/255,220/255],bisque:[1,228/255,196/255],black:[0,0,0],blanchedalmond:[1,235/255,205/255],blue:[0,0,1],blueviolet:[138/255,43/255,226/255],brown:[165/255,42/255,42/255],burlywood:[222/255,184/255,135/255],cadetblue:[95/255,158/255,160/255],chartreuse:[127/255,1,0],chocolate:[210/255,105/255,30/255],coral:[1,127/255,80/255],cornflowerblue:[100/255,149/255,237/255],cornsilk:[1,248/255,220/255],crimson:[220/255,20/255,60/255],cyan:[0,1,1],darkblue:[0,0,139/255],darkcyan:[0,139/255,139/255],darkgoldenrod:[184/255,134/255,11/255],darkgray:[169/255,169/255,169/255],darkgreen:[0,100/255,0],darkgrey:[169/255,169/255,169/255],darkkhaki:[189/255,183/255,107/255],darkmagenta:[139/255,0,139/255],darkolivegreen:[85/255,107/255,47/255],darkorange:[1,140/255,0],darkorchid:[.6,50/255,.8],darkred:[139/255,0,0],darksalmon:[233/255,150/255,122/255],darkseagreen:[143/255,188/255,143/255],darkslateblue:[72/255,61/255,139/255],darkslategray:[47/255,79/255,79/255],darkslategrey:[47/255,79/255,79/255],darkturquoise:[0,206/255,209/255],darkviolet:[148/255,0,211/255],deeppink:[1,20/255,147/255],deepskyblue:[0,191/255,1],dimgray:[105/255,105/255,105/255],dimgrey:[105/255,105/255,105/255],dodgerblue:[30/255,144/255,1],firebrick:[178/255,34/255,34/255],floralwhite:[1,250/255,240/255],forestgreen:[34/255,139/255,34/255],fuchsia:[1,0,1],gainsboro:[220/255,220/255,220/255],ghostwhite:[248/255,248/255,1],gold:[1,215/255,0],goldenrod:[218/255,165/255,32/255],gray:[128/255,128/255,128/255],green:[0,128/255,0],greenyellow:[173/255,1,47/255],grey:[128/255,128/255,128/255],honeydew:[240/255,1,240/255],hotpink:[1,105/255,180/255],indianred:[205/255,92/255,92/255],indigo:[75/255,0,130/255],ivory:[1,1,240/255],khaki:[240/255,230/255,140/255],lavender:[230/255,230/255,250/255],lavenderblush:[1,240/255,245/255],lawngreen:[124/255,252/255,0],lemonchiffon:[1,250/255,205/255],lightblue:[173/255,216/255,230/255],lightcoral:[240/255,128/255,128/255],lightcyan:[224/255,1,1],lightgoldenrodyellow:[250/255,250/255,210/255],lightgray:[211/255,211/255,211/255],lightgreen:[144/255,238/255,144/255],lightgrey:[211/255,211/255,211/255],lightpink:[1,182/255,193/255],lightsalmon:[1,160/255,122/255],lightseagreen:[32/255,178/255,170/255],lightskyblue:[135/255,206/255,250/255],lightslategray:[119/255,136/255,.6],lightslategrey:[119/255,136/255,.6],lightsteelblue:[176/255,196/255,222/255],lightyellow:[1,1,224/255],lime:[0,1,0],limegreen:[50/255,205/255,50/255],linen:[250/255,240/255,230/255],magenta:[1,0,1],maroon:[128/255,0,0],mediumaquamarine:[.4,205/255,170/255],mediumblue:[0,0,205/255],mediumorchid:[186/255,85/255,211/255],mediumpurple:[147/255,112/255,219/255],mediumseagreen:[60/255,179/255,113/255],mediumslateblue:[123/255,104/255,238/255],mediumspringgreen:[0,250/255,154/255],mediumturquoise:[72/255,209/255,.8],mediumvioletred:[199/255,21/255,133/255],midnightblue:[25/255,25/255,112/255],mintcream:[245/255,1,250/255],mistyrose:[1,228/255,225/255],moccasin:[1,228/255,181/255],navajowhite:[1,222/255,173/255],navy:[0,0,128/255],oldlace:[253/255,245/255,230/255],olive:[128/255,128/255,0],olivedrab:[107/255,142/255,35/255],orange:[1,165/255,0],orangered:[1,69/255,0],orchid:[218/255,112/255,214/255],palegoldenrod:[238/255,232/255,170/255],palegreen:[152/255,251/255,152/255],paleturquoise:[175/255,238/255,238/255],palevioletred:[219/255,112/255,147/255],papayawhip:[1,239/255,213/255],peachpuff:[1,218/255,185/255],peru:[205/255,133/255,63/255],pink:[1,192/255,203/255],plum:[221/255,160/255,221/255],powderblue:[176/255,224/255,230/255],purple:[128/255,0,128/255],rebeccapurple:[.4,.2,.6],red:[1,0,0],rosybrown:[188/255,143/255,143/255],royalblue:[65/255,105/255,225/255],saddlebrown:[139/255,69/255,19/255],salmon:[250/255,128/255,114/255],sandybrown:[244/255,164/255,96/255],seagreen:[46/255,139/255,87/255],seashell:[1,245/255,238/255],sienna:[160/255,82/255,45/255],silver:[192/255,192/255,192/255],skyblue:[135/255,206/255,235/255],slateblue:[106/255,90/255,205/255],slategray:[112/255,128/255,144/255],slategrey:[112/255,128/255,144/255],snow:[1,250/255,250/255],springgreen:[0,1,127/255],steelblue:[70/255,130/255,180/255],tan:[210/255,180/255,140/255],teal:[0,128/255,128/255],thistle:[216/255,191/255,216/255],tomato:[1,99/255,71/255],turquoise:[64/255,224/255,208/255],violet:[238/255,130/255,238/255],wheat:[245/255,222/255,179/255],white:[1,1,1],whitesmoke:[245/255,245/255,245/255],yellow:[1,1,0],yellowgreen:[154/255,205/255,50/255]},E7=[,,,].fill(`<percentage> | <number>[0, 255]`),e9=[,,,].fill(`<number>[0, 255]`),t9=new s3({id:`srgb`,name:`sRGB`,base:w7,linearGamut:w7,fromBase:e=>e.map(e=>{let t=e<0?-1:1,n=e*t;return n>.0031308?t*(1.055*n**(1/2.4)-.055):12.92*e}),toBase:e=>e.map(e=>{let t=e<0?-1:1,n=e*t;return n<=.04045?e/12.92:t*((n+.055)/1.055)**2.4}),formats:{rgb:{coords:E7},rgb_number:{name:`rgb`,commas:!0,coords:e9,alpha:!1},color:{},rgba:{coords:E7,commas:!0,alpha:!0},rgba_number:{name:`rgba`,commas:!0,coords:e9},hex:{type:`custom`,toGamut:!0,test:e=>/^#(([a-f0-9]{2}){3,4}|[a-f0-9]{3,4})$/i.test(e),parse(e){e.length<=5&&(e=e.replace(/[a-f0-9]/gi,`$&$&`));let t=[];return e.replace(/[a-f0-9]{2}/gi,e=>{t.push(parseInt(e,16)/255)}),{spaceId:`srgb`,coords:t.slice(0,3),alpha:t.slice(3)[0]}},serialize:(e,t,{collapse:n=!0,alpha:r}={})=>{(r!==!1&&t<1||r===!0)&&e.push(t),e=e.map(e=>Math.round(e*255));let i=n&&e.every(e=>e%17==0);return`#`+e.map(e=>i?(e/17).toString(16):e.toString(16).padStart(2,`0`)).join(``)}},keyword:{type:`custom`,test:e=>/^[a-z]+$/i.test(e),parse(e){e=e.toLowerCase();let t={spaceId:`srgb`,coords:null,alpha:1};if(e===`transparent`?(t.coords=T7.black,t.alpha=0):t.coords=T7[e],t.coords)return t}}}}),n9=new s3({id:`p3`,cssId:`display-p3`,name:`P3`,base:S7,linearGamut:S7,fromBase:t9.fromBase,toBase:t9.toBase});v4.display_space=t9;var r9;if(typeof CSS<`u`&&CSS.supports)for(let e of[p3,x7,n9]){let t=v7({space:e,coords:e.getMinCoords(),alpha:1});if(CSS.supports(`color`,t)){v4.display_space=e;break}}function i9(e,{space:t,supports:n=globalThis.CSS?.supports,...r}={}){e=r3(e);let i=v7(e,r);if(!n||n(`color`,i)||!v4.display_space)i=new String(i),i.color=e;else{let a=e;if((e.coords.some(w2)||w2(e.alpha))&&!(r9??=n(`color`,`hsl(none 50% 50%)`))&&(a=s6(e),a.coords=a.coords.map(T2),a.alpha=T2(a.alpha),i=v7(a,r),n(`color`,i)))return i=new String(i),i.color=a,i;if(t===void 0){t=a.space;let e=t.displaySpaces??t.bases;!t.displaySpaces&&!t.id.startsWith(`xyz-`)&&(e=e.filter(e=>!e.id.startsWith(`xyz-`)));for(let t of e){let e=t6(a,t),o=v7(e,r);if(n(`color`,o))return i=new String(o),i.color=e,i}t=v4.display_space}a=t6(a,t),i=new String(v7(a,r)),i.color=a}return i}function a9(e,t){return w2(e)||w2(t)?e===t?null:0:e-t}var o9=e({getLuminance:()=>s9,register:()=>l9,setLuminance:()=>c9});function s9(e){return r6(e,[o3,`y`])}function c9(e,t){o6(e,[o3,`y`],t)}function l9(e){Object.defineProperty(e.prototype,"luminance",{get(){return s9(this)},set(e){c9(this,e)}})}function u9(e,t){e=r3(e),t=r3(t);let n=Math.max(s9(e),0),r=Math.max(s9(t),0);return r>n&&([n,r]=[r,n]),(n+.05)/(r+.05)}var d9=.56,f9=.57,p9=.62,m9=.65,h9=.022,g9=1.414,_9=.1,v9=5e-4,y9=1.14,b9=.027,x9=1.14;function S9(e){return e>=h9?e:e+(h9-e)**g9}function C9(e){return(e<0?-1:1)*Math.abs(e)**2.4}function w9(e,t){t=r3(t),e=r3(e);let n,r,i,a,o;t=t6(t,`srgb`),[i,a,o]=t.coords.map(e=>w2(e)?0:e);let s=C9(i)*.2126729+C9(a)*.7151522+C9(o)*.072175;e=t6(e,`srgb`),[i,a,o]=e.coords.map(e=>w2(e)?0:e);let c=C9(i)*.2126729+C9(a)*.7151522+C9(o)*.072175,l=S9(s),u=S9(c),d=u>l;return Math.abs(u-l)<v9?r=0:d?(n=u**d9-l**f9,r=n*y9):(n=u**m9-l**p9,r=n*x9),(Math.abs(r)<_9?0:r>0?r-b9:r+b9)*100}function T9(e,t){e=r3(e),t=r3(t);let n=Math.max(s9(e),0),r=Math.max(s9(t),0);r>n&&([n,r]=[r,n]);let i=n+r;return i===0?0:(n-r)/i}var E9=5e4;function eS(e,t){e=r3(e),t=r3(t);let n=Math.max(s9(e),0),r=Math.max(s9(t),0);return r>n&&([n,r]=[r,n]),r===0?E9:(n-r)/r}function tS(e,t){e=r3(e),t=r3(t);let n=r6(e,[p3,`l`]),r=r6(t,[p3,`l`]);return Math.abs(n-r)}var nS=216/24389,rS=24/116,iS=24389/27,aS=S4.D65,oS=new F({id:`lab-d65`,name:`Lab D65`,coords:{l:{refRange:[0,100],name:`Lightness`},a:{refRange:[-125,125]},b:{refRange:[-125,125]}},white:aS,base:o3,fromBase(e){let t=e.map((e,t)=>e/aS[t]).map(e=>e>nS?Math.cbrt(e):(iS*e+16)/116);return[116*t[1]-16,500*(t[0]-t[1]),200*(t[1]-t[2])]},toBase(e){let t=[];return t[1]=(e[0]+16)/116,t[0]=e[1]/500+t[1],t[2]=t[1]-e[2]/200,[t[0]>rS?t[0]**3:(116*t[0]-16)/iS,e[0]>8?((e[0]+16)/116)**3:e[0]/iS,t[2]>rS?t[2]**3:(116*t[2]-16)/iS].map((e,t)=>e*aS[t])},formats:{"lab-d65":{coords:[`<number> | <percentage>`,`<number> | <percentage>`,`<number> | <percentage>`]}}}),sS=5**.5*.5+.5;function cS(e,t){e=r3(e),t=r3(t);let n=r6(e,[oS,`l`]),r=r6(t,[oS,`l`]),i=Math.abs(n**+sS-r**+sS)**(1/sS)*Math.SQRT2-40;return i<7.5?0:i}var lS=e({contrastAPCA:()=>w9,contrastDeltaPhi:()=>cS,contrastLstar:()=>tS,contrastMichelson:()=>T9,contrastWCAG21:()=>u9,contrastWeber:()=>eS}),uS=e({register:()=>pS,uv:()=>dS,xy:()=>fS});function dS(e){let[t,n,r]=n6(e,o3),i=t+15*n+3*r;return[4*t/i,9*n/i]}function fS(e){let[t,n,r]=n6(e,o3),i=t+n+r;return[t/i,n/i]}function pS(e){Object.defineProperty(e.prototype,"uv",{get(){return dS(this)}}),Object.defineProperty(e.prototype,"xy",{get(){return fS(this)}})}function mS(e,t,n={}){x2(n)&&(n={method:n});let{method:r=v4.deltaE,...i}=n;for(let n in l7)if(`deltae`+r.toLowerCase()===n.toLowerCase())return l7[n](e,t,i);throw TypeError(`Unknown deltaE method: ${r}`)}var hS=e({darken:()=>_S,lighten:()=>gS});function gS(e,t=.25){return o6(e,[F.get(`oklch`,`lch`),`l`],e=>e*(1+t))}function _S(e,t=.25){return o6(e,[F.get(`oklch`,`lch`),`l`],e=>e*(1-t))}gS.returns=`color`,_S.returns=`color`;var vS=e({isRange:()=>CS,mix:()=>yS,range:()=>xS,register:()=>wS,steps:()=>bS});function yS(e,t,n,r={}){return[e,t]=[r3(e),r3(t)],S2(n)===`object`&&([n,r]=[.5,n]),xS(e,t,r)(n??.5)}function bS(e,t,n={}){let r;CS(e)&&([r,n]=[e,t],[e,t]=r.rangeArgs.colors);let{maxDeltaE:i,deltaEMethod:a,steps:o=2,maxSteps:s=1e3,...c}=n;r||=([e,t]=[r3(e),r3(t)],xS(e,t,c));let l=mS(e,t,a),u=i>0?Math.max(o,Math.ceil(l/i)+1):o,d=[];if(s!==void 0&&(u=Math.min(u,s)),u===1)d=[{p:.5,color:r(.5)}];else{let e=1/(u-1);d=Array.from({length:u},(t,n)=>{let i=n*e;return{p:i,color:r(i)}})}if(i>0){let e=d.reduce((e,t,n)=>{if(n===0)return 0;let r=mS(t.color,d[n-1].color,a);return Math.max(e,r)},0);for(;e>i;){e=0;for(let t=1;t<d.length&&d.length<s;t++){let n=d[t-1],i=d[t],o=(i.p+n.p)/2,s=r(o);e=Math.max(e,mS(s,n.color,a),mS(s,i.color,a)),d.splice(t,0,{p:o,color:r(o)}),t++}}}return d=d.map(e=>e.color)}function xS(e,t,n={}){if(CS(e)){let[n,r]=[e,t];return xS(...n.rangeArgs.colors,{...n.rangeArgs.options,...r})}let{space:r,outputSpace:i,progression:a,premultiplied:o}=n;e=r3(e),t=r3(t),e=s6(e),t=s6(t);let s={colors:[e,t],options:n};r=r?F.get(r):F.registry[v4.interpolationSpace]||e.space,i=i?F.get(i):r,e=t6(e,r),t=t6(t,r),e=d7(e),t=d7(t);let c=r.hueId,l=r.hueIndex;if(c){let i=n.hue=n.hue||`shorter`,a=[r,c],[o,s]=[r6(e,a),r6(t,a)];w2(o)&&!w2(s)?o=s:w2(s)&&!w2(o)&&(s=o),[o,s]=h3(i,[o,s]),o6(e,a,o),o6(t,a,s)}return w2(e.alpha)&&!w2(t.alpha)?e.alpha=t.alpha:w2(t.alpha)&&!w2(e.alpha)&&(t.alpha=e.alpha),o&&(e.coords=SS(e.coords,e.alpha,l),t.coords=SS(t.coords,t.alpha,l)),Object.assign(n=>{n=a?a(n):n;let s=e.coords.map((e,r)=>e4(e,t.coords[r],n)),c=e4(e.alpha,t.alpha,n),u={space:r,coords:s,alpha:c};return o&&(u.coords=SS(u.coords,c,l,!0)),i!==r&&(u=t6(u,i)),u},{rangeArgs:s})}function SS(e,t,n,r=!1){return w2(t)||r&&t===0?e:e.map((e,i)=>i===n||w2(e)?e:r?e/t:e*t)}function CS(e){return S2(e)===`function`&&!!e.rangeArgs}v4.interpolationSpace=`lab`;function wS(e){e.defineFunction(`mix`,yS,{returns:`color`}),e.defineFunction(`range`,xS,{returns:`function<color>`}),e.defineFunction(`steps`,bS,{returns:`array<color>`})}var TS=new F({id:`hsl`,name:`HSL`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,100],name:`Saturation`},l:{range:[0,100],name:`Lightness`}},base:t9,rgbGamut:t9,fromBase:e=>{let t=Math.max(...e),n=Math.min(...e),[r,i,a]=e,[o,s,c]=[null,0,(n+t)/2],l=t-n;if(l!==0){switch(s=c===0||c===1?0:(t-c)/Math.min(c,1-c),t){case r:o=(i-a)/l+(i<a?6:0);break;case i:o=(a-r)/l+2;break;case a:o=(r-i)/l+4}o*=60}return s<0&&(o+=180,s=Math.abs(s)),o>=360&&(o-=360),[o,s*100,c*100]},toBase:e=>{let[t,n,r]=e;(t%=360)<0&&(t+=360),n/=100,r/=100;function i(e){let i=(e+t/30)%12,a=n*Math.min(r,1-r);return r-a*Math.max(-1,Math.min(i-3,9-i,1))}return[i(0),i(8),i(4)]},formats:{hsl:{coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]},hsla:{coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`],commas:!0,alpha:!0}}}),ES=new F({id:`hsl-p3`,cssId:`--hsl-p3`,name:`HSL P3`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,100],name:`Saturation`},l:{range:[0,100],name:`Lightness`}},base:n9,rgbGamut:n9,fromBase:TS.fromBase,toBase:TS.toBase}),eC=new F({id:`hsl-rec2020`,cssId:`--hsl-rec2020`,name:`HSL Rec.2020`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,100],name:`Saturation`},l:{range:[0,100],name:`Lightness`}},base:x7,rgbGamut:x7,fromBase:TS.fromBase,toBase:TS.toBase}),tC=new F({id:`hsv`,name:`HSV`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,100],name:`Saturation`},v:{range:[0,100],name:`Value`}},base:t9,rgbGamut:t9,fromBase(e){let t=Math.max(...e),n=Math.min(...e),[r,i,a]=e,[o,s,c]=[null,0,t],l=t-n;if(l!==0){switch(t){case r:o=(i-a)/l+(i<a?6:0);break;case i:o=(a-r)/l+2;break;case a:o=(r-i)/l+4}o*=60}return c&&(s=l/c),o>=360&&(o-=360),[o,s*100,c*100]},toBase(e){let[t,n,r]=e;(t%=360)<0&&(t+=360),n/=100,r/=100;function i(e){let i=(e+t/60)%6;return r-r*n*Math.max(0,Math.min(i,4-i,1))}return[i(5),i(3),i(1)]},formats:{color:{id:`--hsv`,coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]}}}),nC=new F({id:`hwb`,name:`HWB`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},w:{range:[0,100],name:`Whiteness`},b:{range:[0,100],name:`Blackness`}},base:tC,rgbGamut:t9,fromBase(e){let[t,n,r]=e;return[t,r*(100-n)/100,100-r]},toBase(e){let[t,n,r]=e;n/=100,r/=100;let i=n+r;if(i>=1)return[t,0,n/i*100];let a=1-r;return[t,(a===0?0:1-n/a)*100,a*100]},formats:{hwb:{coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]}}}),rC=new s3({id:`a98rgb-linear`,cssId:`--a98-rgb-linear`,name:`Linear Adobe® 98 RGB compatible`,white:`D65`,M:{toXYZ:[[.5766690429101305,.1855582379065463,.1882286462349947],[.29734497525053605,.6273635662554661,.07529145849399788],[.02703136138641234,.07068885253582723,.9913375368376388]],fromXYZ:[[2.0415879038107465,-.5650069742788596,-.34473135077832956],[-.9692436362808795,1.8759675015077202,.04155505740717557],[.013444280632031142,-.11836239223101838,1.0151749943912054]]}}),iC=new s3({id:`a98rgb`,cssId:`a98-rgb`,name:`Adobe® 98 RGB compatible`,base:rC,linearGamut:rC,toBase:e=>e.map(e=>Math.abs(e)**(563/256)*Math.sign(e)),fromBase:e=>e.map(e=>Math.abs(e)**(256/563)*Math.sign(e))}),aC=new s3({id:`prophoto-linear`,cssId:`--prophoto-rgb-linear`,name:`Linear ProPhoto`,white:`D50`,base:c3,M:{toXYZ:[[.7977666449006423,.13518129740053308,.0313477341283922],[.2880748288194013,.711835234241873,8993693872564e-17],[0,0,.8251046025104602]],fromXYZ:[[1.3457868816471583,-.25557208737979464,-.05110186497554526],[-.5446307051249019,1.5082477428451468,.02052744743642139],[0,0,1.2119675456389452]]}}),oC=1/512,sC=.03125,cC=new s3({id:`prophoto`,cssId:`prophoto-rgb`,name:`ProPhoto`,base:aC,linearGamut:aC,toBase(e){return e.map(e=>{let t=e<0?-1:1,n=e*t;return n<sC?e/16:t*n**1.8})},fromBase(e){return e.map(e=>{let t=e<0?-1:1,n=e*t;return n>=oC?t*n**(1/1.8):16*e})}}),lC=1.09929682680944,uC=.018053968510807,dC=new s3({id:`--rec2020-oetf`,name:`REC.2020_Scene_Referred`,base:b7,linearGamut:b7,referred:`scene`,toBase(e){return e.map(function(e){let t=e<0?-1:1,n=e*t;return n<uC*4.5?e/4.5:t*((n+lC-1)/lC)**(1/.45)})},fromBase(e){return e.map(function(e){let t=e<0?-1:1,n=e*t;return n>=uC?t*(lC*n**.45-.09929682680944008):4.5*e})}}),fC=new g7({id:`oklch-p3`,cssId:`--oklch-p3`,name:`OKLCh P3`,base:i6,gamutSpace:n9}),pC=new g7({id:`oklch-srgb`,cssId:`--oklch-srgb`,name:`OKLCh sRGB`,base:i6,gamutSpace:t9}),mC=new g7({id:`oklch-rec2020`,cssId:`--oklch-rec2020`,name:`OKLCh Rec.2020`,base:i6,gamutSpace:x7}),hC=new g7({id:`lch-p3`,cssId:`--lch-p3`,name:`LCH P3`,base:g3,gamutSpace:n9}),gC=new g7({id:`lch-srgb`,cssId:`--lch-srgb`,name:`LCH sRGB`,base:g3,gamutSpace:t9}),_C=new g7({id:`lch-rec2020`,cssId:`--lch-rec2020`,name:`LCH Rec.2020`,base:g3,gamutSpace:x7}),vC=2*Math.PI,yC={...w3.M,toLMS:[[.4122214694707629,.5363325372617349,.0514459932675022],[.2119034958178251,.6806995506452344,.1073969535369405],[.0883024591900564,.2817188391361215,.6299787016738222]],toSRGBLinear:[[4.076741636075958,-3.307711539258063,.2309699031821043],[-1.2684379732850315,2.609757349287688,-.341319376002657],[-.0041960761386756,-.7034186179359362,1.7076146940746117]]},bC=[[[-1.8817031,-.80936501],[1.19086277,1.76576728,.59662641,.75515197,.56771245]],[[1.8144408,-1.19445267],[.73956515,-.45954404,.08285427,.12541073,-.14503204]],[[.13110758,1.81333971],[1.35733652,-.00915799,-1.1513021,-.50559606,.00692167]]],xC=Number.MAX_VALUE,SC=.206,CC=.03,wC=1.206/1.03;function TC(e,t){let n=e.length;if(n!==t.length)throw Error(`Vectors of size ${n} and ${t.length} are not aligned`);let r=0;return e.forEach((e,n)=>{r+=e*t[n]}),r}function EC(e){return .5*(wC*e-SC+Math.sqrt((wC*e-SC)*(wC*e-SC)+4*CC*wC*e))}function ew(e){return(e**2+SC*e)/(wC*(e+CC))}function tw(e){let[t,n]=e;return[n/t,n/(1-t)]}function nw(e,t){return[.11516993+1/(7.4477897+4.1590124*t+e*(-2.19557347+1.75198401*t+e*(-2.13704948-10.02301043*t+e*(-4.24894561+5.38770819*t+4.69891013*e)))),.11239642+1/(1.6132032-.68124379*t+e*(.40370612+.90148123*t+e*(-.27087943+.6122399*t+e*(.00299215-.45399568*t-.14661872*e))))]}function rw(e,t){let n=y2(e,yC.LabtoLMS);return n[0]**=3,n[1]**=3,n[2]**=3,y2(n,t,n)}function iw(e,t,n,r){let i=sw(e,t,n,r),a=rw([1,i*e,i*t],n),o=a4(1/Math.max(...a),1/3);return[o,o*i]}function aw(e,t,n,r,i,a,o,s){let c;if(s===void 0&&(s=iw(e,t,a,o)),(n-i)*s[1]-(s[0]-i)*r<=0)c=s[1]*i/(r*s[0]+s[1]*(i-n));else{c=s[1]*(i-1)/(r*(s[0]-1)+s[1]*(i-n));let o=n-i,l=r,u=TC(yC.LabtoLMS[0].slice(1),[e,t]),d=TC(yC.LabtoLMS[1].slice(1),[e,t]),f=TC(yC.LabtoLMS[2].slice(1),[e,t]),p=o+l*u,m=o+l*d,h=o+l*f,g=i*(1-c)+c*n,_=c*r,ee=g+_*u,te=g+_*d,ne=g+_*f,re=ee**3,ie=te**3,ae=ne**3,oe=3*p*ee**2,se=3*m*te**2,ce=3*h*ne**2,le=6*p**2*ee,ue=6*m**2*te,de=6*h**2*ne,fe=TC(a[0],[re,ie,ae])-1,pe=TC(a[0],[oe,se,ce]),me=TC(a[0],[le,ue,de]),he=pe/(pe*pe-.5*fe*me),ge=-fe*he,_e=TC(a[1],[re,ie,ae])-1,v=TC(a[1],[oe,se,ce]),ve=TC(a[1],[le,ue,de]),ye=v/(v*v-.5*_e*ve),y=-_e*ye,b=TC(a[2],[re,ie,ae])-1,be=TC(a[2],[oe,se,ce]),x=TC(a[2],[le,ue,de]),xe=be/(be*be-.5*b*x),Se=-b*xe;ge=he>=0?ge:xC,y=ye>=0?y:xC,Se=xe>=0?Se:xC,c+=Math.min(ge,Math.min(y,Se))}return c}function ow(e,t,n){let[r,i,a]=e,o=iw(i,a,t,n),s=aw(i,a,r,1,r,t,n,o),c=tw(o),l=s/Math.min(r*c[0],(1-r)*c[1]),u=nw(i,a),d=r*u[0],f=(1-r)*u[1],p=.9*l*Math.sqrt(Math.sqrt(1/(1/d**4+1/f**4)));return d=r*.4,f=(1-r)*.8,[Math.sqrt(1/(1/d**2+1/f**2)),p,s]}function sw(e,t,n,r){let i,a,o,s,c,l,u,d;TC(r[0][0],[e,t])>1?([i,a,o,s,c]=r[0][1],[l,u,d]=n[0]):TC(r[1][0],[e,t])>1?([i,a,o,s,c]=r[1][1],[l,u,d]=n[1]):([i,a,o,s,c]=r[2][1],[l,u,d]=n[2]);let f=i+a*e+o*t+s*e**2+c*e*t,p=TC(yC.LabtoLMS[0].slice(1),[e,t]),m=TC(yC.LabtoLMS[1].slice(1),[e,t]),h=TC(yC.LabtoLMS[2].slice(1),[e,t]),g=1+f*p,_=1+f*m,ee=1+f*h,te=g**3,ne=_**3,re=ee**3,ie=3*p*g**2,ae=3*m*_**2,oe=3*h*ee**2,se=6*p**2*g,ce=6*m**2*_,le=6*h**2*ee,ue=l*te+u*ne+d*re,de=l*ie+u*ae+d*oe,fe=l*se+u*ce+d*le;return f-=ue*de/(de**2-.5*ue*fe)}function cw(e,t,n){let[r,i,a]=e,o=ew(a),s=null,c=null;if(r=m3(r)/360,o!==0&&o!==1&&i!==0){let e=Math.cos(vC*r),a=Math.sin(vC*r),[l,u,d]=ow([o,e,a],t,n),f=.8,p,m,h,g;i<f?(p=1.25*i,m=0,h=f*l,g=1-h/u):(p=5*(i-.8),m=u,h=.2*u**2*1.25**2/l,g=1-h/(d-u));let _=m+p*h/(1-g*p);s=_*e,c=_*a}return[o,s,c]}function lw(e,t,n){let r=e[0],i=0,a=EC(r),o=Math.sqrt(e[1]**2+e[2]**2),s=.5+Math.atan2(-e[2],-e[1])/vC;if(a!==0&&a!==1&&o!==0){let[a,s,c]=ow([r,e[1]/o,e[2]/o],t,n),l=.8,u,d,f,p;o<s?(d=l*a,f=1-d/s,p=o/(d+f*o),i=p*l):(u=s,d=.2*s**2*1.25**2/a,f=1-d/(c-s),p=(o-u)/(d+f*(o-u)),i=l+.2*p)}let c=Math.abs(i)<1e-4;return c||a===0||Math.abs(1-a)<1e-7?(s=null,c||(i=0)):s=m3(s*360),[s,i,a]}var uw=new F({id:`okhsl`,name:`Okhsl`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,1],name:`Saturation`},l:{range:[0,1],name:`Lightness`}},base:w3,gamutSpace:`self`,M:yC,fromBase(e){return lw(e,yC.toSRGBLinear,bC)},toBase(e){return cw(e,yC.toSRGBLinear,bC)},formats:{color:{id:`--okhsl`,coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]}}});uw.rgbGamut=new s3({id:`okhsl-prism`,cssId:`--okhsl-prism`,name:`Okhsl Prism`,base:uw,fromBase(e){return TS.toBase([e[0],e[1]*100,e[2]*100])},toBase(e){let t=TS.fromBase(e);return t[1]/=100,t[2]/=100,t}});var dw=new F({id:`oklrab`,name:`Oklrab`,coords:{l:{refRange:[0,1],name:`Lightness`},a:{refRange:[-.4,.4]},b:{refRange:[-.4,.4]}},white:`D65`,base:w3,fromBase(e){return[EC(e[0]),e[1],e[2]]},toBase(e){return[ew(e[0]),e[1],e[2]]},formats:{color:{coords:[`<percentage> | <number>`,`<number> | <percentage>[-1,1]`,`<number> | <percentage>[-1,1]`]}}}),fw=new F({id:`oklrch`,name:`Oklrch`,coords:{l:{refRange:[0,1],name:`Lightness`},c:{refRange:[0,.4],name:`Chroma`},h:{refRange:[0,360],type:`angle`,name:`Hue`}},white:`D65`,base:dw,fromBase:g3.fromBase,toBase:g3.toBase,formats:{color:{coords:[`<percentage> | <number>`,`<number> | <percentage>[0,1]`,`<number> | <angle>`]}}}),pw={toSRGBLinear:uw.M.toSRGBLinear};function mw(e,t,n){let[r,i,a]=e;r=m3(r)/360;let o=ew(a),s=null,c=null;if(o!==0&&i!==0){let e=Math.cos(vC*r),l=Math.sin(vC*r),[u,d]=tw(iw(e,l,t,n)),f=.5,p=1-f/u,m=1-i*f/(f+d-d*p*i),h=i*d*f/(f+d-d*p*i);o=a*m;let g=a*h,_=ew(m),ee=h*_/m,te=ew(o);g=g*te/o,o=te;let[ne,re,ie]=rw([_,e*ee,l*ee],t),ae=a4(1/Math.max(Math.max(ne,re),Math.max(ie,0)),1/3);o*=ae,g*=ae,s=g*e,c=g*l}return[o,s,c]}function hw(e,t,n){let r=e[0],i=0,a=EC(r),o=Math.sqrt(e[1]**2+e[2]**2),s=.5+Math.atan2(-e[2],-e[1])/vC;if(r!==0&&r!==1&&o!==0){let s=e[1]/o,c=e[2]/o,[l,u]=tw(iw(s,c,t,n)),d=.5,f=1-d/l,p=u/(o+r*u),m=p*r,h=p*o,g=ew(m),_=h*g/m,[ee,te,ne]=rw([g,s*_,c*_],t),re=a4(1/Math.max(Math.max(ee,te),Math.max(ne,0)),1/3);r/=re,o/=re,o=o*EC(r)/r,r=EC(r),a=r/m,i=(d+u)*h/(u*d+u*f*h)}return s=Math.abs(i)<1e-4||a===0?null:m3(s*360),[s,i,a]}var gw=new F({id:`okhsv`,name:`Okhsv`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,1],name:`Saturation`},v:{range:[0,1],name:`Value`}},base:w3,gamutSpace:`self`,M:pw,fromBase(e){return hw(e,pw.toSRGBLinear,bC)},toBase(e){return mw(e,pw.toSRGBLinear,bC)},formats:{color:{id:`--okhsv`,coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]}}});gw.rgbGamut=new s3({id:`okhsv-prism`,cssId:`--okhsv-prism`,name:`Okhsv Prism`,base:gw,fromBase(e){return TS.toBase([e[0],e[1]*100,e[2]*100])},toBase(e){let t=TS.fromBase(e);return t[1]/=100,t[2]/=100,t}});var _w=S4.D65,vw=216/24389,yw=24389/27,[bw,xw]=dS({space:o3,coords:_w}),Sw=new F({id:`luv`,name:`Luv`,coords:{l:{refRange:[0,100],name:`Lightness`},u:{refRange:[-215,215]},v:{refRange:[-215,215]}},white:_w,base:o3,fromBase(e){let t=[T2(e[0]),T2(e[1]),T2(e[2])],n=t[1],[r,i]=dS({space:o3,coords:t});if(!Number.isFinite(r)||!Number.isFinite(i))return[0,0,0];let a=n<=vw?yw*n:116*Math.cbrt(n)-16;return[a,13*a*(r-bw),13*a*(i-xw)]},toBase(e){let[t,n,r]=e;if(t===0||w2(t))return[0,0,0];n=T2(n),r=T2(r);let i=n/(13*t)+bw,a=r/(13*t)+xw,o=t<=8?t/yw:((t+16)/116)**3;return[o*(9*i/(4*a)),o,o*((12-3*i-20*a)/(4*a))]},formats:{color:{id:`--luv`,coords:[`<number> | <percentage>`,`<number> | <percentage>`,`<number> | <percentage>`]}}}),Cw=new F({id:`lchuv`,name:`LChuv`,coords:{l:{refRange:[0,100],name:`Lightness`},c:{refRange:[0,220],name:`Chroma`},h:{refRange:[0,360],type:`angle`,name:`Hue`}},base:Sw,fromBase:g3.fromBase,toBase:g3.toBase,formats:{color:{id:`--lchuv`,coords:[`<number> | <percentage>`,`<number> | <percentage>`,`<number> | <angle>`]}}}),ww=216/24389,Tw=24389/27,Ew=C7.fromXYZ,eT=Ew[0][0],tT=Ew[0][1],nT=Ew[0][2],rT=Ew[1][0],iT=Ew[1][1],aT=Ew[1][2],oT=Ew[2][0],sT=Ew[2][1],cT=Ew[2][2];function lT(e,t,n){let r=t/(Math.sin(n)-e*Math.cos(n));return r<0?1/0:r}function uT(e){let t=(e+16)**3/1560896,n=t>ww?t:e/Tw,r=n*(284517*eT-94839*nT),i=n*(838422*nT+769860*tT+731718*eT),a=n*(632260*nT-126452*tT),o=n*(284517*rT-94839*aT),s=n*(838422*aT+769860*iT+731718*rT),c=n*(632260*aT-126452*iT),l=n*(284517*oT-94839*cT),u=n*(838422*cT+769860*sT+731718*oT),d=n*(632260*cT-126452*sT);return{r0s:r/a,r0i:i*e/a,r1s:r/(a+126452),r1i:(i-769860)*e/(a+126452),g0s:o/c,g0i:s*e/c,g1s:o/(c+126452),g1i:(s-769860)*e/(c+126452),b0s:l/d,b0i:u*e/d,b1s:l/(d+126452),b1i:(u-769860)*e/(d+126452)}}function dT(e,t){let n=t/360*Math.PI*2,r=lT(e.r0s,e.r0i,n),i=lT(e.r1s,e.r1i,n),a=lT(e.g0s,e.g0i,n),o=lT(e.g1s,e.g1i,n),s=lT(e.b0s,e.b0i,n),c=lT(e.b1s,e.b1i,n);return Math.min(r,i,a,o,s,c)}var fT=new F({id:`hsluv`,name:`HSLuv`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,100],name:`Saturation`},l:{range:[0,100],name:`Lightness`}},base:Cw,gamutSpace:t9,rgbGamut:t9,fromBase(e){let[t,n,r]=[T2(e[0]),T2(e[1]),T2(e[2])],i;return t>99.9999999?(i=0,t=100):t<1e-8?t=i=0:i=n/dT(uT(t),r)*100,[r,i,t]},toBase(e){let[t,n,r]=[T2(e[0]),T2(e[1]),T2(e[2])],i;return r>99.9999999?(r=100,i=0):i=r<1e-8?r=0:dT(uT(r),t)/100*n,[r,i,t]},formats:{color:{id:`--hsluv`,coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]}}}),pT=C7.fromXYZ;pT[0][0],pT[0][1],pT[0][2],pT[1][0],pT[1][1],pT[1][2],pT[2][0],pT[2][1],pT[2][2];function mT(e,t){return Math.abs(t)/Math.sqrt(e**2+1)}function hT(e){let t=mT(e.r0s,e.r0i),n=mT(e.r1s,e.r1i),r=mT(e.g0s,e.g0i),i=mT(e.g1s,e.g1i),a=mT(e.b0s,e.b0i),o=mT(e.b1s,e.b1i);return Math.min(t,n,r,i,a,o)}var gT=new F({id:`hpluv`,name:`HPLuv`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,100],name:`Saturation`},l:{range:[0,100],name:`Lightness`}},base:Cw,gamutSpace:`self`,fromBase(e){let[t,n,r]=[T2(e[0]),T2(e[1]),T2(e[2])],i;return t>99.9999999?(i=0,t=100):t<1e-8?t=i=0:i=n/hT(uT(t))*100,[r,i,t]},toBase(e){let[t,n,r]=[T2(e[0]),T2(e[1]),T2(e[2])],i;return r>99.9999999?(r=100,i=0):i=r<1e-8?r=0:hT(uT(r))/100*n,[r,i,t]},formats:{color:{id:`--hpluv`,coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]}}});gT.rgbGamut=new s3({id:`hpluv-prism`,cssId:`--hpluv-prism`,name:`HPLuv Prism`,base:gT,fromBase(e){return TS.toBase(e)},toBase(e){return TS.fromBase(e)}});var _T=.021,vT=Math.sqrt(_T/3),yT=vT*vT*vT,bT=.978,xT=.058,ST=264.5*Math.PI/180,CT=.7,wT=.37,TT={M1:[[.8154832155941288,.36033406153856506,-.12434135574228214],[.03301008352745078,.9292865057066169,.03612192716575443],[.04818827356456861,.2642841575338424,.6334971784195534]],M1_INV:[[1.2325947975032656,-.5557590239287523,.2736201534771583],[-.040801327874216024,1.112228863738653,-.07142753586443781],[-.07673825928337766,-.42172784577108585,1.5875238558143416]],M2:[[.21193779684470104,.7992121834263127,-.00410075161564345],[2.4672018828033475,-2.9877348024830788,.520532919679731],[-.11390787868068575,1.3932982808117473,-1.279390402131062]],M2_INV:[[.9930001151336143,.32599327253052285,.1294508563171392],[.9930001151336139,-.08708353111074627,-.03861361743004929],[.9930001151336136,-.12386097008215022,-.8351991365871061]]},ET=[0,.05,.1,.15,.2,.25,.3,.35,.4,.45,.5,.55,.6,.65,.7,.75,.8,.85,.9,.95,1],eE=[0,.009494013522189627,.02564569838030986,.055259661658689105,.10574901531227408,.16055853320726027,.21405964892993756,.26786230508811226,.3220435246104499,.3739052098520243,.43020997780918835,.4835465162128873,.5399824670411353,.5956710081330342,.6542161666450478,.7115380216519989,.7702762412711669,.8293313467712837,.889406386197059,.9462829573474728,1],tE=ET.length;function nE(e){let t=e/(2*yT),n=2*vT*Math.sinh(Math.asinh(t)/3),r=n*n*n+_T*n-e,i=3*n*n+_T,a=6*n,o=2*i*i-r*a;return Math.abs(o)>1e-30&&(n-=2*r*i/o),n}function rE(e){return e*e*e+_T*e}function iE(e){let t=Math.max(0,Math.min(1,(e-wT)/.63));return Math.sin(Math.PI*t)**2}function aE(e,t,n){let r=Math.sqrt(t*t+n*n);if(r<1e-12)return[t,n];let i=iE(e);if(i<1e-12)return[t,n];let a=Math.atan2(n,t),o=a-ST;o-=Math.round(o/(2*Math.PI))*2*Math.PI;let s=Math.exp(-.5*(o/CT)**2),c=a+xT*i*s;return[r*Math.cos(c),r*Math.sin(c)]}function oE(e,t,n){let r=Math.sqrt(t*t+n*n);if(r<1e-12)return[t,n];let i=iE(e);if(i<1e-12)return[t,n];let a=Math.atan2(n,t),o=CT*CT,s=xT*i,c=a;for(let e=0;e<8;e++){let e=c-ST;e-=Math.round(e/(2*Math.PI))*2*Math.PI;let t=Math.exp(-.5*e*e/o),n=c+s*t-a,r=1+s*t*(-e/o),i=s*t*(-1/o+e*e/(o*o)),l=2*r*r-n*i;Math.abs(l)>1e-30&&(c-=2*n*r/l)}return[r*Math.cos(c),r*Math.sin(c)]}function sE(e){if(e<=0||e>=1)return e;let t=0,n=tE-1;for(;n-t>1;){let r=t+n>>1;ET[r]<=e?t=r:n=r}let r=(e-ET[t])/(ET[n]-ET[t]);return eE[t]+r*(eE[n]-eE[t])}function cE(e){if(e<=eE[0]||e>=eE[tE-1])return e;let t=0,n=tE-1;for(;n-t>1;){let r=t+n>>1;eE[r]<=e?t=r:n=r}let r=(e-eE[t])/(eE[n]-eE[t]);return ET[t]+r*(ET[n]-ET[t])}var lE=new F({id:`helmgen`,name:`HelmGen`,cssId:`--helmgen`,coords:{l:{refRange:[0,1],name:`Lightness`},a:{refRange:[-.6,.6]},b:{refRange:[-.6,.6]}},white:`D65`,base:o3,M:TT,fromBase(e){let t=y2(e,TT.M1),n=nE(Math.max(t[0],0)),r=nE(Math.max(t[1],0)),i=nE(Math.max(t[2],0));{let e=(n+r+i)/3,t=(Math.max(n,r,i)-Math.min(n,r,i))/Math.max(Math.abs(e),1e-30),a=Math.exp(-((t/1e-5)**2));n+=a*(e-n),r+=a*(e-r),i+=a*(e-i)}let[a,o,s]=y2([n,r,i],TT.M2);{let e=Math.sqrt(o*o+s*s);if(e>1e-12){let t=e**+bT/e;o*=t,s*=t}}return a=sE(a),[o,s]=aE(a,o,s),[a,o,s]},toBase(e){let[t,n,r]=e;[n,r]=oE(t,n,r),t=cE(t);{let e=Math.sqrt(n*n+r*r);if(e>1e-12){let t=e**(1/bT)/e;n*=t,r*=t}}let[i,a,o]=y2([t,n,r],TT.M2_INV);{let e=(i+a+o)/3,t=(Math.max(i,a,o)-Math.min(i,a,o))/Math.max(Math.abs(e),1e-30),n=Math.exp(-((t/1e-5)**2));i+=n*(e-i),a+=n*(e-a),o+=n*(e-o)}return y2([rE(i),rE(a),rE(o)],TT.M1_INV)}}),uE=new F({id:`helmgenlch`,name:`HelmGenLCh`,cssId:`--helmgenlch`,coords:{l:{refRange:[0,1],name:`Lightness`},c:{refRange:[0,.65],name:`Chroma`},h:{refRange:[0,360],type:`angle`,name:`Hue`}},white:`D65`,base:lE,fromBase:g3.fromBase,toBase:g3.toBase}),dE=new s3({id:`rec2100-linear`,name:`Linear REC.2100`,white:`D65`,M:y7}),fE=203,pE=2610/2**14,mE=2**14/2610,hE=2523/32,gE=32/2523,_E=.8359375,vE=2413/128,yE=18.6875,bE=new s3({id:`rec2100pq`,cssId:`rec2100-pq`,name:`REC.2100-PQ`,base:dE,linearGamut:dE,toBase(e){return e.map(function(e){return(Math.max(e**gE-_E,0)/(vE-yE*e**gE))**mE*1e4/fE})},fromBase(e){return e.map(function(e){let t=Math.max(e*fE/1e4,0);return((_E+vE*t**pE)/(1+yE*t**pE))**hE})}}),xE=.17883277,SE=.28466892,CE=.55991073,wE=3.7743,TE=new s3({id:`rec2100hlg`,cssId:`rec2100-hlg`,name:`REC.2100-HLG`,referred:`scene`,base:dE,linearGamut:dE,toBase(e){return e.map(function(e){return e<=.5?e**2/3*wE:(Math.exp((e-CE)/xE)+SE)/12*wE})},fromBase(e){return e.map(function(e){return(e/=wE)<=1/12?a4(3*e,.5):xE*Math.log(12*e-SE)+CE})}}),EE={};_4.add(`chromatic-adaptation-start`,e=>{e.options.method&&(e.M=tD(e.W1,e.W2,e.options.method))}),_4.add(`chromatic-adaptation-end`,e=>{e.M||=tD(e.W1,e.W2,e.options.method)});function eD({id:e,toCone_M:t,fromCone_M:n}){EE[e]=arguments[0]}function tD(e,t,n=`Bradford`){let r=EE[n],[i,a,o]=_2(r.toCone_M,e),[s,c,l]=_2(r.toCone_M,t),u=_2([[s/i,0,0],[0,c/a,0],[0,0,l/o]],r.toCone_M);return _2(r.fromCone_M,u)}eD({id:`von Kries`,toCone_M:[[.40024,.7076,-.08081],[-.2263,1.16532,.0457],[0,0,.91822]],fromCone_M:[[1.8599363874558397,-1.1293816185800916,.21989740959619328],[.3611914362417676,.6388124632850422,-6370596838649899e-21],[0,0,1.0890636230968613]]}),eD({id:`Bradford`,toCone_M:[[.8951,.2664,-.1614],[-.7502,1.7135,.0367],[.0389,-.0685,1.0296]],fromCone_M:[[.9869929054667121,-.14705425642099013,.15996265166373122],[.4323052697233945,.5183602715367774,.049291228212855594],[-.00852866457517732,.04004282165408486,.96848669578755]]}),eD({id:`CAT02`,toCone_M:[[.7328,.4296,-.1624],[-.7036,1.6975,.0061],[.003,.0136,.9834]],fromCone_M:[[1.0961238208355142,-.27886900021828726,.18274517938277307],[.4543690419753592,.4735331543074117,.07209780371722911],[-.009627608738429355,-.00569803121611342,1.0153256399545427]]}),eD({id:`CAT16`,toCone_M:[[.401288,.650173,-.051461],[-.250268,1.204414,.045854],[-.002079,.048952,.953127]],fromCone_M:[[1.862067855087233,-1.0112546305316845,.14918677544445172],[.3875265432361372,.6214474419314753,-.008973985167612521],[-.01584149884933386,-.03412293802851557,1.0499644368778496]]}),Object.assign(S4,{A:[1.0985,1,.35585],C:[.98074,1,1.18232],D55:[.95682,1,.92149],D75:[.94972,1,1.22638],E:[1,1,1],F2:[.99186,1,.67393],F7:[.95041,1,1.08747],F11:[1.00962,1,.6435]}),S4.ACES=[.32168/.33767,1,.34065/.33767];var nD=new s3({id:`acescg`,cssId:`--acescg`,name:`ACEScg`,coords:{r:{range:[0,65504],name:`Red`},g:{range:[0,65504],name:`Green`},b:{range:[0,65504],name:`Blue`}},referred:`scene`,white:S4.ACES,M:{toXYZ:[[.6624541811085053,.13400420645643313,.1561876870049078],[.27222871678091454,.6740817658111484,.05368951740793705],[-.005574649490394108,.004060733528982826,1.0103391003129971]],fromXYZ:[[1.6410233796943257,-.32480329418479,-.23642469523761225],[-.6636628587229829,1.6153315916573379,.016756347685530137],[.011721894328375376,-.008284441996237409,.9883948585390215]]}}),rD=2**-16,iD=-.35828683,aD=(Math.log2(65504)+9.72)/17.52,oD=new s3({id:`acescc`,cssId:`--acescc`,name:`ACEScc`,coords:{r:{range:[iD,aD],name:`Red`},g:{range:[iD,aD],name:`Green`},b:{range:[iD,aD],name:`Blue`}},referred:`scene`,base:nD,linearGamut:nD,toBase(e){return e.map(function(e){return e<=-.3013698630136986?(2**(e*17.52-9.72)-rD)*2:e<aD?2**(e*17.52-9.72):65504})},fromBase(e){return e.map(function(e){return e<=0?(Math.log2(rD)+9.72)/17.52:e<rD?(Math.log2(rD+e*.5)+9.72)/17.52:(Math.log2(e)+9.72)/17.52})}}),sD=e({A98RGB:()=>iC,A98RGB_Linear:()=>rC,ACEScc:()=>oD,ACEScg:()=>nD,CAM16_JMh:()=>Tb,HCT:()=>o8,HPLuv:()=>gT,HSL:()=>TS,HSL_P3:()=>ES,HSL_REC2020:()=>eC,HSLuv:()=>fT,HSV:()=>tC,HWB:()=>nC,HelmGen:()=>lE,HelmGenLCh:()=>uE,Helmlab:()=>n7,ICTCP:()=>sb,JzCzHz:()=>T6,Jzazbz:()=>w6,LCH:()=>g3,LCH_P3:()=>hC,LCH_REC_2020:()=>_C,LCH_sRGB:()=>gC,LCHuv:()=>Cw,Lab:()=>p3,Lab_D65:()=>oS,Luv:()=>Sw,OKLCH:()=>i6,OKLCH_P3:()=>fC,OKLCH_REC_2020:()=>mC,OKLCH_sRGB:()=>pC,OKLab:()=>w3,OKLrCH:()=>fw,OKLrab:()=>dw,Okhsl:()=>uw,Okhsv:()=>gw,P3:()=>n9,P3_Linear:()=>S7,ProPhoto:()=>cC,ProPhoto_Linear:()=>aC,REC_2020:()=>x7,REC_2020_Linear:()=>b7,REC_2020_Scene_Referred:()=>dC,REC_2100_HLG:()=>TE,REC_2100_Linear:()=>dE,REC_2100_PQ:()=>bE,XYZ_ABS_D65:()=>d6,XYZ_D50:()=>c3,XYZ_D65:()=>o3,sRGB:()=>t9,sRGB_Linear:()=>w7}),cD=class e{constructor(...e){let t,n,r,i;if(e.length===1){let n={};typeof e[0]==`object`&&Object.getPrototypeOf(e[0]).constructor===Object&&(e[0]={...e[0]}),t=r3(e[0],{parseMeta:n}),n.format&&(this.parseMeta=n)}t?(n=t.space||t.spaceId,r=t.coords,i=t.alpha):[n,r,i]=e,Object.defineProperty(this,"space",{value:F.get(n),writable:!1,enumerable:!0,configurable:!0}),this.coords=r?r.slice():[0,0,0],this.alpha=w2(i)?i:i===void 0?1:r4(0,i,1);for(let e in this.space.coords)Object.defineProperty(this,e,{get:()=>this.get(e),set:t=>this.set(e,t)})}get spaceId(){return this.space.id}clone(){return new e(this.space,this.coords,this.alpha)}toJSON(){return{spaceId:this.spaceId,coords:this.coords,alpha:this.alpha}}display(...t){let n=i9(this,...t);return n.color=new e(n.color),n}static get(t,...n){return c4(t,this)?t:new e(t,...n)}static try(t,n){if(c4(t,this))return t;let r=_7(t,n);return r?new e(r):null}static defineFunction(t,n,r=n){let{instance:i=!0,returns:a}=r,o=function(...t){let r=n(...t);if(a===`color`)r=e.get(r);else if(a===`function<color>`){let t=r;r=function(...n){let r=t(...n);return e.get(r)},Object.assign(r,t)}else a===`array<color>`&&(r=r.map(t=>e.get(t)));return r};t in e||(e[t]=o),i&&(e.prototype[t]=function(...e){return o(this,...e)})}static defineFunctions(t){for(let n in t)e.defineFunction(n,t[n],t[n])}static extend(t){if(t.register)t.register(e);else for(let n in t)e.defineFunction(n,t[n])}};cD.defineFunctions({get:r6,getAll:n6,set:o6,setAll:a6,to:t6,equals:function(e,t){return e=r3(e),t=r3(t),e.space===t.space&&e.alpha===t.alpha&&e.coords.every((e,n)=>e===t.coords[n])},inGamut:e6,toGamut:d7,distance:c6,deltas:function(e,t,{space:n,hue:r=`shorter`}={}){e=r3(e),n||=e.space,n=F.get(n);let i=Object.values(n.coords);[e,t]=[e,t].map(e=>t6(e,n));let[a,o]=[e,t].map(e=>e.coords),s=a.map((e,t)=>{let n=i[t],a=o[t];return n.type===`angle`&&([e,a]=h3(r,[e,a])),a9(e,a)}),c=a9(e.alpha,t.alpha);return{space:n,coords:s,alpha:c}},toString:v7}),Object.assign(cD,{util:b2,hooks:_4,WHITES:S4,Space:F,spaces:F.registry,parse:T4,defaults:v4});for(let e of Object.keys(sD))F.register(sD[e]);for(let e in F.registry)lD(e,F.registry[e]);_4.add(`colorspace-init-end`,e=>{lD(e.id,e),e.aliases?.forEach(t=>{lD(t,e)})});function lD(e,t){let n=e.replace(/-/g,`_`);Object.defineProperty(cD.prototype,n,{get(){let n=this.getAll(e);if(typeof Proxy>`u`)return n;let r=new Proxy(n,{has:(e,n)=>{try{return F.resolveCoord([t,n]),!0}catch{}return Reflect.has(e,n)},get:(e,n,i)=>{if(n&&typeof n!=`symbol`&&!(n in e)&&n in r){let{index:r}=F.resolveCoord([t,n]);if(r>=0)return e[r]}return Reflect.get(e,n,i)},set:(n,r,i,a)=>{if(r&&typeof r!=`symbol`&&!(r in n)||Number(r)>=0){let{index:a}=F.resolveCoord([t,r]);if(a>=0)return n[a]=i,this.setAll(e,n),!0}return Reflect.set(n,r,i,a)}});return r},set(t){this.setAll(e,t)},configurable:!0,enumerable:!0})}cD.extend(l7),cD.extend({deltaE:mS}),Object.assign(cD,{deltaEMethods:l7}),cD.extend(hS),cD.extend({contrast:function(e,t,n){x2(n)&&(n={algorithm:n});let{algorithm:r,...i}=n||{};if(!r){let e=Object.keys(lS).map(e=>e.replace(/^contrast/,``)).join(`, `);throw TypeError(`contrast() function needs a contrast algorithm. Please specify one of: ${e}`)}e=r3(e),t=r3(t);for(let n in lS)if(`contrast`+r.toLowerCase()===n.toLowerCase())return lS[n](e,t,i);throw TypeError(`Unknown contrast algorithm: ${r}`)}}),cD.extend(uS),cD.extend(o9),cD.extend(vS),cD.extend(lS);var uD=cD,dD=Symbol(`no update`);function fD(e){return e!==dD}function pD(e){return Array.isArray(e)}function mD(e){return typeof e==`bigint`}function hD(e){return typeof e==`boolean`}function gD(e){return e instanceof globalThis.Date}function _D(e){return typeof e==`number`}function vD(e){return typeof e==`object`&&!!e}function yD(e){return e instanceof globalThis.RegExp}function bD(e){return typeof e==`string`}function xD(e){return e instanceof globalThis.Uint8Array}function SD(e){return e===void 0}function CD(e){let t={};for(let n of Object.getOwnPropertyNames(e))t[n]=wD(e[n]);for(let n of Object.getOwnPropertySymbols(e))t[n]=wD(e[n]);return t}function wD(e){return pD(e)?e.map(e=>wD(e)):gD(e)?function(e){return new Date(e.getTime())}(e):xD(e)?function(e){return new Uint8Array(e)}(e):yD(e)?new RegExp(e.source,e.flags):vD(e)?CD(e):e}function TD(e){return wD(e)}function ED(e,t){return TD(t===void 0?e:{...t,...e})}function eO(e){return oO(e)&&globalThis.Symbol.asyncIterator in e}function tO(e){return oO(e)&&globalThis.Symbol.iterator in e}function nO(e){return e instanceof globalThis.Promise}function rO(e){return e instanceof Date&&globalThis.Number.isFinite(e.getTime())}function iO(e){return e instanceof globalThis.Uint8Array}function aO(e,t){return t in e}function oO(e){return typeof e==`object`&&!!e}function sO(e){return globalThis.Array.isArray(e)&&!globalThis.ArrayBuffer.isView(e)}function cO(e){return e===void 0}function lO(e){return e===null}function uO(e){return typeof e==`boolean`}function dO(e){return typeof e==`number`}function fO(e){return globalThis.Number.isInteger(e)}function pO(e){return typeof e==`bigint`}function mO(e){return typeof e==`string`}function hO(e){return typeof e==`function`}function gO(e){return typeof e==`symbol`}function _O(e){return pO(e)||uO(e)||lO(e)||dO(e)||mO(e)||gO(e)||cO(e)}var vO;(function(e){e.InstanceMode=`default`,e.ExactOptionalPropertyTypes=!1,e.AllowArrayObject=!1,e.AllowNaN=!1,e.AllowNullVoid=!1,e.IsExactOptionalProperty=function(t,n){return e.ExactOptionalPropertyTypes?n in t:t[n]!==void 0};function t(t){let n=oO(t);return e.AllowArrayObject?n:n&&!sO(t)}e.IsObjectLike=t,e.IsRecordLike=function(e){return t(e)&&!(e instanceof Date)&&!(e instanceof Uint8Array)},e.IsNumberLike=function(t){return e.AllowNaN?dO(t):Number.isFinite(t)},e.IsVoidLike=function(t){let n=cO(t);return e.AllowNullVoid?n||t===null:n}})(vO||={});function yO(e){let t={};for(let n of Object.getOwnPropertyNames(e))t[n]=bO(e[n]);for(let n of Object.getOwnPropertySymbols(e))t[n]=bO(e[n]);return globalThis.Object.freeze(t)}function bO(e){return pD(e)?function(e){return globalThis.Object.freeze(e).map(e=>bO(e))}(e):gD(e)||xD(e)||yD(e)?e:vD(e)?yO(e):e}function I(e,t){let n=t===void 0?e:{...t,...e};switch(vO.InstanceMode){case`freeze`:return bO(n);case`clone`:return TD(n);default:return n}}var xO=class extends Error{constructor(e){super(e)}},SO=Symbol.for(`TypeBox.Transform`),CO=Symbol.for(`TypeBox.Readonly`),wO=Symbol.for(`TypeBox.Optional`),TO=Symbol.for(`TypeBox.Hint`),L=Symbol.for(`TypeBox.Kind`);function EO(e){return vD(e)&&e[CO]===`Readonly`}function ek(e){return vD(e)&&e[wO]===`Optional`}function tk(e){return pk(e,`Any`)}function nk(e){return pk(e,`Argument`)}function rk(e){return pk(e,`Array`)}function ik(e){return pk(e,`AsyncIterator`)}function ak(e){return pk(e,`BigInt`)}function ok(e){return pk(e,`Boolean`)}function sk(e){return pk(e,`Computed`)}function ck(e){return pk(e,`Constructor`)}function lk(e){return pk(e,`Function`)}function uk(e){return pk(e,`Integer`)}function dk(e){return pk(e,`Intersect`)}function fk(e){return pk(e,`Iterator`)}function pk(e,t){return vD(e)&&L in e&&e[L]===t}function mk(e){return hD(e)||_D(e)||bD(e)}function hk(e){return pk(e,`Literal`)}function gk(e){return pk(e,`MappedKey`)}function _k(e){return pk(e,`MappedResult`)}function vk(e){return pk(e,`Never`)}function yk(e){return pk(e,`Null`)}function bk(e){return pk(e,`Number`)}function xk(e){return pk(e,`Object`)}function Sk(e){return pk(e,`Promise`)}function Ck(e){return pk(e,`Record`)}function wk(e){return pk(e,`Ref`)}function Tk(e){return pk(e,`RegExp`)}function Ek(e){return pk(e,`String`)}function eA(e){return pk(e,`Symbol`)}function tA(e){return pk(e,`TemplateLiteral`)}function nA(e){return vD(e)&&SO in e}function rA(e){return pk(e,`Tuple`)}function iA(e){return pk(e,`Undefined`)}function aA(e){return pk(e,`Union`)}function oA(e){return tk(e)||nk(e)||rk(e)||ok(e)||ak(e)||ik(e)||sk(e)||ck(e)||function(e){return pk(e,`Date`)}(e)||lk(e)||uk(e)||dk(e)||fk(e)||hk(e)||gk(e)||_k(e)||vk(e)||function(e){return pk(e,`Not`)}(e)||yk(e)||bk(e)||xk(e)||Sk(e)||Ck(e)||wk(e)||Tk(e)||Ek(e)||eA(e)||tA(e)||function(e){return pk(e,`This`)}(e)||rA(e)||iA(e)||aA(e)||function(e){return pk(e,`Uint8Array`)}(e)||function(e){return pk(e,`Unknown`)}(e)||function(e){return pk(e,`Unsafe`)}(e)||function(e){return pk(e,`Void`)}(e)||vD(e)&&L in e&&bD(e[L])}var sA=`Argument.Any.Array.AsyncIterator.BigInt.Boolean.Computed.Constructor.Date.Enum.Function.Integer.Intersect.Iterator.Literal.MappedKey.MappedResult.Not.Null.Number.Object.Promise.Record.Ref.RegExp.String.Symbol.TemplateLiteral.This.Tuple.Undefined.Union.Uint8Array.Unknown.Void`.split(`.`);function cA(e){try{return new RegExp(e),!0}catch{return!1}}function lA(e){if(!bD(e))return!1;for(let t=0;t<e.length;t++){let n=e.charCodeAt(t);if(n>=7&&n<=13||n===27||n===127)return!1}return!0}function uA(e){return pA(e)||wj(e)}function dA(e){return SD(e)||mD(e)}function fA(e){return SD(e)||_D(e)}function pA(e){return SD(e)||hD(e)}function mA(e){return SD(e)||bD(e)}function hA(e){return SD(e)||wj(e)}function gA(e){return vD(e)&&e[wO]===`Optional`}function _A(e){return nj(e,`Any`)&&mA(e.$id)}function vA(e){return nj(e,`Array`)&&e.type===`array`&&mA(e.$id)&&wj(e.items)&&fA(e.minItems)&&fA(e.maxItems)&&pA(e.uniqueItems)&&hA(e.contains)&&fA(e.minContains)&&fA(e.maxContains)}function yA(e){return nj(e,`AsyncIterator`)&&e.type===`AsyncIterator`&&mA(e.$id)&&wj(e.items)}function bA(e){return nj(e,`BigInt`)&&e.type===`bigint`&&mA(e.$id)&&dA(e.exclusiveMaximum)&&dA(e.exclusiveMinimum)&&dA(e.maximum)&&dA(e.minimum)&&dA(e.multipleOf)}function xA(e){return nj(e,`Boolean`)&&e.type===`boolean`&&mA(e.$id)}function SA(e){return nj(e,`Constructor`)&&e.type===`Constructor`&&mA(e.$id)&&pD(e.parameters)&&e.parameters.every(e=>wj(e))&&wj(e.returns)}function CA(e){return nj(e,`Date`)&&e.type===`Date`&&mA(e.$id)&&fA(e.exclusiveMaximumTimestamp)&&fA(e.exclusiveMinimumTimestamp)&&fA(e.maximumTimestamp)&&fA(e.minimumTimestamp)&&fA(e.multipleOfTimestamp)}function wA(e){return nj(e,`Function`)&&e.type===`Function`&&mA(e.$id)&&pD(e.parameters)&&e.parameters.every(e=>wj(e))&&wj(e.returns)}function TA(e){return nj(e,`Integer`)&&e.type===`integer`&&mA(e.$id)&&fA(e.exclusiveMaximum)&&fA(e.exclusiveMinimum)&&fA(e.maximum)&&fA(e.minimum)&&fA(e.multipleOf)}function EA(e){return vD(e)&&Object.entries(e).every(([e,t])=>lA(e)&&wj(t))}function ej(e){return nj(e,`Intersect`)&&!(bD(e.type)&&e.type!==`object`)&&pD(e.allOf)&&e.allOf.every(e=>wj(e)&&!(vD(e)&&SO in e))&&mA(e.type)&&(pA(e.unevaluatedProperties)||hA(e.unevaluatedProperties))&&mA(e.$id)}function tj(e){return nj(e,`Iterator`)&&e.type===`Iterator`&&mA(e.$id)&&wj(e.items)}function nj(e,t){return vD(e)&&L in e&&e[L]===t}function rj(e){return oj(e)&&bD(e.const)}function ij(e){return oj(e)&&_D(e.const)}function aj(e){return oj(e)&&hD(e.const)}function oj(e){var t;return nj(e,`Literal`)&&mA(e.$id)&&(t=e.const,hD(t)||_D(t)||bD(t))}function sj(e){return nj(e,`Never`)&&vD(e.not)&&Object.getOwnPropertyNames(e.not).length===0}function cj(e){return nj(e,`Not`)&&wj(e.not)}function lj(e){return nj(e,`Null`)&&e.type===`null`&&mA(e.$id)}function uj(e){return nj(e,`Number`)&&e.type===`number`&&mA(e.$id)&&fA(e.exclusiveMaximum)&&fA(e.exclusiveMinimum)&&fA(e.maximum)&&fA(e.minimum)&&fA(e.multipleOf)}function dj(e){return nj(e,`Object`)&&e.type===`object`&&mA(e.$id)&&EA(e.properties)&&uA(e.additionalProperties)&&fA(e.minProperties)&&fA(e.maxProperties)}function fj(e){return nj(e,`Promise`)&&e.type===`Promise`&&mA(e.$id)&&wj(e.item)}function pj(e){return nj(e,`Record`)&&e.type===`object`&&mA(e.$id)&&uA(e.additionalProperties)&&vD(e.patternProperties)&&(e=>{let t=Object.getOwnPropertyNames(e.patternProperties);return t.length===1&&cA(t[0])&&vD(e.patternProperties)&&wj(e.patternProperties[t[0]])})(e)}function mj(e){return nj(e,`RegExp`)&&mA(e.$id)&&bD(e.source)&&bD(e.flags)&&fA(e.maxLength)&&fA(e.minLength)}function hj(e){var t,n;return nj(e,`String`)&&e.type===`string`&&mA(e.$id)&&fA(e.minLength)&&fA(e.maxLength)&&(t=e.pattern,SD(t)||bD(t)&&lA(t)&&cA(t))&&(n=e.format,SD(n)||bD(n)&&lA(n))}function gj(e){return nj(e,`Symbol`)&&e.type===`symbol`&&mA(e.$id)}function _j(e){return nj(e,`TemplateLiteral`)&&e.type===`string`&&bD(e.pattern)&&e.pattern[0]===`^`&&e.pattern[e.pattern.length-1]===`$`}function vj(e){return nj(e,`Tuple`)&&e.type===`array`&&mA(e.$id)&&_D(e.minItems)&&_D(e.maxItems)&&e.minItems===e.maxItems&&(SD(e.items)&&SD(e.additionalItems)&&e.minItems===0||pD(e.items)&&e.items.every(e=>wj(e)))}function yj(e){return nj(e,`Undefined`)&&e.type===`undefined`&&mA(e.$id)}function bj(e){return nj(e,`Union`)&&mA(e.$id)&&vD(e)&&pD(e.anyOf)&&e.anyOf.every(e=>wj(e))}function xj(e){return nj(e,`Uint8Array`)&&e.type===`Uint8Array`&&mA(e.$id)&&fA(e.minByteLength)&&fA(e.maxByteLength)}function Sj(e){return nj(e,`Unknown`)&&mA(e.$id)}function Cj(e){return nj(e,`Void`)&&e.type===`void`&&mA(e.$id)}function wj(e){return vD(e)&&(_A(e)||nj(e,`Argument`)&&_D(e.index)||vA(e)||xA(e)||bA(e)||yA(e)||nj(e,`Computed`)&&bD(e.target)&&pD(e.parameters)&&e.parameters.every(e=>wj(e))||SA(e)||CA(e)||wA(e)||TA(e)||ej(e)||tj(e)||oj(e)||nj(e,`MappedKey`)&&pD(e.keys)&&e.keys.every(e=>_D(e)||bD(e))||nj(e,`MappedResult`)&&EA(e.properties)||sj(e)||cj(e)||lj(e)||uj(e)||dj(e)||fj(e)||pj(e)||nj(e,`Ref`)&&mA(e.$id)&&bD(e.$ref)||mj(e)||hj(e)||gj(e)||_j(e)||nj(e,`This`)&&mA(e.$id)&&bD(e.$ref)||vj(e)||yj(e)||bj(e)||xj(e)||Sj(e)||function(e){return nj(e,`Unsafe`)}(e)||Cj(e)||vD(e)&&L in e&&bD(e[L])&&!sA.includes(e[L]))}var Tj=`(true|false)`,Ej=`(0|[1-9][0-9]*)`,eM=`(.*)`,tM=`^${Ej}$`,nM=`^${eM}$`,rM=`^(?!.*)$`,iM=new Map;function aM(e){return iM.has(e)}function oM(e){return iM.get(e)}var sM=new Map;function cM(e){return sM.has(e)}function lM(e,t){sM.set(e,t)}function uM(e){return sM.get(e)}function dM(e){let t=[];for(let n of e)t.push(...n);return t}function fM(e){return I({[L]:`Any`},e)}function pM(e,t){return I({[L]:`Array`,type:`array`,items:e},t)}function mM(e){return I({[L]:`Argument`,index:e})}function hM(e,t){return I({[L]:`AsyncIterator`,type:`AsyncIterator`,items:e},t)}function gM(e,t,n){return I({[L]:`Computed`,target:e,parameters:t},n)}function _M(e,t){return t.reduce((e,t)=>function(e,t){let{[t]:n,...r}=e;return r}(e,t),e)}function vM(e){return I({[L]:`Never`,not:{}},e)}function yM(e){return I({[L]:`MappedResult`,properties:e})}function bM(e,t,n){return I({[L]:`Constructor`,type:`Constructor`,parameters:e,returns:t},n)}function xM(e,t,n){return I({[L]:`Function`,type:`Function`,parameters:e,returns:t},n)}function SM(e,t){return I({[L]:`Union`,anyOf:e},t)}function CM(e){return e.map(e=>ek(e)?function(e){return _M(e,[wO])}(e):e)}function wM(e,t){return e.length===1?I(e[0],t):e.length===0?vM(t):function(e,t){return e.some(e=>ek(e))?nF(SM(CM(e),t)):SM(CM(e),t)}(e,t)}function TM(e,t){return e.length===0?vM(t):e.length===1?I(e[0],t):SM(e,t)}var EM=class extends xO{};function eN(e,t,n){return e[t]===n&&e.charCodeAt(t-1)!==92}function tN(e,t){return eN(e,t,`(`)}function nN(e,t){return eN(e,t,`)`)}function rN(e,t){return eN(e,t,`|`)}function iN(e){if(!(tN(e,0)&&nN(e,e.length-1)))return!1;let t=0;for(let n=0;n<e.length;n++)if(tN(e,n)&&(t+=1),nN(e,n)&&--t,t===0&&n!==e.length-1)return!1;return!0}function aN(e){let t=0;for(let n=0;n<e.length;n++)if(tN(e,n)&&(t+=1),nN(e,n)&&--t,rN(e,n)&&t===0)return!0;return!1}function oN(e){for(let t=0;t<e.length;t++)if(tN(e,t))return!0;return!1}function sN(e){let[t,n]=[0,0],r=[];for(let i=0;i<e.length;i++)if(tN(e,i)&&(t+=1),nN(e,i)&&--t,rN(e,i)&&t===0){let t=e.slice(n,i);t.length>0&&r.push(lN(t)),n=i+1}let i=e.slice(n);return i.length>0&&r.push(lN(i)),r.length===0?{type:`const`,const:``}:r.length===1?r[0]:{type:`or`,expr:r}}function cN(e){function t(e,t){if(!tN(e,t))throw new EM(`TemplateLiteralParser: Index must point to open parens`);let n=0;for(let r=t;r<e.length;r++)if(tN(e,r)&&(n+=1),nN(e,r)&&--n,n===0)return[t,r];throw new EM(`TemplateLiteralParser: Unclosed group parens in expression`)}function n(e,t){for(let n=t;n<e.length;n++)if(tN(e,n))return[t,n];return[t,e.length]}let r=[];for(let i=0;i<e.length;i++)if(tN(e,i)){let[n,a]=t(e,i),o=e.slice(n,a+1);r.push(lN(o)),i=a}else{let[t,a]=n(e,i),o=e.slice(t,a);o.length>0&&r.push(lN(o)),i=a-1}return r.length===0?{type:`const`,const:``}:r.length===1?r[0]:{type:`and`,expr:r}}function lN(e){return iN(e)?lN(e.slice(1,e.length-1)):aN(e)?sN(e):oN(e)?cN(e):{type:`const`,const:e.replace(/\\\$/g,`$`).replace(/\\\*/g,`*`).replace(/\\\^/g,`^`).replace(/\\\|/g,`|`).replace(/\\\(/g,`(`).replace(/\\\)/g,`)`)}}function uN(e){return lN(e.slice(1,e.length-1))}var dN=class extends xO{};function fN(e){return e.type===`or`&&e.expr.length===2&&e.expr[0].type===`const`&&e.expr[0].const===`0`&&e.expr[1].type===`const`&&e.expr[1].const===`[1-9][0-9]*`}function pN(e){return e.type===`or`&&e.expr.length===2&&e.expr[0].type===`const`&&e.expr[0].const===`true`&&e.expr[1].type===`const`&&e.expr[1].const===`false`}function mN(e){return fN(e)||e.type===`const`&&e.const===`.*`?!1:pN(e)?!0:e.type===`and`||e.type===`or`?e.expr.every(e=>mN(e)):e.type===`const`||(()=>{throw new dN(`Unknown expression type`)})()}var hN=class extends xO{};function*gN(e){if(e.length===1)return yield*e[0];for(let t of e[0])for(let n of gN(e.slice(1)))yield`${t}${n}`}function*_N(e){return yield*gN(e.expr.map(e=>[...bN(e)]))}function*vN(e){for(let t of e.expr)yield*bN(t)}function*yN(e){return yield e.const}function*bN(e){return e.type===`and`?yield*_N(e):e.type===`or`?yield*vN(e):e.type===`const`?yield*yN(e):(()=>{throw new hN(`Unknown expression`)})()}function xN(e){let t=uN(e.pattern);return mN(t)?[...bN(t)]:[]}function SN(e,t){return I({[L]:`Literal`,const:e,type:typeof e},t)}function CN(e){return I({[L]:`Boolean`,type:`boolean`},e)}function wN(e){return I({[L]:`BigInt`,type:`bigint`},e)}function TN(e){return I({[L]:`Number`,type:`number`},e)}function EN(e){return I({[L]:`String`,type:`string`},e)}function*eP(e){let t=e.trim().replace(/"|'/g,``);return t===`boolean`?yield CN():t===`number`?yield TN():t===`bigint`?yield wN():t===`string`?yield EN():yield(()=>{let e=t.split(`|`).map(e=>SN(e.trim()));return e.length===0?vM():e.length===1?e[0]:wM(e)})()}function*tP(e){if(e[1]!==`{`)return yield*[SN(`$`),...nP(e.slice(1))];for(let t=2;t<e.length;t++)if(e[t]===`}`){let n=eP(e.slice(2,t)),r=nP(e.slice(t+1));return yield*[...n,...r]}yield SN(e)}function*nP(e){for(let t=0;t<e.length;t++)if(e[t]===`$`)return yield*[SN(e.slice(0,t)),...tP(e.slice(t))];yield SN(e)}var rP=class extends xO{};function iP(e,t){return tA(e)?e.pattern.slice(1,e.pattern.length-1):aA(e)?`(${e.anyOf.map(e=>iP(e,t)).join(`|`)})`:bk(e)||uk(e)||ak(e)?`${t}${Ej}`:Ek(e)?`${t}${eM}`:hk(e)?`${t}${e.const.toString().replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}`:ok(e)?`${t}${Tj}`:(()=>{throw new rP(`Unexpected Kind '${e[L]}'`)})()}function aP(e){return`^${e.map(e=>iP(e,``)).join(``)}$`}function oP(e){return wM(xN(e).map(e=>SN(e)))}function sP(e,t){let n=bD(e)?aP(function(e){return[...nP(e)]}(e)):aP(e);return I({[L]:`TemplateLiteral`,type:`string`,pattern:n},t)}function cP(e){let t=[];for(let n of e)t.push(...lP(n));return t}function lP(e){return[...new Set(tA(e)?function(e){return xN(e).map(e=>e.toString())}(e):aA(e)?cP(e.anyOf):hk(e)?function(e){return[e.toString()]}(e.const):bk(e)||uk(e)?[`[number]`]:[])]}function uP(e,t,n){let r={};for(let i of Object.getOwnPropertyNames(t))r[i]=hP(e,lP(t[i]),n);return r}function dP(e,t){return e.map(e=>fP(e,t))}function fP(e,t){return dk(e)?function(e,t){return oF(dP(e,t).filter(e=>!vk(e)))}(e.allOf,t):aA(e)?function(e,t){var n;return wM((n=dP(e,t)).some(e=>vk(e))?[]:n)}(e.anyOf,t):rA(e)?function(e,t){return t in e?e[t]:t===`[number]`?wM(e):vM()}(e.items??[],t):rk(e)?function(e,t){return t===`[number]`?e:vM()}(e.items,t):xk(e)?function(e,t){return t in e?e[t]:vM()}(e.properties,t):vM()}function pP(e,t){return t.map(t=>fP(e,t))}function mP(e,t){return wM(pP(e,t))}function hP(e,t,n){if(wk(e)||wk(t)){if(!oA(e)||!oA(t))throw new xO(`Index types using Ref parameters require both Type and Key to be of TSchema`);return gM(`Index`,[e,t])}return _k(t)?function(e,t,n){return yM(function(e,t,n){return uP(e,t.properties,n)}(e,t,n))}(e,t,n):gk(t)?function(e,t,n){return yM(function(e,t,n){return function(e,t,n){return t.reduce((t,r)=>({...t,...function(e,t,n){return{[t]:hP(e,[t],TD(n))}}(e,r,n)}),{})}(e,t.keys,n)}(e,t,n))}(e,t,n):I(oA(t)?mP(e,lP(t)):mP(e,t),n)}function gP(e,t){return I({[L]:`Iterator`,type:`Iterator`,items:e},t)}var _P=function(e,t){let n=function(e){return globalThis.Object.keys(e).filter(t=>!ek(e[t]))}(e);return I(n.length>0?{[L]:`Object`,type:`object`,required:n,properties:e}:{[L]:`Object`,type:`object`,properties:e},t)};function vP(e,t){return I({[L]:`Promise`,type:`Promise`,item:e},t)}function yP(e,t){let n=t??!0;return _k(e)?function(e,t){return yM(function(e,t){return bP(e.properties,t)}(e,t))}(e,n):function(e,t){return t===!1?function(e){return I(_M(e,[CO]))}(e):function(e){return I({...e,[CO]:`Readonly`})}(e)}(e,n)}function bP(e,t){let n={};for(let r of globalThis.Object.getOwnPropertyNames(e))n[r]=yP(e[r],t);return n}function xP(e,t){return I(e.length>0?{[L]:`Tuple`,type:`array`,items:e,additionalItems:!1,minItems:e.length,maxItems:e.length}:{[L]:`Tuple`,type:`array`,minItems:e.length,maxItems:e.length},t)}function SP(e,t){return e in t?EP(e,t[e]):yM(t)}function CP(e){let t={};for(let n of e)t[n]=SN(n);return t}function wP(e,t){return t.map(t=>EP(e,t))}function TP(e,t){let n={};for(let r of globalThis.Object.getOwnPropertyNames(t))n[r]=EP(e,t[r]);return n}function EP(e,t){let n={...t};return ek(t)?nF(EP(e,_M(t,[wO]))):EO(t)?yP(EP(e,_M(t,[CO]))):_k(t)?SP(e,t.properties):gk(t)?function(e,t){return SP(e,function(e,t){return function(e,t){return e.includes(t)}(t,e)?{[e]:SN(e)}:CP(t)}(e,t))}(e,t.keys):ck(t)?bM(wP(e,t.parameters),EP(e,t.returns),n):lk(t)?xM(wP(e,t.parameters),EP(e,t.returns),n):ik(t)?hM(EP(e,t.items),n):fk(t)?gP(EP(e,t.items),n):dk(t)?sF(wP(e,t.allOf),n):aA(t)?TM(wP(e,t.anyOf),n):rA(t)?xP(wP(e,t.items??[]),n):xk(t)?_P(TP(e,t.properties),n):rk(t)?pM(EP(e,t.items),n):Sk(t)?vP(EP(e,t.item),n):t}function eF(e,t){let n={};for(let r of e)n[r]=EP(r,t);return n}function tF(e,t,n){let r=oA(e)?lP(e):e;return _P(eF(r,t({[L]:`MappedKey`,keys:r})),n)}function nF(e,t){let n=t??!0;return _k(e)?function(e,t){return yM(function(e,t){return rF(e.properties,t)}(e,t))}(e,n):function(e,t){return t===!1?function(e){return I(_M(e,[wO]))}(e):function(e){return I({...e,[wO]:`Optional`})}(e)}(e,n)}function rF(e,t){let n={};for(let r of globalThis.Object.getOwnPropertyNames(e))n[r]=nF(e[r],t);return n}function iF(e,t={}){let n=e.every(e=>xk(e)),r=oA(t.unevaluatedProperties)?{unevaluatedProperties:t.unevaluatedProperties}:{};return I(t.unevaluatedProperties===!1||oA(t.unevaluatedProperties)||n?{...r,[L]:`Intersect`,type:`object`,allOf:e}:{...r,[L]:`Intersect`,allOf:e},t)}function aF(e){return e.map(e=>ek(e)?function(e){return _M(e,[wO])}(e):e)}function oF(e,t={}){if(e.length===1)return I(e[0],t);if(e.length===0)return vM(t);if(e.some(e=>nA(e)))throw Error(`Cannot intersect transform types`);return function(e,t){return e.every(e=>ek(e))?nF(iF(aF(e),t)):iF(aF(e),t)}(e,t)}function sF(e,t){if(e.length===1)return I(e[0],t);if(e.length===0)return vM(t);if(e.some(e=>nA(e)))throw Error(`Cannot intersect transform types`);return iF(e,t)}function cF(...e){let[t,n]=typeof e[0]==`string`?[e[0],e[1]]:[e[0].$id,e[1]];if(typeof t!=`string`)throw new xO(`Ref: $ref must be a string`);return I({[L]:`Ref`,$ref:t},n)}function lF(e){return e.map(e=>uF(e))}function uF(e,t){return I(sk(e)?function(e,t){return gM(`Awaited`,[gM(e,t)])}(e.target,e.parameters):dk(e)?function(e){return sF(lF(e))}(e.allOf):aA(e)?function(e){return TM(lF(e))}(e.anyOf):Sk(e)?function(e){return uF(e)}(e.item):wk(e)?function(e){return gM(`Awaited`,[cF(e)])}(e.$ref):e,t)}function dF(e){let t=[];for(let n of e)t.push(mF(n));return t}function fF(e){var t=dF(e);return t.length===1?t[0]:t.length>1?function(e,t){return e.reduce((e,t)=>function(e,t){return e.filter(e=>t.includes(e))}(e,t),t)}(t.slice(1),t[0]):[]}function pF(e){return hF?globalThis.Object.getOwnPropertyNames(e).map(e=>e[0]===`^`&&e[e.length-1]===`$`?e.slice(1,e.length-1):e):[]}function mF(e){return dk(e)?function(e){return dM(dF(e))}(e.allOf):aA(e)?fF(e.anyOf):rA(e)?(e.items??[]).map((e,t)=>t.toString()):rk(e)?(e.items,[`[number]`]):xk(e)?function(e){return globalThis.Object.getOwnPropertyNames(e)}(e.properties):Ck(e)?pF(e.patternProperties):[]}var hF=!1;function gF(e){hF=!0;let t=mF(e);return hF=!1,`^(${t.map(e=>`(${e})`).join(`|`)})$`}function _F(e,t){return sk(e)?function(e,t){return gM(`KeyOf`,[gM(e,t)])}(e.target,e.parameters):wk(e)?function(e){return gM(`KeyOf`,[cF(e)])}(e.$ref):_k(e)?function(e,t){return yM(function(e,t){return vF(e.properties,t)}(e,t))}(e,t):function(e,t){return I(wM(mF(e).map(e=>e===`[number]`?TN():SN(e))),t)}(e,t)}function vF(e,t){let n={};for(let r of globalThis.Object.getOwnPropertyNames(e))n[r]=_F(e[r],TD(t));return n}function yF(e){let t=mF(e),n=pP(e,t);return t.map((e,r)=>[t[r],n[r]])}function bF(e){let t=[];for(let n of e)t.push(...mF(n));return function(e){return[...new Set(e)]}(t)}function xF(e,t){let n=[];for(let r of e)n.push(...pP(r,[t]));return n.filter(e=>!vk(e))}function SF(e,t){let n={};for(let r of t)n[r]=oF(xF(e,r));return n}function CF(e,t){return _P(SF(e,bF(e)),t)}function wF(e){return I({[L]:`Date`,type:`Date`},e)}function TF(e){return I({[L]:`Null`,type:`null`},e)}function EF(e){return I({[L]:`Symbol`,type:`symbol`},e)}function eI(e){return I({[L]:`Undefined`,type:`undefined`},e)}function tI(e){return I({[L]:`Uint8Array`,type:`Uint8Array`},e)}function nI(e){return I({[L]:`Unknown`},e)}function rI(e){let t={};for(let n of globalThis.Object.getOwnPropertyNames(e))t[n]=yP(aI(e[n],!1));return t}function iI(e,t){return t===!0?e:yP(e)}function aI(e,t){return vD(e)&&!pD(e)&&!xD(e)&&Symbol.asyncIterator in e||vD(e)&&!pD(e)&&!xD(e)&&Symbol.iterator in e?iI(fM(),t):pD(e)?yP(xP(e.map(e=>aI(e,!1)))):xD(e)?tI():gD(e)?wF():vD(e)?iI(_P(rI(e)),t):function(e){return typeof e==`function`}(e)?iI(xM([],nI()),t):SD(e)?eI():e===null?TF():function(e){return typeof e==`symbol`}(e)?EF():mD(e)?wN():_D(e)||hD(e)||bD(e)?SN(e):_P({})}function oI(e,t){return I(aI(e,!0),t)}function sI(e,t){return ck(e)?xP(e.parameters,t):vM(t)}function cI(e,t){if(SD(e))throw Error(`Enum undefined or empty`);let n=globalThis.Object.getOwnPropertyNames(e).filter(e=>isNaN(e)).map(t=>e[t]);return TM([...new Set(n)].map(e=>SN(e)),{...t,[TO]:`Enum`})}var lI=class extends xO{},R;{let e=R||={};e[e.Union=0]=`Union`,e[e.True=1]=`True`,e[e.False=2]=`False`}function uI(e){return e===R.False?e:R.True}function dI(e){throw new lI(e)}function fI(e){return sj(e)||ej(e)||bj(e)||Sj(e)||_A(e)}function pI(e,t){return sj(t)?CI(e,t):ej(t)?xI(e,t):bj(t)?hL(e,t):Sj(t)?gL(e,t):_A(t)?mI(e,t):dI(`StructuralRight`)}function mI(e,t){return R.True}function hI(e,t){return ej(t)?xI(e,t):bj(t)&&t.anyOf.some(e=>_A(e)||Sj(e))?R.True:bj(t)?R.Union:Sj(t)||_A(t)?R.True:R.Union}function gI(e,t){return aj(e)||xA(e)?R.True:R.False}function _I(e,t){return fI(t)?pI(e,t):dj(t)?sL(e,t):SA(t)?e.parameters.length>t.parameters.length?R.False:e.parameters.every((e,n)=>uI(yL(t.parameters[n],e))===R.True)?uI(yL(e.returns,t.returns)):R.False:R.False}function vI(e,t){return fI(t)?pI(e,t):dj(t)?sL(e,t):wA(t)?e.parameters.length>t.parameters.length?R.False:e.parameters.every((e,n)=>uI(yL(t.parameters[n],e))===R.True)?uI(yL(e.returns,t.returns)):R.False:R.False}function yI(e,t){return oj(e)&&_D(e.const)||uj(e)||TA(e)?R.True:R.False}function bI(e,t){return TA(t)||uj(t)?R.True:fI(t)?pI(e,t):dj(t)?sL(e,t):pj(t)?dL(e,t):R.False}function xI(e,t){return t.allOf.every(t=>yL(e,t)===R.True)?R.True:R.False}function SI(e,t){return oj(t)&&t.const===e.const?R.True:fI(t)?pI(e,t):dj(t)?sL(e,t):pj(t)?dL(e,t):hj(t)?fL(e,t):uj(t)?TI(e,t):TA(t)?yI(e,t):xA(t)?gI(e,t):R.False}function CI(e,t){return R.False}function wI(e){let[t,n]=[e,0];for(;cj(t);)t=t.not,n+=1;return n%2==0?t:nI()}function TI(e,t){return ij(e)||uj(e)||TA(e)?R.True:R.False}function EI(e,t){return fI(t)?pI(e,t):dj(t)?sL(e,t):pj(t)?dL(e,t):TA(t)||uj(t)?R.True:R.False}function eL(e,t){return Object.getOwnPropertyNames(e.properties).length===t}function tL(e){return aL(e)}function nL(e){return eL(e,0)||eL(e,1)&&`description`in e.properties&&bj(e.properties.description)&&e.properties.description.anyOf.length===2&&(hj(e.properties.description.anyOf[0])&&yj(e.properties.description.anyOf[1])||hj(e.properties.description.anyOf[1])&&yj(e.properties.description.anyOf[0]))}function rL(e){return eL(e,0)}function iL(e){return eL(e,0)}function aL(e){let t=TN();return eL(e,0)||eL(e,1)&&`length`in e.properties&&uI(yL(e.properties.length,t))===R.True}function oL(e,t){return yL(e,t)===R.False||gA(e)&&!gA(t)?R.False:R.True}function sL(e,t){return Sj(e)?R.False:_A(e)?R.Union:sj(e)||rj(e)&&tL(t)||ij(e)&&rL(t)||aj(e)&&iL(t)||gj(e)&&nL(t)||bA(e)&&function(e){return eL(e,0)}(t)||hj(e)&&tL(t)||gj(e)&&nL(t)||uj(e)&&rL(t)||TA(e)&&rL(t)||xA(e)&&iL(t)||xj(e)&&function(e){return aL(e)}(t)||CA(e)&&function(e){return eL(e,0)}(t)||SA(e)&&function(e){return eL(e,0)}(t)||wA(e)&&function(e){let t=TN();return eL(e,0)||eL(e,1)&&`length`in e.properties&&uI(yL(e.properties.length,t))===R.True}(t)?R.True:pj(e)&&hj(lL(e))?t[TO]===`Record`?R.True:R.False:pj(e)&&uj(lL(e))&&eL(t,0)?R.True:R.False}function cL(e,t){return fI(t)?pI(e,t):pj(t)?dL(e,t):dj(t)?(()=>{for(let n of Object.getOwnPropertyNames(t.properties)){if(!(n in e.properties)&&!gA(t.properties[n]))return R.False;if(gA(t.properties[n]))return R.True;if(oL(e.properties[n],t.properties[n])===R.False)return R.False}return R.True})():R.False}function lL(e){return`^(0|[1-9][0-9]*)$`in e.patternProperties?TN():`^(.*)$`in e.patternProperties?EN():dI(`Unknown record key pattern`)}function uL(e){return`^(0|[1-9][0-9]*)$`in e.patternProperties?e.patternProperties[tM]:`^(.*)$`in e.patternProperties?e.patternProperties[nM]:dI(`Unable to get record value schema`)}function dL(e,t){let[n,r]=[lL(t),uL(t)];return rj(e)&&uj(n)&&uI(yL(e,r))===R.True?R.True:xj(e)&&uj(n)||hj(e)&&uj(n)||vA(e)&&uj(n)?yL(e,r):dj(e)?(()=>{for(let t of Object.getOwnPropertyNames(e.properties))if(oL(r,e.properties[t])===R.False)return R.False;return R.True})():R.False}function fL(e,t){return oj(e)&&bD(e.const)||hj(e)?R.True:R.False}function pL(e,t){return fI(t)?pI(e,t):dj(t)&&aL(t)||vA(t)&&function(e,t){return vA(t)&&e.items!==void 0&&e.items.every(e=>yL(e,t.items)===R.True)}(e,t)?R.True:vj(t)?SD(e.items)&&!SD(t.items)||!SD(e.items)&&SD(t.items)?R.False:SD(e.items)&&!SD(t.items)||e.items.every((e,n)=>yL(e,t.items[n])===R.True)?R.True:R.False:R.False}function mL(e,t){return fI(t)?pI(e,t):dj(t)?sL(e,t):pj(t)?dL(e,t):Cj(t)?function(e,t){return yj(e)||yj(e)?R.True:R.False}(e,t):yj(t)?R.True:R.False}function hL(e,t){return t.anyOf.some(t=>yL(e,t)===R.True)?R.True:R.False}function gL(e,t){return R.True}function _L(e,t){return sj(t)?CI(e,t):ej(t)?xI(e,t):bj(t)?hL(e,t):_A(t)?mI(e,t):hj(t)?fL(e,t):uj(t)?TI(e,t):TA(t)?yI(e,t):xA(t)?gI(e,t):vA(t)?function(e,t){return Sj(e)?R.False:_A(e)?R.Union:sj(e)?R.True:R.False}(e,t):vj(t)?function(e,t){return sj(e)?R.True:Sj(e)?R.False:_A(e)?R.Union:R.False}(e,t):dj(t)?sL(e,t):Sj(t)?R.True:R.False}function vL(e,t){return ej(t)?xI(e,t):bj(t)?hL(e,t):Sj(t)?gL(e,t):_A(t)?mI(e,t):dj(t)?sL(e,t):Cj(t)?R.True:R.False}function yL(e,t){return _j(e)||_j(t)?function(e,t){return _j(e)?yL(oP(e),t):_j(t)?yL(e,oP(t)):dI(`Invalid fallthrough for TemplateLiteral`)}(e,t):mj(e)||mj(t)?function(e,t){return yL(mj(e)?EN():e,mj(t)?EN():t)}(e,t):cj(e)||cj(t)?function(e,t){return cj(e)?yL(wI(e),t):cj(t)?yL(e,wI(t)):dI(`Invalid fallthrough for Not`)}(e,t):_A(e)?hI(e,t):vA(e)?function(e,t){return dj(t)&&aL(t)?R.True:fI(t)?pI(e,t):vA(t)?uI(yL(e.items,t.items)):R.False}(e,t):bA(e)?function(e,t){return fI(t)?pI(e,t):dj(t)?sL(e,t):pj(t)?dL(e,t):bA(t)?R.True:R.False}(e,t):xA(e)?function(e,t){return fI(t)?pI(e,t):dj(t)?sL(e,t):pj(t)?dL(e,t):xA(t)?R.True:R.False}(e,t):yA(e)?function(e,t){return fI(t)?pI(e,t):yA(t)?uI(yL(e.items,t.items)):R.False}(e,t):SA(e)?_I(e,t):CA(e)?function(e,t){return fI(t)?pI(e,t):dj(t)?sL(e,t):pj(t)?dL(e,t):CA(t)?R.True:R.False}(e,t):wA(e)?vI(e,t):TA(e)?bI(e,t):ej(e)?function(e,t){return e.allOf.some(e=>yL(e,t)===R.True)?R.True:R.False}(e,t):tj(e)?function(e,t){return fI(t)?pI(e,t):tj(t)?uI(yL(e.items,t.items)):R.False}(e,t):oj(e)?SI(e,t):sj(e)?R.True:lj(e)?function(e,t){return fI(t)?pI(e,t):dj(t)?sL(e,t):pj(t)?dL(e,t):lj(t)?R.True:R.False}(e,t):uj(e)?EI(e,t):dj(e)?cL(e,t):pj(e)?function(e,t){return fI(t)?pI(e,t):dj(t)?sL(e,t):pj(t)?yL(uL(e),uL(t)):R.False}(e,t):hj(e)?function(e,t){return fI(t)?pI(e,t):dj(t)?sL(e,t):pj(t)?dL(e,t):hj(t)?R.True:R.False}(e,t):gj(e)?function(e,t){return fI(t)?pI(e,t):dj(t)?sL(e,t):pj(t)?dL(e,t):gj(t)?R.True:R.False}(e,t):vj(e)?pL(e,t):fj(e)?function(e,t){return fI(t)?pI(e,t):dj(t)&&function(e){let t=xM([fM()],fM());return eL(e,0)||eL(e,1)&&`then`in e.properties&&uI(yL(e.properties.then,t))===R.True}(t)?R.True:fj(t)?uI(yL(e.item,t.item)):R.False}(e,t):xj(e)?function(e,t){return fI(t)?pI(e,t):dj(t)?sL(e,t):pj(t)?dL(e,t):xj(t)?R.True:R.False}(e,t):yj(e)?mL(e,t):bj(e)?function(e,t){return e.anyOf.every(e=>yL(e,t)===R.True)?R.True:R.False}(e,t):Sj(e)?_L(e,t):Cj(e)?vL(e,t):dI(`Unknown left type operand '${e[L]}'`)}function bL(e,t){return yL(e,t)}function xL(e,t,n,r,i){let a={};for(let o of globalThis.Object.getOwnPropertyNames(e))a[o]=SL(e[o],t,n,r,TD(i));return a}function SL(e,t,n,r,i){return _k(e)?function(e,t,n,r,i){return yM(function(e,t,n,r,i){return xL(e.properties,t,n,r,i)}(e,t,n,r,i))}(e,t,n,r,i):gk(e)?I(function(e,t,n,r,i){return yM(function(e,t,n,r,i){return function(e,t,n,r,i){return e.reduce((e,a)=>({...e,...function(e,t,n,r,i){return{[e]:SL(SN(e),t,n,r,TD(i))}}(a,t,n,r,i)}),{})}(e.keys,t,n,r,i)}(e,t,n,r,i))}(e,t,n,r,i)):I(function(e,t,n,r){let i=bL(e,t);return i===R.Union?TM([n,r]):i===R.True?n:r}(e,t,n,r),i)}function CL(e){return e[L]===`Intersect`?e.allOf.every(e=>CL(e)):e[L]===`Union`?e.anyOf.some(e=>CL(e)):e[L]===`Not`?function(e){return!CL(e.not)}(e):e[L]===`Undefined`}function wL(e,t,n={}){return tA(e)?I(function(e,t){return wL(oP(e),t)}(e,t),n):_k(e)?I(function(e,t){return yM(function(e,t){return TL(e.properties,t)}(e,t))}(e,t),n):I(aA(e)?function(e,t){let n=e.filter(e=>bL(e,t)===R.False);return n.length===1?n[0]:TM(n)}(e.anyOf,t):bL(e,t)===R.False?e:vM(),n)}function TL(e,t){let n={};for(let r of globalThis.Object.getOwnPropertyNames(e))n[r]=wL(e[r],t);return n}function EL(e,t,n){return tA(e)?I(function(e,t){return EL(oP(e),t)}(e,t),n):_k(e)?I(function(e,t){return yM(function(e,t){return eR(e.properties,t)}(e,t))}(e,t),n):I(aA(e)?function(e,t){let n=e.filter(e=>bL(e,t)!==R.False);return n.length===1?n[0]:TM(n)}(e.anyOf,t):bL(e,t)===R.False?vM():e,n)}function eR(e,t){let n={};for(let r of globalThis.Object.getOwnPropertyNames(e))n[r]=EL(e[r],t);return n}function tR(e,t){return ck(e)?I(e.returns,t):vM(t)}function nR(e){return yP(nF(e))}function rR(e,t,n){return I({[L]:`Record`,type:`object`,patternProperties:{[e]:t}},n)}function iR(e,t,n){let r={};for(let n of e)r[n]=t;return _P(r,{...n,[TO]:`Record`})}function aR(e,t,n={}){return aA(e)?function(e,t,n){return iR(lP(TM(e)),t,n)}(e.anyOf,t,n):tA(e)?function(e,t,n){return function(e){return mN(uN(e.pattern))}(e)?iR(lP(e),t,n):rR(e.pattern,t,n)}(e,t,n):hk(e)?function(e,t,n){return iR([e.toString()],t,n)}(e.const,t,n):ok(e)?function(e,t,n){return _P({true:t,false:t},n)}(e,t,n):uk(e)?function(e,t,n){return rR(tM,t,n)}(e,t,n):bk(e)?function(e,t,n){return rR(tM,t,n)}(e,t,n):Tk(e)?function(e,t,n){return rR(e.source,t,n)}(e,t,n):Ek(e)?function(e,t,n){return rR(SD(e.pattern)?nM:e.pattern,t,n)}(e,t,n):tk(e)?function(e,t,n){return rR(nM,t,n)}(e,t,n):vk(e)?function(e,t,n){return rR(rM,t,n)}(e,t,n):vM(n)}function oR(e){return globalThis.Object.getOwnPropertyNames(e.patternProperties)[0]}function sR(e){return e.patternProperties[oR(e)]}function cR(e,t){let n=aR(uR(e,function(e){let t=oR(e);return t===`^(.*)$`?EN():t===`^(0|[1-9][0-9]*)$`?TN():EN({pattern:t})}(t)),uR(e,sR(t)));return{...t,...n}}function lR(e,t){return t.map(t=>uR(e,t))}function uR(e,t){return ck(t)||lk(t)?function(e,t){return t.parameters=lR(e,t.parameters),t.returns=uR(e,t.returns),t}(e,t):dk(t)?function(e,t){return t.allOf=lR(e,t.allOf),t}(e,t):aA(t)?function(e,t){return t.anyOf=lR(e,t.anyOf),t}(e,t):rA(t)?function(e,t){return SD(t.items)||(t.items=lR(e,t.items)),t}(e,t):rk(t)||ik(t)||fk(t)?function(e,t){return t.items=uR(e,t.items),t}(e,t):Sk(t)?function(e,t){return t.item=uR(e,t.item),t}(e,t):xk(t)?function(e,t){let n=function(e,t){return globalThis.Object.getOwnPropertyNames(t).reduce((n,r)=>({...n,[r]:function(e,t){let n=EO(t),r=ek(t),i=uR(e,t);return n&&r?nR(i):n&&!r?yP(i):!n&&r?nF(i):i}(e,t[r])}),{})}(e,t.properties);return{...t,..._P(n)}}(e,t):Ck(t)?cR(e,t):nk(t)?function(e,t){return t.index in e?e[t.index]:nI()}(e,t):t}function dR(e,t){return uR(t,ED(e))}function fR(e){return I({[L]:`Integer`,type:`integer`},e)}function pR(e,t,n){return yM(function(e,t,n){return function(e,t,n){return e.reduce((e,r)=>({...e,...function(e,t,n){return{[e]:gR(SN(e),t,TD(n))}}(r,t,n)}),{})}(e.keys,t,n)}(e,t,n))}function mR(e,t){return typeof e==`string`?t===`Uncapitalize`?function(e){let[t,n]=[e.slice(0,1),e.slice(1)];return[t.toLowerCase(),n].join(``)}(e):t===`Capitalize`?function(e){let[t,n]=[e.slice(0,1),e.slice(1)];return[t.toUpperCase(),n].join(``)}(e):t===`Uppercase`?e.toUpperCase():t===`Lowercase`?e.toLowerCase():e:e.toString()}function hR(e,t){return e.map(e=>gR(e,t))}function gR(e,t,n={}){return gk(e)?pR(e,t,n):tA(e)?function(e,t,n){let r=uN(e.pattern);return mN(r)?sP([TM(hR([...bN(r)].map(e=>SN(e)),t))],n):{...e,pattern:mR(e.pattern,t)}}(e,t,n):aA(e)?TM(hR(e.anyOf,t),n):hk(e)?SN(mR(e.const,t),n):I(e,n)}function _R(e,t={}){return gR(e,`Capitalize`,t)}function vR(e,t={}){return gR(e,`Lowercase`,t)}function yR(e,t={}){return gR(e,`Uncapitalize`,t)}function bR(e,t={}){return gR(e,`Uppercase`,t)}function xR(e,t,n){let r={};for(let i of globalThis.Object.getOwnPropertyNames(e))r[i]=wR(e[i],t,TD(n));return r}function SR(e,t,n){let r=_M(e,[SO,`$id`,`required`,`properties`]);return _P(function(e,t){return t.reduce((e,t)=>function(e,t){let{[t]:n,...r}=e;return r}(e,t),e)}(n,t),r)}function CR(e,t){return dk(e)?sF(function(e,t){return e.map(e=>CR(e,t))}(e.allOf,t)):aA(e)?TM(function(e,t){return e.map(e=>CR(e,t))}(e.anyOf,t)):xk(e)?SR(e,t,e.properties):_P({})}function wR(e,t,n){let r=pD(t)?function(e){return TM(e.reduce((e,t)=>mk(t)?[...e,SN(t)]:e,[]))}(t):t,i=oA(t)?lP(t):t,a=wk(e),o=wk(t);return _k(e)?function(e,t,n){return yM(function(e,t,n){return xR(e.properties,t,n)}(e,t,n))}(e,i,n):gk(t)?function(e,t,n){return yM(function(e,t,n){return function(e,t,n){return t.reduce((t,r)=>({...t,...function(e,t,n){return{[t]:wR(e,[t],TD(n))}}(e,r,n)}),{})}(e,t.keys,n)}(e,t,n))}(e,t,n):a&&o||!a&&o||a&&!o?gM(`Omit`,[e,r],n):I({...CR(e,i),...n})}function TR(e,t,n){let r={};for(let i of globalThis.Object.getOwnPropertyNames(e))r[i]=tz(e[i],t,TD(n));return r}function ER(e,t){let n={};for(let r of t)r in e&&(n[r]=e[r]);return n}function ez(e,t){return dk(e)?sF(function(e,t){return e.map(e=>ez(e,t))}(e.allOf,t)):aA(e)?TM(function(e,t){return e.map(e=>ez(e,t))}(e.anyOf,t)):xk(e)?function(e,t,n){let r=_M(e,[SO,`$id`,`required`,`properties`]);return _P(ER(n,t),r)}(e,t,e.properties):_P({})}function tz(e,t,n){let r=pD(t)?function(e){return TM(e.reduce((e,t)=>mk(t)?[...e,SN(t)]:e,[]))}(t):t,i=oA(t)?lP(t):t,a=wk(e),o=wk(t);return _k(e)?function(e,t,n){return yM(function(e,t,n){return TR(e.properties,t,n)}(e,t,n))}(e,i,n):gk(t)?function(e,t,n){return yM(function(e,t,n){return function(e,t,n){return t.reduce((t,r)=>({...t,...function(e,t,n){return{[t]:tz(e,[t],TD(n))}}(e,r,n)}),{})}(e,t.keys,n)}(e,t,n))}(e,t,n):a&&o||!a&&o||a&&!o?gM(`Pick`,[e,r],n):I({...ez(e,i),...n})}function nz(e){let t={};for(let n of globalThis.Object.getOwnPropertyNames(e))t[n]=nF(e[n]);return t}function rz(e){return e.map(e=>iz(e))}function iz(e){return sk(e)?function(e,t){return gM(`Partial`,[gM(e,t)])}(e.target,e.parameters):wk(e)?function(e){return gM(`Partial`,[cF(e)])}(e.$ref):dk(e)?sF(rz(e.allOf)):aA(e)?TM(rz(e.anyOf)):xk(e)?function(e,t){let n=_M(e,[SO,`$id`,`required`,`properties`]);return _P(nz(t),n)}(e,e.properties):ak(e)||ok(e)||uk(e)||hk(e)||yk(e)||bk(e)||Ek(e)||eA(e)||iA(e)?e:_P({})}function az(e,t){return _k(e)?function(e,t){return yM(function(e,t){return oz(e.properties,t)}(e,t))}(e,t):I({...iz(e),...t})}function oz(e,t){let n={};for(let r of globalThis.Object.getOwnPropertyNames(e))n[r]=az(e[r],TD(t));return n}function sz(e){let t={};for(let n of globalThis.Object.getOwnPropertyNames(e))t[n]=_M(e[n],[wO]);return t}function cz(e){return e.map(e=>lz(e))}function lz(e){return sk(e)?function(e,t){return gM(`Required`,[gM(e,t)])}(e.target,e.parameters):wk(e)?function(e){return gM(`Required`,[cF(e)])}(e.$ref):dk(e)?sF(cz(e.allOf)):aA(e)?TM(cz(e.anyOf)):xk(e)?function(e,t){let n=_M(e,[SO,`$id`,`required`,`properties`]);return _P(sz(t),n)}(e,e.properties):ak(e)||ok(e)||uk(e)||hk(e)||yk(e)||bk(e)||Ek(e)||eA(e)||iA(e)?e:_P({})}function uz(e,t){return _k(e)?function(e,t){return yM(function(e,t){return dz(e.properties,t)}(e,t))}(e,t):I({...lz(e),...t})}function dz(e,t){let n={};for(let r of globalThis.Object.getOwnPropertyNames(e))n[r]=uz(e[r],t);return n}function fz(e,t){return t in e?wk(e[t])?fz(e,e[t].$ref):hz(e,e[t]):vM()}function pz(e,t,n){let r=function(e,t){return t.map(t=>wk(t)?fz(e,t.$ref):hz(e,t))}(e,n);return t===`Awaited`?function(e){return uF(e[0])}(r):t===`Index`?hP(r[0],r[1]):t===`KeyOf`?function(e){return _F(e[0])}(r):t===`Partial`?function(e){return az(e[0])}(r):t===`Omit`?wR(r[0],r[1]):t===`Pick`?tz(r[0],r[1]):t===`Required`?function(e){return uz(e[0])}(r):vM()}function mz(e,t){return t.map(t=>hz(e,t))}function hz(e,t){return ek(t)?I(hz(e,_M(t,[wO])),t):EO(t)?I(hz(e,_M(t,[CO])),t):nA(t)?I(function(e,t){return wk(t)?{...fz(e,t.$ref),[SO]:t[SO]}:t}(e,t),t):rk(t)?I(function(e,t){return pM(hz(e,t))}(e,t.items),t):ik(t)?I(function(e,t){return hM(hz(e,t))}(e,t.items),t):sk(t)?I(pz(e,t.target,t.parameters)):ck(t)?I(function(e,t,n){return bM(mz(e,t),hz(e,n))}(e,t.parameters,t.returns),t):lk(t)?I(function(e,t,n){return xM(mz(e,t),hz(e,n))}(e,t.parameters,t.returns),t):dk(t)?I(function(e,t){return sF(mz(e,t))}(e,t.allOf),t):fk(t)?I(function(e,t){return gP(hz(e,t))}(e,t.items),t):xk(t)?I(function(e,t){return _P(globalThis.Object.keys(t).reduce((n,r)=>({...n,[r]:hz(e,t[r])}),{}))}(e,t.properties),t):Ck(t)?I(function(e,t){let[n,r]=[hz(e,sR(t)),oR(t)],i=ED(t);return i.patternProperties[r]=n,i}(e,t)):rA(t)?I(function(e,t){return xP(mz(e,t))}(e,t.items||[]),t):aA(t)?I(function(e,t){return TM(mz(e,t))}(e,t.anyOf),t):t}function gz(e){return globalThis.Object.getOwnPropertyNames(e).reduce((t,n)=>({...t,[n]:function(e,t){return t in e?hz(e,e[t]):vM()}(e,n)}),{})}var _z=class{constructor(e){let t=gz(e),n=this.WithIdentifiers(t);this.$defs=n}Import(e,t){let n={...this.$defs,[e]:I(this.$defs[e],t)};return I({[L]:`Import`,$defs:n,$ref:e})}WithIdentifiers(e){return globalThis.Object.getOwnPropertyNames(e).reduce((t,n)=>({...t,[n]:{...e[n],$id:n}}),{})}};function vz(e){return new _z(e)}function yz(e,t){return I({[L]:`Not`,not:e},t)}function bz(e,t){return lk(e)?xP(e.parameters,t):vM()}var xz=0;function Sz(e,t={}){SD(t.$id)&&(t.$id=`T${xz++}`);let n=ED(e({[L]:`This`,$ref:`${t.$id}`}));return n.$id=t.$id,I({[TO]:`Recursive`,...n},t)}function Cz(e,t){let n=bD(e)?new globalThis.RegExp(e):e;return I({[L]:`RegExp`,type:`RegExp`,source:n.source,flags:n.flags},t)}function wz(e){return dk(e)?e.allOf:aA(e)?e.anyOf:rA(e)?e.items??[]:[]}function Tz(e,t){return lk(e)?I(e.returns,t):vM(t)}var Ez=class{constructor(e){this.schema=e}Decode(e){return new eB(this.schema,e)}},eB=class{constructor(e,t){this.schema=e,this.decode=t}EncodeTransform(e,t){let n={Encode:n=>t[SO].Encode(e(n)),Decode:e=>this.decode(t[SO].Decode(e))};return{...t,[SO]:n}}EncodeSchema(e,t){let n={Decode:this.decode,Encode:e};return{...t,[SO]:n}}Encode(e){return nA(this.schema)?this.EncodeTransform(e,this.schema):this.EncodeSchema(e,this.schema)}};function tB(e){return new Ez(e)}function nB(e={}){return I({[L]:e[L]??`Unsafe`},e)}function rB(e){return I({[L]:`Void`,type:`void`},e)}var iB=e({Any:()=>fM,Argument:()=>mM,Array:()=>pM,AsyncIterator:()=>hM,Awaited:()=>uF,BigInt:()=>wN,Boolean:()=>CN,Capitalize:()=>_R,Composite:()=>CF,Const:()=>oI,Constructor:()=>bM,ConstructorParameters:()=>sI,Date:()=>wF,Enum:()=>cI,Exclude:()=>wL,Extends:()=>SL,Extract:()=>EL,Function:()=>xM,Index:()=>hP,InstanceType:()=>tR,Instantiate:()=>dR,Integer:()=>fR,Intersect:()=>sF,Iterator:()=>gP,KeyOf:()=>_F,Literal:()=>SN,Lowercase:()=>vR,Mapped:()=>tF,Module:()=>vz,Never:()=>vM,Not:()=>yz,Null:()=>TF,Number:()=>TN,Object:()=>_P,Omit:()=>wR,Optional:()=>nF,Parameters:()=>bz,Partial:()=>az,Pick:()=>tz,Promise:()=>vP,Readonly:()=>yP,ReadonlyOptional:()=>nR,Record:()=>aR,Recursive:()=>Sz,Ref:()=>cF,RegExp:()=>Cz,Required:()=>uz,Rest:()=>wz,ReturnType:()=>Tz,String:()=>EN,Symbol:()=>EF,TemplateLiteral:()=>sP,Transform:()=>tB,Tuple:()=>xP,Uint8Array:()=>tI,Uncapitalize:()=>yR,Undefined:()=>eI,Union:()=>TM,Unknown:()=>nI,Unsafe:()=>nB,Uppercase:()=>bR,Void:()=>rB});function aB(...e){return new globalThis.Function(...e)}function oB(e){switch(e.errorType){case z.ArrayContains:return`Expected array to contain at least one matching value`;case z.ArrayMaxContains:return`Expected array to contain no more than ${e.schema.maxContains} matching values`;case z.ArrayMinContains:return`Expected array to contain at least ${e.schema.minContains} matching values`;case z.ArrayMaxItems:return`Expected array length to be less or equal to ${e.schema.maxItems}`;case z.ArrayMinItems:return`Expected array length to be greater or equal to ${e.schema.minItems}`;case z.ArrayUniqueItems:return`Expected array elements to be unique`;case z.Array:return`Expected array`;case z.AsyncIterator:return`Expected AsyncIterator`;case z.BigIntExclusiveMaximum:return`Expected bigint to be less than ${e.schema.exclusiveMaximum}`;case z.BigIntExclusiveMinimum:return`Expected bigint to be greater than ${e.schema.exclusiveMinimum}`;case z.BigIntMaximum:return`Expected bigint to be less or equal to ${e.schema.maximum}`;case z.BigIntMinimum:return`Expected bigint to be greater or equal to ${e.schema.minimum}`;case z.BigIntMultipleOf:return`Expected bigint to be a multiple of ${e.schema.multipleOf}`;case z.BigInt:return`Expected bigint`;case z.Boolean:return`Expected boolean`;case z.DateExclusiveMinimumTimestamp:return`Expected Date timestamp to be greater than ${e.schema.exclusiveMinimumTimestamp}`;case z.DateExclusiveMaximumTimestamp:return`Expected Date timestamp to be less than ${e.schema.exclusiveMaximumTimestamp}`;case z.DateMinimumTimestamp:return`Expected Date timestamp to be greater or equal to ${e.schema.minimumTimestamp}`;case z.DateMaximumTimestamp:return`Expected Date timestamp to be less or equal to ${e.schema.maximumTimestamp}`;case z.DateMultipleOfTimestamp:return`Expected Date timestamp to be a multiple of ${e.schema.multipleOfTimestamp}`;case z.Date:return`Expected Date`;case z.Function:return`Expected function`;case z.IntegerExclusiveMaximum:return`Expected integer to be less than ${e.schema.exclusiveMaximum}`;case z.IntegerExclusiveMinimum:return`Expected integer to be greater than ${e.schema.exclusiveMinimum}`;case z.IntegerMaximum:return`Expected integer to be less or equal to ${e.schema.maximum}`;case z.IntegerMinimum:return`Expected integer to be greater or equal to ${e.schema.minimum}`;case z.IntegerMultipleOf:return`Expected integer to be a multiple of ${e.schema.multipleOf}`;case z.Integer:return`Expected integer`;case z.IntersectUnevaluatedProperties:return`Unexpected property`;case z.Intersect:return`Expected all values to match`;case z.Iterator:return`Expected Iterator`;case z.Literal:return`Expected ${typeof e.schema.const==`string`?`'${e.schema.const}'`:e.schema.const}`;case z.Never:return`Never`;case z.Not:return`Value should not match`;case z.Null:return`Expected null`;case z.NumberExclusiveMaximum:return`Expected number to be less than ${e.schema.exclusiveMaximum}`;case z.NumberExclusiveMinimum:return`Expected number to be greater than ${e.schema.exclusiveMinimum}`;case z.NumberMaximum:return`Expected number to be less or equal to ${e.schema.maximum}`;case z.NumberMinimum:return`Expected number to be greater or equal to ${e.schema.minimum}`;case z.NumberMultipleOf:return`Expected number to be a multiple of ${e.schema.multipleOf}`;case z.Number:return`Expected number`;case z.Object:return`Expected object`;case z.ObjectAdditionalProperties:return`Unexpected property`;case z.ObjectMaxProperties:return`Expected object to have no more than ${e.schema.maxProperties} properties`;case z.ObjectMinProperties:return`Expected object to have at least ${e.schema.minProperties} properties`;case z.ObjectRequiredProperty:return`Expected required property`;case z.Promise:return`Expected Promise`;case z.RegExp:return`Expected string to match regular expression`;case z.StringFormatUnknown:return`Unknown format '${e.schema.format}'`;case z.StringFormat:return`Expected string to match '${e.schema.format}' format`;case z.StringMaxLength:return`Expected string length less or equal to ${e.schema.maxLength}`;case z.StringMinLength:return`Expected string length greater or equal to ${e.schema.minLength}`;case z.StringPattern:return`Expected string to match '${e.schema.pattern}'`;case z.String:return`Expected string`;case z.Symbol:return`Expected symbol`;case z.TupleLength:return`Expected tuple to have ${e.schema.maxItems||0} elements`;case z.Tuple:return`Expected tuple`;case z.Uint8ArrayMaxByteLength:return`Expected byte length less or equal to ${e.schema.maxByteLength}`;case z.Uint8ArrayMinByteLength:return`Expected byte length greater or equal to ${e.schema.minByteLength}`;case z.Uint8Array:return`Expected Uint8Array`;case z.Undefined:return`Expected undefined`;case z.Union:return`Expected union value`;case z.Void:return`Expected void`;case z.Kind:return`Expected kind '${e.schema[L]}'`;default:return`Unknown error type`}}var sB=oB,cB=class extends xO{constructor(e){super(`Unable to dereference schema with $id '${e.$ref}'`),this.schema=e}};function lB(e,t){let n=t.find(t=>t.$id===e.$ref);if(n===void 0)throw new cB(e);return dB(n,t)}function uB(e,t){return!mO(e.$id)||t.some(t=>t.$id===e.$id)||t.push(e),t}function dB(e,t){return e[L]===`This`||e[L]===`Ref`?lB(e,t):e}var fB=class extends xO{constructor(e){super(`Unable to hash value`),this.value=e}},pB;{let e=pB||={};e[e.Undefined=0]=`Undefined`,e[e.Null=1]=`Null`,e[e.Boolean=2]=`Boolean`,e[e.Number=3]=`Number`,e[e.String=4]=`String`,e[e.Object=5]=`Object`,e[e.Array=6]=`Array`,e[e.Date=7]=`Date`,e[e.Uint8Array=8]=`Uint8Array`,e[e.Symbol=9]=`Symbol`,e[e.BigInt=10]=`BigInt`}var mB=BigInt(`14695981039346656037`),[hB,gB]=[BigInt(`1099511628211`),BigInt(`18446744073709551616`)],_B=Array.from({length:256}).map((e,t)=>BigInt(t)),vB=new Float64Array(1),yB=new DataView(vB.buffer),bB=new Uint8Array(vB.buffer);function*xB(e){let t=e===0?1:Math.ceil(Math.floor(Math.log2(e)+1)/8);for(let n=0;n<t;n++)yield e>>8*(t-1-n)&255}function SB(e){wB(pB.String);for(let t=0;t<e.length;t++)for(let n of xB(e.charCodeAt(t)))wB(n)}function CB(e){if(sO(e))return function(e){wB(pB.Array);for(let t of e)CB(t)}(e);if(uO(e))return function(e){wB(pB.Boolean),wB(+!!e)}(e);if(pO(e))return function(e){wB(pB.BigInt),yB.setBigInt64(0,e);for(let e of bB)wB(e)}(e);if(rO(e))return function(e){wB(pB.Date),CB(e.getTime())}(e);if(lO(e))return wB(pB.Null),void 0;if(dO(e))return function(e){wB(pB.Number),yB.setFloat64(0,e);for(let e of bB)wB(e)}(e);if(oO(e))return function(e){wB(pB.Object);for(let t of globalThis.Object.getOwnPropertyNames(e).sort())CB(t),CB(e[t])}(e);if(mO(e))return SB(e);if(gO(e))return function(e){wB(pB.Symbol),CB(e.description)}(e);if(iO(e))return function(e){wB(pB.Uint8Array);for(let t=0;t<e.length;t++)wB(e[t])}(e);if(cO(e))return wB(pB.Undefined);throw new fB(e)}function wB(e){mB^=_B[e],mB=mB*hB%gB}function TB(e){return mB=BigInt(`14695981039346656037`),CB(e),mB}var EB=class extends xO{constructor(e){super(`Unknown type`),this.schema=e}};function eV(e){return e[L]===`Any`||e[L]===`Unknown`}function tV(e){return e!==void 0}function nV(e,t,n){return!0}function rV(e,t,n){return!0}function iV(e,t,n){if(!sO(n)||tV(e.minItems)&&!(n.length>=e.minItems)||tV(e.maxItems)&&!(n.length<=e.maxItems))return!1;for(let r of n)if(!lH(e.items,t,r))return!1;if(e.uniqueItems===!0&&!(function(){let e=new Set;for(let t of n){let n=TB(t);if(e.has(n))return!1;e.add(n)}return!0})())return!1;if(!(tV(e.contains)||dO(e.minContains)||dO(e.maxContains)))return!0;let r=tV(e.contains)?e.contains:vM(),i=n.reduce((e,n)=>lH(r,t,n)?e+1:e,0);return!(i===0||dO(e.minContains)&&i<e.minContains||dO(e.maxContains)&&i>e.maxContains)}function aV(e,t,n){return eO(n)}function oV(e,t,n){return!(!pO(n)||tV(e.exclusiveMaximum)&&!(n<e.exclusiveMaximum)||tV(e.exclusiveMinimum)&&!(n>e.exclusiveMinimum)||tV(e.maximum)&&!(n<=e.maximum)||tV(e.minimum)&&!(n>=e.minimum)||tV(e.multipleOf)&&n%e.multipleOf!==BigInt(0))}function sV(e,t,n){return uO(n)}function cV(e,t,n){return lH(e.returns,t,n.prototype)}function lV(e,t,n){return!(!rO(n)||tV(e.exclusiveMaximumTimestamp)&&!(n.getTime()<e.exclusiveMaximumTimestamp)||tV(e.exclusiveMinimumTimestamp)&&!(n.getTime()>e.exclusiveMinimumTimestamp)||tV(e.maximumTimestamp)&&!(n.getTime()<=e.maximumTimestamp)||tV(e.minimumTimestamp)&&!(n.getTime()>=e.minimumTimestamp)||tV(e.multipleOfTimestamp)&&n.getTime()%e.multipleOfTimestamp!==0)}function uV(e,t,n){return hO(n)}function dV(e,t,n){let r=globalThis.Object.values(e.$defs);return lH(e.$defs[e.$ref],[...t,...r],n)}function fV(e,t,n){return!(!fO(n)||tV(e.exclusiveMaximum)&&!(n<e.exclusiveMaximum)||tV(e.exclusiveMinimum)&&!(n>e.exclusiveMinimum)||tV(e.maximum)&&!(n<=e.maximum)||tV(e.minimum)&&!(n>=e.minimum)||tV(e.multipleOf)&&n%e.multipleOf!==0)}function pV(e,t,n){let r=e.allOf.every(e=>lH(e,t,n));if(e.unevaluatedProperties===!1){let t=new RegExp(gF(e)),i=Object.getOwnPropertyNames(n).every(e=>t.test(e));return r&&i}if(oA(e.unevaluatedProperties)){let i=new RegExp(gF(e)),a=Object.getOwnPropertyNames(n).every(r=>i.test(r)||lH(e.unevaluatedProperties,t,n[r]));return r&&a}return r}function mV(e,t,n){return tO(n)}function hV(e,t,n){return n===e.const}function gV(e,t,n){return!1}function _V(e,t,n){return!lH(e.not,t,n)}function vV(e,t,n){return lO(n)}function yV(e,t,n){return!(!vO.IsNumberLike(n)||tV(e.exclusiveMaximum)&&!(n<e.exclusiveMaximum)||tV(e.exclusiveMinimum)&&!(n>e.exclusiveMinimum)||tV(e.minimum)&&!(n>=e.minimum)||tV(e.maximum)&&!(n<=e.maximum)||tV(e.multipleOf)&&n%e.multipleOf!==0)}function bV(e,t,n){if(!vO.IsObjectLike(n)||tV(e.minProperties)&&!(Object.getOwnPropertyNames(n).length>=e.minProperties)||tV(e.maxProperties)&&!(Object.getOwnPropertyNames(n).length<=e.maxProperties))return!1;let r=Object.getOwnPropertyNames(e.properties);for(let i of r){let r=e.properties[i];if(e.required&&e.required.includes(i)){if(!lH(r,t,n[i])||(CL(r)||eV(r))&&!(i in n))return!1}else if(vO.IsExactOptionalProperty(n,i)&&!lH(r,t,n[i]))return!1}if(e.additionalProperties===!1){let t=Object.getOwnPropertyNames(n);return e.required&&e.required.length===r.length&&t.length===r.length?!0:t.every(e=>r.includes(e))}return typeof e.additionalProperties!=`object`||Object.getOwnPropertyNames(n).every(i=>r.includes(i)||lH(e.additionalProperties,t,n[i]))}function xV(e,t,n){return nO(n)}function SV(e,t,n){if(!vO.IsRecordLike(n)||tV(e.minProperties)&&!(Object.getOwnPropertyNames(n).length>=e.minProperties)||tV(e.maxProperties)&&!(Object.getOwnPropertyNames(n).length<=e.maxProperties))return!1;let[r,i]=Object.entries(e.patternProperties)[0],a=new RegExp(r),o=Object.entries(n).every(([e,n])=>!a.test(e)||lH(i,t,n)),s=typeof e.additionalProperties!=`object`||Object.entries(n).every(([n,r])=>a.test(n)?!0:lH(e.additionalProperties,t,r)),c=e.additionalProperties!==!1||Object.getOwnPropertyNames(n).every(e=>a.test(e));return o&&s&&c}function CV(e,t,n){return lH(dB(e,t),t,n)}function wV(e,t,n){let r=new RegExp(e.source,e.flags);return tV(e.minLength)&&!(n.length>=e.minLength)||tV(e.maxLength)&&!(n.length<=e.maxLength)?!1:r.test(n)}function TV(e,t,n){return!mO(n)||tV(e.minLength)&&!(n.length>=e.minLength)||tV(e.maxLength)&&!(n.length<=e.maxLength)||tV(e.pattern)&&!new RegExp(e.pattern).test(n)?!1:tV(e.format)?aM(e.format)?oM(e.format)(n):!1:!0}function EV(e,t,n){return gO(n)}function eH(e,t,n){return mO(n)&&new RegExp(e.pattern).test(n)}function tH(e,t,n){return lH(dB(e,t),t,n)}function nH(e,t,n){if(!sO(n)||e.items===void 0&&n.length!==0||n.length!==e.maxItems)return!1;if(!e.items)return!0;for(let r=0;r<e.items.length;r++)if(!lH(e.items[r],t,n[r]))return!1;return!0}function rH(e,t,n){return cO(n)}function iH(e,t,n){return e.anyOf.some(e=>lH(e,t,n))}function aH(e,t,n){return!(!iO(n)||tV(e.maxByteLength)&&!(n.length<=e.maxByteLength)||tV(e.minByteLength)&&!(n.length>=e.minByteLength))}function oH(e,t,n){return!0}function sH(e,t,n){return vO.IsVoidLike(n)}function cH(e,t,n){return cM(e[L])?uM(e[L])(e,n):!1}function lH(e,t,n){let r=tV(e.$id)?uB(e,t):t,i=e;switch(i[L]){case`Any`:return nV(i,r,n);case`Argument`:return rV(i,r,n);case`Array`:return iV(i,r,n);case`AsyncIterator`:return aV(i,r,n);case`BigInt`:return oV(i,r,n);case`Boolean`:return sV(i,r,n);case`Constructor`:return cV(i,r,n);case`Date`:return lV(i,r,n);case`Function`:return uV(i,r,n);case`Import`:return dV(i,r,n);case`Integer`:return fV(i,r,n);case`Intersect`:return pV(i,r,n);case`Iterator`:return mV(i,r,n);case`Literal`:return hV(i,r,n);case`Never`:return gV(i,r,n);case`Not`:return _V(i,r,n);case`Null`:return vV(i,r,n);case`Number`:return yV(i,r,n);case`Object`:return bV(i,r,n);case`Promise`:return xV(i,r,n);case`Record`:return SV(i,r,n);case`Ref`:return CV(i,r,n);case`RegExp`:return wV(i,r,n);case`String`:return TV(i,r,n);case`Symbol`:return EV(i,r,n);case`TemplateLiteral`:return eH(i,r,n);case`This`:return tH(i,r,n);case`Tuple`:return nH(i,r,n);case`Undefined`:return rH(i,r,n);case`Union`:return iH(i,r,n);case`Uint8Array`:return aH(i,r,n);case`Unknown`:return oH(i,r,n);case`Void`:return sH(i,r,n);default:if(!cM(i[L]))throw new EB(i);return cH(i,r,n)}}function uH(...e){return e.length===3?lH(e[0],e[1],e[2]):lH(e[0],[],e[1])}var z;{let e=z||={};e[e.ArrayContains=0]=`ArrayContains`,e[e.ArrayMaxContains=1]=`ArrayMaxContains`,e[e.ArrayMaxItems=2]=`ArrayMaxItems`,e[e.ArrayMinContains=3]=`ArrayMinContains`,e[e.ArrayMinItems=4]=`ArrayMinItems`,e[e.ArrayUniqueItems=5]=`ArrayUniqueItems`,e[e.Array=6]=`Array`,e[e.AsyncIterator=7]=`AsyncIterator`,e[e.BigIntExclusiveMaximum=8]=`BigIntExclusiveMaximum`,e[e.BigIntExclusiveMinimum=9]=`BigIntExclusiveMinimum`,e[e.BigIntMaximum=10]=`BigIntMaximum`,e[e.BigIntMinimum=11]=`BigIntMinimum`,e[e.BigIntMultipleOf=12]=`BigIntMultipleOf`,e[e.BigInt=13]=`BigInt`,e[e.Boolean=14]=`Boolean`,e[e.DateExclusiveMaximumTimestamp=15]=`DateExclusiveMaximumTimestamp`,e[e.DateExclusiveMinimumTimestamp=16]=`DateExclusiveMinimumTimestamp`,e[e.DateMaximumTimestamp=17]=`DateMaximumTimestamp`,e[e.DateMinimumTimestamp=18]=`DateMinimumTimestamp`,e[e.DateMultipleOfTimestamp=19]=`DateMultipleOfTimestamp`,e[e.Date=20]=`Date`,e[e.Function=21]=`Function`,e[e.IntegerExclusiveMaximum=22]=`IntegerExclusiveMaximum`,e[e.IntegerExclusiveMinimum=23]=`IntegerExclusiveMinimum`,e[e.IntegerMaximum=24]=`IntegerMaximum`,e[e.IntegerMinimum=25]=`IntegerMinimum`,e[e.IntegerMultipleOf=26]=`IntegerMultipleOf`,e[e.Integer=27]=`Integer`,e[e.IntersectUnevaluatedProperties=28]=`IntersectUnevaluatedProperties`,e[e.Intersect=29]=`Intersect`,e[e.Iterator=30]=`Iterator`,e[e.Kind=31]=`Kind`,e[e.Literal=32]=`Literal`,e[e.Never=33]=`Never`,e[e.Not=34]=`Not`,e[e.Null=35]=`Null`,e[e.NumberExclusiveMaximum=36]=`NumberExclusiveMaximum`,e[e.NumberExclusiveMinimum=37]=`NumberExclusiveMinimum`,e[e.NumberMaximum=38]=`NumberMaximum`,e[e.NumberMinimum=39]=`NumberMinimum`,e[e.NumberMultipleOf=40]=`NumberMultipleOf`,e[e.Number=41]=`Number`,e[e.ObjectAdditionalProperties=42]=`ObjectAdditionalProperties`,e[e.ObjectMaxProperties=43]=`ObjectMaxProperties`,e[e.ObjectMinProperties=44]=`ObjectMinProperties`,e[e.ObjectRequiredProperty=45]=`ObjectRequiredProperty`,e[e.Object=46]=`Object`,e[e.Promise=47]=`Promise`,e[e.RegExp=48]=`RegExp`,e[e.StringFormatUnknown=49]=`StringFormatUnknown`,e[e.StringFormat=50]=`StringFormat`,e[e.StringMaxLength=51]=`StringMaxLength`,e[e.StringMinLength=52]=`StringMinLength`,e[e.StringPattern=53]=`StringPattern`,e[e.String=54]=`String`,e[e.Symbol=55]=`Symbol`,e[e.TupleLength=56]=`TupleLength`,e[e.Tuple=57]=`Tuple`,e[e.Uint8ArrayMaxByteLength=58]=`Uint8ArrayMaxByteLength`,e[e.Uint8ArrayMinByteLength=59]=`Uint8ArrayMinByteLength`,e[e.Uint8Array=60]=`Uint8Array`,e[e.Undefined=61]=`Undefined`,e[e.Union=62]=`Union`,e[e.Void=63]=`Void`}var dH=class extends xO{constructor(e){super(`Unknown type`),this.schema=e}};function fH(e){return e.replace(/~/g,`~0`).replace(/\//g,`~1`)}function pH(e){return e!==void 0}var mH=class{constructor(e){this.iterator=e}[Symbol.iterator](){return this.iterator}First(){let e=this.iterator.next();return e.done?void 0:e.value}};function B(e,t,n,r,i=[]){return{type:e,schema:t,path:n,value:r,message:sB({errorType:e,path:n,schema:t,value:r,errors:i}),errors:i}}function*hH(e,t,n,r){}function*gH(e,t,n,r){}function*_H(e,t,n,r){if(!sO(r))return yield B(z.Array,e,n,r);pH(e.minItems)&&!(r.length>=e.minItems)&&(yield B(z.ArrayMinItems,e,n,r)),pH(e.maxItems)&&!(r.length<=e.maxItems)&&(yield B(z.ArrayMaxItems,e,n,r));for(let i=0;i<r.length;i++)yield*SU(e.items,t,`${n}/${i}`,r[i]);if(e.uniqueItems===!0&&!(function(){let e=new Set;for(let t of r){let n=TB(t);if(e.has(n))return!1;e.add(n)}return!0})()&&(yield B(z.ArrayUniqueItems,e,n,r)),!(pH(e.contains)||pH(e.minContains)||pH(e.maxContains)))return;let i=pH(e.contains)?e.contains:vM(),a=r.reduce((e,r,a)=>SU(i,t,`${n}${a}`,r).next().done===!0?e+1:e,0);a===0&&(yield B(z.ArrayContains,e,n,r)),dO(e.minContains)&&a<e.minContains&&(yield B(z.ArrayMinContains,e,n,r)),dO(e.maxContains)&&a>e.maxContains&&(yield B(z.ArrayMaxContains,e,n,r))}function*vH(e,t,n,r){eO(r)||(yield B(z.AsyncIterator,e,n,r))}function*yH(e,t,n,r){if(!pO(r))return yield B(z.BigInt,e,n,r);pH(e.exclusiveMaximum)&&!(r<e.exclusiveMaximum)&&(yield B(z.BigIntExclusiveMaximum,e,n,r)),pH(e.exclusiveMinimum)&&!(r>e.exclusiveMinimum)&&(yield B(z.BigIntExclusiveMinimum,e,n,r)),pH(e.maximum)&&!(r<=e.maximum)&&(yield B(z.BigIntMaximum,e,n,r)),pH(e.minimum)&&!(r>=e.minimum)&&(yield B(z.BigIntMinimum,e,n,r)),pH(e.multipleOf)&&r%e.multipleOf!==BigInt(0)&&(yield B(z.BigIntMultipleOf,e,n,r))}function*bH(e,t,n,r){uO(r)||(yield B(z.Boolean,e,n,r))}function*xH(e,t,n,r){yield*SU(e.returns,t,n,r.prototype)}function*SH(e,t,n,r){if(!rO(r))return yield B(z.Date,e,n,r);pH(e.exclusiveMaximumTimestamp)&&!(r.getTime()<e.exclusiveMaximumTimestamp)&&(yield B(z.DateExclusiveMaximumTimestamp,e,n,r)),pH(e.exclusiveMinimumTimestamp)&&!(r.getTime()>e.exclusiveMinimumTimestamp)&&(yield B(z.DateExclusiveMinimumTimestamp,e,n,r)),pH(e.maximumTimestamp)&&!(r.getTime()<=e.maximumTimestamp)&&(yield B(z.DateMaximumTimestamp,e,n,r)),pH(e.minimumTimestamp)&&!(r.getTime()>=e.minimumTimestamp)&&(yield B(z.DateMinimumTimestamp,e,n,r)),pH(e.multipleOfTimestamp)&&r.getTime()%e.multipleOfTimestamp!==0&&(yield B(z.DateMultipleOfTimestamp,e,n,r))}function*CH(e,t,n,r){hO(r)||(yield B(z.Function,e,n,r))}function*wH(e,t,n,r){let i=globalThis.Object.values(e.$defs);yield*SU(e.$defs[e.$ref],[...t,...i],n,r)}function*TH(e,t,n,r){if(!fO(r))return yield B(z.Integer,e,n,r);pH(e.exclusiveMaximum)&&!(r<e.exclusiveMaximum)&&(yield B(z.IntegerExclusiveMaximum,e,n,r)),pH(e.exclusiveMinimum)&&!(r>e.exclusiveMinimum)&&(yield B(z.IntegerExclusiveMinimum,e,n,r)),pH(e.maximum)&&!(r<=e.maximum)&&(yield B(z.IntegerMaximum,e,n,r)),pH(e.minimum)&&!(r>=e.minimum)&&(yield B(z.IntegerMinimum,e,n,r)),pH(e.multipleOf)&&r%e.multipleOf!==0&&(yield B(z.IntegerMultipleOf,e,n,r))}function*EH(e,t,n,r){let i=!1;for(let a of e.allOf)for(let e of SU(a,t,n,r))i=!0,yield e;if(i)return yield B(z.Intersect,e,n,r);if(e.unevaluatedProperties===!1){let t=new RegExp(gF(e));for(let i of Object.getOwnPropertyNames(r))t.test(i)||(yield B(z.IntersectUnevaluatedProperties,e,`${n}/${i}`,r))}if(typeof e.unevaluatedProperties==`object`){let i=new RegExp(gF(e));for(let a of Object.getOwnPropertyNames(r))if(!i.test(a)){let i=SU(e.unevaluatedProperties,t,`${n}/${a}`,r[a]).next();i.done||(yield i.value)}}}function*eU(e,t,n,r){tO(r)||(yield B(z.Iterator,e,n,r))}function*tU(e,t,n,r){r!==e.const&&(yield B(z.Literal,e,n,r))}function*nU(e,t,n,r){yield B(z.Never,e,n,r)}function*rU(e,t,n,r){SU(e.not,t,n,r).next().done===!0&&(yield B(z.Not,e,n,r))}function*iU(e,t,n,r){lO(r)||(yield B(z.Null,e,n,r))}function*aU(e,t,n,r){if(!vO.IsNumberLike(r))return yield B(z.Number,e,n,r);pH(e.exclusiveMaximum)&&!(r<e.exclusiveMaximum)&&(yield B(z.NumberExclusiveMaximum,e,n,r)),pH(e.exclusiveMinimum)&&!(r>e.exclusiveMinimum)&&(yield B(z.NumberExclusiveMinimum,e,n,r)),pH(e.maximum)&&!(r<=e.maximum)&&(yield B(z.NumberMaximum,e,n,r)),pH(e.minimum)&&!(r>=e.minimum)&&(yield B(z.NumberMinimum,e,n,r)),pH(e.multipleOf)&&r%e.multipleOf!==0&&(yield B(z.NumberMultipleOf,e,n,r))}function*oU(e,t,n,r){if(!vO.IsObjectLike(r))return yield B(z.Object,e,n,r);pH(e.minProperties)&&!(Object.getOwnPropertyNames(r).length>=e.minProperties)&&(yield B(z.ObjectMinProperties,e,n,r)),pH(e.maxProperties)&&!(Object.getOwnPropertyNames(r).length<=e.maxProperties)&&(yield B(z.ObjectMaxProperties,e,n,r));let i=Array.isArray(e.required)?e.required:[],a=Object.getOwnPropertyNames(e.properties),o=Object.getOwnPropertyNames(r);for(let t of i)o.includes(t)||(yield B(z.ObjectRequiredProperty,e.properties[t],`${n}/${fH(t)}`,void 0));if(e.additionalProperties===!1)for(let t of o)a.includes(t)||(yield B(z.ObjectAdditionalProperties,e,`${n}/${fH(t)}`,r[t]));if(typeof e.additionalProperties==`object`)for(let i of o)a.includes(i)||(yield*SU(e.additionalProperties,t,`${n}/${fH(i)}`,r[i]));for(let i of a){let a=e.properties[i];e.required&&e.required.includes(i)?(yield*SU(a,t,`${n}/${fH(i)}`,r[i]),CL(e)&&!(i in r)&&(yield B(z.ObjectRequiredProperty,a,`${n}/${fH(i)}`,void 0))):vO.IsExactOptionalProperty(r,i)&&(yield*SU(a,t,`${n}/${fH(i)}`,r[i]))}}function*sU(e,t,n,r){nO(r)||(yield B(z.Promise,e,n,r))}function*cU(e,t,n,r){if(!vO.IsRecordLike(r))return yield B(z.Object,e,n,r);pH(e.minProperties)&&!(Object.getOwnPropertyNames(r).length>=e.minProperties)&&(yield B(z.ObjectMinProperties,e,n,r)),pH(e.maxProperties)&&!(Object.getOwnPropertyNames(r).length<=e.maxProperties)&&(yield B(z.ObjectMaxProperties,e,n,r));let[i,a]=Object.entries(e.patternProperties)[0],o=new RegExp(i);for(let[e,i]of Object.entries(r))o.test(e)&&(yield*SU(a,t,`${n}/${fH(e)}`,i));if(typeof e.additionalProperties==`object`)for(let[i,a]of Object.entries(r))o.test(i)||(yield*SU(e.additionalProperties,t,`${n}/${fH(i)}`,a));if(e.additionalProperties===!1){for(let[t,i]of Object.entries(r))if(!o.test(t))return yield B(z.ObjectAdditionalProperties,e,`${n}/${fH(t)}`,i)}}function*lU(e,t,n,r){yield*SU(dB(e,t),t,n,r)}function*uU(e,t,n,r){if(!mO(r))return yield B(z.String,e,n,r);if(pH(e.minLength)&&!(r.length>=e.minLength)&&(yield B(z.StringMinLength,e,n,r)),pH(e.maxLength)&&!(r.length<=e.maxLength)&&(yield B(z.StringMaxLength,e,n,r)),!new RegExp(e.source,e.flags).test(r))return yield B(z.RegExp,e,n,r)}function*dU(e,t,n,r){if(!mO(r))return yield B(z.String,e,n,r);pH(e.minLength)&&!(r.length>=e.minLength)&&(yield B(z.StringMinLength,e,n,r)),pH(e.maxLength)&&!(r.length<=e.maxLength)&&(yield B(z.StringMaxLength,e,n,r)),mO(e.pattern)&&(new RegExp(e.pattern).test(r)||(yield B(z.StringPattern,e,n,r))),mO(e.format)&&(aM(e.format)?oM(e.format)(r)||(yield B(z.StringFormat,e,n,r)):yield B(z.StringFormatUnknown,e,n,r))}function*fU(e,t,n,r){gO(r)||(yield B(z.Symbol,e,n,r))}function*pU(e,t,n,r){if(!mO(r))return yield B(z.String,e,n,r);new RegExp(e.pattern).test(r)||(yield B(z.StringPattern,e,n,r))}function*mU(e,t,n,r){yield*SU(dB(e,t),t,n,r)}function*hU(e,t,n,r){if(!sO(r))return yield B(z.Tuple,e,n,r);if(e.items===void 0&&r.length!==0||r.length!==e.maxItems)return yield B(z.TupleLength,e,n,r);if(e.items)for(let i=0;i<e.items.length;i++)yield*SU(e.items[i],t,`${n}/${i}`,r[i])}function*gU(e,t,n,r){cO(r)||(yield B(z.Undefined,e,n,r))}function*_U(e,t,n,r){if(uH(e,t,r))return;let i=e.anyOf.map(e=>new mH(SU(e,t,n,r)));yield B(z.Union,e,n,r,i)}function*vU(e,t,n,r){if(!iO(r))return yield B(z.Uint8Array,e,n,r);pH(e.maxByteLength)&&!(r.length<=e.maxByteLength)&&(yield B(z.Uint8ArrayMaxByteLength,e,n,r)),pH(e.minByteLength)&&!(r.length>=e.minByteLength)&&(yield B(z.Uint8ArrayMinByteLength,e,n,r))}function*yU(e,t,n,r){}function*bU(e,t,n,r){vO.IsVoidLike(r)||(yield B(z.Void,e,n,r))}function*xU(e,t,n,r){uM(e[L])(e,r)||(yield B(z.Kind,e,n,r))}function*SU(e,t,n,r){let i=pH(e.$id)?[...t,e]:t,a=e;switch(a[L]){case`Any`:return yield*hH(a,i,n,r);case`Argument`:return yield*gH(a,i,n,r);case`Array`:return yield*_H(a,i,n,r);case`AsyncIterator`:return yield*vH(a,i,n,r);case`BigInt`:return yield*yH(a,i,n,r);case`Boolean`:return yield*bH(a,i,n,r);case`Constructor`:return yield*xH(a,i,n,r);case`Date`:return yield*SH(a,i,n,r);case`Function`:return yield*CH(a,i,n,r);case`Import`:return yield*wH(a,i,n,r);case`Integer`:return yield*TH(a,i,n,r);case`Intersect`:return yield*EH(a,i,n,r);case`Iterator`:return yield*eU(a,i,n,r);case`Literal`:return yield*tU(a,i,n,r);case`Never`:return yield*nU(a,i,n,r);case`Not`:return yield*rU(a,i,n,r);case`Null`:return yield*iU(a,i,n,r);case`Number`:return yield*aU(a,i,n,r);case`Object`:return yield*oU(a,i,n,r);case`Promise`:return yield*sU(a,i,n,r);case`Record`:return yield*cU(a,i,n,r);case`Ref`:return yield*lU(a,i,n,r);case`RegExp`:return yield*uU(a,i,n,r);case`String`:return yield*dU(a,i,n,r);case`Symbol`:return yield*fU(a,i,n,r);case`TemplateLiteral`:return yield*pU(a,i,n,r);case`This`:return yield*mU(a,i,n,r);case`Tuple`:return yield*hU(a,i,n,r);case`Undefined`:return yield*gU(a,i,n,r);case`Union`:return yield*_U(a,i,n,r);case`Uint8Array`:return yield*vU(a,i,n,r);case`Unknown`:return yield*yU(a,i,n,r);case`Void`:return yield*bU(a,i,n,r);default:if(!cM(a[L]))throw new dH(e);return yield*xU(a,i,n,r)}}function CU(...e){return new mH(e.length===3?SU(e[0],e[1],``,e[2]):SU(e[0],[],``,e[1]))}var wU=class extends xO{constructor(e,t,n){super(`Unable to decode value as it does not match the expected schema`),this.schema=e,this.value=t,this.error=n}},TU=class extends xO{constructor(e,t,n,r){super(r instanceof Error?r.message:`Unknown error`),this.schema=e,this.path=t,this.value=n,this.error=r}};function EU(e,t,n){try{return nA(e)?e[SO].Decode(n):n}catch(r){throw new TU(e,t,n,r)}}function eW(e,t,n,r){return sO(r)?EU(e,n,r.map((r,i)=>uW(e.items,t,`${n}/${i}`,r))):EU(e,n,r)}function tW(e,t,n,r){if(!oO(r)||_O(r))return EU(e,n,r);let i=yF(e),a=i.map(e=>e[0]),o={...r};for(let[e,r]of i)e in o&&(o[e]=uW(r,t,`${n}/${e}`,o[e]));if(!nA(e.unevaluatedProperties))return EU(e,n,o);let s=Object.getOwnPropertyNames(o),c=e.unevaluatedProperties,l={...o};for(let e of s)a.includes(e)||(l[e]=EU(c,`${n}/${e}`,l[e]));return EU(e,n,l)}function nW(e,t,n,r){let i=globalThis.Object.values(e.$defs);return EU(e,n,uW(e.$defs[e.$ref],[...t,...i],n,r))}function rW(e,t,n,r){return EU(e,n,uW(e.not,t,n,r))}function iW(e,t,n,r){if(!oO(r))return EU(e,n,r);let i=mF(e),a={...r};for(let r of i)aO(a,r)&&(!cO(a[r])||iA(e.properties[r])&&!vO.IsExactOptionalProperty(a,r))&&(a[r]=uW(e.properties[r],t,`${n}/${r}`,a[r]));if(!oA(e.additionalProperties))return EU(e,n,a);let o=Object.getOwnPropertyNames(a),s=e.additionalProperties,c={...a};for(let e of o)i.includes(e)||(c[e]=EU(s,`${n}/${e}`,c[e]));return EU(e,n,c)}function aW(e,t,n,r){if(!oO(r))return EU(e,n,r);let i=Object.getOwnPropertyNames(e.patternProperties)[0],a=new RegExp(i),o={...r};for(let s of Object.getOwnPropertyNames(r))a.test(s)&&(o[s]=uW(e.patternProperties[i],t,`${n}/${s}`,o[s]));if(!oA(e.additionalProperties))return EU(e,n,o);let s=Object.getOwnPropertyNames(o),c=e.additionalProperties,l={...o};for(let e of s)a.test(e)||(l[e]=EU(c,`${n}/${e}`,l[e]));return EU(e,n,l)}function oW(e,t,n,r){return EU(e,n,uW(dB(e,t),t,n,r))}function sW(e,t,n,r){return EU(e,n,uW(dB(e,t),t,n,r))}function cW(e,t,n,r){return sO(r)&&sO(e.items)?EU(e,n,e.items.map((e,i)=>uW(e,t,`${n}/${i}`,r[i]))):EU(e,n,r)}function lW(e,t,n,r){for(let i of e.anyOf)if(uH(i,t,r))return EU(e,n,uW(i,t,n,r));return EU(e,n,r)}function uW(e,t,n,r){let i=uB(e,t),a=e;switch(e[L]){case`Array`:return eW(a,i,n,r);case`Import`:return nW(a,i,n,r);case`Intersect`:return tW(a,i,n,r);case`Not`:return rW(a,i,n,r);case`Object`:return iW(a,i,n,r);case`Record`:return aW(a,i,n,r);case`Ref`:return oW(a,i,n,r);case`Symbol`:return EU(a,n,r);case`This`:return sW(a,i,n,r);case`Tuple`:return cW(a,i,n,r);case`Union`:return lW(a,i,n,r);default:return EU(a,n,r)}}function dW(e,t,n){return uW(e,t,``,n)}var fW=class extends xO{constructor(e,t,n){super(`The encoded value does not match the expected schema`),this.schema=e,this.value=t,this.error=n}},pW=class extends xO{constructor(e,t,n,r){super(`${r instanceof Error?r.message:`Unknown error`}`),this.schema=e,this.path=t,this.value=n,this.error=r}};function mW(e,t,n){try{return nA(e)?e[SO].Encode(n):n}catch(r){throw new pW(e,t,n,r)}}function hW(e,t,n,r){let i=mW(e,n,r);return sO(i)?i.map((r,i)=>TW(e.items,t,`${n}/${i}`,r)):i}function gW(e,t,n,r){let i=globalThis.Object.values(e.$defs),a=e.$defs[e.$ref],o=mW(e,n,r);return TW(a,[...t,...i],n,o)}function _W(e,t,n,r){let i=mW(e,n,r);if(!oO(r)||_O(r))return i;let a=yF(e),o=a.map(e=>e[0]),s={...i};for(let[e,r]of a)e in s&&(s[e]=TW(r,t,`${n}/${e}`,s[e]));if(!nA(e.unevaluatedProperties))return s;let c=Object.getOwnPropertyNames(s),l=e.unevaluatedProperties,u={...s};for(let e of c)o.includes(e)||(u[e]=mW(l,`${n}/${e}`,u[e]));return u}function vW(e,t,n,r){return mW(e.not,n,mW(e,n,r))}function yW(e,t,n,r){let i=mW(e,n,r);if(!oO(i))return i;let a=mF(e),o={...i};for(let r of a)aO(o,r)&&(!cO(o[r])||iA(e.properties[r])&&!vO.IsExactOptionalProperty(o,r))&&(o[r]=TW(e.properties[r],t,`${n}/${r}`,o[r]));if(!oA(e.additionalProperties))return o;let s=Object.getOwnPropertyNames(o),c=e.additionalProperties,l={...o};for(let e of s)a.includes(e)||(l[e]=mW(c,`${n}/${e}`,l[e]));return l}function bW(e,t,n,r){let i=mW(e,n,r);if(!oO(r))return i;let a=Object.getOwnPropertyNames(e.patternProperties)[0],o=new RegExp(a),s={...i};for(let i of Object.getOwnPropertyNames(r))o.test(i)&&(s[i]=TW(e.patternProperties[a],t,`${n}/${i}`,s[i]));if(!oA(e.additionalProperties))return s;let c=Object.getOwnPropertyNames(s),l=e.additionalProperties,u={...s};for(let e of c)o.test(e)||(u[e]=mW(l,`${n}/${e}`,u[e]));return u}function xW(e,t,n,r){return mW(e,n,TW(dB(e,t),t,n,r))}function SW(e,t,n,r){return mW(e,n,TW(dB(e,t),t,n,r))}function CW(e,t,n,r){let i=mW(e,n,r);return sO(e.items)?e.items.map((e,r)=>TW(e,t,`${n}/${r}`,i[r])):[]}function wW(e,t,n,r){for(let i of e.anyOf)if(uH(i,t,r))return mW(e,n,TW(i,t,n,r));for(let i of e.anyOf){let a=TW(i,t,n,r);if(uH(e,t,a))return mW(e,n,a)}return mW(e,n,r)}function TW(e,t,n,r){let i=uB(e,t),a=e;switch(e[L]){case`Array`:return hW(a,i,n,r);case`Import`:return gW(a,i,n,r);case`Intersect`:return _W(a,i,n,r);case`Not`:return vW(a,i,n,r);case`Object`:return yW(a,i,n,r);case`Record`:return bW(a,i,n,r);case`Ref`:return xW(a,i,n,r);case`This`:return SW(a,i,n,r);case`Tuple`:return CW(a,i,n,r);case`Union`:return wW(a,i,n,r);default:return mW(a,n,r)}}function EW(e,t,n){return TW(e,t,``,n)}function eG(e,t){return nA(e)||hG(e.items,t)}function tG(e,t){return nA(e)||hG(e.items,t)}function nG(e,t){return nA(e)||hG(e.returns,t)||e.parameters.some(e=>hG(e,t))}function rG(e,t){return nA(e)||hG(e.returns,t)||e.parameters.some(e=>hG(e,t))}function iG(e,t){return nA(e)||nA(e.unevaluatedProperties)||e.allOf.some(e=>hG(e,t))}function aG(e,t){let n=globalThis.Object.getOwnPropertyNames(e.$defs).reduce((t,n)=>[...t,e.$defs[n]],[]),r=e.$defs[e.$ref];return nA(e)||hG(r,[...n,...t])}function oG(e,t){return nA(e)||hG(e.items,t)}function sG(e,t){return nA(e)||hG(e.not,t)}function cG(e,t){return nA(e)||Object.values(e.properties).some(e=>hG(e,t))||oA(e.additionalProperties)&&hG(e.additionalProperties,t)}function lG(e,t){return nA(e)||hG(e.item,t)}function uG(e,t){let n=Object.getOwnPropertyNames(e.patternProperties)[0],r=e.patternProperties[n];return nA(e)||hG(r,t)||oA(e.additionalProperties)&&nA(e.additionalProperties)}function dG(e,t){return nA(e)?!0:hG(dB(e,t),t)}function fG(e,t){return nA(e)?!0:hG(dB(e,t),t)}function pG(e,t){return nA(e)||!cO(e.items)&&e.items.some(e=>hG(e,t))}function mG(e,t){return nA(e)||e.anyOf.some(e=>hG(e,t))}function hG(e,t){let n=uB(e,t),r=e;if(e.$id&&gG.has(e.$id))return!1;switch(e.$id&&gG.add(e.$id),e[L]){case`Array`:return eG(r,n);case`AsyncIterator`:return tG(r,n);case`Constructor`:return nG(r,n);case`Function`:return rG(r,n);case`Import`:return aG(r,n);case`Intersect`:return iG(r,n);case`Iterator`:return oG(r,n);case`Not`:return sG(r,n);case`Object`:return cG(r,n);case`Promise`:return lG(r,n);case`Record`:return uG(r,n);case`Ref`:return dG(r,n);case`This`:return fG(r,n);case`Tuple`:return pG(r,n);case`Union`:return mG(r,n);default:return nA(e)}}var gG=new Set;function _G(e,t){return gG.clear(),hG(e,t)}var vG=class{constructor(e,t,n,r){this.schema=e,this.references=t,this.checkFunc=n,this.code=r,this.hasTransform=_G(e,t)}Code(){return this.code}Schema(){return this.schema}References(){return this.references}Errors(e){return CU(this.schema,this.references,e)}Check(e){return this.checkFunc(e)}Decode(e){if(!this.checkFunc(e))throw new wU(this.schema,e,this.Errors(e).First());return this.hasTransform?dW(this.schema,this.references,e):e}Encode(e){let t=this.hasTransform?EW(this.schema,this.references,e):e;if(!this.checkFunc(t))throw new fW(this.schema,e,this.Errors(e).First());return t}},yG;{let e=yG||={};e.DollarSign=function(e){return e===36},e.IsUnderscore=function(e){return e===95},e.IsAlpha=function(e){return e>=65&&e<=90||e>=97&&e<=122},e.IsNumeric=function(e){return e>=48&&e<=57}}var bG;{let e=bG||={};e.Encode=function(e){let t=[];for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);yG.IsNumeric(r)||yG.IsAlpha(r)?t.push(e.charAt(n)):t.push(`_${r}_`)}return t.join(``).replace(/__/g,`_`)}}function xG(e){if(!mO(e))throw Error(`ConstantString: Not a String`);return`'${JSON.stringify(e).slice(1,-1).replace(/'/g,`\\'`)}'`}function SG(e,t){return`${e}[${xG(t)}]`}var CG=class extends xO{constructor(e){super(`Unknown type`),this.schema=e}},wG=class extends xO{constructor(e){super(`Preflight validation check failed to guard for the given schema`),this.schema=e}},TG;{let e=TG||={};e.IsExactOptionalProperty=function(e,t,n){return vO.ExactOptionalPropertyTypes?`(${xG(t)} in ${e} ? ${n} : true)`:`(${SG(e,t)} !== undefined ? ${n} : true)`},e.IsObjectLike=function(e){return vO.AllowArrayObject?`(typeof ${e} === 'object' && ${e} !== null)`:`(typeof ${e} === 'object' && ${e} !== null && !Array.isArray(${e}))`},e.IsRecordLike=function(e){return vO.AllowArrayObject?`(typeof ${e} === 'object' && ${e} !== null && !(${e} instanceof Date) && !(${e} instanceof Uint8Array))`:`(typeof ${e} === 'object' && ${e} !== null && !Array.isArray(${e}) && !(${e} instanceof Date) && !(${e} instanceof Uint8Array))`},e.IsNumberLike=function(e){return vO.AllowNaN?`typeof ${e} === 'number'`:`Number.isFinite(${e})`},e.IsVoidLike=function(e){return vO.AllowNullVoid?`(${e} === undefined || ${e} === null)`:`${e} === undefined`}}var EG;(function(e){function t(e){return e[L]===`Any`||e[L]===`Unknown`}function*n(e,t,n){yield`true`}function*r(e,t,n){yield`true`}function*i(e,t,n){yield`Array.isArray(${n})`;let[r,i]=[x(`value`,`any`),x(`acc`,`number`)];if(dO(e.maxItems)&&(yield`${n}.length <= ${e.maxItems}`),dO(e.minItems)&&(yield`${n}.length >= ${e.minItems}`),yield`((array) => { for(const ${r} of array) if(!(${ye(e.items,t,`value`)})) { return false }; return true; })(${n})`,wj(e.contains)||dO(e.minContains)||dO(e.maxContains)){let a=ye(wj(e.contains)?e.contains:vM(),t,`value`),o=dO(e.minContains)?[`(count >= ${e.minContains})`]:[],s=dO(e.maxContains)?[`(count <= ${e.maxContains})`]:[];yield`((${r}) => { const count = value.reduce((${i}, ${r}) => ${a} ? acc + 1 : acc, 0); return ${[`(count > 0)`,...o,...s].join(` && `)}})(${n})`}e.uniqueItems===!0&&(yield`((${r}) => { const set = new Set(); for(const element of value) { const hashed = hash(element); if(set.has(hashed)) { return false } else { set.add(hashed) } } return true } )(${n})`)}function*a(e,t,n){yield`(typeof value === 'object' && Symbol.asyncIterator in ${n})`}function*o(e,t,n){yield`(typeof ${n} === 'bigint')`,pO(e.exclusiveMaximum)&&(yield`${n} < BigInt(${e.exclusiveMaximum})`),pO(e.exclusiveMinimum)&&(yield`${n} > BigInt(${e.exclusiveMinimum})`),pO(e.maximum)&&(yield`${n} <= BigInt(${e.maximum})`),pO(e.minimum)&&(yield`${n} >= BigInt(${e.minimum})`),pO(e.multipleOf)&&(yield`(${n} % BigInt(${e.multipleOf})) === 0`)}function*s(e,t,n){yield`(typeof ${n} === 'boolean')`}function*c(e,t,n){yield*v(e.returns,t,`${n}.prototype`)}function*l(e,t,n){yield`(${n} instanceof Date) && Number.isFinite(${n}.getTime())`,dO(e.exclusiveMaximumTimestamp)&&(yield`${n}.getTime() < ${e.exclusiveMaximumTimestamp}`),dO(e.exclusiveMinimumTimestamp)&&(yield`${n}.getTime() > ${e.exclusiveMinimumTimestamp}`),dO(e.maximumTimestamp)&&(yield`${n}.getTime() <= ${e.maximumTimestamp}`),dO(e.minimumTimestamp)&&(yield`${n}.getTime() >= ${e.minimumTimestamp}`),dO(e.multipleOfTimestamp)&&(yield`(${n}.getTime() % ${e.multipleOfTimestamp}) === 0`)}function*u(e,t,n){yield`(typeof ${n} === 'function')`}function*d(e,t,n){let r=globalThis.Object.getOwnPropertyNames(e.$defs).reduce((t,n)=>[...t,e.$defs[n]],[]);yield*v(cF(e.$ref),[...t,...r],n)}function*f(e,t,n){yield`Number.isInteger(${n})`,dO(e.exclusiveMaximum)&&(yield`${n} < ${e.exclusiveMaximum}`),dO(e.exclusiveMinimum)&&(yield`${n} > ${e.exclusiveMinimum}`),dO(e.maximum)&&(yield`${n} <= ${e.maximum}`),dO(e.minimum)&&(yield`${n} >= ${e.minimum}`),dO(e.multipleOf)&&(yield`(${n} % ${e.multipleOf}) === 0`)}function*p(e,t,n){let r=e.allOf.map(e=>ye(e,t,n)).join(` && `);e.unevaluatedProperties===!1?yield`(${r} && Object.getOwnPropertyNames(${n}).every(key => ${b(`${new RegExp(gF(e))};`)}.test(key)))`:wj(e.unevaluatedProperties)?yield`(${r} && Object.getOwnPropertyNames(${n}).every(key => ${b(`${new RegExp(gF(e))};`)}.test(key) || ${ye(e.unevaluatedProperties,t,`${n}[key]`)}))`:yield`(${r})`}function*m(e,t,n){yield`(typeof value === 'object' && Symbol.iterator in ${n})`}function*h(e,t,n){if(typeof e.const==`number`||typeof e.const==`boolean`)yield`(${n} === ${e.const})`;else if(typeof e.const==`string`)yield`(${n} === ${xG(e.const)})`;else throw Error(`Invalid Literal Value`)}function*g(e,t,n){yield`false`}function*_(e,t,n){yield`(!${ye(e.not,t,n)})`}function*ee(e,t,n){yield`(${n} === null)`}function*te(e,t,n){yield TG.IsNumberLike(n),dO(e.exclusiveMaximum)&&(yield`${n} < ${e.exclusiveMaximum}`),dO(e.exclusiveMinimum)&&(yield`${n} > ${e.exclusiveMinimum}`),dO(e.maximum)&&(yield`${n} <= ${e.maximum}`),dO(e.minimum)&&(yield`${n} >= ${e.minimum}`),dO(e.multipleOf)&&(yield`(${n} % ${e.multipleOf}) === 0`)}function*ne(e,n,r){yield TG.IsObjectLike(r),dO(e.minProperties)&&(yield`Object.getOwnPropertyNames(${r}).length >= ${e.minProperties}`),dO(e.maxProperties)&&(yield`Object.getOwnPropertyNames(${r}).length <= ${e.maxProperties}`);let i=Object.getOwnPropertyNames(e.properties);for(let a of i){let i=SG(r,a),o=e.properties[a];if(e.required&&e.required.includes(a))yield*v(o,n,i),(CL(o)||t(o))&&(yield`(${xG(a)} in ${r})`);else{let e=ye(o,n,i);yield TG.IsExactOptionalProperty(r,a,e)}}if(e.additionalProperties===!1&&(e.required&&e.required.length===i.length?yield`Object.getOwnPropertyNames(${r}).length === ${i.length}`:yield`Object.getOwnPropertyNames(${r}).every(key => [${i.map(e=>`${xG(e)}`).join(`, `)}].includes(key))`),typeof e.additionalProperties==`object`){let t=ye(e.additionalProperties,n,`${r}[key]`);yield`(Object.getOwnPropertyNames(${r}).every(key => [${i.map(e=>`${xG(e)}`).join(`, `)}].includes(key) || ${t}))`}}function*re(e,t,n){yield`${n} instanceof Promise`}function*ie(e,t,n){yield TG.IsRecordLike(n),dO(e.minProperties)&&(yield`Object.getOwnPropertyNames(${n}).length >= ${e.minProperties}`),dO(e.maxProperties)&&(yield`Object.getOwnPropertyNames(${n}).length <= ${e.maxProperties}`);let[r,i]=Object.entries(e.patternProperties)[0];yield`(Object.entries(${n}).every(([key, value]) => (${b(`${new RegExp(r)}`)}.test(key) ? ${ye(i,t,`value`)} : ${wj(e.additionalProperties)?ye(e.additionalProperties,t,n):e.additionalProperties===!1?`false`:`true`})))`}function*ae(e,t,n){let r=dB(e,t);if(ve.functions.has(e.$ref))return yield`${y(e.$ref)}(${n})`;yield*v(r,t,n)}function*oe(e,t,n){let r=b(`${new RegExp(e.source,e.flags)};`);yield`(typeof ${n} === 'string')`,dO(e.maxLength)&&(yield`${n}.length <= ${e.maxLength}`),dO(e.minLength)&&(yield`${n}.length >= ${e.minLength}`),yield`${r}.test(${n})`}function*se(e,t,n){yield`(typeof ${n} === 'string')`,dO(e.maxLength)&&(yield`${n}.length <= ${e.maxLength}`),dO(e.minLength)&&(yield`${n}.length >= ${e.minLength}`),e.pattern!==void 0&&(yield`${b(`${new RegExp(e.pattern)};`)}.test(${n})`),e.format!==void 0&&(yield`format(${xG(e.format)}, ${n})`)}function*ce(e,t,n){yield`(typeof ${n} === 'symbol')`}function*le(e,t,n){yield`(typeof ${n} === 'string')`,yield`${b(`${new RegExp(e.pattern)};`)}.test(${n})`}function*ue(e,t,n){yield`${y(e.$ref)}(${n})`}function*de(e,t,n){if(yield`Array.isArray(${n})`,e.items===void 0)return yield`${n}.length === 0`;yield`(${n}.length === ${e.maxItems})`;for(let r=0;r<e.items.length;r++)yield`${ye(e.items[r],t,`${n}[${r}]`)}`}function*fe(e,t,n){yield`${n} === undefined`}function*pe(e,t,n){yield`(${e.anyOf.map(e=>ye(e,t,n)).join(` || `)})`}function*me(e,t,n){yield`${n} instanceof Uint8Array`,dO(e.maxByteLength)&&(yield`(${n}.length <= ${e.maxByteLength})`),dO(e.minByteLength)&&(yield`(${n}.length >= ${e.minByteLength})`)}function*he(e,t,n){yield`true`}function*ge(e,t,n){yield TG.IsVoidLike(n)}function*_e(e,t,n){let r=ve.instances.size;ve.instances.set(r,e),yield`kind(${xG(e[L])}, ${r}, ${n})`}function*v(e,t,v,ye=!0){let b=mO(e.$id)?[...t,e]:t,x=e;if(ye&&mO(e.$id)){let n=y(e.$id);if(ve.functions.has(n))return yield`${n}(${v})`;{ve.functions.set(n,`<deferred>`);let r=be(n,e,t,`value`,!1);return ve.functions.set(n,r),yield`${n}(${v})`}}switch(x[L]){case`Any`:return yield*n(x,b,v);case`Argument`:return yield*r(x,b,v);case`Array`:return yield*i(x,b,v);case`AsyncIterator`:return yield*a(x,b,v);case`BigInt`:return yield*o(x,b,v);case`Boolean`:return yield*s(x,b,v);case`Constructor`:return yield*c(x,b,v);case`Date`:return yield*l(x,b,v);case`Function`:return yield*u(x,b,v);case`Import`:return yield*d(x,b,v);case`Integer`:return yield*f(x,b,v);case`Intersect`:return yield*p(x,b,v);case`Iterator`:return yield*m(x,b,v);case`Literal`:return yield*h(x,b,v);case`Never`:return yield*g(x,b,v);case`Not`:return yield*_(x,b,v);case`Null`:return yield*ee(x,b,v);case`Number`:return yield*te(x,b,v);case`Object`:return yield*ne(x,b,v);case`Promise`:return yield*re(x,b,v);case`Record`:return yield*ie(x,b,v);case`Ref`:return yield*ae(x,b,v);case`RegExp`:return yield*oe(x,b,v);case`String`:return yield*se(x,b,v);case`Symbol`:return yield*ce(x,b,v);case`TemplateLiteral`:return yield*le(x,b,v);case`This`:return yield*ue(x,b,v);case`Tuple`:return yield*de(x,b,v);case`Undefined`:return yield*fe(x,b,v);case`Union`:return yield*pe(x,b,v);case`Uint8Array`:return yield*me(x,b,v);case`Unknown`:return yield*he(x,b,v);case`Void`:return yield*ge(x,b,v);default:if(!cM(x[L]))throw new CG(e);return yield*_e(x,b,v)}}let ve={language:`javascript`,functions:new Map,variables:new Map,instances:new Map};function ye(e,t,n,r=!0){return`(${[...v(e,t,n,r)].join(` && `)})`}function y(e){return`check_${bG.Encode(e)}`}function b(e){let t=`local_${ve.variables.size}`;return ve.variables.set(t,`const ${t} = ${e}`),t}function be(e,t,n,r,i=!0){let[a,o]=[`
`,e=>``.padStart(e,` `)],s=x(`value`,`any`),c=xe(`boolean`),l=[...v(t,n,r,i)].map(e=>`${o(4)}${e}`).join(` &&${a}`);return`function ${e}(${s})${c} {${a}${o(2)}return (${a}${l}${a}${o(2)})
}`}function x(e,t){return`${e}${ve.language===`typescript`?`: ${t}`:``}`}function xe(e){return ve.language===`typescript`?`: ${e}`:``}function Se(e,t,n){let r=be(`check`,e,t,`value`),i=x(`value`,`any`),a=xe(`boolean`),o=[...ve.functions.values()],s=[...ve.variables.values()],c=mO(e.$id)?`return function check(${i})${a} {
  return ${y(e.$id)}(value)
}`:`return ${r}`;return[...s,...o,c].join(`
`)}function Ce(...e){let t={language:`javascript`},[n,r,i]=e.length===2&&sO(e[1])?[e[0],e[1],t]:e.length===2&&!sO(e[1])?[e[0],[],e[1]]:e.length===3?[e[0],e[1],e[2]]:e.length===1?[e[0],[],t]:[null,[],t];if(ve.language=i.language,ve.variables.clear(),ve.functions.clear(),ve.instances.clear(),!wj(n))throw new wG(n);for(let e of r)if(!wj(e))throw new wG(e);return Se(n,r,i)}e.Code=Ce,e.Compile=function(e,t=[]){let n=Ce(e,t,{language:`javascript`}),r=aB(`kind`,`format`,`hash`,n),i=new Map(ve.instances);return new vG(e,t,r(function(e,t,n){return!cM(e)||!i.has(t)?!1:uM(e)(i.get(t),n)},function(e,t){return aM(e)?oM(e)(t):!1},function(e){return TB(e)}),n)}})(EG||={});var eK={};function tK(e,t){e in eK||(eK[e]=t)}var nK=!1,rK=Symbol.for(`object-shape-tester.shape-identifier`);function iK(e){return aK(e)}function aK(e){if(nK||(nK=!0,function(e){sB=e}(e=>(eK[e.schema[L]]||oB)(e))),sK(e))return e;let t=uK(e),n={$_schema:t,default:t.default};return Object.defineProperties(n,{$_schemaExtraKeys:oK(`$_schemaExtraKeys`,()=>lK(t,!0)),$_schemaNoExtraKeys:oK(`$_schemaNoExtraKeys`,()=>lK(t,!1)),$_compiledSchema:oK(`$_compiledSchema`,()=>EG.Compile(t)),$_compiledSchemaExtraKeys:oK(`$_compiledSchemaExtraKeys`,function(){return EG.Compile(this.$_schemaExtraKeys)}),$_compiledSchemaNoExtraKeys:oK(`$_compiledSchemaNoExtraKeys`,function(){return EG.Compile(this.$_schemaNoExtraKeys)}),runtimeType:{configurable:!1,enumerable:!1,get(){throw Error(`runtimeType cannot be used as a value, it is only for types.`)}},[rK]:{configurable:!1,enumerable:!1,writable:!1,value:!0}}),n}function oK(e,t){return{configurable:!0,enumerable:!0,get(){let n=t.call(this);return Object.defineProperty(this,e,{configurable:!1,enumerable:!0,writable:!1,value:n}),n}}}function sK(e){return M.isObject(e)&&M.hasKey(e,rK)&&!!e[rK]}function cK(e){return M.isObject(e)&&M.hasKey(e,L)}function lK(e,t){let n={...e};if(Array.isArray(e.anyOf)&&(n.anyOf=e.anyOf.map(e=>lK(e,t))),Array.isArray(e.allOf)&&(n.allOf=e.allOf.map(e=>lK(e,t))),cK(e.items)?n.items=lK(e.items,t):Array.isArray(e.items)&&(n.items=e.items.map(e=>lK(e,t))),M.isObject(e.properties)){let r={};Object.entries(e.properties).forEach(([e,n])=>{r[e]=lK(n,t)}),n.properties=r}return n.additionalProperties=t,n}function uK(e){if(cK(e))return e;if(sK(e))return e.$_schema;if(M.isFunction(e))return iB.Function([],iB.Any(),{default:e});if(M.isObject(e)){let t={},n={};return Object.entries(e).forEach(([e,r])=>{let i=uK(r);n[e]=i,t[e]=i.default}),iB.Object(n,{default:t})}if(M.isArray(e))return iB.Array(iB.Union(e.map(e=>uK(e))),{default:[]});if(M.isPrimitive(e)){if(M.isString(e))return iB.String({default:e});if(M.isNumber(e))return iB.Number({default:e});if(M.isBoolean(e))return iB.Boolean({default:e});if(M.isSymbol(e))return iB.Symbol({default:e});if(M.isNull(e))return iB.Null({default:null});if(M.isUndefined(e))return iB.Undefined({default:void 0});if(M.isBigInt(e))return iB.BigInt({default:e});og.tsType(e).equals(),og.never(`Unexpected primitive shape value type: '${typeof e}'`)}else throw Error(`Invalid shape: ${y(e)}`)}function dK(e,t){let n=S(e);if(t!=null&&!n.includes(t))throw TypeError(`enumShape default must be a subset of the given enum.`);return aK(iB.Union(n.map(e=>iB.Literal(e)),{default:t??n[0]}))}function fK(e){return M.isSymbol(e)?mK(e):aK(iB.Const(e,{default:e}))}var pK=`ExactSymbol`;function mK(e){return cM(`ExactSymbol`)||lM(pK,(e,t)=>t===e.symbol),tK(pK,({schema:e})=>`Expected symbol ${e.symbol?.description?_1({value:e.symbol.description,wrapper:`'`}):`<unnamed symbol>`}`),aK(iB.Unsafe({[L]:pK,symbol:e,default:e}))}function hK(e,t={}){vO.ExactOptionalPropertyTypes=!0;let n=aK(e).$_schema,r=t.alsoUndefined?iB.Union([iB.Undefined(),n]):n;return aK(iB.Optional(r))}function gK(...e){let t,n=e.map((e,n)=>{let r=aK(e);return n||(t=r.default),r.$_schema});return aK(iB.Union(n,{default:t}))}function _K(e){return hK(gK(void 0,null,e))}function vK(e){return gK(e,``,-1,0n,!1,EF(),null,void 0)}var yK=class extends TypeError{errors;failureMessage;name=`ShapeMismatchError`;constructor(e,t){let n=at(t,`Shape mismatch:
${lf(e.map(e=>bK(e)).join(`
`),1)}`);super(n),this.errors=e,this.failureMessage=t}};function bK(e,t=0){let n=e.errors.flatMap(e=>Array.from(e)).map(e=>bK(e,t+1));return[lf([e.path,e.message].filter(M.isTruthy).join(`: `)+(n.length?`:`:``),t),...n].join(`
`)}function xK(e,t,n={}){return CK(t,n).Check(e)}function SK(e,t,n={},r){if(xK(e,t,n))return;let i=Array.from(CK(t,n).Errors(e));if(i.length)throw new yK(i,r)}function CK(e,t){return e=function(e){return aK(e)}(e),t.preventExtraKeys??t.allowExtraKeys===!1?e.$_compiledSchemaNoExtraKeys:e.$_compiledSchemaExtraKeys}var wK=`recordShape`;function TK({keys:e,values:t,partial:n,additionalProperties:r}){EK();let i=nq(e),a=aK(t);return aK(iB.Unsafe({[L]:wK,keysShape:i,valuesShape:a,isPartial:!!n,additionalProperties:!!r,default:tq({isPartial:!!n,keysShape:i,valuesShape:a})}))}function EK(){cM(`recordShape`)||lM(wK,(e,t)=>{if(typeof t!=`object`||!t||Array.isArray(t))return!1;let n=Object.entries(t).every(([t,n])=>{let r=e.additionalProperties||xK(t,e.keysShape),i=xK(n,e.valuesShape);return r&&i}),r=e.isPartial||!eq(e.keysShape,t).length;return n&&r}),tK(wK,e=>{let t=e.schema,n=e.value;if(typeof n!=`object`||!n||Array.isArray(n))return`Expected an object`;let r=yg(Object.entries(n),([e])=>e,(e,[n,r])=>!xK(n,t.keysShape)||!xK(r,t.valuesShape)),i=eq(t.keysShape,n);return[r.length?[`Failure at keys`,r.join(`,`)].join(`: `):``,i.length?[`Missing keys`,i.join(`,`)].join(`: `):``].filter(M.isTruthy).join(`
`)})}function eq(e,t){let n=rq(e).filter(e=>M.isPropertyKey(e));return n.length?n.filter(e=>!M.hasKey(t,e)):[]}function tq({keysShape:e,valuesShape:t,isPartial:n}){if(n)return{};{let n=rq(e),r=t.default;return Object.fromEntries(n.map(e=>[e,r]))}}function nq(e){return sK(e)?e:cK(e)?aK(e):M.isObject(e)?dK(e):M.isArray(e)&&M.isLengthAtLeast(e,1)?gK(...e.map(e=>fK(e))):M.isPropertyKey(e)?aK(e):aK(iB.Undefined())}function rq(e){let t=e.$_schema,n=t[L].toLowerCase();return[`const`,`literal`].includes(n)?[t.const]:n===`union`?l(t.anyOf.flatMap(e=>rq(aK(e)))):[`undefined`,`number`,`string`,`symbol`].includes(n)?[]:rq(nq(e.default))}var iq=Symbol.for(`observavir-observable`),aq=aK({listen(e,t){return()=>!1},destroy(){},removeListener(e){return!1}});function oq(e){return M.isObject(e)&&iq in e&&e[iq]===!0&&xK(e,aq)}var sq=class extends v1()(`observable-value-update`){},cq=class extends v1()(`observable-value-resolve`){},lq=class extends v1()(`observable-value-error`){},uq=class extends y1(`observable-destroy`){},dq=class extends y1(`observable-callback-call`){},fq=class extends v1()(`observable-params-update`){};v1()(`observable-interval-run`),v1()(`observable-interval-skip`),v1()(`observable-interval-rate-limited`);var pq=class{[iq]=!0;listenTarget=new x1;value;equalityCheck;listenerMap=new WeakMap;dispatch(...e){return this.listenTarget.dispatch(...e)}removeAllListeners(){return this.listenTarget.removeAllListeners()}getListenerCount(){return this.listenTarget.getListenerCount()}setValue(...e){let t=e[0];if(t===dD)return!1;if(!(e.length===2?e[1]:this.equalityCheck)?.(this.value,t)){let e=this.value;return this.value=t,this.listenTarget.dispatch(new sq({detail:[t,e]})),!0}return!1}listen(e,t){function n(e){return t(...e.detail)}return this.listenerMap.set(t,n),e&&t(this.value,void 0),this.listenTarget.listen(sq,n)}removeListener(e){let t=this.listenerMap.get(e);return!!t&&this.listenTarget.removeListener(sq,t)}destroy(){this.listenTarget.dispatch(new uq),this.listenTarget.destroy()}listenToEvent(e,t,n){return this.listenTarget.listen(e,t,n)}};function mq(e,t){return function(e,t,n){return Th(e,t,n,new Map)}(e,t,(e,t)=>M.isFunction(e)&&M.isFunction(t)?!0:M.strictEquals(e,t))}var hq;{let e=hq||={};e.Rejected=`rejected`,e.Waiting=`waiting`,e.Resolved=`resolved`}var gq=class extends pq{equalityCheck;waitingForValueDeferredPromise=new tf;lastSetPromise;lastSetId=d1();value=this.waitingForValueDeferredPromise.promise;lastResolvedValue=void 0;constructor(e={}){super(),this.equalityCheck=`equalityCheck`in e?e.equalityCheck:mq,`defaultValue`in e&&this.setValue(e.defaultValue)}setPromise(e){if(e===this.lastSetPromise)return!1;let t=d1();return this.lastSetId=t,this.lastSetPromise=e,this.waitingForValueDeferredPromise.isSettled&&(this.waitingForValueDeferredPromise=new tf,super.setValue(this.waitingForValueDeferredPromise.promise,M.strictEquals)),e.then(n=>{this.lastSetPromise===e&&this.lastSetId===t&&this.resolveValue(n)}).catch(n=>{if(this.lastSetPromise!==e||this.lastSetId!==t)return;this.waitingForValueDeferredPromise.promise.catch(()=>{});let r=w(n);console.error(r),this.rejectValue(r)}),!0}resolveValue(e){return fD(e)||(e=this.lastResolvedValue),(this.value instanceof Promise?super.setValue(e,M.strictEquals):super.setValue(e))?(this.lastResolvedValue=e,this.lastSetId=d1(),this.waitingForValueDeferredPromise.isSettled||this.waitingForValueDeferredPromise.resolve(e),this.dispatch(new cq({detail:e})),!0):!1}rejectValue(e){this.waitingForValueDeferredPromise.reject(e),super.setValue(e,M.strictEquals),this.dispatch(new lq({detail:e}))}setValue(e){try{return e instanceof Promise?this.setPromise(e):e instanceof Error?(this.rejectValue(e),!0):fD(e)?this.resolveValue(e):!1}catch(e){return this.rejectValue(w(e)),!0}}listen(e,t){return super.listen(e,t)}get resolvedValue(){if(!(this.value instanceof Promise||this.value instanceof Error))return this.value}get settledValue(){if(!(this.value instanceof Promise))return this.value}get promiseValue(){return this.value instanceof Error?Promise.reject(this.value):this.value instanceof Promise?this.value:Promise.resolve(this.value)}get state(){return this.value instanceof Error?hq.Rejected:this.value instanceof Promise?hq.Waiting:hq.Resolved}},_q=class e extends gq{static NotSet=Symbol(`not set`);updateCallback;equalityCheck;get lastParams(){if(this.internalParams!==e.NotSet)return this.internalParams}internalParams;constructor(t={}){super(t),this.equalityCheck=`equalityCheck`in t?t.equalityCheck:mq,this.updateCallback=t.updateCallback,this.internalParams=`defaultParams`in t?t.defaultParams:e.NotSet}updateFromCallback(){if(!this.updateCallback)throw TypeError(`Cannot update value: updateCallback was never set.`);if(this.internalParams===e.NotSet)throw TypeError(`Cannot update value: params were never set.`);try{return this.setValue(this.updateCallback(this.internalParams,this.lastResolvedValue))}catch(e){return this.setValue(w(e))}finally{this.dispatch(new dq)}}updateLastParams(t){try{return this.internalParams===e.NotSet||!this.equalityCheck?.(t,this.internalParams)?(this.internalParams=t,this.dispatch(new fq({detail:this.internalParams})),!0):!1}catch(e){return this.setValue(w(e)),!1}}update(...[e]){return this.updateLastParams(e)?(this.updateFromCallback(),!0):!1}setParams(e){return this.updateLastParams(e)}forceUpdate(...e){return M.isLengthAtLeast(e,1)&&this.updateLastParams(e[0]),this.updateFromCallback()}},vq=class extends pq{value;equalityCheck;constructor(e){super(),this.value=e.defaultValue,this.equalityCheck=`equalityCheck`in e?e.equalityCheck:mq}setValue(e){return super.setValue(e)}listen(e,t){return super.listen(e,t)}removeListener(e){return super.removeListener(e)}},{I:yq}=Ey,bq=e=>e,xq=e=>e.strings===void 0,Sq=()=>document.createComment(``),Cq=(e,t,n)=>{let r=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(n===void 0)n=new yq(r.insertBefore(Sq(),i),r.insertBefore(Sq(),i),e,e.options);else{let t=n._$AB.nextSibling,a=n._$AM,o=a!==e;if(o){let t;n._$AQ?.(e),n._$AM=e,n._$AP!==void 0&&(t=e._$AU)!==a._$AU&&n._$AP(t)}if(t!==i||o){let e=n._$AA;for(;e!==t;){let t=bq(e).nextSibling;bq(r).insertBefore(e,i),e=t}}}return n},wq=(e,t,n=e)=>(e._$AI(t,n),e),Tq={},Eq=(e,t=Tq)=>e._$AH=t,eJ=e=>e._$AH,tJ=e=>{e._$AR(),e._$AA.remove()},nJ={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},rJ=e=>(...t)=>({_$litDirective$:e,values:t}),iJ=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},aJ=(e,t)=>{let n=e._$AN;if(n===void 0)return!1;for(let e of n)e._$AO?.(t,!1),aJ(e,t);return!0},oJ=e=>{let t,n;do{if((t=e._$AM)===void 0)break;(n=t._$AN).delete(e),e=t}while(n?.size===0)},sJ=e=>{for(let t;t=e._$AM;e=t){let n=t._$AN;if(n===void 0)t._$AN=n=new Set;else if(n.has(e))break;n.add(e),uJ(t)}};function cJ(e){this._$AN===void 0?this._$AM=e:(oJ(this),this._$AM=e,sJ(this))}function lJ(e,t=!1,n=0){let r=this._$AH,i=this._$AN;if(i!==void 0&&i.size!==0){if(t){if(Array.isArray(r))for(let e=n;e<r.length;e++)aJ(r[e],!1),oJ(r[e]);else r!=null&&(aJ(r,!1),oJ(r))}else aJ(this,e)}}var uJ=e=>{e.type==nJ.CHILD&&(e._$AP??=lJ,e._$AQ??=cJ)},dJ=class extends iJ{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,n){super._$AT(e,t,n),sJ(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(aJ(this,e),oJ(this))}setValue(e){if(xq(this._$Ct))this._$Ct._$AI(e,this);else{let t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}},fJ={attribute:!0,type:String,converter:pv,reflect:!1,hasChanged:mv},pJ=(e=fJ,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)},mJ=rJ(class extends iJ{constructor(e){if(super(e),e.type!==nJ.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return fy}}),hJ=e=>e??P;function*gJ(e,t){let n=typeof t==`function`;if(e!==void 0){let r=-1;for(let i of e)r>-1&&(yield n?t(r):t),r++,yield i}}var _J=class extends iJ{constructor(e){if(super(e),this.it=P,e.type!==nJ.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===P||e==null)return this._t=void 0,this.it=e;if(e===fy)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};_J.directiveName=`unsafeHTML`,_J.resultType=1;var vJ=rJ(_J),yJ;{let e=yJ||={};e.Input=`input`,e.State=`state`}var bJ={[yJ.Input]:`a state`,[yJ.State]:`an input`};function xJ({propertyKey:e,propertyType:t,tagName:n}){let r=n.toLowerCase();return Error(`Cannot set ${t} '${String(e)}' on '${r}'. '${r}' already has ${bJ[t]} property with the same name.`)}function SJ(e){return`instanceInputs`in e}function CJ({element:e,inputKey:t}){if(function(e){return`instanceState`in e}(e)&&Object.hasOwn(e.instanceState,t))throw xJ({propertyKey:t,propertyType:yJ.Input,tagName:e.tagName})}function wJ({element:e,inputKey:t,value:n}){SJ(e)?e.instanceInputs[t]=n:Reflect.set(e,t,n)}function TJ({element:e,inputKey:t,value:n}){CJ({element:e,inputKey:t}),wJ({element:e,inputKey:t,value:n})}function EJ(e,t){let n=tt(t);n.forEach(t=>{CJ({element:e,inputKey:t})}),n.forEach(n=>{wJ({element:e,inputKey:n,value:t[n]})}),SJ(e)&&tt(e.instanceInputs).forEach(n=>{n in t||wJ({element:e,inputKey:n,value:void 0})})}function eY(e){return e&&e!==Object.prototype?[...Object.getOwnPropertyNames(e),...eY(Object.getPrototypeOf(e))]:[]}var tY=new Set(typeof HTMLElement>`u`?[]:eY(HTMLElement.prototype).map(e=>e.toLowerCase()));function nY({attributeName:e,element:t}){let n=h1(e);n===`class`||typeof HTMLElement<`u`&&n in HTMLElement.prototype||tY.has(n.toLowerCase())||TJ({element:t,inputKey:n,value:t.getAttribute(e)??void 0})}function rY({element:e}){e.getAttributeNames().forEach(t=>{nY({attributeName:t,element:e})})}var iY=class extends n2{hasConnectedInputAttributeObserver=!1;inputAttributeObserver=new MutationObserver(e=>{e.forEach(({attributeName:e})=>{e&&nY({attributeName:e,element:this})})});static assign;static assignedInputs;static tagName;static styles;static render;static InputsType;static StateType;static UpdateStateType;static events;static init;static elementOptions;static hostClasses;static cssVars;static slotNames;static testIds;connectedCallback(){this.hasConnectedInputAttributeObserver||(this.hasConnectedInputAttributeObserver=!0,rY({element:this}),this.inputAttributeObserver.observe(this,{attributes:!0})),super.connectedCallback()}};function aY(e,t,n){if(!t.length&&!n.length)return[...e];let r=t.toReversed();if(!e.length)return r.filter(e=>e.index===0).flatMap(e=>e.values);let i=new Map;r.forEach(t=>{if(t.index>=0&&t.index<e.length){let e=i.get(t.index);e?e.push(...t.values):i.set(t.index,[...t.values])}});let a=new Set(n),o=[];return e.forEach((e,t)=>{let n=i.get(t);n&&o.push(...n),a.has(t)||o.push(e)}),o}function oY(e){return!!e&&(typeof e==`object`||typeof e==`function`)}function sY(e){return oY(e)&&!!e._elementVirIsMinimalDefinitionWithInputs}function cY(e){return oY(e)&&M.isString(e.tagName)&&!!e.tagName}var lY={};function uY(e){return yg(e,e=>{if(sY(e))return e.definition;if(cY(e)&&!(oY(e)&&M.isNumber(e.nodeType)))return e.tagInterpolationKey?e.tagInterpolationKey:M.isFunction(e)?e:gg(lY,e.tagName,()=>({tagName:e.tagName}))},M.isTruthy)}var dY=new WeakMap;function fY(e,t,n){let r=t[n];if(r==null)return{currentKey:void 0,currentTemplateAndNested:void 0,reason:`key at index ${n} not found`};let i=e.get(r);return i?{currentKey:r,currentTemplateAndNested:i,reason:`key and value exists`}:{currentKey:r,currentTemplateAndNested:void 0,reason:`key at index ${n} was not in the map`}}function pY({map:e,keys:t,valueToSet:n,index:r=0}){let{currentTemplateAndNested:i,currentKey:a,reason:o}=fY(e,t,r);if(!a)return{result:!1,reason:o};let s=i??{nested:void 0,template:void 0};if(i||e.set(a,s),r===t.length-1)return s.template=n,{result:!0,reason:`set value at end of keys array`};let c=s.nested??new WeakMap;return s.nested||=c,pY({map:c,keys:t,valueToSet:n,index:r+1})}function mY(e,t,n){let r=function(e,t){return uY(t).reduce((e,t)=>e?.nested?.get(t),dY.get(e))?.template}(e,t),i=r??n();if(!r){let n=function(e,t,n){return pY({map:dY,keys:[e,...uY(t)],valueToSet:n})}(e,t,i);if(!n.result)throw Error(`Failed to set template transform: ${n.reason}`)}let a=i.valuesTransform(t),o=a.valueInsertions.length||a.valueIndexDeletions.length?aY(t,a.valueInsertions,a.valueIndexDeletions):t;return{strings:i.templateStrings,values:o}}function hY({inputTemplateStrings:e,inputValues:t,transformValue:n,assertValidString:r}){let i=[],a=[],o=[],s=[];return e.forEach((c,l)=>{let u=i.length-1,d=i[u],f=l-1,p=t[f],m=e.raw[l]??c;r&&r(c);let h=typeof d==`string`?n(d,c,p):void 0;if(!h){i.push(c),a.push(m);return}i[u]=[d,h.replacement].join(``),a[u]=[a[u],h.replacement].join(``),o.push(f);let g=h.getExtraValues,_=g?g(p):[];_.length&&g?(i[u]+=` `,a[u]+=` `,_.forEach((e,t)=>{t&&(i.push(` `),a.push(` `))}),s.push(e=>{let t=e[f],n=g(t);return{index:f,values:n}}),i.push(c),a.push(m)):(i[u]+=c,a[u]+=m)}),{templateStrings:Object.assign([],i,{raw:a}),valuesTransform(e){let t=s.flatMap(t=>t(e));return{valueIndexDeletions:o,valueInsertions:t}}}}function gY(...[e,t,n]){if(cY(n))return{replacement:n.tagName,getExtraValues:void 0}}function V(e,...t){let n=mY(e,t,()=>function(e,t){return hY({inputTemplateStrings:e,inputValues:t,transformValue:gY})}(e,t));return E0(n.strings,...n.values)}var _Y={allowPolymorphicState:!1,errorHandler:void 0};function vY(){return v1()}function yY(e,t){return t?Object.keys(t).filter(e=>{if(e===``)throw Error(`Got empty string for events key.`);return!0}).reduce((t,n)=>(t[n]=vY()([e,n].join(`-`)),t),{}):{}}function bY(e,t){t in e||function(e){return(t,n)=>typeof n==`object`?pJ(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}()(e,t)}function xY(e,t){let n=e;function r(n){t&&function(e,t,n){if(!(e in t))throw Error(`Property '${String(e)}' does not exist on '${n.toLowerCase()}'.`)}(n,e,e.tagName)}function i(e,t){return r(t),n[t]}function a(i,a,o){r(a),t||bY(e,a);let s=n[a],c=e.observablePropertyListenerMap[a];if(s!==o&&oq(s)&&c&&s.removeListener(c),oq(o)){if(c)o.listen(!1,c);else{function t(){e.requestUpdate()}e.observablePropertyListenerMap[a]=t,o.listen(!1,t)}}else oq(s)&&delete e.observablePropertyListenerMap[a];return i[a]=o,n[a]=o,!0}let o=new Proxy({},{get:i,set:function(t,n,r){if(e.instanceInputs!==o&&Object.hasOwn(e.instanceInputs,n))throw xJ({propertyKey:n,propertyType:yJ.State,tagName:e.tagName});return a(t,n,r)},deleteProperty(e,t){return a(e,t,void 0),Reflect.deleteProperty(e,t)},ownKeys(e){return Reflect.ownKeys(e)},getOwnPropertyDescriptor(e,t){if(t in e)return{value:i(e,t),configurable:!0,enumerable:!0,writable:!0}},has(t,n){return Reflect.has(t,n)||Reflect.has(e,n)}});return o}function SY(e,t){let n=[e,`-`].join(``);t.forEach(t=>{if(!t.startsWith(n))throw Error(`Invalid element string name '${t}' in '${e}': element string names must begin with the element's tag name.`)})}function CY(e,t){if(!t)return{};let n=[e,`-`].join(``);return bg(t,t=>({key:t,value:t.startsWith(n)?t:[e,`slot`,t].join(`-`)}),{useRequired:!0})}function wY({hostClassNames:e,cssVars:t,slotNamesMap:n}){return{hostClasses:a1(e,(e,t)=>({name:N(t),selector:N(`:host(.${t})`)})),cssVars:t,slotNames:a1(n,(e,t)=>N(t))}}function TY({host:e,hostClassesInit:t,hostClassNames:n,state:r,inputs:i}){t&&tt(t).forEach(a=>{let o=t[a],s=n[a];typeof o==`function`&&(o({state:r,inputs:i})?e.classList.add(s):e.classList.remove(s))})}function EY({element:e,eventsMap:t,cssVars:n,slotNamesMap:r,testIdsMap:i}){return{cssVars:n,slotNames:r,testIds:i,dispatch(t){return e.dispatchEvent(t)},events:t,host:e,inputs:e.instanceInputs,state:e.instanceState,updateState:function(t){tt(t).forEach(n=>{let r=t[n];e.instanceState[n]=r})}}}function eX(...e){return og.isEmpty(e),e=>{let t=e;if(!M.isObject(t))throw TypeError(`Cannot define element with non-object init: ${String(t)}`);return tX({...t,options:{...t.options}})}}function tX(e){var t;if(!M.isString(e.tagName))throw TypeError(`Missing valid tagName (expected a string).`);if(!M.isFunction(e.render))throw TypeError(`Failed to define element '${e.tagName}': render is not a function`);let n={..._Y,...e.options},r=yY(e.tagName,e.events),i=(t=e.hostClasses)?a1(t,e=>e):{};e.hostClasses&&SY(e.tagName,Object.keys(e.hostClasses)),e.cssVars&&SY(e.tagName,Object.keys(e.cssVars));let a=e.cssVars?c2(e.cssVars):{},o=CY(e.tagName,e.slotNames),s=function(e,t,n){return n?bg(n,n=>({key:n,value:[e,t,n].join(`-`)}),{useRequired:!0}):{}}(e.tagName,`test-id`,e.testIds),c=typeof e.styles==`function`?e.styles(wY({hostClassNames:i,cssVars:a,slotNamesMap:o})):e.styles||V``,l=e.render;function u(...[e]){return{_elementVirIsMinimalDefinitionWithInputs:!0,definition:d,inputs:e}}let d=class extends iY{static elementOptions=n;static tagName=e.tagName;static styles=c;_lastRenderError=void 0;_internalRenderCount=0;createRenderParams(){return EY({element:this,eventsMap:r,cssVars:a,slotNamesMap:o,testIdsMap:s})}static assign=u;static events=r;static render=l;static hostClasses=i;static cssVars=a;static init=e;static slotNames=o;static testIds=s;static get InstanceType(){throw Error(`'InstanceType' was called on ${e.tagName} as a value but it is only a type.`)}static get InputsType(){throw Error(`'InputsType' was called on ${e.tagName} as a value but it is only a type.`)}static get StateType(){throw Error(`'StateType' was called on ${e.tagName} as a value but it is only a type.`)}static get UpdateStateType(){throw Error(`'UpdateStateType' was called on ${e.tagName} as a value but it is only a type.`)}_initCalled=!1;_stateCalled=!1;_hasRendered=!1;_lastRenderedProps=void 0;runPreRenderCallbacks(t){if(!this._stateCalled&&e.state){this._stateCalled=!0;let n=e.state(t);if(n instanceof Promise)throw TypeError(`state cannot be asynchronous`);tt(n).forEach(e=>{bY(this,e),this.instanceState[e]=n[e]})}if(!this._initCalled&&e.init&&(this._initCalled=!0,e.init(t)instanceof Promise))throw TypeError(`init cannot be asynchronous`)}render(){this._internalRenderCount++;try{this._hasRendered=!0;let t=this.createRenderParams();this.runPreRenderCallbacks(t);let n=l(t);if(n instanceof Promise)throw TypeError(`render cannot be asynchronous`);return TY({host:t.host,hostClassesInit:e.hostClasses,hostClassNames:i,state:t.state,inputs:t.inputs}),this._lastRenderedProps={inputs:{...t.inputs},state:{...t.state}},this._lastRenderError=void 0,n}catch(t){let r=T(t,`Failed to render ${e.tagName}`);return console.error(r),this._lastRenderError=r,n.errorHandler?.(r),C(r)}}shouldUpdate(e){return this.isConnected&&super.shouldUpdate(e)}connectedCallback(){super.connectedCallback(),this._hasRendered&&(this.runPreRenderCallbacks(this.createRenderParams()),this.requestUpdate())}destroy(){Object.values(this.instanceState).forEach(e=>{M.hasKey(e,`destroy`)&&M.isFunction(e.destroy)&&e.destroy()}),this._initCalled=!1,this._stateCalled=!1}disconnectedCallback(){super.disconnectedCallback();try{if(e.cleanup&&this._hasRendered){let t=this.createRenderParams();if(e.cleanup(t)instanceof Promise)throw TypeError(`cleanup in '${e.tagName}' cannot be asynchronous`)}}finally{this.destroy()}}definition={};assignInputs(e){EJ(this,e)}observablePropertyListenerMap={};instanceInputs=xY(this,!1);instanceState=xY(this,!n.allowPolymorphicState);constructor(){super(),this.definition=d}};return Object.defineProperties(d,{name:{value:h1(e.tagName,{firstLetterCase:f1.Upper}),writable:!0}}),globalThis.window&&(globalThis.window.customElements.get(e.tagName)?console.warn(`Tried to define custom element '${e.tagName}' but it is already defined.`):globalThis.window.customElements.define(e.tagName,d)),d}var nX=class extends _q{isResolved(){return!(this.value instanceof Promise)&&!(this.value instanceof Error)}isSettled(){return!(this.value instanceof Promise)}isWaiting(){return this.value instanceof Promise}isError(){return this.value instanceof Error}isNotError(){return!(this.value instanceof Error)}},rX=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},iX=rJ(class extends iJ{constructor(e){if(super(e),e.type!==nJ.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=eJ(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=wq(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=wq(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=wq(i[d],a[m]),Cq(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=wq(i[f],a[p]),Cq(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=rX(o,p,m),u=rX(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=Cq(e,i[d]);wq(t,a[p]),c[p]=t}else c[p]=wq(n,a[p]),Cq(e,i[d],n),i[t]=null;p++}else tJ(i[f]),f--}else tJ(i[d]),d++;for(;p<=m;){let t=Cq(e,c[m+1]);wq(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&tJ(e)}return this.ut=o,Eq(e,c),fy}});function aX(e,t){return oX(e,t),e.element}function oX(e,t){let n=function(e){try{return e.options.host.tagName.toLowerCase()}catch{}}(e),r=n?`: in ${n}`:``;if(e.type!==nJ.ELEMENT)throw Error(`${t} directive can only be attached directly to an element${r}.`)}var sX=function(e,t){return rJ(class extends iJ{element;constructor(t){super(t),this.element=ng.instanceOf(aX(t,e),HTMLElement)}render(...e){return t({params:e,directive:this,element:this.element}),fy}})}(`attributes`,({element:e,params:[t],directive:n})=>{if(!t)return;let r=gg(n,`allAttributesApplied`,()=>new Set);tt(t).forEach(e=>{if(e.toLowerCase()!==e)throw Error(`Cannot assign attribute name with uppercase letters: ${e}`);r.add(e)}),r.forEach(n=>{let r=t[n];r==null||r===!1||r===P?e.removeAttribute(n):r===``||r===!0?e.setAttribute(n,``):e.setAttribute(n,String(r))})});function H(e,t){return cX(e,t)}var cX=rJ(class extends dJ{element;lastListenerMetaData;isPartDisconnected=!1;constructor(e){super(e),this.element=aX(e,`listen`)}resetListener(e){this.removeCurrentListener(),this.lastListenerMetaData=e,this.isConnected&&this.addCurrentListener()}addCurrentListener(){this.lastListenerMetaData&&this.element.addEventListener(this.lastListenerMetaData.eventType,this.lastListenerMetaData.listener)}removeCurrentListener(){this.lastListenerMetaData&&this.element.removeEventListener(this.lastListenerMetaData.eventType,this.lastListenerMetaData.listener)}isMidDispatchDisconnect(e){return!this.element.isConnected&&e.composedPath().some(e=>e instanceof Node&&e.isConnected)}createListenerMetaData(e,t){return{eventType:e,callback:t,listener:e=>{if(!this.isPartDisconnected||this.isMidDispatchDisconnect(e))return this.lastListenerMetaData?.callback(e)}}}render(e,t){let n=typeof e==`string`?e:e.type;if(typeof n!=`string`)throw TypeError(`Cannot listen to an event with a name that is not a string. Given event name: '${String(n)}'`);return this.lastListenerMetaData&&this.lastListenerMetaData.eventType===n?this.lastListenerMetaData.callback=t:this.resetListener(this.createListenerMetaData(n,t)),fy}disconnected(){this.isPartDisconnected=!0}reconnected(){this.isPartDisconnected=!1,this.addCurrentListener()}}),lX=`onDomCreated`,uX=rJ(class extends iJ{element;constructor(e){super(e),oX(e,lX)}update(e,[t]){oX(e,lX);let n=e.element;return n!==this.element&&(window.requestAnimationFrame(()=>t(n)),this.element=n),this.render(t)}render(e){}}),dX=`onDomRendered`,fX=rJ(class extends iJ{constructor(e){super(e),oX(e,dX)}update(e,[t]){oX(e,dX);let n=e.element;return window.requestAnimationFrame(()=>t(n)),this.render(t)}render(e){}}),pX=`onResize`,mX=rJ(class extends dJ{element;resizeObserver=new ResizeObserver(e=>{this.element&&this.callback&&hX(this.element,this.callback,e)});callback;constructor(e){super(e),oX(e,pX)}update(e,[t]){oX(e,pX),this.callback=t;let n=e.element;return n!==this.element&&(this.element=n,this.resizeObserver.observe(n)),this.render(t)}render(e){}disconnected(){this.resizeObserver.disconnect()}reconnected(){this.element&&this.resizeObserver.observe(this.element)}});function hX(e,t,n){let r=n[0];if(!r)throw console.error(n),Error(`Resize observation triggered but the first entry was empty.`);t({target:r.target,contentRect:r.contentRect},e)}function gX(e,t,n,r,i={}){let a=i.useLastResolvedValue?e.lastResolvedValue:e.value;return a instanceof Error?r?r(a):C(a):M.isPromiseLike(a)||i.useLastResolvedValue&&a==null&&M.isPromiseLike(e.value)?t:n?n(a):a}function _X(e,t,n){return function(e,t,n){return e?t(e):n?.(e)}(e,()=>t,()=>n)}var{attributeDirective:vX,attributeSelector:yX,attributeName:bX}=function(e){let t=rJ(class extends iJ{element;constructor(t){super(t),this.element=aX(t,e)}render(t){return this.element.setAttribute(e,t),fy}});return{attributeSelector(t){return`[${e}="${t}"]`},attributeDirective(e){return t(e)},attributeName:e}}(`data-test-id`),xX=vX;function SX(e){let{assertInputs:t,transformInputs:n}={assertInputs:e?.assertInputs??(()=>{}),transformInputs:e?.transformInputs??(e=>e)};return(...e)=>r=>{t(r);let i=n(r);if(i.tagName!==r.tagName)throw Error(`transformInputs cannot change tagName: '${r.tagName}' was transformed into '${i.tagName}'.`);return eX(...e)(i)}}var CX=rJ(class extends iJ{element;constructor(e){super(e),this.element=aX(e,`assign`)}render(e,t){return EJ(this.element,t),fy}}),wX=new WeakMap;function TX(e,t){let n=function(e){return hg(wX,e,()=>e.slice(0,-1).map((t,n)=>{let r=e[n+1];return!!t&&!!r&&tZ({lastNewString:t,currentTemplateString:r}).shouldHaveTagNameHere}))}(e);return n.some((e,n)=>e&&M.isString(t[n]))?t.map((e,t)=>!n[t]||!M.isString(e)?e:{tagName:e,tagInterpolationKey:gg(lY,e,()=>({tagName:e}))}):t}var EX=/^[\s>/]/,eZ=/^\s*>/;function tZ({lastNewString:e,currentTemplateString:t}){let n=e.trimEnd(),r=n.endsWith(`<`)&&EX.test(t),i=n.endsWith(`</`)&&eZ.test(t);return{isOpeningTag:r,shouldHaveTagNameHere:r||i}}function nZ(...[e,t,n]){let r=sY(n)?n.definition:n,{isOpeningTag:i,shouldHaveTagNameHere:a}=tZ({lastNewString:e,currentTemplateString:t}),o=cY(r);if(o&&a&&r.tagInterpolationKey)return{replacement:r.tagName,getExtraValues:void 0};if(a&&!o)throw console.error({lastNewString:e,currentTemplateString:t,currentValue:r}),Error(`Got interpolated tag name but found no tag name on the given value: '${r?.tagName||r?.prototype?.constructor?.name||r?.constructor?.name}'`);if(a&&o)return{replacement:r.tagName,getExtraValues(e){let t=sY(e)?e.inputs:void 0;return[i&&t?function(e,t){return CX(void 0,e)}(t):void 0].filter(M.isTruthy)}}}function U(e,...t){let n=TX(e,t),r=mY(e,n,()=>{var t={strings:e,values:n};return hY({inputTemplateStrings:t.strings,inputValues:t.values,transformValue:nZ})});return dy(r.strings,...r.values)}function rZ(e){if(`templateString`in e)return e.templateString;let{strings:t,values:n}=e;if(!t?.length&&!n?.length)return``;let r=[...n||[],``];return l1((t?.length?t:[``]).map((e,t)=>`${e}${iZ(e,r[t])}`).join(``))}function iZ(e,t){return t==null?e.endsWith(`=`)?`""`:``:M.isObject(t)&&(`templateString`in t||t._$litType$!=null||t._$litDirective$!=null)?rZ(t):Array.isArray(t)?t.map(e=>iZ(``,e)).join(``):e.endsWith(`=`)?`"${t}"`:String(t)}var aZ=c2({"vira-monospace":`monospace`,"vira-font-weight-normal":`normal`,"vira-font-weight-medium":`500`,"vira-font-weight-bold":`600`}),oZ=`popover`,sZ=rJ(class extends dJ{popoverManager;constructor(e){super(e),oX(e,oZ)}update(e,[t,n]){return oX(e,oZ),t!==this.popoverManager&&(this.popoverManager?.destroy(),this.popoverManager=t),t.update(ng.instanceOf(e.element,HTMLElement),n),this.render(t,n)}render(e,t){}disconnected(){this.popoverManager?.close()}reconnected(){this.popoverManager?.applyForcedState()}}),cZ;{let e=cZ||={};e.a98=`a98`,e.cubehelix=`cubehelix`,e.dlab=`dlab`,e.dlch=`dlch`,e.hsi=`hsi`,e.hsl=`hsl`,e.hsv=`hsv`,e.hwb=`hwb`,e.itp=`itp`,e.jab=`jab`,e.jch=`jch`,e.lab=`lab`,e.lab65=`lab65`,e.lch=`lch`,e.lch65=`lch65`,e.lchuv=`lchuv`,e.lrgb=`lrgb`,e.luv=`luv`,e.okhsl=`okhsl`,e.okhsv=`okhsv`,e.oklab=`oklab`,e.oklch=`oklch`,e.p3=`p3`,e.prophoto=`prophoto`,e.rec2020=`rec2020`,e.rgb=`rgb`,e.xyb=`xyb`,e.xyz50=`xyz50`,e.xyz65=`xyz65`,e.yiq=`yiq`}var lZ={rgb:{coords:{r:{min:0,max:255,factor:255},g:{min:0,max:255,factor:255},b:{min:0,max:255,factor:255}},colorSpace:`rgb`},hex:{coords:{r:{min:0,max:255,factor:255,radix:16,radixPad:2},g:{min:0,max:255,factor:255,radix:16,radixPad:2},b:{min:0,max:255,factor:255,radix:16,radixPad:2}},conversionFormat:cZ.rgb,rawSyntax:`hexString`,colorSpace:`rgb`},hsl:{coords:{h:{min:0,max:360},s:{min:0,max:100,factor:100,digits:1},l:{min:0,max:100,factor:100,digits:1}},colorSpace:`rgb`},hwb:{coords:{h:{min:0,max:360},w:{min:0,max:100,factor:100,digits:1},b:{min:0,max:100,factor:100,digits:1}},colorSpace:`rgb`},lab:{coords:{l:{min:0,max:100,digits:1},a:{min:-128,max:127},b:{min:-128,max:127}},colorSpace:`lab`},lch:{coords:{l:{min:0,max:100,digits:1},c:{min:0,max:230},h:{min:0,max:360}},colorSpace:`lab`},oklab:{coords:{l:{min:0,max:1,digits:3},a:{min:-.5,max:.5,digits:3},b:{min:-.5,max:.5,digits:3}},colorSpace:`oklab`},oklch:{coords:{l:{min:0,max:1,digits:3},c:{min:0,max:.4,digits:3},h:{min:0,max:360,digits:1}},colorSpace:`oklab`}},uZ=a1(lZ,e=>e),dZ={...uZ,name:`name`,hexString:`hexString`},fZ=a1(lZ,(e,t)=>{let n=M.isEnumValue(e,cZ)&&M.isEnumValue(e,uZ)?e:`conversionFormat`in t&&t.conversionFormat&&M.isEnumValue(t.conversionFormat,cZ)&&M.isEnumValue(t.conversionFormat,uZ)?t.conversionFormat:void 0;return og.isTruthy(n,`Invalid conversion format for color format '${e}' ${y(t)}.`),{...t,colorFormat:e,conversionFormat:n,rawSyntax:ng.isEnumValue(`rawSyntax`in t&&t.rawSyntax?t.rawSyntax:e,dZ)}});bg(c1(lZ),e=>({key:e.colorSpace,value:e.colorSpace}),{useRequired:!0}),_g(fZ).reduce((e,[t,n])=>(gg(e,n.colorSpace,()=>({}))[t]=n,e),{});function pZ(e){return e.startsWith(`rgb`)?dZ.rgb:e.startsWith(`hsl`)?dZ.hsl:e.startsWith(`hwb`)?dZ.hwb:e.startsWith(`oklab`)?dZ.oklab:e.startsWith(`oklch`)?dZ.oklch:e.startsWith(`lab`)?dZ.lab:e.startsWith(`lch`)?dZ.lch:e.startsWith(`#`)?dZ.hexString:dZ.name}var mZ={aliceblue:[240,248,255],antiquewhite:[250,235,215],aqua:[0,255,255],aquamarine:[127,255,212],azure:[240,255,255],beige:[245,245,220],bisque:[255,228,196],black:[0,0,0],blanchedalmond:[255,235,205],blue:[0,0,255],blueviolet:[138,43,226],brown:[165,42,42],burlywood:[222,184,135],cadetblue:[95,158,160],chartreuse:[127,255,0],chocolate:[210,105,30],coral:[255,127,80],cornflowerblue:[100,149,237],cornsilk:[255,248,220],crimson:[220,20,60],cyan:[0,255,255],darkblue:[0,0,139],darkcyan:[0,139,139],darkgoldenrod:[184,134,11],darkgray:[169,169,169],darkgreen:[0,100,0],darkgrey:[169,169,169],darkkhaki:[189,183,107],darkmagenta:[139,0,139],darkolivegreen:[85,107,47],darkorange:[255,140,0],darkorchid:[153,50,204],darkred:[139,0,0],darksalmon:[233,150,122],darkseagreen:[143,188,143],darkslateblue:[72,61,139],darkslategray:[47,79,79],darkslategrey:[47,79,79],darkturquoise:[0,206,209],darkviolet:[148,0,211],deeppink:[255,20,147],deepskyblue:[0,191,255],dimgray:[105,105,105],dimgrey:[105,105,105],dodgerblue:[30,144,255],firebrick:[178,34,34],floralwhite:[255,250,240],forestgreen:[34,139,34],fuchsia:[255,0,255],gainsboro:[220,220,220],ghostwhite:[248,248,255],gold:[255,215,0],goldenrod:[218,165,32],gray:[128,128,128],green:[0,128,0],greenyellow:[173,255,47],grey:[128,128,128],honeydew:[240,255,240],hotpink:[255,105,180],indianred:[205,92,92],indigo:[75,0,130],ivory:[255,255,240],khaki:[240,230,140],lavender:[230,230,250],lavenderblush:[255,240,245],lawngreen:[124,252,0],lemonchiffon:[255,250,205],lightblue:[173,216,230],lightcoral:[240,128,128],lightcyan:[224,255,255],lightgoldenrodyellow:[250,250,210],lightgray:[211,211,211],lightgreen:[144,238,144],lightgrey:[211,211,211],lightpink:[255,182,193],lightsalmon:[255,160,122],lightseagreen:[32,178,170],lightskyblue:[135,206,250],lightslategray:[119,136,153],lightslategrey:[119,136,153],lightsteelblue:[176,196,222],lightyellow:[255,255,224],lime:[0,255,0],limegreen:[50,205,50],linen:[250,240,230],magenta:[255,0,255],maroon:[128,0,0],mediumaquamarine:[102,205,170],mediumblue:[0,0,205],mediumorchid:[186,85,211],mediumpurple:[147,112,219],mediumseagreen:[60,179,113],mediumslateblue:[123,104,238],mediumspringgreen:[0,250,154],mediumturquoise:[72,209,204],mediumvioletred:[199,21,133],midnightblue:[25,25,112],mintcream:[245,255,250],mistyrose:[255,228,225],moccasin:[255,228,181],navajowhite:[255,222,173],navy:[0,0,128],oldlace:[253,245,230],olive:[128,128,0],olivedrab:[107,142,35],orange:[255,165,0],orangered:[255,69,0],orchid:[218,112,214],palegoldenrod:[238,232,170],palegreen:[152,251,152],paleturquoise:[175,238,238],palevioletred:[219,112,147],papayawhip:[255,239,213],peachpuff:[255,218,185],peru:[205,133,63],pink:[255,192,203],plum:[221,160,221],powderblue:[176,224,230],purple:[128,0,128],rebeccapurple:[102,51,153],red:[255,0,0],rosybrown:[188,143,143],royalblue:[65,105,225],saddlebrown:[139,69,19],salmon:[250,128,114],sandybrown:[244,164,96],seagreen:[46,139,87],seashell:[255,245,238],sienna:[160,82,45],silver:[192,192,192],skyblue:[135,206,235],slateblue:[106,90,205],slategray:[112,128,144],slategrey:[112,128,144],snow:[255,250,250],springgreen:[0,255,127],steelblue:[70,130,180],tan:[210,180,140],teal:[0,128,128],thistle:[216,191,216],tomato:[255,99,71],turquoise:[64,224,208],violet:[238,130,238],wheat:[245,222,179],white:[255,255,255],whitesmoke:[245,245,245],yellow:[255,255,0],yellowgreen:[154,205,50]};for(let e in mZ)Object.freeze(mZ[e]);var hZ=Object.freeze(mZ),gZ=Object.keys(hZ).reduce((e,t)=>t.length>e.length?t:e),_Z=o1(a1(hZ,(e,t)=>yg(Object.entries(hZ),([e])=>e,(n,[,r])=>n!==e&&M.deepEquals(r,t))),(e,t)=>!!t.length),vZ=Object.entries(_Z).reduce((e,t)=>{let n=[e[0],...e[1]].join(`, `);return[t[0],...t[1]].join(`, `).length>n.length?t:e}).reduce((e,t)=>M.isArray(t)?[...e,...t]:[...e,t],[]),yZ=Math.max(gZ.length,vZ.length+(vZ.length-1)*2),bZ=(e,t)=>Math.round(e*(t=10**t))/t;((e=4)=>t=>typeof t==`number`?bZ(t,e):t)(2);var xZ=e=>Math.max(0,Math.min(1,e||0)),SZ=e=>Math.round(xZ(e)*255),CZ=i(`rgb`);i(`hsl`);var wZ=e=>{if(e===void 0)return;let t=SZ(e.r),n=SZ(e.g),r=SZ(e.b);return`#`+(1<<24|t<<16|n<<8|r).toString(16).slice(1)},TZ=e=>wZ(CZ(e));i(`rgb`);var EZ=e=>{let t={mode:e.mode,r:Math.max(0,Math.min(e.r===void 0?0:e.r,1)),g:Math.max(0,Math.min(e.g===void 0?0:e.g,1)),b:Math.max(0,Math.min(e.b===void 0?0:e.b,1))};return e.alpha!==void 0&&(t.alpha=e.alpha),t},eQ=e=>e!==void 0&&(e.r===void 0||e.r>=0&&e.r<=1)&&(e.g===void 0||e.g>=0&&e.g<=1)&&(e.b===void 0||e.b>=0&&e.b<=1);function tQ(e=`rgb`){let{gamut:t}=o(e);if(!t)return e=>!0;let n=i(typeof t==`string`?t:e);return e=>eQ(n(e))}function nQ(e=`rgb`){let{gamut:t}=o(e);if(!t)return e=>r(e);let n=typeof t==`string`?t:e,a=i(n),s=tQ(n);return e=>{let t=r(e);if(!t)return;let n=a(t);if(s(n))return t;let o=EZ(n);return t.mode===o.mode?o:i(t.mode)(o)}}var rQ=s(`rgb`),iQ=class e{constructor(e){this.set(e)}static isValidColorString(t){try{return new e(t),!0}catch{return!1}}static isColor(t){return t instanceof e}static deserialize(t){let n=JSON.parse(t),r=new e(n.hexString);return _g(n).forEach(([e,t])=>{e===`originalColorSyntax`?r.originalColorSyntax=ng.isEnumValue(t,dZ,`Cannot deserialize: invalid color syntax.`):r._allColors[e]=t}),r}getRgbDistance(e){return rQ(this.internalColor,e)}getClosestNamedColor(){return tt(hZ).reduce((e,t)=>{let n=this.getRgbDistance(t);return n<e.distance?{distance:n,name:t}:e},{name:``,distance:1/0}).name}toString(){return this.toCss()[this.originalColorSyntax]}originalColorSyntax=dZ.hex;internalColor=ng.isDefined(a(`black`));_allColors={names:[`black`],[dZ.name]:`black`,hexString:`#000000`,[dZ.hex]:{r:0,g:0,b:0},[dZ.rgb]:{r:0,g:0,b:0},[dZ.hsl]:{h:0,s:0,l:0},[dZ.hwb]:{h:0,w:0,b:0},[dZ.lab]:{l:0,a:0,b:0},[dZ.lch]:{l:0,c:0,h:0},[dZ.oklab]:{l:0,a:0,b:0},[dZ.oklch]:{l:0,c:0,h:0}};clone(){return e.deserialize(this.serialize())}setByString(e){let t=a(e);if(!t)throw Error(`Unable to parse invalid color string: '${e}'`);this.originalColorSyntax=pZ(e),this.internalColor=t,this.pullFromInternalColor()}set(e){if(M.isString(e))return this.setByString(e);if(og.isLengthExactly(Object.keys(e),1,`Cannot set multiple color formats at once: got '${g1(Object.keys(e))}'`),e.hexString||e.name)this.setByString(e.hexString||e.name);else{let[t,n]=ng.isDefined(_g(e)[0]),r=fZ[t],i=Object.values(a1(r.coords,e=>{let i=n[e],a=r.coords[ng.isKeyOf(e,r.coords)],o=i!=null&&i>=a.min&&i<=a.max?n[e]:this[t][e];return ng.isDefined(o)}));this.setByString(`${r.conversionFormat}(${i.join(` `)})`)}}pullFromInternalColor(){S(uZ).forEach(e=>{let t=fZ[e],n=t.conversionFormat,r=M.isKeyOf(this.internalColor.mode,fZ)?fZ[this.internalColor.mode]:void 0,a=nQ(t.colorSpace===r?.colorSpace?n:`rgb`)(i(n)(this.internalColor));a||og.never(`Failed to convert color '${JSON.stringify(this.internalColor)}' to '${e}'.`),tt(this[e]).forEach(n=>{let r=a[n],i=t.coords[ng.isKeyOf(n,t.coords)];r!=null&&(this._allColors[e][n]=E_((r||0)*(i.factor||1),{digits:i.digits||0}))})}),this._allColors.hexString=TZ(this.internalColor),this._allColors.names=aQ(this.rgb),this._allColors[dZ.name]=this._allColors.names[0]||``}serialize(){return JSON.stringify({...this.allColors,originalColorSyntax:this.originalColorSyntax})}get allColors(){return t_(this._allColors)}toFormattedStrings(){return{...a1(fZ,e=>Object.values(this[e]).map(e=>String(e).padStart(6,` `)).join(` `)),names:this.names.join(`, `).padEnd(yZ,` `),[dZ.name]:(this.names[0]||``).padEnd(yZ,` `),[dZ.hexString]:this[dZ.hexString]}}toCss(){return{...a1(fZ,e=>`${e}(${Object.values(this[e]).join(` `)})`),[dZ.hexString]:this[dZ.hexString],[dZ.name]:this.names[0]||``}}get names(){return t_(this._allColors.names)}get name(){return this._allColors.names[0]||``}get hexString(){return this._allColors[dZ.hexString]}get hex(){return t_(this._allColors[dZ.hex])}get rgb(){return t_(this._allColors[dZ.rgb])}get hsl(){return t_(this._allColors[dZ.hsl])}get hwb(){return t_(this._allColors[dZ.hwb])}get lab(){return t_(this._allColors[dZ.lab])}get lch(){return t_(this._allColors[dZ.lch])}get oklab(){return t_(this._allColors[dZ.oklab])}get oklch(){return t_(this._allColors[dZ.oklch])}};function aQ(e){return yg(_g(hZ),([e])=>e,(t,[,n])=>M.deepEquals(n,[e.r,e.g,e.b]))}function oQ(e){return V`
        color: ${e.foreground.value};
        background-color: ${e.background.value};
    `}var sQ={Thin:100,ExtraLight:200,Light:300,Normal:400,Medium:500,SemiBold:600,Bold:700,ExtraBold:800,Heavy:900};a1(sQ,e=>e),Object.fromEntries(Object.entries(sQ).map(([e,t])=>[t,e]));var W;{let e=W||={};e.SmallBodyText=`small-body`,e.BodyText=`body`,e.NonBodyText=`non-body`,e.Header=`header`,e.Placeholder=`placeholder`,e.Decoration=`decoration`,e.Invisible=`invisible`}W.SmallBodyText,W.BodyText,W.NonBodyText,W.Header,W.Placeholder,W.Decoration,W.Invisible,W.SmallBodyText,W.BodyText,W.NonBodyText,W.Header,W.Placeholder,W.Decoration,W.Invisible;var cQ=[{min:90,name:W.SmallBodyText,description:`Perfect for all sizes of text, even small body text.`,apcaName:`small body text only`,apcaDescription:`Preferred level for fluent text and columns of body text with a font no smaller than 18px/weight 300 or 14px/weight 400 (normal), or non-body text with a font no smaller than 12px. Also a recommended minimum for extremely thin fonts with a minimum of 24px at weight 200. Lc 90 is a suggested maximum for very large and bold fonts (greater than 36px bold), and large areas of color.`},{min:75,name:W.BodyText,description:`Good for regular body text and anything larger.`,apcaName:`body text okay`,apcaDescription:`The minimum level for columns of body text with a font no smaller than 24px/300 weight, 18px/400, 16px/500 and 14px/700. This level may be used with non-body text with a font no smaller than 15px/400. Also, Lc 75 should be considered a minimum for larger for any larger text where readability is important.`},{min:60,name:W.NonBodyText,description:`Good for legible non-body text and anything larger.`,apcaName:`fluent text only`,apcaDescription:`The minimum level recommended for content text that is not body, column, or block text. In other words, text you want people to read. The minimums: no smaller than 48px/200, 36px/300, 24px normal weight (400), 21px/500, 18px/600, 16px/700 (bold). These values based on the reference font Helvetica. To use these sizes as body text, add Lc 15 to the minimum contrast.`},{min:45,name:W.Header,description:`Okay for large or headline text.`,apcaName:`large & sub-fluent text`,apcaDescription:`The minimum for larger, heavier text (36px normal weight or 24px bold) such as headlines, and large text that should be fluently readable but is not body text. This is also the minimum for pictograms with fine details, or smaller outline icons, , no less than 4px in its smallest dimension.`},{min:30,name:W.Placeholder,description:`Okay for disabled or placeholder text, copyright lines, icons, or non-text elements.`,apcaName:`spot & non text only`,apcaDescription:`The absolute minimum for any text not listed above, which means non-content text considered as "spot readable". This includes placeholder text and disabled element text, and some non-content like a copyright bug. This is also the minimum for large/solid semantic & understandable non-text elements such as "mostly solid" icons or pictograms, no less than 10px in its smallest dimension.`},{min:15,name:W.Decoration,description:`Only okay for decorations like graphics, borders, dividers, etc. Do not use for any text.`,apcaName:`no text usage`,apcaDescription:`The absolute minimum for any non-text that needs to be discernible and differentiable, but does not apply to semantic non-text such as icons, and is no less than 15px in its smallest dimension. This may include dividers, and in some cases large buttons or thick focus visible outlines, but does not include fine details which have a higher minimum. Designers should treat anything below this level as invisible, as it will not be visible for many users. This minimum level should be avoided for any items important to the use, understanding, or interaction of the site.`},{min:0,name:W.Invisible,description:`Effectively invisible for users.`,apcaName:`invisible`,apcaDescription:`This should be treated as invisible.`}];bg(cQ,e=>({key:e.min,value:e})),bg(cQ,e=>({key:e.name,value:e}));function lQ(e){return M.isPrimitive(e)||e instanceof T0?String(e):e.default}function uQ(e,t,n,r){let i=`${n.prefix}-default-fg`,a=`${n.prefix}-default-bg`;if(M.isPrimitive(t)||t instanceof T0)return t;if(`refDefaultBackground`in t)return`var(--${a}, ${lQ(n.background)})`;if(`refDefaultForeground`in t)return`var(--${i}, ${lQ(n.foreground)})`;if(`refBackground`in t||`refForeground`in t){let o=M.hasKey(t,`refBackground`)?`refBackground`:M.hasKey(t,`refForeground`)?`refForeground`:void 0,s=o&&M.hasKey(t,o)?t[o]:void 0,c=o===`refBackground`?`background`:`foreground`,l=s&&r[s];if(!l)throw Error(`Color theme ${o} reference '${s}' does not exist. (Referenced from '${e}'.)`);let u=l[c]||(c===`foreground`?uQ(i,n.foreground,n,r):uQ(a,n.background,n,r));return`var(--${s}-${c===`foreground`?`fg`:`bg`}, ${uQ(s,u,n,r)})`}return t.value}var dQ=`theme-default`;function fQ(e,t){try{if(`theme-default`in t)throw Error(`Cannot define theme color by name '${dQ}', it is used internally.`);let n=`${e.prefix}-default-fg`,r=`${e.prefix}-default-bg`,i=`${e.prefix}-default-inverse-fg`,a=`${e.prefix}-default-inverse-bg`,o=c2({[n]:uQ(n,e.foreground,e,t),[r]:uQ(r,e.background,e,t),[i]:uQ(i,e.background,e,t),[a]:uQ(a,e.foreground,e,t)}),s=c2(_g(t).reduce((i,[a,s])=>{let c=pQ(a),l=s.foreground?uQ([a,`foreground`].join(` `),s.foreground,e,t):`var(${o[n].name}, ${o[n].default})`,u=s.background?uQ([a,`background`].join(` `),s.background,e,t):`var(${o[r].name}, ${o[r].default})`;return i[c.foreground]=l,i[c.background]=u,i[c.foregroundInverse]=`var(--${c.background}, ${u})`,i[c.backgroundInverse]=`var(--${c.foreground}, ${l})`,i},{})),c={},l={};_g(t).forEach(([e,t])=>{og.isString(e);let n=pQ(e),r=s[n.foreground],i=s[n.background],a=s[n.foregroundInverse],o=s[n.backgroundInverse];og.isDefined(r),og.isDefined(i),og.isDefined(a),og.isDefined(o),c[e]={foreground:r,background:i,init:t,name:e},l[e]={foreground:a,background:o,init:t,name:e}});let u={foreground:o[n],background:o[r],init:e,name:dQ},d={...u,foreground:o[i],background:o[a]};return{colors:{[dQ]:u,...c},inverse:{[dQ]:d,...l},init:{colors:t,default:e},prefix:e.prefix}}catch(e){throw globalThis.setTimeout(()=>T_.error(e)),e}}function pQ(e){return{foreground:[e,`fg`].join(`-`),background:[e,`bg`].join(`-`),foregroundInverse:[e,`inverse`,`fg`].join(`-`),backgroundInverse:[e,`inverse`,`bg`].join(`-`)}}var G=c2({"vira-red-50":`#FEF4F3`,"vira-red-100":`#FEE9E7`,"vira-red-150":`#FEDEDB`,"vira-red-200":`#FDD3D0`,"vira-red-250":`#FDC3BF`,"vira-red-300":`#FCB3AD`,"vira-red-350":`#F9968C`,"vira-red-400":`#F4776A`,"vira-red-450":`#F15549`,"vira-red-500":`#EC221F`,"vira-red-550":`#D61916`,"vira-red-600":`#C00F0C`,"vira-red-650":`#A80D0B`,"vira-red-700":`#900B09`,"vira-red-750":`#7C0A08`,"vira-red-800":`#690807`,"vira-red-850":`#5B0A09`,"vira-red-900":`#4D0B0A`,"vira-red-950":`#3E0806`,"vira-red-1000":`#300603`,"vira-yellow-50":`#FDFDFC`,"vira-yellow-100":`#FFFBEB`,"vira-yellow-150":`#FFF6D7`,"vira-yellow-200":`#FFF1C2`,"vira-yellow-250":`#FFEDB3`,"vira-yellow-300":`#FFE8A3`,"vira-yellow-350":`#F3D172`,"vira-yellow-400":`#E8B931`,"vira-yellow-450":`#E7AD1E`,"vira-yellow-500":`#E5A000`,"vira-yellow-550":`#D38400`,"vira-yellow-600":`#BF6A02`,"vira-yellow-650":`#AB5D02`,"vira-yellow-700":`#975102`,"vira-yellow-750":`#7F3E03`,"vira-yellow-800":`#682D03`,"vira-yellow-850":`#5D2903`,"vira-yellow-900":`#522504`,"vira-yellow-950":`#492002`,"vira-yellow-1000":`#401B01`,"vira-green-50":`#F6FFF7`,"vira-green-100":`#EBFFEE`,"vira-green-150":`#DDFBE1`,"vira-green-200":`#CFF7D3`,"vira-green-250":`#C0F5CC`,"vira-green-300":`#AFF4C6`,"vira-green-350":`#9AEAB5`,"vira-green-400":`#85E0A3`,"vira-green-450":`#58C780`,"vira-green-500":`#14AE5C`,"vira-green-550":`#0AA357`,"vira-green-600":`#009951`,"vira-green-650":`#008C4A`,"vira-green-700":`#008043`,"vira-green-750":`#016A38`,"vira-green-800":`#02542D`,"vira-green-850":`#024A28`,"vira-green-900":`#024023`,"vira-green-950":`#04361F`,"vira-green-1000":`#062D1B`,"vira-teal-50":`#F2FEFC`,"vira-teal-100":`#E4FEF9`,"vira-teal-150":`#D2FAF4`,"vira-teal-200":`#C1F8F1`,"vira-teal-250":`#ADF2EA`,"vira-teal-300":`#97ECE4`,"vira-teal-350":`#7CE3DB`,"vira-teal-400":`#5ED9D2`,"vira-teal-450":`#23BFBA`,"vira-teal-500":`#00A9A5`,"vira-teal-550":`#009F9C`,"vira-teal-600":`#009592`,"vira-teal-650":`#008A88`,"vira-teal-700":`#007F7D`,"vira-teal-750":`#006C6B`,"vira-teal-800":`#005958`,"vira-teal-850":`#004C4B`,"vira-teal-900":`#003F3E`,"vira-teal-950":`#003635`,"vira-teal-1000":`#002D2C`,"vira-blue-50":`#F8FAFE`,"vira-blue-100":`#F1F6FD`,"vira-blue-150":`#E9F1FC`,"vira-blue-200":`#E1EBFA`,"vira-blue-250":`#D0E0F8`,"vira-blue-300":`#C0D4F5`,"vira-blue-350":`#AFC9F3`,"vira-blue-400":`#9EBEF1`,"vira-blue-450":`#70A0EE`,"vira-blue-500":`#3F81EA`,"vira-blue-550":`#3879E0`,"vira-blue-600":`#3271D7`,"vira-blue-650":`#2E69C8`,"vira-blue-700":`#2A61BA`,"vira-blue-750":`#2655A2`,"vira-blue-800":`#224A8A`,"vira-blue-850":`#1D3D70`,"vira-blue-900":`#183057`,"vira-blue-950":`#172A4B`,"vira-blue-1000":`#15253F`,"vira-brand-50":`#F8FAFE`,"vira-brand-100":`#F1F6FD`,"vira-brand-150":`#E9F1FC`,"vira-brand-200":`#E1EBFA`,"vira-brand-250":`#D0E0F8`,"vira-brand-300":`#C0D4F5`,"vira-brand-350":`#AFC9F3`,"vira-brand-400":`#9EBEF1`,"vira-brand-450":`#70A0EE`,"vira-brand-500":`#3F81EA`,"vira-brand-550":`#3879E0`,"vira-brand-600":`#3271D7`,"vira-brand-650":`#2E69C8`,"vira-brand-700":`#2A61BA`,"vira-brand-750":`#2655A2`,"vira-brand-800":`#224A8A`,"vira-brand-850":`#1D3D70`,"vira-brand-900":`#183057`,"vira-brand-950":`#172A4B`,"vira-brand-1000":`#15253F`,"vira-purple-50":`#F7F4FC`,"vira-purple-100":`#F1E8FE`,"vira-purple-150":`#E8DAFE`,"vira-purple-200":`#E0CBFD`,"vira-purple-250":`#D4B6FC`,"vira-purple-300":`#C8A1FB`,"vira-purple-350":`#BA88FA`,"vira-purple-400":`#AC6EF8`,"vira-purple-450":`#9B56F7`,"vira-purple-500":`#8A38F5`,"vira-purple-550":`#7F2DEB`,"vira-purple-600":`#7420E0`,"vira-purple-650":`#6B1CCC`,"vira-purple-700":`#6118B8`,"vira-purple-750":`#5716A4`,"vira-purple-800":`#4D1491`,"vira-purple-850":`#42127D`,"vira-purple-900":`#381069`,"vira-purple-950":`#300D5B`,"vira-purple-1000":`#290B4D`,"vira-pink-50":`#FDF8FD`,"vira-pink-100":`#FCF1FD`,"vira-pink-150":`#FBE9FC`,"vira-pink-200":`#FAE1FA`,"vira-pink-250":`#F7D1F5`,"vira-pink-300":`#F5C0EF`,"vira-pink-350":`#F3AFE6`,"vira-pink-400":`#F19EDC`,"vira-pink-450":`#EE74CC`,"vira-pink-500":`#EA3FB8`,"vira-pink-550":`#E039B0`,"vira-pink-600":`#D732A8`,"vira-pink-650":`#C82E9D`,"vira-pink-700":`#BA2A92`,"vira-pink-750":`#A22680`,"vira-pink-800":`#8A226F`,"vira-pink-850":`#701D5D`,"vira-pink-900":`#57184A`,"vira-pink-950":`#4B1740`,"vira-pink-1000":`#3F1536`,"vira-grey-50":`#FAFAFA`,"vira-grey-100":`#F5F5F5`,"vira-grey-150":`#EDEDED`,"vira-grey-200":`#E6E6E6`,"vira-grey-250":`#DFDFDF`,"vira-grey-300":`#D9D9D9`,"vira-grey-350":`#C6C6C6`,"vira-grey-400":`#B3B3B3`,"vira-grey-450":`#939393`,"vira-grey-500":`#757575`,"vira-grey-550":`#5C5C5C`,"vira-grey-600":`#444444`,"vira-grey-650":`#3E3E3E`,"vira-grey-700":`#383838`,"vira-grey-750":`#323232`,"vira-grey-800":`#2C2C2C`,"vira-grey-850":`#252525`,"vira-grey-900":`#1E1E1E`,"vira-grey-950":`#171717`,"vira-grey-1000":`#111111`,"vira-tan-50":`#F9FAF9`,"vira-tan-100":`#F5F5F3`,"vira-tan-150":`#F2EFEA`,"vira-tan-200":`#ECE9E4`,"vira-tan-250":`#E2DDD6`,"vira-tan-300":`#D7D1C7`,"vira-tan-350":`#CEC5B7`,"vira-tan-400":`#C6B9A8`,"vira-tan-450":`#AD9E8B`,"vira-tan-500":`#95856D`,"vira-tan-550":`#917D62`,"vira-tan-600":`#8D755A`,"vira-tan-650":`#836B51`,"vira-tan-700":`#786045`,"vira-tan-750":`#675039`,"vira-tan-800":`#574029`,"vira-tan-850":`#4B3826`,"vira-tan-900":`#412E1E`,"vira-tan-950":`#37291E`,"vira-tan-1000":`#2F2419`});function mQ({originalTheme:e,layerKey:t,themeColor:n,override:r,overrideValues:i}){let a=r?.[t];a&&(i[String(n[t].name)]=String(uQ(t,a,e.init.default,e.init.colors)))}var K=fQ({foreground:`black`,background:`#FFFFFF`,prefix:`vira`},{"vira-red-foreground-highest-contrast":{foreground:G[`vira-red-1000`]},"vira-red-foreground-small-body":{foreground:G[`vira-red-800`]},"vira-red-foreground-body":{foreground:G[`vira-red-600`]},"vira-red-foreground-non-body":{foreground:G[`vira-red-500`]},"vira-red-foreground-header":{foreground:G[`vira-red-400`]},"vira-red-foreground-placeholder":{foreground:G[`vira-red-300`]},"vira-red-foreground-decoration":{foreground:G[`vira-red-200`]},"vira-red-foreground-invisible":{foreground:G[`vira-red-100`]},"vira-red-foreground-lowest-contrast":{foreground:G[`vira-red-50`]},"vira-red-behind-bg-highest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-red-1000`]},"vira-red-behind-bg-small-body":{foreground:{refDefaultBackground:!0},background:G[`vira-red-700`]},"vira-red-behind-bg-body":{foreground:{refDefaultBackground:!0},background:G[`vira-red-600`]},"vira-red-behind-bg-non-body":{foreground:{refDefaultBackground:!0},background:G[`vira-red-500`]},"vira-red-behind-bg-header":{foreground:{refDefaultBackground:!0},background:G[`vira-red-400`]},"vira-red-behind-bg-placeholder":{foreground:{refDefaultBackground:!0},background:G[`vira-red-300`]},"vira-red-behind-bg-decoration":{foreground:{refDefaultBackground:!0},background:G[`vira-red-200`]},"vira-red-behind-bg-invisible":{foreground:{refDefaultBackground:!0},background:G[`vira-red-100`]},"vira-red-behind-bg-lowest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-red-50`]},"vira-red-behind-fg-highest-contrast":{background:G[`vira-red-50`]},"vira-red-behind-fg-small-body":{background:G[`vira-red-100`]},"vira-red-behind-fg-body":{background:G[`vira-red-200`]},"vira-red-behind-fg-non-body":{background:G[`vira-red-300`]},"vira-red-behind-fg-header":{background:G[`vira-red-400`]},"vira-red-behind-fg-placeholder":{background:G[`vira-red-500`]},"vira-red-behind-fg-decoration":{background:G[`vira-red-600`]},"vira-red-behind-fg-invisible":{background:G[`vira-red-800`]},"vira-red-behind-fg-lowest-contrast":{background:G[`vira-red-1000`]},"vira-red-on-self-highest-contrast":{foreground:G[`vira-red-1000`],background:G[`vira-red-50`]},"vira-red-on-self-small-body":{foreground:G[`vira-red-800`],background:G[`vira-red-50`]},"vira-red-on-self-body":{foreground:G[`vira-red-700`],background:G[`vira-red-100`]},"vira-red-on-self-non-body":{foreground:G[`vira-red-700`],background:G[`vira-red-200`]},"vira-red-on-self-header":{foreground:G[`vira-red-800`],background:G[`vira-red-350`]},"vira-red-on-self-placeholder":{foreground:G[`vira-red-800`],background:G[`vira-red-400`]},"vira-red-on-self-decoration":{foreground:G[`vira-red-800`],background:G[`vira-red-600`]},"vira-red-on-self-invisible":{foreground:G[`vira-red-800`],background:G[`vira-red-700`]},"vira-red-on-self-lowest-contrast":{foreground:G[`vira-red-800`],background:G[`vira-red-750`]},"vira-yellow-foreground-highest-contrast":{foreground:G[`vira-yellow-1000`]},"vira-yellow-foreground-small-body":{foreground:G[`vira-yellow-900`]},"vira-yellow-foreground-body":{foreground:G[`vira-yellow-700`]},"vira-yellow-foreground-non-body":{foreground:G[`vira-yellow-600`]},"vira-yellow-foreground-header":{foreground:G[`vira-yellow-550`]},"vira-yellow-foreground-placeholder":{foreground:G[`vira-yellow-400`]},"vira-yellow-foreground-decoration":{foreground:G[`vira-yellow-350`]},"vira-yellow-foreground-invisible":{foreground:G[`vira-yellow-300`]},"vira-yellow-foreground-lowest-contrast":{foreground:G[`vira-yellow-50`]},"vira-yellow-behind-bg-highest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-yellow-1000`]},"vira-yellow-behind-bg-small-body":{foreground:{refDefaultBackground:!0},background:G[`vira-yellow-800`]},"vira-yellow-behind-bg-body":{foreground:{refDefaultBackground:!0},background:G[`vira-yellow-700`]},"vira-yellow-behind-bg-non-body":{foreground:{refDefaultBackground:!0},background:G[`vira-yellow-600`]},"vira-yellow-behind-bg-header":{foreground:{refDefaultBackground:!0},background:G[`vira-yellow-500`]},"vira-yellow-behind-bg-placeholder":{foreground:{refDefaultBackground:!0},background:G[`vira-yellow-400`]},"vira-yellow-behind-bg-decoration":{foreground:{refDefaultBackground:!0},background:G[`vira-yellow-350`]},"vira-yellow-behind-bg-invisible":{foreground:{refDefaultBackground:!0},background:G[`vira-yellow-100`]},"vira-yellow-behind-bg-lowest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-yellow-50`]},"vira-yellow-behind-fg-highest-contrast":{background:G[`vira-yellow-50`]},"vira-yellow-behind-fg-small-body":{background:G[`vira-yellow-200`]},"vira-yellow-behind-fg-body":{background:G[`vira-yellow-350`]},"vira-yellow-behind-fg-non-body":{background:G[`vira-yellow-400`]},"vira-yellow-behind-fg-header":{background:G[`vira-yellow-550`]},"vira-yellow-behind-fg-placeholder":{background:G[`vira-yellow-600`]},"vira-yellow-behind-fg-decoration":{background:G[`vira-yellow-700`]},"vira-yellow-behind-fg-invisible":{background:G[`vira-yellow-800`]},"vira-yellow-behind-fg-lowest-contrast":{background:G[`vira-yellow-1000`]},"vira-yellow-on-self-highest-contrast":{foreground:G[`vira-yellow-1000`],background:G[`vira-yellow-50`]},"vira-yellow-on-self-small-body":{foreground:G[`vira-yellow-900`],background:G[`vira-yellow-100`]},"vira-yellow-on-self-body":{foreground:G[`vira-yellow-800`],background:G[`vira-yellow-200`]},"vira-yellow-on-self-non-body":{foreground:G[`vira-yellow-800`],background:G[`vira-yellow-350`]},"vira-yellow-on-self-header":{foreground:G[`vira-yellow-800`],background:G[`vira-yellow-500`]},"vira-yellow-on-self-placeholder":{foreground:G[`vira-yellow-800`],background:G[`vira-yellow-550`]},"vira-yellow-on-self-decoration":{foreground:G[`vira-yellow-800`],background:G[`vira-yellow-600`]},"vira-yellow-on-self-invisible":{foreground:G[`vira-yellow-800`],background:G[`vira-yellow-700`]},"vira-yellow-on-self-lowest-contrast":{foreground:G[`vira-yellow-800`],background:G[`vira-yellow-750`]},"vira-green-foreground-highest-contrast":{foreground:G[`vira-green-1000`]},"vira-green-foreground-small-body":{foreground:G[`vira-green-800`]},"vira-green-foreground-body":{foreground:G[`vira-green-750`]},"vira-green-foreground-non-body":{foreground:G[`vira-green-600`]},"vira-green-foreground-header":{foreground:G[`vira-green-500`]},"vira-green-foreground-placeholder":{foreground:G[`vira-green-450`]},"vira-green-foreground-decoration":{foreground:G[`vira-green-400`]},"vira-green-foreground-invisible":{foreground:G[`vira-green-200`]},"vira-green-foreground-lowest-contrast":{foreground:G[`vira-green-50`]},"vira-green-behind-bg-highest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-green-1000`]},"vira-green-behind-bg-small-body":{foreground:{refDefaultBackground:!0},background:G[`vira-green-800`]},"vira-green-behind-bg-body":{foreground:{refDefaultBackground:!0},background:G[`vira-green-700`]},"vira-green-behind-bg-non-body":{foreground:{refDefaultBackground:!0},background:G[`vira-green-500`]},"vira-green-behind-bg-header":{foreground:{refDefaultBackground:!0},background:G[`vira-green-450`]},"vira-green-behind-bg-placeholder":{foreground:{refDefaultBackground:!0},background:G[`vira-green-400`]},"vira-green-behind-bg-decoration":{foreground:{refDefaultBackground:!0},background:G[`vira-green-300`]},"vira-green-behind-bg-invisible":{foreground:{refDefaultBackground:!0},background:G[`vira-green-200`]},"vira-green-behind-bg-lowest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-green-50`]},"vira-green-behind-fg-highest-contrast":{background:G[`vira-green-50`]},"vira-green-behind-fg-small-body":{background:G[`vira-green-200`]},"vira-green-behind-fg-body":{background:G[`vira-green-400`]},"vira-green-behind-fg-non-body":{background:G[`vira-green-450`]},"vira-green-behind-fg-header":{background:G[`vira-green-500`]},"vira-green-behind-fg-placeholder":{background:G[`vira-green-600`]},"vira-green-behind-fg-decoration":{background:G[`vira-green-700`]},"vira-green-behind-fg-invisible":{background:G[`vira-green-900`]},"vira-green-behind-fg-lowest-contrast":{background:G[`vira-green-1000`]},"vira-green-on-self-highest-contrast":{foreground:G[`vira-green-1000`],background:G[`vira-green-50`]},"vira-green-on-self-small-body":{foreground:G[`vira-green-850`],background:G[`vira-green-100`]},"vira-green-on-self-body":{foreground:G[`vira-green-800`],background:G[`vira-green-200`]},"vira-green-on-self-non-body":{foreground:G[`vira-green-850`],background:G[`vira-green-400`]},"vira-green-on-self-header":{foreground:G[`vira-green-850`],background:G[`vira-green-450`]},"vira-green-on-self-placeholder":{foreground:G[`vira-green-850`],background:G[`vira-green-500`]},"vira-green-on-self-decoration":{foreground:G[`vira-green-850`],background:G[`vira-green-700`]},"vira-green-on-self-invisible":{foreground:G[`vira-green-850`],background:G[`vira-green-750`]},"vira-green-on-self-lowest-contrast":{foreground:G[`vira-green-850`],background:G[`vira-green-800`]},"vira-teal-foreground-highest-contrast":{foreground:G[`vira-teal-1000`]},"vira-teal-foreground-small-body":{foreground:G[`vira-teal-900`]},"vira-teal-foreground-body":{foreground:G[`vira-teal-800`]},"vira-teal-foreground-non-body":{foreground:G[`vira-teal-600`]},"vira-teal-foreground-header":{foreground:G[`vira-teal-500`]},"vira-teal-foreground-placeholder":{foreground:G[`vira-teal-400`]},"vira-teal-foreground-decoration":{foreground:G[`vira-teal-300`]},"vira-teal-foreground-invisible":{foreground:G[`vira-teal-200`]},"vira-teal-foreground-lowest-contrast":{foreground:G[`vira-teal-50`]},"vira-teal-behind-bg-highest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-teal-1000`]},"vira-teal-behind-bg-small-body":{foreground:{refDefaultBackground:!0},background:G[`vira-teal-800`]},"vira-teal-behind-bg-body":{foreground:{refDefaultBackground:!0},background:G[`vira-teal-700`]},"vira-teal-behind-bg-non-body":{foreground:{refDefaultBackground:!0},background:G[`vira-teal-600`]},"vira-teal-behind-bg-header":{foreground:{refDefaultBackground:!0},background:G[`vira-teal-450`]},"vira-teal-behind-bg-placeholder":{foreground:{refDefaultBackground:!0},background:G[`vira-teal-400`]},"vira-teal-behind-bg-decoration":{foreground:{refDefaultBackground:!0},background:G[`vira-teal-300`]},"vira-teal-behind-bg-invisible":{foreground:{refDefaultBackground:!0},background:G[`vira-teal-200`]},"vira-teal-behind-bg-lowest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-teal-50`]},"vira-teal-behind-fg-highest-contrast":{background:G[`vira-teal-50`]},"vira-teal-behind-fg-small-body":{background:G[`vira-teal-200`]},"vira-teal-behind-fg-body":{background:G[`vira-teal-300`]},"vira-teal-behind-fg-non-body":{background:G[`vira-teal-400`]},"vira-teal-behind-fg-header":{background:G[`vira-teal-500`]},"vira-teal-behind-fg-placeholder":{background:G[`vira-teal-600`]},"vira-teal-behind-fg-decoration":{background:G[`vira-teal-750`]},"vira-teal-behind-fg-invisible":{background:G[`vira-teal-900`]},"vira-teal-behind-fg-lowest-contrast":{background:G[`vira-teal-1000`]},"vira-teal-on-self-highest-contrast":{foreground:G[`vira-teal-1000`],background:G[`vira-teal-50`]},"vira-teal-on-self-small-body":{foreground:G[`vira-teal-850`],background:G[`vira-teal-50`]},"vira-teal-on-self-body":{foreground:G[`vira-teal-850`],background:G[`vira-teal-200`]},"vira-teal-on-self-non-body":{foreground:G[`vira-teal-850`],background:G[`vira-teal-300`]},"vira-teal-on-self-header":{foreground:G[`vira-teal-850`],background:G[`vira-teal-400`]},"vira-teal-on-self-placeholder":{foreground:G[`vira-teal-850`],background:G[`vira-teal-500`]},"vira-teal-on-self-decoration":{foreground:G[`vira-teal-850`],background:G[`vira-teal-700`]},"vira-teal-on-self-invisible":{foreground:G[`vira-teal-850`],background:G[`vira-teal-750`]},"vira-teal-on-self-lowest-contrast":{foreground:G[`vira-teal-850`],background:G[`vira-teal-800`]},"vira-blue-foreground-highest-contrast":{foreground:G[`vira-blue-1000`]},"vira-blue-foreground-small-body":{foreground:G[`vira-blue-900`]},"vira-blue-foreground-body":{foreground:G[`vira-blue-800`]},"vira-blue-foreground-non-body":{foreground:G[`vira-blue-500`]},"vira-blue-foreground-header":{foreground:G[`vira-blue-450`]},"vira-blue-foreground-placeholder":{foreground:G[`vira-blue-400`]},"vira-blue-foreground-decoration":{foreground:G[`vira-blue-300`]},"vira-blue-foreground-invisible":{foreground:G[`vira-blue-200`]},"vira-blue-foreground-lowest-contrast":{foreground:G[`vira-blue-50`]},"vira-blue-behind-bg-highest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-blue-1000`]},"vira-blue-behind-bg-small-body":{foreground:{refDefaultBackground:!0},background:G[`vira-blue-800`]},"vira-blue-behind-bg-body":{foreground:{refDefaultBackground:!0},background:G[`vira-blue-600`]},"vira-blue-behind-bg-non-body":{foreground:{refDefaultBackground:!0},background:G[`vira-blue-500`]},"vira-blue-behind-bg-header":{foreground:{refDefaultBackground:!0},background:G[`vira-blue-450`]},"vira-blue-behind-bg-placeholder":{foreground:{refDefaultBackground:!0},background:G[`vira-blue-400`]},"vira-blue-behind-bg-decoration":{foreground:{refDefaultBackground:!0},background:G[`vira-blue-300`]},"vira-blue-behind-bg-invisible":{foreground:{refDefaultBackground:!0},background:G[`vira-blue-200`]},"vira-blue-behind-bg-lowest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-blue-50`]},"vira-blue-behind-fg-highest-contrast":{background:G[`vira-blue-50`]},"vira-blue-behind-fg-small-body":{background:G[`vira-blue-200`]},"vira-blue-behind-fg-body":{background:G[`vira-blue-300`]},"vira-blue-behind-fg-non-body":{background:G[`vira-blue-400`]},"vira-blue-behind-fg-header":{background:G[`vira-blue-450`]},"vira-blue-behind-fg-placeholder":{background:G[`vira-blue-500`]},"vira-blue-behind-fg-decoration":{background:G[`vira-blue-700`]},"vira-blue-behind-fg-invisible":{background:G[`vira-blue-900`]},"vira-blue-behind-fg-lowest-contrast":{background:G[`vira-blue-1000`]},"vira-blue-on-self-highest-contrast":{foreground:G[`vira-blue-1000`],background:G[`vira-blue-50`]},"vira-blue-on-self-small-body":{foreground:G[`vira-blue-850`],background:G[`vira-blue-50`]},"vira-blue-on-self-body":{foreground:G[`vira-blue-850`],background:G[`vira-blue-200`]},"vira-blue-on-self-non-body":{foreground:G[`vira-blue-700`],background:G[`vira-blue-200`]},"vira-blue-on-self-header":{foreground:G[`vira-blue-700`],background:G[`vira-blue-300`]},"vira-blue-on-self-placeholder":{foreground:G[`vira-blue-850`],background:G[`vira-blue-450`]},"vira-blue-on-self-decoration":{foreground:G[`vira-blue-850`],background:G[`vira-blue-600`]},"vira-blue-on-self-invisible":{foreground:G[`vira-blue-850`],background:G[`vira-blue-700`]},"vira-blue-on-self-lowest-contrast":{foreground:G[`vira-blue-850`],background:G[`vira-blue-800`]},"vira-brand-foreground-highest-contrast":{foreground:G[`vira-brand-1000`]},"vira-brand-foreground-small-body":{foreground:G[`vira-brand-900`]},"vira-brand-foreground-body":{foreground:G[`vira-brand-800`]},"vira-brand-foreground-non-body":{foreground:G[`vira-brand-500`]},"vira-brand-foreground-header":{foreground:G[`vira-brand-450`]},"vira-brand-foreground-placeholder":{foreground:G[`vira-brand-400`]},"vira-brand-foreground-decoration":{foreground:G[`vira-brand-300`]},"vira-brand-foreground-invisible":{foreground:G[`vira-brand-200`]},"vira-brand-foreground-lowest-contrast":{foreground:G[`vira-brand-50`]},"vira-brand-behind-bg-highest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-brand-1000`]},"vira-brand-behind-bg-small-body":{foreground:{refDefaultBackground:!0},background:G[`vira-brand-800`]},"vira-brand-behind-bg-body":{foreground:{refDefaultBackground:!0},background:G[`vira-brand-600`]},"vira-brand-behind-bg-non-body":{foreground:{refDefaultBackground:!0},background:G[`vira-brand-500`]},"vira-brand-behind-bg-header":{foreground:{refDefaultBackground:!0},background:G[`vira-brand-450`]},"vira-brand-behind-bg-placeholder":{foreground:{refDefaultBackground:!0},background:G[`vira-brand-400`]},"vira-brand-behind-bg-decoration":{foreground:{refDefaultBackground:!0},background:G[`vira-brand-300`]},"vira-brand-behind-bg-invisible":{foreground:{refDefaultBackground:!0},background:G[`vira-brand-200`]},"vira-brand-behind-bg-lowest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-brand-50`]},"vira-brand-behind-fg-highest-contrast":{background:G[`vira-brand-50`]},"vira-brand-behind-fg-small-body":{background:G[`vira-brand-200`]},"vira-brand-behind-fg-body":{background:G[`vira-brand-300`]},"vira-brand-behind-fg-non-body":{background:G[`vira-brand-400`]},"vira-brand-behind-fg-header":{background:G[`vira-brand-450`]},"vira-brand-behind-fg-placeholder":{background:G[`vira-brand-500`]},"vira-brand-behind-fg-decoration":{background:G[`vira-brand-700`]},"vira-brand-behind-fg-invisible":{background:G[`vira-brand-900`]},"vira-brand-behind-fg-lowest-contrast":{background:G[`vira-brand-1000`]},"vira-brand-on-self-highest-contrast":{foreground:G[`vira-brand-1000`],background:G[`vira-brand-50`]},"vira-brand-on-self-small-body":{foreground:G[`vira-brand-850`],background:G[`vira-brand-50`]},"vira-brand-on-self-body":{foreground:G[`vira-brand-850`],background:G[`vira-brand-200`]},"vira-brand-on-self-non-body":{foreground:G[`vira-brand-700`],background:G[`vira-brand-200`]},"vira-brand-on-self-header":{foreground:G[`vira-brand-700`],background:G[`vira-brand-300`]},"vira-brand-on-self-placeholder":{foreground:G[`vira-brand-850`],background:G[`vira-brand-450`]},"vira-brand-on-self-decoration":{foreground:G[`vira-brand-850`],background:G[`vira-brand-600`]},"vira-brand-on-self-invisible":{foreground:G[`vira-brand-850`],background:G[`vira-brand-700`]},"vira-brand-on-self-lowest-contrast":{foreground:G[`vira-brand-850`],background:G[`vira-brand-800`]},"vira-purple-foreground-highest-contrast":{foreground:G[`vira-purple-1000`]},"vira-purple-foreground-small-body":{foreground:G[`vira-purple-800`]},"vira-purple-foreground-body":{foreground:G[`vira-purple-600`]},"vira-purple-foreground-non-body":{foreground:G[`vira-purple-400`]},"vira-purple-foreground-header":{foreground:G[`vira-purple-350`]},"vira-purple-foreground-placeholder":{foreground:G[`vira-purple-300`]},"vira-purple-foreground-decoration":{foreground:G[`vira-purple-200`]},"vira-purple-foreground-invisible":{foreground:G[`vira-purple-100`]},"vira-purple-foreground-lowest-contrast":{foreground:G[`vira-purple-50`]},"vira-purple-behind-bg-highest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-purple-1000`]},"vira-purple-behind-bg-small-body":{foreground:{refDefaultBackground:!0},background:G[`vira-purple-800`]},"vira-purple-behind-bg-body":{foreground:{refDefaultBackground:!0},background:G[`vira-purple-500`]},"vira-purple-behind-bg-non-body":{foreground:{refDefaultBackground:!0},background:G[`vira-purple-400`]},"vira-purple-behind-bg-header":{foreground:{refDefaultBackground:!0},background:G[`vira-purple-300`]},"vira-purple-behind-bg-placeholder":{foreground:{refDefaultBackground:!0},background:G[`vira-purple-250`]},"vira-purple-behind-bg-decoration":{foreground:{refDefaultBackground:!0},background:G[`vira-purple-200`]},"vira-purple-behind-bg-invisible":{foreground:{refDefaultBackground:!0},background:G[`vira-purple-100`]},"vira-purple-behind-bg-lowest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-purple-50`]},"vira-purple-behind-fg-highest-contrast":{background:G[`vira-purple-50`]},"vira-purple-behind-fg-small-body":{background:G[`vira-purple-100`]},"vira-purple-behind-fg-body":{background:G[`vira-purple-200`]},"vira-purple-behind-fg-non-body":{background:G[`vira-purple-300`]},"vira-purple-behind-fg-header":{background:G[`vira-purple-350`]},"vira-purple-behind-fg-placeholder":{background:G[`vira-purple-400`]},"vira-purple-behind-fg-decoration":{background:G[`vira-purple-600`]},"vira-purple-behind-fg-invisible":{background:G[`vira-purple-800`]},"vira-purple-behind-fg-lowest-contrast":{background:G[`vira-purple-1000`]},"vira-purple-on-self-highest-contrast":{foreground:G[`vira-purple-1000`],background:G[`vira-purple-50`]},"vira-purple-on-self-small-body":{foreground:G[`vira-purple-850`],background:G[`vira-purple-50`]},"vira-purple-on-self-body":{foreground:G[`vira-purple-800`],background:G[`vira-purple-100`]},"vira-purple-on-self-non-body":{foreground:G[`vira-purple-800`],background:G[`vira-purple-200`]},"vira-purple-on-self-header":{foreground:G[`vira-purple-850`],background:G[`vira-purple-300`]},"vira-purple-on-self-placeholder":{foreground:G[`vira-purple-850`],background:G[`vira-purple-400`]},"vira-purple-on-self-decoration":{foreground:G[`vira-purple-850`],background:G[`vira-purple-500`]},"vira-purple-on-self-invisible":{foreground:G[`vira-purple-850`],background:G[`vira-purple-700`]},"vira-purple-on-self-lowest-contrast":{foreground:G[`vira-purple-850`],background:G[`vira-purple-800`]},"vira-pink-foreground-highest-contrast":{foreground:G[`vira-pink-1000`]},"vira-pink-foreground-small-body":{foreground:G[`vira-pink-900`]},"vira-pink-foreground-body":{foreground:G[`vira-pink-700`]},"vira-pink-foreground-non-body":{foreground:G[`vira-pink-600`]},"vira-pink-foreground-header":{foreground:G[`vira-pink-450`]},"vira-pink-foreground-placeholder":{foreground:G[`vira-pink-400`]},"vira-pink-foreground-decoration":{foreground:G[`vira-pink-300`]},"vira-pink-foreground-invisible":{foreground:G[`vira-pink-200`]},"vira-pink-foreground-lowest-contrast":{foreground:G[`vira-pink-50`]},"vira-pink-behind-bg-highest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-pink-1000`]},"vira-pink-behind-bg-small-body":{foreground:{refDefaultBackground:!0},background:G[`vira-pink-800`]},"vira-pink-behind-bg-body":{foreground:{refDefaultBackground:!0},background:G[`vira-pink-700`]},"vira-pink-behind-bg-non-body":{foreground:{refDefaultBackground:!0},background:G[`vira-pink-500`]},"vira-pink-behind-bg-header":{foreground:{refDefaultBackground:!0},background:G[`vira-pink-450`]},"vira-pink-behind-bg-placeholder":{foreground:{refDefaultBackground:!0},background:G[`vira-pink-400`]},"vira-pink-behind-bg-decoration":{foreground:{refDefaultBackground:!0},background:G[`vira-pink-300`]},"vira-pink-behind-bg-invisible":{foreground:{refDefaultBackground:!0},background:G[`vira-pink-100`]},"vira-pink-behind-bg-lowest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-pink-50`]},"vira-pink-behind-fg-highest-contrast":{background:G[`vira-pink-50`]},"vira-pink-behind-fg-small-body":{background:G[`vira-pink-100`]},"vira-pink-behind-fg-body":{background:G[`vira-pink-300`]},"vira-pink-behind-fg-non-body":{background:G[`vira-pink-400`]},"vira-pink-behind-fg-header":{background:G[`vira-pink-450`]},"vira-pink-behind-fg-placeholder":{background:G[`vira-pink-600`]},"vira-pink-behind-fg-decoration":{background:G[`vira-pink-800`]},"vira-pink-behind-fg-invisible":{background:G[`vira-pink-900`]},"vira-pink-behind-fg-lowest-contrast":{background:G[`vira-pink-1000`]},"vira-pink-on-self-highest-contrast":{foreground:G[`vira-pink-1000`],background:G[`vira-pink-50`]},"vira-pink-on-self-small-body":{foreground:G[`vira-pink-900`],background:G[`vira-pink-100`]},"vira-pink-on-self-body":{foreground:G[`vira-pink-900`],background:G[`vira-pink-200`]},"vira-pink-on-self-non-body":{foreground:G[`vira-pink-900`],background:G[`vira-pink-300`]},"vira-pink-on-self-header":{foreground:G[`vira-pink-900`],background:G[`vira-pink-400`]},"vira-pink-on-self-placeholder":{foreground:G[`vira-pink-900`],background:G[`vira-pink-500`]},"vira-pink-on-self-decoration":{foreground:G[`vira-pink-900`],background:G[`vira-pink-700`]},"vira-pink-on-self-invisible":{foreground:G[`vira-pink-900`],background:G[`vira-pink-800`]},"vira-pink-on-self-lowest-contrast":{foreground:G[`vira-pink-900`],background:G[`vira-pink-850`]},"vira-grey-foreground-highest-contrast":{foreground:G[`vira-grey-1000`]},"vira-grey-foreground-small-body":{foreground:G[`vira-grey-750`]},"vira-grey-foreground-body":{foreground:G[`vira-grey-550`]},"vira-grey-foreground-non-body":{foreground:G[`vira-grey-500`]},"vira-grey-foreground-header":{foreground:G[`vira-grey-450`]},"vira-grey-foreground-placeholder":{foreground:G[`vira-grey-400`]},"vira-grey-foreground-decoration":{foreground:G[`vira-grey-300`]},"vira-grey-foreground-invisible":{foreground:G[`vira-grey-100`]},"vira-grey-foreground-lowest-contrast":{foreground:G[`vira-grey-50`]},"vira-grey-behind-bg-highest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-grey-1000`]},"vira-grey-behind-bg-small-body":{foreground:{refDefaultBackground:!0},background:G[`vira-grey-600`]},"vira-grey-behind-bg-body":{foreground:{refDefaultBackground:!0},background:G[`vira-grey-550`]},"vira-grey-behind-bg-non-body":{foreground:{refDefaultBackground:!0},background:G[`vira-grey-450`]},"vira-grey-behind-bg-header":{foreground:{refDefaultBackground:!0},background:G[`vira-grey-400`]},"vira-grey-behind-bg-placeholder":{foreground:{refDefaultBackground:!0},background:G[`vira-grey-350`]},"vira-grey-behind-bg-decoration":{foreground:{refDefaultBackground:!0},background:G[`vira-grey-300`]},"vira-grey-behind-bg-invisible":{foreground:{refDefaultBackground:!0},background:G[`vira-grey-100`]},"vira-grey-behind-bg-lowest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-grey-50`]},"vira-grey-behind-fg-highest-contrast":{background:G[`vira-grey-50`]},"vira-grey-behind-fg-small-body":{background:G[`vira-grey-100`]},"vira-grey-behind-fg-body":{background:G[`vira-grey-300`]},"vira-grey-behind-fg-non-body":{background:G[`vira-grey-400`]},"vira-grey-behind-fg-header":{background:G[`vira-grey-450`]},"vira-grey-behind-fg-placeholder":{background:G[`vira-grey-500`]},"vira-grey-behind-fg-decoration":{background:G[`vira-grey-550`]},"vira-grey-behind-fg-invisible":{background:G[`vira-grey-600`]},"vira-grey-behind-fg-lowest-contrast":{background:G[`vira-grey-1000`]},"vira-grey-on-self-highest-contrast":{foreground:G[`vira-grey-1000`],background:G[`vira-grey-50`]},"vira-grey-on-self-small-body":{foreground:G[`vira-grey-650`],background:G[`vira-grey-50`]},"vira-grey-on-self-body":{foreground:G[`vira-grey-600`],background:G[`vira-grey-200`]},"vira-grey-on-self-non-body":{foreground:G[`vira-grey-750`],background:G[`vira-grey-350`]},"vira-grey-on-self-header":{foreground:G[`vira-grey-650`],background:G[`vira-grey-400`]},"vira-grey-on-self-placeholder":{foreground:G[`vira-grey-650`],background:G[`vira-grey-450`]},"vira-grey-on-self-decoration":{foreground:G[`vira-grey-650`],background:G[`vira-grey-500`]},"vira-grey-on-self-invisible":{foreground:G[`vira-grey-650`],background:G[`vira-grey-550`]},"vira-grey-on-self-lowest-contrast":{foreground:G[`vira-grey-650`],background:G[`vira-grey-600`]},"vira-tan-foreground-highest-contrast":{foreground:G[`vira-tan-1000`]},"vira-tan-foreground-small-body":{foreground:G[`vira-tan-900`]},"vira-tan-foreground-body":{foreground:G[`vira-tan-700`]},"vira-tan-foreground-non-body":{foreground:G[`vira-tan-500`]},"vira-tan-foreground-header":{foreground:G[`vira-tan-450`]},"vira-tan-foreground-placeholder":{foreground:G[`vira-tan-400`]},"vira-tan-foreground-decoration":{foreground:G[`vira-tan-300`]},"vira-tan-foreground-invisible":{foreground:G[`vira-tan-200`]},"vira-tan-foreground-lowest-contrast":{foreground:G[`vira-tan-50`]},"vira-tan-behind-bg-highest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-tan-1000`]},"vira-tan-behind-bg-small-body":{foreground:{refDefaultBackground:!0},background:G[`vira-tan-800`]},"vira-tan-behind-bg-body":{foreground:{refDefaultBackground:!0},background:G[`vira-tan-700`]},"vira-tan-behind-bg-non-body":{foreground:{refDefaultBackground:!0},background:G[`vira-tan-500`]},"vira-tan-behind-bg-header":{foreground:{refDefaultBackground:!0},background:G[`vira-tan-450`]},"vira-tan-behind-bg-placeholder":{foreground:{refDefaultBackground:!0},background:G[`vira-tan-400`]},"vira-tan-behind-bg-decoration":{foreground:{refDefaultBackground:!0},background:G[`vira-tan-300`]},"vira-tan-behind-bg-invisible":{foreground:{refDefaultBackground:!0},background:G[`vira-tan-100`]},"vira-tan-behind-bg-lowest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-tan-50`]},"vira-tan-behind-fg-highest-contrast":{background:G[`vira-tan-50`]},"vira-tan-behind-fg-small-body":{background:G[`vira-tan-200`]},"vira-tan-behind-fg-body":{background:G[`vira-tan-300`]},"vira-tan-behind-fg-non-body":{background:G[`vira-tan-400`]},"vira-tan-behind-fg-header":{background:G[`vira-tan-450`]},"vira-tan-behind-fg-placeholder":{background:G[`vira-tan-600`]},"vira-tan-behind-fg-decoration":{background:G[`vira-tan-700`]},"vira-tan-behind-fg-invisible":{background:G[`vira-tan-800`]},"vira-tan-behind-fg-lowest-contrast":{background:G[`vira-tan-1000`]},"vira-tan-on-self-highest-contrast":{foreground:G[`vira-tan-1000`],background:G[`vira-tan-50`]},"vira-tan-on-self-small-body":{foreground:G[`vira-tan-850`],background:G[`vira-tan-50`]},"vira-tan-on-self-body":{foreground:G[`vira-tan-850`],background:G[`vira-tan-200`]},"vira-tan-on-self-non-body":{foreground:G[`vira-tan-850`],background:G[`vira-tan-300`]},"vira-tan-on-self-header":{foreground:G[`vira-tan-850`],background:G[`vira-tan-400`]},"vira-tan-on-self-placeholder":{foreground:G[`vira-tan-850`],background:G[`vira-tan-500`]},"vira-tan-on-self-decoration":{foreground:G[`vira-tan-850`],background:G[`vira-tan-600`]},"vira-tan-on-self-invisible":{foreground:G[`vira-tan-850`],background:G[`vira-tan-700`]},"vira-tan-on-self-lowest-contrast":{foreground:G[`vira-tan-850`],background:G[`vira-tan-800`]},"vira-disabled":{foreground:G[`vira-grey-400`],background:G[`vira-grey-300`]}}),hQ=function(e,t,{defaultOverride:n,colorOverrides:r}){let i={};n&&tt(n).forEach(t=>{mQ({originalTheme:e,layerKey:t,override:n,themeColor:e.colors[dQ],overrideValues:i})});let a={};r&&_g(r).forEach(([t,n])=>{let r=e.colors[t];if(!r)throw Error(`Override color name '${t}' does not exist in the theme being overridden.`);mQ({originalTheme:e,layerKey:`foreground`,override:n,themeColor:r,overrideValues:a}),mQ({originalTheme:e,layerKey:`background`,override:n,themeColor:r,overrideValues:a})});let o=a1(e.init.colors,(e,t)=>{let n=r?.[e];return{...t,...n}}),s=fQ({...e.init.default,...n},o);return{name:t,overrides:{...i,...a},originalTheme:e,asTheme:s}}(K,`dark`,{defaultOverride:{foreground:`#EBEBEB`,background:`#1E1E1E`},colorOverrides:{"vira-red-foreground-highest-contrast":{foreground:G[`vira-red-50`]},"vira-red-foreground-small-body":{foreground:G[`vira-red-100`]},"vira-red-foreground-body":{foreground:G[`vira-red-200`]},"vira-red-foreground-non-body":{foreground:G[`vira-red-300`]},"vira-red-foreground-placeholder":{foreground:G[`vira-red-500`]},"vira-red-foreground-decoration":{foreground:G[`vira-red-600`]},"vira-red-foreground-invisible":{foreground:G[`vira-red-800`]},"vira-red-foreground-lowest-contrast":{foreground:G[`vira-red-1000`]},"vira-red-behind-bg-highest-contrast":{background:G[`vira-red-50`]},"vira-red-behind-bg-small-body":{background:G[`vira-red-100`]},"vira-red-behind-bg-body":{background:G[`vira-red-200`]},"vira-red-behind-bg-non-body":{background:G[`vira-red-300`]},"vira-red-behind-bg-placeholder":{background:G[`vira-red-500`]},"vira-red-behind-bg-decoration":{background:G[`vira-red-600`]},"vira-red-behind-bg-invisible":{background:G[`vira-red-800`]},"vira-red-behind-bg-lowest-contrast":{background:G[`vira-red-1000`]},"vira-red-behind-fg-highest-contrast":{background:G[`vira-red-1000`]},"vira-red-behind-fg-small-body":{background:G[`vira-red-1000`]},"vira-red-behind-fg-body":{background:G[`vira-red-850`]},"vira-red-behind-fg-non-body":{background:G[`vira-red-500`]},"vira-red-behind-fg-placeholder":{background:G[`vira-red-400`]},"vira-red-behind-fg-decoration":{background:G[`vira-red-300`]},"vira-red-behind-fg-invisible":{background:G[`vira-red-100`]},"vira-red-behind-fg-lowest-contrast":{background:G[`vira-red-50`]},"vira-red-on-self-highest-contrast":{foreground:G[`vira-red-50`],background:G[`vira-red-1000`]},"vira-red-on-self-small-body":{foreground:G[`vira-red-100`],background:G[`vira-red-900`]},"vira-red-on-self-body":{foreground:G[`vira-red-100`],background:G[`vira-red-800`]},"vira-red-on-self-non-body":{foreground:G[`vira-red-200`],background:G[`vira-red-600`]},"vira-red-on-self-header":{foreground:G[`vira-red-200`],background:G[`vira-red-500`]},"vira-red-on-self-placeholder":{foreground:G[`vira-red-200`]},"vira-red-on-self-decoration":{foreground:G[`vira-red-200`],background:G[`vira-red-350`]},"vira-red-on-self-invisible":{foreground:G[`vira-red-200`],background:G[`vira-red-300`]},"vira-red-on-self-lowest-contrast":{foreground:G[`vira-red-100`],background:G[`vira-red-150`]},"vira-yellow-foreground-highest-contrast":{foreground:G[`vira-yellow-50`]},"vira-yellow-foreground-small-body":{foreground:G[`vira-yellow-200`]},"vira-yellow-foreground-body":{foreground:G[`vira-yellow-350`]},"vira-yellow-foreground-non-body":{foreground:G[`vira-yellow-400`]},"vira-yellow-foreground-header":{foreground:G[`vira-yellow-500`]},"vira-yellow-foreground-placeholder":{foreground:G[`vira-yellow-600`]},"vira-yellow-foreground-decoration":{foreground:G[`vira-yellow-700`]},"vira-yellow-foreground-invisible":{foreground:G[`vira-yellow-800`]},"vira-yellow-foreground-lowest-contrast":{foreground:G[`vira-yellow-1000`]},"vira-yellow-behind-bg-highest-contrast":{background:G[`vira-yellow-50`]},"vira-yellow-behind-bg-small-body":{background:G[`vira-yellow-200`]},"vira-yellow-behind-bg-body":{background:G[`vira-yellow-350`]},"vira-yellow-behind-bg-non-body":{background:G[`vira-yellow-400`]},"vira-yellow-behind-bg-header":{background:G[`vira-yellow-550`]},"vira-yellow-behind-bg-placeholder":{background:G[`vira-yellow-600`]},"vira-yellow-behind-bg-decoration":{background:G[`vira-yellow-700`]},"vira-yellow-behind-bg-invisible":{background:G[`vira-yellow-800`]},"vira-yellow-behind-bg-lowest-contrast":{background:G[`vira-yellow-1000`]},"vira-yellow-behind-fg-highest-contrast":{background:G[`vira-yellow-1000`]},"vira-yellow-behind-fg-small-body":{background:G[`vira-yellow-1000`]},"vira-yellow-behind-fg-body":{background:G[`vira-yellow-750`]},"vira-yellow-behind-fg-non-body":{background:G[`vira-yellow-650`]},"vira-yellow-behind-fg-header":{background:G[`vira-yellow-550`]},"vira-yellow-behind-fg-placeholder":{background:G[`vira-yellow-450`]},"vira-yellow-behind-fg-decoration":{background:G[`vira-yellow-400`]},"vira-yellow-behind-fg-invisible":{background:G[`vira-yellow-100`]},"vira-yellow-behind-fg-lowest-contrast":{background:G[`vira-yellow-50`]},"vira-yellow-on-self-highest-contrast":{foreground:G[`vira-yellow-50`],background:G[`vira-yellow-1000`]},"vira-yellow-on-self-small-body":{foreground:G[`vira-yellow-100`],background:G[`vira-yellow-900`]},"vira-yellow-on-self-body":{foreground:G[`vira-yellow-300`],background:G[`vira-yellow-800`]},"vira-yellow-on-self-non-body":{foreground:G[`vira-yellow-300`],background:G[`vira-yellow-700`]},"vira-yellow-on-self-header":{foreground:G[`vira-yellow-300`],background:G[`vira-yellow-600`]},"vira-yellow-on-self-placeholder":{foreground:G[`vira-yellow-300`],background:G[`vira-yellow-500`]},"vira-yellow-on-self-decoration":{foreground:G[`vira-yellow-300`],background:G[`vira-yellow-400`]},"vira-yellow-on-self-invisible":{foreground:G[`vira-yellow-300`],background:G[`vira-yellow-350`]},"vira-yellow-on-self-lowest-contrast":{foreground:G[`vira-yellow-250`],background:G[`vira-yellow-300`]},"vira-green-foreground-highest-contrast":{foreground:G[`vira-green-50`]},"vira-green-foreground-small-body":{foreground:G[`vira-green-200`]},"vira-green-foreground-body":{foreground:G[`vira-green-350`]},"vira-green-foreground-non-body":{foreground:G[`vira-green-400`]},"vira-green-foreground-placeholder":{foreground:G[`vira-green-600`]},"vira-green-foreground-decoration":{foreground:G[`vira-green-700`]},"vira-green-foreground-invisible":{foreground:G[`vira-green-800`]},"vira-green-foreground-lowest-contrast":{foreground:G[`vira-green-1000`]},"vira-green-behind-bg-highest-contrast":{background:G[`vira-green-50`]},"vira-green-behind-bg-small-body":{background:G[`vira-green-200`]},"vira-green-behind-bg-body":{background:G[`vira-green-350`]},"vira-green-behind-bg-non-body":{background:G[`vira-green-450`]},"vira-green-behind-bg-header":{background:G[`vira-green-500`]},"vira-green-behind-bg-placeholder":{background:G[`vira-green-600`]},"vira-green-behind-bg-decoration":{background:G[`vira-green-700`]},"vira-green-behind-bg-invisible":{background:G[`vira-green-900`]},"vira-green-behind-bg-lowest-contrast":{background:G[`vira-green-1000`]},"vira-green-behind-fg-highest-contrast":{background:G[`vira-green-1000`]},"vira-green-behind-fg-small-body":{background:G[`vira-green-1000`]},"vira-green-behind-fg-body":{background:G[`vira-green-950`]},"vira-green-behind-fg-non-body":{background:G[`vira-green-750`]},"vira-green-behind-fg-header":{background:G[`vira-green-500`]},"vira-green-behind-fg-placeholder":{background:G[`vira-green-450`]},"vira-green-behind-fg-decoration":{background:G[`vira-green-400`]},"vira-green-behind-fg-invisible":{background:G[`vira-green-200`]},"vira-green-behind-fg-lowest-contrast":{background:G[`vira-green-50`]},"vira-green-on-self-highest-contrast":{foreground:G[`vira-green-50`],background:G[`vira-green-1000`]},"vira-green-on-self-small-body":{foreground:G[`vira-green-100`],background:G[`vira-green-900`]},"vira-green-on-self-body":{foreground:G[`vira-green-250`],background:G[`vira-green-800`]},"vira-green-on-self-non-body":{foreground:G[`vira-green-250`],background:G[`vira-green-700`]},"vira-green-on-self-header":{foreground:G[`vira-green-250`],background:G[`vira-green-500`]},"vira-green-on-self-placeholder":{foreground:G[`vira-green-250`],background:G[`vira-green-450`]},"vira-green-on-self-decoration":{foreground:G[`vira-green-250`],background:G[`vira-green-400`]},"vira-green-on-self-invisible":{foreground:G[`vira-green-250`],background:G[`vira-green-300`]},"vira-green-on-self-lowest-contrast":{foreground:G[`vira-green-200`],background:G[`vira-green-250`]},"vira-teal-foreground-highest-contrast":{foreground:G[`vira-teal-50`]},"vira-teal-foreground-small-body":{foreground:G[`vira-teal-200`]},"vira-teal-foreground-body":{foreground:G[`vira-teal-300`]},"vira-teal-foreground-non-body":{foreground:G[`vira-teal-400`]},"vira-teal-foreground-placeholder":{foreground:G[`vira-teal-600`]},"vira-teal-foreground-decoration":{foreground:G[`vira-teal-700`]},"vira-teal-foreground-invisible":{foreground:G[`vira-teal-900`]},"vira-teal-foreground-lowest-contrast":{foreground:G[`vira-teal-1000`]},"vira-teal-behind-bg-highest-contrast":{background:G[`vira-teal-50`]},"vira-teal-behind-bg-small-body":{background:G[`vira-teal-200`]},"vira-teal-behind-bg-body":{background:G[`vira-teal-300`]},"vira-teal-behind-bg-non-body":{background:G[`vira-teal-400`]},"vira-teal-behind-bg-header":{background:G[`vira-teal-500`]},"vira-teal-behind-bg-placeholder":{background:G[`vira-teal-600`]},"vira-teal-behind-bg-decoration":{background:G[`vira-teal-750`]},"vira-teal-behind-bg-invisible":{background:G[`vira-teal-900`]},"vira-teal-behind-bg-lowest-contrast":{background:G[`vira-teal-1000`]},"vira-teal-behind-fg-highest-contrast":{background:G[`vira-teal-1000`]},"vira-teal-behind-fg-small-body":{background:G[`vira-teal-1000`]},"vira-teal-behind-fg-body":{background:G[`vira-teal-950`]},"vira-teal-behind-fg-non-body":{background:G[`vira-teal-650`]},"vira-teal-behind-fg-header":{background:G[`vira-teal-500`]},"vira-teal-behind-fg-placeholder":{background:G[`vira-teal-450`]},"vira-teal-behind-fg-decoration":{background:G[`vira-teal-400`]},"vira-teal-behind-fg-invisible":{background:G[`vira-teal-200`]},"vira-teal-behind-fg-lowest-contrast":{background:G[`vira-teal-50`]},"vira-teal-on-self-highest-contrast":{foreground:G[`vira-teal-50`],background:G[`vira-teal-1000`]},"vira-teal-on-self-small-body":{foreground:G[`vira-teal-200`],background:G[`vira-teal-1000`]},"vira-teal-on-self-body":{foreground:G[`vira-teal-250`],background:G[`vira-teal-800`]},"vira-teal-on-self-non-body":{foreground:G[`vira-teal-250`],background:G[`vira-teal-700`]},"vira-teal-on-self-header":{foreground:G[`vira-teal-250`],background:G[`vira-teal-600`]},"vira-teal-on-self-placeholder":{foreground:G[`vira-teal-250`]},"vira-teal-on-self-decoration":{foreground:G[`vira-teal-250`],background:G[`vira-teal-400`]},"vira-teal-on-self-invisible":{foreground:G[`vira-teal-250`],background:G[`vira-teal-300`]},"vira-teal-on-self-lowest-contrast":{foreground:G[`vira-teal-200`],background:G[`vira-teal-250`]},"vira-blue-foreground-highest-contrast":{foreground:G[`vira-blue-50`]},"vira-blue-foreground-small-body":{foreground:G[`vira-blue-200`]},"vira-blue-foreground-body":{foreground:G[`vira-blue-300`]},"vira-blue-foreground-non-body":{foreground:G[`vira-blue-400`]},"vira-blue-foreground-placeholder":{foreground:G[`vira-blue-500`]},"vira-blue-foreground-decoration":{foreground:G[`vira-blue-700`]},"vira-blue-foreground-invisible":{foreground:G[`vira-blue-900`]},"vira-blue-foreground-lowest-contrast":{foreground:G[`vira-blue-1000`]},"vira-blue-behind-bg-highest-contrast":{background:G[`vira-blue-50`]},"vira-blue-behind-bg-small-body":{background:G[`vira-blue-200`]},"vira-blue-behind-bg-body":{background:G[`vira-blue-300`]},"vira-blue-behind-bg-non-body":{background:G[`vira-blue-400`]},"vira-blue-behind-bg-placeholder":{background:G[`vira-blue-500`]},"vira-blue-behind-bg-decoration":{background:G[`vira-blue-700`]},"vira-blue-behind-bg-invisible":{background:G[`vira-blue-900`]},"vira-blue-behind-bg-lowest-contrast":{background:G[`vira-blue-1000`]},"vira-blue-behind-fg-highest-contrast":{background:G[`vira-blue-1000`]},"vira-blue-behind-fg-small-body":{background:G[`vira-blue-1000`]},"vira-blue-behind-fg-body":{background:G[`vira-blue-900`]},"vira-blue-behind-fg-non-body":{background:G[`vira-blue-550`]},"vira-blue-behind-fg-placeholder":{background:G[`vira-blue-450`]},"vira-blue-behind-fg-decoration":{background:G[`vira-blue-350`]},"vira-blue-behind-fg-invisible":{background:G[`vira-blue-200`]},"vira-blue-behind-fg-lowest-contrast":{background:G[`vira-blue-50`]},"vira-blue-on-self-highest-contrast":{foreground:G[`vira-blue-50`],background:G[`vira-blue-1000`]},"vira-blue-on-self-small-body":{foreground:G[`vira-blue-200`],background:G[`vira-blue-1000`]},"vira-blue-on-self-body":{foreground:G[`vira-blue-250`],background:G[`vira-blue-900`]},"vira-blue-on-self-non-body":{foreground:G[`vira-blue-250`],background:G[`vira-blue-700`]},"vira-blue-on-self-header":{foreground:G[`vira-blue-250`],background:G[`vira-blue-500`]},"vira-blue-on-self-placeholder":{foreground:G[`vira-blue-100`],background:G[`vira-blue-400`]},"vira-blue-on-self-decoration":{foreground:G[`vira-blue-100`],background:G[`vira-blue-300`]},"vira-blue-on-self-invisible":{foreground:G[`vira-blue-250`],background:G[`vira-blue-300`]},"vira-blue-on-self-lowest-contrast":{foreground:G[`vira-blue-200`],background:G[`vira-blue-250`]},"vira-brand-foreground-highest-contrast":{foreground:G[`vira-brand-50`]},"vira-brand-foreground-small-body":{foreground:G[`vira-brand-200`]},"vira-brand-foreground-body":{foreground:G[`vira-brand-300`]},"vira-brand-foreground-non-body":{foreground:G[`vira-brand-400`]},"vira-brand-foreground-placeholder":{foreground:G[`vira-brand-500`]},"vira-brand-foreground-decoration":{foreground:G[`vira-brand-700`]},"vira-brand-foreground-invisible":{foreground:G[`vira-brand-900`]},"vira-brand-foreground-lowest-contrast":{foreground:G[`vira-brand-1000`]},"vira-brand-behind-bg-highest-contrast":{background:G[`vira-brand-50`]},"vira-brand-behind-bg-small-body":{background:G[`vira-brand-200`]},"vira-brand-behind-bg-body":{background:G[`vira-brand-300`]},"vira-brand-behind-bg-non-body":{background:G[`vira-brand-400`]},"vira-brand-behind-bg-placeholder":{background:G[`vira-brand-500`]},"vira-brand-behind-bg-decoration":{background:G[`vira-brand-700`]},"vira-brand-behind-bg-invisible":{background:G[`vira-brand-900`]},"vira-brand-behind-bg-lowest-contrast":{background:G[`vira-brand-1000`]},"vira-brand-behind-fg-highest-contrast":{background:G[`vira-brand-1000`]},"vira-brand-behind-fg-small-body":{background:G[`vira-brand-1000`]},"vira-brand-behind-fg-body":{background:G[`vira-brand-900`]},"vira-brand-behind-fg-non-body":{background:G[`vira-brand-550`]},"vira-brand-behind-fg-placeholder":{background:G[`vira-brand-450`]},"vira-brand-behind-fg-decoration":{background:G[`vira-brand-350`]},"vira-brand-behind-fg-invisible":{background:G[`vira-brand-200`]},"vira-brand-behind-fg-lowest-contrast":{background:G[`vira-brand-50`]},"vira-brand-on-self-highest-contrast":{foreground:G[`vira-brand-50`],background:G[`vira-brand-1000`]},"vira-brand-on-self-small-body":{foreground:G[`vira-brand-200`],background:G[`vira-brand-1000`]},"vira-brand-on-self-body":{foreground:G[`vira-brand-250`],background:G[`vira-brand-900`]},"vira-brand-on-self-non-body":{foreground:G[`vira-brand-250`],background:G[`vira-brand-700`]},"vira-brand-on-self-header":{foreground:G[`vira-brand-250`],background:G[`vira-brand-500`]},"vira-brand-on-self-placeholder":{foreground:G[`vira-brand-100`],background:G[`vira-brand-400`]},"vira-brand-on-self-decoration":{foreground:G[`vira-brand-100`],background:G[`vira-brand-300`]},"vira-brand-on-self-invisible":{foreground:G[`vira-brand-250`],background:G[`vira-brand-300`]},"vira-brand-on-self-lowest-contrast":{foreground:G[`vira-brand-200`],background:G[`vira-brand-250`]},"vira-purple-foreground-highest-contrast":{foreground:G[`vira-purple-50`]},"vira-purple-foreground-small-body":{foreground:G[`vira-purple-100`]},"vira-purple-foreground-body":{foreground:G[`vira-purple-200`]},"vira-purple-foreground-non-body":{foreground:G[`vira-purple-250`]},"vira-purple-foreground-placeholder":{foreground:G[`vira-purple-400`]},"vira-purple-foreground-decoration":{foreground:G[`vira-purple-600`]},"vira-purple-foreground-invisible":{foreground:G[`vira-purple-800`]},"vira-purple-foreground-lowest-contrast":{foreground:G[`vira-purple-1000`]},"vira-purple-behind-bg-highest-contrast":{background:G[`vira-purple-50`]},"vira-purple-behind-bg-small-body":{background:G[`vira-purple-100`]},"vira-purple-behind-bg-body":{background:G[`vira-purple-200`]},"vira-purple-behind-bg-non-body":{background:G[`vira-purple-300`]},"vira-purple-behind-bg-header":{background:G[`vira-purple-350`]},"vira-purple-behind-bg-placeholder":{background:G[`vira-purple-400`]},"vira-purple-behind-bg-decoration":{background:G[`vira-purple-600`]},"vira-purple-behind-bg-invisible":{background:G[`vira-purple-800`]},"vira-purple-behind-bg-lowest-contrast":{background:G[`vira-purple-1000`]},"vira-purple-behind-fg-highest-contrast":{background:G[`vira-purple-1000`]},"vira-purple-behind-fg-small-body":{background:G[`vira-purple-1000`]},"vira-purple-behind-fg-body":{background:G[`vira-purple-650`]},"vira-purple-behind-fg-non-body":{background:G[`vira-purple-600`]},"vira-purple-behind-fg-header":{background:G[`vira-purple-400`]},"vira-purple-behind-fg-placeholder":{background:G[`vira-purple-300`]},"vira-purple-behind-fg-decoration":{background:G[`vira-purple-250`]},"vira-purple-behind-fg-invisible":{background:G[`vira-purple-100`]},"vira-purple-behind-fg-lowest-contrast":{background:G[`vira-purple-50`]},"vira-purple-on-self-highest-contrast":{foreground:G[`vira-purple-50`],background:G[`vira-purple-1000`]},"vira-purple-on-self-small-body":{foreground:G[`vira-purple-100`],background:G[`vira-purple-900`]},"vira-purple-on-self-body":{foreground:G[`vira-purple-100`],background:G[`vira-purple-800`]},"vira-purple-on-self-non-body":{foreground:G[`vira-purple-100`],background:G[`vira-purple-500`]},"vira-purple-on-self-header":{foreground:G[`vira-purple-200`],background:G[`vira-purple-500`]},"vira-purple-on-self-placeholder":{foreground:G[`vira-purple-200`]},"vira-purple-on-self-decoration":{foreground:G[`vira-purple-200`],background:G[`vira-purple-300`]},"vira-purple-on-self-invisible":{foreground:G[`vira-purple-200`],background:G[`vira-purple-250`]},"vira-purple-on-self-lowest-contrast":{foreground:G[`vira-purple-100`],background:G[`vira-purple-150`]},"vira-pink-foreground-highest-contrast":{foreground:G[`vira-pink-50`]},"vira-pink-foreground-small-body":{foreground:G[`vira-pink-200`]},"vira-pink-foreground-body":{foreground:G[`vira-pink-300`]},"vira-pink-foreground-non-body":{foreground:G[`vira-pink-400`]},"vira-pink-foreground-placeholder":{foreground:G[`vira-pink-600`]},"vira-pink-foreground-decoration":{foreground:G[`vira-pink-700`]},"vira-pink-foreground-invisible":{foreground:G[`vira-pink-900`]},"vira-pink-foreground-lowest-contrast":{foreground:G[`vira-pink-1000`]},"vira-pink-behind-bg-highest-contrast":{background:G[`vira-pink-50`]},"vira-pink-behind-bg-small-body":{background:G[`vira-pink-100`]},"vira-pink-behind-bg-body":{background:G[`vira-pink-300`]},"vira-pink-behind-bg-non-body":{background:G[`vira-pink-400`]},"vira-pink-behind-bg-placeholder":{background:G[`vira-pink-600`]},"vira-pink-behind-bg-decoration":{background:G[`vira-pink-750`]},"vira-pink-behind-bg-invisible":{background:G[`vira-pink-900`]},"vira-pink-behind-bg-lowest-contrast":{background:G[`vira-pink-1000`]},"vira-pink-behind-fg-highest-contrast":{background:G[`vira-pink-1000`]},"vira-pink-behind-fg-small-body":{background:G[`vira-pink-1000`]},"vira-pink-behind-fg-body":{background:G[`vira-pink-800`]},"vira-pink-behind-fg-non-body":{background:G[`vira-pink-600`]},"vira-pink-behind-fg-placeholder":{background:G[`vira-pink-450`]},"vira-pink-behind-fg-decoration":{background:G[`vira-pink-300`]},"vira-pink-behind-fg-invisible":{background:G[`vira-pink-100`]},"vira-pink-behind-fg-lowest-contrast":{background:G[`vira-pink-50`]},"vira-pink-on-self-highest-contrast":{foreground:G[`vira-pink-50`],background:G[`vira-pink-1000`]},"vira-pink-on-self-small-body":{foreground:G[`vira-pink-200`],background:G[`vira-pink-1000`]},"vira-pink-on-self-body":{foreground:G[`vira-pink-250`],background:G[`vira-pink-900`]},"vira-pink-on-self-non-body":{foreground:G[`vira-pink-250`],background:G[`vira-pink-800`]},"vira-pink-on-self-header":{foreground:G[`vira-pink-250`],background:G[`vira-pink-500`]},"vira-pink-on-self-placeholder":{foreground:G[`vira-pink-250`],background:G[`vira-pink-450`]},"vira-pink-on-self-decoration":{foreground:G[`vira-pink-250`],background:G[`vira-pink-400`]},"vira-pink-on-self-invisible":{foreground:G[`vira-pink-250`],background:G[`vira-pink-300`]},"vira-pink-on-self-lowest-contrast":{foreground:G[`vira-pink-200`],background:G[`vira-pink-250`]},"vira-grey-foreground-highest-contrast":{foreground:G[`vira-grey-50`]},"vira-grey-foreground-small-body":{foreground:G[`vira-grey-100`]},"vira-grey-foreground-body":{foreground:G[`vira-grey-300`]},"vira-grey-foreground-non-body":{foreground:G[`vira-grey-350`]},"vira-grey-foreground-header":{foreground:G[`vira-grey-400`]},"vira-grey-foreground-placeholder":{foreground:G[`vira-grey-450`]},"vira-grey-foreground-decoration":{foreground:G[`vira-grey-550`]},"vira-grey-foreground-invisible":{foreground:G[`vira-grey-600`]},"vira-grey-foreground-lowest-contrast":{foreground:G[`vira-grey-1000`]},"vira-grey-behind-bg-highest-contrast":{background:G[`vira-grey-50`]},"vira-grey-behind-bg-small-body":{background:G[`vira-grey-100`]},"vira-grey-behind-bg-body":{background:G[`vira-grey-300`]},"vira-grey-behind-bg-non-body":{background:G[`vira-grey-350`]},"vira-grey-behind-bg-header":{background:G[`vira-grey-400`]},"vira-grey-behind-bg-placeholder":{background:G[`vira-grey-450`]},"vira-grey-behind-bg-decoration":{background:G[`vira-grey-550`]},"vira-grey-behind-bg-invisible":{background:G[`vira-grey-600`]},"vira-grey-behind-bg-lowest-contrast":{background:G[`vira-grey-1000`]},"vira-grey-behind-fg-highest-contrast":{background:G[`vira-grey-1000`]},"vira-grey-behind-fg-small-body":{background:G[`vira-grey-1000`]},"vira-grey-behind-fg-body":{background:G[`vira-grey-550`]},"vira-grey-behind-fg-non-body":{background:G[`vira-grey-500`]},"vira-grey-behind-fg-header":{background:G[`vira-grey-450`]},"vira-grey-behind-fg-placeholder":{background:G[`vira-grey-400`]},"vira-grey-behind-fg-decoration":{background:G[`vira-grey-350`]},"vira-grey-behind-fg-invisible":{background:G[`vira-grey-100`]},"vira-grey-behind-fg-lowest-contrast":{background:G[`vira-grey-50`]},"vira-grey-on-self-highest-contrast":{foreground:G[`vira-grey-50`],background:G[`vira-grey-1000`]},"vira-grey-on-self-small-body":{foreground:G[`vira-grey-100`],background:G[`vira-grey-750`]},"vira-grey-on-self-body":{foreground:G[`vira-grey-200`],background:G[`vira-grey-600`]},"vira-grey-on-self-non-body":{foreground:G[`vira-grey-200`],background:G[`vira-grey-500`]},"vira-grey-on-self-header":{foreground:G[`vira-grey-200`],background:G[`vira-grey-450`]},"vira-grey-on-self-placeholder":{foreground:G[`vira-grey-150`],background:G[`vira-grey-400`]},"vira-grey-on-self-decoration":{foreground:G[`vira-grey-200`],background:G[`vira-grey-400`]},"vira-grey-on-self-invisible":{foreground:G[`vira-grey-200`],background:G[`vira-grey-300`]},"vira-grey-on-self-lowest-contrast":{foreground:G[`vira-grey-200`],background:G[`vira-grey-250`]},"vira-tan-foreground-highest-contrast":{foreground:G[`vira-tan-50`]},"vira-tan-foreground-small-body":{foreground:G[`vira-tan-200`]},"vira-tan-foreground-body":{foreground:G[`vira-tan-300`]},"vira-tan-foreground-non-body":{foreground:G[`vira-tan-400`]},"vira-tan-foreground-placeholder":{foreground:G[`vira-tan-500`]},"vira-tan-foreground-decoration":{foreground:G[`vira-tan-700`]},"vira-tan-foreground-invisible":{foreground:G[`vira-tan-800`]},"vira-tan-foreground-lowest-contrast":{foreground:G[`vira-tan-1000`]},"vira-tan-behind-bg-highest-contrast":{background:G[`vira-tan-50`]},"vira-tan-behind-bg-small-body":{background:G[`vira-tan-200`]},"vira-tan-behind-bg-body":{background:G[`vira-tan-300`]},"vira-tan-behind-bg-non-body":{background:G[`vira-tan-400`]},"vira-tan-behind-bg-placeholder":{background:G[`vira-tan-600`]},"vira-tan-behind-bg-decoration":{background:G[`vira-tan-700`]},"vira-tan-behind-bg-invisible":{background:G[`vira-tan-800`]},"vira-tan-behind-bg-lowest-contrast":{background:G[`vira-tan-1000`]},"vira-tan-behind-fg-highest-contrast":{background:G[`vira-tan-1000`]},"vira-tan-behind-fg-small-body":{background:G[`vira-tan-1000`]},"vira-tan-behind-fg-body":{background:G[`vira-tan-750`]},"vira-tan-behind-fg-non-body":{background:G[`vira-tan-600`]},"vira-tan-behind-fg-placeholder":{background:G[`vira-tan-450`]},"vira-tan-behind-fg-decoration":{background:G[`vira-tan-350`]},"vira-tan-behind-fg-invisible":{background:G[`vira-tan-100`]},"vira-tan-behind-fg-lowest-contrast":{background:G[`vira-tan-50`]},"vira-tan-on-self-highest-contrast":{foreground:G[`vira-tan-50`],background:G[`vira-tan-1000`]},"vira-tan-on-self-small-body":{foreground:G[`vira-tan-200`],background:G[`vira-tan-1000`]},"vira-tan-on-self-body":{foreground:G[`vira-tan-250`],background:G[`vira-tan-800`]},"vira-tan-on-self-non-body":{foreground:G[`vira-tan-250`],background:G[`vira-tan-700`]},"vira-tan-on-self-header":{foreground:G[`vira-tan-250`],background:G[`vira-tan-500`]},"vira-tan-on-self-placeholder":{foreground:G[`vira-tan-250`],background:G[`vira-tan-450`]},"vira-tan-on-self-decoration":{foreground:G[`vira-tan-250`],background:G[`vira-tan-400`]},"vira-tan-on-self-invisible":{foreground:G[`vira-tan-250`],background:G[`vira-tan-300`]},"vira-tan-on-self-lowest-contrast":{foreground:G[`vira-tan-200`],background:G[`vira-tan-250`]},"vira-disabled":{foreground:G[`vira-grey-500`],background:G[`vira-grey-700`]},"vira-red-behind-fg-header":{background:G[`vira-red-450`]},"vira-blue-behind-fg-header":{background:G[`vira-blue-500`]},"vira-brand-behind-fg-header":{background:G[`vira-brand-500`]},"vira-pink-behind-fg-header":{background:G[`vira-pink-500`]},"vira-tan-behind-fg-header":{background:G[`vira-tan-500`]}}}),q=c2({"vira-form-border-color":K.colors[`vira-grey-foreground-decoration`].foreground.value,"vira-form-placeholder-color":K.colors[`vira-grey-foreground-placeholder`].foreground.value,"vira-form-background-color":K.colors[dQ].background.value,"vira-form-foreground-color":K.colors[dQ].foreground.value,"vira-form-modal-backdrop-color":`rgba(0, 0, 0, 0.35)`,"vira-form-secondary-body-foreground":K.colors[`vira-grey-foreground-header`].foreground.value,"vira-form-text-selection-color":K.colors[`vira-brand-behind-bg-decoration`].background.value,"vira-form-selection-hover-color":K.colors[`vira-brand-behind-bg-invisible`].background.value,"vira-form-selection-active-color":K.colors[`vira-brand-behind-bg-decoration`].background.value,"vira-form-error-color":K.colors[`vira-red-behind-bg-non-body`].background.value,"vira-form-error-hover-color":K.colors[`vira-red-behind-bg-header`].background.value,"vira-form-error-active-color":K.colors[`vira-red-behind-bg-body`].background.value,"vira-form-warning-color":K.colors[`vira-yellow-behind-bg-non-body`].background.value,"vira-form-warning-hover-color":K.colors[`vira-yellow-behind-bg-header`].background.value,"vira-form-warning-active-color":K.colors[`vira-yellow-behind-bg-body`].background.value,"vira-form-positive-color":K.colors[`vira-green-behind-bg-non-body`].background.value,"vira-form-positive-hover-color":K.colors[`vira-green-behind-bg-header`].background.value,"vira-form-positive-active-color":K.colors[`vira-green-behind-bg-body`].background.value,"vira-form-success-color":K.colors[`vira-green-behind-bg-non-body`].background.value,"vira-form-label-font-weight":aZ[`vira-font-weight-bold`].value,"vira-form-small-text-size":`12px`,"vira-form-medium-text-size":`14px`,"vira-form-large-text-size":`16px`,"vira-form-radius":`6px`,"vira-form-wrapper-radius":`12px`,"vira-form-focus-outline-color":K.colors[`vira-brand-foreground-header`].foreground.value,"vira-form-focus-outline-border-radius":V`calc(var(--vira-form-radius, ${N(`6px`)}) + 2px)`,"vira-form-plain-color":G[`vira-grey-100`].value,"vira-form-plain-hover-color":K.colors[`vira-grey-foreground-invisible`].foreground.value,"vira-form-plain-active-color":K.colors[`vira-grey-foreground-decoration`].foreground.value,"vira-form-accent-primary-color":K.colors[`vira-brand-behind-bg-non-body`].background.value,"vira-form-accent-primary-hover-color":K.colors[`vira-brand-behind-bg-header`].background.value,"vira-form-accent-primary-active-color":K.colors[`vira-brand-behind-bg-body`].background.value,"vira-form-danger-color":K.colors[`vira-red-behind-bg-non-body`].background.value,"vira-form-danger-hover-color":K.colors[`vira-red-behind-bg-header`].background.value,"vira-form-danger-active-color":K.colors[`vira-red-behind-bg-body`].background.value,"vira-form-filled-background-color":K.colors[`vira-grey-foreground-invisible`].foreground.value,"vira-form-filled-active-background-color":K.colors[`vira-grey-foreground-decoration`].foreground.value}),gQ=`retry-position`;function _Q({name:e,flipBlock:t}){return t?`--${e} flip-block`:`--${e}`}function vQ({selector:e,fallbacks:t}){let n=t.map(e=>_Q(e)),r=N(gQ);return V`
        /*
            Anchored through showPopover({source}).
        */
        ${N(e||`:host`)} {
            /*
                position-anchor is set explicitly because its initial value differs between browsers.
            */
            position-anchor: auto;
            /* Override the browser's default popover styles. */
            position: fixed;
            inset: auto;
            margin: 0;
            padding: 0;
            border: none;
            height: auto;
            overflow: visible;
            background: none;
            color: inherit;

            position-try-fallbacks: ${N(n.join(`, `)||`none`)};
        }

        /*
            Browsers keep using the last position-try-fallbacks entry that fit until it no longer
            fits, even when an earlier entry fits again, so without this the popover would not return
            to its default position after a resize or scroll. Changing the computed
            position-try-fallbacks value is what makes browsers start over from the first entry, so
            this repeats an entry, which does not change the result.
        */
        ${e?V`
                  ${N(e)}.${r}
              `:N(`:host(.${gQ})`)} {
            position-try-fallbacks: ${N([...n,...n.slice(-1)].join(`, `)||`none`)};
        }

        ${N(t.map(({name:e,styles:t})=>`@position-try --${e} {${t.cssText}}`).join(`
`))}
    `}var yQ=`vira-`,bQ=SX({assertInputs(e){if(!e.tagName.startsWith(`vira-`))throw Error(`Tag name should start with '${yQ}' but got '${e.tagName}'`)}});async function xQ(e=1){let t=new tf;function n(){requestAnimationFrame(()=>{--e?n():t.resolve()})}return n(),t.promise}function SQ(e,t){return{element:e,children:CQ({startingElement:e,maxDepth:t??0,currentDepth:0})}}function CQ({startingElement:e,maxDepth:t,currentDepth:n}){return[...e.children,...e.shadowRoot?.children??[]].map(e=>{let r=n+1;return{element:e,children:t&&r>=Math.abs(t)?[]:CQ({startingElement:e,maxDepth:t,currentDepth:r})}})}function wQ(e){return e.matches(`:focus`)}function TQ(e,t,n={}){let r=n.useOriginalTarget?e.target:e.currentTarget;if(!(r instanceof t)){let i=t.name,a=r?.constructor.name,o=n.useOriginalTarget?`Current target from event '${e.type}' was not of type '${i}'. Got '${a}'.`:`Target from event '${e.type}' was not of type '${i}'. Got '${a}'.`;throw Error(o)}return r}function EQ(e,t){if(!e.isConnected)return t(),()=>{};let n=new MutationObserver(async()=>{e.isConnected||(n.disconnect(),await t())});return n.observe(document.body,{childList:!0,subtree:!0}),()=>n.disconnect()}function e$(e){let t=0,n=document.activeElement||void 0;for(;n;){if(e({depth:t,element:n}))return t;(n=n.shadowRoot?.activeElement||void 0)&&++t}return t}function t$(e,t){return e>t}function n$(e,t){return e<t}function r$(e){e.scrollIntoView({behavior:`smooth`,inline:`nearest`,block:`nearest`}),e.focus()}var i$;{let e=i$||={};e.Up=`up`,e.Down=`down`,e.Left=`left`,e.Right=`right`}var a$;{let e=a$||={};e.Enter=`enter`,e.Exit=`exit`,e.Activate=`activate`,e.Focus=`focus`,e.Navigate=`navigate`,e.Pibling=`pibling`}function o$(e){let t={x:-1,y:-1},n;for(;t.y<e.length-1&&!n;){t.y++;let r=e[t.y];for(;r&&t.x<r.length-1&&!n;){t.x++;let e=r[t.x];if(e){if(e.navEntry.navParams.group){let t=o$(e.children);t&&(n=t.node)}else e.navEntry.navParams.disabled||(n=e)}}}if(n)return{node:n,coords:t}}function s$({navTree:e,currentlyFocused:t,direction:n,allowWrapping:r,shouldSkipHoles:i,blockPerpendicularNavigation:a,navigationPositionHistory:o}){if(!t){let t=o$(e.children);return t?(r$(t.node.element),{success:!0,wrapped:!1,defaulted:!0,newElement:t.node.element,coords:t.coords,direction:n,navAction:a$.Navigate}):{success:!1,reason:`no default element to focus`,direction:n,navAction:a$.Navigate}}let{nextNode:s,requiresWrapping:c,coords:l,cursorCoords:u,isVertical:d}=c$({treePosition:t.position,direction:n,shouldSkipHoles:i,blockPerpendicularNavigation:a,navigationPositionHistory:o}),f=r||!c;return s&&f?(r$(s.element),f$({navigationPositionHistory:o,coords:l,cursorCoords:u,isVertical:d,sourcePosition:t.position,targetNode:s}),{success:!0,defaulted:!1,newElement:s.element,wrapped:c,direction:n,navAction:a$.Navigate,coords:l}):s?f?{success:!1,reason:`no conditions matched`,direction:n,navAction:a$.Navigate}:{success:!1,reason:`wrapping blocked`,direction:n,navAction:a$.Navigate}:{success:!1,reason:`failed to find node to focus`,direction:n,navAction:a$.Navigate}}function c$({treePosition:e,direction:t,shouldSkipHoles:n,blockPerpendicularNavigation:r,navigationPositionHistory:i}){let a=e.ancestorChain[e.ancestorChain.length-1]?.node,o=e.node.root?void 0:e.node.navEntry,s=Math.max(a?.children.length??0,u$(a?.children??[]))+1,c=!1,l,u=1;for(;!c||!l;)if(l=l$({treePosition:e,direction:t,step:u,shouldSkipHoles:n,blockPerpendicularNavigation:r,navigationPositionHistory:i}),c=!!l.nextNode&&!l.nextNode.navEntry.navParams.disabled&&l.nextNode.navEntry!==o,++u>s)return{nextNode:void 0,requiresWrapping:l.requiresWrapping,coords:l.coords,cursorCoords:l.cursorCoords,isVertical:l.isVertical};return l}function l$({treePosition:e,direction:t,step:n,shouldSkipHoles:r,blockPerpendicularNavigation:i,navigationPositionHistory:a}){let o=e.ancestorChain[e.ancestorChain.length-1]?.node;og.isDefined(o,`missing parent`);let s=(t===i$.Down||t===i$.Up)&&(i||o.children.length>1),c=e.node.root?void 0:e.node.navEntry,l=t===i$.Down||t===i$.Right?n:-1*n,u=l<0?t$:n$,d=r1(e.nodeCoords.y+l,{min:0,max:o.children.length-1,takeOverflow:!0}),f=r1(e.nodeCoords.x+l,{min:0,max:u$(o.children)-1,takeOverflow:!0}),p=d$({history:a?.lastXByRow,key:e.nodeCoords.y,origin:d,sourceEntry:c})??function(e){let t=e.node;return t.root||t.navEntry.navParams.x==null?e.nodeCoords.x:t.navEntry.navParams.x+Math.floor(((t.navEntry.navParams.width||1)-1)/2)}(e),m=d$({history:a?.lastYByColumn,key:e.nodeCoords.x,origin:f,sourceEntry:c})??e.nodeCoords.y,h=s?d:m,g=s?p:f,_=p$(s?{nodes:ng.isDefined(o.children[h]),shouldSkipHoles:r,index:g}:{nodes:o.children.map(e=>e[g]),shouldSkipHoles:r,index:h}),ee=s?_?.index??g:g,te=s?h:_?.index??h,ne=s?u(h,e.nodeCoords.y):u(g,e.nodeCoords.x);return{nextNode:_?.node,requiresWrapping:ne,coords:{x:ee,y:te},cursorCoords:{x:s?p:g,y:s?h:m},isVertical:s}}function u$(e){return e.reduce((e,t)=>Math.max(e,t.length),0)}function d$({history:e,key:t,origin:n,sourceEntry:r}){let i=e?.get(t);if(i&&i.entry===r&&i.origin===n)return i.cursor}function f$({navigationPositionHistory:e,coords:t,cursorCoords:n,isVertical:r,sourcePosition:i,targetNode:a}){let o={x:a.navEntry.navParams.x??t.x,y:a.navEntry.navParams.y??t.y};r&&o.x!==n.x?e.lastXByRow.set(o.y,{entry:a.navEntry,origin:i.nodeCoords.y,cursor:n.x}):!r&&o.y!==n.y&&e.lastYByColumn.set(o.x,{entry:a.navEntry,origin:i.nodeCoords.x,cursor:n.y})}function p$({nodes:e,shouldSkipHoles:t,index:n}){let r=e[n];if(r&&(t||!r.navEntry.navParams.disabled))return{node:r,index:n};if(t)return;let i=e.flatMap((e,t)=>e&&!e.navEntry.navParams.disabled?[{node:e,index:t}]:[]);return i.findLast(e=>e.index<n)??i.find(e=>e.index>n)}function m$({currentlyFocused:e,direction:t,allowWrapping:n,shouldSkipHoles:r,blockPerpendicularNavigation:i}){let a=e.position.ancestorChain[e.position.ancestorChain.length-1];if(!a)return{success:!1,reason:`no parent to find a pibling from`,direction:t,navAction:a$.Pibling};let{nextNode:o,requiresWrapping:s,coords:c}=c$({treePosition:a,direction:t,shouldSkipHoles:r,blockPerpendicularNavigation:i}),l=o?.navEntry.navParams.group?o$(o.children):{node:o,coords:c},u=n||!s;return!l||!l.node?{success:!1,reason:`no node to navigate to`,direction:t,navAction:a$.Pibling}:u?(r$(l.node.element),{success:!0,defaulted:!1,newElement:l.node.element,wrapped:s,coords:l.coords,direction:t,navAction:a$.Pibling}):{success:!1,reason:`wrapping blocked`,direction:t,navAction:a$.Pibling}}var h$;{let e=h$||={};e.Disabled=`disabled`,e.Group=`group`,e.Focused=`focused`,e.Active=`active`}var g$={name:`data-nav`,js(e){return e?`[${g$.name}*="${e}"]`:`[${g$.name}]`},css({baseSelector:e=``,navValue:t}={}){return V`
            ${N(e)}${N(g$.js(t))}
        `}},_$=`navEntry`;function v$(e){return _$ in e}function y$(e){if(v$(e)){let t=e[_$];return ng.instanceOf(t,x$,`Invalid nav entry`)}}function b$(e){return t=>{e.navParams.group||e.navParams.disabled||e.navController.locked||(t.type===`mousedown`&&!e.navController.options.activateOnMouseUp||t.type===`mouseup`&&e.navController.options.activateOnMouseUp?t.target===e.element&&e.activate(!0):t.type===`mouseup`||t.type===`focus`?t.target===e.element&&e.focus(!0):t.type===`mousemove`?t.target===e.element&&e.navValue!==h$.Active&&e.focus(!0):(t.type===`blur`||t.type===`mouseleave`)&&t.target===e.element&&(e.activate(!1),e.focus(!1)))}}var x$=class{element;navParams;navTreeNode;navValue;eventListener=b$(this);constructor(e,t,n){this.element=e,this.navParams=n,this.attachListeners(),this.navController=t}set navController(e){this._navController!==e&&(this._navController?.removeNavEntry(this),this._navController=e,e.addNavEntry(this))}get navController(){return og.isDefined(this._navController,`this.navController has not been set in NavEntry constructor yet.`),this._navController}clearNavValue(){this.navParams.group||this.navController.locked||(i1(this).navValue=void 0,this.element.setAttribute(g$.name,``),wQ(this.element)&&this.element.blur())}focus(e,t){let n=this.navValue,r=e===(n===h$.Focused);if(!(this.navParams.group||this.navController.locked||r||!e&&this.navController.options.alwaysRequireFocused))return e?(this.setNavValue(h$.Focused),wQ(this.element)||this.element.focus()):(this.removeNavValue(h$.Focused),wQ(this.element)&&this.element.blur()),t||this.navParams.listeners?.focus?.({element:this.element,navEntry:this,enabled:e,previousNavValue:n}),this.navController.triggerNavEntry(this,e,a$.Focus)}activate(e){let t=this.navValue,n=e===(t===h$.Active);if(!(this.navParams.group||this.navController.locked||n))return this.focus(e,!0),e?this.setNavValue(h$.Active):this.setNavValue(h$.Focused),this.navParams.listeners?.activate?.({element:this.element,navEntry:this,enabled:e,previousNavValue:t}),this.navController.triggerNavEntry(this,e,a$.Activate)}setNavValue(e){i1(this).navValue=e,this.element.setAttribute(g$.name,e)}removeNavValue(e){this.navValue===e&&(i1(this).navValue=void 0,this.element.setAttribute(g$.name,``))}attachListeners(){this.element.addEventListener(`mousemove`,this.eventListener,!0),this.element.addEventListener(`mouseleave`,this.eventListener,!0),this.element.addEventListener(`mousedown`,this.eventListener,!0),this.element.addEventListener(`mouseup`,this.eventListener,!0),this.element.addEventListener(`focus`,this.eventListener,!0),this.element.addEventListener(`blur`,this.eventListener,!0)}},S$=rJ(class extends iJ{element;lastKey;constructor(e){super(e),this.element=aX(e,`modifyElement`)}render(e,t,n){return e!==this.lastKey&&(t(this.element),this.lastKey=e),n?.(this.element),fy}});function C$(e,t={}){return S$(y(s1(t,[`autoFocus`,`listeners`])),n=>{var r;e.needsUpdate=!0;let i=!t.group&&!t.disabled;og.instanceOf(n,HTMLElement);let a=y$(n),o=a||new x$(n,e,t);(function(e,t){Object.entries(t).forEach(([t,n])=>{M.isBoolean(n)&&n?e.setAttribute(t,``):M.isBoolean(n)||n==null?e.removeAttribute(t):e.setAttribute(t,String(n))})})(n,{[g$.name]:i&&o.navValue||(r=t,`group`in r?h$.Group:r.disabled?h$.Disabled:``),tabindex:i?0:-1}),v$(n)?(o.navParams=t,o.navController=e):n[_$]=o,!a&&t.autoFocus&&i&&window.requestAnimationFrame(()=>{y$(n)?.focus(!0)}),i?n.style.setProperty(`cursor`,`pointer`):n.style.removeProperty(`cursor`),e.queueDefaultFocus(!0)},e=>{let n=y$(e);n&&(n.navParams={...n.navParams,listeners:t.listeners})})}function w$(e,t){if(!t)return{success:!1,reason:`no focused node to enter into`,direction:void 0,navAction:a$.Enter};if(!t.position.node.children.length)return{success:!1,reason:`no children to enter into`,direction:void 0,navAction:a$.Enter};let n=t.position.node.children[0]?.[0];return n?(r$(n.element),{success:!0,defaulted:!1,wrapped:!1,newElement:n.element,direction:void 0,navAction:a$.Enter,coords:{x:0,y:0}}):{success:!1,reason:`failed to find first child to enter into`,direction:void 0,navAction:a$.Enter}}function T$(e,t){return E$([{ancestorChain:[],node:e,nodeCoords:{x:0,y:0}}],e.children,t)}function E$(e,t,n){for(let r=0;r<t.length;r++){let i=t[r];for(let t=0;t<i.length;t++){let a=i[t];if(!a)continue;let o={ancestorChain:e,nodeCoords:{x:t,y:r},node:a};if(n(o))return o;let s=E$(e.concat(o),a.children,n);if(s)return s}}}function De(e,t){let n=T$(e,({node:e})=>!e.root&&e.navEntry===t);if(!n)throw Error(`Failed to find NavEntry in NavTree.`);return n}function Oe(e,t){if(!t)return{success:!1,reason:`no focused node to exit out of`,direction:void 0,navAction:a$.Exit};let n=t.position.ancestorChain.toReversed().find(e=>!e.node.root&&!e.node.navEntry.navParams.group)?.node;if(!n||n.root)return{success:!1,reason:`failed to find ancestor, nothing to exit to`,direction:void 0,navAction:a$.Exit};let{nodeCoords:r}=De(e,n.navEntry);return r$(n.element),{success:!0,defaulted:!1,wrapped:!1,newElement:n.element,direction:void 0,navAction:a$.Exit,coords:r}}var ke=class extends v1()(`nav-exit`){},Ae=class extends v1()(`nav-activate`){},je=class extends v1()(`nav-focus`){},Me=class extends v1()(`nav-enter`){},Ne=class extends v1()(`nav-navigate`){},Pe=class extends v1()(`nav-navigate-pibling`){};function Fe(e){return{root:!0,children:Ie(e)?.children||[]}}function Ie(e){let t=e.element;if(!(t instanceof HTMLElement))return;let n=y$(t),r=Le(e);if(n?.navParams.group&&r.length||r.length||n)return{root:!1,element:t,navEntry:n,children:r}}function Le(e){let t=[],n=[];function r(e){if(!e.navEntry?.navParams.group||e.children.length){if(e.navEntry)t.push({height:e.navEntry.navParams.height||1,node:e,x:e.navEntry.navParams.x,y:e.navEntry.navParams.y||0});else{let t=new Set;e.children.forEach(e=>e.forEach(e=>{t.has(e)||(t.add(e),r(e))}))}}}e.children.forEach(e=>{let t=Ie(e);t&&r(t)});let i=t.reduce((e,t)=>Math.max(e,t.y+(t.height===1/0?0:t.height-1)),0);t.forEach(e=>{Cg(e.height===1/0?i-e.y+1:e.height,t=>e.y+t).forEach(t=>{let r=gg(n,t,()=>({noX:[],withX:[],y:t}));e.x==null?r.noX.push(e.node):r.withX.push({x:e.x,node:e.node})})});let a=n.flatMap(e=>e.withX).reduce((e,t)=>{let n=t.node.navEntry?.navParams.width||1;return Math.max(e,t.x+(n===1/0?0:n-1))},0);return n.sort((e,t)=>e.y-t.y).map(e=>(e.withX.sort((e,t)=>e.x-t.x),e.withX.forEach(({x:t,node:n})=>{let r=n.navEntry?.navParams.width||1;Cg(r===1/0?a-t+1:r,e=>t+e).forEach(t=>{e.noX[t]?e.noX.splice(t,0,n):e.noX[t]=n})}),e.noX)).filter(e=>e.some(M.isTruthy))}var Re=class extends x1{rootElement;options;constructor(e,t={}){super(),this.rootElement=e,this.options=t}needsUpdate=!1;locked=!1;navEntries=new Set;currentNavEntry;cachedNavTree;navigationPositionHistory={lastXByRow:new Map,lastYByColumn:new Map};recordNavigationPosition(e){let t=e.node.root?void 0:e.node.navEntry,n=t?.navParams.x??e.nodeCoords.x,r=t?.navParams.width||1,i=t?.navParams.y??e.nodeCoords.y,a=t?.navParams.height||1;a===1/0?this.navigationPositionHistory.lastXByRow.clear():Cg(a,e=>i+e).forEach(e=>{this.navigationPositionHistory.lastXByRow.delete(e)}),r===1/0?this.navigationPositionHistory.lastYByColumn.clear():Cg(r,e=>n+e).forEach(e=>{this.navigationPositionHistory.lastYByColumn.delete(e)})}getNavTree(){if(this.needsUpdate||!this.cachedNavTree){this.needsUpdate=!1;let e=this.buildNavTree();return this.syncCurrentNavEntry(e),e}return this.cachedNavTree}clearCurrentNavEntry(e){e?.removeDisconnectListener(),e&&this.currentNavEntry!==e||(this.currentNavEntry=void 0)}syncCurrentNavEntry(e){let t=this.currentNavEntry;if(t)try{let n=De(e,t.entry);t.entry.navParams.group||t.entry.navParams.disabled?this.clearCurrentNavEntry(t):(this.currentNavEntry={...t,position:n},(t.position.nodeCoords.x!==n.nodeCoords.x||t.position.nodeCoords.y!==n.nodeCoords.y)&&this.recordNavigationPosition(n))}catch{this.clearCurrentNavEntry(t)}}focusDefaultElement(){o$(this.getNavTree().children)?.node.navEntry.focus(!0)}queueDefaultFocus(e=!1){this.options.alwaysRequireFocused&&(e||!this.currentNavEntry)&&(this.needsUpdate=!0,requestAnimationFrame(()=>{let e=this.currentNavEntry;e&&(this.getNavTree(),this.currentNavEntry)?e.entry.focus(!0):this.currentNavEntry||this.focusDefaultElement()}))}addNavEntry(e){this.needsUpdate=!0,this.navEntries.add(e),this.queueDefaultFocus()}removeNavEntry(e){this.needsUpdate=!0,this.navEntries.delete(e),this.queueDefaultFocus()}triggerNavEntry(e,t,n){if(this.locked)return{success:!1,direction:void 0,navAction:n,reason:`NavController is locked.`};if(!e)return{success:!1,direction:void 0,navAction:n,reason:`No nav entry to operate on.`};let r=T$(this.getNavTree(),({node:t})=>!t.root&&t.navEntry===e);if(!r)return{success:!1,direction:void 0,navAction:n,reason:`Nav entry is not in the current nav tree.`};t?(this.navEntries.forEach(t=>{t!==e&&t.clearNavValue()}),this.currentNavEntry?.removeDisconnectListener(),this.currentNavEntry={entry:e,navAction:n,position:r,removeDisconnectListener:EQ(e.element,()=>{this.currentNavEntry?.entry.element===e.element&&(this.needsUpdate=!0,this.currentNavEntry=void 0,this.queueDefaultFocus())})},this.recordNavigationPosition(r)):this.currentNavEntry?.entry===e&&this.currentNavEntry.navAction===n&&!this.options.alwaysRequireFocused&&(this.currentNavEntry.removeDisconnectListener(),this.currentNavEntry=void 0);let i={success:!0,defaulted:!1,direction:void 0,newElement:e.element,wrapped:!1,navAction:n,coords:r.nodeCoords};return t&&(n===a$.Activate?this.dispatch(new Ae({detail:i})):n===a$.Focus&&this.dispatch(new je({detail:i}))),i}navigate({direction:e,allowWrapping:t,blockPerpendicularNavigation:n,shouldSkipHoles:r}){if(this.locked)return{success:!1,direction:e,navAction:a$.Navigate,reason:`NavController is locked.`};let i=s$({navTree:this.getNavTree(),currentlyFocused:this.currentNavEntry,direction:e,allowWrapping:t,shouldSkipHoles:!!r,blockPerpendicularNavigation:!!n,navigationPositionHistory:this.navigationPositionHistory});return this.dispatch(new Ne({detail:i})),i}enterInto({fallbackToActivate:e}={}){if(this.locked)return{success:!1,direction:void 0,navAction:a$.Enter,reason:`NavController is locked.`};let t=w$(this.getNavTree(),this.currentNavEntry);return!t.success&&e?this.activate():(this.dispatch(new Me({detail:t})),t)}activate(){return this.locked?{success:!1,direction:void 0,navAction:a$.Activate,reason:`NavController is locked.`}:this.currentNavEntry?.entry?this.currentNavEntry.entry.activate(!0)||{success:!1,direction:void 0,navAction:a$.Activate,reason:`Cannot activate a group`}:{success:!1,direction:void 0,navAction:a$.Activate,reason:`No focused NavEntry to activate.`}}deactivate(){return this.locked?{success:!1,direction:void 0,navAction:a$.Activate,reason:`NavController is locked.`}:this.currentNavEntry?.navAction===a$.Activate?this.currentNavEntry.entry.activate(!1)||{success:!1,direction:void 0,navAction:a$.Activate,reason:`Cannot deactivate a group`}:{success:!1,direction:void 0,navAction:a$.Activate,reason:`No active NavEntry to deactivate.`}}exitOutOf(){if(this.locked)return{success:!1,direction:void 0,navAction:a$.Exit,reason:`NavController is locked.`};let e=this.getNavTree();this.currentNavEntry?.navAction===a$.Activate&&this.currentNavEntry.entry.focus(!0);let t=Oe(e,this.currentNavEntry);return this.dispatch(new ke({detail:t})),t}navigatePibling({allowWrapping:e,direction:t,blockPerpendicularNavigation:n,shouldSkipHoles:r}){if(this.locked)return{success:!1,direction:t,navAction:a$.Pibling,reason:`NavController is locked.`};let i=this.getNavTree(),a={...this.currentNavEntry?m$({currentlyFocused:this.currentNavEntry,direction:t,allowWrapping:e,shouldSkipHoles:!!r,blockPerpendicularNavigation:!!n}):s$({navTree:i,currentlyFocused:void 0,direction:t,allowWrapping:e,shouldSkipHoles:!!r,blockPerpendicularNavigation:!!n,navigationPositionHistory:this.navigationPositionHistory}),navAction:a$.Pibling};return this.dispatch(new Pe({detail:a})),a}buildNavTree(){let e=Fe(SQ(this.rootElement));return this.cachedNavTree=e,e}},ze=globalThis.document,Be=class extends vq{constructor(){if(super({defaultValue:!!ze&&!ze.hidden,equalityCheck:M.strictEquals}),!ze)return;let e=e=>this.updateVisibility(e,ze);[`visibilitychange`,`pageshow`,`pagehide`,`focus`,`blur`].forEach(t=>globalThis.addEventListener(t,e))}updateVisibility(e,t){let n=He.includes(e.type),r=Ve.includes(e.type),i=n||!r&&(t.hasFocus()||!t.hidden);this.setValue(i)}},Ve=[`blur`,`focusout`,`pagehide`],He=[`focus`,`focusin`,`pageshow`],Ue=new Be;function We(e,t){return Ue.listen(e,t)}function Ge(e){return e instanceof HTMLInputElement&&(e.type===`text`||e.type===`search`||e.type===`email`||e.type===`url`||e.type===`tel`||e.type===`password`||e.type===`number`)||e instanceof HTMLTextAreaElement||e instanceof HTMLElement&&e.isContentEditable}function Ke(){let e=!1;return e$(({element:t})=>e=Ge(t)),e}function qe(e){let t=e.composedPath()[0];if(!(t instanceof Element)||globalThis.getComputedStyle(t).display===`inline`)return!1;let n=t.getBoundingClientRect(),r=n.left+t.clientLeft,i=n.top+t.clientTop,a=e.clientX<r||e.clientX>=r+t.clientWidth,o=e.clientY<i||e.clientY>=i+t.clientHeight;return a&&t.scrollHeight>t.clientHeight||o&&t.scrollWidth>t.clientWidth}function Je({anchorRect:e,popoverRect:t}){let n=t.top+t.bottom<e.top+e.bottom,r=n?t.top:t.bottom,i=n?t.bottom:t.top,a=n?e.top:e.bottom,o=n?e.bottom:e.top;return[{x:t.left,y:r},{x:t.right,y:r},{x:t.right,y:i},{x:e.right,y:a},{x:e.right,y:o},{x:e.left,y:o},{x:e.left,y:a},{x:t.left,y:i}]}function Ye({point:e,...t}){let n=Je(t);return n.reduce((t,r,i)=>{let a=ng.isDefined(n.at(i-1));return r.y>e.y!=a.y>e.y&&e.x<(a.x-r.x)*(e.y-r.y)/(a.y-r.y)+r.x?!t:t},!1)}var Xe;{let e=Xe||={};e.Hover=`hover`,e.Click=`click`,e.Mousedown=`mousedown`,e.ContextMenu=`context-menu`}var Ze={[Xe.Hover]:{milliseconds:300}};function Qe(e,t,n){return S1(e,t,e=>{n(e)})}var $e={milliseconds:500},Dt=`data-popover-long-press`,Ot=10,kt={[Xe.Hover](e,t){return[Qe(t,`mouseenter`,()=>{e.scheduleShow()}),Qe(t,`focusin`,()=>{e.scheduleShow()}),Qe(t,`mouseleave`,t=>{e.hideOnHoverExit(t)}),Qe(t,`focusout`,()=>{e.isHovered()||e.hide()})]},[Xe.Click](e,t){return[Qe(t,`click`,t=>{t.detail===0&&Ke()||e.toggle()}),Qe(t,`keydown`,t=>{e.openOnArrow(t)})]},[Xe.Mousedown](e,t){return[Qe(t,`mousedown`,t=>{if(t.button===0&&!qe(t)){let n=t.composedPath()[0];n instanceof Element&&Ge(n)||(t.preventDefault(),t.composedPath().find(e=>e instanceof HTMLElement&&e.tabIndex>=0)?.focus({preventScroll:!0,focusVisible:!1})),e.toggle()}}),Qe(t,`click`,t=>{t.detail===0&&!Ke()&&e.toggle()}),Qe(t,`keydown`,t=>{e.openOnArrow(t)})]},[Xe.ContextMenu](e,t){let n=!1,r;function i(){clearTimeout(r?.timeout),r=void 0,t.removeAttribute(Dt)}let a;function o(){a?.abort(),a=void 0}function s(){o();let e=new AbortController;a=e;function t(e){e.stopImmediatePropagation(),e.preventDefault(),e.type===`click`&&o()}[`mousedown`,`mouseup`,`click`].forEach(n=>{globalThis.addEventListener(n,t,{capture:!0,signal:e.signal})}),globalThis.addEventListener(`pointerdown`,o,{capture:!0,signal:e.signal})}return[o,Qe(t,`pointerdown`,a=>{n=!1,i(),a.pointerType===`touch`&&(r={pointerId:a.pointerId,start:{x:a.clientX,y:a.clientY},timeout:setTimeout(()=>{i(),s(),e.toggle()},$e.milliseconds)},t.setAttribute(Dt,``))}),Qe(t,`pointermove`,e=>{r&&e.pointerId===r.pointerId&&Math.hypot(e.clientX-r.start.x,e.clientY-r.start.y)>Ot&&i()}),Qe(t,`pointerup`,i),Qe(t,`pointercancel`,i),Qe(t,`mousedown`,t=>{t.button===2||t.button===0&&t.ctrlKey?(n=!0,e.toggle()):t.button===0&&e.isOpen()&&(n=!0,e.hide())}),Qe(t,`contextmenu`,e=>{e.preventDefault()}),S1(t,`click`,e=>{n&&(n=!1,e.stopPropagation(),e.preventDefault())},{capture:!0}),Qe(t,`keydown`,t=>{(t.code===`ContextMenu`||t.shiftKey&&t.code===`F10`)&&(t.preventDefault(),e.scheduleShow())})]}},At=class{navController;anchor;options;popover;showTimeout;hideTimeout;removeAnchorListeners;removeOpenListeners;removeHoverListener;constructor(e){this.navController=e}isOpen(){return!!this.popover?.matches(`:popover-open`)}update(e,t){let n=this.options?.trigger;if(this.options=t,e===this.anchor&&t.trigger===n)return;this.removeAnchorListeners?.(),this.anchor=e;let r=M.isBoolean(t.trigger)?[]:kt[t.trigger](this,e);this.removeAnchorListeners=()=>{r.forEach(e=>e())},this.applyForcedState()}applyForcedState(){this.options?.trigger===!0?queueMicrotask(()=>{this.options?.trigger===!0&&this.scheduleShow()}):this.options?.trigger===!1&&this.close()}show(){clearTimeout(this.showTimeout),this.showTimeout=void 0,this.anchor&&this.options&&!this.isOpen()&&(this.popover=this.options.getPopover(),this.popover.showPopover({source:this.anchor}),this.removeOpenListeners=this.attachOpenListeners(),this.options.timeout&&(this.hideTimeout=setTimeout(()=>{this.hide()},bd(this.options.timeout,{milliseconds:!0}).milliseconds)))}hide(){this.options?.trigger!==!0&&this.close()}isHovered(){return!!this.removeHoverListener||!!this.anchor?.matches(`:hover`)}hideOnHoverExit(e){!this.isOpen()||this.options?.closeOnAnchorLeave||!this.isInHoverArea(e)?this.hide():this.removeHoverListener||=C1(`mousemove`,e=>{this.isInHoverArea(e)||(this.removeHoverListener?.(),this.removeHoverListener=void 0,this.hide())},{capture:!0,passive:!0})}scheduleShow(){if(this.showTimeout||this.isOpen()||!this.options)return;let e=this.options.delay||(M.isBoolean(this.options.trigger)?{}:Ze[this.options.trigger]),t=e&&bd(e,{milliseconds:!0});t&&t.milliseconds>0?this.showTimeout=setTimeout(()=>{this.show()},t.milliseconds):this.show()}toggle(){this.isOpen()||this.showTimeout?this.hide():this.scheduleShow()}openOnArrow(e){e.code.startsWith(`Arrow`)&&this.scheduleShow()}destroy(){this.removeAnchorListeners?.(),this.removeAnchorListeners=void 0,this.anchor=void 0,this.close()}close(){clearTimeout(this.showTimeout),this.showTimeout=void 0,clearTimeout(this.hideTimeout),this.hideTimeout=void 0,this.removeOpenListeners?.(),this.removeOpenListeners=void 0,this.removeHoverListener?.(),this.removeHoverListener=void 0,this.isOpen()&&this.popover?.hidePopover()}isInHoverArea(e){return!this.anchor||!this.popover?!1:Ye({point:{x:e.clientX,y:e.clientY},anchorRect:this.anchor.getBoundingClientRect(),popoverRect:this.popover.getBoundingClientRect()})}attachOpenListeners(){let e=this.navController,t=[C1(`resize`,()=>{this.popover?.classList.toggle(gQ),this.anchor?.scrollIntoView({block:`nearest`,inline:`nearest`})},{passive:!0}),C1(`scroll`,()=>{this.popover?.classList.toggle(gQ)},{capture:!0,passive:!0}),We(!1,e=>{e||this.hide()}),e?.listen(Ae,t=>{let n=t.composedPath()[0];n instanceof Element&&Ge(n)||t.detail.success&&(this.options?.onNavSelect?.(t.detail.coords),e.currentNavEntry?.entry.focus(!0),t.stopImmediatePropagation(),t.preventDefault())}),C1(`pointerdown`,e=>{let t=e.composedPath();this.anchor&&t.includes(this.anchor)||this.popover&&t.includes(this.popover)||qe(e)||this.hide()},{passive:!0}),C1(`keydown`,t=>{let n=t.code;if(n===`Escape`)this.hide();else if(e){let r=t.composedPath()[0];if(r instanceof Element&&Ge(r))return;n===`ArrowDown`?(t.stopImmediatePropagation(),t.preventDefault(),e.navigate({direction:i$.Down,allowWrapping:!1})):n===`ArrowUp`?(t.stopImmediatePropagation(),t.preventDefault(),e.navigate({direction:i$.Up,allowWrapping:!1})):n===`ArrowLeft`?(t.stopImmediatePropagation(),t.preventDefault(),e.navigate({direction:i$.Left,allowWrapping:!1})):n===`ArrowRight`?(t.stopImmediatePropagation(),t.preventDefault(),e.navigate({direction:i$.Right,allowWrapping:!1})):(n===`Enter`||n===`Return`||n===`Space`)&&e.enterInto({fallbackToActivate:!0}).success&&(t.stopImmediatePropagation(),t.preventDefault())}})].filter(M.isDefined);return()=>{t.forEach(e=>e())}}},jt=V`
    padding: 0;
    margin: 0;
`,Mt=V`
    ${jt};
    background: none;
    border: none;
    font: inherit;
    line-height: inherit;
    color: inherit;
    text-transform: inherit;
    text-decoration: inherit;
    -webkit-tap-highlight-color: transparent;
`,Nt=c2({"vira-icon-stroke-color":`currentColor`,"vira-icon-fill-color":`none`,"vira-icon-stroke-width":`1.5px`});function Pt({svgString:e,attributeName:t,value:n}){let r=t.replace(/[.*+?^${}()|[\]\\]/g,String.raw`\$&`),i=new RegExp(String.raw`(\s)${r}="[^"]*"`);return i.test(e)?e.replace(i,`$1${t}="${n}"`):e.replace(/<svg\b/,`<svg ${t}="${n}"`)}function Ft({name:e,svg:t}){return{name:e,svgTemplate:U`
            ${vJ(function(e,t){return Object.entries(t).reduce((e,[t,n])=>Pt({svgString:e,attributeName:t,value:n}),e)}(t,{fill:String(Nt[`vira-icon-fill-color`].value),stroke:String(Nt[`vira-icon-stroke-color`].value),"stroke-width":String(Nt[`vira-icon-stroke-width`].value),width:`16`,height:`16`}))}
        `}}var It=Ft({name:`Check`,svg:`
<svg
  class="lucide lucide-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 6 9 17l-5-5" />
</svg>
`}),Lt=Ft({name:`ChevronDown`,svg:`
<svg
  class="lucide lucide-chevron-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m6 9 6 6 6-6" />
</svg>
`}),Rt=Ft({name:`ChevronUp`,svg:`
<svg
  class="lucide lucide-chevron-up"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m18 15-6-6-6 6" />
</svg>
`}),zt=Ft({name:`CircleX`,svg:`
<svg
  class="lucide lucide-circle-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="m15 9-6 6" />
  <path d="m9 9 6 6" />
</svg>
`}),Bt=Ft({name:`CodeXml`,svg:`
<svg
  class="lucide lucide-code-xml"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m18 16 4-4-4-4" />
  <path d="m6 8-4 4 4 4" />
  <path d="m14.5 4-5 16" />
</svg>
`}),Vt=Ft({name:`Copy`,svg:`
<svg
  class="lucide lucide-copy"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
  <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
</svg>
`}),Ht=Ft({name:`EyeOff`,svg:`
<svg
  class="lucide lucide-eye-off"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49" />
  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
  <path d="m2 2 20 20" />
</svg>
`}),Ut=Ft({name:`Eye`,svg:`
<svg
  class="lucide lucide-eye"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
  <circle cx="12" cy="12" r="3" />
</svg>
`}),Wt=Ft({name:`GripVertical`,svg:`
<svg
  class="lucide lucide-grip-vertical"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="9" cy="12" r="1" />
  <circle cx="9" cy="5" r="1" />
  <circle cx="9" cy="19" r="1" />
  <circle cx="15" cy="12" r="1" />
  <circle cx="15" cy="5" r="1" />
  <circle cx="15" cy="19" r="1" />
</svg>
`}),Gt=Ft({name:`Minus`,svg:`
<svg
  class="lucide lucide-minus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
</svg>
`}),Kt=Ft({name:`Plus`,svg:`
<svg
  class="lucide lucide-plus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M5 12h14" />
  <path d="M12 5v14" />
</svg>
`}),qt=Ft({name:`X`,svg:`
<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`});function Jt(e,t){return{...e,size:t}}var Yt={Check16:It,ChevronDown16:Lt,ChevronUp16:Rt,CircleX16:zt,CircleX24:Jt(zt,24),CodeXml24:Jt(Bt,24),Copy16:Vt,Eye16:Ut,EyeOff16:Ht,GripVertical16:Wt,Minus16:Gt,Plus16:Kt,X16:qt,X24:Jt(qt,24)};function Xt(e){return M.isString(e)?N(e):e.value}function Zt({elementBorderSize:e=`1px`,outlineGap:t=`2px`,outlineWidth:n=`2px`,noNesting:r,outlineColor:i=q[`vira-form-focus-outline-color`],borderRadius:a=q[`vira-form-focus-outline-border-radius`],renderInside:o}={}){let s=V`calc(${Xt(t)})`,c=V`calc(${Xt(n)} + ${Xt(t)} + ${Xt(e)})`,l=o?V`
              content: '';
              top: ${s};
              left: ${s};
              position: absolute;
              width: calc(100% - calc(${s} * 2));
              height: calc(100% - calc(${s} * 2));
              box-sizing: border-box;
              pointer-events: none;
              border: ${Xt(n)} solid ${Xt(i)};
              border-radius: ${Xt(a)};
              z-index: 100;
          `:V`
              content: '';
              top: calc(${c} * -1);
              left: calc(${c} * -1);
              position: absolute;
              width: calc(100% + calc(${c} * 2));
              height: calc(100% + calc(${c} * 2));
              box-sizing: border-box;
              pointer-events: none;
              border: ${Xt(n)} solid ${Xt(i)};
              border-radius: ${Xt(a)};
              z-index: 100;
          `;return r?l:V`
        outline: none;

        &:focus {
            outline: none;
        }

        &:focus:focus-visible:not(:active):not([disabled])::after {
            ${l}
        }
    `}var Qt=[`highest-contrast`,`lowest-contrast`,...S(W).sort((e,t)=>Number(t.includes(`-`))-Number(e.includes(`-`)))],$t=bg(l(yg(Object.keys(K.colors),e=>e.split(`-`)[1],(e,t)=>e!=="default"&&t.split(`-`).length>2)).filter(M.isTruthy),e=>({key:e,value:e}),{useRequired:!0}),Dn=tt(K.colors),On=g_($t,e=>bg(l(yg(Dn,t=>Qt.reduce((e,t)=>b_({value:e,suffix:`-${t}`}),m_({value:t,prefix:`vira-${e}-`})),(t,n)=>n.startsWith(`vira-${e}-`))),t=>({key:t,value:bg(Qt,n=>{let r=`vira-${e}-${t}-${n}`;if(M.hasKey(K.colors,r))return{key:n,value:K.colors[r]}})}))),J;{let e=J||={};e.Info=`info`,e.Plain=`plain`,e.Neutral=`neutral`,e.Muted=`muted`,e.Danger=`danger`,e.Warning=`warning`,e.Positive=`positive`,e.Brand=`brand`,e.Special=`special`,e.Custom=`custom`}J.Info,J.Plain,J.Neutral,J.Muted,J.Danger,J.Warning,J.Positive,J.Brand,J.Special;var kn={[J.Info]:$t.blue,[J.Danger]:$t.red,[J.Warning]:$t.yellow,[J.Positive]:$t.green,[J.Brand]:$t.brand,[J.Special]:$t.purple},An=c1($t).filter(e=>!M.hasValue(c1(kn),e)),jn;{let e=jn||={};e.Large=`large`,e.Medium=`medium`,e.Small=`small`,e.None=`none`}var Mn=[jn.Small,jn.Medium,jn.Large],Nn;{let e=Nn||={};e.Standard=`standard`,e.Subtle=`subtle`,e.None=`none`}var Pn=[Nn.Standard,Nn.Subtle],Fn={[jn.Large]:36,[jn.Medium]:28,[jn.Small]:20},In=V`
    pointer-events: none;
    opacity: 0.3;
    cursor: not-allowed;
`,Ln=c2({"vira-extended-animation-duration":`1.2s`,"vira-pretty-animation-duration":`300ms`,"vira-interaction-animation-duration":`84ms`}),Rn=c2({"menu-shadow-color":`rgba(0, 0, 0, 0.22)`,"modal-shadow-color":`rgba(0, 0, 0, 0.69)`}),zn={menuShadow:V`
        box-shadow: 0 2px 12px ${Rn[`menu-shadow-color`].value};
    `,modal:V`
        box-shadow: 0 5px 15px ${Rn[`modal-shadow-color`].value};
    `},Bn=V`
    /* iOS Safari */
    -webkit-touch-callout: none;
    /* Safari */
    -webkit-user-select: none;
    /* Non-prefixed version, currently supported by Chrome, Edge, Opera and Firefox */
    user-select: none;
`;function Vn({input:e,matcher:t}){return!e||!t?!0:e.length>1?e.split(``).every(e=>Vn({input:e,matcher:t})):t instanceof RegExp?!!e.match(t):t.includes(e)}function Hn({value:e,allowed:t,blocked:n}){let r=String(e),i=!t||Vn({input:r,matcher:t}),a=!!n&&Vn({input:r,matcher:n});return i&&!a}function Un(e){let t=String(e.value);if(!e.value)return{filtered:t,blocked:``};let{filtered:n,blocked:r}=t.split(``).reduce((t,n)=>(Hn({...e,value:n})?t.filtered.push(n):t.blocked.push(n),t),{filtered:[],blocked:[]});return{filtered:n.join(``),blocked:r.join(``)}}function Wn({inputs:e,previousValue:t,event:n,elementConstructor:r,inputBlockedCallback:i,newValueCallback:a}){let o=TQ(n,r||HTMLInputElement),s=M.hasKey(n,`data`)&&cg.isString(n.data)||``;if(s){let{blocked:t}=Un({value:s,allowed:e.allowedInputs,blocked:e.blockedInputs});t.length&&i(t)}let c=Un({value:o.value,allowed:e.allowedInputs,blocked:e.blockedInputs}).filtered;o.value!==c&&(o.value=c),t!==c&&a(c)}var Y=bQ()({tagName:`vira-icon`,hostClasses:{"vira-icon-fit-container"({inputs:e}){return!!e.fitContainer||!!e.icon?.size}},styles({hostClasses:e}){return V`
            :host {
                display: inline-flex;
                justify-content: center;
                align-items: center;
                flex-shrink: 0;
            }

            svg {
                /*
                svg is set to inline by default which causes weird padding under the image.
                See: https://stackoverflow.com/a/34952703
            */
                display: block;
            }

            svg * {
                vector-effect: non-scaling-stroke;
            }

            ${e[`vira-icon-fit-container`].selector} {
                > *,
                svg {
                    height: 100%;
                    width: 100%;
                }
            }
        `},render({inputs:e,host:t}){if(e.icon)e.icon.size&&(t.style.width=v_(e.icon.size),t.style.height=v_(e.icon.size));else return``;return e.icon.svgTemplate}}),Gn;{let e=Gn||={};e.Default=`text`,e.Password=`password`,e.Email=`email`,e.Number=`number`}var Kn=bQ()({tagName:`vira-input`,cssVars:{"vira-input-padding-horizontal":`10px`,"vira-input-padding-vertical":`3px`},styles({hostClasses:e,cssVars:t}){return V`
            :host {
                position: relative;
                display: inline-flex;
                width: 224px;
                box-sizing: border-box;
                color: ${q[`vira-form-foreground-color`].value};
            }

            label {
                display: flex;
                flex-direction: column;
                justify-content: flex-start;
                gap: 2px;
                width: 100%;
                max-width: 100%;
                cursor: text;

                & .input-label {
                    font-weight: ${q[`vira-form-label-font-weight`].value};
                    text-align: left;
                    flex-shrink: 0;
                    flex-wrap: wrap;
                }
            }

            ${e[`vira-input-fit-text`].selector} {
                width: unset;
            }
            ${e[`vira-input-fit-text`].selector} input {
                flex-grow: 0;
            }
            ${e[`vira-input-fit-text`].selector} input.has-value {
                /*
                    Account for weird Safari <input> behavior with text alignment and size. so we
                    don't lose a pixel on the left side.
                    Only apply this when <input> has a value, otherwise externally-set width and a
                    placeholder input will cause the text selector bar to initially be in the center
                    of the element.
                */
                text-align: center;
            }
            ${e[`vira-input-fit-text`].selector} .size-span {
                ${Mt};
                font-family: inherit;
                display: inline-block;
                font-size: inherit;
                line-height: inherit;
                box-sizing: border-box;
                position: absolute;
                opacity: 0;
                visibility: hidden;
                pointer-events: none;
                z-index: -1;
                width: min-content;
                ${Bn};
                vertical-align: middle;
                max-height: 100%;
            }

            ${e[`vira-input-clear-button-shown`].selector} .input-wrapper {
                padding-right: 4px;
            }

            pre {
                ${Mt};
                font: inherit;
                /*
                    Leave at least a few pixels for the cursor bar when there is no text at all.
                    This also accounts for a weird Safari <input> behavior where the text moves
                    around if it's not given a tiny bit of padding.
                */
                padding-left: 2px;
                display: block;
            }

            .border-style {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                border-radius: ${q[`vira-form-radius`].value};
                z-index: 0;
                pointer-events: none;
            }

            .wrapper-border {
                top: -1px;
                left: -1px;
                border: 1px solid ${q[`vira-form-border-color`].value};
            }

            .input-wrapper {
                ${Mt};
                max-width: 100%;
                flex-grow: 1;
                display: inline-flex;
                min-height: ${Fn[jn.Medium]}px;
                box-sizing: border-box;
                align-items: center;
                position: relative;
                padding: 0 ${t[`vira-input-padding-horizontal`].value};
                border-radius: ${q[`vira-form-radius`].value};
                background-color: ${q[`vira-form-background-color`].value};
                /*
                    Border colors are actually applied via the .wrapper-border class. However, we must
                    apply a border here still so that it takes up space.
                */
                border: 1px solid transparent;
                gap: 4px;
                cursor: text;
            }

            .left-side-icon {
                margin-right: calc(${t[`vira-input-padding-horizontal`].value} - 4px);
            }

            .readonly-value {
                overflow-wrap: anywhere;
            }

            input {
                ${Mt};
                cursor: text;
                margin: ${t[`vira-input-padding-vertical`].value} 0;
                flex-grow: 1;
                max-width: 100%;
                text-align: inherit;
                /* fix input element not shrinking by default */
                width: 0;
                text-overflow: ellipsis;
                box-sizing: border-box;
                overflow: hidden;
                outline: none;

                &:focus:focus-visible:not([disabled]) ~ .focus-border {
                    ${Zt({elementBorderSize:`1px`,noNesting:!0})}
                }
            }

            ::selection {
                background: ${q[`vira-form-text-selection-color`].value}; /* WebKit/Blink Browsers */
            }
            ::-moz-selection {
                background: ${q[`vira-form-text-selection-color`].value}; /* Gecko Browsers */
            }

            input:placeholder-shown {
                text-overflow: ellipsis;
                overflow: hidden;
            }

            input::placeholder {
                color: ${q[`vira-form-placeholder-color`].value};
            }

            .suffix {
                font-weight: ${aZ[`vira-font-weight-bold`].value};
                ${Bn};
            }

            button {
                ${Mt};
                cursor: pointer;
                display: flex;
                transition: color
                    ${Ln[`vira-interaction-animation-duration`].value};
            }

            .clear-x-button,
            .show-password-button {
                color: ${q[`vira-form-placeholder-color`].value};
            }

            .clear-x-button:hover {
                color: ${q[`vira-form-error-color`].value};
            }

            .clear-x-button:active {
                color: ${q[`vira-form-error-active-color`].value};
            }

            .show-password-button:hover {
                color: ${q[`vira-form-accent-primary-color`].value};
            }

            .show-password-button:active {
                color: ${q[`vira-form-accent-primary-active-color`].value};
            }

            ${e[`vira-input-error`].selector} {
                & .wrapper-border {
                    border-color: ${q[`vira-form-error-color`].value};
                }
            }

            ${e[`vira-input-disabled`].selector} {
                cursor: not-allowed;

                & * {
                    cursor: not-allowed;
                }

                & > * {
                    pointer-events: none;
                }

                & .input-wrapper {
                    color: ${K.colors[`vira-disabled`].foreground.value};
                    background-color: ${K.colors[`vira-disabled`].background.value};
                }

                & .wrapper-border {
                    border-color: ${K.colors[`vira-disabled`].background.value};
                }

                & input::placeholder,
                & .show-password-button {
                    color: ${K.colors[`vira-disabled`].foreground.value};
                }

                & .show-password-button {
                    pointer-events: none;
                }

                & .focus-border {
                    display: none;
                }
            }
        `},events:{valueChange:vY(),inputBlocked:vY(),clear:vY()},state(){return{forcedInputWidth:0,showPassword:!1,randomId:d1(32)}},hostClasses:{"vira-input-disabled"({inputs:e}){return!!e.disabled},"vira-input-fit-text"({inputs:e}){return!!e.fitText},"vira-input-clear-button-shown"({inputs:e}){return!!e.showClearButton},"vira-input-error"({inputs:e}){return!!e.hasError}},render({inputs:e,dispatch:t,state:n,updateState:r,events:i,host:a}){let{filtered:o}=Un({value:e.value,allowed:e.allowedInputs,blocked:e.blockedInputs});if(e.isReadonly){let t=U`
                <span class="readonly-value">${o}</span>
            `;return e.label?U`
                    <label>
                        <span class="input-label">${e.label}</span>
                        ${t}
                    </label>
                `:t}let s=e.icon?U`
                  <${Y.assign({icon:e.icon})}
                      class="left-side-icon"
                  ></${Y}>
              `:P,c=e.fitText?V`
                  width: ${n.forcedInputWidth}px;
              `:P,l=H(`mousedown`,e=>{let t=TQ(e,HTMLElement,{useOriginalTarget:!0}),n=ng.instanceOf(a.shadowRoot.querySelector(`input`),HTMLInputElement);t!==n&&(e.preventDefault(),n.focus())}),u=e.disableBrowserHelps||e.type===Gn.Password,d=U`
            <span class="input-wrapper" ${e.label?P:l}>
                ${s}
                ${_X(!!e.fitText,U`
                        <span
                            class="size-span"
                            ${mX(({contentRect:e})=>{r({forcedInputWidth:e.width})})}
                        >
                            <pre>${o||e.placeholder||P}</pre>
                        </span>
                    `)}

                <input
                    id=${hJ(e.label?n.randomId:void 0)}
                    aria-label=${hJ(M.isString(e.label)&&e.label||void 0)}
                    type=${function(e,t){return e===Gn.Password&&t?Gn.Default:e||Gn.Default}(e.type,n.showPassword)}
                    style=${c}
                    autocomplete=${hJ(u?`off`:void 0)}
                    autocorrect=${hJ(u?`off`:void 0)}
                    autocapitalize=${hJ(u?`off`:void 0)}
                    spellcheck=${hJ(u?`false`:void 0)}
                    ?disabled=${e.disabled}
                    .value=${o}
                    ${H(`input`,n=>{Wn({inputs:e,previousValue:o,event:n,inputBlockedCallback(e){t(new i.inputBlocked({detail:e}))},newValueCallback(e){t(new i.valueChange({detail:e}))}})})}
                    placeholder=${hJ(e.placeholder||void 0)}
                    ${sX(e.attributePassthrough)}
                />

                ${_X(!!(e.showClearButton&&e.value),U`
                        <button
                            class="clear-x-button"
                            title="clear"
                            ${H(`mousedown`,e=>{e.stopImmediatePropagation(),e.preventDefault()})}
                            ${H(`click`,()=>{e.disabled||(t(new i.valueChange({detail:``})),t(new i.clear({detail:void 0})))})}
                        >
                            <${Y.assign({icon:Yt.CircleX16})}></${Y}>
                        </button>
                    `)}
                ${_X(e.type===Gn.Password,U`
                        <button
                            class="show-password-button"
                            title="show password"
                            ${H(`mousedown`,e=>{e.stopImmediatePropagation(),e.preventDefault()})}
                            ${H(`click`,()=>{r({showPassword:!n.showPassword})})}
                        >
                            <${Y.assign({icon:n.showPassword?Yt.Eye16:Yt.EyeOff16})}></${Y}>
                        </button>
                    `)}
                ${_X(!!e.suffix,U`
                        <div class="suffix">${e.suffix}</div>
                    `)}

                <!--
                    These separate style elements are necessary so that we can select them as
                    siblings of the focused <input> element.
                -->

                <div class="border-style focus-border"></div>

                <div class="border-style wrapper-border"></div>
            </span>
        `;return e.label?U`
                <label for=${n.randomId} ${l}>
                    <span class="input-label">${e.label}</span>
                    ${d}
                </label>
            `:d}}),qn=eX()({tagName:`vira-color-slider`,cssVars:{"vira-color-slider-gradient":`black`},styles({cssVars:e}){return V`
            :host {
                display: flex;
                align-items: center;
                font-family: ${aZ[`vira-monospace`].value};
                gap: 2px;
            }

            input[type='range'] {
                flex-grow: 1;
                appearance: none;
                background: ${e[`vira-color-slider-gradient`].value};
                height: 9px;
                border-radius: 4px;
                cursor: pointer;
            }

            ${Kn} {
                width: 76px;
            }

            .coordinate {
                font-size: 18px;
                margin-top: -4px;
            }
        `},events:{valueChange:vY()},render({inputs:e,events:t,dispatch:n,cssVars:r}){let i=fZ[e.colorFormatName],a=i.coords[e.colorCoordinateName];if(!a)throw Error(`Invalid color coordinate '${e.colorCoordinateName}' for color format '${e.colorFormatName}'`);let o=V`linear-gradient(to right, ${N(Cg(10,t=>{let n=a.min+(a.max-a.min)*(t/10);return new iQ({[e.colorFormatName]:{...e.color[e.colorFormatName],[e.colorCoordinateName]:n}}).toCss()[i.conversionFormat]}).join(`,`))})`,s=ng.isNumber(e.color[e.colorFormatName][e.colorCoordinateName]),c=a.radix?Math.round(s).toString(a.radix).toUpperCase().padStart(a.radixPad||0,`0`):String(s);return U`
            <span class="coordinate">${e.colorCoordinateName.toUpperCase()}</span>
            <input
                type="range"
                style=${V`
                    ${r[`vira-color-slider-gradient`].name}: ${o};
                `}
                step=${10**(a.digits?-a.digits:0)}
                ${fX(e=>{og.instanceOf(e,HTMLInputElement),e.min=String(a.min),e.max=String(a.max),e.value=String(s)})}
                ${H(`input`,e=>{let r=TQ(e,HTMLInputElement),i=Number(r.value);isNaN(i)||n(new t.valueChange({detail:i}))})}
            />
            <${Kn.assign({value:c})}
                ${H(Kn.events.valueChange,e=>{let r=a.radix?parseInt(e.detail,a.radix):Number(e.detail);isNaN(r)||n(new t.valueChange({detail:r}))})}
            ></${Kn}>
        `}}),Jn=eX()({tagName:`vira-color-format-sliders`,styles:V`
        :host {
            display: flex;
            flex-direction: column;
        }

        h3 {
            ${jt};
        }
    `,events:{colorChange:vY()},render({inputs:e,dispatch:t,events:n}){let r=fZ[e.colorFormatName],i=tt(r.coords).map(i=>U`
                    <${qn.assign({color:e.color,colorCoordinateName:i,colorFormatName:e.colorFormatName})}
                        ${H(qn.events.valueChange,a=>{let o=e.color.clone();o.set({[e.colorFormatName]:{[i]:a.detail}});let s=o.toCss()[r.conversionFormat];t(new n.colorChange({detail:s}))})}
                    ></${qn}>
                `);return U`
            ${e.showFormatName?U`
                      <h3>${e.colorFormatName}</h3>
                  `:P}
            ${i}
        `}}),Yn;{let e=Yn||={};e.Vertical=`vertical`,e.Horizontal=`horizontal`}function Xn({headers:e,originalData:t,dataMap:n,options:r={}}){let i=t.map((e,t)=>({cells:n(e,t),data:e}));return r.orientation===Yn.Horizontal?{headerRow:void 0,rows:yg(e,e=>{if(e.disabled)return;let t=r.hideHeaders?[]:[{content:e.content??e.key,key:e.key,data:void 0}],n=yg(i,({data:t,cells:n})=>{if(n)return{content:n[e.key],key:e.key,data:t}},M.isTruthy);return{cells:[...t,...n],data:void 0}},M.isTruthy),orientation:Yn.Horizontal}:{headerRow:r.hideHeaders?[]:yg(e,e=>{if(!e.disabled)return{content:e.content??e.key,key:e.key,data:void 0}},M.isTruthy),rows:yg(i,({cells:t,data:n})=>{if(t)return{cells:yg(e,e=>{if(!e.disabled)return{content:t[e.key],key:e.key,data:n}},M.isTruthy),data:n}},M.isTruthy),orientation:Yn.Vertical}}var Zn=eX()({tagName:`vira-color-swatch`,styles:V`
        :host {
            display: flex;
            height: 400px;
            width: 400px;
            border: 1px solid black;
            max-height: 100%;
            max-width: 100%;
            container-type: size;
            overflow: hidden;
        }

        div {
            flex-grow: 1;
            height: 100%;
            max-height: 100%;
            width: 100%;
            max-width: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
        }
    `,render({inputs:e}){let t=e.backgroundColor||e.foregroundColor,n=e.foregroundColor||`transparent`;return U`
            <div
                style=${V`
                    background-color: ${N(t)};
                    color: ${N(n)};
                `}
            >
                <slot></slot>
            </div>
        `}}),Qn=class extends v1()(`local-storage-client-all-values-event`){},$n=new class{shapes;options;listenTarget=new x1;keyEvents;get AllValuesType(){throw Error(`Cannot use AllValuesType as a runtime value. It is a type only.`)}get ValueType(){throw Error(`Cannot use ValueType as a runtime value. It is a type only.`)}constructor(e,t={}){this.shapes=e,this.options=t,this.storeName=t.storeName||`local-storage-client`,this.keyEvents=a1(e,e=>class extends v1()(`local-storage-client-${String(e)}-event`){}),this.get=a1(this.shapes,e=>(t={})=>this.getAllValues(t)[e]),this.listen=a1(this.shapes,e=>t=>this.listenTarget.listen(this.keyEvents[e],async e=>{await t(e.detail)})),this.set=a1(this.shapes,e=>t=>{SK(t,this.shapes[e],{allowExtraKeys:!0},`LocalStorageClient: Invalid value for key '${String(e)}'.`);let n=this.getAllValues();return n[e]=t,globalThis.localStorage.setItem(this.storeName,JSON.stringify(n)),this.listenTarget.dispatch(new Qn({detail:n})),this.listenTarget.dispatch(new this.keyEvents[e]({detail:t})),t}),this.delete=a1(this.shapes,e=>()=>{let t=this.getAllValues();delete t[e],globalThis.localStorage.setItem(this.storeName,JSON.stringify(t)),this.listenTarget.dispatch(new Qn({detail:t})),this.listenTarget.dispatch(new this.keyEvents[e]({detail:void 0}))})}storeName;getAllValues({throwErrorOnFailure:e=!1}={}){return e_(()=>h_(JSON.parse(globalThis.localStorage.getItem(this.storeName)||`{}`),(t,n)=>{let r=this.shapes[t];if(r){if(e)SK(n,r,{allowExtraKeys:!0});else if(!xK(n,r,{allowExtraKeys:!0}))return;return{key:t,value:n}}}),{handleError:t=>{if(e)throw T(t,`LocalStorageClient: store '${this.storeName}' is corrupt and cannot be loaded.`);return{}}})}listenToAllValues(e){return this.listenTarget.listen(Qn,async t=>{await e(t.detail)})}listen;get;set;delete;clear(){globalThis.localStorage.removeItem(this.storeName)}destroy(){this.listenTarget.destroy()}}({lastFormat:dK(uZ)}),Dr=Jt(Yt.Check16,16),Or=bQ()({tagName:`vira-menu-item`,state(){return{cleanupListeners:void 0}},events:{activate:vY()},hostClasses:{"vira-menu-item-selected"({inputs:e}){return!!e.selected||!!e.iconOverride},"vira-menu-item-disabled"({inputs:e}){return!!e.disabled},"vira-menu-item-enabled"({inputs:e}){return!e.disabled},"vira-menu-item-default-icon"({inputs:e}){return!e.iconOverride},"vira-menu-item-default-styles"({inputs:e}){return!e.disablePointerStyles}},cssVars:{"vira-menu-item-icon-gap":`3px`,"vira-menu-item-padding":`8px 12px 8px 0`},styles({hostClasses:e,cssVars:t}){return V`
            :host {
                display: flex;
                flex-shrink: 0;
                ${Bn};
                box-sizing: border-box;
                max-width: 100%;
                padding-left: calc(${t[`vira-menu-item-icon-gap`].value} * 2);
                gap: ${t[`vira-menu-item-icon-gap`].value};
                overflow: hidden;
                align-items: center;
                text-align: left;
            }

            ${e[`vira-menu-item-disabled`].selector}${e[`vira-menu-item-default-styles`].selector} {
                cursor: not-allowed;

                & .slot-wrapper,
                & ${Y} {
                    opacity: 0.3;
                    pointer-events: none;
                }
            }

            :host(:focus),
            :host(:active) {
                outline: none;
            }

            ${e[`vira-menu-item-enabled`].selector}${e[`vira-menu-item-default-styles`].selector} {
                cursor: pointer;

                &:host(:focus) {
                    background-color: ${q[`vira-form-selection-hover-color`].value};
                }

                &:host(:active) {
                    background-color: ${q[`vira-form-selection-active-color`].value};
                }
            }

            ${Y} {
                width: 16px;
                aspect-ratio: 1;
                align-items: center;
                justify-content: center;
            }

            ${e[`vira-menu-item-default-icon`].selector} {
                ${Y} {
                    visibility: hidden;
                }
            }

            ${e[`vira-menu-item-selected`].selector} ${Y} {
                visibility: visible;
            }

            .slot-wrapper {
                padding: ${t[`vira-menu-item-padding`].value};
                display: flex;
                flex-grow: 1;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
                min-width: 0;

                & > slot {
                    display: block;
                    flex-grow: 1;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    min-width: 0;
                }
            }
        `},init({state:e,updateState:t,host:n,inputs:r,dispatch:i,events:a}){n.setAttribute(`role`,`menuitem`),n.setAttribute(`tabindex`,r.disabled?`-1`:`0`),n.setAttribute(`aria-selected`,String(!!r.selected)),n.setAttribute(`aria-disabled`,String(!!r.disabled)),e.cleanupListeners?.();let o={};function s(e){o[e.type]||(r.disabled?(e.preventDefault(),e.stopPropagation()):e.type===`click`&&(r.keepOpenAfterInteraction&&e.stopPropagation(),ng.instanceOf(n.shadowRoot.querySelector(`slot`),HTMLSlotElement).assignedElements({flatten:!0}).forEach(t=>{if(t instanceof HTMLElement&&!e.composedPath().includes(t)){e.preventDefault(),o[e.type]=!0;let n=S1(t,`click`,e=>{e.stopPropagation()});e instanceof MouseEvent&&(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)?t.dispatchEvent(new MouseEvent(`click`,e)):t.click(),n(),delete o[e.type]}})))}let c=[S1(n,`click`,s),S1(n,`mousedown`,s),S1(n,`click`,e=>{o[e.type]||r.disabled||r.keepOpenAfterInteraction||i(new a.activate({detail:void 0}))},{capture:!0}),S1(n,`keydown`,e=>{e instanceof KeyboardEvent&&e.target===n&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),n.click())}),S1(n,`mouseenter`,()=>{r.disabled||n.focus()}),S1(n,`mouseleave`,()=>{r.disabled||n.blur()})];t({cleanupListeners(){c.forEach(e=>e())}})},cleanup({state:e,updateState:t}){e.cleanupListeners?.(),t({cleanupListeners:void 0})},render({inputs:e}){return U`
            ${e.hideIcon?P:U`
                      <${Y.assign({icon:e.iconOverride||Dr})}></${Y}>
                  `}
            <div class="slot-wrapper">
                <slot>&nbsp;</slot>
            </div>
        `}}),kr;{let e=kr||={};e.FullWidth=`full-width`,e.Left=`left`,e.Right=`right`,e.Mouse=`mouse`}var Ar={[kr.FullWidth]:!1,[kr.Left]:!0,[kr.Right]:!0,[kr.Mouse]:!1},jr=`data-pointer-anchored`,Mr=`data-touch`;function Nr(e,t){e.querySelector(`.popover-positioner`)?.toggleAttribute(jr,t)}var Pr=bQ()({tagName:`vira-popover-trigger`,state({host:e}){let t=new Re(e,{activateOnMouseUp:!0});return{isOpen:!1,navController:t,popoverManager:new At(t)}},slotNames:[`vira-popover-trigger-trigger`,`vira-popover-trigger-popover`],hostClasses:{"vira-popover-trigger-disabled"({inputs:e}){return!!e.isDisabled},"vira-popover-trigger-inside-focus"({inputs:e}){return!!e.useInsideFocus},"vira-popover-trigger-outside-focus"({inputs:e}){return!e.useInsideFocus},"vira-popover-trigger-context-menu"({inputs:e}){return e.trigger===Xe.ContextMenu},"vira-popover-trigger-fit-content"({inputs:e}){return Ar[e.popoverAnchor||kr.FullWidth]},"vira-popover-trigger-anchor-right"({inputs:e}){return e.popoverAnchor===kr.Right}},cssVars:{"vira-popover-trigger-offset-vertical":`0px`,"vira-popover-trigger-offset-left":`0px`,"vira-popover-trigger-offset-right":`0px`},styles({hostClasses:e,cssVars:t}){let n=V`
            position-area: block-end span-all;
            justify-self: end;
            margin-left: 0;
            max-width: min(500px, 100%);
        `;function r(e){return[e,{name:`vira-popover-viewport-right`,styles:n},{name:`vira-popover-upwards`,styles:V`
                        min-height: 0;
                    `,flipBlock:!0},{name:`${e.name}-upwards`,styles:V`
                        ${e.styles}
                        min-height: 0;
                    `,flipBlock:!0},{name:`vira-popover-viewport-right-upwards`,styles:V`
                        ${n}
                        min-height: 0;
                    `,flipBlock:!0}]}return V`
            :host {
                display: inline-flex;
                box-sizing: border-box;
                vertical-align: middle;
                position: relative;
                max-width: 100%;
            }

            .dropdown-wrapper {
                ${Mt};
                cursor: pointer;
                max-width: 100%;
                position: relative;
                flex-grow: 1;
                box-sizing: border-box;

                /* No transition back: leaving this state snaps to full size. */
                &[${N(Dt)}] {
                    scale: 0.92;
                    transition: scale ${$e.milliseconds}ms ease-out;
                }
            }

            ${e[`vira-popover-trigger-inside-focus`].selector} .dropdown-wrapper {
                ${Zt({renderInside:!0})}
            }
            ${e[`vira-popover-trigger-outside-focus`].selector} .dropdown-wrapper {
                ${Zt()}
            }

            .dropdown-trigger {
                box-sizing: border-box;
                height: 100%;
                ${Bn};
            }

            /** A left click does nothing with this trigger. */
            ${e[`vira-popover-trigger-context-menu`].selector} .dropdown-wrapper {
                cursor: default;
            }

            ${e[`vira-popover-trigger-disabled`].selector} {
                ${In}
                pointer-events: auto;
            }

            ${e[`vira-popover-trigger-disabled`].selector} .dropdown-wrapper {
                pointer-events: none;
            }

            ${vQ({selector:V`.popover-positioner`,fallbacks:r({name:`vira-popover-leftwards`,styles:V`
                        position-area: block-end span-inline-start;
                        margin-left: 0;
                    `})})}

            ${vQ({selector:V`
                    ${e[`vira-popover-trigger-anchor-right`].selector} .popover-positioner
                `,fallbacks:r({name:`vira-popover-rightwards`,styles:V`
                        position-area: block-end span-inline-end;
                        margin-left: ${t[`vira-popover-trigger-offset-left`].value};
                    `})})}

            .popover-positioner {
                pointer-events: none;
                box-sizing: border-box;
                flex-direction: column;
                align-items: stretch;

                margin-top: ${t[`vira-popover-trigger-offset-vertical`].value};
                /*
                    The positioner is invisible outside of its content, so this minimum only makes
                    it flip upwards when there is not much room below the trigger.
                */
                min-height: 200px;
                /*
                    Margins are not included in the percentage. The extra 4px keeps the popover off
                    the window's top or bottom edge.
                */
                max-height: calc(
                    100% - ${t[`vira-popover-trigger-offset-vertical`].value} - 4px
                );
                width: max-content;
                min-width: calc(
                    anchor-size(width) - ${t[`vira-popover-trigger-offset-left`].value} -
                        ${t[`vira-popover-trigger-offset-right`].value}
                );
                /*
                    Not limited to the room beside the trigger, so a popover that does not fit there
                    overflows it and moves on to the next position-try-fallbacks entry.
                */
                max-width: min(500px, 100vw);
                position-area: block-end span-inline-end;
                margin-left: ${t[`vira-popover-trigger-offset-left`].value};

                &:popover-open {
                    display: flex;
                }

                & > * {
                    pointer-events: auto;
                    max-width: 100%;
                }
            }

            ${e[`vira-popover-trigger-fit-content`].selector} .popover-positioner {
                min-width: 0;
            }

            ${e[`vira-popover-trigger-anchor-right`].selector} .popover-positioner {
                position-area: block-end span-inline-start;
                /* Repeated because the right anchor's base popover styles above reset every margin. */
                margin-top: ${t[`vira-popover-trigger-offset-vertical`].value};
                margin-left: 0;
            }

            .popover-positioner[${N(jr)}] {
                position-anchor: --vira-popover-pointer;
                min-width: 0;
            }

            /*
                Surrounds the pointer so the popover opens just past it. A popover under the
                pointer would get the release of the press that opened it as a click, which closes
                it or picks the menu item there.
            */
            .pointer-anchor {
                position: absolute;
                width: 2px;
                height: 2px;
                translate: -1px -1px;
                pointer-events: none;
                anchor-name: --vira-popover-pointer;

                /* Covers a fingertip, so the popover opens where the finger doesn't hide it. */
                &[${N(Mr)}] {
                    width: 64px;
                    height: 64px;
                    translate: -32px -32px;
                }
            }
        `},events:{navSelect:vY(),openChange:vY(),init:vY()},cleanup({state:e,updateState:t}){t({isOpen:!1}),e.popoverManager.destroy()},init({state:e,inputs:t,dispatch:n,events:r,host:i}){S1(i,`click`,n=>{let r=i.shadowRoot.querySelector(`.dropdown-wrapper`);t.keepOpenAfterInteraction||r&&n.composedPath().includes(r)||(n instanceof MouseEvent&&n.detail===0?Ke():!(n instanceof MouseEvent)||n.button!==0||qe(n))||e.popoverManager.hide()}),n(new r.init({detail:{navController:e.navController,popoverManager:e.popoverManager}}))},render({dispatch:e,events:t,state:n,inputs:r,updateState:i,host:a,slotNames:o,cssVars:s}){async function c(){await nf({milliseconds:0}),n.popoverManager.isOpen()||Nr(a.shadowRoot,!1)}return U`
            <button
                ?disabled=${!!r.isDisabled}
                class="dropdown-wrapper ${mJ({open:n.isOpen})}"
                role="listbox"
                aria-expanded=${n.isOpen}
                ${H(`pointerdown`,e=>{let t=a.shadowRoot.querySelector(`.pointer-anchor`);if(!(t instanceof HTMLElement)||n.popoverManager.isOpen())return;let r=ng.instanceOf(e.currentTarget,HTMLElement).getBoundingClientRect();t.style.left=`${e.clientX-r.left}px`,t.style.top=`${e.clientY-r.top}px`,t.toggleAttribute(Mr,e.pointerType===`touch`),Nr(a.shadowRoot,!0)})}
                ${H(`pointerup`,c)}
                ${H(`pointercancel`,c)}
                ${sZ(n.popoverManager,{trigger:r.isDisabled?!1:r.trigger??Xe.Mousedown,getPopover(){return ng.instanceOf(a.shadowRoot.querySelector(`.popover-positioner`),HTMLElement)},onNavSelect(i){r.keepOpenAfterInteraction||n.popoverManager.hide(),e(new t.navSelect({detail:i}))}})}
            >
                <div class="dropdown-trigger">
                    <slot name=${o[`vira-popover-trigger-trigger`]}></slot>
                </div>
                ${_X(r.popoverAnchor===kr.Mouse,U`
                        <span class="pointer-anchor"></span>
                    `)}
            </button>
            <div
                class="popover-positioner"
                popover="manual"
                style=${V`
                    ${s[`vira-popover-trigger-offset-vertical`].name}: ${r.popoverOffset?.vertical||0}px;
                    ${s[`vira-popover-trigger-offset-left`].name}: ${r.popoverOffset?.left||0}px;
                    ${s[`vira-popover-trigger-offset-right`].name}: ${r.popoverOffset?.right||0}px;
                `}
                ${H(`toggle`,()=>{let o=n.popoverManager.isOpen();o!==n.isOpen&&(o||Nr(a.shadowRoot,!1),i({isOpen:o}),e(new t.openChange({detail:o})),!o&&r.focusOnClose&&!r.isDisabled&&ng.instanceOf(a.shadowRoot.querySelector(`.dropdown-wrapper`),HTMLButtonElement).focus())})}
                ${H(Or.events.activate,()=>{r.keepOpenAfterInteraction||n.popoverManager.hide()})}
            >
                ${_X(n.isOpen,U`
                        <slot name=${o[`vira-popover-trigger-popover`]}></slot>
                    `)}
            </div>
        `}});function Fr({search:e,text:t}){let n=t.toLowerCase();return e.replaceAll(/\s/g,``).toLowerCase().split(``).reduce((e,t)=>e<0?e:n.indexOf(t,e)+1||-1,0)>=0}var Ir=V`
    ${Bn};
    text-align: left;
    color: ${K.colors[`vira-grey-foreground-placeholder`].foreground.value};
    padding: 8px 12px 4px calc(${Or.cssVars[`vira-menu-item-icon-gap`].value} * 2);
    font-weight: ${q[`vira-form-label-font-weight`].value};
`;function Lr(e){return`groupName`in e}var Rr;{let e=Rr||={};e.Round=`round`,e.Square=`square`}var zr;{let e=zr||={};e.Up=`up`,e.Down=`down`}var Br=24;function Vr(e,t){return{[zr.Up]:e.scrollTop,[zr.Down]:e.scrollHeight-e.clientHeight-e.scrollTop}[t]>=1}function Hr(e,t){let n=e.getBoundingClientRect().top;return t.map(t=>{let r=t.getBoundingClientRect(),i=r.top-n+e.scrollTop;return{top:i,bottom:i+r.height}})}function Ur(e,t,n){let r=Hr(e,t),i=r[0],a=r.at(-1);return!i||!a?Vr(e,n):{[zr.Up](){return(i.top+i.bottom)/2<e.scrollTop},[zr.Down](){return(a.top+a.bottom)/2>e.scrollTop+e.clientHeight}}[n]()}function Wr(e,t,n){let r=Hr(e,t),i=e.scrollHeight-e.clientHeight;return{[zr.Up](){let t=r.findLast(t=>t.top<e.scrollTop-1);return Math.max(0,t?.top??0)},[zr.Down](){let t=r.find(t=>t.bottom>e.scrollTop+e.clientHeight+1);return Math.min(i,(t?.bottom??1/0)-e.clientHeight)}}[n]()}function Gr({scrollArea:e,items:t,direction:n,itemsPerSecond:r}){function i(){e.scrollTop=Wr(e,t,n),Vr(e,n)||clearInterval(a)}let a=setInterval(i,1e3/r);return i(),()=>{clearInterval(a)}}var Kr=bQ()({tagName:`vira-menu`,state(){return{canScrollUp:!1,canScrollDown:!1,stopScrolling:void 0}},cleanup({state:e}){e.stopScrolling?.()},hostClasses:{"vira-menu-square"({inputs:e}){return e.cornerStyle===Rr.Square}},styles({hostClasses:e}){return V`
            :host {
                display: flex;
                flex-direction: column;
                max-width: 100%;
                max-height: 100%;
                overflow: hidden;
                z-index: 99;
                box-sizing: border-box;
                border-radius: ${q[`vira-form-radius`].value};
                background-color: ${q[`vira-form-background-color`].value};
                border: 1px solid ${q[`vira-form-border-color`].value};
                color: ${q[`vira-form-foreground-color`].value};
                ${zn.menuShadow}
            }

            ${e[`vira-menu-square`].selector} {
                border-radius: 0;
            }

            .scroll-area {
                min-height: 0;
                overflow-y: auto;
                overscroll-behavior: contain;
            }

            .scroll-area-content {
                display: flex;
                flex-direction: column;
            }

            .scroll-arrow {
                ${Bn};
                display: flex;
                flex-shrink: 0;
                justify-content: center;
                padding: 2px 0;

                &.hidden {
                    display: none;
                }

                &.down ${Y} {
                    transform: rotate(180deg);
                }
            }
        `},render({inputs:e,state:t,updateState:n,host:r}){function i(){return ng.instanceOf(r.shadowRoot.querySelector(`.scroll-area`),HTMLElement)}function a(){return ng.instanceOf(r.shadowRoot.querySelector(`slot`),HTMLSlotElement).assignedElements({flatten:!0})}function o(){n({canScrollUp:Ur(i(),a(),zr.Up),canScrollDown:Ur(i(),a(),zr.Down)})}function s(r,o){return U`
                <div
                    class=${mJ({"scroll-arrow":!0,[r]:!0,hidden:!o})}
                    aria-hidden="true"
                    ${H(`mouseenter`,()=>{t.stopScrolling?.(),n({stopScrolling:Gr({scrollArea:i(),items:a(),direction:r,itemsPerSecond:e.hoverScrollSpeed??Br})})})}
                    ${H(`mouseleave`,()=>{t.stopScrolling?.(),n({stopScrolling:void 0})})}
                    ${H(`mousedown`,e=>{e.preventDefault()})}
                    ${H(`click`,e=>{e.stopPropagation()})}
                >
                    <${Y.assign({icon:Yt.ChevronUp16})}></${Y}>
                </div>
            `}return U`
            ${s(zr.Up,t.canScrollUp)}
            <div
                class="scroll-area"
                ${H(`scroll`,()=>{o()})}
                ${mX(()=>{requestAnimationFrame(o)})}
            >
                <div
                    class="scroll-area-content"
                    ${mX(()=>{requestAnimationFrame(o)})}
                >
                    <slot>&nbsp;</slot>
                </div>
            </div>
            ${s(zr.Down,t.canScrollDown)}
        `}}),qr=Jt(Yt.ChevronUp16,24),Jr=bQ()({tagName:`vira-dropdown`,hostClasses:{"vira-dropdown-raw"({inputs:e}){return!!e.isRaw},"vira-dropdown-trigger-only"({inputs:e}){return!e.label&&!e.isReadonly},"vira-dropdown-readonly"({inputs:e}){return!!e.isReadonly}},testIds:[`hiddenOptionsHint`,`leadingIcon`,`placeholderOption`,`prefixText`,`searchInput`,`trigger`],cssVars:{"vira-dropdown-trigger-font-size":`inherit`,"vira-dropdown-trigger-font-weight":`inherit`},styles({hostClasses:e,cssVars:t}){return V`
            :host {
                display: inline-flex;
                vertical-align: middle;
                width: 224px;
                position: relative;
                max-width: 100%;
                min-height: ${Fn[jn.Medium]}px;
            }

            ${e[`vira-dropdown-raw`].selector} {
                width: auto;
            }

            ${e[`vira-dropdown-readonly`].selector} {
                min-height: auto;
            }

            ${Pr} {
                width: 100%;
            }

            .selection-display {
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }

            .option-label {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                max-width: 100%;
                vertical-align: bottom;
            }

            .option-icon {
                flex-shrink: 0;
            }

            .option-label-text {
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }

            .search-input {
                ${Mt};
                flex-grow: 1;
                min-width: 0;
                align-self: stretch;
                text-overflow: ellipsis;
                cursor: inherit;
                user-select: text;
                -webkit-user-select: text;
                outline: none;

                &::placeholder {
                    color: inherit;
                    opacity: 0.4;
                }
            }

            .open .search-input {
                cursor: text;
            }

            .dropdown-trigger:has(.search-input:focus-visible:not([disabled])) {
                position: relative;

                &::after {
                    ${Zt({elementBorderSize:`1px`,noNesting:!0})}
                }
            }

            .trigger-icon {
                align-self: flex-start;
                will-change: transform;
                transform: rotate(180deg);
                transition: transform
                    ${Ln[`vira-interaction-animation-duration`].value} linear;
            }

            .trigger-icon-wrapper {
                flex-grow: 1;
                display: flex;
                justify-content: flex-end;
            }

            .open .trigger-icon {
                transform: rotate(0);
            }

            .dropdown-trigger,
            .readonly-value {
                font-size: ${t[`vira-dropdown-trigger-font-size`].value};
                font-weight: ${t[`vira-dropdown-trigger-font-weight`].value};
            }

            .dropdown-trigger {
                ${Bn};
                border: 1px solid ${q[`vira-form-border-color`].value};
                height: 100%;
                width: 100%;
                box-sizing: border-box;
                display: flex;
                gap: 8px;
                text-align: left;
                align-items: center;
                min-height: ${Fn[jn.Medium]}px;
                padding: 0 3px 0 10px;
                border-radius: ${q[`vira-form-radius`].value};
                background-color: ${q[`vira-form-background-color`].value};
                color: ${q[`vira-form-foreground-color`].value};
            }

            ${e[`vira-dropdown-trigger-only`].selector} {
                /**
                 * On the host, rather than the trigger, so a consumer's \`height\` and \`min-height\` can
                 * shrink it.
                 */
                height: ${Fn[jn.Medium]}px;

                & .dropdown-trigger {
                    min-height: 0;
                }

                & .trigger-icon {
                    aspect-ratio: auto;
                    align-self: center;
                }
            }

            .dropdown-wrapper {
                display: flex;
                width: 100%;
            }

            .has-error .dropdown-trigger {
                border-color: ${q[`vira-form-error-color`].value};
            }

            ${e[`vira-dropdown-raw`].selector} {
                /** Overrides the trigger-only fixed height so a raw trigger fits its content. */
                height: auto;

                & .dropdown-trigger {
                    border: none;
                    background: none;
                    border-radius: 0;
                    padding: 0;
                    min-height: 0;
                    color: inherit;
                }

                & .has-error .dropdown-trigger {
                    color: ${q[`vira-form-error-color`].value};
                }

                & .trigger-icon-wrapper {
                    flex-grow: 0;
                }
            }

            .option-group-label {
                ${Ir};
            }

            .no-options,
            .placeholder-option,
            .hidden-options-hint {
                ${Bn};
                text-align: left;
                cursor: default;
                opacity: 0.6;
                /* Aligns with the label text of each ViraMenuItem, past its check icon. */
                padding: 8px 12px 8px
                    calc(${Or.cssVars[`vira-menu-item-icon-gap`].value} * 3 + 16px);
            }

            ${Or}.option-group-label {
                padding: 0 0 0 calc(${Or.cssVars[`vira-menu-item-icon-gap`].value} * 2);
                ${Or.cssVars[`vira-menu-item-padding`].name}: 8px 12px 4px 0;
                cursor: pointer;

                &:focus {
                    background-color: ${q[`vira-form-selection-hover-color`].value};
                }
            }

            .readonly-value {
                overflow-wrap: anywhere;
            }

            .using-placeholder {
                opacity: 0.4;
            }

            label {
                display: flex;
                flex-direction: column;
                justify-content: flex-start;
                gap: 2px;
                width: 100%;
                max-width: 100%;

                & .dropdown-label {
                    font-weight: ${q[`vira-form-label-font-weight`].value};
                    text-align: left;
                    flex-shrink: 0;
                    flex-wrap: wrap;
                }
            }
        `},events:{selectedValuesChange:vY(),openChange:vY()},state(){return{isOpen:!1,shouldSelectOnMouseUp:!1,pressedMenuItem:void 0,randomId:d1(32),searchText:``,navController:void 0,popoverManager:void 0}},render({state:e,inputs:t,dispatch:n,events:r,updateState:i,testIds:a,host:o}){let s=t.options.flatMap(e=>Lr(e)?e.options:[e]),c=yg(t.selected,e=>s.find(t=>t.value===e),M.isTruthy),l=t.icon?U`
                  <${Y.assign({icon:t.icon})}
                      ${xX(a.leadingIcon)}
                  ></${Y}>
              `:P,u=!c.length,d=t.selectionPrefix&&!u?U`
                      <span class="selected-label-prefix" ${xX(a.prefixText)}>
                          ${t.selectionPrefix}
                      </span>
                  `:P,f=u?t.placeholder||``:t.selectionLabel&&M.isString(t.selectionLabel)?t.selectionLabel:t.isMultiSelect&&c.length>1?`${c.length} Selected`:c[0]?.label||``;function p(e){return e.icon||e.labelTemplate?U`
                      <span class="option-label">
                          ${e.icon?U`
                                    <${Y.assign({icon:e.icon})}
                                        class="option-icon"
                                    ></${Y}>
                                `:P}
                          <span class="option-label-text">
                              ${e.labelTemplate??e.label}
                          </span>
                      </span>
                  `:e.label}let m=t.selectionLabel&&!u?t.selectionLabel:M.isLengthExactly(c,1)?p(c[0]):f;function h(e){let i=t.isMultiSelect?c.includes(e)?yg(c,e=>e.value,(t,n)=>n!==e):[...c.map(e=>e.value),e.value]:[e.value];n(new r.selectedValuesChange({detail:i}))}let g=e.searchText?yg(t.options,t=>Lr(t)?{...t,options:t.options.filter(t=>Fr({search:e.searchText,text:t.label}))}:t,t=>Lr(t)?!!t.options.length:Fr({search:e.searchText,text:t.label})):t.options,_=g.flatMap(e=>Lr(e)?e.options:[e]),ee=t.isSearchable?t.maxShownOptions??1/0:1/0,te=ee<_.length?yg(g,e=>{let t=(Lr(e)?e.options:[e]).slice(0,Math.max(ee,0));if(ee-=t.length,t.length)return Lr(e)?{...e,options:t}:e},M.isTruthy):g,ne=_.length-te.flatMap(e=>Lr(e)?e.options:[e]).length;function re(){let e=o.shadowRoot.querySelector(`.search-input`);return e instanceof HTMLInputElement?e:void 0}function ie(e){e.value=``,i({searchText:``})}function ae(e){let t=e.options.filter(e=>!e.disabled),i=t.every(e=>c.includes(e));n(new r.selectedValuesChange({detail:(i?c.filter(e=>!t.includes(e)):[...c,...t.filter(e=>!c.includes(e))]).map(e=>e.value)}))}let oe=te.flatMap(e=>{let n=(Lr(e)?e.options:[e]).map(e=>e.disabled?void 0:()=>{h(e)});return Lr(e)&&t.isMultiSelect?[()=>{ae(e)},...n]:n});function se(e){return e.composedPath().find(e=>e instanceof Or)}function ce(t){return function(e,t){return yg(e,(e,n)=>U`
                <${Or.assign({...e})}
                    ${t?C$(t,{disabled:e.disabled}):P}
                    ${H(`click`,async t=>{e.disabled?(t.stopImmediatePropagation(),t.preventDefault()):await e.onClick?.({event:t,index:n})})}
                >
                    ${e.content}
                </${Or}>
            `,(e,t)=>!t.hidden)}(t.map(e=>({content:p(e),onClick(){h(e)},disabled:e.disabled,selected:c.includes(e)})),e.navController)}let le=e.isOpen&&(!!_.length||!!t.noOptionsText),ue=U`
            <${Kr.assign({cornerStyle:Rr.Round,hoverScrollSpeed:t.menuHoverScrollSpeed})}
                slot=${Pr.slotNames[`vira-popover-trigger-popover`]}
                ${H(`mousedown`,e=>{i({pressedMenuItem:se(e)})})}
                ${H(`mouseup`,t=>{let n=se(t);(e.shouldSelectOnMouseUp||e.pressedMenuItem&&e.pressedMenuItem!==n)&&(n?oe[Array.from(TQ(t,Kr).querySelectorAll(Or.tagName)).indexOf(n)]:void 0)?.()})}
            >
                ${t.placeholder&&_.length?U`
                          <div
                              class="placeholder-option"
                              ${xX(a.placeholderOption)}
                              ${H(`mousedown`,e=>{e.preventDefault()})}
                              ${H(`click`,e=>{e.stopPropagation()})}
                          >
                              ${t.placeholder}
                          </div>
                      `:P}
                ${_.length?te.map(n=>Lr(n)?U`
                                    ${function(n){return t.isMultiSelect?U`
                      <${Or.assign({disablePointerStyles:!0,hideIcon:!0})}
                          class="option-group-label"
                          ${e.navController?C$(e.navController):P}
                          ${H(`click`,()=>{ae(n)})}
                      >
                          ${n.groupName}
                      </${Or}>
                  `:U`
                      <div class="option-group-label">${n.groupName}</div>
                  `}(n)} ${ce(n.options)}
                                `:ce([n])):U`
                          <div class="no-options">${t.noOptionsText}</div>
                      `}
                ${ne?U`
                          <div
                              class="hidden-options-hint"
                              ${xX(a.hiddenOptionsHint)}
                              ${H(`mousedown`,e=>{e.preventDefault()})}
                              ${H(`click`,e=>{e.stopPropagation()})}
                          >
                              ${t.hiddenOptionsText?.(ne)||`+${ne}, type to narrow your search`}
                          </div>
                      `:P}
            </${Kr}>
        `,de=U`
            <${Pr.assign({...t,keepOpenAfterInteraction:t.isMultiSelect,focusOnClose:!0,popoverOffset:{vertical:-1,right:24}})}
                ${H(Pr.events.init,e=>{i({navController:e.detail.navController,popoverManager:e.detail.popoverManager})})}
                ${H(Pr.events.openChange,t=>{e.isOpen!==t.detail&&n(new r.openChange({detail:t.detail})),i({isOpen:t.detail});let a=re();a&&(t.detail?a.focus():ie(a))})}
                ${H(`keydown`,t=>{let n=re(),r=t.key===`Backspace`||t.key.length===1&&t.key!==` `&&!t.ctrlKey&&!t.metaKey&&!t.altKey;n&&r&&(e.isOpen||ie(n),n.focus(),e.popoverManager?.show())})}
                ${H(`mouseup`,()=>{e.shouldSelectOnMouseUp&&i({shouldSelectOnMouseUp:!1})})}
            >
                <div
                    class="dropdown-trigger ${mJ({open:e.isOpen})}"
                    slot=${Pr.slotNames[`vira-popover-trigger-trigger`]}
                    id=${hJ(t.label?e.randomId:void 0)}
                    aria-label=${hJ(M.isString(t.label)&&t.label||void 0)}
                    ${sX(t.attributePassthrough)}
                    ${xX(a.trigger)}
                    ${H(`mousedown`,()=>{e.isOpen||i({shouldSelectOnMouseUp:!0})})}
                >
                    ${l}
                    ${t.isSearchable?U`
                              ${e.isOpen?P:d}
                              <input
                                  class="search-input"
                                  ${xX(a.searchInput)}
                                  tabindex="-1"
                                  autocomplete="off"
                                  spellcheck="false"
                                  aria-label=${hJ(M.isString(t.label)&&t.label||void 0)}
                                  ?disabled=${!!t.isDisabled}
                                  title=${hJ(u||e.isOpen?void 0:f)}
                                  placeholder=${e.isOpen&&!u?f:t.placeholder||``}
                                  .value=${e.isOpen?e.searchText:u?``:f}
                                  ${H(`mousedown`,t=>{e.isOpen&&t.stopPropagation()})}
                                  ${H(`input`,t=>{i({searchText:TQ(t,HTMLInputElement).value}),e.popoverManager?.show()})}
                                  ${H(`keydown`,n=>{if(e.isOpen){if(n.key===`ArrowDown`||n.key===`ArrowUp`)n.preventDefault(),e.navController?.navigate({direction:n.key===`ArrowDown`?i$.Down:i$.Up,allowWrapping:!1});else if(n.key===`Tab`&&!n.shiftKey){let e=Array.from(o.shadowRoot.querySelectorAll(Or.tagName)).find(e=>e.tabIndex>=0);e&&(n.preventDefault(),e.focus())}else if(n.key===`Enter`){let r=_.find(e=>!e.disabled);if(!r)return;n.preventDefault(),h(r),t.isMultiSelect?ie(TQ(n,HTMLInputElement)):e.popoverManager?.hide()}}})}
                              />
                          `:U`
                              <span
                                  class="selection-display ${mJ({"using-placeholder":u})}"
                                  title=${hJ(u?void 0:f)}
                              >
                                  ${d} ${m}
                              </span>
                          `}

                    <span class="trigger-icon-wrapper">
                        <${Y.assign({icon:t.triggerIcon||qr})}
                            class="trigger-icon"
                        ></${Y}>
                    </span>
                </div>
                ${le?ue:P}
            </${Pr}>
        `,fe=t.isReadonly?U`
                  <span class="readonly-value">${m}</span>
              `:de;return t.label?U`
                <label
                    for=${hJ(t.isReadonly?void 0:e.randomId)}
                    class=${mJ({"has-error":!!t.hasError})}
                >
                    <span class="dropdown-label">${t.label}</span>
                    ${fe}
                </label>
            `:U`
                <span
                    class="dropdown-wrapper ${mJ({"has-error":!!t.hasError})}"
                >
                    ${fe}
                </span>
            `}}),Yr=c1(uZ).map(e=>({value:e,label:e.toUpperCase()})),Xr=eX()({tagName:`vira-color-picker`,cssVars:{"vira-color-picker-swatch-width":{default:`100px`,syntax:o2.Length},"vira-color-picker-swatch-height":{default:`100px`,syntax:o2.Length}},state(){return{selectedFormatName:$n.get.lastFormat()||uZ.rgb,rawInput:void 0}},hostClasses:{"vira-color-picker-always-show"({inputs:e}){return!!e.alwaysShowPicker}},styles({cssVars:e,hostClasses:t}){return V`
            :host {
                display: inline-flex;
            }

            ${t[`vira-color-picker-always-show`].selector} {
                flex-direction: column;
                align-items: center;
                gap: 4px;
            }

            button {
                ${Mt}
                cursor: pointer;
                display: flex;
            }

            ${Pr} {
                width: 100%;
                height: 100%;
                box-sizing: border-box;
            }

            .swatch-wrapper {
                display: flex;
                flex-direction: column;
                gap: 4px;
                align-items: center;

                & ${Zn} {
                    width: ${e[`vira-color-picker-swatch-width`].value};
                    height: ${e[`vira-color-picker-swatch-height`].value};
                    box-sizing: border-box;
                }
            }

            .code-button {
                font-family: ${aZ[`vira-monospace`].value};
                font-size: 12px;
                color: #666;
                display: flex;
                justify-content: center;
                gap: 2px;
                align-items: center;

                & ${Y} {
                    width: 18px;
                    aspect-ratio: 1;
                }

                &:hover {
                    color: ${q[`vira-form-foreground-color`].value};
                }

                &:active {
                    color: dodgerblue;
                }
            }

            .picker {
                display: flex;
                flex-direction: column;
                gap: 4px;
                padding: 16px;
                background-color: ${q[`vira-form-background-color`].value};
                color: ${q[`vira-form-foreground-color`].value};
                border: 1px solid ${q[`vira-form-border-color`].value};
                border-radius: 8px;
            }

            .popover .picker {
                ${zn.menuShadow}
            }

            .raw-input-wrapper {
                text-align: left;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
                font-size: 12px;
                ${q[`vira-form-border-color`].name}: #ddd;
                color: #666;

                & ${Kn} {
                    flex-grow: 1;
                    width: unset;
                    color: inherit;
                    border: none;
                }
            }
        `},events:{colorChange:vY()},render({inputs:e,dispatch:t,events:n,state:r,updateState:i}){let a=iQ.isColor(e.color)?e.color:new iQ(e.color||`black`),o=fZ[r.selectedFormatName],s=M.isString(r.rawInput)?r.rawInput:a.toCss()[o.rawSyntax],c=U`
            <div class="raw-input-wrapper">
                <${Kn.assign({value:s})}
                    ${H(Kn.events.valueChange,e=>{let r=e.detail;i({rawInput:r}),iQ.isValidColorString(r)&&t(new n.colorChange({detail:r}))})}
                ></${Kn}>
                <button
                    class="code-button"
                    ${H(`click`,async()=>{await globalThis.navigator.clipboard.writeText(s)})}
                >
                    <${Y.assign({icon:Yt.Copy16,fitContainer:!0})}></${Y}>
                </button>
            </div>
        `,l=U`
            <button
                class="code-button"
                ${H(`click`,async()=>{await globalThis.navigator.clipboard.writeText(a.hexString)})}
            >
                <span>${a.hexString}</span>
                <${Y.assign({icon:Yt.Copy16,fitContainer:!0})}></${Y}>
            </button>
        `,u=U`
            <div class="swatch-wrapper">
                <${Zn.assign({backgroundColor:a})}></${Zn}>
                ${e.showHexValue?l:P}
            </div>
        `,d=U`
            <div class="picker">
                <${Jr.assign({options:Yr,selected:[r.selectedFormatName]})}
                    ${H(Jr.events.selectedValuesChange,e=>{let t=cg.isEnumValue(e.detail[0],uZ);t&&(i({selectedFormatName:t}),$n.set.lastFormat(t))})}
                ></${Jr}>
                ${c}
                <${Jn.assign({color:a,colorFormatName:r.selectedFormatName,showFormatName:!1})}
                    ${H(Jn.events.colorChange,e=>{t(new n.colorChange({detail:e.detail})),i({rawInput:void 0})})}
                ></${Jn}>
            </div>
        `;return e.alwaysShowPicker?U`
                ${u} ${d}
            `:U`
                <${Pr.assign({keepOpenAfterInteraction:!0})}>
                    <button
                        class="trigger"
                        slot=${Pr.slotNames[`vira-popover-trigger-trigger`]}
                        ${H(`mousedown`,()=>{let e=$n.get.lastFormat();e&&i({selectedFormatName:e})})}
                    >
                        ${u}
                    </button>
                    <div
                        class="popover"
                        slot=${Pr.slotNames[`vira-popover-trigger-popover`]}
                    >
                        ${d}
                    </div>
                </${Pr}>
            `}}),Zr={value:V`transparent`};function Qr(e){let t=On[e][`behind-bg`],n=On[e].foreground,r=On[e][`on-self`];return{[Nn.Standard]:{idle:{backgroundColor:t[W.NonBodyText].background,textColor:t[W.NonBodyText].foreground,borderColor:t[W.BodyText].background},hover:{backgroundColor:t[W.Header].background,textColor:t[W.Header].foreground,borderColor:t[W.BodyText].background},active:{backgroundColor:t[W.BodyText].background,textColor:t[W.BodyText].foreground,borderColor:t[W.BodyText].background}},[Nn.Subtle]:{idle:{backgroundColor:Zr,textColor:n[W.NonBodyText].foreground,borderColor:Zr},hover:{backgroundColor:r[W.BodyText].background,textColor:r[W.BodyText].foreground,borderColor:r[W.BodyText].foreground},active:{backgroundColor:r[W.NonBodyText].background,textColor:r[W.NonBodyText].foreground,borderColor:r[W.NonBodyText].foreground}}}}var $r={[Nn.Standard]:{idle:{backgroundColor:K.colors[dQ].foreground,textColor:K.colors[dQ].background,borderColor:K.colors[dQ].foreground},hover:{backgroundColor:K.colors[`vira-grey-behind-bg-non-body`].background,textColor:K.colors[`vira-grey-behind-bg-non-body`].foreground,borderColor:K.colors[dQ].foreground},active:{backgroundColor:K.colors[`vira-grey-behind-bg-body`].background,textColor:K.colors[`vira-grey-behind-bg-body`].foreground,borderColor:K.colors[dQ].foreground}},[Nn.Subtle]:{idle:{backgroundColor:Zr,textColor:K.colors[dQ].foreground,borderColor:Zr},hover:{backgroundColor:K.colors[`vira-grey-on-self-body`].background,textColor:K.colors[`vira-grey-on-self-body`].foreground,borderColor:K.colors[`vira-grey-on-self-body`].foreground},active:{backgroundColor:K.colors[`vira-grey-on-self-non-body`].background,textColor:K.colors[`vira-grey-on-self-non-body`].foreground,borderColor:K.colors[`vira-grey-on-self-non-body`].foreground}}},Di={[Nn.Standard]:{idle:{backgroundColor:K.colors[dQ].background,textColor:K.colors[dQ].foreground,borderColor:q[`vira-form-border-color`]},hover:{backgroundColor:K.colors[`vira-grey-behind-fg-small-body`].background,textColor:K.colors[`vira-grey-behind-fg-small-body`].foreground,borderColor:q[`vira-form-border-color`]},active:{backgroundColor:K.colors[`vira-grey-behind-fg-body`].background,textColor:K.colors[`vira-grey-behind-fg-body`].foreground,borderColor:q[`vira-form-border-color`]}},[Nn.Subtle]:Qr($t.grey)[Nn.Subtle]},Oi={[Nn.Standard]:{idle:{backgroundColor:K.colors[`vira-grey-behind-fg-small-body`].background,textColor:K.colors[`vira-grey-behind-fg-small-body`].foreground,borderColor:K.colors[`vira-grey-behind-fg-small-body`].background},hover:{backgroundColor:K.colors[`vira-grey-behind-fg-body`].background,textColor:K.colors[`vira-grey-behind-fg-body`].foreground,borderColor:K.colors[`vira-grey-behind-fg-body`].background},active:{backgroundColor:K.colors[`vira-grey-behind-fg-non-body`].background,textColor:K.colors[`vira-grey-behind-fg-non-body`].foreground,borderColor:K.colors[`vira-grey-behind-fg-non-body`].background}},[Nn.Subtle]:Qr($t.grey)[Nn.Subtle]},ki=bQ()({tagName:`vira-button`,hostClasses:{"vira-button-size-large"({inputs:e}){return e.buttonSize===jn.Large},"vira-button-size-medium"({inputs:e}){return!e.buttonSize||e.buttonSize===jn.Medium},"vira-button-size-small"({inputs:e}){return e.buttonSize===jn.Small},"vira-button-emphasis-standard"({inputs:e}){return!e.buttonEmphasis||e.buttonEmphasis===Nn.Standard},"vira-button-emphasis-subtle"({inputs:e}){return e.buttonEmphasis===Nn.Subtle},...bg(tt(kn),e=>{let t=kn[e];return{key:`vira-button-color-${t}`,value({inputs:n}){return n.color===e||n.color===t}}},{useRequired:!0}),"vira-button-color-plain"({inputs:e}){return!e.color||e.color===J.Plain},"vira-button-color-neutral"({inputs:e}){return e.color===J.Neutral},"vira-button-color-muted"({inputs:e}){return e.color===J.Muted},...bg(An,e=>({key:`vira-button-color-${e}`,value({inputs:t}){return t.color===e}}),{useRequired:!0}),"vira-button-disabled"({inputs:e}){return!!e.isDisabled},"vira-button-icon-only"({inputs:e}){return!e.text&&(!!e.icon||!!e.rightSideIcon)},"vira-button-truncate-on-overflow"({inputs:e}){return!!e.truncateOnOverflow}},cssVars:{"vira-button-text-color":`transparent`,"vira-button-background-color":`transparent`,"vira-button-border-color":`transparent`,"vira-button-hover-text-color":`transparent`,"vira-button-hover-background-color":`transparent`,"vira-button-hover-border-color":`transparent`,"vira-button-active-text-color":`transparent`,"vira-button-active-background-color":`transparent`,"vira-button-active-border-color":`transparent`,"vira-button-disabled-text-color":K.colors[`vira-disabled`].foreground.value,"vira-button-disabled-background-color":K.colors[`vira-disabled`].background.value,"vira-button-disabled-border-color":K.colors[`vira-disabled`].background.value,"vira-button-border-width":`1px`,"vira-button-border-radius":q[`vira-form-radius`].value},styles({hostClasses:e,cssVars:t}){function n({variantSelector:e,emphasisSelector:n,colors:r}){return V`
                ${e}${n} {
                    ${t[`vira-button-background-color`].name}: ${r.idle.backgroundColor.value};
                    ${t[`vira-button-text-color`].name}: ${r.idle.textColor.value};
                    ${t[`vira-button-border-color`].name}: ${r.idle.borderColor.value};

                    ${t[`vira-button-hover-background-color`].name}: ${r.hover.backgroundColor.value};
                    ${t[`vira-button-hover-text-color`].name}: ${r.hover.textColor.value};
                    ${t[`vira-button-hover-border-color`].name}: ${r.hover.borderColor.value};

                    ${t[`vira-button-active-background-color`].name}: ${r.active.backgroundColor.value};
                    ${t[`vira-button-active-text-color`].name}: ${r.active.textColor.value};
                    ${t[`vira-button-active-border-color`].name}: ${r.active.borderColor.value};
                }
            `}return V`
            :host {
                cursor: pointer;
                display: inline-flex;
                position: relative;
                vertical-align: middle;
                align-items: center;
                box-sizing: border-box;
                ${Bn};
                ${q[`vira-form-focus-outline-color`].name}: ${q[`vira-form-accent-primary-hover-color`].value}
            }

            ${N(Mn.map(t=>V`
                    ${e[`vira-button-size-${t}`].selector} {
                        font-size: ${q[`vira-form-${t}-text-size`].value};

                        button {
                            min-block-size: ${Fn[t]}px;
                            padding-block: 2px;
                            padding-inline: ${q[`vira-form-${t}-text-size`].value};
                        }

                        &${e[`vira-button-icon-only`].selector} {
                            min-inline-size: ${Fn[t]}px;
                        }
                    }
                `).join(`
`))}
            ${N(Pn.flatMap(t=>{let r=e[`vira-button-emphasis-${t}`].selector,i=tt(kn).map(i=>{let a=kn[i],o=Qr(a)[t];return n({variantSelector:e[`vira-button-color-${a}`].selector,emphasisSelector:r,colors:o})}),a=n({variantSelector:e[`vira-button-color-plain`].selector,emphasisSelector:r,colors:$r[t]}),o=n({variantSelector:e[`vira-button-color-neutral`].selector,emphasisSelector:r,colors:Di[t]}),s=n({variantSelector:e[`vira-button-color-muted`].selector,emphasisSelector:r,colors:Oi[t]}),c=An.map(i=>{let a=Qr(i)[t];return n({variantSelector:e[`vira-button-color-${i}`].selector,emphasisSelector:r,colors:a})});return[...i,a,o,s,...c]}).join(`
`))}

            button {
                ${Mt};
                flex-shrink: 0;
                position: relative;
                cursor: pointer;

                width: 100%;
                height: 100%;

                border-width: ${t[`vira-button-border-width`].value};
                border-style: solid;
                border-color: ${t[`vira-button-border-color`].value};

                box-sizing: border-box;
                display: inline-flex;
                justify-content: safe center;
                align-items: center;

                border-radius: ${t[`vira-button-border-radius`].value};

                background-color: ${t[`vira-button-background-color`].value};
                color: ${t[`vira-button-text-color`].value};

                ${Zt({elementBorderSize:t[`vira-button-border-width`]})}
            }

            :host(:hover) button,
            & button:hover {
                background-color: ${t[`vira-button-hover-background-color`].value};
                color: ${t[`vira-button-hover-text-color`].value};
                border-color: ${t[`vira-button-hover-border-color`].value};
            }

            :host(:active) button,
            & button:active {
                background-color: ${t[`vira-button-active-background-color`].value};
                color: ${t[`vira-button-active-text-color`].value};
                border-color: ${t[`vira-button-active-border-color`].value};
            }

            .empty-text {
                width: 0;
                overflow: hidden;
            }

            .text-template {
                min-width: 0;
                overflow: hidden;
                text-overflow: ellipsis;
                word-break: keep-all;
                overflow-wrap: normal;
            }

            ${e[`vira-button-truncate-on-overflow`].selector} .text-template {
                white-space: nowrap;
            }

            button ${Y} + .text-template,
            button .text-template + ${Y} {
                margin-left: 8px;
            }

            ${Y} {
                flex-shrink: 0;
                height: 0;
                display: flex;
                align-items: center;
            }

            ${e[`vira-button-disabled`].selector} {
                cursor: not-allowed;

                & button {
                    pointer-events: none;
                    color: ${t[`vira-button-disabled-text-color`].value};
                    background-color: ${t[`vira-button-disabled-background-color`].value};
                    border-color: ${t[`vira-button-disabled-border-color`].value};
                }

                &${e[`vira-button-emphasis-subtle`].selector} button {
                    color: ${K.colors[`vira-disabled`].foreground.value};
                    background-color: transparent;
                    border-color: transparent;
                }
            }

            ${e[`vira-button-icon-only`].selector} {
                button {
                    padding: 0;
                }
            }
        `},render({inputs:e}){let t=e.text?U`
                  <span class="text-template">${e.text}</span>
              `:U`
                  <span class="empty-text">&nbsp;</span>
              `,n=[e.icon?U`
                      <${Y.assign({icon:e.icon})}></${Y}>
                  `:P,t,e.rightSideIcon?U`
                      <${Y.assign({icon:e.rightSideIcon})}></${Y}>
                  `:P];return U`
            <button ?disabled=${e.isDisabled}><slot>${n}</slot></button>
        `}}),Ai;{let e=Ai||={};e.Error=`error`,e.Success=`success`}var ji=bQ()({tagName:`vira-card`,hostClasses:{"vira-card-error"({inputs:e}){return e.cardState===Ai.Error},"vira-card-success"({inputs:e}){return e.cardState===Ai.Success}},cssVars:{"vira-card-border":V`1px solid ${q[`vira-form-border-color`].value}`,"vira-card-padding":`20px`},styles({hostClasses:e,cssVars:t}){return V`
            :host {
                display: block;
                border: ${t[`vira-card-border`].value};
                border-radius: ${q[`vira-form-wrapper-radius`].value};
                padding: ${t[`vira-card-padding`].value};
            }

            ${e[`vira-card-error`].selector} {
                border-color: ${q[`vira-form-error-color`].value};
            }
            ${e[`vira-card-success`].selector} {
                border-color: ${q[`vira-form-success-color`].value};
            }
        `},render(){return U`
            <slot></slot>
        `}}),Mi=Ft({name:`Loader`,svg:`
<svg
  class="lucide lucide-loader"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 2v4" />
  <path d="m16.2 7.8 2.9-2.9" />
  <path d="M18 12h4" />
  <path d="m16.2 16.2 2.9 2.9" />
  <path d="M12 18v4" />
  <path d="m4.9 19.1 2.9-2.9" />
  <path d="M2 12h4" />
  <path d="m4.9 4.9 2.9 2.9" />
</svg>
`}),Ni=function({name:e,svgTemplate:t}){return{name:e,svgTemplate:t}}({name:`LoaderAnimated24Icon`,svgTemplate:U`
        <style>
            ${V`
    @keyframes loader-animated-spin {
        from {
            transform: rotate(0deg);
        }
        to {
            transform: rotate(360deg);
        }
    }

    svg {
        width: 24px;
        height: 24px;
        animation: ${Ln[`vira-extended-animation-duration`].value} linear
            loader-animated-spin infinite;
    }
`}
        </style>
        ${Mi.svgTemplate}
    `}),Pi=new WeakMap;function Fi(e,t){let n=tt(t).map(e=>{if(t[e])return`${Nt[e].name}: ${String(t[e])};`}).filter(M.isTruthy).join(` `);return hg(hg(Pi,e,()=>new Map),n,()=>{let t=V`
            ${N(n)}
            display: inline-flex;
            vertical-align: middle;
        `;return{...e,svgTemplate:U`
                <div style=${t}>${e.svgTemplate}</div>
            `}})}var Ii=Ft({name:`ArrowDownWideNarrow`,svg:`
<svg
  class="lucide lucide-arrow-down-wide-narrow"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m3 16 4 4 4-4" />
  <path d="M7 20V4" />
  <path d="M11 4h10" />
  <path d="M11 8h7" />
  <path d="M11 12h4" />
</svg>
`}),Li=Ft({name:`ArrowUpNarrowWide`,svg:`
<svg
  class="lucide lucide-arrow-up-narrow-wide"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m3 8 4-4 4 4" />
  <path d="M7 4v16" />
  <path d="M11 12h4" />
  <path d="M11 16h7" />
  <path d="M11 20h10" />
</svg>
`}),Ri=Ft({name:`ChevronsUpDown`,svg:`
<svg
  class="lucide lucide-chevrons-up-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m7 15 5 5 5-5" />
  <path d="m7 9 5-5 5 5" />
</svg>
`}),zi=Ft({name:`CircleCheck`,svg:`
<svg
  class="lucide lucide-circle-check"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <path d="m16 9-5.5 5.5L8 12" />
</svg>
`}),Bi=Ft({name:`CircleExclamationPoint`,svg:`
<svg
  class="lucide lucide-circle-exclamation-point"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="10" />
  <line x1="12" x2="12" y1="8" y2="12" />
  <line x1="12" x2="12.01" y1="16" y2="16" />
</svg>
`}),Vi=Ft({name:`FileSearch`,svg:`
<svg
  class="lucide lucide-file-search"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z" />
  <path d="M14 2v5a1 1 0 0 0 1 1h5" />
  <circle cx="11.5" cy="14.5" r="2.5" />
  <path d="M13.3 16.3 15 18" />
</svg>
`}),Hi=Ft({name:`SlidersHorizontal`,svg:`
<svg
  class="lucide lucide-sliders-horizontal"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 5H3" />
  <path d="M12 19H3" />
  <path d="M14 3v4" />
  <path d="M16 17v4" />
  <path d="M21 12h-9" />
  <path d="M21 19h-5" />
  <path d="M21 5h-7" />
  <path d="M8 10v4" />
  <path d="M8 12H3" />
</svg>
`}),Ui=Ft({name:`Star`,svg:`
<svg
  class="lucide lucide-star"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
</svg>
`}),Wi=bQ()({tagName:`vira-checkbox`,slotNames:[`vira-checkbox-label`],state(){return{hasSlottedLabel:!1}},hostClasses:{"vira-checkbox-horizontal"({inputs:e}){return!!e.useHorizontalLabel},"vira-checkbox-filled-checked"({inputs:e}){return!!e.fillWhenChecked},"vira-checkbox-filled-unchecked"({inputs:e}){return!!e.fillWhenUnchecked}},styles({hostClasses:e}){return V`
            :host {
                display: inline-flex;
            }

            .custom-checkbox {
                height: 20px;
                aspect-ratio: 1;
                box-sizing: border-box;
            }

            ${Y} {
                width: 100%;
                height: 100%;
                box-sizing: border-box;
                ${Nt[`vira-icon-stroke-width`].name}: 2px;
                opacity: 0;
                /*
                    Each click swaps the icon's svg. When the pressed element is swapped out,
                    WebKit leaves :active stuck on the checkbox after the mouse leaves.
                */
                pointer-events: none;
            }

            ${e[`vira-checkbox-filled-checked`].selector} {
                & .custom-checkbox.checked:not(.disabled) {
                    color: ${q[`vira-form-background-color`].value};
                    background-color: ${q[`vira-form-accent-primary-color`].value};
                }

                label {
                    &:not(.disabled):hover .custom-checkbox.checked {
                        background-color: ${q[`vira-form-accent-primary-hover-color`].value};
                    }

                    &:not(.disabled):active .custom-checkbox.checked {
                        background-color: ${q[`vira-form-accent-primary-active-color`].value};
                    }
                }
            }
            ${e[`vira-checkbox-filled-unchecked`].selector} {
                & .custom-checkbox:not(.checked):not(.disabled) {
                    color: ${q[`vira-form-background-color`].value};
                    background-color: ${q[`vira-form-error-color`].value};
                }

                label {
                    &:not(.disabled):hover .custom-checkbox:not(.checked) {
                        background-color: ${q[`vira-form-error-hover-color`].value};
                    }

                    &:not(.disabled):active .custom-checkbox:not(.checked) {
                        background-color: ${q[`vira-form-error-active-color`].value};
                    }
                }
            }

            label {
                display: inline-flex;
                flex-direction: column;
                align-items: flex-start;
                gap: 4px;

                &.disabled {
                    cursor: not-allowed;
                }

                & .label-text {
                    cursor: pointer;
                    font-weight: ${q[`vira-form-label-font-weight`].value};

                    &.empty {
                        display: none;
                    }
                }

                &:not(.disabled):hover .custom-checkbox {
                    background-color: ${q[`vira-form-selection-hover-color`].value};
                }
                &:not(.disabled):active .custom-checkbox {
                    background-color: ${q[`vira-form-selection-active-color`].value};
                }
            }

            /* The visible custom box */
            .custom-checkbox {
                flex-shrink: 0;
                border: 1px solid ${q[`vira-form-border-color`].value};
                color: ${q[`vira-form-foreground-color`].value};
                border-radius: ${q[`vira-form-radius`].value};
                display: inline-block;
                position: relative;
                cursor: pointer;

                ${Zt({elementBorderSize:`1px`})}

                &.checked,
                &.blocked {
                    & ${Y} {
                        opacity: 1;
                    }
                }

                &.blocked {
                    color: ${q[`vira-form-error-color`].value};
                    border-color: ${q[`vira-form-error-color`].value};
                }

                &.error {
                    border-color: ${q[`vira-form-error-color`].value};
                }

                &.disabled {
                    pointer-events: none;
                    color: ${K.colors[`vira-disabled`].foreground.value};
                    background-color: ${K.colors[`vira-disabled`].background.value};
                    border-color: ${K.colors[`vira-disabled`].background.value};
                }
            }

            ${e[`vira-checkbox-horizontal`].selector} label {
                flex-direction: row-reverse;
                align-items: center;
                gap: 8px;

                & .label-text {
                    padding-block: calc((20px - 1em) / 2);
                }
            }
        `},events:{valueChange:vY(),nullableValueChange:vY()},render({inputs:e,dispatch:t,events:n,slotNames:r,state:i,updateState:a}){function o(){e.isDisabled||(e.allowBlocked?t(new n.nullableValueChange({detail:e.value==null||!e.value&&null})):t(new n.valueChange({detail:!e.value})))}let s=!!e.label||i.hasSlottedLabel,c=!!e.isIndeterminate,l=!c&&!!e.allowBlocked&&e.value===!1,u=c||e.allowBlocked&&e.value==null?`mixed`:e.value?`true`:`false`,d=U`
            <span
                class="label-text ${mJ({empty:!s})}"
                ${sX(e.attributePassthrough?.text)}
                style=${hJ(e.stylePassthrough?.text)}
            >
                <slot
                    name=${r[`vira-checkbox-label`]}
                    ${H(`slotchange`,e=>{a({hasSlottedLabel:!!TQ(e,HTMLSlotElement).assignedNodes().length})})}
                >
                    ${e.label}
                </slot>
            </span>
        `;return U`
            <label
                class=${mJ({disabled:!!e.isDisabled})}
                ${sX(e.attributePassthrough?.label)}
                style=${hJ(e.stylePassthrough?.label)}
                ${H(`mousedown`,o)}
            >
                ${d}
                <span
                    class="custom-checkbox ${mJ({checked:!!e.value||c,blocked:l,disabled:!!e.isDisabled,error:!!e.hasError})}"
                    role="checkbox"
                    aria-label=${hJ(M.isString(e.label)&&e.label||void 0)}
                    aria-checked=${u}
                    aria-disabled=${e.isDisabled?`true`:`false`}
                    tabindex=${e.isDisabled?`-1`:`0`}
                    ${sX(e.attributePassthrough?.[`custom-checkbox`])}
                    style=${hJ(e.stylePassthrough?.[`custom-checkbox`])}
                    ${function(e){return H(`keydown`,async t=>{let n=t.code.toLowerCase();(n.includes(`enter`)||n.includes(`return`)||n===`space`)&&(t.stopImmediatePropagation(),t.preventDefault(),await e())})}(o)}
                >
                    <${Y.assign({icon:c?Yt.Minus16:l?Yt.X16:Yt.Check16,fitContainer:!0})}
                        ${sX(e.attributePassthrough?.[Y.tagName])}
                        style=${hJ(e.stylePassthrough?.[Y.tagName])}
                    ></${Y}>
                </span>
            </label>
        `}}),Gi=bQ()({tagName:`vira-collapsible-wrapper`,state(){return{contentHeight:0,contentWidth:0,isContentHidden:!1,collapsingElement:void 0}},hostClasses:{"vira-collapsible-wrapper-expand-on-print"({inputs:e}){return!!e.expandOnPrint}},slotNames:[`vira-collapsible-wrapper-header`],styles({hostClasses:e}){return V`
            :host {
                display: flex;
                flex-direction: column;
                max-width: 100%;
                box-sizing: border-box;
            }

            .header-wrapper {
                ${Mt};
                cursor: pointer;
            }

            .content-wrapper,
            .collapsing-element {
                display: flex;
                flex-direction: column;
                box-sizing: border-box;
            }

            .collapsing-element {
                transition: height ${Ln[`vira-pretty-animation-duration`].value};
                overflow: hidden;

                &.collapsed {
                    ${Bn}
                }
            }

            .content-wrapper.hidden-content {
                display: none;
            }

            @media print {
                :host(.${e[`vira-collapsible-wrapper-expand-on-print`].name})
                    .collapsing-element {
                    height: auto !important;
                    overflow: visible !important;
                    transition: none !important;

                    & .content-wrapper.hidden-content {
                        display: flex !important;
                    }
                }
            }
        `},events:{expandChange:vY()},render({state:e,slotNames:t,updateState:n,dispatch:r,events:i,inputs:a}){a.expanded&&e.isContentHidden?n({isContentHidden:!1}):!a.expanded&&!e.isContentHidden&&e.contentHeight&&!e.collapsingElement?.clientHeight&&n({isContentHidden:!0});let o=e.isContentHidden?V`
                  width: ${e.contentWidth}px;
                  max-width: 100%;
              `:V``,s=e.isContentHidden?U`
                  <div class="content-wrapper hidden-content">
                      <slot></slot>
                  </div>
              `:U`
                  <div
                      ${mX(({contentRect:e})=>{n({contentHeight:e.height,contentWidth:e.width})})}
                      class="content-wrapper"
                  >
                      <slot></slot>
                  </div>
              `,c=a.expanded?V`
                  height: ${e.contentHeight}px;
                  ${o}
              `:V`
                  height: 0;
                  ${o}
              `;return U`
            <button
                class="header-wrapper"
                ${H(`click`,()=>{r(new i.expandChange({detail:!a.expanded}))})}
            >
                <slot name=${t[`vira-collapsible-wrapper-header`]}>Header</slot>
            </button>

            <div
                class="collapsing-element ${mJ({collapsed:!a.expanded})}"
                style=${c}
                disabled="disabled"
                ${uX(e=>{n({collapsingElement:ng.instanceOf(e,HTMLDivElement)})})}
                ${H(`transitionend`,e=>{e.propertyName===`height`&&e.target===e.currentTarget&&!a.expanded&&n({isContentHidden:!0})})}
            >
                ${s}
            </div>
        `}}),Ki=bQ()({tagName:`vira-collapsible-card`,testIds:[`openCaret`],events:{expandToggle:vY()},state({inputs:e}){return{isExpanded:!!e.startExpanded}},hostClasses:{"vira-collapsible-card-expanded"({state:e}){return e.isExpanded},"vira-collapsible-card-expansion-blocked"({inputs:e}){return!!e.blockExpansion},"vira-collapsible-card-card-styles"({inputs:e}){return!e.rawCollapsible}},cssVars:{"vira-collapsible-card-content-gap":`16px`},styles({hostClasses:e,cssVars:t}){return V`
            :host {
                display: inline-flex;
                max-width: 100%;
                box-sizing: border-box;
                overflow: hidden;
            }

            ${e[`vira-collapsible-card-expanded`].selector} .open-caret {
                transform: rotate(180deg);
            }

            ${Gi} {
                flex-grow: 1;
                max-width: 100%;
            }

            ${e[`vira-collapsible-card-card-styles`].selector} {
                border-radius: ${q[`vira-form-wrapper-radius`].value};

                & ${Gi} {
                    border: 1px solid ${q[`vira-form-border-color`].value};
                    border-radius: ${q[`vira-form-wrapper-radius`].value};
                }

                & .card-header {
                    padding: 6px 12px;
                }

                & .card-content {
                    padding: 6px 12px 6px 12px;
                }
            }

            ${e[`vira-collapsible-card-expansion-blocked`].selector} {
                & .header-wrapper {
                    cursor: default;
                }
            }

            .card-header {
                font-weight: ${aZ[`vira-font-weight-bold`].value};
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;

                & .header-filler {
                    flex-grow: 1;
                }
            }

            .card-content {
                display: flex;
                flex-direction: column;
                align-items: stretch;
                gap: ${t[`vira-collapsible-card-content-gap`].value};
                overflow-x: auto;
                overflow-y: hidden;
            }

            @media print {
                ${Gi} {
                    border: none !important;
                }

                .card-header {
                    padding: 6px 0 !important;
                }

                .card-content {
                    overflow: visible !important;
                    padding: 6px 0 12px 0 !important;
                }

                .open-caret {
                    display: none;
                }
            }
        `},slotNames:[`vira-collapsible-card-header`],render({inputs:e,slotNames:t,state:n,updateState:r,testIds:i,dispatch:a,events:o}){e.blockExpansion&&r({isExpanded:!0});let s=U`
            <div class="card-content">
                <slot></slot>
            </div>
        `,c=e.hideHeader?P:U`
                  <div class="card-header">
                      <slot name=${t[`vira-collapsible-card-header`]}>
                          <div class="header-filler"></div>
                      </slot>

                      ${e.blockExpansion?P:U`
                                <${Y.assign({icon:Yt.ChevronUp16,fitContainer:!0})}
                                    ${xX(i.openCaret)}
                                    class="open-caret"
                                ></${Y}>
                            `}
                  </div>
              `;return U`
            <${Gi.assign({expanded:n.isExpanded,expandOnPrint:e.expandOnPrint??!1})}
                ${H(Gi.events.expandChange,t=>{t.stopImmediatePropagation(),e.blockExpansion||(r({isExpanded:t.detail}),a(new o.expandToggle({detail:t.detail})))})}
            >
                <div
                    class="header-wrapper"
                    slot=${Gi.slotNames[`vira-collapsible-wrapper-header`]}
                >
                    ${c}
                </div>
                ${s}
            </${Gi}>
        `}}),qi=[`pagehide`,`pageshow`,`popstate`],Ji=30,Yi=bQ()({tagName:`vira-drawer`,events:{drawerClose:vY()},state(){return{dialogElement:void 0,contentElement:void 0,previousOpenValue:void 0,cleanupListeners:void 0,isDragging:!1,dragStartY:0,dragCurrentY:0}},cleanup({state:e}){e.cleanupListeners?.()},hostClasses:{"vira-drawer-dragging"({state:e}){return e.isDragging},"vira-drawer-no-content-padding"({inputs:e}){return!!e.noContentPadding}},slotNames:[`vira-drawer-drawer-title`],cssVars:{"vira-drawer-backdrop-filter":`blur(3px)`,"vira-drawer-max-height":`80dvh`},styles({cssVars:e,hostClasses:t}){return V`
            :host {
                display: contents;
            }

            ${t[`vira-drawer-dragging`].selector} {
                ${Bn};
            }

            h1 {
                ${jt};
            }

            dialog {
                ${oQ(K.colors[dQ])}
                border: none;
                padding: 0;
                overflow: hidden;
                position: fixed;
                inset: auto 0 0 0;
                margin: 0;
                width: 100%;
                max-width: 100%;
                max-height: ${e[`vira-drawer-max-height`].value};
                border-radius: 16px 16px 0 0;
                ${zn.modal}
                transition: transform ${Ln[`vira-pretty-animation-duration`].value} ease;

                &[open] {
                    display: flex;
                    flex-direction: column;
                }

                &::backdrop {
                    background: ${q[`vira-form-modal-backdrop-color`].value};
                    backdrop-filter: ${e[`vira-drawer-backdrop-filter`].value};
                }

                & .drawer-content-wrapper {
                    overflow: hidden;
                    display: flex;
                    flex-direction: column;

                    & .drag-handle-wrapper {
                        display: flex;
                        justify-content: center;
                        padding: 8px 0 0;
                        cursor: grab;
                        touch-action: none;

                        &:active {
                            cursor: grabbing;
                        }

                        & .drag-handle {
                            width: 36px;
                            height: 4px;
                            border-radius: 2px;
                            background-color: ${q[`vira-form-secondary-body-foreground`].value};
                            opacity: 0.5;
                        }
                    }

                    & .header {
                        padding: 6px 20px 12px;
                        display: flex;
                        gap: 16px;
                        align-items: flex-start;

                        & .header-text-wrapper {
                            display: flex;
                            flex-direction: column;
                            gap: 4px;
                            align-self: center;
                            flex-grow: 1;
                            overflow: hidden;

                            & h1 {
                                font-size: 18px;
                            }
                        }

                        & button.close {
                            ${Mt};
                            flex-shrink: 0;
                            cursor: pointer;
                            padding: 4px;
                            border-radius: ${q[`vira-form-radius`].value};

                            &:hover {
                                background-color: ${q[`vira-form-selection-hover-color`].value};
                            }

                            & ${Y} {
                                display: flex;
                            }
                        }
                    }

                    & .body {
                        padding: 0 20px 20px;
                        overflow: auto;
                        overscroll-behavior: contain;
                    }
                }
            }

            ${t[`vira-drawer-no-content-padding`].selector} {
                & dialog .drawer-content-wrapper .body {
                    padding: 0;
                }
            }
        `},render({inputs:e,state:t,updateState:n,events:r,dispatch:i,slotNames:a}){if(t.dialogElement&&e.open!==t.dialogElement.open&&(e.open?t.dialogElement.showModal():t.dialogElement.close()),t.previousOpenValue!==e.open&&(t.cleanupListeners?.(),n({previousOpenValue:e.open}),e.open)){let e=qi.map(e=>C1(e,()=>{i(new r.drawerClose({detail:void 0}))}));n({cleanupListeners(){e.forEach(e=>e())}})}function o(){e.open&&(t.cleanupListeners?.(),i(new r.drawerClose({detail:void 0})))}if(t.dialogElement){if(t.isDragging){let e=Math.max(0,t.dragCurrentY-t.dragStartY);t.dialogElement.style.transform=`translateY(${String(e)}px)`,t.dialogElement.style.transition=`none`}else t.dialogElement.style.transform=``,t.dialogElement.style.transition=``}return U`
            <dialog
                ${uX(e=>{n({dialogElement:ng.instanceOf(e,HTMLDialogElement)})})}
                ${H(`close`,()=>{o()})}
                ${H(`mousedown`,e=>{t.contentElement&&!e.composedPath().includes(t.contentElement)&&!qe(e)&&o()})}
            >
                <div
                    class="drawer-content-wrapper"
                    ${uX(e=>{n({contentElement:ng.instanceOf(e,HTMLDivElement)})})}
                >
                    <div
                        class="drag-handle-wrapper"
                        ${H(`dblclick`,()=>{o()})}
                        ${H(`pointerdown`,e=>{n({isDragging:!0,dragStartY:e.clientY,dragCurrentY:e.clientY});let r=[C1(`pointermove`,function(e){n({dragCurrentY:e.clientY})}),C1(`pointerup`,function(e){let i=e.clientY-t.dragStartY;n({isDragging:!1,dragStartY:0,dragCurrentY:0}),i>Ji&&o(),r.forEach(e=>e())})]})}
                    >
                        <div class="drag-handle"></div>
                    </div>
                    <div class="header">
                        <div class="header-text-wrapper">
                            <h1>
                                <slot name=${a[`vira-drawer-drawer-title`]}>
                                    ${e.drawerTitle}
                                </slot>
                            </h1>
                        </div>
                        <button
                            class="close"
                            aria-label="Close"
                            ${H(`click`,()=>{t.dialogElement?.close()})}
                        >
                            <${Y.assign({icon:Yt.X24})}></${Y}>
                        </button>
                    </div>
                    ${e.open?U`
                              <div class="body">
                                  <slot></slot>
                              </div>
                          `:P}
                </div>
            </dialog>
        `}}),Xi=bQ()({tagName:`vira-error`,cssVars:{"vira-error-font-weight":aZ[`vira-font-weight-bold`].value},styles({cssVars:e}){return V`
            :host {
                color: ${q[`vira-form-error-color`].value};
                font-weight: ${e[`vira-error-font-weight`].value};
            }
        `},render(){return U`
            <slot></slot>
        `}}),Zi=class extends Error{name=`SpaRouterError`},Qi=class extends Zi{name=`GlobalUrlEventsConsolidationError`},$i=class extends Zi{name=`SanitizationDepthMaxed`},Da=aK({basePath:_K(``),sanitizeRoute:(e=>e),maxListenerCount:_K(1),disableWarnings:_K(!1),isPaused:_K(!1),isRouteAllowed:_K((()=>!0))}),Oa=`://`;function ka(...e){let t=e.join(`/`),n=t.indexOf(Oa),[r,i]=n===-1?[``,t]:[t.slice(0,n),t.slice(n+3)],a=!1,o=i.replace(/\/{2,}/g,`/`).split(`/`).reduce((e,t,n,r)=>{if(a)return e;let i=r[n+1],o=t,s=i?.startsWith(`?`),c=!t.includes(`?`)&&s,l=i===`?`;if(s||c){a=!0;let e=!1,s=r.slice(n+2).reduce((t,n)=>(n.includes(`#`)&&(e=!0),e?t.concat(n):[t,n].join(`&`)),``);o=[t,i,l?m_({value:s,prefix:`&`}):s].join(``)}return e.concat(o)},[]);return[r,r?Oa:``,o.join(`/`)].join(``)}var Aa;{let e=Aa||={};e.Encode=`encode`,e.Decode=`decode`,e.None=`none`}var ja;{let e=ja||={};e.Clear=`clear`,e.Replace=`replace`,e.Append=`append`}var Ma=aK({encoding:hK(gK(void 0,dK(Aa))),searchParamStrategy:hK(gK(void 0,dK(ja)))});function Na(e,t){return e.map(e=>{if(e!=null)return Pa(String(e),t)}).filter(e=>e!=null)}function Pa(e,t){return t?.encoding===Aa.Decode?decodeURIComponent(e):t?.encoding===Aa.Encode?encodeURIComponent(e):e}TK({keys:``,values:[``]});function Fa(e,t,n){let r=n?.searchParamStrategy===ja.Clear?{}:a1(e,(e,t)=>wg(t)),i=a1(t,(e,t)=>{if(n?.searchParamStrategy===ja.Append){let i=r[e],a=M.isArray(i)?i:[i];if(t){let e=M.isArray(t)?t:[t];return Na([...a,...e],n)}return Na(a,n)}if(M.isArray(t))return Na(t,n);if(t)return Na([t],n)});return o1({...r,...i},(e,t)=>!!t)}function Ia(e,t){if(M.isString(e)&&!e.includes(`?`))return{};let n=M.isString(e)?e:e instanceof URLSearchParams?e.toString():e.search,r=n.indexOf(`#`);return{...(r===-1?n:n.slice(0,r)).replace(/^[^?]*\?/,``).split(`&`).filter(e=>e!==``).map(e=>{let[t,...n]=n1({value:e,splitter:`=`});return[t,n.length?n.join(`=`):void 0]}).reduce((e,[n,r])=>{let i=Ra({options:t,key:n,value:r}),a=gg(e,i.key,()=>[]);return r!=null&&a.push(i.value),e},Object.create(null))}}function La(e,t){let n=yg(Object.entries(e),([e,n])=>{let r=function(e){if(e!=null)return M.isArray(e)?[...e]:e===``?[]:[e]}(n);return r?.length?r.map(n=>{let r=Ra({options:t,key:e,value:n});return[r.key,r.value].join(`=`)}):[e]},(e,[,t])=>t!=null).flat();return n.length?p_({value:n.join(`&`),prefix:`?`}):``}function Ra({options:e,key:t,value:n}){return{key:Pa(t,e),value:Pa(String(n),e)}}var za=[`ftp`,`file`,`http`,`https`,`ws`,`wss`];function Ba({hash:e,hostname:t,password:n,pathname:r,port:i,protocol:a,search:o,username:s}){return[a?a+`://`:``,s?encodeURIComponent(s)+`:`:``,n?encodeURIComponent(n)+`@`:``,Ua({hostname:t,port:i}),Ha({hash:e,pathname:r,search:o})].join(``)}function Va({pathname:e}){let t=m_({value:e,prefix:`/`});return t?t.split(`/`):[]}function Ha({hash:e,pathname:t,search:n}){return[p_({value:t,prefix:`/`}),n?p_({value:n,prefix:`?`}):``,e?p_({value:e,prefix:`#`}):``].join(``)}function Ua({hostname:e,port:t}){return[e,t?`:`+t:``].join(``)}function Wa({hostname:e}){return e?e.split(`.`):[]}function Ga({hostname:e,port:t,protocol:n}){return[n,Ua({hostname:e,port:t})].filter(M.isTruthy).join(`://`)}function Ka(e,t){let n=M.isString(e)?m_({value:e,prefix:`.`}):e.toString(),r=n.replace(/^[^#]*(?:#|$)/,``),i=r?p_({value:Pa(r,t),prefix:`#`}):``,a=n.indexOf(`#`),o=a===-1?n:n.slice(0,a),s=o.replace(/^[^?]*(?:\?|$)/,``),c=s?p_({value:Pa(s,t),prefix:`?`}):``,l=o.indexOf(`?`),u=l===-1?o:o.slice(0,l),d=u.includes(`://`)?u.replace(/:\/\/.*$/,``):``,f=(za.includes(d.toLowerCase())?u.replace(/\\/g,`/`):u).replace(/^.*?:\/\//,``).replace(/\/{2,}/g,`/`),p=f.length-f.replace(/^\/*/,``).length,m=f.slice(p).replace(/\/.*/,``).lastIndexOf(`@`),h=m!==-1,g=h?f.slice(0,p+m):``,_=h?f.slice(p+m+1):f,[ee,...te]=h?g.split(`:`).reverse():[],ne=decodeURIComponent(te.toReversed().join(``).replace(/[/:]/g,``)||``),re=decodeURIComponent(ee?.replace(/[/:]/g,``)||``),ie=_.replace(/\/.*/,``),ae=t1(ie,`:`,{caseSensitive:!0}).toReversed(),oe=!ae[0]?.endsWith(`]`)&&ae[1]===`:`,se=oe&&ae[0]||``,ce=oe?ie.slice(0,ie.length-se.length-1):ie,le=ce.endsWith(`]`)?void 0:ce.match(/^(?<host>.*):(?<port>\d+)$/),ue=le?.groups?.host??ce,de=Wa({hostname:ue}),fe=le?.groups?.port??se,pe=Pa(_.replace(/^[^/]*(\/|$)/,`$1`).replace(/^[^/]*(?:\/|$)/,`/`),t),me=Ua({hostname:ue,port:fe}),he=Ga({hostname:ue,port:fe,protocol:d}),ge=Ba({hash:i,hostname:ue,password:re,pathname:pe,port:fe,protocol:d,search:c,username:ne}),_e=Ia(c),v=Va({pathname:pe});return{fullPath:Ha({hash:i,pathname:pe,search:c}),hash:i,host:me,hostname:ue,domains:de,href:ge,origin:he,password:re,pathname:pe,paths:v,port:fe,protocol:d,search:c,searchParams:_e,username:ne}}hK(gK(void 0,``)),hK(gK(void 0,``,TK({keys:``,values:gK(null,void 0,``,-1,!1,0n,[null,void 0,``,-1,!1,0n])}))),hK(gK(void 0,``)),hK(gK(void 0,[``])),hK(gK(void 0,``)),hK(gK(void 0,[``])),hK(gK(void 0,``)),hK(gK(void 0,``)),hK(gK(void 0,``)),hK(gK(void 0,``,-1));function qa(e,t,n){let r=!!n,i=t==null||xK(t,Ma,{allowExtraKeys:!1}),a=i?Ka(``):M.instanceOf(e,URL)||M.isString(e)?Ka(e):e,o=i?e:t,s=M.isString(o)&&o.startsWith(`.`),c=M.isString(o)||M.instanceOf(o,URL)?o1(Ka(o),(e,t)=>M.isTruthy(t)&&(e!==`domains`||M.isArray(t)&&t.length!==0)):o,l=r?n:i?t:void 0,u=a1(a,(e,t)=>{if(!M.hasKey(c,e))return t;let n=c[e];return M.isArray(n)?n:M.isNumber(n)?String(n):M.isString(n)?e===`hash`&&n?p_({value:n,prefix:`#`}):e===`pathname`?p_({value:n,prefix:`/`}):n:t});M.hasKey(c,`domains`)&&M.isArray(c.domains)&&(u.hostname=c.domains.join(`.`)),u.domains=Wa(u),M.hasKey(c,`paths`)&&c.paths&&(u.pathname=ka(s?a.pathname:``,...c.paths));let d=M.isString(c.search)?Ia(p_({value:c.search,prefix:`?`})):t_(c.search||{}),f=Fa(u.searchParams,d,{...l,encoding:Aa.None}),p=La(f,l);return{...u,searchParams:f,search:p,paths:Va(u),fullPath:Ha(u),host:Ua(u),origin:Ga(u),href:Ba({...u,search:p})}}var Ja=0;function Ya(e){return!(e.type!==`click`&&e.type!==`mousedown`||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||e.button!==Ja)}var Xa=`locationchange`,Za=globalThis.history;globalThis.SPA_ROUTER_VIR_HISTORY_EVENTS_CONSOLIDATED_ALREADY=!1;var Qa=Za?.pushState;function $a(...e){if(!Qa)return;let t=Qa.apply(Za,e);return globalThis.dispatchEvent(new Event(Xa)),t}var Do=Za?.replaceState;function Oo(...e){if(!Do)return;let t=Do.apply(Za,e);return globalThis.dispatchEvent(new Event(Xa)),t}function ko(){if(!globalThis.SPA_ROUTER_VIR_HISTORY_EVENTS_CONSOLIDATED_ALREADY&&Za){if(Za.pushState===$a)throw new Qi(`The consolidation module thinks that window events have not been consolidated yet but globalHistory.pushState has already been overridden. Does this module have two copies in your repo?`);if(Za.replaceState===Oo)throw new Qi(`The consolidation module thinks that window events have not been consolidated yet but globalHistory.replaceState has already been overridden. Does this module have two copies in your repo?`);globalThis.SPA_ROUTER_VIR_HISTORY_EVENTS_CONSOLIDATED_ALREADY=!0,Za.pushState=$a,Za.replaceState=Oo,globalThis.addEventListener(`popstate`,()=>{globalThis.dispatchEvent(new Event(Xa))})}}function Ao(e,t){let n=Ka(e),r=m_({value:m_({value:n.pathname,prefix:p_({value:t||``,prefix:`/`})}),prefix:`/`});return{paths:r?r.split(`/`):[],search:Object.keys(n.searchParams).length?n.searchParams:void 0,hash:n.hash?m_({value:n.hash,prefix:`#`}):void 0}}var jo=class{innerObservable;removeGlobalListener;sanitizationDepth=0;params;constructor(e){SK(e,Da),this.params={...e};let t=this.readCurrentRoute();this.innerObservable=new vq({defaultValue:t,equalityCheck(){return!1}}),ko(),this.removeGlobalListener=S1(globalThis,Xa,()=>{if(this.params.isPaused)return;if(this.sanitizationDepth>2)throw new $i(`Looping route sanitization detected; aborting window URL change listener.`);let e=Ao(globalThis.location.href,this.params.basePath),t=this.params.sanitizeRoute(e);M.jsonEquals(e,t)?(this.sanitizationDepth=0,this.innerObservable.setValue(t)):(this.sanitizationDepth++,this.setRoute(t,{replace:!0}),this.params.disableWarnings||console.warn(`Route sanitized.`,{from:e,to:t}))}),this.setRoute(t,{replace:!0})}routeIncludesBasePath(e){return!e.paths||!this.params.basePath?!1:ka(...e.paths).startsWith(this.params.basePath)}readCurrentRoute(){return this.sanitizeRoute(Ao(globalThis.location.href,this.params.basePath))}sanitizeRoute(e){return this.params.sanitizeRoute(e)}replaceSanitizer(e){this.params.sanitizeRoute=e,this.setRoute(this.readCurrentRoute(),{replace:!0})}createRouteUrl(e){let t={...Ao(globalThis.location.href,this.params.basePath),...e},n=this.sanitizeRoute(t),r=this.routeIncludesBasePath(Ao(globalThis.location.href,void 0))&&!this.routeIncludesBasePath(n)&&this.params.basePath?{...n,paths:[this.params.basePath,...n.paths]}:n;return{url:qa(globalThis.location.href,{paths:r.paths,search:r.search,hash:r.hash?p_({value:r.hash,prefix:`#`}):``},{searchParamStrategy:ja.Clear}).href,route:n}}setRoute(e,t={}){let{route:n,url:r}=this.createRouteUrl(e),{fullPath:i}=Ka(r);return this.params.isPaused||!t.force&&M.jsonEquals(Ka(globalThis.location.href).fullPath,i)||this.params.isRouteAllowed&&!this.params.isRouteAllowed(n)?!1:t.replace?(globalThis.history.replaceState(void 0,``,i),!0):(globalThis.history.pushState(void 0,``,i),!0)}setRouteOnDirectNavigation(e,t){return Ya(t)?(t.preventDefault(),this.setRoute(e)):!1}listen(e,t){let n=this.params.maxListenerCount??1;if(n&&this.innerObservable.getListenerCount()>=n)throw new Zi(`Attempting to attach more route listeners than the \`maxListenerCount\` of '${n}'.`);return this.innerObservable.listen(e,t),()=>this.removeListener(t)}removeListener(e){return this.innerObservable.removeListener(e)}getListenerCount(){return this.innerObservable.getListenerCount()}destroy(){this.params.isPaused=!0,this.removeGlobalListener(),this.innerObservable.destroy()}},Mo={value:V`transparent`};function No(e){let t=On[e][`behind-bg`],n=On[e][`on-self`];return{[Nn.Standard]:{idle:{textColor:t[W.NonBodyText].foreground,backgroundColor:t[W.NonBodyText].background,borderColor:t[W.NonBodyText].background},hover:{textColor:t[W.Header].foreground,backgroundColor:t[W.Header].background,borderColor:t[W.Header].background},active:{textColor:t[W.NonBodyText].foreground,backgroundColor:t[W.NonBodyText].background,borderColor:t[W.NonBodyText].background}},[Nn.Subtle]:{idle:{textColor:n[W.BodyText].foreground,backgroundColor:n[W.BodyText].background,borderColor:n[W.BodyText].background},hover:{textColor:n[W.NonBodyText].foreground,backgroundColor:n[W.NonBodyText].background,borderColor:n[W.NonBodyText].background},active:{textColor:n[W.BodyText].foreground,backgroundColor:n[W.BodyText].background,borderColor:n[W.BodyText].background}}}}function Po(e){let t=On[e][`on-self`][W.BodyText];return{idle:{textColor:t.foreground,backgroundColor:Mo,borderColor:t.background},hover:{textColor:t.foreground,backgroundColor:On[e][`behind-bg`][W.Invisible].background,borderColor:t.background},active:{textColor:t.foreground,backgroundColor:On[e][`behind-bg`][W.Decoration].background,borderColor:t.background}}}var Fo={[Nn.Standard]:{idle:{backgroundColor:K.colors[dQ].foreground,textColor:K.colors[dQ].background,borderColor:K.colors[dQ].foreground},hover:{backgroundColor:K.colors[`vira-grey-behind-bg-body`].background,textColor:K.colors[`vira-grey-behind-bg-body`].foreground,borderColor:K.colors[`vira-grey-behind-bg-body`].background},active:{backgroundColor:K.colors[dQ].foreground,textColor:K.colors[dQ].background,borderColor:K.colors[dQ].foreground}},[Nn.Subtle]:{idle:{backgroundColor:Mo,textColor:K.colors[dQ].foreground,borderColor:Mo},hover:{backgroundColor:K.colors[`vira-grey-behind-fg-small-body`].background,textColor:K.colors[`vira-grey-behind-fg-small-body`].foreground,borderColor:K.colors[`vira-grey-behind-fg-small-body`].background},active:{backgroundColor:K.colors[`vira-grey-behind-fg-body`].background,textColor:K.colors[`vira-grey-behind-fg-body`].foreground,borderColor:K.colors[`vira-grey-behind-fg-body`].background}}},Io={[Nn.Standard]:{idle:{backgroundColor:K.colors[`vira-grey-behind-fg-small-body`].background,textColor:K.colors[`vira-grey-behind-fg-small-body`].foreground,borderColor:K.colors[`vira-grey-behind-fg-small-body`].background},hover:{backgroundColor:K.colors[`vira-grey-behind-fg-body`].background,textColor:K.colors[`vira-grey-behind-fg-body`].foreground,borderColor:K.colors[`vira-grey-behind-fg-body`].background},active:{backgroundColor:K.colors[`vira-grey-behind-fg-small-body`].background,textColor:K.colors[`vira-grey-behind-fg-small-body`].foreground,borderColor:K.colors[`vira-grey-behind-fg-small-body`].background}},[Nn.Subtle]:No($t.grey)[Nn.Subtle]},Lo={idle:{textColor:K.colors[dQ].foreground,backgroundColor:Mo,borderColor:K.colors[`vira-grey-on-self-body`].background},hover:{backgroundColor:K.colors[`vira-grey-behind-fg-small-body`].background,textColor:K.colors[`vira-grey-behind-fg-small-body`].foreground,borderColor:K.colors[`vira-grey-on-self-body`].background},active:{backgroundColor:K.colors[`vira-grey-behind-fg-body`].background,textColor:K.colors[`vira-grey-behind-fg-body`].foreground,borderColor:K.colors[`vira-grey-on-self-body`].background}},Ro=bQ()({tagName:`vira-tag`,cssVars:{"vira-tag-text-color":`transparent`,"vira-tag-background-color":`transparent`,"vira-tag-border-color":`transparent`,"vira-tag-hover-text-color":`transparent`,"vira-tag-hover-background-color":`transparent`,"vira-tag-hover-border-color":`transparent`,"vira-tag-active-text-color":`transparent`,"vira-tag-active-background-color":`transparent`,"vira-tag-active-border-color":`transparent`,"vira-tag-disabled-text-color":K.colors[`vira-disabled`].foreground.value,"vira-tag-disabled-background-color":K.colors[`vira-disabled`].background.value,"vira-tag-disabled-border-color":K.colors[`vira-disabled`].background.value,"vira-tag-border-radius":`1000px`,"vira-tag-gap":`6px`,"vira-tag-horizontal-padding":`10px`,"vira-tag-border-width":`1px`},events:{toggle:vY(),cancel:vY()},hostClasses:{"vira-tag-selectable"({inputs:e}){return M.isBoolean(e.isClickable?.selected)},"vira-tag-checked"({inputs:e}){return!!e.isClickable?.selected},"vira-tag-not-checked"({inputs:e}){return e.isClickable?.selected===!1},"vira-tag-cancellable"({inputs:e}){return!!e.isClickable?.cancellable},"vira-tag-not-clickable"({inputs:e}){return!e.isClickable},"vira-tag-disabled"({inputs:e}){return!!e.disabled},"vira-tag-size-large"({inputs:e}){return e.size===jn.Large},"vira-tag-size-medium"({inputs:e}){return!e.size||e.size===jn.Medium},"vira-tag-size-small"({inputs:e}){return e.size===jn.Small},"vira-tag-emphasis-standard"({inputs:e}){return!e.emphasis||e.emphasis===Nn.Standard},"vira-tag-emphasis-subtle"({inputs:e}){return e.emphasis===Nn.Subtle},...bg(tt(kn),e=>{let t=kn[e];return{key:`vira-tag-color-${t}`,value({inputs:n}){return n.color===e||n.color===t}}},{useRequired:!0}),"vira-tag-color-plain"({inputs:e}){return!e.color||e.color===J.Plain},"vira-tag-color-neutral"({inputs:e}){return e.color===J.Neutral},"vira-tag-color-muted"({inputs:e}){return e.color===J.Muted},...bg(An,e=>({key:`vira-tag-color-${e}`,value({inputs:t}){return t.color===e}}),{useRequired:!0})},styles({cssVars:e,hostClasses:t}){function n({variantSelector:t,emphasisSelector:n,colors:r}){return V`
                ${t}${n} {
                    ${e[`vira-tag-background-color`].name}: ${r.idle.backgroundColor.value};
                    ${e[`vira-tag-text-color`].name}: ${r.idle.textColor.value};
                    ${e[`vira-tag-border-color`].name}: ${r.idle.borderColor.value};

                    ${e[`vira-tag-hover-background-color`].name}: ${r.hover.backgroundColor.value};
                    ${e[`vira-tag-hover-text-color`].name}: ${r.hover.textColor.value};
                    ${e[`vira-tag-hover-border-color`].name}: ${r.hover.borderColor.value};

                    ${e[`vira-tag-active-background-color`].name}: ${r.active.backgroundColor.value};
                    ${e[`vira-tag-active-text-color`].name}: ${r.active.textColor.value};
                    ${e[`vira-tag-active-border-color`].name}: ${r.active.borderColor.value};
                }
            `}function r(n,r){let i=t[`vira-tag-not-checked`].selector;return V`
                ${n}${i}${i}${i} {
                    ${e[`vira-tag-background-color`].name}: ${r.idle.backgroundColor.value};
                    ${e[`vira-tag-text-color`].name}: ${r.idle.textColor.value};
                    ${e[`vira-tag-border-color`].name}: ${r.idle.borderColor.value};

                    ${e[`vira-tag-hover-background-color`].name}: ${r.hover.backgroundColor.value};
                    ${e[`vira-tag-hover-text-color`].name}: ${r.hover.textColor.value};
                    ${e[`vira-tag-hover-border-color`].name}: ${r.hover.borderColor.value};

                    ${e[`vira-tag-active-background-color`].name}: ${r.active.backgroundColor.value};
                    ${e[`vira-tag-active-text-color`].name}: ${r.active.textColor.value};
                    ${e[`vira-tag-active-border-color`].name}: ${r.active.borderColor.value};
                }
            `}return V`
            :host {
                display: inline-flex;
                vertical-align: middle;
                align-items: center;
            }

            ${N(Mn.map(e=>V`
                    ${t[`vira-tag-size-${e}`].selector} button {
                        height: ${Fn[e]}px;
                        font-size: ${q[`vira-form-${e}-text-size`].value};
                    }
                `).join(`
`))}
            ${N(Pn.flatMap(e=>{let r=t[`vira-tag-emphasis-${e}`].selector,i=tt(kn).map(i=>{let a=kn[i],o=No(a)[e];return n({variantSelector:t[`vira-tag-color-${a}`].selector,emphasisSelector:r,colors:o})}),a=n({variantSelector:t[`vira-tag-color-plain`].selector,emphasisSelector:r,colors:Fo[e]}),o=n({variantSelector:t[`vira-tag-color-neutral`].selector,emphasisSelector:r,colors:No($t.grey)[e]}),s=n({variantSelector:t[`vira-tag-color-muted`].selector,emphasisSelector:r,colors:Io[e]}),c=An.map(i=>{let a=No(i)[e];return n({variantSelector:t[`vira-tag-color-${i}`].selector,emphasisSelector:r,colors:a})});return[...i,a,o,s,...c]}).join(`
`))}
            ${function(){let e=tt(kn).map(e=>{let n=kn[e],i=Po(n);return r(t[`vira-tag-color-${n}`].selector,i)}),n=r(t[`vira-tag-color-plain`].selector,Lo),i=r(t[`vira-tag-color-neutral`].selector,Po($t.grey)),a=r(t[`vira-tag-color-muted`].selector,Po($t.grey)),o=An.map(e=>{let n=Po(e);return r(t[`vira-tag-color-${e}`].selector,n)});return N([...e,n,i,a,...o].join(`
`))}()}

            button {
                ${Mt}
                flex-shrink: 0;
                cursor: pointer;
                display: flex;
                align-items: center;
                gap: ${e[`vira-tag-gap`].value};
                border-radius: ${e[`vira-tag-border-radius`].value};
                border-width: ${e[`vira-tag-border-width`].value};
                border-style: solid;
                border-color: ${e[`vira-tag-border-color`].value};
                color: ${e[`vira-tag-text-color`].value};
                background-color: ${e[`vira-tag-background-color`].value};
                box-sizing: border-box;
                padding: 0 ${e[`vira-tag-horizontal-padding`].value};

                &[disabled] {
                    cursor: default;
                    pointer-events: none;
                }
            }

            button:hover {
                background-color: ${e[`vira-tag-hover-background-color`].value};
                color: ${e[`vira-tag-hover-text-color`].value};
                border-color: ${e[`vira-tag-hover-border-color`].value};
            }

            button:active {
                background-color: ${e[`vira-tag-active-background-color`].value};
                color: ${e[`vira-tag-active-text-color`].value};
                border-color: ${e[`vira-tag-active-border-color`].value};
            }

            .cancel-x,
            .selected-check,
            .text {
                height: 0;
                display: flex;
                align-items: center;
            }

            .cancel-x {
                display: none;
                margin-right: -2px;
            }

            .selected-check {
                margin-left: -2px;
                display: none;
                visibility: hidden;
            }

            ${t[`vira-tag-selectable`].selector} {
                & button {
                    padding: 0 calc(${e[`vira-tag-horizontal-padding`].value} + 7px);
                    margin-left: calc(${e[`vira-tag-gap`].value} / 2);
                    margin-right: calc(${e[`vira-tag-gap`].value} / 2);
                }
            }
            ${t[`vira-tag-checked`].selector} {
                & button {
                    padding: 0 ${e[`vira-tag-horizontal-padding`].value};
                    margin: 0;
                }

                & .selected-check {
                    display: flex;
                    visibility: visible;
                }
            }

            ${t[`vira-tag-cancellable`].selector} .cancel-x {
                display: flex;
            }

            ${t[`vira-tag-size-small`].selector} {
                ${e[`vira-tag-gap`].name}: 4px;
                ${e[`vira-tag-horizontal-padding`].name}: 6px;
            }

            ${t[`vira-tag-size-large`].selector} {
                ${e[`vira-tag-horizontal-padding`].name}: 12px;
            }

            ${t[`vira-tag-disabled`].selector} {
                cursor: not-allowed;
                ${Bn}

                & button {
                    color: ${e[`vira-tag-disabled-text-color`].value};
                    background-color: ${e[`vira-tag-disabled-background-color`].value};
                    border-color: ${e[`vira-tag-disabled-border-color`].value};
                }
            }
        `},render({inputs:e,dispatch:t,events:n}){let r=!e.isClickable||!!e.disabled;return U`
            <button
                ?disabled=${r}
                ${H(`click`,()=>{r||(e.isClickable?.selected==null?e.isClickable?.cancellable&&t(new n.cancel({detail:void 0})):t(new n.toggle({detail:!e.isClickable.selected})))})}
            >
                <${Y.assign({icon:Yt.Check16})}
                    class="selected-check"
                ></${Y}>
                <span class="text">${String(e.text)}</span>
                <${Y.assign({icon:Yt.X16})}
                    class="cancel-x"
                ></${Y}>
            </button>
        `}});function zo(e){return N(e.toString({format:`hex`}))}var Bo=G[`vira-brand-500`].default;function Vo(e){return Math.abs(e.contrast(`white`,`APCA`))>Math.abs(e.contrast(`black`,`APCA`))?`white`:`black`}function Ho({background:e,foreground:t}){let n=e??new uD(Vo(t)),r=t??new uD(Vo(e));return{background:zo(n),foreground:zo(r)}}var Uo;{let e=Uo||={};e.Dark=`dark`,e.Light=`light`}function Wo({themeColor:e=Bo}={}){let t=new uD(e);return{nav:{hover:Ho({background:t.clone().set({"hsl.l":93})}),active:Ho({background:t.clone().set({"hsl.l":90})}),selected:Ho({background:t.clone().set({"hsl.l":85})})},accent:{icon:zo(t.clone().set({"hsl.l":40}))}}}function Go({searchQuery:e,searchIn:t}){let n=t.length,r=e.length;if(r>n)return!1;if(r===n)return e===t;let i=t.toLowerCase(),a=e.toLowerCase();e:for(let e=0,t=0;e<r;e++){let r=a.codePointAt(e);for(;t<n;)if(i.codePointAt(t++)===r)continue e;return!1}return!0}var Ko=d1(32);function qo(e){return e.join(Ko)}function Jo(e){return e.length?[qo(e),...Jo(e.slice(0,-1))]:[]}var Yo=[`error`,`errors`];function Xo({flattenedNodes:e,searchQuery:t}){let n={};function r(e){Object.values(e.children).map(e=>(r(e),qo(e.fullUrlBreadcrumbs))).forEach(e=>n[e]=!0)}return e.forEach(e=>{let i=e.entry.errors.length&&function(e){return Yo.includes(e)}(t),a=qo(e.fullUrlBreadcrumbs);if(Go({searchIn:[e.entry.title,...e.entry.descriptionParagraphs.map(e=>M.isString(e)?e:rZ(e))].join(` `).toLowerCase(),searchQuery:t.toLowerCase()})||i||n[a]){let t=Jo(e.fullUrlBreadcrumbs);r(e),t.forEach(e=>n[e]=!0)}else n[a]=!1}),e.filter(e=>{let t=qo(e.fullUrlBreadcrumbs),r=n[t];if(!M.isBoolean(r))throw TypeError(`Failed to find '${e.fullUrlBreadcrumbs.join(` > `)}' in includeInSearchResults.`);return r})}function Zo(e){return new jo({basePath:e,sanitizeRoute(e){return{paths:Qo(e.paths),hash:void 0,search:void 0}}})}function Qo(e){let t=e[0];if(!M.isEnumValue(t,_0))return y0.paths;if(t===_0.Book)return[_0.Book,...e.slice(1)];if(t===_0.Search)return e[1]?[t,e[1]]:[_0.Book,...e.slice(1)];throw Error(`Route path not handled for sanitization: ${e.join(`/`)}`)}var $o=v1()(`element-book-change-route`),Ds=SX(),Os=Ds()({tagName:`book-route-link`,cssVars:{"book-route-link-anchor-padding":`0px`},styles({cssVars:e}){return V`
            a {
                box-sizing: border-box;
                display: block;
                padding: ${e[`book-route-link-anchor-padding`].value};
                text-decoration: inherit;
                color: inherit;
                height: 100%;
                width: 100%;
            }
        `},render({inputs:e,dispatch:t}){return U`
            <a
                href=${e.router?.createRouteUrl({...e.route}).url||`#`}
                ${H(`click`,n=>{(!e.router||Ya(n))&&(n.preventDefault(),window.scrollTo(0,0),t(new $o({detail:e.route})))})}
            >
                <slot></slot>
            </a>
        `}});function ks(e,t){return e.entry.entryType===c.Root?!1:e.entry.entryType===c.Page||M.jsonEquals(t,e.fullUrlBreadcrumbs.slice(0,-1))?!0:M.jsonEquals(t?.slice(0,-1),e.fullUrlBreadcrumbs.slice(0,-1))}var As=Ds()({tagName:`book-nav`,cssVars:{"book-nav-internal-indent":`0`},styles({cssVars:e}){return V`
            :host {
                display: flex;
                flex-direction: column;
                padding: 16px 0;

                background-color: ${K.colors[`vira-grey-behind-fg-highest-contrast`].background.value};
            }

            .title-row:hover {
                background-color: ${d2[`element-book-nav-hover-background-color`].value};
                color: ${d2[`element-book-nav-hover-foreground-color`].value};
            }

            .title-row:active {
                background-color: ${d2[`element-book-nav-active-background-color`].value};
                color: ${d2[`element-book-nav-active-foreground-color`].value};
            }

            .title-row {
                display: block;
                ${Os.cssVars[`book-route-link-anchor-padding`].name}: 1px 24px 1px calc(calc(16px * ${e[`book-nav-internal-indent`].value}) + 8px);
            }

            ul {
                list-style: none;
                padding: 0;
                margin: 0;
            }

            .selected,
            .selected:hover {
                background-color: ${d2[`element-book-nav-selected-background-color`].value};
                color: ${d2[`element-book-nav-selected-foreground-color`].value};
                pointer-events: none;
            }

            .title-text {
                white-space: nowrap;
                padding: 1px 0;
                text-overflow: ellipsis;
                display: flex;
                gap: 8px;
                align-items: center;
                font-size: 16px;
            }

            ${Y} {
                display: inline-flex;
                color: ${d2[`element-book-accent-icon-color`].value};
            }
        `},render({inputs:e}){let t=e.flattenedNodes.map(t=>ks(t,e.selectedPath)?U`
                <li style=${V`
                --book-nav-internal-indent: ${t.fullUrlBreadcrumbs.length-1};
            `}>
                    <${Os.assign({router:e.router,route:{paths:[_0.Book,...t.fullUrlBreadcrumbs]}})}
                        class=${mJ({"title-row":!0,selected:e.selectedPath?M.jsonEquals(e.selectedPath,t.fullUrlBreadcrumbs):!1})}
                    >
                        <div class="title-text">
                            ${_X(a0(t,c.ElementExample),U`
                                    <${Y.assign({icon:Bt})}></${Y}>
                                `)}
                            ${t.entry.title}
                        </div>
                    </${Os}>
                </li>
            `:void 0);return U`
            <${Os.assign({route:y0,router:e.router})}>
                <slot>Book</slot>
            </${Os}>
            <ul>
                ${t}
            </ul>
        `}}),js=Ds()({tagName:`book-page-controls`,events:{controlValueChange:vY()},hostClasses:{"book-page-controls-has-controls"({inputs:e}){return!!Object.keys(e.config).length}},styles({hostClasses:e}){return V`
            :host {
                display: flex;
                flex-wrap: wrap;
                align-items: flex-end;
                padding-left: 36px;
                align-content: flex-start;
                gap: 16px;
                row-gap: 10px;
                color: ${K.colors[`vira-grey-foreground-placeholder`].foreground.value};
            }

            ${e[`book-page-controls-has-controls`].selector} {
                margin-top: 8px;
            }

            .control-wrapper {
                position: relative;
                display: flex;
                gap: 4px;
                flex-direction: column;
            }

            ${Kn}, ${Jr} {
                height: 24px;
                max-width: 128px;
            }

            ${Y}.options-icon {
                position: absolute;
                left: 0;
                bottom: 0;
                margin-left: -32px;
            }
        `},render({inputs:e,dispatch:t,events:n}){return Object.entries(e.config).length?Object.entries(e.config).map(([r,i],a)=>{if(i.controlType===ug.Hidden)return``;let o=Ms(e.currentValues[r],i,i=>{let a=M.isArray(e.fullUrlBreadcrumbs)?e.fullUrlBreadcrumbs:e.fullUrlBreadcrumbs[r];if(!a)throw Error(`Failed to find breadcrumbs from given control name: '${r}'`);t(new n.controlValueChange({detail:{fullUrlBreadcrumbs:a,newValues:{...Object.fromEntries(Object.keys(e.config).map(t=>[t,e.currentValues[t]])),[r]:i}}}))});return U`
                    <div class="control-wrapper">
                        ${_X(a===0,U`
                                <${Y.assign({icon:Jt(Hi,24)})}
                                    class="options-icon"
                                ></${Y}>
                            `)}
                        <label class="control-wrapper">
                            <span>
                                ${i.controlType===ug.Custom?U`
                                          &nbsp;
                                      `:r}
                            </span>
                            ${o}
                        </label>
                    </div>
                `}):``}});function Ms(e,t,n){return lg(t,ug.Hidden)?``:lg(t,ug.Checkbox)?U`
            <${Wi.assign({value:!!e})}
                ${H(Wi.events.valueChange,e=>{n(e.detail)})}
            ></${Wi}>
        `:lg(t,ug.Color)?U`
            <${Xr.assign({color:e})}
                style=${V`
                    ${Xr.cssVars[`vira-color-picker-swatch-height`].name}: 24px;
                    ${Xr.cssVars[`vira-color-picker-swatch-width`].name}: 24px;
                `}
                ${H(Xr.events.colorChange,e=>{n(e.detail)})}
            ></${Xr}>
        `:lg(t,ug.Text)?U`
            <${Kn.assign({value:e,showClearButton:!0,disableBrowserHelps:!0})}
                ${H(Kn.events.valueChange,e=>{n(e.detail)})}
            ></${Kn}>
        `:lg(t,ug.Number)?U`
            <${Kn.assign({value:e,allowedInputs:/[\d.]/})}
                ${H(Kn.events.valueChange,e=>{n(e.detail)})}
            ></${Kn}>
        `:lg(t,ug.Dropdown)?U`
            <${Jr.assign({selected:[e],options:t.options.map(e=>({label:e,value:e}))})}
                ${H(Jr.events.selectedValuesChange,e=>{n(ng.isDefined(e.detail[0]))})}
            ></${Jr}>
        `:lg(t,ug.Custom)?t.content:U`
            <${Xi}>
                ${t.controlType} controls are not implemented yet.
            </${Xi}>
        `}var Ns=Ds()({tagName:`book-breadcrumbs`,styles:V`
        :host {
            display: flex;
            color: ${K.colors[`vira-grey-foreground-header`].foreground.value};
        }

        .spacer {
            padding: 0 4px;
        }
    `,render({inputs:e}){let t=e.currentRoute.paths.slice(1);return t.length?t.map((t,n,r)=>{let i=n>=r.length-1,a=r.slice(0,n+1),o=i?``:U`
                      <span class="spacer">&gt;</span>
                  `;return U`
                <${Os.assign({route:{hash:void 0,search:void 0,paths:[_0.Book,...a]},router:e.router})}>
                    ${t}
                </${Os}>
                ${o}
            `}):U`
                &nbsp;
            `}}),Ps=Ds()({tagName:`book-breadcrumbs-bar`,styles:V`
        :host {
            border-bottom: 1px solid
                ${K.colors[`vira-grey-foreground-placeholder`].foreground.value};
            padding: 4px 8px;
            background-color: ${K.colors[dQ].background.value};
            display: flex;
            gap: 16px;
            justify-content: space-between;
        }
    `,render({inputs:e,dispatch:t}){return U`
            ${_X(!!e.currentSearch,U`
                    &nbsp;
                `,U`
                    <${Ns.assign({currentRoute:e.currentRoute,router:e.router})}></${Ns}>
                `)}
            <input
                placeholder="search"
                .value=${e.currentSearch}
                ${H(`input`,async e=>{let n=e.currentTarget;if(!(n instanceof HTMLInputElement))throw TypeError(`Failed to find input element for search.`);let r=n.value;await nf({milliseconds:200}),n.value===r&&(n.value?t(new $o({detail:{paths:[_0.Search,encodeURIComponent(n.value)]}})):t(new $o({detail:y0})))})}
            />
        `}}),Fs=Ds()({tagName:`book-entry-description`,styles:V`
        :host {
            color: ${K.colors[`vira-grey-foreground-placeholder`].foreground.value};
            display: inline-flex;
            flex-direction: column;
            gap: 8px;
        }

        :host(:hover) {
            color: ${K.colors[dQ].foreground.value};
        }

        p {
            margin: 0;
            padding: 0;
        }

        p:first-child {
            margin-top: 8px;
        }

        code {
            font-size: 1.2em;
        }
    `,render({inputs:e}){return e.descriptionParagraphs.map(e=>U`
                <p>${e}</p>
            `)}}),Is=Ds()({tagName:`book-page-wrapper`,styles:V`
        :host {
            display: block;
        }

        h2,
        h3 {
            margin: 0;
            padding: 0;
            font-size: 1.5em;
            display: flex;
            align-items: center;
            gap: 8px;
        }

        .page-header .title-group {
            align-items: flex-start;
            display: flex;
            flex-direction: column;
        }

        ${Os} {
            display: inline-block;
        }
    `,render({inputs:e}){let t=e.isTopLevel?U`
                  <h2 class="header-with-icon">${e.pageNode.entry.title}</h2>
              `:U`
                  <h3 class="header-with-icon">${e.pageNode.entry.title}</h3>
              `,n=[_0.Book,...e.pageNode.fullUrlBreadcrumbs],r=e.pageNode.entry.errors.length?Eg(e.pageNode.entry.errors):void 0;return r&&console.error(r),U`
            <div class="page-header block-entry">
                <div class="title-group">
                    ${e.blockNavigation?t:U`
                  <${Os.assign({route:{paths:n,hash:void 0,search:void 0},router:e.router})}>
                      ${t}
                  </${Os}>
              `}
                    ${r?U`
                              <${Xi}>${r.message}</${Xi}>
                          `:U`
                              <${Fs.assign({descriptionParagraphs:e.pageNode.entry.descriptionParagraphs})}></${Fs}>
                              <${js.assign({config:e.pageNode.entry.controls,currentValues:f0(e.controls,e.pageNode.fullUrlBreadcrumbs),fullUrlBreadcrumbs:e.pageNode.fullUrlBreadcrumbs})}></${js}>
                          `}
                </div>
            </div>
        `}}),Ls=Ds()({tagName:`book-element-example-title`,styles:V`
        :host {
            display: flex;
            color: ${K.colors[`vira-grey-foreground-placeholder`].foreground.value};
            border-bottom: 1px solid currentColor;
            padding: 0 8px 4px;
        }
    `,render({inputs:e}){if(e.blockNavigation)return e.elementExampleNode.entry.title;let t=[_0.Book,...e.elementExampleNode.fullUrlBreadcrumbs];return U`
            <${Os.assign({route:{paths:t,hash:void 0,search:void 0},router:e.router})}>
                ${e.elementExampleNode.entry.title}
            </${Os}>
        `}}),Rs=Symbol(`unset-internal-state`),zs=Ds()({tagName:`book-element-example-viewer`,state(){return{isUnset:Rs}},render({state:e,inputs:t,updateState:n}){try{if(t.elementExampleNode.entry.errors.length)throw Eg(t.elementExampleNode.entry.errors);if(!t.elementExampleNode.entry.render||typeof t.elementExampleNode.entry.render==`string`)throw Error(`Failed to render example '${t.elementExampleNode.entry.title}': render is not a function`);e.isUnset===Rs&&n({isUnset:void 0,...t.elementExampleNode.entry.state?.()});let r=t.elementExampleNode.entry.render({state:e,updateState:n,controls:t.currentPageControls});if(r instanceof Promise)throw TypeError(`render output cannot be a promise`);return U`
                ${_X(!!t.elementExampleNode.entry.styles,U`
                        <style>
                            ${t.elementExampleNode.entry.styles}
                        </style>
                    `)}
                ${r}
            `}catch(e){return console.error(`ERROR HERE`,C(e)),console.error(e),U`
                <${Xi}>
                    ${t.elementExampleNode.entry.title} failed: ${C(e)}
                </${Xi}>
            `}},options:{allowPolymorphicState:!0}}),Bs=Ds()({tagName:`book-element-example-wrapper`,styles:V`
        :host {
            display: inline-block;
            max-width: 100%;
        }

        .examples-wrapper {
            display: flex;
            gap: 32px;
            flex-wrap: wrap;
        }

        .individual-example-wrapper {
            display: flex;
            flex-direction: column;
            gap: 24px;
            max-width: 100%;
            align-items: flex-start;
        }

        ${Ls} {
            color: ${K.colors[`vira-grey-foreground-placeholder`].foreground.value};
        }

        :host(:hover) ${Ls} {
            color: ${d2[`element-book-accent-icon-color`].value};
        }
    `,render({inputs:e}){return U`
            <div class="individual-example-wrapper">
                <${Ls.assign({blockNavigation:e.blockNavigation,elementExampleNode:e.elementExampleNode,router:e.router})}></${Ls}>
                <${zs.assign(e)}></${zs}>
            </div>
        `}}),Vs={milliseconds:10},Hs,Us=new Map,Ws=new Map;function Gs(){return Hs||=new IntersectionObserver(e=>{for(let t of e){let e=t.target,n=Us.get(e);if(n){if(t.isIntersecting){if(!Ws.has(e)){let t=globalThis.setTimeout(()=>{Ws.delete(e),n(),Hs?.unobserve(e),Us.delete(e)},bd(Vs,{milliseconds:!0}).milliseconds);Ws.set(e,t)}}else{let t=Ws.get(e);t&&(clearTimeout(t),Ws.delete(e))}}}},{rootMargin:`100px`})}function Ks(e){let t=Ws.get(e);t&&(clearTimeout(t),Ws.delete(e)),Us.delete(e),Hs?.unobserve(e)}var qs=Ds()({tagName:`book-lazy-entry`,state(){return{hasRendered:!1,placeholderElement:void 0}},styles:V`
        .placeholder {
            /* Minimum height to ensure the placeholder is observable */
            min-height: 50px;
            display: block;
        }
    `,cleanup({state:e}){e.placeholderElement&&Ks(e.placeholderElement)},render({inputs:e,state:t,updateState:n}){return t.hasRendered?e.content:U`
            <div
                class="placeholder"
                ${uX(e=>{t.placeholderElement&&Ks(t.placeholderElement),n({placeholderElement:e}),Us.set(e,()=>{n({hasRendered:!0})}),Gs().observe(e)})}
            >
                &nbsp;
            </div>
        `}});function Js({currentNodes:e,currentControls:t,currentNode:n,originalTree:r}){let i=u0(n,r),a=[];if(i){let n=Js({currentNodes:e,currentControls:t,currentNode:i,originalTree:r});n&&a.push(n)}if(a0(n,c.Page)&&!e.includes(n)){let e=f0(t,n.fullUrlBreadcrumbs);a.push({config:n.entry.controls,current:e,breadcrumbs:a1(e,()=>n.fullUrlBreadcrumbs)})}return a.reduce((e,t)=>({config:{...e.config,...t.config},current:{...e.current,...t.current},breadcrumbs:{...e.breadcrumbs,...t.breadcrumbs}}),{config:{},current:{},breadcrumbs:{}})}function Ys({blockNavigation:e,currentNodes:t,isTopLevel:n,router:r,isSearching:i,controls:a,originalTree:o}){if(!t.length&&i)return[U`
                No results
            `];let s=M.isLengthAtLeast(t,1)?Js({currentNodes:t,currentControls:a,currentNode:t[0],originalTree:o}):void 0;return[s&&Object.values(s.config).length&&M.isLengthAtLeast(t,1)?U`
                  <${js.assign({config:s.config,currentValues:s.current,fullUrlBreadcrumbs:s.breadcrumbs})}></${js}>
              `:P,iX(t,e=>e.fullUrlBreadcrumbs.join(`>`),t=>{if(a0(t,c.Page))return U`
                    <${Is.assign({blockNavigation:e,isTopLevel:n,pageNode:t,controls:a,router:r})}
                        class="block-entry"
                    ></${Is}>
                `;if(a0(t,c.ElementExample)){let n=f0(a,t.fullUrlBreadcrumbs.slice(0,-1)),i=U`
                    <${Bs.assign({blockNavigation:e,elementExampleNode:t,currentPageControls:n,router:r})}></${Bs}>
                `;return U`
                    <${qs.assign({content:i})}
                        class="inline-entry ${mJ({"block-entry":t.entry.isVertical})}"
                    ></${qs}>
                `}if(a0(t,c.Root))return P;{let e=U`
                    <${Xi}>
                        Unknown entry type for rendering: '${t.entry.entryType}'
                    </${Xi}>
                `;return U`
                    <${qs.assign({content:e})}
                        class="block-entry"
                    ></${qs}>
                `}})]}var Xs=Ds()({tagName:`book-entry-display`,state(){return{lastElement:void 0}},styles:V`
        :host {
            display: flex;
            flex-direction: column;
            position: relative;
        }

        .all-book-entries-wrapper {
            background-color: ${K.colors[dQ].background.value};
            flex-grow: 1;
            padding: 32px;
        }

        * + .block-entry {
            margin-top: 32px;
        }

        .block-entry + * {
            margin-top: 32px;
        }

        .inline-entry {
            display: inline-block;
            margin: 8px;

            &.block-entry {
                display: block;
            }
        }

        h1 {
            margin: 0;
            padding: 0;
        }

        ${Ps} {
            top: 0;
        }

        .loading {
            flex-grow: 1;
            padding: 64px;
            position: absolute;
            ${oQ(K.colors[dQ])}
            animation: fade-in linear
                ${Ln[`vira-interaction-animation-duration`].value} forwards;
            z-index: 100;
            width: 100%;
            height: 100%;
            top: 0;
            left: 0;
        }

        @keyframes fade-in {
            from {
                opacity: 0;
            }
            to {
                opacity: 1;
            }
        }
    `,events:{loadingRender:vY()},render({inputs:e,dispatch:t,events:n,state:r,updateState:i}){let a=v0(e.currentRoute.paths),o=Ys({blockNavigation:e.blockNavigation,currentNodes:e.currentNodes,isTopLevel:!0,router:e.router,isSearching:!!a,controls:e.controls,originalTree:e.originalTree});return U`
            <${Ps.assign({currentSearch:a,currentRoute:e.currentRoute,router:e.router})}></${Ps}>

            ${_X(e.showLoading,U`
                    <div
                        ${uX(()=>{t(new n.loadingRender({detail:!0}))})}
                        class="loading"
                    >
                        <${Y.assign({icon:Ni})}></${Y}>
                    </div>
                    ${_X(!!r.lastElement,U`
                            ${r.lastElement}
                            <slot></slot>
                        `)}
                `,U`
                    <div
                        ${uX(e=>{i({lastElement:e})})}
                        class="all-book-entries-wrapper"
                    >
                        ${o}
                    </div>
                    <slot></slot>
                `)}
        `}});function Zs(e,t,n){let r=Qs(e,t);return r.length?r:(n(y0),Qs(e,y0.paths))}function Qs(e,t){return e.filter(e=>E1({searchFor:t.slice(1),searchIn:e.fullUrlBreadcrumbs}))}var $s=eX()({tagName:`element-book-app`,state(){return{currentRoute:y0,router:void 0,loading:!0,colors:{config:void 0,theme:Wo(void 0)},treeBasedControls:void 0,originalWindowTitle:void 0,isDarkMode:globalThis.matchMedia(`(prefers-color-scheme: dark)`).matches,darkModeCleanup:void 0}},events:{pathUpdate:vY()},slotNames:[`element-book-app-footer`,`element-book-app-nav-header`],styles:V`
        :host {
            display: flex;
            flex-direction: column;
            height: 100%;
            width: 100%;
            font-family: sans-serif;
            ${oQ(K.colors[dQ])}
        }

        .root {
            flex-grow: 1;
            width: 100%;
            display: flex;
            position: relative;
        }

        ${Xs} {
            flex-grow: 1;
            max-height: 100%;
        }

        ${As} {
            flex-shrink: 0;
            overflow-x: hidden;
            overflow-y: auto;
            max-height: 100%;
            top: 0;
            max-width: min(400px, 40%);
        }
    `,cleanup({state:e,updateState:t}){e.router&&e.router.destroy(),e.darkModeCleanup&&e.darkModeCleanup(),t({router:void 0,darkModeCleanup:void 0})},render({state:e,inputs:t,host:n,updateState:r,dispatch:i,events:a,slotNames:o}){t._debug&&console.info(`rendering element-book app`);function s(t){return{...e.currentRoute,...t}}function c(t){let n=s(t);return!M.jsonEquals(e.currentRoute,n)}function l(n){t.preventWindowTitleChange||(e.originalWindowTitle||r({originalWindowTitle:document.title}),document.title=[e.originalWindowTitle,n].filter(M.isTruthy).join(` - `))}function u(n){if(!c(n))return;let o=s(n);e.router?e.router.setRoute(o):r({currentRoute:{...e.currentRoute,...o}}),t.elementBookRoutePaths&&!M.jsonEquals(t.elementBookRoutePaths,e.currentRoute.paths)&&i(new a.pathUpdate({detail:o.paths}))}try{if(t.elementBookRoutePaths&&!M.jsonEquals(t.elementBookRoutePaths,e.currentRoute.paths)&&u({paths:i1(t.elementBookRoutePaths)}),t.internalRouterConfig?.useInternalRouter&&!e.router){let e=Zo(t.internalRouterConfig.basePath);r({router:e}),e.listen(!0,e=>{r({currentRoute:e})})}else!t.internalRouterConfig?.useInternalRouter&&e.router&&e.router.destroy();let i={themeColor:t.themeColor};if(!M.jsonEquals(i,e.colors.config)){let e=Wo(i);r({colors:{config:i,theme:e}}),p2(n,e)}if(!e.darkModeCleanup){let e=globalThis.matchMedia(`(prefers-color-scheme: dark)`);function t(e){r({isDarkMode:e.matches})}e.addEventListener(`change`,t),r({isDarkMode:e.matches,darkModeCleanup(){e.removeEventListener(`change`,t)}})}a2(t.darkMode??e.isDarkMode?hQ.overrides:{},`element-book-dark-mode`);let a=t._debug??!1,s=s0({entries:t.pages,debug:a});e.treeBasedControls&&e.treeBasedControls.pages===t.pages&&e.treeBasedControls.lastGlobalInputs===t.globalValues||(t._debug&&console.info(`regenerating global controls`),r({treeBasedControls:{pages:t.pages,lastGlobalInputs:t.globalValues??{},controls:h0(s.tree,{children:e.treeBasedControls?.controls.children,controls:t.globalValues})}}));let d=v0(e.currentRoute.paths),f=(d?Xo({flattenedNodes:s.flattenedNodes,searchQuery:d}):void 0)??Zs(s.flattenedNodes,e.currentRoute.paths,u);l(f[0]?.entry.title);let p=e.treeBasedControls?.controls;return p?(t._debug&&console.info({currentControls:p}),U`
                <div
                    class="root"
                    ${H($o,e=>{let t=e.detail;if(c(t)&&(r({loading:!0}),u(t),!(n.shadowRoot.querySelector(As.tagName)instanceof As)))throw TypeError(`Failed to find child '${As.tagName}'`)})}
                    ${H(js.events.controlValueChange,t=>{if(!e.treeBasedControls)return;let n=m0(p,t.detail.fullUrlBreadcrumbs,t.detail.newValues);r({treeBasedControls:{...e.treeBasedControls,controls:n}})})}
                >
                    ${t.blockNavigation?P:U`
                              <${As.assign({flattenedNodes:s.flattenedNodes,router:e.router,selectedPath:d?void 0:e.currentRoute.paths.slice(1)})}>
                                  <slot name=${o[`element-book-app-nav-header`]}></slot>
                              </${As}>
                          `}
                    <${Xs.assign({blockNavigation:!!t.blockNavigation,controls:p,currentNodes:f,currentRoute:e.currentRoute,debug:a,originalTree:s.tree,router:e.router,showLoading:e.loading})}
                        ${H(Xs.events.loadingRender,async e=>{await xQ();let t=n.shadowRoot.querySelector(Xs.tagName);t?t.scroll({top:0,behavior:`instant`}):console.error(`Failed to find '${Xs.tagName}' for scrolling.`),await xQ(),r({loading:!e.detail})})}
                    >
                        <slot name=${o[`element-book-app-footer`]}></slot>
                    </${Xs}>
                </div>
            `):U`
                    <${Xi}>Failed to generate page controls.</${Xi}>
                `}catch(e){return console.error(e),U`
                <${Xi}>${C(e)}</${Xi}>
            `}}}),Dc=g0({title:`Cards`,parent:void 0,descriptionParagraphs:[`Multiple full cards of structured render data.`]});function Oc({newStyles:e,oldStyles:t,shadowRoot:n,maintainFirstStylesheet:r}){if(e!==t){let t=new CSSStyleSheet;return t.replaceSync(e),n.adoptedStyleSheets=[r?ng.isDefined(n.adoptedStyleSheets[0]):void 0,t].filter(M.isTruthy),!0}return!1}var kc=eX()({tagName:`vir-copy`,styles:V`
        :host {
            display: inline-flex;
        }
    `,state(){return{justCopied:!1,pendingResetCount:0}},render({inputs:e,state:t,updateState:n,host:r}){let i=e.label||`Copy`,a=e.copiedLabel||`Copied`;return U`
            <${ki.assign({text:t.justCopied?a:i,icon:Vt,buttonEmphasis:Nn.Subtle,color:J.Neutral,buttonSize:jn.Small})}
                ${H(`click`,async()=>{try{await navigator.clipboard.writeText(e.text)}catch{return}let t=r.instanceState.pendingResetCount+1;n({justCopied:!0,pendingResetCount:t}),await nf({seconds:2}),r.instanceState.pendingResetCount===t&&n({justCopied:!1})})}
            ></${ki}>
        `}});function Ac(e,t){this.v=e,this.k=t}function jc(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function Mc(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(Array.isArray(e)&&(n==null||n===(typeof Symbol<`u`&&[][Symbol.iterator])||n===[][`@@iterator`]))return e;if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(l)throw i}}return s}}function Nc(e,t){return Mc(e,t)||Pc(e,t)||function(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}()}function Pc(e,t){if(e){if(typeof e==`string`)return jc(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?jc(e,t):void 0}}function Fc(e){var t,n;function r(t,n){try{var a=e[t](n),o=a.value,s=o instanceof Ac;Promise.resolve(s?o.v:o).then(function(n){if(s){var c=t===`return`&&o.k?t:`next`;if(!o.k||n.done)return r(c,n);n=e[c](n).value}i(!!a.done,n)},function(e){r(`throw`,e)})}catch(e){i(2,e)}}function i(e,i){e===2?t.reject(i):t.resolve({value:i,done:e}),(t=t.next)?r(t.key,t.arg):n=null}this._invoke=function(e,i){return new Promise(function(a,o){var s={key:e,arg:i,resolve:a,reject:o,next:null};n?n=n.next=s:(t=n=s,r(e,i))})},typeof e.return!=`function`&&(this.return=void 0)}Fc.prototype[typeof Symbol==`function`&&Symbol.asyncIterator||`@@asyncIterator`]=function(){return this},Fc.prototype.next=function(e){return this._invoke(`next`,e)},Fc.prototype.throw=function(e){return this._invoke(`throw`,e)},Fc.prototype.return=function(e){return this._invoke(`return`,e)};var Ic=Object.entries,Lc=Object.keys,Rc=Object.setPrototypeOf,zc=Object.isFrozen,Bc=Object.getPrototypeOf,Vc=Object.getOwnPropertyDescriptor,Hc=Object.freeze,Uc=Object.seal,Wc=Object.create,Gc=typeof Reflect<`u`&&Reflect,Kc=Gc.apply,qc=Gc.construct;Hc||=function(e){return e},Uc||=function(e){return e},Kc||=function(e,t){var n=[...arguments].slice(2);return e.apply(t,n)},qc||=function(e){return new e(...[...arguments].slice(1))};var Jc=Xl(Array.prototype.forEach),Yc=Xl(Array.prototype.lastIndexOf),Xc=Xl(Array.prototype.pop),Zc=Xl(Array.prototype.push),Qc=Xl(Array.prototype.slice),$c=Xl(Array.prototype.splice),Dl=Array.isArray,Ol=Zl(Set),kl=Xl(Set.prototype.add),Al=Xl(Set.prototype.has),jl=Xl(Set.prototype.delete),Ml=Zl(Map),Nl=Xl(Map.prototype.get),Pl=Xl(Map.prototype.set),Fl=Xl(String.prototype.toLowerCase),Il=Xl(String.prototype.toString),Ll=Xl(String.prototype.match),Rl=Xl(String.prototype.replace),zl=Xl(String.prototype.indexOf),Bl=Xl(String.prototype.trim),Vl=Xl(Number.prototype.toString),Hl=Xl(Boolean.prototype.toString),Ul=typeof BigInt>`u`?null:Xl(BigInt.prototype.toString),Wl=typeof Symbol>`u`?null:Xl(Symbol.prototype.toString),Gl=Xl(Object.prototype.hasOwnProperty),Kl=Xl(Object.prototype.toString),ql=RegExp.prototype.test,Jl=function(e,t){return e instanceof RegExp&&(e.lastIndex=0),Kc(ql,e,[t])},Yl=Zl(TypeError);function Xl(e){return function(t){var n=[...arguments].slice(1);return Kc(e,t,n)}}function Zl(e){return function(){return qc(e,[...arguments])}}function Ql(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:Fl;if(Rc&&Rc(e,null),!Dl(t))return e;let r=t.length;for(;r--;){let i=t[r];if(typeof i==`string`){let e=n(i);e!==i&&(zc(t)||(t[r]=e),i=e)}e[i]=!0}return e}function $l(e){for(let t=0;t<e.length;t++)Gl(e,t)||(e[t]=null);return e}function Du(e){let t=Wc(null);for(let r of Ic(e)){var n=Nc(r,2);let i=n[0],a=n[1];Gl(e,i)&&(t[i]=Dl(a)?$l(a):a&&typeof a==`object`&&a.constructor===Object?Du(a):a)}return t}function Ou(e){let t=Wc(null),n=Lc(e),r=n.length;for(;r--;)t[n[r]]=e[n[r]];return t}function ku(e){switch(typeof e){case`string`:return e;case`number`:return Vl(e);case`boolean`:return Hl(e);case`bigint`:return Ul?Ul(e):`0`;case`symbol`:return Wl?Wl(e):`Symbol()`;case`undefined`:return Kl(e);case`function`:case`object`:{if(e===null)return Kl(e);let t=e,n=Au(t,`toString`);if(typeof n==`function`){let e=n(t);return typeof e==`string`?e:Kl(e)}return Kl(e)}default:return Kl(e)}}function Au(e,t){for(;e!==null;){let n=Vc(e,t);if(n){if(n.get)return Xl(n.get);if(typeof n.value==`function`)return Xl(n.value)}e=Bc(e)}return function(){return null}}function ju(e,t){for(;e!==null;){let n=Vc(e,t);if(n)return n.get?Xl(n.get):null;e=Bc(e)}return null}function Mu(e){if(!e)return!1;try{return Jl(e,``),!0}catch{return!1}}var Nu=Hc(`a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr`.split(`.`)),Pu=Hc(`svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern`.split(`.`)),Fu=Hc([`feBlend`,`feColorMatrix`,`feComponentTransfer`,`feComposite`,`feConvolveMatrix`,`feDiffuseLighting`,`feDisplacementMap`,`feDistantLight`,`feDropShadow`,`feFlood`,`feFuncA`,`feFuncB`,`feFuncG`,`feFuncR`,`feGaussianBlur`,`feImage`,`feMerge`,`feMergeNode`,`feMorphology`,`feOffset`,`fePointLight`,`feSpecularLighting`,`feSpotLight`,`feTile`,`feTurbulence`]),Iu=Hc([`animate`,`color-profile`,`cursor`,`discard`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`foreignobject`,`hatch`,`hatchpath`,`mesh`,`meshgradient`,`meshpatch`,`meshrow`,`missing-glyph`,`script`,`set`,`solidcolor`,`unknown`,`use`]),Lu=Hc(`math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts`.split(`.`)),Ru=Hc([`maction`,`maligngroup`,`malignmark`,`mlongdiv`,`mscarries`,`mscarry`,`msgroup`,`mstack`,`msline`,`msrow`,`semantics`,`annotation`,`annotation-xml`,`mprescripts`,`none`]),zu=Hc([`#text`]),Bu=Hc(`accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns`.split(`.`)),Vu=Hc(`accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan`.split(`.`)),Hu=Hc(`accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns`.split(`.`)),Uu=Hc([`xlink:href`,`xml:id`,`xlink:title`,`xml:space`,`xmlns:xlink`]),Wu=Uc(/{{[\w\W]*|^[\w\W]*}}/g),Gu=Uc(/<%[\w\W]*|^[\w\W]*%>/g),Ku=Uc(/\${[\w\W]*/g),qu=Uc(/{{|}}|\${|<%|%>/),Ju=Uc(/[^\t\n\f\r ]/),Yu=Uc(/\u0000/g),Xu=Uc(/^data-[\-\w.\u00B7-\uFFFF]+$/),Zu=Uc(/^aria-[\-\w]+$/),Qu=Uc(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),$u=Uc(/^(?:\w+script|data):/i),Dd=Uc(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),Od=Uc(/^html$/i),kd=Uc(/^[a-z][.\w]*(-[.\w]+)+$/i),Ad=Uc(/<[/\w!]/g),jd=Uc(/<[/\w]/g),Md=Uc(/<[/\w]|^-?>|--!?>|<!-$/g),Nd=Uc(/<\/no(script|embed|frames)/i),Pd=Uc(/\/>/i),Fd=Uc(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),Id=Uc(/^[\r\n\t ]+/),Ld={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},Rd=Hc(Ql({},[`style`,`script`,`xmp`,`iframe`,`noembed`,`noframes`,`plaintext`,`noscript`])),zd=Hc(Ql({},[`textarea`,`title`])),Bd=Hc(Ql({},[`area`,`base`,`basefont`,`bgsound`,`br`,`col`,`embed`,`frame`,`hr`,`img`,`input`,`keygen`,`link`,`meta`,`param`,`source`,`track`,`wbr`])),Vd=function(){return typeof window>`u`?null:window},Hd=function(e,t){if(typeof e!=`object`||typeof e.createPolicy!=`function`)return null;let n=null,r=`data-tt-policy-suffix`;t&&t.hasAttribute(r)&&(n=t.getAttribute(r));let i=`dompurify`+(n?`#`+n:``);try{return e.createPolicy(i,{createHTML(e){return e},createScriptURL(e){return e}})}catch{return console.warn(`TrustedTypes policy `+i+` could not be created.`),null}},Ud=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},Wd=function(e,t,n,r){return Gl(e,t)&&Dl(e[t])?Ql(r.base?Ou(r.base):{},e[t],r.transform):n},Gd=function(e,t,n){let r=Gl(e,t)?e[t]:void 0;return r&&typeof r==`object`?Du(r):n};function Kd(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:Vd(),t=e=>Kd(e);if(t.version=`3.5.1`,t.removed=[],!e||!e.document||e.document.nodeType!==Ld.document||!e.Element)return t.isSupported=!1,t;let n=e.document,r=n,i=r.currentScript,a=e.HTMLTemplateElement,o=e.Node,s=e.Element,c=e.NodeFilter,l=e.DOMParser,u=e.MutationObserver,d=e.trustedTypes,f=s.prototype,p=Au(f,`remove`),m=Au(f,`removeChild`),h=Au(f,`removeAttributeNode`),g=Au(f,`nextSibling`),_=Au(f,`childNodes`),ee=Au(f,`parentNode`),te=Au(f,`shadowRoot`),ne=Au(f,`attributes`),re=o&&o.prototype?Au(o.prototype,`nodeType`):null,ie=o&&o.prototype?Au(o.prototype,`nodeName`):null,ae=o&&o.prototype?Au(o.prototype,`ownerDocument`):null,oe=function(e){return re?re(e):e.nodeType},se=function(e){return ie?ie(e):e.nodeName},ce=ju(f,`namespaceURI`),le=function(e){return ce?ce(e):e.namespaceURI},ue=function(e){return oe(e)===Ld.element?ne(e):null};if(typeof a==`function`){let e=n.createElement(`template`);e.content&&e.content.ownerDocument&&(n=e.content.ownerDocument)}let de,fe=``,pe,me=!1,he=0,ge=function(){if(he>0)throw Yl(`A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.`)},_e=function(e){ge(),he++;try{return de.createHTML(e)}finally{he--}},v=function(e){return de&&St?_e(e):e},ve=function(e){ge(),he++;try{return de.createScriptURL(e)}finally{he--}},ye=function(){return me||=(pe=Hd(d,i),!0),pe},y=n,b=y.implementation,be=y.createNodeIterator,x=y.createDocumentFragment,xe=y.getElementsByTagName,Se=r.importNode,Ce=Ud();t.isSupported=typeof Ic==`function`&&typeof ee==`function`&&b&&b.createHTMLDocument!==void 0;let we=Wu,Te=Gu,Ee=Ku,et=Xu,tt=Zu,S=$u,nt=Dd,rt=kd,it=Qu,C=null,at=Ql({},[...Nu,...Pu,...Fu,...Lu,...zu]),w=null,T=Ql({},[...Bu,...Vu,...Hu,...Uu]),ot=null,st=null,ct=null,lt=Object.seal(Wc(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}})),ut=!0,dt=!0,ft=!1,pt=!0,E=!1,mt=!0,ht=!1,gt=!1,_t=null,vt=null,yt=!1,bt=!1,xt=!1,St=!1,Ct=!0,wt=!1,Tt=`user-content-`,Et=!0,en=!1,tn=null,nn=null,rn=!1,an=null,on=Ql({},`annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp`.split(`.`)),sn=null,cn=Ql({},[`audio`,`video`,`img`,`source`,`image`,`track`]),ln=null,un=Ql({},[`alt`,`class`,`for`,`id`,`label`,`name`,`pattern`,`placeholder`,`role`,`summary`,`title`,`value`,`style`,`xmlns`]),dn=`http://www.w3.org/1998/Math/MathML`,fn=`http://www.w3.org/2000/svg`,pn=`http://www.w3.org/1999/xhtml`,mn=pn,hn=!1,gn=null,_n=Ql({},[dn,fn,pn],Il),vn=Hc(Ql({},[`mi`,`mo`,`mn`,`ms`,`mtext`])),yn=null,bn=Hc(Ql({},[`annotation-xml`])),xn=null,Sn=Hc(Wc(null)),Cn=Ql({},[`title`,`style`,`font`,`a`,`script`]),wn=null,Tn=[`application/xhtml+xml`,`text/html`],En=null,er=null,tr=null,nr=n.createElement(`form`),rr=function(e){return e instanceof RegExp||e instanceof Function},ir=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};e&&typeof e==`object`||(e={}),e=Du(e),wn=Tn.indexOf(e.PARSER_MEDIA_TYPE)===-1?`text/html`:e.PARSER_MEDIA_TYPE,En=wn===`application/xhtml+xml`?Il:Fl,C=Wd(e,`ALLOWED_TAGS`,at,{transform:En}),w=Wd(e,`ALLOWED_ATTR`,T,{transform:En}),gn=Wd(e,`ALLOWED_NAMESPACES`,_n,{transform:Il}),ln=Wd(e,`ADD_URI_SAFE_ATTR`,un,{transform:En,base:un}),sn=Wd(e,`ADD_DATA_URI_TAGS`,cn,{transform:En,base:cn}),an=Wd(e,`FORBID_CONTENTS`,on,{transform:En}),st=Wd(e,`FORBID_TAGS`,Wc(null),{transform:En}),ct=Wd(e,`FORBID_ATTR`,Wc(null),{transform:En}),rn=Gl(e,`USE_PROFILES`)?e.USE_PROFILES&&typeof e.USE_PROFILES==`object`?Du(e.USE_PROFILES):e.USE_PROFILES:!1,ut=e.ALLOW_ARIA_ATTR!==!1,dt=e.ALLOW_DATA_ATTR!==!1,ft=e.ALLOW_UNKNOWN_PROTOCOLS||!1,pt=e.ALLOW_SELF_CLOSE_IN_ATTR!==!1,E=e.SAFE_FOR_TEMPLATES||!1,mt=e.SAFE_FOR_XML!==!1,ht=e.WHOLE_DOCUMENT||!1,bt=e.RETURN_DOM||!1,xt=e.RETURN_DOM_FRAGMENT||!1,St=e.RETURN_TRUSTED_TYPE||!1,yt=e.FORCE_BODY||!1,Ct=e.SANITIZE_DOM!==!1,wt=e.SANITIZE_NAMED_PROPS||!1,Et=e.KEEP_CONTENT!==!1,en=e.IN_PLACE||!1,it=Mu(e.ALLOWED_URI_REGEXP)?e.ALLOWED_URI_REGEXP:Qu,mn=typeof e.NAMESPACE==`string`?e.NAMESPACE:pn,yn=Gd(e,`MATHML_TEXT_INTEGRATION_POINTS`,vn),xn=Gd(e,`HTML_INTEGRATION_POINTS`,bn);let t=Gd(e,`CUSTOM_ELEMENT_HANDLING`,Sn);if(ot=Wc(null),Gl(t,`tagNameCheck`)&&rr(t.tagNameCheck)&&(ot.tagNameCheck=t.tagNameCheck),Gl(t,`attributeNameCheck`)&&rr(t.attributeNameCheck)&&(ot.attributeNameCheck=t.attributeNameCheck),Gl(t,`allowCustomizedBuiltInElements`)&&typeof t.allowCustomizedBuiltInElements==`boolean`&&(ot.allowCustomizedBuiltInElements=t.allowCustomizedBuiltInElements),Uc(ot),E&&(dt=!1),xt&&(bt=!0),rn&&((Gl(e,`ALLOWED_TAGS`)||Gl(e,`ALLOWED_ATTR`))&&typeof console<`u`&&typeof console.warn==`function`&&console.warn(`DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.`),C=Ql({},zu),w=Wc(null),rn.html===!0&&(Ql(C,Nu),Ql(w,Bu)),rn.svg===!0&&(Ql(C,Pu),Ql(w,Vu),Ql(w,Uu)),rn.svgFilters===!0&&(Ql(C,Fu),Ql(w,Vu),Ql(w,Uu)),rn.mathMl===!0&&(Ql(C,Lu),Ql(w,Hu),Ql(w,Uu))),lt.tagCheck=null,lt.attributeCheck=null,Gl(e,`ADD_TAGS`)&&(typeof e.ADD_TAGS==`function`?lt.tagCheck=e.ADD_TAGS:Dl(e.ADD_TAGS)&&(C===at&&(C=Ou(C)),Ql(C,e.ADD_TAGS,En))),Gl(e,`ADD_ATTR`)&&(typeof e.ADD_ATTR==`function`?lt.attributeCheck=e.ADD_ATTR:Dl(e.ADD_ATTR)&&(w===T&&(w=Ou(w)),Ql(w,e.ADD_ATTR,En))),Gl(e,`ADD_FORBID_CONTENTS`)&&Dl(e.ADD_FORBID_CONTENTS)&&(an===on&&(an=Ou(an)),Ql(an,e.ADD_FORBID_CONTENTS,En)),Et&&(C[`#text`]=!0),ht&&Ql(C,[`html`,`head`,`body`]),C.table&&(C.tbody=!0,delete st.tbody),e.TRUSTED_TYPES_POLICY){if(typeof e.TRUSTED_TYPES_POLICY.createHTML!=`function`)throw Yl(`TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.`);if(typeof e.TRUSTED_TYPES_POLICY.createScriptURL!=`function`)throw Yl(`TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.`);let t=de;de=e.TRUSTED_TYPES_POLICY;try{fe=_e(``)}catch(e){throw de=t,e}}else e.TRUSTED_TYPES_POLICY===null?(de=void 0,fe=``):(de===void 0&&(de=ye()),de&&typeof fe==`string`&&(fe=_e(``)));er=Hc(e)},ar=Ql({},[...Pu,...Fu,...Iu]),or=Ql({},[...Lu,...Ru]),sr=function(e,t,n){return t===pn?e===`svg`:t===dn?e===`svg`&&(n===`annotation-xml`||yn[n]):!!ar[e]},cr=function(e,t,n){return t===pn?e===`math`:t===fn?e===`math`&&xn[n]:!!or[e]},lr=function(e,t,n){return t===fn&&!xn[n]||t===dn&&!yn[n]?!1:!or[e]&&(Cn[e]||!ar[e])},ur=function(e){let t=le(e),n=Fl(se(e)),r=ee(e),i=mn,a=`template`;return r&&oe(r)===Ld.element&&(i=le(r),a=Fl(se(r))),gn[t]?t===fn?sr(n,i,a):t===dn?cr(n,i,a):t===pn?lr(n,i,a):wn===`application/xhtml+xml`:!1},dr=function(e){Zc(t.removed,{element:e}),ei(e);try{ee(e).removeChild(e)}catch{if(p(e),!ee(e))throw Yl(`a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place`)}},fr=function(e,t,n){try{h(e,t)}catch{try{e.removeAttribute(n)}catch{}}},pr=function(e){_r(e);let t=_(e);t&&Jc(Qc(t),t=>{try{m(e,t)}catch{}}),oe(e)===Ld.element&&hr(e,!1)},mr=function(e,n,r){if(!r)try{r=n.getAttributeNode(e)}catch{r=null}if(Zc(t.removed,{attribute:r||null,from:n}),r)fr(n,r,e);else try{n.removeAttribute(e)}catch{}if(e===`is`){if(bt||xt)try{dr(n)}catch{}else try{n.setAttribute(e,``)}catch{}}},hr=function(e,t){let n=ne(e);if(n)for(let r=n.length-1;r>=0;--r){let i=n[r],a=i&&i.name;typeof a==`string`&&!(t&&w[En(a)])&&fr(e,i,a)}},gr=function(e,t){let n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=[e];for(;r.length>0;){let e=r.pop();if(t(e)===!1)continue;if(n&&oe(e)===Ld.element){let t=te(e);fi(t)&&r.push(t)}let i=_(e);if(i)for(let e=i.length-1;e>=0;--e)r.push(i[e])}},_r=function(e){gr(e,e=>{oe(e)===Ld.element&&hr(e,!0)})},vr=function(e){let t=[];return gr(e,e=>{t.push(e)},!0),t},yr=function(e){let t=null;return u&&Jc(e,e=>{oe(e)===Ld.element&&En(se(e))===`selectedcontent`&&(t||=new u(()=>void 0)).observe(e,{childList:!0})}),t},br=function(e){Jc(e.takeRecords(),e=>{Jc(e.addedNodes,_r),Jc(e.removedNodes,_r)}),e.disconnect()},xr=function(e,t){let n=Ol();Jc(vr(e),e=>{oe(e)===Ld.element&&kl(n,e)}),Jc(t,e=>{oe(e)===Ld.element&&!Al(n,e)&&hr(e,!0)})},Sr=function(e,n){let r=!1;return Jc(t.removed,t=>{t.element&&(r||=t.element===e,_r(t.element))}),xr(e,n),r},Cr=function(e,t){pr(e),Sr(e,t)},wr=function(e,t){let n=tn,r=null,i=()=>(r||(r=Ol(),Jc(t,e=>{kl(r,e)})),r);for(let t=0;;t++){let r=vr(e),a=[e],o=!1;if(Jc(r,e=>{oe(e)===Ld.documentFragment?Zc(a,e):!o&&!Al(n,e)&&(o=Al(i(),e))}),!o)return;if(t>=8)throw Yl(`the tree kept changing during in-place sanitization; refusing to return it`);Jc(a,(t,n)=>{Tr(t,n>0,e,i())})}},Tr=function(e,t,n,r){let i=ii(e),a;for(;a=i.nextNode();)Al(r,a)&&!Al(tn,a)&&(t&&mi(Ce.uponSanitizeShadowNode,a,null),na(a,n))},Er=function(e){if(!tn)return;kl(tn,e);let t=Nl(nn,e);if(t!==void 0){if(t>=8)throw Yl(`the tree kept changing during in-place sanitization; refusing to return it`);Pl(nn,e,t+1)}},ei=function(e){tn&&(jl(tn,e),Nl(nn,e)===void 0&&Pl(nn,e,0))},ti=function(e,t){return mt?e===`patchsrc`||e===`for`&&t!==`label`&&t!==`output`:!1},ni=function(e){mt&&gr(e,e=>{let t=oe(e);if(t===Ld.processingInstruction||t===Ld.comment&&Jl(jd,e.data)){try{p(e)}catch{}return!1}if(t===Ld.element){let t=e,n=En(se(e));try{t.hasAttribute&&t.hasAttribute(`patchsrc`)&&t.removeAttribute(`patchsrc`),t.hasAttribute&&t.hasAttribute(`for`)&&ti(`for`,n)&&t.removeAttribute(`for`)}catch{}}return!0})},ri=function(e){let t=null,r=null;if(yt)e=`<remove></remove>`+e;else{let t=Ll(e,Id);r=t&&t[0]}wn===`application/xhtml+xml`&&mn===pn&&(e=`<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>`+e+`</body></html>`);let i=de?_e(e):e;if(mn===pn)try{t=new l().parseFromString(i,wn)}catch{}if(!t||!t.documentElement){t=b.createDocument(mn,`template`,null);try{t.documentElement.innerHTML=hn?fe:i}catch{}}let a=t.body||t.documentElement;return e&&r&&a.insertBefore(n.createTextNode(r),a.childNodes[0]||null),mn===pn?xe.call(t,ht?`html`:`body`)[0]:ht?t.documentElement:a},ii=function(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=ae?ae(e):e.ownerDocument;return be.call(n||e,e,(t?0:c.SHOW_ELEMENT)|c.SHOW_COMMENT|c.SHOW_TEXT|c.SHOW_PROCESSING_INSTRUCTION|c.SHOW_CDATA_SECTION,null)},ai=function(e){return e=Rl(e,we,` `),e=Rl(e,Te,` `),e=Rl(e,Ee,` `)},oi=function(e){li(e);let t=e.querySelectorAll?.call(e,`template`);t&&Jc(t,e=>{fi(e.content)&&oi(e.content)})},si=Ql({},[`caption`,`colgroup`,`col`,`thead`,`tbody`,`tfoot`,`tr`,`td`,`th`,`style`,`script`,`template`]),ci=function(e){if(wn===`application/xhtml+xml`)return;let t=e.querySelectorAll?.call(e,`table,tbody,thead,tfoot,tr,colgroup`);t&&t.length!==0&&Jc(t,t=>{Jc(Qc(_(t)),n=>{let r=oe(n);if(!(r===Ld.text?Jl(Ju,n.data):r===Ld.element&&!si[Fl(se(n))]))return;let i=t;for(;i&&Fl(se(i))!==`table`;)i=i===e?null:ee(i);let a=i&&i!==e?ee(i):null;if(a)try{a.insertBefore(n,i)}catch{}})})},li=function(e){ci(e),e.normalize();let t=ii(e,!0),n=null,r=t.nextNode();for(;r;){let e=r.data;if(Jl(Yu,e)&&(e=Rl(e,Yu,``),r.data=e),Jl(qu,e)&&(e=ai(e),r.data=e),e&&oe(r)===Ld.text){if(n){let t=n.data;Jl(qu,t[t.length-1]+e[0])&&(n.data=ai(t+e[0]))}n=r}r=t.nextNode()}},ui=function(e){let t=ie?ie(e):null;return typeof t!=`string`||En(t)!==`form`?!1:typeof e.nodeName!=`string`||typeof e.textContent!=`string`||typeof e.removeChild!=`function`||e.attributes!==ne(e)||typeof e.removeAttribute!=`function`||typeof e.removeAttributeNode!=`function`||typeof e.getAttributeNode!=`function`||typeof e.setAttribute!=`function`||typeof e.namespaceURI!=`string`||typeof e.insertBefore!=`function`||typeof e.hasChildNodes!=`function`||e.nodeType!==re(e)||e.childNodes!==_(e)},di=function(e){if(!re||typeof e!=`object`||!e)return null;try{let t=re(e);return typeof t==`number`?t:null}catch{return null}},fi=function(e){return di(e)===Ld.documentFragment},pi=function(e){return di(e)!==null};function mi(e,n,r){e.length!==0&&Jc(e,e=>{e.call(t,n,r,er)})}let hi=function(e,t){let n=!!Bd[t],r=!!Rd[t];return!n&&!r&&!zd[t]||le(e)!==pn?!1:n?e.hasChildNodes():pi(e.firstElementChild)?!0:r&&typeof e.textContent==`string`&&Jl(Ad,e.textContent)},gi=function(e,t,n,r){return!!(mt&&n===Ld.element&&(t!==`body`||ee(e)!==r)&&e.hasChildNodes()&&!pi(e.firstElementChild)&&Jl(Ad,e.textContent)&&Jl(Ad,e.innerHTML)||mt&&n===Ld.element&&hi(e,t)||n===Ld.processingInstruction||mt&&n===Ld.comment&&Jl(Md,e.data))},_i=function(e,t){return e instanceof RegExp?Jl(e,t):e instanceof Function&&!!e(t,...[...arguments].slice(2))},vi=function(e,t,n){if(!st[t]&&wi(t)&&_i(ot.tagNameCheck,t))return!1;if(Et&&!an[t]&&!an[Fl(t)]){let t=ee(e),r=_(e);if(r&&t&&e!==n){let n=r.length;for(let i=n-1;i>=0;--i)t.insertBefore(r[i],g(e))}}return dr(e),!0},yi=function(e,t,n,r){return e.length===0?t:t===n||t===r?Ou(t):t},bi=function(e,t){return e===t||ee(e)!==null?!1:(en&&_r(e),ei(e),!0)},xi=function(e,n){if(Er(e),mi(Ce.beforeSanitizeElements,e,null),bi(e,n))return!0;if(ui(e))return dr(e),!0;let r=En(se(e)),i=oe(e);if(C=yi(Ce.uponSanitizeElement,C,at,_t),mi(Ce.uponSanitizeElement,e,{tagName:r,allowedTags:C}),bi(e,n))return!0;if(gi(e,r,i,n))return dr(e),!0;if((st[r]||!(lt.tagCheck instanceof Function&&lt.tagCheck(r))&&!C[r])&&vi(e,r,n))return!0;if(i===Ld.element&&!ur(e)||(r===`noscript`||r===`noembed`||r===`noframes`)&&Jl(Nd,e.innerHTML))return dr(e),!0;if(E&&i===Ld.text){let n=e.textContent,r=ai(n);n!==r&&(Zc(t.removed,{element:e.cloneNode()}),e.textContent=r)}return mi(Ce.afterSanitizeElements,e,null),bi(e,n)},Si=function(e,t,r){if(ct[t]||ti(t,e)||Ct&&(t===`id`||t===`name`)&&(r in n||r in nr))return!1;let i=w[t]||lt.attributeCheck instanceof Function&&lt.attributeCheck(t,e);if(dt&&Jl(et,t)||ut&&Jl(tt,t))return!0;if(!i)return wi(e)&&_i(ot.tagNameCheck,e)&&_i(ot.attributeNameCheck,t,e)||t===`is`&&ot.allowCustomizedBuiltInElements&&_i(ot.tagNameCheck,r);if(ln[t])return!0;let a=Rl(r,nt,``);return Jl(it,a)||(t===`src`||t===`xlink:href`||t===`href`)&&e!==`script`&&zl(r,`data:`)===0&&sn[e]||ft&&!Jl(S,a)?!0:!r},Ci=Ql({},[`annotation-xml`,`color-profile`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`missing-glyph`]),wi=function(e){return!Ci[Fl(e)]&&Jl(rt,e)},Ti=function(e,t,n,r){if(de&&typeof d==`object`&&typeof d.getAttributeType==`function`&&!n)switch(d.getAttributeType(e,t)){case`TrustedHTML`:return _e(r);case`TrustedScriptURL`:return ve(r)}return r},Ei=function(e,t,n,r){try{return n?e.setAttributeNS(n,t,r):e.setAttribute(t,r),!ui(e)||(dr(e),!1)}catch{return mr(t,e),!1}},ea=function(e,t){return mt&&Jl(Fd,t)?!0:Fl(e)===`attributename`&&zl(t,`href`)!==-1},ta=function(e,n){if(mi(Ce.beforeSanitizeAttributes,e,null),bi(e,n))return;let r=ue(e);if(!r||ui(e))return;w=yi(Ce.uponSanitizeAttribute,w,T,vt);let i={attrName:``,attrValue:``,keepAttr:!0,allowedAttributes:w,forceKeepAttr:void 0},a=r.length,o=En(se(e));for(;a--;){let n=r[a];if(!n)continue;let s=n.name,c=n.namespaceURI,l=n.value,u=En(s),d=l,f=s===`value`?d:Bl(d),p=!1;i.attrName=u,i.attrValue=f,i.keepAttr=!0,i.forceKeepAttr=void 0,mi(Ce.uponSanitizeAttribute,e,i),f=i.attrValue,wt&&(u===`id`||u===`name`)&&zl(f,Tt)!==0&&(mr(s,e,n),f=Tt+f,p=!0),ea(s,f)?mr(s,e,n):i.forceKeepAttr||(i.keepAttr?!pt&&Jl(Pd,f)?mr(s,e,n):(E&&(f=ai(f)),Si(o,u,f)?(f=Ti(o,u,c,f))!==d&&Ei(e,s,c,f)&&p&&Xc(t.removed):mr(s,e,n)):mr(s,e,n))}mi(Ce.afterSanitizeAttributes,e,null),bi(e,n)},na=function(e,t){xi(e,t),ta(e,t),fi(e.content)&&D(e.content)},D=function(e){let t=null,n=ii(e);for(mi(Ce.beforeSanitizeShadowDOM,e,null);t=n.nextNode();)if(mi(Ce.uponSanitizeShadowNode,t,null),na(t,e),oe(t)===Ld.element){let e=te(t);fi(e)&&(ra(e),D(e))}E&&li(e),mi(Ce.afterSanitizeShadowDOM,e,null)},ra=function(e){let t=[{node:e,shadow:null}];for(;t.length>0;){let e=t.pop();if(e.shadow){D(e.shadow);continue}let n=e.node,r=oe(n)===Ld.element,i=_(n);if(i)for(let e=i.length-1;e>=0;--e)t.push({node:i[e],shadow:null});if(r){let e=ie?ie(n):null;if(typeof e==`string`&&En(e)===`template`){let e=n.content;fi(e)&&t.push({node:e,shadow:null})}}if(r){let e=te(n);fi(e)&&t.push({node:null,shadow:e},{node:e,shadow:null})}}},ia=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=null,a=null,o=null,s=null;if((hn=!e)&&(e=`<!-->`),typeof e!=`string`&&!pi(e)&&typeof(e=ku(e))!=`string`)throw Yl(`dirty is not a string, aborting`);if(!t.isSupported)return e;gt?(C=_t,w=vt):ir(n),tr=er,t.removed=[];let c=en&&typeof e!=`string`&&pi(e),l=[],u=tn,d=nn;if(c){ni(e),l=vr(e);let t=se(e);if(typeof t==`string`){let n=En(t);if(!C[n]||st[n])throw Cr(e,l),Yl(`root node is forbidden and cannot be sanitized in-place`)}if(ui(e))throw Cr(e,l),Yl(`root node is clobbered and cannot be sanitized in-place`);tn=Ol(),nn=Ml()}else if(pi(e)){i=ri(`<!---->`);let t=i.ownerDocument;a=t.importNode(e,!0);let n=a.nodeType===Ld.element&&le(a)===pn;n&&t.body&&a.nodeName===`BODY`?(t.documentElement.replaceChild(a,t.body),i=a):n&&a.nodeName===`HTML`?(t.replaceChild(a,t.documentElement),i=a):i.appendChild(a),ra(i)}else{if(!bt&&!E&&!ht&&e.indexOf(`<`)===-1)return v(e);if(!(i=ri(e)))return bt?null:St?fe:``}i&&yt&&dr(i.firstChild);let f=c?e:i,p=null;try{c&&(p=yr(l),ra(e));let t=ii(f);for(;o=t.nextNode();)na(o,f);c&&wr(e,l)}catch(t){throw c&&Cr(e,l),t}finally{p&&br(p),tn=u,nn=d}if(c){if(Sr(e,l))throw Yl(`a node selected for removal could not be safely returned; refusing to sanitize in place`);return E&&oi(e),e}if(bt){if(E&&oi(i),xt)for(s=x.call(i.ownerDocument);i.firstChild;)s.appendChild(i.firstChild);else s=i;return(w.shadowroot||w.shadowrootmode)&&(s=Se.call(r,s,!0)),s}E&&li(i);let m=ht?i.outerHTML:i.innerHTML;return ht&&C[`!doctype`]&&i.ownerDocument&&i.ownerDocument.doctype&&i.ownerDocument.doctype.name&&Jl(Od,i.ownerDocument.doctype.name)&&(m=`<!DOCTYPE `+i.ownerDocument.doctype.name+`>
`+m),v(m)};return t.sanitize=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=tr,i=C,a=w,o=t.removed;tr=null;try{return ia(e,n)}finally{tr=r,r&&(gt||ir(r),C=i,w=a,t.removed=o)}},t.setConfig=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};ir(e),gt=!0,_t=C,vt=w},t.clearConfig=function(){er=null,gt=!1,_t=null,vt=null,de=pe,fe=``},t.isValidAttribute=function(e,t,n){er||ir({});let r=En(e),i=En(t);return typeof n==`string`&&(ea(t,n)||!pt&&Jl(Pd,n))?!1:Si(r,i,n)},t.addHook=function(e,t){typeof t==`function`&&Gl(Ce,e)&&Zc(Ce[e],t)},t.removeHook=function(e,t){if(Gl(Ce,e)){if(t!==void 0){let n=Yc(Ce[e],t);return n===-1?void 0:$c(Ce[e],n,1)[0]}return Xc(Ce[e])}},t.removeHooks=function(e){Gl(Ce,e)&&(Ce[e]=[])},t.removeAllHooks=function(){Ce=Ud()},t}var qd=Kd();function Jd(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var Yd=Jd();function Xd(e){Yd=e}var Zd={exec:()=>null};function Qd(e){let t=[];return n=>{let r=Math.max(0,Math.min(3,n-1)),i=t[r];return i||(i=e(r),t[r]=i),i}}function X(e,t=``){let n=typeof e==`string`?e:e.source,r={replace:(e,t)=>{let i=typeof t==`string`?t:t.source;return i=i.replace(Of.caret,`$1`),n=n.replace(e,i),r},getRegex:()=>new RegExp(n,t)};return r}var $d=((e=``)=>{try{return!!RegExp(`(?<=1)(?<!1)`+e)}catch{return!1}})(),Df=`^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)`,Of={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,listInterruptsParagraph:/^ {0,3}(?:[*+-]|0{0,8}1[.)])[ \t]+[^ \t\n]/,indentCodeCompensation:/^( {1,3})(?:`{3}|~{3})/,beginningSpace:/^[ \t]{1,3}/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,leadingSpaceTabGlobal:/^[ \t]+/gm,multipleSpaceGlobal:/\s+/g,multipleSpaceTabGlobal:/[ \t\r\n]+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,textIndentedContinuation:/^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,blockquoteMarkerWhitespace:/^( {0,3}>)(\t[ \t]*)/gm,blockquoteFenceOpen:/^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/,blockquoteFenceClose:/^ {0,3}(`{3,}|~{3,})[ \t]*$/,blockquoteListItemStart:/^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/,nestedBlockMarker:/^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/,listSetextUnderline:/^ {0,3}(?:=+|-+)[ \t]*$/,setextContinuationIndent:/\n[ \t]+/g,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\][ \t]+\S/,listReplaceTask:/^\[[ xX]\][ \t]+/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableHeader:RegExp(Df+`(?:\\n|$)`),tableDelimiter:/[:|]/,tableContent:/[^ \t\r\n]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,numericCharacterReferenceOrAmpersand:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:e=>RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:Qd(e=>RegExp(`^ {0,${e}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:Qd(e=>RegExp(`^ {0,${e}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:Qd(e=>RegExp(`^ {0,${e}}(?:\`{3,}(?=[^\`\\n]*(?:\\n|$))|~~~)`)),headingBeginRegex:Qd(e=>RegExp(`^ {0,${e}}#{1,6}(?:[ \\t\\n]|$)`)),pedanticHeadingBeginRegex:Qd(e=>RegExp(`^ {0,${e}}#`)),htmlBeginRegex:Qd(e=>RegExp(`^ {0,${e}}(?:</?(?:${If})(?:[ \\t]+|\\n|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,`i`)),blockquoteBeginRegex:Qd(e=>RegExp(`^ {0,${e}}>`)),nestedContainerMarkers:/^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/,listTextInterrupt:/^(?:[><]|#{1,6}(?:[ \t]|$)|```|~~~|(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)|(?:=+|-+)[ \t]*$|(?:[-*_][ \t]*){3,}$)|\|/},kf=/^(?:[ \t]*(?:\n|$))+/,Af=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,jf=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/,Mf=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,Nf=/^ {0,3}(#{1,6})(?=[ \t\n]|$)(.*)(?:\n+|$)/,Pf=/ {0,3}#{1,6}(?:[ \t\n]|$)/,Ff=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,If=`address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul`,Lf=X(` {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`).replace(`tag`,If).getRegex(),Rf=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?![ \t]*\n|listInterrupt|fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/,zf=(e,t=Of.listInterruptsParagraph)=>X(Rf).replace(`listInterrupt`,t).replace(/bull/g,Ff).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,e).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/\|table/g,``).replace(/html/g,Lf).getRegex(),Bf=zf(Pf),Vf=X(Rf).replace(`listInterrupt`,Of.listInterruptsParagraph).replace(/bull/g,Ff).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}(?=[^`\n]*(?:\n|$))|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,Pf).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).replace(/html/g,Lf).getRegex(),Hf=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,Uf=/^[^\n]+/,Wf=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/,Gf=X(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace(`label`,Wf).replace(`title`,/(?:"(?:\\[^\n]|\\(?=\n)|[^"\\\n]|\n(?![ \t]*\n))*"|'(?:\\[^\n]|\\(?=\n)|[^'\\\n]|\n(?![ \t]*\n))*'|\((?:\\[^\n]|\\(?=\n)|[^()\\\n]|\n(?![ \t]*\n))*\))/).getRegex(),Kf=X(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,Ff).getRegex(),qf=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,Jf=X(`^ {0,3}(?:<(script|pre|style|textarea)(?:[\\s>]|$)[\\s\\S]*?(?:</(?:script|pre|style|textarea)>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<(?=\\?)[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*[ \\t]*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))`,`i`).replace(`comment`,qf).replace(`tag`,If).replace(`attribute`,/[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex(),Yf=(e,t=Pf)=>X(Hf).replace(`hr`,Mf).replace(`heading`,t).replace(`|lheading`,``).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,e).replace(`html`,Lf).getRegex(),Xf=Yf(Of.listInterruptsParagraph),Zf=/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/,Qf=Yf(Zf),$f=/ {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/,Dp=e=>X(/^(first)(?:next)*/).replace(`first`,X($f).replace(`blank`,/[ \t]*(?:\n|$)| {4}/).getRegex()).replace(`next`,X($f).replace(`blank`,/[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g,e).getRegex(),Op={blockquote:Dp(Qf),code:Af,def:Gf,fences:jf,heading:Nf,hr:Mf,html:Jf,lheading:Bf,lheadingAfterDef:X(Bf).replace(`(?: {4}| {0,3}\\t)|`,``).getRegex(),list:Kf,newline:kf,paragraph:Xf,table:Zd,text:Uf},kp=X(Df+`(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)`).replace(`hr`,Mf).replace(`heading`,Pf).replace(`blockquote`,` {0,3}>`).replace(`code`,`(?: {4}| {0,3}	)[^\\n]`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,Zf).replace(`html`,Lf).getRegex(),Ap={...Op,lheading:Vf,lheadingAfterDef:X(Vf).replace(`(?: {4}| {0,3}\\t)|`,``).getRegex(),table:kp,paragraph:X(Hf).replace(`hr`,Mf).replace(`heading`,Pf).replace(`|lheading`,``).replace(`table`,Of.tableHeader).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,Of.listInterruptsParagraph).replace(`html`,Lf).getRegex()},jp=/ {0,3}#{1,6}(?:\s|$)/,Mp=zf(jp,/bull /),Np={...Op,blockquote:Dp(Yf(Zf,jp)),html:X(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace(`comment`,qf).replace(/tag/g,`(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b`).getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:Zd,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:X(Hf).replace(`hr`,Mf).replace(`heading`,` *#{1,6} *[^
]`).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`|fences`,``).replace(`|list`,``).replace(`|html`,``).replace(`lheading`,Mp).getRegex()},Pp=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,Fp=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,Ip=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,Lp=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,Rp=/[\p{P}\p{S}]/u,zp=/[\s\p{P}\p{S}]/u,Bp=/[^\s\p{P}\p{S}]/u,Vp=X(/^((?![*_])punctSpace)/,`u`).replace(/punctSpace/g,zp).getRegex(),Hp=/[\p{Pi}\p{Ps}"']/u,Up=/(?!~)[\p{P}\p{S}]/u,Wp=/(?!~)[\s\p{P}\p{S}]/u,Gp=/(?:[^\s\p{P}\p{S}]|~)/u,Kp=X(/link|precode-code|html/,`g`).replace(`link`,/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace(`precode-`,$d?"(?<!`)()":"(^^|[^`])").replace(`code`,/(?<b>`+)[^`]+\k<b>(?!`)/).replace(`html`,/<(?! )(?:[^<>]*?>|(?=[^<>]*<))/).getRegex(),qp=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,Jp=X(qp,`u`).replace(/punct/g,Rp).getRegex(),Yp=X(qp,`u`).replace(/punct/g,Up).getRegex(),Xp=X(/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,`u`).replace(/openQuote/g,Hp).replace(/punct/g,Rp).getRegex(),Zp=`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)`,Qp=X(Zp,`gu`).replace(/notPunctSpace/g,Bp).replace(/punctSpace/g,zp).replace(/punct/g,Rp).getRegex(),$p=X(Zp,`gu`).replace(/\(\?=\[\\s\]\|\$\)/g,`(?=~*(?:[\\s]|$))`).replace(/\(\?=punctSpace\|\$\)/g,`(?=~*(?:punctSpace|$))`).replace(/\(\?=notPunctSpace\)/g,`(?=~*${Bp.source})`).replace(/\(\?=punct\)/g,`(?=~*punct)`).replace(/notPunctSpace/g,Gp).replace(/punctSpace/g,Wp).replace(/punct/g,Up).getRegex(),Dm=X(`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,Bp).replace(/punctSpace/g,zp).replace(/punct/g,Rp).getRegex(),Om=X(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)`,`gu`).replace(/notPunctSpace/g,Bp).replace(/punctSpace/g,zp).replace(/punct/g,Rp).getRegex(),km=X(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,Bp).replace(/punctSpace/g,zp).replace(/punct/g,Rp).getRegex(),Am=X(/^~~?(?:((?!~)punct)|[^\s~])/,`u`).replace(/punct/g,Rp).getRegex(),jm=X(`^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,Bp).replace(/punctSpace/g,zp).replace(/punct/g,Rp).getRegex(),Mm=/\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/g,Nm=X(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/,`gu`).replace(/punct/g,Rp).getRegex(),Pm=X(/^<(scheme:[^ \x00-\x1f<>]*|email)>/).replace(`scheme`,/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace(`email`,/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),Fm=X(qf).replace(`(?:-->|$)`,`-->`).getRegex(),Im=X(`^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>`).replace(`comment`,Fm).replace(`attribute`,/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),Lm=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,Rm=X(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace(`brackets`,Lm).getRegex(),zm=/\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/,Bm=X(/\((?:char)*\)/).replace(`char`,zm).getRegex(),Vm=X(/\((?:char|p1)*\)/).replace(`char`,zm).replace(`p1`,Bm).getRegex(),Hm=X(/\((?:char|p2)*\)/).replace(`char`,zm).replace(`p2`,Vm).getRegex(),Um=X(/(?!<)(?:char|p3)+/).replace(`char`,zm).replace(`p3`,Hm).getRegex(),Wm=X(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace(`label`,Rm).replace(`href`,X(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace(`bareHref`,Um).getRegex()).replace(`title`,/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^()\\])*\)/).getRegex(),Gm=X(/^!?\[(label)\]\[(ref)\]/).replace(`label`,Rm).replace(`ref`,Wf).getRegex(),Km=X(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,Wf).getRegex(),qm=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,Jm=X(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace(`brackets`,Lm).getRegex(),Ym=X(`reflink|nolink(?!\\()`,`g`).replace(`reflink`,X(/^!?\[(label)\]\[(ref)\]/).replace(`label`,Jm).replace(`ref`,qm).getRegex()).replace(`nolink`,X(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,qm).getRegex()).getRegex(),Xm=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,Zm=/[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/,Qm=X(/[A-Za-z0-9._+-]+@domain/).replace(`domain`,Zm).getRegex(),$m=X(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,Qm).getRegex(),Dh={_backpedal:Zd,anyPunctuation:Mm,anyPunctuationOutsideCode:Nm,autolink:Pm,blockSkip:Kp,br:Ip,code:Fp,del:Zd,delLDelim:Zd,delRDelim:Zd,emStrongLDelim:Jp,emStrongRDelimAst:Qp,emStrongRDelimUnd:Om,escape:Pp,link:Wm,nolink:Km,punctuation:Vp,reflink:Gm,reflinkSearch:Ym,tag:Im,text:Lp,url:Zd},Oh={...Dh,emStrongLDelim:Xp,emStrongRDelimAst:Dm,emStrongRDelimUnd:km,link:X(/^!?\[(label)\]\((.*?)\)/).replace(`label`,Rm).getRegex(),reflink:X(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace(`label`,Rm).getRegex()};function kh(e){return X(/^(?:emailHead[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|emailAhead[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocolStart(?:protocol):\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)emailTail)))/).replace(`emailHead`,e?/[A-Za-z0-9.+-]+(?=@)|/:``).replace(`emailAhead`,e?/(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|/:``).replace(`emailTail`,e?/|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)/:``).replace(`protocolStart`,$d?`(?<![a-zA-Z])`:``).replace(`protocol`,Xm).replace(/emailProtocol/g,/(?:mailto|xmpp):/).replace(`wwwStart`,$d?`(?<![^\\s*_~(])www\\.`:`www\\.`).getRegex()}function Ah(e){return X(e).replace(`\\b_`,`\\b_| {2,}\\n`).replace(/\{2,\}/g,`*`).getRegex()}var jh={...Dh,emStrongRDelimAst:$p,emStrongLDelim:Yp,delLDelim:Am,delRDelim:jm,url:X(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace(`emailProtocol`,$m).replace(`protocol`,Xm).replace(`email`,X(Qm).replace(`@`,`(@)`).getRegex()).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:kh(!0)},Mh={...jh,br:X(Ip).replace(`{2,}`,`*`).getRegex(),text:Ah(jh.text)},Nh={bare:X(/(^|[^A-Za-z0-9._+-])[A-Za-z0-9._+-]+(?=@domain)/,`g`).replace(`domain`,Zm).getRegex(),urlStart:X(/^(?:(?:protocol):\/\/|www\.[a-zA-Z0-9-]|(?:mailto|xmpp):)/).replace(`protocol`,Xm).getRegex(),text:kh(!1)},Ph={...Nh,text:Ah(Nh.text)};function Fh(e){if(e.url===jh.url){if(e.text===jh.text)return Nh;if(e.text===Mh.text)return Ph}}var Ih={normal:Op,gfm:Ap,pedantic:Np},Lh={normal:Dh,gfm:jh,breaks:Mh,pedantic:Oh},Rh={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},zh=e=>Rh[e];function Bh(e,t){if(t){if(Of.escapeTest.test(e))return e.replace(Of.escapeReplace,zh)}else if(Of.escapeTestNoEncode.test(e))return e.replace(Of.escapeReplaceNoEncode,zh);return e}function Vh(e){return Of.numericCharacterReference.test(e)?e.replace(Of.numericCharacterReferenceOrAmpersand,(e,t,n)=>{if(t===void 0&&n===void 0)return`&amp;`;let r=t===void 0?Number.parseInt(n,16):Number.parseInt(t,10);return r===0||r>1114111||r>=55296&&r<=57343?`�`:r===38?`&amp;`:String.fromCodePoint(r)}):e}function Hh(e){try{e=encodeURI(e).replace(Of.percentDecode,`%`)}catch{return null}return e}function Uh(e,t){let n=e.replace(Of.findPipe,(e,t,n)=>{let r=!1,i=t;for(;--i>=0&&n[i]===`\\`;)r=!r;return r?`|`:` |`}).split(Of.splitPipe);if(Of.tableContent.test(n[0])||n.shift(),n.length>0&&!Of.tableContent.test(n[n.length-1])&&n.pop(),t){if(n.length>t)n.splice(t);else for(;n.length<t;)n.push(``)}for(let e=0;e<n.length;e++){let t=n[e],r=t.search(Of.tableContent);if(r===-1){n[e]=``;continue}let i=t.length;for(;!Of.tableContent.test(t[i-1]);)i--;n[e]=t.slice(r,i).replace(Of.slashPipe,`|`)}return n}function Wh(e,t,n){let r=e.length;if(r===0)return``;let i=0;for(;i<r;){let a=e.charAt(r-i-1);if(a===t&&!n)i++;else if(a!==t&&n)i++;else break}return e.slice(0,r-i)}function Gh(e){let t=e.length;for(;t>0;){let n=e.charCodeAt(t-1);if(n!==32&&n!==9&&n!==10)break;t--}return e.slice(0,t)}function Kh(e){let t=e.split(`
`),n=t.length-1;for(;n>=0&&Of.blankLine.test(t[n]);)n--;return t.length-n<=2?e:t.slice(0,n+1).join(`
`)}function qh(e,t=!1){let n=t?Of.multipleSpaceGlobal:Of.multipleSpaceTabGlobal;return e.trim().replace(n,` `).toLowerCase().toUpperCase().toLowerCase()}function Jh(e,t){if(e.indexOf(t[0])===-1&&e.indexOf(t[1])===-1)return-1;let n=0;for(let r=0;r<e.length;r++)if(e[r]===`\\`)r++;else if(e[r]===t[0])n++;else if(e[r]===t[1]&&--n<0)return r;return n>0?-2:-1}var Yh=new WeakMap;function Xh(e){let t={"*":-1,_:-1},n=-1,r=e.length;for(let i=0;i<r;i++){let a=e[i];if(a!==`*`&&a!==`_`&&a!==`~`)continue;let o=i===0?`
`:e[i-1],s=i+1;for(;s<r&&e[s]===a;)s++;o!==` `&&o!==`	`&&o!==`
`&&o!==`\r`&&o!==`\f`&&(a===`~`?n=i:t[a]=i),i=s-1}return{maskedSrc:e,lastPossibleEmStrongCloserIndex:t,lastPossibleDelCloserIndex:n}}function Zh(e,t){let n=Xh(t),r=Yh.get(e);r?r.push(n):Yh.set(e,[n])}function Qh(e){let t=Yh.get(e);t&&(t.pop(),t.length===0&&Yh.delete(e))}function $h(e,t,n){let r=Yh.get(e)?.at(-1);return r&&r.maskedSrc===t?r.lastPossibleEmStrongCloserIndex[n]:Xh(t).lastPossibleEmStrongCloserIndex[n]}function Dg(e,t){let n=Yh.get(e)?.at(-1);return n&&n.maskedSrc===t?n.lastPossibleDelCloserIndex:Xh(t).lastPossibleDelCloserIndex}function Og(e,t=0){let n=t,r=``;for(let t of e)if(t===`	`){let e=4-n%4;r+=` `.repeat(e),n+=e}else r+=t,n++;return r}function kg(e){let t,n=!1;return e.map(e=>{if(n)return e;let{depth:r,expanded:i,keptIndent:a,content:o}=Ag(e,t?.depth??1/0);if(t?.depth!==r&&(t=void 0),t){let e=Of.blockquoteFenceClose.exec(o)?.[1];return!e||e[0]!==t.marker[0]||e.length<t.marker.length?a:(t=void 0,i)}if(n=Of.blockquoteListItemStart.test(o))return e;let s=Of.blockquoteFenceOpen.exec(o)?.[1];return s&&(t={marker:s,depth:r}),i}).join(`
`)}function Ag(e,t){let n=0,r=0,i=0,a=0,o=``;for(;i<t;){let t=n,s=r;for(;e[t]===` `||e[t]===`	`;)s+=jg(e[t],s),t++;if(e[t]!==`>`||s-a>3)break;o+=` `.repeat(s-r)+`>`,i++,n=t+1,r=s+1,a=e[n]===` `||e[n]===`	`?r+1:r}if(i===0)return{depth:i,expanded:e,keptIndent:e,content:e};let s=``,c=``;for(;(e[n]===` `||e[n]===`	`)&&r<a+4;){let t=jg(e[n],r);s+=` `.repeat(t),c+=r<a&&t>1?` `.repeat(t):e[n],r+=t,n++}let l=e.slice(n);return{depth:i,expanded:o+s+l,keptIndent:o+c+l,content:` `.repeat(Math.max(0,r-a))+l}}function jg(e,t){return e===`	`?4-t%4:1}function Mg(e,t){let n=``;for(let r=0;r<e.length;r++){if(e[r]==="`"){let i=t.inline.code.exec(e.slice(r));if(i){n+=i[0],r+=i[0].length-1;continue}}e[r]===`\\`&&(e[r+1]===`[`||e[r+1]===`]`)?(n+=e[r+1],r++):n+=e[r]}return n}function Ng(e,t,n,r,i){let a=t.href,o=t.title||null,s=Mg(e[1],i),c=e[0].charAt(0)===`!`,l=r.state.inLink,u=r.state.linkEmitted,d=r.state.inRawBlock;r.state.inLink=!0,r.state.linkEmitted=!1;let f=r.inlineTokens(e[1]),p=r.state.linkEmitted;if(r.state.linkEmitted=u,r.state.inLink=l,!c){if(p){r.state.inRawBlock=d;return}r.state.linkEmitted=!0}return{type:c?`image`:`link`,raw:n,href:a,title:o,text:s,tokens:f}}function Pg(e,t,n,r){let i=n.other.indentCodeCompensation.exec(e);if(i===null)return t;let a=i[1].length;return t.split(`
`).map(t=>{let i=n.other.beginningSpace.exec(t);if(i===null)return t;let[o]=i,s=o.indexOf(`	`);if(s!==-1&&s<a){if(r)return` `.repeat(4-a)+t.slice(s+1);if(e[a]===`~`)return t}return t.slice(Math.min(o.length,a))}).join(`
`)}function Fg(e,t,n){if(e===`?`)return e;if(e){let r=n.other.blockquoteFenceClose.exec(t);return r&&r[1][0]===e[0]&&r[1].length>=e.length?``:e}let r=0;for(;r<3&&t[r]===` `;)r++;return t[r]===`<`||n.other.blockquoteStart.test(t)||n.other.blockquoteListItemStart.test(t)?`?`:t[r]!=="`"&&t[r]!==`~`?``:n.other.blockquoteFenceOpen.exec(t)?.[1]??``}function Ig(e,t,n){let r=e,i;for(;!t.test(r)&&(i=n.other.nestedBlockMarker.exec(r));)r=r.slice(i[0].length);return r}function Lg(e,t,n,r){if(!t.includes(`<`))return!1;for(let i=0;i<t.length;i++){if(t[i]===`\\`){i++;continue}if(t[i]==="`"){let e=r.inline.code.exec(t.slice(i));if(e){i+=e[0].length-1;continue}}if(t[i]!==`<`)continue;let a=e.slice(n+i),o=r.inline.tag.exec(a)||r.inline.autolink.exec(a);if(o){if(o[0].length>t.length-i)return!0;i+=o[0].length-1}}return!1}var Rg=class{options;rules;lexer;constructor(e){this.options=e||Yd}space(e){let t=this.rules.block.newline.exec(e);if(t&&t[0].length>0)return{type:`space`,raw:t[0]}}code(e){if(!this.options.pedantic&&this.lexer?.state.lastToken?.type===`def`)return;let t=this.rules.block.code.exec(e);if(t){let e=this.options.pedantic?t[0]:Kh(t[0]);return{type:`code`,raw:e,codeBlockStyle:`indented`,text:e.replace(this.rules.other.codeRemoveIndent,``)}}}fences(e){let t=this.rules.block.fences.exec(e);if(t){let e=t[0],n=Pg(e,t[3]||``,this.rules,this.lexer.state.top&&!this.lexer.state.inBlockquote);t[3]!==void 0&&(n===``||n.endsWith(`
`))&&(n+=`
`);let r=t[2];if(r){let e=0,t=r.length;for(;e<t&&(r[e]===` `||r[e]===`	`);)e++;for(;t>e&&(r[t-1]===` `||r[t-1]===`	`);)t--;r=r.slice(e,t).replace(this.rules.inline.anyPunctuation,`$1`)}return{type:`code`,raw:e,lang:r,text:n}}}heading(e){let t=this.rules.block.heading.exec(e);if(t){let e=t[2].trim();if(this.rules.other.endingHash.test(e)){let t=Wh(e,`#`);(this.options.pedantic||!t||this.rules.other.endingSpaceTabChar.test(t))&&(e=t.trim())}return{type:`heading`,raw:Wh(t[0],`
`),depth:t[1].length,text:e,tokens:this.lexer.inline(e)}}}hr(e){let t=this.rules.block.hr.exec(e);if(t)return{type:`hr`,raw:Wh(t[0],`
`)}}blockquote(e){let t=this.rules.block.blockquote.exec(e);if(t){let e=Wh(t[0],`
`).split(`
`),n=``,r=``,i=[];for(;e.length>0;){let t=!1,a=[],o=0;for(;o<e.length;o++)if(this.rules.other.blockquoteStart.test(e[o]))a.push(e[o]),t=!0;else if(!t)a.push(e[o]);else break;e=e.slice(o);let s=a.join(`
`),c=(this.lexer.state.top&&!this.lexer.state.inBlockquote&&s.includes(`	`)?kg(a):s).replace(this.rules.other.blockquoteMarkerWhitespace,(e,t,n)=>n.startsWith(` `)?t+` `+n.slice(1):t+Og(n,t.length)).replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,``);n=n?`${n}
${s}`:s,r=r?`${r}
${c}`:c;let l=this.lexer.state.top,u=this.lexer.state.inBlockquote,d=this.lexer.state.lastToken;if(this.lexer.state.top=!0,this.lexer.state.inBlockquote=!0,this.lexer.blockTokens(c,i,!0),this.lexer.state.top=l,this.lexer.state.inBlockquote=u,e.length===0)break;let f=i.length-1;for(;!this.options.pedantic&&f>=0&&i[f].type===`space`;)f--;let p=i[f],m=i.slice(f+1).map(e=>e.raw).join(``);if(p?.type===`code`||p?.type===`heading`||p?.type===`hr`||p?.type===`html`||p?.type===`table`)break;if(p?.type===`blockquote`){let t=p,a=e.join(`
`),o=t.raw+m+`
`+a.replace(this.rules.other.blockquoteSetextReplace2,``);this.lexer.state.inBlockquote=!0,this.lexer.state.lastToken=i[f-1];let s=this.blockquote(o);this.lexer.state.inBlockquote=u,this.lexer.state.lastToken=d,i.splice(f,i.length-f,s);let c=o.slice(s.raw.length),l=c.startsWith(`
`)?c.slice(1):c,h=l?l.split(`
`).length:0,g=h?e.slice(0,-h):e;if(g.length>0&&(n=`${n}
${g.join(`
`)}`),r=r.substring(0,r.length-m.length-t.text.length)+s.text,e=e.slice(g.length),e.length>0&&this.rules.other.blockquoteStart.test(e[0]))continue;break}if(p?.type===`list`){let t=p,a=e=>(e.includes(`	`)?e.replace(this.rules.other.blockquoteMarkerWhitespace,(e,t,n)=>n.startsWith(` `)?t+` `+n.slice(1):t+Og(n,t.length)):e).replace(this.rules.other.blockquoteSetextReplace2,``),o=t.raw+m+`
`+a(e.join(`
`));this.lexer.state.inBlockquote=!0,this.lexer.state.lastToken=i[f-1];let s=this.list(o);this.lexer.state.top=l,this.lexer.state.inBlockquote=u,this.lexer.state.lastToken=d,i.splice(f,i.length-f,s);let c=t.raw.length+m.length,h=s.raw.length>c?o.slice(c+1,s.raw.length).split(`
`).length:0;if(h>0){let t=e.slice(0,h).join(`
`);n=`${n}
${t}`,r=`${r}
${a(t)}`}if(e=e.slice(h),e.length>0&&!this.rules.other.blockquoteStart.test(e[0]))break}}return{type:`blockquote`,raw:n,tokens:i,text:r}}}list(e){let t=this.rules.block.list.exec(e);if(t){if(!this.options.pedantic&&this.lexer.state.lastToken?.type===`text`&&!this.rules.other.listInterruptsParagraph.test(e))return;let n=e,r=()=>n.length-e.length,i=t[1].trim(),a=i.length>1,o={type:`list`,raw:``,ordered:a,start:a?+i.slice(0,-1):``,loose:!1,items:[]};i=a?`\\d{1,9}\\${i.slice(-1)}`:`\\${i}`,this.options.pedantic&&(i=a?i:`[*+-]`);let s=this.rules.other.listItemRegex(i),c=!1;for(;e;){let i=!1,a=``;if(!(t=s.exec(e))||this.rules.block.hr.test(e))break;let l=r();e=e.substring(t[0].length);let u=t[2].split(`
`,1)[0],d=t[1].length,f=this.options.pedantic?Og(u,d):u.replace(this.rules.other.leadingSpaceTab,e=>Og(e,d)),p=e.split(`
`,1)[0],m=this.rules.other.blankLine.test(f),h=0;if(this.options.pedantic?(h=2,a=f.replace(this.rules.other.leadingSpaceTab,``)):m?h=d+1:(h=f.search(this.rules.other.nonSpaceChar),h=h>4?1:h,a=f.slice(h),f=a,h+=d),m&&this.rules.other.blankLine.test(p)){do e=e.substring(p.length+1),p=e.split(`
`,1)[0];while(e&&this.rules.other.blankLine.test(p));i=!0}if(!i){let t=this.rules.other.nextBulletRegex(h),n=this.rules.other.hrRegex(h),r=this.rules.other.fencesBeginRegex(h),i=this.options.pedantic?this.rules.other.pedanticHeadingBeginRegex(h):this.rules.other.headingBeginRegex(h),o=this.rules.other.htmlBeginRegex(h),s=this.rules.other.blockquoteBeginRegex(h),c=!1,l=this.options.pedantic?-2:-1,u=0,d=0,g=``,_=0;for(;e;){let ee=e.split(`
`,1)[0],te;if(p=ee,this.options.pedantic?(p=p.replace(this.rules.other.listReplaceNesting,`  `),te=p):te=p.replace(this.rules.other.leadingSpaceTab,e=>Og(e)),r.test(p)||i.test(p)||o.test(p)||s.test(p)||t.test(p)||n.test(p))break;if(te.search(this.rules.other.nonSpaceChar)>=h||this.rules.other.blankLine.test(p))a+=`
`+te.slice(h),c=!1;else{if(m)break;if(!this.options.pedantic&&!c&&g!==`?`){for(let e of a.slice(_).split(`
`))g=Fg(g,e,this.rules);if(_=a.length+1,g&&g!==`?`)break}if(l>-2&&d<=a.length){for(let e of a.slice(d).split(`
`)){let t=e.search(this.rules.other.nonSpaceChar);if(l>=0&&t>=0&&(t>=l+4||!this.rules.other.listTextInterrupt.test(e.slice(t))))continue;l=-1;let r=e.includes(`	`)?e:Ig(e,n,this.rules),i=r.search(this.rules.other.nonSpaceChar);if(i<0||i>3)continue;let a=r.slice(i);if(!this.rules.other.listTextInterrupt.test(a))l=e.length-a.length,u=r===e?l+4:0;else if("`~<".includes(a[0])){l=-2;break}}d=a.length+1}let e=f;if(!this.options.pedantic&&!a.includes(`
`)&&!f.includes(`	`)&&(e=Ig(f,n,this.rules),this.rules.other.blankLine.test(e)))break;let t=!c&&e.replace(this.rules.other.tabCharGlobal,`    `).search(this.rules.other.nonSpaceChar)>=4;if(!c){if(t&&l<0||r.test(e)||i.test(e)||o.test(e)||n.test(e))break;if(!this.options.pedantic){let e=f.replace(this.rules.other.nestedContainerMarkers,``);if(this.rules.block.fences.test(e)||this.rules.block.heading.test(e)||this.rules.block.hr.test(e))break}}let s=!this.options.pedantic&&this.rules.other.listSetextUnderline.test(p)&&(t||c||!p.includes(`	`)&&this.rules.block.lheading.test(`${f}
${p}`))?` `.repeat(t?u:l>=0&&!u?0:4)+p.trimStart():p,h=!this.options.pedantic&&!c&&te.startsWith(`    `)?this.rules.block.list.exec(f):null;if(h?.[2]){let e=h[1].length,t=h[2].replace(this.rules.other.leadingSpaceTab,t=>Og(t,e)),n=t.search(this.rules.other.nonSpaceChar);n>0&&n<=4&&!this.rules.other.nestedBlockMarker.test(t.slice(n))&&te.search(this.rules.other.nonSpaceChar)>=e+n&&this.rules.other.listInterruptsParagraph.test(te.slice(e+n))&&(s=`    ${te}`)}a+=`
`+s,d=a.length+1,_=d,c=!0}m=this.rules.other.blankLine.test(p),e=e.substring(ee.length+1),f=te.slice(h)}}let g=n.slice(l,r());o.loose||(c?o.loose=!0:this.rules.other.doubleBlankLine.test(g)&&(c=!0)),o.items.push({type:`list_item`,raw:g,task:!!this.options.gfm&&this.rules.other.listIsTask.test(a),loose:!1,text:a,tokens:[]})}let l=o.items.at(-1);if(l)l.raw=Gh(l.raw),l.text=Gh(l.text);else return;o.raw=Gh(n.slice(0,r()));let u=[],d=this.lexer.state.top;for(let e of o.items)if(this.lexer.state.top=!1,u.push(this.lexer.inlineQueue.length),e.tokens=this.lexer.blockTokens(e.text,[]),!o.loose){let t=e.tokens.filter(e=>e.type===`space`);o.loose=t.length>0&&t.some(e=>this.rules.other.anyLine.test(e.raw))}this.lexer.state.top=d;for(let e=0;e<o.items.length;e++){let t=o.items[e],n=t.tokens[0];if(t.task&&(n?.type===`text`||n?.type===`paragraph`)){t.text=t.text.replace(this.rules.other.listReplaceTask,``),n.raw=n.raw.replace(this.rules.other.listReplaceTask,``),n.text=n.text.replace(this.rules.other.listReplaceTask,``);let r=this.lexer.inlineQueue;for(let t=u[e];t<r.length;t++)if(r[t].tokens===n.tokens){r[t].src=r[t].src.replace(this.rules.other.listReplaceTask,``);break}let i=this.rules.other.listTaskCheckbox.exec(t.raw);if(i){let e={type:`checkbox`,raw:i[0]+` `,checked:i[0]!==`[ ]`};t.checked=e.checked,o.loose?n.tokens?(n.raw=e.raw+n.raw,n.text=e.raw+n.text,n.tokens.unshift(e)):t.tokens.unshift({type:`paragraph`,raw:e.raw,text:e.raw,tokens:[e]}):t.tokens.unshift(e)}}else t.task&&=!1}if(o.loose)for(let e of o.items){e.loose=!0;for(let t of e.tokens)t.type===`text`&&(t.type=`paragraph`)}return o}}html(e){let t=this.rules.block.html.exec(e);if(t){let n=this.lexer.state.lastToken?.type;if(!this.options.pedantic&&(n===`paragraph`||n===`text`)&&!this.rules.other.htmlBeginRegex(4).test(e))return;let r=Kh(t[0]);return{type:`html`,block:!0,raw:r,pre:t[1]===`pre`||t[1]===`script`||t[1]===`style`,text:r}}}def(e){let t=this.rules.block.def.exec(e);if(t){if(!this.rules.other.startAngleBracket.test(t[2])&&Jh(t[2],`()`)!==-1)return;let e=qh(t[1],this.options.pedantic),n=t[2]?t[2].replace(this.rules.other.hrefBrackets,`$1`).replace(this.rules.inline.anyPunctuation,`$1`):``,r=t[3]?t[3].substring(1,t[3].length-1).replace(this.rules.inline.anyPunctuation,`$1`):t[3];return{type:`def`,tag:e,raw:Wh(t[0],`
`),href:n,title:r}}}table(e){let t,n;if(this.options.gfm&&!this.options.pedantic){let r=this.rules.other.tableHeader.exec(e);if(!r||!this.rules.other.tableDelimiter.test(r[2])||(t=Uh(r[1]),n=r[2].replace(this.rules.other.tableAlignChars,``).split(`|`),t.length!==n.length))return}let r=this.rules.block.table.exec(e);if(!r||!this.rules.other.tableDelimiter.test(r[2]))return;t??=Uh(r[1]),n??=r[2].replace(this.rules.other.tableAlignChars,``).split(`|`);let i=this.rules.other.tableContent.test(r[3]??``)?r[3].replace(this.rules.other.tableRowBlankLine,``).split(`
`):[],a={type:`table`,raw:Wh(r[0],`
`),header:[],align:[],rows:[]};if(t.length===n.length){for(let e of n)this.rules.other.tableAlignRight.test(e)?a.align.push(`right`):this.rules.other.tableAlignCenter.test(e)?a.align.push(`center`):this.rules.other.tableAlignLeft.test(e)?a.align.push(`left`):a.align.push(null);for(let e=0;e<t.length;e++)a.header.push({text:t[e],tokens:this.lexer.inline(t[e]),header:!0,align:a.align[e]});for(let e of i)a.rows.push(Uh(e,a.header.length).map((e,t)=>({text:e,tokens:this.lexer.inline(e),header:!1,align:a.align[t]})));return a}}lheading(e){let t=(!this.options.pedantic&&this.lexer?.state.lastToken?.type===`def`?this.rules.block.lheadingAfterDef:this.rules.block.lheading).exec(e);if(t){let e=t[1].trim();return!this.options.pedantic&&e.includes(`
`)&&(e=e.replace(this.rules.other.setextContinuationIndent,`
`)),{type:`heading`,raw:Wh(t[0],`
`),depth:t[2].charAt(0)===`=`?1:2,text:e,tokens:this.lexer.inline(e)}}}paragraph(e){let t=this.rules.block.paragraph.exec(e);if(t){let e=t[1].charAt(t[1].length-1)===`
`?t[1].slice(0,-1):t[1],n=e.indexOf(`
`)===-1&&e.charCodeAt(0)>32?e:e.replace(this.rules.other.leadingSpaceTabGlobal,``);return{type:`paragraph`,raw:t[0],text:n,tokens:this.lexer.inline(n)}}}text(e){let t=this.rules.block.text.exec(e);if(t){let n=t[0],r=t[0],i=this.rules.other.textIndentedContinuation.exec(e.slice(n.length));return i&&(n+=i[0],r+=i[0].replace(this.rules.other.codeRemoveIndent,``)),{type:`text`,raw:n,text:r,tokens:this.lexer.inline(r)}}}escape(e){if(e.charCodeAt(0)!==92)return;let t=this.rules.inline.escape.exec(e);if(t)return{type:`escape`,raw:t[0],text:t[1]}}tag(e){if(e.charCodeAt(0)!==60)return;let t=this.rules.inline.tag.exec(e);if(t)return!this.lexer.state.inLink&&this.rules.other.startATag.test(t[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(t[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(t[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(t[0])&&(this.lexer.state.inRawBlock=!1),{type:`html`,raw:t[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:t[0]}}link(e){if(this.lexer.state.linkParenPossible===!1)return;let t=e.charCodeAt(0);if(t!==91&&t!==33)return;let n=this.rules.inline.link.exec(e);if(n){let t=n[0].charAt(0)===`!`?2:1;if(!this.options.pedantic&&Lg(e,n[1],t,this.rules))return;let r=n[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(r)){if(!this.rules.other.endAngleBracket.test(r))return;let e=Wh(r.slice(0,-1),`\\`);if((r.length-e.length)%2==0)return}else{let e=Jh(n[2],`()`);if(e===-2)return;if(e>-1){let t=(n[0].charAt(0)===`!`?5:4)+n[1].length+e;n[2]=n[2].substring(0,e),n[0]=n[0].substring(0,t).trim(),n[3]=``}}let i=Wh(n[0].slice(0,-1),`\\`);if((n[0].length-i.length)%2==0)return;let a=n[2],o=``;if(this.options.pedantic){let e=this.rules.other.pedanticHrefTitle.exec(a);e&&(a=e[1],o=e[3])}else o=n[3]?n[3].slice(1,-1):``;return this.options.pedantic&&(a=a.trim()),this.rules.other.startAngleBracket.test(a)&&(a=this.options.pedantic&&!this.rules.other.endAngleBracket.test(r)?a.slice(1):a.slice(1,-1)),Ng(n,{href:a&&a.replace(this.rules.inline.anyPunctuation,`$1`),title:o&&o.replace(this.rules.inline.anyPunctuation,`$1`)},n[0],this.lexer,this.rules)}}reflink(e,t){let n=e.charCodeAt(0),r;if((n===91||n===33)&&((r=this.rules.inline.reflink.exec(e))||(r=this.rules.inline.nolink.exec(e)))){let n=r[0].charAt(0)===`!`?2:1;if(!this.options.pedantic&&Lg(e,r[1],n,this.rules))return;let i=t[qh(r[2]||r[1],this.options.pedantic)];if(!i){let e=r[0].charAt(0);return{type:`text`,raw:e,text:e}}return Ng(r,i,r[0],this.lexer,this.rules)}}emStrong(e,t,n=``){let r=this.rules.inline.emStrongLDelim.exec(e);if(!r||!r[1]&&!r[2]&&!r[3]&&!r[4])return;let i=r[0][0],a=n===i,o=t.length-e.length,s=o;for(;!this.options.pedantic&&s>0&&t[s-1]===i;)s--;let c=[...t.slice(Math.max(0,s-2),s)].at(-1)??``,l=c===`*`||c===`_`||this.rules.inline.punctuation.test(c);s<o&&(n=c);let u=s<o?l:n===`*`||n===`_`||this.rules.inline.punctuation.test(n);if(r[4]&&this.rules.other.unicodeAlphaNumeric.test(n))return;let d=r[1]||r[3]||``;if(!d||!n||u){let n=[...r[0]].length-1,u,f,p=n,m=0,h=0,g=0,_=0,ee=i===`*`?`_`:`*`,te=o-s+n,ne=!this.options.pedantic&&!!c.trim()&&(!!d||i===`*`&&!l);if(i!==`*`&&i!==`_`)return;let re=i===`*`?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd,ie=$h(this,t,i),ae=t.length-e.length+n;if(ie<ae)return;t=t.slice(-1*e.length+n);let oe=ie-ae;for(re.lastIndex=0;(r=re.exec(t))!==null&&!(r.index>oe);){if(!(u=r[1]||r[2]||r[3]||r[4]||r[5]||r[6]))continue;f=[...u].length;let i=f>p-n,o=f<=h&&!!((g+f)%3||!(g%3||f%3));if(o){for(;_<r.index&&t[_]!==ee;)_++;o=_>=r.index}if(r[3]||r[4]){p+=f;continue}if((r[5]||r[6]||ne&&i)&&te%3&&!((te+f)%3)){if(a&&(r[5]||r[6]))break;o?(m-=f,h-=f):(m+=f,!this.options.pedantic&&(r[5]||r[6])&&(h+=f,g=f));continue}if(o&&p<=f)break;if(p-=f,i&&(h=0),p>0)continue;f=Math.min(f,f+p+m);let s=[...r[0]][0].length,c=e.slice(0,n+r.index+s+f);if(Math.min(n,f)%2){let e=c.slice(1,-1);return{type:`em`,raw:c,text:e,tokens:this.lexer.inlineTokens(e)}}let l=c.slice(2,-2);return{type:`strong`,raw:c,text:l,tokens:this.lexer.inlineTokens(l)}}}}codespan(e){if(e.charCodeAt(0)!==96)return;let t=this.rules.inline.code.exec(e);if(t){let e=t[2].replace(this.rules.other.newLineCharGlobal,` `),n=this.rules.other.nonSpaceChar.test(e),r=this.rules.other.startingSpaceChar.test(e)&&this.rules.other.endingSpaceChar.test(e);return n&&r&&(e=e.substring(1,e.length-1)),{type:`codespan`,raw:t[0],text:e}}}br(e){let t=e.charCodeAt(0);if(t!==32&&t!==92&&t!==10)return;let n=this.rules.inline.br.exec(e);if(n)return{type:`br`,raw:n[0]}}del(e,t,n=``){if(e.charCodeAt(0)!==126)return;let r=this.rules.inline.delLDelim.exec(e);if(r&&(!r[1]||!n||this.rules.inline.punctuation.test(n))){let n=[...r[0]].length-1,i,a,o=n,s=this.rules.inline.delRDelim,c=Dg(this,t),l=t.length-e.length+n;if(c<l)return;t=t.slice(-1*e.length+n);let u=c-l;for(s.lastIndex=0;(r=s.exec(t))!==null&&!(r.index>u);){if(!(i=r[1]||r[2]||r[3]||r[4]||r[5]||r[6])||(a=[...i].length)!==n)continue;if(r[3]||r[4]){o+=a;continue}if((o-=a)>0)continue;a=Math.min(a,a+o);let t=[...r[0]][0].length,s=e.slice(0,n+r.index+t+a),c=s.slice(n,-n);return{type:`del`,raw:s,text:c,tokens:this.lexer.inlineTokens(c)}}}}autolink(e){if(e.charCodeAt(0)!==60)return;let t=this.rules.inline.autolink.exec(e);if(t){let e,n;return t[2]===`@`?(e=t[1],n=`mailto:`+e):(e=t[1],n=e),{type:`link`,raw:t[0],text:e,href:n,autolink:!0,tokens:[{type:`text`,raw:e,text:e}]}}}url(e){let t;if(t=this.rules.inline.url.exec(e)){let e,n;if(t[2]===`@`)e=t[0],n=`mailto:`+e;else{let r;do r=t[0],t[0]=this.rules.inline._backpedal.exec(t[0])?.[0]??``;while(r!==t[0]);e=t[0],n=t[1]===`www.`?`http://`+t[0]:t[0]}return{type:`link`,raw:t[0],text:e,href:n,autolink:!0,tokens:[{type:`text`,raw:e,text:e}]}}}inlineText(e){return zg(e,this.rules.inline.text,this.lexer.state.inRawBlock)}};function zg(e,t,n){let r=t.exec(e);if(r)return{type:`text`,raw:r[0],text:n?r[0]:Vh(r[0]),escaped:n}}var Bg=class e{tokens;options;state;inlineQueue;tokenizer;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||Yd,this.options.tokenizer=this.options.tokenizer||new Rg,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0,inBlockquote:!1};let t={other:Of,block:Ih.normal,inline:Lh.normal};this.options.pedantic?(t.block=Ih.pedantic,t.inline=Lh.pedantic):this.options.gfm&&(t.block=Ih.gfm,t.inline=this.options.breaks?Lh.breaks:Lh.gfm),this.tokenizer.rules=t}static get rules(){return{block:Ih,inline:Lh}}static lex(t,n){return new e(n).lex(t)}static lexInline(t,n){let r=new e(n);return t.includes(`\r`)&&(t=t.replace(Of.carriageReturn,`
`)),r.inlineTokens(t)}lex(e){e=e.replace(Of.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let e=0;e<this.inlineQueue.length;e++){let t=this.inlineQueue[e];this.state.inRawBlock=!1,this.inlineTokens(t.src,t.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,t=[],n=!1){this.tokenizer.lexer=this;let r=this.state.lastToken;this.options.pedantic&&(e=e.replace(Of.tabCharGlobal,`    `).replace(Of.spaceLine,``));let i=1/0,a,o=this.options.gfm&&!this.options.pedantic&&this.tokenizer.paragraph===Rg.prototype.paragraph;for(;e;){if(e.length<i)i=e.length;else{this.#a(e.charCodeAt(0));break}this.state.lastToken=t.at(-1);let r;if(this.options.extensions?.block?.some(n=>(r=n.call({lexer:this},e,t))?(e=e.substring(r.raw.length),t.push(r),!0):!1))continue;if(r=this.tokenizer.space(e)){e=e.substring(r.raw.length);let n=t.at(-1);r.raw.length===1&&n!==void 0?n.raw+=`
`:t.push(r);continue}if(r=this.tokenizer.code(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.text,this.inlineQueue.at(-1).src=n.text):t.push(r);continue}if((r=this.tokenizer.fences(e))||(r=this.tokenizer.heading(e))||(r=this.tokenizer.hr(e))||(r=this.tokenizer.blockquote(e))||(r=this.tokenizer.list(e))||(r=this.tokenizer.html(e))){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.def(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.raw,this.inlineQueue.at(-1).src=n.text):(this.tokens.links[r.tag]||(this.tokens.links[r.tag]={href:r.href,title:r.title}),t.push(r));continue}if((r=this.tokenizer.table(e))||(r=this.tokenizer.lheading(e))){e=e.substring(r.raw.length),t.push(r);continue}let s=e;if(this.options.extensions?.startBlock){let t=1/0,n=e.slice(1),r;this.options.extensions.startBlock.forEach(e=>{typeof(r=e.call({lexer:this},n))==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(s=e.substring(0,t+1))}if(this.state.top&&(r=this.tokenizer.paragraph(s))){let i=t.at(-1);(n||i===a&&o)&&i?.type===`paragraph`?(i.raw+=(i.raw.endsWith(`
`)?``:`
`)+r.raw,i.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=i.text,a=i):(t.push(r),a=r),n=s.length!==e.length,e=e.substring(r.raw.length)}else if(r=this.tokenizer.text(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=n.text):t.push(r)}else if(e){this.#a(e.charCodeAt(0));break}}return this.state.top=!0,this.state.lastToken=r,t}inline(e,t=[]){return this.inlineQueue.push({src:e,tokens:t}),t}#e(e){if(!e.includes(`[`))return!1;let t=this.tokenizer.rules.inline.link;for(let n of e.matchAll(this.tokenizer.rules.inline.blockSkip))if(t.test(n[0])&&e.charAt(n.index-1)!==`!`)return!0;for(let t of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let e=t[0],n=e.lastIndexOf(`[`);if(e.charAt(0)!==`!`&&Object.hasOwn(this.tokens.links,qh(e.slice(n+1,-1),this.options.pedantic))&&!(n>1&&this.#e(e.slice(1,n-1))))return!0}return!1}inlineTokens(e,t=[]){this.tokenizer.lexer=this;let n=this.state.linkParenPossible;this.state.linkParenPossible=e.includes(`)`);try{return this.#t(e,t)}finally{this.state.linkParenPossible=n}}#t(e,t){let n=e.includes(`*`)||e.includes(`_`)||e.includes(`~`),r=n||this.options.hooks?.emStrongMask||this.tokenizer.emStrong!==Rg.prototype.emStrong||this.tokenizer.del!==Rg.prototype.del?this.#i(e):e;if(!n)return this.#n(e,r,t);Zh(this.tokenizer,r);try{return this.#n(e,r,t)}finally{Qh(this.tokenizer)}}#n(e,t,n){let r=this.tokenizer.url===Rg.prototype.url&&this.tokenizer.inlineText===Rg.prototype.inlineText&&Fh(this.tokenizer.rules.inline),i=e.length,a=r&&e.includes(`@`)?e.matchAll(r.bare):void 0,o=a?.next().value,s=!1,c=``,l=1/0;for(;e;){if(e.length<l)l=e.length;else{this.#a(e.charCodeAt(0));break}s||(c=``),s=!1;let u;if(this.options.extensions?.inline?.some(t=>(u=t.call({lexer:this},e,n))?(e=e.substring(u.raw.length),n.push(u),!0):!1))continue;if((u=this.tokenizer.escape(e))||(u=this.tokenizer.tag(e))||(u=this.tokenizer.link(e))){e=e.substring(u.raw.length),n.push(u);continue}if(u=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(u.raw.length);let t=n.at(-1);u.type===`text`&&t?.type===`text`?(t.raw+=u.raw,t.text+=u.text):n.push(u);continue}let d=e[0];if(d===`*`||d===`_`){let r=t.length-e.length;if($h(this.tokenizer,t,d)<=r){let t=1;for(;t<e.length&&e.charCodeAt(t)===d.charCodeAt(0);)t++;let r=e.substring(0,t),i=n.at(-1);i?.type===`text`&&!!i.escaped===this.state.inRawBlock?(i.raw+=r,i.text+=r):n.push({type:`text`,raw:r,text:r,escaped:this.state.inRawBlock}),e=e.substring(t),c=d,s=!0;continue}}else if(d===`~`){let r=t.length-e.length;if(Dg(this.tokenizer,t)<=r){let t=1;for(;t<e.length&&e.charCodeAt(t)===126;)t++;let r=e.substring(0,t),i=n.at(-1);i?.type===`text`&&!!i.escaped===this.state.inRawBlock?(i.raw+=r,i.text+=r):n.push({type:`text`,raw:r,text:r,escaped:this.state.inRawBlock}),e=e.substring(t),c=d,s=!0;continue}}if((u=this.tokenizer.emStrong(e,t,c))||(u=this.tokenizer.codespan(e))||(u=this.tokenizer.br(e))||(u=this.tokenizer.del(e,t,c))||(u=this.tokenizer.autolink(e))){e=e.substring(u.raw.length),n.push(u);continue}let f=1/0,p=1/0;if(a&&!this.state.inLink){let t=i-e.length;for(;o&&o.index+o[0].length<=t;)o=a.next().value;o&&(f=o.index+o[1].length-t,p=o.index+o[0].length-t)}if(!this.state.inLink&&(!r||f<=0||r.urlStart.test(e))&&(u=this.tokenizer.url(e))){e=e.substring(u.raw.length),n.push(u);continue}let m=e;if(this.options.extensions?.startInline){let t=1/0,n=e.slice(1),r;this.options.extensions.startInline.forEach(e=>{typeof(r=e.call({lexer:this},n))==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(m=e.substring(0,t+1))}if(f>0&&p<m.length&&(m=m.slice(0,f)),u=r?zg(m,r.text,this.state.inRawBlock):this.tokenizer.inlineText(m)){if(e=e.substring(u.raw.length),u.raw.slice(-1)!==`_`){let e=u.raw,t=e.charCodeAt(e.length-1);c=t>=56320&&t<=57343&&e.length>=2&&e.charCodeAt(e.length-2)>=55296&&e.charCodeAt(e.length-2)<=56319?e.slice(-2):e.slice(-1)}s=!0;let t=n.at(-1);t?.type===`text`?(t.raw+=u.raw,t.text+=u.text):n.push(u)}else if(e){this.#a(e.charCodeAt(0));break}}return n}#r(e,t){let{blockSkip:n,tag:r,autolink:i}=this.tokenizer.rules.inline,a=``,o=0,s,c=t.lastIndexOf(`>`),l;for(n.lastIndex=0;s=n.exec(e);){let u=s.index+(s[2]?s[2].length:0),d=s.index+s[0].length;if(e.charAt(u)===`<`){if(s[0]===`<`&&(l??=[t.lastIndexOf(`-->`),t.lastIndexOf(`?>`),t.lastIndexOf(`]]>`)]),u>c||l&&s[0]===`<`&&(t.startsWith(`<!--`,u)&&l[0]<u||t.startsWith(`<?`,u)&&l[1]<u||t.startsWith(`<![CDATA[`,u)&&l[2]<u)){n.lastIndex=u+1;continue}let e=t.slice(u),a=r.exec(e)||i.exec(e);if(!a){n.lastIndex=u+1;continue}d=u+a[0].length,n.lastIndex=d}a+=e.slice(o,u)+`[`+`a`.repeat(d-u-2)+`]`,o=d}return a+e.slice(o)}#i(e){let t=e;if(this.tokens.links&&e.includes(`[`)){let e=this.tokenizer.rules.inline.reflinkSearch,n=t=>{let r=t.lastIndexOf(`[`);if(!Object.hasOwn(this.tokens.links,qh(t.slice(r+1,-1),this.options.pedantic)))return t;if(r>1&&t.charAt(0)!==`!`){let i=t.slice(1,r-1);if(this.#e(i))return`[`+i.replace(e,n)+`][`+`a`.repeat(t.length-r-2)+`]`}return`[`+`a`.repeat(t.length-2)+`]`};t=t.replace(e,n)}return t=t.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode,(e,t,n)=>n?`+`.repeat(e.length):t?t+e.slice(t.length,-t.length).replaceAll("`",`+`)+t:e),t=this.#r(t,e),t=this.options.hooks?.emStrongMask?.call({lexer:this},t)??t}#a(e){let t=`Infinite loop on byte: `+e;if(this.options.silent)console.error(t);else throw Error(t)}};function Vg(e,t=!1){let n;for(let r=0;r<e.length;r++){let i=e[r],a=i;if(i.type===`codespan`||i.type===`escape`||t&&i.type===`text`){let e=Bh(i.text,!0);e!==i.text&&(a={...i,text:e})}else if(i.type===`link`&&i.autolink){let e=Bh(i.text,!0),t=i.tokens,n=t&&(t.length===1&&t[0].type===`text`&&t[0].text===i.text?e===i.text?t:[{...t[0],text:e}]:Vg(t,!0));(e!==i.text||n!==t)&&(a=n===t?{...i,text:e}:{...i,text:e,tokens:n})}else if(`tokens`in i&&i.tokens){let e=Vg(i.tokens,t);e!==i.tokens&&(a={...i,tokens:e})}a===i?n&&n.push(i):(n||=e.slice(0,r)).push(a)}return n||e}var Hg=class{options;parser;constructor(e){this.options=e||Yd}space(e){return``}code({text:e,lang:t,escaped:n}){let r=(t||``).trim().match(Of.notSpaceStart)?.[0],i=e?e.replace(Of.endingNewline,``)+`
`:``;return r?`<pre><code class="language-`+Bh(r)+`">`+(n?i:Bh(i,!0))+`</code></pre>
`:`<pre><code>`+(n?i:Bh(i,!0))+`</code></pre>
`}blockquote({tokens:e}){return`<blockquote>
${this.parser.parse(e)}</blockquote>
`}html({text:e}){return e}def(e){return``}heading({tokens:e,depth:t}){return`<h${t}>${this.parser.parseInline(e)}</h${t}>
`}hr(e){return`<hr>
`}list(e){let t=e.ordered,n=e.start,r=``;for(let t=0;t<e.items.length;t++){let n=e.items[t];r+=this.listitem(n)}let i=t?`ol`:`ul`,a=t&&n!==1?` start="`+n+`"`:``;return`<`+i+a+`>
`+r+`</`+i+`>
`}listitem(e){return`<li>${this.parser.parse(e.tokens)}</li>
`}checkbox({checked:e}){return`<input `+(e?`checked="" `:``)+`disabled="" type="checkbox"> `}paragraph({tokens:e}){return`<p>${this.parser.parseInline(e)}</p>
`}table(e){let t=``,n=``;for(let t=0;t<e.header.length;t++)n+=this.tablecell(e.header[t]);t+=this.tablerow({text:n});let r=``;for(let t=0;t<e.rows.length;t++){let i=e.rows[t];n=``;for(let e=0;e<i.length;e++)n+=this.tablecell(i[e]);r+=this.tablerow({text:n})}return r&&=`<tbody>${r}</tbody>`,`<table>
<thead>
`+t+`</thead>
`+r+`</table>
`}tablerow({text:e}){return`<tr>
${e}</tr>
`}tablecell(e){let t=this.parser.parseInline(e.tokens),n=e.header?`th`:`td`;return(e.align?`<${n} align="${e.align}">`:`<${n}>`)+t+`</${n}>
`}strong({tokens:e}){return`<strong>${this.parser.parseInline(e)}</strong>`}em({tokens:e}){return`<em>${this.parser.parseInline(e)}</em>`}codespan({text:e}){return`<code>${Bh(e,!0)}</code>`}br(e){return`<br>`}del({tokens:e}){return`<del>${this.parser.parseInline(e)}</del>`}link({href:e,title:t,text:n,tokens:r,autolink:i}){let a=i?Bh(n,!0):this.parser.parseInline(r),o=Hh(e);if(o===null)return a;e=Bh(o,i);let s=`<a href="`+e+`"`;return t&&(s+=` title="`+Bh(t)+`"`),s+=`>`+a+`</a>`}image({href:e,title:t,text:n,tokens:r}){r&&(n=this.parser.parseInline(Vg(r),this.parser.textRenderer));let i=Hh(e);if(i===null)return Bh(n);e=i;let a=`<img src="${Bh(e)}" alt="${Bh(n)}"`;return t&&(a+=` title="${Bh(t)}"`),a+=`>`}text(e){return`tokens`in e&&e.tokens?this.parser.parseInline(e.tokens):`escaped`in e&&e.escaped?e.text:Bh(e.text)}},Ug=class{parser;strong({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}em({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}codespan({text:e}){return e}del({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}html({text:e}){return e}text({text:e}){return e}link({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}image({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}br(){return`
`}checkbox({raw:e}){return e}},Wg=class e{options;renderer;textRenderer;constructor(e){this.options=e||Yd,this.options.renderer=this.options.renderer||new Hg,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new Ug,this.textRenderer.parser=this}static parse(t,n){return new e(n).parse(t)}static parseInline(t,n){return new e(n).parseInline(t)}parse(e){this.renderer.parser=this;let t=``;for(let n=0;n<e.length;n++){let r=e[n],i=this.options.extensions?.renderers;if(i&&Object.hasOwn(i,r.type)&&i[r.type]){let e=r,n=i[e.type].call({parser:this},e);if(n!==!1||![`space`,`hr`,`heading`,`code`,`table`,`blockquote`,`list`,`checkbox`,`html`,`def`,`paragraph`,`text`].includes(e.type)){t+=n===!1?``:n??``;continue}}let a=r;switch(a.type){case`space`:t+=this.renderer.space(a);break;case`hr`:t+=this.renderer.hr(a);break;case`heading`:t+=this.renderer.heading(a);break;case`code`:t+=this.renderer.code(a);break;case`table`:t+=this.renderer.table(a);break;case`blockquote`:t+=this.renderer.blockquote(a);break;case`list`:t+=this.renderer.list(a);break;case`checkbox`:t+=this.renderer.checkbox(a);break;case`html`:t+=this.renderer.html(a);break;case`def`:t+=this.renderer.def(a);break;case`paragraph`:t+=this.renderer.paragraph(a);break;case`text`:t+=this.renderer.text(a);break;default:{let e=`Token with "`+a.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return t}parseInline(e,t=this.renderer){t.parser=this;let n=``;for(let r=0;r<e.length;r++){let i=e[r],a=this.options.extensions?.renderers;if(a&&Object.hasOwn(a,i.type)&&a[i.type]){let e=a[i.type].call({parser:this},i);if(e!==!1||![`escape`,`html`,`link`,`image`,`checkbox`,`strong`,`em`,`codespan`,`br`,`del`,`text`].includes(i.type)){n+=e===!1?``:e??``;continue}}let o=i;switch(o.type){case`escape`:n+=t.text(o);break;case`html`:n+=t.html(o);break;case`link`:n+=t.link(o);break;case`image`:n+=t.image(o);break;case`checkbox`:n+=t.checkbox(o);break;case`strong`:n+=t.strong(o);break;case`em`:n+=t.em(o);break;case`codespan`:n+=t.codespan(o);break;case`br`:n+=t.br(o);break;case`del`:n+=t.del(o);break;case`text`:n+=t.text(o);break;default:{let e=`Token with "`+o.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return n}},Gg=class{options;block;constructor(e){this.options=e||Yd}static passThroughHooks=new Set([`preprocess`,`postprocess`,`processAllTokens`,`emStrongMask`]);static passThroughHooksRespectAsync=new Set([`preprocess`,`postprocess`,`processAllTokens`]);preprocess(e){return e}postprocess(e){return e}processAllTokens(e){return e}emStrongMask(e){return e}provideLexer(e=this.block){return e?Bg.lex:Bg.lexInline}provideParser(e=this.block){return e?Wg.parse:Wg.parseInline}},Kg=new Set([`options`,`parser`]),qg=new Set([`options`,`rules`,`lexer`]),Jg=new Set([`options`,`block`]);function Yg(e,t){if(Array.isArray(t))for(let n=0;n<t.length;n++)e.push(t[n]);else e.push(t)}var Xg=new class{#e=0;defaults=Jd();options=this.setOptions;parse=this.#t(!0);parseInline=this.#t(!1);Parser=Wg;Renderer=Hg;TextRenderer=Ug;Lexer=Bg;Tokenizer=Rg;Hooks=Gg;constructor(...e){this.use(...e)}walkTokens(e,t){return this.walkTokensWithExtensions(e,t,this.defaults.extensions)}walkTokensWithExtensions(e,t,n){let r=[];for(let i of e)switch(Yg(r,t.call(this,i)),i.type){case`table`:{let e=i;for(let i of e.header)Yg(r,this.walkTokensWithExtensions(i.tokens,t,n));for(let i of e.rows)for(let e of i)Yg(r,this.walkTokensWithExtensions(e.tokens,t,n));break}case`list`:{let e=i;Yg(r,this.walkTokensWithExtensions(e.items,t,n));break}default:{let e=i,a=n?.childTokens&&Object.hasOwn(n.childTokens,e.type)?n.childTokens[e.type]:void 0;a?a.forEach(i=>{if(e[i]){let a=e[i].flat(1/0);Yg(r,this.walkTokensWithExtensions(a,t,n))}}):e.tokens&&Yg(r,this.walkTokensWithExtensions(e.tokens,t,n))}}return r}use(...e){let t=this.defaults.extensions||{renderers:Object.create(null),childTokens:Object.create(null)};return e.forEach(e=>{let n={...e};if(n.async=this.defaults.async||n.async||!1,e.extensions&&(e.extensions.forEach(e=>{if(!e.name)throw Error(`extension name required`);if(`renderer`in e&&e.renderer){let n=e.renderer,r=t.renderers[e.name];r?t.renderers[e.name]=function(...e){let t=n.apply(this,e);return t===!1&&(t=r.apply(this,e)),t}:t.renderers[e.name]=n}if(`tokenizer`in e&&e.tokenizer){if(!e.level||e.level!==`block`&&e.level!==`inline`)throw Error(`extension level must be 'block' or 'inline'`);let n=t[e.level];n?n.unshift(e.tokenizer):t[e.level]=[e.tokenizer],e.start&&(e.level===`block`?t.startBlock?t.startBlock.push(e.start):t.startBlock=[e.start]:e.level===`inline`&&(t.startInline?t.startInline.push(e.start):t.startInline=[e.start]))}`childTokens`in e&&e.childTokens&&(t.childTokens[e.name]=e.childTokens)}),n.extensions=t),e.renderer){let t=this.defaults.renderer||new Hg(this.defaults);for(let n in e.renderer){if(!(n in t)||n in Object.prototype)throw Error(`renderer '${n}' does not exist`);if(Kg.has(n))continue;let r=n,i=e.renderer[r];if(i===void 0)continue;let a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n===!1?``:n??``}}n.renderer=t}if(e.tokenizer){let t=this.defaults.tokenizer||new Rg(this.defaults);for(let n in e.tokenizer){if(!(n in t)||n in Object.prototype)throw Error(`tokenizer '${n}' does not exist`);if(qg.has(n))continue;let r=n,i=e.tokenizer[r];if(i===void 0)continue;let a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.tokenizer=t}if(e.hooks){let t=this.defaults.hooks||new Gg;for(let n in e.hooks){if(!(n in t)||n in Object.prototype)throw Error(`hook '${n}' does not exist`);if(Jg.has(n))continue;let r=n,i=e.hooks[r];if(i===void 0)continue;let a=t[r];if(Gg.passThroughHooks.has(n)){let e=Gg.passThroughHooksRespectAsync.has(n);t[r]=function(n){let r=(this&&typeof this==`object`?`options`in this&&this.options?this:`lexer`in this?this.lexer?.options?.hooks:void 0:void 0)??t;if(e&&r.options.async)return(async()=>{let e=await i.call(r,n);return a.call(r,e)})();let o=i.call(r,n);return a.call(r,o)}}else t[r]=function(...e){let n=this&&typeof this==`object`&&this.options?this:t;if(n.options.async)return(async()=>{let t=await i.apply(n,e);return t===!1&&(t=await a.apply(n,e)),t})();let r=i.apply(n,e);return r===!1&&(r=a.apply(n,e)),r}}n.hooks=t}if(e.walkTokens){let t=this.defaults.walkTokens,r=e.walkTokens;n.walkTokens=function(e){let n=[];return Yg(n,r.call(this,e)),t&&Yg(n,t.call(this,e)),n}}this.defaults={...this.defaults,...n}}),this}setOptions(e){return this.defaults={...this.defaults,...e},this}lexer(e,t){return Bg.lex(e,t??this.defaults)}parser(e,t){return Wg.parse(e,t??this.defaults)}#t(e){return(t,n)=>{let r={...n},i={...this.defaults,...r},a=this.#n(!!i.silent,!!i.async);if(this.defaults.async===!0&&r.async===!1)return a(Error(`marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise.`));if(typeof t>`u`||t===null)return a(Error(`marked(): input parameter is undefined or null`));if(typeof t!=`string`)return a(Error(`marked(): input parameter is of type `+Object.prototype.toString.call(t)+`, string expected`));if(i.hooks&&((i.async||this.#e||i.hooks!==this.defaults.hooks)&&Object.getPrototypeOf(i.hooks)===Gg.prototype&&(i.hooks=Object.assign(Object.create(Gg.prototype),i.hooks)),i.hooks.options=i,i.hooks.block=e),i.async)return(async()=>{let n=i.hooks?await i.hooks.preprocess(t):t,r=await(i.hooks?await i.hooks.provideLexer(e):e?Bg.lex:Bg.lexInline)(n,i),a=i.hooks?await i.hooks.processAllTokens(r):r;i.walkTokens&&await Promise.all(this.walkTokensWithExtensions(a,i.walkTokens,i.extensions));let o=await(i.hooks?await i.hooks.provideParser(e):e?Wg.parse:Wg.parseInline)(a,i);return i.hooks?await i.hooks.postprocess(o):o})().catch(a);let o=i.hooks;try{o&&(this.#e++,t=o.preprocess(t));let n=(i.hooks?i.hooks.provideLexer(e):e?Bg.lex:Bg.lexInline)(t,i);i.hooks&&(n=i.hooks.processAllTokens(n)),i.walkTokens&&this.walkTokensWithExtensions(n,i.walkTokens,i.extensions);let r=(i.hooks?i.hooks.provideParser(e):e?Wg.parse:Wg.parseInline)(n,i);return i.hooks&&(r=i.hooks.postprocess(r)),r}catch(e){return a(e)}finally{o&&this.#e--}}}#n(e,t){return n=>{let r=n instanceof Error?n:Error(String(n)),i=r.message+`
Please report this to https://github.com/markedjs/marked.`;if(e){let e=`<p>An error occurred:</p><pre>`+Bh(i,!0)+`</pre>`;return t?Promise.resolve(e):e}try{r.message=i}catch{}if(t)return Promise.reject(r);throw r}}};function Zg(e,t){return Xg.parse(e,t)}Zg.options=Zg.setOptions=function(e){return Xg.setOptions(e),Zg.defaults=Xg.defaults,Xd(Zg.defaults),Zg},Zg.getDefaults=Jd,Zg.defaults=Yd,Zg.use=function(...e){return Xg.use(...e),Zg.defaults=Xg.defaults,Xd(Zg.defaults),Zg},Zg.walkTokens=function(e,t){return Xg.walkTokens(e,t)},Zg.parseInline=function(e,t){return Xg.parseInline(e,t)},Zg.Parser=Wg,Zg.parser=Wg.parse,Zg.Renderer=Hg,Zg.TextRenderer=Ug,Zg.Lexer=Bg,Zg.lexer=Bg.lex,Zg.Tokenizer=Rg,Zg.Hooks=Gg,Zg.parse=Zg,Zg.options,Zg.setOptions,Zg.walkTokens,Zg.parseInline,Wg.parse,Bg.lex;var Qg=`structured-rendering-markdown-rendering-content-for-screenshot`,$g={accentColor:q[`vira-form-accent-primary-color`].value,bodySize:`14px`,h1Size:`22px`,h2Size:`18px`,h3Size:`16px`,h4Size:`15px`,h5Size:`14px`,h6Size:`14px`,bodyGap:`24px`,smallTextSize:`10px`,liSpacing:`4px`,bodyFont:`sans-serif`,codeFont:`monospace`,codeSize:`1em`,codeBackgroundColor:K.colors[`vira-grey-behind-fg-highest-contrast`].background.value,contentSelector:`.${Qg}`,tableBorderColor:K.colors[`vira-grey-foreground-decoration`].foreground.value,tableBorderWidth:`1px`,tableHeaderBackgroundColor:K.colors[`vira-grey-behind-fg-highest-contrast`].background.value},D_=function(e){let t=function(e){return a1(__($g,e),(e,t)=>M.isString(t)?N(t):t instanceof T0?t:t.value)}(e);return V`
        ${N($g.contentSelector)} {
            display: flex;
            flex-direction: column;
            gap: ${t.bodyGap};
            font-family: ${t.bodyFont};
            font-size: ${t.bodySize};
            align-items: flex-start;

            & * {
                font-family: inherit;
                font-size: inherit;
                ${jt}
            }

            & h1 {
                font-size: ${t.h1Size};
            }
            & h2 {
                font-size: ${t.h2Size};
            }
            & h3 {
                font-size: ${t.h3Size};
            }
            & h4 {
                font-size: ${t.h4Size};
            }
            & h5 {
                font-size: ${t.h5Size};
            }
            & h6 {
                font-size: ${t.h6Size};
            }
            & ul,
            & ol {
                padding-left: 1.1em;
                & li {
                    margin-bottom: ${t.liSpacing};
                }
            }
            & ol {
                padding-left: 1.5em;
            }
            & strong {
                font-weight: bold;
            }
            & em {
                font-style: italic;
            }
            & code {
                background-color: ${t.codeBackgroundColor};
                padding: 2px 6px;
                border-radius: 4px;
                font-family: ${t.codeFont};
                font-size: ${t.codeSize};
            }

            .inlineCode-section {
                display: inline-flex;
            }

            & pre {
                background-color: ${t.codeBackgroundColor};
                padding: 2px 12px 6px;
                border-radius: 6px;
                white-space: pre-wrap;
                overflow-x: auto;
                font-family: ${t.codeFont};
                font-size: ${t.codeSize};

                & code {
                    background-color: transparent;
                    padding: 0;
                }
            }

            & blockquote {
                border-left: 4px solid ${t.accentColor};
                padding-left: 16px;
                margin-left: 0;
                font-style: italic;
            }

            & hr {
                border: none;
                border-top: 1px solid currentColor;
                margin: 20px 0;
            }

            & small {
                font-size: ${t.smallTextSize};
            }

            & th,
            & td {
                border-top: ${t.tableBorderWidth} solid ${t.tableBorderColor};
                border-left: ${t.tableBorderWidth} solid ${t.tableBorderColor};
                padding: 8px 12px;
                text-align: left;
            }

            & thead tr:first-child th,
            & thead tr:first-child td,
            & tbody tr:first-child th,
            & tbody tr:first-child td {
                border-top-color: transparent;
            }

            & thead + tbody tr:first-child {
                & td,
                & th {
                    border-top-color: ${t.tableBorderColor};
                }
            }

            & table {
                border-collapse: collapse;
                max-width: 100%;

                & th:first-child,
                & td:first-child {
                    border-left: none;
                }

                & th {
                    font-weight: bold;
                    background-color: ${t.tableHeaderBackgroundColor};
                }
            }

            & a {
                color: ${t.accentColor};
            }

            & img {
                max-width: 100%;
                height: auto;
            }

            & h1,
            & h2,
            & h3,
            & h4,
            & h5,
            & h6 {
                break-after: avoid;
                page-break-after: avoid;
                break-inside: avoid;
                page-break-inside: avoid;
            }

            & h2:not(:first-child) {
                margin-top: 16px;
            }

            /* Section title sitting directly on top of a collapsible section. */
            & h2:has(+ details) {
                padding: 12px 16px;
                background-color: color-mix(in srgb, currentColor 5%, transparent);
                border-block-end: 1px solid color-mix(in srgb, currentColor 18%, transparent);
                align-self: stretch;
            }

            & details {
                align-self: stretch;

                & > summary {
                    padding: 12px 16px;
                    border: 1px solid color-mix(in srgb, currentColor 15%, transparent);
                    border-radius: 6px;
                    background-color: color-mix(in srgb, currentColor 4%, transparent);
                    cursor: pointer;
                    list-style-position: inside;

                    &:hover {
                        background-color: color-mix(in srgb, currentColor 7%, transparent);
                    }

                    &:focus-visible {
                        outline: 2px solid currentColor;
                        outline-offset: 3px;
                    }
                }

                /*
                    Children of details elements are nested below the top level flex gap, so they
                    need their own spacing.
                */
                & > :not(summary, style, hr) {
                    margin-block-start: 12px;
                }

                & > h3 {
                    margin-block-start: 24px;
                    padding-inline-start: 12px;
                    border-inline-start: 3px solid color-mix(in srgb, currentColor 24%, transparent);
                }

                & > h4 {
                    margin-block-start: 20px;
                }
            }

            & table,
            & pre,
            & blockquote,
            & ul,
            & ol,
            & img {
                break-inside: avoid;
                page-break-inside: avoid;
            }

            & tr {
                break-inside: avoid;
                page-break-inside: avoid;
            }
        }
    `}();async function O_(e){let t=qd.sanitize(await Zg.parse(e),{RETURN_DOM:!0});if(!M.instanceOf(t,HTMLElement))throw Error(`Failed to sanitize Markdown HTML.`);let n=[...t.querySelectorAll(`[id]`)].map(e=>e.id),r=[...t.querySelectorAll(`h1, h2, h3, h4, h5, h6`)];return r.forEach((e,t)=>{if(e.id)return;let i=(e.textContent||``).trim().toLowerCase().replace(/\s+/gu,`-`).replace(/[^\p{L}\p{N}_-]/gu,``),a=[...n,...r.slice(0,t).map(e=>e.id)];e.id=[i,...Cg(a.length,e=>`${i}-${e+1}`)].find(e=>!a.includes(e))||i}),t.innerHTML}function k_({event:e,renderedElement:t}){let n=e.composedPath().find(e=>M.instanceOf(e,HTMLAnchorElement))?.getAttribute(`href`),r=n?.startsWith(`#`)&&n.length>1?t?.querySelector(`#${CSS.escape(n.slice(1))}`):void 0;r&&(e.preventDefault(),t?.querySelectorAll(`details`).forEach(e=>{e.contains(r)&&(e.open=!0)}),t&&A_({target:r,container:t}))}function A_({target:e,container:t}){let n={},r=new ResizeObserver(()=>{e.scrollIntoView({behavior:`smooth`,block:`start`}),clearTimeout(n.id),n.id=setTimeout(()=>{r.disconnect()},100)});r.observe(t)}var j_=eX()({tagName:`vir-markdown`,styles:V`
        :host {
            display: flex;
            flex-direction: column;
        }
    `,state(){return{renderedElement:void 0,uploadedMarkdownString:void 0,sanitizedHtml:function(e){return new nX(e)}({async updateCallback(e){return O_(e)}}),lastStyleString:``}},render({inputs:e,state:t,updateState:n,host:r}){let i=e.allowDevDebug&&t.uploadedMarkdownString!=null?t.uploadedMarkdownString:e.markdownString;t.sanitizedHtml.update(i);let a=String(e.renderStyles||D_);return Oc({maintainFirstStylesheet:!0,newStyles:a,oldStyles:t.lastStyleString,shadowRoot:r.shadowRoot})&&n({lastStyleString:a}),U`
            ${e.allowDevDebug?U`
                      <input
                          accept=".md,.markdown,text/markdown"
                          aria-label="Upload Markdown file"
                          type="file"
                          ${H(`change`,async e=>{let t=TQ(e,HTMLInputElement).files?.item(0);t!=null&&n({uploadedMarkdownString:await t.text()})})}
                      />
                  `:void 0}
            ${gX(t.sanitizedHtml,U`
                    <${Y.assign({icon:Ni})}></${Y}>
                `,e=>U`
                        <div
                            class=${Qg}
                            ${H(`click`,e=>{k_({event:e,renderedElement:t.renderedElement})})}
                            ${uX(e=>{e instanceof HTMLElement&&n({renderedElement:e})})}
                        >
                            ${vJ(e)}
                        </div>
                    `,e=>U`
                        <${Xi}>
                            ${at(`Failed to parse markdown content.`,e)}
                        </${Xi}>
                    `)}
        `}}),M_={icons:{},sourceString:`Source`,pluralSourcesString:`Sources`,hideSources:!1};({...M_});var N_={...M_,processingString:`Processing`,currentlyExpanded:{},tableSortStates:{},sourceIcon:Vi,viewOnPageIcon:Ut,processingIcon:Ni,expandSourcesOnPrint:!1,hideViewOnPageButtons:!1,isPhoneSize:!1,useDrawerForSources:!1,markdownStyles:D_,devDebug:!1,createViewOnPageString(e){return`View on page ${e}`},expandAllCards:!1,blockCardExpansion:!1,expandFirstCard:!1,useCardStyles:!1,hideCardTitles:!1},P_=iK({x1:-1,y1:-1,x2:-1,y2:-1}),F_=iK({type:fK(`source`),pageNumbers:_K([_K(-1)]),fileName:_K(``),fileBoundingBoxes:_K([_K(P_)]),quote:_K(``)});function I_(e){return cg.isLengthAtLeast(wg(e).filter(L_),1)}function L_(e){return!!(e&&(e.quote?.trim()||e.fileName||e.pageNumbers?.filter(M.isDefined).length))}var R_=eX()({tagName:`vir-source`,hostClasses:{"vir-source-phone-size"({inputs:e}){return!!e.options?.isPhoneSize}},events:{viewOnPageClick:vY()},cssVars:{"vir-source-background-color":K.colors[dQ].background.value,"vir-source-borer-radius":q[`vira-form-radius`].value,"vir-source-header-color":K.colors[`vira-grey-foreground-header`].foreground.value,"vir-source-font-size":`14px`,"vir-source-phone-font-size":`14px`},styles({hostClasses:e,cssVars:t}){return V`
            ${ji} {
                background: ${t[`vir-source-background-color`].value};
                border-radius: ${t[`vir-source-borer-radius`].value};
                padding: 24px;
                display: flex;
                flex-direction: column;
                gap: 20px;
            }

            p {
                ${jt}
            }

            .header {
                display: flex;
                align-items: center;
                gap: 4px;
                color: ${t[`vir-source-header-color`].value};
            }

            .entries {
                display: flex;
                flex-direction: column;
                gap: 16px;
                font-size: ${t[`vir-source-font-size`].value};

                & .entry {
                    display: flex;
                    flex-direction: column;
                    align-items: flex-start;
                    gap: 2px;

                    & .source-text {
                        margin: 0;
                        line-height: 1.5em;
                    }
                }
            }

            ${Y} {
                width: 20px;
                height: 20px;
            }

            ${e[`vir-source-phone-size`].selector} {
                padding: 4px;
                font-size: ${t[`vir-source-phone-font-size`].value};

                gap: 4px;

                & ${Y} {
                    width: 18px;
                    height: 18px;
                }
            }
        `},render({inputs:e,dispatch:t,events:n}){let r=I_(e.sources);if(!r)return P;let i=__(N_,e.options);return U`
            <${ji}>
                <p class="header">
                    <${Y.assign({icon:i.sourceIcon,fitContainer:!0})}></${Y}>
                    <span>${i.pluralSourcesString}</span>
                </p>
                <div class="entries">
                    ${r.map(e=>{let r=!i.hideViewOnPageButtons&&e.fileName&&e.pageNumbers?.length?U`
                                      <${ki.assign({text:i.createViewOnPageString(e.pageNumbers[0]??1),icon:i.viewOnPageIcon,buttonEmphasis:Nn.Subtle,buttonSize:jn.Small,color:J.Brand})}
                                          title=${e.fileName}
                                          ${H(`click`,()=>{t(new n.viewOnPageClick({detail:e}))})}
                                      ></${ki}>
                                  `:void 0,a=e.quote?.trim()||``,o=a?U`
                                  <p class="source-text">"${a}"</p>
                              `:e.fileName?U`
                                    <p class="source-text">${e.fileName}</p>
                                `:void 0;return o||r?U`
                                <div class="entry">${o} ${r}</div>
                            `:P})}
                </div>
            </${ji}>
        `}}),z_=iK({type:fK(`icon`),iconKey:``,strokeColor:_K(``),fillColor:_K(``),strokeWidth:_K(gK(``,-1))});function B_(e,{icons:t}){let n=t[e.iconKey];if(n)return Fi(n,{"vira-icon-fill-color":e.fillColor||void 0,"vira-icon-stroke-color":e.strokeColor||void 0,"vira-icon-stroke-width":M.isString(e.strokeWidth)?e.strokeWidth:M.isNumber(e.strokeWidth)?y_({value:e.strokeWidth,suffix:`px`}):void 0})}function V_(e){return t=>iK({type:fK(e),sectionTitle:_K(``),sources:_K([_K(F_)]),...t})}var H_=iK({type:fK(`empty`)}),U_=V_(`inlineCode`)({code:``}),W_=V_(`tag`)({text:vK(``),useBigTag:_K(!1),color:_K(gK({custom:function(e){let t=aK(e);return aK(iB.Partial(t.$_schema,{default:t.default}))}({backgroundColor:_K(``),foregroundColor:_K(``)})},{variant:dK(J)}))}),G_=function(e){return e.Faint=`faint`,e.Small=`small`,e.Bold=`bold`,e}({});function K_(e){return V_(`text`)({text:_K(vK()),style:_K(dK(G_)),icon:_K(e)})}K_(z_);function q_(e){let t=gK(K_(e),W_,H_);return iK({content:_K(gK(t,[_K(t)])),icon:_K(e),sources:_K([_K(F_)])})}q_(z_);function J_(e){return V_(`list`)({items:[q_(e)]})}J_(z_);var Y_=V_(`markdown`)({markdown:``}),X_=iK({type:fK(`processing`)}),Z_=function(e){return e.Left=`left`,e.Right=`right`,e}({}),Q_=function(e){return e.Horizontal=`horizontal`,e.Vertical=`vertical`,e}({});function $_(e){let t=K_(e),n=gK(t,U_,Y_,W_,J_(e),H_,X_);return V_(`table`)({direction:dK(Q_),style:_K(dK(G_)),headers:[{key:``,text:_K(t),hidden:_K(!1),sortKey:_K(``),disableSort:_K(!1)}],entries:[{data:TK({keys:``,values:gK(_K(n),[_K(n)])}),sources:_K([_K(F_)])}],footerRows:_K([{alignment:_K(dK(Z_)),cells:gK(_K(n),[_K(n)])}])})}$_(z_);var D1=V_(`codeBlock`)({syntax:_K(``),code:``});function O1(e){return V_(`collapsible`)({header:vK(),content:[gK(Y_,D1,H_,e,U_,J_(e),X_,$_(e),W_,K_(e))]})}O1(z_);var k1=V_(`copyCard`)({text:``,header:_K(vK()),disableCopy:_K(!1)});function A1(e){return V_(`title`)({text:_K(vK()),icon:_K(e)})}A1(z_);var j1=function(e){return[O1(e),Y_,D1,k1,H_,A1(e),e,U_,J_(e),X_,F_,$_(e),W_,K_(e)]}(z_);[...j1];var Z=bg(j1,e=>({key:e.default.type,value:e.default.type}),{useRequired:!0}),M1=v1()(`source-expansion`),N1=function(e){return e.Ascending=`ascending`,e.Descending=`descending`,e}({}),P1=v1()(`table-sort`);function F1(e){if(e==null)return;if(!M.isString(e))return String(e);let t=e.trim();if(!t)return;let n=t.split(`
`);return n.flatMap((e,t)=>U`
            ${e}${t<n.length-1?U`
                      <br />
                  `:``}
        `)}function I1(e){return e?e.type===Z.text?e.text==null?``:String(e.text):e.type===Z.inlineCode?e.code:e.type===Z.tag?e.text==null?``:String(e.text):``:``}function L1({section:e,currentSort:t}){if(!t||e.direction!==Q_.Horizontal)return e.entries;let n=e.headers.find(e=>e.key===t.columnKey);if(n?.disableSort)return e.entries;let r=n?.sortKey||t.columnKey;return e.entries.toSorted((e,n)=>{let i=wg(e.data[r]).filter(M.isTruthy),a=wg(n.data[r]).filter(M.isTruthy),o=i.map(e=>I1(e)).join(` `),s=a.map(e=>I1(e)).join(` `),c=Number(o),l=Number(s),u=isNaN(c)||isNaN(l)?o.localeCompare(s):c-l;return t.direction===N1.Ascending?u:-u})}var R1={icon(e,t){let n=B_(e,t);return n?U`
            <${Y.assign({icon:n})}></${Y}>
        `:P},codeBlock(e){return U`
            <pre>${e.code}</pre>
        `},copyCard(e){let t=e.text==null?``:String(e.text),n=e.header==null?``:String(e.header);return!t&&!n?void 0:U`
            <div class="copy-card-wrapper">
                <div class="copy-card-top">${n?U`
                  <h3 class="copy-card-header">${n}</h3>
              `:P}${e.disableCopy?P:U`
                  <${kc.assign({text:t})}></${kc}>
              `}</div>
                <div class="copy-card-body">${F1(t)}</div>
            </div>
        `},collapsible(e,t,n){return U`
            <${Ki.assign({rawCollapsible:!0})}>
                <span slot=${Ki.slotNames[`vira-collapsible-card-header`]}>
                    ${String(e.header)}
                </span>
                ${z1(e.content,t,[...n,`collapsible`])}
            </${Ki}>
        `},empty(){},inlineCode(e){return U`
            <code>${e.code}</code>
        `},list(e,t,n){let r=yg(e.items,(e,r)=>{if(!e.icon&&!e.content)return;let i=[...n,r],a=wg(e.content).filter(M.isTruthy),o=a.map((e,n)=>z1(e,t,[...i,`content`,n])),s=o.length?a.length>1?U`
                              <div class="list-item-content-column">${o}</div>
                          `:o:void 0,c=U`
                    ${e.icon?z1(e.icon,t,[...i,`icon`]):P}${s}
                `;return U`
                    <li
                        class=${mJ({"list-item-with-icon":!!e.icon})}
                    >
                        ${J1({content:c,options:t,rawKeyChain:i,rawSources:e.sources})}
                    </li>
                `},M.isTruthy);if(r.length)return U`
            <ul>
                ${r}
            </ul>
        `},markdown(e,t){return U`
            <${j_.assign({allowDevDebug:t.devDebug,markdownString:e.markdown,renderStyles:t.markdownStyles})}></${j_}>
        `},tag(e){let t=e.color&&`custom`in e.color&&(e.color.custom.backgroundColor||e.color.custom.foregroundColor)?V`
                      ${e.color.custom.backgroundColor?V`
                                ${Ro.cssVars[`vira-tag-background-color`].name}: ${N(e.color.custom.backgroundColor)};
                            `:V``}
                      ${e.color.custom.foregroundColor?V`
                                ${Ro.cssVars[`vira-tag-text-color`].name}: ${N(e.color.custom.foregroundColor)};
                            `:V``}
                  `:void 0,n=e.color&&`variant`in e.color?e.color.variant:void 0;return U`
            <${Ro.assign({text:e.text,color:t?J.Custom:n,size:e.useBigTag?jn.Medium:jn.Small,emphasis:Nn.Subtle})}
                style=${hJ(t)}
            ></${Ro}>
        `},processing(e,t){return U`
            <${Y.assign({icon:t.processingIcon})}></${Y}>
            <span>${t.processingString}...</span>
        `},source(e,t){return t.hideSources?P:U`
            <${R_.assign({options:t,sources:e})}></${R_}>
        `},table(e,t,n){let r=e.style?`text-style-${e.style}`:void 0;if(t.isPhoneSize&&e.direction===Q_.Horizontal){let i=yg(e.headers,(e,r)=>{if(!e.hidden)return{key:e.key,headerIndex:r,renderedContent:e.text?z1(e.text,t,[...n,`headers`,r]):e.key}},M.isTruthy),a=e.entries.map((e,r)=>{let a=[...n,r],o=yg(i,n=>{let r=wg(e.data[n.key]).filter(M.isTruthy);if(!r.length)return;let i=Array.from(gJ(yg(r,(e,r)=>z1(e,t,[...a,n.key,r]),M.isTruthy),U`
                                    <br />
                                `));return U`
                            <tr>
                                <th>${n.renderedContent}</th>
                                <td>${i}</td>
                            </tr>
                        `},M.isTruthy),s=I_(e.sources);return U`
                    <${ji} class="phone-table-card">
                        <table class="vertical phone-card-table" cellspacing="0" cellpadding="0">
                            <tbody>${o}</tbody>
                        </table>
                        ${s?.length?J1({content:U``,options:t,rawKeyChain:a,rawSources:s}):P}
                    </${ji}>
                `});return U`
                <div
                    class=${[`phone-table-cards`,r].filter(M.isTruthy).join(` `)}
                >
                    ${a}
                </div>
            `}let i=n.join(`.`),a=t.tableSortStates[i],o=e.direction===Q_.Horizontal,s=L1({section:e,currentSort:a}),c=e.direction===Q_.Horizontal?Yn.Vertical:Yn.Horizontal,{headerRow:l,rows:u}=Xn({headers:yg(e.headers,(e,r)=>{if(!e.hidden)return{key:e.key,content:e.text?z1(e.text,t,[...n,`headers`,r]):e.key}},M.isTruthy),originalData:s,dataMap(r,i){return a1(r.data,(r,a)=>{let o=wg(a).filter(M.isTruthy);if(o.length)return Array.from(gJ(yg(o,(a,o)=>{let s=`sources`in a?{sources:e.direction===Q_.Vertical?void 0:a.sources}:{};return z1({...a,...s},t,[...n,i,r,o])},M.isTruthy),U`
                                <br />
                            `))})},options:{orientation:c}}),d=t.hideSources?[]:u.map(t=>{let n=t.cells.at(-1);return I_([...wg(e.direction===Q_.Vertical&&n?wg(n.data?.data[n.key]).filter(M.isTruthy).flatMap(e=>`sources`in e?wg(e.sources):[]):void 0),...wg(t.data?.sources)])}),f=d.some(e=>!!e?.length),p=u[0]?.cells.length||0;return U`
            <table
                cellspacing="0"
                cellpadding="0"
                class=${mJ({vertical:e.direction===Q_.Vertical,horizontal:e.direction===Q_.Horizontal,"wide-table":e.direction===Q_.Horizontal&&l?l.length>5:e.direction===Q_.Vertical&&(u[0]?.cells.length??0)>5,...r?{[r]:!0}:{}})}
            >
                ${l?U`
                          <thead>
                              <tr>
                                  ${l.map(t=>{let n=a?.columnKey===t.key?a.direction:void 0,r=o&&!e.headers.find(e=>e.key===t.key)?.disableSort,s=n===N1.Ascending?Li:n===N1.Descending?Ii:Ri,c=r?U`
                                                <span
                                                    class=${mJ({"sort-icon":!0,"sort-icon-active":!!n})}
                                                >
                                                    <${Y.assign({icon:s})}></${Y}>
                                                </span>
                                            `:P;return U`
                                          <th
                                              class=${mJ({sortable:r})}
                                              ${r?H(`click`,e=>{let r=n==null?N1.Ascending:n===N1.Ascending?N1.Descending:void 0;TQ(e,HTMLElement).dispatchEvent(new P1({detail:{tableKey:i,sort:r?{columnKey:ng.isString(t.key),direction:r}:void 0}}))}):P}
                                          >
                                              <span class="th-content">
                                                  ${t.content}${c}
                                              </span>
                                          </th>
                                      `})}
                                  ${f?U`
                                            <th class="source-cell"></th>
                                        `:P}
                              </tr>
                          </thead>
                      `:P}
                <tbody>
                    ${u.map((r,i)=>{let a=[...n,i],o=d[i],s=r.cells.map((n,i)=>{let s=i===r.cells.length-1,c=e.direction===Q_.Vertical&&i===0?`th`:`td`,l=U`
                                <${c}>${n.content}</${c}>
                            `;return o?.length&&s?U`
                                    ${l}
                                    <td class="source-cell">
                                        ${K1({content:``,options:t,rawKeyChain:a,rawSources:o})}
                                    </td>
                                `:l}),c=o?.length?U`
                                  <tr class="source-row">
                                      <td colspan=${s.length}>
                                          ${q1({options:t,rawKeyChain:a,rawSources:o})}
                                      </td>
                                  </tr>
                              `:P;return U`
                            <tr>
                                ${s}
                                ${f?U`
                                          <td class="source-cell"></td>
                                      `:P}
                            </tr>
                            ${c}
                        `})}
                </tbody>
                ${e.footerRows?.length?U`
                          <tfoot>
                              ${e.footerRows.map((e,r)=>{let i=wg(e.cells);if(!i.length)return P;let a=e.alignment===Z_.Right?p-i.length+1:0;return U`
                                      <tr>${i.map((e,i)=>{let o=i?0:a,s=o<1?void 0:o,c=e?z1(e,t,[...n,`footers`,r,i]):P;return U`
                                          <td
                                              colspan=${hJ(s)}
                                              class=${mJ({"right-aligned-footer-cell":!!s})}
                                          >
                                              ${c}
                                          </td>
                                      `})}</tr>
                                  `})}
                          </tfoot>
                      `:P}
            </table>
        `},title(e,t,n){let r=F1(e.text);if(r)return U`
            ${z1(e.icon,t,[...n,`icon`])}
            <h1 class="title-section-text-content">${r}</h1>
        `},text(e,t,n){let r=F1(e.text),i=e.style?`text-style-${e.style}`:void 0;if(r)return U`
            ${z1(e.icon,t,[...n,`icon`])}
            <span
                class=${[i,`text-section-text-content`].join(` `)}
            >
                ${r}
            </span>
        `}};function z1(e,t,n){return H1({data:e,options:t,keyChain:n,isTopSection:!1}).filter(M.isTruthy)}var B1=g_(Z,e=>[e,`section`].join(`-`)),V1=`structured-render-section`;function H1({data:e,options:t,keyChain:n,isTopSection:r}){if(!e)return[];if(M.isArray(e))return e.flatMap((e,i)=>H1({data:e,options:t,keyChain:[...n,i],isTopSection:r}));if(`type`in e){let i=`sectionTitle`in e&&n.length>0&&!(r&&n.at(-1)===0)&&e.sectionTitle||void 0,a=R1[e.type](e,t,n),o=`sources`in e&&e.sources||void 0,s=U`
            <div
                class=${mJ({"section-wrapper":!0,"top-section-wrapper":r,[B1[e.type]]:!0})}
                ${xX(V1)}
                ${xX(B1[e.type])}
            >
                ${J1({content:a,options:t,rawKeyChain:n,rawSources:o})}
            </div>
        `;return[i?U`
                      <h3>${i}</h3>
                  `:void 0,s]}if(`sections`in e){let r=H1({data:e.sections,options:t,keyChain:[...n,`sections`],isTopSection:!0}),i=e.cardTitleIcon&&!t.hideCardTitles?z1(e.cardTitleIcon,t,[...n,`cardTitleIcon`]):P,a=t.hideCardTitles?P:U`
                  <h2
                      slot=${Ki.slotNames[`vira-collapsible-card-header`]}
                      class="card-title ${mJ({"card-title-with-icon":!!e.cardTitleIcon})}"
                  >
                      ${i}${e.cardTitle}
                  </h2>
              `;return[U`
                <${Ki.assign({expandOnPrint:!0,rawCollapsible:!t.useCardStyles,blockExpansion:t.blockCardExpansion,hideHeader:t.hideCardTitles||!e.cardTitle,startExpanded:t.expandAllCards||t.expandFirstCard&&n.at(-1)===0})}
                    class=${mJ({"raw-collapsible-card":!t.useCardStyles})}
                >
                    ${a} ${r}
                </${Ki}>
            `]}throw og.tsType(e).equals(),Error(`Unexpected structured render type: ${y(e)}`)}function U1(e){let t={},n=new ResizeObserver(r=>{e.scrollIntoView({block:`nearest`}),clearTimeout(t.id),r.some(e=>e.contentRect.height>=100)?n.disconnect():t.id=setTimeout(()=>{n.disconnect()},100)});n.observe(e)}function W1({options:e,rawKeyChain:t,rawSources:n}){if(!I_(n))return P;let r=G1(t),i=!!e.currentlyExpanded[r];return U`
        <${ki.assign({icon:e.sourceIcon,color:J.Plain,buttonEmphasis:Nn.Subtle,buttonSize:jn.Small})}
            class="source-icon-button"
            ${H(`click`,e=>{let t=TQ(e,HTMLElement);t.dispatchEvent(new M1({detail:{expanded:!i,key:r}}));let n=t.getRootNode(),a=n instanceof Document||n instanceof ShadowRoot?n.querySelector(`.collapsible-source-wrapper[data-source-key="${r}"]`):void 0;!i&&a&&U1(a)})}
        ></${ki}>
    `}function G1(e){return function(e){return[`key`,...e].join(`;`).replaceAll(` `,`_`).replaceAll(/[^\w;]/g,``)}([...e,`source-icon`])}function K1({content:e,...t}){return U`
        <div class="source-content-wrapper">${e}${I_(t.rawSources)?U`
              <div class="source-icon-wrapper">${W1(t)}</div>
          `:P}</div>
    `}function q1({options:e,rawKeyChain:t,rawSources:n}){let r=I_(n);if(!r)return;let i=G1(t),a=!!e.currentlyExpanded[i],o=U`
        <${R_.assign({options:e,sources:r})}></${R_}>
    `;return e.useDrawerForSources?U`
            <${Yi.assign({open:a,drawerTitle:e.pluralSourcesString})}
                ${H(Yi.events.drawerClose,e=>{TQ(e,HTMLElement).dispatchEvent(new M1({detail:{expanded:!1,key:i}}))})}
            >
                ${o}
            </${Yi}>
        `:U`
        <${Gi.assign({expanded:a,expandOnPrint:e.expandSourcesOnPrint})}
            class="collapsible-source-wrapper ${mJ({"expanded-source":a})}"
            data-source-key=${i}
        >
            <span
                slot=${Gi.slotNames[`vira-collapsible-wrapper-header`]}
            ></span>
            ${o}
        </${Gi}>
    `}function J1({content:e,options:t,rawKeyChain:n,rawSources:r}){return t.hideSources?U`
            <div class="source-content-wrapper">${e}</div>
        `:U`
        ${K1({content:e,options:t,rawKeyChain:n,rawSources:r})}
        ${q1({options:t,rawKeyChain:n,rawSources:r})}
    `}var Y1=V`
    .source-content-wrapper {
        display: flex;

        & > *:not(table):has(+ .source-icon-wrapper) {
            flex-grow: 1;
        }
    }

    .collapsible-source-wrapper {
        border: none;

        &:not(.expanded-source) {
            ${Bn}
        }
    }

    .expanded-source {
        margin: 8px 0 !important;
    }

    .source-icon-button {
        opacity: 0.5;

        &:hover {
            opacity: 1;
        }
    }

    .source-icon-wrapper.source-icon-wrapper.source-icon-wrapper.source-icon-wrapper.source-icon-wrapper {
        margin-left: auto;
        justify-content: flex-end;
        align-items: center;
        display: flex;
        flex-shrink: 0;
        align-self: top;
    }

    @media print {
        .source-icon-wrapper {
            display: none !important;
        }
    }
`,X1=V`4px`,Q=eX()({tagName:`vir-structured-render`,state(){return{currentlyExpanded:{},tableSortStates:{},lastStyleString:``}},cssVars:{"vir-structured-render-h1-font-size":`24px`,"vir-structured-render-h2-font-size":`18px`,"vir-structured-render-h3-font-size":`16px`,"vir-structured-render-small-font-size":`12px`},hostClasses:{"vir-structured-render-phone-size"({inputs:e}){return!!e.options.isPhoneSize},"vir-structured-render-tablet-size"({inputs:e}){return!!e.options.isTabletSize}},styles({cssVars:e,hostClasses:t}){return V`
            :host {
                ${oQ(K.colors[dQ])}
            }

            ${Y} {
                flex-shrink: 0;
            }

            :host,
            .${N(Qg)}.${N(Qg)}.${N(Qg)} {
                display: flex;
                flex-direction: column;
                align-items: stretch;
            }

            .view-header {
                display: flex;
                flex-grow: 1;
                justify-content: space-between;

                & .title-wrapper {
                    display: flex;
                    gap: 32px;
                    align-items: center;
                    text-align: left;

                    & h2 {
                        font-size: ${e[`vir-structured-render-h2-font-size`].value};
                    }
                }

                & ${Ro} {
                    font-size: 14px;
                }

                & .risk-counts {
                    display: flex;
                    gap: 4px;
                }

                & .header-risk {
                    flex-wrap: wrap;
                    margin-left: auto;
                    display: flex;
                    gap: 8px;
                }

                & .risk-count {
                    display: flex;
                    align-items: center;
                    gap: 4px;

                    & .risk-count-number {
                        font-size: 16px;
                        font-family: monospace;
                        width: 3ch;
                        text-align: left;
                    }
                }
            }

            .text-style-${N(G_.Faint)}.text-style-${N(G_.Faint)}.text-style-${N(G_.Faint)}.text-style-${N(G_.Faint)} {
                color: ${K.colors[`vira-grey-foreground-non-body`].foreground.value};
            }
            .text-style-${N(G_.Bold)}.text-style-${N(G_.Bold)}.text-style-${N(G_.Bold)}.text-style-${N(G_.Bold)} {
                font-weight: bold;
            }
            .text-style-${N(G_.Small)}.text-style-${N(G_.Small)}.text-style-${N(G_.Small)}.text-style-${N(G_.Small)} {
                font-size: ${e[`vir-structured-render-small-font-size`].value};
            }

            table {
                border-collapse: collapse;
                max-width: 100%;

                & th,
                & td {
                    padding: 16px;
                    padding-left: 24px;

                    &:has(+ .source-cell) {
                        border-right: none;
                        padding-right: 0;
                    }

                    &.source-cell {
                        border-left: none !important;
                        padding: 0;
                        padding-left: 4px;
                    }
                }

                & td {
                    word-break: break-word;
                }

                & th {
                    text-align: left;
                    font-weight: normal;
                    white-space: nowrap;
                    vertical-align: top;
                }

                &.wide-table {
                    font-size: 14px;

                    & th,
                    & td {
                        padding: 4px;
                        padding-left: 8px;
                    }
                }

                &.vertical {
                    align-self: flex-start;

                    & th {
                        font-weight: bold;
                    }
                }

                &.horizontal {
                    align-self: flex-start;
                }

                & .th-content {
                    display: inline-flex;
                    align-items: center;
                    gap: 2px;
                }

                & th.sortable {
                    cursor: pointer;
                    user-select: none;
                }

                & .sort-icon {
                    display: inline-flex;
                    align-items: center;
                    opacity: 0.25;
                    transition: opacity 0.15s;

                    &.sort-icon-active {
                        opacity: 0.8;
                    }

                    & ${Y} {
                        width: 16px;
                        height: 16px;
                    }
                }

                & th.sortable:hover .sort-icon {
                    opacity: 0.6;

                    &.sort-icon-active {
                        opacity: 1;
                    }
                }

                & .source-row td {
                    border: none !important;
                    padding: 0 !important;
                }

                /**
                 * A collapsed ViraCollapsibleWrapper pins its content's last measured pixel
                 * width, which would otherwise set the table's minimum width and overflow narrow
                 * containers.
                 */
                & .source-row > td > .collapsible-source-wrapper {
                    width: 0;
                    min-width: 100%;
                }

                & tfoot {
                    font-size: ${e[`vir-structured-render-h2-font-size`].value};
                    font-weight: bold;

                    & td {
                        border: none;
                    }

                    & td.right-aligned-footer-cell {
                        text-align: right;
                        & > .section-wrapper {
                            display: inline-flex;
                        }
                    }
                }
            }

            .card-title-with-icon {
                display: inline-flex;
                align-items: center;
                gap: 8px;
            }

            .raw-collapsible-card.raw-collapsible-card.raw-collapsible-card.raw-collapsible-card {
                display: flex;
                padding: 0 16px;
                border-top: 1px solid
                    ${K.colors[`vira-grey-foreground-decoration`].foreground.value};

                & h2 {
                    font-weight: normal;
                    padding: 8px 0;
                }

                &:not(:first-child) {
                    margin-top: -24px;
                }

                &:first-child {
                    border-top: none;
                }

                ${Ki.cssVars[`vira-collapsible-card-content-gap`].name}: 8px;
            }

            *::first-line {
                /* this height must match the icon size */
                line-height: 24px;
            }

            .processing-wrapper {
                display: flex;
                gap: 8px;
                align-items: center;
            }

            .section-wrapper {
                display: flex;
                flex-direction: column;

                & .text-section-text-content {
                    flex-grow: 1;
                    vertical-align: middle;
                }
            }

            ${Y1}

            .${N(Qg)}.${N(Qg)}.${N(Qg)}.${N(Qg)} {
                ul {
                    ${jt}
                    flex-grow: 1;
                    max-width: 100%;
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                }
            }

            li {
                display: flex;
                flex-direction: column;

                &:not(.list-item-with-icon) > *:first-child::before {
                    content: '•';
                    flex-shrink: 0;
                    width: 24px;
                    margin-right: ${X1};
                    line-height: 24px;
                    display: flex;
                    justify-content: center;
                }
            }

            pre {
                flex-grow: 1;
                font-family: monospace;
            }

            .icon-section {
                display: inline-flex;
                vertical-align: middle;
            }

            .text-section {
                display: inline-flex;
            }

            .icon-section:first-child:has(+ *) {
                margin-right: ${X1};
            }

            .processing-section .source-content-wrapper {
                display: flex;
                gap: 4px;
            }

            .list-item-content-column {
                display: flex;
                flex-direction: column;
            }

            .collapsible-section {
                align-items: flex-start;
            }

            .copy-card-wrapper.copy-card-wrapper {
                display: flex;
                flex-direction: column;
                border: 1px solid
                    ${K.colors[`vira-grey-foreground-decoration`].foreground.value};
                border-radius: 8px;
                padding: 16px 20px 20px;
                gap: 8px;

                & .copy-card-top {
                    display: flex;
                    align-items: center;
                    gap: 8px;

                    & ${kc} {
                        margin-left: auto;
                        margin-right: -8px;
                    }
                }

                & .copy-card-header {
                    font-weight: bold;
                    font-size: inherit;
                }

                & .copy-card-body::first-line {
                    line-height: unset;
                }
            }

            .tag-section {
                display: inline-flex;
                vertical-align: middle;
            }
            .processing-section {
                display: inline-flex;
                vertical-align: middle;
                flex-direction: row;
                gap: 4px;
            }

            ${t[`vir-structured-render-phone-size`].selector} {
                font-size: ${e[`vir-structured-render-small-font-size`].value};

                & h2 {
                    font-size: ${e[`vir-structured-render-h3-font-size`].value};
                }

                .view-header {
                    flex-direction: column;
                }

                & th,
                & td {
                    padding: 4px;
                }

                & ul {
                    padding-left: 1em;
                }

                & ${Y} {
                    width: 18px;
                    height: 18px;
                }

                & li::marker {
                    font-size: 0.7em;
                }

                & .phone-table-cards {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;

                    & .phone-table-card {
                        padding: 8px 16px;

                        & th,
                        & td {
                            border: none;
                            background-color: transparent;
                        }
                    }
                }
            }

            ${t[`vir-structured-render-tablet-size`].selector} {
                .view-header {
                    flex-wrap: wrap;
                }
            }
        `},render({inputs:e,state:t,updateState:n,host:r}){let i=String(e.options.markdownStyles||D_);Oc({maintainFirstStylesheet:!0,newStyles:i,oldStyles:t.lastStyleString,shadowRoot:r.shadowRoot})&&n({lastStyleString:i});let a=function(e,t){return z1(e,__(N_,t),[])}(e.data,{...e.options,devDebug:e.options.devDebug,currentlyExpanded:{...e.options.currentlyExpanded,...t.currentlyExpanded},tableSortStates:{...e.options.tableSortStates,...t.tableSortStates}});return U`
            <div
                ${H(M1,e=>{n({currentlyExpanded:{...t.currentlyExpanded,[e.detail.key]:e.detail.expanded}})})}
                ${H(P1,e=>{n({tableSortStates:{...t.tableSortStates,[e.detail.tableKey]:e.detail.sort}})})}
                class=${Qg}
            >
                ${a}
            </div>
        `}}),Z1=eX()({tagName:`vir-expandable-source`,state(){return{currentlyExpanded:{}}},styles:V`
        :host {
            display: flex;
            flex-direction: column;
        }

        ${Y} {
            flex-shrink: 0;
        }

        *::first-line {
            /* this height must match the icon size */
            line-height: 24px;
        }

        ${Y1}
    `,render({inputs:e,state:t,updateState:n}){let r=__(N_,{...e.options,currentlyExpanded:{...e.options?.currentlyExpanded,...t.currentlyExpanded}});return U`
            <div
                ${H(M1,e=>{n({currentlyExpanded:{...t.currentlyExpanded,[e.detail.key]:e.detail.expanded}})})}
            >
                ${J1({content:U`
                        <slot></slot>
                    `,options:r,rawKeyChain:[`expandable-source`],rawSources:e.sources})}
            </div>
        `}});function Q1(e){return bg(c1(e),e=>({key:e.name,value:e}),{useRequired:!0})}var $1=[String.raw`\p{Regional_Indicator}{2}\p{M}*`,String.raw`[\d#*]\uFE0F?\u20E3`,String.raw`[\p{Extended_Pictographic}\p{Emoji_Modifier}](?:[\p{M}\p{Emoji_Modifier}\u{E0020}-\u{E007F}]|\u200D\p{Extended_Pictographic}?)*`].join(`|`),D0=RegExp(`${$1}|.`,`gsu`),O0=RegExp(`^(?:${$1})$`,`u`);function k0(e){return e.match(D0)||[]}var A0=1e3,j0=150,M0=256,N0=100,P0=16;function F0(e,t){let n=new Map,r=new Set;return{getFont(e){return n.has(e)||r.add(e),n.get(e)},async loadQueued(){let i=(await xg(mg(Array.from(r),{chunkSize:P0}),async e=>await Promise.all(e.map(async e=>({emoji:e,png:await t(e)}))))).flat();r.clear(),i.forEach(({emoji:e})=>n.set(e,void 0)),await Sg(mg(i.filter(e=>!!e.png),{chunkSize:M0}),async t=>{let r=await I0(e,t);t.forEach(({emoji:e})=>n.set(e,r))})}}}async function I0(e,t){let{PDFHexString:n,StandardFonts:r,toHexStringOfMinLength:i}=await c_(async()=>{let{PDFHexString:e,StandardFonts:t,toHexStringOfMinLength:n}=await import(`./es-D8KoIRzH.js`);return{PDFHexString:e,StandardFonts:t,toHexStringOfMinLength:n}},__vite__mapDeps([0,1,2])),a=e.embedStandardFont(r.Helvetica),o=new Map(t.map(({emoji:e},t)=>[e,t])),s=new Set;return Object.assign(a,{name:`Emoji`,encodeText(e){return n.of(k0(e).map(e=>{let t=ng.isDefined(o.get(e));return s.add(t),i(t,2)}).join(``))},glyphCountOfText(e){return k0(e).length},widthOfTextAtSize(e,t){return k0(e).length*t},async embed(){s.size&&await L0(a,Array.from(s,e=>({code:e,...ng.isDefined(t[e])})))}})}async function L0(e,t){let{PngEmbedder:n}=await c_(async()=>{let{PngEmbedder:e}=await import(`./es-D8KoIRzH.js`);return{PngEmbedder:e}},__vite__mapDeps([0,1,2])),{context:r}=e.doc,i=await xg(t,async({code:e,png:t})=>{let i=await n.for(t),a=A0/Math.max(i.width,i.height),o=i.width*a,s=i.height*a,c=(A0-o)/2,l=(A0-s)/2-j0;return{code:e,name:`e${e}`,imageRef:await i.embedIntoContext(r),drawingRef:r.register(r.flateStream(`${A0} 0 d0 q ${o} 0 0 ${s} ${c} ${l} cm /e${e} Do Q`))}}),a=Math.min(...t.map(({code:e})=>e)),o=Math.max(...t.map(({code:e})=>e));r.assign(e.ref,r.obj({Type:`Font`,Subtype:`Type3`,FontBBox:[0,-150,A0,850],FontMatrix:[1/A0,0,0,1/A0,0,0],FirstChar:a,LastChar:o,Widths:Cg(o-a+1,()=>A0),Encoding:{Type:`Encoding`,Differences:i.flatMap(({code:e,name:t})=>[e,t])},CharProcs:bg(i,({name:e,drawingRef:t})=>({key:e,value:t})),Resources:{XObject:bg(i,({name:e,imageRef:t})=>({key:e,value:t}))},ToUnicode:r.register(r.flateStream(await R0(t)))}))}async function R0(e){let{toHexStringOfMinLength:t,utf16Encode:n}=await c_(async()=>{let{toHexStringOfMinLength:e,utf16Encode:t}=await import(`./es-D8KoIRzH.js`);return{toHexStringOfMinLength:e,utf16Encode:t}},__vite__mapDeps([0,1,2]));return[`/CIDInit /ProcSet findresource begin`,`12 dict begin`,`begincmap`,`/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def`,`/CMapName /Adobe-Identity-UCS def`,`/CMapType 2 def`,`1 begincodespacerange`,`<00> <FF>`,`endcodespacerange`,...mg(e,{chunkSize:N0}).flatMap(e=>[`${e.length} beginbfchar`,...e.map(({code:e,emoji:r})=>{let i=Array.from(n(r,!1),e=>t(e,4)).join(``);return`<${t(e,2)}> <${i}>`}),`endbfchar`]),`endcmap`,`CMapName currentdict /CMap defineresource pop`,`end`,`end`].join(`
`)}var z0=2.835,B0={width:210*z0,height:297*z0},V0={top:10*z0,bottom:10*z0,left:12*z0,right:12*z0},H0={body:8,h1:15,h2:12,h3:10,small:6,code:7,source:6},U0;async function W0(){if(!U0){let{rgb:e}=await c_(async()=>{let{rgb:e}=await import(`./es-D8KoIRzH.js`);return{rgb:e}},__vite__mapDeps([0,1,2]));U0={black:e(0,0,0),gray:e(.4,.4,.4),lightGray:e(.85,.85,.85),faintGray:e(.5,.5,.5),codeBackground:e(.95,.95,.95),blue:e(0,0,.8),white:e(1,1,1),headerBackground:e(.97,.97,.98),tableBorder:e(.8,.8,.8)}}return U0}var G0=1.3,K0=class e{pdfDoc;fonts;contentWidth;contentX;pageHeaderHeight;getPageHeaderRenderer;currentPage;currentPageHeaderHeight;cursorY;constructor(e,t,{pageHeaderHeight:n,getPageHeaderRenderer:r}){this.pdfDoc=e,this.fonts=t,this.contentWidth=B0.width-V0.left-V0.right,this.contentX=V0.left,this.pageHeaderHeight=n,this.getPageHeaderRenderer=r,this.currentPageHeaderHeight=0,this.currentPage=this.addPage(),this.cursorY=this.getContentStartY()}static async create({pageHeader:t,loadEmojiPng:n}={}){let{PDFDocument:r,StandardFonts:i}=await c_(async()=>{let{PDFDocument:e,StandardFonts:t}=await import(`./es-D8KoIRzH.js`);return{PDFDocument:e,StandardFonts:t}},__vite__mapDeps([0,1,2])),a=await r.create();Q0.set(a,{symbol:a.embedStandardFont(i.Symbol),emoji:n&&F0(a,n)});let[o,s,c,l,u,d]=await Promise.all([a.embedFont(i.Helvetica),a.embedFont(i.HelveticaBold),a.embedFont(i.HelveticaOblique),a.embedFont(i.HelveticaBoldOblique),a.embedFont(i.Courier),a.embedFont(i.CourierBold)]),f={regular:o,bold:s,italic:c,boldItalic:l,mono:u,monoBold:d},p=new e(a,f,{pageHeaderHeight:t?.height??0,getPageHeaderRenderer:t?await t.create({pdfDocument:a,fonts:a1(f,(e,t)=>kv(t))}):void 0});return await p.startPage(),p}async loadEmojis(e){let t=Q0.get(this.pdfDoc)?.emoji;t&&(Dv(e).forEach(e=>$0(e,this.fonts.regular)),await t.loadQueued())}getCursorY(){return this.cursorY}getPage(){return this.currentPage}lineHeight(e){return e*G0}async ensureSpace(e){this.cursorY-e<V0.bottom&&await this.newPage()}async newPage(){this.currentPage=this.addPage(),await this.startPage()}advanceCursor(e){this.cursorY-=e}async drawTextLine(e,{font:t,size:n,color:r,x:i,y:a}){let o=await W0(),s=i??this.contentX;for(let i of $0(e,t)){if(s>=this.currentPage.getWidth())break;this.currentPage.drawText(i.text,{x:s,y:a??this.cursorY-n,size:n,font:i.font,color:r||o.black}),s+=i.font.widthOfTextAtSize(i.text,n)}}async drawWrappedText(e,{font:t,size:n,color:r,x:i,maxWidth:a}){let o=a??this.contentWidth,s=i??this.contentX,c=Y0({text:e,font:t,fontSize:n,maxWidth:o}),l=this.lineHeight(n),u=c.length*l;u<=this.getContentStartY()-V0.bottom&&await this.ensureSpace(u);let d=0;for(let e of c)await this.ensureSpace(l),await this.drawTextLine(e,{font:t,size:n,color:r,x:s}),this.advanceCursor(l),d+=l;return d}measureWrappedTextHeight(e,{font:t,size:n,maxWidth:r}){return Y0({text:e,font:t,fontSize:n,maxWidth:r??this.contentWidth}).length*this.lineHeight(n)}async drawLine({x1:e,y1:t,x2:n,y2:r,thickness:i,color:a}){let o=await W0();this.currentPage.drawLine({start:{x:e,y:t},end:{x:n,y:r},thickness:i??.5,color:a||o.tableBorder})}drawRect({x:e,y:t,width:n,height:r,fillColor:i,borderColor:a,borderWidth:o}){this.currentPage.drawRectangle({x:e,y:t,width:n,height:r,...i?{color:i}:{},...a?{borderColor:a,borderWidth:o??.5}:{}})}async save(){return await this.pdfDoc.save()}addPage(){return this.pdfDoc.addPage([B0.width,B0.height])}async startPage(){let e=this.pdfDoc.getPageCount(),t=this.getPageHeaderRenderer?.({pageNumber:e});if(this.currentPageHeaderHeight=t?this.pageHeaderHeight:0,this.cursorY=this.getContentStartY(),!t)return;let n={pageNumber:e,headerBounds:{x:this.contentX,y:this.getContentStartY(),width:this.contentWidth,height:this.currentPageHeaderHeight}},r=Q0.get(this.pdfDoc)?.emoji;if(r){let{PDFDocument:e}=await c_(async()=>{let{PDFDocument:e}=await import(`./es-D8KoIRzH.js`);return{PDFDocument:e}},__vite__mapDeps([0,1,2])),i=await e.create();Q0.set(i,ng.isDefined(Q0.get(this.pdfDoc))),t({...n,page:await Av(i.addPage([B0.width,B0.height]),this.fonts.regular)}),await r.loadQueued()}let i=this.currentPage.drawText.bind(this.currentPage);t({...n,page:await Av(this.currentPage,this.fonts.regular)}),this.currentPage.drawText=i}getContentStartY(){return B0.height-V0.top-this.currentPageHeaderHeight}};function q0({columns:e,availableWidth:t,cellPadding:n,fontSize:r}){let i=e.map(e=>e.reduce((e,t)=>({minWidth:t.text.split(/\s+/).reduce((e,i)=>Math.max(e,Z0(i,t.font,r)+n*2),e.minWidth),preferredWidth:Math.max(e.preferredWidth,Z0(t.text,t.font,r)+n*2)}),{minWidth:n*2,preferredWidth:n*2})),a=i.reduce((e,{preferredWidth:t})=>e+t,0);if(a<=t)return i.map(({preferredWidth:e})=>e/a*t);let o=i.reduce((e,{minWidth:t})=>e+t,0);return o>=t?i.map(({minWidth:e})=>e/o*t):i.map(({minWidth:e,preferredWidth:n})=>e+(n-e)/(a-o)*(t-o))}function J0({word:e,font:t,fontSize:n,maxWidth:r}){if(Z0(e,t,n)<=r)return[e];let i=[];return k0(e).forEach(e=>{let a=i.length-1,o=i[a];o!=null&&(!Z0(e,t,n)||Z0(o+e,t,n)<=r)?i[a]=o+e:i.push(e)}),i}function Y0({text:e,font:t,fontSize:n,maxWidth:r}){if(!e)return[``];let i=e.split(`
`),a=[];return i.forEach(e=>{if(!e.trim()){a.push(``);return}let i=e.split(/\s+/).filter(M.isTruthy).flatMap(e=>J0({word:e,font:t,fontSize:n,maxWidth:r})),o=``;i.forEach(e=>{let i=o?`${o} ${e}`:e;Z0(i,t,n)>r&&o?(a.push(o),o=e):o=i}),o&&a.push(o)}),a.length?a:[``]}async function X0({cells:e,columnWidths:t,builder:n,cellPadding:r,isHeader:i,boldFirstCell:a,styleConfig:o}){let s=o.size,c=n.lineHeight(s),l=e.map((e,c)=>{let l=t[c]??60,u=i||a&&c===0?n.fonts.bold:o.font,d=l-r*2;return Y0({text:e,font:u,fontSize:s,maxWidth:d})}),u=Math.max(1,...l.map(e=>e.length))*c+r*2;await n.ensureSpace(u);let d=n.getCursorY(),f=d-u,p=n.contentX;i&&n.drawRect({x:n.contentX,y:f,width:n.contentWidth,height:u,fillColor:(await W0()).headerBackground});for(let[e,u]of l.entries()){let l=t[e]??60,f=i||a&&e===0?n.fonts.bold:o.font;for(let[e,t]of u.entries())await n.drawTextLine(t,{font:f,size:s,color:o.color,x:p+r,y:d-r-s-e*c});p+=l}await n.drawLine({x1:n.contentX,y1:f,x2:n.contentX+n.contentWidth,y2:f,color:(await W0()).tableBorder}),n.advanceCursor(u)}function Z0(e,t,n){return $0(e,t).reduce((e,t)=>e+t.font.widthOfTextAtSize(t.text,n),0)}var Q0=new WeakMap;function $0(e,t){let n=k0(e).flatMap(e=>Ov(e,t)),r=n.flatMap((e,t)=>n[t-1]?.font===e.font?[]:[{index:t,font:e.font}]);return r.map((e,t)=>({text:n.slice(e.index,r[t+1]?.index??n.length).map(e=>e.text).join(``),font:e.font}))}function Dv(e){return M.isString(e)?[e]:M.isPrimitive(e)?[]:c1(e).flatMap(Dv)}function Ov(e,t){if(e.length===1&&Mv(t,e))return[{text:e,font:t}];let n=Q0.get(t.doc),r=Array.from(e.replace(/[\uFE0E\uFE0F]/g,``)).map(e=>({text:e,font:Mv(t,e)?t:n&&Mv(n.symbol,e)?n.symbol:void 0})),i=r.filter(e=>!!e.font),a=i.length===r.length;if(a&&!function(e){return/[\uFE0F\p{Emoji_Presentation}]/u.test(e)}(e))return i;let o=function(e){return O0.test(e)}(e)?n?.emoji?.getFont(e):void 0;return o?[{text:e,font:o}]:a?i:[{text:`?`,font:t}]}function kv(e){return Object.assign(Object.create(e),{widthOfTextAtSize(t,n){return Z0(t,e,n)}})}async function Av(e,t){let{breakTextIntoLines:n,cleanText:r,lineSplit:i,toRadians:a}=await c_(async()=>{let{breakTextIntoLines:e,cleanText:t,lineSplit:n,toRadians:r}=await import(`./es-D8KoIRzH.js`);return{breakTextIntoLines:e,cleanText:t,lineSplit:n,toRadians:r}},__vite__mapDeps([0,1,2])),o=e.drawText.bind(e);return e.drawText=(s,c={})=>{let l=c.font||e.font||t,u=c.size||e.fontSize,d=c.characterSpacing??0;function f(e){return e.reduce((e,t)=>e+t.font.widthOfTextAtSize(t.text,u)+d*t.font.glyphCountOfText(t.text),0)}let p=c.maxWidth==null?i(r(s)):n(s,c.wordBreaks||e.doc.defaultWordBreaks,c.maxWidth,e=>f($0(e,l))),m=c.rotate?a(c.rotate):0,h=c.xSkew?a(c.xSkew):0,g=c.ySkew?a(c.ySkew):0;p.forEach((t,n)=>{let r=-n*(c.lineHeight??e.lineHeight),i=0;$0(t,l).forEach(t=>{o(t.text,{...s1(c,[`maxWidth`]),font:t.font,x:(c.x??e.getX())+i*Math.cos(m)+r*(Math.tan(g)-Math.sin(m)),y:(c.y??e.getY())+i*(Math.sin(m)+Math.tan(h))+r*Math.cos(m)}),i+=f([t])})})},e}var jv=new WeakMap;function Mv(e,t){let n=jv.get(e),r=n||new Set(e.getCharacterSet());return n||jv.set(e,r),r.has(t.codePointAt(0)??NaN)}async function Nv(e,t){let n=Zg.lexer(e);await t.loadEmojis(n),await Pv(n,t)}async function Pv(e,t){for(let n of e)await Fv(n,t)}async function Fv(e,t){if(e.type===`heading`){let n=e,r=function(e){return e===1?H0.h1:e===2?H0.h2:e===3?H0.h3:H0.body}(n.depth),i=t.lineHeight(r);await t.ensureSpace(i+6),t.advanceCursor(3),await Rv({segments:await Iv(n.tokens,t,{bold:!0}),builder:t,fontSize:r,maxWidth:t.contentWidth}),t.advanceCursor(3)}else if(e.type===`paragraph`){let n=await Iv(e.tokens,t,{}),r=n.filter(e=>e.isImage);if(r.length>0){for(let e of r)e.imageUrl&&await Vv({url:e.imageUrl,altText:e.text,builder:t});let e=n.filter(e=>!e.isImage);e.length>0&&await Rv({segments:e,builder:t,fontSize:H0.body,maxWidth:t.contentWidth})}else await Rv({segments:n,builder:t,fontSize:H0.body,maxWidth:t.contentWidth});t.advanceCursor(3)}else if(e.type===`code`){let n=e,r=t.measureWrappedTextHeight(n.text,{font:t.fonts.mono,size:H0.code,maxWidth:t.contentWidth-16})+16;await t.ensureSpace(Math.min(r,t.lineHeight(H0.code)*3)),t.drawRect({x:t.contentX,y:t.getCursorY()-r,width:t.contentWidth,height:r,fillColor:(await W0()).codeBackground});let i=t.getCursorY();t.advanceCursor(8),await t.drawWrappedText(n.text,{font:t.fonts.mono,size:H0.code,x:t.contentX+8,maxWidth:t.contentWidth-16});let a=i-t.getCursorY();a<r&&t.advanceCursor(r-a),t.advanceCursor(3)}else if(e.type===`blockquote`){let n=e,r=t.contentX,i=t.contentWidth;t.contentX=r+20,t.contentWidth=i-20;let a=t.getCursorY();await Pv(n.tokens,t);let o=t.getCursorY(),s=a-o;t.drawRect({x:r+4,y:o,width:3,height:s,fillColor:(await W0()).lightGray}),t.contentX=r,t.contentWidth=i,t.advanceCursor(3)}else if(e.type===`list`){let n=e;for(let[e,r]of n.items.entries()){let i=n.ordered?`${(n.start||1)+e}.`:`•`,a=t.lineHeight(H0.body);await t.ensureSpace(a),await t.drawTextLine(i,{font:t.fonts.regular,size:H0.body}),await Rv({segments:await Lv(r.tokens,t),builder:t,fontSize:H0.body,maxWidth:t.contentWidth-15,startX:t.contentX+15})}t.advanceCursor(3)}else if(e.type===`hr`)await t.ensureSpace(6),t.advanceCursor(3),await t.drawLine({x1:t.contentX,y1:t.getCursorY(),x2:t.contentX+t.contentWidth,y2:t.getCursorY(),color:(await W0()).lightGray,thickness:1}),t.advanceCursor(3);else if(e.type===`table`)await Bv(e,t),t.advanceCursor(3);else if(e.type===`html`){let n=e.text.replace(/<[^<>]*>/g,``).trim();n&&await t.drawWrappedText(n,{font:t.fonts.regular,size:H0.small,color:(await W0()).gray})}else e.type===`space`?t.advanceCursor(2):`text`in e&&typeof e.text==`string`&&e.text.trim()&&await t.drawWrappedText(e.text,{font:t.fonts.regular,size:H0.body})}async function Iv(e,t,n){let r=[],i=await W0();for(let a of e)if(a.type===`text`){let e=a;r.push({text:e.text,font:zv(t,n),color:n.color||i.black}),e.tokens&&r.push(...await Iv(e.tokens,t,n))}else if(a.type===`strong`)r.push(...await Iv(a.tokens,t,{...n,bold:!0}));else if(a.type===`em`)r.push(...await Iv(a.tokens,t,{...n,italic:!0}));else if(a.type===`codespan`)r.push({text:a.text,font:t.fonts.mono,color:n.color||i.black});else if(a.type===`link`)r.push(...await Iv(a.tokens,t,{...n,color:i.blue}));else if(a.type===`image`){let e=a;r.push({text:e.text||e.title||`[image]`,font:t.fonts.regular,color:i.black,isImage:!0,imageUrl:e.href})}else a.type===`br`?r.push({text:`
`,font:zv(t,n),color:n.color||i.black}):a.type===`del`?r.push(...await Iv(a.tokens,t,{...n,color:i.gray})):`text`in a&&typeof a.text==`string`&&r.push({text:a.text,font:zv(t,n),color:n.color||i.black});return r}async function Lv(e,t){let n=[];for(let r of e)if(r.type===`text`||r.type===`paragraph`){let e=r;e.tokens?n.push(...await Iv(e.tokens,t,{})):n.push({text:e.text,font:t.fonts.regular,color:(await W0()).black})}else`text`in r&&typeof r.text==`string`&&n.push({text:r.text,font:t.fonts.regular,color:(await W0()).black});return n}async function Rv({segments:e,builder:t,fontSize:n,maxWidth:r,startX:i}){let a=i??t.contentX,o=t.lineHeight(n),s=a,c=[];e.forEach(e=>{e.isImage||e.text.split(/(\s+)/).forEach(t=>{t&&J0({word:t,font:e.font,fontSize:n,maxWidth:r}).forEach(t=>{c.push({text:t,font:e.font,color:e.color})})})});let l=[],u=0;async function d(){if(l.length!==0){await t.ensureSpace(o);for(let e of l)await t.drawTextLine(e.text,{font:e.font,size:n,color:e.color,x:e.x});t.advanceCursor(o),l=[],u=0,s=a}}for(let e of c){if(e.text===`
`){await d();continue}let t=Z0(e.text,e.font,n);u+t>r&&l.length>0&&e.text.trim()&&await d(),l.push({...e,x:s+u}),u+=t}await d()}function zv(e,t){return t.code?e.fonts.mono:t.bold&&t.italic?e.fonts.boldItalic:t.bold?e.fonts.bold:t.italic?e.fonts.italic:e.fonts.regular}async function Bv(e,t){let n=q0({columns:e.header.map((n,r)=>[{text:n.text,font:t.fonts.bold},...e.rows.map(e=>({text:e[r]?.text||``,font:t.fonts.regular}))]),availableWidth:t.contentWidth,cellPadding:2,fontSize:H0.body}),r={font:t.fonts.regular,size:H0.body,color:(await W0()).black};await X0({cells:e.header.map(e=>e.text),columnWidths:n,builder:t,cellPadding:2,isHeader:!0,styleConfig:r});for(let i of e.rows)await X0({cells:i.map(e=>e.text),columnWidths:n,builder:t,cellPadding:2,isHeader:!1,styleConfig:r})}async function Vv({url:e,altText:t,builder:n}){let r=await Hv(e,n);if(!r){await n.drawWrappedText(`[${t}]`,{font:n.fonts.italic,size:H0.body,color:(await W0()).gray});return}let i=n.contentWidth,a=Math.min(i/r.width,300/r.height,1),o=r.width*a,s=r.height*a;await n.ensureSpace(s+6),n.getPage().drawImage(r,{x:n.contentX,y:n.getCursorY()-s,width:o,height:s}),n.advanceCursor(s+3)}async function Hv(e,t){try{let n=await fetch(e);if(!n.ok)return;let r=n.headers.get(`content-type`)||``,i=new Uint8Array(await n.arrayBuffer());if(r.includes(`png`))return await t.pdfDoc.embedPng(i);if(r.includes(`jpeg`)||r.includes(`jpg`))return await t.pdfDoc.embedJpg(i);try{return await t.pdfDoc.embedPng(i)}catch{return await t.pdfDoc.embedJpg(i)}}catch{}}var Uv={...kn,[J.Neutral]:$t.grey};async function Wv(e,t,n){await(0,Zv[e.type])(e,t,n)}function Gv(e,t){return e?e.type===Z.text?e.text==null?``:String(e.text):e.type===Z.inlineCode?e.code:e.type===Z.tag||e.type===Z.title?e.text==null?``:String(e.text):e.type===Z.markdown?e.markdown:e.type===Z.list?e.items.map(e=>wg(e.content).map(e=>Gv(e,t)).join(` `)).join(`, `):``:``}async function Kv(e,t){if(!e||!iQ.isValidColorString(e))return t;let n=new iQ(e).rgb,{rgb:r}=await c_(async()=>{let{rgb:e}=await import(`./es-D8KoIRzH.js`);return{rgb:e}},__vite__mapDeps([0,1,2]));return r(n.r/255,n.g/255,n.b/255)}function qv(e){if(M.isString(e))return e;if(e!=null&&!M.isNumber(e)&&`default`in e)return e.default}async function Jv(e){let t=await W0(),n={backgroundColor:t.lightGray,foregroundColor:t.black};if(!e)return n;if(`custom`in e){let[t,r]=await Promise.all([Kv(e.custom.backgroundColor,n.backgroundColor),Kv(e.custom.foregroundColor,n.foregroundColor)]);return{backgroundColor:t,foregroundColor:r}}let r=Uv[e.variant];if(!r)return n;let i=On[r][`on-self`][W.BodyText],[a,o]=await Promise.all([Kv(qv(i.init.background),n.backgroundColor),Kv(qv(i.init.foreground),n.foregroundColor)]);return{backgroundColor:a,foregroundColor:o}}async function Yv(e,t,n){if(!L_(e))return;let r=e.pageNumbers?.filter(M.isDefined),i=r?.length?`p. ${r.join(`, `)}`:``,a=[e.fileName,i].filter(M.isTruthy).join(`, `);if(!a)return;let o=`${n.sourceString}: ${a}`;await t.drawWrappedText(o,{font:t.fonts.regular,size:H0.source,color:(await W0()).gray})}async function Xv(e,t,n){if(e&&!n.hideSources)for(let r of e)r&&L_(r)&&await Yv(r,t,n)}var Zv={async title(e,t,n){if(e.text==null)return;let r=String(e.text);if(!r)return;let i=await Dy(e.icon,t,n);await t.drawWrappedText(r,{font:t.fonts.bold,size:H0.h1,x:i?t.contentX+i+4:void 0,maxWidth:i?t.contentWidth-i-4:void 0})},async copyCard(e,t){let n=e.text==null?``:String(e.text),r=e.header==null?``:String(e.header);(n||r)&&(r&&(await t.drawWrappedText(r,{font:t.fonts.bold,size:H0.body}),t.advanceCursor(4)),n&&await t.drawWrappedText(n,{font:t.fonts.regular,size:H0.body}))},async text(e,t,n){if(e.text==null)return;let r=String(e.text);if(!r)return;let i=await Dy(e.icon,t,n),a=await Qv(e.style,t);await t.drawWrappedText(r,{font:a.font,size:a.size,color:a.color,x:i?t.contentX+i+4:void 0,maxWidth:i?t.contentWidth-i-4:void 0})},async tag(e,t){if(e.text==null)return;let n=String(e.text);if(!n)return;let r=e.useBigTag?H0.body:H0.small,i=t.lineHeight(r),a=Y0({text:n,font:t.fonts.regular,fontSize:r,maxWidth:t.contentWidth-8}),o=a.reduce((e,n)=>Math.max(e,Z0(n,t.fonts.regular,r)),0)+8,s=a.length*i+4,c=await Jv(e.color);await t.ensureSpace(s),t.drawRect({x:t.contentX,y:t.getCursorY()-s,width:o,height:s,fillColor:c.backgroundColor});for(let[e,n]of a.entries())await t.drawTextLine(n,{font:t.fonts.regular,size:r,color:c.foregroundColor,x:t.contentX+4,y:t.getCursorY()-s+2+(a.length-1-e)*i});t.advanceCursor(s+2)},async codeBlock(e,t){if(!e.code)return;let n=t.measureWrappedTextHeight(e.code,{font:t.fonts.mono,size:H0.code,maxWidth:t.contentWidth-16})+16;await t.ensureSpace(Math.min(n,t.lineHeight(H0.code)*3)),t.drawRect({x:t.contentX,y:t.getCursorY()-n,width:t.contentWidth,height:n,fillColor:(await W0()).codeBackground});let r=t.getCursorY();t.advanceCursor(8),await t.drawWrappedText(e.code,{font:t.fonts.mono,size:H0.code,x:t.contentX+8,maxWidth:t.contentWidth-16});let i=r-t.getCursorY();i<n&&t.advanceCursor(n-i)},async inlineCode(e,t){e.code&&await t.drawWrappedText(e.code,{font:t.fonts.mono,size:H0.code})},async list(e,t,n){for(let r of e.items){let e=wg(r.content).filter(M.isTruthy).map(e=>Gv(e,n)).filter(M.isTruthy).join(` `);if(!e)continue;let i=t.lineHeight(H0.body);await t.ensureSpace(i),await Dy(r.icon,t,n)||await t.drawTextLine(`•`,{font:t.fonts.regular,size:H0.body}),await t.drawWrappedText(e,{font:t.fonts.regular,size:H0.body,x:t.contentX+15,maxWidth:t.contentWidth-15}),await Xv(r.sources,t,n)}},async table(e,t,n){let r=e.headers.filter(e=>!e.hidden);if(r.length===0||e.entries.length===0)return;let i=await Qv(e.style,t);e.direction===Q_.Horizontal?await Oy({section:e,visibleHeaders:r,builder:t,options:n,styleConfig:i}):await ky({section:e,visibleHeaders:r,builder:t,options:n,styleConfig:i})},async markdown(e,t){e.markdown&&await Nv(e.markdown,t)},async source(e,t,n){n.hideSources||await Yv(e,t,n)},async icon(e,t,n){await Dy(e,t,n)&&t.advanceCursor(t.lineHeight(H0.body))},async collapsible(e,t,n){e.header&&(await t.drawWrappedText(String(e.header),{font:t.fonts.bold,size:H0.body}),t.advanceCursor(4));let r=wg(e.content).filter(M.isTruthy);for(let e of r)await Wv(e,t,n),t.advanceCursor(3)},processing(){},empty(){}};async function Qv(e,t){return e===G_.Bold?{font:t.fonts.bold,size:H0.body,color:(await W0()).black}:e===G_.Faint?{font:t.fonts.regular,size:H0.body,color:(await W0()).faintGray}:e===G_.Small?{font:t.fonts.regular,size:H0.small,color:(await W0()).black}:{font:t.fonts.regular,size:H0.body,color:(await W0()).black}}var $v=10;async function Dy(e,t,n){if(!e||!e.iconKey)return 0;let r=B_(e,n);if(!r)return 0;let i=rZ(r.svgTemplate),a={"--vira-icon-stroke-color":e.strokeColor||`currentColor`,"--vira-icon-fill-color":e.fillColor||`none`},o=i.replace(/var\(--([^,)]+),([^)]+)\)/g,(e,t,n)=>a[`--${t.trim()}`]||n.trim()),s=t.lineHeight(H0.body);await t.ensureSpace(s);try{return t.getPage().drawSvg(o,{x:t.contentX,y:t.getCursorY(),width:$v,height:$v}),$v}catch{return 0}}async function Oy({section:e,visibleHeaders:t,builder:n,options:r,styleConfig:i}){let a=t.map(e=>e.text?Gv(e.text,r):e.key),o=e.entries.map(e=>({entry:e,cells:t.map(t=>wg(e.data[t.key]).filter(M.isTruthy).map(e=>Gv(e,r)).filter(M.isTruthy).join(` `))})),s=q0({columns:a.map((e,t)=>[{text:e,font:n.fonts.bold},...o.map(({cells:e})=>({text:e[t]||``,font:i.font}))]),availableWidth:n.contentWidth,cellPadding:3,fontSize:i.size});await X0({cells:a,columnWidths:s,builder:n,cellPadding:3,isHeader:!0,styleConfig:i});for(let{entry:e,cells:t}of o)await X0({cells:t,columnWidths:s,builder:n,cellPadding:3,isHeader:!1,styleConfig:i}),await Xv(e.sources,n,r);if(e.footerRows)for(let t of e.footerRows){let e=wg(t.cells).filter(M.isTruthy).map(e=>Gv(e,r)).filter(M.isTruthy).join(` `);if(e){let t=n.lineHeight(i.size);await n.ensureSpace(t),await n.drawWrappedText(e,{font:n.fonts.bold,size:i.size,color:i.color})}}}async function ky({section:e,visibleHeaders:t,builder:n,options:r,styleConfig:i}){let a=n.contentWidth/(e.entries.length+1),o=Cg(e.entries.length+1,()=>a);for(let a of t)await X0({cells:[a.text?Gv(a.text,r):a.key,...e.entries.map(e=>wg(e.data[a.key]).filter(M.isTruthy).map(e=>Gv(e,r)).filter(M.isTruthy).join(` `))],columnWidths:o,builder:n,cellPadding:3,isHeader:!1,boldFirstCell:!0,styleConfig:i})}async function Ay(e,t,n={}){let r=__(M_,n),i=await K0.create({pageHeader:n.pageHeader,loadEmojiPng:n.loadEmojiPng});return await i.loadEmojis([r.sourceString,e]),t&&i.pdfDoc.setTitle(t),await jy(e,i,r),await i.save()}async function jy(e,t,n){if(e){if(M.isArray(e))for(let[r,i]of e.entries())i&&(r>0&&t.advanceCursor(10),await jy(i,t,n));else if(`type`in e)await Ny({section:e,builder:t,options:n,isFirstCardSection:!1});else if(`sections`in e)await My(e,t,n);else throw og.tsType(e).equals(),Error(`Unexpected structured render type: ${y(e)}`)}}async function My(e,t,n){if(e.cardTitle){let n=t.lineHeight(H0.h2);await t.ensureSpace(n+6),await t.drawWrappedText(e.cardTitle,{font:t.fonts.bold,size:H0.h2}),t.advanceCursor(3),await t.drawLine({x1:t.contentX,y1:t.getCursorY(),x2:t.contentX+t.contentWidth,y2:t.getCursorY(),color:(await W0()).lightGray,thickness:1}),t.advanceCursor(3)}for(let[r,i]of e.sections.entries())i&&(r>0&&t.advanceCursor(6),await Ny({section:i,builder:t,options:n,isFirstCardSection:r===0}))}async function Ny({section:e,builder:t,options:n,isFirstCardSection:r}){if(`sectionTitle`in e&&e.sectionTitle&&!r){let n=t.lineHeight(H0.h3);await t.ensureSpace(n+3),t.advanceCursor(3),await t.drawWrappedText(e.sectionTitle,{font:t.fonts.bold,size:H0.h3}),t.advanceCursor(4)}if(await Wv(e,t,n),!n.hideSources&&`sources`in e&&e.sources){let r=e.sources.filter(e=>!!e&&L_(e));for(let e of r){let r=e.pageNumbers?.filter(M.isDefined),i=r?.length?`p. ${r.join(`, `)}`:``,a=[e.fileName,i].filter(M.isTruthy).join(`, `);a&&await t.drawWrappedText(`${n.sourceString}: ${a}`,{font:t.fonts.regular,size:H0.source,color:(await W0()).gray})}}}async function Py(e,t,n){if(!xe(be.Web))throw Error(`${Py.name} cannot run outside of a browser.`);let r=t.toLowerCase().endsWith(`.pdf`)?t:`${t}.pdf`,i=await Ay(e,t,n),a=new Blob([new Uint8Array(i)],{type:`application/pdf`}),o=URL.createObjectURL(a),s=globalThis.document.createElement(`a`);s.href=o,s.download=r,s.style.display=`none`,globalThis.document.body.append(s),s.click(),s.remove(),URL.revokeObjectURL(o)}var $=Q1({LucideCircleExclamationPointIcon:Bi,LucideCircleCheckIcon:zi,LucideStarIcon:Ui}),Fy=[{sections:[{type:Z.title,text:`Here is my title`}]},{cardTitle:`Frontend Performance`,cardTitleIcon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`},sections:[{type:Z.text,sectionTitle:`Overview`,text:`Frontend performance metrics collected from the last 30 days of production monitoring.`,sources:[{type:`source`,fileName:`performance-report-2026-02.pdf`,pageNumbers:[1,2],quote:`Metrics aggregated from real user monitoring (RUM) data across all production traffic.`}]},{type:Z.table,sectionTitle:`Core Web Vitals`,direction:Q_.Horizontal,sources:[{type:`source`,fileName:`lighthouse-audit.json`,pageNumbers:[3],quote:`Core Web Vitals thresholds based on Chrome UX Report field data.`},{type:`source`,fileName:`web-vitals-spec.md`,quote:`Targets align with Google recommended thresholds for good user experience.`}],headers:[{key:`metric`},{key:`p50`},{key:`p95`},{key:`target`},{key:`status`}],entries:[{data:{metric:{type:Z.text,text:`Largest Contentful Paint`,style:G_.Bold},p50:{type:Z.inlineCode,code:`1.2s`},p95:{type:Z.inlineCode,code:`2.8s`},target:{type:Z.text,text:`< 2.5s`},status:{type:Z.tag,text:`Pass`,color:{variant:J.Positive}}}},{data:{metric:{type:Z.text,text:`First Input Delay`,style:G_.Bold},p50:{type:Z.inlineCode,code:`12ms`},p95:{type:Z.inlineCode,code:`85ms`},target:{type:Z.text,text:`< 100ms`},status:{type:Z.tag,text:`Pass`,color:{variant:J.Positive}}}},{data:{metric:{type:Z.text,text:`Cumulative Layout Shift`,style:G_.Bold},p50:{type:Z.inlineCode,code:`0.18`},p95:{type:Z.inlineCode,code:`0.32`},target:{type:Z.text,text:`< 0.1`},status:{type:Z.tag,text:`Fail`,color:{variant:J.Danger}}},sources:[{type:`source`,fileName:`cls-regression-analysis.pdf`,pageNumbers:[7],quote:`CLS spike correlated with hero image carousel added in v3.12.0. CLS spike correlated with hero image carousel added in v3.12.0. CLS spike correlated with hero image carousel added in v3.12.0.`}]},{data:{metric:{type:Z.text,text:`Time to First Byte`,style:G_.Bold},p50:{type:Z.inlineCode,code:`210ms`},p95:{type:Z.inlineCode,code:`480ms`},target:{type:Z.text,text:`< 600ms`},status:{type:Z.tag,text:`Pass`,color:{variant:J.Positive}}}}]},{type:Z.list,sectionTitle:`Recommendations`,items:[{content:{type:Z.text,text:`Fix layout shifts caused by dynamically loaded images. Fix layout shifts caused by dynamically loaded images. Fix layout shifts caused by dynamically loaded images. Fix layout shifts caused by dynamically loaded images. Fix layout shifts caused by dynamically loaded images. Fix layout shifts caused by dynamically loaded images. Fix layout shifts caused by dynamically loaded images. Fix layout shifts caused by dynamically loaded images. Fix layout shifts caused by dynamically loaded images. Fix layout shifts caused by dynamically loaded images. Fix layout shifts caused by dynamically loaded images. Fix layout shifts caused by dynamically loaded images.`},icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`red`},sources:[{type:`source`,fileName:`frontend-performance-review-2026-q1.pdf`,pageNumbers:[4],quote:`Layout shifts primarily caused by images without explicit dimensions.`},{type:`source`,fileName:`web-vitals-optimization-guide.md`,quote:`Lazy loading below-the-fold content reduces initial page weight and improves LCP.`}]},{icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`red`},content:{type:Z.text,text:`Add explicit width and height attributes to all image elements.`,sources:[{type:`source`,fileName:`cls-regression-analysis.pdf`,pageNumbers:[8],quote:`Missing width/height attributes on images are the primary contributor to layout shift.`}]}},{content:{type:Z.text,text:`Consider lazy loading below-the-fold content.`},sources:[{type:`source`,fileName:`frontend-performance-review-2026-q1.pdf`,pageNumbers:[4],quote:`Layout shifts primarily caused by images without explicit dimensions.`},{type:`source`,fileName:`web-vitals-optimization-guide.md`,quote:`Lazy loading below-the-fold content reduces initial page weight and improves LCP.`}]},{content:[{type:Z.text,text:`Optimize font loading strategy:`},{type:Z.tag,text:`High Priority`,color:{variant:J.Danger}},{type:Z.text,text:`Switch to font-display: swap and preload critical font files to eliminate render-blocking behavior.`}],icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`orange`},sources:[{type:`source`,fileName:`web-vitals-optimization-guide.md`,quote:`Render-blocking fonts add 200-500ms to FCP on slow connections.`}]}]},{type:Z.list,sectionTitle:`Action Items`,items:[{content:{type:Z.text,text:`Audit all hero images for missing dimensions. Audit all hero images for missing dimensions. Audit all hero images for missing dimensions. Audit all hero images for missing dimensions. Audit all hero images for missing dimensions. Audit all hero images for missing dimensions. Audit all hero images for missing dimensions. Audit all hero images for missing dimensions. Audit all hero images for missing dimensions. Audit all hero images for missing dimensions. Audit all hero images for missing dimensions. Audit all hero images for missing dimensions.`},icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`orange`}},{content:{type:Z.text,text:`Enable native lazy loading on below-the-fold images.`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}},{content:{type:Z.text,text:`Defer non-critical third-party scripts.`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}}]},function({direction:e,headers:t,entries:n,footerRows:r}){return{type:`table`,direction:e,headers:t,entries:n,footerRows:r}}({direction:Q_.Vertical,headers:[{key:`auditNumber`,text:{type:Z.text,text:`Audit Number`}},{key:`auditDate`,text:{type:Z.text,text:`Audit Date`}},{key:`screenSize`,text:{type:Z.text,text:`Screen Size`}},{key:`pageWeight`,text:{type:Z.text,text:`Page Weight`}},{key:`requestCount`,text:{type:Z.text,text:`Request Count`}},{key:`cacheHitRate`,text:{type:Z.text,text:`Cache Hit Rate`}},{key:`visualPolish`,text:{type:Z.text,text:`Visual Polish`}},{key:`browser`,text:{type:Z.text,text:`Browser`}},{key:`frameRate`,text:{type:Z.text,text:`Frame Rate`}},{key:`theme`,text:{type:Z.text,text:`Theme`}},{key:`scriptTime`,text:{type:Z.text,text:`Script Time`}},{key:`fontFiles`,text:{type:Z.text,text:`Font Files`}},{key:`domDepth`,text:{type:Z.text,text:`DOM Depth`}},{key:`region`,text:{type:Z.text,text:`Test Region`}}],entries:[{data:{auditNumber:{type:Z.text,text:`14`,sources:[{type:Z.source,fileName:`audit-settings.pdf`,pageNumbers:[1],quote:`Audit: 14`}]},auditDate:{type:Z.text,text:`02/10/2026`,sources:[{type:Z.source,fileName:`audit-settings.pdf`,pageNumbers:[1],quote:`Date: 02/10/2026`}]},screenSize:{type:Z.text,text:`390 / 844`,sources:[{type:Z.source,fileName:`load-trace.pdf`,pageNumbers:[2],quote:`Viewport: 390x844`}]},pageWeight:{type:Z.text,text:`1.8 MB`,sources:[{type:Z.source,fileName:`load-trace.pdf`,pageNumbers:[2],quote:`Total transfer: 1.8 MB`}]},requestCount:{type:Z.text,text:`64 requests`,sources:[{type:Z.source,fileName:`load-trace.pdf`,pageNumbers:[2],quote:`Requests: 64`}]},cacheHitRate:{type:Z.text,text:`91%, on repeat visit`,sources:[{type:Z.source,fileName:`load-trace.pdf`,pageNumbers:[2],quote:`Cache hits: 91% (repeat)`}]},visualPolish:{type:Z.text,text:`4/10`,sources:[{type:Z.source,fileName:`reviewer-notes.pdf`,pageNumbers:[3],quote:`Visual polish: 4/10`}]},browser:{type:Z.text,text:`Firefox`},frameRate:{type:Z.text,text:`58 frames/sec`,sources:[{type:Z.source,fileName:`load-trace.pdf`,pageNumbers:[2],quote:`Scroll: 58 frames/sec`}]},theme:{type:Z.text,text:`Dark`},scriptTime:{type:Z.text,text:`310 ms`,sources:[{type:Z.source,fileName:`load-trace.pdf`,pageNumbers:[2],quote:`Scripting: 310 ms`}]},fontFiles:{type:Z.text,text:`85 KB`,sources:[{type:Z.source,fileName:`load-trace.pdf`,pageNumbers:[2],quote:`Fonts: 85 KB`}]},domDepth:{type:Z.text,text:`17 levels`},region:{type:Z.text,text:`us-west`,sources:[{type:Z.source,fileName:`audit-settings.pdf`,pageNumbers:[1],quote:`Region: us-west`}]}}}]})]},{cardTitle:`Backend API Health`,sections:[{type:Z.markdown,sectionTitle:`Status Summary`,sources:[{type:`source`,fileName:`uptime-monitor-export.csv`,quote:`Uptime percentages calculated from 5-minute health check intervals.`}],markdown:`All **12 services** are operational. Average uptime over the past 30 days: **99.97%**.

| Service | Uptime |
|---------|--------|
| Auth | 99.99% |
| Users | 99.98% |
| Notifications | 99.91% |
| Billing | 100% |`},{type:Z.table,sectionTitle:`Endpoint Latency (ms)`,direction:Q_.Vertical,headers:[{key:`endpoint`},{key:`getUsers`},{key:`createUser`},{key:`getReport`},{key:`sendNotification`}],entries:[{data:{endpoint:{type:Z.text,text:`p50`},getUsers:{type:Z.inlineCode,code:`45`},createUser:{type:Z.inlineCode,code:`120`},getReport:{type:Z.inlineCode,code:`890`},sendNotification:{type:Z.inlineCode,code:`65`}}},{data:{endpoint:{type:Z.text,text:`p99`},getUsers:{type:Z.inlineCode,code:`180`},createUser:{type:Z.inlineCode,code:`450`},getReport:{type:Z.inlineCode,code:`3200`},sendNotification:{type:Z.inlineCode,code:`210`}}}]},{type:Z.codeBlock,sectionTitle:`Slow Query Sample`,syntax:`sql`,code:`SELECT r.id, r.title, r.created_at,
       u.name AS author_name,
       COUNT(c.id) AS comment_count
FROM reports r
JOIN users u ON u.id = r.author_id
LEFT JOIN comments c ON c.report_id = r.id
WHERE r.created_at > NOW() - INTERVAL '30 days'
GROUP BY r.id, r.title, r.created_at, u.name
ORDER BY r.created_at DESC
LIMIT 100;`},{type:Z.copyCard,sectionTitle:`On-Call Summary`,header:`Summary`,text:`All twelve services are healthy with average uptime of 99.97% over the past thirty days. The getReport endpoint exhibits high p99 latency driven by the slow query shown above; reducing the time window or adding an index on the created_at column should bring p99 back under one second.`}]},{cardTitle:`Deployment Pipeline`,sections:[{type:Z.text,sectionTitle:`Current State`,text:`The CI/CD pipeline is fully automated with staging and production environments.`,icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}},{type:Z.table,sectionTitle:`Recent Deployments`,direction:Q_.Horizontal,sources:[{type:`source`,fileName:`ci-pipeline-logs.txt`,pageNumbers:[12,15,18,22],quote:`Deployment records extracted from CI/CD pipeline execution logs.`}],headers:[{key:`version`},{key:`environment`},{key:`date`},{key:`duration`},{key:`status`}],entries:[{data:{version:{type:Z.inlineCode,code:`v3.14.2`},environment:{type:Z.tag,text:`Production`,color:{variant:J.Positive}},date:{type:Z.text,text:`2026-02-28`},duration:{type:Z.text,text:`4m 22s`},status:{type:Z.tag,text:`Success`,color:{variant:J.Positive}}}},{data:{version:{type:Z.inlineCode,code:`v3.14.1`},environment:{type:Z.tag,text:`Production`,color:{variant:J.Positive}},date:{type:Z.text,text:`2026-02-25`},duration:{type:Z.text,text:`3m 58s`},status:{type:Z.tag,text:`Success`,color:{variant:J.Positive}}}},{data:{version:{type:Z.inlineCode,code:`v3.14.0`},environment:{type:Z.tag,text:`Staging`,color:{variant:J.Warning}},date:{type:Z.text,text:`2026-02-24`},duration:{type:Z.text,text:`5m 01s`},status:{type:Z.tag,text:`Rolled Back`,color:{variant:J.Danger}}}},{data:{version:{type:Z.inlineCode,code:`v3.13.9`},environment:{type:Z.tag,text:`Production`,color:{variant:J.Positive}},date:{type:Z.text,text:`2026-02-20`},duration:{type:Z.text,text:`4m 10s`},status:{type:Z.tag,text:`Success`,color:{variant:J.Positive}}}}]},{type:Z.list,sectionTitle:`Pipeline Steps`,items:[{content:{type:Z.text,text:`Lint and type check.`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}},{content:{type:Z.text,text:`Unit and integration tests.`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}},{content:{type:Z.text,text:`Build production bundle.`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}},{content:{type:Z.text,text:`Deploy to staging.`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}},{content:{type:Z.text,text:`E2E smoke tests.`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}},{content:{type:Z.text,text:`Promote to production.`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}}]},{type:Z.codeBlock,sectionTitle:`Pipeline Config Snippet`,syntax:`yaml`,code:`stages:
  - name: lint
    command: npm run lint
  - name: test
    command: npm test
    parallel: true
  - name: build
    command: npm run build
  - name: deploy-staging
    command: deploy --env staging
  - name: e2e
    command: npm run test:e2e
  - name: deploy-production
    command: deploy --env production
    requires: [e2e]`},{type:Z.collapsible,sectionTitle:`Collapsible Details`,header:`Rollback Procedure`,content:[{type:Z.text,text:`If a deployment fails health checks, the pipeline automatically triggers a rollback to the previous stable version.`},{type:Z.codeBlock,syntax:`bash`,code:`#!/bin/bash
deploy rollback --env production --to-version $LAST_STABLE
notify --channel ops --message "Rollback initiated"`}]},{type:Z.collapsible,header:`Environment Variables`,content:[{type:Z.table,direction:Q_.Horizontal,headers:[{key:`variable`},{key:`staging`},{key:`production`}],entries:[{data:{variable:{type:Z.inlineCode,code:`NODE_ENV`},staging:{type:Z.tag,text:`staging`,color:{variant:J.Warning}},production:{type:Z.tag,text:`production`,color:{variant:J.Positive}}}},{data:{variable:{type:Z.inlineCode,code:`LOG_LEVEL`},staging:{type:Z.text,text:`debug`},production:{type:Z.text,text:`warn`}}}]}]},{type:Z.collapsible,header:`Post-Deploy Checklist`,content:[{type:Z.list,items:[{content:{type:Z.text,text:`Verify health check endpoints return 200.`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}},{content:{type:Z.text,text:`Confirm error rate stays below 0.1% threshold.`},icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`orange`}},{content:{type:Z.text,text:`Monitor p99 latency for 15 minutes.`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}}]}]}]}],Iy=g0({title:`Multi Card`,parent:Dc,descriptionParagraphs:[`Multiple cards rendered together to demonstrate complex multi-card layouts.`],defineExamples({defineExample:e}){e({title:`three cards`,styles:V`
                :host {
                    max-width: 900px;
                }
            `,render(){return U`
                    <${Q.assign({data:Fy,options:{icons:$,useCardStyles:!0}})}></${Q}>
                `}}),e({title:`three cards phone size`,styles:V`
                :host {
                    max-width: 400px;
                }
            `,render(){return U`
                    <${Q.assign({data:Fy,options:{icons:$,useCardStyles:!0,isPhoneSize:!0,useDrawerForSources:!0}})}></${Q}>
                `}})}}),Ly=g0({title:`Block Expansion`,parent:Dc,descriptionParagraphs:[`Cards rendered with blockCardExpansion enabled, which forces all sections expanded and disables toggling.`],defineExamples({defineExample:e}){e({title:`all sections locked open`,styles:V`
                :host {
                    max-width: 900px;
                }
            `,render(){return U`
                    <${Q.assign({data:Fy,options:{icons:$,useCardStyles:!0,blockCardExpansion:!0}})}></${Q}>
                `}})}}),Ry=g0({title:`Dense Data`,parent:Dc,descriptionParagraphs:[`A single card packed with many sections, large tables, lists, code blocks, and markdown to stress-test rendering.`],defineExamples({defineExample:e}){e({title:`comprehensive product analysis`,styles:V`
                :host {
                    max-width: 900px;
                }
            `,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:[{cardTitle:`Comprehensive Product Analysis`,sections:[{type:Z.text,sectionTitle:`Executive Summary`,text:`This analysis covers product adoption, feature usage, customer feedback, technical debt, and roadmap progress across all three product lines.`,style:G_.Bold},{type:Z.markdown,sectionTitle:`Adoption Trends`,markdown:`### Monthly Active Users

Growth has been **steady** across all tiers:

- **Free tier**: 14,200 MAU (+8% MoM)
- **Pro tier**: 3,800 MAU (+12% MoM)
- **Enterprise tier**: 420 MAU (+3% MoM)

### Retention

Day-7 retention: **68%** | Day-30 retention: **41%** | Day-90 retention: **28%**

> The largest drop-off occurs between day 7 and day 14, suggesting onboarding improvements could have significant impact.`},{type:Z.table,sectionTitle:`Feature Usage Matrix`,direction:Q_.Horizontal,headers:[{key:`feature`},{key:`freeTier`},{key:`proTier`},{key:`enterpriseTier`},{key:`satisfaction`},{key:`trend`}],entries:[{data:{feature:{type:Z.text,text:`Dashboard`,style:G_.Bold},freeTier:{type:Z.text,text:`92%`},proTier:{type:Z.text,text:`97%`},enterpriseTier:{type:Z.text,text:`99%`},satisfaction:{type:Z.tag,text:`4.5 / 5`,color:{variant:J.Positive}},trend:{type:Z.tag,text:`Stable`,color:{variant:J.Positive}}}},{data:{feature:{type:Z.text,text:`Export (PDF/Image)`,style:G_.Bold},freeTier:{type:Z.text,text:`34%`},proTier:{type:Z.text,text:`78%`},enterpriseTier:{type:Z.text,text:`91%`},satisfaction:{type:Z.tag,text:`3.8 / 5`,color:{variant:J.Warning}},trend:{type:Z.tag,text:`Growing`,color:{variant:J.Positive}}}},{data:{feature:{type:Z.text,text:`API Access`,style:G_.Bold},freeTier:{type:Z.text,text:`5%`},proTier:{type:Z.text,text:`42%`},enterpriseTier:{type:Z.text,text:`88%`},satisfaction:{type:Z.tag,text:`4.1 / 5`,color:{variant:J.Positive}},trend:{type:Z.tag,text:`Growing`,color:{variant:J.Positive}}}},{data:{feature:{type:Z.text,text:`Collaboration`,style:G_.Bold},freeTier:{type:Z.text,text:`18%`},proTier:{type:Z.text,text:`61%`},enterpriseTier:{type:Z.text,text:`95%`},satisfaction:{type:Z.tag,text:`4.3 / 5`,color:{variant:J.Positive}},trend:{type:Z.tag,text:`Stable`,color:{variant:J.Positive}}}},{data:{feature:{type:Z.text,text:`Custom Themes`,style:G_.Bold},freeTier:{type:Z.text,text:`0%`},proTier:{type:Z.text,text:`29%`},enterpriseTier:{type:Z.text,text:`67%`},satisfaction:{type:Z.tag,text:`3.2 / 5`,color:{variant:J.Warning}},trend:{type:Z.tag,text:`Declining`,color:{variant:J.Danger}}}},{data:{feature:{type:Z.text,text:`Webhooks`,style:G_.Bold},freeTier:{type:Z.text,text:`0%`},proTier:{type:Z.text,text:`15%`},enterpriseTier:{type:Z.text,text:`72%`},satisfaction:{type:Z.tag,text:`4.0 / 5`,color:{variant:J.Positive}},trend:{type:Z.tag,text:`Growing`,color:{variant:J.Positive}}}}]},{type:Z.list,sectionTitle:`Customer Feedback Themes`,items:[{content:{type:Z.text,text:`Export quality needs improvement (mentioned 47 times).`},icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`orange`}},{content:{type:Z.text,text:`Dashboard customization is highly valued (mentioned 82 times).`},icon:{type:Z.icon,iconKey:$.Star.name,strokeColor:`gold`}},{content:{type:Z.text,text:`API documentation could be more complete (mentioned 31 times).`},icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`orange`}},{content:{type:Z.text,text:`Real-time collaboration is a top-requested feature (mentioned 64 times).`},icon:{type:Z.icon,iconKey:$.Star.name,strokeColor:`gold`}},{content:{type:Z.text,text:`Mobile experience needs significant work (mentioned 28 times).`},icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`red`}}]},{type:Z.codeBlock,sectionTitle:`Top API Usage Pattern`,syntax:`typescript`,code:`import {createClient} from '@product/sdk';

const client = createClient({
    apiKey: process.env.PRODUCT_API_KEY,
    baseUrl: 'https://api.product.com/v2',
});

const report = await client.reports.create({
    title: 'Weekly Summary',
    sections: [
        {type: 'chart', dataSource: 'revenue'},
        {type: 'table', dataSource: 'transactions'},
        {type: 'text', content: 'Generated automatically.'},
    ],
    format: 'pdf',
});

await client.reports.export(report.id, {
    destination: 's3://reports-bucket/weekly/',
});`},{type:Z.table,sectionTitle:`Technical Debt Inventory`,direction:Q_.Horizontal,headers:[{key:`item`},{key:`severity`},{key:`age`},{key:`effort`},{key:`impact`}],entries:[{data:{item:{type:Z.text,text:`Legacy auth middleware.`},severity:{type:Z.tag,text:`High`,color:{variant:J.Danger}},age:{type:Z.text,text:`18 months`},effort:{type:Z.text,text:`3 sprints`},impact:{type:Z.text,text:`Blocks SSO integration.`}}},{data:{item:{type:Z.text,text:`Untyped API responses.`},severity:{type:Z.tag,text:`Medium`,color:{variant:J.Warning}},age:{type:Z.text,text:`12 months`},effort:{type:Z.text,text:`2 sprints`},impact:{type:Z.text,text:`Frequent runtime errors.`}}},{data:{item:{type:Z.text,text:`Duplicated validation logic.`},severity:{type:Z.tag,text:`Medium`,color:{variant:J.Warning}},age:{type:Z.text,text:`9 months`},effort:{type:Z.text,text:`1 sprint`},impact:{type:Z.text,text:`Inconsistent error messages.`}}},{data:{item:{type:Z.text,text:`Missing database indexes.`},severity:{type:Z.tag,text:`High`,color:{variant:J.Danger}},age:{type:Z.text,text:`6 months`},effort:{type:Z.text,text:`0.5 sprint`},impact:{type:Z.text,text:`Slow report generation.`}}},{data:{item:{type:Z.text,text:`Outdated test fixtures.`},severity:{type:Z.tag,text:`Low`,color:{custom:{backgroundColor:`#e0e0e0`,foregroundColor:`#333`}}},age:{type:Z.text,text:`4 months`},effort:{type:Z.text,text:`1 sprint`},impact:{type:Z.text,text:`Reduced test reliability.`}}}]},{type:Z.markdown,sectionTitle:`Roadmap Progress`,markdown:`### Q1 2026 Goals

| Goal | Status | Completion |
|------|--------|------------|
| SSO Integration | In Progress | 60% |
| Mobile App v1 | In Progress | 35% |
| API v3 | Planning | 10% |
| Export Overhaul | Complete | 100% |
| Webhook Reliability | Complete | 100% |

### Q2 2026 Planned

- Real-time collaboration MVP.
- Custom theme builder.
- Advanced analytics dashboard.
- Internationalization (i18n) support.`},{type:Z.list,sectionTitle:`Key Risks`,items:[{content:{type:Z.text,text:`SSO integration depends on legacy auth refactor completing first.`,style:G_.Bold},icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`red`}},{content:{type:Z.text,text:`Mobile app timeline may slip due to design resource constraints.`},icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`orange`}},{content:{type:Z.text,text:`API v3 design needs broader stakeholder input before implementation.`}},{content:{type:Z.text,text:`Real-time collaboration requires WebSocket infrastructure not yet provisioned.`},icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`orange`}}]},{type:Z.text,sectionTitle:`Prepared By`,text:`Product & Engineering Team, March 2026.`,style:G_.Faint}]}]})}></${Q}>
                `}})}}),zy=g0({title:`Expand All`,parent:Dc,descriptionParagraphs:[`Cards rendered with expandAllCards enabled, which starts all sections expanded but still allows toggling.`],defineExamples({defineExample:e}){e({title:`all sections start expanded`,styles:V`
                :host {
                    max-width: 900px;
                }
            `,render(){return U`
                    <${Q.assign({data:Fy,options:{icons:$,useCardStyles:!0,expandAllCards:!0}})}></${Q}>
                `}})}}),By=g0({title:`Full Card`,parent:Dc,descriptionParagraphs:[`Demos of VirStructuredRender with full StructuredRenderData (card arrays).`],defineExamples({defineExample:e}){e({title:`single card with many sections`,styles:V`
                :host {
                    max-width: 900px;
                }
            `,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:[{cardTitle:`Project Health Report`,sections:[{type:Z.text,sectionTitle:`Summary`,text:`Overall project health is good. Most metrics are within acceptable ranges, though a few areas require attention.`},{type:Z.markdown,sectionTitle:`Key Findings`,markdown:`### Strengths

- **Code coverage** has improved from 72% to 89% over the past quarter.
- Build times remain under 3 minutes for the full suite.
- Zero critical vulnerabilities in the latest dependency audit.

### Areas for Improvement

1. Documentation coverage for public APIs is at 64%.
2. Integration test flakiness has risen to 4.2%.
3. Bundle size has grown 18% since the last review.`},{type:Z.table,sectionTitle:`Module Metrics`,direction:Q_.Horizontal,headers:[{key:`module`},{key:`coverage`},{key:`buildTime`},{key:`status`}],entries:[{data:{module:{type:Z.text,text:`Core`},coverage:{type:Z.inlineCode,code:`94%`},buildTime:{type:Z.text,text:`42s`},status:{type:Z.tag,text:`Healthy`,color:{variant:J.Positive}}}},{data:{module:{type:Z.text,text:`Rendering`},coverage:{type:Z.inlineCode,code:`88%`},buildTime:{type:Z.text,text:`28s`},status:{type:Z.tag,text:`Healthy`,color:{variant:J.Positive}}}},{data:{module:{type:Z.text,text:`Data Layer`},coverage:{type:Z.inlineCode,code:`71%`},buildTime:{type:Z.text,text:`1m 14s`},status:{type:Z.tag,text:`Needs Attention`,color:{variant:J.Warning}}}},{data:{module:{type:Z.text,text:`CLI Tools`},coverage:{type:Z.inlineCode,code:`82%`},buildTime:{type:Z.text,text:`19s`},status:{type:Z.tag,text:`Healthy`,color:{variant:J.Positive}}}}]},{type:Z.codeBlock,sectionTitle:`Sample Config`,syntax:`json`,code:JSON.stringify({project:`structured-render`,coverageThreshold:80,maxBuildTimeSeconds:180,modules:[`core`,`rendering`,`data-layer`,`cli-tools`]},null,4)},{type:Z.list,sectionTitle:`Action Items`,items:[{content:{type:Z.text,text:`Increase data layer test coverage to 80%.`},icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`orange`}},{content:{type:Z.text,text:`Investigate and fix flaky integration tests.`},icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`orange`}},{content:{type:Z.text,text:`Audit bundle size and remove unused dependencies.`}},{content:{type:Z.text,text:`Add missing JSDoc to public API functions.`}},{content:{type:Z.text,text:`Schedule quarterly security review.`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}}]},{type:Z.text,sectionTitle:`Next Review`,text:`Scheduled for Q3 2026.`,style:G_.Faint}]}]})}></${Q}>
                `}})}}),Vy=g0({title:`No Card Styles`,parent:Dc,descriptionParagraphs:[`Cards rendered without card wrapper styles. Cards stack flush with thin borders between them.`],defineExamples({defineExample:e}){e({title:`flat card list`,styles:V`
                :host {
                    max-width: 900px;
                }
            `,render(){return U`
                    <${Q.assign({options:{icons:$},data:Fy})}></${Q}>
                `}})}}),Hy=g0({title:`Examples`,parent:void 0,descriptionParagraphs:[`Examples of specific functionality.`]}),Uy=g0({title:`Download`,parent:Hy,descriptionParagraphs:[`Demonstrates downloading structured render data as a PDF.`],defineExamples({defineExample:e}){e({title:`download`,state(){return{isLoading:!1,isError:!1}},render({state:e,updateState:t}){return U`
                    <${ki.assign({text:`Download`,isDisabled:e.isLoading,icon:e.isError?Jt(zt,24):e.isLoading?Ni:void 0})}
                        ${H(`click`,async()=>{t({isLoading:!0});try{await Py(Fy,`structured-render-download.pdf`,{icons:$})}catch(e){T_.error(`Failed to download PDF`,e),t({isError:!0})}finally{t({isLoading:!1})}})}
                    ></${ki}>
                `}})}});Q1({LucideCircleCheckIcon:zi,LucideStarIcon:Ui});var Wy=[{sections:[{type:Z.title,text:`Structured Render Demo`}]},{cardTitle:`Example Structured Render`,sections:[{type:Z.text,sectionTitle:`Overview`,text:`This is an example of structured render data with multiple section types.`},{type:Z.markdown,sectionTitle:`Features`,markdown:`## Highlights

- **Fast** rendering
- Supports multiple output formats
- Flexible section composition`},{type:Z.codeBlock,sectionTitle:`Code Example`,syntax:`typescript`,code:`import {renderToPdf} from "structured-render";

const pdfBytes = await renderToPdf(data);`},{type:Z.table,sectionTitle:`Comparison`,direction:Q_.Horizontal,headers:[{key:`feature`},{key:`status`}],entries:[{data:{feature:{type:Z.text,text:`Image Export`},status:{type:Z.tag,text:`Supported`}}},{data:{feature:{type:Z.text,text:`PDF Export`},status:{type:Z.tag,text:`Supported`}}}]},{type:Z.list,sectionTitle:`Quick Notes`,items:[{content:{type:Z.text,text:`Runs in Node.js`},icon:{type:Z.icon,iconKey:zi.name,strokeColor:`green`}},{content:{type:Z.text,text:`Outputs PNG`,style:G_.Small}},{content:[{type:Z.text,text:`Multiple output formats:`},{type:Z.tag,text:`PDF`,color:{variant:J.Positive}},{type:Z.text,text:`Generates high-quality vector PDF documents suitable for printing.`}],icon:{type:Z.icon,iconKey:zi.name,strokeColor:`green`}}]},{type:Z.icon,iconKey:Ui.name,strokeColor:`yellow`}]}],Gy=g0({title:`Example Card Comparison`,parent:Hy,descriptionParagraphs:[`Renders exampleCard for visual comparison against the PDF screenshot test output.`],defineExamples({defineExample:e}){e({title:`exampleCard`,styles:V`
                :host {
                    max-width: 900px;
                }
            `,render(){return U`
                    <${Q.assign({options:{icons:$},data:Wy})}></${Q}>
                `}})}}),Ky=g0({title:`Expandable Source`,parent:Hy,descriptionParagraphs:[`Demonstrates VirExpandableSource, a self-contained element that renders a source icon button which expands to reveal source details.`],defineExamples({defineExample:e}){e({title:`single source`,styles:V`
                :host {
                    max-width: 400px;
                }
            `,render(){return U`
                    <${Z1.assign({sources:{type:Z.source,fileName:`example.pdf`,pageNumbers:[3],fileBoundingBoxes:null,quote:`This is a quoted passage from the source document.`}})}>
                        <span>Some content with a source</span>
                    </${Z1}>
                `}}),e({title:`multiple sources`,styles:V`
                :host {
                    max-width: 400px;
                }
            `,render(){return U`
                    <${Z1.assign({sources:[{type:Z.source,fileName:`report.pdf`,pageNumbers:[1,2],fileBoundingBoxes:null,quote:`First source quote.`},{type:Z.source,fileName:`notes.pdf`,pageNumbers:[5],fileBoundingBoxes:null,quote:`Second source quote.`}]})}>
                        <span>Content with multiple sources</span>
                    </${Z1}>
                `}}),e({title:`without quote`,styles:V`
                :host {
                    max-width: 400px;
                }
            `,render(){return U`
                    <${Z1.assign({sources:{type:Z.source,fileName:`data.csv`,pageNumbers:null,fileBoundingBoxes:null,quote:null}})}>
                        <span>Content with a file-only source</span>
                    </${Z1}>
                `}})}}),qy=g0({title:`Sections`,parent:void 0,descriptionParagraphs:[`All structured render section types.`]}),Jy=g0({title:`Code Block`,parent:qy,defineExamples({defineExample:e}){e({title:`basic`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.codeBlock,sectionTitle:`Code Block Example`,code:`const hello = "world";
console.log(hello);`,syntax:`typescript`}})}></${Q}>
                `}}),e({title:`no syntax`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.codeBlock,code:`plain text code block
with multiple lines`,syntax:null}})}></${Q}>
                `}})}}),Yy=`This is a longer block of text that demonstrates how the copy card renders multi-line content. The copy button on the top right writes the full text to the clipboard and briefly flips its label to confirm the copy succeeded. Provide an optional header above to label the contents of the card.`,Xy=[Jy,g0({title:`Copy Card`,parent:qy,defineExamples({defineExample:e}){e({title:`with header`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.copyCard,header:`Example Header`,text:Yy}})}></${Q}>
                `}}),e({title:`without header`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.copyCard,text:`A short snippet of copyable text without a heading.`}})}></${Q}>
                `}}),e({title:`copy disabled`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.copyCard,header:`Read-only Block`,text:`This card hides the copy button.`,disableCopy:!0}})}></${Q}>
                `}})}}),g0({title:`Empty`,parent:qy,defineExamples({defineExample:e}){e({title:`empty`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.empty}})}></${Q}>
                `}})}}),g0({title:`Icon`,parent:qy,defineExamples({defineExample:e}){e({title:`basic`,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:{type:Z.icon,iconKey:$.Star.name}})}></${Q}>
                `}}),e({title:`colored stroke`,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:{type:Z.icon,iconKey:$.Star.name,strokeColor:`gold`}})}></${Q}>
                `}}),e({title:`colored fill`,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:{type:Z.icon,iconKey:$.CircleCheck.name,fillColor:`lime`}})}></${Q}>
                `}})}}),g0({title:`Inline Code`,parent:qy,defineExamples({defineExample:e}){e({title:`basic`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.inlineCode,sectionTitle:`Inline Code Example`,code:`const x = 42;`}})}></${Q}>
                `}})}}),g0({title:`List`,parent:qy,defineExamples({defineExample:e}){e({title:`basic`,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:{type:Z.list,sectionTitle:`List Example`,items:[{content:{type:Z.text,text:`First item`}},{content:{type:Z.text,text:`Second item`}},{content:{type:Z.text,text:`Third item`}}]}})}></${Q}>
                `}}),e({title:`with icons`,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:{type:Z.list,sectionTitle:`List with Icons`,items:[{content:{type:Z.text,text:`Completed task`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}},{content:{type:Z.text,text:`Another completed task`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}}]}})}></${Q}>
                `}}),e({title:`with tags`,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:{type:Z.list,sectionTitle:`List with Tags`,items:[{content:{type:Z.tag,text:`Important`,color:{variant:J.Warning}}},{content:{type:Z.tag,text:`Info`}}]}})}></${Q}>
                `}})}}),g0({title:`Markdown`,parent:qy,defineExamples({defineExample:e}){e({title:`basic`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.markdown,sectionTitle:`Markdown Example`,markdown:`## Hello World

This is **bold** and _italic_ text.

- Item 1
- Item 2
- Item 3`}})}></${Q}>
                `}}),e({title:`with ordered list`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.markdown,sectionTitle:`Ordered List Example`,markdown:`1. **False Positives**: Name and DOB matches may not always indicate the same patient.
2. **Data Currency**: Registry data may lag behind real-time clinical status.
3. **Legal Compliance**: Ensure all data sharing follows applicable regulations.`}})}></${Q}>
                `}}),e({title:`with code`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.markdown,sectionTitle:`Markdown with Code`,markdown:"### Code Example\n\nHere is some `inline code` and a code block:\n\n```typescript\nconst x = 42;\n```"}})}></${Q}>
                `}}),e({title:`with anchor links into closed details`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.markdown,sectionTitle:`Garden Survey Insights`,markdown:`# Garden Survey Insights

Reviewed 2 of 2 pages from the spring garden survey on 2000-01-01.

<details open>
<summary>Recorded plants</summary>

| Plant           | Bed          | Status     | Evidence           |
| --------------- | ------------ | ---------- | ------------------ |
| Tomato          | North bed    | recorded   | [**1**](#source-1) |
| Basil           | Herb spiral  | recorded   | [**2**](#source-2) |
| Climbing squash | _unassigned_ | unassigned | [**3**](#source-3) |

Tomatoes were recorded from the planting log. No bed is assigned for the squash because the trellis location is not noted.

</details>

<details open>
<summary>Flags for review</summary>

### Possible missing plant: ground cover

The notes describe a low green mat along the path, and the plant list does not explain it. Weeding along the path already appears on the task list.

**Action:** ask the gardener whether the mat is a planted ground cover. [**4**](#source-4)

### Watering without a matching plant: shade bed

A daily watering schedule is listed for the shade bed, with no plant on the list growing there.

**Action:** confirm what the shade bed watering is for. [**5**](#source-5)

</details>

<details>
<summary>Sources</summary>

### Source 1

**survey.pdf**, page 1

> Tomato seedlings planted in the north bed.

### Source 2

**survey.pdf**, page 1

> Basil thriving in the herb spiral.

### Source 3

**survey.pdf**, page 2

> Squash vines climbing somewhere near the fence.

### Source 4

**survey.pdf**, page 2

> Low green mat spreading along the stone path.

### Source 5

**survey.pdf**, page 2

> Shade bed watered daily at dawn.

${Cg(60,e=>`### Source ${e+6}

**survey.pdf**, page 2

> Filler note.

`).join(``)}
</details>`}})}></${Q}>
                `}}),e({title:`with Markdown file upload`,render(){return U`
                    <${Q.assign({data:{type:Z.markdown,sectionTitle:`Markdown File Upload`,markdown:`## Upload a Markdown file

Choose a local \`.md\` file to replace this content.`},options:{icons:{},devDebug:!0,useCardStyles:!0}})}></${Q}>
                `}})}}),g0({title:`Processing`,parent:qy,defineExamples({defineExample:e}){e({title:`basic`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.processing}})}></${Q}>
                `}})}}),g0({title:`Source`,parent:qy,defineExamples({defineExample:e}){e({title:`with file name`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.source,fileName:`example.ts`,pageNumbers:null,fileBoundingBoxes:null,quote:null}})}></${Q}>
                `}}),e({title:`with quote`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.source,fileName:`document.pdf`,pageNumbers:[1,2],fileBoundingBoxes:null,quote:`This is the relevant quote from the source document.`}})}></${Q}>
                `}}),e({title:`with page numbers`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.source,fileName:`report.pdf`,pageNumbers:[5,10,15],fileBoundingBoxes:null,quote:null}})}></${Q}>
                `}})}}),g0({title:`Table`,parent:qy,defineExamples({defineExample:e}){e({title:`horizontal`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.table,sectionTitle:`Horizontal Table`,direction:Q_.Horizontal,headers:[{key:`name`},{key:`value`}],entries:[{data:{name:{type:Z.text,text:`Alpha`},value:{type:Z.text,text:`100`}}},{data:{name:{type:Z.text,text:`Beta`},value:{type:Z.text,text:`200`}}}]}})}></${Q}>
                `}}),e({title:`vertical`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.table,sectionTitle:`Vertical Table`,direction:Q_.Vertical,headers:[{key:`feature`},{key:`status`}],entries:[{data:{feature:{type:Z.text,text:`Image Export`},status:{type:Z.tag,text:`Supported`}}},{data:{feature:{type:Z.text,text:`PDF Export`},status:{type:Z.tag,text:`Beta`}}}]}})}></${Q}>
                `}}),e({title:`horizontal table with phone size`,render(){return U`
                    <div
                        style=${V`
                            width: 400px;
                        `}
                    >
                        <${Q.assign({data:{type:Z.table,sectionTitle:`Horizontal Table (Phone)`,direction:Q_.Horizontal,headers:[{key:`name`},{key:`value`},{key:`status`}],entries:[{data:{name:{type:Z.text,text:`Alpha`},value:{type:Z.text,text:`100`},status:{type:Z.tag,text:`Active`,color:{variant:J.Positive}}}},{data:{name:{type:Z.text,text:`Beta`},value:{type:Z.text,text:`200`},status:{type:Z.tag,text:`Inactive`,color:{variant:J.Warning}}}}]},options:{icons:{},useCardStyles:!0,isPhoneSize:!0,useDrawerForSources:!0}})}></${Q}>
                    </div>
                `}}),e({title:`with mixed cell types`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.table,sectionTitle:`Mixed Cell Types`,direction:Q_.Horizontal,headers:[{key:`label`},{key:`detail`}],entries:[{data:{label:{type:Z.text,text:`Status`},detail:{type:Z.tag,text:`Active`,color:{variant:J.Positive}}}},{data:{label:{type:Z.text,text:`Version`},detail:{type:Z.inlineCode,code:`v1.0.0`}}}]}})}></${Q}>
                `}})}}),g0({title:`Tag`,parent:qy,defineExamples({defineExample:e}){e({title:`basic`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.tag,sectionTitle:`Tag Example`,text:`Default Tag`}})}></${Q}>
                `}}),e({title:`custom colors`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.tag,text:`Custom Colors`,color:{custom:{backgroundColor:`#e74c3c`,foregroundColor:`#ffffff`}}}})}></${Q}>
                `}}),e({title:`big tag`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.tag,text:`Big Tag`,useBigTag:!0}})}></${Q}>
                `}})}}),g0({title:`Text`,parent:qy,defineExamples({defineExample:e}){e({title:`basic`,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:{type:Z.text,sectionTitle:`Text Example`,text:`This is a simple text section.`}})}></${Q}>
                `}}),e({title:`bold`,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:{type:Z.text,text:`Bold text section.`,style:G_.Bold}})}></${Q}>
                `}}),e({title:`small`,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:{type:Z.text,text:`Small text section.`,style:G_.Small}})}></${Q}>
                `}}),e({title:`faint`,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:{type:Z.text,text:`Faint text section.`,style:G_.Faint}})}></${Q}>
                `}}),e({title:`with icon`,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:{type:Z.text,text:`Text with icon.`,icon:{type:Z.icon,iconKey:$.Star.name,strokeColor:`gold`}}})}></${Q}>
                `}})}}),By,Iy,Ry,Ly,zy,Vy,Uy,Gy,Ky,Dc,Hy,qy];eX()({tagName:`vir-app`,styles:V`
        :host {
            display: flex;
            flex-grow: 1;
        }

        ${$s} {
            flex-grow: 1;
        }

        p {
            ${jt}
            text-align: center;
            font-size: 32px;
            font-weight: bold;
            padding: 0 8px;
            padding-bottom: 8px;
        }
    `,render(){return U`
            <${$s.assign({pages:Xy,internalRouterConfig:{useInternalRouter:!0,basePath:`structured-render/demo`}})}>
                <p slot=${$s.slotNames[`element-book-app-nav-header`]}>
                    Structured
                    <br />
                    Render
                </p>
            </${$s}>
        `}});