const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/es-CiWKfk2s.js","assets/rolldown-runtime-BLXQ4ufn.js","assets/src-DWJ6bNif.js"])))=>i.map(i=>d[i]);
import{n as e,r as t,t as n}from"./rolldown-runtime-BLXQ4ufn.js";import{a as r,i,n as a,r as o,t as s}from"./src-DWJ6bNif.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var c;(function(e){e.ElementExample=`element-example`,e.Page=`page`,e.Root=`root`})(c||={});function l(e,t=e=>e){let n=new Map;return e.filter(e=>{let r=t(e);return!n.get(r)&&(n.set(r,e),!0)})}var u=class{diff(e,t,n={}){let r;typeof n==`function`?(r=n,n={}):`callback`in n&&(r=n.callback);let i=this.castInput(e,n),a=this.castInput(t,n),o=this.removeEmpty(this.tokenize(i,n)),s=this.removeEmpty(this.tokenize(a,n));return this.diffWithOptionsObj(o,s,n,r)}diffWithOptionsObj(e,t,n,r){let i=e=>{if(e=this.postProcess(e,n),r)setTimeout(function(){r(e)},0);else return e},a=t.length,o=e.length,s=1,c=a+o;n.maxEditLength!=null&&(c=Math.min(c,n.maxEditLength));let l=n.timeout??1/0,u=Date.now()+l,d=[{oldPos:-1,lastComponent:void 0}],f=this.extractCommon(d[0],t,e,0,n);if(d[0].oldPos+1>=o&&f+1>=a)return i(this.buildValues(d[0].lastComponent,t,e));let p=-1/0,m=1/0,h=()=>{for(let r=Math.max(p,-s);r<=Math.min(m,s);r+=2){let s,c=d[r-1],l=d[r+1];c&&(d[r-1]=void 0);let u=!1;if(l){let e=l.oldPos-r;u=l&&0<=e&&e<a}let h=c&&c.oldPos+1<o;if(!u&&!h)d[r]=void 0;else{if(s=!h||u&&c.oldPos<l.oldPos?this.addToPath(l,!0,!1,0,n):this.addToPath(c,!1,!0,1,n),f=this.extractCommon(s,t,e,r,n),s.oldPos+1>=o&&f+1>=a)return i(this.buildValues(s.lastComponent,t,e))||!0;d[r]=s,s.oldPos+1>=o&&(m=Math.min(m,r-1)),f+1>=a&&(p=Math.max(p,r+1))}}s++};if(r)(function e(){setTimeout(function(){if(s>c||Date.now()>u)return r(void 0);h()||e()},0)})();else for(;s<=c&&Date.now()<=u;){let e=h();if(e)return e}}addToPath(e,t,n,r,i){let a=e.lastComponent;return a&&!i.oneChangePerToken&&a.added===t&&a.removed===n?{oldPos:e.oldPos+r,lastComponent:{count:a.count+1,added:t,removed:n,previousComponent:a.previousComponent}}:{oldPos:e.oldPos+r,lastComponent:{count:1,added:t,removed:n,previousComponent:a}}}extractCommon(e,t,n,r,i){let a=t.length,o=n.length,s=e.oldPos,c=s-r,l=0;for(;c+1<a&&s+1<o&&this.equals(n[s+1],t[c+1],i);)c++,s++,l++,i.oneChangePerToken&&(e.lastComponent={count:1,previousComponent:e.lastComponent,added:!1,removed:!1});return l&&!i.oneChangePerToken&&(e.lastComponent={count:l,previousComponent:e.lastComponent,added:!1,removed:!1}),e.oldPos=s,c}equals(e,t,n){return n.comparator?n.comparator(e,t):e===t||!!n.ignoreCase&&e.toLowerCase()===t.toLowerCase()}removeEmpty(e){let t=[];for(let n=0;n<e.length;n++)e[n]&&t.push(e[n]);return t}castInput(e,t){return e}tokenize(e,t){return Array.from(e)}join(e){return e.join(``)}postProcess(e,t){return e}get useLongestToken(){return!1}buildValues(e,t,n){let r=[],i;for(;e;)r.push(e),i=e.previousComponent,delete e.previousComponent,e=i;r.reverse();let a=r.length,o=0,s=0,c=0;for(;o<a;o++){let e=r[o];if(e.removed)e.value=this.join(n.slice(c,c+e.count)),c+=e.count;else{if(!e.added&&this.useLongestToken){let r=t.slice(s,s+e.count);r=r.map(function(e,t){let r=n[c+t];return r.length>e.length?r:e}),e.value=this.join(r)}else e.value=this.join(t.slice(s,s+e.count));s+=e.count,e.added||(c+=e.count)}}return r}};new class extends u{};function d(e,t){let n=0;for(;n<e.length&&n<t.length;n++)if(e[n]!=t[n])return e.slice(0,n);return e.slice(0,n)}function f(e,t){let n;if(!e||!t||e[e.length-1]!=t[t.length-1])return``;for(n=0;n<e.length&&n<t.length;n++)if(e[e.length-(n+1)]!=t[t.length-(n+1)])return e.slice(-n);return e.slice(-n)}function p(e,t,n){if(e.slice(0,t.length)!=t)throw Error(`string ${JSON.stringify(e)} doesn't start with prefix ${JSON.stringify(t)}; this is a bug`);return n+e.slice(t.length)}function m(e,t,n){if(!t)return e+n;if(e.slice(-t.length)!=t)throw Error(`string ${JSON.stringify(e)} doesn't end with suffix ${JSON.stringify(t)}; this is a bug`);return e.slice(0,-t.length)+n}function h(e,t){return p(e,t,``)}function g(e,t){return m(e,t,``)}function _(e,t){return t.slice(0,ee(e,t))}function ee(e,t){let n=0;e.length>t.length&&(n=e.length-t.length);let r=t.length;e.length<t.length&&(r=e.length);let i=Array(r),a=0;i[0]=0;for(let e=1;e<r;e++){for(t[e]==t[a]?i[e]=i[a]:i[e]=a;a>0&&t[e]!=t[a];)a=i[a];t[e]==t[a]&&a++}a=0;for(let r=n;r<e.length;r++){for(;a>0&&e[r]!=t[a];)a=i[a];e[r]==t[a]&&a++}return a}function te(e,t){let n=[];for(let r of Array.from(t.segment(e))){let e=r.segment;n.length&&/\s/.test(n[n.length-1])&&/\s/.test(e)?n[n.length-1]+=e:n.push(e)}return n}function ne(e,t){if(t)return ie(e,t)[1];let n;for(n=e.length-1;n>=0&&e[n].match(/\s/);n--);return e.substring(n+1)}function re(e,t){if(t)return ie(e,t)[0];let n=e.match(/^\s*/);return n?n[0]:``}function ie(e,t){if(!t)return[re(e),ne(e)];if(t.resolvedOptions().granularity!=`word`)throw Error(`The segmenter passed must have a granularity of "word"`);let n=te(e,t),r=n[0],i=n[n.length-1];return[/\s/.test(r)?r:``,/\s/.test(i)?i:``]}var ae=`a-zA-Z0-9_\\u{AD}\\u{C0}-\\u{D6}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}`,oe=RegExp(`[${ae}]+|\\s+|[^${ae}]`,`ug`),se=new class extends u{equals(e,t,n){return n.ignoreCase&&(e=e.toLowerCase(),t=t.toLowerCase()),e.trim()===t.trim()}tokenize(e,t={}){let n;if(t.intlSegmenter){let r=t.intlSegmenter;if(r.resolvedOptions().granularity!=`word`)throw Error(`The segmenter passed must have a granularity of "word"`);n=te(e,r)}else n=e.match(oe)||[];let r=[],i=null;return n.forEach(e=>{/\s/.test(e)?i==null?r.push(e):r.push(r.pop()+e):i!=null&&/\s/.test(i)?r[r.length-1]==i?r.push(r.pop()+e):r.push(i+e):r.push(e),i=e}),r}join(e){return e.map((e,t)=>t==0?e:e.replace(/^\s+/,``)).join(``)}postProcess(e,t){if(!e||t.oneChangePerToken)return e;let n=null,r=null,i=null;return e.forEach(e=>{e.added?r=e:e.removed?i=e:((r||i)&&le(n,i,r,e,t.intlSegmenter),n=e,r=null,i=null)}),(r||i)&&le(n,i,r,null,t.intlSegmenter),e}};function ce(e,t,n){return n?.ignoreWhitespace!=null&&!n.ignoreWhitespace?de(e,t,n):se.diff(e,t,n)}function le(e,t,n,r,i){if(t&&n){let[a,o]=ie(t.value,i),[s,c]=ie(n.value,i);if(e){let r=d(a,s);e.value=m(e.value,s,r),t.value=h(t.value,r),n.value=h(n.value,r)}if(r){let e=f(o,c);r.value=p(r.value,c,e),t.value=g(t.value,e),n.value=g(n.value,e)}}else if(n){if(e){let e=re(n.value,i);n.value=n.value.substring(e.length)}if(r){let e=re(r.value,i);r.value=r.value.substring(e.length)}}else if(e&&r){let n=re(r.value,i),[a,o]=ie(t.value,i),s=d(n,a);t.value=h(t.value,s);let c=f(h(n,s),o);t.value=g(t.value,c),r.value=p(r.value,n,c),e.value=m(e.value,n,n.slice(0,n.length-c.length))}else if(r){let e=re(r.value,i),n=_(ne(t.value,i),e);t.value=g(t.value,n)}else if(e){let n=_(ne(e.value,i),re(t.value,i));t.value=h(t.value,n)}}var ue=new class extends u{tokenize(e){let t=RegExp(`(\\r?\\n)|[${ae}]+|[^\\S\\n\\r]+|[^${ae}]`,`ug`);return e.match(t)||[]}};function de(e,t,n){return ue.diff(e,t,n)}var fe=new class extends u{constructor(){super(...arguments),this.tokenize=me}equals(e,t,n){return n.ignoreWhitespace?(n.newlineIsToken&&e.includes(`
`)||(e=e.trim()),n.newlineIsToken&&t.includes(`
`)||(t=t.trim())):n.ignoreNewlineAtEof&&!n.newlineIsToken&&(e.endsWith(`
`)&&(e=e.slice(0,-1)),t.endsWith(`
`)&&(t=t.slice(0,-1))),super.equals(e,t,n)}};function pe(e,t,n){return fe.diff(e,t,n)}function me(e,t){t.stripTrailingCr&&(e=e.replace(/\r\n/g,`
`));let n=[],r=e.split(/(\n|\r\n)/);r[r.length-1]||r.pop();for(let e=0;e<r.length;e++){let i=r[e];e%2&&!t.newlineIsToken?n[n.length-1]+=i:n.push(i)}return n}function he(e){return e==`.`||e==`!`||e==`?`}new class extends u{tokenize(e){let t=[],n=0;for(let r=0;r<e.length;r++){if(r==e.length-1){t.push(e.slice(n));break}if(he(e[r])&&e[r+1].match(/\s/)){for(t.push(e.slice(n,r+1)),r=n=r+1;e[r+1]?.match(/\s/);)r++;t.push(e.slice(n,r+1)),n=r+1}}return t}},new class extends u{tokenize(e){return e.split(/([{}:;,]|\s+)/)}},new class extends u{constructor(){super(...arguments),this.tokenize=me}get useLongestToken(){return!0}castInput(e,t){let{undefinedReplacement:n,stringifyReplacer:r=(e,t)=>t===void 0?n:t}=t;return typeof e==`string`?e:JSON.stringify(ge(e,null,null,r),null,`  `)}equals(e,t,n){return super.equals(e.replace(/,([\r\n])/g,`$1`),t.replace(/,([\r\n])/g,`$1`),n)}};function ge(e,t,n,r,i){t||=[],n||=[],r&&(e=r(i===void 0?``:i,e));let a=0;for(;a<t.length;a+=1)if(t[a]===e)return n[a];let o;if(Object.prototype.toString.call(e)===`[object Array]`){for(t.push(e),o=Array(e.length),n.push(o),a=0;a<e.length;a+=1)o[a]=ge(e[a],t,n,r,String(a));return t.pop(),n.pop(),o}if(e&&e.toJSON&&(e=e.toJSON()),typeof e==`object`&&e){t.push(e),o={},n.push(o);let i=[],s;for(s in e)Object.prototype.hasOwnProperty.call(e,s)&&i.push(s);for(i.sort(),a=0;a<i.length;a+=1)s=i[a],o[s]=ge(e[s],t,n,r,s);t.pop(),n.pop()}else o=e;return o}new class extends u{tokenize(e){return e.slice()}join(e){return e}removeEmpty(e){return e}};function _e(e,t){return v(e,new Map,t)}function v(e,t,n){if(e&&typeof e==`object`&&!Array.isArray(e)&&e.constructor===Object){if(t.has(e))return t.get(e);let r={};return t.set(e,r),Object.entries(e).sort((e,t)=>n?n({key:e[0],value:e[1]},{key:t[0],value:t[1]}):e[0].localeCompare(t[0])).forEach(([e,i])=>{let a=v(i,t,n);r[e]=a}),r}return e}var ve=t(n(((e,t,n)=>{var r;(function(n,i){typeof e==`object`&&t!==void 0?t.exports=i():typeof r==`function`&&r.amd?r(i):n.JSON5=i()})(n,(function(){function e(e,t){return t={exports:{}},e(t,t.exports),t.exports}var t=e(function(e){var t=e.exports=typeof window<`u`&&window.Math==Math?window:typeof self<`u`&&self.Math==Math?self:Function(`return this`)();typeof __g==`number`&&(__g=t)}),n=e(function(e){var t=e.exports={version:`2.6.5`};typeof __e==`number`&&(__e=t)});n.version;var r=function(e){return typeof e==`object`?e!==null:typeof e==`function`},i=function(e){if(!r(e))throw TypeError(e+` is not an object!`);return e},a=function(e){try{return!!e()}catch{return!0}},o=!a(function(){return Object.defineProperty({},"a",{get:function(){return 7}}).a!=7}),s=t.document,c=r(s)&&r(s.createElement),l=function(e){return c?s.createElement(e):{}},u=!o&&!a(function(){return Object.defineProperty(l(`div`),"a",{get:function(){return 7}}).a!=7}),d=function(e,t){if(!r(e))return e;var n,i;if(t&&typeof(n=e.toString)==`function`&&!r(i=n.call(e))||typeof(n=e.valueOf)==`function`&&!r(i=n.call(e))||!t&&typeof(n=e.toString)==`function`&&!r(i=n.call(e)))return i;throw TypeError(`Can't convert object to primitive value`)},f=Object.defineProperty,p={f:o?Object.defineProperty:function(e,t,n){if(i(e),t=d(t,!0),i(n),u)try{return f(e,t,n)}catch{}if(`get`in n||`set`in n)throw TypeError(`Accessors not supported!`);return`value`in n&&(e[t]=n.value),e}},m=function(e,t){return{enumerable:!(e&1),configurable:!(e&2),writable:!(e&4),value:t}},h=o?function(e,t,n){return p.f(e,t,m(1,n))}:function(e,t,n){return e[t]=n,e},g={}.hasOwnProperty,_=function(e,t){return g.call(e,t)},ee=0,te=Math.random(),ne=function(e){return`Symbol(`.concat(e===void 0?``:e,`)_`,(++ee+te).toString(36))},re=e(function(e){var r=`__core-js_shared__`,i=t[r]||(t[r]={});(e.exports=function(e,t){return i[e]||(i[e]=t===void 0?{}:t)})(`versions`,[]).push({version:n.version,mode:`global`,copyright:`© 2019 Denis Pushkarev (zloirock.ru)`})})(`native-function-to-string`,Function.toString),ie=e(function(e){var r=ne(`src`),i=`toString`,a=(``+re).split(i);n.inspectSource=function(e){return re.call(e)},(e.exports=function(e,n,i,o){var s=typeof i==`function`;s&&(_(i,`name`)||h(i,`name`,n)),e[n]!==i&&(s&&(_(i,r)||h(i,r,e[n]?``+e[n]:a.join(String(n)))),e===t?e[n]=i:o?e[n]?e[n]=i:h(e,n,i):(delete e[n],h(e,n,i)))})(Function.prototype,i,function(){return typeof this==`function`&&this[r]||re.call(this)})}),ae=function(e){if(typeof e!=`function`)throw TypeError(e+` is not a function!`);return e},oe=function(e,t,n){if(ae(e),t===void 0)return e;switch(n){case 1:return function(n){return e.call(t,n)};case 2:return function(n,r){return e.call(t,n,r)};case 3:return function(n,r,i){return e.call(t,n,r,i)}}return function(){return e.apply(t,arguments)}},se=`prototype`,ce=function(e,r,i){var a=e&ce.F,o=e&ce.G,s=e&ce.S,c=e&ce.P,l=e&ce.B,u=o?t:s?t[r]||(t[r]={}):(t[r]||{})[se],d=o?n:n[r]||(n[r]={}),f=d[se]||(d[se]={}),p,m,g,_;for(p in o&&(i=r),i)m=!a&&u&&u[p]!==void 0,g=(m?u:i)[p],_=l&&m?oe(g,t):c&&typeof g==`function`?oe(Function.call,g):g,u&&ie(u,p,g,e&ce.U),d[p]!=g&&h(d,p,_),c&&f[p]!=g&&(f[p]=g)};t.core=n,ce.F=1,ce.G=2,ce.S=4,ce.P=8,ce.B=16,ce.W=32,ce.U=64,ce.R=128;var le=ce,ue=Math.ceil,de=Math.floor,fe=function(e){return isNaN(e=+e)?0:(e>0?de:ue)(e)},pe=function(e){if(e==null)throw TypeError(`Can't call method on  `+e);return e},me=function(e){return function(e,t){var n=String(pe(e)),r=fe(t),i=n.length,a,o;return r<0||r>=i?void 0:(a=n.charCodeAt(r),a<55296||a>56319||r+1===i||(o=n.charCodeAt(r+1))<56320||o>57343?a:(a-55296<<10)+(o-56320)+65536)}}(!1);le(le.P,`String`,{codePointAt:function(e){return me(this,e)}}),n.String.codePointAt;var he=Math.max,ge=Math.min,_e=function(e,t){return e=fe(e),e<0?he(e+t,0):ge(e,t)},v=String.fromCharCode,ve=String.fromCodePoint;le(le.S+le.F*(!!ve&&ve.length!=1),`String`,{fromCodePoint:function(e){for(var t=arguments,n=[],r=arguments.length,i=0,a;r>i;){if(a=+t[i++],_e(a,1114111)!==a)throw RangeError(a+` is not a valid code point`);n.push(a<65536?v(a):v(((a-=65536)>>10)+55296,a%1024+56320))}return n.join(``)}}),n.String.fromCodePoint;var ye={Space_Separator:/[\u1680\u2000-\u200A\u202F\u205F\u3000]/,ID_Start:/[\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u05D0-\u05EA\u05F0-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u0860-\u086A\u08A0-\u08B4\u08B6-\u08BD\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0980\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u09FC\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0AF9\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D\u0C58-\u0C5A\u0C60\u0C61\u0C80\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D3A\u0D3D\u0D4E\u0D54-\u0D56\u0D5F-\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1711\u1720-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7\u17DC\u1820-\u1877\u1880-\u1884\u1887-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191E\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u1A00-\u1A16\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4B\u1B83-\u1BA0\u1BAE\u1BAF\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1C80-\u1C88\u1CE9-\u1CEC\u1CEE-\u1CF1\u1CF5\u1CF6\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005-\u3007\u3021-\u3029\u3031-\u3035\u3038-\u303C\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312E\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FEA\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B\uA640-\uA66E\uA67F-\uA69D\uA6A0-\uA6EF\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AE\uA7B0-\uA7B7\uA7F7-\uA801\uA803-\uA805\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB\uA8FD\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uA9E0-\uA9E4\uA9E6-\uA9EF\uA9FA-\uA9FE\uAA00-\uAA28\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA7E-\uAAAF\uAAB1\uAAB5\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDE80-\uDE9C\uDEA0-\uDED0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF75\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00\uDE10-\uDE13\uDE15-\uDE17\uDE19-\uDE33\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE4\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2]|\uD804[\uDC03-\uDC37\uDC83-\uDCAF\uDCD0-\uDCE8\uDD03-\uDD26\uDD50-\uDD72\uDD76\uDD83-\uDDB2\uDDC1-\uDDC4\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE2B\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEDE\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3D\uDF50\uDF5D-\uDF61]|\uD805[\uDC00-\uDC34\uDC47-\uDC4A\uDC80-\uDCAF\uDCC4\uDCC5\uDCC7\uDD80-\uDDAE\uDDD8-\uDDDB\uDE00-\uDE2F\uDE44\uDE80-\uDEAA\uDF00-\uDF19]|\uD806[\uDCA0-\uDCDF\uDCFF\uDE00\uDE0B-\uDE32\uDE3A\uDE50\uDE5C-\uDE83\uDE86-\uDE89\uDEC0-\uDEF8]|\uD807[\uDC00-\uDC08\uDC0A-\uDC2E\uDC40\uDC72-\uDC8F\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD30\uDD46]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|[\uD80C\uD81C-\uD820\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2E]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDED0-\uDEED\uDF00-\uDF2F\uDF40-\uDF43\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDF00-\uDF44\uDF50\uDF93-\uDF9F\uDFE0\uDFE1]|\uD821[\uDC00-\uDFEC]|\uD822[\uDC00-\uDEF2]|\uD82C[\uDC00-\uDD1E\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB]|\uD83A[\uDC00-\uDCC4\uDD00-\uDD43]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDED6\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF34\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0]|\uD87E[\uDC00-\uDE1D]/,ID_Continue:/[\xAA\xB5\xBA\xC0-\xD6\xD8-\xF6\xF8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u0487\u048A-\u052F\u0531-\u0556\u0559\u0561-\u0587\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u05D0-\u05EA\u05F0-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u0800-\u082D\u0840-\u085B\u0860-\u086A\u08A0-\u08B4\u08B6-\u08BD\u08D4-\u08E1\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u09FC\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9-\u0AFF\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B56\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BEF\u0C00-\u0C03\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3D-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C60-\u0C63\u0C66-\u0C6F\u0C80-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1\u0CF2\u0D00-\u0D03\u0D05-\u0D0C\u0D0E-\u0D10\u0D12-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D54-\u0D57\u0D5F-\u0D63\u0D66-\u0D6F\u0D7A-\u0D7F\u0D82\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB9\u0EBB-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECD\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F29\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u170C\u170E-\u1714\u1720-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u180B-\u180D\u1810-\u1819\u1820-\u1877\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19D9\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ABD\u1B00-\u1B4B\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C88\u1CD0-\u1CD2\u1CD4-\u1CF9\u1D00-\u1DF9\u1DFB-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u203F\u2040\u2054\u2071\u207F\u2090-\u209C\u20D0-\u20DC\u20E1\u20E5-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2160-\u2188\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CF3\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u2E2F\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099\u309A\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312E\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FEA\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA66F\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7AE\uA7B0-\uA7B7\uA7F7-\uA827\uA840-\uA873\uA880-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD\uA900-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB65\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE33\uFE34\uFE4D-\uFE4F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF3F\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD40-\uDD74\uDDFD\uDE80-\uDE9C\uDEA0-\uDED0\uDEE0\uDF00-\uDF1F\uDF2D-\uDF4A\uDF50-\uDF7A\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC60-\uDC76\uDC80-\uDC9E\uDCE0-\uDCF2\uDCF4\uDCF5\uDD00-\uDD15\uDD20-\uDD39\uDD80-\uDDB7\uDDBE\uDDBF\uDE00-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE33\uDE38-\uDE3A\uDE3F\uDE60-\uDE7C\uDE80-\uDE9C\uDEC0-\uDEC7\uDEC9-\uDEE6\uDF00-\uDF35\uDF40-\uDF55\uDF60-\uDF72\uDF80-\uDF91]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2]|\uD804[\uDC00-\uDC46\uDC66-\uDC6F\uDC7F-\uDCBA\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD00-\uDD34\uDD36-\uDD3F\uDD50-\uDD73\uDD76\uDD80-\uDDC4\uDDCA-\uDDCC\uDDD0-\uDDDA\uDDDC\uDE00-\uDE11\uDE13-\uDE37\uDE3E\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEEA\uDEF0-\uDEF9\uDF00-\uDF03\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3C-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF50\uDF57\uDF5D-\uDF63\uDF66-\uDF6C\uDF70-\uDF74]|\uD805[\uDC00-\uDC4A\uDC50-\uDC59\uDC80-\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDB5\uDDB8-\uDDC0\uDDD8-\uDDDD\uDE00-\uDE40\uDE44\uDE50-\uDE59\uDE80-\uDEB7\uDEC0-\uDEC9\uDF00-\uDF19\uDF1D-\uDF2B\uDF30-\uDF39]|\uD806[\uDCA0-\uDCE9\uDCFF\uDE00-\uDE3E\uDE47\uDE50-\uDE83\uDE86-\uDE99\uDEC0-\uDEF8]|\uD807[\uDC00-\uDC08\uDC0A-\uDC36\uDC38-\uDC40\uDC50-\uDC59\uDC72-\uDC8F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD47\uDD50-\uDD59]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|[\uD80C\uD81C-\uD820\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2E]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDED0-\uDEED\uDEF0-\uDEF4\uDF00-\uDF36\uDF40-\uDF43\uDF50-\uDF59\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDF00-\uDF44\uDF50-\uDF7E\uDF8F-\uDF9F\uDFE0\uDFE1]|\uD821[\uDC00-\uDFEC]|\uD822[\uDC00-\uDEF2]|\uD82C[\uDC00-\uDD1E\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9D\uDC9E]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A]|\uD83A[\uDC00-\uDCC4\uDCD0-\uDCD6\uDD00-\uDD4A\uDD50-\uDD59]|\uD83B[\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD869[\uDC00-\uDED6\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF34\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0]|\uD87E[\uDC00-\uDE1D]|\uDB40[\uDD00-\uDDEF]/},be={isSpaceSeparator:function(e){return typeof e==`string`&&ye.Space_Separator.test(e)},isIdStartChar:function(e){return typeof e==`string`&&(e>=`a`&&e<=`z`||e>=`A`&&e<=`Z`||e===`$`||e===`_`||ye.ID_Start.test(e))},isIdContinueChar:function(e){return typeof e==`string`&&(e>=`a`&&e<=`z`||e>=`A`&&e<=`Z`||e>=`0`&&e<=`9`||e===`$`||e===`_`||e===`‌`||e===`‍`||ye.ID_Continue.test(e))},isDigit:function(e){return typeof e==`string`&&/[0-9]/.test(e)},isHexDigit:function(e){return typeof e==`string`&&/[0-9A-Fa-f]/.test(e)}},y,xe,b,Se,Ce,we,Te,Ee,De,Oe=function(e,t){y=String(e),xe=`start`,b=[],Se=0,Ce=1,we=0,Te=void 0,Ee=void 0,De=void 0;do Te=Ne(),Re[xe]();while(Te.type!==`eof`);return typeof t==`function`?ke({"":De},``,t):De};function ke(e,t,n){var r=e[t];if(typeof r==`object`&&r){if(Array.isArray(r))for(var i=0;i<r.length;i++){var a=String(i),o=ke(r,a,n);o===void 0?delete r[a]:Object.defineProperty(r,a,{value:o,writable:!0,enumerable:!0,configurable:!0})}else for(var s in r){var c=ke(r,s,n);c===void 0?delete r[s]:Object.defineProperty(r,s,{value:c,writable:!0,enumerable:!0,configurable:!0})}}return n.call(e,t,r)}var Ae,x,je,Me,S;function Ne(){for(Ae=`default`,x=``,je=!1,Me=1;;){S=Pe();var e=Fe[Ae]();if(e)return e}}function Pe(){if(y[Se])return String.fromCodePoint(y.codePointAt(Se))}function C(){var e=Pe();return e===`
`?(Ce++,we=0):e?we+=e.length:we++,e&&(Se+=e.length),e}var Fe={default:function(){switch(S){case`	`:case`\v`:case`\f`:case` `:case`\xA0`:case`﻿`:case`
`:case`\r`:case`\u2028`:case`\u2029`:C();return;case`/`:C(),Ae=`comment`;return;case void 0:return C(),w(`eof`)}if(be.isSpaceSeparator(S))C();else return Fe[xe]()},comment:function(){switch(S){case`*`:C(),Ae=`multiLineComment`;return;case`/`:C(),Ae=`singleLineComment`;return}throw Ve(C())},multiLineComment:function(){switch(S){case`*`:C(),Ae=`multiLineCommentAsterisk`;return;case void 0:throw Ve(C())}C()},multiLineCommentAsterisk:function(){switch(S){case`*`:C();return;case`/`:C(),Ae=`default`;return;case void 0:throw Ve(C())}C(),Ae=`multiLineComment`},singleLineComment:function(){switch(S){case`
`:case`\r`:case`\u2028`:case`\u2029`:C(),Ae=`default`;return;case void 0:return C(),w(`eof`)}C()},value:function(){switch(S){case`{`:case`[`:return w(`punctuator`,C());case`n`:return C(),Ie(`ull`),w(`null`,null);case`t`:return C(),Ie(`rue`),w(`boolean`,!0);case`f`:return C(),Ie(`alse`),w(`boolean`,!1);case`-`:case`+`:C()===`-`&&(Me=-1),Ae=`sign`;return;case`.`:x=C(),Ae=`decimalPointLeading`;return;case`0`:x=C(),Ae=`zero`;return;case`1`:case`2`:case`3`:case`4`:case`5`:case`6`:case`7`:case`8`:case`9`:x=C(),Ae=`decimalInteger`;return;case`I`:return C(),Ie(`nfinity`),w(`numeric`,1/0);case`N`:return C(),Ie(`aN`),w(`numeric`,NaN);case`"`:case`'`:je=C()===`"`,x=``,Ae=`string`;return}throw Ve(C())},identifierNameStartEscape:function(){if(S!==`u`)throw Ve(C());C();var e=Le();switch(e){case`$`:case`_`:break;default:if(!be.isIdStartChar(e))throw Ue()}x+=e,Ae=`identifierName`},identifierName:function(){switch(S){case`$`:case`_`:case`‌`:case`‍`:x+=C();return;case`\\`:C(),Ae=`identifierNameEscape`;return}if(be.isIdContinueChar(S))x+=C();else return w(`identifier`,x)},identifierNameEscape:function(){if(S!==`u`)throw Ve(C());C();var e=Le();switch(e){case`$`:case`_`:case`‌`:case`‍`:break;default:if(!be.isIdContinueChar(e))throw Ue()}x+=e,Ae=`identifierName`},sign:function(){switch(S){case`.`:x=C(),Ae=`decimalPointLeading`;return;case`0`:x=C(),Ae=`zero`;return;case`1`:case`2`:case`3`:case`4`:case`5`:case`6`:case`7`:case`8`:case`9`:x=C(),Ae=`decimalInteger`;return;case`I`:return C(),Ie(`nfinity`),w(`numeric`,Me*(1/0));case`N`:return C(),Ie(`aN`),w(`numeric`,NaN)}throw Ve(C())},zero:function(){switch(S){case`.`:x+=C(),Ae=`decimalPoint`;return;case`e`:case`E`:x+=C(),Ae=`decimalExponent`;return;case`x`:case`X`:x+=C(),Ae=`hexadecimal`;return}return w(`numeric`,Me*0)},decimalInteger:function(){switch(S){case`.`:x+=C(),Ae=`decimalPoint`;return;case`e`:case`E`:x+=C(),Ae=`decimalExponent`;return}if(be.isDigit(S))x+=C();else return w(`numeric`,Me*Number(x))},decimalPointLeading:function(){if(be.isDigit(S))x+=C(),Ae=`decimalFraction`;else throw Ve(C())},decimalPoint:function(){switch(S){case`e`:case`E`:x+=C(),Ae=`decimalExponent`;return}if(be.isDigit(S))x+=C(),Ae=`decimalFraction`;else return w(`numeric`,Me*Number(x))},decimalFraction:function(){switch(S){case`e`:case`E`:x+=C(),Ae=`decimalExponent`;return}if(be.isDigit(S))x+=C();else return w(`numeric`,Me*Number(x))},decimalExponent:function(){switch(S){case`+`:case`-`:x+=C(),Ae=`decimalExponentSign`;return}if(be.isDigit(S))x+=C(),Ae=`decimalExponentInteger`;else throw Ve(C())},decimalExponentSign:function(){if(be.isDigit(S))x+=C(),Ae=`decimalExponentInteger`;else throw Ve(C())},decimalExponentInteger:function(){if(be.isDigit(S))x+=C();else return w(`numeric`,Me*Number(x))},hexadecimal:function(){if(be.isHexDigit(S))x+=C(),Ae=`hexadecimalInteger`;else throw Ve(C())},hexadecimalInteger:function(){if(be.isHexDigit(S))x+=C();else return w(`numeric`,Me*Number(x))},string:function(){switch(S){case`\\`:C(),x+=T();return;case`"`:if(je)return C(),w(`string`,x);x+=C();return;case`'`:if(!je)return C(),w(`string`,x);x+=C();return;case`
`:case`\r`:throw Ve(C());case`\u2028`:case`\u2029`:We(S);break;case void 0:throw Ve(C())}x+=C()},start:function(){switch(S){case`{`:case`[`:return w(`punctuator`,C())}Ae=`value`},beforePropertyName:function(){switch(S){case`$`:case`_`:x=C(),Ae=`identifierName`;return;case`\\`:C(),Ae=`identifierNameStartEscape`;return;case`}`:return w(`punctuator`,C());case`"`:case`'`:je=C()===`"`,Ae=`string`;return}if(be.isIdStartChar(S))x+=C(),Ae=`identifierName`;else throw Ve(C())},afterPropertyName:function(){if(S===`:`)return w(`punctuator`,C());throw Ve(C())},beforePropertyValue:function(){Ae=`value`},afterPropertyValue:function(){switch(S){case`,`:case`}`:return w(`punctuator`,C())}throw Ve(C())},beforeArrayValue:function(){if(S===`]`)return w(`punctuator`,C());Ae=`value`},afterArrayValue:function(){switch(S){case`,`:case`]`:return w(`punctuator`,C())}throw Ve(C())},end:function(){throw Ve(C())}};function w(e,t){return{type:e,value:t,line:Ce,column:we}}function Ie(e){for(var t=0,n=e;t<n.length;t+=1){var r=n[t];if(Pe()!==r)throw Ve(C());C()}}function T(){switch(Pe()){case`b`:return C(),`\b`;case`f`:return C(),`\f`;case`n`:return C(),`
`;case`r`:return C(),`\r`;case`t`:return C(),`	`;case`v`:return C(),`\v`;case`0`:if(C(),be.isDigit(Pe()))throw Ve(C());return`\0`;case`x`:return C(),E();case`u`:return C(),Le();case`
`:case`\u2028`:case`\u2029`:return C(),``;case`\r`:return C(),Pe()===`
`&&C(),``;case`1`:case`2`:case`3`:case`4`:case`5`:case`6`:case`7`:case`8`:case`9`:case void 0:throw Ve(C())}return C()}function E(){var e=``,t=Pe();if(!be.isHexDigit(t)||(e+=C(),t=Pe(),!be.isHexDigit(t)))throw Ve(C());return e+=C(),String.fromCodePoint(parseInt(e,16))}function Le(){for(var e=``,t=4;t-->0;){var n=Pe();if(!be.isHexDigit(n))throw Ve(C());e+=C()}return String.fromCodePoint(parseInt(e,16))}var Re={start:function(){if(Te.type===`eof`)throw He();ze()},beforePropertyName:function(){switch(Te.type){case`identifier`:case`string`:Ee=Te.value,xe=`afterPropertyName`;return;case`punctuator`:Be();return;case`eof`:throw He()}},afterPropertyName:function(){if(Te.type===`eof`)throw He();xe=`beforePropertyValue`},beforePropertyValue:function(){if(Te.type===`eof`)throw He();ze()},beforeArrayValue:function(){if(Te.type===`eof`)throw He();Te.type===`punctuator`&&Te.value===`]`?Be():ze()},afterPropertyValue:function(){if(Te.type===`eof`)throw He();switch(Te.value){case`,`:xe=`beforePropertyName`;return;case`}`:Be()}},afterArrayValue:function(){if(Te.type===`eof`)throw He();switch(Te.value){case`,`:xe=`beforeArrayValue`;return;case`]`:Be()}},end:function(){}};function ze(){var e;switch(Te.type){case`punctuator`:switch(Te.value){case`{`:e={};break;case`[`:e=[]}break;case`null`:case`boolean`:case`numeric`:case`string`:e=Te.value}if(De===void 0)De=e;else{var t=b[b.length-1];Array.isArray(t)?t.push(e):Object.defineProperty(t,Ee,{value:e,writable:!0,enumerable:!0,configurable:!0})}if(typeof e==`object`&&e)b.push(e),xe=Array.isArray(e)?`beforeArrayValue`:`beforePropertyName`;else{var n=b[b.length-1];xe=n==null?`end`:Array.isArray(n)?`afterArrayValue`:`afterPropertyValue`}}function Be(){b.pop();var e=b[b.length-1];xe=e==null?`end`:Array.isArray(e)?`afterArrayValue`:`afterPropertyValue`}function Ve(e){return Ke(e===void 0?`JSON5: invalid end of input at `+Ce+`:`+we:`JSON5: invalid character '`+Ge(e)+`' at `+Ce+`:`+we)}function He(){return Ke(`JSON5: invalid end of input at `+Ce+`:`+we)}function Ue(){return we-=5,Ke(`JSON5: invalid identifier character at `+Ce+`:`+we)}function We(e){console.warn(`JSON5: '`+Ge(e)+`' in strings is not valid ECMAScript; consider escaping`)}function Ge(e){var t={"'":`\\'`,'"':`\\"`,"\\":`\\\\`,"\b":`\\b`,"\f":`\\f`,"\n":`\\n`,"\r":`\\r`,"	":`\\t`,"\v":`\\v`,"\0":`\\0`,"\u2028":`\\u2028`,"\u2029":`\\u2029`};if(t[e])return t[e];if(e<` `){var n=e.charCodeAt(0).toString(16);return`\\x`+(`00`+n).substring(n.length)}return e}function Ke(e){var t=SyntaxError(e);return t.lineNumber=Ce,t.columnNumber=we,t}return{parse:Oe,stringify:function(e,t,n){var r=[],i=``,a,o,s=``,c;if(typeof t==`object`&&t&&!Array.isArray(t)&&(n=t.space,c=t.quote,t=t.replacer),typeof t==`function`)o=t;else if(Array.isArray(t)){a=[];for(var l=0,u=t;l<u.length;l+=1){var d=u[l],f=void 0;typeof d==`string`?f=d:(typeof d==`number`||d instanceof String||d instanceof Number)&&(f=String(d)),f!==void 0&&a.indexOf(f)<0&&a.push(f)}}return n instanceof Number?n=Number(n):n instanceof String&&(n=String(n)),typeof n==`number`?n>0&&(n=Math.min(10,Math.floor(n)),s=`          `.substr(0,n)):typeof n==`string`&&(s=n.substr(0,10)),p(``,{"":e});function p(e,t){var n=t[e];switch(n!=null&&(typeof n.toJSON5==`function`?n=n.toJSON5(e):typeof n.toJSON==`function`&&(n=n.toJSON(e))),o&&(n=o.call(t,e,n)),n instanceof Number?n=Number(n):n instanceof String?n=String(n):n instanceof Boolean&&(n=n.valueOf()),n){case null:return`null`;case!0:return`true`;case!1:return`false`}if(typeof n==`string`)return m(n,!1);if(typeof n==`number`)return String(n);if(typeof n==`object`)return Array.isArray(n)?_(n):h(n)}function m(e){for(var t={"'":.1,'"':.2},n={"'":`\\'`,'"':`\\"`,"\\":`\\\\`,"\b":`\\b`,"\f":`\\f`,"\n":`\\n`,"\r":`\\r`,"	":`\\t`,"\v":`\\v`,"\0":`\\0`,"\u2028":`\\u2028`,"\u2029":`\\u2029`},r=``,i=0;i<e.length;i++){var a=e[i];switch(a){case`'`:case`"`:t[a]++,r+=a;continue;case`\0`:if(be.isDigit(e[i+1])){r+=`\\x00`;continue}}if(n[a])r+=n[a];else if(a<` `){var o=a.charCodeAt(0).toString(16);r+=`\\x`+(`00`+o).substring(o.length)}else r+=a}var s=c||Object.keys(t).reduce(function(e,n){return t[e]<t[n]?e:n});return r=r.replace(new RegExp(s,`g`),n[s]),s+r+s}function h(e){if(r.indexOf(e)>=0)throw TypeError(`Converting circular structure to JSON5`);r.push(e);var t=i;i+=s;for(var n=a||Object.keys(e),o=[],c=0,l=n;c<l.length;c+=1){var u=l[c],d=p(u,e);if(d!==void 0){var f=g(u)+`:`;s!==``&&(f+=` `),f+=d,o.push(f)}}var m;if(o.length===0)m=`{}`;else{var h;if(s===``)h=o.join(`,`),m=`{`+h+`}`;else{var _=`,
`+i;h=o.join(_),m=`{
`+i+h+`,
`+t+`}`}}return r.pop(),i=t,m}function g(e){if(e.length===0)return m(e,!0);var t=String.fromCodePoint(e.codePointAt(0));if(!be.isIdStartChar(t))return m(e,!0);for(var n=t.length;n<e.length;n++)if(!be.isIdContinueChar(String.fromCodePoint(e.codePointAt(n))))return m(e,!0);return e}function _(e){if(r.indexOf(e)>=0)throw TypeError(`Converting circular structure to JSON5`);r.push(e);var t=i;i+=s;for(var n=[],a=0;a<e.length;a++){var o=p(String(a),e);n.push(o===void 0?`null`:o)}var c;if(n.length===0)c=`[]`;else if(s===``)c=`[`+n.join(`,`)+`]`;else{var l=`,
`+i,u=n.join(l);c=`[
`+i+u+`,
`+t+`]`}return r.pop(),i=t,c}}}}))}))(),1),ye=`__@@augment-vir-undefined-sentinel@@__`,be=RegExp(`['"]${ye}['"]`);function y(e,t){if(typeof e==`string`)return e;try{return ve.default.stringify(e,(e,t)=>t===void 0?ye:typeof t==`bigint`?Number(t):t,t||void 0).split(be).join(`undefined`)}catch{return String(e)}}typeof window<`u`&&window.document;var xe=typeof process<`u`&&process.versions!=null&&process.versions.node!=null;typeof self==`object`&&self.constructor&&self.constructor.name,typeof window<`u`&&window.name===`nodejs`||typeof navigator<`u`&&`userAgent`in navigator&&typeof navigator.userAgent==`string`&&(navigator.userAgent.includes(`Node.js`)||navigator.userAgent.includes(`jsdom`)),typeof Deno<`u`&&Deno.version!==void 0&&Deno.version.deno,typeof process<`u`&&process.versions!=null&&process.versions.bun;var b;(function(e){e.Node=`node`,e.Web=`web`})(b||={});function Se(){return xe?b.Node:b.Web}var Ce=Se();function we(e){return Ce===e}function Te(e){return e[Ce]()}function Ee({actual:e,expected:t}){let n=typeof t==`string`&&typeof e==`string`,r=typeof t!=`string`||typeof e!=`string`,i=ke(r,(r?pe:ce)([n?``:`
`,y(t&&typeof t==`object`&&!Array.isArray(t)?_e(t):t,4),`
`].join(``),[n?``:`
`,y(e&&typeof e==`object`&&!Array.isArray(e)?_e(e):e,4),`
`].join(``))),a=we(b.Node);return[[a?De.Green:``,` +added (unexpected, added in actual)`,a?De.Red:``,` -missing (expected, missing from actual)`,a?De.Reset:``].join(``),n?`

`:`
`,i].join(``)}var De;(function(e){e.Green=`\x1B[32m`,e.Red=`\x1B[31m`,e.Reset=`\x1B[0m`})(De||={});var Oe;(function(e){e.Added=`+`,e.Removed=`-`})(Oe||={});function ke(e,t){return e?t.flatMap(e=>e.value.split(`
`).map(t=>Ae(t,e)).join(`
`)).join(``):t.map(e=>Ae(void 0,e)).join(``)}function Ae(e,t){if(e!=null&&!e)return``;let n=we(b.Node),r=t.added?Oe.Added:t.removed?Oe.Removed:e==null?``:` `,i=t.added?De.Green:t.removed?De.Red:De.Reset;return[n?i:``,r,e??t.value,De.Reset].join(``)}function x(e){let t;try{t=Reflect.ownKeys(e)}catch{}return t??[...Object.keys(e),...Object.getOwnPropertySymbols(e)]}function je(e){return x(e).filter(e=>isNaN(Number(e)))}function Me(e){return je(e).map(t=>e[t])}var S=[`.`,`:`,`;`,`,`,`?`,`!`];RegExp(`[${S.join(``)}]+`);var Ne=RegExp(`[${S.join(``)}]+$`);function Pe(e){return e.replace(Ne,``)}function C(e){return e==null||e===``||e===`undefined`||e===`null`?``:typeof e==`string`?e:e instanceof Error?e.message:typeof e==`object`&&`message`in e?String(e.message):y(e)}function Fe(...e){let t=e.map(e=>C(e)).filter(e=>!!Pe(e)),n=t[t.length-1]?.endsWith(`.`),r=t.map(e=>Pe(C(e)));return(r.length<2?r[0]||``:r.join(`: `))+(n?`.`:``)}function w(e){return e instanceof Error?e:Error(C(e))}function Ie(e,t){let n=w(e),r=Fe(t,n.message);try{return n.message=r,n}catch{return Error(r,{cause:e})}}var T={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableContent:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511},E;(function(e){e.Information=`information`,e.Success=`success`,e.Redirect=`redirect`,e.ClientError=`clientError`,e.ServerError=`serverError`})(E||={}),E.ClientError,E.ServerError,T.Continue,E.Information,T.SwitchingProtocols,E.Information,T.Processing,E.Information,T.EarlyHints,E.Information,T.Ok,E.Success,T.Created,E.Success,T.Accepted,E.Success,T.NonAuthoritativeInformation,E.Success,T.NoContent,E.Success,T.ResetContent,E.Success,T.PartialContent,E.Success,T.MultiStatus,E.Success,T.AlreadyReported,E.Success,T.ImUsed,E.Success,T.MultipleChoices,E.Redirect,T.MovedPermanently,E.Redirect,T.Found,E.Redirect,T.SeeOther,E.Redirect,T.NotModified,E.Redirect,T.UseProxy,E.Redirect,T.Unused,E.Redirect,T.TemporaryRedirect,E.Redirect,T.PermanentRedirect,E.Redirect,T.BadRequest,E.ClientError,T.Unauthorized,E.ClientError,T.PaymentRequired,E.ClientError,T.Forbidden,E.ClientError,T.NotFound,E.ClientError,T.MethodNotAllowed,E.ClientError,T.NotAcceptable,E.ClientError,T.ProxyAuthenticationRequired,E.ClientError,T.RequestTimeout,E.ClientError,T.Conflict,E.ClientError,T.Gone,E.ClientError,T.LengthRequired,E.ClientError,T.PreconditionFailed,E.ClientError,T.PayloadTooLarge,E.ClientError,T.UriTooLong,E.ClientError,T.UnsupportedMediaType,E.ClientError,T.RangeNotSatisfiable,E.ClientError,T.ExpectationFailed,E.ClientError,T.ImATeapot,E.ClientError,T.MisdirectedRequest,E.ClientError,T.UnprocessableContent,E.ClientError,T.Locked,E.ClientError,T.FailedDependency,E.ClientError,T.TooEarly,E.ClientError,T.UpgradeRequired,E.ClientError,T.PreconditionRequired,E.ClientError,T.TooManyRequests,E.ClientError,T.RequestHeaderFieldsTooLarge,E.ClientError,T.UnavailableForLegalReasons,E.ClientError,T.InternalServerError,E.ServerError,T.NotImplemented,E.ServerError,T.BadGateway,E.ServerError,T.ServiceUnavailable,E.ServerError,T.GatewayTimeout,E.ServerError,T.HttpVersionNotSupported,E.ServerError,T.VariantAlsoNegotiates,E.ServerError,T.InsufficientStorage,E.ServerError,T.LoopDetected,E.ServerError,T.NotExtended,E.ServerError,T.NetworkAuthenticationRequired,E.ServerError;var Le={[E.Information]:[T.Continue,T.SwitchingProtocols,T.Processing,T.EarlyHints],[E.Success]:[T.Ok,T.Created,T.Accepted,T.NonAuthoritativeInformation,T.NoContent,T.ResetContent,T.PartialContent,T.MultiStatus,T.AlreadyReported,T.ImUsed],[E.Redirect]:[T.MultipleChoices,T.MovedPermanently,T.Found,T.SeeOther,T.NotModified,T.UseProxy,T.Unused,T.TemporaryRedirect,T.PermanentRedirect],[E.ClientError]:[T.BadRequest,T.Unauthorized,T.PaymentRequired,T.Forbidden,T.NotFound,T.MethodNotAllowed,T.NotAcceptable,T.ProxyAuthenticationRequired,T.RequestTimeout,T.Conflict,T.Gone,T.LengthRequired,T.PreconditionFailed,T.PayloadTooLarge,T.UriTooLong,T.UnsupportedMediaType,T.RangeNotSatisfiable,T.ExpectationFailed,T.ImATeapot,T.MisdirectedRequest,T.UnprocessableContent,T.Locked,T.FailedDependency,T.TooEarly,T.UpgradeRequired,T.PreconditionRequired,T.TooManyRequests,T.RequestHeaderFieldsTooLarge,T.UnavailableForLegalReasons],[E.ServerError]:[T.InternalServerError,T.NotImplemented,T.BadGateway,T.ServiceUnavailable,T.GatewayTimeout,T.HttpVersionNotSupported,T.VariantAlsoNegotiates,T.InsufficientStorage,T.LoopDetected,T.NotExtended,T.NetworkAuthenticationRequired]};function Re({min:e,max:t}){return e>t?{min:t,max:e}:{min:e,max:t}}function ze(e){return e===null||typeof e!=`object`&&typeof e!=`function`}var Be=class{promise;resolve;reject;isSettled=!1;constructor(){this.promise=new Promise((e,t)=>{this.resolve=t=>(this.isSettled=!0,e(t)),this.reject=e=>{this.isSettled=!0,t(w(e))}})}},Ve=class extends Error{},He=class extends Ve{constructor(e){super(`Invalid DateTime: ${e.toMessage()}`)}},Ue=class extends Ve{constructor(e){super(`Invalid Interval: ${e.toMessage()}`)}},We=class extends Ve{constructor(e){super(`Invalid Duration: ${e.toMessage()}`)}},Ge=class extends Ve{},Ke=class extends Ve{constructor(e){super(`Invalid unit ${e}`)}},qe=class extends Ve{},Je=class extends Ve{constructor(){super(`Zone is an abstract class`)}},D=`numeric`,Ye=`short`,Xe=`long`,Ze={year:D,month:D,day:D},Qe={year:D,month:Ye,day:D},$e={year:D,month:Ye,day:D,weekday:Ye},et={year:D,month:Xe,day:D},tt={year:D,month:Xe,day:D,weekday:Xe},nt={hour:D,minute:D},rt={hour:D,minute:D,second:D},it={hour:D,minute:D,second:D,timeZoneName:Ye},at={hour:D,minute:D,second:D,timeZoneName:Xe},ot={hour:D,minute:D,hourCycle:`h23`},st={hour:D,minute:D,second:D,hourCycle:`h23`},ct={hour:D,minute:D,second:D,hourCycle:`h23`,timeZoneName:Ye},lt={hour:D,minute:D,second:D,hourCycle:`h23`,timeZoneName:Xe},ut={year:D,month:D,day:D,hour:D,minute:D},dt={year:D,month:D,day:D,hour:D,minute:D,second:D},ft={year:D,month:Ye,day:D,hour:D,minute:D},pt={year:D,month:Ye,day:D,hour:D,minute:D,second:D},mt={year:D,month:Ye,day:D,weekday:Ye,hour:D,minute:D},ht={year:D,month:Xe,day:D,hour:D,minute:D,timeZoneName:Ye},gt={year:D,month:Xe,day:D,hour:D,minute:D,second:D,timeZoneName:Ye},_t={year:D,month:Xe,day:D,weekday:Xe,hour:D,minute:D,timeZoneName:Xe},vt={year:D,month:Xe,day:D,weekday:Xe,hour:D,minute:D,second:D,timeZoneName:Xe},yt=class{get type(){throw new Je}get name(){throw new Je}get ianaName(){return this.name}get isUniversal(){throw new Je}offsetName(e,t){throw new Je}formatOffset(e,t){throw new Je}offset(e){throw new Je}equals(e){throw new Je}get isValid(){throw new Je}},bt=null,xt=class e extends yt{static get instance(){return bt===null&&(bt=new e),bt}get type(){return`system`}get name(){return new Intl.DateTimeFormat().resolvedOptions().timeZone}get isUniversal(){return!1}offsetName(e,{format:t,locale:n}){return ur(e,t,n)}formatOffset(e,t){return mr(this.offset(e),t)}offset(e){return-new Date(e).getTimezoneOffset()}equals(e){return e.type===`system`}get isValid(){return!0}},St=new Map;function Ct(e){let t=St.get(e);return t===void 0&&(t=new Intl.DateTimeFormat(`en-US`,{hour12:!1,timeZone:e,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`,second:`2-digit`,era:`short`}),St.set(e,t)),t}var wt={year:0,month:1,day:2,era:3,hour:4,minute:5,second:6};function Tt(e,t){let n=e.format(t).replace(/\u200E/g,``),[,r,i,a,o,s,c,l]=/(\d+)\/(\d+)\/(\d+) (AD|BC),? (\d+):(\d+):(\d+)/.exec(n);return[a,r,i,o,s,c,l]}function Et(e,t){let n=e.formatToParts(t),r=[];for(let e=0;e<n.length;e++){let{type:t,value:i}=n[e],a=wt[t];t===`era`?r[a]=i:Rn(a)||(r[a]=parseInt(i,10))}return r}var Dt=new Map,Ot=class e extends yt{static create(t){let n=Dt.get(t);return n===void 0&&Dt.set(t,n=new e(t)),n}static resetCache(){Dt.clear(),St.clear()}static isValidSpecifier(e){return this.isValidZone(e)}static isValidZone(e){if(!e)return!1;try{return new Intl.DateTimeFormat(`en-US`,{timeZone:e}).format(),!0}catch{return!1}}constructor(t){super(),this.zoneName=t,this.valid=e.isValidZone(t)}get type(){return`iana`}get name(){return this.zoneName}get isUniversal(){return!1}offsetName(e,{format:t,locale:n}){return ur(e,t,n,this.name)}formatOffset(e,t){return mr(this.offset(e),t)}offset(e){if(!this.valid)return NaN;let t=new Date(e);if(isNaN(t))return NaN;let n=Ct(this.name),[r,i,a,o,s,c,l]=n.formatToParts?Et(n,t):Tt(n,t);o===`BC`&&(r=-Math.abs(r)+1);let u=or({year:r,month:i,day:a,hour:s===24?0:s,minute:c,second:l,millisecond:0}),d=+t,f=d%1e3;return d-=f>=0?f:1e3+f,(u-d)/6e4}equals(e){return e.type===`iana`&&e.name===this.name}get isValid(){return this.valid}},kt={};function At(e,t={}){let n=JSON.stringify([e,t]),r=kt[n];return r||(r=new Intl.ListFormat(e,t),kt[n]=r),r}var jt=new Map;function Mt(e,t={}){let n=JSON.stringify([e,t]),r=jt.get(n);return r===void 0&&(r=new Intl.DateTimeFormat(e,t),jt.set(n,r)),r}var Nt=new Map;function Pt(e,t={}){let n=JSON.stringify([e,t]),r=Nt.get(n);return r===void 0&&(r=new Intl.NumberFormat(e,t),Nt.set(n,r)),r}var Ft=new Map;function It(e,t={}){let{base:n,...r}=t,i=JSON.stringify([e,r]),a=Ft.get(i);return a===void 0&&(a=new Intl.RelativeTimeFormat(e,t),Ft.set(i,a)),a}var Lt=null;function Rt(){return Lt||(Lt=new Intl.DateTimeFormat().resolvedOptions().locale,Lt)}var zt=new Map;function Bt(e){let t=zt.get(e);return t===void 0&&(t=new Intl.DateTimeFormat(e).resolvedOptions(),zt.set(e,t)),t}var Vt=new Map;function Ht(e){let t=Vt.get(e);if(!t){let n=new Intl.Locale(e);t=`getWeekInfo`in n?n.getWeekInfo():n.weekInfo,`minimalDays`in t||(t={...Qt,...t}),Vt.set(e,t)}return t}function Ut(e){let t=e.indexOf(`-x-`);t!==-1&&(e=e.substring(0,t));let n=e.indexOf(`-u-`);if(n===-1)return[e];{let t,r;try{t=Mt(e).resolvedOptions(),r=e}catch{let i=e.substring(0,n);t=Mt(i).resolvedOptions(),r=i}let{numberingSystem:i,calendar:a}=t;return[r,i,a]}}function Wt(e,t,n){return(n||t)&&(e.includes(`-u-`)||(e+=`-u`),n&&(e+=`-ca-${n}`),t&&(e+=`-nu-${t}`)),e}function Gt(e){let t=[];for(let n=1;n<=12;n++){let r=to.utc(2009,n,1);t.push(e(r))}return t}function Kt(e){let t=[];for(let n=1;n<=7;n++){let r=to.utc(2016,11,13+n);t.push(e(r))}return t}function qt(e,t,n,r){let i=e.listingMode();return i===`error`?null:i===`en`?n(t):r(t)}function Jt(e){return e.numberingSystem&&e.numberingSystem!==`latn`?!1:e.numberingSystem===`latn`||!e.locale||e.locale.startsWith(`en`)||Bt(e.locale).numberingSystem===`latn`}var Yt=class{constructor(e,t,n){this.padTo=n.padTo||0,this.floor=n.floor||!1;let{padTo:r,floor:i,...a}=n;if(!t||Object.keys(a).length>0){let t={useGrouping:!1,...n};n.padTo>0&&(t.minimumIntegerDigits=n.padTo),this.inf=Pt(e,t)}}format(e){if(this.inf){let t=this.floor?Math.floor(e):e;return this.inf.format(t)}return Qn(this.floor?Math.floor(e):nr(e,3),this.padTo)}},Xt=class{constructor(e,t,n){this.opts=n,this.originalZone=void 0;let r;if(this.opts.timeZone)this.dt=e;else if(e.zone.type===`fixed`){let t=-1*(e.offset/60),n=t>=0?`Etc/GMT+${t}`:`Etc/GMT${t}`;e.offset!==0&&Ot.create(n).valid?(r=n,this.dt=e):(r=`UTC`,this.dt=e.offset===0?e:e.setZone(`UTC`).plus({minutes:e.offset}),this.originalZone=e.zone)}else e.zone.type===`system`?this.dt=e:e.zone.type===`iana`?(this.dt=e,r=e.zone.name):(r=`UTC`,this.dt=e.setZone(`UTC`).plus({minutes:e.offset}),this.originalZone=e.zone);let i={...this.opts};i.timeZone=i.timeZone||r,this.dtf=Mt(t,i)}format(){return this.originalZone?this.formatToParts().map(({value:e})=>e).join(``):this.dtf.format(this.dt.toJSDate())}formatToParts(){let e=this.dtf.formatToParts(this.dt.toJSDate());return this.originalZone?e.map(e=>{if(e.type===`timeZoneName`){let t=this.originalZone.offsetName(this.dt.ts,{locale:this.dt.locale,format:this.opts.timeZoneName});return{...e,value:t}}return e}):e}resolvedOptions(){return this.dtf.resolvedOptions()}},Zt=class{constructor(e,t,n){this.opts={style:`long`,...n},!t&&Un()&&(this.rtf=It(e,n))}format(e,t){return this.rtf?this.rtf.format(e,t):Nr(t,e,this.opts.numeric,this.opts.style!==`long`)}formatToParts(e,t){return this.rtf?this.rtf.formatToParts(e,t):[]}},Qt={firstDay:1,minimalDays:4,weekend:[6,7]},$t=class e{static fromOpts(t){return e.create(t.locale,t.numberingSystem,t.outputCalendar,t.weekSettings,t.defaultToEN)}static create(t,n,r,i,a=!1){let o=t||bn.defaultLocale,s=o||(a?`en-US`:Rt()),c=n||bn.defaultNumberingSystem,l=r||bn.defaultOutputCalendar,u=Yn(i)||bn.defaultWeekSettings;return new e(s,c,l,u,o)}static resetCache(){Lt=null,jt.clear(),Nt.clear(),Ft.clear(),zt.clear(),Vt.clear()}static fromObject({locale:t,numberingSystem:n,outputCalendar:r,weekSettings:i}={}){return e.create(t,n,r,i)}constructor(e,t,n,r,i){let[a,o,s]=Ut(e);this.locale=a,this.numberingSystem=t||o||null,this.outputCalendar=n||s||null,this.weekSettings=r,this.intl=Wt(this.locale,this.numberingSystem,this.outputCalendar),this.weekdaysCache={format:{},standalone:{}},this.monthsCache={format:{},standalone:{}},this.meridiemCache=null,this.eraCache={},this.specifiedLocale=i,this.fastNumbersCached=null}get fastNumbers(){return this.fastNumbersCached??=Jt(this),this.fastNumbersCached}listingMode(){let e=this.isEnglish(),t=(this.numberingSystem===null||this.numberingSystem===`latn`)&&(this.outputCalendar===null||this.outputCalendar===`gregory`);return e&&t?`en`:`intl`}clone(t){return!t||Object.getOwnPropertyNames(t).length===0?this:e.create(t.locale||this.specifiedLocale,t.numberingSystem||this.numberingSystem,t.outputCalendar||this.outputCalendar,Yn(t.weekSettings)||this.weekSettings,t.defaultToEN||!1)}redefaultToEN(e={}){return this.clone({...e,defaultToEN:!0})}redefaultToSystem(e={}){return this.clone({...e,defaultToEN:!1})}months(e,t=!1){return qt(this,e,yr,()=>{let n=this.intl===`ja`||this.intl.startsWith(`ja-`);t&=!n;let r=t?{month:e,day:`numeric`}:{month:e},i=t?`format`:`standalone`;if(!this.monthsCache[i][e]){let t=n?e=>this.dtFormatter(e,r).format():e=>this.extract(e,r,`month`);this.monthsCache[i][e]=Gt(t)}return this.monthsCache[i][e]})}weekdays(e,t=!1){return qt(this,e,Cr,()=>{let n=t?{weekday:e,year:`numeric`,month:`long`,day:`numeric`}:{weekday:e},r=t?`format`:`standalone`;return this.weekdaysCache[r][e]||(this.weekdaysCache[r][e]=Kt(e=>this.extract(e,n,`weekday`))),this.weekdaysCache[r][e]})}meridiems(){return qt(this,void 0,()=>wr,()=>{if(!this.meridiemCache){let e={hour:`numeric`,hourCycle:`h12`};this.meridiemCache=[to.utc(2016,11,13,9),to.utc(2016,11,13,19)].map(t=>this.extract(t,e,`dayperiod`))}return this.meridiemCache})}eras(e){return qt(this,e,Or,()=>{let t={era:e};return this.eraCache[e]||(this.eraCache[e]=[to.utc(-40,1,1),to.utc(2017,1,1)].map(e=>this.extract(e,t,`era`))),this.eraCache[e]})}extract(e,t,n){let r=this.dtFormatter(e,t).formatToParts().find(e=>e.type.toLowerCase()===n);return r?r.value:null}numberFormatter(e={}){return new Yt(this.intl,e.forceSimple||this.fastNumbers,e)}dtFormatter(e,t={}){return new Xt(e,this.intl,t)}relFormatter(e={}){return new Zt(this.intl,this.isEnglish(),e)}listFormatter(e={}){return At(this.intl,e)}isEnglish(){return this.locale===`en`||this.locale.toLowerCase()===`en-us`||Bt(this.intl).locale.startsWith(`en-us`)}getWeekSettings(){return this.weekSettings?this.weekSettings:Wn()?Ht(this.locale):Qt}getStartOfWeek(){return this.getWeekSettings().firstDay}getMinDaysInFirstWeek(){return this.getWeekSettings().minimalDays}getWeekendDays(){return this.getWeekSettings().weekend}equals(e){return this.locale===e.locale&&this.numberingSystem===e.numberingSystem&&this.outputCalendar===e.outputCalendar}toString(){return`Locale(${this.locale}, ${this.numberingSystem}, ${this.outputCalendar})`}},en=null,tn=class e extends yt{static get utcInstance(){return en===null&&(en=new e(0)),en}static instance(t){return t===0?e.utcInstance:new e(t)}static parseSpecifier(t){if(t){let n=t.match(/^utc(?:([+-]\d{1,2})(?::(\d{2}))?)?$/i);if(n)return new e(dr(n[1],n[2]))}return null}constructor(e){super(),this.fixed=e}get type(){return`fixed`}get name(){return this.fixed===0?`UTC`:`UTC${mr(this.fixed,`narrow`)}`}get ianaName(){return this.fixed===0?`Etc/UTC`:`Etc/GMT${mr(-this.fixed,`narrow`)}`}offsetName(){return this.name}formatOffset(e,t){return mr(this.fixed,t)}get isUniversal(){return!0}offset(){return this.fixed}equals(e){return e.type===`fixed`&&e.fixed===this.fixed}get isValid(){return!0}},nn=class extends yt{constructor(e){super(),this.zoneName=e}get type(){return`invalid`}get name(){return this.zoneName}get isUniversal(){return!1}offsetName(){return null}formatOffset(){return``}offset(){return NaN}equals(){return!1}get isValid(){return!1}};function rn(e,t){if(Rn(e)||e===null)return t;if(e instanceof yt)return e;if(Vn(e)){let n=e.toLowerCase();return n==="default"?t:n===`local`||n===`system`?xt.instance:n===`utc`||n===`gmt`?tn.utcInstance:tn.parseSpecifier(n)||Ot.create(e)}return zn(e)?tn.instance(e):typeof e==`object`&&`offset`in e&&typeof e.offset==`function`?e:new nn(e)}var an={arab:`[٠-٩]`,arabext:`[۰-۹]`,bali:`[᭐-᭙]`,beng:`[০-৯]`,deva:`[०-९]`,fullwide:`[０-９]`,gujr:`[૦-૯]`,hanidec:`[〇|一|二|三|四|五|六|七|八|九]`,khmr:`[០-៩]`,knda:`[೦-೯]`,laoo:`[໐-໙]`,limb:`[᥆-᥏]`,mlym:`[൦-൯]`,mong:`[᠐-᠙]`,mymr:`[၀-၉]`,orya:`[୦-୯]`,tamldec:`[௦-௯]`,telu:`[౦-౯]`,thai:`[๐-๙]`,tibt:`[༠-༩]`,latn:`\\d`},on={arab:[1632,1641],arabext:[1776,1785],bali:[6992,7001],beng:[2534,2543],deva:[2406,2415],fullwide:[65296,65303],gujr:[2790,2799],khmr:[6112,6121],knda:[3302,3311],laoo:[3792,3801],limb:[6470,6479],mlym:[3430,3439],mong:[6160,6169],mymr:[4160,4169],orya:[2918,2927],tamldec:[3046,3055],telu:[3174,3183],thai:[3664,3673],tibt:[3872,3881]},sn=an.hanidec.replace(/[\[|\]]/g,``).split(``);function cn(e){let t=parseInt(e,10);if(isNaN(t)){t=``;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);if(e[n].search(an.hanidec)!==-1)t+=sn.indexOf(e[n]);else for(let e in on){let[n,i]=on[e];r>=n&&r<=i&&(t+=r-n)}}return parseInt(t,10)}return t}var ln=new Map;function un(){ln.clear()}function dn({numberingSystem:e},t=``){let n=e||`latn`,r=ln.get(n);r===void 0&&(r=new Map,ln.set(n,r));let i=r.get(t);return i===void 0&&(i=RegExp(`${an[n]}${t}`),r.set(t,i)),i}var fn=()=>Date.now(),pn=`system`,mn=null,hn=null,gn=null,_n=60,vn,yn=null,bn=class{static get now(){return fn}static set now(e){fn=e}static set defaultZone(e){pn=e}static get defaultZone(){return rn(pn,xt.instance)}static get defaultLocale(){return mn}static set defaultLocale(e){mn=e}static get defaultNumberingSystem(){return hn}static set defaultNumberingSystem(e){hn=e}static get defaultOutputCalendar(){return gn}static set defaultOutputCalendar(e){gn=e}static get defaultWeekSettings(){return yn}static set defaultWeekSettings(e){yn=Yn(e)}static get twoDigitCutoffYear(){return _n}static set twoDigitCutoffYear(e){_n=e%100}static get throwOnInvalid(){return vn}static set throwOnInvalid(e){vn=e}static resetCaches(){$t.resetCache(),Ot.resetCache(),to.resetCache(),un()}},xn=class{constructor(e,t){this.reason=e,this.explanation=t}toMessage(){return this.explanation?`${this.reason}: ${this.explanation}`:this.reason}},Sn=[0,31,59,90,120,151,181,212,243,273,304,334],Cn=[0,31,60,91,121,152,182,213,244,274,305,335];function wn(e,t){return new xn(`unit out of range`,`you specified ${t} (of type ${typeof t}) as a ${e}, which is invalid`)}function Tn(e,t,n){let r=new Date(Date.UTC(e,t-1,n));e<100&&e>=0&&r.setUTCFullYear(r.getUTCFullYear()-1900);let i=r.getUTCDay();return i===0?7:i}function En(e,t,n){return n+(rr(e)?Cn:Sn)[t-1]}function Dn(e,t){let n=rr(e)?Cn:Sn,r=n.findIndex(e=>e<t),i=t-n[r];return{month:r+1,day:i}}function On(e,t){return(e-t+7)%7+1}function kn(e,t=4,n=1){let{year:r,month:i,day:a}=e,o=En(r,i,a),s=On(Tn(r,i,a),n),c=Math.floor((o-s+14-t)/7),l;return c<1?(l=r-1,c=cr(l,t,n)):c>cr(r,t,n)?(l=r+1,c=1):l=r,{weekYear:l,weekNumber:c,weekday:s,...hr(e)}}function An(e,t=4,n=1){let{weekYear:r,weekNumber:i,weekday:a}=e,o=On(Tn(r,1,t),n),s=ir(r),c=i*7+a-o-7+t,l;c<1?(l=r-1,c+=ir(l)):c>s?(l=r+1,c-=ir(r)):l=r;let{month:u,day:d}=Dn(l,c);return{year:l,month:u,day:d,...hr(e)}}function jn(e){let{year:t,month:n,day:r}=e;return{year:t,ordinal:En(t,n,r),...hr(e)}}function Mn(e){let{year:t,ordinal:n}=e,{month:r,day:i}=Dn(t,n);return{year:t,month:r,day:i,...hr(e)}}function Nn(e,t){if(!Rn(e.localWeekday)||!Rn(e.localWeekNumber)||!Rn(e.localWeekYear)){if(!Rn(e.weekday)||!Rn(e.weekNumber)||!Rn(e.weekYear))throw new Ge(`Cannot mix locale-based week fields with ISO-based week fields`);return Rn(e.localWeekday)||(e.weekday=e.localWeekday),Rn(e.localWeekNumber)||(e.weekNumber=e.localWeekNumber),Rn(e.localWeekYear)||(e.weekYear=e.localWeekYear),delete e.localWeekday,delete e.localWeekNumber,delete e.localWeekYear,{minDaysInFirstWeek:t.getMinDaysInFirstWeek(),startOfWeek:t.getStartOfWeek()}}return{minDaysInFirstWeek:4,startOfWeek:1}}function Pn(e,t=4,n=1){let r=Bn(e.weekYear),i=Xn(e.weekNumber,1,cr(e.weekYear,t,n)),a=Xn(e.weekday,1,7);return r?i?!a&&wn(`weekday`,e.weekday):wn(`week`,e.weekNumber):wn(`weekYear`,e.weekYear)}function Fn(e){let t=Bn(e.year),n=Xn(e.ordinal,1,ir(e.year));return t?!n&&wn(`ordinal`,e.ordinal):wn(`year`,e.year)}function In(e){let t=Bn(e.year),n=Xn(e.month,1,12),r=Xn(e.day,1,ar(e.year,e.month));return t?n?!r&&wn(`day`,e.day):wn(`month`,e.month):wn(`year`,e.year)}function Ln(e){let{hour:t,minute:n,second:r,millisecond:i}=e,a=Xn(t,0,23)||t===24&&n===0&&r===0&&i===0,o=Xn(n,0,59),s=Xn(r,0,59),c=Xn(i,0,999);return a?o?s?!c&&wn(`millisecond`,i):wn(`second`,r):wn(`minute`,n):wn(`hour`,t)}function Rn(e){return e===void 0}function zn(e){return typeof e==`number`}function Bn(e){return typeof e==`number`&&e%1==0}function Vn(e){return typeof e==`string`}function Hn(e){return Object.prototype.toString.call(e)===`[object Date]`}function Un(){try{return typeof Intl<`u`&&!!Intl.RelativeTimeFormat}catch{return!1}}function Wn(){try{return typeof Intl<`u`&&!!Intl.Locale&&(`weekInfo`in Intl.Locale.prototype||`getWeekInfo`in Intl.Locale.prototype)}catch{return!1}}function Gn(e){return Array.isArray(e)?e:[e]}function Kn(e,t,n){if(e.length!==0)return e.reduce((e,r)=>{let i=[t(r),r];return e&&n(e[0],i[0])===e[0]?e:i},null)[1]}function qn(e,t){return t.reduce((t,n)=>(t[n]=e[n],t),{})}function Jn(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function Yn(e){if(e==null)return null;if(typeof e!=`object`)throw new qe(`Week settings must be an object`);if(!Xn(e.firstDay,1,7)||!Xn(e.minimalDays,1,7)||!Array.isArray(e.weekend)||e.weekend.some(e=>!Xn(e,1,7)))throw new qe(`Invalid week settings`);return{firstDay:e.firstDay,minimalDays:e.minimalDays,weekend:Array.from(e.weekend)}}function Xn(e,t,n){return Bn(e)&&e>=t&&e<=n}function Zn(e,t){return e-t*Math.floor(e/t)}function Qn(e,t=2){let n=e<0,r;return r=n?`-`+(``+-e).padStart(t,`0`):(``+e).padStart(t,`0`),r}function $n(e){if(!(Rn(e)||e===null||e===``))return parseInt(e,10)}function er(e){if(!(Rn(e)||e===null||e===``))return parseFloat(e)}function tr(e){if(!(Rn(e)||e===null||e===``)){let t=parseFloat(`0.`+e)*1e3;return Math.floor(t)}}function nr(e,t,n=`round`){let r=10**t;switch(n){case`expand`:return e>0?Math.ceil(e*r)/r:Math.floor(e*r)/r;case`trunc`:return Math.trunc(e*r)/r;case`round`:return Math.round(e*r)/r;case`floor`:return Math.floor(e*r)/r;case`ceil`:return Math.ceil(e*r)/r;default:throw RangeError(`Value rounding ${n} is out of range`)}}function rr(e){return e%4==0&&(e%100!=0||e%400==0)}function ir(e){return rr(e)?366:365}function ar(e,t){let n=Zn(t-1,12)+1,r=e+(t-n)/12;return n===2?rr(r)?29:28:[31,null,31,30,31,30,31,31,30,31,30,31][n-1]}function or(e){let t=Date.UTC(e.year,e.month-1,e.day,e.hour,e.minute,e.second,e.millisecond);return e.year<100&&e.year>=0&&(t=new Date(t),t.setUTCFullYear(e.year,e.month-1,e.day)),+t}function sr(e,t,n){return-On(Tn(e,1,t),n)+t-1}function cr(e,t=4,n=1){let r=sr(e,t,n),i=sr(e+1,t,n);return(ir(e)-r+i)/7}function lr(e){return e>99?e:e>bn.twoDigitCutoffYear?1900+e:2e3+e}function ur(e,t,n,r=null){let i=new Date(e),a={hourCycle:`h23`,year:`numeric`,month:`2-digit`,day:`2-digit`,hour:`2-digit`,minute:`2-digit`};r&&(a.timeZone=r);let o={timeZoneName:t,...a},s=new Intl.DateTimeFormat(n,o).formatToParts(i).find(e=>e.type.toLowerCase()===`timezonename`);return s?s.value:null}function dr(e,t){let n=parseInt(e,10);Number.isNaN(n)&&(n=0);let r=parseInt(t,10)||0,i=n<0||Object.is(n,-0)?-r:r;return n*60+i}function fr(e){let t=Number(e);if(typeof e==`boolean`||e===``||!Number.isFinite(t))throw new qe(`Invalid unit value ${e}`);return t}function pr(e,t){let n={};for(let r in e)if(Jn(e,r)){let i=e[r];if(i==null)continue;n[t(r)]=fr(i)}return n}function mr(e,t){let n=Math.trunc(Math.abs(e/60)),r=Math.trunc(Math.abs(e%60)),i=e>=0?`+`:`-`;switch(t){case`short`:return`${i}${Qn(n,2)}:${Qn(r,2)}`;case`narrow`:return`${i}${n}${r>0?`:${r}`:``}`;case`techie`:return`${i}${Qn(n,2)}${Qn(r,2)}`;default:throw RangeError(`Value format ${t} is out of range for property format`)}}function hr(e){return qn(e,[`hour`,`minute`,`second`,`millisecond`])}var gr=[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],_r=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],vr=[`J`,`F`,`M`,`A`,`M`,`J`,`J`,`A`,`S`,`O`,`N`,`D`];function yr(e){switch(e){case`narrow`:return[...vr];case`short`:return[..._r];case`long`:return[...gr];case`numeric`:return[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`];case`2-digit`:return[`01`,`02`,`03`,`04`,`05`,`06`,`07`,`08`,`09`,`10`,`11`,`12`];default:return null}}var br=[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],xr=[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`,`Sun`],Sr=[`M`,`T`,`W`,`T`,`F`,`S`,`S`];function Cr(e){switch(e){case`narrow`:return[...Sr];case`short`:return[...xr];case`long`:return[...br];case`numeric`:return[`1`,`2`,`3`,`4`,`5`,`6`,`7`];default:return null}}var wr=[`AM`,`PM`],Tr=[`Before Christ`,`Anno Domini`],Er=[`BC`,`AD`],Dr=[`B`,`A`];function Or(e){switch(e){case`narrow`:return[...Dr];case`short`:return[...Er];case`long`:return[...Tr];default:return null}}function kr(e){return wr[e.hour<12?0:1]}function Ar(e,t){return Cr(t)[e.weekday-1]}function jr(e,t){return yr(t)[e.month-1]}function Mr(e,t){return Or(t)[e.year<0?0:1]}function Nr(e,t,n=`always`,r=!1){let i={years:[`year`,`yr.`],quarters:[`quarter`,`qtr.`],months:[`month`,`mo.`],weeks:[`week`,`wk.`],days:[`day`,`day`,`days`],hours:[`hour`,`hr.`],minutes:[`minute`,`min.`],seconds:[`second`,`sec.`]},a=[`hours`,`minutes`,`seconds`].indexOf(e)===-1;if(n===`auto`&&a){let n=e===`days`;switch(t){case 1:return n?`tomorrow`:`next ${i[e][0]}`;case-1:return n?`yesterday`:`last ${i[e][0]}`;case 0:return n?`today`:`this ${i[e][0]}`}}let o=Object.is(t,-0)||t<0,s=Math.abs(t),c=s===1,l=i[e],u=r?c?l[1]:l[2]||l[1]:c?i[e][0]:e;return o?`${s} ${u} ago`:`in ${s} ${u}`}function Pr(e,t){let n=``;for(let r of e)r.literal?n+=r.val:n+=t(r.val);return n}var Fr={D:Ze,DD:Qe,DDD:et,DDDD:tt,t:nt,tt:rt,ttt:it,tttt:at,T:ot,TT:st,TTT:ct,TTTT:lt,f:ut,ff:ft,fff:ht,ffff:_t,F:dt,FF:pt,FFF:gt,FFFF:vt},Ir=class e{static create(t,n={}){return new e(t,n)}static parseFormat(e){let t=null,n=``,r=!1,i=[];for(let a=0;a<e.length;a++){let o=e.charAt(a);o===`'`?((n.length>0||r)&&i.push({literal:r||/^\s+$/.test(n),val:n===``?`'`:n}),t=null,n=``,r=!r):r||o===t?n+=o:(n.length>0&&i.push({literal:/^\s+$/.test(n),val:n}),n=o,t=o)}return n.length>0&&i.push({literal:r||/^\s+$/.test(n),val:n}),i}static macroTokenToFormatOpts(e){return Fr[e]}constructor(e,t){this.opts=t,this.loc=e,this.systemLoc=null}formatWithSystemDefault(e,t){return this.systemLoc===null&&(this.systemLoc=this.loc.redefaultToSystem()),this.systemLoc.dtFormatter(e,{...this.opts,...t}).format()}dtFormatter(e,t={}){return this.loc.dtFormatter(e,{...this.opts,...t})}formatDateTime(e,t){return this.dtFormatter(e,t).format()}formatDateTimeParts(e,t){return this.dtFormatter(e,t).formatToParts()}formatInterval(e,t){return this.dtFormatter(e.start,t).dtf.formatRange(e.start.toJSDate(),e.end.toJSDate())}resolvedOptions(e,t){return this.dtFormatter(e,t).resolvedOptions()}num(e,t=0,n=void 0){if(this.opts.forceSimple)return Qn(e,t);let r={...this.opts};return t>0&&(r.padTo=t),n&&(r.signDisplay=n),this.loc.numberFormatter(r).format(e)}formatDateTimeFromString(t,n){let r=this.loc.listingMode()===`en`,i=this.loc.outputCalendar&&this.loc.outputCalendar!==`gregory`,a=(e,n)=>this.loc.extract(t,e,n),o=e=>t.isOffsetFixed&&t.offset===0&&e.allowZ?`Z`:t.isValid?t.zone.formatOffset(t.ts,e.format):``,s=()=>r?kr(t):a({hour:`numeric`,hourCycle:`h12`},`dayperiod`),c=(e,n)=>r?jr(t,e):a(n?{month:e}:{month:e,day:`numeric`},`month`),l=(e,n)=>r?Ar(t,e):a(n?{weekday:e}:{weekday:e,month:`long`,day:`numeric`},`weekday`),u=n=>{let r=e.macroTokenToFormatOpts(n);return r?this.formatWithSystemDefault(t,r):n},d=e=>r?Mr(t,e):a({era:e},`era`);return Pr(e.parseFormat(n),e=>{switch(e){case`S`:return this.num(t.millisecond);case`u`:case`SSS`:return this.num(t.millisecond,3);case`s`:return this.num(t.second);case`ss`:return this.num(t.second,2);case`uu`:return this.num(Math.floor(t.millisecond/10),2);case`uuu`:return this.num(Math.floor(t.millisecond/100));case`m`:return this.num(t.minute);case`mm`:return this.num(t.minute,2);case`h`:return this.num(t.hour%12==0?12:t.hour%12);case`hh`:return this.num(t.hour%12==0?12:t.hour%12,2);case`H`:return this.num(t.hour);case`HH`:return this.num(t.hour,2);case`Z`:return o({format:`narrow`,allowZ:this.opts.allowZ});case`ZZ`:return o({format:`short`,allowZ:this.opts.allowZ});case`ZZZ`:return o({format:`techie`,allowZ:this.opts.allowZ});case`ZZZZ`:return t.zone.offsetName(t.ts,{format:`short`,locale:this.loc.locale});case`ZZZZZ`:return t.zone.offsetName(t.ts,{format:`long`,locale:this.loc.locale});case`z`:return t.zoneName;case`a`:return s();case`d`:return i?a({day:`numeric`},`day`):this.num(t.day);case`dd`:return i?a({day:`2-digit`},`day`):this.num(t.day,2);case`c`:return this.num(t.weekday);case`ccc`:return l(`short`,!0);case`cccc`:return l(`long`,!0);case`ccccc`:return l(`narrow`,!0);case`E`:return this.num(t.weekday);case`EEE`:return l(`short`,!1);case`EEEE`:return l(`long`,!1);case`EEEEE`:return l(`narrow`,!1);case`L`:return i?a({month:`numeric`,day:`numeric`},`month`):this.num(t.month);case`LL`:return i?a({month:`2-digit`,day:`numeric`},`month`):this.num(t.month,2);case`LLL`:return c(`short`,!0);case`LLLL`:return c(`long`,!0);case`LLLLL`:return c(`narrow`,!0);case`M`:return i?a({month:`numeric`},`month`):this.num(t.month);case`MM`:return i?a({month:`2-digit`},`month`):this.num(t.month,2);case`MMM`:return c(`short`,!1);case`MMMM`:return c(`long`,!1);case`MMMMM`:return c(`narrow`,!1);case`y`:return i?a({year:`numeric`},`year`):this.num(t.year);case`yy`:return i?a({year:`2-digit`},`year`):this.num(t.year.toString().slice(-2),2);case`yyyy`:return i?a({year:`numeric`},`year`):this.num(t.year,4);case`yyyyyy`:return i?a({year:`numeric`},`year`):this.num(t.year,6);case`G`:return d(`short`);case`GG`:return d(`long`);case`GGGGG`:return d(`narrow`);case`kk`:return this.num(t.weekYear.toString().slice(-2),2);case`kkkk`:return this.num(t.weekYear,4);case`W`:return this.num(t.weekNumber);case`WW`:return this.num(t.weekNumber,2);case`n`:return this.num(t.localWeekNumber);case`nn`:return this.num(t.localWeekNumber,2);case`ii`:return this.num(t.localWeekYear.toString().slice(-2),2);case`iiii`:return this.num(t.localWeekYear,4);case`o`:return this.num(t.ordinal);case`ooo`:return this.num(t.ordinal,3);case`q`:return this.num(t.quarter);case`qq`:return this.num(t.quarter,2);case`X`:return this.num(Math.floor(t.ts/1e3));case`x`:return this.num(t.ts);default:return u(e)}})}formatDurationFromString(t,n){let r=this.opts.signMode===`negativeLargestOnly`?-1:1,i=e=>{switch(e[0]){case`S`:return`milliseconds`;case`s`:return`seconds`;case`m`:return`minutes`;case`h`:return`hours`;case`d`:return`days`;case`w`:return`weeks`;case`M`:return`months`;case`y`:return`years`;default:return null}},a=(e,t)=>n=>{let a=i(n);if(a){let i=t.isNegativeDuration&&a!==t.largestUnit?r:1,o;return o=this.opts.signMode===`negativeLargestOnly`&&a!==t.largestUnit?`never`:this.opts.signMode===`all`?`always`:`auto`,this.num(e.get(a)*i,n.length,o)}return n},o=e.parseFormat(n),s=o.reduce((e,{literal:t,val:n})=>t?e:e.concat(n),[]),c=t.shiftTo(...s.map(i).filter(e=>e));return Pr(o,a(c,{isNegativeDuration:c<0,largestUnit:Object.keys(c.values)[0]}))}},Lr=/[A-Za-z_+-]{1,256}(?::?\/[A-Za-z0-9_+-]{1,256}(?:\/[A-Za-z0-9_+-]{1,256})?)?/;function Rr(...e){let t=e.reduce((e,t)=>e+t.source,``);return RegExp(`^${t}$`)}function zr(...e){return t=>e.reduce(([e,n,r],i)=>{let[a,o,s]=i(t,r);return[{...e,...a},o||n,s]},[{},null,1]).slice(0,2)}function Br(e,...t){if(e==null)return[null,null];for(let[n,r]of t){let t=n.exec(e);if(t)return r(t)}return[null,null]}function Vr(...e){return(t,n)=>{let r={},i=0;for(;i<e.length;i++)r[e[i]]=$n(t[n+i]);return[r,null,n+i]}}var Hr=/(?:([Zz])|([+-]\d\d)(?::?(\d\d))?)/,Ur=`(?:${Hr.source}?(?:\\[(${Lr.source})\\])?)?`,Wr=/(\d\d)(?::?(\d\d)(?::?(\d\d)(?:[.,](\d{1,30}))?)?)?/,Gr=RegExp(`${Wr.source}${Ur}`),Kr=RegExp(`(?:[Tt]${Gr.source})?`),qr=/([+-]\d{6}|\d{4})(?:-?(\d\d)(?:-?(\d\d))?)?/,Jr=/(\d{4})-?W(\d\d)(?:-?(\d))?/,Yr=/(\d{4})-?(\d{3})/,Xr=Vr(`weekYear`,`weekNumber`,`weekDay`),Zr=Vr(`year`,`ordinal`),Qr=/(\d{4})-(\d\d)-(\d\d)/,$r=RegExp(`${Wr.source} ?(?:${Hr.source}|(${Lr.source}))?`),ei=RegExp(`(?: ${$r.source})?`);function ti(e,t,n){let r=e[t];return Rn(r)?n:$n(r)}function ni(e,t){return[{year:ti(e,t),month:ti(e,t+1,1),day:ti(e,t+2,1)},null,t+3]}function ri(e,t){return[{hours:ti(e,t,0),minutes:ti(e,t+1,0),seconds:ti(e,t+2,0),milliseconds:tr(e[t+3])},null,t+4]}function ii(e,t){let n=!e[t]&&!e[t+1],r=dr(e[t+1],e[t+2]);return[{},n?null:tn.instance(r),t+3]}function ai(e,t){return[{},e[t]?Ot.create(e[t]):null,t+1]}var oi=RegExp(`^T?${Wr.source}$`),si=/^-?P(?:(?:(-?\d{1,20}(?:\.\d{1,20})?)Y)?(?:(-?\d{1,20}(?:\.\d{1,20})?)M)?(?:(-?\d{1,20}(?:\.\d{1,20})?)W)?(?:(-?\d{1,20}(?:\.\d{1,20})?)D)?(?:T(?:(-?\d{1,20}(?:\.\d{1,20})?)H)?(?:(-?\d{1,20}(?:\.\d{1,20})?)M)?(?:(-?\d{1,20})(?:[.,](-?\d{1,20}))?S)?)?)$/;function ci(e){let[t,n,r,i,a,o,s,c,l]=e,u=t[0]===`-`,d=c&&c[0]===`-`,f=(e,t=!1)=>e!==void 0&&(t||e&&u)?-e:e;return[{years:f(er(n)),months:f(er(r)),weeks:f(er(i)),days:f(er(a)),hours:f(er(o)),minutes:f(er(s)),seconds:f(er(c),c===`-0`),milliseconds:f(tr(l),d)}]}var li={GMT:0,EDT:-240,EST:-300,CDT:-300,CST:-360,MDT:-360,MST:-420,PDT:-420,PST:-480};function ui(e,t,n,r,i,a,o){let s={year:t.length===2?lr($n(t)):$n(t),month:_r.indexOf(n)+1,day:$n(r),hour:$n(i),minute:$n(a)};return o&&(s.second=$n(o)),e&&(s.weekday=e.length>3?br.indexOf(e)+1:xr.indexOf(e)+1),s}var di=/^(?:(Mon|Tue|Wed|Thu|Fri|Sat|Sun),\s)?(\d{1,2})\s(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s(\d{2,4})\s(\d\d):(\d\d)(?::(\d\d))?\s(?:(UT|GMT|[ECMP][SD]T)|([Zz])|(?:([+-]\d\d)(\d\d)))$/;function fi(e){let[,t,n,r,i,a,o,s,c,l,u,d]=e,f=ui(t,i,r,n,a,o,s),p;return p=c?li[c]:l?0:dr(u,d),[f,new tn(p)]}function pi(e){return e.replace(/\([^()]*\)|[\n\t]/g,` `).replace(/(\s\s+)/g,` `).trim()}var mi=/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), (\d\d) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4}) (\d\d):(\d\d):(\d\d) GMT$/,hi=/^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), (\d\d)-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-(\d\d) (\d\d):(\d\d):(\d\d) GMT$/,gi=/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ( \d|\d\d) (\d\d):(\d\d):(\d\d) (\d{4})$/;function _i(e){let[,t,n,r,i,a,o,s]=e;return[ui(t,i,r,n,a,o,s),tn.utcInstance]}function vi(e){let[,t,n,r,i,a,o,s]=e;return[ui(t,s,n,r,i,a,o),tn.utcInstance]}var yi=Rr(qr,Kr),bi=Rr(Jr,Kr),xi=Rr(Yr,Kr),Si=Rr(Gr),Ci=zr(ni,ri,ii,ai),wi=zr(Xr,ri,ii,ai),Ti=zr(Zr,ri,ii,ai),Ei=zr(ri,ii,ai);function Di(e){return Br(e,[yi,Ci],[bi,wi],[xi,Ti],[Si,Ei])}function Oi(e){return Br(pi(e),[di,fi])}function ki(e){return Br(e,[mi,_i],[hi,_i],[gi,vi])}function Ai(e){return Br(e,[si,ci])}var ji=zr(ri);function Mi(e){return Br(e,[oi,ji])}var Ni=Rr(Qr,ei),Pi=Rr($r),Fi=zr(ri,ii,ai);function Ii(e){return Br(e,[Ni,Ci],[Pi,Fi])}var Li=`Invalid Duration`,Ri={weeks:{days:7,hours:168,minutes:10080,seconds:604800,milliseconds:6048e5},days:{hours:24,minutes:1440,seconds:86400,milliseconds:864e5},hours:{minutes:60,seconds:3600,milliseconds:36e5},minutes:{seconds:60,milliseconds:6e4},seconds:{milliseconds:1e3}},zi={years:{quarters:4,months:12,weeks:52,days:365,hours:8760,minutes:525600,seconds:31536e3,milliseconds:31536e6},quarters:{months:3,weeks:13,days:91,hours:2184,minutes:131040,seconds:7862400,milliseconds:78624e5},months:{weeks:4,days:30,hours:720,minutes:43200,seconds:2592e3,milliseconds:2592e6},...Ri},Bi=365.2425,Vi=30.436875,Hi={years:{quarters:4,months:12,weeks:Bi/7,days:Bi,hours:Bi*24,minutes:Bi*24*60,seconds:Bi*24*60*60,milliseconds:Bi*24*60*60*1e3},quarters:{months:3,weeks:Bi/28,days:Bi/4,hours:Bi*24/4,minutes:Bi*24*60/4,seconds:Bi*24*60*60/4,milliseconds:Bi*24*60*60*1e3/4},months:{weeks:Vi/7,days:Vi,hours:Vi*24,minutes:Vi*24*60,seconds:Vi*24*60*60,milliseconds:Vi*24*60*60*1e3},...Ri},Ui=[`years`,`quarters`,`months`,`weeks`,`days`,`hours`,`minutes`,`seconds`,`milliseconds`],Wi=Ui.slice(0).reverse();function Gi(e,t,n=!1){return new Yi({values:n?t.values:{...e.values,...t.values||{}},loc:e.loc.clone(t.loc),conversionAccuracy:t.conversionAccuracy||e.conversionAccuracy,matrix:t.matrix||e.matrix})}function Ki(e,t){let n=t.milliseconds??0;for(let r of Wi.slice(1))t[r]&&(n+=t[r]*e[r].milliseconds);return n}function qi(e,t){let n=Ki(e,t)<0?-1:1;Ui.reduceRight((r,i)=>{if(Rn(t[i]))return r;if(r){let a=t[r]*n,o=e[i][r],s=Math.floor(a/o);t[i]+=s*n,t[r]-=s*o*n}return i},null),Ui.reduce((n,r)=>{if(Rn(t[r]))return n;if(n){let i=t[n]%1;t[n]-=i,t[r]+=i*e[n][r]}return r},null)}function Ji(e){let t={};for(let[n,r]of Object.entries(e))r!==0&&(t[n]=r);return t}var Yi=class e{constructor(e){let t=e.conversionAccuracy===`longterm`||!1,n=t?Hi:zi;e.matrix&&(n=e.matrix),this.values=e.values,this.loc=e.loc||$t.create(),this.conversionAccuracy=t?`longterm`:`casual`,this.invalid=e.invalid||null,this.matrix=n,this.isLuxonDuration=!0}static fromMillis(t,n){return e.fromObject({milliseconds:t},n)}static fromObject(t,n={}){if(typeof t!=`object`||!t)throw new qe(`Duration.fromObject: argument expected to be an object, got ${t===null?`null`:typeof t}`);return new e({values:pr(t,e.normalizeUnit),loc:$t.fromObject(n),conversionAccuracy:n.conversionAccuracy,matrix:n.matrix})}static fromDurationLike(t){if(zn(t))return e.fromMillis(t);if(e.isDuration(t))return t;if(typeof t==`object`)return e.fromObject(t);throw new qe(`Unknown duration argument ${t} of type ${typeof t}`)}static fromISO(t,n){let[r]=Ai(t);return r?e.fromObject(r,n):e.invalid(`unparsable`,`the input "${t}" can't be parsed as ISO 8601`)}static fromISOTime(t,n){let[r]=Mi(t);return r?e.fromObject(r,n):e.invalid(`unparsable`,`the input "${t}" can't be parsed as ISO 8601`)}static invalid(t,n=null){if(!t)throw new qe(`need to specify a reason the Duration is invalid`);let r=t instanceof xn?t:new xn(t,n);if(bn.throwOnInvalid)throw new We(r);return new e({invalid:r})}static normalizeUnit(e){let t={year:`years`,years:`years`,quarter:`quarters`,quarters:`quarters`,month:`months`,months:`months`,week:`weeks`,weeks:`weeks`,day:`days`,days:`days`,hour:`hours`,hours:`hours`,minute:`minutes`,minutes:`minutes`,second:`seconds`,seconds:`seconds`,millisecond:`milliseconds`,milliseconds:`milliseconds`}[e&&e.toLowerCase()];if(!t)throw new Ke(e);return t}static isDuration(e){return e&&e.isLuxonDuration||!1}get locale(){return this.isValid?this.loc.locale:null}get numberingSystem(){return this.isValid?this.loc.numberingSystem:null}toFormat(e,t={}){let n={...t,floor:t.round!==!1&&t.floor!==!1};return this.isValid?Ir.create(this.loc,n).formatDurationFromString(this,e):Li}toHuman(e={}){if(!this.isValid)return Li;let t=e.showZeros!==!1,n=Ui.map(n=>{let r=this.values[n];return Rn(r)||r===0&&!t?null:this.loc.numberFormatter({style:`unit`,unitDisplay:`long`,...e,unit:n.slice(0,-1)}).format(r)}).filter(e=>e);return this.loc.listFormatter({type:`conjunction`,style:e.listStyle||`narrow`,...e}).format(n)}toObject(){return this.isValid?{...this.values}:{}}toISO(){if(!this.isValid)return null;let e=`P`;return this.years!==0&&(e+=this.years+`Y`),(this.months!==0||this.quarters!==0)&&(e+=this.months+this.quarters*3+`M`),this.weeks!==0&&(e+=this.weeks+`W`),this.days!==0&&(e+=this.days+`D`),(this.hours!==0||this.minutes!==0||this.seconds!==0||this.milliseconds!==0)&&(e+=`T`),this.hours!==0&&(e+=this.hours+`H`),this.minutes!==0&&(e+=this.minutes+`M`),(this.seconds!==0||this.milliseconds!==0)&&(e+=nr(this.seconds+this.milliseconds/1e3,3)+`S`),e===`P`&&(e+=`T0S`),e}toISOTime(e={}){if(!this.isValid)return null;let t=this.toMillis();return t<0||t>=864e5?null:(e={suppressMilliseconds:!1,suppressSeconds:!1,includePrefix:!1,format:`extended`,...e,includeOffset:!1},to.fromMillis(t,{zone:`UTC`}).toISOTime(e))}toJSON(){return this.toISO()}toString(){return this.toISO()}[Symbol.for(`nodejs.util.inspect.custom`)](){return this.isValid?`Duration { values: ${JSON.stringify(this.values)} }`:`Duration { Invalid, reason: ${this.invalidReason} }`}toMillis(){return this.isValid?Ki(this.matrix,this.values):NaN}valueOf(){return this.toMillis()}plus(t){if(!this.isValid)return this;let n=e.fromDurationLike(t),r={};for(let e of Ui)(Jn(n.values,e)||Jn(this.values,e))&&(r[e]=n.get(e)+this.get(e));return Gi(this,{values:r},!0)}minus(t){if(!this.isValid)return this;let n=e.fromDurationLike(t);return this.plus(n.negate())}mapUnits(e){if(!this.isValid)return this;let t={};for(let n of Object.keys(this.values))t[n]=fr(e(this.values[n],n));return Gi(this,{values:t},!0)}get(t){return this[e.normalizeUnit(t)]}set(t){if(!this.isValid)return this;let n={...this.values,...pr(t,e.normalizeUnit)};return Gi(this,{values:n})}reconfigure({locale:e,numberingSystem:t,conversionAccuracy:n,matrix:r}={}){let i={loc:this.loc.clone({locale:e,numberingSystem:t}),matrix:r,conversionAccuracy:n};return Gi(this,i)}as(e){return this.isValid?this.shiftTo(e).get(e):NaN}normalize(){if(!this.isValid)return this;let e=this.toObject();return qi(this.matrix,e),Gi(this,{values:e},!0)}rescale(){if(!this.isValid)return this;let e=Ji(this.normalize().shiftToAll().toObject());return Gi(this,{values:e},!0)}shiftTo(...t){if(!this.isValid||t.length===0)return this;t=t.map(t=>e.normalizeUnit(t));let n={},r={},i=this.toObject(),a;for(let e of Ui)if(t.indexOf(e)>=0){a=e;let t=0;for(let n in r)t+=this.matrix[n][e]*r[n],r[n]=0;zn(i[e])&&(t+=i[e]);let o=Math.trunc(t);n[e]=o,r[e]=(t*1e3-o*1e3)/1e3}else zn(i[e])&&(r[e]=i[e]);for(let e in r)r[e]!==0&&(n[a]+=e===a?r[e]:r[e]/this.matrix[a][e]);return qi(this.matrix,n),Gi(this,{values:n},!0)}shiftToAll(){return this.isValid?this.shiftTo(`years`,`months`,`weeks`,`days`,`hours`,`minutes`,`seconds`,`milliseconds`):this}negate(){if(!this.isValid)return this;let e={};for(let t of Object.keys(this.values))e[t]=this.values[t]===0?0:-this.values[t];return Gi(this,{values:e},!0)}removeZeros(){if(!this.isValid)return this;let e=Ji(this.values);return Gi(this,{values:e},!0)}get years(){return this.isValid?this.values.years||0:NaN}get quarters(){return this.isValid?this.values.quarters||0:NaN}get months(){return this.isValid?this.values.months||0:NaN}get weeks(){return this.isValid?this.values.weeks||0:NaN}get days(){return this.isValid?this.values.days||0:NaN}get hours(){return this.isValid?this.values.hours||0:NaN}get minutes(){return this.isValid?this.values.minutes||0:NaN}get seconds(){return this.isValid?this.values.seconds||0:NaN}get milliseconds(){return this.isValid?this.values.milliseconds||0:NaN}get isValid(){return this.invalid===null}get invalidReason(){return this.invalid?this.invalid.reason:null}get invalidExplanation(){return this.invalid?this.invalid.explanation:null}equals(e){if(!this.isValid||!e.isValid||!this.loc.equals(e.loc))return!1;function t(e,t){return e===void 0||e===0?t===void 0||t===0:e===t}for(let n of Ui)if(!t(this.values[n],e.values[n]))return!1;return!0}},Xi=`Invalid Interval`;function Zi(e,t){return!e||!e.isValid?Qi.invalid(`missing or invalid start`):!t||!t.isValid?Qi.invalid(`missing or invalid end`):t<e?Qi.invalid(`end before start`,`The end of an interval must be after its start, but you had start=${e.toISO()} and end=${t.toISO()}`):null}var Qi=class e{constructor(e){this.s=e.start,this.e=e.end,this.invalid=e.invalid||null,this.isLuxonInterval=!0}static invalid(t,n=null){if(!t)throw new qe(`need to specify a reason the Interval is invalid`);let r=t instanceof xn?t:new xn(t,n);if(bn.throwOnInvalid)throw new Ue(r);return new e({invalid:r})}static fromDateTimes(t,n){let r=no(t),i=no(n);return Zi(r,i)??new e({start:r,end:i})}static after(t,n){let r=Yi.fromDurationLike(n),i=no(t);return e.fromDateTimes(i,i.plus(r))}static before(t,n){let r=Yi.fromDurationLike(n),i=no(t);return e.fromDateTimes(i.minus(r),i)}static fromISO(t,n){let[r,i]=(t||``).split(`/`,2);if(r&&i){let t,a;try{t=to.fromISO(r,n),a=t.isValid}catch{a=!1}let o,s;try{o=to.fromISO(i,n),s=o.isValid}catch{s=!1}if(a&&s)return e.fromDateTimes(t,o);if(a){let r=Yi.fromISO(i,n);if(r.isValid)return e.after(t,r)}else if(s){let t=Yi.fromISO(r,n);if(t.isValid)return e.before(o,t)}}return e.invalid(`unparsable`,`the input "${t}" can't be parsed as ISO 8601`)}static isInterval(e){return e&&e.isLuxonInterval||!1}get start(){return this.isValid?this.s:null}get end(){return this.isValid?this.e:null}get lastDateTime(){return this.isValid&&this.e?this.e.minus(1):null}get isValid(){return this.invalidReason===null}get invalidReason(){return this.invalid?this.invalid.reason:null}get invalidExplanation(){return this.invalid?this.invalid.explanation:null}length(e=`milliseconds`){return this.isValid?this.toDuration(e).get(e):NaN}count(e=`milliseconds`,t){if(!this.isValid)return NaN;let n=this.start.startOf(e,t),r;return r=t?.useLocaleWeeks?this.end.reconfigure({locale:n.locale}):this.end,r=r.startOf(e,t),Math.floor(r.diff(n,e).get(e))+(r.valueOf()!==this.end.valueOf())}hasSame(e){return this.isValid?this.isEmpty()||this.e.minus(1).hasSame(this.s,e):!1}isEmpty(){return this.s.valueOf()===this.e.valueOf()}isAfter(e){return this.isValid?this.s>e:!1}isBefore(e){return this.isValid?this.e<=e:!1}contains(e){return this.isValid?this.s<=e&&this.e>e:!1}set({start:t,end:n}={}){return this.isValid?e.fromDateTimes(t||this.s,n||this.e):this}splitAt(...t){if(!this.isValid)return[];let n=t.map(no).filter(e=>this.contains(e)).sort((e,t)=>e.toMillis()-t.toMillis()),r=[],{s:i}=this,a=0;for(;i<this.e;){let t=n[a]||this.e,o=+t>+this.e?this.e:t;r.push(e.fromDateTimes(i,o)),i=o,a+=1}return r}splitBy(t){let n=Yi.fromDurationLike(t);if(!this.isValid||!n.isValid||n.as(`milliseconds`)===0)return[];let{s:r}=this,i=1,a,o=[];for(;r<this.e;){let t=this.start.plus(n.mapUnits(e=>e*i));a=+t>+this.e?this.e:t,o.push(e.fromDateTimes(r,a)),r=a,i+=1}return o}divideEqually(e){return this.isValid?this.splitBy(this.length()/e).slice(0,e):[]}overlaps(e){return this.e>e.s&&this.s<e.e}abutsStart(e){return this.isValid?+this.e==+e.s:!1}abutsEnd(e){return this.isValid?+e.e==+this.s:!1}engulfs(e){return this.isValid?this.s<=e.s&&this.e>=e.e:!1}equals(e){return!this.isValid||!e.isValid?!1:this.s.equals(e.s)&&this.e.equals(e.e)}intersection(t){if(!this.isValid)return this;let n=this.s>t.s?this.s:t.s,r=this.e<t.e?this.e:t.e;return n>=r?null:e.fromDateTimes(n,r)}union(t){if(!this.isValid)return this;let n=this.s<t.s?this.s:t.s,r=this.e>t.e?this.e:t.e;return e.fromDateTimes(n,r)}static merge(e){let[t,n]=e.sort((e,t)=>e.s-t.s).reduce(([e,t],n)=>t?t.overlaps(n)||t.abutsStart(n)?[e,t.union(n)]:[e.concat([t]),n]:[e,n],[[],null]);return n&&t.push(n),t}static xor(t){let n=null,r=0,i=[],a=t.map(e=>[{time:e.s,type:`s`},{time:e.e,type:`e`}]),o=Array.prototype.concat(...a).sort((e,t)=>e.time-t.time);for(let t of o)r+=t.type===`s`?1:-1,r===1?n=t.time:(n&&+n!=+t.time&&i.push(e.fromDateTimes(n,t.time)),n=null);return e.merge(i)}difference(...t){return e.xor([this].concat(t)).map(e=>this.intersection(e)).filter(e=>e&&!e.isEmpty())}toString(){return this.isValid?`[${this.s.toISO()} – ${this.e.toISO()})`:Xi}[Symbol.for(`nodejs.util.inspect.custom`)](){return this.isValid?`Interval { start: ${this.s.toISO()}, end: ${this.e.toISO()} }`:`Interval { Invalid, reason: ${this.invalidReason} }`}toLocaleString(e=Ze,t={}){return this.isValid?Ir.create(this.s.loc.clone(t),e).formatInterval(this):Xi}toISO(e){return this.isValid?`${this.s.toISO(e)}/${this.e.toISO(e)}`:Xi}toISODate(){return this.isValid?`${this.s.toISODate()}/${this.e.toISODate()}`:Xi}toISOTime(e){return this.isValid?`${this.s.toISOTime(e)}/${this.e.toISOTime(e)}`:Xi}toFormat(e,{separator:t=` – `}={}){return this.isValid?`${this.s.toFormat(e)}${t}${this.e.toFormat(e)}`:Xi}toDuration(e,t){return this.isValid?this.e.diff(this.s,e,t):Yi.invalid(this.invalidReason)}mapEndpoints(t){return e.fromDateTimes(t(this.s),t(this.e))}},$i=class{static hasDST(e=bn.defaultZone){let t=to.now().setZone(e).set({month:12});return!e.isUniversal&&t.offset!==t.set({month:6}).offset}static isValidIANAZone(e){return Ot.isValidZone(e)}static normalizeZone(e){return rn(e,bn.defaultZone)}static getStartOfWeek({locale:e=null,locObj:t=null}={}){return(t||$t.create(e)).getStartOfWeek()}static getMinimumDaysInFirstWeek({locale:e=null,locObj:t=null}={}){return(t||$t.create(e)).getMinDaysInFirstWeek()}static getWeekendWeekdays({locale:e=null,locObj:t=null}={}){return(t||$t.create(e)).getWeekendDays().slice()}static months(e=`long`,{locale:t=null,numberingSystem:n=null,locObj:r=null,outputCalendar:i=`gregory`}={}){return(r||$t.create(t,n,i)).months(e)}static monthsFormat(e=`long`,{locale:t=null,numberingSystem:n=null,locObj:r=null,outputCalendar:i=`gregory`}={}){return(r||$t.create(t,n,i)).months(e,!0)}static weekdays(e=`long`,{locale:t=null,numberingSystem:n=null,locObj:r=null}={}){return(r||$t.create(t,n,null)).weekdays(e)}static weekdaysFormat(e=`long`,{locale:t=null,numberingSystem:n=null,locObj:r=null}={}){return(r||$t.create(t,n,null)).weekdays(e,!0)}static meridiems({locale:e=null}={}){return $t.create(e).meridiems()}static eras(e=`short`,{locale:t=null}={}){return $t.create(t,null,`gregory`).eras(e)}static features(){return{relative:Un(),localeWeek:Wn()}}};function ea(e,t){let n=e=>e.toUTC(0,{keepLocalTime:!0}).startOf(`day`).valueOf(),r=n(t)-n(e);return Math.floor(Yi.fromMillis(r).as(`days`))}function ta(e,t,n){let r=[[`years`,(e,t)=>t.year-e.year],[`quarters`,(e,t)=>t.quarter-e.quarter+(t.year-e.year)*4],[`months`,(e,t)=>t.month-e.month+(t.year-e.year)*12],[`weeks`,(e,t)=>{let n=ea(e,t);return(n-n%7)/7}],[`days`,ea]],i={},a=e,o,s;for(let[c,l]of r)n.indexOf(c)>=0&&(o=c,i[c]=l(e,t),s=a.plus(i),s>t?(i[c]--,e=a.plus(i),e>t&&(s=e,i[c]--,e=a.plus(i))):e=s);return[e,i,s,o]}function na(e,t,n,r){let[i,a,o,s]=ta(e,t,n),c=t-i,l=n.filter(e=>[`hours`,`minutes`,`seconds`,`milliseconds`].indexOf(e)>=0);l.length===0&&(o<t&&(o=i.plus({[s]:1})),o!==i&&(a[s]=(a[s]||0)+c/(o-i)));let u=Yi.fromObject(a,r);return l.length>0?Yi.fromMillis(c,r).shiftTo(...l).plus(u):u}var ra=`missing Intl.DateTimeFormat.formatToParts support`;function ia(e,t=e=>e){return{regex:e,deser:([e])=>t(cn(e))}}var aa=`[ \xA0]`,oa=new RegExp(aa,`g`);function sa(e){return e.replace(/\./g,`\\.?`).replace(oa,aa)}function ca(e){return e.replace(/\./g,``).replace(oa,` `).toLowerCase()}function la(e,t){return e===null?null:{regex:RegExp(e.map(sa).join(`|`)),deser:([n])=>e.findIndex(e=>ca(n)===ca(e))+t}}function ua(e,t){return{regex:e,deser:([,e,t])=>dr(e,t),groups:t}}function da(e){return{regex:e,deser:([e])=>e}}function fa(e){return e.replace(/[\-\[\]{}()*+?.,\\\^$|#\s]/g,`\\$&`)}function pa(e,t){let n=dn(t),r=dn(t,`{2}`),i=dn(t,`{3}`),a=dn(t,`{4}`),o=dn(t,`{6}`),s=dn(t,`{1,2}`),c=dn(t,`{1,3}`),l=dn(t,`{1,6}`),u=dn(t,`{1,9}`),d=dn(t,`{2,4}`),f=dn(t,`{4,6}`),p=e=>({regex:RegExp(fa(e.val)),deser:([e])=>e,literal:!0}),m=(m=>{if(e.literal)return p(m);switch(m.val){case`G`:return la(t.eras(`short`),0);case`GG`:return la(t.eras(`long`),0);case`y`:return ia(l);case`yy`:return ia(d,lr);case`yyyy`:return ia(a);case`yyyyy`:return ia(f);case`yyyyyy`:return ia(o);case`M`:return ia(s);case`MM`:return ia(r);case`MMM`:return la(t.months(`short`,!0),1);case`MMMM`:return la(t.months(`long`,!0),1);case`L`:return ia(s);case`LL`:return ia(r);case`LLL`:return la(t.months(`short`,!1),1);case`LLLL`:return la(t.months(`long`,!1),1);case`d`:return ia(s);case`dd`:return ia(r);case`o`:return ia(c);case`ooo`:return ia(i);case`HH`:return ia(r);case`H`:return ia(s);case`hh`:return ia(r);case`h`:return ia(s);case`mm`:return ia(r);case`m`:case`q`:return ia(s);case`qq`:return ia(r);case`s`:return ia(s);case`ss`:return ia(r);case`S`:return ia(c);case`SSS`:return ia(i);case`u`:return da(u);case`uu`:return da(s);case`uuu`:return ia(n);case`a`:return la(t.meridiems(),0);case`kkkk`:return ia(a);case`kk`:return ia(d,lr);case`W`:return ia(s);case`WW`:return ia(r);case`E`:case`c`:return ia(n);case`EEE`:return la(t.weekdays(`short`,!1),1);case`EEEE`:return la(t.weekdays(`long`,!1),1);case`ccc`:return la(t.weekdays(`short`,!0),1);case`cccc`:return la(t.weekdays(`long`,!0),1);case`Z`:case`ZZ`:return ua(RegExp(`([+-]${s.source})(?::(${r.source}))?`),2);case`ZZZ`:return ua(RegExp(`([+-]${s.source})(${r.source})?`),2);case`z`:return da(/[a-z_+-/]{1,256}?/i);case` `:return da(/[^\S\n\r]/);default:return p(m)}})(e)||{invalidReason:ra};return m.token=e,m}var ma={year:{"2-digit":`yy`,numeric:`yyyyy`},month:{numeric:`M`,"2-digit":`MM`,short:`MMM`,long:`MMMM`},day:{numeric:`d`,"2-digit":`dd`},weekday:{short:`EEE`,long:`EEEE`},dayperiod:`a`,dayPeriod:`a`,hour12:{numeric:`h`,"2-digit":`hh`},hour24:{numeric:`H`,"2-digit":`HH`},minute:{numeric:`m`,"2-digit":`mm`},second:{numeric:`s`,"2-digit":`ss`},timeZoneName:{long:`ZZZZZ`,short:`ZZZ`}};function ha(e,t,n){let{type:r,value:i}=e;if(r===`literal`){let e=/^\s+$/.test(i);return{literal:!e,val:e?` `:i}}let a=t[r],o=r;r===`hour`&&(o=t.hour12==null?t.hourCycle==null?n.hour12?`hour12`:`hour24`:t.hourCycle===`h11`||t.hourCycle===`h12`?`hour12`:`hour24`:t.hour12?`hour12`:`hour24`);let s=ma[o];if(typeof s==`object`&&(s=s[a]),s)return{literal:!1,val:s}}function ga(e){return[`^${e.map(e=>e.regex).reduce((e,t)=>`${e}(${t.source})`,``)}$`,e]}function _a(e,t,n){let r=e.match(t);if(r){let e={},t=1;for(let i in n)if(Jn(n,i)){let a=n[i],o=a.groups?a.groups+1:1;!a.literal&&a.token&&(e[a.token.val[0]]=a.deser(r.slice(t,t+o))),t+=o}return[r,e]}return[r,{}]}function va(e){let t=e=>{switch(e){case`S`:return`millisecond`;case`s`:return`second`;case`m`:return`minute`;case`h`:case`H`:return`hour`;case`d`:return`day`;case`o`:return`ordinal`;case`L`:case`M`:return`month`;case`y`:return`year`;case`E`:case`c`:return`weekday`;case`W`:return`weekNumber`;case`k`:return`weekYear`;case`q`:return`quarter`;default:return null}},n=null,r;return Rn(e.z)||(n=Ot.create(e.z)),Rn(e.Z)||(n||=new tn(e.Z),r=e.Z),Rn(e.q)||(e.M=(e.q-1)*3+1),Rn(e.h)||(e.h<12&&e.a===1?e.h+=12:e.h===12&&e.a===0&&(e.h=0)),e.G===0&&e.y&&(e.y=-e.y),Rn(e.u)||(e.S=tr(e.u)),[Object.keys(e).reduce((n,r)=>{let i=t(r);return i&&(n[i]=e[r]),n},{}),n,r]}var ya=null;function ba(){return ya||=to.fromMillis(0x16a2e5618e3),ya}function xa(e,t){if(e.literal)return e;let n=Ea(Ir.macroTokenToFormatOpts(e.val),t);return n==null||n.includes(void 0)?e:n}function Sa(e,t){return Array.prototype.concat(...e.map(e=>xa(e,t)))}var Ca=class{constructor(e,t){if(this.locale=e,this.format=t,this.tokens=Sa(Ir.parseFormat(t),e),this.units=this.tokens.map(t=>pa(t,e)),this.disqualifyingUnit=this.units.find(e=>e.invalidReason),!this.disqualifyingUnit){let[e,t]=ga(this.units);this.regex=RegExp(e,`i`),this.handlers=t}}explainFromTokens(e){if(this.isValid){let[t,n]=_a(e,this.regex,this.handlers),[r,i,a]=n?va(n):[null,null,void 0];if(Jn(n,`a`)&&Jn(n,`H`))throw new Ge(`Can't include meridiem when specifying 24-hour format`);return{input:e,tokens:this.tokens,regex:this.regex,rawMatches:t,matches:n,result:r,zone:i,specificOffset:a}}return{input:e,tokens:this.tokens,invalidReason:this.invalidReason}}get isValid(){return!this.disqualifyingUnit}get invalidReason(){return this.disqualifyingUnit?this.disqualifyingUnit.invalidReason:null}};function wa(e,t,n){return new Ca(e,n).explainFromTokens(t)}function Ta(e,t,n){let{result:r,zone:i,specificOffset:a,invalidReason:o}=wa(e,t,n);return[r,i,a,o]}function Ea(e,t){if(!e)return null;let n=Ir.create(t,e).dtFormatter(ba()),r=n.formatToParts(),i=n.resolvedOptions();return r.map(t=>ha(t,e,i))}var Da=`Invalid DateTime`,Oa=864e13;function ka(e){return new xn(`unsupported zone`,`the zone "${e.name}" is not supported`)}function Aa(e){return e.weekData===null&&(e.weekData=kn(e.c)),e.weekData}function ja(e){return e.localWeekData===null&&(e.localWeekData=kn(e.c,e.loc.getMinDaysInFirstWeek(),e.loc.getStartOfWeek())),e.localWeekData}function Ma(e,t){let n={ts:e.ts,zone:e.zone,c:e.c,o:e.o,loc:e.loc,invalid:e.invalid};return new to({...n,...t,old:n})}function Na(e,t,n){let r=e-t*60*1e3,i=n.offset(r);if(t===i)return[r,t];r-=(i-t)*60*1e3;let a=n.offset(r);return i===a?[r,i]:[e-Math.min(i,a)*60*1e3,Math.max(i,a)]}function Pa(e,t){e+=t*60*1e3;let n=new Date(e);return{year:n.getUTCFullYear(),month:n.getUTCMonth()+1,day:n.getUTCDate(),hour:n.getUTCHours(),minute:n.getUTCMinutes(),second:n.getUTCSeconds(),millisecond:n.getUTCMilliseconds()}}function Fa(e,t,n){return Na(or(e),t,n)}function Ia(e,t){let n=e.o,r=e.c.year+Math.trunc(t.years),i=e.c.month+Math.trunc(t.months)+Math.trunc(t.quarters)*3,a={...e.c,year:r,month:i,day:Math.min(e.c.day,ar(r,i))+Math.trunc(t.days)+Math.trunc(t.weeks)*7},o=Yi.fromObject({years:t.years-Math.trunc(t.years),quarters:t.quarters-Math.trunc(t.quarters),months:t.months-Math.trunc(t.months),weeks:t.weeks-Math.trunc(t.weeks),days:t.days-Math.trunc(t.days),hours:t.hours,minutes:t.minutes,seconds:t.seconds,milliseconds:t.milliseconds}).as(`milliseconds`),[s,c]=Na(or(a),n,e.zone);return o!==0&&(s+=o,c=e.zone.offset(s)),{ts:s,o:c}}function La(e,t,n,r,i,a){let{setZone:o,zone:s}=n;if(e&&Object.keys(e).length!==0||t){let r=t||s,i=to.fromObject(e,{...n,zone:r,specificOffset:a});return o?i:i.setZone(s)}return to.invalid(new xn(`unparsable`,`the input "${i}" can't be parsed as ${r}`))}function Ra(e,t,n=!0){return e.isValid?Ir.create($t.create(`en-US`),{allowZ:n,forceSimple:!0}).formatDateTimeFromString(e,t):null}function za(e,t,n){let r=e.c.year>9999||e.c.year<0,i=``;if(r&&e.c.year>=0&&(i+=`+`),i+=Qn(e.c.year,r?6:4),n===`year`)return i;if(t){if(i+=`-`,i+=Qn(e.c.month),n===`month`)return i;i+=`-`}else if(i+=Qn(e.c.month),n===`month`)return i;return i+=Qn(e.c.day),i}function Ba(e,t,n,r,i,a,o){let s=!n||e.c.millisecond!==0||e.c.second!==0,c=``;switch(o){case`day`:case`month`:case`year`:break;default:if(c+=Qn(e.c.hour),o===`hour`)break;if(t){if(c+=`:`,c+=Qn(e.c.minute),o===`minute`)break;s&&(c+=`:`,c+=Qn(e.c.second))}else{if(c+=Qn(e.c.minute),o===`minute`)break;s&&(c+=Qn(e.c.second))}if(o===`second`)break;s&&(!r||e.c.millisecond!==0)&&(c+=`.`,c+=Qn(e.c.millisecond,3))}return i&&(e.isOffsetFixed&&e.offset===0&&!a?c+=`Z`:e.o<0?(c+=`-`,c+=Qn(Math.trunc(-e.o/60)),c+=`:`,c+=Qn(Math.trunc(-e.o%60))):(c+=`+`,c+=Qn(Math.trunc(e.o/60)),c+=`:`,c+=Qn(Math.trunc(e.o%60)))),a&&(c+=`[`+e.zone.ianaName+`]`),c}var Va={month:1,day:1,hour:0,minute:0,second:0,millisecond:0},Ha={weekNumber:1,weekday:1,hour:0,minute:0,second:0,millisecond:0},Ua={ordinal:1,hour:0,minute:0,second:0,millisecond:0},Wa=[`year`,`month`,`day`,`hour`,`minute`,`second`,`millisecond`],Ga=[`weekYear`,`weekNumber`,`weekday`,`hour`,`minute`,`second`,`millisecond`],Ka=[`year`,`ordinal`,`hour`,`minute`,`second`,`millisecond`];function qa(e){let t={year:`year`,years:`year`,month:`month`,months:`month`,day:`day`,days:`day`,hour:`hour`,hours:`hour`,minute:`minute`,minutes:`minute`,quarter:`quarter`,quarters:`quarter`,second:`second`,seconds:`second`,millisecond:`millisecond`,milliseconds:`millisecond`,weekday:`weekday`,weekdays:`weekday`,weeknumber:`weekNumber`,weeksnumber:`weekNumber`,weeknumbers:`weekNumber`,weekyear:`weekYear`,weekyears:`weekYear`,ordinal:`ordinal`}[e.toLowerCase()];if(!t)throw new Ke(e);return t}function Ja(e){switch(e.toLowerCase()){case`localweekday`:case`localweekdays`:return`localWeekday`;case`localweeknumber`:case`localweeknumbers`:return`localWeekNumber`;case`localweekyear`:case`localweekyears`:return`localWeekYear`;default:return qa(e)}}function Ya(e){if($a===void 0&&($a=bn.now()),e.type!==`iana`)return e.offset($a);let t=e.name,n=eo.get(t);return n===void 0&&(n=e.offset($a),eo.set(t,n)),n}function Xa(e,t){let n=rn(t.zone,bn.defaultZone);if(!n.isValid)return to.invalid(ka(n));let r=$t.fromObject(t),i,a;if(Rn(e.year))i=bn.now();else{for(let t of Wa)Rn(e[t])&&(e[t]=Va[t]);let t=In(e)||Ln(e);if(t)return to.invalid(t);let r=Ya(n);[i,a]=Fa(e,r,n)}return new to({ts:i,zone:n,loc:r,o:a})}function Za(e,t,n){let r=Rn(n.round)?!0:n.round,i=Rn(n.rounding)?`trunc`:n.rounding,a=(e,a)=>(e=nr(e,r||n.calendary?0:2,n.calendary?`round`:i),t.loc.clone(n).relFormatter(n).format(e,a)),o=r=>n.calendary?t.hasSame(e,r)?0:t.startOf(r).diff(e.startOf(r),r).get(r):t.diff(e,r).get(r);if(n.unit)return a(o(n.unit),n.unit);for(let e of n.units){let t=o(e);if(Math.abs(t)>=1)return a(t,e)}return a(e>t?-0:0,n.units[n.units.length-1])}function Qa(e){let t={},n;return e.length>0&&typeof e[e.length-1]==`object`?(t=e[e.length-1],n=Array.from(e).slice(0,e.length-1)):n=Array.from(e),[t,n]}var $a,eo=new Map,to=class e{constructor(e){let t=e.zone||bn.defaultZone,n=e.invalid||(Number.isNaN(e.ts)?new xn(`invalid input`):null)||(t.isValid?null:ka(t));this.ts=Rn(e.ts)?bn.now():e.ts;let r=null,i=null;if(!n){if(e.old&&e.old.ts===this.ts&&e.old.zone.equals(t))[r,i]=[e.old.c,e.old.o];else{let a=zn(e.o)&&!e.old?e.o:t.offset(this.ts);r=Pa(this.ts,a),n=Number.isNaN(r.year)?new xn(`invalid input`):null,r=n?null:r,i=n?null:a}}this._zone=t,this.loc=e.loc||$t.create(),this.invalid=n,this.weekData=null,this.localWeekData=null,this.c=r,this.o=i,this.isLuxonDateTime=!0}static now(){return new e({})}static local(){let[e,t]=Qa(arguments),[n,r,i,a,o,s,c]=t;return Xa({year:n,month:r,day:i,hour:a,minute:o,second:s,millisecond:c},e)}static utc(){let[e,t]=Qa(arguments),[n,r,i,a,o,s,c]=t;return e.zone=tn.utcInstance,Xa({year:n,month:r,day:i,hour:a,minute:o,second:s,millisecond:c},e)}static fromJSDate(t,n={}){let r=Hn(t)?t.valueOf():NaN;if(Number.isNaN(r))return e.invalid(`invalid input`);let i=rn(n.zone,bn.defaultZone);return i.isValid?new e({ts:r,zone:i,loc:$t.fromObject(n)}):e.invalid(ka(i))}static fromMillis(t,n={}){if(!zn(t))throw new qe(`fromMillis requires a numerical input, but received a ${typeof t} with value ${t}`);return t<-864e13||t>Oa?e.invalid(`Timestamp out of range`):new e({ts:t,zone:rn(n.zone,bn.defaultZone),loc:$t.fromObject(n)})}static fromSeconds(t,n={}){if(zn(t))return new e({ts:t*1e3,zone:rn(n.zone,bn.defaultZone),loc:$t.fromObject(n)});throw new qe(`fromSeconds requires a numerical input`)}static fromObject(t,n={}){t||={};let r=rn(n.zone,bn.defaultZone);if(!r.isValid)return e.invalid(ka(r));let i=$t.fromObject(n),a=pr(t,Ja),{minDaysInFirstWeek:o,startOfWeek:s}=Nn(a,i),c=bn.now(),l=Rn(n.specificOffset)?r.offset(c):n.specificOffset,u=!Rn(a.ordinal),d=!Rn(a.year),f=!Rn(a.month)||!Rn(a.day),p=d||f,m=a.weekYear||a.weekNumber;if((p||u)&&m)throw new Ge(`Can't mix weekYear/weekNumber units with year/month/day or ordinals`);if(f&&u)throw new Ge(`Can't mix ordinal dates with month/day`);let h=m||a.weekday&&!p,g,_,ee=Pa(c,l);h?(g=Ga,_=Ha,ee=kn(ee,o,s)):u?(g=Ka,_=Ua,ee=jn(ee)):(g=Wa,_=Va);let te=!1;for(let e of g)Rn(a[e])?a[e]=te?_[e]:ee[e]:te=!0;let ne=(h?Pn(a,o,s):u?Fn(a):In(a))||Ln(a);if(ne)return e.invalid(ne);let[re,ie]=Fa(h?An(a,o,s):u?Mn(a):a,l,r),ae=new e({ts:re,zone:r,o:ie,loc:i});return a.weekday&&p&&t.weekday!==ae.weekday?e.invalid(`mismatched weekday`,`you can't specify both a weekday of ${a.weekday} and a date of ${ae.toISO()}`):ae.isValid?ae:e.invalid(ae.invalid)}static fromISO(e,t={}){let[n,r]=Di(e);return La(n,r,t,`ISO 8601`,e)}static fromRFC2822(e,t={}){let[n,r]=Oi(e);return La(n,r,t,`RFC 2822`,e)}static fromHTTP(e,t={}){let[n,r]=ki(e);return La(n,r,t,`HTTP`,t)}static fromFormat(t,n,r={}){if(Rn(t)||Rn(n))throw new qe(`fromFormat requires an input string and a format`);let{locale:i=null,numberingSystem:a=null}=r,[o,s,c,l]=Ta($t.fromOpts({locale:i,numberingSystem:a,defaultToEN:!0}),t,n);return l?e.invalid(l):La(o,s,r,`format ${n}`,t,c)}static fromString(t,n,r={}){return e.fromFormat(t,n,r)}static fromSQL(e,t={}){let[n,r]=Ii(e);return La(n,r,t,`SQL`,e)}static invalid(t,n=null){if(!t)throw new qe(`need to specify a reason the DateTime is invalid`);let r=t instanceof xn?t:new xn(t,n);if(bn.throwOnInvalid)throw new He(r);return new e({invalid:r})}static isDateTime(e){return e&&e.isLuxonDateTime||!1}static parseFormatForOpts(e,t={}){let n=Ea(e,$t.fromObject(t));return n?n.map(e=>e?e.val:null).join(``):null}static expandFormat(e,t={}){return Sa(Ir.parseFormat(e),$t.fromObject(t)).map(e=>e.val).join(``)}static resetCache(){$a=void 0,eo.clear()}get(e){return this[e]}get isValid(){return this.invalid===null}get invalidReason(){return this.invalid?this.invalid.reason:null}get invalidExplanation(){return this.invalid?this.invalid.explanation:null}get locale(){return this.isValid?this.loc.locale:null}get numberingSystem(){return this.isValid?this.loc.numberingSystem:null}get outputCalendar(){return this.isValid?this.loc.outputCalendar:null}get zone(){return this._zone}get zoneName(){return this.isValid?this.zone.name:null}get year(){return this.isValid?this.c.year:NaN}get quarter(){return this.isValid?Math.ceil(this.c.month/3):NaN}get month(){return this.isValid?this.c.month:NaN}get day(){return this.isValid?this.c.day:NaN}get hour(){return this.isValid?this.c.hour:NaN}get minute(){return this.isValid?this.c.minute:NaN}get second(){return this.isValid?this.c.second:NaN}get millisecond(){return this.isValid?this.c.millisecond:NaN}get weekYear(){return this.isValid?Aa(this).weekYear:NaN}get weekNumber(){return this.isValid?Aa(this).weekNumber:NaN}get weekday(){return this.isValid?Aa(this).weekday:NaN}get isWeekend(){return this.isValid&&this.loc.getWeekendDays().includes(this.weekday)}get localWeekday(){return this.isValid?ja(this).weekday:NaN}get localWeekNumber(){return this.isValid?ja(this).weekNumber:NaN}get localWeekYear(){return this.isValid?ja(this).weekYear:NaN}get ordinal(){return this.isValid?jn(this.c).ordinal:NaN}get monthShort(){return this.isValid?$i.months(`short`,{locObj:this.loc})[this.month-1]:null}get monthLong(){return this.isValid?$i.months(`long`,{locObj:this.loc})[this.month-1]:null}get weekdayShort(){return this.isValid?$i.weekdays(`short`,{locObj:this.loc})[this.weekday-1]:null}get weekdayLong(){return this.isValid?$i.weekdays(`long`,{locObj:this.loc})[this.weekday-1]:null}get offset(){return this.isValid?+this.o:NaN}get offsetNameShort(){return this.isValid?this.zone.offsetName(this.ts,{format:`short`,locale:this.locale}):null}get offsetNameLong(){return this.isValid?this.zone.offsetName(this.ts,{format:`long`,locale:this.locale}):null}get isOffsetFixed(){return this.isValid?this.zone.isUniversal:null}get isInDST(){return this.isOffsetFixed?!1:this.offset>this.set({month:1,day:1}).offset||this.offset>this.set({month:5}).offset}getPossibleOffsets(){if(!this.isValid||this.isOffsetFixed)return[this];let e=864e5,t=6e4,n=or(this.c),r=this.zone.offset(n-e),i=this.zone.offset(n+e),a=this.zone.offset(n-r*t),o=this.zone.offset(n-i*t);if(a===o)return[this];let s=n-a*t,c=n-o*t,l=Pa(s,a),u=Pa(c,o);return l.hour===u.hour&&l.minute===u.minute&&l.second===u.second&&l.millisecond===u.millisecond?[Ma(this,{ts:s}),Ma(this,{ts:c})]:[this]}get isInLeapYear(){return rr(this.year)}get daysInMonth(){return ar(this.year,this.month)}get daysInYear(){return this.isValid?ir(this.year):NaN}get weeksInWeekYear(){return this.isValid?cr(this.weekYear):NaN}get weeksInLocalWeekYear(){return this.isValid?cr(this.localWeekYear,this.loc.getMinDaysInFirstWeek(),this.loc.getStartOfWeek()):NaN}resolvedLocaleOptions(e={}){let{locale:t,numberingSystem:n,calendar:r}=Ir.create(this.loc.clone(e),e).resolvedOptions(this);return{locale:t,numberingSystem:n,outputCalendar:r}}toUTC(e=0,t={}){return this.setZone(tn.instance(e),t)}toLocal(){return this.setZone(bn.defaultZone)}setZone(t,{keepLocalTime:n=!1,keepCalendarTime:r=!1}={}){if(t=rn(t,bn.defaultZone),t.equals(this.zone))return this;if(t.isValid){let e=this.ts;if(n||r){let n=t.offset(this.ts),r=this.toObject();[e]=Fa(r,n,t)}return Ma(this,{ts:e,zone:t})}return e.invalid(ka(t))}reconfigure({locale:e,numberingSystem:t,outputCalendar:n}={}){let r=this.loc.clone({locale:e,numberingSystem:t,outputCalendar:n});return Ma(this,{loc:r})}setLocale(e){return this.reconfigure({locale:e})}set(e){if(!this.isValid)return this;let t=pr(e,Ja),{minDaysInFirstWeek:n,startOfWeek:r}=Nn(t,this.loc),i=!Rn(t.weekYear)||!Rn(t.weekNumber)||!Rn(t.weekday),a=!Rn(t.ordinal),o=!Rn(t.year),s=!Rn(t.month)||!Rn(t.day),c=o||s,l=t.weekYear||t.weekNumber;if((c||a)&&l)throw new Ge(`Can't mix weekYear/weekNumber units with year/month/day or ordinals`);if(s&&a)throw new Ge(`Can't mix ordinal dates with month/day`);let u;i?u=An({...kn(this.c,n,r),...t},n,r):Rn(t.ordinal)?(u={...this.toObject(),...t},Rn(t.day)&&(u.day=Math.min(ar(u.year,u.month),u.day))):u=Mn({...jn(this.c),...t});let[d,f]=Fa(u,this.o,this.zone);return Ma(this,{ts:d,o:f})}plus(e){if(!this.isValid)return this;let t=Yi.fromDurationLike(e);return Ma(this,Ia(this,t))}minus(e){if(!this.isValid)return this;let t=Yi.fromDurationLike(e).negate();return Ma(this,Ia(this,t))}startOf(e,{useLocaleWeeks:t=!1}={}){if(!this.isValid)return this;let n={},r=Yi.normalizeUnit(e);switch(r){case`years`:n.month=1;case`quarters`:case`months`:n.day=1;case`weeks`:case`days`:n.hour=0;case`hours`:n.minute=0;case`minutes`:n.second=0;case`seconds`:n.millisecond=0}if(r===`weeks`){if(t){let e=this.loc.getStartOfWeek(),{weekday:t}=this;t<e&&(n.weekNumber=this.weekNumber-1),n.weekday=e}else n.weekday=1}return r===`quarters`&&(n.month=(Math.ceil(this.month/3)-1)*3+1),this.set(n)}endOf(e,t){return this.isValid?this.plus({[e]:1}).startOf(e,t).minus(1):this}toFormat(e,t={}){return this.isValid?Ir.create(this.loc.redefaultToEN(t)).formatDateTimeFromString(this,e):Da}toLocaleString(e=Ze,t={}){return this.isValid?Ir.create(this.loc.clone(t),e).formatDateTime(this):Da}toLocaleParts(e={}){return this.isValid?Ir.create(this.loc.clone(e),e).formatDateTimeParts(this):[]}toISO({format:e=`extended`,suppressSeconds:t=!1,suppressMilliseconds:n=!1,includeOffset:r=!0,extendedZone:i=!1,precision:a=`milliseconds`}={}){if(!this.isValid)return null;a=qa(a);let o=e===`extended`,s=za(this,o,a);return Wa.indexOf(a)>=3&&(s+=`T`),s+=Ba(this,o,t,n,r,i,a),s}toISODate({format:e=`extended`,precision:t=`day`}={}){return this.isValid?za(this,e===`extended`,qa(t)):null}toISOWeekDate(){return Ra(this,`kkkk-'W'WW-c`)}toISOTime({suppressMilliseconds:e=!1,suppressSeconds:t=!1,includeOffset:n=!0,includePrefix:r=!1,extendedZone:i=!1,format:a=`extended`,precision:o=`milliseconds`}={}){return this.isValid?(o=qa(o),(r&&Wa.indexOf(o)>=3?`T`:``)+Ba(this,a===`extended`,t,e,n,i,o)):null}toRFC2822(){return Ra(this,`EEE, dd LLL yyyy HH:mm:ss ZZZ`,!1)}toHTTP(){return Ra(this.toUTC(),`EEE, dd LLL yyyy HH:mm:ss 'GMT'`)}toSQLDate(){return this.isValid?za(this,!0):null}toSQLTime({includeOffset:e=!0,includeZone:t=!1,includeOffsetSpace:n=!0}={}){let r=`HH:mm:ss.SSS`;return(t||e)&&(n&&(r+=` `),t?r+=`z`:e&&(r+=`ZZ`)),Ra(this,r,!0)}toSQL(e={}){return this.isValid?`${this.toSQLDate()} ${this.toSQLTime(e)}`:null}toString(){return this.isValid?this.toISO():Da}[Symbol.for(`nodejs.util.inspect.custom`)](){return this.isValid?`DateTime { ts: ${this.toISO()}, zone: ${this.zone.name}, locale: ${this.locale} }`:`DateTime { Invalid, reason: ${this.invalidReason} }`}valueOf(){return this.toMillis()}toMillis(){return this.isValid?this.ts:NaN}toSeconds(){return this.isValid?this.ts/1e3:NaN}toUnixInteger(){return this.isValid?Math.floor(this.ts/1e3):NaN}toJSON(){return this.toISO()}toBSON(){return this.toJSDate()}toObject(e={}){if(!this.isValid)return{};let t={...this.c};return e.includeConfig&&(t.outputCalendar=this.outputCalendar,t.numberingSystem=this.loc.numberingSystem,t.locale=this.loc.locale),t}toJSDate(){return new Date(this.isValid?this.ts:NaN)}diff(e,t=`milliseconds`,n={}){if(!this.isValid||!e.isValid)return Yi.invalid(`created by diffing an invalid DateTime`);let r={locale:this.locale,numberingSystem:this.numberingSystem,...n},i=Gn(t).map(Yi.normalizeUnit),a=e.valueOf()>this.valueOf(),o=na(a?this:e,a?e:this,i,r);return a?o.negate():o}diffNow(t=`milliseconds`,n={}){return this.diff(e.now(),t,n)}until(e){return this.isValid?Qi.fromDateTimes(this,e):this}hasSame(e,t,n){if(!this.isValid)return!1;let r=e.valueOf(),i=this.setZone(e.zone,{keepLocalTime:!0});return i.startOf(t,n)<=r&&r<=i.endOf(t,n)}equals(e){return this.isValid&&e.isValid&&this.valueOf()===e.valueOf()&&this.zone.equals(e.zone)&&this.loc.equals(e.loc)}toRelative(t={}){if(!this.isValid)return null;let n=t.base||e.fromObject({},{zone:this.zone}),r=t.padding?this<n?-t.padding:t.padding:0,i=[`years`,`months`,`days`,`hours`,`minutes`,`seconds`],a=t.unit;return Array.isArray(t.unit)&&(i=t.unit,a=void 0),Za(n,this.plus(r),{...t,numeric:`always`,units:i,unit:a})}toRelativeCalendar(t={}){return this.isValid?Za(t.base||e.fromObject({},{zone:this.zone}),this,{...t,numeric:`auto`,units:[`years`,`months`,`days`],calendary:!0}):null}static min(...t){if(!t.every(e.isDateTime))throw new qe(`min requires all arguments be DateTimes`);return Kn(t,e=>e.valueOf(),Math.min)}static max(...t){if(!t.every(e.isDateTime))throw new qe(`max requires all arguments be DateTimes`);return Kn(t,e=>e.valueOf(),Math.max)}static fromFormatExplain(e,t,n={}){let{locale:r=null,numberingSystem:i=null}=n;return wa($t.fromOpts({locale:r,numberingSystem:i,defaultToEN:!0}),e,t)}static fromStringExplain(t,n,r={}){return e.fromFormatExplain(t,n,r)}static buildFormatParser(e,t={}){let{locale:n=null,numberingSystem:r=null}=t;return new Ca($t.fromOpts({locale:n,numberingSystem:r,defaultToEN:!0}),e)}static fromFormatParser(t,n,r={}){if(Rn(t)||Rn(n))throw new qe(`fromFormatParser requires an input string and a format parser`);let{locale:i=null,numberingSystem:a=null}=r,o=$t.fromOpts({locale:i,numberingSystem:a,defaultToEN:!0});if(!o.equals(n.locale))throw new qe(`fromFormatParser called with a locale of ${o}, but the format parser was created for ${n.locale}`);let{result:s,zone:c,specificOffset:l,invalidReason:u}=n.explainFromTokens(t);return u?e.invalid(u):La(s,c,r,`format ${n.format}`,t,l)}static get DATE_SHORT(){return Ze}static get DATE_MED(){return Qe}static get DATE_MED_WITH_WEEKDAY(){return $e}static get DATE_FULL(){return et}static get DATE_HUGE(){return tt}static get TIME_SIMPLE(){return nt}static get TIME_WITH_SECONDS(){return rt}static get TIME_WITH_SHORT_OFFSET(){return it}static get TIME_WITH_LONG_OFFSET(){return at}static get TIME_24_SIMPLE(){return ot}static get TIME_24_WITH_SECONDS(){return st}static get TIME_24_WITH_SHORT_OFFSET(){return ct}static get TIME_24_WITH_LONG_OFFSET(){return lt}static get DATETIME_SHORT(){return ut}static get DATETIME_SHORT_WITH_SECONDS(){return dt}static get DATETIME_MED(){return ft}static get DATETIME_MED_WITH_SECONDS(){return pt}static get DATETIME_MED_WITH_WEEKDAY(){return mt}static get DATETIME_FULL(){return ht}static get DATETIME_FULL_WITH_SECONDS(){return gt}static get DATETIME_HUGE(){return _t}static get DATETIME_HUGE_WITH_SECONDS(){return vt}};function no(e){if(to.isDateTime(e))return e;if(e&&e.valueOf&&zn(e.valueOf()))return to.fromJSDate(e);if(e&&typeof e==`object`)return to.fromObject(e);throw new qe(`Unknown datetime argument: ${e}, of type ${typeof e}`)}new Intl.DateTimeFormat().resolvedOptions().locale;var ro;(function(e){e.Year=`year`,e.Month=`month`,e.Week=`week`,e.Day=`day`,e.Hour=`hour`,e.Minute=`minute`,e.Second=`second`,e.Millisecond=`millisecond`})(ro||={}),ro.Year,ro.Hour,ro.Minute,ro.Second,ro.Millisecond,ro.Month,ro.Week,ro.Day,ro.Millisecond,ro.Second,ro.Minute,ro.Hour,ro.Day,ro.Week,ro.Month,ro.Year;var io;(function(e){e.Years=`years`,e.Months=`months`,e.Weeks=`weeks`,e.Days=`days`,e.Hours=`hours`,e.Minutes=`minutes`,e.Seconds=`seconds`,e.Milliseconds=`milliseconds`})(io||={});var ao=[io.Milliseconds,io.Seconds,io.Minutes,io.Hours,io.Days,io.Weeks,io.Months,io.Years];io.Milliseconds,io.Seconds,io.Minutes,io.Hours,io.Days,io.Weeks,io.Months,io.Years,io.Years,ro.Year,io.Months,ro.Month,io.Weeks,ro.Week,io.Days,ro.Day,io.Hours,ro.Hour,io.Minutes,ro.Minute,io.Seconds,ro.Second,io.Milliseconds,ro.Millisecond,ro.Year,io.Years,ro.Month,io.Months,ro.Week,io.Weeks,ro.Day,io.Days,ro.Hour,io.Hours,ro.Minute,io.Minutes,ro.Second,io.Seconds,ro.Millisecond,io.Milliseconds;function oo(e){return ao.filter(t=>e[t])}function so(e,{decimalCount:t}){if(t==null)return e;let n=10**t,r=e*n;return Number((Math.round(r)/n).toFixed(t))}function co(e){return so(Math.max(e-.4,0),{decimalCount:0})}function lo(e){return e===0?0:Math.sign(e)}function uo(e,t,n={}){let r={},i={decimalCount:n.decimalCount==null?void 0:Math.round(Math.abs(n.decimalCount))},a=Object.values(e).includes(1/0),o=Object.values(e).includes(-1/0),s=oo(t).reverse();if(a||o)return s.forEach(e=>{r[e]=a?1/0:-1/0}),r;let c=Yi.fromObject(e).as(io.Milliseconds),l=lo(c);return s.forEach((e,t)=>{let n=t===s.length-1;if(e===io.Milliseconds)r.milliseconds=so(c,i);else{let t=Yi.fromObject({milliseconds:c}).as(e),a=Math.sign(t),o=Math.abs(t),s=n?so(o,i):Math.floor(i.decimalCount==null?o:co(o)),u=s===0?0:s*a;r[e]=u,c-=Yi.fromObject({[e]:u}).as(io.Milliseconds),l!==lo(c)&&(c=0)}}),r}var fo;(function(e){e.Sunday=`sunday`,e.Monday=`monday`,e.Tuesday=`tuesday`,e.Wednesday=`wednesday`,e.Thursday=`thursday`,e.Friday=`friday`,e.Saturday=`saturday`})(fo||={}),fo.Sunday,fo.Monday,fo.Tuesday,fo.Wednesday,fo.Thursday,fo.Friday,fo.Saturday,fo.Sunday,fo.Monday,fo.Tuesday,fo.Wednesday,fo.Thursday,fo.Friday,fo.Saturday;var po;(function(e){e.January=`january`,e.February=`february`,e.March=`march`,e.April=`april`,e.May=`may`,e.June=`june`,e.July=`july`,e.August=`august`,e.September=`september`,e.October=`october`,e.November=`november`,e.December=`december`})(po||={}),po.January,po.February,po.March,po.April,po.May,po.June,po.July,po.August,po.September,po.October,po.November,po.December;function mo(e){let t=new Be,n=Object.values(e).some(e=>e===1/0||e===-1/0)?1/0:uo(e,{milliseconds:!0}).milliseconds;return n!==1/0&&n!==-1/0&&setTimeout(()=>{t.resolve()},n<=0?0:n),t.promise}function ho(...e){let t=e.join(``),n=l(Array.from(t));return Array.from(n).join(``)}function go(e){return e.replaceAll(/[\^$\\.*+?()[\]{}|]/g,String.raw`\$&`)}function _o(e,t){return vo(e,ho([typeof e==`string`?``:e.flags,t].join(``).toLowerCase()))}function vo(e,t){let n=ho(t);return typeof e==`string`?new RegExp(go(e),n):new RegExp(e.source,n)}function yo(e,{caseSensitive:t}){let n=typeof e==`string`?``:e.flags.toLowerCase();return vo(e,t?n.replaceAll(`i`,``):ho(n+`i`))}function bo(e,t=1){return e.split(`
`).map(e=>[`    `.repeat(Math.round(t)),e].join(``)).join(`
`)}function xo(e,t){return t?typeof t==`string`?!!new RegExp(go(t),`i`).exec(e):!!_o(t,`i`).exec(e):!1}var O=class extends Error{name=`AssertionError`;constructor(e,t){super(Fe(t,e)||`Assertion failed.`)}},So={interval:{milliseconds:100},timeout:{seconds:10}},Co=Symbol(`not set`);async function wo(e,t,n){let{callback:r,extraAssertionArgs:i,failureMessage:a,options:o}=To(t),s=uo(o.timeout,{milliseconds:!0}).milliseconds,c=uo(o.interval,{milliseconds:!0}),l=Co,u;async function d(){try{l=n?r():await r(),e(l,...i)}catch(e){l=Co,u=w(e)}}let f=Date.now();for(;l===Co;)if(await d(),await mo(c),Date.now()-f>=s){let e=`${a?`${a}: `:``}Timeout of '${s}' milliseconds exceeded waiting for callback value to match expectations`;throw Ie(u,e)}return l}function k(e,t=!1){return((...n)=>wo(e,n,t))}function To(e){let t={extraAssertionArgs:[],options:void 0,failureMessage:void 0};if(e.toReversed().forEach(e=>{if(t.callback)t.extraAssertionArgs.push(e);else if(typeof e==`function`)t.callback=e;else if(typeof e==`string`)t.failureMessage=e;else if(typeof e==`object`)t.options=e;else if(e===void 0)return;else throw TypeError(`Unexpected waitUntil arg: ${JSON.stringify(e)}`)}),!t.callback)throw TypeError(`Missing waitUntil callback.`);return{callback:t.callback,options:Eo(t.options),extraAssertionArgs:t.extraAssertionArgs.toReversed(),failureMessage:t.failureMessage}}function Eo(e){return{interval:e?.interval||So.interval,timeout:e?.timeout||So.timeout}}var Do={isFalse(e,t){if(e!==!1)throw new O(`'${y(e)}' is not false.`,t)},isFalsy(e,t){if(e)throw new O(`'${y(e)}' is not falsy.`,t)},isTrue(e,t){if(e!==!0)throw new O(`'${y(e)}' is not true.`,t)},isTruthy(e,t){if(!e)throw new O(`'${y(e)}' is not truthy.`,t)}},Oo={assert:Do,check:{isFalse(e){return e===!1},isFalsy(e){return!e},isTrue(e){return e===!0},isTruthy(e){return!!e}},assertWrap:{isFalse(e,t){if(e===!1)return e;throw new O(`'${y(e)}' is not false.`,t)},isFalsy(e,t){if(e)throw new O(`'${y(e)}' is not falsy.`,t);return e},isTrue(e,t){if(e===!0)return e;throw new O(`'${y(e)}' is not true.`,t)},isTruthy(e,t){if(e)return e;throw new O(`'${y(e)}' is not truthy.`,t)}},checkWrap:{isFalse(e){if(e===!1)return e},isFalsy(e){if(!e)return e},isTrue(e){if(e===!0)return e},isTruthy(e){if(e)return e}},waitUntil:{isFalse:k(Do.isFalse),isFalsy:k(Do.isFalsy),isTrue:k(Do.isTrue),isTruthy:k(Do.isTruthy)}};function ko(e,t,n){if(typeof e==`string`){if(!e.endsWith(t))throw new O(`${y(e)} does not end with ${y(t)}}`,n)}else if(e[e.length-1]!==t)throw new O(`${y(e)} does not end with ${y(t)}}`,n)}function Ao(e,t,n){if(typeof e==`string`){if(e.endsWith(t))throw new O(`${y(e)} ends with ${y(t)}}`,n)}else if(e[e.length-1]===t)throw new O(`${y(e)} ends with ${y(t)}}`,n)}function jo(e,t,n){if(typeof e==`string`){if(!e.startsWith(t))throw new O(`${y(e)} does not start with ${y(t)}}`,n)}else if(e[0]!==t)throw new O(`${y(e)} does not start with ${y(t)}}`,n)}function Mo(e,t,n){if(typeof e==`string`){if(e.startsWith(t))throw new O(`${y(e)} starts with ${y(t)}}`,n)}else if(e[0]===t)throw new O(`${y(e)} starts with ${y(t)}}`,n)}var No={endsWith:ko,endsWithout:Ao,startsWith:jo,startsWithout:Mo},Po={assert:No,check:{endsWith:((e,t)=>typeof e==`string`?e.endsWith(t):e[e.length-1]===t),endsWithout:((e,t)=>typeof e==`string`?!e.endsWith(t):e[e.length-1]!==t),startsWith:((e,t)=>typeof e==`string`?e.startsWith(t):e[0]===t),startsWithout:((e,t)=>typeof e==`string`?!e.startsWith(t):e[0]!==t)},assertWrap:{endsWith:((e,t,n)=>{if(typeof e==`string`){if(!e.endsWith(t))throw new O(`${y(e)} does not end with ${y(t)}}`,n)}else if(e[e.length-1]!==t)throw new O(`${y(e)} does not end with ${y(t)}}`,n);return e}),endsWithout:((e,t,n)=>{if(typeof e==`string`){if(e.endsWith(t))throw new O(`${y(e)} ends with ${y(t)}}`,n)}else if(e[e.length-1]===t)throw new O(`${y(e)} ends with ${y(t)}}`,n);return e}),startsWith:((e,t,n)=>{if(typeof e==`string`){if(!e.startsWith(t))throw new O(`${y(e)} does not start with ${y(t)}}`,n)}else if(e[0]!==t)throw new O(`${y(e)} does not start with ${y(t)}}`,n);return e}),startsWithout:((e,t,n)=>{if(typeof e==`string`){if(e.startsWith(t))throw new O(`${y(e)} starts with ${y(t)}}`,n)}else if(e[0]===t)throw new O(`${y(e)} starts with ${y(t)}}`,n);return e})},checkWrap:{endsWith:((e,t)=>{if(typeof e==`string`)return e.endsWith(t)?e:void 0;if(e[e.length-1]===t)return e}),endsWithout:((e,t)=>{if(typeof e==`string`)return e.endsWith(t)?void 0:e;if(e[e.length-1]!==t)return e}),startsWith:((e,t)=>{if(typeof e==`string`)return e.startsWith(t)?e:void 0;if(e[0]===t)return e}),startsWithout:((e,t)=>{if(typeof e==`string`)return e.startsWith(t)?void 0:e;if(e[0]!==t)return e})},waitUntil:{endsWith:k(No.endsWith),endsWithout:k(No.endsWithout),startsWith:k(No.startsWith),startsWithout:k(No.startsWithout)}};function Fo(e,t,n){let r=Me(t);if(!r.includes(e))throw new O(`${String(e)} is not an enum value in '${r.join(`,`)}'.`,n)}function Io(e,t){return Me(t).includes(e)}var Lo={isEnumValue(e,t,n){Fo(e,t,n)},isNotEnumValue(e,t,n){let r=Me(t);if(r.includes(e))throw new O(`${String(e)} is an enum value in '${r.join(`,`)}'.`,n)}},Ro={assert:Lo,check:{isEnumValue:Io,isNotEnumValue(e,t){return!Me(t).includes(e)}},assertWrap:{isEnumValue(e,t,n){let r=Me(t);if(!r.includes(e))throw new O(`${String(e)} is not an enum value in '${r.join(`,`)}'.`,n);return e},isNotEnumValue(e,t,n){let r=Me(t);if(r.includes(e))throw new O(`${String(e)} is not an enum value in '${r.join(`,`)}'.`,n);return e}},checkWrap:{isEnumValue(e,t){if(Me(t).includes(e))return e},isNotEnumValue(e,t){if(!Me(t).includes(e))return e}},waitUntil:{isEnumValue:k(Lo.isEnumValue),isNotEnumValue:k(Lo.isNotEnumValue)}},zo={entriesEqual(e,t,n){if(!e||typeof e!=`object`)throw new O(`${y(e)} is not an object.`,n);if(!t||typeof t!=`object`)throw new O(`${y(t)} is not an object.`,n);Array.from(new Set([...Reflect.ownKeys(e),...Reflect.ownKeys(t)])).forEach(r=>{if(e[r]!==t[r])throw new O(`Entries are not equal at key '${String(r)}'.`,n)})},notEntriesEqual(e,t,n){if(e&&typeof e==`object`&&t&&typeof t==`object`&&!Array.from(new Set([...Reflect.ownKeys(e),...Reflect.ownKeys(t)])).some(n=>e[n]!==t[n]))throw new O(`Entries are equal.`,n)}},Bo={assert:zo,check:{entriesEqual(e,t){return!e||typeof e!=`object`||!t||typeof t!=`object`?!1:Array.from(new Set([...Reflect.ownKeys(e),...Reflect.ownKeys(t)])).every(n=>e[n]===t[n])},notEntriesEqual(e,t){return!e||typeof e!=`object`||!t||typeof t!=`object`||Array.from(new Set([...Reflect.ownKeys(e),...Reflect.ownKeys(t)])).some(n=>e[n]!==t[n])}},assertWrap:{entriesEqual(e,t,n){if(!e||typeof e!=`object`)throw new O(`${y(e)} is not an object.`,n);if(!t||typeof t!=`object`)throw new O(`${y(t)} is not an object.`,n);return Array.from(new Set([...Reflect.ownKeys(e),...Reflect.ownKeys(t)])).forEach(r=>{if(e[r]!==t[r])throw new O(`Entries are not equal at key '${String(r)}'.`,n)}),e},notEntriesEqual(e,t,n){if(!e||typeof e!=`object`||!t||typeof t!=`object`||Array.from(new Set([...Reflect.ownKeys(e),...Reflect.ownKeys(t)])).some(n=>e[n]!==t[n]))return e;throw new O(`Entries are equal.`,n)}},checkWrap:{entriesEqual(e,t){if(e&&typeof e==`object`&&t&&typeof t==`object`&&Array.from(new Set([...Reflect.ownKeys(e),...Reflect.ownKeys(t)])).every(n=>e[n]===t[n]))return e},notEntriesEqual(e,t){if(!e||typeof e!=`object`||!t||typeof t!=`object`||Array.from(new Set([...Reflect.ownKeys(e),...Reflect.ownKeys(t)])).some(n=>e[n]!==t[n]))return e}},waitUntil:{entriesEqual:k(zo.entriesEqual),notEntriesEqual:k(zo.notEntriesEqual)}};function Vo(e,t){return JSON.stringify(e)===JSON.stringify(t)}function Ho(e,t){if(!(e===t||Vo(e,t))){if(e!=null&&t!=null&&typeof e==`object`&&typeof t==`object`){let n=Object.keys(e).sort(),r=Object.keys(t).sort();if(n.length!==r.length)throw Error(`Values are not JSON equal.`);if(!Vo(n,r))throw Error(`Values are JSON equal.`);Object.keys(e).forEach(n=>{try{Ho(e[n],t[n])}catch(e){throw Ie(e,`JSON objects are not equal at key '${n}'.`)}})}throw Error(`Values are not JSON equal.`)}}function Uo(e,t){if(e===t||Vo(e,t))return!0;if(e!=null&&t!=null&&typeof e==`object`&&typeof t==`object`){let n=Object.keys(e).sort(),r=Object.keys(t).sort();return n.length!==r.length||!Vo(n,r)?!1:Object.keys(e).every(n=>Uo(e[n],t[n]))}return!1}var Wo={jsonEquals(e,t,n){try{Ho(e,t)}catch(e){throw new O(C(e),n)}},notJsonEquals(e,t,n){try{Ho(e,t)}catch{return}throw new O(`Values are JSON equal.`,n)}},Go={assert:Wo,check:{jsonEquals(e,t){return Uo(e,t)},notJsonEquals(e,t){return!Uo(e,t)}},assertWrap:{jsonEquals(e,t,n){try{return Ho(e,t),e}catch(e){throw new O(C(e),n)}},notJsonEquals(e,t,n){try{Ho(e,t)}catch{return e}throw new O(`Values are JSON equal.`,n)}},checkWrap:{jsonEquals(e,t){if(Uo(e,t))return e},notJsonEquals(e,t){if(!Uo(e,t))return e}},waitUntil:{jsonEquals:k(Wo.jsonEquals),notJsonEquals:k(Wo.notJsonEquals)}};function Ko(e){if(e===void 0)return`undefined`;if(e===null)return`null`;let t=e[Symbol.toStringTag];return typeof t==`string`?t:Object.prototype.toString.call(e).slice(8,-1)}function qo(){this._key=`chai/deep-eql__`+Math.random()+Date.now()}qo.prototype={get:function(e){return e[this._key]},set:function(e,t){Object.isExtensible(e)&&Object.defineProperty(e,this._key,{value:t,configurable:!0})}};var Jo=typeof WeakMap==`function`?WeakMap:qo;function Yo(e,t,n){if(!n||ps(e)||ps(t))return null;var r=n.get(e);if(r){var i=r.get(t);if(typeof i==`boolean`)return i}return null}function Xo(e,t,n,r){if(!(!n||ps(e)||ps(t))){var i=n.get(e);i?i.set(t,r):(i=new Jo,i.set(t,r),n.set(e,i))}}var Zo=Qo;function Qo(e,t,n){if(n&&n.comparator)return es(e,t,n);var r=$o(e,t);return r===null?es(e,t,n):r}function $o(e,t){return e===t?e!==0||1/e==1/t:e!==e&&t!==t?!0:ps(e)||ps(t)?!1:null}function es(e,t,n){n||={},n.memoize=n.memoize===!1?!1:n.memoize||new Jo;var r=n&&n.comparator,i=Yo(e,t,n.memoize);if(i!==null)return i;var a=Yo(t,e,n.memoize);if(a!==null)return a;if(r){var o=r(e,t);if(o===!1||o===!0)return Xo(e,t,n.memoize,o),o;var s=$o(e,t);if(s!==null)return s}var c=Ko(e);if(c!==Ko(t))return Xo(e,t,n.memoize,!1),!1;Xo(e,t,n.memoize,!0);var l=ts(e,t,c,n);return Xo(e,t,n.memoize,l),l}function ts(e,t,n,r){switch(n){case`String`:case`Number`:case`Boolean`:case`Date`:return Qo(e.valueOf(),t.valueOf());case`Promise`:case`Symbol`:case`function`:case`WeakMap`:case`WeakSet`:return e===t;case`Error`:return ds(e,t,[`name`,`message`,`code`],r);case`Arguments`:case`Int8Array`:case`Uint8Array`:case`Uint8ClampedArray`:case`Int16Array`:case`Uint16Array`:case`Int32Array`:case`Uint32Array`:case`Float32Array`:case`Float64Array`:case`Array`:return is(e,t,r);case`RegExp`:return ns(e,t);case`Generator`:return as(e,t,r);case`DataView`:return is(new Uint8Array(e.buffer),new Uint8Array(t.buffer),r);case`ArrayBuffer`:return is(new Uint8Array(e),new Uint8Array(t),r);case`Set`:case`Map`:return rs(e,t,r);case`Temporal.PlainDate`:case`Temporal.PlainTime`:case`Temporal.PlainDateTime`:case`Temporal.Instant`:case`Temporal.ZonedDateTime`:case`Temporal.PlainYearMonth`:case`Temporal.PlainMonthDay`:return e.equals(t);case`Temporal.Duration`:return e.total(`nanoseconds`)===t.total(`nanoseconds`);case`Temporal.TimeZone`:case`Temporal.Calendar`:return e.toString()===t.toString();default:return fs(e,t,r)}}function ns(e,t){return e.toString()===t.toString()}function rs(e,t,n){try{if(e.size!==t.size)return!1;if(e.size===0)return!0}catch{return!1}var r=[],i=[];return e.forEach(function(e,t){r.push([e,t])}),t.forEach(function(e,t){i.push([e,t])}),is(r.sort(),i.sort(),n)}function is(e,t,n){var r=e.length;if(r!==t.length)return!1;if(r===0)return!0;for(var i=-1;++i<r;)if(Qo(e[i],t[i],n)===!1)return!1;return!0}function as(e,t,n){return is(cs(e),cs(t),n)}function os(e){return typeof Symbol<`u`&&typeof e==`object`&&Symbol.iterator!==void 0&&typeof e[Symbol.iterator]==`function`}function ss(e){if(os(e))try{return cs(e[Symbol.iterator]())}catch{return[]}return[]}function cs(e){for(var t=e.next(),n=[t.value];t.done===!1;)t=e.next(),n.push(t.value);return n}function ls(e){var t=[];for(var n in e)t.push(n);return t}function us(e){for(var t=[],n=Object.getOwnPropertySymbols(e),r=0;r<n.length;r+=1){var i=n[r];Object.getOwnPropertyDescriptor(e,i).enumerable&&t.push(i)}return t}function ds(e,t,n,r){var i=n.length;if(i===0)return!0;for(var a=0;a<i;a+=1)if(Qo(e[n[a]],t[n[a]],r)===!1)return!1;return!0}function fs(e,t,n){var r=ls(e),i=ls(t),a=us(e),o=us(t);if(r=r.concat(a),i=i.concat(o),r.length&&r.length===i.length)return is(ms(r).sort(),ms(i).sort())!==!1&&ds(e,t,r,n);var s=ss(e),c=ss(t);return s.length&&s.length===c.length?(s.sort(),c.sort(),is(s,c,n)):r.length===0&&s.length===0&&i.length===0&&c.length===0}function ps(e){return typeof e!=`object`||!e}function ms(e){return e.map(function(e){return typeof e==`symbol`?e.toString():e})}var hs=class extends O{name=`DiffError`;constructor(e,t,n,r){let i=Ee({actual:t,expected:n});super([e,bo(i)].join(`
`),r)}};function gs(e,t){return typeof e==`function`&&typeof t==`function`||null}var _s={strictEquals(e,t,n){if(e!==t)throw typeof e==`object`&&e||typeof t==`object`&&t?new O(`Strict reference equality failed for \n\n${y(t)}\n\n.`,n):new hs(`Not strictly equal.`,e,t,n)},notStrictEquals(e,t,n){if(e===t)throw typeof e==`object`&&e?new O(`Strict reference INequality failed for \n\n${y(t)}\n\n.`,n):new O(`\n\n${y(e)}\n\nstrictly equals\n\n${y(t)}\n\n`,n)},looseEquals(e,t,n){if(e!=t)throw typeof e==`object`&&e||typeof t==`object`&&t?new O(`Loose reference equality failed for \n\n${y(t)}\n\n.`,n):new hs(`Not loosely equal.`,e,t,n)},notLooseEquals(e,t,n){if(e==t)throw typeof e==`object`&&e?new O(`Loose reference INequality failed for \n\n${y(t)}\n\n.`,n):new O(`\n\n${y(e)}\n\nloosely equals\n\n${y(t)}\n\n`,n)},deepEquals(e,t,n){if(!Zo(e,t,{comparator:gs}))throw new hs(`Not deeply equal.`,e,t,n)},notDeepEquals(e,t,n){if(Zo(e,t,{comparator:gs}))throw new O(`\n\n${y(e)}\n\ndeeply equals\n\n${y(t)}\n\n`,n)}},vs=_s.deepEquals,ys={assert:_s,check:{strictEquals(e,t){return e===t},notStrictEquals(e,t){return e!==t},looseEquals(e,t){return e==t},notLooseEquals(e,t){return e!=t},deepEquals(e,t){return Zo(e,t,{comparator:gs})},notDeepEquals(e,t){return!Zo(e,t,{comparator:gs})}},assertWrap:{strictEquals(e,t,n){if(e===t)return e;throw typeof e==`object`&&e||typeof t==`object`&&t?new O(`Strict reference equality failed for \n\n${y(t)}\n\n.`,n):new hs(`Not strictly equal.`,e,t,n)},notStrictEquals(e,t,n){if(e===t)throw typeof e==`object`&&e?new O(`Strict reference INequality failed for \n\n${y(t)}\n\n.`,n):new O(`\n\n${y(e)}\n\nstrictly equals\n\n${y(t)}\n\n`,n);return e},looseEquals(e,t,n){if(e==t)return e;throw typeof e==`object`&&e||typeof t==`object`&&t?new O(`Loose reference equality failed for \n\n${y(t)}\n\n.`,n):new hs(`Not loosely equal.`,e,t,n)},notLooseEquals(e,t,n){if(e==t)throw typeof e==`object`&&e?new O(`Loose reference INequality failed for \n\n${y(t)}\n\n.`,n):new O(`\n\n${y(e)}\n\nloosely equals\n\n${y(t)}\n\n`,n);return e},deepEquals(e,t,n){if(Zo(e,t,{comparator:gs}))return e;throw new hs(`Not deeply equal.`,e,t,n)},notDeepEquals(e,t,n){if(Zo(e,t,{comparator:gs}))throw new O(`\n\n${y(e)}\n\ndeeply equals\n\n${y(t)}\n\n`,n);return e}},checkWrap:{strictEquals(e,t){if(e===t)return e},notStrictEquals(e,t){if(e!==t)return e},looseEquals(e,t){if(e==t)return e},notLooseEquals(e,t){if(e!==t)return e},deepEquals(e,t){if(Zo(e,t,{comparator:gs}))return e},notDeepEquals(e,t){if(!Zo(e,t,{comparator:gs}))return e}},waitUntil:{strictEquals:k(_s.strictEquals),notStrictEquals:k(_s.notStrictEquals),looseEquals:k(_s.looseEquals),notLooseEquals:k(_s.notLooseEquals),deepEquals:k(_s.deepEquals),notDeepEquals:k(_s.notDeepEquals)}};function bs(e){return Array.isArray(e)?e:Reflect.ownKeys(e).map(t=>e[t])}function xs(e,t){if(typeof e==`string`)return typeof t==`string`&&e.includes(t);try{return bs(e).includes(t)}catch{return!1}}function Ss(e,t){return typeof t==`string`?t.includes(e):xs(t,e)}var Cs={hasValue(e,t,n){if(!xs(e,t))throw new O(`'${y(e)}' does not have value '${y(t)}'.`,n)},lacksValue(e,t,n){if(xs(e,t))throw new O(`'${y(e)}' has value '${y(t)}'.`,n)},hasValues(e,t,n){let r;if(typeof e==`string`)r=t.filter(t=>!(typeof t==`string`&&e.includes(t)));else try{let n=bs(e);r=t.filter(e=>!n.includes(e))}catch{throw new O(`'${y(e)}' does not have values '${y(t)}'.`,n)}if(r.length)throw new O(`'${y(e)}' does not have values '${y(r)}'.`,n)},lacksValues(e,t,n){let r=[];if(typeof e==`string`)r=t.filter(t=>typeof t==`string`&&e.includes(t));else try{let n=bs(e);r=t.filter(e=>n.includes(e))}catch{}if(r.length)throw new O(`'${y(e)}' has values '${y(r)}'.`,n)},isIn(e,t,n){if(!Ss(e,t))throw new O(`'${y(e)}'\n\nis not in\n\n${y(t)}.`,n)},isNotIn(e,t,n){if(Ss(e,t))throw new O(`'${y(e)}'\n\nis in\n\n${y(t)}.`,n)},isEmpty(e,t){if(typeof e!=`string`&&typeof e!=`object`)throw new O(`'${y(e)}' is not empty.`,t);if(typeof e==`string`&&!e){if(!e)return}else if(Array.isArray(e)){if(!e.length)return}else if(e instanceof Map||e instanceof Set){if(!e.size)return}else if(typeof e==`object`&&!Object.keys(e).length)return;throw new O(`'${y(e)}' is not empty.`,t)},isNotEmpty(e,t){if(typeof e==`string`||typeof e==`object`){if(typeof e==`string`&&!e){if(!e)throw new O(`'${y(e)}' is not empty.`,t)}else if(Array.isArray(e)){if(!e.length)throw new O(`'${y(e)}' is not empty.`,t)}else if(e instanceof Map||e instanceof Set){if(!e.size)throw new O(`'${y(e)}' is not empty.`,t)}else if(typeof e==`object`&&!Object.keys(e).length)throw new O(`'${y(e)}' is not empty.`,t)}}},ws={assert:Cs,check:{hasValue(e,t){return xs(e,t)},lacksValue(e,t){return!xs(e,t)},hasValues(e,t){return t.every(t=>xs(e,t))},lacksValues(e,t){return t.every(t=>!xs(e,t))},isIn(e,t){return Ss(e,t)},isNotIn(e,t){return!Ss(e,t)},isEmpty(e){return typeof e!=`string`&&typeof e!=`object`?!1:typeof e==`string`?!e:Array.isArray(e)?!e.length:e instanceof Map||e instanceof Set?!e.size:!Object.keys(e).length},isNotEmpty(e){return typeof e!=`string`&&typeof e!=`object`?!0:typeof e==`string`?!!e:Array.isArray(e)?!!e.length:e instanceof Map||e instanceof Set?!!e.size:!!Object.keys(e).length}},assertWrap:{hasValue(e,t,n){if(!xs(e,t))throw new O(`'${y(e)}' does not have value '${y(t)}'.`,n);return e},lacksValue(e,t,n){if(xs(e,t))throw new O(`'${y(e)}' has value '${y(t)}'.`,n);return e},hasValues(e,t,n){let r;if(typeof e==`string`)r=t.filter(t=>!(typeof t==`string`&&e.includes(t)));else try{let n=bs(e);r=t.filter(e=>!n.includes(e))}catch{throw new O(`'${y(e)}' does not have values '${y(t)}'.`,n)}if(r.length)throw new O(`'${y(e)}' does not have values '${y(r)}'.`,n);return e},lacksValues(e,t,n){let r=[];if(typeof e==`string`)r=t.filter(t=>typeof t==`string`&&e.includes(t));else try{let n=bs(e);r=t.filter(e=>n.includes(e))}catch{}if(r.length)throw new O(`'${y(e)}' has values '${y(r)}'.`,n);return e},isIn(e,t,n){if(!Ss(e,t))throw new O(`'${y(e)}'\n\nis not in\n\n${y(t)}.`,n);return e},isNotIn(e,t,n){if(Ss(e,t))throw new O(`'${y(e)}'\n\nis in\n\n${y(t)}.`,n);return e},isEmpty(e,t){if(typeof e!=`string`&&typeof e!=`object`)throw new O(`'${y(e)}' is not empty.`,t);if(typeof e==`string`&&!e){if(!e)return e}else if(Array.isArray(e)){if(!e.length)return e}else if(e instanceof Map||e instanceof Set){if(!e.size)return e}else if(typeof e==`object`&&!Object.keys(e).length)return e;throw new O(`'${y(e)}' is not empty.`,t)},isNotEmpty(e,t){if(typeof e!=`string`&&typeof e!=`object`)return e;if(typeof e==`string`&&!e){if(!e)throw new O(`'${y(e)}' is empty.`,t)}else if(Array.isArray(e)){if(!e.length)throw new O(`'${y(e)}' is empty.`,t)}else if(e instanceof Map||e instanceof Set){if(!e.size)throw new O(`'${y(e)}' is empty.`,t)}else if(typeof e==`object`&&!Object.keys(e).length)throw new O(`'${y(e)}' is empty.`,t);return e}},checkWrap:{hasValue(e,t){if(xs(e,t))return e},lacksValue(e,t){if(!xs(e,t))return e},hasValues(e,t){if(t.every(t=>xs(e,t)))return e},lacksValues(e,t){if(!t.every(t=>xs(e,t)))return e},isIn(e,t){if(Ss(e,t))return e},isNotIn(e,t){if(!Ss(e,t))return e},isEmpty(e){if(typeof e==`string`||typeof e==`object`){if(typeof e==`string`){if(!e)return e}else if(Array.isArray(e)){if(!e.length)return e}else if(e instanceof Map||e instanceof Set){if(!e.size)return e}else if(typeof e==`object`&&!Object.keys(e).length)return e}},isNotEmpty(e){if(typeof e!=`string`&&typeof e!=`object`)return e;if(typeof e==`string`){if(!e)return}else if(Array.isArray(e)){if(!e.length)return}else if(e instanceof Map||e instanceof Set){if(!e.size)return}else if(typeof e==`object`&&!Object.keys(e).length)return;return e}},waitUntil:{hasValue:k(Cs.hasValue),lacksValue:k(Cs.lacksValue),hasValues:k(Cs.hasValues),lacksValues:k(Cs.lacksValues),isIn:k(Cs.isIn),isNotIn:k(Cs.isNotIn),isEmpty:k(Cs.isEmpty),isNotEmpty:k(Cs.isNotEmpty)}},Ts={isHttpStatus(e,t){if(!Io(e,T))throw new O(`${y(e)} is not a valid HTTP status.`,t)},isHttpStatusCategory(e,t,n){if(!Io(e,T))throw new O(`${y(e)} is not a valid HTTP status.`,n);if(!Ss(e,Le[t]))throw new O(`${y(e)} is not a '${t}' HTTP status.`,n)}},Es={assert:Ts,check:{isHttpStatus(e){return Io(e,T)},isHttpStatusCategory(e,t){return Io(e,T)&&Ss(e,Le[t])}},assertWrap:{isHttpStatus(e,t){if(!Io(e,T))throw new O(`${y(e)} is not a valid HTTP status.`,t);return e},isHttpStatusCategory(e,t,n){if(!Io(e,T))throw new O(`${y(e)} is not a valid HTTP status.`,n);if(Ss(e,Le[t]))return e;throw new O(`${y(e)} is not a '${t}' HTTP status.`,n)}},checkWrap:{isHttpStatus(e){if(Io(e,T))return e},isHttpStatusCategory(e,t){if(Io(e,T)&&Ss(e,Le[t]))return e}},waitUntil:{isHttpStatus:k(Ts.isHttpStatus),isHttpStatusCategory:k(Ts.isHttpStatusCategory)}},Ds={instanceOf(e,t,n){if(!(e instanceof t))throw new O(`'${y(e)}' is not an instance of '${t.name}'`,n)},notInstanceOf(e,t,n){if(e instanceof t)throw new O(`'${y(e)}' is an instance of '${t.name}'`,n)}},Os={assert:Ds,check:{instanceOf(e,t){return e instanceof t},notInstanceOf(e,t){return!(e instanceof t)}},assertWrap:{instanceOf(e,t,n){if(e instanceof t)return e;throw new O(`'${y(e)}' is not an instance of '${t.name}'`,n)},notInstanceOf(e,t,n){if(e instanceof t)throw new O(`'${y(e)}' is an instance of '${t.name}'`,n);return e}},checkWrap:{instanceOf(e,t){if(e instanceof t)return e},notInstanceOf(e,t){if(!(e instanceof t))return e}},waitUntil:{instanceOf:k(Ds.instanceOf),notInstanceOf:k(Ds.notInstanceOf)}},ks=[(e,t)=>t in e,(e,t)=>t in e.constructor.prototype];function As(e,t){return e!=null&&(typeof e==`object`||typeof e==`function`?ks:ks.slice(1)).some(n=>{try{return n(e,t)}catch{return!1}})}var js={isKeyOf(e,t,n){if(!As(t,e))throw new O(`'${String(e)}' is not a key of '${y(t)}'.`,n)},isNotKeyOf(e,t,n){if(As(t,e))throw new O(`'${String(e)}' is a key of '${y(t)}'.`,n)},hasKey(e,t,n){if(!As(e,t))throw new O(`'${y(e)}' does not have key '${String(t)}'.`,n)},lacksKey(e,t,n){if(As(e,t))throw new O(`'${y(e)}' has key '${String(t)}'.`,n)},hasKeys(e,t,n){let r=t.filter(t=>!As(e,t));if(r.length)throw new O(`'${y(e)}' does not have keys '${r.join(`,`)}'.`,n)},lacksKeys(e,t,n){let r=t.filter(t=>As(e,t));if(r.length)throw new O(`'${y(e)}' does not lack keys '${r.join(`,`)}'.`,n)},hasDefinedProperty(e,t,n){if(e[t]==null)throw new O(`'${y(e)}' does not have a defined property '${String(t)}'.`,n)},hasDefinedProperties(e,t,n){let r=t.filter(t=>e[t]==null);if(r.length)throw new O(`'${y(e)}' does not have defined properties '${r.join(`,`)}'.`,n)}},Ms={assert:js,check:{isKeyOf(e,t){return As(t,e)},isNotKeyOf(e,t){return!As(t,e)},hasKey:As,lacksKey(e,t){return!As(e,t)},hasKeys(e,t){return t.every(t=>As(e,t))},lacksKeys(e,t){return t.every(t=>!As(e,t))},hasDefinedProperty(e,t){return e[t]!=null},hasDefinedProperties(e,t){return t.every(t=>e[t]!=null)}},assertWrap:{isKeyOf(e,t,n){if(!As(t,e))throw new O(`'${String(e)}' is not a key of '${y(t)}'.`,n);return e},isNotKeyOf(e,t,n){if(As(t,e))throw new O(`'${String(e)}' is a key of '${y(t)}'.`,n);return e},hasKey(e,t,n){if(!As(e,t))throw new O(`'${y(e)}' does not have key '${String(t)}'.`,n);return e},lacksKey(e,t,n){if(As(e,t))throw new O(`'${y(e)}' has key '${String(t)}'.`,n);return e},hasKeys(e,t,n){let r=t.filter(t=>!As(e,t));if(r.length)throw new O(`'${y(e)}' does not have keys '${r.join(`,`)}'.`,n);return e},lacksKeys(e,t,n){let r=t.filter(t=>As(e,t));if(r.length)throw new O(`'${y(e)}' does not lack keys '${r.join(`,`)}'.`,n);return e},hasDefinedProperty(e,t,n){if(e[t]==null)throw new O(`'${y(e)}' does not have a defined property '${String(t)}'.`,n);return e},hasDefinedProperties(e,t,n){let r=t.filter(t=>e[t]==null);if(r.length)throw new O(`'${y(e)}' does not have defined properties '${r.join(`,`)}'.`,n);return e}},checkWrap:{isKeyOf(e,t){if(As(t,e))return e},isNotKeyOf(e,t){if(!As(t,e))return e},hasKey(e,t){if(As(e,t))return e},lacksKey(e,t){if(!As(e,t))return e},hasKeys(e,t){if(t.every(t=>As(e,t)))return e},lacksKeys(e,t){if(t.every(t=>!As(e,t)))return e},hasDefinedProperty(e,t){if(e[t]!=null)return e},hasDefinedProperties(e,t){if(t.every(t=>e[t]!=null))return e}},waitUntil:{isKeyOf:k(js.isKeyOf),isNotKeyOf:k(js.isNotKeyOf),hasKey:k(js.hasKey),lacksKey:k(js.lacksKey),hasKeys:k(js.hasKeys),lacksKeys:k(js.lacksKeys),hasDefinedProperty:k(js.hasDefinedProperty),hasDefinedProperties:k(js.hasDefinedProperties)}};function Ns(e,t,n){if((Array.isArray(e)||typeof e==`string`?e.length:x(e).length)<t)throw new O(`Length '${e.length}' is not at least '${t}'.`,n)}function Ps(e,t,n){if((Array.isArray(e)||typeof e==`string`?e.length:x(e).length)!==t)throw new O(`Length '${e.length}' is not exactly '${t}'.`,n)}var Fs={isLengthAtLeast:Ns,isLengthExactly:Ps},Is={assert:Fs,check:{isLengthAtLeast:((e,t)=>(Array.isArray(e)||typeof e==`string`?e.length:x(e).length)>=t),isLengthExactly:((e,t)=>(Array.isArray(e)||typeof e==`string`?e.length:x(e).length)===t)},assertWrap:{isLengthAtLeast:((e,t,n)=>{if((Array.isArray(e)||typeof e==`string`?e.length:x(e).length)<t)throw new O(`Length '${e.length}' is not at least '${t}'.`,n);return e}),isLengthExactly:((e,t,n)=>{if((Array.isArray(e)||typeof e==`string`?e.length:x(e).length)!==t)throw new O(`Length '${e.length}' is not exactly '${t}'.`,n);return e})},checkWrap:{isLengthAtLeast:((e,t)=>{if((Array.isArray(e)||typeof e==`string`?e.length:x(e).length)>=t)return e}),isLengthExactly:((e,t)=>{if((Array.isArray(e)||typeof e==`string`?e.length:x(e).length)===t)return e})},waitUntil:{isLengthAtLeast:k(Fs.isLengthAtLeast),isLengthExactly:k(Fs.isLengthExactly)}},Ls={assert:{never(e){throw new O(`This code should not have executed.`,e)}},assertWrap:{},check:{},checkWrap:{},waitUntil:{}},Rs={isDefined(e,t){if(e==null)throw new O(`'${y(e)}' is not defined.`,t)},isNullish(e,t){if(e!=null)throw new O(`'${y(e)}' is not a nullish.`,t)}},zs={assert:Rs,check:{isDefined(e){return e!=null},isNullish(e){return e==null}},assertWrap:{isDefined(e,t){if(e==null)throw new O(`'${y(e)}' is not defined.`,t);return e},isNullish(e,t){if(e==null)return e;throw new O(`'${y(e)}' is not nullish.`,t)}},checkWrap:{isDefined:void 0,isNullish:void 0},waitUntil:{isDefined:k(Rs.isDefined),isNullish:k(Rs.isNullish)}},Bs={isInBounds(e,{max:t,min:n},r){if(e<n||t<e)throw new O(`${e} is not within the bounds ${y({min:n,max:t})}`,r)},isOutBounds(e,{min:t,max:n},r){if(t<=e&&e<=n)throw new O(`${e} is not outside the bounds ${y({min:t,max:n})}`,r)},isInteger(e,t){if(typeof e!=`number`||isNaN(e)||!Number.isInteger(e))throw new O(`${e} is not an integer.`,t)},isNotInteger(e,t){if(Number.isInteger(e))throw new O(`${e} is an integer.`,t)},isAbove(e,t,n){if(e<=t)throw new O(`${e} is not above ${t}`,n)},isAtLeast(e,t,n){if(e<t)throw new O(`${e} is not at least ${t}`,n)},isBelow(e,t,n){if(e>=t)throw new O(`${e} is not below ${t}`,n)},isAtMost(e,t,n){if(e>t)throw new O(`${e} is not at most ${t}`,n)},isNaN(e,t){if(!isNaN(e))throw new O(`${e} is not NaN`,t)},isFinite(e,t){if(isNaN(e)||e===1/0||e===-1/0)throw new O(`${e} is not finite`,t)},isInfinite(e,t){if(e!==1/0&&e!==-1/0)throw new O(`${e} is not infinite`,t)},isApproximately(e,t,n,r){if(e<t-n||e>t+n)throw new O(`${e} is not within ±${n} of ${t}`,r)},isNotApproximately(e,t,n,r){if(e>=t-n&&e<=t+n)throw new O(`${e} is within ±${n} of ${t}`,r)}},Vs={assert:Bs,check:{isInBounds(e,{max:t,min:n}){return n<=e&&e<=t},isOutBounds(e,{max:t,min:n}){return e<n||t<e},isInteger(e){return typeof e==`number`&&!isNaN(e)&&Number.isInteger(e)},isNotInteger(e){return typeof e!=`number`||isNaN(e)||!Number.isInteger(e)},isAbove(e,t){return e>t},isAtLeast(e,t){return e>=t},isBelow(e,t){return e<t},isAtMost(e,t){return e<=t},isNaN(e){return isNaN(e)},isFinite(e){return!isNaN(e)&&e!==1/0&&e!==-1/0},isInfinite(e){return e===1/0||e===-1/0},isApproximately(e,t,n){return t-n<=e&&e<=t+n},isNotApproximately(e,t,n){return e<t-n||e>t+n}},assertWrap:{isInBounds(e,{max:t,min:n},r){if(e<n||t<e)throw new O(`${e} is not within the bounds ${y({min:n,max:t})}`,r);return e},isOutBounds(e,{min:t,max:n},r){if(t<=e&&e<=n)throw new O(`${e} is not outside the bounds ${y({min:t,max:n})}`,r);return e},isInteger(e,t){if(typeof e!=`number`||isNaN(e)||!Number.isInteger(e))throw new O(`${e} is not an integer.`,t);return e},isNotInteger(e,t){if(Number.isInteger(e))throw new O(`${e} is an integer.`,t);return e},isAbove(e,t,n){if(e<=t)throw new O(`${e} is not above ${t}`,n);return e},isAtLeast(e,t,n){if(e<t)throw new O(`${e} is not at least ${t}`,n);return e},isBelow(e,t,n){if(e>=t)throw new O(`${e} is not below ${t}`,n);return e},isAtMost(e,t,n){if(e>t)throw new O(`${e} is not at most ${t}`,n);return e},isNaN(e,t){if(!isNaN(e))throw new O(`${e} is not NaN`,t);return e},isFinite(e,t){if(isNaN(e)||e===1/0||e===-1/0)throw new O(`${e} is not finite`,t);return e},isInfinite(e,t){if(e!==1/0&&e!==-1/0)throw new O(`${e} is not infinite`,t);return e},isApproximately(e,t,n,r){if(e<t-n||e>t+n)throw new O(`${e} is not within ±${n} of ${t}`,r);return e},isNotApproximately(e,t,n,r){if(e>=t-n&&e<=t+n)throw new O(`${e} is within ±${n} of ${t}`,r);return e}},checkWrap:{isInBounds(e,{max:t,min:n}){if(n<=e&&e<=t)return e},isOutBounds(e,{max:t,min:n}){if(e<n||t<e)return e},isInteger(e){if(typeof e==`number`&&!isNaN(e)&&Number.isInteger(e))return e},isNotInteger(e){if(typeof e!=`number`||isNaN(e)||!Number.isInteger(e))return e},isAbove(e,t){if(e>t)return e},isAtLeast(e,t){if(e>=t)return e},isBelow(e,t){if(e<t)return e},isAtMost(e,t){if(e<=t)return e},isNaN(e){if(isNaN(e))return e},isFinite(e){if(!(isNaN(e)||e===1/0||e===-1/0))return e},isInfinite(e){if(e===1/0||e===-1/0)return e},isApproximately(e,t,n){if(t-n<=e&&e<=t+n)return e},isNotApproximately(e,t,n){if(e<t-n||e>t+n)return e}},waitUntil:{isInBounds:k(Bs.isInBounds),isOutBounds:k(Bs.isOutBounds),isInteger:k(Bs.isInteger),isNotInteger:k(Bs.isNotInteger),isAbove:k(Bs.isAbove),isAtLeast:k(Bs.isAtLeast),isBelow:k(Bs.isBelow),isAtMost:k(Bs.isAtMost),isNaN:k(Bs.isNaN),isFinite:k(Bs.isFinite),isInfinite:k(Bs.isInfinite),isApproximately:k(Bs.isApproximately),isNotApproximately:k(Bs.isNotApproximately)}};function Hs(e,t,n,r,i){return Ws(...Us(e,t,n,r,i),!1)}function Us(e,t,n,r,i){let a=Array.isArray(n);return[a?e:vs,a?t:e,a?n:t,a?r:n,a?i:r]}function Ws(e,t,n,r,i,a){let o=t(...n);if(o instanceof Promise)return new Promise(async(n,s)=>{try{let t=await o;e(t,r),a?n(t):n()}catch(e){s(new O(`Output from '${t.name}' did not produce expected output. ${C(e)}`,i))}});try{return e(o,r),a?o:void 0}catch(e){throw new O(`Output from '${t.name}' did not produce expected output. ${C(e)}`,i)}}function Gs(e,t,n,r,i){try{let a=Ws(...Us(e,t,n,r,i),!1);return a instanceof Promise?new Promise(async e=>{try{await a,e(!0)}catch{e(!1)}}):!0}catch{return!1}}function Ks(e,t,n,r,i){return Ws(...Us(e,t,n,r,i),!0)}function qs(e,t,n,r,i){try{let a=Ws(...Us(e,t,n,r,i),!0);return a instanceof Promise?new Promise(async e=>{try{e(await a)}catch{e(void 0)}}):a}catch{return}}var Js=Symbol(`not set`);async function Ys(e,t,n,r,i,a){let o=Array.isArray(n),s=o?e:vs,c=o?t:e,l=o?n:t,u=o?r:n,d=Eo(o?i:r),f=o?a:i,p=uo(d.timeout,{milliseconds:!0}).milliseconds,m=uo(d.interval,{milliseconds:!0}),h=Js,g;async function _(){try{h=await Ws(s,c,l,u,void 0,!0)}catch(e){h=Js,g=w(e)}}let ee=Date.now();for(;h===Js;)if(await _(),await mo(m),Date.now()-ee>=p)throw Ie(g,Fe(f,`Timeout of '${p}' milliseconds exceeded waiting for callback value to match expectations`));return h}var Xs={assert:{output:Hs},check:{output:Gs},assertWrap:{output:Ks},checkWrap:{output:qs},waitUntil:{output:Ys}},Zs={isPropertyKey(e,t){if(typeof e!=`string`&&typeof e!=`number`&&typeof e!=`symbol`)throw new O(`'${y(e)}' is not a PropertyKey.`,t)},isNotPropertyKey(e,t){if(typeof e==`string`||typeof e==`number`||typeof e==`symbol`)throw new O(`'${y(e)}' is a PropertyKey.`,t)},isPrimitive(e,t){if(!ze(e))throw new O(`'${y(e)}' is not a Primitive.`,t)},isNotPrimitive(e,t){if(ze(e))throw new O(`'${y(e)}' is not a Primitive.`,t)}},Qs={assert:Zs,check:{isNotPrimitive(e){return!ze(e)},isNotPropertyKey(e){return typeof e!=`string`&&typeof e!=`number`&&typeof e!=`symbol`},isPrimitive(e){return ze(e)},isPropertyKey(e){return typeof e==`string`||typeof e==`number`||typeof e==`symbol`}},assertWrap:{isNotPrimitive(e,t){if(ze(e))throw new O(`'${y(e)}' is not a Primitive.`,t);return e},isNotPropertyKey(e,t){if(typeof e==`string`||typeof e==`number`||typeof e==`symbol`)throw new O(`'${y(e)}' is a PropertyKey.`,t);return e},isPrimitive(e,t){if(!ze(e))throw new O(`'${y(e)}' is not a Primitive.`,t);return e},isPropertyKey(e,t){if(typeof e!=`string`&&typeof e!=`number`&&typeof e!=`symbol`)throw new O(`'${y(e)}' is not a PropertyKey.`,t);return e}},checkWrap:{isNotPrimitive(e){if(!ze(e))return e},isNotPropertyKey(e){if(typeof e!=`string`&&typeof e!=`number`&&typeof e!=`symbol`)return e},isPrimitive(e){if(ze(e))return e},isPropertyKey(e){if(typeof e==`string`||typeof e==`number`||typeof e==`symbol`)return e}},waitUntil:{isNotPrimitive:k(Zs.isNotPrimitive),isNotPropertyKey:k(Zs.isNotPropertyKey),isPrimitive:k(Zs.isPrimitive),isPropertyKey:k(Zs.isPropertyKey)}},$s={isPromiseLike(e,t){if(!(e instanceof Promise)&&!(e&&typeof e==`object`&&`then`in e&&typeof e.then==`function`))throw new O(`'${y(e)}' is not a PromiseLike.`,t)},isNotPromiseLike(e,t){if(e instanceof Promise||e&&typeof e==`object`&&`then`in e&&typeof e.then==`function`)throw new O(`'${y(e)}' is a PromiseLike.`,t)},isPromise(e,t){if(!(e instanceof Promise))throw new O(`'${y(e)}' is not a Promise.`,t)},isNotPromise(e,t){if(e instanceof Promise)throw new O(`'${y(e)}' is a Promise.`,t)}},ec={assert:$s,check:{isPromiseLike(e){return e instanceof Promise||e&&typeof e==`object`&&`then`in e&&typeof e.then==`function`},isNotPromiseLike(e){return!(e instanceof Promise||e&&typeof e==`object`&&`then`in e&&typeof e.then==`function`)},isPromise(e){return e instanceof Promise},isNotPromise(e){return!(e instanceof Promise)}},assertWrap:{isPromiseLike(e,t){if(!(e instanceof Promise)&&!(e&&typeof e==`object`&&`then`in e&&typeof e.then==`function`))throw new O(`'${y(e)}' is not a PromiseLike.`,t);return e},isNotPromiseLike(e,t){if(e instanceof Promise||e&&typeof e==`object`&&`then`in e&&typeof e.then==`function`)throw new O(`'${y(e)}' is a PromiseLike.`,t);return e},isPromise(e,t){if(!(e instanceof Promise))throw new O(`'${y(e)}' is not a Promise.`,t);return e},isNotPromise(e,t){if(e instanceof Promise)throw new O(`'${y(e)}' is a Promise.`,t);return e}},checkWrap:{isPromiseLike(e){if(e instanceof Promise||e&&typeof e==`object`&&`then`in e&&typeof e.then==`function`)return e},isNotPromiseLike(e){if(!(e instanceof Promise||e&&typeof e==`object`&&`then`in e&&typeof e.then==`function`))return e},isPromise(e){if(e instanceof Promise)return e},isNotPromise(e){if(!(e instanceof Promise))return e}},waitUntil:{isPromiseLike:k($s.isPromiseLike,!0),isNotPromiseLike:k($s.isNotPromiseLike,!0),isPromise:k($s.isPromise,!0),isNotPromise:k($s.isNotPromise,!0)}},tc={matches(e,t,n){if(!t.test(e))throw new O(`'${e}' does not match ${t}`,n)},mismatches(e,t,n){if(t.test(e))throw new O(`'${e}' matches ${t}`,n)}},nc={assert:tc,check:{matches(e,t){return t.test(e)},mismatches(e,t){return!t.test(e)}},assertWrap:{matches(e,t,n){if(!t.test(e))throw new O(`'${e}' does not match ${t}`,n);return e},mismatches(e,t,n){if(t.test(e))throw new O(`'${e}' matches ${t}`,n);return e}},checkWrap:{matches(e,t){if(t.test(e))return e},mismatches(e,t){if(!t.test(e))return e}},waitUntil:{matches:k(tc.matches,!0),mismatches:k(tc.mismatches,!0)}},rc={isArray(e,t){if(!Array.isArray(e))throw new O(`'${y(e)}' is not an array.`,t)},isBigInt(e,t){if(typeof e!=`bigint`)throw new O(`'${y(e)}' is not a bigint.`,t)},isBoolean(e,t){if(typeof e!=`boolean`)throw new O(`'${y(e)}' is not a boolean.`,t)},isFunction(e,t){if(typeof e!=`function`)throw new O(`'${y(e)}' is not a function.`,t)},isNull(e,t){if(e!==null)throw new O(`'${y(e)}' is not nul.`,t)},isNumber(e,t){if(typeof e!=`number`||isNaN(e))throw new O(`'${y(e)}' is not a number.`,t)},isObject(e,t){if(Array.isArray(e)||typeof e!=`object`||!e)throw new O(`'${y(e)}' is not a non-null object.`,t)},isPlainObject(e,t){let n=Object.getPrototypeOf(e);if(typeof e!=`object`||!e||n!=null&&n!==Object.prototype&&Object.getPrototypeOf(n)!=null||Symbol.toStringTag in e||Symbol.iterator in e)throw new O(`'${y(e)}' is not a plain object.`,t)},isString(e,t){if(typeof e!=`string`)throw new O(`'${y(e)}' is not a string.`,t)},isSymbol(e,t){if(typeof e!=`symbol`)throw new O(`'${y(e)}' is not a symbol.`,t)},isUndefined(e,t){if(e!==void 0)throw new O(`'${y(e)}' is not a undefined.`,t)},isNotArray(e,t){if(Array.isArray(e))throw new O(`'${y(e)}' is an array.`,t)},isNotBigInt(e,t){if(typeof e==`bigint`)throw new O(`'${y(e)}' is a bigint.`,t)},isNotBoolean(e,t){if(typeof e==`boolean`)throw new O(`'${y(e)}' is a boolean.`,t)},isNotFunction(e,t){if(typeof e==`function`)throw new O(`'${y(e)}' is a function.`,t)},isNotNull(e,t){if(e===null)throw new O(`'${y(e)}' is a null.`,t)},isNotNumber(e,t){if(typeof e==`number`&&!isNaN(e))throw new O(`'${y(e)}' is a number.`,t)},isNotObject(e,t){if(!Array.isArray(e)&&typeof e==`object`&&e)throw new O(`'${y(e)}' is a non-null object.`,t)},isNotPlainObject(e,t){let n=Object.getPrototypeOf(e);if(!(typeof e!=`object`||!e||n!=null&&n!==Object.prototype&&Object.getPrototypeOf(n)!=null||Symbol.toStringTag in e||Symbol.iterator in e))throw new O(`'${y(e)}' is a plain object.`,t)},isNotString(e,t){if(typeof e==`string`)throw new O(`'${y(e)}' is a string.`,t)},isNotSymbol(e,t){if(typeof e==`symbol`)throw new O(`'${y(e)}' is a symbol.`,t)},isNotUndefined(e,t){if(e===void 0)throw new O(`'${y(e)}' is a undefined.`,t)}},ic={assert:rc,check:{isArray(e){return Array.isArray(e)},isBigInt(e){return typeof e==`bigint`},isBoolean(e){return typeof e==`boolean`},isFunction(e){return typeof e==`function`},isNull(e){return e===null},isNumber(e){return typeof e==`number`&&!isNaN(e)},isObject(e){return!Array.isArray(e)&&typeof e==`object`&&!!e},isPlainObject(e){if(typeof e!=`object`||!e)return!1;let t=Object.getPrototypeOf(e);return(t==null||t===Object.prototype||Object.getPrototypeOf(t)==null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e)},isString(e){return typeof e==`string`},isSymbol(e){return typeof e==`symbol`},isUndefined(e){return e===void 0},isNotArray(e){return!Array.isArray(e)},isNotBigInt(e){return typeof e!=`bigint`},isNotBoolean(e){return typeof e!=`boolean`},isNotFunction(e){return typeof e!=`function`},isNotNull(e){return e!==null},isNotNumber(e){return typeof e!=`number`||isNaN(e)},isNotObject(e){return Array.isArray(e)||typeof e!=`object`||!e},isNotPlainObject(e){if(typeof e!=`object`||!e)return!0;let t=Object.getPrototypeOf(e);return t!=null&&t!==Object.prototype&&Object.getPrototypeOf(t)!=null||Symbol.toStringTag in e||Symbol.iterator in e},isNotString(e){return typeof e!=`string`},isNotSymbol(e){return typeof e!=`symbol`},isNotUndefined(e){return e!==void 0}},assertWrap:{isArray(e,t){if(!Array.isArray(e))throw new O(`'${y(e)}' is not an array.`,t);return e},isBigInt(e,t){if(typeof e!=`bigint`)throw new O(`'${y(e)}' is not a bigint.`,t);return e},isBoolean(e,t){if(typeof e!=`boolean`)throw new O(`'${y(e)}' is not a boolean.`,t);return e},isFunction(e,t){if(typeof e!=`function`)throw new O(`'${y(e)}' is not a function.`,t);return e},isNull(e,t){if(e!==null)throw new O(`'${y(e)}' is not nul.`,t);return e},isNumber(e,t){if(typeof e!=`number`||isNaN(e))throw new O(`'${y(e)}' is not a number.`,t);return e},isObject(e,t){if(Array.isArray(e)||typeof e!=`object`||!e)throw new O(`'${y(e)}' is not a non-null object.`,t);return e},isPlainObject(e,t){let n=Object.getPrototypeOf(e);if(typeof e!=`object`||!e||n!=null&&n!==Object.prototype&&Object.getPrototypeOf(n)!=null||Symbol.toStringTag in e||Symbol.iterator in e)throw new O(`'${y(e)}' is not a plain object.`,t);return e},isString(e,t){if(typeof e!=`string`)throw new O(`'${y(e)}' is not a string.`,t);return e},isSymbol(e,t){if(typeof e!=`symbol`)throw new O(`'${y(e)}' is not a symbol.`,t);return e},isUndefined(e,t){if(e!==void 0)throw new O(`'${y(e)}' is not a undefined.`,t);return e},isNotArray(e,t){if(Array.isArray(e))throw new O(`'${y(e)}' is an array.`,t);return e},isNotBigInt(e,t){if(typeof e==`bigint`)throw new O(`'${y(e)}' is a bigint.`,t);return e},isNotBoolean(e,t){if(typeof e==`boolean`)throw new O(`'${y(e)}' is a boolean.`,t);return e},isNotFunction(e,t){if(typeof e==`function`)throw new O(`'${y(e)}' is a function.`,t);return e},isNotNull(e,t){if(e===null)throw new O(`'${y(e)}' is a null.`,t);return e},isNotNumber(e,t){if(typeof e==`number`&&!isNaN(e))throw new O(`'${y(e)}' is a number.`,t);return e},isNotObject(e,t){if(!Array.isArray(e)&&typeof e==`object`&&e)throw new O(`'${y(e)}' is a non-null object.`,t);return e},isNotPlainObject(e,t){let n=Object.getPrototypeOf(e);if(typeof e!=`object`||!e||n!=null&&n!==Object.prototype&&Object.getPrototypeOf(n)!=null||Symbol.toStringTag in e||Symbol.iterator in e)return e;throw new O(`'${y(e)}' is a plain object.`,t)},isNotString(e,t){if(typeof e==`string`)throw new O(`'${y(e)}' is a string.`,t);return e},isNotSymbol(e,t){if(typeof e==`symbol`)throw new O(`'${y(e)}' is a symbol.`,t);return e},isNotUndefined(e,t){if(e===void 0)throw new O(`'${y(e)}' is a undefined.`,t);return e}},checkWrap:{isArray(e){if(Array.isArray(e))return e},isBigInt(e){if(typeof e==`bigint`)return e},isBoolean(e){if(typeof e==`boolean`)return e},isFunction(e){if(typeof e==`function`)return e},isNull(e){if(e===null)return e},isNumber(e){if(typeof e==`number`&&!isNaN(e))return e},isObject(e){if(!Array.isArray(e)&&typeof e==`object`&&e)return e},isPlainObject(e){if(typeof e!=`object`||!e)return;let t=Object.getPrototypeOf(e);if((t==null||t===Object.prototype||Object.getPrototypeOf(t)==null)&&!(Symbol.toStringTag in e)&&!(Symbol.iterator in e))return e},isString(e){if(typeof e==`string`)return e},isSymbol(e){if(typeof e==`symbol`)return e},isNotArray(e){if(!Array.isArray(e))return e},isNotBigInt(e){if(typeof e!=`bigint`)return e},isNotBoolean(e){if(typeof e!=`boolean`)return e},isNotFunction(e){if(typeof e!=`function`)return e},isNotNull(e){if(e!==null)return e},isNotNumber(e){if(typeof e!=`number`||isNaN(e))return e},isNotObject(e){if(Array.isArray(e)||typeof e!=`object`||!e)return e},isNotPlainObject(e){if(typeof e!=`object`||!e)return e;let t=Object.getPrototypeOf(e);if(t!=null&&t!==Object.prototype&&Object.getPrototypeOf(t)!=null||Symbol.toStringTag in e||Symbol.iterator in e)return e},isNotString(e){if(typeof e!=`string`)return e},isNotSymbol(e){if(typeof e!=`symbol`)return e}},waitUntil:{isArray:k(rc.isArray),isBigInt:k(rc.isBigInt),isBoolean:k(rc.isBoolean),isFunction:k(rc.isFunction),isNull:k(rc.isNull),isNumber:k(rc.isNumber),isObject:k(rc.isObject),isPlainObject:k(rc.isPlainObject),isString:k(rc.isString),isSymbol:k(rc.isSymbol),isUndefined:k(rc.isUndefined),isNotArray:k(rc.isNotArray),isNotBigInt:k(rc.isNotBigInt),isNotBoolean:k(rc.isNotBoolean),isNotFunction:k(rc.isNotFunction),isNotNull:k(rc.isNotNull),isNotNumber:k(rc.isNotNumber),isNotObject:k(rc.isNotObject),isNotPlainObject:k(rc.isNotPlainObject),isNotString:k(rc.isNotString),isNotSymbol:k(rc.isNotSymbol),isNotUndefined:k(rc.isNotUndefined)}},ac;(function(e){e.Assert=`assert`,e.AssertWrap=`assert-wrap`,e.CheckWrap=`check-wrap`,e.Check=`check`})(ac||={});function oc(e,t,n){cc(e,{noError:`No error.`,notInstance:`'${y(e)}' is not an error instance.`},t,n)}function sc(e,t,n){cc(e,{noError:`No Error was thrown.`,notInstance:`Thrown value '${y(e)}' is not an error instance.`},t,n)}function cc(e,t,n,r){if(!e)throw new O(t.noError,r);if(!(e instanceof Error))throw new O(t.notInstance,r);if(n?.matchConstructor&&!(e instanceof n.matchConstructor))throw new O(`Error constructor '${e.constructor.name}' did not match expected constructor '${n.matchConstructor.name}'.`,r);if(n?.matchMessage){let t=C(e);if(typeof n.matchMessage==`string`){if(!xo(t,n.matchMessage))throw new O(`Error message\n\n'${t}'\n\ndoes not contain\n\n'${n.matchMessage}'.`,r)}else if(!t.match(n.matchMessage))throw new O(`Error message\n\n'${t}'\n\ndoes not match RegExp\n\n'${n.matchMessage}'.`,r)}}function lc(e,t){if(!e||!(e instanceof Error)||t?.matchConstructor&&!(e instanceof t.matchConstructor))return!1;if(t?.matchMessage){let n=C(e);if(typeof t.matchMessage==`string`){if(!xo(n,t.matchMessage))return!1}else if(!n.match(t.matchMessage))return!1}return!0}function uc(e,t,n,r){let i;try{let a=t instanceof Promise?t:t();if(a instanceof Promise)return new Promise(async(t,o)=>{try{await a}catch(e){i=w(e)}try{sc(i,n,r),e===ac.Assert?t():e===ac.Check?t(!0):t(i)}catch(n){e===ac.CheckWrap?t(void 0):e===ac.Check?t(!1):o(w(n))}})}catch(e){i=w(e)}try{return sc(i,n,r),e===ac.Check?!0:e===ac.Assert?void 0:i}catch(t){if(e===ac.CheckWrap)return;if(e===ac.Check)return!1;throw t}}function dc(e,t,n){try{let r=t instanceof Promise?t:t();return r instanceof Promise?new Promise(async(t,i)=>{try{let n=await r;e===ac.Check?t(!0):e===ac.Assert?t():t(n)}catch(r){let a=w(r);e===ac.CheckWrap?t(void 0):e===ac.Check?t(!1):i(new O(`Expected no error but got '${C(a)}'.`,n))}}):e===ac.Check?!0:e===ac.Assert?void 0:r}catch(t){let r=w(t);if(e===ac.CheckWrap)return;if(e===ac.Check)return!1;throw new O(`Expected no error but got '${C(r)}'.`,n)}}function fc(e,t,n){return uc(ac.Assert,e,t,n)}function pc(e,t){return uc(ac.Check,e,t)}function mc(e,t,n){return uc(ac.AssertWrap,e,t,n)}function hc(e,t,n){return uc(ac.CheckWrap,e,t,n)}var gc=k(oc);function _c(e,t,n,r){let i=typeof e==`function`||e instanceof Promise?void 0:e,a=i?t:e,o=typeof n==`object`?r:n,s=typeof n==`object`?n:t;if(typeof a!=`function`)throw TypeError(`Callback is not a function, got '${y(a)}'`);return gc(i,async()=>{try{await a();return}catch(e){return w(e)}},s,o)}function vc(e,t){return dc(ac.Assert,e,t)}function yc(e){return dc(ac.Check,e)}function bc(e,t){return dc(ac.AssertWrap,e,t)}function xc(e,t){return dc(ac.CheckWrap,e,t)}function Sc(e){}var Cc=k(Sc),wc={assert:{throws:fc,doesNotThrow:vc,isError:oc},check:{throws:pc,doesNotThrow:yc,isError(e,t){return lc(e,t)}},assertWrap:{throws:mc,doesNotThrow:bc,isError(e,t,n){return cc(e,{noError:`No error.`,notInstance:`'${y(e)}' is not an error instance.`},t,n),e}},checkWrap:{throws:hc,doesNotThrow:xc,isError(e,t){if(lc(e,t))return e}},waitUntil:{throws:_c,doesNotThrow:Cc,isError:k(oc)}},Tc=/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12}$/i,Ec={isUuid(e,t){if(!String(e).match(Tc))throw new O(`'${String(e)}' is not a UUID.`,t)},isNotUuid(e,t){if(String(e).match(Tc))throw new O(`'${String(e)}' is a UUID.`,t)}},Dc={assert:Ec,check:{isUuid(e){return!!String(e).match(Tc)},isNotUuid(e){return!String(e).match(Tc)}},assertWrap:{isUuid(e,t){if(!String(e).match(Tc))throw new O(`'${String(e)}' is not a UUID.`,t);return e},isNotUuid(e,t){if(String(e).match(Tc))throw new O(`'${String(e)}' is a UUID.`,t);return e}},checkWrap:{isUuid(e){if(String(e).match(Tc))return e},isNotUuid(e){if(!String(e).match(Tc))return e}},waitUntil:{isUuid:k(Ec.isUuid),isNotUuid:k(Ec.isNotUuid)}},Oc={...Ls.assert,...Oo.assert,...Po.assert,...Bo.assert,...Ro.assert,...Es.assert,...Os.assert,...Go.assert,...Ms.assert,...Is.assert,...zs.assert,...Vs.assert,...Xs.assert,...Qs.assert,...ec.assert,...nc.assert,...ic.assert,...ys.assert,...wc.assert,...Dc.assert,...ws.assert},kc=[Oo,Po,Bo,Ro,Es,Os,Go,Ms,Is,Ls,zs,Vs,Xs,Qs,ec,nc,ic,ys,wc,Dc,ws],Ac=Object.assign({},...kc.map(e=>e.check)),A=Object.assign(function(e){return!!e},Ac);function jc(e,t,n){return Nc(e,t,n,new Map)}function Mc(e,t,n){let r=n.get(e)||new Set;return r.has(t)?!0:(r.add(t),n.set(e,r),!1)}function Nc(e,t,n,r){if(e=Pc(e),t=Pc(t),A.isObject(e)&&A.isObject(t)){if(Mc(e,t,r))return!0;if(!Nc(x(e).sort(),x(t).sort(),n,r))return!1;let i=!1,a=x(e).map(a=>{let o=Nc(e[a],t[a],n,r);return A.isPromise(o)&&(i=!0),o});return Fc(i,a)}if(A.isArray(e)&&A.isArray(t)){if(Mc(e,t,r))return!0;if(e.length!==t.length)return!1;let i=!1,a=e.map((e,a)=>{let o=Nc(e,t[a],n,r);return A.isPromise(o)&&(i=!0),o});return Fc(i,a)}return n(e,t)}function Pc(e){return e instanceof Set?Array.from(e.entries()).sort():e instanceof Map?Object.fromEntries(e.entries()):e instanceof RegExp?e.source:e}function Fc(e,t){return e?new Promise(async(e,n)=>{try{e((await Promise.all(t)).every(A.isTrue))}catch(e){n(w(e))}}):t.every(A.isTrue)}var Ic=Object.assign({},...kc.map(e=>e.assertWrap)),Lc=Object.assign(function(e,t){if(!e)throw new O(`Assertion failed.`,t);return e},Ic);function Rc(e){return{equals(){},notEquals(){},matches(){},notMatches(){},slowEquals(){}}}var zc={assert:{tsType:Rc},assertWrap:{tsType:void 0},check:{tsType:void 0},checkWrap:{tsType:void 0},waitUntil:{tsType:void 0}},Bc={fail(e){throw new O(`Failure triggered.`,e)}},Vc={...zc.assert,...Oc,...Bc},Hc=Object.assign(function(e,t){if(!e)throw new O(`Assertion failed.`,t)},Vc),Uc=Object.assign({},...kc.map(e=>e.checkWrap)),Wc=Object.assign(function(e){if(e)return e},Uc);function Gc(e,t){return A.hasKey(e,`entryType`)&&e.entryType===t}function Kc(e,t){return e.controlType===t}var qc;(function(e){e.Checkbox=`checkbox`,e.Color=`color`,e.Custom=`custom`,e.Dropdown=`dropdown`,e.Hidden=`hidden`,e.Number=`number`,e.Text=`text`})(qc||={});var Jc=Symbol(`any-type`),Yc={[qc.Checkbox]:!1,[qc.Color]:``,[qc.Custom]:void 0,[qc.Dropdown]:``,[qc.Hidden]:Jc,[qc.Number]:0,[qc.Text]:``};function Xc(e,t){if(!e)return[];let n=[];return Object.entries(e).forEach(([e,r])=>{if(r.controlType===qc.Custom)return;let i=Yc[r.controlType];i!==Jc&&(typeof i!=typeof r.initValue&&n.push(Error(`Control '${e}' in page '${t}' has invalid initValue '${r.initValue}': expected initValue of type ${typeof i} because the control is of type ${r.controlType}.`)),e||n.push(Error(`'${t}' cannot have an empty control name.`)))}),n}function Zc(e,t,n){let r=t;if(e.has(r))return e.get(r);{let t=n();return A.isPromise(t)?new Promise(async(n,i)=>{try{let i=await t;e.set(r,i),n(i)}catch(e){i(w(e))}}):(e.set(r,t),t)}}function Qc(e,t,n){if(t in e)return e[t];{let r=n();return A.isPromise(r)?new Promise(async(n,i)=>{try{let i=await r;e[t]=i,n(i)}catch(e){i(w(e))}}):(e[t]=r,r)}}function $c(e){return x(e).map(t=>[t,e[t]])}function el(e){return Object.fromEntries(e)}function tl(e,t,n){return e.reduce((e,r,i,a)=>{let o=t(r,i,a);return n(o,r,i,a)&&e.push(o),e},[])}function nl(e,t,n={}){try{let n=!1,r=e.map((e,r,i)=>{let a=t(e,r,i);if(a instanceof Promise)return n=!0,a;if(a)return[a.key,a.value]}).filter(A.isTruthy);return n?new Promise(async(e,t)=>{try{e(el(tl(await Promise.all(r),e=>{if(e)return Array.isArray(e)?e:[e.key,e.value]},A.isTruthy)))}catch(e){t(w(e))}}):el(r)}catch(e){throw w(e)}}function rl(e,t){let n=[],r=!1;for(let i=0;i<e;i++){let e=t(i);A.isPromise(e)&&(r=!0),n.push(e)}return r?Promise.all(n):n}function il(e){return Array.isArray(e)?e:[e]}function al({min:e,max:t}){let{min:n,max:r}=Re({min:Math.floor(e),max:Math.floor(t)}),i=r-n+1,a=Math.ceil(Math.ceil(Math.log2(i))/8);if(a>65e3)throw RangeError(`Cannot create a random integer so large. ({min: ${n}, max: ${r}})`);let o=Math.floor(256**a/i)*i,s=new Uint8Array(a),c;do crypto.getRandomValues(s),c=s.reduce((e,t,n)=>e+t*256**n,0);while(c>=o);return n+c%i}function ol(e){return A.isLengthAtLeast(e,1)?e.length===1?e[0]:Error(e.map(e=>C(e).trim()).join(`
`)):Error()}function sl(e,t={}){try{let n=e();return n instanceof Promise?n.catch(e=>t.handleError?t.handleError(e):A.hasKey(t,`fallbackValue`)?t.fallbackValue:w(e)):n}catch(e){return t.handleError?t.handleError(e):A.hasKey(t,`fallbackValue`)?t.fallbackValue:w(e)}}function cl(e){try{return JSON.parse(JSON.stringify(e))}catch(t){throw console.error(`Failed to JSON copy for:`,e),Ie(t,`Failed JSON copy`)}}var ll=`modulepreload`,ul=function(e){return`/structured-render/demo/`+e},dl={},fl={},pl=function(e){return e.pathname.endsWith(`.css`)},ml=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},hl=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=ul(t,n);let r=s(t),i=pl(r);return ml(dl,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?fl[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:ll,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete fl[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(fl[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},gl;(function(e){e.Standard=`stdout`,e.Error=`stderr`})(gl||={});var _l;(function(e){e.Bold=`bold`,e.Debug=`debug`,e.Error=`error`,e.Faint=`faint`,e.Info=`info`,e.Mutate=`mutate`,e.NormalWeight=`normalWeight`,e.Plain=`plain`,e.Reset=`reset`,e.Success=`success`,e.Warning=`warning`})(_l||={});async function vl(){return await Te({async[b.Node](){let e=(await hl(async()=>{let{default:e}=await import(`./ansi-styles-JLbfhppV.js`);return{default:e}},[])).default;return{[_l.Bold]:e.bold.open,[_l.Debug]:e.blueBright.open,[_l.Error]:e.red.open,[_l.Faint]:e.gray.open,[_l.Info]:e.cyan.open,[_l.Mutate]:e.magenta.open,[_l.NormalWeight]:`\x1B[22m`,[_l.Plain]:``,[_l.Reset]:e.reset.open,[_l.Success]:e.green.open,[_l.Warning]:e.yellow.open}},[b.Web](){return Promise.resolve({[_l.Bold]:`font-weight: bold`,[_l.Debug]:`color: blue`,[_l.Error]:`color: red`,[_l.Faint]:`color: grey`,[_l.Info]:`color: teal`,[_l.Mutate]:`color: magenta`,[_l.NormalWeight]:``,[_l.Plain]:``,[_l.Reset]:``,[_l.Success]:`color: green`,[_l.Warning]:`color: orange`})}})}var yl=await vl(),bl={[_l.Bold]:{colors:[yl.bold],logType:gl.Standard},[_l.Debug]:{colors:[yl.debug],logType:gl.Standard},[_l.Faint]:{colors:[yl.faint],logType:gl.Standard},[_l.Info]:{colors:[yl.info],logType:gl.Standard},[_l.Mutate]:{colors:[yl.mutate,yl.bold],logType:gl.Standard},[_l.NormalWeight]:{colors:[yl.normalWeight],logType:gl.Standard},[_l.Plain]:{colors:[],logType:gl.Standard},[_l.Reset]:{colors:[yl.reset],logType:gl.Standard},[_l.Success]:{colors:[yl.success,yl.bold],logType:gl.Standard},[_l.Error]:{colors:[yl.error,yl.bold],logType:gl.Error},[_l.Warning]:{colors:[yl.warning],logType:gl.Error}};function xl({value:e,prefix:t}){return String(e).startsWith(t)?String(e):`${t}${String(e)}`}function Sl({value:e,prefix:t}){return e.startsWith(t)?e.slice(t.length):e}function Cl(e,t){try{let n=!1,r=$c(e).map(([r,i])=>{let a=t(r,i,e);if(a instanceof Promise)return n=!0,a;if(a)return[a.key,a.value]}).filter(A.isTruthy);return n?new Promise(async(e,t)=>{try{e(el(tl(await Promise.all(r),e=>{if(e)return Array.isArray(e)?e:[e.key,e.value]},A.isTruthy)))}catch(e){t(w(e))}}):el(r)}catch(e){throw w(e)}}function wl(e,t){return Cl(e,(n,r)=>{let i=r,a=t(r,e);return a instanceof Promise?a.then(e=>({key:i,value:e})):{key:i,value:a}})}function Tl(e,...t){let n={...e};return t.forEach(e=>{e&&$c(e).forEach(([e,t])=>{t!=null&&(n[e]=t)})}),n}function El(e){return Dl({value:e,suffix:`px`})}function Dl({value:e,suffix:t}){return String(e).endsWith(t)?String(e):`${String(e)}${t}`}function Ol({value:e,suffix:t}){return e.endsWith(t)?e.slice(0,Math.max(0,e.length-t.length)):e}async function kl(){return await Te({async[b.Node](){let{inspect:e}=await hl(async()=>{let{inspect:e}=await import(`node:util`);return{inspect:e}},[]);return({args:t,colorKey:n,options:r})=>{let i=t.map(t=>typeof t==`string`?t:e(t));return{text:[r.omitColors?``:r.colorConfig[n].colors.join(``),i.join(`
`),r.omitColors?``:r.colorConfig[_l.Reset].colors.join(``)].join(``),css:void 0}}},[b.Web](){return({args:e,colorKey:t,options:n})=>{let r=n.omitColors?void 0:tl(n.colorConfig[t].colors,e=>Ol({value:e,suffix:`;`}),A.isTruthy).join(`; `);return{text:[e.map(e=>typeof e==`string`?e:e instanceof Error?C(e):y(e)).join(`
`),n.omitColors?``:n.colorConfig[_l.Reset].colors.join(``)].join(``),css:r}}}})}var Al=await kl(),jl={colorConfig:bl,omitColors:!1},Ml=Nl({[gl.Error](){},[gl.Standard](){}});function Nl(e,t){let n=Tl(jl,t);function r(t){e[n.colorConfig[t.colorKey].logType](Al({...t,options:n}))}let i=wl(_l,e=>(...t)=>r({args:t,colorKey:e}));return{...i,if(e){return e?i:Ml}}}var Pl=Nl(we(b.Node)?{[gl.Error]({text:e}){process.stderr.write(e+`
`)},[gl.Standard]({text:e}){process.stdout.write(e+`
`)}}:{[gl.Error]({text:e,css:t}){console.error(xl({value:e,prefix:`%c`}),t)},[gl.Standard]({text:e,css:t}){console.log(xl({value:e,prefix:`%c`}),t)}});function Fl(e,{digits:t}){if(t==null)return e;let n=10**t,r=e*n;return Number((Math.round(r)/n).toFixed(t))}function Il({searchIn:e,searchFor:t,caseSensitive:n,includeLength:r}){let i=_o(yo(t,{caseSensitive:n}),`g`),a=[],o=[];return e.replace(i,(...n)=>{let r=n[n.length-2];if(typeof r!=`number`)throw TypeError(`Match index "${r}" is not a number. Searching for "${t}" in "${e}".`);let i=n[0];if(typeof i!=`string`)throw TypeError(`regExpMatch should've been a string but was ${typeof i}!`);o.push({index:r,length:i.length}),a.push(r);let s=n[0];if(typeof s!=`string`)throw TypeError(`Original match when searching for "${t}" in "${e}" at index ${r} is not a string.`);return s}),r?o:a}function Ll(e,t,{caseSensitive:n}){let r=Il({searchIn:e,searchFor:t,caseSensitive:n,includeLength:!0}),i=yo(t,{caseSensitive:n});return e.split(i).reduce((t,n,i)=>{let a=r[i],o=t.concat(n);if(a){let t=e.slice(a.index,a.index+a.length);return o.concat(t)}return o},[])}function Rl({value:e,splitter:t}){return e.split(t)}function zl(e,t){let{min:n,max:r}=Re(t);if(t.takeOverflow){let t=r-n+1,i=(e-n)%t;return i<0?n+t+i:n+i}return e>r?n:e<n?r:e}function Bl(e){return e}function Vl(e,t){let n=!1,r=x(e).reduce((r,i)=>{let a=t(i,e[i],e);return a instanceof Promise&&(n=!0),r[i]=a,r},{});return n?new Promise(async(e,t)=>{try{await Promise.all(x(r).map(async e=>{let t=await r[e];r[e]=t})),e(r)}catch(e){t(w(e))}}):r}function Hl(e,t){return el($c(e).filter(([n,r])=>t(n,r,e)))}function Ul(e,t){return Hl(e,e=>!t.includes(e))}function Wl(e){return x(e).map(t=>e[t])}function Gl(e,{keepNewLines:t}={}){return t?e.trim().replaceAll(/[^\S\r\n]+/g,` `).replaceAll(/[^\S\r\n]?\n+[^\S\r\n]?/g,`
`):e.trim().replaceAll(/\s+/g,` `)}var Kl=`abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789`.split(``);function ql(e=16){let t=``;for(let n=0;n<e;n++){let e=al({min:0,max:Kl.length-1});t+=Kl[e]}return t}var Jl;(function(e){e.Upper=`upper`,e.Lower=`lower`})(Jl||={});var Yl={firstLetterCase:Jl.Lower};function Xl(e,t){if(!e.length)return``;let n=e[0];return(t===Jl.Upper?n.toUpperCase():n.toLowerCase())+e.slice(1)}function Zl(e,t={}){let n=e.toLowerCase();return n.length?Xl(n.replace(/^-+/,``).replace(/-{2,}/g,`-`).replace(/-(?:.|$)/g,e=>{let t=e[1];return t?t.toUpperCase():``}),Tl(Yl,t).firstLetterCase):``}function Ql(e,t=`and`){if(e.length<2)return e.join(``);let n=e.length>2?`, `:` `;return`${e.slice(0,-1).join(n)}${n}${t} ${e[e.length-1]}`}function $l({value:e,wrapper:t}){return xl({value:Dl({value:e,suffix:t}),prefix:t})}function eu(){function e(e){return class extends CustomEvent{static type=e;constructor(t){super(e,{bubbles:!0,composed:!0,...t})}}}return e}function tu(e,t){let n=t??Event;return class extends n{static type=e;constructor(t){super(e,{bubbles:!0,composed:!0,...t})}}}var nu=class{listeners={};universalListeners=new Map;getListenerCount(){return Wl(this.listeners).map(e=>e.size||0).reduce((e,t)=>e+t,0)+this.universalListeners.size}listenToAll(e,t={}){let n=()=>this.universalListeners.delete(e)||!1;function r(r,i){t.once&&n(),e(r,i)}return this.universalListeners.set(e,{listener:r,removeListener:n}),n}removeUniversalListener(e){return!!this.universalListeners.get(e)?.removeListener()}listen(e,t,n={}){let r=A.isString(e)?e:e.type,i=()=>this.listeners[r]?.delete(t)||!1;function a(e,r){n.once&&i(),t(e,r)}return Qc(this.listeners,r,()=>new Map).set(t,{listener:a,removeListener:i}),i}removeListener(e,t){let n=A.isString(e)?e:e.type,r=this.listeners[n];if(!r)return!1;let i=r.get(t);return i?i.removeListener():!1}dispatch(e){let t=this.listeners[e.type];e.target??Object.defineProperty(e,"target",{writable:!1,value:this});let n=t?.size||0;return t?.forEach(t=>{t.listener(e,t.removeListener)}),this.universalListeners.forEach(t=>{t.listener(e,t.removeListener)}),n+this.universalListeners.size}removeAllListeners(){let e=Wl(this.listeners).reduce((e,t)=>{let n=t.size||0;return t.clear(),e+n},0)+this.universalListeners.size;return this.listeners={},this.universalListeners.clear(),e}destroy(){this.removeAllListeners()}},ru=class extends nu{};function iu(e,t,n,r){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)}function au(e,t,n){return iu(globalThis,e,t,n)}function ou(e,t){let n=su(e.title);return e.parent?[...ou(e.parent,!1),su(e.parent.title)].concat(t?[n]:[]):t?[n]:[]}function su(e){return Gl(e).toLowerCase().replaceAll(/\s/g,`-`)}function cu({searchFor:e,searchIn:t}){return e.every((e,n)=>t[n]===e)}var lu=/[/?#&=]/;function uu(e){let t=e.match(lu);return e.trim()?su(e)?t?Error(`Book page title has invalid character '${t[0]}'.`):void 0:Error(`Book page title resolved to empty breadcrumb.`):Error(`Cannot define an element-book page with an empty title.`)}var du={[c.ElementExample](){return[]},[c.Page](e){return[uu(e.title),...Xc(e.controls,e.title)].filter(A.isTruthy)},[c.Root](){return[]}},fu=`_isBookTreeNode`,pu=new Map;function mu(e){return pu.get(e)}function hu(e,t){Zc(pu,e,()=>t)}function gu(e,t){return _u(e)&&e.entry.entryType===t}function _u(e){return!!(A.hasKeys(e,[`_isBookTreeNode`,`entry`])&&e._isBookTreeNode)}function vu(){return{[fu]:!0,entry:{entryType:c.Root,title:``,parent:void 0,errors:[],descriptionParagraphs:[]},urlBreadcrumb:``,fullUrlBreadcrumbs:[],children:{},manuallyAdded:!0}}function yu({entries:e,debug:t}){let n=mu(e);if(n)return n;let r=vu();e.forEach(e=>xu({tree:r,newEntry:e,debug:t,manuallyAdded:!0}));let i={tree:r,flattenedNodes:Cu(r)};return hu(e,i),t&&console.info(`element-book tree:`,r),i}function bu(e,t,n){if(!t.parent)return e;let r=Su(t,e);if(r)return r;n&&console.info(`parent of ${t.title} not found in tree; adding it now.`),xu({tree:e,newEntry:t.parent,debug:n,manuallyAdded:!1});let i=Su(t,e);if(!i)throw Error(`Failed to find node despite having just added it: ${ou(t,!1).join(` > `)}`);return i}function xu({tree:e,newEntry:t,debug:n,manuallyAdded:r}){let i=du[t.entryType](t);t.errors.push(...i);let a=bu(e,t,n),o=su(t.title),s=a.children[o];if(s){if(r){if(s.manuallyAdded){s.entry.errors.push(Error(`Cannot create duplicate '${o}'${a.urlBreadcrumb?` in parent '${a.urlBreadcrumb}'.`:``}`));return}s.manuallyAdded=!0}return}let l={[fu]:!0,children:{},urlBreadcrumb:o,fullUrlBreadcrumbs:[...a.fullUrlBreadcrumbs,o],entry:t,manuallyAdded:r};a.children[o]=l,Gc(t,c.Page)&&Object.values(t.elementExamples).length&&Object.values(t.elementExamples).forEach(t=>xu({tree:e,newEntry:t,debug:n,manuallyAdded:r}))}function Su(e,t){let n=_u(e)?e.fullUrlBreadcrumbs.slice(0,-1):ou(e,!1);if(n.length)return n.reduce((e,t)=>{if(e)return e.children[t]},t)}function Cu(e){return[e,...e.entry.errors.length?[]:Object.values(e.children).map(e=>Cu(e))].flat()}function wu(e,t){return Tu(e,[``,...t],void 0)}function Tu(e,t,n){let r=t.slice(1),i=r[0];!i&&n&&(e.controls=n);let a=e.children[i||``],o=a&&Tu(a,r,n);return{...e.controls,...o}}function Eu(e,t,n){let r={...e};return Tu(r,[``,...t],n),r}function Du(e,t){let n=t?.controls||(gu(e,c.Page)?Vl(e.entry.controls,(e,t)=>t.initValue):{});return{children:Vl(e.children,(e,n)=>Du(n,t?.children?.[n.urlBreadcrumb])),controls:n}}function Ou(e){let t={...e,entryType:c.Page,useVerticalExamples:!!e.useVerticalExamples,elementExamples:{},descriptionParagraphs:e.descriptionParagraphs??[],controls:e.controls??{},errors:[]},n=new Set;return e.defineExamples&&e.defineExamples({defineExample(r){let i={...r,isVertical:t.useVerticalExamples,entryType:c.ElementExample,parent:t,descriptionParagraphs:r.descriptionParagraphs??[],errors:[n.has(r.title)&&Error(`Example title '${r.title}' in page '${e.title}' is already taken.`),uu(r.title)].filter(A.isTruthy)};n.add(r.title),t.elementExamples[su(i.title)]=i}}),t}var ku;(function(e){e.Search=`search`,e.Book=`book`})(ku||={});function Au(e){return e[0]===ku.Book?``:e[1]?decodeURIComponent(e[1]):``}var ju={hash:void 0,paths:[ku.Book],search:void 0},Mu=new class e{static cssPropertyDefinitionSupported=!!(globalThis.CSS&&globalThis.CSS.registerProperty);registry=new Map;constructor(){let t=e.cssPropertyDefinitionSupported?globalThis.CSS.registerProperty.bind(globalThis.CSS):void 0;t&&(globalThis.CSS.registerProperty=e=>(Mu.registry.set(e.name,e),t(e)))}canRegisterCssProperty(t){return e.cssPropertyDefinitionSupported&&!this.registry.has(t)}registerProperty(e){if(!this.canRegisterCssProperty(e.name))return!1;try{return globalThis.CSS.registerProperty(e),!0}catch(t){throw Ie(t,`Failed to define CSS var: ${y(e,4)}\n\n`)}}},Nu=globalThis,Pu=Nu.ShadowRoot&&(Nu.ShadyCSS===void 0||Nu.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,Fu=Symbol(),Iu=new WeakMap,Lu=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==Fu)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(Pu&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=Iu.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&Iu.set(t,e))}return e}toString(){return this.cssText}},j=e=>new Lu(typeof e==`string`?e:e+``,void 0,Fu),Ru=(e,...t)=>new Lu(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(!0===e._$cssResult$)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,Fu),zu=(e,t)=>{if(Pu)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=Nu.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},Bu=Pu?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return j(t)})(e):e,{is:Vu,defineProperty:Hu,getOwnPropertyDescriptor:Uu,getOwnPropertyNames:Wu,getOwnPropertySymbols:Gu,getPrototypeOf:Ku}=Object,qu=globalThis,Ju=qu.trustedTypes,Yu=Ju?Ju.emptyScript:``,Xu=qu.reactiveElementPolyfillSupport,Zu=(e,t)=>e,Qu={toAttribute(e,t){switch(t){case Boolean:e=e?Yu:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},$u=(e,t)=>!Vu(e,t),ed={attribute:!0,type:String,converter:Qu,reflect:!1,useDefault:!1,hasChanged:$u};Symbol.metadata??=Symbol(`metadata`),qu.litPropertyMetadata??=new WeakMap;var td=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ed){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&Hu(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=Uu(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ed}static _$Ei(){if(this.hasOwnProperty(Zu(`elementProperties`)))return;let e=Ku(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Zu(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Zu(`properties`))){let e=this.properties,t=[...Wu(e),...Gu(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(Bu(e))}else e!==void 0&&t.push(Bu(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return zu(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?Qu:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?Qu:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??$u)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};td.elementStyles=[],td.shadowRootOptions={mode:`open`},td[Zu(`elementProperties`)]=new Map,td[Zu(`finalized`)]=new Map,Xu?.({ReactiveElement:td}),(qu.reactiveElementVersions??=[]).push(`2.1.2`);var nd=globalThis,rd=e=>e,id=nd.trustedTypes,ad=id?id.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,od=`$lit$`,sd=`lit$${Math.random().toFixed(9).slice(2)}$`,cd=`?`+sd,ld=`<${cd}>`,ud=document,dd=()=>ud.createComment(``),fd=e=>e===null||typeof e!=`object`&&typeof e!=`function`,pd=Array.isArray,md=e=>pd(e)||typeof e?.[Symbol.iterator]==`function`,hd=`[ 	
\f\r]`,gd=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,_d=/-->/g,vd=/>/g,yd=RegExp(`>|${hd}(?:([^\\s"'>=/]+)(${hd}*=${hd}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),bd=/'/g,xd=/"/g,Sd=/^(?:script|style|textarea|title)$/i,Cd=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),wd=Symbol.for(`lit-noChange`),M=Symbol.for(`lit-nothing`),Td=new WeakMap,Ed=ud.createTreeWalker(ud,129);function Dd(e,t){if(!pd(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return ad===void 0?t:ad.createHTML(t)}var Od=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=gd;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===gd?c[1]===`!--`?o=_d:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=yd):(Sd.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=yd):o=vd:o===yd?c[0]===`>`?(o=i??gd,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?yd:c[3]===`"`?xd:bd):o===xd||o===bd?o=yd:o===_d||o===vd?o=gd:(o=yd,i=void 0);let d=o===yd&&e[t+1].startsWith(`/>`)?` `:``;a+=o===gd?n+ld:l>=0?(r.push(s),n.slice(0,l)+od+n.slice(l)+sd+d):n+sd+(l===-2?t:d)}return[Dd(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},kd=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=Od(t,n);if(this.el=e.createElement(l,r),Ed.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=Ed.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(od)){let t=u[o++],n=i.getAttribute(e).split(sd),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?Pd:r[1]===`?`?Fd:r[1]===`@`?Id:Nd}),i.removeAttribute(e)}else e.startsWith(sd)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(Sd.test(i.tagName)){let e=i.textContent.split(sd),t=e.length-1;if(t>0){i.textContent=id?id.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],dd()),Ed.nextNode(),c.push({type:2,index:++a});i.append(e[t],dd())}}}else if(i.nodeType===8){if(i.data===cd)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(sd,e+1))!==-1;)c.push({type:7,index:a}),e+=sd.length-1}}a++}}static createElement(e,t){let n=ud.createElement(`template`);return n.innerHTML=e,n}};function Ad(e,t,n=e,r){if(t===wd)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=fd(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=Ad(e,i._$AS(e,t.values),i,r)),t}var jd=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??ud).importNode(t,!0);Ed.currentNode=r;let i=Ed.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new Md(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new Ld(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=Ed.nextNode(),a++)}return Ed.currentNode=ud,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},Md=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=M,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=Ad(this,e,t),fd(e)?e===M||e==null||e===``?(this._$AH!==M&&this._$AR(),this._$AH=M):e!==this._$AH&&e!==wd&&this._(e):e._$litType$===void 0?e.nodeType===void 0?md(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==M&&fd(this._$AH)?this._$AA.nextSibling.data=e:this.T(ud.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=kd.createElement(Dd(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new jd(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=Td.get(e.strings);return t===void 0&&Td.set(e.strings,t=new kd(e)),t}k(t){pd(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(dd()),this.O(dd()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=rd(e).nextSibling;rd(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},Nd=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=M,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=M}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=Ad(this,e,t,0),a=!fd(e)||e!==this._$AH&&e!==wd,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=Ad(this,r[n+o],t,o),s===wd&&(s=this._$AH[o]),a||=!fd(s)||s!==this._$AH[o],s===M?e=M:e!==M&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===M?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},Pd=class extends Nd{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===M?void 0:e}},Fd=class extends Nd{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==M)}},Id=class extends Nd{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=Ad(this,e,t,0)??M)===wd)return;let n=this._$AH,r=e===M&&n!==M||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==M&&(n===M||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Ld=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){Ad(this,e)}},Rd={M:od,P:sd,A:cd,C:1,L:Od,R:jd,D:md,V:Ad,I:Md,H:Nd,N:Fd,U:Id,B:Pd,F:Ld};(0,nd.litHtmlPolyfillSupport)?.(kd,Md),(nd.litHtmlVersions??=[]).push(`3.3.3`);var zd=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new Md(t.insertBefore(dd(),e),e,void 0,n??{})}return i._$AI(e),i},Bd=globalThis,Vd=class extends td{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=zd(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return wd}};Vd._$litElement$=!0,Vd.finalized=!0,Bd.litElementHydrateSupport?.({LitElement:Vd}),(0,Bd.litElementPolyfillSupport)?.({LitElement:Vd}),(Bd.litElementVersions??=[]).push(`4.2.2`);function Hd({onElement:e,toValue:t,forCssVar:n}){e.style.setProperty(String(n.name),String(t))}function Ud(e,t=document.head){if(e.match(/\s/))throw Error(`Cannot use a style key with white space in it: '${e}'`);let n=t.querySelector(`style#${e}`);if(n instanceof HTMLStyleElement)return n;{let n=globalThis.document.createElement(`style`);return n.id=e,t.append(n),n}}function Wd(e,t,n=document.head){let r=Ud(t,n);return r.textContent=`:root {\n    ${$c(e).flatMap(([e,t])=>t==null||t===``?[]:[`    ${xl({value:e,prefix:`--`})}: ${t};`]).join(`
    `)}\n}`,r}var Gd;(function(e){e.Url=`<url>`,e.TransformList=`<transform-list>`,e.TransformFunction=`<transform-function>`,e.Time=`<time>`,e.String=`<string>`,e.Resolution=`<resolution>`,e.Percentage=`<percentage>`,e.Number=`<number>`,e.LengthPercentage=`<length-percentage>`,e.Length=`<length>`,e.Integer=`<integer>`,e.Image=`<image>`,e.CustomIdent=`<custom-ident>`,e.Color=`<color>`,e.Angle=`<angle>`,e.Any=`*`})(Gd||={});var Kd;(function(e){e.Space=`+`,e.Comma=`#`})(Kd||={});function qd(e){return Vl(e,(e,t)=>{Jd(e);let n=t,r=A.isObject(n)&&!(n instanceof Lu)&&A.lacksKey(n,`name`),i=A.isString(n)||A.isNumber(n)||n instanceof Lu?String(n):String(n.default),a=A.isString(n)||A.isNumber(n)||n instanceof Lu?String(n):String(`initialValue`in n&&n.initialValue||n.default),o=j(xl({value:e.replace(/^-+/,``),prefix:`--`})),s={name:o,value:Ru`var(${o}, ${j(i)})`,syntax:A.isString(n)||A.isNumber(n)||n instanceof Lu?Gd.Any:Yd(`syntax`in n?n.syntax:void 0),default:i},c=String(s.name);if(!a)throw Error(`Initial value for CSS var ${c} cannot be empty.`);return r&&Mu.registerProperty({inherits:!0,name:c,initialValue:a,syntax:s.syntax})&&globalThis.document?.documentElement&&Hd({forCssVar:s,onElement:globalThis.document.documentElement,toValue:i}),s})}function Jd(e){try{if(!A.isString(e))throw TypeError(`Must be string.`);if(!e.includes(`-`))throw Error(`Must have at least one dash (-).`);if(e.toLowerCase()!==e)throw Error(`Must be lowercase.`)}catch(t){throw Error(Fe(`Invalid CSS var name.`,t,`Got '${y(e)}'`),{cause:t})}}function Yd(e){return e?A.isString(e)?e:e.union?e.union.map(e=>Yd(e)).join(` | `):e.list?`${Yd(e.list.values)}${e.list.separator}`:e.raw:Gd.Any}var Xd=qd({"element-book-nav-hover-background-color":`magenta`,"element-book-nav-hover-foreground-color":`magenta`,"element-book-nav-active-background-color":`magenta`,"element-book-nav-active-foreground-color":`magenta`,"element-book-nav-selected-background-color":`magenta`,"element-book-nav-selected-foreground-color":`magenta`,"element-book-accent-icon-color":`magenta`}),Zd={nav:{hover:{background:Xd[`element-book-nav-hover-background-color`],foreground:Xd[`element-book-nav-hover-foreground-color`]},active:{background:Xd[`element-book-nav-active-background-color`],foreground:Xd[`element-book-nav-active-foreground-color`]},selected:{background:Xd[`element-book-nav-selected-background-color`],foreground:Xd[`element-book-nav-selected-foreground-color`]}},accent:{icon:Xd[`element-book-accent-icon-color`]}};function Qd(e,t){tf(e,t,Zd)}function $d(e){return A.hasKey(e,`_$cssResult$`)}function ef(e){return A.hasKeys(e,[`name`,`value`,`default`])&&A.isString(e.default)&&$d(e.name)&&$d(e.value)}function tf(e,t,n){Object.entries(t).forEach(([t,r])=>{let i=n[t];if(!i)throw Error(`no nestedCssVar at key '${t}'`);if($d(r)){if(!ef(i))throw Error(`got a CSS result at '${t}' but no CSS var`);Hd({forCssVar:i,onElement:e,toValue:String(r)})}else{if(ef(i))throw Error(`got no CSS result at '${t}' but did find a CSS var`);tf(e,r,i)}})}function nf(e,t){let n=e.length,r,i,a=!1,o=!1;Array.isArray(e[0])?r=e:(r=[e],n=r.length,a=!0),Array.isArray(t[0])?i=t:(i=t.length>0?t.map(e=>[e]):[[]],o=!0);let s=i[0].length,c=i[0].map((e,t)=>i.map(e=>e[t])),l=r.map(e=>c.map(t=>{let n=0;if(!Array.isArray(e)){for(let r of t)n+=e*r;return n}for(let r=0;r<e.length;r++)n+=e[r]*(t[r]||0);return n}));return n===1&&a&&(l=l[0]),s===1&&o?n===1&&a?l[0]:l.map(e=>e[0]):l}function rf(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function af(e,t,n=[0,0,0]){let r=rf(e,t[0]),i=rf(e,t[1]),a=rf(e,t[2]);return n[0]=r,n[1]=i,n[2]=a,n}var of=e({bisectLeft:()=>bf,clamp:()=>gf,copySign:()=>_f,diag:()=>Sf,interpolate:()=>pf,interpolateInv:()=>mf,inv:()=>Of,isInstance:()=>xf,isNone:()=>uf,isString:()=>sf,lu:()=>Cf,mapRange:()=>hf,multiplyMatrices:()=>nf,multiply_v3_m3x3:()=>af,serializeNumber:()=>lf,skipNone:()=>df,solve:()=>kf,spow:()=>vf,toPrecision:()=>ff,type:()=>cf,zdiv:()=>yf});function sf(e){return cf(e)===`string`}function cf(e){return(Object.prototype.toString.call(e).match(/^\[object\s+(.*?)\]$/)[1]||``).toLowerCase()}function lf(e,{precision:t=16,unit:n}){return uf(e)?`none`:(e=+ff(e,t),e+(n??``))}function uf(e){return e===null}function df(e){return uf(e)?0:e}function ff(e,t){if(e===0)return 0;let n=~~e,r=0;n&&t&&(r=~~Math.log10(Math.abs(n))+1);let i=10**(t-r);return Math.floor(e*i+.5)/i}function pf(e,t,n){return uf(e)||isNaN(e)?t:uf(t)||isNaN(t)?e:e+(t-e)*n}function mf(e,t,n){return(n-e)/(t-e)}function hf(e,t,n){return!e||!t||e===t||e[0]===t[0]&&e[1]===t[1]||isNaN(n)||n===null?n:pf(t[0],t[1],mf(e[0],e[1],n))}function gf(e,t,n){return Math.max(Math.min(n,t),e)}function _f(e,t){return Math.sign(e)===Math.sign(t)?e:-e}function vf(e,t){return _f(Math.abs(e)**t,e)}function yf(e,t){return t===0?0:e/t}function bf(e,t,n=0,r=e.length){for(;n<r;){let i=n+r>>1;e[i]<t?n=i+1:r=i}return n}function xf(e,t){if(e instanceof t)return!0;let n=t.name;for(;e;){let t=Object.getPrototypeOf(e),r=t?.constructor?.name;if(r===n)return!0;if(!r||r===`Object`)return!1;e=t}return!1}function Sf(e){let t=e.length,n=[];for(let r=0;r<t;r++){n[r]=[];for(let i=0;i<t;i++)n[r][i]=r===i?e[r]:0}return n}function Cf(e,{pIndices:t=!1}={}){let n,r,i,a,o=e.length;t?(n=Array.from({length:o},(e,t)=>t),i=Sf(Array(o).fill(1))):(r=Sf(Array(o).fill(1)),i=structuredClone(r)),a=structuredClone(e);for(let e=0;e<o-1;e++){let s=e,c=Math.abs(a[e][e]);for(let t=e+1;t<o;t++){let n=Math.abs(a[t][e]);n>c&&(s=t,c=n)}if(s!=e){if([a[e],a[s]]=[a[s],a[e]],t?[n[e],n[s]]=[n[s],n[e]]:[r[e],r[s]]=[r[s],r[e]],e)for(let t=0;t<e;t++)[i[e][t],i[s][t]]=[i[s][t],i[e][t]]}else if(!c)continue;for(let t=e+1;t<o;t++){let n=a[t][e]/a[e][e];for(let r=e;r<o;r++)a[t][r]+=-a[e][r]*n,i[t][r]+=i[e][r]*n}}return t?[n,i,a]:[r,i,a]}function wf(e,t,n){for(let r=0;r<n;r++){let i=t[r];for(let a=0;a<r;a++)for(let o=0;o<n;o++)i[o]-=e[r][a]*t[a][o];for(let t=0;t<n;t++)i[t]/=e[r][r]}return t}function Tf(e,t,n){for(let i=n-1;i>-1;i--){let a=t[i];for(let o=i+1;o<n;o++)for(var r=0;r<n;r++)a[r]-=e[i][o]*t[o][r];for(let r=0;r<n;r++)t[i][r]/=e[i][i]}return t}function Ef(e,t,n){for(let r=0;r<n;r++){let n=t[r];for(let i=0;i<r;i++)n-=e[r][i]*t[i];t[r]=n/e[r][r]}return t}function Df(e,t,n){for(let r=n-1;r>-1;r--){let i=t[r];for(let a=r+1;a<n;a++)i-=e[r][a]*t[a];t[r]=i/e[r][r]}return t}function Of(e){let[t,n,r]=Cf(e),i=n.length;if(n.map((e,t)=>e[t]*r[t][t]).reduce((e,t)=>e*t,1)===0)throw Error(`Matrix is singular`);return Tf(r,wf(n,t,i),i)}function kf(e,t){let[n,r,i]=Cf(e,{pIndices:!0}),a=r.length;if(r.map((e,t)=>e[t]*i[t][t]).reduce((e,t)=>e*t,1)===0)throw Error(`Matrix is singular`);return Df(i,Ef(r,n.map(e=>t[e]),a),a)}var Af=new class{add(e,t,n){if(typeof arguments[0]!=`string`)for(var e in arguments[0])this.add(e,arguments[0][e],arguments[1]);else(Array.isArray(e)?e:[e]).forEach(function(e){this[e]=this[e]||[],t&&this[e][n?`unshift`:`push`](t)},this)}run(e,t){this[e]=this[e]||[],this[e].forEach(function(e){e.call(t&&t.context?t.context:t,t)})}},jf={gamut_mapping:`css`,precision:5,deltaE:`76`,verbose:!0,warn:function(e){this.verbose&&globalThis?.console?.warn?.(e)}},Mf=class{type;coordMeta;coordRange;range;constructor(e,t){if(typeof e==`object`&&(this.coordMeta=e),t&&(this.coordMeta=t,this.coordRange=t.range??t.refRange),typeof e==`string`){let t=e.trim().match(/^(?<type><[a-z]+>)(\[(?<min>-?[.\d]+),\s*(?<max>-?[.\d]+)\])?$/);if(!t)throw TypeError(`Cannot parse ${e} as a type definition.`);this.type=t.groups.type;let{min:n,max:r}=t.groups;(n||r)&&(this.range=[+n,+r])}}get computedRange(){return this.range?this.range:this.type===`<percentage>`?this.percentageRange():this.type===`<angle>`?[0,360]:null}get unit(){return this.type===`<percentage>`?`%`:this.type===`<angle>`?`deg`:``}resolve(e){if(this.type===`<angle>`)return e;let t=this.computedRange,n=this.coordRange;return this.type===`<percentage>`&&(n??=this.percentageRange()),hf(t,n,e)}serialize(e,t){let n=this.type===`<percentage>`?this.percentageRange(100):this.computedRange,r=this.unit;return e=hf(this.coordRange,n,e),lf(e,{unit:r,precision:t})}toString(){let e=this.type;if(this.range){let[t=``,n=``]=this.range;e+=`[${t},${n}]`}return e}percentageRange(e=1){let t;return t=this.coordMeta&&this.coordMeta.range||this.coordRange&&this.coordRange[0]>=0?[0,1]:[-1,1],[t[0]*e,t[1]*e]}static get(e,t){return xf(e,this)?e:new this(e,t)}},Nf=Symbol(`instance`),Pf=class e{type;name;spaceCoords;coords;id;alpha;constructor(e,t=e.space){e[Nf]=this,this.type=`function`,this.name=`color`,Object.assign(this,e),this.space=t,this.type!==`custom`&&(this.spaceCoords=Object.values(t.coords),this.coords||=this.spaceCoords.map(e=>{let t=[`<number>`,`<percentage>`];return e.type===`angle`&&t.push(`<angle>`),t}),this.coords=this.coords.map((e,t)=>{let n=this.spaceCoords[t];return typeof e==`string`&&(e=e.trim().split(/\s*\|\s*/)),e.map(e=>Mf.get(e,n))}))}serializeCoords(e,t,n){return n=e.map((e,t)=>Mf.get(n?.[t]??this.coords[t][0],this.spaceCoords[t])),e.map((e,r)=>n[r].serialize(e,t))}coerceCoords(e,t){return Object.entries(this.space.coords).map(([n,r],i)=>{let a=e[i];if(uf(a)||isNaN(a))return a;let o=t[i],s=this.coords[i].find(e=>e.type==o);if(!s){let e=r.name||n;throw TypeError(`${o??a?.raw??a} not allowed for ${e} in ${this.name}()`)}return a=s.resolve(a),s.range&&(t[i]=s.toString()),a})}canSerialize(){return this.type===`function`||this.serialize}parse(e){return null}static get(t,...n){return!t||xf(t,this)?t:t[Nf]?t[Nf]:new e(t,...n)}},Ff={D50:[.3457/.3585,1,.2958/.3585],D65:[.3127/.329,1,.3583/.329]};function If(e){return Array.isArray(e)?e:Ff[e]}function Lf(e,t,n,r={}){if(e=If(e),t=If(t),!e||!t)throw TypeError(`Missing white point to convert ${e?``:`from`}${!e&&!t?`/`:``}${t?``:`to`}`);if(e===t)return n;let i={W1:e,W2:t,XYZ:n,options:r};if(Af.run(`chromatic-adaptation-start`,i),i.M||(i.W1===Ff.D65&&i.W2===Ff.D50?i.M=[[1.0479297925449969,.022946870601609652,-.05019226628920524],[.02962780877005599,.9904344267538799,-.017073799063418826],[-.009243040646204504,.015055191490298152,.7518742814281371]]:i.W1===Ff.D50&&i.W2===Ff.D65&&(i.M=[[.955473421488075,-.02309845494876471,.06325924320057072],[-.0283697093338637,1.0099953980813041,.021041441191917323],[.012314014864481998,-.020507649298898964,1.330365926242124]])),Af.run(`chromatic-adaptation-end`,i),i.M)return af(i.XYZ,i.M);throw TypeError(`Only Bradford CAT with white points D50 and D65 supported for now.`)}function Rf(e,t){let n={str:String(e)?.trim(),options:t};if(Af.run(`parse-start`,n),n.color)return n.color;n.parsed=Hf(n.str);let r,i=n.options?n.options.parseMeta??n.options.meta:null;if(n.parsed){let t=n.parsed.name,a,o,s=n.parsed.args,c=s.map((e,t)=>n.parsed.argMeta[t]?.type);if(t===`color`){let r=s.shift();c.shift();let i=r.startsWith(`--`)?r.substring(2):`--${r}`,l=[r,i];if(a=P.findFormat({name:t,id:l,type:`function`}),!a){let t,a=r in P.registry?r:i;if(a in P.registry){let n=P.registry[a].formats?.color?.id;n&&(t=`Did you mean ${e.replace(`color(`+r,`color(`+n)}?`)}throw TypeError(`Cannot parse ${n.str}. `+(t??`Missing a plugin?`))}o=a.space,a.id.startsWith(`--`)&&!r.startsWith(`--`)&&jf.warn(`${o.name} is a non-standard space and not currently supported in the CSS spec. Use prefixed color(${a.id}) instead of color(${r}).`),r.startsWith(`--`)&&!a.id.startsWith(`--`)&&jf.warn(`${o.name} is a standard space and supported in the CSS spec. Use color(${a.id}) instead of prefixed color(${r}).`)}else a=P.findFormat({name:t,type:`function`}),o=a.space;i&&Object.assign(i,{format:a,formatId:a.name,types:c,commas:n.parsed.commas});let l=1;n.parsed.lastAlpha&&(l=n.parsed.args.pop(),i&&(i.alphaType=c.pop()));let u=a.coords.length;if(s.length!==u)throw TypeError(`Expected ${u} coordinates for ${o.id} in ${n.str}), got ${s.length}`);s=a.coerceCoords(s,c),r={spaceId:o.id,coords:s,alpha:l}}else e:for(let e of P.all)for(let t in e.formats){let a=e.formats[t];if(a.type!==`custom`||a.test&&!a.test(n.str))continue;let o=e.getFormat(a),s=o.parse(n.str);if(s){i&&Object.assign(i,{format:o,formatId:t}),r=s;break e}}if(!r)throw TypeError(`Could not parse ${e} as a color. Missing a plugin?`);return r.alpha=uf(r.alpha)?r.alpha:r.alpha===void 0?1:gf(0,r.alpha,1),r}var zf={"%":.01,deg:1,grad:.9,rad:180/Math.PI,turn:360},Bf={function:/^([a-z]+)\(((?:calc\(NaN\)|.)+?)\)$/i,number:/^([-+]?(?:[0-9]*\.)?[0-9]+(e[-+]?[0-9]+)?)$/i,unitValue:RegExp(`(${Object.keys(zf).join(`|`)})$`),singleArgument:/\/?\s*(none|NaN|calc\(NaN\)|[-+\w.]+(?:%|deg|g?rad|turn)?)/g};function Vf(e){let t={},n=e.match(Bf.unitValue)?.[0],r=t.raw=e;return n?(t.type=n===`%`?`<percentage>`:`<angle>`,t.unit=n,t.unitless=Number(r.slice(0,-n.length)),r=t.unitless*zf[n]):Bf.number.test(r)?(r=Number(r),t.type=`<number>`):r===`none`?r=null:r===`NaN`||r===`calc(NaN)`?(r=NaN,t.type=`<number>`):t.type=`<ident>`,{value:r,meta:t}}function Hf(e){if(!e)return;e=e.trim();let t=e.match(Bf.function);if(t){let e=[],n=[],r=!1,i=t[1].toLowerCase(),a=t[2].replace(Bf.singleArgument,(t,a)=>{let{value:o,meta:s}=Vf(a);return(t.startsWith(`/`)||i!==`color`&&e.length===3)&&(r=!0),e.push(o),n.push(s),``});return{name:i,args:e,argMeta:n,lastAlpha:r,commas:a.includes(`,`),rawName:t[1],rawArgs:t[2]}}}function N(e,t){if(Array.isArray(e))return e.map(e=>N(e,t));if(!e)throw TypeError(`Empty color reference`);sf(e)&&(e=Rf(e,t));let n=e.space||e.spaceId;return typeof n==`string`&&(e.space=P.get(n)),e.alpha===void 0&&(e.alpha=1),e}var Uf=75e-6,P=class e{constructor(t){this.id=t.id,this.name=t.name,this.base=t.base?e.get(t.base):null,this.aliases=t.aliases,this.displaySpaces=t.displaySpaces?.map(t=>e.get(t)),this.bases=[];for(let e=this.base;e;e=e.base)this.bases.push(e);t.rgbGamut&&(this.rgbGamut=t.rgbGamut),t.linearGamut&&(this.linearGamut=t.linearGamut),this.base&&(t.fromBase&&(this.fromBase=t.fromBase),t.toBase&&(this.toBase=t.toBase));let n=t.coords??this.base.coords;for(let e in n)`name`in n[e]||(n[e].name=e);this.coords=n;let r=t.white??this.base.white??`D65`;this.white=If(r),this.formats=t.formats??{};for(let e in this.formats){let t=this.formats[e];t.type||=`function`,t.name||=e}this.formats.color?.id||(this.formats.color={...this.formats.color??{},id:t.cssId||this.id}),this.gamutSpace=t.gamutSpace?t.gamutSpace===`self`?this:e.get(t.gamutSpace):this.isPolar?this.base:this,this.gamutSpace.isUnbounded&&(this.inGamut=(e,t)=>!0),this.M=t.M??{},this.referred=t.referred,Object.defineProperty(this,"path",{value:Wf(this).reverse(),writable:!1,enumerable:!0,configurable:!0}),Af.run(`colorspace-init-end`,this)}inGamut(e,{epsilon:t=Uf}={}){if(!this.equals(this.gamutSpace))return e=this.to(this.gamutSpace,e),this.gamutSpace.inGamut(e,{epsilon:t});let n=Object.values(this.coords);return e.every((e,r)=>{let i=n[r];if(i.type!==`angle`&&i.range){if(uf(e))return!0;let[n,r]=i.range;return(n===void 0||e>=n-t)&&(r===void 0||e<=r+t)}return!0})}get isUnbounded(){return Object.values(this.coords).every(e=>!(`range`in e))}get cssId(){return this.formats?.color?.id||this.id}get hueId(){for(let e in this.coords)if(this.coords[e].type===`angle`)return e;return null}get hueIndex(){return Object.keys(this.coords).findIndex(e=>this.coords[e].type===`angle`)}get isPolar(){return this.hueId!==null}getFormat(e){if(!e)return null;e==="default"?e=Object.values(this.formats)[0]:typeof e==`string`&&(e=this.formats[e]);let t=Pf.get(e,this);return t!==e&&e.name in this.formats&&(this.formats[e.name]=t),t}equals(e){return e?this===e||this.id===e||this.id===e.id:!1}to(t,n){if(arguments.length===1){let e=N(t);[t,n]=[e.space,e.coords]}if(t=e.get(t),this.equals(t))return n;n=n.map(e=>uf(e)?0:e);let r=this.path,i=t.path,a,o;for(let e=0;e<r.length&&r[e].equals(i[e]);e++)a=r[e],o=e;if(!a)throw Error(`Cannot convert between color spaces ${this} and ${t}: no connection space was found`);for(let e=r.length-1;e>o;e--)n=r[e].toBase(n);for(let e=o+1;e<i.length;e++)n=i[e].fromBase(n);return n}from(t,n){if(arguments.length===1){let e=N(t);[t,n]=[e.space,e.coords]}return t=e.get(t),t.to(this,n)}toString(){return`${this.name} (${this.id})`}getMinCoords(){let e=[];for(let t in this.coords){let n=this.coords[t],r=n.range||n.refRange;e.push(r?.min??0)}return e}static registry={};static get all(){return[...new Set(Object.values(e.registry))]}static register(e,t){if(arguments.length===1&&(t=arguments[0],e=t.id),t=this.get(t),this.registry[e]&&this.registry[e]!==t)throw Error(`Duplicate color space registration: '${e}'`);if(this.registry[e]=t,arguments.length===1&&t.aliases)for(let e of t.aliases)this.register(e,t);return t}static get(t,...n){if(!t||xf(t,this))return t;if(cf(t)===`string`){let n=e.registry[t.toLowerCase()];if(!n)throw TypeError(`No color space found with id = "${t}"`);return n}if(n.length)return e.get(...n);throw TypeError(`${t} is not a valid color space`)}static findFormat(t,n=e.all){if(!t)return null;typeof t==`string`&&(t={name:t});for(let e of n)for(let[n,r]of Object.entries(e.formats)){r.name??=n,r.type??=`function`;let i=(!t.name||r.name===t.name)&&(!t.type||r.type===t.type);if(t.id){let e=r.ids||[r.id],n=Array.isArray(t.id)?t.id:[t.id];i&&=n.some(t=>e.includes(t))}if(i){let t=Pf.get(r,e);return t!==r&&(e.formats[r.name]=t),t}}return null}static resolveCoord(t,n){let r=cf(t),i,a;if(r===`string`?t.includes(`.`)?[i,a]=t.split(`.`):[i,a]=[,t]:Array.isArray(t)?[i,a]=t:(i=t.space,a=t.coordId),i=e.get(i),i||=n,!i)throw TypeError(`Cannot resolve coordinate reference ${t}: No color space specified and relative references are not allowed here`);if(r=cf(a),r===`number`||r===`string`&&a>=0){let e=Object.entries(i.coords)[a];if(e)return{space:i,id:e[0],index:a,...e[1]}}i=e.get(i);let o=a.toLowerCase(),s=0;for(let e in i.coords){let t=i.coords[e];if(e.toLowerCase()===o||t.name?.toLowerCase()===o)return{space:i,id:e,index:s,...t};s++}throw TypeError(`No "${a}" coordinate found in ${i.name}. Its coordinates are: ${Object.keys(i.coords).join(`, `)}`)}static DEFAULT_FORMAT={type:`functions`,name:`color`}};function Wf(e){let t=[e];for(let n=e;n=n.base;)t.push(n);return t}var Gf=new P({id:`xyz-d65`,name:`XYZ D65`,coords:{x:{refRange:[0,1],name:`X`},y:{refRange:[0,1],name:`Y`},z:{refRange:[0,1],name:`Z`}},white:`D65`,formats:{color:{ids:[`xyz-d65`,`xyz`]}},aliases:[`xyz`]}),Kf=class extends P{constructor(e){e.coords||={r:{range:[0,1],name:`Red`},g:{range:[0,1],name:`Green`},b:{range:[0,1],name:`Blue`}},e.base||=Gf;let t=e.toXYZ_M??e.M?.toXYZ,n=e.fromXYZ_M??e.M?.fromXYZ;e.referred??=`display`,super(e),t&&n&&(this.M.toXYZ=t,this.M.fromXYZ=n)}toBase(e){let t=af(e,this.M.toXYZ);return this.white!==this.base.white&&(t=Lf(this.white,this.base.white,t)),t}fromBase(e){return e=Lf(this.base.white,this.white,e),af(e,this.M.fromXYZ)}},qf=new P({id:`xyz-d50`,name:`XYZ D50`,white:`D50`,base:Gf,fromBase:e=>Lf(Gf.white,`D50`,e),toBase:e=>Lf(`D50`,Gf.white,e)}),Jf=216/24389,Yf=24/116,Xf=24389/27,Zf=Ff.D50,Qf=new P({id:`lab`,name:`Lab`,coords:{l:{refRange:[0,100],name:`Lightness`},a:{refRange:[-125,125]},b:{refRange:[-125,125]}},white:Zf,base:qf,fromBase(e){let t=e.map((e,t)=>e/Zf[t]).map(e=>e>Jf?Math.cbrt(e):(Xf*e+16)/116);return[116*t[1]-16,500*(t[0]-t[1]),200*(t[1]-t[2])]},toBase(e){let[t,n,r]=e,i=[];return i[1]=(t+16)/116,i[0]=n/500+i[1],i[2]=i[1]-r/200,[i[0]>Yf?i[0]**3:(116*i[0]-16)/Xf,e[0]>8?((e[0]+16)/116)**3:e[0]/Xf,i[2]>Yf?i[2]**3:(116*i[2]-16)/Xf].map((e,t)=>e*Zf[t])},formats:{lab:{coords:[`<percentage> | <number>`,`<number> | <percentage>`,`<number> | <percentage>`]}}});function $f(e){return typeof e==`number`?(e%360+360)%360:e}function ep(e,t){let[n,r]=t,i=uf(n),a=uf(r);if(i&&a)return[n,r];if(i?n=r:a&&(r=n),e===`raw`)return t;n=$f(n),r=$f(r);let o=r-n;return e===`increasing`?o<0&&(r+=360):e===`decreasing`?o>0&&(n+=360):e===`longer`?-180<o&&o<180&&(o>0?n+=360:r+=360):e===`shorter`&&(o>180?n+=360:o<-180&&(r+=360)),[n,r]}var tp=new P({id:`lch`,name:`LCH`,coords:{l:{refRange:[0,100],name:`Lightness`},c:{refRange:[0,150],name:`Chroma`},h:{refRange:[0,360],type:`angle`,name:`Hue`}},base:Qf,fromBase(e){if(this.ε===void 0){let e=Object.values(this.base.coords)[1].refRange,t=e[1]-e[0];this.ε=t/1e5}let[t,n,r]=e,i=Math.abs(n)<this.ε&&Math.abs(r)<this.ε,a=i?null:$f(Math.atan2(r,n)*180/Math.PI);return[t,i?0:Math.sqrt(n**2+r**2),a]},toBase(e){let[t,n,r]=e,i=null,a=null;return uf(r)||(n=n<0?0:n,i=n*Math.cos(r*Math.PI/180),a=n*Math.sin(r*Math.PI/180)),[t,i,a]},formats:{lch:{coords:[`<percentage> | <number>`,`<number> | <percentage>`,`<number> | <angle>`]}}}),np=25**7,rp=Math.PI,ip=180/rp,ap=rp/180;function op(e){let t=e*e;return t*t*t*e}function sp(e,t,{kL:n=1,kC:r=1,kH:i=1}={}){[e,t]=N([e,t]);let[a,o,s]=Qf.from(e),c=tp.from(Qf,[a,o,s])[1],[l,u,d]=Qf.from(t),f=tp.from(Qf,[l,u,d])[1];c<0&&(c=0),f<0&&(f=0);let p=op((c+f)/2),m=.5*(1-Math.sqrt(p/(p+np))),h=(1+m)*o,g=(1+m)*u,_=Math.sqrt(h**2+s**2),ee=Math.sqrt(g**2+d**2),te=h===0&&s===0?0:Math.atan2(s,h),ne=g===0&&d===0?0:Math.atan2(d,g);te<0&&(te+=2*rp),ne<0&&(ne+=2*rp),te*=ip,ne*=ip;let re=l-a,ie=ee-_,ae=ne-te,oe=te+ne,se=Math.abs(ae),ce;_*ee===0?ce=0:se<=180?ce=ae:ae>180?ce=ae-360:ae<-180?ce=ae+360:jf.warn(`the unthinkable has happened`);let le=2*Math.sqrt(ee*_)*Math.sin(ce*ap/2),ue=(a+l)/2,de=(_+ee)/2,fe=op(de),pe;pe=_*ee===0?oe:se<=180?oe/2:oe<360?(oe+360)/2:(oe-360)/2;let me=(ue-50)**2,he=1+.015*me/Math.sqrt(20+me),ge=1+.045*de,_e=1;_e-=.17*Math.cos((pe-30)*ap),_e+=.24*Math.cos(2*pe*ap),_e+=.32*Math.cos((3*pe+6)*ap),_e-=.2*Math.cos((4*pe-63)*ap);let v=1+.015*de*_e,ve=30*Math.exp(-1*((pe-275)/25)**2),ye=2*Math.sqrt(fe/(fe+np)),be=-1*Math.sin(2*ve*ap)*ye,y=(re/(n*he))**2;return y+=(ie/(r*ge))**2,y+=(le/(i*v))**2,y+=be*(ie/(r*ge))*(le/(i*v)),Math.sqrt(y)}var cp={XYZtoLMS:[[.819022437996703,.3619062600528904,-.1288737815209879],[.0329836539323885,.9292868615863434,.0361446663506424],[.0481771893596242,.2642395317527308,.6335478284694309]],LMStoXYZ:[[1.2268798758459243,-.5578149944602171,.2813910456659647],[-.0405757452148008,1.112286803280317,-.0717110580655164],[-.0763729366746601,-.4214933324022432,1.5869240198367816]],LMStoLab:[[.210454268309314,.7936177747023054,-.0040720430116193],[1.9779985324311684,-2.42859224204858,.450593709617411],[.0259040424655478,.7827717124575296,-.8086757549230774]],LabtoLMS:[[1,.3963377773761749,.2158037573099136],[1,-.1055613458156586,-.0638541728258133],[1,-.0894841775298119,-1.2914855480194092]]},lp=new P({id:`oklab`,name:`Oklab`,coords:{l:{refRange:[0,1],name:`Lightness`},a:{refRange:[-.4,.4]},b:{refRange:[-.4,.4]}},white:`D65`,base:Gf,M:cp,fromBase(e){let t=af(e,cp.XYZtoLMS);return t[0]=Math.cbrt(t[0]),t[1]=Math.cbrt(t[1]),t[2]=Math.cbrt(t[2]),af(t,cp.LMStoLab,t)},toBase(e){let t=af(e,cp.LabtoLMS);return t[0]**=3,t[1]**=3,t[2]**=3,af(t,cp.LMStoXYZ,t)},formats:{oklab:{coords:[`<percentage> | <number>`,`<number> | <percentage>`,`<number> | <percentage>`]}}});function up(e,t){[e,t]=N([e,t]);let[n,r,i]=lp.from(e),[a,o,s]=lp.from(t),c=n-a,l=r-o,u=i-s;return Math.sqrt(c**2+l**2+u**2)}var dp=75e-6;function fp(e,t,{epsilon:n=dp}={}){e=N(e),t||=e.space,t=P.get(t);let r=e.coords;return t!==e.space&&(r=t.from(e)),t.inGamut(r,{epsilon:n})}function pp(e,t,{inGamut:n}={}){e=N(e),t=P.get(t);let r=t.from(e),i={space:t,coords:r,alpha:e.alpha};return n&&(i=lg(i,n===!0?void 0:n)),i}pp.returns=`color`;function mp(e,t){e=N(e);let n=P.get(t,t?.space),r=t?.precision,i;return i=!n||e.space.equals(n)?e.coords.slice():n.from(e),r===void 0?i:i.map(e=>ff(e,r))}function hp(e,t){if(e=N(e),t===`alpha`)return e.alpha??1;let{space:n,index:r}=P.resolveCoord(t,e.space);return mp(e,n)[r]}var gp=new P({id:`oklch`,name:`OkLCh`,coords:{l:{refRange:[0,1],name:`Lightness`},c:{refRange:[0,.4],name:`Chroma`},h:{refRange:[0,360],type:`angle`,name:`Hue`}},white:`D65`,base:lp,fromBase:tp.fromBase,toBase:tp.toBase,formats:{oklch:{coords:[`<percentage> | <number>`,`<number> | <percentage>`,`<number> | <angle>`]}}});function _p(e,t,n,r){return e=N(e),Array.isArray(t)&&([t,n,r]=[e.space,t,n]),t=P.get(t),e.coords=t===e.space?n.slice():t.to(e.space,n),r!==void 0&&(e.alpha=r),e}_p.returns=`color`;function vp(e,t,n){if(e=N(e),arguments.length===2&&cf(arguments[1])===`object`){let t=arguments[1];for(let n in t)vp(e,n,t[n])}else if(typeof n==`function`&&(n=n(hp(e,t))),t===`alpha`)e.alpha=n;else{let{space:r,index:i}=P.resolveCoord(t,e.space),a=mp(e,r);a[i]=n,_p(e,r,a)}return e}vp.returns=`color`;function yp(e){return{space:e.space,coords:e.coords.slice(),alpha:e.alpha}}function bp(e,t,n=`lab`){n=P.get(n);let r=n.from(e),i=n.from(t);return Math.sqrt(r.reduce((e,t,n)=>{let r=i[n];return uf(t)||uf(r)?e:e+(r-t)**2},0))}function xp(e,t){return bp(e,t,`lab`)}var Sp=Math.PI/180;function Cp(e,t,{l:n=2,c:r=1}={}){[e,t]=N([e,t]);let[i,a,o]=Qf.from(e),[,s,c]=tp.from(Qf,[i,a,o]),[l,u,d]=Qf.from(t),f=tp.from(Qf,[l,u,d])[1];s<0&&(s=0),f<0&&(f=0);let p=i-l,m=s-f,h=a-u,g=o-d,_=h**2+g**2-m**2,ee=.511;i>=16&&(ee=.040975*i/(1+.01765*i));let te=.0638*s/(1+.0131*s)+.638,ne;uf(c)&&(c=0),ne=c>=164&&c<=345?.56+Math.abs(.2*Math.cos((c+168)*Sp)):.36+Math.abs(.4*Math.cos((c+35)*Sp));let re=s**4,ie=Math.sqrt(re/(re+1900)),ae=te*(ie*ne+1-ie),oe=(p/(n*ee))**2;return oe+=(m/(r*te))**2,oe+=_/ae**2,Math.sqrt(oe)}var wp=203,Tp=new P({id:`xyz-abs-d65`,cssId:`--xyz-abs-d65`,name:`Absolute XYZ D65`,coords:{x:{refRange:[0,9504.7],name:`Xa`},y:{refRange:[0,1e4],name:`Ya`},z:{refRange:[0,10888.3],name:`Za`}},base:Gf,fromBase(e){return e.map(e=>e*wp)},toBase(e){return e.map(e=>e/wp)}}),Ep=1.15,Dp=.66,Op=2610/2**14,kp=2**14/2610,Ap=.8359375,jp=2413/128,Mp=18.6875,Np=1.7*2523/32,Pp=32/(1.7*2523),Fp=-.56,Ip=16295499532821565e-27,Lp={XYZtoCone:[[.41478972,.579999,.014648],[-.20151,1.120649,.0531008],[-.0166008,.2648,.6684799]],ConetoXYZ:[[1.9242264357876067,-1.0047923125953657,.037651404030618],[.35031676209499907,.7264811939316552,-.06538442294808501],[-.09098281098284752,-.3127282905230739,1.5227665613052603]],ConetoIab:[[.5,.5,0],[3.524,-4.066708,.542708],[.199076,1.096799,-1.295875]],IabtoCone:[[1,.13860504327153927,.05804731615611883],[1,-.1386050432715393,-.058047316156118904],[1,-.09601924202631895,-.811891896056039]]},Rp=new P({id:`jzazbz`,name:`Jzazbz`,coords:{jz:{refRange:[0,1],name:`Jz`},az:{refRange:[-.21,.21]},bz:{refRange:[-.21,.21]}},base:Tp,M:Lp,fromBase(e){let[t,n,r]=e,[i,a,o]=af(af([Ep*t-.1499999999999999*r,Dp*n- -.33999999999999997*t,r],Lp.XYZtoCone).map(function(e){return vf((Ap+jp*vf(e/1e4,Op))/(1+Mp*vf(e/1e4,Op)),Np)}),Lp.ConetoIab);return[.43999999999999995*i/(1+Fp*i)-Ip,a,o]},toBase(e){let[t,n,r]=e,[i,a,o]=af(af([(t+Ip)/(.43999999999999995-Fp*(t+Ip)),n,r],Lp.IabtoCone).map(function(e){return 1e4*vf((Ap-vf(e,Pp))/(Mp*vf(e,Pp)-jp),kp)}),Lp.ConetoXYZ),s=(i+.1499999999999999*o)/Ep;return[s,(a+-.33999999999999997*s)/Dp,o]},formats:{jzazbz:{coords:[`<percentage> | <number>`,`<number> | <percentage>`,`<number> | <percentage>`]}}}),zp=new P({id:`jzczhz`,name:`JzCzHz`,coords:{jz:{refRange:[0,1],name:`Jz`},cz:{refRange:[0,.26],name:`Chroma`},hz:{refRange:[0,360],type:`angle`,name:`Hue`}},base:Rp,fromBase:tp.fromBase,toBase:tp.toBase,formats:{jzczhz:{coords:[`<percentage> | <number>`,`<number> | <percentage>`,`<number> | <angle>`]}}});function Bp(e,t){[e,t]=N([e,t]);let[n,r,i]=zp.from(e),[a,o,s]=zp.from(t),c=n-a,l=r-o;uf(i)&&uf(s)?(i=0,s=0):uf(i)?i=s:uf(s)&&(s=i);let u=i-s,d=2*Math.sqrt(r*o)*Math.sin(u/2*(Math.PI/180));return Math.sqrt(c**2+l**2+d**2)}var Vp=.8359375,Hp=2413/128,Up=18.6875,Wp=2610/16384,Gp=2523/32,Kp=16384/2610,qp=32/2523,Jp={XYZtoLMS:[[.3592832590121217,.6976051147779502,-.035891593232029],[-.1920808463704993,1.100476797037432,.0753748658519118],[.0070797844607479,.0748396662186362,.8433265453898765]],LMStoIPT:[[.5,.5,0],[6610/4096,-13613/4096,7003/4096],[17933/4096,-17390/4096,-543/4096]],IPTtoLMS:[[.9999999999999998,.0086090370379328,.111029625003026],[.9999999999999998,-.0086090370379328,-.1110296250030259],[.9999999999999998,.5600313357106791,-.3206271749873188]],LMStoXYZ:[[2.0701522183894223,-1.3263473389671563,.2066510476294053],[.3647385209748072,.6805660249472273,-.0453045459220347],[-.0497472075358123,-.0492609666966131,1.1880659249923042]]},Yp=new P({id:`ictcp`,name:`ICTCP`,coords:{i:{refRange:[0,1],name:`I`},ct:{refRange:[-.5,.5],name:`CT`},cp:{refRange:[-.5,.5],name:`CP`}},base:Tp,M:Jp,fromBase(e){return Xp(af(e,Jp.XYZtoLMS))},toBase(e){return af(Zp(e),Jp.LMStoXYZ)},formats:{ictcp:{coords:[`<percentage> | <number>`,`<number> | <percentage>`,`<number> | <percentage>`]}}});function Xp(e){return af(e.map(function(e){return((Vp+Hp*(e/1e4)**Wp)/(1+Up*(e/1e4)**Wp))**Gp}),Jp.LMStoIPT)}function Zp(e){return af(e,Jp.IPTtoLMS).map(function(e){return 1e4*(Math.max(e**qp-Vp,0)/(Hp-Up*e**qp))**Kp})}function Qp(e,t){[e,t]=N([e,t]);let[n,r,i]=Yp.from(e),[a,o,s]=Yp.from(t);return 720*Math.sqrt((n-a)**2+.25*(r-o)**2+(i-s)**2)}function $p(e,t){[e,t]=N([e,t]);let[n,r,i]=lp.from(e),[a,o,s]=lp.from(t),c=n-a,l=2*(r-o),u=2*(i-s);return Math.sqrt(c**2+l**2+u**2)}var em=Ff.D65,tm=.42,nm=1/tm,rm=2*Math.PI,im={cat16:[[.401288,.650173,-.051461],[-.250268,1.204414,.045854],[-.002079,.048952,.953127]],cat16Inv:[[1.8620678550872327,-1.0112546305316843,.14918677544445175],[.38752654323613717,.6214474419314753,-.008973985167612518],[-.015841498849333856,-.03412293802851557,1.0499644368778496]],m1:[[460,451,288],[460,-891,-261],[460,-220,-6300]]},am={dark:[.8,.525,.8],dim:[.9,.59,.9],average:[1,.69,1]},om={h:[20.14,90,164.25,237.53,380.14],e:[.8,.7,1,1.2,.8],H:[0,100,200,300,400]},sm=180/Math.PI,cm=Math.PI/180;function lm(e,t){return e.map(e=>{let n=vf(t*Math.abs(e)*.01,tm);return 400*_f(n,e)/(n+27.13)})}function um(e,t){let n=100/t*27.13**nm;return e.map(e=>{let t=Math.abs(e);return _f(n*vf(t/(400-t),nm),e)})}function dm(e){let t=$f(e);t<=om.h[0]&&(t+=360);let n=bf(om.h,t)-1,[r,i]=om.h.slice(n,n+2),[a,o]=om.e.slice(n,n+2),s=om.H[n],c=(t-r)/a;return s+100*c/(c+(i-t)/o)}function fm(e){let t=(e%400+400)%400,n=Math.floor(.01*t);t%=100;let[r,i]=om.h.slice(n,n+2),[a,o]=om.e.slice(n,n+2);return $f((t*(o*r-a*i)-100*r*o)/(t*(o-a)-100*o))}function pm(e,t,n,r,i){let a={};a.discounting=i,a.refWhite=e,a.surround=r;let o=e.map(e=>e*100);a.la=t,a.yb=n;let s=o[1],c=af(o,im.cat16),l=am[a.surround],u=l[0];a.c=l[1],a.nc=l[2];let d=(1/(5*a.la+1))**4;a.fl=d*a.la+.1*(1-d)*(1-d)*Math.cbrt(5*a.la),a.flRoot=a.fl**.25,a.n=a.yb/s,a.z=1.48+Math.sqrt(a.n),a.nbb=.725*a.n**-.2,a.ncb=a.nbb;let f=i?1:Math.max(Math.min(u*(1-1/3.6*Math.exp((-a.la-42)/92)),1),0);a.dRgb=c.map(e=>pf(1,s/e,f)),a.dRgbInv=a.dRgb.map(e=>1/e);let p=lm(c.map((e,t)=>e*a.dRgb[t]),a.fl);return a.aW=a.nbb*(2*p[0]+p[1]+.05*p[2]),a}var mm=pm(em,64/Math.PI*.2,20,`average`,!1);function hm(e,t){if(!(e.J!==void 0^e.Q!==void 0))throw Error(`Conversion requires one and only one: 'J' or 'Q'`);if(!(e.C!==void 0^e.M!==void 0^e.s!==void 0))throw Error(`Conversion requires one and only one: 'C', 'M' or 's'`);if(!(e.h!==void 0^e.H!==void 0))throw Error(`Conversion requires one and only one: 'h' or 'H'`);if(e.J===0||e.Q===0)return[0,0,0];let n=0;n=e.h===void 0?fm(e.H)*cm:$f(e.h)*cm;let r=Math.cos(n),i=Math.sin(n),a=0;e.J===void 0?e.Q!==void 0&&(a=.25*t.c*e.Q/((t.aW+4)*t.flRoot)):a=vf(e.J,.5)*.1;let o=0;e.C===void 0?e.M===void 0?e.s!==void 0&&(o=4e-4*e.s**2*(t.aW+4)/t.c):o=e.M/t.flRoot/a:o=e.C/a;let s=vf(o*(1.64-.29**t.n)**-.73,10/9),c=.25*(Math.cos(n+2)+3.8),l=t.aW*vf(a,2/t.c/t.z),u=5e4/13*t.nc*t.ncb*c,d=l/t.nbb,f=23*(d+.305)*yf(s,23*u+s*(11*r+108*i));return af(um(af([d,f*r,f*i],im.m1).map(e=>e/1403),t.fl).map((e,n)=>e*t.dRgbInv[n]),im.cat16Inv).map(e=>e/100)}function gm(e,t){let n=lm(af(e.map(e=>e*100),im.cat16).map((e,n)=>e*t.dRgb[n]),t.fl),r=n[0]+(-12*n[1]+n[2])/11,i=(n[0]+n[1]-2*n[2])/9,a=(Math.atan2(i,r)%rm+rm)%rm,o=.25*(Math.cos(a+2)+3.8),s=vf(5e4/13*t.nc*t.ncb*yf(o*Math.sqrt(r**2+i**2),n[0]+n[1]+1.05*n[2]+.305),.9)*(1.64-.29**t.n)**.73,c=vf(t.nbb*(2*n[0]+n[1]+.05*n[2])/t.aW,.5*t.c*t.z),l=100*vf(c,2),u=4/t.c*c*(t.aW+4)*t.flRoot,d=s*c,f=d*t.flRoot,p=$f(a*sm),m=dm(p);return{J:l,C:d,h:p,s:50*vf(t.c*s/(t.aW+4),.5),Q:u,M:f,H:m}}var _m=new P({id:`cam16-jmh`,cssId:`--cam16-jmh`,name:`CAM16-JMh`,coords:{j:{refRange:[0,100],name:`J`},m:{refRange:[0,105],name:`Colorfulness`},h:{refRange:[0,360],type:`angle`,name:`Hue`}},base:Gf,M:im,fromBase(e){this.ε===void 0&&(this.ε=Object.values(this.coords)[1].refRange[1]/1e5);let t=gm(e,mm),n=Math.abs(t.M)<this.ε;return[t.J,n?0:t.M,n?null:t.h]},toBase(e){return hm({J:e[0],M:e[1],h:e[2]},mm)}}),vm=Ff.D65,ym=216/24389,bm=24389/27;function xm(e){return 116*(e>ym?Math.cbrt(e):(bm*e+16)/116)-16}function Sm(e){return e>8?((e+16)/116)**3:e/bm}function Cm(e,t){let[n,r,i]=e,a=[],o=0;if(i===0)return[0,0,0];let s=Sm(i);o=i>0?.00379058511492914*i**2+.608983189401032*i+.9155088574762233:9514440756550361e-21*i**2+.08693057439788597*i-21.928975842194614;let c=0,l=1/0,u=[0,0,0];for(;c<=15;){a=hm({J:o,C:r,h:n},t);let e=Math.abs(a[1]-s);if(e<l){if(e<=2e-12)return a;u=a,l=e}o-=(a[1]-s)*o/(2*a[1]),c+=1}return u}function wm(e,t){let n=xm(e[1]);if(n===0)return[0,0,0];let r=gm(e,Tm);return[$f(r.h),r.C,n]}var Tm=pm(vm,200/Math.PI*Sm(50),Sm(50)*100,`average`,!1),Em=new P({id:`hct`,name:`HCT`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},c:{refRange:[0,145],name:`Colorfulness`},t:{refRange:[0,100],name:`Tone`}},base:Gf,fromBase(e){this.ε===void 0&&(this.ε=Object.values(this.coords)[1].refRange[1]/1e5);let t=wm(e,Tm);return t[1]<this.ε&&(t[1]=0,t[0]=null),t},toBase(e){return Cm(e,Tm)},formats:{color:{id:`--hct`,coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]}}}),Dm=Math.PI/180,Om=[1,.007,.0228];function km(e){e[1]<0&&(e=Em.fromBase(Em.toBase(e)));let t=Math.log(Math.max(1+Om[2]*e[1]*Tm.flRoot,1))/Om[2],n=e[0]*Dm,r=t*Math.cos(n),i=t*Math.sin(n);return[e[2],r,i]}function Am(e,t){[e,t]=N([e,t]);let[n,r,i]=km(Em.from(e)),[a,o,s]=km(Em.from(t));return Math.sqrt((n-a)**2+(r-o)**2+(i-s)**2)}var{cos:jm,sin:Mm,sqrt:Nm,atan2:Pm,exp:Fm,abs:Im,pow:Lm,PI:Rm}=Math,zm=[[1.000042977349746,20718877053183e-18,-4361018085669474e-20],[26946201090235744e-21,.9999906145080147,-14898828405401079e-21],[-7941753620756204e-21,12875204405137254e-21,.9997859822609763]],Bm=[[.9999570254019492,-2071874272730964e-20,4361733292468361e-20],[-2694517763358666e-20,1.000009385946497,1490098223546482e-20],[7943459292954202e-21,-1287824596735154e-20,1.000214063706999]],Vm=[[.7212986433113499,.45344826541531813,-.19288975751942616],[-.788211869495579,1.795241376757236,.0876172451181785],[-.0917700599912156,.45765588659459255,1.2922045513917677]],Hm=[[1.065107295808859,-.3150044075301121,.1803492381741039],[.4721107713837796,.4271995765962455,.04150680489380985],[-.09156391926309541,-.1736709363194979,.7719790382558294]],Um=[.47229813098762524,.5149184096354483,.5113233386366979],Wm=[2.1173067060606283,1.9420552485353544,1.9557096741686448],Gm={CAT_TO_HELM:zm,CAT_FROM_HELM:Bm,M1:Vm,M1_INV:Hm,M2:[[-.26355622180094096,.4168322883703174,.4926763141656403],[1.8897570508777322,-3.1212232034205774,1.0421666921060384],[.3585108617962056,1.7694028193790368,-1.4120626067695372]],M2_INV:[[.9183897822815021,.5232051237088666,.7065804598090856],[1.0899090574433026,.07005324849041904,.4319776874787044],[1.598895729264209,.22061850068770233,.012506037355220951]]},Km=-.02833024015436984,qm=-.21131429516166544,Jm=.2189784817615645,Ym=-.06871898981942523,Xm=.005506053349515315,Zm=-.0641329861299175,Qm=-.053592461436994296,$m=-.00954137464208059,eh=.2676231133101982,th=.8934892185255707,nh=.7173169828841472,rh=.6915224124600773,ih=.48647127559605596,ah=.9853124591201782,oh=.5385456675962418,sh=.12508858146241716,ch=.6768950256217603,lh=-.4963251525324449,uh=-.09564696283240552,dh=-.029053748937210654,fh=1.3346761652952872,ph=-.1698908144723919,mh=-.195370576218515,hh=.5330819227283227,gh=.08863325582067766,_h=.9365540137751136,vh=.13789738139719568,yh=.061650260197979936,bh=.0641970862504494,xh=-.027401052793571013,Sh=-.09900209889026965,Ch=.059635520647228726,wh=-.013586499967803128,Th=.2253393118474472,Eh=-1.5239477450767043,Dh=-1.751157310240011,Oh=-.43576378069144767,kh=1.060094063845983,Ah=.47931193034584496,jh=-.2622579649434462,Mh=.13610794232685908,Nh=.1168702235362288,Ph=-.01617739641422492,Fh=.038145638815030566,Ih=-28.2*Rm/180,Lh=jm(Ih),Rh=Mm(Ih);function zh(e){return Km*jm(e)+qm*Mm(e)+Jm*jm(2*e)+Ym*Mm(2*e)+Xm*jm(3*e)+Zm*Mm(3*e)+Qm*jm(4*e)+$m*Mm(4*e)}function Bh(e){return .02833024015436984*Mm(e)+qm*jm(e)+-2*Jm*Mm(2*e)+2*Ym*jm(2*e)+-3*Xm*Mm(3*e)+3*Zm*jm(3*e)+-4*Qm*Mm(4*e)+4*$m*jm(4*e)}function Vh(e){return Fm(mh*jm(e)+hh*Mm(e)+gh*jm(2*e)+_h*Mm(2*e)+vh*jm(3*e)+yh*Mm(3*e)+bh*jm(4*e)+xh*Mm(4*e))}function Hh(e){let t=e-.5;return Fm(gf(-30,Eh*t+Dh*t*t,30))}function Uh(e,t){let n=Oh*jm(e)+kh*Mm(e)+Ah*jm(2*e)+jh*Mm(2*e);return Fm(gf(-30,(t-.5)*n,30))}function Wh(e){return Fm(Mh*jm(e)+Nh*Mm(e)+Ph*jm(2*e)+Fh*Mm(2*e))}function Gh(e){return 1+Sh*jm(e)+Ch*Mm(e)+wh*jm(2*e)+Th*Mm(2*e)}function Kh(e,t){let n=e*(1-e),r=e+oh*n+sh*n*(.5-e)+ch*n*n;return r+=n*(lh*jm(t)+uh*Mm(t)),r}function qh(e,t){let n=lh*jm(t)+uh*Mm(t),r=e;for(let t=0;t<15;t++){let t=r*(1-r),i=1-2*r,a=r+(oh+n)*t+sh*t*(.5-r)+ch*t*t-e,o=1+(oh+n)*i+sh*(i*(.5-r)-t)+ch*2*t*i;Im(o)<1e-10&&(o=1),r-=a/o}return r}function Jh(e,t){let n=dh+fh*jm(t)+ph*Mm(t),r=e<1?1-e:0;return e*Fm(gf(-30,n*e*r*r,30))}function Yh(e,t){let n=dh+fh*jm(t)+ph*Mm(t),r=e;for(let t=0;t<12;t++){let t=r<1?1-r:0,i=Fm(gf(-30,n*r*t*t,30)),a=r*i-e,o=n*t*(1-3*r),s=i*(1+r*o);Im(s)<1e-10&&(s=1),r-=a/s}return r}var Xh=function(e){let[t,n,r]=af(af(e,Gm.CAT_TO_HELM),Gm.M1),[i,a,o]=af([vf(t,Um[0]),vf(n,Um[1]),vf(r,Um[2])],Gm.M2),s=Pm(o,a),c=Nm(a*a+o*o),l=zh(s),u=s+l;a=c*jm(u),o=c*Mm(u);let d=eh*Lm(Nm(a*a+o*o),gf(.01,th,10)),f=Pm(o,a),p=1+nh*jm(f)+rh*Mm(f)+ih*jm(2*f)+ah*Mm(2*f);i+=d*p,s=Pm(o,a),i=Kh(i,s),s=Pm(o,a),i=Jh(i,s),s=Pm(o,a);let m=Vh(s);a*=m,o*=m,s=Pm(o,a),c=Nm(a*a+o*o);let h=Gh(s),g=c>0?Lm(c,h):0;a=g*jm(s),o=g*Mm(s);let _=Hh(i);a*=_,o*=_,s=Pm(o,a);let ee=Uh(s,i);a*=ee,o*=ee,s=Pm(o,a),i*=Wh(s);let te=a*Lh-o*Rh,ne=a*Rh+o*Lh;return[i,te,ne]},Zh=function(e){let[t,n,r]=e,i=n*Lh+r*Rh,a=-n*Rh+r*Lh;n=i,r=a;let o=Pm(r,n);t/=Wh(o),o=Pm(r,n);let s=Uh(o,t);n/=s,r/=s;let c=Hh(t);n/=c,r/=c,o=Pm(r,n);let l=Nm(n*n+r*r),u=Gh(o),d=l>0?Lm(l,1/u):0;n=d*jm(o),r=d*Mm(o),o=Pm(r,n);let f=Vh(o);n/=f,r/=f,o=Pm(r,n),t=Yh(t,o),o=Pm(r,n),t=qh(t,o);let p=eh*Lm(Nm(n*n+r*r),gf(.01,th,10)),m=Pm(r,n),h=1+nh*jm(m)+rh*Mm(m)+ih*jm(2*m)+ah*Mm(2*m);t-=p*h;let g=Pm(r,n);l=Nm(n*n+r*r);let _=g;for(let e=0;e<8;e++){let e=_+zh(_)-g,t=1+Bh(_);Im(t)<1e-10&&(t=1),_-=e/t}n=l*jm(_),r=l*Mm(_);let[ee,te,ne]=af([t,n,r],Gm.M2_INV);return af(af([vf(ee,Wm[0]),vf(te,Wm[1]),vf(ne,Wm[2])],Gm.M1_INV),Gm.CAT_FROM_HELM)},Qh=new P({id:`helmlab-metric`,name:`Helmlab MetricSpace`,cssId:`--helmlab-metric`,coords:{l:{refRange:[0,1.6],name:`Lightness`},a:{refRange:[-1.5,1.5]},b:{refRange:[-1.5,1.5]}},white:`D65`,base:Gf,M:Gm,fromBase(e){return Xh(e)},toBase(e){return Zh(e)}}),$h=-.9155125151657894,eg=2.9268353744941558,tg=3.966003089807536,ng=1.9737081170404969,rg=52.473130649294724,ig=.47897301074925214;function ag(e,t){[e,t]=N([e,t]);let[n,r,i]=Qh.from(e),[a,o,s]=Qh.from(t),c=n-a,l=r-o,u=i-s,d=1+$h*((n+a)*.5-.5)**2,f=1+eg*((Math.sqrt(r**2+i**2)+Math.sqrt(o**2+s**2))*.5),p=(c**2/d**2+tg*(l**2+u**2)/f**2)**(ng/2);return(p/(1+rg*p))**ig}var og={deltaE76:xp,deltaECMC:Cp,deltaE2000:sp,deltaEJz:Bp,deltaEITP:Qp,deltaEOK:up,deltaEOK2:$p,deltaEHCT:Am,deltaEHelmlab:ag};function sg(e){return Math.max(parseFloat(`1e${(e?Math.floor(Math.log10(Math.abs(e))):0)-2}`),1e-6)}var cg={hct:{method:`hct.c`,jnd:2,deltaEMethod:`hct`,blackWhiteClamp:{}},"hct-tonal":{method:`hct.c`,jnd:0,deltaEMethod:`hct`,blackWhiteClamp:{channel:`hct.t`,min:0,max:100}}};function lg(e,{method:t=jf.gamut_mapping,space:n=void 0,deltaEMethod:r=``,jnd:i=2,blackWhiteClamp:a=void 0}={}){if(e=N(e),sf(arguments[1])?n=arguments[1]:n||=e.space,n=P.get(n),fp(e,n,{epsilon:0}))return e;let o;if(t===`css`)o=dg(e,{space:n});else if(t===`raytrace`)o=pg(e,{space:n});else{if(t!==`clip`){Object.prototype.hasOwnProperty.call(cg,t)&&({method:t,jnd:i,deltaEMethod:r,blackWhiteClamp:a}=cg[t]);let s=sp;if(r!==``){for(let e in og)if(`deltae`+r.toLowerCase()===e.toLowerCase()){s=og[e];break}}i===0&&(i=1e-16);let c=lg(pp(e,n),{method:`clip`,space:n});if(s(e,c)>i){if(a&&Object.keys(a).length===3){let t=P.resolveCoord(a.channel),n=hp(pp(e,t.space),t.id);if(uf(n)&&(n=0),n>=a.max)return pp({space:`xyz-d65`,coords:Ff.D65},e.space);if(n<=a.min)return pp({space:`xyz-d65`,coords:[0,0,0]},e.space)}let r=P.resolveCoord(t),c=r.space,l=r.id,u=pp(e,c);u.coords.forEach((e,t)=>{uf(e)&&(u.coords[t]=0)});let d=(r.range||r.refRange)[0],f=sg(i),p=d,m=hp(u,l);for(;m-p>f;){let e=yp(u);e=lg(e,{space:n,method:`clip`}),s(u,e)-i<f?p=hp(u,l):m=hp(u,l),vp(u,l,(p+m)/2)}o=pp(u,n)}else o=c}else o=pp(e,n);if(t===`clip`||!fp(o,n,{epsilon:0})){let e=Object.values(n.coords).map(e=>e.range||[]);o.coords=o.coords.map((t,n)=>{let[r,i]=e[n];return r!==void 0&&(t=Math.max(r,t)),i!==void 0&&(t=Math.min(t,i)),t})}}return n!==e.space&&(o=pp(o,e.space)),e.coords=o.coords,e}lg.returns=`color`;var ug={WHITE:{space:lp,coords:[1,0,0],alpha:1},BLACK:{space:lp,coords:[0,0,0],alpha:1}};function dg(e,{space:t}={}){let n=.02,r=1e-4;if(e=N(e),t||=e.space,t=P.get(t),t.isUnbounded)return pp(e,t);let i=pp(e,gp),a=i.coords[0];if(a>=1){let n=pp(ug.WHITE,t);return n.alpha=e.alpha,pp(n,t)}if(a<=0){let n=pp(ug.BLACK,t);return n.alpha=e.alpha,pp(n,t)}if(fp(i,t,{epsilon:0}))return pp(i,t);function o(e){let n=pp(e,t),r=Object.values(t.coords);return n.coords=n.coords.map((e,t)=>{if(`range`in r[t]){let[n,i]=r[t].range;return gf(n,e,i)}return e}),n}let s=0,c=i.coords[1],l=!0,u=yp(i),d=o(u),f=up(d,u);if(f<n)return d;for(;c-s>r;){let e=(s+c)/2;if(u.coords[1]=e,l&&fp(u,t,{epsilon:0}))s=e;else if(d=o(u),f=up(d,u),f<n){if(n-f<r)break;l=!1,s=e}else c=e}return d}function fg(e,t,n=[0,0,0],r=[1,1,1]){let i=1/0,a=-1/0,o=[];for(let s=0;s<3;s++){let c=e[s],l=t[s]-c,u=n[s],d=r[s];if(o.push(l),Math.abs(l)>1e-12){let e=1/l,t=(u-c)*e,n=(d-c)*e;a=Math.max(Math.min(t,n),a),i=Math.min(Math.max(t,n),i)}else if(c<u||c>d)return[]}return a>i||i<0||(a<0&&(a=i),!isFinite(a))?[]:[e[0]+o[0]*a,e[1]+o[1]*a,e[2]+o[2]*a]}function pg(e,{space:t}={}){if(e=N(e),t||=e.space,t=P.get(t),t.isUnbounded)return pp(e,t);let n=pp(e,gp),[r,i,a]=n.coords;if(r>=1){let n=pp(ug.WHITE,t);return n.alpha=e.alpha,pp(n,t)}if(r<=0){let n=pp(ug.BLACK,t);return n.alpha=e.alpha,pp(n,t)}let o=t,s=t.rgbGamut;if(s!==void 0&&(t=s),!xf(t,Kf))throw Error(`An RGB gamut is required`);let[c,l]=Object.values(t.coords)[0].range,u=[l,l,l],d=t.linearGamut;d!==void 0&&(l=pp({space:t,coords:u,alpha:e.alpha},d).coords[0],u=[l,l,l],t=d,c=Object.values(t.coords)[0].range[0]);let f=[c,c,c],p=pp(n,t);if(!p.coords.every(e=>c<=e&&e<=l)){let e=pp({space:gp,coords:[r,0,a]},t).coords,n=c+1e-12,i=l-1e-12,o=p.coords;for(let s=0;s<4;s++){if(s){let e=pp(p,gp);e.coords[0]=r,e.coords[2]=a,p=pp(e,t)}let c=fg(e,p.coords,f,u);if(c.length===0){p.coords=[...o];break}s&&p.coords.every(e=>n<e&&e<i)&&(e=[...p.coords]),o=c,p.coords=[...c]}}p=pp(p,o);let m=Object.values(o.coords);return p.coords=p.coords.map((e,t)=>{if(`range`in m[t]){let[n,r]=m[t].range;return gf(n,e,r)}return e}),p}var mg=class extends P{constructor(e){let t=P.get(e.base),n=e.chroma??`c`,r=Object.keys(t.coords),i=r.indexOf(n);if(i===-1)throw TypeError(`GamutRelativeColorSpace needs a "${n}" coordinate, got ${t.id}`);let a=Object.fromEntries(Object.entries(t.coords).map(([e,t])=>[e,{...t}]));a[n].range=[0,1],delete a[n].refRange,e.coords??=a,e.formats??={color:{coords:r.map(e=>{if(t.coords[e].type===`angle`)return`<number> | <angle>`;let[r,i]=t.coords[e].range??t.coords[e].refRange??[];return e===n||r===0&&i===1?`<percentage> | <number>`:`<number> | <percentage>`})}},super(e),this.chromaIndex=i,this.method=`${t.id}.${n}`;let o=[[0,0,1],[0,1,0],[0,1,1],[1,0,0],[1,0,1],[1,1,0]];this.oogChroma=1.01*Math.max(...o.map(e=>t.from(this.gamutSpace,e)[this.chromaIndex]||0))}maxChroma(e){let t=[...e];return t[this.chromaIndex]=this.oogChroma,lg({space:this.base,coords:t},{space:this.gamutSpace,method:this.method,deltaEMethod:`OK`,jnd:0}).coords[this.chromaIndex]}toBase(e){return e=[...e],e.some((e,t)=>t!==this.chromaIndex&&uf(e))?e[this.chromaIndex]!==0&&(e[this.chromaIndex]=null):uf(e[this.chromaIndex])||(e[this.chromaIndex]*=this.maxChroma(e)),e}fromBase(e){if(e=[...e],e.some((e,t)=>t!==this.chromaIndex&&uf(e)))e[this.chromaIndex]!==0&&(e[this.chromaIndex]=null);else if(!uf(e[this.chromaIndex])){let t=this.maxChroma(e);e[this.chromaIndex]=t?e[this.chromaIndex]/t:0}return e}};function hg(e,t={}){if(Array.isArray(e))return e.map(e=>hg(e,t));let{cssProperty:n=`background-color`,element:r,...i}=t,a=null;try{return N(e,i)}catch(e){a=e}let{CSS:o,getComputedStyle:s}=globalThis;if(sf(e)&&r&&o&&s&&o.supports(n,e)){let t=r.style[n];e!==t&&(r.style[n]=e);let o=s(r).getPropertyValue(n);if(e!==t&&(r.style[n]=t),o!==e)try{return N(o,i)}catch(e){a=e}else a={message:`Color value is a valid CSS color, but it could not be resolved :(`}}return t.errorMeta&&(t.errorMeta.error=a),null}function gg(e,t={}){let{precision:n=jf.precision,format:r,inGamut:i=!0,coords:a,alpha:o,commas:s}=t,c,l=N(e),u=r,d=l.parseMeta;d&&!r&&(d.format.canSerialize()&&(r=d.format,u=d.formatId),a??=d.types,o??=d.alphaType,s??=d.commas),u&&(r=l.space.getFormat(r)??P.findFormat(u)),r||(r=l.space.getFormat(`default`)??P.DEFAULT_FORMAT,u=r.name),r&&r.space&&r.space!==l.space&&(l=pp(l,r.space));let f=l.coords.slice();if(i||=r.toGamut,i&&!fp(l)&&(f=lg(yp(l),i===!0?void 0:i).coords),r.type===`custom`){if(r.serialize)c=r.serialize(f,l.alpha,t);else throw TypeError(`format ${u} can only be used to parse colors, not for serialization`)}else{let e=r.name||`color`,t=r.serializeCoords(f,n,a);if(e===`color`){let e=r.id||r.ids?.[0]||l.space.cssId||l.space.id;t.unshift(e)}let i=l.alpha;o!==void 0&&typeof o!=`object`&&(o=typeof o==`string`?{type:o}:{include:o});let u=o?.type??`<number>`,d=o?.include===!0||r.alpha===!0||o?.include!==!1&&r.alpha!==!1&&i<1,p=``;if(s??=r.commas,d){if(n!==null){let e;u===`<percentage>`&&(e=`%`,i*=100),i=lf(i,{precision:n,unit:e})}p=`${s?`,`:` /`} ${i}`}c=`${e}(${t.join(s?`, `:` `)}${p})`}return c}var _g={toXYZ:[[.6369580483012914,.14461690358620832,.1688809751641721],[.2627002120112671,.6779980715188708,.05930171646986196],[0,.028072693049087428,1.060985057710791]],fromXYZ:[[1.716651187971268,-.355670783776392,-.25336628137366],[-.666684351832489,1.616481236634939,.0157685458139111],[.017639857445311,-.042770613257809,.942103121235474]]},vg=new Kf({id:`rec2020-linear`,cssId:`--rec2020-linear`,name:`Linear REC.2020`,white:`D65`,M:_g}),yg=new Kf({id:`rec2020`,name:`REC.2020`,base:vg,linearGamut:vg,toBase(e){return e.map(function(e){let t=e<0?-1:1;return t*(e*t)**2.4})},fromBase(e){return e.map(function(e){let t=e<0?-1:1;return t*(e*t)**(1/2.4)})}}),bg=new Kf({id:`p3-linear`,cssId:`display-p3-linear`,name:`Linear P3`,white:`D65`,M:{toXYZ:[[.4865709486482162,.26566769316909306,.1982172852343625],[.2289745640697488,.6917385218365064,.079286914093745],[0,.04511338185890264,1.043944368900976]],fromXYZ:[[2.493496911941425,-.9313836179191239,-.40271078445071684],[-.8294889695615747,1.7626640603183463,.023624685841943577],[.03584583024378447,-.07617238926804182,.9568845240076872]]}}),xg={toXYZ:[[.41239079926595934,.357584339383878,.1804807884018343],[.21263900587151027,.715168678767756,.07219231536073371],[.01933081871559182,.11919477979462598,.9505321522496607]],fromXYZ:[[3.2409699419045226,-1.537383177570094,-.4986107602930034],[-.9692436362808796,1.8759675015077202,.04155505740717559],[.05563007969699366,-.20397695888897652,1.0569715142428786]]},Sg=new Kf({id:`srgb-linear`,name:`Linear sRGB`,white:`D65`,M:xg}),Cg={aliceblue:[240/255,248/255,1],antiquewhite:[250/255,235/255,215/255],aqua:[0,1,1],aquamarine:[127/255,1,212/255],azure:[240/255,1,1],beige:[245/255,245/255,220/255],bisque:[1,228/255,196/255],black:[0,0,0],blanchedalmond:[1,235/255,205/255],blue:[0,0,1],blueviolet:[138/255,43/255,226/255],brown:[165/255,42/255,42/255],burlywood:[222/255,184/255,135/255],cadetblue:[95/255,158/255,160/255],chartreuse:[127/255,1,0],chocolate:[210/255,105/255,30/255],coral:[1,127/255,80/255],cornflowerblue:[100/255,149/255,237/255],cornsilk:[1,248/255,220/255],crimson:[220/255,20/255,60/255],cyan:[0,1,1],darkblue:[0,0,139/255],darkcyan:[0,139/255,139/255],darkgoldenrod:[184/255,134/255,11/255],darkgray:[169/255,169/255,169/255],darkgreen:[0,100/255,0],darkgrey:[169/255,169/255,169/255],darkkhaki:[189/255,183/255,107/255],darkmagenta:[139/255,0,139/255],darkolivegreen:[85/255,107/255,47/255],darkorange:[1,140/255,0],darkorchid:[.6,50/255,.8],darkred:[139/255,0,0],darksalmon:[233/255,150/255,122/255],darkseagreen:[143/255,188/255,143/255],darkslateblue:[72/255,61/255,139/255],darkslategray:[47/255,79/255,79/255],darkslategrey:[47/255,79/255,79/255],darkturquoise:[0,206/255,209/255],darkviolet:[148/255,0,211/255],deeppink:[1,20/255,147/255],deepskyblue:[0,191/255,1],dimgray:[105/255,105/255,105/255],dimgrey:[105/255,105/255,105/255],dodgerblue:[30/255,144/255,1],firebrick:[178/255,34/255,34/255],floralwhite:[1,250/255,240/255],forestgreen:[34/255,139/255,34/255],fuchsia:[1,0,1],gainsboro:[220/255,220/255,220/255],ghostwhite:[248/255,248/255,1],gold:[1,215/255,0],goldenrod:[218/255,165/255,32/255],gray:[128/255,128/255,128/255],green:[0,128/255,0],greenyellow:[173/255,1,47/255],grey:[128/255,128/255,128/255],honeydew:[240/255,1,240/255],hotpink:[1,105/255,180/255],indianred:[205/255,92/255,92/255],indigo:[75/255,0,130/255],ivory:[1,1,240/255],khaki:[240/255,230/255,140/255],lavender:[230/255,230/255,250/255],lavenderblush:[1,240/255,245/255],lawngreen:[124/255,252/255,0],lemonchiffon:[1,250/255,205/255],lightblue:[173/255,216/255,230/255],lightcoral:[240/255,128/255,128/255],lightcyan:[224/255,1,1],lightgoldenrodyellow:[250/255,250/255,210/255],lightgray:[211/255,211/255,211/255],lightgreen:[144/255,238/255,144/255],lightgrey:[211/255,211/255,211/255],lightpink:[1,182/255,193/255],lightsalmon:[1,160/255,122/255],lightseagreen:[32/255,178/255,170/255],lightskyblue:[135/255,206/255,250/255],lightslategray:[119/255,136/255,.6],lightslategrey:[119/255,136/255,.6],lightsteelblue:[176/255,196/255,222/255],lightyellow:[1,1,224/255],lime:[0,1,0],limegreen:[50/255,205/255,50/255],linen:[250/255,240/255,230/255],magenta:[1,0,1],maroon:[128/255,0,0],mediumaquamarine:[.4,205/255,170/255],mediumblue:[0,0,205/255],mediumorchid:[186/255,85/255,211/255],mediumpurple:[147/255,112/255,219/255],mediumseagreen:[60/255,179/255,113/255],mediumslateblue:[123/255,104/255,238/255],mediumspringgreen:[0,250/255,154/255],mediumturquoise:[72/255,209/255,.8],mediumvioletred:[199/255,21/255,133/255],midnightblue:[25/255,25/255,112/255],mintcream:[245/255,1,250/255],mistyrose:[1,228/255,225/255],moccasin:[1,228/255,181/255],navajowhite:[1,222/255,173/255],navy:[0,0,128/255],oldlace:[253/255,245/255,230/255],olive:[128/255,128/255,0],olivedrab:[107/255,142/255,35/255],orange:[1,165/255,0],orangered:[1,69/255,0],orchid:[218/255,112/255,214/255],palegoldenrod:[238/255,232/255,170/255],palegreen:[152/255,251/255,152/255],paleturquoise:[175/255,238/255,238/255],palevioletred:[219/255,112/255,147/255],papayawhip:[1,239/255,213/255],peachpuff:[1,218/255,185/255],peru:[205/255,133/255,63/255],pink:[1,192/255,203/255],plum:[221/255,160/255,221/255],powderblue:[176/255,224/255,230/255],purple:[128/255,0,128/255],rebeccapurple:[.4,.2,.6],red:[1,0,0],rosybrown:[188/255,143/255,143/255],royalblue:[65/255,105/255,225/255],saddlebrown:[139/255,69/255,19/255],salmon:[250/255,128/255,114/255],sandybrown:[244/255,164/255,96/255],seagreen:[46/255,139/255,87/255],seashell:[1,245/255,238/255],sienna:[160/255,82/255,45/255],silver:[192/255,192/255,192/255],skyblue:[135/255,206/255,235/255],slateblue:[106/255,90/255,205/255],slategray:[112/255,128/255,144/255],slategrey:[112/255,128/255,144/255],snow:[1,250/255,250/255],springgreen:[0,1,127/255],steelblue:[70/255,130/255,180/255],tan:[210/255,180/255,140/255],teal:[0,128/255,128/255],thistle:[216/255,191/255,216/255],tomato:[1,99/255,71/255],turquoise:[64/255,224/255,208/255],violet:[238/255,130/255,238/255],wheat:[245/255,222/255,179/255],white:[1,1,1],whitesmoke:[245/255,245/255,245/255],yellow:[1,1,0],yellowgreen:[154/255,205/255,50/255]},wg=[,,,].fill(`<percentage> | <number>[0, 255]`),Tg=[,,,].fill(`<number>[0, 255]`),Eg=new Kf({id:`srgb`,name:`sRGB`,base:Sg,linearGamut:Sg,fromBase:e=>e.map(e=>{let t=e<0?-1:1,n=e*t;return n>.0031308?t*(1.055*n**(1/2.4)-.055):12.92*e}),toBase:e=>e.map(e=>{let t=e<0?-1:1,n=e*t;return n<=.04045?e/12.92:t*((n+.055)/1.055)**2.4}),formats:{rgb:{coords:wg},rgb_number:{name:`rgb`,commas:!0,coords:Tg,alpha:!1},color:{},rgba:{coords:wg,commas:!0,alpha:!0},rgba_number:{name:`rgba`,commas:!0,coords:Tg},hex:{type:`custom`,toGamut:!0,test:e=>/^#(([a-f0-9]{2}){3,4}|[a-f0-9]{3,4})$/i.test(e),parse(e){e.length<=5&&(e=e.replace(/[a-f0-9]/gi,`$&$&`));let t=[];return e.replace(/[a-f0-9]{2}/gi,e=>{t.push(parseInt(e,16)/255)}),{spaceId:`srgb`,coords:t.slice(0,3),alpha:t.slice(3)[0]}},serialize:(e,t,{collapse:n=!0,alpha:r}={})=>{(r!==!1&&t<1||r===!0)&&e.push(t),e=e.map(e=>Math.round(e*255));let i=n&&e.every(e=>e%17==0);return`#`+e.map(e=>i?(e/17).toString(16):e.toString(16).padStart(2,`0`)).join(``)}},keyword:{type:`custom`,test:e=>/^[a-z]+$/i.test(e),parse(e){e=e.toLowerCase();let t={spaceId:`srgb`,coords:null,alpha:1};if(e===`transparent`?(t.coords=Cg.black,t.alpha=0):t.coords=Cg[e],t.coords)return t}}}}),Dg=new Kf({id:`p3`,cssId:`display-p3`,name:`P3`,base:bg,linearGamut:bg,fromBase:Eg.fromBase,toBase:Eg.toBase});jf.display_space=Eg;var Og;if(typeof CSS<`u`&&CSS.supports)for(let e of[Qf,yg,Dg]){let t=gg({space:e,coords:e.getMinCoords(),alpha:1});if(CSS.supports(`color`,t)){jf.display_space=e;break}}function kg(e,{space:t,supports:n=globalThis.CSS?.supports,...r}={}){e=N(e);let i=gg(e,r);if(!n||n(`color`,i)||!jf.display_space)i=new String(i),i.color=e;else{let a=e;if((e.coords.some(uf)||uf(e.alpha))&&!(Og??=n(`color`,`hsl(none 50% 50%)`))&&(a=yp(e),a.coords=a.coords.map(df),a.alpha=df(a.alpha),i=gg(a,r),n(`color`,i)))return i=new String(i),i.color=a,i;if(t===void 0){t=a.space;let e=t.displaySpaces??t.bases;!t.displaySpaces&&!t.id.startsWith(`xyz-`)&&(e=e.filter(e=>!e.id.startsWith(`xyz-`)));for(let t of e){let e=pp(a,t),o=gg(e,r);if(n(`color`,o))return i=new String(o),i.color=e,i}t=jf.display_space}a=pp(a,t),i=new String(gg(a,r)),i.color=a}return i}function Ag(e,t,{space:n,hue:r=`shorter`}={}){e=N(e),n||=e.space,n=P.get(n);let i=Object.values(n.coords);[e,t]=[e,t].map(e=>pp(e,n));let[a,o]=[e,t].map(e=>e.coords),s=a.map((e,t)=>{let n=i[t],a=o[t];return n.type===`angle`&&([e,a]=ep(r,[e,a])),jg(e,a)}),c=jg(e.alpha,t.alpha);return{space:n,coords:s,alpha:c}}function jg(e,t){return uf(e)||uf(t)?e===t?null:0:e-t}function Mg(e,t){return e=N(e),t=N(t),e.space===t.space&&e.alpha===t.alpha&&e.coords.every((e,n)=>e===t.coords[n])}var Ng=e({getLuminance:()=>Pg,register:()=>Ig,setLuminance:()=>Fg});function Pg(e){return hp(e,[Gf,`y`])}function Fg(e,t){vp(e,[Gf,`y`],t)}function Ig(e){Object.defineProperty(e.prototype,"luminance",{get(){return Pg(this)},set(e){Fg(this,e)}})}function Lg(e,t){e=N(e),t=N(t);let n=Math.max(Pg(e),0),r=Math.max(Pg(t),0);return r>n&&([n,r]=[r,n]),(n+.05)/(r+.05)}var Rg=.56,zg=.57,Bg=.62,Vg=.65,Hg=.022,Ug=1.414,Wg=.1,Gg=5e-4,Kg=1.14,qg=.027,Jg=1.14;function Yg(e){return e>=Hg?e:e+(Hg-e)**Ug}function Xg(e){return(e<0?-1:1)*Math.abs(e)**2.4}function Zg(e,t){t=N(t),e=N(e);let n,r,i,a,o,s;t=pp(t,`srgb`),[a,o,s]=t.coords.map(e=>uf(e)?0:e);let c=Xg(a)*.2126729+Xg(o)*.7151522+Xg(s)*.072175;e=pp(e,`srgb`),[a,o,s]=e.coords.map(e=>uf(e)?0:e);let l=Xg(a)*.2126729+Xg(o)*.7151522+Xg(s)*.072175,u=Yg(c),d=Yg(l),f=d>u;return Math.abs(d-u)<Gg?r=0:f?(n=d**Rg-u**zg,r=n*Kg):(n=d**Vg-u**Bg,r=n*Jg),i=Math.abs(r)<Wg?0:r>0?r-qg:r+qg,i*100}function Qg(e,t){e=N(e),t=N(t);let n=Math.max(Pg(e),0),r=Math.max(Pg(t),0);r>n&&([n,r]=[r,n]);let i=n+r;return i===0?0:(n-r)/i}var $g=5e4;function e_(e,t){e=N(e),t=N(t);let n=Math.max(Pg(e),0),r=Math.max(Pg(t),0);return r>n&&([n,r]=[r,n]),r===0?$g:(n-r)/r}function t_(e,t){e=N(e),t=N(t);let n=hp(e,[Qf,`l`]),r=hp(t,[Qf,`l`]);return Math.abs(n-r)}var n_=216/24389,r_=24/116,i_=24389/27,a_=Ff.D65,o_=new P({id:`lab-d65`,name:`Lab D65`,coords:{l:{refRange:[0,100],name:`Lightness`},a:{refRange:[-125,125]},b:{refRange:[-125,125]}},white:a_,base:Gf,fromBase(e){let t=e.map((e,t)=>e/a_[t]).map(e=>e>n_?Math.cbrt(e):(i_*e+16)/116);return[116*t[1]-16,500*(t[0]-t[1]),200*(t[1]-t[2])]},toBase(e){let t=[];return t[1]=(e[0]+16)/116,t[0]=e[1]/500+t[1],t[2]=t[1]-e[2]/200,[t[0]>r_?t[0]**3:(116*t[0]-16)/i_,e[0]>8?((e[0]+16)/116)**3:e[0]/i_,t[2]>r_?t[2]**3:(116*t[2]-16)/i_].map((e,t)=>e*a_[t])},formats:{"lab-d65":{coords:[`<number> | <percentage>`,`<number> | <percentage>`,`<number> | <percentage>`]}}}),s_=5**.5*.5+.5;function c_(e,t){e=N(e),t=N(t);let n=hp(e,[o_,`l`]),r=hp(t,[o_,`l`]),i=Math.abs(n**+s_-r**+s_)**(1/s_)*Math.SQRT2-40;return i<7.5?0:i}var l_=e({contrastAPCA:()=>Zg,contrastDeltaPhi:()=>c_,contrastLstar:()=>t_,contrastMichelson:()=>Qg,contrastWCAG21:()=>Lg,contrastWeber:()=>e_});function u_(e,t,n){sf(n)&&(n={algorithm:n});let{algorithm:r,...i}=n||{};if(!r){let e=Object.keys(l_).map(e=>e.replace(/^contrast/,``)).join(`, `);throw TypeError(`contrast() function needs a contrast algorithm. Please specify one of: ${e}`)}e=N(e),t=N(t);for(let n in l_)if(`contrast`+r.toLowerCase()===n.toLowerCase())return l_[n](e,t,i);throw TypeError(`Unknown contrast algorithm: ${r}`)}var d_=e({register:()=>m_,uv:()=>f_,xy:()=>p_});function f_(e){let[t,n,r]=mp(e,Gf),i=t+15*n+3*r;return[4*t/i,9*n/i]}function p_(e){let[t,n,r]=mp(e,Gf),i=t+n+r;return[t/i,n/i]}function m_(e){Object.defineProperty(e.prototype,"uv",{get(){return f_(this)}}),Object.defineProperty(e.prototype,"xy",{get(){return p_(this)}})}function h_(e,t,n={}){sf(n)&&(n={method:n});let{method:r=jf.deltaE,...i}=n;for(let n in og)if(`deltae`+r.toLowerCase()===n.toLowerCase())return og[n](e,t,i);throw TypeError(`Unknown deltaE method: ${r}`)}var g_=e({darken:()=>v_,lighten:()=>__});function __(e,t=.25){return vp(e,[P.get(`oklch`,`lch`),`l`],e=>e*(1+t))}function v_(e,t=.25){return vp(e,[P.get(`oklch`,`lch`),`l`],e=>e*(1-t))}__.returns=`color`,v_.returns=`color`;var y_=e({isRange:()=>w_,mix:()=>b_,range:()=>S_,register:()=>T_,steps:()=>x_});function b_(e,t,n,r={}){return[e,t]=[N(e),N(t)],cf(n)===`object`&&([n,r]=[.5,n]),S_(e,t,r)(n??.5)}function x_(e,t,n={}){let r;w_(e)&&([r,n]=[e,t],[e,t]=r.rangeArgs.colors);let{maxDeltaE:i,deltaEMethod:a,steps:o=2,maxSteps:s=1e3,...c}=n;r||=([e,t]=[N(e),N(t)],S_(e,t,c));let l=h_(e,t,a),u=i>0?Math.max(o,Math.ceil(l/i)+1):o,d=[];if(s!==void 0&&(u=Math.min(u,s)),u===1)d=[{p:.5,color:r(.5)}];else{let e=1/(u-1);d=Array.from({length:u},(t,n)=>{let i=n*e;return{p:i,color:r(i)}})}if(i>0){let e=d.reduce((e,t,n)=>{if(n===0)return 0;let r=h_(t.color,d[n-1].color,a);return Math.max(e,r)},0);for(;e>i;){e=0;for(let t=1;t<d.length&&d.length<s;t++){let n=d[t-1],i=d[t],o=(i.p+n.p)/2,s=r(o);e=Math.max(e,h_(s,n.color,a),h_(s,i.color,a)),d.splice(t,0,{p:o,color:r(o)}),t++}}}return d=d.map(e=>e.color),d}function S_(e,t,n={}){if(w_(e)){let[n,r]=[e,t];return S_(...n.rangeArgs.colors,{...n.rangeArgs.options,...r})}let{space:r,outputSpace:i,progression:a,premultiplied:o}=n;e=N(e),t=N(t),e=yp(e),t=yp(t);let s={colors:[e,t],options:n};r=r?P.get(r):P.registry[jf.interpolationSpace]||e.space,i=i?P.get(i):r,e=pp(e,r),t=pp(t,r),e=lg(e),t=lg(t);let c=r.hueId,l=r.hueIndex;if(c){let i=n.hue=n.hue||`shorter`,a=[r,c],[o,s]=[hp(e,a),hp(t,a)];uf(o)&&!uf(s)?o=s:uf(s)&&!uf(o)&&(s=o),[o,s]=ep(i,[o,s]),vp(e,a,o),vp(t,a,s)}return uf(e.alpha)&&!uf(t.alpha)?e.alpha=t.alpha:uf(t.alpha)&&!uf(e.alpha)&&(t.alpha=e.alpha),o&&(e.coords=C_(e.coords,e.alpha,l),t.coords=C_(t.coords,t.alpha,l)),Object.assign(n=>{n=a?a(n):n;let s=e.coords.map((e,r)=>pf(e,t.coords[r],n)),c=pf(e.alpha,t.alpha,n),u={space:r,coords:s,alpha:c};return o&&(u.coords=C_(u.coords,c,l,!0)),i!==r&&(u=pp(u,i)),u},{rangeArgs:s})}function C_(e,t,n,r=!1){return uf(t)||r&&t===0?e:e.map((e,i)=>i===n||uf(e)?e:r?e/t:e*t)}function w_(e){return cf(e)===`function`&&!!e.rangeArgs}jf.interpolationSpace=`lab`;function T_(e){e.defineFunction(`mix`,b_,{returns:`color`}),e.defineFunction(`range`,S_,{returns:`function<color>`}),e.defineFunction(`steps`,x_,{returns:`array<color>`})}var E_=new P({id:`hsl`,name:`HSL`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,100],name:`Saturation`},l:{range:[0,100],name:`Lightness`}},base:Eg,rgbGamut:Eg,fromBase:e=>{let t=Math.max(...e),n=Math.min(...e),[r,i,a]=e,[o,s,c]=[null,0,(n+t)/2],l=t-n;if(l!==0){switch(s=c===0||c===1?0:(t-c)/Math.min(c,1-c),t){case r:o=(i-a)/l+(i<a?6:0);break;case i:o=(a-r)/l+2;break;case a:o=(r-i)/l+4}o*=60}return s<0&&(o+=180,s=Math.abs(s)),o>=360&&(o-=360),[o,s*100,c*100]},toBase:e=>{let[t,n,r]=e;t%=360,t<0&&(t+=360),n/=100,r/=100;function i(e){let i=(e+t/30)%12,a=n*Math.min(r,1-r);return r-a*Math.max(-1,Math.min(i-3,9-i,1))}return[i(0),i(8),i(4)]},formats:{hsl:{coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]},hsla:{coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`],commas:!0,alpha:!0}}}),D_=new P({id:`hsl-p3`,cssId:`--hsl-p3`,name:`HSL P3`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,100],name:`Saturation`},l:{range:[0,100],name:`Lightness`}},base:Dg,rgbGamut:Dg,fromBase:E_.fromBase,toBase:E_.toBase}),O_=new P({id:`hsl-rec2020`,cssId:`--hsl-rec2020`,name:`HSL Rec.2020`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,100],name:`Saturation`},l:{range:[0,100],name:`Lightness`}},base:yg,rgbGamut:yg,fromBase:E_.fromBase,toBase:E_.toBase}),k_=new P({id:`hsv`,name:`HSV`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,100],name:`Saturation`},v:{range:[0,100],name:`Value`}},base:Eg,rgbGamut:Eg,fromBase(e){let t=Math.max(...e),n=Math.min(...e),[r,i,a]=e,[o,s,c]=[null,0,t],l=t-n;if(l!==0){switch(t){case r:o=(i-a)/l+(i<a?6:0);break;case i:o=(a-r)/l+2;break;case a:o=(r-i)/l+4}o*=60}return c&&(s=l/c),o>=360&&(o-=360),[o,s*100,c*100]},toBase(e){let[t,n,r]=e;t%=360,t<0&&(t+=360),n/=100,r/=100;function i(e){let i=(e+t/60)%6;return r-r*n*Math.max(0,Math.min(i,4-i,1))}return[i(5),i(3),i(1)]},formats:{color:{id:`--hsv`,coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]}}}),A_=new P({id:`hwb`,name:`HWB`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},w:{range:[0,100],name:`Whiteness`},b:{range:[0,100],name:`Blackness`}},base:k_,rgbGamut:Eg,fromBase(e){let[t,n,r]=e;return[t,r*(100-n)/100,100-r]},toBase(e){let[t,n,r]=e;n/=100,r/=100;let i=n+r;if(i>=1)return[t,0,n/i*100];let a=1-r;return[t,(a===0?0:1-n/a)*100,a*100]},formats:{hwb:{coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]}}}),j_=new Kf({id:`a98rgb-linear`,cssId:`--a98-rgb-linear`,name:`Linear Adobe® 98 RGB compatible`,white:`D65`,M:{toXYZ:[[.5766690429101305,.1855582379065463,.1882286462349947],[.29734497525053605,.6273635662554661,.07529145849399788],[.02703136138641234,.07068885253582723,.9913375368376388]],fromXYZ:[[2.0415879038107465,-.5650069742788596,-.34473135077832956],[-.9692436362808795,1.8759675015077202,.04155505740717557],[.013444280632031142,-.11836239223101838,1.0151749943912054]]}}),M_=new Kf({id:`a98rgb`,cssId:`a98-rgb`,name:`Adobe® 98 RGB compatible`,base:j_,linearGamut:j_,toBase:e=>e.map(e=>Math.abs(e)**(563/256)*Math.sign(e)),fromBase:e=>e.map(e=>Math.abs(e)**(256/563)*Math.sign(e))}),N_=new Kf({id:`prophoto-linear`,cssId:`--prophoto-rgb-linear`,name:`Linear ProPhoto`,white:`D50`,base:qf,M:{toXYZ:[[.7977666449006423,.13518129740053308,.0313477341283922],[.2880748288194013,.711835234241873,8993693872564e-17],[0,0,.8251046025104602]],fromXYZ:[[1.3457868816471583,-.25557208737979464,-.05110186497554526],[-.5446307051249019,1.5082477428451468,.02052744743642139],[0,0,1.2119675456389452]]}}),P_=1/512,F_=.03125,I_=new Kf({id:`prophoto`,cssId:`prophoto-rgb`,name:`ProPhoto`,base:N_,linearGamut:N_,toBase(e){return e.map(e=>{let t=e<0?-1:1,n=e*t;return n<F_?e/16:t*n**1.8})},fromBase(e){return e.map(e=>{let t=e<0?-1:1,n=e*t;return n>=P_?t*n**(1/1.8):16*e})}}),L_=1.09929682680944,R_=.018053968510807,z_=new Kf({id:`--rec2020-oetf`,name:`REC.2020_Scene_Referred`,base:vg,linearGamut:vg,referred:`scene`,toBase(e){return e.map(function(e){let t=e<0?-1:1,n=e*t;return n<R_*4.5?e/4.5:t*((n+L_-1)/L_)**(1/.45)})},fromBase(e){return e.map(function(e){let t=e<0?-1:1,n=e*t;return n>=R_?t*(L_*n**.45-.09929682680944008):4.5*e})}}),B_=new mg({id:`oklch-p3`,cssId:`--oklch-p3`,name:`OKLCh P3`,base:gp,gamutSpace:Dg}),V_=new mg({id:`oklch-srgb`,cssId:`--oklch-srgb`,name:`OKLCh sRGB`,base:gp,gamutSpace:Eg}),H_=new mg({id:`oklch-rec2020`,cssId:`--oklch-rec2020`,name:`OKLCh Rec.2020`,base:gp,gamutSpace:yg}),U_=new mg({id:`lch-p3`,cssId:`--lch-p3`,name:`LCH P3`,base:tp,gamutSpace:Dg}),W_=new mg({id:`lch-srgb`,cssId:`--lch-srgb`,name:`LCH sRGB`,base:tp,gamutSpace:Eg}),G_=new mg({id:`lch-rec2020`,cssId:`--lch-rec2020`,name:`LCH Rec.2020`,base:tp,gamutSpace:yg}),K_=2*Math.PI,q_={...lp.M,toLMS:[[.4122214694707629,.5363325372617349,.0514459932675022],[.2119034958178251,.6806995506452344,.1073969535369405],[.0883024591900564,.2817188391361215,.6299787016738222]],toSRGBLinear:[[4.076741636075958,-3.307711539258063,.2309699031821043],[-1.2684379732850315,2.609757349287688,-.341319376002657],[-.0041960761386756,-.7034186179359362,1.7076146940746117]]},J_=[[[-1.8817031,-.80936501],[1.19086277,1.76576728,.59662641,.75515197,.56771245]],[[1.8144408,-1.19445267],[.73956515,-.45954404,.08285427,.12541073,-.14503204]],[[.13110758,1.81333971],[1.35733652,-.00915799,-1.1513021,-.50559606,.00692167]]],Y_=Number.MAX_VALUE,X_=.206,Z_=.03,Q_=1.206/1.03;function $_(e,t){let n=e.length;if(n!==t.length)throw Error(`Vectors of size ${n} and ${t.length} are not aligned`);let r=0;return e.forEach((e,n)=>{r+=e*t[n]}),r}function e1(e){return .5*(Q_*e-X_+Math.sqrt((Q_*e-X_)*(Q_*e-X_)+4*Z_*Q_*e))}function t1(e){return(e**2+X_*e)/(Q_*(e+Z_))}function n1(e){let[t,n]=e;return[n/t,n/(1-t)]}function r1(e,t){return[.11516993+1/(7.4477897+4.1590124*t+e*(-2.19557347+1.75198401*t+e*(-2.13704948-10.02301043*t+e*(-4.24894561+5.38770819*t+4.69891013*e)))),.11239642+1/(1.6132032-.68124379*t+e*(.40370612+.90148123*t+e*(-.27087943+.6122399*t+e*(.00299215-.45399568*t-.14661872*e))))]}function i1(e,t){let n=af(e,q_.LabtoLMS);return n[0]**=3,n[1]**=3,n[2]**=3,af(n,t,n)}function a1(e,t,n,r){let i=c1(e,t,n,r),a=i1([1,i*e,i*t],n),o=vf(1/Math.max(...a),1/3);return[o,o*i]}function o1(e,t,n,r,i,a,o,s){let c;if(s===void 0&&(s=a1(e,t,a,o)),(n-i)*s[1]-(s[0]-i)*r<=0)c=s[1]*i/(r*s[0]+s[1]*(i-n));else{c=s[1]*(i-1)/(r*(s[0]-1)+s[1]*(i-n));let o=n-i,l=r,u=$_(q_.LabtoLMS[0].slice(1),[e,t]),d=$_(q_.LabtoLMS[1].slice(1),[e,t]),f=$_(q_.LabtoLMS[2].slice(1),[e,t]),p=o+l*u,m=o+l*d,h=o+l*f,g=i*(1-c)+c*n,_=c*r,ee=g+_*u,te=g+_*d,ne=g+_*f,re=ee**3,ie=te**3,ae=ne**3,oe=3*p*ee**2,se=3*m*te**2,ce=3*h*ne**2,le=6*p**2*ee,ue=6*m**2*te,de=6*h**2*ne,fe=$_(a[0],[re,ie,ae])-1,pe=$_(a[0],[oe,se,ce]),me=$_(a[0],[le,ue,de]),he=pe/(pe*pe-.5*fe*me),ge=-fe*he,_e=$_(a[1],[re,ie,ae])-1,v=$_(a[1],[oe,se,ce]),ve=$_(a[1],[le,ue,de]),ye=v/(v*v-.5*_e*ve),be=-_e*ye,y=$_(a[2],[re,ie,ae])-1,xe=$_(a[2],[oe,se,ce]),b=$_(a[2],[le,ue,de]),Se=xe/(xe*xe-.5*y*b),Ce=-y*Se;ge=he>=0?ge:Y_,be=ye>=0?be:Y_,Ce=Se>=0?Ce:Y_,c+=Math.min(ge,Math.min(be,Ce))}return c}function s1(e,t,n){let[r,i,a]=e,o=a1(i,a,t,n),s=o1(i,a,r,1,r,t,n,o),c=n1(o),l=s/Math.min(r*c[0],(1-r)*c[1]),u=r1(i,a),d=r*u[0],f=(1-r)*u[1],p=.9*l*Math.sqrt(Math.sqrt(1/(1/d**4+1/f**4)));return d=r*.4,f=(1-r)*.8,[Math.sqrt(1/(1/d**2+1/f**2)),p,s]}function c1(e,t,n,r){let i,a,o,s,c,l,u,d;$_(r[0][0],[e,t])>1?([i,a,o,s,c]=r[0][1],[l,u,d]=n[0]):$_(r[1][0],[e,t])>1?([i,a,o,s,c]=r[1][1],[l,u,d]=n[1]):([i,a,o,s,c]=r[2][1],[l,u,d]=n[2]);let f=i+a*e+o*t+s*e**2+c*e*t,p=$_(q_.LabtoLMS[0].slice(1),[e,t]),m=$_(q_.LabtoLMS[1].slice(1),[e,t]),h=$_(q_.LabtoLMS[2].slice(1),[e,t]),g=1+f*p,_=1+f*m,ee=1+f*h,te=g**3,ne=_**3,re=ee**3,ie=3*p*g**2,ae=3*m*_**2,oe=3*h*ee**2,se=6*p**2*g,ce=6*m**2*_,le=6*h**2*ee,ue=l*te+u*ne+d*re,de=l*ie+u*ae+d*oe,fe=l*se+u*ce+d*le;return f-=ue*de/(de**2-.5*ue*fe),f}function l1(e,t,n){let[r,i,a]=e,o=t1(a),s=null,c=null;if(r=$f(r)/360,o!==0&&o!==1&&i!==0){let e=Math.cos(K_*r),a=Math.sin(K_*r),[l,u,d]=s1([o,e,a],t,n),f=.8,p,m,h,g;i<f?(p=1.25*i,m=0,h=f*l,g=1-h/u):(p=5*(i-.8),m=u,h=.2*u**2*1.25**2/l,g=1-h/(d-u));let _=m+p*h/(1-g*p);s=_*e,c=_*a}return[o,s,c]}function u1(e,t,n){let r=e[0],i=0,a=e1(r),o=Math.sqrt(e[1]**2+e[2]**2),s=.5+Math.atan2(-e[2],-e[1])/K_;if(a!==0&&a!==1&&o!==0){let[a,s,c]=s1([r,e[1]/o,e[2]/o],t,n),l=.8,u,d,f,p;o<s?(d=l*a,f=1-d/s,p=o/(d+f*o),i=p*l):(u=s,d=.2*s**2*1.25**2/a,f=1-d/(c-s),p=(o-u)/(d+f*(o-u)),i=l+.2*p)}let c=Math.abs(i)<1e-4;return c||a===0||Math.abs(1-a)<1e-7?(s=null,c||(i=0)):s=$f(s*360),[s,i,a]}var d1=new P({id:`okhsl`,name:`Okhsl`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,1],name:`Saturation`},l:{range:[0,1],name:`Lightness`}},base:lp,gamutSpace:`self`,M:q_,fromBase(e){return u1(e,q_.toSRGBLinear,J_)},toBase(e){return l1(e,q_.toSRGBLinear,J_)},formats:{color:{id:`--okhsl`,coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]}}});d1.rgbGamut=new Kf({id:`okhsl-prism`,cssId:`--okhsl-prism`,name:`Okhsl Prism`,base:d1,fromBase(e){return E_.toBase([e[0],e[1]*100,e[2]*100])},toBase(e){let t=E_.fromBase(e);return t[1]/=100,t[2]/=100,t}});var f1=new P({id:`oklrab`,name:`Oklrab`,coords:{l:{refRange:[0,1],name:`Lightness`},a:{refRange:[-.4,.4]},b:{refRange:[-.4,.4]}},white:`D65`,base:lp,fromBase(e){return[e1(e[0]),e[1],e[2]]},toBase(e){return[t1(e[0]),e[1],e[2]]},formats:{color:{coords:[`<percentage> | <number>`,`<number> | <percentage>[-1,1]`,`<number> | <percentage>[-1,1]`]}}}),p1=new P({id:`oklrch`,name:`Oklrch`,coords:{l:{refRange:[0,1],name:`Lightness`},c:{refRange:[0,.4],name:`Chroma`},h:{refRange:[0,360],type:`angle`,name:`Hue`}},white:`D65`,base:f1,fromBase:tp.fromBase,toBase:tp.toBase,formats:{color:{coords:[`<percentage> | <number>`,`<number> | <percentage>[0,1]`,`<number> | <angle>`]}}}),m1={toSRGBLinear:d1.M.toSRGBLinear};function h1(e,t,n){let[r,i,a]=e;r=$f(r)/360;let o=t1(a),s=null,c=null;if(o!==0&&i!==0){let e=Math.cos(K_*r),l=Math.sin(K_*r),[u,d]=n1(a1(e,l,t,n)),f=.5,p=1-f/u,m=1-i*f/(f+d-d*p*i),h=i*d*f/(f+d-d*p*i);o=a*m;let g=a*h,_=t1(m),ee=h*_/m,te=t1(o);g=g*te/o,o=te;let[ne,re,ie]=i1([_,e*ee,l*ee],t),ae=vf(1/Math.max(Math.max(ne,re),Math.max(ie,0)),1/3);o*=ae,g*=ae,s=g*e,c=g*l}return[o,s,c]}function g1(e,t,n){let r=e[0],i=0,a=e1(r),o=Math.sqrt(e[1]**2+e[2]**2),s=.5+Math.atan2(-e[2],-e[1])/K_;if(r!==0&&r!==1&&o!==0){let s=e[1]/o,c=e[2]/o,[l,u]=n1(a1(s,c,t,n)),d=.5,f=1-d/l,p=u/(o+r*u),m=p*r,h=p*o,g=t1(m),_=h*g/m,[ee,te,ne]=i1([g,s*_,c*_],t),re=vf(1/Math.max(Math.max(ee,te),Math.max(ne,0)),1/3);r/=re,o/=re,o=o*e1(r)/r,r=e1(r),a=r/m,i=(d+u)*h/(u*d+u*f*h)}return s=Math.abs(i)<1e-4||a===0?null:$f(s*360),[s,i,a]}var _1=new P({id:`okhsv`,name:`Okhsv`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,1],name:`Saturation`},v:{range:[0,1],name:`Value`}},base:lp,gamutSpace:`self`,M:m1,fromBase(e){return g1(e,m1.toSRGBLinear,J_)},toBase(e){return h1(e,m1.toSRGBLinear,J_)},formats:{color:{id:`--okhsv`,coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]}}});_1.rgbGamut=new Kf({id:`okhsv-prism`,cssId:`--okhsv-prism`,name:`Okhsv Prism`,base:_1,fromBase(e){return E_.toBase([e[0],e[1]*100,e[2]*100])},toBase(e){let t=E_.fromBase(e);return t[1]/=100,t[2]/=100,t}});var v1=Ff.D65,y1=216/24389,b1=24389/27,[x1,S1]=f_({space:Gf,coords:v1}),C1=new P({id:`luv`,name:`Luv`,coords:{l:{refRange:[0,100],name:`Lightness`},u:{refRange:[-215,215]},v:{refRange:[-215,215]}},white:v1,base:Gf,fromBase(e){let t=[df(e[0]),df(e[1]),df(e[2])],n=t[1],[r,i]=f_({space:Gf,coords:t});if(!Number.isFinite(r)||!Number.isFinite(i))return[0,0,0];let a=n<=y1?b1*n:116*Math.cbrt(n)-16;return[a,13*a*(r-x1),13*a*(i-S1)]},toBase(e){let[t,n,r]=e;if(t===0||uf(t))return[0,0,0];n=df(n),r=df(r);let i=n/(13*t)+x1,a=r/(13*t)+S1,o=t<=8?t/b1:((t+16)/116)**3;return[o*(9*i/(4*a)),o,o*((12-3*i-20*a)/(4*a))]},formats:{color:{id:`--luv`,coords:[`<number> | <percentage>`,`<number> | <percentage>`,`<number> | <percentage>`]}}}),w1=new P({id:`lchuv`,name:`LChuv`,coords:{l:{refRange:[0,100],name:`Lightness`},c:{refRange:[0,220],name:`Chroma`},h:{refRange:[0,360],type:`angle`,name:`Hue`}},base:C1,fromBase:tp.fromBase,toBase:tp.toBase,formats:{color:{id:`--lchuv`,coords:[`<number> | <percentage>`,`<number> | <percentage>`,`<number> | <angle>`]}}}),T1=216/24389,E1=24389/27,D1=xg.fromXYZ,O1=D1[0][0],k1=D1[0][1],A1=D1[0][2],j1=D1[1][0],M1=D1[1][1],N1=D1[1][2],P1=D1[2][0],F1=D1[2][1],I1=D1[2][2];function L1(e,t,n){let r=t/(Math.sin(n)-e*Math.cos(n));return r<0?1/0:r}function R1(e){let t=(e+16)**3/1560896,n=t>T1?t:e/E1,r=n*(284517*O1-94839*A1),i=n*(838422*A1+769860*k1+731718*O1),a=n*(632260*A1-126452*k1),o=n*(284517*j1-94839*N1),s=n*(838422*N1+769860*M1+731718*j1),c=n*(632260*N1-126452*M1),l=n*(284517*P1-94839*I1),u=n*(838422*I1+769860*F1+731718*P1),d=n*(632260*I1-126452*F1);return{r0s:r/a,r0i:i*e/a,r1s:r/(a+126452),r1i:(i-769860)*e/(a+126452),g0s:o/c,g0i:s*e/c,g1s:o/(c+126452),g1i:(s-769860)*e/(c+126452),b0s:l/d,b0i:u*e/d,b1s:l/(d+126452),b1i:(u-769860)*e/(d+126452)}}function z1(e,t){let n=t/360*Math.PI*2,r=L1(e.r0s,e.r0i,n),i=L1(e.r1s,e.r1i,n),a=L1(e.g0s,e.g0i,n),o=L1(e.g1s,e.g1i,n),s=L1(e.b0s,e.b0i,n),c=L1(e.b1s,e.b1i,n);return Math.min(r,i,a,o,s,c)}var B1=new P({id:`hsluv`,name:`HSLuv`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,100],name:`Saturation`},l:{range:[0,100],name:`Lightness`}},base:w1,gamutSpace:Eg,rgbGamut:Eg,fromBase(e){let[t,n,r]=[df(e[0]),df(e[1]),df(e[2])],i;return t>99.9999999?(i=0,t=100):t<1e-8?(i=0,t=0):i=n/z1(R1(t),r)*100,[r,i,t]},toBase(e){let[t,n,r]=[df(e[0]),df(e[1]),df(e[2])],i;return r>99.9999999?(r=100,i=0):r<1e-8?(r=0,i=0):i=z1(R1(r),t)/100*n,[r,i,t]},formats:{color:{id:`--hsluv`,coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]}}}),V1=xg.fromXYZ;V1[0][0],V1[0][1],V1[0][2],V1[1][0],V1[1][1],V1[1][2],V1[2][0],V1[2][1],V1[2][2];function H1(e,t){return Math.abs(t)/Math.sqrt(e**2+1)}function U1(e){let t=H1(e.r0s,e.r0i),n=H1(e.r1s,e.r1i),r=H1(e.g0s,e.g0i),i=H1(e.g1s,e.g1i),a=H1(e.b0s,e.b0i),o=H1(e.b1s,e.b1i);return Math.min(t,n,r,i,a,o)}var W1=new P({id:`hpluv`,name:`HPLuv`,coords:{h:{refRange:[0,360],type:`angle`,name:`Hue`},s:{range:[0,100],name:`Saturation`},l:{range:[0,100],name:`Lightness`}},base:w1,gamutSpace:`self`,fromBase(e){let[t,n,r]=[df(e[0]),df(e[1]),df(e[2])],i;return t>99.9999999?(i=0,t=100):t<1e-8?(i=0,t=0):i=n/U1(R1(t))*100,[r,i,t]},toBase(e){let[t,n,r]=[df(e[0]),df(e[1]),df(e[2])],i;return r>99.9999999?(r=100,i=0):r<1e-8?(r=0,i=0):i=U1(R1(r))/100*n,[r,i,t]},formats:{color:{id:`--hpluv`,coords:[`<number> | <angle>`,`<percentage> | <number>`,`<percentage> | <number>`]}}});W1.rgbGamut=new Kf({id:`hpluv-prism`,cssId:`--hpluv-prism`,name:`HPLuv Prism`,base:W1,fromBase(e){return E_.toBase(e)},toBase(e){return E_.fromBase(e)}});var G1=.021,K1=Math.sqrt(G1/3),q1=K1*K1*K1,J1=.978,Y1=.058,X1=264.5*Math.PI/180,Z1=.7,Q1=.37,$1={M1:[[.8154832155941288,.36033406153856506,-.12434135574228214],[.03301008352745078,.9292865057066169,.03612192716575443],[.04818827356456861,.2642841575338424,.6334971784195534]],M1_INV:[[1.2325947975032656,-.5557590239287523,.2736201534771583],[-.040801327874216024,1.112228863738653,-.07142753586443781],[-.07673825928337766,-.42172784577108585,1.5875238558143416]],M2:[[.21193779684470104,.7992121834263127,-.00410075161564345],[2.4672018828033475,-2.9877348024830788,.520532919679731],[-.11390787868068575,1.3932982808117473,-1.279390402131062]],M2_INV:[[.9930001151336143,.32599327253052285,.1294508563171392],[.9930001151336139,-.08708353111074627,-.03861361743004929],[.9930001151336136,-.12386097008215022,-.8351991365871061]]},e0=[0,.05,.1,.15,.2,.25,.3,.35,.4,.45,.5,.55,.6,.65,.7,.75,.8,.85,.9,.95,1],t0=[0,.009494013522189627,.02564569838030986,.055259661658689105,.10574901531227408,.16055853320726027,.21405964892993756,.26786230508811226,.3220435246104499,.3739052098520243,.43020997780918835,.4835465162128873,.5399824670411353,.5956710081330342,.6542161666450478,.7115380216519989,.7702762412711669,.8293313467712837,.889406386197059,.9462829573474728,1],n0=e0.length;function r0(e){let t=e/(2*q1),n=2*K1*Math.sinh(Math.asinh(t)/3),r=n*n*n+G1*n-e,i=3*n*n+G1,a=6*n,o=2*i*i-r*a;return Math.abs(o)>1e-30&&(n-=2*r*i/o),n}function i0(e){return e*e*e+G1*e}function a0(e){let t=Math.max(0,Math.min(1,(e-Q1)/.63));return Math.sin(Math.PI*t)**2}function o0(e,t,n){let r=Math.sqrt(t*t+n*n);if(r<1e-12)return[t,n];let i=a0(e);if(i<1e-12)return[t,n];let a=Math.atan2(n,t),o=a-X1;o-=Math.round(o/(2*Math.PI))*2*Math.PI;let s=Math.exp(-.5*(o/Z1)**2),c=a+Y1*i*s;return[r*Math.cos(c),r*Math.sin(c)]}function s0(e,t,n){let r=Math.sqrt(t*t+n*n);if(r<1e-12)return[t,n];let i=a0(e);if(i<1e-12)return[t,n];let a=Math.atan2(n,t),o=Z1*Z1,s=Y1*i,c=a;for(let e=0;e<8;e++){let e=c-X1;e-=Math.round(e/(2*Math.PI))*2*Math.PI;let t=Math.exp(-.5*e*e/o),n=c+s*t-a,r=1+s*t*(-e/o),i=s*t*(-1/o+e*e/(o*o)),l=2*r*r-n*i;Math.abs(l)>1e-30&&(c-=2*n*r/l)}return[r*Math.cos(c),r*Math.sin(c)]}function c0(e){if(e<=0||e>=1)return e;let t=0,n=n0-1;for(;n-t>1;){let r=t+n>>1;e0[r]<=e?t=r:n=r}let r=(e-e0[t])/(e0[n]-e0[t]);return t0[t]+r*(t0[n]-t0[t])}function l0(e){if(e<=t0[0]||e>=t0[n0-1])return e;let t=0,n=n0-1;for(;n-t>1;){let r=t+n>>1;t0[r]<=e?t=r:n=r}let r=(e-t0[t])/(t0[n]-t0[t]);return e0[t]+r*(e0[n]-e0[t])}var u0=new P({id:`helmgen`,name:`HelmGen`,cssId:`--helmgen`,coords:{l:{refRange:[0,1],name:`Lightness`},a:{refRange:[-.6,.6]},b:{refRange:[-.6,.6]}},white:`D65`,base:Gf,M:$1,fromBase(e){let t=af(e,$1.M1),n=r0(Math.max(t[0],0)),r=r0(Math.max(t[1],0)),i=r0(Math.max(t[2],0));{let e=(n+r+i)/3,t=(Math.max(n,r,i)-Math.min(n,r,i))/Math.max(Math.abs(e),1e-30),a=Math.exp(-((t/1e-5)**2));n+=a*(e-n),r+=a*(e-r),i+=a*(e-i)}let[a,o,s]=af([n,r,i],$1.M2);{let e=Math.sqrt(o*o+s*s);if(e>1e-12){let t=e**+J1/e;o*=t,s*=t}}return a=c0(a),[o,s]=o0(a,o,s),[a,o,s]},toBase(e){let[t,n,r]=e;[n,r]=s0(t,n,r),t=l0(t);{let e=Math.sqrt(n*n+r*r);if(e>1e-12){let t=e**(1/J1)/e;n*=t,r*=t}}let[i,a,o]=af([t,n,r],$1.M2_INV);{let e=(i+a+o)/3,t=(Math.max(i,a,o)-Math.min(i,a,o))/Math.max(Math.abs(e),1e-30),n=Math.exp(-((t/1e-5)**2));i+=n*(e-i),a+=n*(e-a),o+=n*(e-o)}return af([i0(i),i0(a),i0(o)],$1.M1_INV)}}),d0=new P({id:`helmgenlch`,name:`HelmGenLCh`,cssId:`--helmgenlch`,coords:{l:{refRange:[0,1],name:`Lightness`},c:{refRange:[0,.65],name:`Chroma`},h:{refRange:[0,360],type:`angle`,name:`Hue`}},white:`D65`,base:u0,fromBase:tp.fromBase,toBase:tp.toBase}),f0=new Kf({id:`rec2100-linear`,name:`Linear REC.2100`,white:`D65`,M:_g}),p0=203,m0=2610/2**14,h0=2**14/2610,g0=2523/32,_0=32/2523,v0=.8359375,y0=2413/128,b0=18.6875,x0=new Kf({id:`rec2100pq`,cssId:`rec2100-pq`,name:`REC.2100-PQ`,base:f0,linearGamut:f0,toBase(e){return e.map(function(e){return(Math.max(e**_0-v0,0)/(y0-b0*e**_0))**h0*1e4/p0})},fromBase(e){return e.map(function(e){let t=Math.max(e*p0/1e4,0);return((v0+y0*t**m0)/(1+b0*t**m0))**g0})}}),S0=.17883277,C0=.28466892,w0=.55991073,T0=3.7743,E0=new Kf({id:`rec2100hlg`,cssId:`rec2100-hlg`,name:`REC.2100-HLG`,referred:`scene`,base:f0,linearGamut:f0,toBase(e){return e.map(function(e){return e<=.5?e**2/3*T0:(Math.exp((e-w0)/S0)+C0)/12*T0})},fromBase(e){return e.map(function(e){return e/=T0,e<=1/12?vf(3*e,.5):S0*Math.log(12*e-C0)+w0})}}),D0={};Af.add(`chromatic-adaptation-start`,e=>{e.options.method&&(e.M=k0(e.W1,e.W2,e.options.method))}),Af.add(`chromatic-adaptation-end`,e=>{e.M||=k0(e.W1,e.W2,e.options.method)});function O0({id:e,toCone_M:t,fromCone_M:n}){D0[e]=arguments[0]}function k0(e,t,n=`Bradford`){let r=D0[n],[i,a,o]=nf(r.toCone_M,e),[s,c,l]=nf(r.toCone_M,t),u=nf([[s/i,0,0],[0,c/a,0],[0,0,l/o]],r.toCone_M);return nf(r.fromCone_M,u)}O0({id:`von Kries`,toCone_M:[[.40024,.7076,-.08081],[-.2263,1.16532,.0457],[0,0,.91822]],fromCone_M:[[1.8599363874558397,-1.1293816185800916,.21989740959619328],[.3611914362417676,.6388124632850422,-6370596838649899e-21],[0,0,1.0890636230968613]]}),O0({id:`Bradford`,toCone_M:[[.8951,.2664,-.1614],[-.7502,1.7135,.0367],[.0389,-.0685,1.0296]],fromCone_M:[[.9869929054667121,-.14705425642099013,.15996265166373122],[.4323052697233945,.5183602715367774,.049291228212855594],[-.00852866457517732,.04004282165408486,.96848669578755]]}),O0({id:`CAT02`,toCone_M:[[.7328,.4296,-.1624],[-.7036,1.6975,.0061],[.003,.0136,.9834]],fromCone_M:[[1.0961238208355142,-.27886900021828726,.18274517938277307],[.4543690419753592,.4735331543074117,.07209780371722911],[-.009627608738429355,-.00569803121611342,1.0153256399545427]]}),O0({id:`CAT16`,toCone_M:[[.401288,.650173,-.051461],[-.250268,1.204414,.045854],[-.002079,.048952,.953127]],fromCone_M:[[1.862067855087233,-1.0112546305316845,.14918677544445172],[.3875265432361372,.6214474419314753,-.008973985167612521],[-.01584149884933386,-.03412293802851557,1.0499644368778496]]}),Object.assign(Ff,{A:[1.0985,1,.35585],C:[.98074,1,1.18232],D55:[.95682,1,.92149],D75:[.94972,1,1.22638],E:[1,1,1],F2:[.99186,1,.67393],F7:[.95041,1,1.08747],F11:[1.00962,1,.6435]}),Ff.ACES=[.32168/.33767,1,.34065/.33767];var A0=new Kf({id:`acescg`,cssId:`--acescg`,name:`ACEScg`,coords:{r:{range:[0,65504],name:`Red`},g:{range:[0,65504],name:`Green`},b:{range:[0,65504],name:`Blue`}},referred:`scene`,white:Ff.ACES,M:{toXYZ:[[.6624541811085053,.13400420645643313,.1561876870049078],[.27222871678091454,.6740817658111484,.05368951740793705],[-.005574649490394108,.004060733528982826,1.0103391003129971]],fromXYZ:[[1.6410233796943257,-.32480329418479,-.23642469523761225],[-.6636628587229829,1.6153315916573379,.016756347685530137],[.011721894328375376,-.008284441996237409,.9883948585390215]]}}),j0=2**-16,M0=-.35828683,N0=(Math.log2(65504)+9.72)/17.52,P0=new Kf({id:`acescc`,cssId:`--acescc`,name:`ACEScc`,coords:{r:{range:[M0,N0],name:`Red`},g:{range:[M0,N0],name:`Green`},b:{range:[M0,N0],name:`Blue`}},referred:`scene`,base:A0,linearGamut:A0,toBase(e){return e.map(function(e){return e<=-.3013698630136986?(2**(e*17.52-9.72)-j0)*2:e<N0?2**(e*17.52-9.72):65504})},fromBase(e){return e.map(function(e){return e<=0?(Math.log2(j0)+9.72)/17.52:e<j0?(Math.log2(j0+e*.5)+9.72)/17.52:(Math.log2(e)+9.72)/17.52})}}),F0=e({A98RGB:()=>M_,A98RGB_Linear:()=>j_,ACEScc:()=>P0,ACEScg:()=>A0,CAM16_JMh:()=>_m,HCT:()=>Em,HPLuv:()=>W1,HSL:()=>E_,HSL_P3:()=>D_,HSL_REC2020:()=>O_,HSLuv:()=>B1,HSV:()=>k_,HWB:()=>A_,HelmGen:()=>u0,HelmGenLCh:()=>d0,Helmlab:()=>Qh,ICTCP:()=>Yp,JzCzHz:()=>zp,Jzazbz:()=>Rp,LCH:()=>tp,LCH_P3:()=>U_,LCH_REC_2020:()=>G_,LCH_sRGB:()=>W_,LCHuv:()=>w1,Lab:()=>Qf,Lab_D65:()=>o_,Luv:()=>C1,OKLCH:()=>gp,OKLCH_P3:()=>B_,OKLCH_REC_2020:()=>H_,OKLCH_sRGB:()=>V_,OKLab:()=>lp,OKLrCH:()=>p1,OKLrab:()=>f1,Okhsl:()=>d1,Okhsv:()=>_1,P3:()=>Dg,P3_Linear:()=>bg,ProPhoto:()=>I_,ProPhoto_Linear:()=>N_,REC_2020:()=>yg,REC_2020_Linear:()=>vg,REC_2020_Scene_Referred:()=>z_,REC_2100_HLG:()=>E0,REC_2100_Linear:()=>f0,REC_2100_PQ:()=>x0,XYZ_ABS_D65:()=>Tp,XYZ_D50:()=>qf,XYZ_D65:()=>Gf,sRGB:()=>Eg,sRGB_Linear:()=>Sg}),I0=class e{constructor(...e){let t;if(e.length===1){let n={};typeof e[0]==`object`&&Object.getPrototypeOf(e[0]).constructor===Object&&(e[0]={...e[0]}),t=N(e[0],{parseMeta:n}),n.format&&(this.parseMeta=n)}let n,r,i;t?(n=t.space||t.spaceId,r=t.coords,i=t.alpha):[n,r,i]=e,Object.defineProperty(this,"space",{value:P.get(n),writable:!1,enumerable:!0,configurable:!0}),this.coords=r?r.slice():[0,0,0],this.alpha=uf(i)?i:i===void 0?1:gf(0,i,1);for(let e in this.space.coords)Object.defineProperty(this,e,{get:()=>this.get(e),set:t=>this.set(e,t)})}get spaceId(){return this.space.id}clone(){return new e(this.space,this.coords,this.alpha)}toJSON(){return{spaceId:this.spaceId,coords:this.coords,alpha:this.alpha}}display(...t){let n=kg(this,...t);return n.color=new e(n.color),n}static get(t,...n){return xf(t,this)?t:new e(t,...n)}static try(t,n){if(xf(t,this))return t;let r=hg(t,n);return r?new e(r):null}static defineFunction(t,n,r=n){let{instance:i=!0,returns:a}=r,o=function(...t){let r=n(...t);if(a===`color`)r=e.get(r);else if(a===`function<color>`){let t=r;r=function(...n){let r=t(...n);return e.get(r)},Object.assign(r,t)}else a===`array<color>`&&(r=r.map(t=>e.get(t)));return r};t in e||(e[t]=o),i&&(e.prototype[t]=function(...e){return o(this,...e)})}static defineFunctions(t){for(let n in t)e.defineFunction(n,t[n],t[n])}static extend(t){if(t.register)t.register(e);else for(let n in t)e.defineFunction(n,t[n])}};I0.defineFunctions({get:hp,getAll:mp,set:vp,setAll:_p,to:pp,equals:Mg,inGamut:fp,toGamut:lg,distance:bp,deltas:Ag,toString:gg}),Object.assign(I0,{util:of,hooks:Af,WHITES:Ff,Space:P,spaces:P.registry,parse:Rf,defaults:jf});for(let e of Object.keys(F0))P.register(F0[e]);for(let e in P.registry)L0(e,P.registry[e]);Af.add(`colorspace-init-end`,e=>{L0(e.id,e),e.aliases?.forEach(t=>{L0(t,e)})});function L0(e,t){let n=e.replace(/-/g,`_`);Object.defineProperty(I0.prototype,n,{get(){let n=this.getAll(e);if(typeof Proxy>`u`)return n;let r=new Proxy(n,{has:(e,n)=>{try{return P.resolveCoord([t,n]),!0}catch{}return Reflect.has(e,n)},get:(e,n,i)=>{if(n&&typeof n!=`symbol`&&!(n in e)&&n in r){let{index:r}=P.resolveCoord([t,n]);if(r>=0)return e[r]}return Reflect.get(e,n,i)},set:(n,r,i,a)=>{if(r&&typeof r!=`symbol`&&!(r in n)||Number(r)>=0){let{index:a}=P.resolveCoord([t,r]);if(a>=0)return n[a]=i,this.setAll(e,n),!0}return Reflect.set(n,r,i,a)}});return r},set(t){this.setAll(e,t)},configurable:!0,enumerable:!0})}I0.extend(og),I0.extend({deltaE:h_}),Object.assign(I0,{deltaEMethods:og}),I0.extend(g_),I0.extend({contrast:u_}),I0.extend(d_),I0.extend(Ng),I0.extend(y_),I0.extend(l_);var R0=I0,z0=Symbol(`no update`);function B0(e){return e!==z0}function V0(e){return X0(e)&&!H0(e)&&!ev(e)&&Symbol.asyncIterator in e}function H0(e){return Array.isArray(e)}function U0(e){return typeof e==`bigint`}function W0(e){return typeof e==`boolean`}function G0(e){return e instanceof globalThis.Date}function K0(e){return typeof e==`function`}function q0(e){return X0(e)&&!H0(e)&&!ev(e)&&Symbol.iterator in e}function J0(e){return e===null}function Y0(e){return typeof e==`number`}function X0(e){return typeof e==`object`&&!!e}function Z0(e){return e instanceof globalThis.RegExp}function Q0(e){return typeof e==`string`}function $0(e){return typeof e==`symbol`}function ev(e){return e instanceof globalThis.Uint8Array}function tv(e){return e===void 0}function nv(e){return e.map(e=>sv(e))}function rv(e){return new Date(e.getTime())}function iv(e){return new Uint8Array(e)}function av(e){return new RegExp(e.source,e.flags)}function ov(e){let t={};for(let n of Object.getOwnPropertyNames(e))t[n]=sv(e[n]);for(let n of Object.getOwnPropertySymbols(e))t[n]=sv(e[n]);return t}function sv(e){return H0(e)?nv(e):G0(e)?rv(e):ev(e)?iv(e):Z0(e)?av(e):X0(e)?ov(e):e}function cv(e){return sv(e)}function lv(e,t){return cv(t===void 0?e:{...t,...e})}function uv(e){return gv(e)&&globalThis.Symbol.asyncIterator in e}function dv(e){return gv(e)&&globalThis.Symbol.iterator in e}function fv(e){return e instanceof globalThis.Promise}function pv(e){return e instanceof Date&&globalThis.Number.isFinite(e.getTime())}function mv(e){return e instanceof globalThis.Uint8Array}function hv(e,t){return t in e}function gv(e){return typeof e==`object`&&!!e}function _v(e){return globalThis.Array.isArray(e)&&!globalThis.ArrayBuffer.isView(e)}function vv(e){return e===void 0}function yv(e){return e===null}function bv(e){return typeof e==`boolean`}function xv(e){return typeof e==`number`}function Sv(e){return globalThis.Number.isInteger(e)}function Cv(e){return typeof e==`bigint`}function wv(e){return typeof e==`string`}function Tv(e){return typeof e==`function`}function Ev(e){return typeof e==`symbol`}function Dv(e){return Cv(e)||bv(e)||yv(e)||xv(e)||wv(e)||Ev(e)||vv(e)}var Ov;(function(e){e.InstanceMode=`default`,e.ExactOptionalPropertyTypes=!1,e.AllowArrayObject=!1,e.AllowNaN=!1,e.AllowNullVoid=!1,e.IsExactOptionalProperty=function(t,n){return e.ExactOptionalPropertyTypes?n in t:t[n]!==void 0};function t(t){let n=gv(t);return e.AllowArrayObject?n:n&&!_v(t)}e.IsObjectLike=t,e.IsRecordLike=function(e){return t(e)&&!(e instanceof Date)&&!(e instanceof Uint8Array)},e.IsNumberLike=function(t){return e.AllowNaN?xv(t):Number.isFinite(t)},e.IsVoidLike=function(t){let n=vv(t);return e.AllowNullVoid?n||t===null:n}})(Ov||={});function kv(e){return globalThis.Object.freeze(e).map(e=>Pv(e))}function Av(e){return e}function jv(e){return e}function Mv(e){return e}function Nv(e){let t={};for(let n of Object.getOwnPropertyNames(e))t[n]=Pv(e[n]);for(let n of Object.getOwnPropertySymbols(e))t[n]=Pv(e[n]);return globalThis.Object.freeze(t)}function Pv(e){return H0(e)?kv(e):G0(e)?Av(e):ev(e)?jv(e):Z0(e)?Mv(e):X0(e)?Nv(e):e}function F(e,t){let n=t===void 0?e:{...t,...e};switch(Ov.InstanceMode){case`freeze`:return Pv(n);case`clone`:return cv(n);default:return n}}var Fv=class extends Error{constructor(e){super(e)}},Iv=Symbol.for(`TypeBox.Transform`),Lv=Symbol.for(`TypeBox.Readonly`),Rv=Symbol.for(`TypeBox.Optional`),zv=Symbol.for(`TypeBox.Hint`),I=Symbol.for(`TypeBox.Kind`);function Bv(e){return X0(e)&&e[Lv]===`Readonly`}function Vv(e){return X0(e)&&e[Rv]===`Optional`}function Hv(e){return ty(e,`Any`)}function Uv(e){return ty(e,`Argument`)}function Wv(e){return ty(e,`Array`)}function Gv(e){return ty(e,`AsyncIterator`)}function Kv(e){return ty(e,`BigInt`)}function qv(e){return ty(e,`Boolean`)}function Jv(e){return ty(e,`Computed`)}function Yv(e){return ty(e,`Constructor`)}function Xv(e){return ty(e,`Date`)}function Zv(e){return ty(e,`Function`)}function Qv(e){return ty(e,`Integer`)}function $v(e){return ty(e,`Intersect`)}function ey(e){return ty(e,`Iterator`)}function ty(e,t){return X0(e)&&I in e&&e[I]===t}function ny(e){return W0(e)||Y0(e)||Q0(e)}function ry(e){return ty(e,`Literal`)}function iy(e){return ty(e,`MappedKey`)}function ay(e){return ty(e,`MappedResult`)}function oy(e){return ty(e,`Never`)}function sy(e){return ty(e,`Not`)}function cy(e){return ty(e,`Null`)}function ly(e){return ty(e,`Number`)}function uy(e){return ty(e,`Object`)}function dy(e){return ty(e,`Promise`)}function fy(e){return ty(e,`Record`)}function py(e){return ty(e,`Ref`)}function my(e){return ty(e,`RegExp`)}function hy(e){return ty(e,`String`)}function gy(e){return ty(e,`Symbol`)}function _y(e){return ty(e,`TemplateLiteral`)}function vy(e){return ty(e,`This`)}function yy(e){return X0(e)&&Iv in e}function by(e){return ty(e,`Tuple`)}function xy(e){return ty(e,`Undefined`)}function Sy(e){return ty(e,`Union`)}function Cy(e){return ty(e,`Uint8Array`)}function wy(e){return ty(e,`Unknown`)}function Ty(e){return ty(e,`Unsafe`)}function Ey(e){return ty(e,`Void`)}function Dy(e){return X0(e)&&I in e&&Q0(e[I])}function Oy(e){return Hv(e)||Uv(e)||Wv(e)||qv(e)||Kv(e)||Gv(e)||Jv(e)||Yv(e)||Xv(e)||Zv(e)||Qv(e)||$v(e)||ey(e)||ry(e)||iy(e)||ay(e)||oy(e)||sy(e)||cy(e)||ly(e)||uy(e)||dy(e)||fy(e)||py(e)||my(e)||hy(e)||gy(e)||_y(e)||vy(e)||by(e)||xy(e)||Sy(e)||Cy(e)||wy(e)||Ty(e)||Ey(e)||Dy(e)}var ky=`Argument.Any.Array.AsyncIterator.BigInt.Boolean.Computed.Constructor.Date.Enum.Function.Integer.Intersect.Iterator.Literal.MappedKey.MappedResult.Not.Null.Number.Object.Promise.Record.Ref.RegExp.String.Symbol.TemplateLiteral.This.Tuple.Undefined.Union.Uint8Array.Unknown.Void`.split(`.`);function Ay(e){try{return new RegExp(e),!0}catch{return!1}}function jy(e){if(!Q0(e))return!1;for(let t=0;t<e.length;t++){let n=e.charCodeAt(t);if(n>=7&&n<=13||n===27||n===127)return!1}return!0}function My(e){return Fy(e)||j2(e)}function Ny(e){return tv(e)||U0(e)}function Py(e){return tv(e)||Y0(e)}function Fy(e){return tv(e)||W0(e)}function Iy(e){return tv(e)||Q0(e)}function Ly(e){return tv(e)||Q0(e)&&jy(e)&&Ay(e)}function Ry(e){return tv(e)||Q0(e)&&jy(e)}function zy(e){return tv(e)||j2(e)}function By(e){return X0(e)&&e[Rv]===`Optional`}function Vy(e){return t2(e,`Any`)&&Iy(e.$id)}function Hy(e){return t2(e,`Argument`)&&Y0(e.index)}function Uy(e){return t2(e,`Array`)&&e.type===`array`&&Iy(e.$id)&&j2(e.items)&&Py(e.minItems)&&Py(e.maxItems)&&Fy(e.uniqueItems)&&zy(e.contains)&&Py(e.minContains)&&Py(e.maxContains)}function Wy(e){return t2(e,`AsyncIterator`)&&e.type===`AsyncIterator`&&Iy(e.$id)&&j2(e.items)}function Gy(e){return t2(e,`BigInt`)&&e.type===`bigint`&&Iy(e.$id)&&Ny(e.exclusiveMaximum)&&Ny(e.exclusiveMinimum)&&Ny(e.maximum)&&Ny(e.minimum)&&Ny(e.multipleOf)}function Ky(e){return t2(e,`Boolean`)&&e.type===`boolean`&&Iy(e.$id)}function qy(e){return t2(e,`Computed`)&&Q0(e.target)&&H0(e.parameters)&&e.parameters.every(e=>j2(e))}function Jy(e){return t2(e,`Constructor`)&&e.type===`Constructor`&&Iy(e.$id)&&H0(e.parameters)&&e.parameters.every(e=>j2(e))&&j2(e.returns)}function Yy(e){return t2(e,`Date`)&&e.type===`Date`&&Iy(e.$id)&&Py(e.exclusiveMaximumTimestamp)&&Py(e.exclusiveMinimumTimestamp)&&Py(e.maximumTimestamp)&&Py(e.minimumTimestamp)&&Py(e.multipleOfTimestamp)}function Xy(e){return t2(e,`Function`)&&e.type===`Function`&&Iy(e.$id)&&H0(e.parameters)&&e.parameters.every(e=>j2(e))&&j2(e.returns)}function Zy(e){return t2(e,`Integer`)&&e.type===`integer`&&Iy(e.$id)&&Py(e.exclusiveMaximum)&&Py(e.exclusiveMinimum)&&Py(e.maximum)&&Py(e.minimum)&&Py(e.multipleOf)}function Qy(e){return X0(e)&&Object.entries(e).every(([e,t])=>jy(e)&&j2(t))}function $y(e){return t2(e,`Intersect`)&&!(Q0(e.type)&&e.type!==`object`)&&H0(e.allOf)&&e.allOf.every(e=>j2(e)&&!S2(e))&&Iy(e.type)&&(Fy(e.unevaluatedProperties)||zy(e.unevaluatedProperties))&&Iy(e.$id)}function e2(e){return t2(e,`Iterator`)&&e.type===`Iterator`&&Iy(e.$id)&&j2(e.items)}function t2(e,t){return X0(e)&&I in e&&e[I]===t}function n2(e){return a2(e)&&Q0(e.const)}function r2(e){return a2(e)&&Y0(e.const)}function i2(e){return a2(e)&&W0(e.const)}function a2(e){return t2(e,`Literal`)&&Iy(e.$id)&&o2(e.const)}function o2(e){return W0(e)||Y0(e)||Q0(e)}function s2(e){return t2(e,`MappedKey`)&&H0(e.keys)&&e.keys.every(e=>Y0(e)||Q0(e))}function c2(e){return t2(e,`MappedResult`)&&Qy(e.properties)}function l2(e){return t2(e,`Never`)&&X0(e.not)&&Object.getOwnPropertyNames(e.not).length===0}function u2(e){return t2(e,`Not`)&&j2(e.not)}function d2(e){return t2(e,`Null`)&&e.type===`null`&&Iy(e.$id)}function f2(e){return t2(e,`Number`)&&e.type===`number`&&Iy(e.$id)&&Py(e.exclusiveMaximum)&&Py(e.exclusiveMinimum)&&Py(e.maximum)&&Py(e.minimum)&&Py(e.multipleOf)}function p2(e){return t2(e,`Object`)&&e.type===`object`&&Iy(e.$id)&&Qy(e.properties)&&My(e.additionalProperties)&&Py(e.minProperties)&&Py(e.maxProperties)}function m2(e){return t2(e,`Promise`)&&e.type===`Promise`&&Iy(e.$id)&&j2(e.item)}function h2(e){return t2(e,`Record`)&&e.type===`object`&&Iy(e.$id)&&My(e.additionalProperties)&&X0(e.patternProperties)&&(e=>{let t=Object.getOwnPropertyNames(e.patternProperties);return t.length===1&&Ay(t[0])&&X0(e.patternProperties)&&j2(e.patternProperties[t[0]])})(e)}function g2(e){return t2(e,`Ref`)&&Iy(e.$id)&&Q0(e.$ref)}function _2(e){return t2(e,`RegExp`)&&Iy(e.$id)&&Q0(e.source)&&Q0(e.flags)&&Py(e.maxLength)&&Py(e.minLength)}function v2(e){return t2(e,`String`)&&e.type===`string`&&Iy(e.$id)&&Py(e.minLength)&&Py(e.maxLength)&&Ly(e.pattern)&&Ry(e.format)}function y2(e){return t2(e,`Symbol`)&&e.type===`symbol`&&Iy(e.$id)}function b2(e){return t2(e,`TemplateLiteral`)&&e.type===`string`&&Q0(e.pattern)&&e.pattern[0]===`^`&&e.pattern[e.pattern.length-1]===`$`}function x2(e){return t2(e,`This`)&&Iy(e.$id)&&Q0(e.$ref)}function S2(e){return X0(e)&&Iv in e}function C2(e){return t2(e,`Tuple`)&&e.type===`array`&&Iy(e.$id)&&Y0(e.minItems)&&Y0(e.maxItems)&&e.minItems===e.maxItems&&(tv(e.items)&&tv(e.additionalItems)&&e.minItems===0||H0(e.items)&&e.items.every(e=>j2(e)))}function w2(e){return t2(e,`Undefined`)&&e.type===`undefined`&&Iy(e.$id)}function T2(e){return t2(e,`Union`)&&Iy(e.$id)&&X0(e)&&H0(e.anyOf)&&e.anyOf.every(e=>j2(e))}function E2(e){return t2(e,`Uint8Array`)&&e.type===`Uint8Array`&&Iy(e.$id)&&Py(e.minByteLength)&&Py(e.maxByteLength)}function D2(e){return t2(e,`Unknown`)&&Iy(e.$id)}function O2(e){return t2(e,`Unsafe`)}function k2(e){return t2(e,`Void`)&&e.type===`void`&&Iy(e.$id)}function A2(e){return X0(e)&&I in e&&Q0(e[I])&&!ky.includes(e[I])}function j2(e){return X0(e)&&(Vy(e)||Hy(e)||Uy(e)||Ky(e)||Gy(e)||Wy(e)||qy(e)||Jy(e)||Yy(e)||Xy(e)||Zy(e)||$y(e)||e2(e)||a2(e)||s2(e)||c2(e)||l2(e)||u2(e)||d2(e)||f2(e)||p2(e)||m2(e)||h2(e)||g2(e)||_2(e)||v2(e)||y2(e)||b2(e)||x2(e)||C2(e)||w2(e)||T2(e)||E2(e)||D2(e)||O2(e)||k2(e)||A2(e))}var M2=`(true|false)`,N2=`(0|[1-9][0-9]*)`,P2=`(.*)`,F2=`(?!.*)`,I2=`^${N2}$`,L2=`^${P2}$`,R2=`^${F2}$`,z2=new Map;function B2(e){return z2.has(e)}function V2(e){return z2.get(e)}var H2=new Map;function U2(e){return H2.has(e)}function W2(e,t){H2.set(e,t)}function G2(e){return H2.get(e)}function K2(e,t){return e.includes(t)}function q2(e){return[...new Set(e)]}function J2(e,t){return e.filter(e=>t.includes(e))}function Y2(e,t){return e.reduce((e,t)=>J2(e,t),t)}function X2(e){return e.length===1?e[0]:e.length>1?Y2(e.slice(1),e[0]):[]}function Z2(e){let t=[];for(let n of e)t.push(...n);return t}function Q2(e){return F({[I]:`Any`},e)}function $2(e,t){return F({[I]:`Array`,type:`array`,items:e},t)}function e4(e){return F({[I]:`Argument`,index:e})}function t4(e,t){return F({[I]:`AsyncIterator`,type:`AsyncIterator`,items:e},t)}function n4(e,t,n){return F({[I]:`Computed`,target:e,parameters:t},n)}function r4(e,t){let{[t]:n,...r}=e;return r}function i4(e,t){return t.reduce((e,t)=>r4(e,t),e)}function a4(e){return F({[I]:`Never`,not:{}},e)}function o4(e){return F({[I]:`MappedResult`,properties:e})}function s4(e,t,n){return F({[I]:`Constructor`,type:`Constructor`,parameters:e,returns:t},n)}function c4(e,t,n){return F({[I]:`Function`,type:`Function`,parameters:e,returns:t},n)}function l4(e,t){return F({[I]:`Union`,anyOf:e},t)}function u4(e){return e.some(e=>Vv(e))}function d4(e){return e.map(e=>Vv(e)?f4(e):e)}function f4(e){return i4(e,[Rv])}function p4(e,t){return u4(e)?$3(l4(d4(e),t)):l4(d4(e),t)}function m4(e,t){return e.length===1?F(e[0],t):e.length===0?a4(t):p4(e,t)}function h4(e,t){return e.length===0?a4(t):e.length===1?F(e[0],t):l4(e,t)}var g4=class extends Fv{};function _4(e){return e.replace(/\\\$/g,`$`).replace(/\\\*/g,`*`).replace(/\\\^/g,`^`).replace(/\\\|/g,`|`).replace(/\\\(/g,`(`).replace(/\\\)/g,`)`)}function v4(e,t,n){return e[t]===n&&e.charCodeAt(t-1)!==92}function y4(e,t){return v4(e,t,`(`)}function b4(e,t){return v4(e,t,`)`)}function x4(e,t){return v4(e,t,`|`)}function S4(e){if(!(y4(e,0)&&b4(e,e.length-1)))return!1;let t=0;for(let n=0;n<e.length;n++)if(y4(e,n)&&(t+=1),b4(e,n)&&--t,t===0&&n!==e.length-1)return!1;return!0}function C4(e){return e.slice(1,e.length-1)}function w4(e){let t=0;for(let n=0;n<e.length;n++)if(y4(e,n)&&(t+=1),b4(e,n)&&--t,x4(e,n)&&t===0)return!0;return!1}function T4(e){for(let t=0;t<e.length;t++)if(y4(e,t))return!0;return!1}function E4(e){let[t,n]=[0,0],r=[];for(let i=0;i<e.length;i++)if(y4(e,i)&&(t+=1),b4(e,i)&&--t,x4(e,i)&&t===0){let t=e.slice(n,i);t.length>0&&r.push(O4(t)),n=i+1}let i=e.slice(n);return i.length>0&&r.push(O4(i)),r.length===0?{type:`const`,const:``}:r.length===1?r[0]:{type:`or`,expr:r}}function D4(e){function t(e,t){if(!y4(e,t))throw new g4(`TemplateLiteralParser: Index must point to open parens`);let n=0;for(let r=t;r<e.length;r++)if(y4(e,r)&&(n+=1),b4(e,r)&&--n,n===0)return[t,r];throw new g4(`TemplateLiteralParser: Unclosed group parens in expression`)}function n(e,t){for(let n=t;n<e.length;n++)if(y4(e,n))return[t,n];return[t,e.length]}let r=[];for(let i=0;i<e.length;i++)if(y4(e,i)){let[n,a]=t(e,i),o=e.slice(n,a+1);r.push(O4(o)),i=a}else{let[t,a]=n(e,i),o=e.slice(t,a);o.length>0&&r.push(O4(o)),i=a-1}return r.length===0?{type:`const`,const:``}:r.length===1?r[0]:{type:`and`,expr:r}}function O4(e){return S4(e)?O4(C4(e)):w4(e)?E4(e):T4(e)?D4(e):{type:`const`,const:_4(e)}}function k4(e){return O4(e.slice(1,e.length-1))}var A4=class extends Fv{};function j4(e){return e.type===`or`&&e.expr.length===2&&e.expr[0].type===`const`&&e.expr[0].const===`0`&&e.expr[1].type===`const`&&e.expr[1].const===`[1-9][0-9]*`}function M4(e){return e.type===`or`&&e.expr.length===2&&e.expr[0].type===`const`&&e.expr[0].const===`true`&&e.expr[1].type===`const`&&e.expr[1].const===`false`}function N4(e){return e.type===`const`&&e.const===`.*`}function P4(e){return j4(e)||N4(e)?!1:M4(e)?!0:e.type===`and`||e.type===`or`?e.expr.every(e=>P4(e)):e.type===`const`||(()=>{throw new A4(`Unknown expression type`)})()}function F4(e){return P4(k4(e.pattern))}var I4=class extends Fv{};function*L4(e){if(e.length===1)return yield*e[0];for(let t of e[0])for(let n of L4(e.slice(1)))yield`${t}${n}`}function*R4(e){return yield*L4(e.expr.map(e=>[...V4(e)]))}function*z4(e){for(let t of e.expr)yield*V4(t)}function*B4(e){return yield e.const}function*V4(e){return e.type===`and`?yield*R4(e):e.type===`or`?yield*z4(e):e.type===`const`?yield*B4(e):(()=>{throw new I4(`Unknown expression`)})()}function H4(e){let t=k4(e.pattern);return P4(t)?[...V4(t)]:[]}function U4(e,t){return F({[I]:`Literal`,const:e,type:typeof e},t)}function W4(e){return F({[I]:`Boolean`,type:`boolean`},e)}function G4(e){return F({[I]:`BigInt`,type:`bigint`},e)}function K4(e){return F({[I]:`Number`,type:`number`},e)}function q4(e){return F({[I]:`String`,type:`string`},e)}function*J4(e){let t=e.trim().replace(/"|'/g,``);return t===`boolean`?yield W4():t===`number`?yield K4():t===`bigint`?yield G4():t===`string`?yield q4():yield(()=>{let e=t.split(`|`).map(e=>U4(e.trim()));return e.length===0?a4():e.length===1?e[0]:m4(e)})()}function*Y4(e){if(e[1]!==`{`)return yield*[U4(`$`),...X4(e.slice(1))];for(let t=2;t<e.length;t++)if(e[t]===`}`){let n=J4(e.slice(2,t)),r=X4(e.slice(t+1));return yield*[...n,...r]}yield U4(e)}function*X4(e){for(let t=0;t<e.length;t++)if(e[t]===`$`)return yield*[U4(e.slice(0,t)),...Y4(e.slice(t))];yield U4(e)}function Z4(e){return[...X4(e)]}var Q4=class extends Fv{};function $4(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function e3(e,t){return _y(e)?e.pattern.slice(1,e.pattern.length-1):Sy(e)?`(${e.anyOf.map(e=>e3(e,t)).join(`|`)})`:ly(e)||Qv(e)||Kv(e)?`${t}${N2}`:hy(e)?`${t}${P2}`:ry(e)?`${t}${$4(e.const.toString())}`:qv(e)?`${t}${M2}`:(()=>{throw new Q4(`Unexpected Kind '${e[I]}'`)})()}function t3(e){return`^${e.map(e=>e3(e,``)).join(``)}$`}function n3(e){return m4(H4(e).map(e=>U4(e)))}function r3(e,t){let n=Q0(e)?t3(Z4(e)):t3(e);return F({[I]:`TemplateLiteral`,type:`string`,pattern:n},t)}function i3(e){return H4(e).map(e=>e.toString())}function a3(e){let t=[];for(let n of e)t.push(...s3(n));return t}function o3(e){return[e.toString()]}function s3(e){return[...new Set(_y(e)?i3(e):Sy(e)?a3(e.anyOf):ry(e)?o3(e.const):ly(e)||Qv(e)?[`[number]`]:[])]}function c3(e,t,n){let r={};for(let i of Object.getOwnPropertyNames(t))r[i]=S3(e,s3(t[i]),n);return r}function l3(e,t,n){return c3(e,t.properties,n)}function u3(e,t,n){return o4(l3(e,t,n))}function d3(e,t){return e.map(e=>y3(e,t))}function f3(e){return e.filter(e=>!oy(e))}function p3(e,t){return c6(f3(d3(e,t)))}function m3(e){return e.some(e=>oy(e))?[]:e}function h3(e,t){return m4(m3(d3(e,t)))}function g3(e,t){return t in e?e[t]:t===`[number]`?m4(e):a4()}function _3(e,t){return t===`[number]`?e:a4()}function v3(e,t){return t in e?e[t]:a4()}function y3(e,t){return $v(e)?p3(e.allOf,t):Sy(e)?h3(e.anyOf,t):by(e)?g3(e.items??[],t):Wv(e)?_3(e.items,t):uy(e)?v3(e.properties,t):a4()}function b3(e,t){return t.map(t=>y3(e,t))}function x3(e,t){return m4(b3(e,t))}function S3(e,t,n){if(py(e)||py(t)){if(!Oy(e)||!Oy(t))throw new Fv(`Index types using Ref parameters require both Type and Key to be of TSchema`);return n4(`Index`,[e,t])}return ay(t)?u3(e,t,n):iy(t)?E3(e,t,n):F(Oy(t)?x3(e,s3(t)):x3(e,t),n)}function C3(e,t,n){return{[t]:S3(e,[t],cv(n))}}function w3(e,t,n){return t.reduce((t,r)=>({...t,...C3(e,r,n)}),{})}function T3(e,t,n){return w3(e,t.keys,n)}function E3(e,t,n){return o4(T3(e,t,n))}function D3(e,t){return F({[I]:`Iterator`,type:`Iterator`,items:e},t)}function O3(e){return globalThis.Object.keys(e).filter(t=>!Vv(e[t]))}function k3(e,t){let n=O3(e);return F(n.length>0?{[I]:`Object`,type:`object`,required:n,properties:e}:{[I]:`Object`,type:`object`,properties:e},t)}var A3=k3;function j3(e,t){return F({[I]:`Promise`,type:`Promise`,item:e},t)}function M3(e){return F(i4(e,[Lv]))}function N3(e){return F({...e,[Lv]:`Readonly`})}function P3(e,t){return t===!1?M3(e):N3(e)}function F3(e,t){let n=t??!0;return ay(e)?R3(e,n):P3(e,n)}function I3(e,t){let n={};for(let r of globalThis.Object.getOwnPropertyNames(e))n[r]=F3(e[r],t);return n}function L3(e,t){return I3(e.properties,t)}function R3(e,t){return o4(L3(e,t))}function z3(e,t){return F(e.length>0?{[I]:`Tuple`,type:`array`,items:e,additionalItems:!1,minItems:e.length,maxItems:e.length}:{[I]:`Tuple`,type:`array`,minItems:e.length,maxItems:e.length},t)}function B3(e,t){return e in t?q3(e,t[e]):o4(t)}function V3(e){return{[e]:U4(e)}}function H3(e){let t={};for(let n of e)t[n]=U4(n);return t}function U3(e,t){return K2(t,e)?V3(e):H3(t)}function W3(e,t){return B3(e,U3(e,t))}function G3(e,t){return t.map(t=>q3(e,t))}function K3(e,t){let n={};for(let r of globalThis.Object.getOwnPropertyNames(t))n[r]=q3(e,t[r]);return n}function q3(e,t){let n={...t};return Vv(t)?$3(q3(e,i4(t,[Rv]))):Bv(t)?F3(q3(e,i4(t,[Lv]))):ay(t)?B3(e,t.properties):iy(t)?W3(e,t.keys):Yv(t)?s4(G3(e,t.parameters),q3(e,t.returns),n):Zv(t)?c4(G3(e,t.parameters),q3(e,t.returns),n):Gv(t)?t4(q3(e,t.items),n):ey(t)?D3(q3(e,t.items),n):$v(t)?l6(G3(e,t.allOf),n):Sy(t)?h4(G3(e,t.anyOf),n):by(t)?z3(G3(e,t.items??[]),n):uy(t)?A3(K3(e,t.properties),n):Wv(t)?$2(q3(e,t.items),n):dy(t)?j3(q3(e,t.item),n):t}function J3(e,t){let n={};for(let r of e)n[r]=q3(r,t);return n}function Y3(e,t,n){let r=Oy(e)?s3(e):e;return A3(J3(r,t({[I]:`MappedKey`,keys:r})),n)}function X3(e){return F(i4(e,[Rv]))}function Z3(e){return F({...e,[Rv]:`Optional`})}function Q3(e,t){return t===!1?X3(e):Z3(e)}function $3(e,t){let n=t??!0;return ay(e)?n6(e,n):Q3(e,n)}function e6(e,t){let n={};for(let r of globalThis.Object.getOwnPropertyNames(e))n[r]=$3(e[r],t);return n}function t6(e,t){return e6(e.properties,t)}function n6(e,t){return o4(t6(e,t))}function r6(e,t={}){let n=e.every(e=>uy(e)),r=Oy(t.unevaluatedProperties)?{unevaluatedProperties:t.unevaluatedProperties}:{};return F(t.unevaluatedProperties===!1||Oy(t.unevaluatedProperties)||n?{...r,[I]:`Intersect`,type:`object`,allOf:e}:{...r,[I]:`Intersect`,allOf:e},t)}function i6(e){return e.every(e=>Vv(e))}function a6(e){return i4(e,[Rv])}function o6(e){return e.map(e=>Vv(e)?a6(e):e)}function s6(e,t){return i6(e)?$3(r6(o6(e),t)):r6(o6(e),t)}function c6(e,t={}){if(e.length===1)return F(e[0],t);if(e.length===0)return a4(t);if(e.some(e=>yy(e)))throw Error(`Cannot intersect transform types`);return s6(e,t)}function l6(e,t){if(e.length===1)return F(e[0],t);if(e.length===0)return a4(t);if(e.some(e=>yy(e)))throw Error(`Cannot intersect transform types`);return r6(e,t)}function u6(...e){let[t,n]=typeof e[0]==`string`?[e[0],e[1]]:[e[0].$id,e[1]];if(typeof t!=`string`)throw new Fv(`Ref: $ref must be a string`);return F({[I]:`Ref`,$ref:t},n)}function d6(e,t){return n4(`Awaited`,[n4(e,t)])}function f6(e){return n4(`Awaited`,[u6(e)])}function p6(e){return l6(g6(e))}function m6(e){return h4(g6(e))}function h6(e){return _6(e)}function g6(e){return e.map(e=>_6(e))}function _6(e,t){return F(Jv(e)?d6(e.target,e.parameters):$v(e)?p6(e.allOf):Sy(e)?m6(e.anyOf):dy(e)?h6(e.item):py(e)?f6(e.$ref):e,t)}function v6(e){let t=[];for(let n of e)t.push(T6(n));return t}function y6(e){return Z2(v6(e))}function b6(e){return X2(v6(e))}function x6(e){return e.map((e,t)=>t.toString())}function S6(e){return[`[number]`]}function C6(e){return globalThis.Object.getOwnPropertyNames(e)}function w6(e){return E6?globalThis.Object.getOwnPropertyNames(e).map(e=>e[0]===`^`&&e[e.length-1]===`$`?e.slice(1,e.length-1):e):[]}function T6(e){return $v(e)?y6(e.allOf):Sy(e)?b6(e.anyOf):by(e)?x6(e.items??[]):Wv(e)?S6(e.items):uy(e)?C6(e.properties):fy(e)?w6(e.patternProperties):[]}var E6=!1;function D6(e){E6=!0;let t=T6(e);return E6=!1,`^(${t.map(e=>`(${e})`).join(`|`)})$`}function O6(e,t){return n4(`KeyOf`,[n4(e,t)])}function k6(e){return n4(`KeyOf`,[u6(e)])}function A6(e,t){return F(m4(j6(T6(e))),t)}function j6(e){return e.map(e=>e===`[number]`?K4():U4(e))}function M6(e,t){return Jv(e)?O6(e.target,e.parameters):py(e)?k6(e.$ref):ay(e)?F6(e,t):A6(e,t)}function N6(e,t){let n={};for(let r of globalThis.Object.getOwnPropertyNames(e))n[r]=M6(e[r],cv(t));return n}function P6(e,t){return N6(e.properties,t)}function F6(e,t){return o4(P6(e,t))}function I6(e){let t=T6(e),n=b3(e,t);return t.map((e,r)=>[t[r],n[r]])}function L6(e){let t=[];for(let n of e)t.push(...T6(n));return q2(t)}function R6(e){return e.filter(e=>!oy(e))}function z6(e,t){let n=[];for(let r of e)n.push(...b3(r,[t]));return R6(n)}function B6(e,t){let n={};for(let r of t)n[r]=c6(z6(e,r));return n}function V6(e,t){return A3(B6(e,L6(e)),t)}function H6(e){return F({[I]:`Date`,type:`Date`},e)}function U6(e){return F({[I]:`Null`,type:`null`},e)}function W6(e){return F({[I]:`Symbol`,type:`symbol`},e)}function G6(e){return F({[I]:`Undefined`,type:`undefined`},e)}function K6(e){return F({[I]:`Uint8Array`,type:`Uint8Array`},e)}function q6(e){return F({[I]:`Unknown`},e)}function J6(e){return e.map(e=>Z6(e,!1))}function Y6(e){let t={};for(let n of globalThis.Object.getOwnPropertyNames(e))t[n]=F3(Z6(e[n],!1));return t}function X6(e,t){return t===!0?e:F3(e)}function Z6(e,t){return V0(e)||q0(e)?X6(Q2(),t):H0(e)?F3(z3(J6(e))):ev(e)?K6():G0(e)?H6():X0(e)?X6(A3(Y6(e)),t):K0(e)?X6(c4([],q6()),t):tv(e)?G6():J0(e)?U6():$0(e)?W6():U0(e)?G4():Y0(e)||W0(e)||Q0(e)?U4(e):A3({})}function Q6(e,t){return F(Z6(e,!0),t)}function $6(e,t){return Yv(e)?z3(e.parameters,t):a4(t)}function eb(e,t){if(tv(e))throw Error(`Enum undefined or empty`);let n=globalThis.Object.getOwnPropertyNames(e).filter(e=>isNaN(e)).map(t=>e[t]);return h4([...new Set(n)].map(e=>U4(e)),{...t,[zv]:`Enum`})}var tb=class extends Fv{},L;(function(e){e[e.Union=0]=`Union`,e[e.True=1]=`True`,e[e.False=2]=`False`})(L||={});function nb(e){return e===L.False?e:L.True}function rb(e){throw new tb(e)}function ib(e){return l2(e)||$y(e)||T2(e)||D2(e)||Vy(e)}function ab(e,t){return l2(t)?Cb(e,t):$y(t)?yb(e,t):T2(t)?o8(e,t):D2(t)?c8(e,t):Vy(t)?ob(e,t):rb(`StructuralRight`)}function ob(e,t){return L.True}function sb(e,t){return $y(t)?yb(e,t):T2(t)&&t.anyOf.some(e=>Vy(e)||D2(e))?L.True:T2(t)?L.Union:D2(t)||Vy(t)?L.True:L.Union}function cb(e,t){return D2(e)?L.False:Vy(e)?L.Union:l2(e)?L.True:L.False}function lb(e,t){return p2(t)&&Bb(t)?L.True:ib(t)?ab(e,t):Uy(t)?nb(f8(e.items,t.items)):L.False}function ub(e,t){return ib(t)?ab(e,t):Wy(t)?nb(f8(e.items,t.items)):L.False}function db(e,t){return ib(t)?ab(e,t):p2(t)?Ub(e,t):h2(t)?Jb(e,t):Gy(t)?L.True:L.False}function fb(e,t){return i2(e)||Ky(e)?L.True:L.False}function pb(e,t){return ib(t)?ab(e,t):p2(t)?Ub(e,t):h2(t)?Jb(e,t):Ky(t)?L.True:L.False}function mb(e,t){return ib(t)?ab(e,t):p2(t)?Ub(e,t):Jy(t)?e.parameters.length>t.parameters.length?L.False:e.parameters.every((e,n)=>nb(f8(t.parameters[n],e))===L.True)?nb(f8(e.returns,t.returns)):L.False:L.False}function hb(e,t){return ib(t)?ab(e,t):p2(t)?Ub(e,t):h2(t)?Jb(e,t):Yy(t)?L.True:L.False}function gb(e,t){return ib(t)?ab(e,t):p2(t)?Ub(e,t):Xy(t)?e.parameters.length>t.parameters.length?L.False:e.parameters.every((e,n)=>nb(f8(t.parameters[n],e))===L.True)?nb(f8(e.returns,t.returns)):L.False:L.False}function _b(e,t){return a2(e)&&Y0(e.const)||f2(e)||Zy(e)?L.True:L.False}function vb(e,t){return Zy(t)||f2(t)?L.True:ib(t)?ab(e,t):p2(t)?Ub(e,t):h2(t)?Jb(e,t):L.False}function yb(e,t){return t.allOf.every(t=>f8(e,t)===L.True)?L.True:L.False}function bb(e,t){return e.allOf.some(e=>f8(e,t)===L.True)?L.True:L.False}function xb(e,t){return ib(t)?ab(e,t):e2(t)?nb(f8(e.items,t.items)):L.False}function Sb(e,t){return a2(t)&&t.const===e.const?L.True:ib(t)?ab(e,t):p2(t)?Ub(e,t):h2(t)?Jb(e,t):v2(t)?Zb(e,t):f2(t)?Ob(e,t):Zy(t)?_b(e,t):Ky(t)?fb(e,t):L.False}function Cb(e,t){return L.False}function wb(e,t){return L.True}function Tb(e){let[t,n]=[e,0];for(;u2(t);)t=t.not,n+=1;return n%2==0?t:q6()}function Eb(e,t){return u2(e)?f8(Tb(e),t):u2(t)?f8(e,Tb(t)):rb(`Invalid fallthrough for Not`)}function Db(e,t){return ib(t)?ab(e,t):p2(t)?Ub(e,t):h2(t)?Jb(e,t):d2(t)?L.True:L.False}function Ob(e,t){return r2(e)||f2(e)||Zy(e)?L.True:L.False}function kb(e,t){return ib(t)?ab(e,t):p2(t)?Ub(e,t):h2(t)?Jb(e,t):Zy(t)||f2(t)?L.True:L.False}function Ab(e,t){return Object.getOwnPropertyNames(e.properties).length===t}function jb(e){return Bb(e)}function Mb(e){return Ab(e,0)||Ab(e,1)&&`description`in e.properties&&T2(e.properties.description)&&e.properties.description.anyOf.length===2&&(v2(e.properties.description.anyOf[0])&&w2(e.properties.description.anyOf[1])||v2(e.properties.description.anyOf[1])&&w2(e.properties.description.anyOf[0]))}function Nb(e){return Ab(e,0)}function Pb(e){return Ab(e,0)}function Fb(e){return Ab(e,0)}function Ib(e){return Ab(e,0)}function Lb(e){return Bb(e)}function Rb(e){let t=K4();return Ab(e,0)||Ab(e,1)&&`length`in e.properties&&nb(f8(e.properties.length,t))===L.True}function zb(e){return Ab(e,0)}function Bb(e){let t=K4();return Ab(e,0)||Ab(e,1)&&`length`in e.properties&&nb(f8(e.properties.length,t))===L.True}function Vb(e){let t=c4([Q2()],Q2());return Ab(e,0)||Ab(e,1)&&`then`in e.properties&&nb(f8(e.properties.then,t))===L.True}function Hb(e,t){return f8(e,t)===L.False||By(e)&&!By(t)?L.False:L.True}function Ub(e,t){return D2(e)?L.False:Vy(e)?L.Union:l2(e)||n2(e)&&jb(t)||r2(e)&&Nb(t)||i2(e)&&Pb(t)||y2(e)&&Mb(t)||Gy(e)&&Fb(t)||v2(e)&&jb(t)||y2(e)&&Mb(t)||f2(e)&&Nb(t)||Zy(e)&&Nb(t)||Ky(e)&&Pb(t)||E2(e)&&Lb(t)||Yy(e)&&Ib(t)||Jy(e)&&zb(t)||Xy(e)&&Rb(t)?L.True:h2(e)&&v2(Kb(e))?t[zv]===`Record`?L.True:L.False:h2(e)&&f2(Kb(e))&&Ab(t,0)?L.True:L.False}function Wb(e,t){return ib(t)?ab(e,t):h2(t)?Jb(e,t):p2(t)?(()=>{for(let n of Object.getOwnPropertyNames(t.properties)){if(!(n in e.properties)&&!By(t.properties[n]))return L.False;if(By(t.properties[n]))return L.True;if(Hb(e.properties[n],t.properties[n])===L.False)return L.False}return L.True})():L.False}function Gb(e,t){return ib(t)?ab(e,t):p2(t)&&Vb(t)?L.True:m2(t)?nb(f8(e.item,t.item)):L.False}function Kb(e){return`^(0|[1-9][0-9]*)$`in e.patternProperties?K4():`^(.*)$`in e.patternProperties?q4():rb(`Unknown record key pattern`)}function qb(e){return`^(0|[1-9][0-9]*)$`in e.patternProperties?e.patternProperties[I2]:`^(.*)$`in e.patternProperties?e.patternProperties[L2]:rb(`Unable to get record value schema`)}function Jb(e,t){let[n,r]=[Kb(t),qb(t)];return n2(e)&&f2(n)&&nb(f8(e,r))===L.True?L.True:E2(e)&&f2(n)||v2(e)&&f2(n)||Uy(e)&&f2(n)?f8(e,r):p2(e)?(()=>{for(let t of Object.getOwnPropertyNames(e.properties))if(Hb(r,e.properties[t])===L.False)return L.False;return L.True})():L.False}function Yb(e,t){return ib(t)?ab(e,t):p2(t)?Ub(e,t):h2(t)?f8(qb(e),qb(t)):L.False}function Xb(e,t){return f8(_2(e)?q4():e,_2(t)?q4():t)}function Zb(e,t){return a2(e)&&Q0(e.const)||v2(e)?L.True:L.False}function Qb(e,t){return ib(t)?ab(e,t):p2(t)?Ub(e,t):h2(t)?Jb(e,t):v2(t)?L.True:L.False}function $b(e,t){return ib(t)?ab(e,t):p2(t)?Ub(e,t):h2(t)?Jb(e,t):y2(t)?L.True:L.False}function e8(e,t){return b2(e)?f8(n3(e),t):b2(t)?f8(e,n3(t)):rb(`Invalid fallthrough for TemplateLiteral`)}function t8(e,t){return Uy(t)&&e.items!==void 0&&e.items.every(e=>f8(e,t.items)===L.True)}function n8(e,t){return l2(e)?L.True:D2(e)?L.False:Vy(e)?L.Union:L.False}function r8(e,t){return ib(t)?ab(e,t):p2(t)&&Bb(t)||Uy(t)&&t8(e,t)?L.True:C2(t)?tv(e.items)&&!tv(t.items)||!tv(e.items)&&tv(t.items)?L.False:tv(e.items)&&!tv(t.items)||e.items.every((e,n)=>f8(e,t.items[n])===L.True)?L.True:L.False:L.False}function i8(e,t){return ib(t)?ab(e,t):p2(t)?Ub(e,t):h2(t)?Jb(e,t):E2(t)?L.True:L.False}function a8(e,t){return ib(t)?ab(e,t):p2(t)?Ub(e,t):h2(t)?Jb(e,t):k2(t)?u8(e,t):w2(t)?L.True:L.False}function o8(e,t){return t.anyOf.some(t=>f8(e,t)===L.True)?L.True:L.False}function s8(e,t){return e.anyOf.every(e=>f8(e,t)===L.True)?L.True:L.False}function c8(e,t){return L.True}function l8(e,t){return l2(t)?Cb(e,t):$y(t)?yb(e,t):T2(t)?o8(e,t):Vy(t)?ob(e,t):v2(t)?Zb(e,t):f2(t)?Ob(e,t):Zy(t)?_b(e,t):Ky(t)?fb(e,t):Uy(t)?cb(e,t):C2(t)?n8(e,t):p2(t)?Ub(e,t):D2(t)?L.True:L.False}function u8(e,t){return w2(e)||w2(e)?L.True:L.False}function d8(e,t){return $y(t)?yb(e,t):T2(t)?o8(e,t):D2(t)?c8(e,t):Vy(t)?ob(e,t):p2(t)?Ub(e,t):k2(t)?L.True:L.False}function f8(e,t){return b2(e)||b2(t)?e8(e,t):_2(e)||_2(t)?Xb(e,t):u2(e)||u2(t)?Eb(e,t):Vy(e)?sb(e,t):Uy(e)?lb(e,t):Gy(e)?db(e,t):Ky(e)?pb(e,t):Wy(e)?ub(e,t):Jy(e)?mb(e,t):Yy(e)?hb(e,t):Xy(e)?gb(e,t):Zy(e)?vb(e,t):$y(e)?bb(e,t):e2(e)?xb(e,t):a2(e)?Sb(e,t):l2(e)?wb(e,t):d2(e)?Db(e,t):f2(e)?kb(e,t):p2(e)?Wb(e,t):h2(e)?Yb(e,t):v2(e)?Qb(e,t):y2(e)?$b(e,t):C2(e)?r8(e,t):m2(e)?Gb(e,t):E2(e)?i8(e,t):w2(e)?a8(e,t):T2(e)?s8(e,t):D2(e)?l8(e,t):k2(e)?d8(e,t):rb(`Unknown left type operand '${e[I]}'`)}function p8(e,t){return f8(e,t)}function m8(e,t,n,r,i){let a={};for(let o of globalThis.Object.getOwnPropertyNames(e))a[o]=v8(e[o],t,n,r,cv(i));return a}function h8(e,t,n,r,i){return m8(e.properties,t,n,r,i)}function g8(e,t,n,r,i){return o4(h8(e,t,n,r,i))}function _8(e,t,n,r){let i=p8(e,t);return i===L.Union?h4([n,r]):i===L.True?n:r}function v8(e,t,n,r,i){return ay(e)?g8(e,t,n,r,i):iy(e)?F(S8(e,t,n,r,i)):F(_8(e,t,n,r),i)}function y8(e,t,n,r,i){return{[e]:v8(U4(e),t,n,r,cv(i))}}function b8(e,t,n,r,i){return e.reduce((e,a)=>({...e,...y8(a,t,n,r,i)}),{})}function x8(e,t,n,r,i){return b8(e.keys,t,n,r,i)}function S8(e,t,n,r,i){return o4(x8(e,t,n,r,i))}function C8(e){return e.allOf.every(e=>E8(e))}function w8(e){return e.anyOf.some(e=>E8(e))}function T8(e){return!E8(e.not)}function E8(e){return e[I]===`Intersect`?C8(e):e[I]===`Union`?w8(e):e[I]===`Not`?T8(e):e[I]===`Undefined`}function D8(e,t){return k8(n3(e),t)}function O8(e,t){let n=e.filter(e=>p8(e,t)===L.False);return n.length===1?n[0]:h4(n)}function k8(e,t,n={}){return _y(e)?F(D8(e,t),n):ay(e)?F(M8(e,t),n):F(Sy(e)?O8(e.anyOf,t):p8(e,t)===L.False?e:a4(),n)}function A8(e,t){let n={};for(let r of globalThis.Object.getOwnPropertyNames(e))n[r]=k8(e[r],t);return n}function j8(e,t){return A8(e.properties,t)}function M8(e,t){return o4(j8(e,t))}function N8(e,t){return F8(n3(e),t)}function P8(e,t){let n=e.filter(e=>p8(e,t)!==L.False);return n.length===1?n[0]:h4(n)}function F8(e,t,n){return _y(e)?F(N8(e,t),n):ay(e)?F(R8(e,t),n):F(Sy(e)?P8(e.anyOf,t):p8(e,t)===L.False?a4():e,n)}function I8(e,t){let n={};for(let r of globalThis.Object.getOwnPropertyNames(e))n[r]=F8(e[r],t);return n}function L8(e,t){return I8(e.properties,t)}function R8(e,t){return o4(L8(e,t))}function z8(e,t){return Yv(e)?F(e.returns,t):a4(t)}function B8(e){return F3($3(e))}function V8(e,t,n){return F({[I]:`Record`,type:`object`,patternProperties:{[e]:t}},n)}function H8(e,t,n){let r={};for(let n of e)r[n]=t;return A3(r,{...n,[zv]:`Record`})}function U8(e,t,n){return F4(e)?H8(s3(e),t,n):V8(e.pattern,t,n)}function W8(e,t,n){return H8(s3(h4(e)),t,n)}function G8(e,t,n){return H8([e.toString()],t,n)}function K8(e,t,n){return V8(e.source,t,n)}function q8(e,t,n){return V8(tv(e.pattern)?L2:e.pattern,t,n)}function J8(e,t,n){return V8(L2,t,n)}function Y8(e,t,n){return V8(R2,t,n)}function X8(e,t,n){return A3({true:t,false:t},n)}function Z8(e,t,n){return V8(I2,t,n)}function Q8(e,t,n){return V8(I2,t,n)}function $8(e,t,n={}){return Sy(e)?W8(e.anyOf,t,n):_y(e)?U8(e,t,n):ry(e)?G8(e.const,t,n):qv(e)?X8(e,t,n):Qv(e)?Z8(e,t,n):ly(e)?Q8(e,t,n):my(e)?K8(e,t,n):hy(e)?q8(e,t,n):Hv(e)?J8(e,t,n):oy(e)?Y8(e,t,n):a4(n)}function ex(e){return globalThis.Object.getOwnPropertyNames(e.patternProperties)[0]}function tx(e){let t=ex(e);return t===`^(.*)$`?q4():t===`^(0|[1-9][0-9]*)$`?K4():q4({pattern:t})}function nx(e){return e.patternProperties[ex(e)]}function rx(e,t){return t.parameters=_x(e,t.parameters),t.returns=vx(e,t.returns),t}function ix(e,t){return t.parameters=_x(e,t.parameters),t.returns=vx(e,t.returns),t}function ax(e,t){return t.allOf=_x(e,t.allOf),t}function ox(e,t){return t.anyOf=_x(e,t.anyOf),t}function sx(e,t){return tv(t.items)||(t.items=_x(e,t.items)),t}function cx(e,t){return t.items=vx(e,t.items),t}function lx(e,t){return t.items=vx(e,t.items),t}function ux(e,t){return t.items=vx(e,t.items),t}function dx(e,t){return t.item=vx(e,t.item),t}function fx(e,t){let n=gx(e,t.properties);return{...t,...A3(n)}}function px(e,t){let n=$8(vx(e,tx(t)),vx(e,nx(t)));return{...t,...n}}function mx(e,t){return t.index in e?e[t.index]:q6()}function hx(e,t){let n=Bv(t),r=Vv(t),i=vx(e,t);return n&&r?B8(i):n&&!r?F3(i):!n&&r?$3(i):i}function gx(e,t){return globalThis.Object.getOwnPropertyNames(t).reduce((n,r)=>({...n,[r]:hx(e,t[r])}),{})}function _x(e,t){return t.map(t=>vx(e,t))}function vx(e,t){return Yv(t)?rx(e,t):Zv(t)?ix(e,t):$v(t)?ax(e,t):Sy(t)?ox(e,t):by(t)?sx(e,t):Wv(t)?cx(e,t):Gv(t)?lx(e,t):ey(t)?ux(e,t):dy(t)?dx(e,t):uy(t)?fx(e,t):fy(t)?px(e,t):Uv(t)?mx(e,t):t}function yx(e,t){return vx(t,lv(e))}function bx(e){return F({[I]:`Integer`,type:`integer`},e)}function xx(e,t,n){return{[e]:Mx(U4(e),t,cv(n))}}function Sx(e,t,n){return e.reduce((e,r)=>({...e,...xx(r,t,n)}),{})}function Cx(e,t,n){return Sx(e.keys,t,n)}function wx(e,t,n){return o4(Cx(e,t,n))}function Tx(e){let[t,n]=[e.slice(0,1),e.slice(1)];return[t.toLowerCase(),n].join(``)}function Ex(e){let[t,n]=[e.slice(0,1),e.slice(1)];return[t.toUpperCase(),n].join(``)}function Dx(e){return e.toUpperCase()}function Ox(e){return e.toLowerCase()}function kx(e,t,n){let r=k4(e.pattern);return P4(r)?r3([h4(jx([...V4(r)].map(e=>U4(e)),t))],n):{...e,pattern:Ax(e.pattern,t)}}function Ax(e,t){return typeof e==`string`?t===`Uncapitalize`?Tx(e):t===`Capitalize`?Ex(e):t===`Uppercase`?Dx(e):t===`Lowercase`?Ox(e):e:e.toString()}function jx(e,t){return e.map(e=>Mx(e,t))}function Mx(e,t,n={}){return iy(e)?wx(e,t,n):_y(e)?kx(e,t,n):Sy(e)?h4(jx(e.anyOf,t),n):ry(e)?U4(Ax(e.const,t),n):F(e,n)}function Nx(e,t={}){return Mx(e,`Capitalize`,t)}function Px(e,t={}){return Mx(e,`Lowercase`,t)}function Fx(e,t={}){return Mx(e,`Uncapitalize`,t)}function Ix(e,t={}){return Mx(e,`Uppercase`,t)}function Lx(e,t,n){let r={};for(let i of globalThis.Object.getOwnPropertyNames(e))r[i]=qx(e[i],t,cv(n));return r}function Rx(e,t,n){return Lx(e.properties,t,n)}function zx(e,t,n){return o4(Rx(e,t,n))}function Bx(e,t){return e.map(e=>Kx(e,t))}function Vx(e,t){return e.map(e=>Kx(e,t))}function Hx(e,t){let{[t]:n,...r}=e;return r}function Ux(e,t){return t.reduce((e,t)=>Hx(e,t),e)}function Wx(e,t,n){let r=i4(e,[Iv,`$id`,`required`,`properties`]);return A3(Ux(n,t),r)}function Gx(e){return h4(e.reduce((e,t)=>ny(t)?[...e,U4(t)]:e,[]))}function Kx(e,t){return $v(e)?l6(Bx(e.allOf,t)):Sy(e)?h4(Vx(e.anyOf,t)):uy(e)?Wx(e,t,e.properties):A3({})}function qx(e,t,n){let r=H0(t)?Gx(t):t,i=Oy(t)?s3(t):t,a=py(e),o=py(t);return ay(e)?zx(e,i,n):iy(t)?Zx(e,t,n):a&&o||!a&&o||a&&!o?n4(`Omit`,[e,r],n):F({...Kx(e,i),...n})}function Jx(e,t,n){return{[t]:qx(e,[t],cv(n))}}function Yx(e,t,n){return t.reduce((t,r)=>({...t,...Jx(e,r,n)}),{})}function Xx(e,t,n){return Yx(e,t.keys,n)}function Zx(e,t,n){return o4(Xx(e,t,n))}function Qx(e,t,n){let r={};for(let i of globalThis.Object.getOwnPropertyNames(e))r[i]=s5(e[i],t,cv(n));return r}function $x(e,t,n){return Qx(e.properties,t,n)}function e5(e,t,n){return o4($x(e,t,n))}function t5(e,t){return e.map(e=>o5(e,t))}function n5(e,t){return e.map(e=>o5(e,t))}function r5(e,t){let n={};for(let r of t)r in e&&(n[r]=e[r]);return n}function i5(e,t,n){let r=i4(e,[Iv,`$id`,`required`,`properties`]);return A3(r5(n,t),r)}function a5(e){return h4(e.reduce((e,t)=>ny(t)?[...e,U4(t)]:e,[]))}function o5(e,t){return $v(e)?l6(t5(e.allOf,t)):Sy(e)?h4(n5(e.anyOf,t)):uy(e)?i5(e,t,e.properties):A3({})}function s5(e,t,n){let r=H0(t)?a5(t):t,i=Oy(t)?s3(t):t,a=py(e),o=py(t);return ay(e)?e5(e,i,n):iy(t)?d5(e,t,n):a&&o||!a&&o||a&&!o?n4(`Pick`,[e,r],n):F({...o5(e,i),...n})}function c5(e,t,n){return{[t]:s5(e,[t],cv(n))}}function l5(e,t,n){return t.reduce((t,r)=>({...t,...c5(e,r,n)}),{})}function u5(e,t,n){return l5(e,t.keys,n)}function d5(e,t,n){return o4(u5(e,t,n))}function f5(e,t){return n4(`Partial`,[n4(e,t)])}function p5(e){return n4(`Partial`,[u6(e)])}function m5(e){let t={};for(let n of globalThis.Object.getOwnPropertyNames(e))t[n]=$3(e[n]);return t}function h5(e,t){let n=i4(e,[Iv,`$id`,`required`,`properties`]);return A3(m5(t),n)}function g5(e){return e.map(e=>_5(e))}function _5(e){return Jv(e)?f5(e.target,e.parameters):py(e)?p5(e.$ref):$v(e)?l6(g5(e.allOf)):Sy(e)?h4(g5(e.anyOf)):uy(e)?h5(e,e.properties):Kv(e)||qv(e)||Qv(e)||ry(e)||cy(e)||ly(e)||hy(e)||gy(e)||xy(e)?e:A3({})}function v5(e,t){return ay(e)?x5(e,t):F({..._5(e),...t})}function y5(e,t){let n={};for(let r of globalThis.Object.getOwnPropertyNames(e))n[r]=v5(e[r],cv(t));return n}function b5(e,t){return y5(e.properties,t)}function x5(e,t){return o4(b5(e,t))}function S5(e,t){return n4(`Required`,[n4(e,t)])}function C5(e){return n4(`Required`,[u6(e)])}function w5(e){let t={};for(let n of globalThis.Object.getOwnPropertyNames(e))t[n]=i4(e[n],[Rv]);return t}function T5(e,t){let n=i4(e,[Iv,`$id`,`required`,`properties`]);return A3(w5(t),n)}function E5(e){return e.map(e=>D5(e))}function D5(e){return Jv(e)?S5(e.target,e.parameters):py(e)?C5(e.$ref):$v(e)?l6(E5(e.allOf)):Sy(e)?h4(E5(e.anyOf)):uy(e)?T5(e,e.properties):Kv(e)||qv(e)||Qv(e)||ry(e)||cy(e)||ly(e)||hy(e)||gy(e)||xy(e)?e:A3({})}function O5(e,t){return ay(e)?j5(e,t):F({...D5(e),...t})}function k5(e,t){let n={};for(let r of globalThis.Object.getOwnPropertyNames(e))n[r]=O5(e[r],t);return n}function A5(e,t){return k5(e.properties,t)}function j5(e,t){return o4(A5(e,t))}function M5(e,t){return t.map(t=>py(t)?N5(e,t.$ref):e7(e,t))}function N5(e,t){return t in e?py(e[t])?N5(e,e[t].$ref):e7(e,e[t]):a4()}function P5(e){return _6(e[0])}function F5(e){return S3(e[0],e[1])}function I5(e){return M6(e[0])}function L5(e){return v5(e[0])}function R5(e){return qx(e[0],e[1])}function z5(e){return s5(e[0],e[1])}function B5(e){return O5(e[0])}function V5(e,t,n){let r=M5(e,n);return t===`Awaited`?P5(r):t===`Index`?F5(r):t===`KeyOf`?I5(r):t===`Partial`?L5(r):t===`Omit`?R5(r):t===`Pick`?z5(r):t===`Required`?B5(r):a4()}function H5(e,t){return $2(e7(e,t))}function U5(e,t){return t4(e7(e,t))}function W5(e,t,n){return s4($5(e,t),e7(e,n))}function G5(e,t,n){return c4($5(e,t),e7(e,n))}function K5(e,t){return l6($5(e,t))}function q5(e,t){return D3(e7(e,t))}function J5(e,t){return A3(globalThis.Object.keys(t).reduce((n,r)=>({...n,[r]:e7(e,t[r])}),{}))}function Y5(e,t){let[n,r]=[e7(e,nx(t)),ex(t)],i=lv(t);return i.patternProperties[r]=n,i}function X5(e,t){return py(t)?{...N5(e,t.$ref),[Iv]:t[Iv]}:t}function Z5(e,t){return z3($5(e,t))}function Q5(e,t){return h4($5(e,t))}function $5(e,t){return t.map(t=>e7(e,t))}function e7(e,t){return Vv(t)?F(e7(e,i4(t,[Rv])),t):Bv(t)?F(e7(e,i4(t,[Lv])),t):yy(t)?F(X5(e,t),t):Wv(t)?F(H5(e,t.items),t):Gv(t)?F(U5(e,t.items),t):Jv(t)?F(V5(e,t.target,t.parameters)):Yv(t)?F(W5(e,t.parameters,t.returns),t):Zv(t)?F(G5(e,t.parameters,t.returns),t):$v(t)?F(K5(e,t.allOf),t):ey(t)?F(q5(e,t.items),t):uy(t)?F(J5(e,t.properties),t):fy(t)?F(Y5(e,t)):by(t)?F(Z5(e,t.items||[]),t):Sy(t)?F(Q5(e,t.anyOf),t):t}function t7(e,t){return t in e?e7(e,e[t]):a4()}function n7(e){return globalThis.Object.getOwnPropertyNames(e).reduce((t,n)=>({...t,[n]:t7(e,n)}),{})}var r7=class{constructor(e){let t=n7(e),n=this.WithIdentifiers(t);this.$defs=n}Import(e,t){let n={...this.$defs,[e]:F(this.$defs[e],t)};return F({[I]:`Import`,$defs:n,$ref:e})}WithIdentifiers(e){return globalThis.Object.getOwnPropertyNames(e).reduce((t,n)=>({...t,[n]:{...e[n],$id:n}}),{})}};function i7(e){return new r7(e)}function a7(e,t){return F({[I]:`Not`,not:e},t)}function o7(e,t){return Zv(e)?z3(e.parameters,t):a4()}var s7=0;function c7(e,t={}){tv(t.$id)&&(t.$id=`T${s7++}`);let n=lv(e({[I]:`This`,$ref:`${t.$id}`}));return n.$id=t.$id,F({[zv]:`Recursive`,...n},t)}function l7(e,t){let n=Q0(e)?new globalThis.RegExp(e):e;return F({[I]:`RegExp`,type:`RegExp`,source:n.source,flags:n.flags},t)}function u7(e){return $v(e)?e.allOf:Sy(e)?e.anyOf:by(e)?e.items??[]:[]}function d7(e){return u7(e)}function f7(e,t){return Zv(e)?F(e.returns,t):a4(t)}var p7=class{constructor(e){this.schema=e}Decode(e){return new m7(this.schema,e)}},m7=class{constructor(e,t){this.schema=e,this.decode=t}EncodeTransform(e,t){let n={Encode:n=>t[Iv].Encode(e(n)),Decode:e=>this.decode(t[Iv].Decode(e))};return{...t,[Iv]:n}}EncodeSchema(e,t){let n={Decode:this.decode,Encode:e};return{...t,[Iv]:n}}Encode(e){return yy(this.schema)?this.EncodeTransform(e,this.schema):this.EncodeSchema(e,this.schema)}};function h7(e){return new p7(e)}function g7(e={}){return F({[I]:e[I]??`Unsafe`},e)}function _7(e){return F({[I]:`Void`,type:`void`},e)}var v7=e({Any:()=>Q2,Argument:()=>e4,Array:()=>$2,AsyncIterator:()=>t4,Awaited:()=>_6,BigInt:()=>G4,Boolean:()=>W4,Capitalize:()=>Nx,Composite:()=>V6,Const:()=>Q6,Constructor:()=>s4,ConstructorParameters:()=>$6,Date:()=>H6,Enum:()=>eb,Exclude:()=>k8,Extends:()=>v8,Extract:()=>F8,Function:()=>c4,Index:()=>S3,InstanceType:()=>z8,Instantiate:()=>yx,Integer:()=>bx,Intersect:()=>l6,Iterator:()=>D3,KeyOf:()=>M6,Literal:()=>U4,Lowercase:()=>Px,Mapped:()=>Y3,Module:()=>i7,Never:()=>a4,Not:()=>a7,Null:()=>U6,Number:()=>K4,Object:()=>A3,Omit:()=>qx,Optional:()=>$3,Parameters:()=>o7,Partial:()=>v5,Pick:()=>s5,Promise:()=>j3,Readonly:()=>F3,ReadonlyOptional:()=>B8,Record:()=>$8,Recursive:()=>c7,Ref:()=>u6,RegExp:()=>l7,Required:()=>O5,Rest:()=>d7,ReturnType:()=>f7,String:()=>q4,Symbol:()=>W6,TemplateLiteral:()=>r3,Transform:()=>h7,Tuple:()=>z3,Uint8Array:()=>K6,Uncapitalize:()=>Fx,Undefined:()=>G6,Union:()=>h4,Unknown:()=>q6,Unsafe:()=>g7,Uppercase:()=>Ix,Void:()=>_7});function y7(...e){return new globalThis.Function(...e)}function b7(e){switch(e.errorType){case R.ArrayContains:return`Expected array to contain at least one matching value`;case R.ArrayMaxContains:return`Expected array to contain no more than ${e.schema.maxContains} matching values`;case R.ArrayMinContains:return`Expected array to contain at least ${e.schema.minContains} matching values`;case R.ArrayMaxItems:return`Expected array length to be less or equal to ${e.schema.maxItems}`;case R.ArrayMinItems:return`Expected array length to be greater or equal to ${e.schema.minItems}`;case R.ArrayUniqueItems:return`Expected array elements to be unique`;case R.Array:return`Expected array`;case R.AsyncIterator:return`Expected AsyncIterator`;case R.BigIntExclusiveMaximum:return`Expected bigint to be less than ${e.schema.exclusiveMaximum}`;case R.BigIntExclusiveMinimum:return`Expected bigint to be greater than ${e.schema.exclusiveMinimum}`;case R.BigIntMaximum:return`Expected bigint to be less or equal to ${e.schema.maximum}`;case R.BigIntMinimum:return`Expected bigint to be greater or equal to ${e.schema.minimum}`;case R.BigIntMultipleOf:return`Expected bigint to be a multiple of ${e.schema.multipleOf}`;case R.BigInt:return`Expected bigint`;case R.Boolean:return`Expected boolean`;case R.DateExclusiveMinimumTimestamp:return`Expected Date timestamp to be greater than ${e.schema.exclusiveMinimumTimestamp}`;case R.DateExclusiveMaximumTimestamp:return`Expected Date timestamp to be less than ${e.schema.exclusiveMaximumTimestamp}`;case R.DateMinimumTimestamp:return`Expected Date timestamp to be greater or equal to ${e.schema.minimumTimestamp}`;case R.DateMaximumTimestamp:return`Expected Date timestamp to be less or equal to ${e.schema.maximumTimestamp}`;case R.DateMultipleOfTimestamp:return`Expected Date timestamp to be a multiple of ${e.schema.multipleOfTimestamp}`;case R.Date:return`Expected Date`;case R.Function:return`Expected function`;case R.IntegerExclusiveMaximum:return`Expected integer to be less than ${e.schema.exclusiveMaximum}`;case R.IntegerExclusiveMinimum:return`Expected integer to be greater than ${e.schema.exclusiveMinimum}`;case R.IntegerMaximum:return`Expected integer to be less or equal to ${e.schema.maximum}`;case R.IntegerMinimum:return`Expected integer to be greater or equal to ${e.schema.minimum}`;case R.IntegerMultipleOf:return`Expected integer to be a multiple of ${e.schema.multipleOf}`;case R.Integer:return`Expected integer`;case R.IntersectUnevaluatedProperties:return`Unexpected property`;case R.Intersect:return`Expected all values to match`;case R.Iterator:return`Expected Iterator`;case R.Literal:return`Expected ${typeof e.schema.const==`string`?`'${e.schema.const}'`:e.schema.const}`;case R.Never:return`Never`;case R.Not:return`Value should not match`;case R.Null:return`Expected null`;case R.NumberExclusiveMaximum:return`Expected number to be less than ${e.schema.exclusiveMaximum}`;case R.NumberExclusiveMinimum:return`Expected number to be greater than ${e.schema.exclusiveMinimum}`;case R.NumberMaximum:return`Expected number to be less or equal to ${e.schema.maximum}`;case R.NumberMinimum:return`Expected number to be greater or equal to ${e.schema.minimum}`;case R.NumberMultipleOf:return`Expected number to be a multiple of ${e.schema.multipleOf}`;case R.Number:return`Expected number`;case R.Object:return`Expected object`;case R.ObjectAdditionalProperties:return`Unexpected property`;case R.ObjectMaxProperties:return`Expected object to have no more than ${e.schema.maxProperties} properties`;case R.ObjectMinProperties:return`Expected object to have at least ${e.schema.minProperties} properties`;case R.ObjectRequiredProperty:return`Expected required property`;case R.Promise:return`Expected Promise`;case R.RegExp:return`Expected string to match regular expression`;case R.StringFormatUnknown:return`Unknown format '${e.schema.format}'`;case R.StringFormat:return`Expected string to match '${e.schema.format}' format`;case R.StringMaxLength:return`Expected string length less or equal to ${e.schema.maxLength}`;case R.StringMinLength:return`Expected string length greater or equal to ${e.schema.minLength}`;case R.StringPattern:return`Expected string to match '${e.schema.pattern}'`;case R.String:return`Expected string`;case R.Symbol:return`Expected symbol`;case R.TupleLength:return`Expected tuple to have ${e.schema.maxItems||0} elements`;case R.Tuple:return`Expected tuple`;case R.Uint8ArrayMaxByteLength:return`Expected byte length less or equal to ${e.schema.maxByteLength}`;case R.Uint8ArrayMinByteLength:return`Expected byte length greater or equal to ${e.schema.minByteLength}`;case R.Uint8Array:return`Expected Uint8Array`;case R.Undefined:return`Expected undefined`;case R.Union:return`Expected union value`;case R.Void:return`Expected void`;case R.Kind:return`Expected kind '${e.schema[I]}'`;default:return`Unknown error type`}}var x7=b7;function S7(e){x7=e}function C7(){return x7}var w7=class extends Fv{constructor(e){super(`Unable to dereference schema with $id '${e.$ref}'`),this.schema=e}};function T7(e,t){let n=t.find(t=>t.$id===e.$ref);if(n===void 0)throw new w7(e);return D7(n,t)}function E7(e,t){return!wv(e.$id)||t.some(t=>t.$id===e.$id)||t.push(e),t}function D7(e,t){return e[I]===`This`||e[I]===`Ref`?T7(e,t):e}var O7=class extends Fv{constructor(e){super(`Unable to hash value`),this.value=e}},k7;(function(e){e[e.Undefined=0]=`Undefined`,e[e.Null=1]=`Null`,e[e.Boolean=2]=`Boolean`,e[e.Number=3]=`Number`,e[e.String=4]=`String`,e[e.Object=5]=`Object`,e[e.Array=6]=`Array`,e[e.Date=7]=`Date`,e[e.Uint8Array=8]=`Uint8Array`,e[e.Symbol=9]=`Symbol`,e[e.BigInt=10]=`BigInt`})(k7||={});var A7=BigInt(`14695981039346656037`),[j7,M7]=[BigInt(`1099511628211`),BigInt(`18446744073709551616`)],N7=Array.from({length:256}).map((e,t)=>BigInt(t)),P7=new Float64Array(1),F7=new DataView(P7.buffer),I7=new Uint8Array(P7.buffer);function*L7(e){let t=e===0?1:Math.ceil(Math.floor(Math.log2(e)+1)/8);for(let n=0;n<t;n++)yield e>>8*(t-1-n)&255}function R7(e){X7(k7.Array);for(let t of e)Y7(t)}function z7(e){X7(k7.Boolean),X7(+!!e)}function B7(e){X7(k7.BigInt),F7.setBigInt64(0,e);for(let e of I7)X7(e)}function V7(e){X7(k7.Date),Y7(e.getTime())}function H7(e){X7(k7.Null)}function U7(e){X7(k7.Number),F7.setFloat64(0,e);for(let e of I7)X7(e)}function W7(e){X7(k7.Object);for(let t of globalThis.Object.getOwnPropertyNames(e).sort())Y7(t),Y7(e[t])}function G7(e){X7(k7.String);for(let t=0;t<e.length;t++)for(let n of L7(e.charCodeAt(t)))X7(n)}function K7(e){X7(k7.Symbol),Y7(e.description)}function q7(e){X7(k7.Uint8Array);for(let t=0;t<e.length;t++)X7(e[t])}function J7(e){return X7(k7.Undefined)}function Y7(e){if(_v(e))return R7(e);if(bv(e))return z7(e);if(Cv(e))return B7(e);if(pv(e))return V7(e);if(yv(e))return H7(e);if(xv(e))return U7(e);if(gv(e))return W7(e);if(wv(e))return G7(e);if(Ev(e))return K7(e);if(mv(e))return q7(e);if(vv(e))return J7(e);throw new O7(e)}function X7(e){A7^=N7[e],A7=A7*j7%M7}function Z7(e){return A7=BigInt(`14695981039346656037`),Y7(e),A7}var Q7=class extends Fv{constructor(e){super(`Unknown type`),this.schema=e}};function $7(e){return e[I]===`Any`||e[I]===`Unknown`}function e9(e){return e!==void 0}function t9(e,t,n){return!0}function n9(e,t,n){return!0}function r9(e,t,n){if(!_v(n)||e9(e.minItems)&&!(n.length>=e.minItems)||e9(e.maxItems)&&!(n.length<=e.maxItems))return!1;for(let r of n)if(!F9(e.items,t,r))return!1;if(e.uniqueItems===!0&&!(function(){let e=new Set;for(let t of n){let n=Z7(t);if(e.has(n))return!1;e.add(n)}return!0})())return!1;if(!(e9(e.contains)||xv(e.minContains)||xv(e.maxContains)))return!0;let r=e9(e.contains)?e.contains:a4(),i=n.reduce((e,n)=>F9(r,t,n)?e+1:e,0);return!(i===0||xv(e.minContains)&&i<e.minContains||xv(e.maxContains)&&i>e.maxContains)}function i9(e,t,n){return uv(n)}function a9(e,t,n){return!(!Cv(n)||e9(e.exclusiveMaximum)&&!(n<e.exclusiveMaximum)||e9(e.exclusiveMinimum)&&!(n>e.exclusiveMinimum)||e9(e.maximum)&&!(n<=e.maximum)||e9(e.minimum)&&!(n>=e.minimum)||e9(e.multipleOf)&&n%e.multipleOf!==BigInt(0))}function o9(e,t,n){return bv(n)}function s9(e,t,n){return F9(e.returns,t,n.prototype)}function c9(e,t,n){return!(!pv(n)||e9(e.exclusiveMaximumTimestamp)&&!(n.getTime()<e.exclusiveMaximumTimestamp)||e9(e.exclusiveMinimumTimestamp)&&!(n.getTime()>e.exclusiveMinimumTimestamp)||e9(e.maximumTimestamp)&&!(n.getTime()<=e.maximumTimestamp)||e9(e.minimumTimestamp)&&!(n.getTime()>=e.minimumTimestamp)||e9(e.multipleOfTimestamp)&&n.getTime()%e.multipleOfTimestamp!==0)}function l9(e,t,n){return Tv(n)}function u9(e,t,n){let r=globalThis.Object.values(e.$defs);return F9(e.$defs[e.$ref],[...t,...r],n)}function d9(e,t,n){return!(!Sv(n)||e9(e.exclusiveMaximum)&&!(n<e.exclusiveMaximum)||e9(e.exclusiveMinimum)&&!(n>e.exclusiveMinimum)||e9(e.maximum)&&!(n<=e.maximum)||e9(e.minimum)&&!(n>=e.minimum)||e9(e.multipleOf)&&n%e.multipleOf!==0)}function f9(e,t,n){let r=e.allOf.every(e=>F9(e,t,n));if(e.unevaluatedProperties===!1){let t=new RegExp(D6(e)),i=Object.getOwnPropertyNames(n).every(e=>t.test(e));return r&&i}if(Oy(e.unevaluatedProperties)){let i=new RegExp(D6(e)),a=Object.getOwnPropertyNames(n).every(r=>i.test(r)||F9(e.unevaluatedProperties,t,n[r]));return r&&a}return r}function p9(e,t,n){return dv(n)}function m9(e,t,n){return n===e.const}function h9(e,t,n){return!1}function g9(e,t,n){return!F9(e.not,t,n)}function _9(e,t,n){return yv(n)}function v9(e,t,n){return!(!Ov.IsNumberLike(n)||e9(e.exclusiveMaximum)&&!(n<e.exclusiveMaximum)||e9(e.exclusiveMinimum)&&!(n>e.exclusiveMinimum)||e9(e.minimum)&&!(n>=e.minimum)||e9(e.maximum)&&!(n<=e.maximum)||e9(e.multipleOf)&&n%e.multipleOf!==0)}function y9(e,t,n){if(!Ov.IsObjectLike(n)||e9(e.minProperties)&&!(Object.getOwnPropertyNames(n).length>=e.minProperties)||e9(e.maxProperties)&&!(Object.getOwnPropertyNames(n).length<=e.maxProperties))return!1;let r=Object.getOwnPropertyNames(e.properties);for(let i of r){let r=e.properties[i];if(e.required&&e.required.includes(i)){if(!F9(r,t,n[i])||(E8(r)||$7(r))&&!(i in n))return!1}else if(Ov.IsExactOptionalProperty(n,i)&&!F9(r,t,n[i]))return!1}if(e.additionalProperties===!1){let t=Object.getOwnPropertyNames(n);return e.required&&e.required.length===r.length&&t.length===r.length?!0:t.every(e=>r.includes(e))}return typeof e.additionalProperties!=`object`||Object.getOwnPropertyNames(n).every(i=>r.includes(i)||F9(e.additionalProperties,t,n[i]))}function b9(e,t,n){return fv(n)}function x9(e,t,n){if(!Ov.IsRecordLike(n)||e9(e.minProperties)&&!(Object.getOwnPropertyNames(n).length>=e.minProperties)||e9(e.maxProperties)&&!(Object.getOwnPropertyNames(n).length<=e.maxProperties))return!1;let[r,i]=Object.entries(e.patternProperties)[0],a=new RegExp(r),o=Object.entries(n).every(([e,n])=>!a.test(e)||F9(i,t,n)),s=typeof e.additionalProperties!=`object`||Object.entries(n).every(([n,r])=>a.test(n)?!0:F9(e.additionalProperties,t,r)),c=e.additionalProperties!==!1||Object.getOwnPropertyNames(n).every(e=>a.test(e));return o&&s&&c}function S9(e,t,n){return F9(D7(e,t),t,n)}function C9(e,t,n){let r=new RegExp(e.source,e.flags);return e9(e.minLength)&&!(n.length>=e.minLength)||e9(e.maxLength)&&!(n.length<=e.maxLength)?!1:r.test(n)}function w9(e,t,n){return!wv(n)||e9(e.minLength)&&!(n.length>=e.minLength)||e9(e.maxLength)&&!(n.length<=e.maxLength)||e9(e.pattern)&&!new RegExp(e.pattern).test(n)?!1:e9(e.format)?B2(e.format)?V2(e.format)(n):!1:!0}function T9(e,t,n){return Ev(n)}function E9(e,t,n){return wv(n)&&new RegExp(e.pattern).test(n)}function D9(e,t,n){return F9(D7(e,t),t,n)}function O9(e,t,n){if(!_v(n)||e.items===void 0&&n.length!==0||n.length!==e.maxItems)return!1;if(!e.items)return!0;for(let r=0;r<e.items.length;r++)if(!F9(e.items[r],t,n[r]))return!1;return!0}function k9(e,t,n){return vv(n)}function A9(e,t,n){return e.anyOf.some(e=>F9(e,t,n))}function j9(e,t,n){return!(!mv(n)||e9(e.maxByteLength)&&!(n.length<=e.maxByteLength)||e9(e.minByteLength)&&!(n.length>=e.minByteLength))}function M9(e,t,n){return!0}function N9(e,t,n){return Ov.IsVoidLike(n)}function P9(e,t,n){return U2(e[I])?G2(e[I])(e,n):!1}function F9(e,t,n){let r=e9(e.$id)?E7(e,t):t,i=e;switch(i[I]){case`Any`:return t9(i,r,n);case`Argument`:return n9(i,r,n);case`Array`:return r9(i,r,n);case`AsyncIterator`:return i9(i,r,n);case`BigInt`:return a9(i,r,n);case`Boolean`:return o9(i,r,n);case`Constructor`:return s9(i,r,n);case`Date`:return c9(i,r,n);case`Function`:return l9(i,r,n);case`Import`:return u9(i,r,n);case`Integer`:return d9(i,r,n);case`Intersect`:return f9(i,r,n);case`Iterator`:return p9(i,r,n);case`Literal`:return m9(i,r,n);case`Never`:return h9(i,r,n);case`Not`:return g9(i,r,n);case`Null`:return _9(i,r,n);case`Number`:return v9(i,r,n);case`Object`:return y9(i,r,n);case`Promise`:return b9(i,r,n);case`Record`:return x9(i,r,n);case`Ref`:return S9(i,r,n);case`RegExp`:return C9(i,r,n);case`String`:return w9(i,r,n);case`Symbol`:return T9(i,r,n);case`TemplateLiteral`:return E9(i,r,n);case`This`:return D9(i,r,n);case`Tuple`:return O9(i,r,n);case`Undefined`:return k9(i,r,n);case`Union`:return A9(i,r,n);case`Uint8Array`:return j9(i,r,n);case`Unknown`:return M9(i,r,n);case`Void`:return N9(i,r,n);default:if(!U2(i[I]))throw new Q7(i);return P9(i,r,n)}}function I9(...e){return e.length===3?F9(e[0],e[1],e[2]):F9(e[0],[],e[1])}var R;(function(e){e[e.ArrayContains=0]=`ArrayContains`,e[e.ArrayMaxContains=1]=`ArrayMaxContains`,e[e.ArrayMaxItems=2]=`ArrayMaxItems`,e[e.ArrayMinContains=3]=`ArrayMinContains`,e[e.ArrayMinItems=4]=`ArrayMinItems`,e[e.ArrayUniqueItems=5]=`ArrayUniqueItems`,e[e.Array=6]=`Array`,e[e.AsyncIterator=7]=`AsyncIterator`,e[e.BigIntExclusiveMaximum=8]=`BigIntExclusiveMaximum`,e[e.BigIntExclusiveMinimum=9]=`BigIntExclusiveMinimum`,e[e.BigIntMaximum=10]=`BigIntMaximum`,e[e.BigIntMinimum=11]=`BigIntMinimum`,e[e.BigIntMultipleOf=12]=`BigIntMultipleOf`,e[e.BigInt=13]=`BigInt`,e[e.Boolean=14]=`Boolean`,e[e.DateExclusiveMaximumTimestamp=15]=`DateExclusiveMaximumTimestamp`,e[e.DateExclusiveMinimumTimestamp=16]=`DateExclusiveMinimumTimestamp`,e[e.DateMaximumTimestamp=17]=`DateMaximumTimestamp`,e[e.DateMinimumTimestamp=18]=`DateMinimumTimestamp`,e[e.DateMultipleOfTimestamp=19]=`DateMultipleOfTimestamp`,e[e.Date=20]=`Date`,e[e.Function=21]=`Function`,e[e.IntegerExclusiveMaximum=22]=`IntegerExclusiveMaximum`,e[e.IntegerExclusiveMinimum=23]=`IntegerExclusiveMinimum`,e[e.IntegerMaximum=24]=`IntegerMaximum`,e[e.IntegerMinimum=25]=`IntegerMinimum`,e[e.IntegerMultipleOf=26]=`IntegerMultipleOf`,e[e.Integer=27]=`Integer`,e[e.IntersectUnevaluatedProperties=28]=`IntersectUnevaluatedProperties`,e[e.Intersect=29]=`Intersect`,e[e.Iterator=30]=`Iterator`,e[e.Kind=31]=`Kind`,e[e.Literal=32]=`Literal`,e[e.Never=33]=`Never`,e[e.Not=34]=`Not`,e[e.Null=35]=`Null`,e[e.NumberExclusiveMaximum=36]=`NumberExclusiveMaximum`,e[e.NumberExclusiveMinimum=37]=`NumberExclusiveMinimum`,e[e.NumberMaximum=38]=`NumberMaximum`,e[e.NumberMinimum=39]=`NumberMinimum`,e[e.NumberMultipleOf=40]=`NumberMultipleOf`,e[e.Number=41]=`Number`,e[e.ObjectAdditionalProperties=42]=`ObjectAdditionalProperties`,e[e.ObjectMaxProperties=43]=`ObjectMaxProperties`,e[e.ObjectMinProperties=44]=`ObjectMinProperties`,e[e.ObjectRequiredProperty=45]=`ObjectRequiredProperty`,e[e.Object=46]=`Object`,e[e.Promise=47]=`Promise`,e[e.RegExp=48]=`RegExp`,e[e.StringFormatUnknown=49]=`StringFormatUnknown`,e[e.StringFormat=50]=`StringFormat`,e[e.StringMaxLength=51]=`StringMaxLength`,e[e.StringMinLength=52]=`StringMinLength`,e[e.StringPattern=53]=`StringPattern`,e[e.String=54]=`String`,e[e.Symbol=55]=`Symbol`,e[e.TupleLength=56]=`TupleLength`,e[e.Tuple=57]=`Tuple`,e[e.Uint8ArrayMaxByteLength=58]=`Uint8ArrayMaxByteLength`,e[e.Uint8ArrayMinByteLength=59]=`Uint8ArrayMinByteLength`,e[e.Uint8Array=60]=`Uint8Array`,e[e.Undefined=61]=`Undefined`,e[e.Union=62]=`Union`,e[e.Void=63]=`Void`})(R||={});var L9=class extends Fv{constructor(e){super(`Unknown type`),this.schema=e}};function R9(e){return e.replace(/~/g,`~0`).replace(/\//g,`~1`)}function z9(e){return e!==void 0}var B9=class{constructor(e){this.iterator=e}[Symbol.iterator](){return this.iterator}First(){let e=this.iterator.next();return e.done?void 0:e.value}};function z(e,t,n,r,i=[]){return{type:e,schema:t,path:n,value:r,message:C7()({errorType:e,path:n,schema:t,value:r,errors:i}),errors:i}}function*V9(e,t,n,r){}function*H9(e,t,n,r){}function*U9(e,t,n,r){if(!_v(r))return yield z(R.Array,e,n,r);z9(e.minItems)&&!(r.length>=e.minItems)&&(yield z(R.ArrayMinItems,e,n,r)),z9(e.maxItems)&&!(r.length<=e.maxItems)&&(yield z(R.ArrayMaxItems,e,n,r));for(let i=0;i<r.length;i++)yield*xS(e.items,t,`${n}/${i}`,r[i]);if(e.uniqueItems===!0&&!(function(){let e=new Set;for(let t of r){let n=Z7(t);if(e.has(n))return!1;e.add(n)}return!0})()&&(yield z(R.ArrayUniqueItems,e,n,r)),!(z9(e.contains)||z9(e.minContains)||z9(e.maxContains)))return;let i=z9(e.contains)?e.contains:a4(),a=r.reduce((e,r,a)=>xS(i,t,`${n}${a}`,r).next().done===!0?e+1:e,0);a===0&&(yield z(R.ArrayContains,e,n,r)),xv(e.minContains)&&a<e.minContains&&(yield z(R.ArrayMinContains,e,n,r)),xv(e.maxContains)&&a>e.maxContains&&(yield z(R.ArrayMaxContains,e,n,r))}function*W9(e,t,n,r){uv(r)||(yield z(R.AsyncIterator,e,n,r))}function*G9(e,t,n,r){if(!Cv(r))return yield z(R.BigInt,e,n,r);z9(e.exclusiveMaximum)&&!(r<e.exclusiveMaximum)&&(yield z(R.BigIntExclusiveMaximum,e,n,r)),z9(e.exclusiveMinimum)&&!(r>e.exclusiveMinimum)&&(yield z(R.BigIntExclusiveMinimum,e,n,r)),z9(e.maximum)&&!(r<=e.maximum)&&(yield z(R.BigIntMaximum,e,n,r)),z9(e.minimum)&&!(r>=e.minimum)&&(yield z(R.BigIntMinimum,e,n,r)),z9(e.multipleOf)&&r%e.multipleOf!==BigInt(0)&&(yield z(R.BigIntMultipleOf,e,n,r))}function*K9(e,t,n,r){bv(r)||(yield z(R.Boolean,e,n,r))}function*q9(e,t,n,r){yield*xS(e.returns,t,n,r.prototype)}function*J9(e,t,n,r){if(!pv(r))return yield z(R.Date,e,n,r);z9(e.exclusiveMaximumTimestamp)&&!(r.getTime()<e.exclusiveMaximumTimestamp)&&(yield z(R.DateExclusiveMaximumTimestamp,e,n,r)),z9(e.exclusiveMinimumTimestamp)&&!(r.getTime()>e.exclusiveMinimumTimestamp)&&(yield z(R.DateExclusiveMinimumTimestamp,e,n,r)),z9(e.maximumTimestamp)&&!(r.getTime()<=e.maximumTimestamp)&&(yield z(R.DateMaximumTimestamp,e,n,r)),z9(e.minimumTimestamp)&&!(r.getTime()>=e.minimumTimestamp)&&(yield z(R.DateMinimumTimestamp,e,n,r)),z9(e.multipleOfTimestamp)&&r.getTime()%e.multipleOfTimestamp!==0&&(yield z(R.DateMultipleOfTimestamp,e,n,r))}function*Y9(e,t,n,r){Tv(r)||(yield z(R.Function,e,n,r))}function*X9(e,t,n,r){let i=globalThis.Object.values(e.$defs);yield*xS(e.$defs[e.$ref],[...t,...i],n,r)}function*Z9(e,t,n,r){if(!Sv(r))return yield z(R.Integer,e,n,r);z9(e.exclusiveMaximum)&&!(r<e.exclusiveMaximum)&&(yield z(R.IntegerExclusiveMaximum,e,n,r)),z9(e.exclusiveMinimum)&&!(r>e.exclusiveMinimum)&&(yield z(R.IntegerExclusiveMinimum,e,n,r)),z9(e.maximum)&&!(r<=e.maximum)&&(yield z(R.IntegerMaximum,e,n,r)),z9(e.minimum)&&!(r>=e.minimum)&&(yield z(R.IntegerMinimum,e,n,r)),z9(e.multipleOf)&&r%e.multipleOf!==0&&(yield z(R.IntegerMultipleOf,e,n,r))}function*Q9(e,t,n,r){let i=!1;for(let a of e.allOf)for(let e of xS(a,t,n,r))i=!0,yield e;if(i)return yield z(R.Intersect,e,n,r);if(e.unevaluatedProperties===!1){let t=new RegExp(D6(e));for(let i of Object.getOwnPropertyNames(r))t.test(i)||(yield z(R.IntersectUnevaluatedProperties,e,`${n}/${i}`,r))}if(typeof e.unevaluatedProperties==`object`){let i=new RegExp(D6(e));for(let a of Object.getOwnPropertyNames(r))if(!i.test(a)){let i=xS(e.unevaluatedProperties,t,`${n}/${a}`,r[a]).next();i.done||(yield i.value)}}}function*$9(e,t,n,r){dv(r)||(yield z(R.Iterator,e,n,r))}function*eS(e,t,n,r){r!==e.const&&(yield z(R.Literal,e,n,r))}function*tS(e,t,n,r){yield z(R.Never,e,n,r)}function*nS(e,t,n,r){xS(e.not,t,n,r).next().done===!0&&(yield z(R.Not,e,n,r))}function*rS(e,t,n,r){yv(r)||(yield z(R.Null,e,n,r))}function*iS(e,t,n,r){if(!Ov.IsNumberLike(r))return yield z(R.Number,e,n,r);z9(e.exclusiveMaximum)&&!(r<e.exclusiveMaximum)&&(yield z(R.NumberExclusiveMaximum,e,n,r)),z9(e.exclusiveMinimum)&&!(r>e.exclusiveMinimum)&&(yield z(R.NumberExclusiveMinimum,e,n,r)),z9(e.maximum)&&!(r<=e.maximum)&&(yield z(R.NumberMaximum,e,n,r)),z9(e.minimum)&&!(r>=e.minimum)&&(yield z(R.NumberMinimum,e,n,r)),z9(e.multipleOf)&&r%e.multipleOf!==0&&(yield z(R.NumberMultipleOf,e,n,r))}function*aS(e,t,n,r){if(!Ov.IsObjectLike(r))return yield z(R.Object,e,n,r);z9(e.minProperties)&&!(Object.getOwnPropertyNames(r).length>=e.minProperties)&&(yield z(R.ObjectMinProperties,e,n,r)),z9(e.maxProperties)&&!(Object.getOwnPropertyNames(r).length<=e.maxProperties)&&(yield z(R.ObjectMaxProperties,e,n,r));let i=Array.isArray(e.required)?e.required:[],a=Object.getOwnPropertyNames(e.properties),o=Object.getOwnPropertyNames(r);for(let t of i)o.includes(t)||(yield z(R.ObjectRequiredProperty,e.properties[t],`${n}/${R9(t)}`,void 0));if(e.additionalProperties===!1)for(let t of o)a.includes(t)||(yield z(R.ObjectAdditionalProperties,e,`${n}/${R9(t)}`,r[t]));if(typeof e.additionalProperties==`object`)for(let i of o)a.includes(i)||(yield*xS(e.additionalProperties,t,`${n}/${R9(i)}`,r[i]));for(let i of a){let a=e.properties[i];e.required&&e.required.includes(i)?(yield*xS(a,t,`${n}/${R9(i)}`,r[i]),E8(e)&&!(i in r)&&(yield z(R.ObjectRequiredProperty,a,`${n}/${R9(i)}`,void 0))):Ov.IsExactOptionalProperty(r,i)&&(yield*xS(a,t,`${n}/${R9(i)}`,r[i]))}}function*oS(e,t,n,r){fv(r)||(yield z(R.Promise,e,n,r))}function*sS(e,t,n,r){if(!Ov.IsRecordLike(r))return yield z(R.Object,e,n,r);z9(e.minProperties)&&!(Object.getOwnPropertyNames(r).length>=e.minProperties)&&(yield z(R.ObjectMinProperties,e,n,r)),z9(e.maxProperties)&&!(Object.getOwnPropertyNames(r).length<=e.maxProperties)&&(yield z(R.ObjectMaxProperties,e,n,r));let[i,a]=Object.entries(e.patternProperties)[0],o=new RegExp(i);for(let[e,i]of Object.entries(r))o.test(e)&&(yield*xS(a,t,`${n}/${R9(e)}`,i));if(typeof e.additionalProperties==`object`)for(let[i,a]of Object.entries(r))o.test(i)||(yield*xS(e.additionalProperties,t,`${n}/${R9(i)}`,a));if(e.additionalProperties===!1){for(let[t,i]of Object.entries(r))if(!o.test(t))return yield z(R.ObjectAdditionalProperties,e,`${n}/${R9(t)}`,i)}}function*cS(e,t,n,r){yield*xS(D7(e,t),t,n,r)}function*lS(e,t,n,r){if(!wv(r))return yield z(R.String,e,n,r);if(z9(e.minLength)&&!(r.length>=e.minLength)&&(yield z(R.StringMinLength,e,n,r)),z9(e.maxLength)&&!(r.length<=e.maxLength)&&(yield z(R.StringMaxLength,e,n,r)),!new RegExp(e.source,e.flags).test(r))return yield z(R.RegExp,e,n,r)}function*uS(e,t,n,r){if(!wv(r))return yield z(R.String,e,n,r);z9(e.minLength)&&!(r.length>=e.minLength)&&(yield z(R.StringMinLength,e,n,r)),z9(e.maxLength)&&!(r.length<=e.maxLength)&&(yield z(R.StringMaxLength,e,n,r)),wv(e.pattern)&&(new RegExp(e.pattern).test(r)||(yield z(R.StringPattern,e,n,r))),wv(e.format)&&(B2(e.format)?V2(e.format)(r)||(yield z(R.StringFormat,e,n,r)):yield z(R.StringFormatUnknown,e,n,r))}function*dS(e,t,n,r){Ev(r)||(yield z(R.Symbol,e,n,r))}function*fS(e,t,n,r){if(!wv(r))return yield z(R.String,e,n,r);new RegExp(e.pattern).test(r)||(yield z(R.StringPattern,e,n,r))}function*pS(e,t,n,r){yield*xS(D7(e,t),t,n,r)}function*mS(e,t,n,r){if(!_v(r))return yield z(R.Tuple,e,n,r);if(e.items===void 0&&r.length!==0||r.length!==e.maxItems)return yield z(R.TupleLength,e,n,r);if(e.items)for(let i=0;i<e.items.length;i++)yield*xS(e.items[i],t,`${n}/${i}`,r[i])}function*hS(e,t,n,r){vv(r)||(yield z(R.Undefined,e,n,r))}function*gS(e,t,n,r){if(I9(e,t,r))return;let i=e.anyOf.map(e=>new B9(xS(e,t,n,r)));yield z(R.Union,e,n,r,i)}function*_S(e,t,n,r){if(!mv(r))return yield z(R.Uint8Array,e,n,r);z9(e.maxByteLength)&&!(r.length<=e.maxByteLength)&&(yield z(R.Uint8ArrayMaxByteLength,e,n,r)),z9(e.minByteLength)&&!(r.length>=e.minByteLength)&&(yield z(R.Uint8ArrayMinByteLength,e,n,r))}function*vS(e,t,n,r){}function*yS(e,t,n,r){Ov.IsVoidLike(r)||(yield z(R.Void,e,n,r))}function*bS(e,t,n,r){G2(e[I])(e,r)||(yield z(R.Kind,e,n,r))}function*xS(e,t,n,r){let i=z9(e.$id)?[...t,e]:t,a=e;switch(a[I]){case`Any`:return yield*V9(a,i,n,r);case`Argument`:return yield*H9(a,i,n,r);case`Array`:return yield*U9(a,i,n,r);case`AsyncIterator`:return yield*W9(a,i,n,r);case`BigInt`:return yield*G9(a,i,n,r);case`Boolean`:return yield*K9(a,i,n,r);case`Constructor`:return yield*q9(a,i,n,r);case`Date`:return yield*J9(a,i,n,r);case`Function`:return yield*Y9(a,i,n,r);case`Import`:return yield*X9(a,i,n,r);case`Integer`:return yield*Z9(a,i,n,r);case`Intersect`:return yield*Q9(a,i,n,r);case`Iterator`:return yield*$9(a,i,n,r);case`Literal`:return yield*eS(a,i,n,r);case`Never`:return yield*tS(a,i,n,r);case`Not`:return yield*nS(a,i,n,r);case`Null`:return yield*rS(a,i,n,r);case`Number`:return yield*iS(a,i,n,r);case`Object`:return yield*aS(a,i,n,r);case`Promise`:return yield*oS(a,i,n,r);case`Record`:return yield*sS(a,i,n,r);case`Ref`:return yield*cS(a,i,n,r);case`RegExp`:return yield*lS(a,i,n,r);case`String`:return yield*uS(a,i,n,r);case`Symbol`:return yield*dS(a,i,n,r);case`TemplateLiteral`:return yield*fS(a,i,n,r);case`This`:return yield*pS(a,i,n,r);case`Tuple`:return yield*mS(a,i,n,r);case`Undefined`:return yield*hS(a,i,n,r);case`Union`:return yield*gS(a,i,n,r);case`Uint8Array`:return yield*_S(a,i,n,r);case`Unknown`:return yield*vS(a,i,n,r);case`Void`:return yield*yS(a,i,n,r);default:if(!U2(a[I]))throw new L9(e);return yield*bS(a,i,n,r)}}function SS(...e){return new B9(e.length===3?xS(e[0],e[1],``,e[2]):xS(e[0],[],``,e[1]))}var CS=class extends Fv{constructor(e,t,n){super(`Unable to decode value as it does not match the expected schema`),this.schema=e,this.value=t,this.error=n}},wS=class extends Fv{constructor(e,t,n,r){super(r instanceof Error?r.message:`Unknown error`),this.schema=e,this.path=t,this.value=n,this.error=r}};function TS(e,t,n){try{return yy(e)?e[Iv].Decode(n):n}catch(r){throw new wS(e,t,n,r)}}function ES(e,t,n,r){return _v(r)?TS(e,n,r.map((r,i)=>IS(e.items,t,`${n}/${i}`,r))):TS(e,n,r)}function DS(e,t,n,r){if(!gv(r)||Dv(r))return TS(e,n,r);let i=I6(e),a=i.map(e=>e[0]),o={...r};for(let[e,r]of i)e in o&&(o[e]=IS(r,t,`${n}/${e}`,o[e]));if(!yy(e.unevaluatedProperties))return TS(e,n,o);let s=Object.getOwnPropertyNames(o),c=e.unevaluatedProperties,l={...o};for(let e of s)a.includes(e)||(l[e]=TS(c,`${n}/${e}`,l[e]));return TS(e,n,l)}function OS(e,t,n,r){let i=globalThis.Object.values(e.$defs);return TS(e,n,IS(e.$defs[e.$ref],[...t,...i],n,r))}function kS(e,t,n,r){return TS(e,n,IS(e.not,t,n,r))}function AS(e,t,n,r){if(!gv(r))return TS(e,n,r);let i=T6(e),a={...r};for(let r of i)hv(a,r)&&(!vv(a[r])||xy(e.properties[r])&&!Ov.IsExactOptionalProperty(a,r))&&(a[r]=IS(e.properties[r],t,`${n}/${r}`,a[r]));if(!Oy(e.additionalProperties))return TS(e,n,a);let o=Object.getOwnPropertyNames(a),s=e.additionalProperties,c={...a};for(let e of o)i.includes(e)||(c[e]=TS(s,`${n}/${e}`,c[e]));return TS(e,n,c)}function jS(e,t,n,r){if(!gv(r))return TS(e,n,r);let i=Object.getOwnPropertyNames(e.patternProperties)[0],a=new RegExp(i),o={...r};for(let s of Object.getOwnPropertyNames(r))a.test(s)&&(o[s]=IS(e.patternProperties[i],t,`${n}/${s}`,o[s]));if(!Oy(e.additionalProperties))return TS(e,n,o);let s=Object.getOwnPropertyNames(o),c=e.additionalProperties,l={...o};for(let e of s)a.test(e)||(l[e]=TS(c,`${n}/${e}`,l[e]));return TS(e,n,l)}function MS(e,t,n,r){return TS(e,n,IS(D7(e,t),t,n,r))}function NS(e,t,n,r){return TS(e,n,IS(D7(e,t),t,n,r))}function PS(e,t,n,r){return _v(r)&&_v(e.items)?TS(e,n,e.items.map((e,i)=>IS(e,t,`${n}/${i}`,r[i]))):TS(e,n,r)}function FS(e,t,n,r){for(let i of e.anyOf)if(I9(i,t,r))return TS(e,n,IS(i,t,n,r));return TS(e,n,r)}function IS(e,t,n,r){let i=E7(e,t),a=e;switch(e[I]){case`Array`:return ES(a,i,n,r);case`Import`:return OS(a,i,n,r);case`Intersect`:return DS(a,i,n,r);case`Not`:return kS(a,i,n,r);case`Object`:return AS(a,i,n,r);case`Record`:return jS(a,i,n,r);case`Ref`:return MS(a,i,n,r);case`Symbol`:return TS(a,n,r);case`This`:return NS(a,i,n,r);case`Tuple`:return PS(a,i,n,r);case`Union`:return FS(a,i,n,r);default:return TS(a,n,r)}}function LS(e,t,n){return IS(e,t,``,n)}var RS=class extends Fv{constructor(e,t,n){super(`The encoded value does not match the expected schema`),this.schema=e,this.value=t,this.error=n}},zS=class extends Fv{constructor(e,t,n,r){super(`${r instanceof Error?r.message:`Unknown error`}`),this.schema=e,this.path=t,this.value=n,this.error=r}};function BS(e,t,n){try{return yy(e)?e[Iv].Encode(n):n}catch(r){throw new zS(e,t,n,r)}}function VS(e,t,n,r){let i=BS(e,n,r);return _v(i)?i.map((r,i)=>ZS(e.items,t,`${n}/${i}`,r)):i}function HS(e,t,n,r){let i=globalThis.Object.values(e.$defs),a=e.$defs[e.$ref],o=BS(e,n,r);return ZS(a,[...t,...i],n,o)}function US(e,t,n,r){let i=BS(e,n,r);if(!gv(r)||Dv(r))return i;let a=I6(e),o=a.map(e=>e[0]),s={...i};for(let[e,r]of a)e in s&&(s[e]=ZS(r,t,`${n}/${e}`,s[e]));if(!yy(e.unevaluatedProperties))return s;let c=Object.getOwnPropertyNames(s),l=e.unevaluatedProperties,u={...s};for(let e of c)o.includes(e)||(u[e]=BS(l,`${n}/${e}`,u[e]));return u}function WS(e,t,n,r){return BS(e.not,n,BS(e,n,r))}function GS(e,t,n,r){let i=BS(e,n,r);if(!gv(i))return i;let a=T6(e),o={...i};for(let r of a)hv(o,r)&&(!vv(o[r])||xy(e.properties[r])&&!Ov.IsExactOptionalProperty(o,r))&&(o[r]=ZS(e.properties[r],t,`${n}/${r}`,o[r]));if(!Oy(e.additionalProperties))return o;let s=Object.getOwnPropertyNames(o),c=e.additionalProperties,l={...o};for(let e of s)a.includes(e)||(l[e]=BS(c,`${n}/${e}`,l[e]));return l}function KS(e,t,n,r){let i=BS(e,n,r);if(!gv(r))return i;let a=Object.getOwnPropertyNames(e.patternProperties)[0],o=new RegExp(a),s={...i};for(let i of Object.getOwnPropertyNames(r))o.test(i)&&(s[i]=ZS(e.patternProperties[a],t,`${n}/${i}`,s[i]));if(!Oy(e.additionalProperties))return s;let c=Object.getOwnPropertyNames(s),l=e.additionalProperties,u={...s};for(let e of c)o.test(e)||(u[e]=BS(l,`${n}/${e}`,u[e]));return u}function qS(e,t,n,r){return BS(e,n,ZS(D7(e,t),t,n,r))}function JS(e,t,n,r){return BS(e,n,ZS(D7(e,t),t,n,r))}function YS(e,t,n,r){let i=BS(e,n,r);return _v(e.items)?e.items.map((e,r)=>ZS(e,t,`${n}/${r}`,i[r])):[]}function XS(e,t,n,r){for(let i of e.anyOf)if(I9(i,t,r))return BS(e,n,ZS(i,t,n,r));for(let i of e.anyOf){let a=ZS(i,t,n,r);if(I9(e,t,a))return BS(e,n,a)}return BS(e,n,r)}function ZS(e,t,n,r){let i=E7(e,t),a=e;switch(e[I]){case`Array`:return VS(a,i,n,r);case`Import`:return HS(a,i,n,r);case`Intersect`:return US(a,i,n,r);case`Not`:return WS(a,i,n,r);case`Object`:return GS(a,i,n,r);case`Record`:return KS(a,i,n,r);case`Ref`:return qS(a,i,n,r);case`This`:return JS(a,i,n,r);case`Tuple`:return YS(a,i,n,r);case`Union`:return XS(a,i,n,r);default:return BS(a,n,r)}}function QS(e,t,n){return ZS(e,t,``,n)}function $S(e,t){return yy(e)||mC(e.items,t)}function eC(e,t){return yy(e)||mC(e.items,t)}function tC(e,t){return yy(e)||mC(e.returns,t)||e.parameters.some(e=>mC(e,t))}function nC(e,t){return yy(e)||mC(e.returns,t)||e.parameters.some(e=>mC(e,t))}function rC(e,t){return yy(e)||yy(e.unevaluatedProperties)||e.allOf.some(e=>mC(e,t))}function iC(e,t){let n=globalThis.Object.getOwnPropertyNames(e.$defs).reduce((t,n)=>[...t,e.$defs[n]],[]),r=e.$defs[e.$ref];return yy(e)||mC(r,[...n,...t])}function aC(e,t){return yy(e)||mC(e.items,t)}function oC(e,t){return yy(e)||mC(e.not,t)}function sC(e,t){return yy(e)||Object.values(e.properties).some(e=>mC(e,t))||Oy(e.additionalProperties)&&mC(e.additionalProperties,t)}function cC(e,t){return yy(e)||mC(e.item,t)}function lC(e,t){let n=Object.getOwnPropertyNames(e.patternProperties)[0],r=e.patternProperties[n];return yy(e)||mC(r,t)||Oy(e.additionalProperties)&&yy(e.additionalProperties)}function uC(e,t){return yy(e)?!0:mC(D7(e,t),t)}function dC(e,t){return yy(e)?!0:mC(D7(e,t),t)}function fC(e,t){return yy(e)||!vv(e.items)&&e.items.some(e=>mC(e,t))}function pC(e,t){return yy(e)||e.anyOf.some(e=>mC(e,t))}function mC(e,t){let n=E7(e,t),r=e;if(e.$id&&hC.has(e.$id))return!1;switch(e.$id&&hC.add(e.$id),e[I]){case`Array`:return $S(r,n);case`AsyncIterator`:return eC(r,n);case`Constructor`:return tC(r,n);case`Function`:return nC(r,n);case`Import`:return iC(r,n);case`Intersect`:return rC(r,n);case`Iterator`:return aC(r,n);case`Not`:return oC(r,n);case`Object`:return sC(r,n);case`Promise`:return cC(r,n);case`Record`:return lC(r,n);case`Ref`:return uC(r,n);case`This`:return dC(r,n);case`Tuple`:return fC(r,n);case`Union`:return pC(r,n);default:return yy(e)}}var hC=new Set;function gC(e,t){return hC.clear(),mC(e,t)}var _C=class{constructor(e,t,n,r){this.schema=e,this.references=t,this.checkFunc=n,this.code=r,this.hasTransform=gC(e,t)}Code(){return this.code}Schema(){return this.schema}References(){return this.references}Errors(e){return SS(this.schema,this.references,e)}Check(e){return this.checkFunc(e)}Decode(e){if(!this.checkFunc(e))throw new CS(this.schema,e,this.Errors(e).First());return this.hasTransform?LS(this.schema,this.references,e):e}Encode(e){let t=this.hasTransform?QS(this.schema,this.references,e):e;if(!this.checkFunc(t))throw new RS(this.schema,e,this.Errors(e).First());return t}},vC;(function(e){e.DollarSign=function(e){return e===36},e.IsUnderscore=function(e){return e===95},e.IsAlpha=function(e){return e>=65&&e<=90||e>=97&&e<=122},e.IsNumeric=function(e){return e>=48&&e<=57}})(vC||={});var yC;(function(e){e.Encode=function(e){let t=[];for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);vC.IsNumeric(r)||vC.IsAlpha(r)?t.push(e.charAt(n)):t.push(`_${r}_`)}return t.join(``).replace(/__/g,`_`)}})(yC||={});function bC(e){if(!wv(e))throw Error(`ConstantString: Not a String`);return`'${JSON.stringify(e).slice(1,-1).replace(/'/g,`\\'`)}'`}function xC(e,t){return`${e}[${bC(t)}]`}var SC=class extends Fv{constructor(e){super(`Unknown type`),this.schema=e}},CC=class extends Fv{constructor(e){super(`Preflight validation check failed to guard for the given schema`),this.schema=e}},wC;(function(e){e.IsExactOptionalProperty=function(e,t,n){return Ov.ExactOptionalPropertyTypes?`(${bC(t)} in ${e} ? ${n} : true)`:`(${xC(e,t)} !== undefined ? ${n} : true)`},e.IsObjectLike=function(e){return Ov.AllowArrayObject?`(typeof ${e} === 'object' && ${e} !== null)`:`(typeof ${e} === 'object' && ${e} !== null && !Array.isArray(${e}))`},e.IsRecordLike=function(e){return Ov.AllowArrayObject?`(typeof ${e} === 'object' && ${e} !== null && !(${e} instanceof Date) && !(${e} instanceof Uint8Array))`:`(typeof ${e} === 'object' && ${e} !== null && !Array.isArray(${e}) && !(${e} instanceof Date) && !(${e} instanceof Uint8Array))`},e.IsNumberLike=function(e){return Ov.AllowNaN?`typeof ${e} === 'number'`:`Number.isFinite(${e})`},e.IsVoidLike=function(e){return Ov.AllowNullVoid?`(${e} === undefined || ${e} === null)`:`${e} === undefined`}})(wC||={});var TC;(function(e){function t(e){return e[I]===`Any`||e[I]===`Unknown`}function*n(e,t,n){yield`true`}function*r(e,t,n){yield`true`}function*i(e,t,n){yield`Array.isArray(${n})`;let[r,i]=[b(`value`,`any`),b(`acc`,`number`)];if(xv(e.maxItems)&&(yield`${n}.length <= ${e.maxItems}`),xv(e.minItems)&&(yield`${n}.length >= ${e.minItems}`),yield`((array) => { for(const ${r} of array) if(!(${ye(e.items,t,`value`)})) { return false }; return true; })(${n})`,j2(e.contains)||xv(e.minContains)||xv(e.maxContains)){let a=ye(j2(e.contains)?e.contains:a4(),t,`value`),o=xv(e.minContains)?[`(count >= ${e.minContains})`]:[],s=xv(e.maxContains)?[`(count <= ${e.maxContains})`]:[];yield`((${r}) => { const count = value.reduce((${i}, ${r}) => ${a} ? acc + 1 : acc, 0); return ${[`(count > 0)`,...o,...s].join(` && `)}})(${n})`}e.uniqueItems===!0&&(yield`((${r}) => { const set = new Set(); for(const element of value) { const hashed = hash(element); if(set.has(hashed)) { return false } else { set.add(hashed) } } return true } )(${n})`)}function*a(e,t,n){yield`(typeof value === 'object' && Symbol.asyncIterator in ${n})`}function*o(e,t,n){yield`(typeof ${n} === 'bigint')`,Cv(e.exclusiveMaximum)&&(yield`${n} < BigInt(${e.exclusiveMaximum})`),Cv(e.exclusiveMinimum)&&(yield`${n} > BigInt(${e.exclusiveMinimum})`),Cv(e.maximum)&&(yield`${n} <= BigInt(${e.maximum})`),Cv(e.minimum)&&(yield`${n} >= BigInt(${e.minimum})`),Cv(e.multipleOf)&&(yield`(${n} % BigInt(${e.multipleOf})) === 0`)}function*s(e,t,n){yield`(typeof ${n} === 'boolean')`}function*c(e,t,n){yield*v(e.returns,t,`${n}.prototype`)}function*l(e,t,n){yield`(${n} instanceof Date) && Number.isFinite(${n}.getTime())`,xv(e.exclusiveMaximumTimestamp)&&(yield`${n}.getTime() < ${e.exclusiveMaximumTimestamp}`),xv(e.exclusiveMinimumTimestamp)&&(yield`${n}.getTime() > ${e.exclusiveMinimumTimestamp}`),xv(e.maximumTimestamp)&&(yield`${n}.getTime() <= ${e.maximumTimestamp}`),xv(e.minimumTimestamp)&&(yield`${n}.getTime() >= ${e.minimumTimestamp}`),xv(e.multipleOfTimestamp)&&(yield`(${n}.getTime() % ${e.multipleOfTimestamp}) === 0`)}function*u(e,t,n){yield`(typeof ${n} === 'function')`}function*d(e,t,n){let r=globalThis.Object.getOwnPropertyNames(e.$defs).reduce((t,n)=>[...t,e.$defs[n]],[]);yield*v(u6(e.$ref),[...t,...r],n)}function*f(e,t,n){yield`Number.isInteger(${n})`,xv(e.exclusiveMaximum)&&(yield`${n} < ${e.exclusiveMaximum}`),xv(e.exclusiveMinimum)&&(yield`${n} > ${e.exclusiveMinimum}`),xv(e.maximum)&&(yield`${n} <= ${e.maximum}`),xv(e.minimum)&&(yield`${n} >= ${e.minimum}`),xv(e.multipleOf)&&(yield`(${n} % ${e.multipleOf}) === 0`)}function*p(e,t,n){let r=e.allOf.map(e=>ye(e,t,n)).join(` && `);e.unevaluatedProperties===!1?yield`(${r} && Object.getOwnPropertyNames(${n}).every(key => ${y(`${new RegExp(D6(e))};`)}.test(key)))`:j2(e.unevaluatedProperties)?yield`(${r} && Object.getOwnPropertyNames(${n}).every(key => ${y(`${new RegExp(D6(e))};`)}.test(key) || ${ye(e.unevaluatedProperties,t,`${n}[key]`)}))`:yield`(${r})`}function*m(e,t,n){yield`(typeof value === 'object' && Symbol.iterator in ${n})`}function*h(e,t,n){if(typeof e.const==`number`||typeof e.const==`boolean`)yield`(${n} === ${e.const})`;else if(typeof e.const==`string`)yield`(${n} === ${bC(e.const)})`;else throw Error(`Invalid Literal Value`)}function*g(e,t,n){yield`false`}function*_(e,t,n){yield`(!${ye(e.not,t,n)})`}function*ee(e,t,n){yield`(${n} === null)`}function*te(e,t,n){yield wC.IsNumberLike(n),xv(e.exclusiveMaximum)&&(yield`${n} < ${e.exclusiveMaximum}`),xv(e.exclusiveMinimum)&&(yield`${n} > ${e.exclusiveMinimum}`),xv(e.maximum)&&(yield`${n} <= ${e.maximum}`),xv(e.minimum)&&(yield`${n} >= ${e.minimum}`),xv(e.multipleOf)&&(yield`(${n} % ${e.multipleOf}) === 0`)}function*ne(e,n,r){yield wC.IsObjectLike(r),xv(e.minProperties)&&(yield`Object.getOwnPropertyNames(${r}).length >= ${e.minProperties}`),xv(e.maxProperties)&&(yield`Object.getOwnPropertyNames(${r}).length <= ${e.maxProperties}`);let i=Object.getOwnPropertyNames(e.properties);for(let a of i){let i=xC(r,a),o=e.properties[a];if(e.required&&e.required.includes(a))yield*v(o,n,i),(E8(o)||t(o))&&(yield`(${bC(a)} in ${r})`);else{let e=ye(o,n,i);yield wC.IsExactOptionalProperty(r,a,e)}}if(e.additionalProperties===!1&&(e.required&&e.required.length===i.length?yield`Object.getOwnPropertyNames(${r}).length === ${i.length}`:yield`Object.getOwnPropertyNames(${r}).every(key => [${i.map(e=>`${bC(e)}`).join(`, `)}].includes(key))`),typeof e.additionalProperties==`object`){let t=ye(e.additionalProperties,n,`${r}[key]`);yield`(Object.getOwnPropertyNames(${r}).every(key => [${i.map(e=>`${bC(e)}`).join(`, `)}].includes(key) || ${t}))`}}function*re(e,t,n){yield`${n} instanceof Promise`}function*ie(e,t,n){yield wC.IsRecordLike(n),xv(e.minProperties)&&(yield`Object.getOwnPropertyNames(${n}).length >= ${e.minProperties}`),xv(e.maxProperties)&&(yield`Object.getOwnPropertyNames(${n}).length <= ${e.maxProperties}`);let[r,i]=Object.entries(e.patternProperties)[0];yield`(Object.entries(${n}).every(([key, value]) => (${y(`${new RegExp(r)}`)}.test(key) ? ${ye(i,t,`value`)} : ${j2(e.additionalProperties)?ye(e.additionalProperties,t,n):e.additionalProperties===!1?`false`:`true`})))`}function*ae(e,t,n){let r=D7(e,t);if(ve.functions.has(e.$ref))return yield`${be(e.$ref)}(${n})`;yield*v(r,t,n)}function*oe(e,t,n){let r=y(`${new RegExp(e.source,e.flags)};`);yield`(typeof ${n} === 'string')`,xv(e.maxLength)&&(yield`${n}.length <= ${e.maxLength}`),xv(e.minLength)&&(yield`${n}.length >= ${e.minLength}`),yield`${r}.test(${n})`}function*se(e,t,n){yield`(typeof ${n} === 'string')`,xv(e.maxLength)&&(yield`${n}.length <= ${e.maxLength}`),xv(e.minLength)&&(yield`${n}.length >= ${e.minLength}`),e.pattern!==void 0&&(yield`${y(`${new RegExp(e.pattern)};`)}.test(${n})`),e.format!==void 0&&(yield`format(${bC(e.format)}, ${n})`)}function*ce(e,t,n){yield`(typeof ${n} === 'symbol')`}function*le(e,t,n){yield`(typeof ${n} === 'string')`,yield`${y(`${new RegExp(e.pattern)};`)}.test(${n})`}function*ue(e,t,n){yield`${be(e.$ref)}(${n})`}function*de(e,t,n){if(yield`Array.isArray(${n})`,e.items===void 0)return yield`${n}.length === 0`;yield`(${n}.length === ${e.maxItems})`;for(let r=0;r<e.items.length;r++)yield`${ye(e.items[r],t,`${n}[${r}]`)}`}function*fe(e,t,n){yield`${n} === undefined`}function*pe(e,t,n){yield`(${e.anyOf.map(e=>ye(e,t,n)).join(` || `)})`}function*me(e,t,n){yield`${n} instanceof Uint8Array`,xv(e.maxByteLength)&&(yield`(${n}.length <= ${e.maxByteLength})`),xv(e.minByteLength)&&(yield`(${n}.length >= ${e.minByteLength})`)}function*he(e,t,n){yield`true`}function*ge(e,t,n){yield wC.IsVoidLike(n)}function*_e(e,t,n){let r=ve.instances.size;ve.instances.set(r,e),yield`kind(${bC(e[I])}, ${r}, ${n})`}function*v(e,t,v,ye=!0){let y=wv(e.$id)?[...t,e]:t,b=e;if(ye&&wv(e.$id)){let n=be(e.$id);if(ve.functions.has(n))return yield`${n}(${v})`;{ve.functions.set(n,`<deferred>`);let r=xe(n,e,t,`value`,!1);return ve.functions.set(n,r),yield`${n}(${v})`}}switch(b[I]){case`Any`:return yield*n(b,y,v);case`Argument`:return yield*r(b,y,v);case`Array`:return yield*i(b,y,v);case`AsyncIterator`:return yield*a(b,y,v);case`BigInt`:return yield*o(b,y,v);case`Boolean`:return yield*s(b,y,v);case`Constructor`:return yield*c(b,y,v);case`Date`:return yield*l(b,y,v);case`Function`:return yield*u(b,y,v);case`Import`:return yield*d(b,y,v);case`Integer`:return yield*f(b,y,v);case`Intersect`:return yield*p(b,y,v);case`Iterator`:return yield*m(b,y,v);case`Literal`:return yield*h(b,y,v);case`Never`:return yield*g(b,y,v);case`Not`:return yield*_(b,y,v);case`Null`:return yield*ee(b,y,v);case`Number`:return yield*te(b,y,v);case`Object`:return yield*ne(b,y,v);case`Promise`:return yield*re(b,y,v);case`Record`:return yield*ie(b,y,v);case`Ref`:return yield*ae(b,y,v);case`RegExp`:return yield*oe(b,y,v);case`String`:return yield*se(b,y,v);case`Symbol`:return yield*ce(b,y,v);case`TemplateLiteral`:return yield*le(b,y,v);case`This`:return yield*ue(b,y,v);case`Tuple`:return yield*de(b,y,v);case`Undefined`:return yield*fe(b,y,v);case`Union`:return yield*pe(b,y,v);case`Uint8Array`:return yield*me(b,y,v);case`Unknown`:return yield*he(b,y,v);case`Void`:return yield*ge(b,y,v);default:if(!U2(b[I]))throw new SC(e);return yield*_e(b,y,v)}}let ve={language:`javascript`,functions:new Map,variables:new Map,instances:new Map};function ye(e,t,n,r=!0){return`(${[...v(e,t,n,r)].join(` && `)})`}function be(e){return`check_${yC.Encode(e)}`}function y(e){let t=`local_${ve.variables.size}`;return ve.variables.set(t,`const ${t} = ${e}`),t}function xe(e,t,n,r,i=!0){let[a,o]=[`
`,e=>``.padStart(e,` `)],s=b(`value`,`any`),c=Se(`boolean`),l=[...v(t,n,r,i)].map(e=>`${o(4)}${e}`).join(` &&${a}`);return`function ${e}(${s})${c} {${a}${o(2)}return (${a}${l}${a}${o(2)})\n}`}function b(e,t){return`${e}${ve.language===`typescript`?`: ${t}`:``}`}function Se(e){return ve.language===`typescript`?`: ${e}`:``}function Ce(e,t,n){let r=xe(`check`,e,t,`value`),i=b(`value`,`any`),a=Se(`boolean`),o=[...ve.functions.values()],s=[...ve.variables.values()],c=wv(e.$id)?`return function check(${i})${a} {\n  return ${be(e.$id)}(value)\n}`:`return ${r}`;return[...s,...o,c].join(`
`)}function we(...e){let t={language:`javascript`},[n,r,i]=e.length===2&&_v(e[1])?[e[0],e[1],t]:e.length===2&&!_v(e[1])?[e[0],[],e[1]]:e.length===3?[e[0],e[1],e[2]]:e.length===1?[e[0],[],t]:[null,[],t];if(ve.language=i.language,ve.variables.clear(),ve.functions.clear(),ve.instances.clear(),!j2(n))throw new CC(n);for(let e of r)if(!j2(e))throw new CC(e);return Ce(n,r,i)}e.Code=we,e.Compile=function(e,t=[]){let n=we(e,t,{language:`javascript`}),r=y7(`kind`,`format`,`hash`,n),i=new Map(ve.instances);function a(e,t,n){return!U2(e)||!i.has(t)?!1:G2(e)(i.get(t),n)}function o(e,t){return B2(e)?V2(e)(t):!1}function s(e){return Z7(e)}return new _C(e,t,r(a,o,s),n)}})(TC||={});var EC={};function DC(e,t){e in EC||(EC[e]=t)}var OC=!1;function kC(){OC||(OC=!0,S7(e=>(EC[e.schema[I]]||b7)(e)))}var AC=Symbol.for(`object-shape-tester.shape-identifier`);function jC(e){return MC(e)}function MC(e){if(kC(),PC(e))return e;let t=LC(e),n={$_schema:t,default:t.default};return Object.defineProperties(n,{$_schemaExtraKeys:NC(`$_schemaExtraKeys`,()=>IC(t,!0)),$_schemaNoExtraKeys:NC(`$_schemaNoExtraKeys`,()=>IC(t,!1)),$_compiledSchema:NC(`$_compiledSchema`,()=>TC.Compile(t)),$_compiledSchemaExtraKeys:NC(`$_compiledSchemaExtraKeys`,function(){return TC.Compile(this.$_schemaExtraKeys)}),$_compiledSchemaNoExtraKeys:NC(`$_compiledSchemaNoExtraKeys`,function(){return TC.Compile(this.$_schemaNoExtraKeys)}),runtimeType:{configurable:!1,enumerable:!1,get(){throw Error(`runtimeType cannot be used as a value, it is only for types.`)}},[AC]:{configurable:!1,enumerable:!1,writable:!1,value:!0}}),n}function NC(e,t){return{configurable:!0,enumerable:!0,get(){let n=t.call(this);return Object.defineProperty(this,e,{configurable:!1,enumerable:!0,writable:!1,value:n}),n}}}function PC(e){return A.isObject(e)&&A.hasKey(e,AC)&&!!e[AC]}function FC(e){return A.isObject(e)&&A.hasKey(e,I)}function IC(e,t){let n={...e};if(Array.isArray(e.anyOf)&&(n.anyOf=e.anyOf.map(e=>IC(e,t))),Array.isArray(e.allOf)&&(n.allOf=e.allOf.map(e=>IC(e,t))),FC(e.items)?n.items=IC(e.items,t):Array.isArray(e.items)&&(n.items=e.items.map(e=>IC(e,t))),A.isObject(e.properties)){let r={};Object.entries(e.properties).forEach(([e,n])=>{r[e]=IC(n,t)}),n.properties=r}return n.additionalProperties=t,n}function LC(e){if(FC(e))return e;if(PC(e))return e.$_schema;if(A.isFunction(e))return v7.Function([],v7.Any(),{default:e});if(A.isObject(e)){let t={},n={};return Object.entries(e).forEach(([e,r])=>{let i=LC(r);n[e]=i,t[e]=i.default}),v7.Object(n,{default:t})}if(A.isArray(e))return v7.Array(v7.Union(e.map(e=>LC(e))),{default:[]});if(A.isPrimitive(e)){if(A.isString(e))return v7.String({default:e});if(A.isNumber(e))return v7.Number({default:e});if(A.isBoolean(e))return v7.Boolean({default:e});if(A.isSymbol(e))return v7.Symbol({default:e});if(A.isNull(e))return v7.Null({default:null});if(A.isUndefined(e))return v7.Undefined({default:void 0});if(A.isBigInt(e))return v7.BigInt({default:e});Hc.tsType(e).equals(),Hc.never(`Unexpected primitive shape value type: '${typeof e}'`)}else throw Error(`Invalid shape: ${y(e)}`)}function RC(e,t){let n=Me(e);if(t!=null&&!n.includes(t))throw TypeError(`enumShape default must be a subset of the given enum.`);return MC(v7.Union(n.map(e=>v7.Literal(e)),{default:t??n[0]}))}function zC(e){return A.isSymbol(e)?VC(e):MC(v7.Const(e,{default:e}))}var BC=`ExactSymbol`;function VC(e){return U2(`ExactSymbol`)||W2(BC,(e,t)=>t===e.symbol),DC(BC,({schema:e})=>`Expected symbol ${e.symbol?.description?$l({value:e.symbol.description,wrapper:`'`}):`<unnamed symbol>`}`),MC(v7.Unsafe({[I]:BC,symbol:e,default:e}))}function HC(e,t={}){Ov.ExactOptionalPropertyTypes=!0;let n=MC(e).$_schema,r=t.alsoUndefined?v7.Union([v7.Undefined(),n]):n;return MC(v7.Optional(r))}function UC(...e){let t,n=e.map((e,n)=>{let r=MC(e);return n||(t=r.default),r.$_schema});return MC(v7.Union(n,{default:t}))}function B(e){return HC(UC(void 0,null,e))}function WC(e){let t=MC(e);return MC(v7.Partial(t.$_schema,{default:t.default}))}function GC(e){return UC(e,``,-1,0n,!1,W6(),null,void 0)}var KC=class extends TypeError{errors;failureMessage;name=`ShapeMismatchError`;constructor(e,t){let n=Fe(t,`Shape mismatch:\n${bo(e.map(e=>JC(e)).join(`
`),1)}`);super(n),this.errors=e,this.failureMessage=t}};function qC(e){return e.errors.flatMap(e=>Array.from(e))}function JC(e,t=0){let n=qC(e).map(e=>JC(e,t+1));return[bo([e.path,e.message].filter(A.isTruthy).join(`: `)+(n.length?`:`:``),t),...n].join(`
`)}function YC(e,t,n={}){return ZC(t,n).Check(e)}function XC(e,t,n={},r){if(YC(e,t,n))return;let i=Array.from(ZC(t,n).Errors(e));if(i.length)throw new KC(i,r)}function ZC(e,t){return e=QC(e),t.preventExtraKeys??t.allowExtraKeys===!1?e.$_compiledSchemaNoExtraKeys:e.$_compiledSchemaExtraKeys}function QC(e){return MC(e)}var $C=`recordShape`;function ew({keys:e,values:t,partial:n,additionalProperties:r}){tw();let i=iw(e),a=MC(t);return MC(v7.Unsafe({[I]:$C,keysShape:i,valuesShape:a,isPartial:!!n,additionalProperties:!!r,default:rw({isPartial:!!n,keysShape:i,valuesShape:a})}))}function tw(){U2(`recordShape`)||W2($C,(e,t)=>{if(typeof t!=`object`||!t||Array.isArray(t))return!1;let n=Object.entries(t).every(([t,n])=>{let r=e.additionalProperties||YC(t,e.keysShape),i=YC(n,e.valuesShape);return r&&i}),r=e.isPartial||!nw(e.keysShape,t).length;return n&&r}),DC($C,e=>{let t=e.schema,n=e.value;if(typeof n!=`object`||!n||Array.isArray(n))return`Expected an object`;let r=tl(Object.entries(n),([e])=>e,(e,[n,r])=>!YC(n,t.keysShape)||!YC(r,t.valuesShape)),i=nw(t.keysShape,n);return[r.length?[`Failure at keys`,r.join(`,`)].join(`: `):``,i.length?[`Missing keys`,i.join(`,`)].join(`: `):``].filter(A.isTruthy).join(`
`)})}function nw(e,t){let n=aw(e).filter(e=>A.isPropertyKey(e));return n.length?n.filter(e=>!A.hasKey(t,e)):[]}function rw({keysShape:e,valuesShape:t,isPartial:n}){if(n)return{};{let n=aw(e),r=t.default;return Object.fromEntries(n.map(e=>[e,r]))}}function iw(e){return PC(e)?e:FC(e)?MC(e):A.isObject(e)?RC(e):A.isArray(e)&&A.isLengthAtLeast(e,1)?UC(...e.map(e=>zC(e))):A.isPropertyKey(e)?MC(e):MC(v7.Undefined())}function aw(e){let t=e.$_schema,n=t[I].toLowerCase();return[`const`,`literal`].includes(n)?[t.const]:n===`union`?l(t.anyOf.flatMap(e=>aw(MC(e)))):[`undefined`,`number`,`string`,`symbol`].includes(n)?[]:aw(iw(e.default))}var ow=Symbol.for(`observavir-observable`),sw=MC({listen(e,t){return()=>!1},destroy(){},removeListener(e){return!1}});function cw(e){return A.isObject(e)&&ow in e&&e[ow]===!0&&YC(e,sw)}var lw=class extends eu()(`observable-value-update`){},uw=class extends eu()(`observable-value-resolve`){},dw=class extends eu()(`observable-value-error`){},fw=class extends tu(`observable-destroy`){},pw=class extends tu(`observable-callback-call`){},mw=class extends eu()(`observable-params-update`){};eu()(`observable-interval-run`),eu()(`observable-interval-skip`),eu()(`observable-interval-rate-limited`);var hw=class{[ow]=!0;listenTarget=new ru;value;equalityCheck;listenerMap=new WeakMap;dispatch(...e){return this.listenTarget.dispatch(...e)}removeAllListeners(){return this.listenTarget.removeAllListeners()}getListenerCount(){return this.listenTarget.getListenerCount()}setValue(...e){let t=e[0];if(t===z0)return!1;if(!(e.length===2?e[1]:this.equalityCheck)?.(this.value,t)){let e=this.value;return this.value=t,this.listenTarget.dispatch(new lw({detail:[t,e]})),!0}return!1}listen(e,t){function n(e){return t(...e.detail)}return this.listenerMap.set(t,n),e&&t(this.value,void 0),this.listenTarget.listen(lw,n)}removeListener(e){let t=this.listenerMap.get(e);return!!t&&this.listenTarget.removeListener(lw,t)}destroy(){this.listenTarget.dispatch(new fw),this.listenTarget.destroy()}listenToEvent(e,t,n){return this.listenTarget.listen(e,t,n)}};function gw(e,t){return jc(e,t,(e,t)=>A.isFunction(e)&&A.isFunction(t)?!0:A.strictEquals(e,t))}var _w;(function(e){e.Rejected=`rejected`,e.Waiting=`waiting`,e.Resolved=`resolved`})(_w||={});var vw=class extends hw{equalityCheck;waitingForValueDeferredPromise=new Be;lastSetPromise;lastSetId=ql();value=this.waitingForValueDeferredPromise.promise;lastResolvedValue=void 0;constructor(e={}){super(),this.equalityCheck=`equalityCheck`in e?e.equalityCheck:gw,`defaultValue`in e&&this.setValue(e.defaultValue)}setPromise(e){if(e===this.lastSetPromise)return!1;let t=ql();return this.lastSetId=t,this.lastSetPromise=e,this.waitingForValueDeferredPromise.isSettled&&(this.waitingForValueDeferredPromise=new Be,super.setValue(this.waitingForValueDeferredPromise.promise,A.strictEquals)),e.then(n=>{this.lastSetPromise===e&&this.lastSetId===t&&this.resolveValue(n)}).catch(n=>{if(this.lastSetPromise!==e||this.lastSetId!==t)return;this.waitingForValueDeferredPromise.promise.catch(()=>{});let r=w(n);console.error(r),this.rejectValue(r)}),!0}resolveValue(e){return B0(e)||(e=this.lastResolvedValue),(this.value instanceof Promise?super.setValue(e,A.strictEquals):super.setValue(e))?(this.lastResolvedValue=e,this.lastSetId=ql(),this.waitingForValueDeferredPromise.isSettled||this.waitingForValueDeferredPromise.resolve(e),this.dispatch(new uw({detail:e})),!0):!1}rejectValue(e){this.waitingForValueDeferredPromise.reject(e),super.setValue(e,A.strictEquals),this.dispatch(new dw({detail:e}))}setValue(e){try{return e instanceof Promise?this.setPromise(e):e instanceof Error?(this.rejectValue(e),!0):B0(e)?this.resolveValue(e):!1}catch(e){return this.rejectValue(w(e)),!0}}listen(e,t){return super.listen(e,t)}get resolvedValue(){if(!(this.value instanceof Promise||this.value instanceof Error))return this.value}get settledValue(){if(!(this.value instanceof Promise))return this.value}get promiseValue(){return this.value instanceof Error?Promise.reject(this.value):this.value instanceof Promise?this.value:Promise.resolve(this.value)}get state(){return this.value instanceof Error?_w.Rejected:this.value instanceof Promise?_w.Waiting:_w.Resolved}},yw=class e extends vw{static NotSet=Symbol(`not set`);updateCallback;equalityCheck;get lastParams(){if(this.internalParams!==e.NotSet)return this.internalParams}internalParams;constructor(t={}){super(t),this.equalityCheck=`equalityCheck`in t?t.equalityCheck:gw,this.updateCallback=t.updateCallback,this.internalParams=`defaultParams`in t?t.defaultParams:e.NotSet}updateFromCallback(){if(!this.updateCallback)throw TypeError(`Cannot update value: updateCallback was never set.`);if(this.internalParams===e.NotSet)throw TypeError(`Cannot update value: params were never set.`);try{return this.setValue(this.updateCallback(this.internalParams,this.lastResolvedValue))}catch(e){return this.setValue(w(e))}finally{this.dispatch(new pw)}}updateLastParams(t){try{return this.internalParams===e.NotSet||!this.equalityCheck?.(t,this.internalParams)?(this.internalParams=t,this.dispatch(new mw({detail:this.internalParams})),!0):!1}catch(e){return this.setValue(w(e)),!1}}update(...[e]){return this.updateLastParams(e)?(this.updateFromCallback(),!0):!1}setParams(e){return this.updateLastParams(e)}forceUpdate(...e){return A.isLengthAtLeast(e,1)&&this.updateLastParams(e[0]),this.updateFromCallback()}},bw=class extends hw{value;equalityCheck;constructor(e){super(),this.value=e.defaultValue,this.equalityCheck=`equalityCheck`in e?e.equalityCheck:gw}setValue(e){return super.setValue(e)}listen(e,t){return super.listen(e,t)}removeListener(e){return super.removeListener(e)}},{I:xw}=Rd,Sw=e=>e,Cw=e=>e.strings===void 0,ww=()=>document.createComment(``),Tw=(e,t,n)=>{let r=e._$AA.parentNode,i=t===void 0?e._$AB:t._$AA;if(n===void 0)n=new xw(r.insertBefore(ww(),i),r.insertBefore(ww(),i),e,e.options);else{let t=n._$AB.nextSibling,a=n._$AM,o=a!==e;if(o){let t;n._$AQ?.(e),n._$AM=e,n._$AP!==void 0&&(t=e._$AU)!==a._$AU&&n._$AP(t)}if(t!==i||o){let e=n._$AA;for(;e!==t;){let t=Sw(e).nextSibling;Sw(r).insertBefore(e,i),e=t}}}return n},Ew=(e,t,n=e)=>(e._$AI(t,n),e),Dw={},Ow=(e,t=Dw)=>e._$AH=t,kw=e=>e._$AH,Aw=e=>{e._$AR(),e._$AA.remove()},jw={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Mw=e=>(...t)=>({_$litDirective$:e,values:t}),Nw=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},Pw=(e,t)=>{let n=e._$AN;if(n===void 0)return!1;for(let e of n)e._$AO?.(t,!1),Pw(e,t);return!0},Fw=e=>{let t,n;do{if((t=e._$AM)===void 0)break;n=t._$AN,n.delete(e),e=t}while(n?.size===0)},Iw=e=>{for(let t;t=e._$AM;e=t){let n=t._$AN;if(n===void 0)t._$AN=n=new Set;else if(n.has(e))break;n.add(e),zw(t)}};function Lw(e){this._$AN===void 0?this._$AM=e:(Fw(this),this._$AM=e,Iw(this))}function Rw(e,t=!1,n=0){let r=this._$AH,i=this._$AN;if(i!==void 0&&i.size!==0){if(t){if(Array.isArray(r))for(let e=n;e<r.length;e++)Pw(r[e],!1),Fw(r[e]);else r!=null&&(Pw(r,!1),Fw(r))}else Pw(this,e)}}var zw=e=>{e.type==jw.CHILD&&(e._$AP??=Rw,e._$AQ??=Lw)},Bw=class extends Nw{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,t,n){super._$AT(e,t,n),Iw(this),this.isConnected=e._$AU}_$AO(e,t=!0){e!==this.isConnected&&(this.isConnected=e,e?this.reconnected?.():this.disconnected?.()),t&&(Pw(this,e),Fw(this))}setValue(e){if(Cw(this._$Ct))this._$Ct._$AI(e,this);else{let t=[...this._$Ct._$AH];t[this._$Ci]=e,this._$Ct._$AI(t,this,0)}}disconnected(){}reconnected(){}},Vw={attribute:!0,type:String,converter:Qu,reflect:!1,hasChanged:$u},Hw=(e=Vw,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function Uw(e){return(t,n)=>typeof n==`object`?Hw(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}var Ww=Mw(class extends Nw{constructor(e){if(super(e),e.type!==jw.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return wd}}),Gw=e=>e??M;function*Kw(e,t){let n=typeof t==`function`;if(e!==void 0){let r=-1;for(let i of e)r>-1&&(yield n?t(r):t),r++,yield i}}var qw=class extends Nw{constructor(e){if(super(e),this.it=M,e.type!==jw.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===M||e==null)return this._t=void 0,this.it=e;if(e===wd)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};qw.directiveName=`unsafeHTML`,qw.resultType=1;var Jw=Mw(qw);function Yw(e,t,n){return e?t(e):n?.(e)}var Xw;(function(e){e.Input=`input`,e.State=`state`})(Xw||={});var Zw={[Xw.Input]:`a state`,[Xw.State]:`an input`};function Qw({propertyKey:e,propertyType:t,tagName:n}){let r=n.toLowerCase();return Error(`Cannot set ${t} '${String(e)}' on '${r}'. '${r}' already has ${Zw[t]} property with the same name.`)}function $w(e){return`instanceInputs`in e}function eT(e){return`instanceState`in e}function tT({element:e,inputKey:t}){if(eT(e)&&Object.hasOwn(e.instanceState,t))throw Qw({propertyKey:t,propertyType:Xw.Input,tagName:e.tagName})}function nT({element:e,inputKey:t,value:n}){$w(e)?e.instanceInputs[t]=n:Reflect.set(e,t,n)}function rT({element:e,inputKey:t,value:n}){tT({element:e,inputKey:t}),nT({element:e,inputKey:t,value:n})}function iT(e,t){let n=x(t);n.forEach(t=>{tT({element:e,inputKey:t})}),n.forEach(n=>{nT({element:e,inputKey:n,value:t[n]})}),$w(e)&&x(e.instanceInputs).forEach(n=>{n in t||nT({element:e,inputKey:n,value:void 0})})}function aT(e){return e&&e!==Object.prototype?[...Object.getOwnPropertyNames(e),...aT(Object.getPrototypeOf(e))]:[]}var oT=new Set(typeof HTMLElement>`u`?[]:aT(HTMLElement.prototype).map(e=>e.toLowerCase()));function sT(e){return e===`class`||typeof HTMLElement<`u`&&e in HTMLElement.prototype||oT.has(e.toLowerCase())}function cT({attributeName:e,element:t}){let n=Zl(e);sT(n)||rT({element:t,inputKey:n,value:t.getAttribute(e)??void 0})}function lT({element:e}){e.getAttributeNames().forEach(t=>{cT({attributeName:t,element:e})})}var uT=class extends Vd{hasConnectedInputAttributeObserver=!1;inputAttributeObserver=new MutationObserver(e=>{e.forEach(({attributeName:e})=>{e&&cT({attributeName:e,element:this})})});static assign;static assignedInputs;static tagName;static styles;static render;static InputsType;static StateType;static UpdateStateType;static events;static init;static elementOptions;static hostClasses;static cssVars;static slotNames;static testIds;connectedCallback(){this.hasConnectedInputAttributeObserver||(this.hasConnectedInputAttributeObserver=!0,lT({element:this}),this.inputAttributeObserver.observe(this,{attributes:!0})),super.connectedCallback()}};function dT(e,t,n){if(!t.length&&!n.length)return[...e];let r=t.toReversed();if(!e.length)return r.filter(e=>e.index===0).flatMap(e=>e.values);let i=new Map;r.forEach(t=>{if(t.index>=0&&t.index<e.length){let e=i.get(t.index);e?e.push(...t.values):i.set(t.index,[...t.values])}});let a=new Set(n),o=[];return e.forEach((e,t)=>{let n=i.get(t);n&&o.push(...n),a.has(t)||o.push(e)}),o}function fT(e){return!!e&&(typeof e==`object`||typeof e==`function`)}function pT(e){return fT(e)&&!!e._elementVirIsMinimalDefinitionWithInputs}function mT(e){return fT(e)&&A.isString(e.tagName)&&!!e.tagName}var hT={};function gT(e){return fT(e)&&A.isNumber(e.nodeType)}function _T(e){return tl(e,e=>{if(pT(e))return e.definition;if(mT(e)&&!gT(e))return e.tagInterpolationKey?e.tagInterpolationKey:A.isFunction(e)?e:Qc(hT,e.tagName,()=>({tagName:e.tagName}))},A.isTruthy)}var vT=new WeakMap;function yT(e,t){return _T(t).reduce((e,t)=>e?.nested?.get(t),vT.get(e))?.template}function bT(e,t,n){return ST({map:vT,keys:[e,..._T(t)],valueToSet:n})}function xT(e,t,n){let r=t[n];if(r==null)return{currentKey:void 0,currentTemplateAndNested:void 0,reason:`key at index ${n} not found`};let i=e.get(r);return i?{currentKey:r,currentTemplateAndNested:i,reason:`key and value exists`}:{currentKey:r,currentTemplateAndNested:void 0,reason:`key at index ${n} was not in the map`}}function ST({map:e,keys:t,valueToSet:n,index:r=0}){let{currentTemplateAndNested:i,currentKey:a,reason:o}=xT(e,t,r);if(!a)return{result:!1,reason:o};let s=i??{nested:void 0,template:void 0};if(i||e.set(a,s),r===t.length-1)return s.template=n,{result:!0,reason:`set value at end of keys array`};let c=s.nested??new WeakMap;return s.nested||=c,ST({map:c,keys:t,valueToSet:n,index:r+1})}function CT(e,t,n){let r=yT(e,t),i=r??n();if(!r){let n=bT(e,t,i);if(!n.result)throw Error(`Failed to set template transform: ${n.reason}`)}let a=i.valuesTransform(t),o=a.valueInsertions.length||a.valueIndexDeletions.length?dT(t,a.valueInsertions,a.valueIndexDeletions):t;return{strings:i.templateStrings,values:o}}function wT({inputTemplateStrings:e,inputValues:t,transformValue:n,assertValidString:r}){let i=[],a=[],o=[],s=[];return e.forEach((c,l)=>{let u=i.length-1,d=i[u],f=l-1,p=t[f],m=e.raw[l]??c;r&&r(c);let h=typeof d==`string`?n(d,c,p):void 0;if(!h){i.push(c),a.push(m);return}i[u]=[d,h.replacement].join(``),a[u]=[a[u],h.replacement].join(``),o.push(f);let g=h.getExtraValues,_=g?g(p):[];_.length&&g?(i[u]+=` `,a[u]+=` `,_.forEach((e,t)=>{t&&(i.push(` `),a.push(` `))}),s.push(e=>{let t=e[f],n=g(t);return{index:f,values:n}}),i.push(c),a.push(m)):(i[u]+=c,a[u]+=m)}),{templateStrings:Object.assign([],i,{raw:a}),valuesTransform(e){let t=s.flatMap(t=>t(e));return{valueIndexDeletions:o,valueInsertions:t}}}}function TT(...[e,t,n]){if(mT(n))return{replacement:n.tagName,getExtraValues:void 0}}function ET(e,t){return wT({inputTemplateStrings:e,inputValues:t,transformValue:TT})}function V(e,...t){let n=CT(e,t,()=>ET(e,t));return Ru(n.strings,...n.values)}var DT={allowPolymorphicState:!1,errorHandler:void 0};function OT(){return eu()}function kT(e,t){return t?Object.keys(t).filter(e=>{if(e===``)throw Error(`Got empty string for events key.`);return!0}).reduce((t,n)=>(t[n]=OT()([e,n].join(`-`)),t),{}):{}}function AT(e){return e?Vl(e,e=>e):{}}function jT(e,t){t in e||Uw()(e,t)}function MT(e,t,n){if(!(e in t))throw Error(`Property '${String(e)}' does not exist on '${n.toLowerCase()}'.`)}function NT(e,t){let n=e;function r(n){t&&MT(n,e,e.tagName)}function i(e,t){return r(t),n[t]}function a(t,n,r){if(e.instanceInputs!==s&&Object.hasOwn(e.instanceInputs,n))throw Qw({propertyKey:n,propertyType:Xw.State,tagName:e.tagName});return o(t,n,r)}function o(i,a,o){r(a),t||jT(e,a);let s=n[a],c=e.observablePropertyListenerMap[a];if(s!==o&&cw(s)&&c&&s.removeListener(c),cw(o)){if(c)o.listen(!1,c);else{function t(){e.requestUpdate()}e.observablePropertyListenerMap[a]=t,o.listen(!1,t)}}else cw(s)&&delete e.observablePropertyListenerMap[a];return i[a]=o,n[a]=o,!0}let s=new Proxy({},{get:i,set:a,deleteProperty(e,t){return o(e,t,void 0),Reflect.deleteProperty(e,t)},ownKeys(e){return Reflect.ownKeys(e)},getOwnPropertyDescriptor(e,t){if(t in e)return{value:i(e,t),configurable:!0,enumerable:!0,writable:!0}},has(t,n){return Reflect.has(t,n)||Reflect.has(e,n)}});return s}function PT(e,t){let n=[e,`-`].join(``);t.forEach(t=>{if(!t.startsWith(n))throw Error(`Invalid element string name '${t}' in '${e}': element string names must begin with the element's tag name.`)})}function FT(e,t,n){return n?nl(n,n=>({key:n,value:[e,t,n].join(`-`)}),{useRequired:!0}):{}}function IT(e,t){if(!t)return{};let n=[e,`-`].join(``);return nl(t,t=>({key:t,value:t.startsWith(n)?t:[e,`slot`,t].join(`-`)}),{useRequired:!0})}function LT({hostClassNames:e,cssVars:t,slotNamesMap:n}){return{hostClasses:Vl(e,(e,t)=>({name:j(t),selector:j(`:host(.${t})`)})),cssVars:t,slotNames:Vl(n,(e,t)=>j(t))}}function RT({host:e,hostClassesInit:t,hostClassNames:n,state:r,inputs:i}){t&&x(t).forEach(a=>{let o=t[a],s=n[a];typeof o==`function`&&(o({state:r,inputs:i})?e.classList.add(s):e.classList.remove(s))})}function zT({element:e,eventsMap:t,cssVars:n,slotNamesMap:r,testIdsMap:i}){function a(t){x(t).forEach(n=>{let r=t[n];e.instanceState[n]=r})}return{cssVars:n,slotNames:r,testIds:i,dispatch(t){return e.dispatchEvent(t)},events:t,host:e,inputs:e.instanceInputs,state:e.instanceState,updateState:a}}function BT(...e){return Hc.isEmpty(e),e=>{let t=e;if(!A.isObject(t))throw TypeError(`Cannot define element with non-object init: ${String(t)}`);return VT({...t,options:{...t.options}})}}function VT(e){if(!A.isString(e.tagName))throw TypeError(`Missing valid tagName (expected a string).`);if(!A.isFunction(e.render))throw TypeError(`Failed to define element '${e.tagName}': render is not a function`);let t={...DT,...e.options},n=kT(e.tagName,e.events),r=AT(e.hostClasses);e.hostClasses&&PT(e.tagName,Object.keys(e.hostClasses)),e.cssVars&&PT(e.tagName,Object.keys(e.cssVars));let i=e.cssVars?qd(e.cssVars):{},a=IT(e.tagName,e.slotNames),o=FT(e.tagName,`test-id`,e.testIds),s=typeof e.styles==`function`?e.styles(LT({hostClassNames:r,cssVars:i,slotNamesMap:a})):e.styles||V``,c=e.render;function l(...[e]){return{_elementVirIsMinimalDefinitionWithInputs:!0,definition:u,inputs:e}}let u=class extends uT{static elementOptions=t;static tagName=e.tagName;static styles=s;_lastRenderError=void 0;_internalRenderCount=0;createRenderParams(){return zT({element:this,eventsMap:n,cssVars:i,slotNamesMap:a,testIdsMap:o})}static assign=l;static events=n;static render=c;static hostClasses=r;static cssVars=i;static init=e;static slotNames=a;static testIds=o;static get InstanceType(){throw Error(`'InstanceType' was called on ${e.tagName} as a value but it is only a type.`)}static get InputsType(){throw Error(`'InputsType' was called on ${e.tagName} as a value but it is only a type.`)}static get StateType(){throw Error(`'StateType' was called on ${e.tagName} as a value but it is only a type.`)}static get UpdateStateType(){throw Error(`'UpdateStateType' was called on ${e.tagName} as a value but it is only a type.`)}_initCalled=!1;_stateCalled=!1;_hasRendered=!1;_lastRenderedProps=void 0;runPreRenderCallbacks(t){if(!this._stateCalled&&e.state){this._stateCalled=!0;let n=e.state(t);if(n instanceof Promise)throw TypeError(`state cannot be asynchronous`);x(n).forEach(e=>{jT(this,e),this.instanceState[e]=n[e]})}if(!this._initCalled&&e.init&&(this._initCalled=!0,e.init(t)instanceof Promise))throw TypeError(`init cannot be asynchronous`)}render(){this._internalRenderCount++;try{this._hasRendered=!0;let t=this.createRenderParams();this.runPreRenderCallbacks(t);let n=c(t);if(n instanceof Promise)throw TypeError(`render cannot be asynchronous`);return RT({host:t.host,hostClassesInit:e.hostClasses,hostClassNames:r,state:t.state,inputs:t.inputs}),this._lastRenderedProps={inputs:{...t.inputs},state:{...t.state}},this._lastRenderError=void 0,n}catch(n){let r=Ie(n,`Failed to render ${e.tagName}`);return console.error(r),this._lastRenderError=r,t.errorHandler?.(r),C(r)}}shouldUpdate(e){return this.isConnected&&super.shouldUpdate(e)}connectedCallback(){super.connectedCallback(),this._hasRendered&&(this.runPreRenderCallbacks(this.createRenderParams()),this.requestUpdate())}destroy(){Object.values(this.instanceState).forEach(e=>{A.hasKey(e,`destroy`)&&A.isFunction(e.destroy)&&e.destroy()}),this._initCalled=!1,this._stateCalled=!1}disconnectedCallback(){super.disconnectedCallback();try{if(e.cleanup&&this._hasRendered){let t=this.createRenderParams();if(e.cleanup(t)instanceof Promise)throw TypeError(`cleanup in '${e.tagName}' cannot be asynchronous`)}}finally{this.destroy()}}definition={};assignInputs(e){iT(this,e)}observablePropertyListenerMap={};instanceInputs=NT(this,!1);instanceState=NT(this,!t.allowPolymorphicState);constructor(){super(),this.definition=u}};return Object.defineProperties(u,{name:{value:Zl(e.tagName,{firstLetterCase:Jl.Upper}),writable:!0}}),globalThis.window&&(globalThis.window.customElements.get(e.tagName)?console.warn(`Tried to define custom element '${e.tagName}' but it is already defined.`):globalThis.window.customElements.define(e.tagName,u)),u}var HT=class extends yw{isResolved(){return!(this.value instanceof Promise)&&!(this.value instanceof Error)}isSettled(){return!(this.value instanceof Promise)}isWaiting(){return this.value instanceof Promise}isError(){return this.value instanceof Error}isNotError(){return!(this.value instanceof Error)}};function UT(e){return new HT(e)}var WT=(e,t,n)=>{let r=new Map;for(let i=t;i<=n;i++)r.set(e[i],i);return r},GT=Mw(class extends Nw{constructor(e){if(super(e),e.type!==jw.CHILD)throw Error(`repeat() can only be used in text expressions`)}dt(e,t,n){let r;n===void 0?n=t:t!==void 0&&(r=t);let i=[],a=[],o=0;for(let t of e)i[o]=r?r(t,o):o,a[o]=n(t,o),o++;return{values:a,keys:i}}render(e,t,n){return this.dt(e,t,n).values}update(e,[t,n,r]){let i=kw(e),{values:a,keys:o}=this.dt(t,n,r);if(!Array.isArray(i))return this.ut=o,a;let s=this.ut??=[],c=[],l,u,d=0,f=i.length-1,p=0,m=a.length-1;for(;d<=f&&p<=m;)if(i[d]===null)d++;else if(i[f]===null)f--;else if(s[d]===o[p])c[p]=Ew(i[d],a[p]),d++,p++;else if(s[f]===o[m])c[m]=Ew(i[f],a[m]),f--,m--;else if(s[d]===o[m])c[m]=Ew(i[d],a[m]),Tw(e,c[m+1],i[d]),d++,m--;else if(s[f]===o[p])c[p]=Ew(i[f],a[p]),Tw(e,i[d],i[f]),f--,p++;else if(l===void 0&&(l=WT(o,p,m),u=WT(s,d,f)),l.has(s[d])){if(l.has(s[f])){let t=u.get(o[p]),n=t===void 0?null:i[t];if(n===null){let t=Tw(e,i[d]);Ew(t,a[p]),c[p]=t}else c[p]=Ew(n,a[p]),Tw(e,i[d],n),i[t]=null;p++}else Aw(i[f]),f--}else Aw(i[d]),d++;for(;p<=m;){let t=Tw(e,c[m+1]);Ew(t,a[p]),c[p++]=t}for(;d<=f;){let e=i[d++];e!==null&&Aw(e)}return this.ut=o,Ow(e,c),wd}});function KT(e,t){return JT(e,t),e.element}function qT(e){try{return e.options.host.tagName.toLowerCase()}catch{return}}function JT(e,t){let n=qT(e),r=n?`: in ${n}`:``;if(e.type!==jw.ELEMENT)throw Error(`${t} directive can only be attached directly to an element${r}.`)}function YT(e,t){return Mw(class extends Nw{element;constructor(t){super(t),this.element=Lc.instanceOf(KT(t,e),HTMLElement)}render(...e){return t({params:e,directive:this,element:this.element}),wd}})}var XT=YT(`attributes`,({element:e,params:[t],directive:n})=>{if(!t)return;let r=Qc(n,`allAttributesApplied`,()=>new Set);x(t).forEach(e=>{if(e.toLowerCase()!==e)throw Error(`Cannot assign attribute name with uppercase letters: ${e}`);r.add(e)}),r.forEach(n=>{let r=t[n];r==null||r===!1||r===M?e.removeAttribute(n):r===``||r===!0?e.setAttribute(n,``):e.setAttribute(n,String(r))})});function ZT(e){let t=Mw(class extends Nw{element;constructor(t){super(t),this.element=KT(t,e)}render(t){return this.element.setAttribute(e,t),wd}});return{attributeSelector(t){return`[${e}="${t}"]`},attributeDirective(e){return t(e)},attributeName:e}}function H(e,t){return QT(e,t)}var QT=Mw(class extends Bw{element;lastListenerMetaData;isPartDisconnected=!1;constructor(e){super(e),this.element=KT(e,`listen`)}resetListener(e){this.removeCurrentListener(),this.lastListenerMetaData=e,this.isConnected&&this.addCurrentListener()}addCurrentListener(){this.lastListenerMetaData&&this.element.addEventListener(this.lastListenerMetaData.eventType,this.lastListenerMetaData.listener)}removeCurrentListener(){this.lastListenerMetaData&&this.element.removeEventListener(this.lastListenerMetaData.eventType,this.lastListenerMetaData.listener)}isMidDispatchDisconnect(e){return!this.element.isConnected&&e.composedPath().some(e=>e instanceof Node&&e.isConnected)}createListenerMetaData(e,t){return{eventType:e,callback:t,listener:e=>{if(!this.isPartDisconnected||this.isMidDispatchDisconnect(e))return this.lastListenerMetaData?.callback(e)}}}render(e,t){let n=typeof e==`string`?e:e.type;if(typeof n!=`string`)throw TypeError(`Cannot listen to an event with a name that is not a string. Given event name: '${String(n)}'`);return this.lastListenerMetaData&&this.lastListenerMetaData.eventType===n?this.lastListenerMetaData.callback=t:this.resetListener(this.createListenerMetaData(n,t)),wd}disconnected(){this.isPartDisconnected=!0}reconnected(){this.isPartDisconnected=!1,this.addCurrentListener()}});function $T(e){return H(`keydown`,async t=>{let n=t.code.toLowerCase();(n.includes(`enter`)||n.includes(`return`)||n===`space`)&&(t.stopImmediatePropagation(),t.preventDefault(),await e())})}var eE=`onDomCreated`,tE=Mw(class extends Nw{element;constructor(e){super(e),JT(e,eE)}update(e,[t]){JT(e,eE);let n=e.element;return n!==this.element&&(window.requestAnimationFrame(()=>t(n)),this.element=n),this.render(t)}render(e){}}),nE=`onDomRendered`,rE=Mw(class extends Nw{constructor(e){super(e),JT(e,nE)}update(e,[t]){JT(e,nE);let n=e.element;return window.requestAnimationFrame(()=>t(n)),this.render(t)}render(e){}}),iE=`onResize`,aE=Mw(class extends Bw{element;resizeObserver=new ResizeObserver(e=>{this.element&&this.callback&&oE(this.element,this.callback,e)});callback;constructor(e){super(e),JT(e,iE)}update(e,[t]){JT(e,iE),this.callback=t;let n=e.element;return n!==this.element&&(this.element=n,this.resizeObserver.observe(n)),this.render(t)}render(e){}disconnected(){this.resizeObserver.disconnect()}reconnected(){this.element&&this.resizeObserver.observe(this.element)}});function oE(e,t,n){let r=n[0];if(!r)throw console.error(n),Error(`Resize observation triggered but the first entry was empty.`);t({target:r.target,contentRect:r.contentRect},e)}function sE(e,t,n,r,i={}){let a=i.useLastResolvedValue?e.lastResolvedValue:e.value;return a instanceof Error?r?r(a):C(a):A.isPromiseLike(a)||i.useLastResolvedValue&&a==null&&A.isPromiseLike(e.value)?t:n?n(a):a}function cE(e,t,n){return Yw(e,()=>t,()=>n)}var{attributeDirective:lE,attributeSelector:uE,attributeName:dE}=ZT(`data-test-id`),fE=lE;function pE(e){let{assertInputs:t,transformInputs:n}={assertInputs:e?.assertInputs??(()=>{}),transformInputs:e?.transformInputs??(e=>e)};return(...e)=>r=>{t(r);let i=n(r);if(i.tagName!==r.tagName)throw Error(`transformInputs cannot change tagName: '${r.tagName}' was transformed into '${i.tagName}'.`);return BT(...e)(i)}}function mE(e,t){return t?hE(e,t):hE(void 0,e)}var hE=Mw(class extends Nw{element;constructor(e){super(e),this.element=KT(e,`assign`)}render(e,t){return iT(this.element,t),wd}}),gE=new WeakMap;function _E(e){return Zc(gE,e,()=>e.slice(0,-1).map((t,n)=>{let r=e[n+1];return!!t&&!!r&&xE({lastNewString:t,currentTemplateString:r}).shouldHaveTagNameHere}))}function vE(e,t){let n=_E(e);return n.some((e,n)=>e&&A.isString(t[n]))?t.map((e,t)=>!n[t]||!A.isString(e)?e:{tagName:e,tagInterpolationKey:Qc(hT,e,()=>({tagName:e}))}):t}var yE=/^[\s>/]/,bE=/^\s*>/;function xE({lastNewString:e,currentTemplateString:t}){let n=e.trimEnd(),r=n.endsWith(`<`)&&yE.test(t),i=n.endsWith(`</`)&&bE.test(t);return{isOpeningTag:r,shouldHaveTagNameHere:r||i}}function SE(...[e,t,n]){let r=pT(n)?n.definition:n,{isOpeningTag:i,shouldHaveTagNameHere:a}=xE({lastNewString:e,currentTemplateString:t}),o=mT(r);if(o&&a&&r.tagInterpolationKey)return{replacement:r.tagName,getExtraValues:void 0};if(a&&!o)throw console.error({lastNewString:e,currentTemplateString:t,currentValue:r}),Error(`Got interpolated tag name but found no tag name on the given value: '${r?.tagName||r?.prototype?.constructor?.name||r?.constructor?.name}'`);if(a&&o)return{replacement:r.tagName,getExtraValues(e){let t=pT(e)?e.inputs:void 0;return[i&&t?mE(t):void 0].filter(A.isTruthy)}}}function CE(e){return wT({inputTemplateStrings:e.strings,inputValues:e.values,transformValue:SE})}function U(e,...t){let n=vE(e,t),r=CT(e,n,()=>CE({strings:e,values:n}));return Cd(r.strings,...r.values)}function wE(e){if(`templateString`in e)return e.templateString;let{strings:t,values:n}=e;if(!t?.length&&!n?.length)return``;let r=[...n||[],``];return Gl((t?.length?t:[``]).map((e,t)=>`${e}${TE(e,r[t])}`).join(``))}function TE(e,t){return t==null?e.endsWith(`=`)?`""`:``:A.isObject(t)&&(`templateString`in t||t._$litType$!=null||t._$litDirective$!=null)?wE(t):Array.isArray(t)?t.map(e=>TE(``,e)).join(``):e.endsWith(`=`)?`"${t}"`:String(t)}var EE=qd({"vira-monospace":`monospace`,"vira-font-weight-normal":`normal`,"vira-font-weight-medium":`500`,"vira-font-weight-bold":`600`}),DE=`popover`,OE=Mw(class extends Bw{popoverManager;constructor(e){super(e),JT(e,DE)}update(e,[t,n]){return JT(e,DE),t!==this.popoverManager&&(this.popoverManager?.destroy(),this.popoverManager=t),t.update(Lc.instanceOf(e.element,HTMLElement),n),this.render(t,n)}render(e,t){}disconnected(){this.popoverManager?.close()}reconnected(){this.popoverManager?.applyForcedState()}}),kE;(function(e){e.a98=`a98`,e.cubehelix=`cubehelix`,e.dlab=`dlab`,e.dlch=`dlch`,e.hsi=`hsi`,e.hsl=`hsl`,e.hsv=`hsv`,e.hwb=`hwb`,e.itp=`itp`,e.jab=`jab`,e.jch=`jch`,e.lab=`lab`,e.lab65=`lab65`,e.lch=`lch`,e.lch65=`lch65`,e.lchuv=`lchuv`,e.lrgb=`lrgb`,e.luv=`luv`,e.okhsl=`okhsl`,e.okhsv=`okhsv`,e.oklab=`oklab`,e.oklch=`oklch`,e.p3=`p3`,e.prophoto=`prophoto`,e.rec2020=`rec2020`,e.rgb=`rgb`,e.xyb=`xyb`,e.xyz50=`xyz50`,e.xyz65=`xyz65`,e.yiq=`yiq`})(kE||={});var AE={rgb:{coords:{r:{min:0,max:255,factor:255},g:{min:0,max:255,factor:255},b:{min:0,max:255,factor:255}},colorSpace:`rgb`},hex:{coords:{r:{min:0,max:255,factor:255,radix:16,radixPad:2},g:{min:0,max:255,factor:255,radix:16,radixPad:2},b:{min:0,max:255,factor:255,radix:16,radixPad:2}},conversionFormat:kE.rgb,rawSyntax:`hexString`,colorSpace:`rgb`},hsl:{coords:{h:{min:0,max:360},s:{min:0,max:100,factor:100,digits:1},l:{min:0,max:100,factor:100,digits:1}},colorSpace:`rgb`},hwb:{coords:{h:{min:0,max:360},w:{min:0,max:100,factor:100,digits:1},b:{min:0,max:100,factor:100,digits:1}},colorSpace:`rgb`},lab:{coords:{l:{min:0,max:100,digits:1},a:{min:-128,max:127},b:{min:-128,max:127}},colorSpace:`lab`},lch:{coords:{l:{min:0,max:100,digits:1},c:{min:0,max:230},h:{min:0,max:360}},colorSpace:`lab`},oklab:{coords:{l:{min:0,max:1,digits:3},a:{min:-.5,max:.5,digits:3},b:{min:-.5,max:.5,digits:3}},colorSpace:`oklab`},oklch:{coords:{l:{min:0,max:1,digits:3},c:{min:0,max:.4,digits:3},h:{min:0,max:360,digits:1}},colorSpace:`oklab`}},jE=Vl(AE,e=>e),ME={...jE,name:`name`,hexString:`hexString`},NE=Vl(AE,(e,t)=>{let n=A.isEnumValue(e,kE)&&A.isEnumValue(e,jE)?e:`conversionFormat`in t&&t.conversionFormat&&A.isEnumValue(t.conversionFormat,kE)&&A.isEnumValue(t.conversionFormat,jE)?t.conversionFormat:void 0;return Hc.isTruthy(n,`Invalid conversion format for color format '${e}' ${y(t)}.`),{...t,colorFormat:e,conversionFormat:n,rawSyntax:Lc.isEnumValue(`rawSyntax`in t&&t.rawSyntax?t.rawSyntax:e,ME)}});nl(Wl(AE),e=>({key:e.colorSpace,value:e.colorSpace}),{useRequired:!0}),$c(NE).reduce((e,[t,n])=>(Qc(e,n.colorSpace,()=>({}))[t]=n,e),{});function PE(e){return e.startsWith(`rgb`)?ME.rgb:e.startsWith(`hsl`)?ME.hsl:e.startsWith(`hwb`)?ME.hwb:e.startsWith(`oklab`)?ME.oklab:e.startsWith(`oklch`)?ME.oklch:e.startsWith(`lab`)?ME.lab:e.startsWith(`lch`)?ME.lch:e.startsWith(`#`)?ME.hexString:ME.name}var FE={aliceblue:[240,248,255],antiquewhite:[250,235,215],aqua:[0,255,255],aquamarine:[127,255,212],azure:[240,255,255],beige:[245,245,220],bisque:[255,228,196],black:[0,0,0],blanchedalmond:[255,235,205],blue:[0,0,255],blueviolet:[138,43,226],brown:[165,42,42],burlywood:[222,184,135],cadetblue:[95,158,160],chartreuse:[127,255,0],chocolate:[210,105,30],coral:[255,127,80],cornflowerblue:[100,149,237],cornsilk:[255,248,220],crimson:[220,20,60],cyan:[0,255,255],darkblue:[0,0,139],darkcyan:[0,139,139],darkgoldenrod:[184,134,11],darkgray:[169,169,169],darkgreen:[0,100,0],darkgrey:[169,169,169],darkkhaki:[189,183,107],darkmagenta:[139,0,139],darkolivegreen:[85,107,47],darkorange:[255,140,0],darkorchid:[153,50,204],darkred:[139,0,0],darksalmon:[233,150,122],darkseagreen:[143,188,143],darkslateblue:[72,61,139],darkslategray:[47,79,79],darkslategrey:[47,79,79],darkturquoise:[0,206,209],darkviolet:[148,0,211],deeppink:[255,20,147],deepskyblue:[0,191,255],dimgray:[105,105,105],dimgrey:[105,105,105],dodgerblue:[30,144,255],firebrick:[178,34,34],floralwhite:[255,250,240],forestgreen:[34,139,34],fuchsia:[255,0,255],gainsboro:[220,220,220],ghostwhite:[248,248,255],gold:[255,215,0],goldenrod:[218,165,32],gray:[128,128,128],green:[0,128,0],greenyellow:[173,255,47],grey:[128,128,128],honeydew:[240,255,240],hotpink:[255,105,180],indianred:[205,92,92],indigo:[75,0,130],ivory:[255,255,240],khaki:[240,230,140],lavender:[230,230,250],lavenderblush:[255,240,245],lawngreen:[124,252,0],lemonchiffon:[255,250,205],lightblue:[173,216,230],lightcoral:[240,128,128],lightcyan:[224,255,255],lightgoldenrodyellow:[250,250,210],lightgray:[211,211,211],lightgreen:[144,238,144],lightgrey:[211,211,211],lightpink:[255,182,193],lightsalmon:[255,160,122],lightseagreen:[32,178,170],lightskyblue:[135,206,250],lightslategray:[119,136,153],lightslategrey:[119,136,153],lightsteelblue:[176,196,222],lightyellow:[255,255,224],lime:[0,255,0],limegreen:[50,205,50],linen:[250,240,230],magenta:[255,0,255],maroon:[128,0,0],mediumaquamarine:[102,205,170],mediumblue:[0,0,205],mediumorchid:[186,85,211],mediumpurple:[147,112,219],mediumseagreen:[60,179,113],mediumslateblue:[123,104,238],mediumspringgreen:[0,250,154],mediumturquoise:[72,209,204],mediumvioletred:[199,21,133],midnightblue:[25,25,112],mintcream:[245,255,250],mistyrose:[255,228,225],moccasin:[255,228,181],navajowhite:[255,222,173],navy:[0,0,128],oldlace:[253,245,230],olive:[128,128,0],olivedrab:[107,142,35],orange:[255,165,0],orangered:[255,69,0],orchid:[218,112,214],palegoldenrod:[238,232,170],palegreen:[152,251,152],paleturquoise:[175,238,238],palevioletred:[219,112,147],papayawhip:[255,239,213],peachpuff:[255,218,185],peru:[205,133,63],pink:[255,192,203],plum:[221,160,221],powderblue:[176,224,230],purple:[128,0,128],rebeccapurple:[102,51,153],red:[255,0,0],rosybrown:[188,143,143],royalblue:[65,105,225],saddlebrown:[139,69,19],salmon:[250,128,114],sandybrown:[244,164,96],seagreen:[46,139,87],seashell:[255,245,238],sienna:[160,82,45],silver:[192,192,192],skyblue:[135,206,235],slateblue:[106,90,205],slategray:[112,128,144],slategrey:[112,128,144],snow:[255,250,250],springgreen:[0,255,127],steelblue:[70,130,180],tan:[210,180,140],teal:[0,128,128],thistle:[216,191,216],tomato:[255,99,71],turquoise:[64,224,208],violet:[238,130,238],wheat:[245,222,179],white:[255,255,255],whitesmoke:[245,245,245],yellow:[255,255,0],yellowgreen:[154,205,50]};for(let e in FE)Object.freeze(FE[e]);var IE=Object.freeze(FE),LE=Object.keys(IE).reduce((e,t)=>t.length>e.length?t:e),RE=Hl(Vl(IE,(e,t)=>tl(Object.entries(IE),([e])=>e,(n,[,r])=>n!==e&&A.deepEquals(r,t))),(e,t)=>!!t.length),zE=Object.entries(RE).reduce((e,t)=>{let n=[e[0],...e[1]].join(`, `);return[t[0],...t[1]].join(`, `).length>n.length?t:e}).reduce((e,t)=>A.isArray(t)?[...e,...t]:[...e,t],[]),BE=Math.max(LE.length,zE.length+(zE.length-1)*2),VE=(e,t)=>Math.round(e*(t=10**t))/t;((e=4)=>t=>typeof t==`number`?VE(t,e):t)(2);var HE=e=>Math.max(0,Math.min(1,e||0)),UE=e=>Math.round(HE(e)*255),WE=i(`rgb`);i(`hsl`);var GE=e=>{if(e===void 0)return;let t=UE(e.r),n=UE(e.g),r=UE(e.b);return`#`+(1<<24|t<<16|n<<8|r).toString(16).slice(1)},KE=e=>GE(WE(e));i(`rgb`);var qE=e=>{let t={mode:e.mode,r:Math.max(0,Math.min(e.r===void 0?0:e.r,1)),g:Math.max(0,Math.min(e.g===void 0?0:e.g,1)),b:Math.max(0,Math.min(e.b===void 0?0:e.b,1))};return e.alpha!==void 0&&(t.alpha=e.alpha),t},JE=e=>e!==void 0&&(e.r===void 0||e.r>=0&&e.r<=1)&&(e.g===void 0||e.g>=0&&e.g<=1)&&(e.b===void 0||e.b>=0&&e.b<=1);function YE(e=`rgb`){let{gamut:t}=o(e);if(!t)return e=>!0;let n=i(typeof t==`string`?t:e);return e=>JE(n(e))}function XE(e=`rgb`){let{gamut:t}=o(e);if(!t)return e=>r(e);let n=typeof t==`string`?t:e,a=i(n),s=YE(n);return e=>{let t=r(e);if(!t)return;let n=a(t);if(s(n))return t;let o=qE(n);return t.mode===o.mode?o:i(t.mode)(o)}}var ZE=s(`rgb`),QE=class e{constructor(e){this.set(e)}static isValidColorString(t){try{return new e(t),!0}catch{return!1}}static isColor(t){return t instanceof e}static deserialize(t){let n=JSON.parse(t),r=new e(n.hexString);return $c(n).forEach(([e,t])=>{e===`originalColorSyntax`?r.originalColorSyntax=Lc.isEnumValue(t,ME,`Cannot deserialize: invalid color syntax.`):r._allColors[e]=t}),r}getRgbDistance(e){return ZE(this.internalColor,e)}getClosestNamedColor(){return x(IE).reduce((e,t)=>{let n=this.getRgbDistance(t);return n<e.distance?{distance:n,name:t}:e},{name:``,distance:1/0}).name}toString(){return this.toCss()[this.originalColorSyntax]}originalColorSyntax=ME.hex;internalColor=Lc.isDefined(a(`black`));_allColors={names:[`black`],[ME.name]:`black`,hexString:`#000000`,[ME.hex]:{r:0,g:0,b:0},[ME.rgb]:{r:0,g:0,b:0},[ME.hsl]:{h:0,s:0,l:0},[ME.hwb]:{h:0,w:0,b:0},[ME.lab]:{l:0,a:0,b:0},[ME.lch]:{l:0,c:0,h:0},[ME.oklab]:{l:0,a:0,b:0},[ME.oklch]:{l:0,c:0,h:0}};clone(){return e.deserialize(this.serialize())}setByString(e){let t=a(e);if(!t)throw Error(`Unable to parse invalid color string: '${e}'`);this.originalColorSyntax=PE(e),this.internalColor=t,this.pullFromInternalColor()}set(e){if(A.isString(e))return this.setByString(e);if(Hc.isLengthExactly(Object.keys(e),1,`Cannot set multiple color formats at once: got '${Ql(Object.keys(e))}'`),e.hexString||e.name)this.setByString(e.hexString||e.name);else{let[t,n]=Lc.isDefined($c(e)[0]),r=NE[t],i=Object.values(Vl(r.coords,e=>{let i=n[e],a=r.coords[Lc.isKeyOf(e,r.coords)],o=i!=null&&i>=a.min&&i<=a.max?n[e]:this[t][e];return Lc.isDefined(o)}));this.setByString(`${r.conversionFormat}(${i.join(` `)})`)}}pullFromInternalColor(){Me(jE).forEach(e=>{let t=NE[e],n=t.conversionFormat,r=A.isKeyOf(this.internalColor.mode,NE)?NE[this.internalColor.mode]:void 0,a=XE(t.colorSpace===r?.colorSpace?n:`rgb`)(i(n)(this.internalColor));a||Hc.never(`Failed to convert color '${JSON.stringify(this.internalColor)}' to '${e}'.`),x(this[e]).forEach(n=>{let r=a[n],i=t.coords[Lc.isKeyOf(n,t.coords)];r!=null&&(this._allColors[e][n]=Fl((r||0)*(i.factor||1),{digits:i.digits||0}))})}),this._allColors.hexString=KE(this.internalColor),this._allColors.names=$E(this.rgb),this._allColors[ME.name]=this._allColors.names[0]||``}serialize(){return JSON.stringify({...this.allColors,originalColorSyntax:this.originalColorSyntax})}get allColors(){return cl(this._allColors)}toFormattedStrings(){return{...Vl(NE,e=>Object.values(this[e]).map(e=>String(e).padStart(6,` `)).join(` `)),names:this.names.join(`, `).padEnd(BE,` `),[ME.name]:(this.names[0]||``).padEnd(BE,` `),[ME.hexString]:this[ME.hexString]}}toCss(){return{...Vl(NE,e=>`${e}(${Object.values(this[e]).join(` `)})`),[ME.hexString]:this[ME.hexString],[ME.name]:this.names[0]||``}}get names(){return cl(this._allColors.names)}get name(){return this._allColors.names[0]||``}get hexString(){return this._allColors[ME.hexString]}get hex(){return cl(this._allColors[ME.hex])}get rgb(){return cl(this._allColors[ME.rgb])}get hsl(){return cl(this._allColors[ME.hsl])}get hwb(){return cl(this._allColors[ME.hwb])}get lab(){return cl(this._allColors[ME.lab])}get lch(){return cl(this._allColors[ME.lch])}get oklab(){return cl(this._allColors[ME.oklab])}get oklch(){return cl(this._allColors[ME.oklch])}};function $E(e){return tl($c(IE),([e])=>e,(t,[,n])=>A.deepEquals(n,[e.r,e.g,e.b]))}function eD(e){return V`
        color: ${e.foreground.value};
        background-color: ${e.background.value};
    `}var tD={Thin:100,ExtraLight:200,Light:300,Normal:400,Medium:500,SemiBold:600,Bold:700,ExtraBold:800,Heavy:900};Vl(tD,e=>e),Object.fromEntries(Object.entries(tD).map(([e,t])=>[t,e]));var W;(function(e){e.SmallBodyText=`small-body`,e.BodyText=`body`,e.NonBodyText=`non-body`,e.Header=`header`,e.Placeholder=`placeholder`,e.Decoration=`decoration`,e.Invisible=`invisible`})(W||={}),W.SmallBodyText,W.BodyText,W.NonBodyText,W.Header,W.Placeholder,W.Decoration,W.Invisible,W.SmallBodyText,W.BodyText,W.NonBodyText,W.Header,W.Placeholder,W.Decoration,W.Invisible;var nD=[{min:90,name:W.SmallBodyText,description:`Perfect for all sizes of text, even small body text.`,apcaName:`small body text only`,apcaDescription:`Preferred level for fluent text and columns of body text with a font no smaller than 18px/weight 300 or 14px/weight 400 (normal), or non-body text with a font no smaller than 12px. Also a recommended minimum for extremely thin fonts with a minimum of 24px at weight 200. Lc 90 is a suggested maximum for very large and bold fonts (greater than 36px bold), and large areas of color.`},{min:75,name:W.BodyText,description:`Good for regular body text and anything larger.`,apcaName:`body text okay`,apcaDescription:`The minimum level for columns of body text with a font no smaller than 24px/300 weight, 18px/400, 16px/500 and 14px/700. This level may be used with non-body text with a font no smaller than 15px/400. Also, Lc 75 should be considered a minimum for larger for any larger text where readability is important.`},{min:60,name:W.NonBodyText,description:`Good for legible non-body text and anything larger.`,apcaName:`fluent text only`,apcaDescription:`The minimum level recommended for content text that is not body, column, or block text. In other words, text you want people to read. The minimums: no smaller than 48px/200, 36px/300, 24px normal weight (400), 21px/500, 18px/600, 16px/700 (bold). These values based on the reference font Helvetica. To use these sizes as body text, add Lc 15 to the minimum contrast.`},{min:45,name:W.Header,description:`Okay for large or headline text.`,apcaName:`large & sub-fluent text`,apcaDescription:`The minimum for larger, heavier text (36px normal weight or 24px bold) such as headlines, and large text that should be fluently readable but is not body text. This is also the minimum for pictograms with fine details, or smaller outline icons, , no less than 4px in its smallest dimension.`},{min:30,name:W.Placeholder,description:`Okay for disabled or placeholder text, copyright lines, icons, or non-text elements.`,apcaName:`spot & non text only`,apcaDescription:`The absolute minimum for any text not listed above, which means non-content text considered as "spot readable". This includes placeholder text and disabled element text, and some non-content like a copyright bug. This is also the minimum for large/solid semantic & understandable non-text elements such as "mostly solid" icons or pictograms, no less than 10px in its smallest dimension.`},{min:15,name:W.Decoration,description:`Only okay for decorations like graphics, borders, dividers, etc. Do not use for any text.`,apcaName:`no text usage`,apcaDescription:`The absolute minimum for any non-text that needs to be discernible and differentiable, but does not apply to semantic non-text such as icons, and is no less than 15px in its smallest dimension. This may include dividers, and in some cases large buttons or thick focus visible outlines, but does not include fine details which have a higher minimum. Designers should treat anything below this level as invisible, as it will not be visible for many users. This minimum level should be avoided for any items important to the use, understanding, or interaction of the site.`},{min:0,name:W.Invisible,description:`Effectively invisible for users.`,apcaName:`invisible`,apcaDescription:`This should be treated as invisible.`}];nl(nD,e=>({key:e.min,value:e})),nl(nD,e=>({key:e.name,value:e}));function rD(e){return A.isPrimitive(e)||e instanceof Lu?String(e):e.default}function iD(e,t,n,r){let i=`${n.prefix}-default-fg`,a=`${n.prefix}-default-bg`;if(A.isPrimitive(t)||t instanceof Lu)return t;if(`refDefaultBackground`in t)return`var(--${a}, ${rD(n.background)})`;if(`refDefaultForeground`in t)return`var(--${i}, ${rD(n.foreground)})`;if(`refBackground`in t||`refForeground`in t){let o=A.hasKey(t,`refBackground`)?`refBackground`:A.hasKey(t,`refForeground`)?`refForeground`:void 0,s=o&&A.hasKey(t,o)?t[o]:void 0,c=o===`refBackground`?`background`:`foreground`,l=s&&r[s];if(!l)throw Error(`Color theme ${o} reference '${s}' does not exist. (Referenced from '${e}'.)`);let u=l[c]||(c===`foreground`?iD(i,n.foreground,n,r):iD(a,n.background,n,r));return`var(--${s}-${c===`foreground`?`fg`:`bg`}, ${iD(s,u,n,r)})`}return t.value}var aD=`theme-default`;function oD(e,t){try{if(`theme-default`in t)throw Error(`Cannot define theme color by name '${aD}', it is used internally.`);let n=`${e.prefix}-default-fg`,r=`${e.prefix}-default-bg`,i=`${e.prefix}-default-inverse-fg`,a=`${e.prefix}-default-inverse-bg`,o=qd({[n]:iD(n,e.foreground,e,t),[r]:iD(r,e.background,e,t),[i]:iD(i,e.background,e,t),[a]:iD(a,e.foreground,e,t)}),s=qd($c(t).reduce((i,[a,s])=>{let c=sD(a),l=s.foreground?iD([a,`foreground`].join(` `),s.foreground,e,t):`var(${o[n].name}, ${o[n].default})`,u=s.background?iD([a,`background`].join(` `),s.background,e,t):`var(${o[r].name}, ${o[r].default})`;return i[c.foreground]=l,i[c.background]=u,i[c.foregroundInverse]=`var(--${c.background}, ${u})`,i[c.backgroundInverse]=`var(--${c.foreground}, ${l})`,i},{})),c={},l={};$c(t).forEach(([e,t])=>{Hc.isString(e);let n=sD(e),r=s[n.foreground],i=s[n.background],a=s[n.foregroundInverse],o=s[n.backgroundInverse];Hc.isDefined(r),Hc.isDefined(i),Hc.isDefined(a),Hc.isDefined(o),c[e]={foreground:r,background:i,init:t,name:e},l[e]={foreground:a,background:o,init:t,name:e}});let u={foreground:o[n],background:o[r],init:e,name:aD},d={...u,foreground:o[i],background:o[a]};return{colors:{[aD]:u,...c},inverse:{[aD]:d,...l},init:{colors:t,default:e},prefix:e.prefix}}catch(e){throw globalThis.setTimeout(()=>Pl.error(e)),e}}function sD(e){return{foreground:[e,`fg`].join(`-`),background:[e,`bg`].join(`-`),foregroundInverse:[e,`inverse`,`fg`].join(`-`),backgroundInverse:[e,`inverse`,`bg`].join(`-`)}}var G=qd({"vira-red-50":`#FEF4F3`,"vira-red-100":`#FEE9E7`,"vira-red-150":`#FEDEDB`,"vira-red-200":`#FDD3D0`,"vira-red-250":`#FDC3BF`,"vira-red-300":`#FCB3AD`,"vira-red-350":`#F9968C`,"vira-red-400":`#F4776A`,"vira-red-450":`#F15549`,"vira-red-500":`#EC221F`,"vira-red-550":`#D61916`,"vira-red-600":`#C00F0C`,"vira-red-650":`#A80D0B`,"vira-red-700":`#900B09`,"vira-red-750":`#7C0A08`,"vira-red-800":`#690807`,"vira-red-850":`#5B0A09`,"vira-red-900":`#4D0B0A`,"vira-red-950":`#3E0806`,"vira-red-1000":`#300603`,"vira-yellow-50":`#FDFDFC`,"vira-yellow-100":`#FFFBEB`,"vira-yellow-150":`#FFF6D7`,"vira-yellow-200":`#FFF1C2`,"vira-yellow-250":`#FFEDB3`,"vira-yellow-300":`#FFE8A3`,"vira-yellow-350":`#F3D172`,"vira-yellow-400":`#E8B931`,"vira-yellow-450":`#E7AD1E`,"vira-yellow-500":`#E5A000`,"vira-yellow-550":`#D38400`,"vira-yellow-600":`#BF6A02`,"vira-yellow-650":`#AB5D02`,"vira-yellow-700":`#975102`,"vira-yellow-750":`#7F3E03`,"vira-yellow-800":`#682D03`,"vira-yellow-850":`#5D2903`,"vira-yellow-900":`#522504`,"vira-yellow-950":`#492002`,"vira-yellow-1000":`#401B01`,"vira-green-50":`#F6FFF7`,"vira-green-100":`#EBFFEE`,"vira-green-150":`#DDFBE1`,"vira-green-200":`#CFF7D3`,"vira-green-250":`#C0F5CC`,"vira-green-300":`#AFF4C6`,"vira-green-350":`#9AEAB5`,"vira-green-400":`#85E0A3`,"vira-green-450":`#58C780`,"vira-green-500":`#14AE5C`,"vira-green-550":`#0AA357`,"vira-green-600":`#009951`,"vira-green-650":`#008C4A`,"vira-green-700":`#008043`,"vira-green-750":`#016A38`,"vira-green-800":`#02542D`,"vira-green-850":`#024A28`,"vira-green-900":`#024023`,"vira-green-950":`#04361F`,"vira-green-1000":`#062D1B`,"vira-teal-50":`#F2FEFC`,"vira-teal-100":`#E4FEF9`,"vira-teal-150":`#D2FAF4`,"vira-teal-200":`#C1F8F1`,"vira-teal-250":`#ADF2EA`,"vira-teal-300":`#97ECE4`,"vira-teal-350":`#7CE3DB`,"vira-teal-400":`#5ED9D2`,"vira-teal-450":`#23BFBA`,"vira-teal-500":`#00A9A5`,"vira-teal-550":`#009F9C`,"vira-teal-600":`#009592`,"vira-teal-650":`#008A88`,"vira-teal-700":`#007F7D`,"vira-teal-750":`#006C6B`,"vira-teal-800":`#005958`,"vira-teal-850":`#004C4B`,"vira-teal-900":`#003F3E`,"vira-teal-950":`#003635`,"vira-teal-1000":`#002D2C`,"vira-blue-50":`#F8FAFE`,"vira-blue-100":`#F1F6FD`,"vira-blue-150":`#E9F1FC`,"vira-blue-200":`#E1EBFA`,"vira-blue-250":`#D0E0F8`,"vira-blue-300":`#C0D4F5`,"vira-blue-350":`#AFC9F3`,"vira-blue-400":`#9EBEF1`,"vira-blue-450":`#70A0EE`,"vira-blue-500":`#3F81EA`,"vira-blue-550":`#3879E0`,"vira-blue-600":`#3271D7`,"vira-blue-650":`#2E69C8`,"vira-blue-700":`#2A61BA`,"vira-blue-750":`#2655A2`,"vira-blue-800":`#224A8A`,"vira-blue-850":`#1D3D70`,"vira-blue-900":`#183057`,"vira-blue-950":`#172A4B`,"vira-blue-1000":`#15253F`,"vira-brand-50":`#F8FAFE`,"vira-brand-100":`#F1F6FD`,"vira-brand-150":`#E9F1FC`,"vira-brand-200":`#E1EBFA`,"vira-brand-250":`#D0E0F8`,"vira-brand-300":`#C0D4F5`,"vira-brand-350":`#AFC9F3`,"vira-brand-400":`#9EBEF1`,"vira-brand-450":`#70A0EE`,"vira-brand-500":`#3F81EA`,"vira-brand-550":`#3879E0`,"vira-brand-600":`#3271D7`,"vira-brand-650":`#2E69C8`,"vira-brand-700":`#2A61BA`,"vira-brand-750":`#2655A2`,"vira-brand-800":`#224A8A`,"vira-brand-850":`#1D3D70`,"vira-brand-900":`#183057`,"vira-brand-950":`#172A4B`,"vira-brand-1000":`#15253F`,"vira-purple-50":`#F7F4FC`,"vira-purple-100":`#F1E8FE`,"vira-purple-150":`#E8DAFE`,"vira-purple-200":`#E0CBFD`,"vira-purple-250":`#D4B6FC`,"vira-purple-300":`#C8A1FB`,"vira-purple-350":`#BA88FA`,"vira-purple-400":`#AC6EF8`,"vira-purple-450":`#9B56F7`,"vira-purple-500":`#8A38F5`,"vira-purple-550":`#7F2DEB`,"vira-purple-600":`#7420E0`,"vira-purple-650":`#6B1CCC`,"vira-purple-700":`#6118B8`,"vira-purple-750":`#5716A4`,"vira-purple-800":`#4D1491`,"vira-purple-850":`#42127D`,"vira-purple-900":`#381069`,"vira-purple-950":`#300D5B`,"vira-purple-1000":`#290B4D`,"vira-pink-50":`#FDF8FD`,"vira-pink-100":`#FCF1FD`,"vira-pink-150":`#FBE9FC`,"vira-pink-200":`#FAE1FA`,"vira-pink-250":`#F7D1F5`,"vira-pink-300":`#F5C0EF`,"vira-pink-350":`#F3AFE6`,"vira-pink-400":`#F19EDC`,"vira-pink-450":`#EE74CC`,"vira-pink-500":`#EA3FB8`,"vira-pink-550":`#E039B0`,"vira-pink-600":`#D732A8`,"vira-pink-650":`#C82E9D`,"vira-pink-700":`#BA2A92`,"vira-pink-750":`#A22680`,"vira-pink-800":`#8A226F`,"vira-pink-850":`#701D5D`,"vira-pink-900":`#57184A`,"vira-pink-950":`#4B1740`,"vira-pink-1000":`#3F1536`,"vira-grey-50":`#FAFAFA`,"vira-grey-100":`#F5F5F5`,"vira-grey-150":`#EDEDED`,"vira-grey-200":`#E6E6E6`,"vira-grey-250":`#DFDFDF`,"vira-grey-300":`#D9D9D9`,"vira-grey-350":`#C6C6C6`,"vira-grey-400":`#B3B3B3`,"vira-grey-450":`#939393`,"vira-grey-500":`#757575`,"vira-grey-550":`#5C5C5C`,"vira-grey-600":`#444444`,"vira-grey-650":`#3E3E3E`,"vira-grey-700":`#383838`,"vira-grey-750":`#323232`,"vira-grey-800":`#2C2C2C`,"vira-grey-850":`#252525`,"vira-grey-900":`#1E1E1E`,"vira-grey-950":`#171717`,"vira-grey-1000":`#111111`,"vira-tan-50":`#F9FAF9`,"vira-tan-100":`#F5F5F3`,"vira-tan-150":`#F2EFEA`,"vira-tan-200":`#ECE9E4`,"vira-tan-250":`#E2DDD6`,"vira-tan-300":`#D7D1C7`,"vira-tan-350":`#CEC5B7`,"vira-tan-400":`#C6B9A8`,"vira-tan-450":`#AD9E8B`,"vira-tan-500":`#95856D`,"vira-tan-550":`#917D62`,"vira-tan-600":`#8D755A`,"vira-tan-650":`#836B51`,"vira-tan-700":`#786045`,"vira-tan-750":`#675039`,"vira-tan-800":`#574029`,"vira-tan-850":`#4B3826`,"vira-tan-900":`#412E1E`,"vira-tan-950":`#37291E`,"vira-tan-1000":`#2F2419`});function cD({originalTheme:e,layerKey:t,themeColor:n,override:r,overrideValues:i}){let a=r?.[t];a&&(i[String(n[t].name)]=String(iD(t,a,e.init.default,e.init.colors)))}function lD(e,t,{defaultOverride:n,colorOverrides:r}){let i={};n&&x(n).forEach(t=>{cD({originalTheme:e,layerKey:t,override:n,themeColor:e.colors[aD],overrideValues:i})});let a={};r&&$c(r).forEach(([t,n])=>{let r=e.colors[t];if(!r)throw Error(`Override color name '${t}' does not exist in the theme being overridden.`);cD({originalTheme:e,layerKey:`foreground`,override:n,themeColor:r,overrideValues:a}),cD({originalTheme:e,layerKey:`background`,override:n,themeColor:r,overrideValues:a})});let o=Vl(e.init.colors,(e,t)=>{let n=r?.[e];return{...t,...n}}),s=oD({...e.init.default,...n},o);return{name:t,overrides:{...i,...a},originalTheme:e,asTheme:s}}var K=oD({foreground:`black`,background:`#FFFFFF`,prefix:`vira`},{"vira-red-foreground-highest-contrast":{foreground:G[`vira-red-1000`]},"vira-red-foreground-small-body":{foreground:G[`vira-red-800`]},"vira-red-foreground-body":{foreground:G[`vira-red-600`]},"vira-red-foreground-non-body":{foreground:G[`vira-red-500`]},"vira-red-foreground-header":{foreground:G[`vira-red-400`]},"vira-red-foreground-placeholder":{foreground:G[`vira-red-300`]},"vira-red-foreground-decoration":{foreground:G[`vira-red-200`]},"vira-red-foreground-invisible":{foreground:G[`vira-red-100`]},"vira-red-foreground-lowest-contrast":{foreground:G[`vira-red-50`]},"vira-red-behind-bg-highest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-red-1000`]},"vira-red-behind-bg-small-body":{foreground:{refDefaultBackground:!0},background:G[`vira-red-700`]},"vira-red-behind-bg-body":{foreground:{refDefaultBackground:!0},background:G[`vira-red-600`]},"vira-red-behind-bg-non-body":{foreground:{refDefaultBackground:!0},background:G[`vira-red-500`]},"vira-red-behind-bg-header":{foreground:{refDefaultBackground:!0},background:G[`vira-red-400`]},"vira-red-behind-bg-placeholder":{foreground:{refDefaultBackground:!0},background:G[`vira-red-300`]},"vira-red-behind-bg-decoration":{foreground:{refDefaultBackground:!0},background:G[`vira-red-200`]},"vira-red-behind-bg-invisible":{foreground:{refDefaultBackground:!0},background:G[`vira-red-100`]},"vira-red-behind-bg-lowest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-red-50`]},"vira-red-behind-fg-highest-contrast":{background:G[`vira-red-50`]},"vira-red-behind-fg-small-body":{background:G[`vira-red-100`]},"vira-red-behind-fg-body":{background:G[`vira-red-200`]},"vira-red-behind-fg-non-body":{background:G[`vira-red-300`]},"vira-red-behind-fg-header":{background:G[`vira-red-400`]},"vira-red-behind-fg-placeholder":{background:G[`vira-red-500`]},"vira-red-behind-fg-decoration":{background:G[`vira-red-600`]},"vira-red-behind-fg-invisible":{background:G[`vira-red-800`]},"vira-red-behind-fg-lowest-contrast":{background:G[`vira-red-1000`]},"vira-red-on-self-highest-contrast":{foreground:G[`vira-red-1000`],background:G[`vira-red-50`]},"vira-red-on-self-small-body":{foreground:G[`vira-red-800`],background:G[`vira-red-50`]},"vira-red-on-self-body":{foreground:G[`vira-red-700`],background:G[`vira-red-100`]},"vira-red-on-self-non-body":{foreground:G[`vira-red-700`],background:G[`vira-red-200`]},"vira-red-on-self-header":{foreground:G[`vira-red-800`],background:G[`vira-red-350`]},"vira-red-on-self-placeholder":{foreground:G[`vira-red-800`],background:G[`vira-red-400`]},"vira-red-on-self-decoration":{foreground:G[`vira-red-800`],background:G[`vira-red-600`]},"vira-red-on-self-invisible":{foreground:G[`vira-red-800`],background:G[`vira-red-700`]},"vira-red-on-self-lowest-contrast":{foreground:G[`vira-red-800`],background:G[`vira-red-750`]},"vira-yellow-foreground-highest-contrast":{foreground:G[`vira-yellow-1000`]},"vira-yellow-foreground-small-body":{foreground:G[`vira-yellow-900`]},"vira-yellow-foreground-body":{foreground:G[`vira-yellow-700`]},"vira-yellow-foreground-non-body":{foreground:G[`vira-yellow-600`]},"vira-yellow-foreground-header":{foreground:G[`vira-yellow-550`]},"vira-yellow-foreground-placeholder":{foreground:G[`vira-yellow-400`]},"vira-yellow-foreground-decoration":{foreground:G[`vira-yellow-350`]},"vira-yellow-foreground-invisible":{foreground:G[`vira-yellow-300`]},"vira-yellow-foreground-lowest-contrast":{foreground:G[`vira-yellow-50`]},"vira-yellow-behind-bg-highest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-yellow-1000`]},"vira-yellow-behind-bg-small-body":{foreground:{refDefaultBackground:!0},background:G[`vira-yellow-800`]},"vira-yellow-behind-bg-body":{foreground:{refDefaultBackground:!0},background:G[`vira-yellow-700`]},"vira-yellow-behind-bg-non-body":{foreground:{refDefaultBackground:!0},background:G[`vira-yellow-600`]},"vira-yellow-behind-bg-header":{foreground:{refDefaultBackground:!0},background:G[`vira-yellow-500`]},"vira-yellow-behind-bg-placeholder":{foreground:{refDefaultBackground:!0},background:G[`vira-yellow-400`]},"vira-yellow-behind-bg-decoration":{foreground:{refDefaultBackground:!0},background:G[`vira-yellow-350`]},"vira-yellow-behind-bg-invisible":{foreground:{refDefaultBackground:!0},background:G[`vira-yellow-100`]},"vira-yellow-behind-bg-lowest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-yellow-50`]},"vira-yellow-behind-fg-highest-contrast":{background:G[`vira-yellow-50`]},"vira-yellow-behind-fg-small-body":{background:G[`vira-yellow-200`]},"vira-yellow-behind-fg-body":{background:G[`vira-yellow-350`]},"vira-yellow-behind-fg-non-body":{background:G[`vira-yellow-400`]},"vira-yellow-behind-fg-header":{background:G[`vira-yellow-550`]},"vira-yellow-behind-fg-placeholder":{background:G[`vira-yellow-600`]},"vira-yellow-behind-fg-decoration":{background:G[`vira-yellow-700`]},"vira-yellow-behind-fg-invisible":{background:G[`vira-yellow-800`]},"vira-yellow-behind-fg-lowest-contrast":{background:G[`vira-yellow-1000`]},"vira-yellow-on-self-highest-contrast":{foreground:G[`vira-yellow-1000`],background:G[`vira-yellow-50`]},"vira-yellow-on-self-small-body":{foreground:G[`vira-yellow-900`],background:G[`vira-yellow-100`]},"vira-yellow-on-self-body":{foreground:G[`vira-yellow-800`],background:G[`vira-yellow-200`]},"vira-yellow-on-self-non-body":{foreground:G[`vira-yellow-800`],background:G[`vira-yellow-350`]},"vira-yellow-on-self-header":{foreground:G[`vira-yellow-800`],background:G[`vira-yellow-500`]},"vira-yellow-on-self-placeholder":{foreground:G[`vira-yellow-800`],background:G[`vira-yellow-550`]},"vira-yellow-on-self-decoration":{foreground:G[`vira-yellow-800`],background:G[`vira-yellow-600`]},"vira-yellow-on-self-invisible":{foreground:G[`vira-yellow-800`],background:G[`vira-yellow-700`]},"vira-yellow-on-self-lowest-contrast":{foreground:G[`vira-yellow-800`],background:G[`vira-yellow-750`]},"vira-green-foreground-highest-contrast":{foreground:G[`vira-green-1000`]},"vira-green-foreground-small-body":{foreground:G[`vira-green-800`]},"vira-green-foreground-body":{foreground:G[`vira-green-750`]},"vira-green-foreground-non-body":{foreground:G[`vira-green-600`]},"vira-green-foreground-header":{foreground:G[`vira-green-500`]},"vira-green-foreground-placeholder":{foreground:G[`vira-green-450`]},"vira-green-foreground-decoration":{foreground:G[`vira-green-400`]},"vira-green-foreground-invisible":{foreground:G[`vira-green-200`]},"vira-green-foreground-lowest-contrast":{foreground:G[`vira-green-50`]},"vira-green-behind-bg-highest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-green-1000`]},"vira-green-behind-bg-small-body":{foreground:{refDefaultBackground:!0},background:G[`vira-green-800`]},"vira-green-behind-bg-body":{foreground:{refDefaultBackground:!0},background:G[`vira-green-700`]},"vira-green-behind-bg-non-body":{foreground:{refDefaultBackground:!0},background:G[`vira-green-500`]},"vira-green-behind-bg-header":{foreground:{refDefaultBackground:!0},background:G[`vira-green-450`]},"vira-green-behind-bg-placeholder":{foreground:{refDefaultBackground:!0},background:G[`vira-green-400`]},"vira-green-behind-bg-decoration":{foreground:{refDefaultBackground:!0},background:G[`vira-green-300`]},"vira-green-behind-bg-invisible":{foreground:{refDefaultBackground:!0},background:G[`vira-green-200`]},"vira-green-behind-bg-lowest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-green-50`]},"vira-green-behind-fg-highest-contrast":{background:G[`vira-green-50`]},"vira-green-behind-fg-small-body":{background:G[`vira-green-200`]},"vira-green-behind-fg-body":{background:G[`vira-green-400`]},"vira-green-behind-fg-non-body":{background:G[`vira-green-450`]},"vira-green-behind-fg-header":{background:G[`vira-green-500`]},"vira-green-behind-fg-placeholder":{background:G[`vira-green-600`]},"vira-green-behind-fg-decoration":{background:G[`vira-green-700`]},"vira-green-behind-fg-invisible":{background:G[`vira-green-900`]},"vira-green-behind-fg-lowest-contrast":{background:G[`vira-green-1000`]},"vira-green-on-self-highest-contrast":{foreground:G[`vira-green-1000`],background:G[`vira-green-50`]},"vira-green-on-self-small-body":{foreground:G[`vira-green-850`],background:G[`vira-green-100`]},"vira-green-on-self-body":{foreground:G[`vira-green-800`],background:G[`vira-green-200`]},"vira-green-on-self-non-body":{foreground:G[`vira-green-850`],background:G[`vira-green-400`]},"vira-green-on-self-header":{foreground:G[`vira-green-850`],background:G[`vira-green-450`]},"vira-green-on-self-placeholder":{foreground:G[`vira-green-850`],background:G[`vira-green-500`]},"vira-green-on-self-decoration":{foreground:G[`vira-green-850`],background:G[`vira-green-700`]},"vira-green-on-self-invisible":{foreground:G[`vira-green-850`],background:G[`vira-green-750`]},"vira-green-on-self-lowest-contrast":{foreground:G[`vira-green-850`],background:G[`vira-green-800`]},"vira-teal-foreground-highest-contrast":{foreground:G[`vira-teal-1000`]},"vira-teal-foreground-small-body":{foreground:G[`vira-teal-900`]},"vira-teal-foreground-body":{foreground:G[`vira-teal-800`]},"vira-teal-foreground-non-body":{foreground:G[`vira-teal-600`]},"vira-teal-foreground-header":{foreground:G[`vira-teal-500`]},"vira-teal-foreground-placeholder":{foreground:G[`vira-teal-400`]},"vira-teal-foreground-decoration":{foreground:G[`vira-teal-300`]},"vira-teal-foreground-invisible":{foreground:G[`vira-teal-200`]},"vira-teal-foreground-lowest-contrast":{foreground:G[`vira-teal-50`]},"vira-teal-behind-bg-highest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-teal-1000`]},"vira-teal-behind-bg-small-body":{foreground:{refDefaultBackground:!0},background:G[`vira-teal-800`]},"vira-teal-behind-bg-body":{foreground:{refDefaultBackground:!0},background:G[`vira-teal-700`]},"vira-teal-behind-bg-non-body":{foreground:{refDefaultBackground:!0},background:G[`vira-teal-600`]},"vira-teal-behind-bg-header":{foreground:{refDefaultBackground:!0},background:G[`vira-teal-450`]},"vira-teal-behind-bg-placeholder":{foreground:{refDefaultBackground:!0},background:G[`vira-teal-400`]},"vira-teal-behind-bg-decoration":{foreground:{refDefaultBackground:!0},background:G[`vira-teal-300`]},"vira-teal-behind-bg-invisible":{foreground:{refDefaultBackground:!0},background:G[`vira-teal-200`]},"vira-teal-behind-bg-lowest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-teal-50`]},"vira-teal-behind-fg-highest-contrast":{background:G[`vira-teal-50`]},"vira-teal-behind-fg-small-body":{background:G[`vira-teal-200`]},"vira-teal-behind-fg-body":{background:G[`vira-teal-300`]},"vira-teal-behind-fg-non-body":{background:G[`vira-teal-400`]},"vira-teal-behind-fg-header":{background:G[`vira-teal-500`]},"vira-teal-behind-fg-placeholder":{background:G[`vira-teal-600`]},"vira-teal-behind-fg-decoration":{background:G[`vira-teal-750`]},"vira-teal-behind-fg-invisible":{background:G[`vira-teal-900`]},"vira-teal-behind-fg-lowest-contrast":{background:G[`vira-teal-1000`]},"vira-teal-on-self-highest-contrast":{foreground:G[`vira-teal-1000`],background:G[`vira-teal-50`]},"vira-teal-on-self-small-body":{foreground:G[`vira-teal-850`],background:G[`vira-teal-50`]},"vira-teal-on-self-body":{foreground:G[`vira-teal-850`],background:G[`vira-teal-200`]},"vira-teal-on-self-non-body":{foreground:G[`vira-teal-850`],background:G[`vira-teal-300`]},"vira-teal-on-self-header":{foreground:G[`vira-teal-850`],background:G[`vira-teal-400`]},"vira-teal-on-self-placeholder":{foreground:G[`vira-teal-850`],background:G[`vira-teal-500`]},"vira-teal-on-self-decoration":{foreground:G[`vira-teal-850`],background:G[`vira-teal-700`]},"vira-teal-on-self-invisible":{foreground:G[`vira-teal-850`],background:G[`vira-teal-750`]},"vira-teal-on-self-lowest-contrast":{foreground:G[`vira-teal-850`],background:G[`vira-teal-800`]},"vira-blue-foreground-highest-contrast":{foreground:G[`vira-blue-1000`]},"vira-blue-foreground-small-body":{foreground:G[`vira-blue-900`]},"vira-blue-foreground-body":{foreground:G[`vira-blue-800`]},"vira-blue-foreground-non-body":{foreground:G[`vira-blue-500`]},"vira-blue-foreground-header":{foreground:G[`vira-blue-450`]},"vira-blue-foreground-placeholder":{foreground:G[`vira-blue-400`]},"vira-blue-foreground-decoration":{foreground:G[`vira-blue-300`]},"vira-blue-foreground-invisible":{foreground:G[`vira-blue-200`]},"vira-blue-foreground-lowest-contrast":{foreground:G[`vira-blue-50`]},"vira-blue-behind-bg-highest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-blue-1000`]},"vira-blue-behind-bg-small-body":{foreground:{refDefaultBackground:!0},background:G[`vira-blue-800`]},"vira-blue-behind-bg-body":{foreground:{refDefaultBackground:!0},background:G[`vira-blue-600`]},"vira-blue-behind-bg-non-body":{foreground:{refDefaultBackground:!0},background:G[`vira-blue-500`]},"vira-blue-behind-bg-header":{foreground:{refDefaultBackground:!0},background:G[`vira-blue-450`]},"vira-blue-behind-bg-placeholder":{foreground:{refDefaultBackground:!0},background:G[`vira-blue-400`]},"vira-blue-behind-bg-decoration":{foreground:{refDefaultBackground:!0},background:G[`vira-blue-300`]},"vira-blue-behind-bg-invisible":{foreground:{refDefaultBackground:!0},background:G[`vira-blue-200`]},"vira-blue-behind-bg-lowest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-blue-50`]},"vira-blue-behind-fg-highest-contrast":{background:G[`vira-blue-50`]},"vira-blue-behind-fg-small-body":{background:G[`vira-blue-200`]},"vira-blue-behind-fg-body":{background:G[`vira-blue-300`]},"vira-blue-behind-fg-non-body":{background:G[`vira-blue-400`]},"vira-blue-behind-fg-header":{background:G[`vira-blue-450`]},"vira-blue-behind-fg-placeholder":{background:G[`vira-blue-500`]},"vira-blue-behind-fg-decoration":{background:G[`vira-blue-700`]},"vira-blue-behind-fg-invisible":{background:G[`vira-blue-900`]},"vira-blue-behind-fg-lowest-contrast":{background:G[`vira-blue-1000`]},"vira-blue-on-self-highest-contrast":{foreground:G[`vira-blue-1000`],background:G[`vira-blue-50`]},"vira-blue-on-self-small-body":{foreground:G[`vira-blue-850`],background:G[`vira-blue-50`]},"vira-blue-on-self-body":{foreground:G[`vira-blue-850`],background:G[`vira-blue-200`]},"vira-blue-on-self-non-body":{foreground:G[`vira-blue-700`],background:G[`vira-blue-200`]},"vira-blue-on-self-header":{foreground:G[`vira-blue-700`],background:G[`vira-blue-300`]},"vira-blue-on-self-placeholder":{foreground:G[`vira-blue-850`],background:G[`vira-blue-450`]},"vira-blue-on-self-decoration":{foreground:G[`vira-blue-850`],background:G[`vira-blue-600`]},"vira-blue-on-self-invisible":{foreground:G[`vira-blue-850`],background:G[`vira-blue-700`]},"vira-blue-on-self-lowest-contrast":{foreground:G[`vira-blue-850`],background:G[`vira-blue-800`]},"vira-brand-foreground-highest-contrast":{foreground:G[`vira-brand-1000`]},"vira-brand-foreground-small-body":{foreground:G[`vira-brand-900`]},"vira-brand-foreground-body":{foreground:G[`vira-brand-800`]},"vira-brand-foreground-non-body":{foreground:G[`vira-brand-500`]},"vira-brand-foreground-header":{foreground:G[`vira-brand-450`]},"vira-brand-foreground-placeholder":{foreground:G[`vira-brand-400`]},"vira-brand-foreground-decoration":{foreground:G[`vira-brand-300`]},"vira-brand-foreground-invisible":{foreground:G[`vira-brand-200`]},"vira-brand-foreground-lowest-contrast":{foreground:G[`vira-brand-50`]},"vira-brand-behind-bg-highest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-brand-1000`]},"vira-brand-behind-bg-small-body":{foreground:{refDefaultBackground:!0},background:G[`vira-brand-800`]},"vira-brand-behind-bg-body":{foreground:{refDefaultBackground:!0},background:G[`vira-brand-600`]},"vira-brand-behind-bg-non-body":{foreground:{refDefaultBackground:!0},background:G[`vira-brand-500`]},"vira-brand-behind-bg-header":{foreground:{refDefaultBackground:!0},background:G[`vira-brand-450`]},"vira-brand-behind-bg-placeholder":{foreground:{refDefaultBackground:!0},background:G[`vira-brand-400`]},"vira-brand-behind-bg-decoration":{foreground:{refDefaultBackground:!0},background:G[`vira-brand-300`]},"vira-brand-behind-bg-invisible":{foreground:{refDefaultBackground:!0},background:G[`vira-brand-200`]},"vira-brand-behind-bg-lowest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-brand-50`]},"vira-brand-behind-fg-highest-contrast":{background:G[`vira-brand-50`]},"vira-brand-behind-fg-small-body":{background:G[`vira-brand-200`]},"vira-brand-behind-fg-body":{background:G[`vira-brand-300`]},"vira-brand-behind-fg-non-body":{background:G[`vira-brand-400`]},"vira-brand-behind-fg-header":{background:G[`vira-brand-450`]},"vira-brand-behind-fg-placeholder":{background:G[`vira-brand-500`]},"vira-brand-behind-fg-decoration":{background:G[`vira-brand-700`]},"vira-brand-behind-fg-invisible":{background:G[`vira-brand-900`]},"vira-brand-behind-fg-lowest-contrast":{background:G[`vira-brand-1000`]},"vira-brand-on-self-highest-contrast":{foreground:G[`vira-brand-1000`],background:G[`vira-brand-50`]},"vira-brand-on-self-small-body":{foreground:G[`vira-brand-850`],background:G[`vira-brand-50`]},"vira-brand-on-self-body":{foreground:G[`vira-brand-850`],background:G[`vira-brand-200`]},"vira-brand-on-self-non-body":{foreground:G[`vira-brand-700`],background:G[`vira-brand-200`]},"vira-brand-on-self-header":{foreground:G[`vira-brand-700`],background:G[`vira-brand-300`]},"vira-brand-on-self-placeholder":{foreground:G[`vira-brand-850`],background:G[`vira-brand-450`]},"vira-brand-on-self-decoration":{foreground:G[`vira-brand-850`],background:G[`vira-brand-600`]},"vira-brand-on-self-invisible":{foreground:G[`vira-brand-850`],background:G[`vira-brand-700`]},"vira-brand-on-self-lowest-contrast":{foreground:G[`vira-brand-850`],background:G[`vira-brand-800`]},"vira-purple-foreground-highest-contrast":{foreground:G[`vira-purple-1000`]},"vira-purple-foreground-small-body":{foreground:G[`vira-purple-800`]},"vira-purple-foreground-body":{foreground:G[`vira-purple-600`]},"vira-purple-foreground-non-body":{foreground:G[`vira-purple-400`]},"vira-purple-foreground-header":{foreground:G[`vira-purple-350`]},"vira-purple-foreground-placeholder":{foreground:G[`vira-purple-300`]},"vira-purple-foreground-decoration":{foreground:G[`vira-purple-200`]},"vira-purple-foreground-invisible":{foreground:G[`vira-purple-100`]},"vira-purple-foreground-lowest-contrast":{foreground:G[`vira-purple-50`]},"vira-purple-behind-bg-highest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-purple-1000`]},"vira-purple-behind-bg-small-body":{foreground:{refDefaultBackground:!0},background:G[`vira-purple-800`]},"vira-purple-behind-bg-body":{foreground:{refDefaultBackground:!0},background:G[`vira-purple-500`]},"vira-purple-behind-bg-non-body":{foreground:{refDefaultBackground:!0},background:G[`vira-purple-400`]},"vira-purple-behind-bg-header":{foreground:{refDefaultBackground:!0},background:G[`vira-purple-300`]},"vira-purple-behind-bg-placeholder":{foreground:{refDefaultBackground:!0},background:G[`vira-purple-250`]},"vira-purple-behind-bg-decoration":{foreground:{refDefaultBackground:!0},background:G[`vira-purple-200`]},"vira-purple-behind-bg-invisible":{foreground:{refDefaultBackground:!0},background:G[`vira-purple-100`]},"vira-purple-behind-bg-lowest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-purple-50`]},"vira-purple-behind-fg-highest-contrast":{background:G[`vira-purple-50`]},"vira-purple-behind-fg-small-body":{background:G[`vira-purple-100`]},"vira-purple-behind-fg-body":{background:G[`vira-purple-200`]},"vira-purple-behind-fg-non-body":{background:G[`vira-purple-300`]},"vira-purple-behind-fg-header":{background:G[`vira-purple-350`]},"vira-purple-behind-fg-placeholder":{background:G[`vira-purple-400`]},"vira-purple-behind-fg-decoration":{background:G[`vira-purple-600`]},"vira-purple-behind-fg-invisible":{background:G[`vira-purple-800`]},"vira-purple-behind-fg-lowest-contrast":{background:G[`vira-purple-1000`]},"vira-purple-on-self-highest-contrast":{foreground:G[`vira-purple-1000`],background:G[`vira-purple-50`]},"vira-purple-on-self-small-body":{foreground:G[`vira-purple-850`],background:G[`vira-purple-50`]},"vira-purple-on-self-body":{foreground:G[`vira-purple-800`],background:G[`vira-purple-100`]},"vira-purple-on-self-non-body":{foreground:G[`vira-purple-800`],background:G[`vira-purple-200`]},"vira-purple-on-self-header":{foreground:G[`vira-purple-850`],background:G[`vira-purple-300`]},"vira-purple-on-self-placeholder":{foreground:G[`vira-purple-850`],background:G[`vira-purple-400`]},"vira-purple-on-self-decoration":{foreground:G[`vira-purple-850`],background:G[`vira-purple-500`]},"vira-purple-on-self-invisible":{foreground:G[`vira-purple-850`],background:G[`vira-purple-700`]},"vira-purple-on-self-lowest-contrast":{foreground:G[`vira-purple-850`],background:G[`vira-purple-800`]},"vira-pink-foreground-highest-contrast":{foreground:G[`vira-pink-1000`]},"vira-pink-foreground-small-body":{foreground:G[`vira-pink-900`]},"vira-pink-foreground-body":{foreground:G[`vira-pink-700`]},"vira-pink-foreground-non-body":{foreground:G[`vira-pink-600`]},"vira-pink-foreground-header":{foreground:G[`vira-pink-450`]},"vira-pink-foreground-placeholder":{foreground:G[`vira-pink-400`]},"vira-pink-foreground-decoration":{foreground:G[`vira-pink-300`]},"vira-pink-foreground-invisible":{foreground:G[`vira-pink-200`]},"vira-pink-foreground-lowest-contrast":{foreground:G[`vira-pink-50`]},"vira-pink-behind-bg-highest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-pink-1000`]},"vira-pink-behind-bg-small-body":{foreground:{refDefaultBackground:!0},background:G[`vira-pink-800`]},"vira-pink-behind-bg-body":{foreground:{refDefaultBackground:!0},background:G[`vira-pink-700`]},"vira-pink-behind-bg-non-body":{foreground:{refDefaultBackground:!0},background:G[`vira-pink-500`]},"vira-pink-behind-bg-header":{foreground:{refDefaultBackground:!0},background:G[`vira-pink-450`]},"vira-pink-behind-bg-placeholder":{foreground:{refDefaultBackground:!0},background:G[`vira-pink-400`]},"vira-pink-behind-bg-decoration":{foreground:{refDefaultBackground:!0},background:G[`vira-pink-300`]},"vira-pink-behind-bg-invisible":{foreground:{refDefaultBackground:!0},background:G[`vira-pink-100`]},"vira-pink-behind-bg-lowest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-pink-50`]},"vira-pink-behind-fg-highest-contrast":{background:G[`vira-pink-50`]},"vira-pink-behind-fg-small-body":{background:G[`vira-pink-100`]},"vira-pink-behind-fg-body":{background:G[`vira-pink-300`]},"vira-pink-behind-fg-non-body":{background:G[`vira-pink-400`]},"vira-pink-behind-fg-header":{background:G[`vira-pink-450`]},"vira-pink-behind-fg-placeholder":{background:G[`vira-pink-600`]},"vira-pink-behind-fg-decoration":{background:G[`vira-pink-800`]},"vira-pink-behind-fg-invisible":{background:G[`vira-pink-900`]},"vira-pink-behind-fg-lowest-contrast":{background:G[`vira-pink-1000`]},"vira-pink-on-self-highest-contrast":{foreground:G[`vira-pink-1000`],background:G[`vira-pink-50`]},"vira-pink-on-self-small-body":{foreground:G[`vira-pink-900`],background:G[`vira-pink-100`]},"vira-pink-on-self-body":{foreground:G[`vira-pink-900`],background:G[`vira-pink-200`]},"vira-pink-on-self-non-body":{foreground:G[`vira-pink-900`],background:G[`vira-pink-300`]},"vira-pink-on-self-header":{foreground:G[`vira-pink-900`],background:G[`vira-pink-400`]},"vira-pink-on-self-placeholder":{foreground:G[`vira-pink-900`],background:G[`vira-pink-500`]},"vira-pink-on-self-decoration":{foreground:G[`vira-pink-900`],background:G[`vira-pink-700`]},"vira-pink-on-self-invisible":{foreground:G[`vira-pink-900`],background:G[`vira-pink-800`]},"vira-pink-on-self-lowest-contrast":{foreground:G[`vira-pink-900`],background:G[`vira-pink-850`]},"vira-grey-foreground-highest-contrast":{foreground:G[`vira-grey-1000`]},"vira-grey-foreground-small-body":{foreground:G[`vira-grey-750`]},"vira-grey-foreground-body":{foreground:G[`vira-grey-550`]},"vira-grey-foreground-non-body":{foreground:G[`vira-grey-500`]},"vira-grey-foreground-header":{foreground:G[`vira-grey-450`]},"vira-grey-foreground-placeholder":{foreground:G[`vira-grey-400`]},"vira-grey-foreground-decoration":{foreground:G[`vira-grey-300`]},"vira-grey-foreground-invisible":{foreground:G[`vira-grey-100`]},"vira-grey-foreground-lowest-contrast":{foreground:G[`vira-grey-50`]},"vira-grey-behind-bg-highest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-grey-1000`]},"vira-grey-behind-bg-small-body":{foreground:{refDefaultBackground:!0},background:G[`vira-grey-600`]},"vira-grey-behind-bg-body":{foreground:{refDefaultBackground:!0},background:G[`vira-grey-550`]},"vira-grey-behind-bg-non-body":{foreground:{refDefaultBackground:!0},background:G[`vira-grey-450`]},"vira-grey-behind-bg-header":{foreground:{refDefaultBackground:!0},background:G[`vira-grey-400`]},"vira-grey-behind-bg-placeholder":{foreground:{refDefaultBackground:!0},background:G[`vira-grey-350`]},"vira-grey-behind-bg-decoration":{foreground:{refDefaultBackground:!0},background:G[`vira-grey-300`]},"vira-grey-behind-bg-invisible":{foreground:{refDefaultBackground:!0},background:G[`vira-grey-100`]},"vira-grey-behind-bg-lowest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-grey-50`]},"vira-grey-behind-fg-highest-contrast":{background:G[`vira-grey-50`]},"vira-grey-behind-fg-small-body":{background:G[`vira-grey-100`]},"vira-grey-behind-fg-body":{background:G[`vira-grey-300`]},"vira-grey-behind-fg-non-body":{background:G[`vira-grey-400`]},"vira-grey-behind-fg-header":{background:G[`vira-grey-450`]},"vira-grey-behind-fg-placeholder":{background:G[`vira-grey-500`]},"vira-grey-behind-fg-decoration":{background:G[`vira-grey-550`]},"vira-grey-behind-fg-invisible":{background:G[`vira-grey-600`]},"vira-grey-behind-fg-lowest-contrast":{background:G[`vira-grey-1000`]},"vira-grey-on-self-highest-contrast":{foreground:G[`vira-grey-1000`],background:G[`vira-grey-50`]},"vira-grey-on-self-small-body":{foreground:G[`vira-grey-650`],background:G[`vira-grey-50`]},"vira-grey-on-self-body":{foreground:G[`vira-grey-600`],background:G[`vira-grey-200`]},"vira-grey-on-self-non-body":{foreground:G[`vira-grey-750`],background:G[`vira-grey-350`]},"vira-grey-on-self-header":{foreground:G[`vira-grey-650`],background:G[`vira-grey-400`]},"vira-grey-on-self-placeholder":{foreground:G[`vira-grey-650`],background:G[`vira-grey-450`]},"vira-grey-on-self-decoration":{foreground:G[`vira-grey-650`],background:G[`vira-grey-500`]},"vira-grey-on-self-invisible":{foreground:G[`vira-grey-650`],background:G[`vira-grey-550`]},"vira-grey-on-self-lowest-contrast":{foreground:G[`vira-grey-650`],background:G[`vira-grey-600`]},"vira-tan-foreground-highest-contrast":{foreground:G[`vira-tan-1000`]},"vira-tan-foreground-small-body":{foreground:G[`vira-tan-900`]},"vira-tan-foreground-body":{foreground:G[`vira-tan-700`]},"vira-tan-foreground-non-body":{foreground:G[`vira-tan-500`]},"vira-tan-foreground-header":{foreground:G[`vira-tan-450`]},"vira-tan-foreground-placeholder":{foreground:G[`vira-tan-400`]},"vira-tan-foreground-decoration":{foreground:G[`vira-tan-300`]},"vira-tan-foreground-invisible":{foreground:G[`vira-tan-200`]},"vira-tan-foreground-lowest-contrast":{foreground:G[`vira-tan-50`]},"vira-tan-behind-bg-highest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-tan-1000`]},"vira-tan-behind-bg-small-body":{foreground:{refDefaultBackground:!0},background:G[`vira-tan-800`]},"vira-tan-behind-bg-body":{foreground:{refDefaultBackground:!0},background:G[`vira-tan-700`]},"vira-tan-behind-bg-non-body":{foreground:{refDefaultBackground:!0},background:G[`vira-tan-500`]},"vira-tan-behind-bg-header":{foreground:{refDefaultBackground:!0},background:G[`vira-tan-450`]},"vira-tan-behind-bg-placeholder":{foreground:{refDefaultBackground:!0},background:G[`vira-tan-400`]},"vira-tan-behind-bg-decoration":{foreground:{refDefaultBackground:!0},background:G[`vira-tan-300`]},"vira-tan-behind-bg-invisible":{foreground:{refDefaultBackground:!0},background:G[`vira-tan-100`]},"vira-tan-behind-bg-lowest-contrast":{foreground:{refDefaultBackground:!0},background:G[`vira-tan-50`]},"vira-tan-behind-fg-highest-contrast":{background:G[`vira-tan-50`]},"vira-tan-behind-fg-small-body":{background:G[`vira-tan-200`]},"vira-tan-behind-fg-body":{background:G[`vira-tan-300`]},"vira-tan-behind-fg-non-body":{background:G[`vira-tan-400`]},"vira-tan-behind-fg-header":{background:G[`vira-tan-450`]},"vira-tan-behind-fg-placeholder":{background:G[`vira-tan-600`]},"vira-tan-behind-fg-decoration":{background:G[`vira-tan-700`]},"vira-tan-behind-fg-invisible":{background:G[`vira-tan-800`]},"vira-tan-behind-fg-lowest-contrast":{background:G[`vira-tan-1000`]},"vira-tan-on-self-highest-contrast":{foreground:G[`vira-tan-1000`],background:G[`vira-tan-50`]},"vira-tan-on-self-small-body":{foreground:G[`vira-tan-850`],background:G[`vira-tan-50`]},"vira-tan-on-self-body":{foreground:G[`vira-tan-850`],background:G[`vira-tan-200`]},"vira-tan-on-self-non-body":{foreground:G[`vira-tan-850`],background:G[`vira-tan-300`]},"vira-tan-on-self-header":{foreground:G[`vira-tan-850`],background:G[`vira-tan-400`]},"vira-tan-on-self-placeholder":{foreground:G[`vira-tan-850`],background:G[`vira-tan-500`]},"vira-tan-on-self-decoration":{foreground:G[`vira-tan-850`],background:G[`vira-tan-600`]},"vira-tan-on-self-invisible":{foreground:G[`vira-tan-850`],background:G[`vira-tan-700`]},"vira-tan-on-self-lowest-contrast":{foreground:G[`vira-tan-850`],background:G[`vira-tan-800`]},"vira-disabled":{foreground:G[`vira-grey-400`],background:G[`vira-grey-300`]}}),uD=lD(K,`dark`,{defaultOverride:{foreground:`#EBEBEB`,background:`#1E1E1E`},colorOverrides:{"vira-red-foreground-highest-contrast":{foreground:G[`vira-red-50`]},"vira-red-foreground-small-body":{foreground:G[`vira-red-100`]},"vira-red-foreground-body":{foreground:G[`vira-red-200`]},"vira-red-foreground-non-body":{foreground:G[`vira-red-300`]},"vira-red-foreground-placeholder":{foreground:G[`vira-red-500`]},"vira-red-foreground-decoration":{foreground:G[`vira-red-600`]},"vira-red-foreground-invisible":{foreground:G[`vira-red-800`]},"vira-red-foreground-lowest-contrast":{foreground:G[`vira-red-1000`]},"vira-red-behind-bg-highest-contrast":{background:G[`vira-red-50`]},"vira-red-behind-bg-small-body":{background:G[`vira-red-100`]},"vira-red-behind-bg-body":{background:G[`vira-red-200`]},"vira-red-behind-bg-non-body":{background:G[`vira-red-300`]},"vira-red-behind-bg-placeholder":{background:G[`vira-red-500`]},"vira-red-behind-bg-decoration":{background:G[`vira-red-600`]},"vira-red-behind-bg-invisible":{background:G[`vira-red-800`]},"vira-red-behind-bg-lowest-contrast":{background:G[`vira-red-1000`]},"vira-red-behind-fg-highest-contrast":{background:G[`vira-red-1000`]},"vira-red-behind-fg-small-body":{background:G[`vira-red-1000`]},"vira-red-behind-fg-body":{background:G[`vira-red-850`]},"vira-red-behind-fg-non-body":{background:G[`vira-red-500`]},"vira-red-behind-fg-placeholder":{background:G[`vira-red-400`]},"vira-red-behind-fg-decoration":{background:G[`vira-red-300`]},"vira-red-behind-fg-invisible":{background:G[`vira-red-100`]},"vira-red-behind-fg-lowest-contrast":{background:G[`vira-red-50`]},"vira-red-on-self-highest-contrast":{foreground:G[`vira-red-50`],background:G[`vira-red-1000`]},"vira-red-on-self-small-body":{foreground:G[`vira-red-100`],background:G[`vira-red-900`]},"vira-red-on-self-body":{foreground:G[`vira-red-100`],background:G[`vira-red-800`]},"vira-red-on-self-non-body":{foreground:G[`vira-red-200`],background:G[`vira-red-600`]},"vira-red-on-self-header":{foreground:G[`vira-red-200`],background:G[`vira-red-500`]},"vira-red-on-self-placeholder":{foreground:G[`vira-red-200`]},"vira-red-on-self-decoration":{foreground:G[`vira-red-200`],background:G[`vira-red-350`]},"vira-red-on-self-invisible":{foreground:G[`vira-red-200`],background:G[`vira-red-300`]},"vira-red-on-self-lowest-contrast":{foreground:G[`vira-red-100`],background:G[`vira-red-150`]},"vira-yellow-foreground-highest-contrast":{foreground:G[`vira-yellow-50`]},"vira-yellow-foreground-small-body":{foreground:G[`vira-yellow-200`]},"vira-yellow-foreground-body":{foreground:G[`vira-yellow-350`]},"vira-yellow-foreground-non-body":{foreground:G[`vira-yellow-400`]},"vira-yellow-foreground-header":{foreground:G[`vira-yellow-500`]},"vira-yellow-foreground-placeholder":{foreground:G[`vira-yellow-600`]},"vira-yellow-foreground-decoration":{foreground:G[`vira-yellow-700`]},"vira-yellow-foreground-invisible":{foreground:G[`vira-yellow-800`]},"vira-yellow-foreground-lowest-contrast":{foreground:G[`vira-yellow-1000`]},"vira-yellow-behind-bg-highest-contrast":{background:G[`vira-yellow-50`]},"vira-yellow-behind-bg-small-body":{background:G[`vira-yellow-200`]},"vira-yellow-behind-bg-body":{background:G[`vira-yellow-350`]},"vira-yellow-behind-bg-non-body":{background:G[`vira-yellow-400`]},"vira-yellow-behind-bg-header":{background:G[`vira-yellow-550`]},"vira-yellow-behind-bg-placeholder":{background:G[`vira-yellow-600`]},"vira-yellow-behind-bg-decoration":{background:G[`vira-yellow-700`]},"vira-yellow-behind-bg-invisible":{background:G[`vira-yellow-800`]},"vira-yellow-behind-bg-lowest-contrast":{background:G[`vira-yellow-1000`]},"vira-yellow-behind-fg-highest-contrast":{background:G[`vira-yellow-1000`]},"vira-yellow-behind-fg-small-body":{background:G[`vira-yellow-1000`]},"vira-yellow-behind-fg-body":{background:G[`vira-yellow-750`]},"vira-yellow-behind-fg-non-body":{background:G[`vira-yellow-650`]},"vira-yellow-behind-fg-header":{background:G[`vira-yellow-550`]},"vira-yellow-behind-fg-placeholder":{background:G[`vira-yellow-450`]},"vira-yellow-behind-fg-decoration":{background:G[`vira-yellow-400`]},"vira-yellow-behind-fg-invisible":{background:G[`vira-yellow-100`]},"vira-yellow-behind-fg-lowest-contrast":{background:G[`vira-yellow-50`]},"vira-yellow-on-self-highest-contrast":{foreground:G[`vira-yellow-50`],background:G[`vira-yellow-1000`]},"vira-yellow-on-self-small-body":{foreground:G[`vira-yellow-100`],background:G[`vira-yellow-900`]},"vira-yellow-on-self-body":{foreground:G[`vira-yellow-300`],background:G[`vira-yellow-800`]},"vira-yellow-on-self-non-body":{foreground:G[`vira-yellow-300`],background:G[`vira-yellow-700`]},"vira-yellow-on-self-header":{foreground:G[`vira-yellow-300`],background:G[`vira-yellow-600`]},"vira-yellow-on-self-placeholder":{foreground:G[`vira-yellow-300`],background:G[`vira-yellow-500`]},"vira-yellow-on-self-decoration":{foreground:G[`vira-yellow-300`],background:G[`vira-yellow-400`]},"vira-yellow-on-self-invisible":{foreground:G[`vira-yellow-300`],background:G[`vira-yellow-350`]},"vira-yellow-on-self-lowest-contrast":{foreground:G[`vira-yellow-250`],background:G[`vira-yellow-300`]},"vira-green-foreground-highest-contrast":{foreground:G[`vira-green-50`]},"vira-green-foreground-small-body":{foreground:G[`vira-green-200`]},"vira-green-foreground-body":{foreground:G[`vira-green-350`]},"vira-green-foreground-non-body":{foreground:G[`vira-green-400`]},"vira-green-foreground-placeholder":{foreground:G[`vira-green-600`]},"vira-green-foreground-decoration":{foreground:G[`vira-green-700`]},"vira-green-foreground-invisible":{foreground:G[`vira-green-800`]},"vira-green-foreground-lowest-contrast":{foreground:G[`vira-green-1000`]},"vira-green-behind-bg-highest-contrast":{background:G[`vira-green-50`]},"vira-green-behind-bg-small-body":{background:G[`vira-green-200`]},"vira-green-behind-bg-body":{background:G[`vira-green-350`]},"vira-green-behind-bg-non-body":{background:G[`vira-green-450`]},"vira-green-behind-bg-header":{background:G[`vira-green-500`]},"vira-green-behind-bg-placeholder":{background:G[`vira-green-600`]},"vira-green-behind-bg-decoration":{background:G[`vira-green-700`]},"vira-green-behind-bg-invisible":{background:G[`vira-green-900`]},"vira-green-behind-bg-lowest-contrast":{background:G[`vira-green-1000`]},"vira-green-behind-fg-highest-contrast":{background:G[`vira-green-1000`]},"vira-green-behind-fg-small-body":{background:G[`vira-green-1000`]},"vira-green-behind-fg-body":{background:G[`vira-green-950`]},"vira-green-behind-fg-non-body":{background:G[`vira-green-750`]},"vira-green-behind-fg-header":{background:G[`vira-green-500`]},"vira-green-behind-fg-placeholder":{background:G[`vira-green-450`]},"vira-green-behind-fg-decoration":{background:G[`vira-green-400`]},"vira-green-behind-fg-invisible":{background:G[`vira-green-200`]},"vira-green-behind-fg-lowest-contrast":{background:G[`vira-green-50`]},"vira-green-on-self-highest-contrast":{foreground:G[`vira-green-50`],background:G[`vira-green-1000`]},"vira-green-on-self-small-body":{foreground:G[`vira-green-100`],background:G[`vira-green-900`]},"vira-green-on-self-body":{foreground:G[`vira-green-250`],background:G[`vira-green-800`]},"vira-green-on-self-non-body":{foreground:G[`vira-green-250`],background:G[`vira-green-700`]},"vira-green-on-self-header":{foreground:G[`vira-green-250`],background:G[`vira-green-500`]},"vira-green-on-self-placeholder":{foreground:G[`vira-green-250`],background:G[`vira-green-450`]},"vira-green-on-self-decoration":{foreground:G[`vira-green-250`],background:G[`vira-green-400`]},"vira-green-on-self-invisible":{foreground:G[`vira-green-250`],background:G[`vira-green-300`]},"vira-green-on-self-lowest-contrast":{foreground:G[`vira-green-200`],background:G[`vira-green-250`]},"vira-teal-foreground-highest-contrast":{foreground:G[`vira-teal-50`]},"vira-teal-foreground-small-body":{foreground:G[`vira-teal-200`]},"vira-teal-foreground-body":{foreground:G[`vira-teal-300`]},"vira-teal-foreground-non-body":{foreground:G[`vira-teal-400`]},"vira-teal-foreground-placeholder":{foreground:G[`vira-teal-600`]},"vira-teal-foreground-decoration":{foreground:G[`vira-teal-700`]},"vira-teal-foreground-invisible":{foreground:G[`vira-teal-900`]},"vira-teal-foreground-lowest-contrast":{foreground:G[`vira-teal-1000`]},"vira-teal-behind-bg-highest-contrast":{background:G[`vira-teal-50`]},"vira-teal-behind-bg-small-body":{background:G[`vira-teal-200`]},"vira-teal-behind-bg-body":{background:G[`vira-teal-300`]},"vira-teal-behind-bg-non-body":{background:G[`vira-teal-400`]},"vira-teal-behind-bg-header":{background:G[`vira-teal-500`]},"vira-teal-behind-bg-placeholder":{background:G[`vira-teal-600`]},"vira-teal-behind-bg-decoration":{background:G[`vira-teal-750`]},"vira-teal-behind-bg-invisible":{background:G[`vira-teal-900`]},"vira-teal-behind-bg-lowest-contrast":{background:G[`vira-teal-1000`]},"vira-teal-behind-fg-highest-contrast":{background:G[`vira-teal-1000`]},"vira-teal-behind-fg-small-body":{background:G[`vira-teal-1000`]},"vira-teal-behind-fg-body":{background:G[`vira-teal-950`]},"vira-teal-behind-fg-non-body":{background:G[`vira-teal-650`]},"vira-teal-behind-fg-header":{background:G[`vira-teal-500`]},"vira-teal-behind-fg-placeholder":{background:G[`vira-teal-450`]},"vira-teal-behind-fg-decoration":{background:G[`vira-teal-400`]},"vira-teal-behind-fg-invisible":{background:G[`vira-teal-200`]},"vira-teal-behind-fg-lowest-contrast":{background:G[`vira-teal-50`]},"vira-teal-on-self-highest-contrast":{foreground:G[`vira-teal-50`],background:G[`vira-teal-1000`]},"vira-teal-on-self-small-body":{foreground:G[`vira-teal-200`],background:G[`vira-teal-1000`]},"vira-teal-on-self-body":{foreground:G[`vira-teal-250`],background:G[`vira-teal-800`]},"vira-teal-on-self-non-body":{foreground:G[`vira-teal-250`],background:G[`vira-teal-700`]},"vira-teal-on-self-header":{foreground:G[`vira-teal-250`],background:G[`vira-teal-600`]},"vira-teal-on-self-placeholder":{foreground:G[`vira-teal-250`]},"vira-teal-on-self-decoration":{foreground:G[`vira-teal-250`],background:G[`vira-teal-400`]},"vira-teal-on-self-invisible":{foreground:G[`vira-teal-250`],background:G[`vira-teal-300`]},"vira-teal-on-self-lowest-contrast":{foreground:G[`vira-teal-200`],background:G[`vira-teal-250`]},"vira-blue-foreground-highest-contrast":{foreground:G[`vira-blue-50`]},"vira-blue-foreground-small-body":{foreground:G[`vira-blue-200`]},"vira-blue-foreground-body":{foreground:G[`vira-blue-300`]},"vira-blue-foreground-non-body":{foreground:G[`vira-blue-400`]},"vira-blue-foreground-placeholder":{foreground:G[`vira-blue-500`]},"vira-blue-foreground-decoration":{foreground:G[`vira-blue-700`]},"vira-blue-foreground-invisible":{foreground:G[`vira-blue-900`]},"vira-blue-foreground-lowest-contrast":{foreground:G[`vira-blue-1000`]},"vira-blue-behind-bg-highest-contrast":{background:G[`vira-blue-50`]},"vira-blue-behind-bg-small-body":{background:G[`vira-blue-200`]},"vira-blue-behind-bg-body":{background:G[`vira-blue-300`]},"vira-blue-behind-bg-non-body":{background:G[`vira-blue-400`]},"vira-blue-behind-bg-placeholder":{background:G[`vira-blue-500`]},"vira-blue-behind-bg-decoration":{background:G[`vira-blue-700`]},"vira-blue-behind-bg-invisible":{background:G[`vira-blue-900`]},"vira-blue-behind-bg-lowest-contrast":{background:G[`vira-blue-1000`]},"vira-blue-behind-fg-highest-contrast":{background:G[`vira-blue-1000`]},"vira-blue-behind-fg-small-body":{background:G[`vira-blue-1000`]},"vira-blue-behind-fg-body":{background:G[`vira-blue-900`]},"vira-blue-behind-fg-non-body":{background:G[`vira-blue-550`]},"vira-blue-behind-fg-placeholder":{background:G[`vira-blue-450`]},"vira-blue-behind-fg-decoration":{background:G[`vira-blue-350`]},"vira-blue-behind-fg-invisible":{background:G[`vira-blue-200`]},"vira-blue-behind-fg-lowest-contrast":{background:G[`vira-blue-50`]},"vira-blue-on-self-highest-contrast":{foreground:G[`vira-blue-50`],background:G[`vira-blue-1000`]},"vira-blue-on-self-small-body":{foreground:G[`vira-blue-200`],background:G[`vira-blue-1000`]},"vira-blue-on-self-body":{foreground:G[`vira-blue-250`],background:G[`vira-blue-900`]},"vira-blue-on-self-non-body":{foreground:G[`vira-blue-250`],background:G[`vira-blue-700`]},"vira-blue-on-self-header":{foreground:G[`vira-blue-250`],background:G[`vira-blue-500`]},"vira-blue-on-self-placeholder":{foreground:G[`vira-blue-100`],background:G[`vira-blue-400`]},"vira-blue-on-self-decoration":{foreground:G[`vira-blue-100`],background:G[`vira-blue-300`]},"vira-blue-on-self-invisible":{foreground:G[`vira-blue-250`],background:G[`vira-blue-300`]},"vira-blue-on-self-lowest-contrast":{foreground:G[`vira-blue-200`],background:G[`vira-blue-250`]},"vira-brand-foreground-highest-contrast":{foreground:G[`vira-brand-50`]},"vira-brand-foreground-small-body":{foreground:G[`vira-brand-200`]},"vira-brand-foreground-body":{foreground:G[`vira-brand-300`]},"vira-brand-foreground-non-body":{foreground:G[`vira-brand-400`]},"vira-brand-foreground-placeholder":{foreground:G[`vira-brand-500`]},"vira-brand-foreground-decoration":{foreground:G[`vira-brand-700`]},"vira-brand-foreground-invisible":{foreground:G[`vira-brand-900`]},"vira-brand-foreground-lowest-contrast":{foreground:G[`vira-brand-1000`]},"vira-brand-behind-bg-highest-contrast":{background:G[`vira-brand-50`]},"vira-brand-behind-bg-small-body":{background:G[`vira-brand-200`]},"vira-brand-behind-bg-body":{background:G[`vira-brand-300`]},"vira-brand-behind-bg-non-body":{background:G[`vira-brand-400`]},"vira-brand-behind-bg-placeholder":{background:G[`vira-brand-500`]},"vira-brand-behind-bg-decoration":{background:G[`vira-brand-700`]},"vira-brand-behind-bg-invisible":{background:G[`vira-brand-900`]},"vira-brand-behind-bg-lowest-contrast":{background:G[`vira-brand-1000`]},"vira-brand-behind-fg-highest-contrast":{background:G[`vira-brand-1000`]},"vira-brand-behind-fg-small-body":{background:G[`vira-brand-1000`]},"vira-brand-behind-fg-body":{background:G[`vira-brand-900`]},"vira-brand-behind-fg-non-body":{background:G[`vira-brand-550`]},"vira-brand-behind-fg-placeholder":{background:G[`vira-brand-450`]},"vira-brand-behind-fg-decoration":{background:G[`vira-brand-350`]},"vira-brand-behind-fg-invisible":{background:G[`vira-brand-200`]},"vira-brand-behind-fg-lowest-contrast":{background:G[`vira-brand-50`]},"vira-brand-on-self-highest-contrast":{foreground:G[`vira-brand-50`],background:G[`vira-brand-1000`]},"vira-brand-on-self-small-body":{foreground:G[`vira-brand-200`],background:G[`vira-brand-1000`]},"vira-brand-on-self-body":{foreground:G[`vira-brand-250`],background:G[`vira-brand-900`]},"vira-brand-on-self-non-body":{foreground:G[`vira-brand-250`],background:G[`vira-brand-700`]},"vira-brand-on-self-header":{foreground:G[`vira-brand-250`],background:G[`vira-brand-500`]},"vira-brand-on-self-placeholder":{foreground:G[`vira-brand-100`],background:G[`vira-brand-400`]},"vira-brand-on-self-decoration":{foreground:G[`vira-brand-100`],background:G[`vira-brand-300`]},"vira-brand-on-self-invisible":{foreground:G[`vira-brand-250`],background:G[`vira-brand-300`]},"vira-brand-on-self-lowest-contrast":{foreground:G[`vira-brand-200`],background:G[`vira-brand-250`]},"vira-purple-foreground-highest-contrast":{foreground:G[`vira-purple-50`]},"vira-purple-foreground-small-body":{foreground:G[`vira-purple-100`]},"vira-purple-foreground-body":{foreground:G[`vira-purple-200`]},"vira-purple-foreground-non-body":{foreground:G[`vira-purple-250`]},"vira-purple-foreground-placeholder":{foreground:G[`vira-purple-400`]},"vira-purple-foreground-decoration":{foreground:G[`vira-purple-600`]},"vira-purple-foreground-invisible":{foreground:G[`vira-purple-800`]},"vira-purple-foreground-lowest-contrast":{foreground:G[`vira-purple-1000`]},"vira-purple-behind-bg-highest-contrast":{background:G[`vira-purple-50`]},"vira-purple-behind-bg-small-body":{background:G[`vira-purple-100`]},"vira-purple-behind-bg-body":{background:G[`vira-purple-200`]},"vira-purple-behind-bg-non-body":{background:G[`vira-purple-300`]},"vira-purple-behind-bg-header":{background:G[`vira-purple-350`]},"vira-purple-behind-bg-placeholder":{background:G[`vira-purple-400`]},"vira-purple-behind-bg-decoration":{background:G[`vira-purple-600`]},"vira-purple-behind-bg-invisible":{background:G[`vira-purple-800`]},"vira-purple-behind-bg-lowest-contrast":{background:G[`vira-purple-1000`]},"vira-purple-behind-fg-highest-contrast":{background:G[`vira-purple-1000`]},"vira-purple-behind-fg-small-body":{background:G[`vira-purple-1000`]},"vira-purple-behind-fg-body":{background:G[`vira-purple-650`]},"vira-purple-behind-fg-non-body":{background:G[`vira-purple-600`]},"vira-purple-behind-fg-header":{background:G[`vira-purple-400`]},"vira-purple-behind-fg-placeholder":{background:G[`vira-purple-300`]},"vira-purple-behind-fg-decoration":{background:G[`vira-purple-250`]},"vira-purple-behind-fg-invisible":{background:G[`vira-purple-100`]},"vira-purple-behind-fg-lowest-contrast":{background:G[`vira-purple-50`]},"vira-purple-on-self-highest-contrast":{foreground:G[`vira-purple-50`],background:G[`vira-purple-1000`]},"vira-purple-on-self-small-body":{foreground:G[`vira-purple-100`],background:G[`vira-purple-900`]},"vira-purple-on-self-body":{foreground:G[`vira-purple-100`],background:G[`vira-purple-800`]},"vira-purple-on-self-non-body":{foreground:G[`vira-purple-100`],background:G[`vira-purple-500`]},"vira-purple-on-self-header":{foreground:G[`vira-purple-200`],background:G[`vira-purple-500`]},"vira-purple-on-self-placeholder":{foreground:G[`vira-purple-200`]},"vira-purple-on-self-decoration":{foreground:G[`vira-purple-200`],background:G[`vira-purple-300`]},"vira-purple-on-self-invisible":{foreground:G[`vira-purple-200`],background:G[`vira-purple-250`]},"vira-purple-on-self-lowest-contrast":{foreground:G[`vira-purple-100`],background:G[`vira-purple-150`]},"vira-pink-foreground-highest-contrast":{foreground:G[`vira-pink-50`]},"vira-pink-foreground-small-body":{foreground:G[`vira-pink-200`]},"vira-pink-foreground-body":{foreground:G[`vira-pink-300`]},"vira-pink-foreground-non-body":{foreground:G[`vira-pink-400`]},"vira-pink-foreground-placeholder":{foreground:G[`vira-pink-600`]},"vira-pink-foreground-decoration":{foreground:G[`vira-pink-700`]},"vira-pink-foreground-invisible":{foreground:G[`vira-pink-900`]},"vira-pink-foreground-lowest-contrast":{foreground:G[`vira-pink-1000`]},"vira-pink-behind-bg-highest-contrast":{background:G[`vira-pink-50`]},"vira-pink-behind-bg-small-body":{background:G[`vira-pink-100`]},"vira-pink-behind-bg-body":{background:G[`vira-pink-300`]},"vira-pink-behind-bg-non-body":{background:G[`vira-pink-400`]},"vira-pink-behind-bg-placeholder":{background:G[`vira-pink-600`]},"vira-pink-behind-bg-decoration":{background:G[`vira-pink-750`]},"vira-pink-behind-bg-invisible":{background:G[`vira-pink-900`]},"vira-pink-behind-bg-lowest-contrast":{background:G[`vira-pink-1000`]},"vira-pink-behind-fg-highest-contrast":{background:G[`vira-pink-1000`]},"vira-pink-behind-fg-small-body":{background:G[`vira-pink-1000`]},"vira-pink-behind-fg-body":{background:G[`vira-pink-800`]},"vira-pink-behind-fg-non-body":{background:G[`vira-pink-600`]},"vira-pink-behind-fg-placeholder":{background:G[`vira-pink-450`]},"vira-pink-behind-fg-decoration":{background:G[`vira-pink-300`]},"vira-pink-behind-fg-invisible":{background:G[`vira-pink-100`]},"vira-pink-behind-fg-lowest-contrast":{background:G[`vira-pink-50`]},"vira-pink-on-self-highest-contrast":{foreground:G[`vira-pink-50`],background:G[`vira-pink-1000`]},"vira-pink-on-self-small-body":{foreground:G[`vira-pink-200`],background:G[`vira-pink-1000`]},"vira-pink-on-self-body":{foreground:G[`vira-pink-250`],background:G[`vira-pink-900`]},"vira-pink-on-self-non-body":{foreground:G[`vira-pink-250`],background:G[`vira-pink-800`]},"vira-pink-on-self-header":{foreground:G[`vira-pink-250`],background:G[`vira-pink-500`]},"vira-pink-on-self-placeholder":{foreground:G[`vira-pink-250`],background:G[`vira-pink-450`]},"vira-pink-on-self-decoration":{foreground:G[`vira-pink-250`],background:G[`vira-pink-400`]},"vira-pink-on-self-invisible":{foreground:G[`vira-pink-250`],background:G[`vira-pink-300`]},"vira-pink-on-self-lowest-contrast":{foreground:G[`vira-pink-200`],background:G[`vira-pink-250`]},"vira-grey-foreground-highest-contrast":{foreground:G[`vira-grey-50`]},"vira-grey-foreground-small-body":{foreground:G[`vira-grey-100`]},"vira-grey-foreground-body":{foreground:G[`vira-grey-300`]},"vira-grey-foreground-non-body":{foreground:G[`vira-grey-350`]},"vira-grey-foreground-header":{foreground:G[`vira-grey-400`]},"vira-grey-foreground-placeholder":{foreground:G[`vira-grey-450`]},"vira-grey-foreground-decoration":{foreground:G[`vira-grey-550`]},"vira-grey-foreground-invisible":{foreground:G[`vira-grey-600`]},"vira-grey-foreground-lowest-contrast":{foreground:G[`vira-grey-1000`]},"vira-grey-behind-bg-highest-contrast":{background:G[`vira-grey-50`]},"vira-grey-behind-bg-small-body":{background:G[`vira-grey-100`]},"vira-grey-behind-bg-body":{background:G[`vira-grey-300`]},"vira-grey-behind-bg-non-body":{background:G[`vira-grey-350`]},"vira-grey-behind-bg-header":{background:G[`vira-grey-400`]},"vira-grey-behind-bg-placeholder":{background:G[`vira-grey-450`]},"vira-grey-behind-bg-decoration":{background:G[`vira-grey-550`]},"vira-grey-behind-bg-invisible":{background:G[`vira-grey-600`]},"vira-grey-behind-bg-lowest-contrast":{background:G[`vira-grey-1000`]},"vira-grey-behind-fg-highest-contrast":{background:G[`vira-grey-1000`]},"vira-grey-behind-fg-small-body":{background:G[`vira-grey-1000`]},"vira-grey-behind-fg-body":{background:G[`vira-grey-550`]},"vira-grey-behind-fg-non-body":{background:G[`vira-grey-500`]},"vira-grey-behind-fg-header":{background:G[`vira-grey-450`]},"vira-grey-behind-fg-placeholder":{background:G[`vira-grey-400`]},"vira-grey-behind-fg-decoration":{background:G[`vira-grey-350`]},"vira-grey-behind-fg-invisible":{background:G[`vira-grey-100`]},"vira-grey-behind-fg-lowest-contrast":{background:G[`vira-grey-50`]},"vira-grey-on-self-highest-contrast":{foreground:G[`vira-grey-50`],background:G[`vira-grey-1000`]},"vira-grey-on-self-small-body":{foreground:G[`vira-grey-100`],background:G[`vira-grey-750`]},"vira-grey-on-self-body":{foreground:G[`vira-grey-200`],background:G[`vira-grey-600`]},"vira-grey-on-self-non-body":{foreground:G[`vira-grey-200`],background:G[`vira-grey-500`]},"vira-grey-on-self-header":{foreground:G[`vira-grey-200`],background:G[`vira-grey-450`]},"vira-grey-on-self-placeholder":{foreground:G[`vira-grey-150`],background:G[`vira-grey-400`]},"vira-grey-on-self-decoration":{foreground:G[`vira-grey-200`],background:G[`vira-grey-400`]},"vira-grey-on-self-invisible":{foreground:G[`vira-grey-200`],background:G[`vira-grey-300`]},"vira-grey-on-self-lowest-contrast":{foreground:G[`vira-grey-200`],background:G[`vira-grey-250`]},"vira-tan-foreground-highest-contrast":{foreground:G[`vira-tan-50`]},"vira-tan-foreground-small-body":{foreground:G[`vira-tan-200`]},"vira-tan-foreground-body":{foreground:G[`vira-tan-300`]},"vira-tan-foreground-non-body":{foreground:G[`vira-tan-400`]},"vira-tan-foreground-placeholder":{foreground:G[`vira-tan-500`]},"vira-tan-foreground-decoration":{foreground:G[`vira-tan-700`]},"vira-tan-foreground-invisible":{foreground:G[`vira-tan-800`]},"vira-tan-foreground-lowest-contrast":{foreground:G[`vira-tan-1000`]},"vira-tan-behind-bg-highest-contrast":{background:G[`vira-tan-50`]},"vira-tan-behind-bg-small-body":{background:G[`vira-tan-200`]},"vira-tan-behind-bg-body":{background:G[`vira-tan-300`]},"vira-tan-behind-bg-non-body":{background:G[`vira-tan-400`]},"vira-tan-behind-bg-placeholder":{background:G[`vira-tan-600`]},"vira-tan-behind-bg-decoration":{background:G[`vira-tan-700`]},"vira-tan-behind-bg-invisible":{background:G[`vira-tan-800`]},"vira-tan-behind-bg-lowest-contrast":{background:G[`vira-tan-1000`]},"vira-tan-behind-fg-highest-contrast":{background:G[`vira-tan-1000`]},"vira-tan-behind-fg-small-body":{background:G[`vira-tan-1000`]},"vira-tan-behind-fg-body":{background:G[`vira-tan-750`]},"vira-tan-behind-fg-non-body":{background:G[`vira-tan-600`]},"vira-tan-behind-fg-placeholder":{background:G[`vira-tan-450`]},"vira-tan-behind-fg-decoration":{background:G[`vira-tan-350`]},"vira-tan-behind-fg-invisible":{background:G[`vira-tan-100`]},"vira-tan-behind-fg-lowest-contrast":{background:G[`vira-tan-50`]},"vira-tan-on-self-highest-contrast":{foreground:G[`vira-tan-50`],background:G[`vira-tan-1000`]},"vira-tan-on-self-small-body":{foreground:G[`vira-tan-200`],background:G[`vira-tan-1000`]},"vira-tan-on-self-body":{foreground:G[`vira-tan-250`],background:G[`vira-tan-800`]},"vira-tan-on-self-non-body":{foreground:G[`vira-tan-250`],background:G[`vira-tan-700`]},"vira-tan-on-self-header":{foreground:G[`vira-tan-250`],background:G[`vira-tan-500`]},"vira-tan-on-self-placeholder":{foreground:G[`vira-tan-250`],background:G[`vira-tan-450`]},"vira-tan-on-self-decoration":{foreground:G[`vira-tan-250`],background:G[`vira-tan-400`]},"vira-tan-on-self-invisible":{foreground:G[`vira-tan-250`],background:G[`vira-tan-300`]},"vira-tan-on-self-lowest-contrast":{foreground:G[`vira-tan-200`],background:G[`vira-tan-250`]},"vira-disabled":{foreground:G[`vira-grey-500`],background:G[`vira-grey-700`]},"vira-red-behind-fg-header":{background:G[`vira-red-450`]},"vira-blue-behind-fg-header":{background:G[`vira-blue-500`]},"vira-brand-behind-fg-header":{background:G[`vira-brand-500`]},"vira-pink-behind-fg-header":{background:G[`vira-pink-500`]},"vira-tan-behind-fg-header":{background:G[`vira-tan-500`]}}}),dD=`6px`,q=qd({"vira-form-border-color":K.colors[`vira-grey-foreground-decoration`].foreground.value,"vira-form-placeholder-color":K.colors[`vira-grey-foreground-placeholder`].foreground.value,"vira-form-background-color":K.colors[aD].background.value,"vira-form-foreground-color":K.colors[aD].foreground.value,"vira-form-modal-backdrop-color":`rgba(0, 0, 0, 0.35)`,"vira-form-secondary-body-foreground":K.colors[`vira-grey-foreground-header`].foreground.value,"vira-form-text-selection-color":K.colors[`vira-brand-behind-bg-decoration`].background.value,"vira-form-selection-hover-color":K.colors[`vira-brand-behind-bg-invisible`].background.value,"vira-form-selection-active-color":K.colors[`vira-brand-behind-bg-decoration`].background.value,"vira-form-error-color":K.colors[`vira-red-behind-bg-non-body`].background.value,"vira-form-error-hover-color":K.colors[`vira-red-behind-bg-header`].background.value,"vira-form-error-active-color":K.colors[`vira-red-behind-bg-body`].background.value,"vira-form-warning-color":K.colors[`vira-yellow-behind-bg-non-body`].background.value,"vira-form-warning-hover-color":K.colors[`vira-yellow-behind-bg-header`].background.value,"vira-form-warning-active-color":K.colors[`vira-yellow-behind-bg-body`].background.value,"vira-form-positive-color":K.colors[`vira-green-behind-bg-non-body`].background.value,"vira-form-positive-hover-color":K.colors[`vira-green-behind-bg-header`].background.value,"vira-form-positive-active-color":K.colors[`vira-green-behind-bg-body`].background.value,"vira-form-success-color":K.colors[`vira-green-behind-bg-non-body`].background.value,"vira-form-label-font-weight":EE[`vira-font-weight-bold`].value,"vira-form-small-text-size":`12px`,"vira-form-medium-text-size":`14px`,"vira-form-large-text-size":`16px`,"vira-form-radius":dD,"vira-form-wrapper-radius":`12px`,"vira-form-focus-outline-color":K.colors[`vira-brand-foreground-header`].foreground.value,"vira-form-focus-outline-border-radius":V`calc(var(--vira-form-radius, ${j(dD)}) + 2px)`,"vira-form-plain-color":G[`vira-grey-100`].value,"vira-form-plain-hover-color":K.colors[`vira-grey-foreground-invisible`].foreground.value,"vira-form-plain-active-color":K.colors[`vira-grey-foreground-decoration`].foreground.value,"vira-form-accent-primary-color":K.colors[`vira-brand-behind-bg-non-body`].background.value,"vira-form-accent-primary-hover-color":K.colors[`vira-brand-behind-bg-header`].background.value,"vira-form-accent-primary-active-color":K.colors[`vira-brand-behind-bg-body`].background.value,"vira-form-danger-color":K.colors[`vira-red-behind-bg-non-body`].background.value,"vira-form-danger-hover-color":K.colors[`vira-red-behind-bg-header`].background.value,"vira-form-danger-active-color":K.colors[`vira-red-behind-bg-body`].background.value,"vira-form-filled-background-color":K.colors[`vira-grey-foreground-invisible`].foreground.value,"vira-form-filled-active-background-color":K.colors[`vira-grey-foreground-decoration`].foreground.value}),fD=`retry-position`;function pD({name:e,flipBlock:t}){return t?`--${e} flip-block`:`--${e}`}function mD({selector:e,fallbacks:t}){let n=t.map(e=>pD(e)),r=j(fD);return V`
        /*
            Anchored through showPopover({source}).
        */
        ${j(e||`:host`)} {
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

            position-try-fallbacks: ${j(n.join(`, `)||`none`)};
        }

        /*
            Browsers keep using the last position-try-fallbacks entry that fit until it no longer
            fits, even when an earlier entry fits again, so without this the popover would not return
            to its default position after a resize or scroll. Changing the computed
            position-try-fallbacks value is what makes browsers start over from the first entry, so
            this repeats an entry, which does not change the result.
        */
        ${e?V`
                  ${j(e)}.${r}
              `:j(`:host(.${fD})`)} {
            position-try-fallbacks: ${j([...n,...n.slice(-1)].join(`, `)||`none`)};
        }

        ${j(t.map(({name:e,styles:t})=>`@position-try --${e} {${t.cssText}}`).join(`
`))}
    `}var hD=`vira-`,gD=pE({assertInputs(e){if(!e.tagName.startsWith(`vira-`))throw Error(`Tag name should start with '${hD}' but got '${e.tagName}'`)}});async function _D(e=1){let t=new Be;function n(){requestAnimationFrame(()=>{e--,e?n():t.resolve()})}return n(),t.promise}function vD(e,t){return{element:e,children:yD({startingElement:e,maxDepth:t??0,currentDepth:0})}}function yD({startingElement:e,maxDepth:t,currentDepth:n}){return bD(e).map(e=>{let r=n+1;return{element:e,children:t&&r>=Math.abs(t)?[]:yD({startingElement:e,maxDepth:t,currentDepth:r})}})}function bD(e){return[...e.children,...e.shadowRoot?.children??[]]}function xD(e){return e.matches(`:focus`)}function SD(e,t,n={}){let r=n.useOriginalTarget?e.target:e.currentTarget;if(!(r instanceof t)){let i=t.name,a=r?.constructor.name,o=n.useOriginalTarget?`Current target from event '${e.type}' was not of type '${i}'. Got '${a}'.`:`Target from event '${e.type}' was not of type '${i}'. Got '${a}'.`;throw Error(o)}return r}function CD(e,t){if(!e.isConnected)return t(),()=>{};let n=new MutationObserver(async()=>{e.isConnected||(n.disconnect(),await t())});return n.observe(document.body,{childList:!0,subtree:!0}),()=>n.disconnect()}function wD(e){let t=0,n=document.activeElement||void 0;for(;n;){if(e({depth:t,element:n}))return t;n=n.shadowRoot?.activeElement||void 0,n&&++t}return t}function TD(e,t){return e>t}function ED(e,t){return e<t}function DD(e){e.scrollIntoView({behavior:`smooth`,inline:`nearest`,block:`nearest`}),e.focus()}var OD;(function(e){e.Up=`up`,e.Down=`down`,e.Left=`left`,e.Right=`right`})(OD||={});var kD;(function(e){e.Enter=`enter`,e.Exit=`exit`,e.Activate=`activate`,e.Focus=`focus`,e.Navigate=`navigate`,e.Pibling=`pibling`})(kD||={});function AD(e){let t={x:-1,y:-1},n;for(;t.y<e.length-1&&!n;){t.y++;let r=e[t.y];for(;r&&t.x<r.length-1&&!n;){t.x++;let e=r[t.x];if(e){if(e.navEntry.navParams.group){let t=AD(e.children);t&&(n=t.node)}else e.navEntry.navParams.disabled||(n=e)}}}if(n)return{node:n,coords:t}}function jD({navTree:e,currentlyFocused:t,direction:n,allowWrapping:r,shouldSkipHoles:i,blockPerpendicularNavigation:a,navigationPositionHistory:o}){if(!t){let t=AD(e.children);return t?(DD(t.node.element),{success:!0,wrapped:!1,defaulted:!0,newElement:t.node.element,coords:t.coords,direction:n,navAction:kD.Navigate}):{success:!1,reason:`no default element to focus`,direction:n,navAction:kD.Navigate}}let{nextNode:s,requiresWrapping:c,coords:l,cursorCoords:u,isVertical:d}=MD({treePosition:t.position,direction:n,shouldSkipHoles:i,blockPerpendicularNavigation:a,navigationPositionHistory:o}),f=r||!c;return s&&f?(DD(s.element),ID({navigationPositionHistory:o,coords:l,cursorCoords:u,isVertical:d,sourcePosition:t.position,targetNode:s}),{success:!0,defaulted:!1,newElement:s.element,wrapped:c,direction:n,navAction:kD.Navigate,coords:l}):s?f?{success:!1,reason:`no conditions matched`,direction:n,navAction:kD.Navigate}:{success:!1,reason:`wrapping blocked`,direction:n,navAction:kD.Navigate}:{success:!1,reason:`failed to find node to focus`,direction:n,navAction:kD.Navigate}}function MD({treePosition:e,direction:t,shouldSkipHoles:n,blockPerpendicularNavigation:r,navigationPositionHistory:i}){let a=e.ancestorChain[e.ancestorChain.length-1]?.node,o=e.node.root?void 0:e.node.navEntry,s=Math.max(a?.children.length??0,PD(a?.children??[]))+1,c=!1,l,u=1;for(;!c||!l;)if(l=ND({treePosition:e,direction:t,step:u,shouldSkipHoles:n,blockPerpendicularNavigation:r,navigationPositionHistory:i}),c=!!l.nextNode&&!l.nextNode.navEntry.navParams.disabled&&l.nextNode.navEntry!==o,u++,u>s)return{nextNode:void 0,requiresWrapping:l.requiresWrapping,coords:l.coords,cursorCoords:l.cursorCoords,isVertical:l.isVertical};return l}function ND({treePosition:e,direction:t,step:n,shouldSkipHoles:r,blockPerpendicularNavigation:i,navigationPositionHistory:a}){let o=e.ancestorChain[e.ancestorChain.length-1]?.node;Hc.isDefined(o,`missing parent`);let s=(t===OD.Down||t===OD.Up)&&(i||o.children.length>1),c=e.node.root?void 0:e.node.navEntry,l=t===OD.Down||t===OD.Right?n:-1*n,u=l<0?TD:ED,d=zl(e.nodeCoords.y+l,{min:0,max:o.children.length-1,takeOverflow:!0}),f=zl(e.nodeCoords.x+l,{min:0,max:PD(o.children)-1,takeOverflow:!0}),p=FD({history:a?.lastXByRow,key:e.nodeCoords.y,origin:d,sourceEntry:c})??LD(e),m=FD({history:a?.lastYByColumn,key:e.nodeCoords.x,origin:f,sourceEntry:c})??e.nodeCoords.y,h=s?d:m,g=s?p:f,_=RD(s?{nodes:Lc.isDefined(o.children[h]),shouldSkipHoles:r,index:g}:{nodes:o.children.map(e=>e[g]),shouldSkipHoles:r,index:h}),ee=s?_?.index??g:g,te=s?h:_?.index??h,ne=s?u(h,e.nodeCoords.y):u(g,e.nodeCoords.x);return{nextNode:_?.node,requiresWrapping:ne,coords:{x:ee,y:te},cursorCoords:{x:s?p:g,y:s?h:m},isVertical:s}}function PD(e){return e.reduce((e,t)=>Math.max(e,t.length),0)}function FD({history:e,key:t,origin:n,sourceEntry:r}){let i=e?.get(t);if(i&&i.entry===r&&i.origin===n)return i.cursor}function ID({navigationPositionHistory:e,coords:t,cursorCoords:n,isVertical:r,sourcePosition:i,targetNode:a}){let o={x:a.navEntry.navParams.x??t.x,y:a.navEntry.navParams.y??t.y};r&&o.x!==n.x?e.lastXByRow.set(o.y,{entry:a.navEntry,origin:i.nodeCoords.y,cursor:n.x}):!r&&o.y!==n.y&&e.lastYByColumn.set(o.x,{entry:a.navEntry,origin:i.nodeCoords.x,cursor:n.y})}function LD(e){let t=e.node;return t.root||t.navEntry.navParams.x==null?e.nodeCoords.x:t.navEntry.navParams.x+Math.floor(((t.navEntry.navParams.width||1)-1)/2)}function RD({nodes:e,shouldSkipHoles:t,index:n}){let r=e[n];if(r&&(t||!r.navEntry.navParams.disabled))return{node:r,index:n};if(t)return;let i=e.flatMap((e,t)=>e&&!e.navEntry.navParams.disabled?[{node:e,index:t}]:[]);return i.findLast(e=>e.index<n)??i.find(e=>e.index>n)}function zD({currentlyFocused:e,direction:t,allowWrapping:n,shouldSkipHoles:r,blockPerpendicularNavigation:i}){let a=e.position.ancestorChain[e.position.ancestorChain.length-1];if(!a)return{success:!1,reason:`no parent to find a pibling from`,direction:t,navAction:kD.Pibling};let{nextNode:o,requiresWrapping:s,coords:c}=MD({treePosition:a,direction:t,shouldSkipHoles:r,blockPerpendicularNavigation:i}),l=o?.navEntry.navParams.group?AD(o.children):{node:o,coords:c},u=n||!s;return!l||!l.node?{success:!1,reason:`no node to navigate to`,direction:t,navAction:kD.Pibling}:u?(DD(l.node.element),{success:!0,defaulted:!1,newElement:l.node.element,wrapped:s,coords:l.coords,direction:t,navAction:kD.Pibling}):{success:!1,reason:`wrapping blocked`,direction:t,navAction:kD.Pibling}}var BD;(function(e){e.Disabled=`disabled`,e.Group=`group`,e.Focused=`focused`,e.Active=`active`})(BD||={});var VD={name:`data-nav`,js(e){return e?`[${VD.name}*="${e}"]`:`[${VD.name}]`},css({baseSelector:e=``,navValue:t}={}){return V`
            ${j(e)}${j(VD.js(t))}
        `}},HD=`navEntry`;function UD(e){return HD in e}function WD(e){if(UD(e)){let t=e[HD];return Lc.instanceOf(t,KD,`Invalid nav entry`)}}function GD(e){return t=>{e.navParams.group||e.navParams.disabled||e.navController.locked||(t.type===`mousedown`&&!e.navController.options.activateOnMouseUp||t.type===`mouseup`&&e.navController.options.activateOnMouseUp?t.target===e.element&&e.activate(!0):t.type===`mouseup`||t.type===`focus`?t.target===e.element&&e.focus(!0):t.type===`mousemove`?t.target===e.element&&e.navValue!==BD.Active&&e.focus(!0):(t.type===`blur`||t.type===`mouseleave`)&&t.target===e.element&&(e.activate(!1),e.focus(!1)))}}var KD=class{element;navParams;navTreeNode;navValue;eventListener=GD(this);constructor(e,t,n){this.element=e,this.navParams=n,this.attachListeners(),this.navController=t}set navController(e){this._navController!==e&&(this._navController?.removeNavEntry(this),this._navController=e,e.addNavEntry(this))}get navController(){return Hc.isDefined(this._navController,`this.navController has not been set in NavEntry constructor yet.`),this._navController}clearNavValue(){this.navParams.group||this.navController.locked||(Bl(this).navValue=void 0,this.element.setAttribute(VD.name,``),xD(this.element)&&this.element.blur())}focus(e,t){let n=this.navValue,r=e===(n===BD.Focused);if(!(this.navParams.group||this.navController.locked||r||!e&&this.navController.options.alwaysRequireFocused))return e?(this.setNavValue(BD.Focused),xD(this.element)||this.element.focus()):(this.removeNavValue(BD.Focused),xD(this.element)&&this.element.blur()),t||this.navParams.listeners?.focus?.({element:this.element,navEntry:this,enabled:e,previousNavValue:n}),this.navController.triggerNavEntry(this,e,kD.Focus)}activate(e){let t=this.navValue,n=e===(t===BD.Active);if(!(this.navParams.group||this.navController.locked||n))return this.focus(e,!0),e?this.setNavValue(BD.Active):this.setNavValue(BD.Focused),this.navParams.listeners?.activate?.({element:this.element,navEntry:this,enabled:e,previousNavValue:t}),this.navController.triggerNavEntry(this,e,kD.Activate)}setNavValue(e){Bl(this).navValue=e,this.element.setAttribute(VD.name,e)}removeNavValue(e){this.navValue===e&&(Bl(this).navValue=void 0,this.element.setAttribute(VD.name,``))}attachListeners(){this.element.addEventListener(`mousemove`,this.eventListener,!0),this.element.addEventListener(`mouseleave`,this.eventListener,!0),this.element.addEventListener(`mousedown`,this.eventListener,!0),this.element.addEventListener(`mouseup`,this.eventListener,!0),this.element.addEventListener(`focus`,this.eventListener,!0),this.element.addEventListener(`blur`,this.eventListener,!0)}};function qD(e,t){Object.entries(t).forEach(([t,n])=>{A.isBoolean(n)&&n?e.setAttribute(t,``):A.isBoolean(n)||n==null?e.removeAttribute(t):e.setAttribute(t,String(n))})}var JD=Mw(class extends Nw{element;lastKey;constructor(e){super(e),this.element=KT(e,`modifyElement`)}render(e,t,n){return e!==this.lastKey&&(t(this.element),this.lastKey=e),n?.(this.element),wd}});function YD(e){return`group`in e?BD.Group:e.disabled?BD.Disabled:``}function XD(e,t={}){return JD(y(Ul(t,[`autoFocus`,`listeners`])),n=>{e.needsUpdate=!0;let r=!t.group&&!t.disabled;Hc.instanceOf(n,HTMLElement);let i=WD(n),a=i||new KD(n,e,t);qD(n,{[VD.name]:r&&a.navValue||YD(t),tabindex:r?0:-1}),UD(n)?(a.navParams=t,a.navController=e):n[HD]=a,!i&&t.autoFocus&&r&&window.requestAnimationFrame(()=>{WD(n)?.focus(!0)}),r?n.style.setProperty(`cursor`,`pointer`):n.style.removeProperty(`cursor`),e.queueDefaultFocus(!0)},e=>{let n=WD(e);n&&(n.navParams={...n.navParams,listeners:t.listeners})})}function ZD(e,t){if(!t)return{success:!1,reason:`no focused node to enter into`,direction:void 0,navAction:kD.Enter};if(!t.position.node.children.length)return{success:!1,reason:`no children to enter into`,direction:void 0,navAction:kD.Enter};let n=t.position.node.children[0]?.[0];return n?(DD(n.element),{success:!0,defaulted:!1,wrapped:!1,newElement:n.element,direction:void 0,navAction:kD.Enter,coords:{x:0,y:0}}):{success:!1,reason:`failed to find first child to enter into`,direction:void 0,navAction:kD.Enter}}function QD(e,t){return $D([{ancestorChain:[],node:e,nodeCoords:{x:0,y:0}}],e.children,t)}function $D(e,t,n){for(let r=0;r<t.length;r++){let i=t[r];for(let t=0;t<i.length;t++){let a=i[t];if(!a)continue;let o={ancestorChain:e,nodeCoords:{x:t,y:r},node:a};if(n(o))return o;let s=$D(e.concat(o),a.children,n);if(s)return s}}}function eO(e,t){let n=QD(e,({node:e})=>!e.root&&e.navEntry===t);if(!n)throw Error(`Failed to find NavEntry in NavTree.`);return n}function tO(e,t){if(!t)return{success:!1,reason:`no focused node to exit out of`,direction:void 0,navAction:kD.Exit};let n=t.position.ancestorChain.toReversed().find(e=>!e.node.root&&!e.node.navEntry.navParams.group)?.node;if(!n||n.root)return{success:!1,reason:`failed to find ancestor, nothing to exit to`,direction:void 0,navAction:kD.Exit};let{nodeCoords:r}=eO(e,n.navEntry);return DD(n.element),{success:!0,defaulted:!1,wrapped:!1,newElement:n.element,direction:void 0,navAction:kD.Exit,coords:r}}var nO=class extends eu()(`nav-exit`){},rO=class extends eu()(`nav-activate`){},iO=class extends eu()(`nav-focus`){},aO=class extends eu()(`nav-enter`){},oO=class extends eu()(`nav-navigate`){},sO=class extends eu()(`nav-navigate-pibling`){};function cO(e){return{root:!0,children:lO(e)?.children||[]}}function lO(e){let t=e.element;if(!(t instanceof HTMLElement))return;let n=WD(t),r=uO(e);if(n?.navParams.group&&r.length||r.length||n)return{root:!1,element:t,navEntry:n,children:r}}function uO(e){let t=[],n=[];function r(e){if(!e.navEntry?.navParams.group||e.children.length){if(e.navEntry)t.push({height:e.navEntry.navParams.height||1,node:e,x:e.navEntry.navParams.x,y:e.navEntry.navParams.y||0});else{let t=new Set;e.children.forEach(e=>e.forEach(e=>{t.has(e)||(t.add(e),r(e))}))}}}e.children.forEach(e=>{let t=lO(e);t&&r(t)});let i=t.reduce((e,t)=>Math.max(e,t.y+(t.height===1/0?0:t.height-1)),0);t.forEach(e=>{rl(e.height===1/0?i-e.y+1:e.height,t=>e.y+t).forEach(t=>{let r=Qc(n,t,()=>({noX:[],withX:[],y:t}));e.x==null?r.noX.push(e.node):r.withX.push({x:e.x,node:e.node})})});let a=n.flatMap(e=>e.withX).reduce((e,t)=>{let n=t.node.navEntry?.navParams.width||1;return Math.max(e,t.x+(n===1/0?0:n-1))},0);return n.sort((e,t)=>e.y-t.y).map(e=>(e.withX.sort((e,t)=>e.x-t.x),e.withX.forEach(({x:t,node:n})=>{let r=n.navEntry?.navParams.width||1;rl(r===1/0?a-t+1:r,e=>t+e).forEach(t=>{e.noX[t]?e.noX.splice(t,0,n):e.noX[t]=n})}),e.noX)).filter(e=>e.some(A.isTruthy))}var dO=class extends ru{rootElement;options;constructor(e,t={}){super(),this.rootElement=e,this.options=t}needsUpdate=!1;locked=!1;navEntries=new Set;currentNavEntry;cachedNavTree;navigationPositionHistory={lastXByRow:new Map,lastYByColumn:new Map};recordNavigationPosition(e){let t=e.node.root?void 0:e.node.navEntry,n=t?.navParams.x??e.nodeCoords.x,r=t?.navParams.width||1,i=t?.navParams.y??e.nodeCoords.y,a=t?.navParams.height||1;a===1/0?this.navigationPositionHistory.lastXByRow.clear():rl(a,e=>i+e).forEach(e=>{this.navigationPositionHistory.lastXByRow.delete(e)}),r===1/0?this.navigationPositionHistory.lastYByColumn.clear():rl(r,e=>n+e).forEach(e=>{this.navigationPositionHistory.lastYByColumn.delete(e)})}getNavTree(){if(this.needsUpdate||!this.cachedNavTree){this.needsUpdate=!1;let e=this.buildNavTree();return this.syncCurrentNavEntry(e),e}return this.cachedNavTree}clearCurrentNavEntry(e){e?.removeDisconnectListener(),e&&this.currentNavEntry!==e||(this.currentNavEntry=void 0)}syncCurrentNavEntry(e){let t=this.currentNavEntry;if(t)try{let n=eO(e,t.entry);t.entry.navParams.group||t.entry.navParams.disabled?this.clearCurrentNavEntry(t):(this.currentNavEntry={...t,position:n},(t.position.nodeCoords.x!==n.nodeCoords.x||t.position.nodeCoords.y!==n.nodeCoords.y)&&this.recordNavigationPosition(n))}catch{this.clearCurrentNavEntry(t)}}focusDefaultElement(){AD(this.getNavTree().children)?.node.navEntry.focus(!0)}queueDefaultFocus(e=!1){this.options.alwaysRequireFocused&&(e||!this.currentNavEntry)&&(this.needsUpdate=!0,requestAnimationFrame(()=>{let e=this.currentNavEntry;e&&(this.getNavTree(),this.currentNavEntry)?e.entry.focus(!0):this.currentNavEntry||this.focusDefaultElement()}))}addNavEntry(e){this.needsUpdate=!0,this.navEntries.add(e),this.queueDefaultFocus()}removeNavEntry(e){this.needsUpdate=!0,this.navEntries.delete(e),this.queueDefaultFocus()}triggerNavEntry(e,t,n){if(this.locked)return{success:!1,direction:void 0,navAction:n,reason:`NavController is locked.`};if(!e)return{success:!1,direction:void 0,navAction:n,reason:`No nav entry to operate on.`};let r=QD(this.getNavTree(),({node:t})=>!t.root&&t.navEntry===e);if(!r)return{success:!1,direction:void 0,navAction:n,reason:`Nav entry is not in the current nav tree.`};t?(this.navEntries.forEach(t=>{t!==e&&t.clearNavValue()}),this.currentNavEntry?.removeDisconnectListener(),this.currentNavEntry={entry:e,navAction:n,position:r,removeDisconnectListener:CD(e.element,()=>{this.currentNavEntry?.entry.element===e.element&&(this.needsUpdate=!0,this.currentNavEntry=void 0,this.queueDefaultFocus())})},this.recordNavigationPosition(r)):this.currentNavEntry?.entry===e&&this.currentNavEntry.navAction===n&&!this.options.alwaysRequireFocused&&(this.currentNavEntry.removeDisconnectListener(),this.currentNavEntry=void 0);let i={success:!0,defaulted:!1,direction:void 0,newElement:e.element,wrapped:!1,navAction:n,coords:r.nodeCoords};return t&&(n===kD.Activate?this.dispatch(new rO({detail:i})):n===kD.Focus&&this.dispatch(new iO({detail:i}))),i}navigate({direction:e,allowWrapping:t,blockPerpendicularNavigation:n,shouldSkipHoles:r}){if(this.locked)return{success:!1,direction:e,navAction:kD.Navigate,reason:`NavController is locked.`};let i=jD({navTree:this.getNavTree(),currentlyFocused:this.currentNavEntry,direction:e,allowWrapping:t,shouldSkipHoles:!!r,blockPerpendicularNavigation:!!n,navigationPositionHistory:this.navigationPositionHistory});return this.dispatch(new oO({detail:i})),i}enterInto({fallbackToActivate:e}={}){if(this.locked)return{success:!1,direction:void 0,navAction:kD.Enter,reason:`NavController is locked.`};let t=ZD(this.getNavTree(),this.currentNavEntry);return!t.success&&e?this.activate():(this.dispatch(new aO({detail:t})),t)}activate(){return this.locked?{success:!1,direction:void 0,navAction:kD.Activate,reason:`NavController is locked.`}:this.currentNavEntry?.entry?this.currentNavEntry.entry.activate(!0)||{success:!1,direction:void 0,navAction:kD.Activate,reason:`Cannot activate a group`}:{success:!1,direction:void 0,navAction:kD.Activate,reason:`No focused NavEntry to activate.`}}deactivate(){return this.locked?{success:!1,direction:void 0,navAction:kD.Activate,reason:`NavController is locked.`}:this.currentNavEntry?.navAction===kD.Activate?this.currentNavEntry.entry.activate(!1)||{success:!1,direction:void 0,navAction:kD.Activate,reason:`Cannot deactivate a group`}:{success:!1,direction:void 0,navAction:kD.Activate,reason:`No active NavEntry to deactivate.`}}exitOutOf(){if(this.locked)return{success:!1,direction:void 0,navAction:kD.Exit,reason:`NavController is locked.`};let e=this.getNavTree();this.currentNavEntry?.navAction===kD.Activate&&this.currentNavEntry.entry.focus(!0);let t=tO(e,this.currentNavEntry);return this.dispatch(new nO({detail:t})),t}navigatePibling({allowWrapping:e,direction:t,blockPerpendicularNavigation:n,shouldSkipHoles:r}){if(this.locked)return{success:!1,direction:t,navAction:kD.Pibling,reason:`NavController is locked.`};let i=this.getNavTree(),a={...this.currentNavEntry?zD({currentlyFocused:this.currentNavEntry,direction:t,allowWrapping:e,shouldSkipHoles:!!r,blockPerpendicularNavigation:!!n}):jD({navTree:i,currentlyFocused:void 0,direction:t,allowWrapping:e,shouldSkipHoles:!!r,blockPerpendicularNavigation:!!n,navigationPositionHistory:this.navigationPositionHistory}),navAction:kD.Pibling};return this.dispatch(new sO({detail:a})),a}buildNavTree(){let e=cO(vD(this.rootElement));return this.cachedNavTree=e,e}},fO=globalThis.document,pO=class extends bw{constructor(){if(super({defaultValue:!!fO&&!fO.hidden,equalityCheck:A.strictEquals}),!fO)return;let e=e=>this.updateVisibility(e,fO);[`visibilitychange`,`pageshow`,`pagehide`,`focus`,`blur`].forEach(t=>globalThis.addEventListener(t,e))}updateVisibility(e,t){let n=hO.includes(e.type),r=mO.includes(e.type),i=n||!r&&(t.hasFocus()||!t.hidden);this.setValue(i)}},mO=[`blur`,`focusout`,`pagehide`],hO=[`focus`,`focusin`,`pageshow`],gO=new pO;function _O(e,t){return gO.listen(e,t)}function vO(e){return e instanceof HTMLInputElement&&(e.type===`text`||e.type===`search`||e.type===`email`||e.type===`url`||e.type===`tel`||e.type===`password`||e.type===`number`)||e instanceof HTMLTextAreaElement||e instanceof HTMLElement&&e.isContentEditable}function yO(){let e=!1;return wD(({element:t})=>(e=vO(t),e)),e}function bO(e){let t=e.composedPath()[0];if(!(t instanceof Element)||globalThis.getComputedStyle(t).display===`inline`)return!1;let n=t.getBoundingClientRect(),r=n.left+t.clientLeft,i=n.top+t.clientTop,a=e.clientX<r||e.clientX>=r+t.clientWidth,o=e.clientY<i||e.clientY>=i+t.clientHeight;return a&&t.scrollHeight>t.clientHeight||o&&t.scrollWidth>t.clientWidth}function xO({anchorRect:e,popoverRect:t}){let n=t.top+t.bottom<e.top+e.bottom,r=n?t.top:t.bottom,i=n?t.bottom:t.top,a=n?e.top:e.bottom,o=n?e.bottom:e.top;return[{x:t.left,y:r},{x:t.right,y:r},{x:t.right,y:i},{x:e.right,y:a},{x:e.right,y:o},{x:e.left,y:o},{x:e.left,y:a},{x:t.left,y:i}]}function SO({point:e,...t}){let n=xO(t);return n.reduce((t,r,i)=>{let a=Lc.isDefined(n.at(i-1));return r.y>e.y!=a.y>e.y&&e.x<(a.x-r.x)*(e.y-r.y)/(a.y-r.y)+r.x?!t:t},!1)}var CO;(function(e){e.Hover=`hover`,e.Click=`click`,e.Mousedown=`mousedown`,e.ContextMenu=`context-menu`})(CO||={});var wO={[CO.Hover]:{milliseconds:300}};function TO(e,t,n){return iu(e,t,e=>{n(e)})}var EO={milliseconds:500},DO=`data-popover-long-press`,OO=10,kO={[CO.Hover](e,t){return[TO(t,`mouseenter`,()=>{e.scheduleShow()}),TO(t,`focusin`,()=>{e.scheduleShow()}),TO(t,`mouseleave`,t=>{e.hideOnHoverExit(t)}),TO(t,`focusout`,()=>{e.isHovered()||e.hide()})]},[CO.Click](e,t){return[TO(t,`click`,t=>{t.detail===0&&yO()||e.toggle()}),TO(t,`keydown`,t=>{e.openOnArrow(t)})]},[CO.Mousedown](e,t){return[TO(t,`mousedown`,t=>{if(t.button===0&&!bO(t)){let n=t.composedPath()[0];n instanceof Element&&vO(n)||(t.preventDefault(),t.composedPath().find(e=>e instanceof HTMLElement&&e.tabIndex>=0)?.focus({preventScroll:!0,focusVisible:!1})),e.toggle()}}),TO(t,`click`,t=>{t.detail===0&&!yO()&&e.toggle()}),TO(t,`keydown`,t=>{e.openOnArrow(t)})]},[CO.ContextMenu](e,t){let n=!1,r;function i(){clearTimeout(r?.timeout),r=void 0,t.removeAttribute(DO)}let a;function o(){a?.abort(),a=void 0}function s(){o();let e=new AbortController;a=e;function t(e){e.stopImmediatePropagation(),e.preventDefault(),e.type===`click`&&o()}[`mousedown`,`mouseup`,`click`].forEach(n=>{globalThis.addEventListener(n,t,{capture:!0,signal:e.signal})}),globalThis.addEventListener(`pointerdown`,o,{capture:!0,signal:e.signal})}return[o,TO(t,`pointerdown`,a=>{n=!1,i(),a.pointerType===`touch`&&(r={pointerId:a.pointerId,start:{x:a.clientX,y:a.clientY},timeout:setTimeout(()=>{i(),s(),e.toggle()},EO.milliseconds)},t.setAttribute(DO,``))}),TO(t,`pointermove`,e=>{r&&e.pointerId===r.pointerId&&Math.hypot(e.clientX-r.start.x,e.clientY-r.start.y)>OO&&i()}),TO(t,`pointerup`,i),TO(t,`pointercancel`,i),TO(t,`mousedown`,t=>{t.button===2||t.button===0&&t.ctrlKey?(n=!0,e.toggle()):t.button===0&&e.isOpen()&&(n=!0,e.hide())}),TO(t,`contextmenu`,e=>{e.preventDefault()}),iu(t,`click`,e=>{n&&(n=!1,e.stopPropagation(),e.preventDefault())},{capture:!0}),TO(t,`keydown`,t=>{(t.code===`ContextMenu`||t.shiftKey&&t.code===`F10`)&&(t.preventDefault(),e.scheduleShow())})]}},AO=class{navController;anchor;options;popover;showTimeout;hideTimeout;removeAnchorListeners;removeOpenListeners;removeHoverListener;constructor(e){this.navController=e}isOpen(){return!!this.popover?.matches(`:popover-open`)}update(e,t){let n=this.options?.trigger;if(this.options=t,e===this.anchor&&t.trigger===n)return;this.removeAnchorListeners?.(),this.anchor=e;let r=A.isBoolean(t.trigger)?[]:kO[t.trigger](this,e);this.removeAnchorListeners=()=>{r.forEach(e=>e())},this.applyForcedState()}applyForcedState(){this.options?.trigger===!0?queueMicrotask(()=>{this.options?.trigger===!0&&this.scheduleShow()}):this.options?.trigger===!1&&this.close()}show(){clearTimeout(this.showTimeout),this.showTimeout=void 0,this.anchor&&this.options&&!this.isOpen()&&(this.popover=this.options.getPopover(),this.popover.showPopover({source:this.anchor}),this.removeOpenListeners=this.attachOpenListeners(),this.options.timeout&&(this.hideTimeout=setTimeout(()=>{this.hide()},uo(this.options.timeout,{milliseconds:!0}).milliseconds)))}hide(){this.options?.trigger!==!0&&this.close()}isHovered(){return!!this.removeHoverListener||!!this.anchor?.matches(`:hover`)}hideOnHoverExit(e){!this.isOpen()||this.options?.closeOnAnchorLeave||!this.isInHoverArea(e)?this.hide():this.removeHoverListener||=au(`mousemove`,e=>{this.isInHoverArea(e)||(this.removeHoverListener?.(),this.removeHoverListener=void 0,this.hide())},{capture:!0,passive:!0})}scheduleShow(){if(this.showTimeout||this.isOpen()||!this.options)return;let e=this.options.delay||(A.isBoolean(this.options.trigger)?{}:wO[this.options.trigger]),t=e&&uo(e,{milliseconds:!0});t&&t.milliseconds>0?this.showTimeout=setTimeout(()=>{this.show()},t.milliseconds):this.show()}toggle(){this.isOpen()||this.showTimeout?this.hide():this.scheduleShow()}openOnArrow(e){e.code.startsWith(`Arrow`)&&this.scheduleShow()}destroy(){this.removeAnchorListeners?.(),this.removeAnchorListeners=void 0,this.anchor=void 0,this.close()}close(){clearTimeout(this.showTimeout),this.showTimeout=void 0,clearTimeout(this.hideTimeout),this.hideTimeout=void 0,this.removeOpenListeners?.(),this.removeOpenListeners=void 0,this.removeHoverListener?.(),this.removeHoverListener=void 0,this.isOpen()&&this.popover?.hidePopover()}isInHoverArea(e){return!this.anchor||!this.popover?!1:SO({point:{x:e.clientX,y:e.clientY},anchorRect:this.anchor.getBoundingClientRect(),popoverRect:this.popover.getBoundingClientRect()})}attachOpenListeners(){let e=this.navController,t=[au(`resize`,()=>{this.popover?.classList.toggle(fD),this.anchor?.scrollIntoView({block:`nearest`,inline:`nearest`})},{passive:!0}),au(`scroll`,()=>{this.popover?.classList.toggle(fD)},{capture:!0,passive:!0}),_O(!1,e=>{e||this.hide()}),e?.listen(rO,t=>{let n=t.composedPath()[0];n instanceof Element&&vO(n)||t.detail.success&&(this.options?.onNavSelect?.(t.detail.coords),e.currentNavEntry?.entry.focus(!0),t.stopImmediatePropagation(),t.preventDefault())}),au(`pointerdown`,e=>{let t=e.composedPath();this.anchor&&t.includes(this.anchor)||this.popover&&t.includes(this.popover)||bO(e)||this.hide()},{passive:!0}),au(`keydown`,t=>{let n=t.code;if(n===`Escape`)this.hide();else if(e){let r=t.composedPath()[0];if(r instanceof Element&&vO(r))return;n===`ArrowDown`?(t.stopImmediatePropagation(),t.preventDefault(),e.navigate({direction:OD.Down,allowWrapping:!1})):n===`ArrowUp`?(t.stopImmediatePropagation(),t.preventDefault(),e.navigate({direction:OD.Up,allowWrapping:!1})):n===`ArrowLeft`?(t.stopImmediatePropagation(),t.preventDefault(),e.navigate({direction:OD.Left,allowWrapping:!1})):n===`ArrowRight`?(t.stopImmediatePropagation(),t.preventDefault(),e.navigate({direction:OD.Right,allowWrapping:!1})):(n===`Enter`||n===`Return`||n===`Space`)&&e.enterInto({fallbackToActivate:!0}).success&&(t.stopImmediatePropagation(),t.preventDefault())}})].filter(A.isDefined);return()=>{t.forEach(e=>e())}}},jO=V`
    padding: 0;
    margin: 0;
`,MO=V`
    ${jO};
    background: none;
    border: none;
    font: inherit;
    line-height: inherit;
    color: inherit;
    text-transform: inherit;
    text-decoration: inherit;
    -webkit-tap-highlight-color: transparent;
`,NO=`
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
`,PO=`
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
`,FO=`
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
`,IO=`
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
`,LO=`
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
`,RO=`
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
`,zO=`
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
`,BO=`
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
`,VO=`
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
`,HO=`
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
`,UO=`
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
`,WO=`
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
  <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
  <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
  <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
  <path d="m2 2 20 20" />
</svg>
`,GO=`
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
`,KO=`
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
`,qO=`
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
`,JO=`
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
`,YO=`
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
`,XO=`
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
`,ZO=`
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
`,QO=`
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
  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
</svg>
`,$O=`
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
`,ek=qd({"vira-icon-stroke-color":`currentColor`,"vira-icon-fill-color":`none`,"vira-icon-stroke-width":`1.5px`});function tk({svgString:e,attributeName:t,value:n}){let r=t.replace(/[.*+?^${}()|[\]\\]/g,String.raw`\$&`),i=new RegExp(String.raw`(\s)${r}="[^"]*"`);return i.test(e)?e.replace(i,`$1${t}="${n}"`):e.replace(/<svg\b/,`<svg ${t}="${n}"`)}function nk(e,t){return Object.entries(t).reduce((e,[t,n])=>tk({svgString:e,attributeName:t,value:n}),e)}function rk({name:e,svg:t}){return{name:e,svgTemplate:U`
            ${Jw(nk(t,{fill:String(ek[`vira-icon-fill-color`].value),stroke:String(ek[`vira-icon-stroke-color`].value),"stroke-width":String(ek[`vira-icon-stroke-width`].value),width:`16`,height:`16`}))}
        `}}var ik=rk({name:`Check`,svg:FO}),ak=rk({name:`ChevronDown`,svg:IO}),ok=rk({name:`ChevronUp`,svg:LO}),sk=rk({name:`CircleX`,svg:VO}),ck=rk({name:`CodeXml`,svg:HO}),lk=rk({name:`Copy`,svg:UO}),uk=rk({name:`EyeOff`,svg:WO}),dk=rk({name:`Eye`,svg:GO}),fk=rk({name:`GripVertical`,svg:qO}),pk=rk({name:`Minus`,svg:YO}),mk=rk({name:`Plus`,svg:XO}),hk=rk({name:`X`,svg:$O});function gk(e,t){return{...e,size:t}}var _k={Check16:ik,ChevronDown16:ak,ChevronUp16:ok,CircleX16:sk,CircleX24:gk(sk,24),CodeXml24:gk(ck,24),Copy16:lk,Eye16:dk,EyeOff16:uk,GripVertical16:fk,Minus16:pk,Plus16:mk,X16:hk,X24:gk(hk,24)};function vk(e){return A.isString(e)?j(e):e.value}function yk({elementBorderSize:e=`1px`,outlineGap:t=`2px`,outlineWidth:n=`2px`,noNesting:r,outlineColor:i=q[`vira-form-focus-outline-color`],borderRadius:a=q[`vira-form-focus-outline-border-radius`],renderInside:o}={}){let s=V`calc(${vk(t)})`,c=V`calc(${vk(n)} + ${vk(t)} + ${vk(e)})`,l=o?V`
              content: '';
              top: ${s};
              left: ${s};
              position: absolute;
              width: calc(100% - calc(${s} * 2));
              height: calc(100% - calc(${s} * 2));
              box-sizing: border-box;
              pointer-events: none;
              border: ${vk(n)} solid ${vk(i)};
              border-radius: ${vk(a)};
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
              border: ${vk(n)} solid ${vk(i)};
              border-radius: ${vk(a)};
              z-index: 100;
          `;return r?l:V`
        outline: none;

        &:focus {
            outline: none;
        }

        &:focus:focus-visible:not(:active):not([disabled])::after {
            ${l}
        }
    `}var bk=[`highest-contrast`,`lowest-contrast`,...Me(W).sort((e,t)=>Number(t.includes(`-`))-Number(e.includes(`-`)))],xk=nl(l(tl(Object.keys(K.colors),e=>e.split(`-`)[1],(e,t)=>e!=="default"&&t.split(`-`).length>2)).filter(A.isTruthy),e=>({key:e,value:e}),{useRequired:!0}),Sk=x(K.colors),Ck=wl(xk,e=>nl(l(tl(Sk,t=>bk.reduce((e,t)=>Ol({value:e,suffix:`-${t}`}),Sl({value:t,prefix:`vira-${e}-`})),(t,n)=>n.startsWith(`vira-${e}-`))),t=>({key:t,value:nl(bk,n=>{let r=`vira-${e}-${t}-${n}`;if(A.hasKey(K.colors,r))return{key:n,value:K.colors[r]}})}))),J;(function(e){e.Info=`info`,e.Plain=`plain`,e.Neutral=`neutral`,e.Muted=`muted`,e.Danger=`danger`,e.Warning=`warning`,e.Positive=`positive`,e.Brand=`brand`,e.Special=`special`,e.Custom=`custom`})(J||={}),J.Info,J.Plain,J.Neutral,J.Muted,J.Danger,J.Warning,J.Positive,J.Brand,J.Special;var wk={[J.Info]:xk.blue,[J.Danger]:xk.red,[J.Warning]:xk.yellow,[J.Positive]:xk.green,[J.Brand]:xk.brand,[J.Special]:xk.purple},Tk=Wl(xk).filter(e=>!A.hasValue(Wl(wk),e)),Ek;(function(e){e.Large=`large`,e.Medium=`medium`,e.Small=`small`,e.None=`none`})(Ek||={});var Dk=[Ek.Small,Ek.Medium,Ek.Large],Ok;(function(e){e.Standard=`standard`,e.Subtle=`subtle`,e.None=`none`})(Ok||={});var kk=[Ok.Standard,Ok.Subtle],Ak={[Ek.Large]:36,[Ek.Medium]:28,[Ek.Small]:20},jk=V`
    pointer-events: none;
    opacity: 0.3;
    cursor: not-allowed;
`,Mk=qd({"vira-extended-animation-duration":`1.2s`,"vira-pretty-animation-duration":`300ms`,"vira-interaction-animation-duration":`84ms`}),Nk=qd({"menu-shadow-color":`rgba(0, 0, 0, 0.22)`,"modal-shadow-color":`rgba(0, 0, 0, 0.69)`}),Pk={menuShadow:V`
        box-shadow: 0 2px 12px ${Nk[`menu-shadow-color`].value};
    `,modal:V`
        box-shadow: 0 5px 15px ${Nk[`modal-shadow-color`].value};
    `},Fk=V`
    /* iOS Safari */
    -webkit-touch-callout: none;
    /* Safari */
    -webkit-user-select: none;
    /* Non-prefixed version, currently supported by Chrome, Edge, Opera and Firefox */
    user-select: none;
`;function Ik({input:e,matcher:t}){return!e||!t?!0:e.length>1?e.split(``).every(e=>Ik({input:e,matcher:t})):t instanceof RegExp?!!e.match(t):t.includes(e)}function Lk({value:e,allowed:t,blocked:n}){let r=String(e),i=!t||Ik({input:r,matcher:t}),a=!!n&&Ik({input:r,matcher:n});return i&&!a}function Rk(e){let t=String(e.value);if(!e.value)return{filtered:t,blocked:``};let{filtered:n,blocked:r}=t.split(``).reduce((t,n)=>(Lk({...e,value:n})?t.filtered.push(n):t.blocked.push(n),t),{filtered:[],blocked:[]});return{filtered:n.join(``),blocked:r.join(``)}}function zk({inputs:e,previousValue:t,event:n,elementConstructor:r,inputBlockedCallback:i,newValueCallback:a}){let o=SD(n,r||HTMLInputElement),s=A.hasKey(n,`data`)&&Wc.isString(n.data)||``;if(s){let{blocked:t}=Rk({value:s,allowed:e.allowedInputs,blocked:e.blockedInputs});t.length&&i(t)}let c=Rk({value:o.value,allowed:e.allowedInputs,blocked:e.blockedInputs}).filtered;o.value!==c&&(o.value=c),t!==c&&a(c)}var Y=gD()({tagName:`vira-icon`,hostClasses:{"vira-icon-fit-container"({inputs:e}){return!!e.fitContainer||!!e.icon?.size}},styles({hostClasses:e}){return V`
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
        `},render({inputs:e,host:t}){if(e.icon)e.icon.size&&(t.style.width=El(e.icon.size),t.style.height=El(e.icon.size));else return``;return e.icon.svgTemplate}}),Bk;(function(e){e.Default=`text`,e.Password=`password`,e.Email=`email`,e.Number=`number`})(Bk||={});var Vk=gD()({tagName:`vira-input`,cssVars:{"vira-input-padding-horizontal":`10px`,"vira-input-padding-vertical":`3px`},styles({hostClasses:e,cssVars:t}){return V`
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
                ${MO};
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
                ${Fk};
                vertical-align: middle;
                max-height: 100%;
            }

            ${e[`vira-input-clear-button-shown`].selector} .input-wrapper {
                padding-right: 4px;
            }

            pre {
                ${MO};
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
                ${MO};
                max-width: 100%;
                flex-grow: 1;
                display: inline-flex;
                min-height: ${Ak[Ek.Medium]}px;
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
                ${MO};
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
                    ${yk({elementBorderSize:`1px`,noNesting:!0})}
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
                font-weight: ${EE[`vira-font-weight-bold`].value};
                ${Fk};
            }

            button {
                ${MO};
                cursor: pointer;
                display: flex;
                transition: color
                    ${Mk[`vira-interaction-animation-duration`].value};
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
        `},events:{valueChange:OT(),inputBlocked:OT(),clear:OT()},state(){return{forcedInputWidth:0,showPassword:!1,randomId:ql(32)}},hostClasses:{"vira-input-disabled"({inputs:e}){return!!e.disabled},"vira-input-fit-text"({inputs:e}){return!!e.fitText},"vira-input-clear-button-shown"({inputs:e}){return!!e.showClearButton},"vira-input-error"({inputs:e}){return!!e.hasError}},render({inputs:e,dispatch:t,state:n,updateState:r,events:i,host:a}){let{filtered:o}=Rk({value:e.value,allowed:e.allowedInputs,blocked:e.blockedInputs});if(e.isReadonly){let t=U`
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
              `:M,c=e.fitText?V`
                  width: ${n.forcedInputWidth}px;
              `:M,l=H(`mousedown`,e=>{let t=SD(e,HTMLElement,{useOriginalTarget:!0}),n=Lc.instanceOf(a.shadowRoot.querySelector(`input`),HTMLInputElement);t!==n&&(e.preventDefault(),n.focus())}),u=e.disableBrowserHelps||e.type===Bk.Password,d=U`
            <span class="input-wrapper" ${e.label?M:l}>
                ${s}
                ${cE(!!e.fitText,U`
                        <span
                            class="size-span"
                            ${aE(({contentRect:e})=>{r({forcedInputWidth:e.width})})}
                        >
                            <pre>${o||e.placeholder||M}</pre>
                        </span>
                    `)}

                <input
                    id=${Gw(e.label?n.randomId:void 0)}
                    aria-label=${Gw(A.isString(e.label)&&e.label||void 0)}
                    type=${Hk(e.type,n.showPassword)}
                    style=${c}
                    autocomplete=${Gw(u?`off`:void 0)}
                    autocorrect=${Gw(u?`off`:void 0)}
                    autocapitalize=${Gw(u?`off`:void 0)}
                    spellcheck=${Gw(u?`false`:void 0)}
                    ?disabled=${e.disabled}
                    .value=${o}
                    ${H(`input`,n=>{zk({inputs:e,previousValue:o,event:n,inputBlockedCallback(e){t(new i.inputBlocked({detail:e}))},newValueCallback(e){t(new i.valueChange({detail:e}))}})})}
                    placeholder=${Gw(e.placeholder||void 0)}
                    ${XT(e.attributePassthrough)}
                />

                ${cE(!!(e.showClearButton&&e.value),U`
                        <button
                            class="clear-x-button"
                            title="clear"
                            ${H(`mousedown`,e=>{e.stopImmediatePropagation(),e.preventDefault()})}
                            ${H(`click`,()=>{e.disabled||(t(new i.valueChange({detail:``})),t(new i.clear({detail:void 0})))})}
                        >
                            <${Y.assign({icon:_k.CircleX16})}></${Y}>
                        </button>
                    `)}
                ${cE(e.type===Bk.Password,U`
                        <button
                            class="show-password-button"
                            title="show password"
                            ${H(`mousedown`,e=>{e.stopImmediatePropagation(),e.preventDefault()})}
                            ${H(`click`,()=>{r({showPassword:!n.showPassword})})}
                        >
                            <${Y.assign({icon:n.showPassword?_k.Eye16:_k.EyeOff16})}></${Y}>
                        </button>
                    `)}
                ${cE(!!e.suffix,U`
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
            `:d}});function Hk(e,t){return e===Bk.Password&&t?Bk.Default:e||Bk.Default}var Uk=BT()({tagName:`vira-color-slider`,cssVars:{"vira-color-slider-gradient":`black`},styles({cssVars:e}){return V`
            :host {
                display: flex;
                align-items: center;
                font-family: ${EE[`vira-monospace`].value};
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

            ${Vk} {
                width: 76px;
            }

            .coordinate {
                font-size: 18px;
                margin-top: -4px;
            }
        `},events:{valueChange:OT()},render({inputs:e,events:t,dispatch:n,cssVars:r}){let i=NE[e.colorFormatName],a=i.coords[e.colorCoordinateName];if(!a)throw Error(`Invalid color coordinate '${e.colorCoordinateName}' for color format '${e.colorFormatName}'`);let o=V`linear-gradient(to right, ${j(rl(10,t=>{let n=a.min+(a.max-a.min)*(t/10);return new QE({[e.colorFormatName]:{...e.color[e.colorFormatName],[e.colorCoordinateName]:n}}).toCss()[i.conversionFormat]}).join(`,`))})`,s=Lc.isNumber(e.color[e.colorFormatName][e.colorCoordinateName]),c=a.radix?Math.round(s).toString(a.radix).toUpperCase().padStart(a.radixPad||0,`0`):String(s);return U`
            <span class="coordinate">${e.colorCoordinateName.toUpperCase()}</span>
            <input
                type="range"
                style=${V`
                    ${r[`vira-color-slider-gradient`].name}: ${o};
                `}
                step=${10**(a.digits?-a.digits:0)}
                ${rE(e=>{Hc.instanceOf(e,HTMLInputElement),e.min=String(a.min),e.max=String(a.max),e.value=String(s)})}
                ${H(`input`,e=>{let r=SD(e,HTMLInputElement),i=Number(r.value);isNaN(i)||n(new t.valueChange({detail:i}))})}
            />
            <${Vk.assign({value:c})}
                ${H(Vk.events.valueChange,e=>{let r=a.radix?parseInt(e.detail,a.radix):Number(e.detail);isNaN(r)||n(new t.valueChange({detail:r}))})}
            ></${Vk}>
        `}}),Wk=BT()({tagName:`vira-color-format-sliders`,styles:V`
        :host {
            display: flex;
            flex-direction: column;
        }

        h3 {
            ${jO};
        }
    `,events:{colorChange:OT()},render({inputs:e,dispatch:t,events:n}){let r=NE[e.colorFormatName],i=x(r.coords).map(i=>U`
                    <${Uk.assign({color:e.color,colorCoordinateName:i,colorFormatName:e.colorFormatName})}
                        ${H(Uk.events.valueChange,a=>{let o=e.color.clone();o.set({[e.colorFormatName]:{[i]:a.detail}});let s=o.toCss()[r.conversionFormat];t(new n.colorChange({detail:s}))})}
                    ></${Uk}>
                `);return U`
            ${e.showFormatName?U`
                      <h3>${e.colorFormatName}</h3>
                  `:M}
            ${i}
        `}}),Gk;(function(e){e.Vertical=`vertical`,e.Horizontal=`horizontal`})(Gk||={});function Kk({headers:e,originalData:t,dataMap:n,options:r={}}){let i=t.map((e,t)=>({cells:n(e,t),data:e}));return r.orientation===Gk.Horizontal?{headerRow:void 0,rows:tl(e,e=>{if(e.disabled)return;let t=r.hideHeaders?[]:[{content:e.content??e.key,key:e.key,data:void 0}],n=tl(i,({data:t,cells:n})=>{if(n)return{content:n[e.key],key:e.key,data:t}},A.isTruthy);return{cells:[...t,...n],data:void 0}},A.isTruthy),orientation:Gk.Horizontal}:{headerRow:r.hideHeaders?[]:tl(e,e=>{if(!e.disabled)return{content:e.content??e.key,key:e.key,data:void 0}},A.isTruthy),rows:tl(i,({cells:t,data:n})=>{if(t)return{cells:tl(e,e=>{if(!e.disabled)return{content:t[e.key],key:e.key,data:n}},A.isTruthy),data:n}},A.isTruthy),orientation:Gk.Vertical}}var qk=BT()({tagName:`vira-color-swatch`,styles:V`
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
                    background-color: ${j(t)};
                    color: ${j(n)};
                `}
            >
                <slot></slot>
            </div>
        `}}),Jk=class extends eu()(`local-storage-client-all-values-event`){},Yk=new class{shapes;options;listenTarget=new ru;keyEvents;get AllValuesType(){throw Error(`Cannot use AllValuesType as a runtime value. It is a type only.`)}get ValueType(){throw Error(`Cannot use ValueType as a runtime value. It is a type only.`)}constructor(e,t={}){this.shapes=e,this.options=t,this.storeName=t.storeName||`local-storage-client`,this.keyEvents=Vl(e,e=>class extends eu()(`local-storage-client-${String(e)}-event`){}),this.get=Vl(this.shapes,e=>(t={})=>this.getAllValues(t)[e]),this.listen=Vl(this.shapes,e=>t=>this.listenTarget.listen(this.keyEvents[e],async e=>{await t(e.detail)})),this.set=Vl(this.shapes,e=>t=>{XC(t,this.shapes[e],{allowExtraKeys:!0},`LocalStorageClient: Invalid value for key '${String(e)}'.`);let n=this.getAllValues();return n[e]=t,globalThis.localStorage.setItem(this.storeName,JSON.stringify(n)),this.listenTarget.dispatch(new Jk({detail:n})),this.listenTarget.dispatch(new this.keyEvents[e]({detail:t})),t}),this.delete=Vl(this.shapes,e=>()=>{let t=this.getAllValues();delete t[e],globalThis.localStorage.setItem(this.storeName,JSON.stringify(t)),this.listenTarget.dispatch(new Jk({detail:t})),this.listenTarget.dispatch(new this.keyEvents[e]({detail:void 0}))})}storeName;getAllValues({throwErrorOnFailure:e=!1}={}){return sl(()=>Cl(JSON.parse(globalThis.localStorage.getItem(this.storeName)||`{}`),(t,n)=>{let r=this.shapes[t];if(r){if(e)XC(n,r,{allowExtraKeys:!0});else if(!YC(n,r,{allowExtraKeys:!0}))return;return{key:t,value:n}}}),{handleError:t=>{if(e)throw Ie(t,`LocalStorageClient: store '${this.storeName}' is corrupt and cannot be loaded.`);return{}}})}listenToAllValues(e){return this.listenTarget.listen(Jk,async t=>{await e(t.detail)})}listen;get;set;delete;clear(){globalThis.localStorage.removeItem(this.storeName)}destroy(){this.listenTarget.destroy()}}({lastFormat:RC(jE)}),Xk=gk(_k.Check16,16),Zk=gD()({tagName:`vira-menu-item`,state(){return{cleanupListeners:void 0}},events:{activate:OT()},hostClasses:{"vira-menu-item-selected"({inputs:e}){return!!e.selected||!!e.iconOverride},"vira-menu-item-disabled"({inputs:e}){return!!e.disabled},"vira-menu-item-enabled"({inputs:e}){return!e.disabled},"vira-menu-item-default-icon"({inputs:e}){return!e.iconOverride},"vira-menu-item-default-styles"({inputs:e}){return!e.disablePointerStyles}},cssVars:{"vira-menu-item-icon-gap":`3px`,"vira-menu-item-padding":`8px 12px 8px 0`},styles({hostClasses:e,cssVars:t}){return V`
            :host {
                display: flex;
                flex-shrink: 0;
                ${Fk};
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
        `},init({state:e,updateState:t,host:n,inputs:r,dispatch:i,events:a}){n.setAttribute(`role`,`menuitem`),n.setAttribute(`tabindex`,r.disabled?`-1`:`0`),n.setAttribute(`aria-selected`,String(!!r.selected)),n.setAttribute(`aria-disabled`,String(!!r.disabled)),e.cleanupListeners?.();let o={};function s(e){o[e.type]||(r.disabled?(e.preventDefault(),e.stopPropagation()):e.type===`click`&&(r.keepOpenAfterInteraction&&e.stopPropagation(),Lc.instanceOf(n.shadowRoot.querySelector(`slot`),HTMLSlotElement).assignedElements({flatten:!0}).forEach(t=>{if(t instanceof HTMLElement&&!e.composedPath().includes(t)){e.preventDefault(),o[e.type]=!0;let n=iu(t,`click`,e=>{e.stopPropagation()});e instanceof MouseEvent&&(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)?t.dispatchEvent(new MouseEvent(`click`,e)):t.click(),n(),delete o[e.type]}})))}let c=[iu(n,`click`,s),iu(n,`mousedown`,s),iu(n,`click`,e=>{o[e.type]||r.disabled||r.keepOpenAfterInteraction||i(new a.activate({detail:void 0}))},{capture:!0}),iu(n,`keydown`,e=>{e instanceof KeyboardEvent&&e.target===n&&(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),n.click())}),iu(n,`mouseenter`,()=>{r.disabled||n.focus()}),iu(n,`mouseleave`,()=>{r.disabled||n.blur()})];t({cleanupListeners(){c.forEach(e=>e())}})},cleanup({state:e,updateState:t}){e.cleanupListeners?.(),t({cleanupListeners:void 0})},render({inputs:e}){return U`
            ${e.hideIcon?M:U`
                      <${Y.assign({icon:e.iconOverride||Xk})}></${Y}>
                  `}
            <div class="slot-wrapper">
                <slot>&nbsp;</slot>
            </div>
        `}}),Qk;(function(e){e.FullWidth=`full-width`,e.Left=`left`,e.Right=`right`,e.Mouse=`mouse`})(Qk||={});var $k={[Qk.FullWidth]:!1,[Qk.Left]:!0,[Qk.Right]:!0,[Qk.Mouse]:!1},eA=`data-pointer-anchored`,tA=`data-touch`;function nA(e,t){e.querySelector(`.popover-positioner`)?.toggleAttribute(eA,t)}var rA=gD()({tagName:`vira-popover-trigger`,state({host:e}){let t=new dO(e,{activateOnMouseUp:!0});return{isOpen:!1,navController:t,popoverManager:new AO(t)}},slotNames:[`vira-popover-trigger-trigger`,`vira-popover-trigger-popover`],hostClasses:{"vira-popover-trigger-disabled"({inputs:e}){return!!e.isDisabled},"vira-popover-trigger-inside-focus"({inputs:e}){return!!e.useInsideFocus},"vira-popover-trigger-outside-focus"({inputs:e}){return!e.useInsideFocus},"vira-popover-trigger-context-menu"({inputs:e}){return e.trigger===CO.ContextMenu},"vira-popover-trigger-fit-content"({inputs:e}){return $k[e.popoverAnchor||Qk.FullWidth]},"vira-popover-trigger-anchor-right"({inputs:e}){return e.popoverAnchor===Qk.Right}},cssVars:{"vira-popover-trigger-offset-vertical":`0px`,"vira-popover-trigger-offset-left":`0px`,"vira-popover-trigger-offset-right":`0px`},styles({hostClasses:e,cssVars:t}){let n=V`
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
                ${MO};
                cursor: pointer;
                max-width: 100%;
                position: relative;
                flex-grow: 1;
                box-sizing: border-box;

                /* No transition back: leaving this state snaps to full size. */
                &[${j(DO)}] {
                    scale: 0.92;
                    transition: scale ${EO.milliseconds}ms ease-out;
                }
            }

            ${e[`vira-popover-trigger-inside-focus`].selector} .dropdown-wrapper {
                ${yk({renderInside:!0})}
            }
            ${e[`vira-popover-trigger-outside-focus`].selector} .dropdown-wrapper {
                ${yk()}
            }

            .dropdown-trigger {
                box-sizing: border-box;
                height: 100%;
                ${Fk};
            }

            /** A left click does nothing with this trigger. */
            ${e[`vira-popover-trigger-context-menu`].selector} .dropdown-wrapper {
                cursor: default;
            }

            ${e[`vira-popover-trigger-disabled`].selector} {
                ${jk}
                pointer-events: auto;
            }

            ${e[`vira-popover-trigger-disabled`].selector} .dropdown-wrapper {
                pointer-events: none;
            }

            ${mD({selector:V`.popover-positioner`,fallbacks:r({name:`vira-popover-leftwards`,styles:V`
                        position-area: block-end span-inline-start;
                        margin-left: 0;
                    `})})}

            ${mD({selector:V`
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

            .popover-positioner[${j(eA)}] {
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
                &[${j(tA)}] {
                    width: 64px;
                    height: 64px;
                    translate: -32px -32px;
                }
            }
        `},events:{navSelect:OT(),openChange:OT(),init:OT()},cleanup({state:e,updateState:t}){t({isOpen:!1}),e.popoverManager.destroy()},init({state:e,inputs:t,dispatch:n,events:r,host:i}){iu(i,`click`,n=>{let r=i.shadowRoot.querySelector(`.dropdown-wrapper`);t.keepOpenAfterInteraction||r&&n.composedPath().includes(r)||(n instanceof MouseEvent&&n.detail===0?yO():!(n instanceof MouseEvent)||n.button!==0||bO(n))||e.popoverManager.hide()}),n(new r.init({detail:{navController:e.navController,popoverManager:e.popoverManager}}))},render({dispatch:e,events:t,state:n,inputs:r,updateState:i,host:a,slotNames:o,cssVars:s}){async function c(){await mo({milliseconds:0}),n.popoverManager.isOpen()||nA(a.shadowRoot,!1)}return U`
            <button
                ?disabled=${!!r.isDisabled}
                class="dropdown-wrapper ${Ww({open:n.isOpen})}"
                role="listbox"
                aria-expanded=${n.isOpen}
                ${H(`pointerdown`,e=>{let t=a.shadowRoot.querySelector(`.pointer-anchor`);if(!(t instanceof HTMLElement)||n.popoverManager.isOpen())return;let r=Lc.instanceOf(e.currentTarget,HTMLElement).getBoundingClientRect();t.style.left=`${e.clientX-r.left}px`,t.style.top=`${e.clientY-r.top}px`,t.toggleAttribute(tA,e.pointerType===`touch`),nA(a.shadowRoot,!0)})}
                ${H(`pointerup`,c)}
                ${H(`pointercancel`,c)}
                ${OE(n.popoverManager,{trigger:r.isDisabled?!1:r.trigger??CO.Mousedown,getPopover(){return Lc.instanceOf(a.shadowRoot.querySelector(`.popover-positioner`),HTMLElement)},onNavSelect(i){r.keepOpenAfterInteraction||n.popoverManager.hide(),e(new t.navSelect({detail:i}))}})}
            >
                <div class="dropdown-trigger">
                    <slot name=${o[`vira-popover-trigger-trigger`]}></slot>
                </div>
                ${cE(r.popoverAnchor===Qk.Mouse,U`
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
                ${H(`toggle`,()=>{let o=n.popoverManager.isOpen();o!==n.isOpen&&(o||nA(a.shadowRoot,!1),i({isOpen:o}),e(new t.openChange({detail:o})),!o&&r.focusOnClose&&!r.isDisabled&&Lc.instanceOf(a.shadowRoot.querySelector(`.dropdown-wrapper`),HTMLButtonElement).focus())})}
                ${H(Zk.events.activate,()=>{r.keepOpenAfterInteraction||n.popoverManager.hide()})}
            >
                ${cE(n.isOpen,U`
                        <slot name=${o[`vira-popover-trigger-popover`]}></slot>
                    `)}
            </div>
        `}});function iA({search:e,text:t}){let n=t.toLowerCase();return e.replaceAll(/\s/g,``).toLowerCase().split(``).reduce((e,t)=>e<0?e:n.indexOf(t,e)+1||-1,0)>=0}var aA=V`
    ${Fk};
    text-align: left;
    color: ${K.colors[`vira-grey-foreground-placeholder`].foreground.value};
    padding: 8px 12px 4px calc(${Zk.cssVars[`vira-menu-item-icon-gap`].value} * 2);
    font-weight: ${q[`vira-form-label-font-weight`].value};
`;function oA(e,t){return tl(e,(e,n)=>U`
                <${Zk.assign({...e})}
                    ${t?XD(t,{disabled:e.disabled}):M}
                    ${H(`click`,async t=>{e.disabled?(t.stopImmediatePropagation(),t.preventDefault()):await e.onClick?.({event:t,index:n})})}
                >
                    ${e.content}
                </${Zk}>
            `,(e,t)=>!t.hidden)}function sA(e){return`groupName`in e}var cA;(function(e){e.Round=`round`,e.Square=`square`})(cA||={});var lA;(function(e){e.Up=`up`,e.Down=`down`})(lA||={});var uA=24;function dA(e,t){return{[lA.Up]:e.scrollTop,[lA.Down]:e.scrollHeight-e.clientHeight-e.scrollTop}[t]>=1}function fA(e,t){let n=e.getBoundingClientRect().top;return t.map(t=>{let r=t.getBoundingClientRect(),i=r.top-n+e.scrollTop;return{top:i,bottom:i+r.height}})}function pA(e,t,n){let r=fA(e,t),i=r[0],a=r.at(-1);return!i||!a?dA(e,n):{[lA.Up](){return(i.top+i.bottom)/2<e.scrollTop},[lA.Down](){return(a.top+a.bottom)/2>e.scrollTop+e.clientHeight}}[n]()}function mA(e,t,n){let r=fA(e,t),i=e.scrollHeight-e.clientHeight;return{[lA.Up](){let t=r.findLast(t=>t.top<e.scrollTop-1);return Math.max(0,t?.top??0)},[lA.Down](){let t=r.find(t=>t.bottom>e.scrollTop+e.clientHeight+1);return Math.min(i,(t?.bottom??1/0)-e.clientHeight)}}[n]()}function hA({scrollArea:e,items:t,direction:n,itemsPerSecond:r}){function i(){e.scrollTop=mA(e,t,n),dA(e,n)||clearInterval(a)}let a=setInterval(i,1e3/r);return i(),()=>{clearInterval(a)}}var gA=gD()({tagName:`vira-menu`,state(){return{canScrollUp:!1,canScrollDown:!1,stopScrolling:void 0}},cleanup({state:e}){e.stopScrolling?.()},hostClasses:{"vira-menu-square"({inputs:e}){return e.cornerStyle===cA.Square}},styles({hostClasses:e}){return V`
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
                ${Pk.menuShadow}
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
                ${Fk};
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
        `},render({inputs:e,state:t,updateState:n,host:r}){function i(){return Lc.instanceOf(r.shadowRoot.querySelector(`.scroll-area`),HTMLElement)}function a(){return Lc.instanceOf(r.shadowRoot.querySelector(`slot`),HTMLSlotElement).assignedElements({flatten:!0})}function o(){n({canScrollUp:pA(i(),a(),lA.Up),canScrollDown:pA(i(),a(),lA.Down)})}function s(r,o){return U`
                <div
                    class=${Ww({"scroll-arrow":!0,[r]:!0,hidden:!o})}
                    aria-hidden="true"
                    ${H(`mouseenter`,()=>{t.stopScrolling?.(),n({stopScrolling:hA({scrollArea:i(),items:a(),direction:r,itemsPerSecond:e.hoverScrollSpeed??uA})})})}
                    ${H(`mouseleave`,()=>{t.stopScrolling?.(),n({stopScrolling:void 0})})}
                    ${H(`mousedown`,e=>{e.preventDefault()})}
                    ${H(`click`,e=>{e.stopPropagation()})}
                >
                    <${Y.assign({icon:_k.ChevronUp16})}></${Y}>
                </div>
            `}return U`
            ${s(lA.Up,t.canScrollUp)}
            <div
                class="scroll-area"
                ${H(`scroll`,()=>{o()})}
                ${aE(()=>{requestAnimationFrame(o)})}
            >
                <div
                    class="scroll-area-content"
                    ${aE(()=>{requestAnimationFrame(o)})}
                >
                    <slot>&nbsp;</slot>
                </div>
            </div>
            ${s(lA.Down,t.canScrollDown)}
        `}}),_A=gk(_k.ChevronUp16,24),vA=gD()({tagName:`vira-dropdown`,hostClasses:{"vira-dropdown-raw"({inputs:e}){return!!e.isRaw},"vira-dropdown-trigger-only"({inputs:e}){return!e.label&&!e.isReadonly},"vira-dropdown-readonly"({inputs:e}){return!!e.isReadonly}},testIds:[`hiddenOptionsHint`,`leadingIcon`,`placeholderOption`,`prefixText`,`searchInput`,`trigger`],cssVars:{"vira-dropdown-trigger-font-size":`inherit`,"vira-dropdown-trigger-font-weight":`inherit`},styles({hostClasses:e,cssVars:t}){return V`
            :host {
                display: inline-flex;
                vertical-align: middle;
                width: 224px;
                position: relative;
                max-width: 100%;
                min-height: ${Ak[Ek.Medium]}px;
            }

            ${e[`vira-dropdown-raw`].selector} {
                width: auto;
            }

            ${e[`vira-dropdown-readonly`].selector} {
                min-height: auto;
            }

            ${rA} {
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
                ${MO};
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
                    ${yk({elementBorderSize:`1px`,noNesting:!0})}
                }
            }

            .trigger-icon {
                align-self: flex-start;
                will-change: transform;
                transform: rotate(180deg);
                transition: transform
                    ${Mk[`vira-interaction-animation-duration`].value} linear;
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
                ${Fk};
                border: 1px solid ${q[`vira-form-border-color`].value};
                height: 100%;
                width: 100%;
                box-sizing: border-box;
                display: flex;
                gap: 8px;
                text-align: left;
                align-items: center;
                min-height: ${Ak[Ek.Medium]}px;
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
                height: ${Ak[Ek.Medium]}px;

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
                ${aA};
            }

            .no-options,
            .placeholder-option,
            .hidden-options-hint {
                ${Fk};
                text-align: left;
                cursor: default;
                opacity: 0.6;
                /* Aligns with the label text of each ViraMenuItem, past its check icon. */
                padding: 8px 12px 8px
                    calc(${Zk.cssVars[`vira-menu-item-icon-gap`].value} * 3 + 16px);
            }

            ${Zk}.option-group-label {
                padding: 0 0 0 calc(${Zk.cssVars[`vira-menu-item-icon-gap`].value} * 2);
                ${Zk.cssVars[`vira-menu-item-padding`].name}: 8px 12px 4px 0;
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
        `},events:{selectedValuesChange:OT(),openChange:OT()},state(){return{isOpen:!1,shouldSelectOnMouseUp:!1,pressedMenuItem:void 0,randomId:ql(32),searchText:``,navController:void 0,popoverManager:void 0}},render({state:e,inputs:t,dispatch:n,events:r,updateState:i,testIds:a,host:o}){let s=t.options.flatMap(e=>sA(e)?e.options:[e]),c=tl(t.selected,e=>s.find(t=>t.value===e),A.isTruthy),l=t.icon?U`
                  <${Y.assign({icon:t.icon})}
                      ${fE(a.leadingIcon)}
                  ></${Y}>
              `:M,u=!c.length,d=t.selectionPrefix&&!u?U`
                      <span class="selected-label-prefix" ${fE(a.prefixText)}>
                          ${t.selectionPrefix}
                      </span>
                  `:M,f=u?t.placeholder||``:t.selectionLabel&&A.isString(t.selectionLabel)?t.selectionLabel:t.isMultiSelect&&c.length>1?`${c.length} Selected`:c[0]?.label||``;function p(e){return e.icon||e.labelTemplate?U`
                      <span class="option-label">
                          ${e.icon?U`
                                    <${Y.assign({icon:e.icon})}
                                        class="option-icon"
                                    ></${Y}>
                                `:M}
                          <span class="option-label-text">
                              ${e.labelTemplate??e.label}
                          </span>
                      </span>
                  `:e.label}let m=t.selectionLabel&&!u?t.selectionLabel:A.isLengthExactly(c,1)?p(c[0]):f;function h(e){let i=t.isMultiSelect?c.includes(e)?tl(c,e=>e.value,(t,n)=>n!==e):[...c.map(e=>e.value),e.value]:[e.value];n(new r.selectedValuesChange({detail:i}))}let g=e.searchText?tl(t.options,t=>sA(t)?{...t,options:t.options.filter(t=>iA({search:e.searchText,text:t.label}))}:t,t=>sA(t)?!!t.options.length:iA({search:e.searchText,text:t.label})):t.options,_=g.flatMap(e=>sA(e)?e.options:[e]),ee=t.isSearchable?t.maxShownOptions??1/0:1/0,te=ee<_.length?tl(g,e=>{let t=(sA(e)?e.options:[e]).slice(0,Math.max(ee,0));if(ee-=t.length,t.length)return sA(e)?{...e,options:t}:e},A.isTruthy):g,ne=_.length-te.flatMap(e=>sA(e)?e.options:[e]).length;function re(){let e=o.shadowRoot.querySelector(`.search-input`);return e instanceof HTMLInputElement?e:void 0}function ie(e){e.value=``,i({searchText:``})}function ae(e){let t=e.options.filter(e=>!e.disabled),i=t.every(e=>c.includes(e));n(new r.selectedValuesChange({detail:(i?c.filter(e=>!t.includes(e)):[...c,...t.filter(e=>!c.includes(e))]).map(e=>e.value)}))}function oe(n){return t.isMultiSelect?U`
                      <${Zk.assign({disablePointerStyles:!0,hideIcon:!0})}
                          class="option-group-label"
                          ${e.navController?XD(e.navController):M}
                          ${H(`click`,()=>{ae(n)})}
                      >
                          ${n.groupName}
                      </${Zk}>
                  `:U`
                      <div class="option-group-label">${n.groupName}</div>
                  `}let se=te.flatMap(e=>{let n=(sA(e)?e.options:[e]).map(e=>e.disabled?void 0:()=>{h(e)});return sA(e)&&t.isMultiSelect?[()=>{ae(e)},...n]:n});function ce(e){return e.composedPath().find(e=>e instanceof Zk)}function le(t){return oA(t.map(e=>({content:p(e),onClick(){h(e)},disabled:e.disabled,selected:c.includes(e)})),e.navController)}let ue=e.isOpen&&(!!_.length||!!t.noOptionsText),de=U`
            <${gA.assign({cornerStyle:cA.Round,hoverScrollSpeed:t.menuHoverScrollSpeed})}
                slot=${rA.slotNames[`vira-popover-trigger-popover`]}
                ${H(`mousedown`,e=>{i({pressedMenuItem:ce(e)})})}
                ${H(`mouseup`,t=>{let n=ce(t);(e.shouldSelectOnMouseUp||e.pressedMenuItem&&e.pressedMenuItem!==n)&&(n?se[Array.from(SD(t,gA).querySelectorAll(Zk.tagName)).indexOf(n)]:void 0)?.()})}
            >
                ${t.placeholder&&_.length?U`
                          <div
                              class="placeholder-option"
                              ${fE(a.placeholderOption)}
                              ${H(`mousedown`,e=>{e.preventDefault()})}
                              ${H(`click`,e=>{e.stopPropagation()})}
                          >
                              ${t.placeholder}
                          </div>
                      `:M}
                ${_.length?te.map(e=>sA(e)?U`
                                    ${oe(e)} ${le(e.options)}
                                `:le([e])):U`
                          <div class="no-options">${t.noOptionsText}</div>
                      `}
                ${ne?U`
                          <div
                              class="hidden-options-hint"
                              ${fE(a.hiddenOptionsHint)}
                              ${H(`mousedown`,e=>{e.preventDefault()})}
                              ${H(`click`,e=>{e.stopPropagation()})}
                          >
                              ${t.hiddenOptionsText?.(ne)??`+${ne}, type to narrow your search`}
                          </div>
                      `:M}
            </${gA}>
        `,fe=U`
            <${rA.assign({...t,keepOpenAfterInteraction:t.isMultiSelect,focusOnClose:!0,popoverOffset:{vertical:-1,right:24}})}
                ${H(rA.events.init,e=>{i({navController:e.detail.navController,popoverManager:e.detail.popoverManager})})}
                ${H(rA.events.openChange,t=>{e.isOpen!==t.detail&&n(new r.openChange({detail:t.detail})),i({isOpen:t.detail});let a=re();if(a)t.detail?a.focus():ie(a);else return})}
                ${H(`keydown`,t=>{let n=re(),r=t.key===`Backspace`||t.key.length===1&&t.key!==` `&&!t.ctrlKey&&!t.metaKey&&!t.altKey;n&&r&&(e.isOpen||ie(n),n.focus(),e.popoverManager?.show())})}
                ${H(`mouseup`,()=>{e.shouldSelectOnMouseUp&&i({shouldSelectOnMouseUp:!1})})}
            >
                <div
                    class="dropdown-trigger ${Ww({open:e.isOpen})}"
                    slot=${rA.slotNames[`vira-popover-trigger-trigger`]}
                    id=${Gw(t.label?e.randomId:void 0)}
                    aria-label=${Gw(A.isString(t.label)&&t.label||void 0)}
                    ${XT(t.attributePassthrough)}
                    ${fE(a.trigger)}
                    ${H(`mousedown`,()=>{e.isOpen||i({shouldSelectOnMouseUp:!0})})}
                >
                    ${l}
                    ${t.isSearchable?U`
                              ${e.isOpen?M:d}
                              <input
                                  class="search-input"
                                  ${fE(a.searchInput)}
                                  tabindex="-1"
                                  autocomplete="off"
                                  spellcheck="false"
                                  aria-label=${Gw(A.isString(t.label)&&t.label||void 0)}
                                  ?disabled=${!!t.isDisabled}
                                  title=${Gw(u||e.isOpen?void 0:f)}
                                  placeholder=${e.isOpen&&!u?f:t.placeholder||``}
                                  .value=${e.isOpen?e.searchText:u?``:f}
                                  ${H(`mousedown`,t=>{e.isOpen&&t.stopPropagation()})}
                                  ${H(`input`,t=>{i({searchText:SD(t,HTMLInputElement).value}),e.popoverManager?.show()})}
                                  ${H(`keydown`,n=>{if(e.isOpen){if(n.key===`ArrowDown`||n.key===`ArrowUp`)n.preventDefault(),e.navController?.navigate({direction:n.key===`ArrowDown`?OD.Down:OD.Up,allowWrapping:!1});else if(n.key===`Tab`&&!n.shiftKey){let e=Array.from(o.shadowRoot.querySelectorAll(Zk.tagName)).find(e=>e.tabIndex>=0);e&&(n.preventDefault(),e.focus())}else if(n.key===`Enter`){let r=_.find(e=>!e.disabled);if(!r)return;n.preventDefault(),h(r),t.isMultiSelect?ie(SD(n,HTMLInputElement)):e.popoverManager?.hide()}}})}
                              />
                          `:U`
                              <span
                                  class="selection-display ${Ww({"using-placeholder":u})}"
                                  title=${Gw(u?void 0:f)}
                              >
                                  ${d} ${m}
                              </span>
                          `}

                    <span class="trigger-icon-wrapper">
                        <${Y.assign({icon:t.triggerIcon??_A})}
                            class="trigger-icon"
                        ></${Y}>
                    </span>
                </div>
                ${ue?de:M}
            </${rA}>
        `,pe=t.isReadonly?U`
                  <span class="readonly-value">${m}</span>
              `:fe;return t.label?U`
                <label
                    for=${Gw(t.isReadonly?void 0:e.randomId)}
                    class=${Ww({"has-error":!!t.hasError})}
                >
                    <span class="dropdown-label">${t.label}</span>
                    ${pe}
                </label>
            `:U`
                <span
                    class="dropdown-wrapper ${Ww({"has-error":!!t.hasError})}"
                >
                    ${pe}
                </span>
            `}}),yA=Wl(jE).map(e=>({value:e,label:e.toUpperCase()})),bA=BT()({tagName:`vira-color-picker`,cssVars:{"vira-color-picker-swatch-width":{default:`100px`,syntax:Gd.Length},"vira-color-picker-swatch-height":{default:`100px`,syntax:Gd.Length}},state(){return{selectedFormatName:Yk.get.lastFormat()||jE.rgb,rawInput:void 0}},hostClasses:{"vira-color-picker-always-show"({inputs:e}){return!!e.alwaysShowPicker}},styles({cssVars:e,hostClasses:t}){return V`
            :host {
                display: inline-flex;
            }

            ${t[`vira-color-picker-always-show`].selector} {
                flex-direction: column;
                align-items: center;
                gap: 4px;
            }

            button {
                ${MO}
                cursor: pointer;
                display: flex;
            }

            ${rA} {
                width: 100%;
                height: 100%;
                box-sizing: border-box;
            }

            .swatch-wrapper {
                display: flex;
                flex-direction: column;
                gap: 4px;
                align-items: center;

                & ${qk} {
                    width: ${e[`vira-color-picker-swatch-width`].value};
                    height: ${e[`vira-color-picker-swatch-height`].value};
                    box-sizing: border-box;
                }
            }

            .code-button {
                font-family: ${EE[`vira-monospace`].value};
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
                ${Pk.menuShadow}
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

                & ${Vk} {
                    flex-grow: 1;
                    width: unset;
                    color: inherit;
                    border: none;
                }
            }
        `},events:{colorChange:OT()},render({inputs:e,dispatch:t,events:n,state:r,updateState:i}){let a=QE.isColor(e.color)?e.color:new QE(e.color||`black`),o=NE[r.selectedFormatName],s=r.rawInput??a.toCss()[o.rawSyntax],c=U`
            <div class="raw-input-wrapper">
                <${Vk.assign({value:s})}
                    ${H(Vk.events.valueChange,e=>{let r=e.detail;i({rawInput:r}),QE.isValidColorString(r)&&t(new n.colorChange({detail:r}))})}
                ></${Vk}>
                <button
                    class="code-button"
                    ${H(`click`,async()=>{await globalThis.navigator.clipboard.writeText(s)})}
                >
                    <${Y.assign({icon:_k.Copy16,fitContainer:!0})}></${Y}>
                </button>
            </div>
        `,l=U`
            <button
                class="code-button"
                ${H(`click`,async()=>{await globalThis.navigator.clipboard.writeText(a.hexString)})}
            >
                <span>${a.hexString}</span>
                <${Y.assign({icon:_k.Copy16,fitContainer:!0})}></${Y}>
            </button>
        `,u=U`
            <div class="swatch-wrapper">
                <${qk.assign({backgroundColor:a})}></${qk}>
                ${e.showHexValue?l:M}
            </div>
        `,d=U`
            <div class="picker">
                <${vA.assign({options:yA,selected:[r.selectedFormatName]})}
                    ${H(vA.events.selectedValuesChange,e=>{let t=Wc.isEnumValue(e.detail[0],jE);t&&(i({selectedFormatName:t}),Yk.set.lastFormat(t))})}
                ></${vA}>
                ${c}
                <${Wk.assign({color:a,colorFormatName:r.selectedFormatName,showFormatName:!1})}
                    ${H(Wk.events.colorChange,e=>{t(new n.colorChange({detail:e.detail})),i({rawInput:void 0})})}
                ></${Wk}>
            </div>
        `;return e.alwaysShowPicker?U`
                ${u} ${d}
            `:U`
                <${rA.assign({keepOpenAfterInteraction:!0})}>
                    <button
                        class="trigger"
                        slot=${rA.slotNames[`vira-popover-trigger-trigger`]}
                        ${H(`mousedown`,()=>{let e=Yk.get.lastFormat();e&&i({selectedFormatName:e})})}
                    >
                        ${u}
                    </button>
                    <div
                        class="popover"
                        slot=${rA.slotNames[`vira-popover-trigger-popover`]}
                    >
                        ${d}
                    </div>
                </${rA}>
            `}}),xA={value:V`transparent`};function SA(e){let t=Ck[e][`behind-bg`],n=Ck[e].foreground,r=Ck[e][`on-self`];return{[Ok.Standard]:{idle:{backgroundColor:t[W.NonBodyText].background,textColor:t[W.NonBodyText].foreground,borderColor:t[W.BodyText].background},hover:{backgroundColor:t[W.Header].background,textColor:t[W.Header].foreground,borderColor:t[W.BodyText].background},active:{backgroundColor:t[W.BodyText].background,textColor:t[W.BodyText].foreground,borderColor:t[W.BodyText].background}},[Ok.Subtle]:{idle:{backgroundColor:xA,textColor:n[W.NonBodyText].foreground,borderColor:xA},hover:{backgroundColor:r[W.BodyText].background,textColor:r[W.BodyText].foreground,borderColor:r[W.BodyText].foreground},active:{backgroundColor:r[W.NonBodyText].background,textColor:r[W.NonBodyText].foreground,borderColor:r[W.NonBodyText].foreground}}}}var CA={[Ok.Standard]:{idle:{backgroundColor:K.colors[aD].foreground,textColor:K.colors[aD].background,borderColor:K.colors[aD].foreground},hover:{backgroundColor:K.colors[`vira-grey-behind-bg-non-body`].background,textColor:K.colors[`vira-grey-behind-bg-non-body`].foreground,borderColor:K.colors[aD].foreground},active:{backgroundColor:K.colors[`vira-grey-behind-bg-body`].background,textColor:K.colors[`vira-grey-behind-bg-body`].foreground,borderColor:K.colors[aD].foreground}},[Ok.Subtle]:{idle:{backgroundColor:xA,textColor:K.colors[aD].foreground,borderColor:xA},hover:{backgroundColor:K.colors[`vira-grey-on-self-body`].background,textColor:K.colors[`vira-grey-on-self-body`].foreground,borderColor:K.colors[`vira-grey-on-self-body`].foreground},active:{backgroundColor:K.colors[`vira-grey-on-self-non-body`].background,textColor:K.colors[`vira-grey-on-self-non-body`].foreground,borderColor:K.colors[`vira-grey-on-self-non-body`].foreground}}},wA={[Ok.Standard]:{idle:{backgroundColor:K.colors[aD].background,textColor:K.colors[aD].foreground,borderColor:q[`vira-form-border-color`]},hover:{backgroundColor:K.colors[`vira-grey-behind-fg-small-body`].background,textColor:K.colors[`vira-grey-behind-fg-small-body`].foreground,borderColor:q[`vira-form-border-color`]},active:{backgroundColor:K.colors[`vira-grey-behind-fg-body`].background,textColor:K.colors[`vira-grey-behind-fg-body`].foreground,borderColor:q[`vira-form-border-color`]}},[Ok.Subtle]:SA(xk.grey)[Ok.Subtle]},TA={[Ok.Standard]:{idle:{backgroundColor:K.colors[`vira-grey-behind-fg-small-body`].background,textColor:K.colors[`vira-grey-behind-fg-small-body`].foreground,borderColor:K.colors[`vira-grey-behind-fg-small-body`].background},hover:{backgroundColor:K.colors[`vira-grey-behind-fg-body`].background,textColor:K.colors[`vira-grey-behind-fg-body`].foreground,borderColor:K.colors[`vira-grey-behind-fg-body`].background},active:{backgroundColor:K.colors[`vira-grey-behind-fg-non-body`].background,textColor:K.colors[`vira-grey-behind-fg-non-body`].foreground,borderColor:K.colors[`vira-grey-behind-fg-non-body`].background}},[Ok.Subtle]:SA(xk.grey)[Ok.Subtle]},EA=gD()({tagName:`vira-button`,hostClasses:{"vira-button-size-large"({inputs:e}){return e.buttonSize===Ek.Large},"vira-button-size-medium"({inputs:e}){return!e.buttonSize||e.buttonSize===Ek.Medium},"vira-button-size-small"({inputs:e}){return e.buttonSize===Ek.Small},"vira-button-emphasis-standard"({inputs:e}){return!e.buttonEmphasis||e.buttonEmphasis===Ok.Standard},"vira-button-emphasis-subtle"({inputs:e}){return e.buttonEmphasis===Ok.Subtle},...nl(x(wk),e=>{let t=wk[e];return{key:`vira-button-color-${t}`,value({inputs:n}){return n.color===e||n.color===t}}},{useRequired:!0}),"vira-button-color-plain"({inputs:e}){return!e.color||e.color===J.Plain},"vira-button-color-neutral"({inputs:e}){return e.color===J.Neutral},"vira-button-color-muted"({inputs:e}){return e.color===J.Muted},...nl(Tk,e=>({key:`vira-button-color-${e}`,value({inputs:t}){return t.color===e}}),{useRequired:!0}),"vira-button-disabled"({inputs:e}){return!!e.isDisabled},"vira-button-icon-only"({inputs:e}){return!e.text&&(!!e.icon||!!e.rightSideIcon)},"vira-button-truncate-on-overflow"({inputs:e}){return!!e.truncateOnOverflow}},cssVars:{"vira-button-text-color":`transparent`,"vira-button-background-color":`transparent`,"vira-button-border-color":`transparent`,"vira-button-hover-text-color":`transparent`,"vira-button-hover-background-color":`transparent`,"vira-button-hover-border-color":`transparent`,"vira-button-active-text-color":`transparent`,"vira-button-active-background-color":`transparent`,"vira-button-active-border-color":`transparent`,"vira-button-disabled-text-color":K.colors[`vira-disabled`].foreground.value,"vira-button-disabled-background-color":K.colors[`vira-disabled`].background.value,"vira-button-disabled-border-color":K.colors[`vira-disabled`].background.value,"vira-button-border-width":`1px`,"vira-button-border-radius":q[`vira-form-radius`].value},styles({hostClasses:e,cssVars:t}){function n({variantSelector:e,emphasisSelector:n,colors:r}){return V`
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
            `}function r(){return j(kk.flatMap(t=>{let r=e[`vira-button-emphasis-${t}`].selector,i=x(wk).map(i=>{let a=wk[i],o=SA(a)[t];return n({variantSelector:e[`vira-button-color-${a}`].selector,emphasisSelector:r,colors:o})}),a=n({variantSelector:e[`vira-button-color-plain`].selector,emphasisSelector:r,colors:CA[t]}),o=n({variantSelector:e[`vira-button-color-neutral`].selector,emphasisSelector:r,colors:wA[t]}),s=n({variantSelector:e[`vira-button-color-muted`].selector,emphasisSelector:r,colors:TA[t]}),c=Tk.map(i=>{let a=SA(i)[t];return n({variantSelector:e[`vira-button-color-${i}`].selector,emphasisSelector:r,colors:a})});return[...i,a,o,s,...c]}).join(`
`))}function i(){return j(Dk.map(t=>V`
                    ${e[`vira-button-size-${t}`].selector} {
                        font-size: ${q[`vira-form-${t}-text-size`].value};

                        button {
                            min-block-size: ${Ak[t]}px;
                            padding-block: 2px;
                            padding-inline: ${q[`vira-form-${t}-text-size`].value};
                        }

                        &${e[`vira-button-icon-only`].selector} {
                            min-inline-size: ${Ak[t]}px;
                        }
                    }
                `).join(`
`))}return V`
            :host {
                cursor: pointer;
                display: inline-flex;
                position: relative;
                vertical-align: middle;
                align-items: center;
                box-sizing: border-box;
                ${Fk};
                ${q[`vira-form-focus-outline-color`].name}: ${q[`vira-form-accent-primary-hover-color`].value}
            }

            ${i()}
            ${r()}

            button {
                ${MO};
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

                ${yk({elementBorderSize:t[`vira-button-border-width`]})}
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
                  `:M,t,e.rightSideIcon?U`
                      <${Y.assign({icon:e.rightSideIcon})}></${Y}>
                  `:M];return U`
            <button ?disabled=${e.isDisabled}><slot>${n}</slot></button>
        `}}),DA;(function(e){e.Error=`error`,e.Success=`success`})(DA||={});var OA=gD()({tagName:`vira-card`,hostClasses:{"vira-card-error"({inputs:e}){return e.cardState===DA.Error},"vira-card-success"({inputs:e}){return e.cardState===DA.Success}},cssVars:{"vira-card-border":V`1px solid ${q[`vira-form-border-color`].value}`,"vira-card-padding":`20px`},styles({hostClasses:e,cssVars:t}){return V`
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
        `}});function kA({name:e,svgTemplate:t}){return{name:e,svgTemplate:t}}var AA=rk({name:`Loader`,svg:JO}),jA=kA({name:`LoaderAnimated24Icon`,svgTemplate:U`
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
        animation: ${Mk[`vira-extended-animation-duration`].value} linear
            loader-animated-spin infinite;
    }
`}
        </style>
        ${AA.svgTemplate}
    `}),MA=new WeakMap;function NA(e,t){let n=x(t).map(e=>{if(t[e])return`${ek[e].name}: ${String(t[e])};`}).filter(A.isTruthy).join(` `);return Zc(Zc(MA,e,()=>new Map),n,()=>{let t=V`
            ${j(n)}
            display: inline-flex;
            vertical-align: middle;
        `;return{...e,svgTemplate:U`
                <div style=${t}>${e.svgTemplate}</div>
            `}})}var PA=rk({name:`ArrowDownWideNarrow`,svg:NO}),FA=rk({name:`ArrowUpNarrowWide`,svg:PO}),IA=rk({name:`ChevronsUpDown`,svg:RO}),LA=rk({name:`CircleCheck`,svg:zO}),RA=rk({name:`CircleExclamationPoint`,svg:BO}),zA=rk({name:`FileSearch`,svg:KO}),BA=rk({name:`SlidersHorizontal`,svg:ZO}),VA=rk({name:`Star`,svg:QO}),HA=gD()({tagName:`vira-checkbox`,slotNames:[`vira-checkbox-label`],state(){return{hasSlottedLabel:!1}},hostClasses:{"vira-checkbox-horizontal"({inputs:e}){return!!e.useHorizontalLabel},"vira-checkbox-filled-checked"({inputs:e}){return!!e.fillWhenChecked},"vira-checkbox-filled-unchecked"({inputs:e}){return!!e.fillWhenUnchecked}},styles({hostClasses:e}){return V`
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
                ${ek[`vira-icon-stroke-width`].name}: 2px;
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

                ${yk({elementBorderSize:`1px`})}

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
        `},events:{valueChange:OT(),nullableValueChange:OT()},render({inputs:e,dispatch:t,events:n,slotNames:r,state:i,updateState:a}){function o(){e.isDisabled||(e.allowBlocked?t(new n.nullableValueChange({detail:e.value==null||!e.value&&null})):t(new n.valueChange({detail:!e.value})))}let s=!!e.label||i.hasSlottedLabel,c=!!e.isIndeterminate,l=!c&&!!e.allowBlocked&&e.value===!1,u=c||e.allowBlocked&&e.value==null?`mixed`:e.value?`true`:`false`,d=U`
            <span
                class="label-text ${Ww({empty:!s})}"
                ${XT(e.attributePassthrough?.text)}
                style=${Gw(e.stylePassthrough?.text)}
            >
                <slot
                    name=${r[`vira-checkbox-label`]}
                    ${H(`slotchange`,e=>{a({hasSlottedLabel:!!SD(e,HTMLSlotElement).assignedNodes().length})})}
                >
                    ${e.label}
                </slot>
            </span>
        `;return U`
            <label
                class=${Ww({disabled:!!e.isDisabled})}
                ${XT(e.attributePassthrough?.label)}
                style=${Gw(e.stylePassthrough?.label)}
                ${H(`mousedown`,o)}
            >
                ${d}
                <span
                    class="custom-checkbox ${Ww({checked:!!e.value||c,blocked:l,disabled:!!e.isDisabled,error:!!e.hasError})}"
                    role="checkbox"
                    aria-label=${Gw(A.isString(e.label)&&e.label||void 0)}
                    aria-checked=${u}
                    aria-disabled=${e.isDisabled?`true`:`false`}
                    tabindex=${e.isDisabled?`-1`:`0`}
                    ${XT(e.attributePassthrough?.[`custom-checkbox`])}
                    style=${Gw(e.stylePassthrough?.[`custom-checkbox`])}
                    ${$T(o)}
                >
                    <${Y.assign({icon:c?_k.Minus16:l?_k.X16:_k.Check16,fitContainer:!0})}
                        ${XT(e.attributePassthrough?.[Y.tagName])}
                        style=${Gw(e.stylePassthrough?.[Y.tagName])}
                    ></${Y}>
                </span>
            </label>
        `}}),UA=gD()({tagName:`vira-collapsible-wrapper`,state(){return{contentHeight:0,contentWidth:0,isContentHidden:!1,collapsingElement:void 0}},hostClasses:{"vira-collapsible-wrapper-expand-on-print"({inputs:e}){return!!e.expandOnPrint}},slotNames:[`vira-collapsible-wrapper-header`],styles({hostClasses:e}){return V`
            :host {
                display: flex;
                flex-direction: column;
                max-width: 100%;
                box-sizing: border-box;
            }

            .header-wrapper {
                ${MO};
                cursor: pointer;
            }

            .content-wrapper,
            .collapsing-element {
                display: flex;
                flex-direction: column;
                box-sizing: border-box;
            }

            .collapsing-element {
                transition: height ${Mk[`vira-pretty-animation-duration`].value};
                overflow: hidden;

                &.collapsed {
                    ${Fk}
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
        `},events:{expandChange:OT()},render({state:e,slotNames:t,updateState:n,dispatch:r,events:i,inputs:a}){a.expanded&&e.isContentHidden?n({isContentHidden:!1}):!a.expanded&&!e.isContentHidden&&e.contentHeight&&!e.collapsingElement?.clientHeight&&n({isContentHidden:!0});let o=e.isContentHidden?V`
                  width: ${e.contentWidth}px;
                  max-width: 100%;
              `:V``,s=e.isContentHidden?U`
                  <div class="content-wrapper hidden-content">
                      <slot></slot>
                  </div>
              `:U`
                  <div
                      ${aE(({contentRect:e})=>{n({contentHeight:e.height,contentWidth:e.width})})}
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
                class="collapsing-element ${Ww({collapsed:!a.expanded})}"
                style=${c}
                disabled="disabled"
                ${tE(e=>{n({collapsingElement:Lc.instanceOf(e,HTMLDivElement)})})}
                ${H(`transitionend`,e=>{e.propertyName===`height`&&e.target===e.currentTarget&&!a.expanded&&n({isContentHidden:!0})})}
            >
                ${s}
            </div>
        `}}),WA=gD()({tagName:`vira-collapsible-card`,testIds:[`openCaret`],events:{expandToggle:OT()},state({inputs:e}){return{isExpanded:!!e.startExpanded}},hostClasses:{"vira-collapsible-card-expanded"({state:e}){return e.isExpanded},"vira-collapsible-card-expansion-blocked"({inputs:e}){return!!e.blockExpansion},"vira-collapsible-card-card-styles"({inputs:e}){return!e.rawCollapsible}},cssVars:{"vira-collapsible-card-content-gap":`16px`},styles({hostClasses:e,cssVars:t}){return V`
            :host {
                display: inline-flex;
                max-width: 100%;
                box-sizing: border-box;
                overflow: hidden;
            }

            ${e[`vira-collapsible-card-expanded`].selector} .open-caret {
                transform: rotate(180deg);
            }

            ${UA} {
                flex-grow: 1;
                max-width: 100%;
            }

            ${e[`vira-collapsible-card-card-styles`].selector} {
                border-radius: ${q[`vira-form-wrapper-radius`].value};

                & ${UA} {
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
                font-weight: ${EE[`vira-font-weight-bold`].value};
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
                ${UA} {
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
        `,c=e.hideHeader?M:U`
                  <div class="card-header">
                      <slot name=${t[`vira-collapsible-card-header`]}>
                          <div class="header-filler"></div>
                      </slot>

                      ${e.blockExpansion?M:U`
                                <${Y.assign({icon:_k.ChevronUp16,fitContainer:!0})}
                                    ${fE(i.openCaret)}
                                    class="open-caret"
                                ></${Y}>
                            `}
                  </div>
              `;return U`
            <${UA.assign({expanded:n.isExpanded,expandOnPrint:e.expandOnPrint??!1})}
                ${H(UA.events.expandChange,t=>{t.stopImmediatePropagation(),e.blockExpansion||(r({isExpanded:t.detail}),a(new o.expandToggle({detail:t.detail})))})}
            >
                <div
                    class="header-wrapper"
                    slot=${UA.slotNames[`vira-collapsible-wrapper-header`]}
                >
                    ${c}
                </div>
                ${s}
            </${UA}>
        `}}),GA=[`pagehide`,`pageshow`,`popstate`],KA=30,qA=gD()({tagName:`vira-drawer`,events:{drawerClose:OT()},state(){return{dialogElement:void 0,contentElement:void 0,previousOpenValue:void 0,cleanupListeners:void 0,isDragging:!1,dragStartY:0,dragCurrentY:0}},cleanup({state:e}){e.cleanupListeners?.()},hostClasses:{"vira-drawer-dragging"({state:e}){return e.isDragging},"vira-drawer-no-content-padding"({inputs:e}){return!!e.noContentPadding}},slotNames:[`vira-drawer-drawer-title`],cssVars:{"vira-drawer-backdrop-filter":`blur(3px)`,"vira-drawer-max-height":`80dvh`},styles({cssVars:e,hostClasses:t}){return V`
            :host {
                display: contents;
            }

            ${t[`vira-drawer-dragging`].selector} {
                ${Fk};
            }

            h1 {
                ${jO};
            }

            dialog {
                ${eD(K.colors[aD])}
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
                ${Pk.modal}
                transition: transform ${Mk[`vira-pretty-animation-duration`].value} ease;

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
                            ${MO};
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
        `},render({inputs:e,state:t,updateState:n,events:r,dispatch:i,slotNames:a}){if(t.dialogElement&&e.open!==t.dialogElement.open&&(e.open?t.dialogElement.showModal():t.dialogElement.close()),t.previousOpenValue!==e.open&&(t.cleanupListeners?.(),n({previousOpenValue:e.open}),e.open)){let e=GA.map(e=>au(e,()=>{i(new r.drawerClose({detail:void 0}))}));n({cleanupListeners(){e.forEach(e=>e())}})}function o(){e.open&&(t.cleanupListeners?.(),i(new r.drawerClose({detail:void 0})))}if(t.dialogElement){if(t.isDragging){let e=Math.max(0,t.dragCurrentY-t.dragStartY);t.dialogElement.style.transform=`translateY(${String(e)}px)`,t.dialogElement.style.transition=`none`}else t.dialogElement.style.transform=``,t.dialogElement.style.transition=``}return U`
            <dialog
                ${tE(e=>{n({dialogElement:Lc.instanceOf(e,HTMLDialogElement)})})}
                ${H(`close`,()=>{o()})}
                ${H(`mousedown`,e=>{t.contentElement&&!e.composedPath().includes(t.contentElement)&&!bO(e)&&o()})}
            >
                <div
                    class="drawer-content-wrapper"
                    ${tE(e=>{n({contentElement:Lc.instanceOf(e,HTMLDivElement)})})}
                >
                    <div
                        class="drag-handle-wrapper"
                        ${H(`dblclick`,()=>{o()})}
                        ${H(`pointerdown`,e=>{n({isDragging:!0,dragStartY:e.clientY,dragCurrentY:e.clientY});function r(e){n({dragCurrentY:e.clientY})}function i(e){let r=e.clientY-t.dragStartY;n({isDragging:!1,dragStartY:0,dragCurrentY:0}),r>KA&&o(),a.forEach(e=>e())}let a=[au(`pointermove`,r),au(`pointerup`,i)]})}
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
                            <${Y.assign({icon:_k.X24})}></${Y}>
                        </button>
                    </div>
                    ${e.open?U`
                              <div class="body">
                                  <slot></slot>
                              </div>
                          `:M}
                </div>
            </dialog>
        `}}),JA=gD()({tagName:`vira-error`,cssVars:{"vira-error-font-weight":EE[`vira-font-weight-bold`].value},styles({cssVars:e}){return V`
            :host {
                color: ${q[`vira-form-error-color`].value};
                font-weight: ${e[`vira-error-font-weight`].value};
            }
        `},render(){return U`
            <slot></slot>
        `}}),YA=class extends Error{name=`SpaRouterError`},XA=class extends YA{name=`GlobalUrlEventsConsolidationError`},ZA=class extends YA{name=`SanitizationDepthMaxed`},QA=MC({basePath:B(``),sanitizeRoute:(e=>e),maxListenerCount:B(1),disableWarnings:B(!1),isPaused:B(!1),isRouteAllowed:B((()=>!0))}),$A=`://`;function ej(...e){let t=e.join(`/`),n=t.indexOf($A),[r,i]=n===-1?[``,t]:[t.slice(0,n),t.slice(n+3)],a=!1,o=i.replace(/\/{2,}/g,`/`).split(`/`).reduce((e,t,n,r)=>{if(a)return e;let i=r[n+1],o=t,s=i?.startsWith(`?`),c=!t.includes(`?`)&&s,l=i===`?`;if(s||c){a=!0;let e=!1,s=r.slice(n+2).reduce((t,n)=>(n.includes(`#`)&&(e=!0),e?t.concat(n):[t,n].join(`&`)),``);o=[t,i,l?Sl({value:s,prefix:`&`}):s].join(``)}return e.concat(o)},[]);return[r,r?$A:``,o.join(`/`)].join(``)}var tj;(function(e){e.Encode=`encode`,e.Decode=`decode`,e.None=`none`})(tj||={});var nj;(function(e){e.Clear=`clear`,e.Replace=`replace`,e.Append=`append`})(nj||={});var rj=MC({encoding:HC(UC(void 0,RC(tj))),searchParamStrategy:HC(UC(void 0,RC(nj)))});function ij(e,t){return e.map(e=>{if(e!=null)return aj(String(e),t)}).filter(e=>e!=null)}function aj(e,t){return t?.encoding===tj.Decode?decodeURIComponent(e):t?.encoding===tj.Encode?encodeURIComponent(e):e}ew({keys:``,values:[``]});function oj(e,t,n){let r=n?.searchParamStrategy===nj.Clear?{}:Vl(e,(e,t)=>il(t)),i=Vl(t,(e,t)=>{if(n?.searchParamStrategy===nj.Append){let i=r[e],a=A.isArray(i)?i:[i];if(t){let e=A.isArray(t)?t:[t];return ij([...a,...e],n)}return ij(a,n)}if(A.isArray(t))return ij(t,n);if(t)return ij([t],n)});return Hl({...r,...i},(e,t)=>!!t)}function sj(e,t){if(A.isString(e)&&!e.includes(`?`))return{};let n=A.isString(e)?e:e instanceof URLSearchParams?e.toString():e.search,r=n.indexOf(`#`);return{...(r===-1?n:n.slice(0,r)).replace(/^[^?]*\?/,``).split(`&`).filter(e=>e!==``).map(e=>{let[t,...n]=Rl({value:e,splitter:`=`});return[t,n.length?n.join(`=`):void 0]}).reduce((e,[n,r])=>{let i=uj({options:t,key:n,value:r}),a=Qc(e,i.key,()=>[]);return r!=null&&a.push(i.value),e},Object.create(null))}}function cj(e){if(e!=null)return A.isArray(e)?[...e]:e===``?[]:[e]}function lj(e,t){let n=tl(Object.entries(e),([e,n])=>{let r=cj(n);return r?.length?r.map(n=>{let r=uj({options:t,key:e,value:n});return[r.key,r.value].join(`=`)}):[e]},(e,[,t])=>t!=null).flat();return n.length?xl({value:n.join(`&`),prefix:`?`}):``}function uj({options:e,key:t,value:n}){return{key:aj(t,e),value:aj(String(n),e)}}var dj=[`ftp`,`file`,`http`,`https`,`ws`,`wss`];function fj({hash:e,hostname:t,password:n,pathname:r,port:i,protocol:a,search:o,username:s}){return[a?a+`://`:``,s?encodeURIComponent(s)+`:`:``,n?encodeURIComponent(n)+`@`:``,hj({hostname:t,port:i}),mj({hash:e,pathname:r,search:o})].join(``)}function pj({pathname:e}){let t=Sl({value:e,prefix:`/`});return t?t.split(`/`):[]}function mj({hash:e,pathname:t,search:n}){return[xl({value:t,prefix:`/`}),n?xl({value:n,prefix:`?`}):``,e?xl({value:e,prefix:`#`}):``].join(``)}function hj({hostname:e,port:t}){return[e,t?`:`+t:``].join(``)}function gj({hostname:e}){return e?e.split(`.`):[]}function _j({hostname:e,port:t,protocol:n}){return[n,hj({hostname:e,port:t})].filter(A.isTruthy).join(`://`)}function vj(e,t){let n=A.isString(e)?Sl({value:e,prefix:`.`}):e.toString(),r=n.replace(/^[^#]*(?:#|$)/,``),i=r?xl({value:aj(r,t),prefix:`#`}):``,a=n.indexOf(`#`),o=a===-1?n:n.slice(0,a),s=o.replace(/^[^?]*(?:\?|$)/,``),c=s?xl({value:aj(s,t),prefix:`?`}):``,l=o.indexOf(`?`),u=l===-1?o:o.slice(0,l),d=u.includes(`://`)?u.replace(/:\/\/.*$/,``):``,f=(dj.includes(d.toLowerCase())?u.replace(/\\/g,`/`):u).replace(/^.*?:\/\//,``).replace(/\/{2,}/g,`/`),p=f.length-f.replace(/^\/*/,``).length,m=f.slice(p).replace(/\/.*/,``).lastIndexOf(`@`),h=m!==-1,g=h?f.slice(0,p+m):``,_=h?f.slice(p+m+1):f,[ee,...te]=h?g.split(`:`).reverse():[],ne=decodeURIComponent(te.toReversed().join(``).replace(/[/:]/g,``)||``),re=decodeURIComponent(ee?.replace(/[/:]/g,``)||``),ie=_.replace(/\/.*/,``),ae=Ll(ie,`:`,{caseSensitive:!0}).toReversed(),oe=!ae[0]?.endsWith(`]`)&&ae[1]===`:`,se=oe&&ae[0]||``,ce=oe?ie.slice(0,ie.length-se.length-1):ie,le=ce.endsWith(`]`)?void 0:ce.match(/^(?<host>.*):(?<port>\d+)$/),ue=le?.groups?.host??ce,de=gj({hostname:ue}),fe=le?.groups?.port??se,pe=aj(_.replace(/^[^/]*(\/|$)/,`$1`).replace(/^[^/]*(?:\/|$)/,`/`),t),me=hj({hostname:ue,port:fe}),he=_j({hostname:ue,port:fe,protocol:d}),ge=fj({hash:i,hostname:ue,password:re,pathname:pe,port:fe,protocol:d,search:c,username:ne}),_e=sj(c),v=pj({pathname:pe});return{fullPath:mj({hash:i,pathname:pe,search:c}),hash:i,host:me,hostname:ue,domains:de,href:ge,origin:he,password:re,pathname:pe,paths:v,port:fe,protocol:d,search:c,searchParams:_e,username:ne}}HC(UC(void 0,``)),HC(UC(void 0,``,ew({keys:``,values:UC(null,void 0,``,-1,!1,0n,[null,void 0,``,-1,!1,0n])}))),HC(UC(void 0,``)),HC(UC(void 0,[``])),HC(UC(void 0,``)),HC(UC(void 0,[``])),HC(UC(void 0,``)),HC(UC(void 0,``)),HC(UC(void 0,``)),HC(UC(void 0,``,-1));function yj(e,t,n){let r=!!n,i=t==null||YC(t,rj,{allowExtraKeys:!1}),a=i?vj(``):A.instanceOf(e,URL)||A.isString(e)?vj(e):e,o=i?e:t,s=A.isString(o)&&o.startsWith(`.`),c=A.isString(o)||A.instanceOf(o,URL)?Hl(vj(o),(e,t)=>A.isTruthy(t)&&(e!==`domains`||A.isArray(t)&&t.length!==0)):o,l=r?n:i?t:void 0,u=Vl(a,(e,t)=>{if(!A.hasKey(c,e))return t;let n=c[e];return A.isArray(n)?n:A.isNumber(n)?String(n):A.isString(n)?e===`hash`&&n?xl({value:n,prefix:`#`}):e===`pathname`?xl({value:n,prefix:`/`}):n:t});A.hasKey(c,`domains`)&&A.isArray(c.domains)&&(u.hostname=c.domains.join(`.`)),u.domains=gj(u),A.hasKey(c,`paths`)&&c.paths&&(u.pathname=ej(s?a.pathname:``,...c.paths));let d=A.isString(c.search)?sj(xl({value:c.search,prefix:`?`})):cl(c.search||{}),f=oj(u.searchParams,d,{...l,encoding:tj.None}),p=lj(f,l);return{...u,searchParams:f,search:p,paths:pj(u),fullPath:mj(u),host:hj(u),origin:_j(u),href:fj({...u,search:p})}}var bj=0;function xj(e){return!(e.type!==`click`&&e.type!==`mousedown`||e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||e.button!==bj)}var Sj=`locationchange`,Cj=globalThis.history;globalThis.SPA_ROUTER_VIR_HISTORY_EVENTS_CONSOLIDATED_ALREADY=!1;var wj=Cj?.pushState;function Tj(...e){if(!wj)return;let t=wj.apply(Cj,e);return globalThis.dispatchEvent(new Event(Sj)),t}var Ej=Cj?.replaceState;function Dj(...e){if(!Ej)return;let t=Ej.apply(Cj,e);return globalThis.dispatchEvent(new Event(Sj)),t}function Oj(){if(!globalThis.SPA_ROUTER_VIR_HISTORY_EVENTS_CONSOLIDATED_ALREADY&&Cj){if(Cj.pushState===Tj)throw new XA(`The consolidation module thinks that window events have not been consolidated yet but globalHistory.pushState has already been overridden. Does this module have two copies in your repo?`);if(Cj.replaceState===Dj)throw new XA(`The consolidation module thinks that window events have not been consolidated yet but globalHistory.replaceState has already been overridden. Does this module have two copies in your repo?`);globalThis.SPA_ROUTER_VIR_HISTORY_EVENTS_CONSOLIDATED_ALREADY=!0,Cj.pushState=Tj,Cj.replaceState=Dj,globalThis.addEventListener(`popstate`,()=>{globalThis.dispatchEvent(new Event(Sj))})}}function kj(e,t){let n=vj(e),r=Sl({value:Sl({value:n.pathname,prefix:xl({value:t||``,prefix:`/`})}),prefix:`/`});return{paths:r?r.split(`/`):[],search:Object.keys(n.searchParams).length?n.searchParams:void 0,hash:n.hash?Sl({value:n.hash,prefix:`#`}):void 0}}var Aj=class{innerObservable;removeGlobalListener;sanitizationDepth=0;params;constructor(e){XC(e,QA),this.params={...e};let t=this.readCurrentRoute();this.innerObservable=new bw({defaultValue:t,equalityCheck(){return!1}}),Oj(),this.removeGlobalListener=iu(globalThis,Sj,()=>{if(this.params.isPaused)return;if(this.sanitizationDepth>2)throw new ZA(`Looping route sanitization detected; aborting window URL change listener.`);let e=kj(globalThis.location.href,this.params.basePath),t=this.params.sanitizeRoute(e);A.jsonEquals(e,t)?(this.sanitizationDepth=0,this.innerObservable.setValue(t)):(this.sanitizationDepth++,this.setRoute(t,{replace:!0}),this.params.disableWarnings||console.warn(`Route sanitized.`,{from:e,to:t}))}),this.setRoute(t,{replace:!0})}routeIncludesBasePath(e){return!e.paths||!this.params.basePath?!1:ej(...e.paths).startsWith(this.params.basePath)}readCurrentRoute(){return this.sanitizeRoute(kj(globalThis.location.href,this.params.basePath))}sanitizeRoute(e){return this.params.sanitizeRoute(e)}replaceSanitizer(e){this.params.sanitizeRoute=e,this.setRoute(this.readCurrentRoute(),{replace:!0})}createRouteUrl(e){let t={...kj(globalThis.location.href,this.params.basePath),...e},n=this.sanitizeRoute(t),r=this.routeIncludesBasePath(kj(globalThis.location.href,void 0))&&!this.routeIncludesBasePath(n)&&this.params.basePath?{...n,paths:[this.params.basePath,...n.paths]}:n;return{url:yj(globalThis.location.href,{paths:r.paths,search:r.search,hash:r.hash?xl({value:r.hash,prefix:`#`}):``},{searchParamStrategy:nj.Clear}).href,route:n}}setRoute(e,t={}){let{route:n,url:r}=this.createRouteUrl(e),{fullPath:i}=vj(r);return this.params.isPaused||!t.force&&A.jsonEquals(vj(globalThis.location.href).fullPath,i)||this.params.isRouteAllowed&&!this.params.isRouteAllowed(n)?!1:t.replace?(globalThis.history.replaceState(void 0,``,i),!0):(globalThis.history.pushState(void 0,``,i),!0)}setRouteOnDirectNavigation(e,t){return xj(t)?(t.preventDefault(),this.setRoute(e)):!1}listen(e,t){let n=this.params.maxListenerCount??1;if(n&&this.innerObservable.getListenerCount()>=n)throw new YA(`Attempting to attach more route listeners than the \`maxListenerCount\` of '${n}'.`);return this.innerObservable.listen(e,t),()=>this.removeListener(t)}removeListener(e){return this.innerObservable.removeListener(e)}getListenerCount(){return this.innerObservable.getListenerCount()}destroy(){this.params.isPaused=!0,this.removeGlobalListener(),this.innerObservable.destroy()}},jj={value:V`transparent`};function Mj(e){let t=Ck[e][`behind-bg`],n=Ck[e][`on-self`];return{[Ok.Standard]:{idle:{textColor:t[W.NonBodyText].foreground,backgroundColor:t[W.NonBodyText].background,borderColor:t[W.NonBodyText].background},hover:{textColor:t[W.Header].foreground,backgroundColor:t[W.Header].background,borderColor:t[W.Header].background},active:{textColor:t[W.NonBodyText].foreground,backgroundColor:t[W.NonBodyText].background,borderColor:t[W.NonBodyText].background}},[Ok.Subtle]:{idle:{textColor:n[W.BodyText].foreground,backgroundColor:n[W.BodyText].background,borderColor:n[W.BodyText].background},hover:{textColor:n[W.NonBodyText].foreground,backgroundColor:n[W.NonBodyText].background,borderColor:n[W.NonBodyText].background},active:{textColor:n[W.BodyText].foreground,backgroundColor:n[W.BodyText].background,borderColor:n[W.BodyText].background}}}}function Nj(e){let t=Ck[e][`on-self`][W.BodyText];return{idle:{textColor:t.foreground,backgroundColor:jj,borderColor:t.background},hover:{textColor:t.foreground,backgroundColor:Ck[e][`behind-bg`][W.Invisible].background,borderColor:t.background},active:{textColor:t.foreground,backgroundColor:Ck[e][`behind-bg`][W.Decoration].background,borderColor:t.background}}}var Pj={[Ok.Standard]:{idle:{backgroundColor:K.colors[aD].foreground,textColor:K.colors[aD].background,borderColor:K.colors[aD].foreground},hover:{backgroundColor:K.colors[`vira-grey-behind-bg-body`].background,textColor:K.colors[`vira-grey-behind-bg-body`].foreground,borderColor:K.colors[`vira-grey-behind-bg-body`].background},active:{backgroundColor:K.colors[aD].foreground,textColor:K.colors[aD].background,borderColor:K.colors[aD].foreground}},[Ok.Subtle]:{idle:{backgroundColor:jj,textColor:K.colors[aD].foreground,borderColor:jj},hover:{backgroundColor:K.colors[`vira-grey-behind-fg-small-body`].background,textColor:K.colors[`vira-grey-behind-fg-small-body`].foreground,borderColor:K.colors[`vira-grey-behind-fg-small-body`].background},active:{backgroundColor:K.colors[`vira-grey-behind-fg-body`].background,textColor:K.colors[`vira-grey-behind-fg-body`].foreground,borderColor:K.colors[`vira-grey-behind-fg-body`].background}}},Fj={[Ok.Standard]:{idle:{backgroundColor:K.colors[`vira-grey-behind-fg-small-body`].background,textColor:K.colors[`vira-grey-behind-fg-small-body`].foreground,borderColor:K.colors[`vira-grey-behind-fg-small-body`].background},hover:{backgroundColor:K.colors[`vira-grey-behind-fg-body`].background,textColor:K.colors[`vira-grey-behind-fg-body`].foreground,borderColor:K.colors[`vira-grey-behind-fg-body`].background},active:{backgroundColor:K.colors[`vira-grey-behind-fg-small-body`].background,textColor:K.colors[`vira-grey-behind-fg-small-body`].foreground,borderColor:K.colors[`vira-grey-behind-fg-small-body`].background}},[Ok.Subtle]:Mj(xk.grey)[Ok.Subtle]},Ij={idle:{textColor:K.colors[aD].foreground,backgroundColor:jj,borderColor:K.colors[`vira-grey-on-self-body`].background},hover:{backgroundColor:K.colors[`vira-grey-behind-fg-small-body`].background,textColor:K.colors[`vira-grey-behind-fg-small-body`].foreground,borderColor:K.colors[`vira-grey-on-self-body`].background},active:{backgroundColor:K.colors[`vira-grey-behind-fg-body`].background,textColor:K.colors[`vira-grey-behind-fg-body`].foreground,borderColor:K.colors[`vira-grey-on-self-body`].background}},Lj=gD()({tagName:`vira-tag`,cssVars:{"vira-tag-text-color":`transparent`,"vira-tag-background-color":`transparent`,"vira-tag-border-color":`transparent`,"vira-tag-hover-text-color":`transparent`,"vira-tag-hover-background-color":`transparent`,"vira-tag-hover-border-color":`transparent`,"vira-tag-active-text-color":`transparent`,"vira-tag-active-background-color":`transparent`,"vira-tag-active-border-color":`transparent`,"vira-tag-disabled-text-color":K.colors[`vira-disabled`].foreground.value,"vira-tag-disabled-background-color":K.colors[`vira-disabled`].background.value,"vira-tag-disabled-border-color":K.colors[`vira-disabled`].background.value,"vira-tag-border-radius":`1000px`,"vira-tag-gap":`6px`,"vira-tag-horizontal-padding":`10px`,"vira-tag-border-width":`1px`},events:{toggle:OT(),cancel:OT()},hostClasses:{"vira-tag-selectable"({inputs:e}){return A.isBoolean(e.isClickable?.selected)},"vira-tag-checked"({inputs:e}){return!!e.isClickable?.selected},"vira-tag-not-checked"({inputs:e}){return e.isClickable?.selected===!1},"vira-tag-cancellable"({inputs:e}){return!!e.isClickable?.cancellable},"vira-tag-not-clickable"({inputs:e}){return!e.isClickable},"vira-tag-disabled"({inputs:e}){return!!e.disabled},"vira-tag-size-large"({inputs:e}){return e.size===Ek.Large},"vira-tag-size-medium"({inputs:e}){return!e.size||e.size===Ek.Medium},"vira-tag-size-small"({inputs:e}){return e.size===Ek.Small},"vira-tag-emphasis-standard"({inputs:e}){return!e.emphasis||e.emphasis===Ok.Standard},"vira-tag-emphasis-subtle"({inputs:e}){return e.emphasis===Ok.Subtle},...nl(x(wk),e=>{let t=wk[e];return{key:`vira-tag-color-${t}`,value({inputs:n}){return n.color===e||n.color===t}}},{useRequired:!0}),"vira-tag-color-plain"({inputs:e}){return!e.color||e.color===J.Plain},"vira-tag-color-neutral"({inputs:e}){return e.color===J.Neutral},"vira-tag-color-muted"({inputs:e}){return e.color===J.Muted},...nl(Tk,e=>({key:`vira-tag-color-${e}`,value({inputs:t}){return t.color===e}}),{useRequired:!0})},styles({cssVars:e,hostClasses:t}){function n({variantSelector:t,emphasisSelector:n,colors:r}){return V`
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
            `}function r(){return j(kk.flatMap(e=>{let r=t[`vira-tag-emphasis-${e}`].selector,i=x(wk).map(i=>{let a=wk[i],o=Mj(a)[e];return n({variantSelector:t[`vira-tag-color-${a}`].selector,emphasisSelector:r,colors:o})}),a=n({variantSelector:t[`vira-tag-color-plain`].selector,emphasisSelector:r,colors:Pj[e]}),o=n({variantSelector:t[`vira-tag-color-neutral`].selector,emphasisSelector:r,colors:Mj(xk.grey)[e]}),s=n({variantSelector:t[`vira-tag-color-muted`].selector,emphasisSelector:r,colors:Fj[e]}),c=Tk.map(i=>{let a=Mj(i)[e];return n({variantSelector:t[`vira-tag-color-${i}`].selector,emphasisSelector:r,colors:a})});return[...i,a,o,s,...c]}).join(`
`))}function i(n,r){let i=t[`vira-tag-not-checked`].selector;return V`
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
            `}function a(){let e=x(wk).map(e=>{let n=wk[e],r=Nj(n);return i(t[`vira-tag-color-${n}`].selector,r)}),n=i(t[`vira-tag-color-plain`].selector,Ij),r=i(t[`vira-tag-color-neutral`].selector,Nj(xk.grey)),a=i(t[`vira-tag-color-muted`].selector,Nj(xk.grey)),o=Tk.map(e=>{let n=Nj(e);return i(t[`vira-tag-color-${e}`].selector,n)});return j([...e,n,r,a,...o].join(`
`))}function o(){return j(Dk.map(e=>V`
                    ${t[`vira-tag-size-${e}`].selector} button {
                        height: ${Ak[e]}px;
                        font-size: ${q[`vira-form-${e}-text-size`].value};
                    }
                `).join(`
`))}return V`
            :host {
                display: inline-flex;
                vertical-align: middle;
                align-items: center;
            }

            ${o()}
            ${r()}
            ${a()}

            button {
                ${MO}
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
                ${Fk}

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
                <${Y.assign({icon:_k.Check16})}
                    class="selected-check"
                ></${Y}>
                <span class="text">${String(e.text)}</span>
                <${Y.assign({icon:_k.X16})}
                    class="cancel-x"
                ></${Y}>
            </button>
        `}});function Rj(e){return j(e.toString({format:`hex`}))}var zj=G[`vira-brand-500`].default;function Bj(e){return Math.abs(e.contrast(`white`,`APCA`))>Math.abs(e.contrast(`black`,`APCA`))?`white`:`black`}function Vj({background:e,foreground:t}){let n=e??new R0(Bj(t)),r=t??new R0(Bj(e));return{background:Rj(n),foreground:Rj(r)}}var Hj;(function(e){e.Dark=`dark`,e.Light=`light`})(Hj||={});function Uj({themeColor:e=zj}={}){let t=new R0(e);return{nav:{hover:Vj({background:t.clone().set({"hsl.l":93})}),active:Vj({background:t.clone().set({"hsl.l":90})}),selected:Vj({background:t.clone().set({"hsl.l":85})})},accent:{icon:Rj(t.clone().set({"hsl.l":40}))}}}function Wj({searchQuery:e,searchIn:t}){let n=t.length,r=e.length;if(r>n)return!1;if(r===n)return e===t;let i=t.toLowerCase(),a=e.toLowerCase();e:for(let e=0,t=0;e<r;e++){let r=a.codePointAt(e);for(;t<n;)if(i.codePointAt(t++)===r)continue e;return!1}return!0}var Gj=ql(32);function Kj(e){return e.join(Gj)}function qj(e){return e.length?[Kj(e),...qj(e.slice(0,-1))]:[]}var Jj=[`error`,`errors`];function Yj(e){return Jj.includes(e)}function Xj({flattenedNodes:e,searchQuery:t}){let n={};function r(e){Object.values(e.children).map(e=>(r(e),Kj(e.fullUrlBreadcrumbs))).forEach(e=>n[e]=!0)}return e.forEach(e=>{let i=e.entry.errors.length&&Yj(t),a=Kj(e.fullUrlBreadcrumbs);if(Wj({searchIn:[e.entry.title,...e.entry.descriptionParagraphs.map(e=>A.isString(e)?e:wE(e))].join(` `).toLowerCase(),searchQuery:t.toLowerCase()})||i||n[a]){let t=qj(e.fullUrlBreadcrumbs);r(e),t.forEach(e=>n[e]=!0)}else n[a]=!1}),e.filter(e=>{let t=Kj(e.fullUrlBreadcrumbs),r=n[t];if(!A.isBoolean(r))throw TypeError(`Failed to find '${e.fullUrlBreadcrumbs.join(` > `)}' in includeInSearchResults.`);return r})}function Zj(e){return new Aj({basePath:e,sanitizeRoute(e){return{paths:Qj(e.paths),hash:void 0,search:void 0}}})}function Qj(e){let t=e[0];if(!A.isEnumValue(t,ku))return ju.paths;if(t===ku.Book)return[ku.Book,...e.slice(1)];if(t===ku.Search)return e[1]?[t,e[1]]:[ku.Book,...e.slice(1)];throw Error(`Route path not handled for sanitization: ${e.join(`/`)}`)}var $j=eu()(`element-book-change-route`),eM=pE(),tM=eM()({tagName:`book-route-link`,cssVars:{"book-route-link-anchor-padding":`0px`},styles({cssVars:e}){return V`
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
                ${H(`click`,n=>{(!e.router||xj(n))&&(n.preventDefault(),window.scrollTo(0,0),t(new $j({detail:e.route})))})}
            >
                <slot></slot>
            </a>
        `}});function nM(e,t){return e.entry.entryType===c.Root?!1:e.entry.entryType===c.Page||A.jsonEquals(t,e.fullUrlBreadcrumbs.slice(0,-1))?!0:A.jsonEquals(t?.slice(0,-1),e.fullUrlBreadcrumbs.slice(0,-1))}var rM=eM()({tagName:`book-nav`,cssVars:{"book-nav-internal-indent":`0`},styles({cssVars:e}){return V`
            :host {
                display: flex;
                flex-direction: column;
                padding: 16px 0;

                background-color: ${K.colors[`vira-grey-behind-fg-highest-contrast`].background.value};
            }

            .title-row:hover {
                background-color: ${Xd[`element-book-nav-hover-background-color`].value};
                color: ${Xd[`element-book-nav-hover-foreground-color`].value};
            }

            .title-row:active {
                background-color: ${Xd[`element-book-nav-active-background-color`].value};
                color: ${Xd[`element-book-nav-active-foreground-color`].value};
            }

            .title-row {
                display: block;
                ${tM.cssVars[`book-route-link-anchor-padding`].name}: 1px 24px 1px calc(calc(16px * ${e[`book-nav-internal-indent`].value}) + 8px);
            }

            ul {
                list-style: none;
                padding: 0;
                margin: 0;
            }

            .selected,
            .selected:hover {
                background-color: ${Xd[`element-book-nav-selected-background-color`].value};
                color: ${Xd[`element-book-nav-selected-foreground-color`].value};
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
                color: ${Xd[`element-book-accent-icon-color`].value};
            }
        `},render({inputs:e}){let t=e.flattenedNodes.map(t=>nM(t,e.selectedPath)?U`
                <li style=${V`
                --book-nav-internal-indent: ${t.fullUrlBreadcrumbs.length-1};
            `}>
                    <${tM.assign({router:e.router,route:{paths:[ku.Book,...t.fullUrlBreadcrumbs]}})}
                        class=${Ww({"title-row":!0,selected:e.selectedPath?A.jsonEquals(e.selectedPath,t.fullUrlBreadcrumbs):!1})}
                    >
                        <div class="title-text">
                            ${cE(gu(t,c.ElementExample),U`
                                    <${Y.assign({icon:ck})}></${Y}>
                                `)}
                            ${t.entry.title}
                        </div>
                    </${tM}>
                </li>
            `:void 0);return U`
            <${tM.assign({route:ju,router:e.router})}>
                <slot>Book</slot>
            </${tM}>
            <ul>
                ${t}
            </ul>
        `}}),iM=eM()({tagName:`book-page-controls`,events:{controlValueChange:OT()},hostClasses:{"book-page-controls-has-controls"({inputs:e}){return!!Object.keys(e.config).length}},styles({hostClasses:e}){return V`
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

            ${Vk}, ${vA} {
                height: 24px;
                max-width: 128px;
            }

            ${Y}.options-icon {
                position: absolute;
                left: 0;
                bottom: 0;
                margin-left: -32px;
            }
        `},render({inputs:e,dispatch:t,events:n}){return Object.entries(e.config).length?Object.entries(e.config).map(([r,i],a)=>{if(i.controlType===qc.Hidden)return``;let o=aM(e.currentValues[r],i,i=>{let a=A.isArray(e.fullUrlBreadcrumbs)?e.fullUrlBreadcrumbs:e.fullUrlBreadcrumbs[r];if(!a)throw Error(`Failed to find breadcrumbs from given control name: '${r}'`);t(new n.controlValueChange({detail:{fullUrlBreadcrumbs:a,newValues:{...Object.fromEntries(Object.keys(e.config).map(t=>[t,e.currentValues[t]])),[r]:i}}}))});return U`
                    <div class="control-wrapper">
                        ${cE(a===0,U`
                                <${Y.assign({icon:gk(BA,24)})}
                                    class="options-icon"
                                ></${Y}>
                            `)}
                        <label class="control-wrapper">
                            <span>
                                ${i.controlType===qc.Custom?U`
                                          &nbsp;
                                      `:r}
                            </span>
                            ${o}
                        </label>
                    </div>
                `}):``}});function aM(e,t,n){return Kc(t,qc.Hidden)?``:Kc(t,qc.Checkbox)?U`
            <${HA.assign({value:!!e})}
                ${H(HA.events.valueChange,e=>{n(e.detail)})}
            ></${HA}>
        `:Kc(t,qc.Color)?U`
            <${bA.assign({color:e})}
                style=${V`
                    ${bA.cssVars[`vira-color-picker-swatch-height`].name}: 24px;
                    ${bA.cssVars[`vira-color-picker-swatch-width`].name}: 24px;
                `}
                ${H(bA.events.colorChange,e=>{n(e.detail)})}
            ></${bA}>
        `:Kc(t,qc.Text)?U`
            <${Vk.assign({value:e,showClearButton:!0,disableBrowserHelps:!0})}
                ${H(Vk.events.valueChange,e=>{n(e.detail)})}
            ></${Vk}>
        `:Kc(t,qc.Number)?U`
            <${Vk.assign({value:e,allowedInputs:/[\d.]/})}
                ${H(Vk.events.valueChange,e=>{n(e.detail)})}
            ></${Vk}>
        `:Kc(t,qc.Dropdown)?U`
            <${vA.assign({selected:[e],options:t.options.map(e=>({label:e,value:e}))})}
                ${H(vA.events.selectedValuesChange,e=>{n(Lc.isDefined(e.detail[0]))})}
            ></${vA}>
        `:Kc(t,qc.Custom)?t.content:U`
            <${JA}>
                ${t.controlType} controls are not implemented yet.
            </${JA}>
        `}var oM=eM()({tagName:`book-breadcrumbs`,styles:V`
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
                <${tM.assign({route:{hash:void 0,search:void 0,paths:[ku.Book,...a]},router:e.router})}>
                    ${t}
                </${tM}>
                ${o}
            `}):U`
                &nbsp;
            `}}),sM=eM()({tagName:`book-breadcrumbs-bar`,styles:V`
        :host {
            border-bottom: 1px solid
                ${K.colors[`vira-grey-foreground-placeholder`].foreground.value};
            padding: 4px 8px;
            background-color: ${K.colors[aD].background.value};
            display: flex;
            gap: 16px;
            justify-content: space-between;
        }
    `,render({inputs:e,dispatch:t}){return U`
            ${cE(!!e.currentSearch,U`
                    &nbsp;
                `,U`
                    <${oM.assign({currentRoute:e.currentRoute,router:e.router})}></${oM}>
                `)}
            <input
                placeholder="search"
                .value=${e.currentSearch}
                ${H(`input`,async e=>{let n=e.currentTarget;if(!(n instanceof HTMLInputElement))throw TypeError(`Failed to find input element for search.`);let r=n.value;await mo({milliseconds:200}),n.value===r&&(n.value?t(new $j({detail:{paths:[ku.Search,encodeURIComponent(n.value)]}})):t(new $j({detail:ju})))})}
            />
        `}}),cM=eM()({tagName:`book-entry-description`,styles:V`
        :host {
            color: ${K.colors[`vira-grey-foreground-placeholder`].foreground.value};
            display: inline-flex;
            flex-direction: column;
            gap: 8px;
        }

        :host(:hover) {
            color: ${K.colors[aD].foreground.value};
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
            `)}}),lM=eM()({tagName:`book-page-wrapper`,styles:V`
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

        ${tM} {
            display: inline-block;
        }
    `,render({inputs:e}){let t=e.isTopLevel?U`
                  <h2 class="header-with-icon">${e.pageNode.entry.title}</h2>
              `:U`
                  <h3 class="header-with-icon">${e.pageNode.entry.title}</h3>
              `,n=[ku.Book,...e.pageNode.fullUrlBreadcrumbs],r=e.pageNode.entry.errors.length?ol(e.pageNode.entry.errors):void 0;return r&&console.error(r),U`
            <div class="page-header block-entry">
                <div class="title-group">
                    ${e.blockNavigation?t:U`
                  <${tM.assign({route:{paths:n,hash:void 0,search:void 0},router:e.router})}>
                      ${t}
                  </${tM}>
              `}
                    ${r?U`
                              <${JA}>${r.message}</${JA}>
                          `:U`
                              <${cM.assign({descriptionParagraphs:e.pageNode.entry.descriptionParagraphs})}></${cM}>
                              <${iM.assign({config:e.pageNode.entry.controls,currentValues:wu(e.controls,e.pageNode.fullUrlBreadcrumbs),fullUrlBreadcrumbs:e.pageNode.fullUrlBreadcrumbs})}></${iM}>
                          `}
                </div>
            </div>
        `}}),uM=eM()({tagName:`book-element-example-title`,styles:V`
        :host {
            display: flex;
            color: ${K.colors[`vira-grey-foreground-placeholder`].foreground.value};
            border-bottom: 1px solid currentColor;
            padding: 0 8px 4px;
        }
    `,render({inputs:e}){if(e.blockNavigation)return e.elementExampleNode.entry.title;let t=[ku.Book,...e.elementExampleNode.fullUrlBreadcrumbs];return U`
            <${tM.assign({route:{paths:t,hash:void 0,search:void 0},router:e.router})}>
                ${e.elementExampleNode.entry.title}
            </${tM}>
        `}}),dM=Symbol(`unset-internal-state`),fM=eM()({tagName:`book-element-example-viewer`,state(){return{isUnset:dM}},render({state:e,inputs:t,updateState:n}){try{if(t.elementExampleNode.entry.errors.length)throw ol(t.elementExampleNode.entry.errors);if(!t.elementExampleNode.entry.render||typeof t.elementExampleNode.entry.render==`string`)throw Error(`Failed to render example '${t.elementExampleNode.entry.title}': render is not a function`);e.isUnset===dM&&n({isUnset:void 0,...t.elementExampleNode.entry.state?.()});let r=t.elementExampleNode.entry.render({state:e,updateState:n,controls:t.currentPageControls});if(r instanceof Promise)throw TypeError(`render output cannot be a promise`);return U`
                ${cE(!!t.elementExampleNode.entry.styles,U`
                        <style>
                            ${t.elementExampleNode.entry.styles}
                        </style>
                    `)}
                ${r}
            `}catch(e){return console.error(`ERROR HERE`,C(e)),console.error(e),U`
                <${JA}>
                    ${t.elementExampleNode.entry.title} failed: ${C(e)}
                </${JA}>
            `}},options:{allowPolymorphicState:!0}}),pM=eM()({tagName:`book-element-example-wrapper`,styles:V`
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

        ${uM} {
            color: ${K.colors[`vira-grey-foreground-placeholder`].foreground.value};
        }

        :host(:hover) ${uM} {
            color: ${Xd[`element-book-accent-icon-color`].value};
        }
    `,render({inputs:e}){return U`
            <div class="individual-example-wrapper">
                <${uM.assign({blockNavigation:e.blockNavigation,elementExampleNode:e.elementExampleNode,router:e.router})}></${uM}>
                <${fM.assign(e)}></${fM}>
            </div>
        `}}),mM={milliseconds:10},hM,gM=new Map,_M=new Map;function vM(){return hM||=new IntersectionObserver(e=>{for(let t of e){let e=t.target,n=gM.get(e);if(n){if(t.isIntersecting){if(!_M.has(e)){let t=globalThis.setTimeout(()=>{_M.delete(e),n(),hM?.unobserve(e),gM.delete(e)},uo(mM,{milliseconds:!0}).milliseconds);_M.set(e,t)}}else{let t=_M.get(e);t&&(clearTimeout(t),_M.delete(e))}}}},{rootMargin:`100px`}),hM}function yM(e){let t=_M.get(e);t&&(clearTimeout(t),_M.delete(e)),gM.delete(e),hM?.unobserve(e)}var bM=eM()({tagName:`book-lazy-entry`,state(){return{hasRendered:!1,placeholderElement:void 0}},styles:V`
        .placeholder {
            /* Minimum height to ensure the placeholder is observable */
            min-height: 50px;
            display: block;
        }
    `,cleanup({state:e}){e.placeholderElement&&yM(e.placeholderElement)},render({inputs:e,state:t,updateState:n}){return t.hasRendered?e.content:U`
            <div
                class="placeholder"
                ${tE(e=>{t.placeholderElement&&yM(t.placeholderElement),n({placeholderElement:e}),gM.set(e,()=>{n({hasRendered:!0})}),vM().observe(e)})}
            >
                &nbsp;
            </div>
        `}});function xM({currentNodes:e,currentControls:t,currentNode:n,originalTree:r}){let i=Su(n,r),a=[];if(i){let n=xM({currentNodes:e,currentControls:t,currentNode:i,originalTree:r});n&&a.push(n)}if(gu(n,c.Page)&&!e.includes(n)){let e=wu(t,n.fullUrlBreadcrumbs);a.push({config:n.entry.controls,current:e,breadcrumbs:Vl(e,()=>n.fullUrlBreadcrumbs)})}return a.reduce((e,t)=>({config:{...e.config,...t.config},current:{...e.current,...t.current},breadcrumbs:{...e.breadcrumbs,...t.breadcrumbs}}),{config:{},current:{},breadcrumbs:{}})}function SM({blockNavigation:e,currentNodes:t,isTopLevel:n,router:r,isSearching:i,controls:a,originalTree:o}){if(!t.length&&i)return[U`
                No results
            `];let s=A.isLengthAtLeast(t,1)?xM({currentNodes:t,currentControls:a,currentNode:t[0],originalTree:o}):void 0;return[s&&Object.values(s.config).length&&A.isLengthAtLeast(t,1)?U`
                  <${iM.assign({config:s.config,currentValues:s.current,fullUrlBreadcrumbs:s.breadcrumbs})}></${iM}>
              `:M,GT(t,e=>e.fullUrlBreadcrumbs.join(`>`),t=>{if(gu(t,c.Page))return U`
                    <${lM.assign({blockNavigation:e,isTopLevel:n,pageNode:t,controls:a,router:r})}
                        class="block-entry"
                    ></${lM}>
                `;if(gu(t,c.ElementExample)){let n=wu(a,t.fullUrlBreadcrumbs.slice(0,-1)),i=U`
                    <${pM.assign({blockNavigation:e,elementExampleNode:t,currentPageControls:n,router:r})}></${pM}>
                `;return U`
                    <${bM.assign({content:i})}
                        class="inline-entry ${Ww({"block-entry":t.entry.isVertical})}"
                    ></${bM}>
                `}if(gu(t,c.Root))return M;{let e=U`
                    <${JA}>
                        Unknown entry type for rendering: '${t.entry.entryType}'
                    </${JA}>
                `;return U`
                    <${bM.assign({content:e})}
                        class="block-entry"
                    ></${bM}>
                `}})]}var CM=eM()({tagName:`book-entry-display`,state(){return{lastElement:void 0}},styles:V`
        :host {
            display: flex;
            flex-direction: column;
            position: relative;
        }

        .all-book-entries-wrapper {
            background-color: ${K.colors[aD].background.value};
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

        ${sM} {
            top: 0;
        }

        .loading {
            flex-grow: 1;
            padding: 64px;
            position: absolute;
            ${eD(K.colors[aD])}
            animation: fade-in linear
                ${Mk[`vira-interaction-animation-duration`].value} forwards;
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
    `,events:{loadingRender:OT()},render({inputs:e,dispatch:t,events:n,state:r,updateState:i}){let a=Au(e.currentRoute.paths),o=SM({blockNavigation:e.blockNavigation,currentNodes:e.currentNodes,isTopLevel:!0,router:e.router,isSearching:!!a,controls:e.controls,originalTree:e.originalTree});return U`
            <${sM.assign({currentSearch:a,currentRoute:e.currentRoute,router:e.router})}></${sM}>

            ${cE(e.showLoading,U`
                    <div
                        ${tE(()=>{t(new n.loadingRender({detail:!0}))})}
                        class="loading"
                    >
                        <${Y.assign({icon:jA})}></${Y}>
                    </div>
                    ${cE(!!r.lastElement,U`
                            ${r.lastElement}
                            <slot></slot>
                        `)}
                `,U`
                    <div
                        ${tE(e=>{i({lastElement:e})})}
                        class="all-book-entries-wrapper"
                    >
                        ${o}
                    </div>
                    <slot></slot>
                `)}
        `}});function wM(e,t,n){let r=TM(e,t);return r.length?r:(n(ju),TM(e,ju.paths))}function TM(e,t){return e.filter(e=>cu({searchFor:t.slice(1),searchIn:e.fullUrlBreadcrumbs}))}var EM=BT()({tagName:`element-book-app`,state(){return{currentRoute:ju,router:void 0,loading:!0,colors:{config:void 0,theme:Uj(void 0)},treeBasedControls:void 0,originalWindowTitle:void 0,isDarkMode:globalThis.matchMedia(`(prefers-color-scheme: dark)`).matches,darkModeCleanup:void 0}},events:{pathUpdate:OT()},slotNames:[`element-book-app-footer`,`element-book-app-nav-header`],styles:V`
        :host {
            display: flex;
            flex-direction: column;
            height: 100%;
            width: 100%;
            font-family: sans-serif;
            ${eD(K.colors[aD])}
        }

        .root {
            flex-grow: 1;
            width: 100%;
            display: flex;
            position: relative;
        }

        ${CM} {
            flex-grow: 1;
            max-height: 100%;
        }

        ${rM} {
            flex-shrink: 0;
            overflow-x: hidden;
            overflow-y: auto;
            max-height: 100%;
            top: 0;
            max-width: min(400px, 40%);
        }
    `,cleanup({state:e,updateState:t}){e.router&&e.router.destroy(),e.darkModeCleanup&&e.darkModeCleanup(),t({router:void 0,darkModeCleanup:void 0})},render({state:e,inputs:t,host:n,updateState:r,dispatch:i,events:a,slotNames:o}){t._debug&&console.info(`rendering element-book app`);function s(t){return{...e.currentRoute,...t}}function c(t){let n=s(t);return!A.jsonEquals(e.currentRoute,n)}function l(n){t.preventWindowTitleChange||(e.originalWindowTitle||r({originalWindowTitle:document.title}),document.title=[e.originalWindowTitle,n].filter(A.isTruthy).join(` - `))}function u(n){if(!c(n))return;let o=s(n);e.router?e.router.setRoute(o):r({currentRoute:{...e.currentRoute,...o}}),t.elementBookRoutePaths&&!A.jsonEquals(t.elementBookRoutePaths,e.currentRoute.paths)&&i(new a.pathUpdate({detail:o.paths}))}try{if(t.elementBookRoutePaths&&!A.jsonEquals(t.elementBookRoutePaths,e.currentRoute.paths)&&u({paths:Bl(t.elementBookRoutePaths)}),t.internalRouterConfig?.useInternalRouter&&!e.router){let e=Zj(t.internalRouterConfig.basePath);r({router:e}),e.listen(!0,e=>{r({currentRoute:e})})}else!t.internalRouterConfig?.useInternalRouter&&e.router&&e.router.destroy();let i={themeColor:t.themeColor};if(!A.jsonEquals(i,e.colors.config)){let e=Uj(i);r({colors:{config:i,theme:e}}),Qd(n,e)}if(!e.darkModeCleanup){let e=globalThis.matchMedia(`(prefers-color-scheme: dark)`);function t(e){r({isDarkMode:e.matches})}e.addEventListener(`change`,t),r({isDarkMode:e.matches,darkModeCleanup(){e.removeEventListener(`change`,t)}})}Wd(t.darkMode??e.isDarkMode?uD.overrides:{},`element-book-dark-mode`);let a=t._debug??!1,s=yu({entries:t.pages,debug:a});e.treeBasedControls&&e.treeBasedControls.pages===t.pages&&e.treeBasedControls.lastGlobalInputs===t.globalValues||(t._debug&&console.info(`regenerating global controls`),r({treeBasedControls:{pages:t.pages,lastGlobalInputs:t.globalValues??{},controls:Du(s.tree,{children:e.treeBasedControls?.controls.children,controls:t.globalValues})}}));let d=Au(e.currentRoute.paths),f=(d?Xj({flattenedNodes:s.flattenedNodes,searchQuery:d}):void 0)??wM(s.flattenedNodes,e.currentRoute.paths,u);l(f[0]?.entry.title);let p=e.treeBasedControls?.controls;return p?(t._debug&&console.info({currentControls:p}),U`
                <div
                    class="root"
                    ${H($j,e=>{let t=e.detail;if(c(t)&&(r({loading:!0}),u(t),!(n.shadowRoot.querySelector(rM.tagName)instanceof rM)))throw TypeError(`Failed to find child '${rM.tagName}'`)})}
                    ${H(iM.events.controlValueChange,t=>{if(!e.treeBasedControls)return;let n=Eu(p,t.detail.fullUrlBreadcrumbs,t.detail.newValues);r({treeBasedControls:{...e.treeBasedControls,controls:n}})})}
                >
                    ${t.blockNavigation?M:U`
                              <${rM.assign({flattenedNodes:s.flattenedNodes,router:e.router,selectedPath:d?void 0:e.currentRoute.paths.slice(1)})}>
                                  <slot name=${o[`element-book-app-nav-header`]}></slot>
                              </${rM}>
                          `}
                    <${CM.assign({blockNavigation:!!t.blockNavigation,controls:p,currentNodes:f,currentRoute:e.currentRoute,debug:a,originalTree:s.tree,router:e.router,showLoading:e.loading})}
                        ${H(CM.events.loadingRender,async e=>{await _D();let t=n.shadowRoot.querySelector(CM.tagName);t?t.scroll({top:0,behavior:`instant`}):console.error(`Failed to find '${CM.tagName}' for scrolling.`),await _D(),r({loading:!e.detail})})}
                    >
                        <slot name=${o[`element-book-app-footer`]}></slot>
                    </${CM}>
                </div>
            `):U`
                    <${JA}>Failed to generate page controls.</${JA}>
                `}catch(e){return console.error(e),U`
                <${JA}>${C(e)}</${JA}>
            `}}}),DM=Ou({title:`Cards`,parent:void 0,descriptionParagraphs:[`Multiple full cards of structured render data.`]});function OM({newStyles:e,oldStyles:t,shadowRoot:n,maintainFirstStylesheet:r}){if(e!==t){let t=new CSSStyleSheet;return t.replaceSync(e),n.adoptedStyleSheets=[r?Lc.isDefined(n.adoptedStyleSheets[0]):void 0,t].filter(A.isTruthy),!0}return!1}var kM=BT()({tagName:`vir-copy`,styles:V`
        :host {
            display: inline-flex;
        }
    `,state(){return{justCopied:!1,pendingResetCount:0}},render({inputs:e,state:t,updateState:n,host:r}){let i=e.label||`Copy`,a=e.copiedLabel||`Copied`;return U`
            <${EA.assign({text:t.justCopied?a:i,icon:lk,buttonEmphasis:Ok.Subtle,color:J.Neutral,buttonSize:Ek.Small})}
                ${H(`click`,async()=>{try{await navigator.clipboard.writeText(e.text)}catch{return}let t=r.instanceState.pendingResetCount+1;n({justCopied:!0,pendingResetCount:t}),await mo({seconds:2}),r.instanceState.pendingResetCount===t&&n({justCopied:!1})})}
            ></${EA}>
        `}});function AM(e,t){this.v=e,this.k=t}function jM(e,t){(t==null||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function MM(e){if(Array.isArray(e))return e}function NM(e,t){var n=e==null?null:typeof Symbol<`u`&&e[Symbol.iterator]||e[`@@iterator`];if(n!=null){var r,i,a,o,s=[],c=!0,l=!1;try{if(a=(n=n.call(e)).next,t===0){if(Object(n)!==n)return;c=!1}else for(;!(c=(r=a.call(n)).done)&&(s.push(r.value),s.length!==t);c=!0);}catch(e){l=!0,i=e}finally{try{if(!c&&n.return!=null&&(o=n.return(),Object(o)!==o))return}finally{if(l)throw i}}return s}}function PM(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function FM(e,t){return MM(e)||NM(e,t)||IM(e,t)||PM()}function IM(e,t){if(e){if(typeof e==`string`)return jM(e,t);var n={}.toString.call(e).slice(8,-1);return n===`Object`&&e.constructor&&(n=e.constructor.name),n===`Map`||n===`Set`?Array.from(e):n===`Arguments`||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?jM(e,t):void 0}}function LM(e){var t,n;function r(t,n){try{var a=e[t](n),o=a.value,s=o instanceof AM;Promise.resolve(s?o.v:o).then(function(n){if(s){var c=t===`return`&&o.k?t:`next`;if(!o.k||n.done)return r(c,n);n=e[c](n).value}i(!!a.done,n)},function(e){r(`throw`,e)})}catch(e){i(2,e)}}function i(e,i){e===2?t.reject(i):t.resolve({value:i,done:e}),(t=t.next)?r(t.key,t.arg):n=null}this._invoke=function(e,i){return new Promise(function(a,o){var s={key:e,arg:i,resolve:a,reject:o,next:null};n?n=n.next=s:(t=n=s,r(e,i))})},typeof e.return!=`function`&&(this.return=void 0)}LM.prototype[typeof Symbol==`function`&&Symbol.asyncIterator||`@@asyncIterator`]=function(){return this},LM.prototype.next=function(e){return this._invoke(`next`,e)},LM.prototype.throw=function(e){return this._invoke(`throw`,e)},LM.prototype.return=function(e){return this._invoke(`return`,e)};var RM=Object.entries,zM=Object.keys,BM=Object.setPrototypeOf,VM=Object.isFrozen,HM=Object.getPrototypeOf,UM=Object.getOwnPropertyDescriptor,WM=Object.freeze,GM=Object.seal,KM=Object.create,qM=typeof Reflect<`u`&&Reflect,JM=qM.apply,YM=qM.construct;WM||=function(e){return e},GM||=function(e){return e},JM||=function(e,t){var n=[...arguments].slice(2);return e.apply(t,n)},YM||=function(e){return new e(...[...arguments].slice(1))};var XM=TN(Array.prototype.forEach),ZM=TN(Array.prototype.lastIndexOf),QM=TN(Array.prototype.pop),$M=TN(Array.prototype.push),eN=TN(Array.prototype.slice),tN=TN(Array.prototype.splice),nN=Array.isArray,rN=EN(Set),iN=TN(Set.prototype.add),aN=TN(Set.prototype.has),oN=TN(Set.prototype.delete),sN=EN(Map),cN=TN(Map.prototype.get),lN=TN(Map.prototype.set),uN=TN(String.prototype.toLowerCase),dN=TN(String.prototype.toString),fN=TN(String.prototype.match),pN=TN(String.prototype.replace),mN=TN(String.prototype.indexOf),hN=TN(String.prototype.trim),gN=TN(Number.prototype.toString),_N=TN(Boolean.prototype.toString),vN=typeof BigInt>`u`?null:TN(BigInt.prototype.toString),yN=typeof Symbol>`u`?null:TN(Symbol.prototype.toString),bN=TN(Object.prototype.hasOwnProperty),xN=TN(Object.prototype.toString),SN=RegExp.prototype.test,CN=function(e,t){return e instanceof RegExp&&(e.lastIndex=0),JM(SN,e,[t])},wN=EN(TypeError);function TN(e){return function(t){var n=[...arguments].slice(1);return JM(e,t,n)}}function EN(e){return function(){return YM(e,[...arguments])}}function DN(e,t){let n=arguments.length>2&&arguments[2]!==void 0?arguments[2]:uN;if(BM&&BM(e,null),!nN(t))return e;let r=t.length;for(;r--;){let i=t[r];if(typeof i==`string`){let e=n(i);e!==i&&(VM(t)||(t[r]=e),i=e)}e[i]=!0}return e}function ON(e){for(let t=0;t<e.length;t++)bN(e,t)||(e[t]=null);return e}function kN(e){let t=KM(null);for(let r of RM(e)){var n=FM(r,2);let i=n[0],a=n[1];bN(e,i)&&(t[i]=nN(a)?ON(a):a&&typeof a==`object`&&a.constructor===Object?kN(a):a)}return t}function AN(e){let t=KM(null),n=zM(e),r=n.length;for(;r--;)t[n[r]]=e[n[r]];return t}function jN(e){switch(typeof e){case`string`:return e;case`number`:return gN(e);case`boolean`:return _N(e);case`bigint`:return vN?vN(e):`0`;case`symbol`:return yN?yN(e):`Symbol()`;case`undefined`:return xN(e);case`function`:case`object`:{if(e===null)return xN(e);let t=e,n=MN(t,`toString`);if(typeof n==`function`){let e=n(t);return typeof e==`string`?e:xN(e)}return xN(e)}default:return xN(e)}}function MN(e,t){for(;e!==null;){let n=UM(e,t);if(n){if(n.get)return TN(n.get);if(typeof n.value==`function`)return TN(n.value)}e=HM(e)}function n(){return null}return n}function NN(e,t){for(;e!==null;){let n=UM(e,t);if(n)return n.get?TN(n.get):null;e=HM(e)}return null}function PN(e){if(!e)return!1;try{return CN(e,``),!0}catch{return!1}}var FN=WM(`a.abbr.acronym.address.area.article.aside.audio.b.bdi.bdo.big.blink.blockquote.body.br.button.canvas.caption.center.cite.code.col.colgroup.content.data.datalist.dd.decorator.del.details.dfn.dialog.dir.div.dl.dt.element.em.fieldset.figcaption.figure.font.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.img.input.ins.kbd.label.legend.li.main.map.mark.marquee.menu.menuitem.meter.nav.nobr.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.shadow.slot.small.source.spacer.span.strike.strong.style.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.track.tt.u.ul.var.video.wbr`.split(`.`)),IN=WM(`svg.a.altglyph.altglyphdef.altglyphitem.animatecolor.animatemotion.animatetransform.circle.clippath.defs.desc.ellipse.filter.font.g.glyph.glyphref.hkern.image.line.lineargradient.marker.mask.metadata.mpath.path.pattern.polygon.polyline.radialgradient.rect.stop.style.switch.symbol.text.textpath.title.tref.tspan.view.vkern`.split(`.`)),LN=WM([`feBlend`,`feColorMatrix`,`feComponentTransfer`,`feComposite`,`feConvolveMatrix`,`feDiffuseLighting`,`feDisplacementMap`,`feDistantLight`,`feDropShadow`,`feFlood`,`feFuncA`,`feFuncB`,`feFuncG`,`feFuncR`,`feGaussianBlur`,`feImage`,`feMerge`,`feMergeNode`,`feMorphology`,`feOffset`,`fePointLight`,`feSpecularLighting`,`feSpotLight`,`feTile`,`feTurbulence`]),RN=WM([`animate`,`color-profile`,`cursor`,`discard`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`foreignobject`,`hatch`,`hatchpath`,`mesh`,`meshgradient`,`meshpatch`,`meshrow`,`missing-glyph`,`script`,`set`,`solidcolor`,`unknown`,`use`]),zN=WM(`math.menclose.merror.mfenced.mfrac.mglyph.mi.mlabeledtr.mmultiscripts.mn.mo.mover.mpadded.mphantom.mroot.mrow.ms.mspace.msqrt.mstyle.msub.msup.msubsup.mtable.mtd.mtext.mtr.munder.munderover.mprescripts`.split(`.`)),BN=WM([`maction`,`maligngroup`,`malignmark`,`mlongdiv`,`mscarries`,`mscarry`,`msgroup`,`mstack`,`msline`,`msrow`,`semantics`,`annotation`,`annotation-xml`,`mprescripts`,`none`]),VN=WM([`#text`]),HN=WM(`accept.action.align.alt.autocapitalize.autocomplete.autopictureinpicture.autoplay.background.bgcolor.border.capture.cellpadding.cellspacing.checked.cite.class.clear.color.cols.colspan.command.commandfor.controls.controlslist.coords.crossorigin.datetime.decoding.default.dir.disabled.disablepictureinpicture.disableremoteplayback.download.draggable.enctype.enterkeyhint.exportparts.face.for.headers.height.hidden.high.href.hreflang.id.inert.inputmode.integrity.ismap.kind.label.lang.list.loading.loop.low.max.maxlength.media.method.min.minlength.multiple.muted.name.nonce.noshade.novalidate.nowrap.open.optimum.part.pattern.placeholder.playsinline.popover.popovertarget.popovertargetaction.poster.preload.pubdate.radiogroup.readonly.rel.required.rev.reversed.role.rows.rowspan.spellcheck.scope.selected.shape.size.sizes.slot.span.srclang.start.src.srcset.step.style.summary.tabindex.title.translate.type.usemap.valign.value.width.wrap.xmlns`.split(`.`)),UN=WM(`accent-height.accumulate.additive.alignment-baseline.amplitude.ascent.attributename.attributetype.azimuth.basefrequency.baseline-shift.begin.bias.by.class.clip.clippathunits.clip-path.clip-rule.color.color-interpolation.color-interpolation-filters.color-profile.color-rendering.cx.cy.d.dx.dy.diffuseconstant.direction.display.divisor.dominant-baseline.dur.edgemode.elevation.end.exponent.fill.fill-opacity.fill-rule.filter.filterunits.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.fx.fy.g1.g2.glyph-name.glyphref.gradientunits.gradienttransform.height.href.id.image-rendering.in.in2.intercept.k.k1.k2.k3.k4.kerning.keypoints.keysplines.keytimes.lang.lengthadjust.letter-spacing.kernelmatrix.kernelunitlength.lighting-color.local.marker-end.marker-mid.marker-start.markerheight.markerunits.markerwidth.maskcontentunits.maskunits.max.mask.mask-type.media.method.mode.min.name.numoctaves.offset.operator.opacity.order.orient.orientation.origin.overflow.paint-order.path.pathlength.patterncontentunits.patterntransform.patternunits.pointer-events.points.preservealpha.preserveaspectratio.primitiveunits.r.rx.ry.radius.refx.refy.repeatcount.repeatdur.restart.result.rotate.scale.seed.shape-rendering.slope.specularconstant.specularexponent.spreadmethod.startoffset.stddeviation.stitchtiles.stop-color.stop-opacity.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke.stroke-width.style.surfacescale.systemlanguage.tabindex.tablevalues.targetx.targety.transform.transform-origin.text-anchor.text-decoration.text-orientation.text-rendering.textlength.type.u1.u2.unicode.values.vector-effect.viewbox.visibility.version.vert-adv-y.vert-origin-x.vert-origin-y.width.word-spacing.wrap.writing-mode.xchannelselector.ychannelselector.x.x1.x2.xmlns.y.y1.y2.z.zoomandpan`.split(`.`)),WN=WM(`accent.accentunder.align.bevelled.close.columnalign.columnlines.columnspacing.columnspan.denomalign.depth.dir.display.displaystyle.encoding.fence.frame.height.href.id.largeop.length.linethickness.lquote.lspace.mathbackground.mathcolor.mathsize.mathvariant.maxsize.minsize.movablelimits.notation.numalign.open.rowalign.rowlines.rowspacing.rowspan.rspace.rquote.scriptlevel.scriptminsize.scriptsizemultiplier.selection.separator.separators.stretchy.subscriptshift.supscriptshift.symmetric.voffset.width.xmlns`.split(`.`)),GN=WM([`xlink:href`,`xml:id`,`xlink:title`,`xml:space`,`xmlns:xlink`]),KN=GM(/{{[\w\W]*|^[\w\W]*}}/g),qN=GM(/<%[\w\W]*|^[\w\W]*%>/g),JN=GM(/\${[\w\W]*/g),YN=GM(/{{|}}|\${|<%|%>/),XN=GM(/[^\t\n\f\r ]/),ZN=GM(/\u0000/g),QN=GM(/^data-[\-\w.\u00B7-\uFFFF]+$/),$N=GM(/^aria-[\-\w]+$/),eP=GM(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i),tP=GM(/^(?:\w+script|data):/i),nP=GM(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g),rP=GM(/^html$/i),iP=GM(/^[a-z][.\w]*(-[.\w]+)+$/i),aP=GM(/<[/\w!]/g),oP=GM(/<[/\w]/g),sP=GM(/<[/\w]|^-?>|--!?>|<!-$/g),cP=GM(/<\/no(script|embed|frames)/i),lP=GM(/\/>/i),uP=GM(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i),dP=GM(/^[\r\n\t ]+/),fP={element:1,text:3,processingInstruction:7,comment:8,document:9,documentFragment:11},pP=WM(DN({},[`style`,`script`,`xmp`,`iframe`,`noembed`,`noframes`,`plaintext`,`noscript`])),mP=WM(DN({},[`textarea`,`title`])),hP=WM(DN({},[`area`,`base`,`basefont`,`bgsound`,`br`,`col`,`embed`,`frame`,`hr`,`img`,`input`,`keygen`,`link`,`meta`,`param`,`source`,`track`,`wbr`])),gP=function(){return typeof window>`u`?null:window},_P=function(e,t){if(typeof e!=`object`||typeof e.createPolicy!=`function`)return null;let n=null,r=`data-tt-policy-suffix`;t&&t.hasAttribute(r)&&(n=t.getAttribute(r));let i=`dompurify`+(n?`#`+n:``);try{return e.createPolicy(i,{createHTML(e){return e},createScriptURL(e){return e}})}catch{return console.warn(`TrustedTypes policy `+i+` could not be created.`),null}},vP=function(){return{afterSanitizeAttributes:[],afterSanitizeElements:[],afterSanitizeShadowDOM:[],beforeSanitizeAttributes:[],beforeSanitizeElements:[],beforeSanitizeShadowDOM:[],uponSanitizeAttribute:[],uponSanitizeElement:[],uponSanitizeShadowNode:[]}},yP=function(e,t,n,r){return bN(e,t)&&nN(e[t])?DN(r.base?AN(r.base):{},e[t],r.transform):n},bP=function(e,t,n){let r=bN(e,t)?e[t]:void 0;return r&&typeof r==`object`?kN(r):n};function xP(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:gP(),t=e=>xP(e);if(t.version=`3.5.0`,t.removed=[],!e||!e.document||e.document.nodeType!==fP.document||!e.Element)return t.isSupported=!1,t;let n=e.document,r=n,i=r.currentScript,a=e.HTMLTemplateElement,o=e.Node,s=e.Element,c=e.NodeFilter,l=e.DOMParser,u=e.trustedTypes,d=s.prototype,f=MN(d,`cloneNode`),p=MN(d,`remove`),m=MN(d,`removeChild`),h=MN(d,`removeAttributeNode`),g=MN(d,`nextSibling`),_=MN(d,`childNodes`),ee=MN(d,`parentNode`),te=MN(d,`shadowRoot`),ne=MN(d,`attributes`),re=o&&o.prototype?MN(o.prototype,`nodeType`):null,ie=o&&o.prototype?MN(o.prototype,`nodeName`):null,ae=o&&o.prototype?MN(o.prototype,`ownerDocument`):null,oe=function(e){return re?re(e):e.nodeType},se=function(e){return ie?ie(e):e.nodeName},ce=NN(d,`namespaceURI`),le=function(e){return ce?ce(e):e.namespaceURI},ue=function(e){return oe(e)===fP.element?ne(e):null};if(typeof a==`function`){let e=n.createElement(`template`);e.content&&e.content.ownerDocument&&(n=e.content.ownerDocument)}let de,fe=``,pe,me=!1,he=0,ge=function(){if(he>0)throw wN(`A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.`)},_e=function(e){ge(),he++;try{return de.createHTML(e)}finally{he--}},v=function(e){return de&&D?_e(e):e},ve=function(e){ge(),he++;try{return de.createScriptURL(e)}finally{he--}},ye=function(){return me||=(pe=_P(u,i),!0),pe},be=n,y=be.implementation,xe=be.createNodeIterator,b=be.createDocumentFragment,Se=be.getElementsByTagName,Ce=r.importNode,we=vP();t.isSupported=typeof RM==`function`&&typeof ee==`function`&&y&&y.createHTMLDocument!==void 0;let Te=KN,Ee=qN,De=JN,Oe=QN,ke=$N,Ae=tP,x=nP,je=iP,Me=eP,S=null,Ne=DN({},[...FN,...IN,...LN,...zN,...VN]),Pe=null,C=DN({},[...HN,...UN,...WN,...GN]),Fe=null,w=null,Ie=null,T=Object.seal(KM(null,{tagCheck:{writable:!0,configurable:!1,enumerable:!0,value:null},attributeCheck:{writable:!0,configurable:!1,enumerable:!0,value:null}})),E=!0,Le=!0,Re=!1,ze=!0,Be=!1,Ve=!0,He=!1,Ue=!1,We=null,Ge=null,Ke=!1,qe=!1,Je=!1,D=!1,Ye=!0,Xe=!1,Ze=`user-content-`,Qe=!0,$e=!1,et=null,tt=null,nt=!1,rt=null,it=DN({},`annotation-xml.audio.colgroup.desc.foreignobject.head.iframe.math.mi.mn.mo.ms.mtext.noembed.noframes.noscript.plaintext.script.selectedcontent.style.svg.template.thead.title.video.xmp`.split(`.`)),at=null,ot=DN({},[`audio`,`video`,`img`,`source`,`image`,`track`]),st=null,ct=DN({},[`alt`,`class`,`for`,`id`,`label`,`name`,`pattern`,`placeholder`,`role`,`summary`,`title`,`value`,`style`,`xmlns`]),lt=`http://www.w3.org/1998/Math/MathML`,ut=`http://www.w3.org/2000/svg`,dt=`http://www.w3.org/1999/xhtml`,ft=dt,pt=!1,mt=null,ht=DN({},[lt,ut,dt],dN),gt=WM(DN({},[`mi`,`mo`,`mn`,`ms`,`mtext`])),_t=null,vt=WM(DN({},[`annotation-xml`])),yt=null,bt=WM(KM(null)),xt=DN({},[`title`,`style`,`font`,`a`,`script`]),St=null,Ct=[`application/xhtml+xml`,`text/html`],wt=null,Tt=null,Et=null,Dt=n.createElement(`form`),Ot=function(e){return e instanceof RegExp||e instanceof Function},kt=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};e&&typeof e==`object`||(e={}),e=kN(e),St=Ct.indexOf(e.PARSER_MEDIA_TYPE)===-1?`text/html`:e.PARSER_MEDIA_TYPE,wt=St===`application/xhtml+xml`?dN:uN,S=yP(e,`ALLOWED_TAGS`,Ne,{transform:wt}),Pe=yP(e,`ALLOWED_ATTR`,C,{transform:wt}),mt=yP(e,`ALLOWED_NAMESPACES`,ht,{transform:dN}),st=yP(e,`ADD_URI_SAFE_ATTR`,ct,{transform:wt,base:ct}),at=yP(e,`ADD_DATA_URI_TAGS`,ot,{transform:wt,base:ot}),rt=yP(e,`FORBID_CONTENTS`,it,{transform:wt}),w=yP(e,`FORBID_TAGS`,KM(null),{transform:wt}),Ie=yP(e,`FORBID_ATTR`,KM(null),{transform:wt}),nt=bN(e,`USE_PROFILES`)?e.USE_PROFILES&&typeof e.USE_PROFILES==`object`?kN(e.USE_PROFILES):e.USE_PROFILES:!1,E=e.ALLOW_ARIA_ATTR!==!1,Le=e.ALLOW_DATA_ATTR!==!1,Re=e.ALLOW_UNKNOWN_PROTOCOLS||!1,ze=e.ALLOW_SELF_CLOSE_IN_ATTR!==!1,Be=e.SAFE_FOR_TEMPLATES||!1,Ve=e.SAFE_FOR_XML!==!1,He=e.WHOLE_DOCUMENT||!1,qe=e.RETURN_DOM||!1,Je=e.RETURN_DOM_FRAGMENT||!1,D=e.RETURN_TRUSTED_TYPE||!1,Ke=e.FORCE_BODY||!1,Ye=e.SANITIZE_DOM!==!1,Xe=e.SANITIZE_NAMED_PROPS||!1,Qe=e.KEEP_CONTENT!==!1,$e=e.IN_PLACE||!1,Me=PN(e.ALLOWED_URI_REGEXP)?e.ALLOWED_URI_REGEXP:eP,ft=typeof e.NAMESPACE==`string`?e.NAMESPACE:dt,_t=bP(e,`MATHML_TEXT_INTEGRATION_POINTS`,gt),yt=bP(e,`HTML_INTEGRATION_POINTS`,vt);let t=bP(e,`CUSTOM_ELEMENT_HANDLING`,bt);if(Fe=KM(null),bN(t,`tagNameCheck`)&&Ot(t.tagNameCheck)&&(Fe.tagNameCheck=t.tagNameCheck),bN(t,`attributeNameCheck`)&&Ot(t.attributeNameCheck)&&(Fe.attributeNameCheck=t.attributeNameCheck),bN(t,`allowCustomizedBuiltInElements`)&&typeof t.allowCustomizedBuiltInElements==`boolean`&&(Fe.allowCustomizedBuiltInElements=t.allowCustomizedBuiltInElements),GM(Fe),Be&&(Le=!1),Je&&(qe=!0),nt&&((bN(e,`ALLOWED_TAGS`)||bN(e,`ALLOWED_ATTR`))&&typeof console<`u`&&typeof console.warn==`function`&&console.warn(`DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together.`),S=DN({},VN),Pe=KM(null),nt.html===!0&&(DN(S,FN),DN(Pe,HN)),nt.svg===!0&&(DN(S,IN),DN(Pe,UN),DN(Pe,GN)),nt.svgFilters===!0&&(DN(S,LN),DN(Pe,UN),DN(Pe,GN)),nt.mathMl===!0&&(DN(S,zN),DN(Pe,WN),DN(Pe,GN))),T.tagCheck=null,T.attributeCheck=null,bN(e,`ADD_TAGS`)&&(typeof e.ADD_TAGS==`function`?T.tagCheck=e.ADD_TAGS:nN(e.ADD_TAGS)&&(S===Ne&&(S=AN(S)),DN(S,e.ADD_TAGS,wt))),bN(e,`ADD_ATTR`)&&(typeof e.ADD_ATTR==`function`?T.attributeCheck=e.ADD_ATTR:nN(e.ADD_ATTR)&&(Pe===C&&(Pe=AN(Pe)),DN(Pe,e.ADD_ATTR,wt))),bN(e,`ADD_FORBID_CONTENTS`)&&nN(e.ADD_FORBID_CONTENTS)&&(rt===it&&(rt=AN(rt)),DN(rt,e.ADD_FORBID_CONTENTS,wt)),Qe&&(S[`#text`]=!0),He&&DN(S,[`html`,`head`,`body`]),S.table&&(S.tbody=!0,delete w.tbody),e.TRUSTED_TYPES_POLICY){if(typeof e.TRUSTED_TYPES_POLICY.createHTML!=`function`)throw wN(`TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.`);if(typeof e.TRUSTED_TYPES_POLICY.createScriptURL!=`function`)throw wN(`TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.`);let t=de;de=e.TRUSTED_TYPES_POLICY;try{fe=_e(``)}catch(e){throw de=t,e}}else e.TRUSTED_TYPES_POLICY===null?(de=void 0,fe=``):(de===void 0&&(de=ye()),de&&typeof fe==`string`&&(fe=_e(``)));Tt=WM(e)},At=DN({},[...IN,...LN,...RN]),jt=DN({},[...zN,...BN]),Mt=function(e,t,n){return t===dt?e===`svg`:t===lt?e===`svg`&&(n===`annotation-xml`||_t[n]):!!At[e]},Nt=function(e,t,n){return t===dt?e===`math`:t===ut?e===`math`&&yt[n]:!!jt[e]},Pt=function(e,t,n){return t===ut&&!yt[n]||t===lt&&!_t[n]?!1:!jt[e]&&(xt[e]||!At[e])},Ft=function(e){let t=le(e),n=uN(se(e)),r=ee(e),i=ft,a=`template`;return r&&oe(r)===fP.element&&(i=le(r),a=uN(se(r))),mt[t]?t===ut?Mt(n,i,a):t===lt?Nt(n,i,a):t===dt?Pt(n,i,a):St===`application/xhtml+xml`:!1},It=function(e){$M(t.removed,{element:e}),Xt(e);try{ee(e).removeChild(e)}catch{if(p(e),!ee(e))throw wN(`a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place`)}},Lt=function(e,t,n){try{h(e,t)}catch{try{e.removeAttribute(n)}catch{}}},Rt=function(e){Ht(e);let t=_(e);t&&XM(eN(t),t=>{try{m(e,t)}catch{}}),oe(e)===fP.element&&Bt(e,!1)},zt=function(e,n,r){if(!r)try{r=n.getAttributeNode(e)}catch{r=null}if($M(t.removed,{attribute:r||null,from:n}),r)Lt(n,r,e);else try{n.removeAttribute(e)}catch{}if(e===`is`){if(qe||Je)try{It(n)}catch{}else try{n.setAttribute(e,``)}catch{}}},Bt=function(e,t){let n=ne(e);if(n)for(let r=n.length-1;r>=0;--r){let i=n[r],a=i&&i.name;typeof a==`string`&&!(t&&Pe[wt(a)])&&Lt(e,i,a)}},Vt=function(e,t){let n=arguments.length>2&&arguments[2]!==void 0&&arguments[2],r=[e];for(;r.length>0;){let e=r.pop();if(t(e)===!1)continue;if(n&&oe(e)===fP.element){let t=te(e);ln(t)&&r.push(t)}let i=_(e);if(i)for(let e=i.length-1;e>=0;--e)r.push(i[e])}},Ht=function(e){Vt(e,e=>{oe(e)===fP.element&&Bt(e,!0)})},Ut=function(e){let t=[];return Vt(e,e=>{t.push(e)},!0),t},Wt=function(e,t){let n=rN();XM(Ut(e),e=>{oe(e)===fP.element&&iN(n,e)}),XM(t,e=>{oe(e)===fP.element&&!aN(n,e)&&Bt(e,!0)})},Gt=function(e,n){let r=!1;return XM(t.removed,t=>{t.element&&(r||=t.element===e,Ht(t.element))}),Wt(e,n),r},Kt=function(e,t){Rt(e),Gt(e,t)},qt=function(e,t){let n=et,r=null,i=()=>(r||(r=rN(),XM(t,e=>{iN(r,e)})),r);for(let t=0;;t++){let r=Ut(e),a=[e],o=!1;if(XM(r,e=>{oe(e)===fP.documentFragment?$M(a,e):!o&&!aN(n,e)&&(o=aN(i(),e))}),!o)return;if(t>=8)throw wN(`the tree kept changing during in-place sanitization; refusing to return it`);XM(a,(t,n)=>{Jt(t,n>0,e,i())})}},Jt=function(e,t,n,r){let i=en(e),a;for(;a=i.nextNode();)aN(r,a)&&!aN(et,a)&&(t&&dn(we.uponSanitizeShadowNode,a,null),En(a,n))},Yt=function(e){if(!et)return;iN(et,e);let t=cN(tt,e);if(t!==void 0){if(t>=8)throw wN(`the tree kept changing during in-place sanitization; refusing to return it`);lN(tt,e,t+1)}},Xt=function(e){et&&(oN(et,e),cN(tt,e)===void 0&&lN(tt,e,0))},Zt=function(e,t){return Ve?e===`patchsrc`||e===`for`&&t!==`label`&&t!==`output`:!1},Qt=function(e){Ve&&Vt(e,e=>{let t=oe(e);if(t===fP.processingInstruction||t===fP.comment&&CN(oP,e.data)){try{p(e)}catch{}return!1}if(t===fP.element){let t=e,n=wt(se(e));try{t.hasAttribute&&t.hasAttribute(`patchsrc`)&&t.removeAttribute(`patchsrc`),t.hasAttribute&&t.hasAttribute(`for`)&&Zt(`for`,n)&&t.removeAttribute(`for`)}catch{}}return!0})},$t=function(e){let t=null,r=null;if(Ke)e=`<remove></remove>`+e;else{let t=fN(e,dP);r=t&&t[0]}St===`application/xhtml+xml`&&ft===dt&&(e=`<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>`+e+`</body></html>`);let i=de?_e(e):e;if(ft===dt)try{t=new l().parseFromString(i,St)}catch{}if(!t||!t.documentElement){t=y.createDocument(ft,`template`,null);try{t.documentElement.innerHTML=pt?fe:i}catch{}}let a=t.body||t.documentElement;return e&&r&&a.insertBefore(n.createTextNode(r),a.childNodes[0]||null),ft===dt?Se.call(t,He?`html`:`body`)[0]:He?t.documentElement:a},en=function(e){let t=arguments.length>1&&arguments[1]!==void 0&&arguments[1],n=ae?ae(e):e.ownerDocument;return xe.call(n||e,e,(t?0:c.SHOW_ELEMENT)|c.SHOW_COMMENT|c.SHOW_TEXT|c.SHOW_PROCESSING_INSTRUCTION|c.SHOW_CDATA_SECTION,null)},tn=function(e){return e=pN(e,Te,` `),e=pN(e,Ee,` `),e=pN(e,De,` `),e},nn=function(e){on(e);let t=e.querySelectorAll?.call(e,`template`);t&&XM(t,e=>{ln(e.content)&&nn(e.content)})},rn=DN({},[`caption`,`colgroup`,`col`,`thead`,`tbody`,`tfoot`,`tr`,`td`,`th`,`style`,`script`,`template`]),an=function(e){if(St===`application/xhtml+xml`)return;let t=e.querySelectorAll?.call(e,`table,tbody,thead,tfoot,tr,colgroup`);t&&t.length!==0&&XM(t,t=>{XM(eN(_(t)),n=>{let r=oe(n);if(!(r===fP.text?CN(XN,n.data):r===fP.element&&!rn[uN(se(n))]))return;let i=t;for(;i&&uN(se(i))!==`table`;)i=i===e?null:ee(i);let a=i&&i!==e?ee(i):null;if(a)try{a.insertBefore(n,i)}catch{}})})},on=function(e){an(e),e.normalize();let t=en(e,!0),n=null,r=t.nextNode();for(;r;){let e=r.data;if(CN(ZN,e)&&(e=pN(e,ZN,``),r.data=e),CN(YN,e)&&(e=tn(e),r.data=e),e&&oe(r)===fP.text){if(n){let t=n.data;CN(YN,t[t.length-1]+e[0])&&(n.data=tn(t+e[0]))}n=r}r=t.nextNode()}},sn=function(e){let t=ie?ie(e):null;return typeof t!=`string`||wt(t)!==`form`?!1:typeof e.nodeName!=`string`||typeof e.textContent!=`string`||typeof e.removeChild!=`function`||e.attributes!==ne(e)||typeof e.removeAttribute!=`function`||typeof e.removeAttributeNode!=`function`||typeof e.getAttributeNode!=`function`||typeof e.setAttribute!=`function`||typeof e.namespaceURI!=`string`||typeof e.insertBefore!=`function`||typeof e.hasChildNodes!=`function`||e.nodeType!==re(e)||e.childNodes!==_(e)},cn=function(e){if(!re||typeof e!=`object`||!e)return null;try{let t=re(e);return typeof t==`number`?t:null}catch{return null}},ln=function(e){return cn(e)===fP.documentFragment},un=function(e){return cn(e)!==null};function dn(e,n,r){e.length!==0&&XM(e,e=>{e.call(t,n,r,Tt)})}let fn=function(e,t){let n=!!hP[t],r=!!pP[t];return!n&&!r&&!mP[t]||le(e)!==dt?!1:n?e.hasChildNodes():un(e.firstElementChild)?!0:r&&typeof e.textContent==`string`&&CN(aP,e.textContent)},pn=function(e,t,n){return!!(Ve&&n===fP.element&&e.hasChildNodes()&&!un(e.firstElementChild)&&CN(aP,e.textContent)&&CN(aP,e.innerHTML)||Ve&&n===fP.element&&fn(e,t)||n===fP.processingInstruction||Ve&&n===fP.comment&&CN(sP,e.data))},mn=function(e,t){return e instanceof RegExp?CN(e,t):e instanceof Function&&!!e(t,...[...arguments].slice(2))},hn=function(e,t,n){if(!w[t]&&xn(t)&&mn(Fe.tagNameCheck,t))return!1;if(Qe&&!rt[t]&&!rt[uN(t)]){let t=ee(e),r=_(e);if(r&&t){let i=r.length;for(let a=i-1;a>=0;--a){let i=e===n?f(r[a],!0):r[a];t.insertBefore(i,g(e))}}}return It(e),!0},gn=function(e,t,n,r){return e.length===0?t:t===n||t===r?AN(t):t},_n=function(e,t){return e===t||ee(e)!==null?!1:($e&&Ht(e),Xt(e),!0)},vn=function(e,n){if(Yt(e),dn(we.beforeSanitizeElements,e,null),_n(e,n))return!0;if(sn(e))return It(e),!0;let r=wt(se(e)),i=oe(e);if(S=gn(we.uponSanitizeElement,S,Ne,We),dn(we.uponSanitizeElement,e,{tagName:r,allowedTags:S}),_n(e,n))return!0;if(pn(e,r,i))return It(e),!0;if((w[r]||!(T.tagCheck instanceof Function&&T.tagCheck(r))&&!S[r])&&hn(e,r,n))return!0;if(i===fP.element&&!Ft(e)||(r===`noscript`||r===`noembed`||r===`noframes`)&&CN(cP,e.innerHTML))return It(e),!0;if(Be&&i===fP.text){let n=e.textContent,r=tn(n);n!==r&&($M(t.removed,{element:e.cloneNode()}),e.textContent=r)}return dn(we.afterSanitizeElements,e,null),_n(e,n)},yn=function(e,t,r){if(Ie[t]||Zt(t,e)||Ye&&(t===`id`||t===`name`)&&(r in n||r in Dt))return!1;let i=Pe[t]||T.attributeCheck instanceof Function&&T.attributeCheck(t,e);if(Le&&CN(Oe,t)||E&&CN(ke,t))return!0;if(!i)return xn(e)&&mn(Fe.tagNameCheck,e)&&mn(Fe.attributeNameCheck,t,e)||t===`is`&&Fe.allowCustomizedBuiltInElements&&mn(Fe.tagNameCheck,r);if(st[t])return!0;let a=pN(r,x,``);return CN(Me,a)||(t===`src`||t===`xlink:href`||t===`href`)&&e!==`script`&&mN(r,`data:`)===0&&at[e]||Re&&!CN(Ae,a)?!0:!r},bn=DN({},[`annotation-xml`,`color-profile`,`font-face`,`font-face-format`,`font-face-name`,`font-face-src`,`font-face-uri`,`missing-glyph`]),xn=function(e){return!bn[uN(e)]&&CN(je,e)},Sn=function(e,t,n,r){if(de&&typeof u==`object`&&typeof u.getAttributeType==`function`&&!n)switch(u.getAttributeType(e,t)){case`TrustedHTML`:return _e(r);case`TrustedScriptURL`:return ve(r)}return r},Cn=function(e,t,n,r){try{return n?e.setAttributeNS(n,t,r):e.setAttribute(t,r),!sn(e)||(It(e),!1)}catch{return zt(t,e),!1}},wn=function(e,t){return Ve&&CN(uP,t)?!0:uN(e)===`attributename`&&mN(t,`href`)!==-1},Tn=function(e,n){if(dn(we.beforeSanitizeAttributes,e,null),_n(e,n))return;let r=ue(e);if(!r||sn(e))return;Pe=gn(we.uponSanitizeAttribute,Pe,C,Ge);let i={attrName:``,attrValue:``,keepAttr:!0,allowedAttributes:Pe,forceKeepAttr:void 0},a=r.length,o=wt(se(e));for(;a--;){let n=r[a];if(!n)continue;let s=n.name,c=n.namespaceURI,l=n.value,u=wt(s),d=l,f=s===`value`?d:hN(d),p=!1;i.attrName=u,i.attrValue=f,i.keepAttr=!0,i.forceKeepAttr=void 0,dn(we.uponSanitizeAttribute,e,i),f=i.attrValue,Xe&&(u===`id`||u===`name`)&&mN(f,Ze)!==0&&(zt(s,e,n),f=Ze+f,p=!0),wn(s,f)?zt(s,e,n):i.forceKeepAttr||(i.keepAttr?!ze&&CN(lP,f)?zt(s,e,n):(Be&&(f=tn(f)),yn(o,u,f)?(f=Sn(o,u,c,f),f!==d&&Cn(e,s,c,f)&&p&&QM(t.removed)):zt(s,e,n)):zt(s,e,n))}dn(we.afterSanitizeAttributes,e,null),_n(e,n)},En=function(e,t){vn(e,t),Tn(e,t),ln(e.content)&&Dn(e.content)},Dn=function(e){let t=null,n=en(e);for(dn(we.beforeSanitizeShadowDOM,e,null);t=n.nextNode();)if(dn(we.uponSanitizeShadowNode,t,null),En(t,e),oe(t)===fP.element){let e=te(t);ln(e)&&(On(e),Dn(e))}Be&&on(e),dn(we.afterSanitizeShadowDOM,e,null)},On=function(e){let t=[{node:e,shadow:null}];for(;t.length>0;){let e=t.pop();if(e.shadow){Dn(e.shadow);continue}let n=e.node,r=oe(n)===fP.element,i=_(n);if(i)for(let e=i.length-1;e>=0;--e)t.push({node:i[e],shadow:null});if(r){let e=ie?ie(n):null;if(typeof e==`string`&&wt(e)===`template`){let e=n.content;ln(e)&&t.push({node:e,shadow:null})}}if(r){let e=te(n);ln(e)&&t.push({node:null,shadow:e},{node:e,shadow:null})}}},kn=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=null,a=null,o=null,s=null;if(pt=!e,pt&&(e=`<!-->`),typeof e!=`string`&&!un(e)&&(e=jN(e),typeof e!=`string`))throw wN(`dirty is not a string, aborting`);if(!t.isSupported)return e;Ue?(S=We,Pe=Ge):kt(n),Et=Tt,t.removed=[];let c=$e&&typeof e!=`string`&&un(e),l=[],u=et,d=tt;if(c){Qt(e),l=Ut(e);let t=se(e);if(typeof t==`string`){let n=wt(t);if(!S[n]||w[n])throw Kt(e,l),wN(`root node is forbidden and cannot be sanitized in-place`)}if(sn(e))throw Kt(e,l),wN(`root node is clobbered and cannot be sanitized in-place`);et=rN(),tt=sN()}else if(un(e))i=$t(`<!---->`),a=i.ownerDocument.importNode(e,!0),a.nodeType===fP.element&&a.nodeName===`BODY`||a.nodeName===`HTML`?i=a:i.appendChild(a),On(i);else{if(!qe&&!Be&&!He&&e.indexOf(`<`)===-1)return v(e);if(i=$t(e),!i)return qe?null:D?fe:``}i&&Ke&&It(i.firstChild);let f=c?e:i;try{c&&On(e);let t=en(f);for(;o=t.nextNode();)En(o,f);c&&qt(e,l)}catch(t){throw c&&Kt(e,l),t}finally{et=u,tt=d}if(c){if(Gt(e,l))throw wN(`a node selected for removal could not be safely returned; refusing to sanitize in place`);return Be&&nn(e),e}if(qe){if(Be&&nn(i),Je)for(s=b.call(i.ownerDocument);i.firstChild;)s.appendChild(i.firstChild);else s=i;return(Pe.shadowroot||Pe.shadowrootmode)&&(s=Ce.call(r,s,!0)),s}Be&&on(i);let p=He?i.outerHTML:i.innerHTML;return He&&S[`!doctype`]&&i.ownerDocument&&i.ownerDocument.doctype&&i.ownerDocument.doctype.name&&CN(rP,i.ownerDocument.doctype.name)&&(p=`<!DOCTYPE `+i.ownerDocument.doctype.name+`>
`+p),v(p)};return t.sanitize=function(e){let n=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=Et,i=S,a=Pe,o=t.removed;Et=null;try{return kn(e,n)}finally{Et=r,r&&(Ue||kt(r),S=i,Pe=a,t.removed=o)}},t.setConfig=function(){let e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};kt(e),Ue=!0,We=S,Ge=Pe},t.clearConfig=function(){Tt=null,Ue=!1,We=null,Ge=null,de=pe,fe=``},t.isValidAttribute=function(e,t,n){Tt||kt({});let r=wt(e),i=wt(t);return typeof n==`string`&&(wn(t,n)||!ze&&CN(lP,n))?!1:yn(r,i,n)},t.addHook=function(e,t){typeof t==`function`&&bN(we,e)&&$M(we[e],t)},t.removeHook=function(e,t){if(bN(we,e)){if(t!==void 0){let n=ZM(we[e],t);return n===-1?void 0:tN(we[e],n,1)[0]}return QM(we[e])}},t.removeHooks=function(e){bN(we,e)&&(we[e]=[])},t.removeAllHooks=function(){we=vP()},t}var SP=xP();function CP(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var wP=CP();function TP(e){wP=e}var EP={exec:()=>null};function DP(e){let t=[];return n=>{let r=Math.max(0,Math.min(3,n-1)),i=t[r];return i||(i=e(r),t[r]=i),i}}function X(e,t=``){let n=typeof e==`string`?e:e.source,r={replace:(e,t)=>{let i=typeof t==`string`?t:t.source;return i=i.replace(AP.caret,`$1`),n=n.replace(e,i),r},getRegex:()=>new RegExp(n,t)};return r}var OP=((e=``)=>{try{return!!RegExp(`(?<=1)(?<!1)`+e)}catch{return!1}})(),kP=`^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)`,AP={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,listInterruptsParagraph:/^ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,textIndentedContinuation:/^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,blockquoteMarkerWhitespace:/^( {0,3}>)(\t[ \t]*)/gm,blockquoteFenceOpen:/^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/,blockquoteFenceClose:/^ {0,3}(`{3,}|~{3,})[ \t]*$/,blockquoteListItemStart:/^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/,nestedBlockMarker:/^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\][ \t]+\S/,listReplaceTask:/^\[[ xX]\][ \t]+/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableHeader:RegExp(kP+`(?:\\n|$)`),tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,numericCharacterReferenceOrAmpersand:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:e=>RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:DP(e=>RegExp(`^ {0,${e}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:DP(e=>RegExp(`^ {0,${e}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:DP(e=>RegExp(`^ {0,${e}}(?:\`\`\`|~~~)`)),headingBeginRegex:DP(e=>RegExp(`^ {0,${e}}#{1,6}(?:\\s|$)`)),pedanticHeadingBeginRegex:DP(e=>RegExp(`^ {0,${e}}#`)),htmlBeginRegex:DP(e=>RegExp(`^ {0,${e}}(?:</?(?:${LP})(?:[ \\t]+|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,`i`)),blockquoteBeginRegex:DP(e=>RegExp(`^ {0,${e}}>`)),nestedContainerMarkers:/^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/},jP=/^(?:[ \t]*(?:\n|$))+/,MP=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,NP=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/,PP=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,FP=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,IP=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,LP=`address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul`,RP=X(` {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`).replace(`tag`,LP).getRegex(),zP=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/,BP=X(zP).replace(/bull/g,IP).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/\|table/g,``).replace(/html/g,RP).getRegex(),VP=X(zP).replace(/bull/g,IP).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).replace(/html/g,RP).getRegex(),HP=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,UP=/^[^\n]+/,WP=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/,GP=X(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace(`label`,WP).replace(`title`,/(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\\n]|\n(?!\n))*'|\((?:\\[\s\S]|[^()\\])*\))/).getRegex(),KP=X(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,IP).getRegex(),qP=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,JP=X(`^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))`,`i`).replace(`comment`,qP).replace(`tag`,LP).replace(`attribute`,/[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex(),YP=e=>X(HP).replace(`hr`,PP).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`|lheading`,``).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,e).replace(`html`,RP).getRegex(),XP=YP(/ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/),ZP=YP(/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/),QP=/ {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/,$P={blockquote:X(/^(first)(?:next)*/).replace(`first`,X(QP).replace(`blank`,/[ \t]*(?:\n|$)| {4}/).getRegex()).replace(`next`,X(QP).replace(`blank`,/[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g,ZP).getRegex(),code:MP,def:GP,fences:NP,heading:FP,hr:PP,html:JP,lheading:BP,list:KP,newline:jP,paragraph:XP,table:EP,text:UP},eF=X(kP+`(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)`).replace(`hr`,PP).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`blockquote`,` {0,3}>`).replace(`code`,`(?: {4}| {0,3}	)[^\\n]`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,` {0,3}(?:[*+-]|1[.)])[ \\t]`).replace(`html`,RP).getRegex(),tF={...$P,lheading:VP,table:eF,paragraph:X(HP).replace(`hr`,PP).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`|lheading`,``).replace(`table`,AP.tableHeader).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,` {0,3}(?:[*+-]|1[.)])[ \\t]+[^ \\t\\n]`).replace(`html`,RP).getRegex()},nF={...$P,html:X(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace(`comment`,qP).replace(/tag/g,`(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b`).getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:EP,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:X(HP).replace(`hr`,PP).replace(`heading`,` *#{1,6} *[^
]`).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`|fences`,``).replace(`|list`,``).replace(`|html`,``).replace(`|tag`,``).replace(`lheading`,BP).getRegex()},rF=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,iF=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,aF=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,oF=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,sF=/[\p{P}\p{S}]/u,cF=/[\s\p{P}\p{S}]/u,lF=/[^\s\p{P}\p{S}]/u,uF=X(/^((?![*_])punctSpace)/,`u`).replace(/punctSpace/g,cF).getRegex(),dF=/[\p{Pi}\p{Ps}"']/u,fF=/(?!~)[\p{P}\p{S}]/u,pF=/(?!~)[\s\p{P}\p{S}]/u,mF=/(?:[^\s\p{P}\p{S}]|~)/u,hF=X(/link|precode-code|html/,`g`).replace(`link`,/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace(`precode-`,OP?"(?<!`)()":"(^^|[^`])").replace(`code`,/(?<b>`+)[^`]+\k<b>(?!`)/).replace(`html`,/<(?! )[^<>]*?>/).getRegex(),gF=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,_F=X(gF,`u`).replace(/punct/g,sF).getRegex(),vF=X(gF,`u`).replace(/punct/g,fF).getRegex(),yF=X(/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,`u`).replace(/openQuote/g,dF).replace(/punct/g,sF).getRegex(),bF=`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)`,xF=X(bF,`gu`).replace(/notPunctSpace/g,lF).replace(/punctSpace/g,cF).replace(/punct/g,sF).getRegex(),SF=X(bF,`gu`).replace(/notPunctSpace/g,mF).replace(/punctSpace/g,pF).replace(/punct/g,fF).getRegex(),CF=X(`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,lF).replace(/punctSpace/g,cF).replace(/punct/g,sF).getRegex(),wF=X(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)`,`gu`).replace(/notPunctSpace/g,lF).replace(/punctSpace/g,cF).replace(/punct/g,sF).getRegex(),TF=X(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,lF).replace(/punctSpace/g,cF).replace(/punct/g,sF).getRegex(),EF=X(/^~~?(?:((?!~)punct)|[^\s~])/,`u`).replace(/punct/g,sF).getRegex(),DF=X(`^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,lF).replace(/punctSpace/g,cF).replace(/punct/g,sF).getRegex(),OF=X(/\\(punct)/,`gu`).replace(/punct/g,sF).getRegex(),kF=X(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/,`gu`).replace(/punct/g,sF).getRegex(),AF=X(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace(`scheme`,/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace(`email`,/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),jF=X(qP).replace(`(?:-->|$)`,`-->`).getRegex(),MF=X(`^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>`).replace(`comment`,jF).replace(`attribute`,/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),NF=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,PF=X(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace(`brackets`,NF).getRegex(),FF=/\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/,IF=X(/\((?:char)*\)/).replace(`char`,FF).getRegex(),LF=X(/\((?:char|p1)*\)/).replace(`char`,FF).replace(`p1`,IF).getRegex(),RF=X(/\((?:char|p2)*\)/).replace(`char`,FF).replace(`p2`,LF).getRegex(),zF=X(/(?!<)(?:char|p3)+/).replace(`char`,FF).replace(`p3`,RF).getRegex(),BF=X(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace(`label`,PF).replace(`href`,X(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace(`bareHref`,zF).getRegex()).replace(`title`,/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^)\\])*\)/).getRegex(),VF=X(/^!?\[(label)\]\[(ref)\]/).replace(`label`,PF).replace(`ref`,WP).getRegex(),HF=X(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,WP).getRegex(),UF=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,WF=X(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace(`brackets`,NF).getRegex(),GF=X(`reflink|nolink(?!\\()`,`g`).replace(`reflink`,X(/^!?\[(label)\]\[(ref)\]/).replace(`label`,WF).replace(`ref`,UF).getRegex()).replace(`nolink`,X(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,UF).getRegex()).getRegex(),KF=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,qF=X(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,/[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),JF={_backpedal:EP,anyPunctuation:OF,anyPunctuationOutsideCode:kF,autolink:AF,blockSkip:hF,br:aF,code:iF,del:EP,delLDelim:EP,delRDelim:EP,emStrongLDelim:_F,emStrongRDelimAst:xF,emStrongRDelimUnd:wF,escape:rF,link:BF,nolink:HF,punctuation:uF,reflink:VF,reflinkSearch:GF,tag:MF,text:oF,url:EP},YF={...JF,emStrongLDelim:yF,emStrongRDelimAst:CF,emStrongRDelimUnd:TF,link:X(/^!?\[(label)\]\((.*?)\)/).replace(`label`,PF).getRegex(),reflink:X(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace(`label`,PF).getRegex()},XF={...JF,emStrongRDelimAst:SF,emStrongLDelim:vF,delLDelim:EF,delRDelim:DF,url:X(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace(`emailProtocol`,qF).replace(`protocol`,KF).replace(`email`,/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:X(/^(?:[A-Za-z0-9.+-]+(?=@)|[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace(`protocol`,KF).replace(/emailProtocol/g,/(?:mailto|xmpp):/).replace(`wwwStart`,OP?`(?<![^\\s*_~(])www\\.`:`www\\.`).getRegex()},ZF={...XF,br:X(aF).replace(`{2,}`,`*`).getRegex(),text:X(XF.text).replace(`\\b_`,`\\b_| {2,}\\n`).replace(/\{2,\}/g,`*`).getRegex()},QF={normal:$P,gfm:tF,pedantic:nF},$F={normal:JF,gfm:XF,breaks:ZF,pedantic:YF},eI={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},tI=e=>eI[e];function nI(e,t){if(t){if(AP.escapeTest.test(e))return e.replace(AP.escapeReplace,tI)}else if(AP.escapeTestNoEncode.test(e))return e.replace(AP.escapeReplaceNoEncode,tI);return e}function rI(e){return AP.numericCharacterReference.test(e)?e.replace(AP.numericCharacterReferenceOrAmpersand,(e,t,n)=>{if(t===void 0&&n===void 0)return`&amp;`;let r=t===void 0?Number.parseInt(n,16):Number.parseInt(t,10);return r===0||r>1114111||r>=55296&&r<=57343?`�`:r===38?`&amp;`:String.fromCodePoint(r)}):e}function iI(e){try{e=encodeURI(e).replace(AP.percentDecode,`%`)}catch{return null}return e}function aI(e,t){let n=e.replace(AP.findPipe,(e,t,n)=>{let r=!1,i=t;for(;--i>=0&&n[i]===`\\`;)r=!r;return r?`|`:` |`}).split(AP.splitPipe),r=0;if(n[0].trim()||n.shift(),n.length>0&&!n.at(-1)?.trim()&&n.pop(),t){if(n.length>t)n.splice(t);else for(;n.length<t;)n.push(``)}for(;r<n.length;r++)n[r]=n[r].trim().replace(AP.slashPipe,`|`);return n}function oI(e,t,n){let r=e.length;if(r===0)return``;let i=0;for(;i<r;){let a=e.charAt(r-i-1);if(a===t&&!n)i++;else if(a!==t&&n)i++;else break}return e.slice(0,r-i)}function sI(e){let t=e.split(`
`),n=t.length-1;for(;n>=0&&AP.blankLine.test(t[n]);)n--;return t.length-n<=2?e:t.slice(0,n+1).join(`
`)}function cI(e){return e.trim().replace(AP.multipleSpaceGlobal,` `).toLowerCase().toUpperCase().toLowerCase()}function lI(e,t){if(e.indexOf(t[0])===-1&&e.indexOf(t[1])===-1)return-1;let n=0;for(let r=0;r<e.length;r++)if(e[r]===`\\`)r++;else if(e[r]===t[0])n++;else if(e[r]===t[1]&&(n--,n<0))return r;return n>0?-2:-1}var uI=new WeakMap;function dI(e){let t={"*":-1,_:-1},n=-1,r=e.length;for(let i=0;i<r;i++){let a=e[i];if(a!==`*`&&a!==`_`&&a!==`~`)continue;let o=i===0?`
`:e[i-1],s=i+1;for(;s<r&&e[s]===a;)s++;o!==` `&&o!==`	`&&o!==`
`&&o!==`\r`&&o!==`\f`&&(a===`~`?n=i:t[a]=i),i=s-1}return{maskedSrc:e,lastPossibleEmStrongCloserIndex:t,lastPossibleDelCloserIndex:n}}function fI(e,t){let n=dI(t),r=uI.get(e);r?r.push(n):uI.set(e,[n])}function pI(e){let t=uI.get(e);t&&(t.pop(),t.length===0&&uI.delete(e))}function mI(e,t,n){let r=uI.get(e)?.at(-1);return r&&r.maskedSrc===t?r.lastPossibleEmStrongCloserIndex[n]:dI(t).lastPossibleEmStrongCloserIndex[n]}function hI(e,t){let n=uI.get(e)?.at(-1);return n&&n.maskedSrc===t?n.lastPossibleDelCloserIndex:dI(t).lastPossibleDelCloserIndex}function gI(e,t=0){let n=t,r=``;for(let t of e)if(t===`	`){let e=4-n%4;r+=` `.repeat(e),n+=e}else r+=t,n++;return r}function _I(e){let t,n=!1;return e.map(e=>{if(n)return e;let{depth:r,expanded:i,keptIndent:a,content:o}=vI(e,t?.depth??1/0);if(t?.depth!==r&&(t=void 0),t){let e=AP.blockquoteFenceClose.exec(o)?.[1];return!e||e[0]!==t.marker[0]||e.length<t.marker.length?a:(t=void 0,i)}if(n=AP.blockquoteListItemStart.test(o),n)return e;let s=AP.blockquoteFenceOpen.exec(o)?.[1];return s&&(t={marker:s,depth:r}),i}).join(`
`)}function vI(e,t){let n=0,r=0,i=0,a=0,o=``;for(;i<t;){let t=n,s=r;for(;e[t]===` `||e[t]===`	`;)s+=yI(e[t],s),t++;if(e[t]!==`>`||s-a>3)break;o+=` `.repeat(s-r)+`>`,i++,n=t+1,r=s+1,a=e[n]===` `||e[n]===`	`?r+1:r}if(i===0)return{depth:i,expanded:e,keptIndent:e,content:e};let s=``,c=``;for(;(e[n]===` `||e[n]===`	`)&&r<a+4;){let t=yI(e[n],r);s+=` `.repeat(t),c+=r<a&&t>1?` `.repeat(t):e[n],r+=t,n++}let l=e.slice(n);return{depth:i,expanded:o+s+l,keptIndent:o+c+l,content:` `.repeat(Math.max(0,r-a))+l}}function yI(e,t){return e===`	`?4-t%4:1}function bI(e,t){let n=``;for(let r=0;r<e.length;r++){if(e[r]==="`"){let i=t.inline.code.exec(e.slice(r));if(i){n+=i[0],r+=i[0].length-1;continue}}e[r]===`\\`&&(e[r+1]===`[`||e[r+1]===`]`)?(n+=e[r+1],r++):n+=e[r]}return n}function xI(e,t,n,r,i){let a=t.href,o=t.title||null,s=bI(e[1],i),c=e[0].charAt(0)===`!`,l=r.state.inLink,u=r.state.linkEmitted,d=r.state.inRawBlock;r.state.inLink=!0,r.state.linkEmitted=!1;let f=r.inlineTokens(s),p=r.state.linkEmitted;if(r.state.linkEmitted=u,r.state.inLink=l,!c){if(p){r.state.inRawBlock=d;return}r.state.linkEmitted=!0}return{type:c?`image`:`link`,raw:n,href:a,title:o,text:s,tokens:f}}function SI(e,t,n){let r=e.match(n.other.indentCodeCompensation);if(r===null)return t;let i=r[1];return t.split(`
`).map(e=>{let t=e.match(n.other.beginningSpace);if(t===null)return e;let[r]=t;return e.slice(Math.min(r.length,i.length))}).join(`
`)}function CI(e,t,n,r){if(!t.includes(`<`))return!1;for(let i=0;i<t.length;i++){if(t[i]===`\\`){i++;continue}if(t[i]==="`"){let e=r.inline.code.exec(t.slice(i));if(e){i+=e[0].length-1;continue}}if(t[i]!==`<`)continue;let a=e.slice(n+i),o=r.inline.tag.exec(a)||r.inline.autolink.exec(a);if(o){if(o[0].length>t.length-i)return!0;i+=o[0].length-1}}return!1}var wI=class{options;rules;lexer;constructor(e){this.options=e||wP}space(e){let t=this.rules.block.newline.exec(e);if(t&&t[0].length>0)return{type:`space`,raw:t[0]}}code(e){let t=this.rules.block.code.exec(e);if(t){let e=this.options.pedantic?t[0]:sI(t[0]);return{type:`code`,raw:e,codeBlockStyle:`indented`,text:e.replace(this.rules.other.codeRemoveIndent,``)}}}fences(e){let t=this.rules.block.fences.exec(e);if(t){let e=t[0],n=SI(e,t[3]||``,this.rules);return t[3]!==void 0&&(n===``||n.endsWith(`
`))&&(n+=`
`),{type:`code`,raw:e,lang:t[2]?t[2].trim().replace(this.rules.inline.anyPunctuation,`$1`):t[2],text:n}}}heading(e){let t=this.rules.block.heading.exec(e);if(t){let e=t[2].trim();if(this.rules.other.endingHash.test(e)){let t=oI(e,`#`);(this.options.pedantic||!t||this.rules.other.endingSpaceTabChar.test(t))&&(e=t.trim())}return{type:`heading`,raw:oI(t[0],`
`),depth:t[1].length,text:e,tokens:this.lexer.inline(e)}}}hr(e){let t=this.rules.block.hr.exec(e);if(t)return{type:`hr`,raw:oI(t[0],`
`)}}blockquote(e){let t=this.rules.block.blockquote.exec(e);if(t){let e=oI(t[0],`
`).split(`
`),n=``,r=``,i=[];for(;e.length>0;){let t=!1,a=[],o=0;for(;o<e.length;o++)if(this.rules.other.blockquoteStart.test(e[o]))a.push(e[o]),t=!0;else if(!t)a.push(e[o]);else break;e=e.slice(o);let s=a.join(`
`),c=(this.lexer.state.top&&!this.lexer.state.inBlockquote&&s.includes(`	`)?_I(a):s).replace(this.rules.other.blockquoteMarkerWhitespace,(e,t,n)=>n.startsWith(` `)?t+` `+n.slice(1):t+gI(n,t.length)).replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,``);n=n?`${n}
${s}`:s,r=r?`${r}
${c}`:c;let l=this.lexer.state.top,u=this.lexer.state.inBlockquote;if(this.lexer.state.top=!0,this.lexer.state.inBlockquote=!0,this.lexer.blockTokens(c,i,!0),this.lexer.state.top=l,this.lexer.state.inBlockquote=u,e.length===0)break;let d=i.at(-1);if(d?.type===`code`||d?.type===`heading`||d?.type===`hr`||d?.type===`html`||d?.type===`table`)break;if(d?.type===`blockquote`){let t=d,a=e.join(`
`),o=t.raw+`
`+a.replace(this.rules.other.blockquoteSetextReplace2,``);this.lexer.state.inBlockquote=!0;let s=this.blockquote(o);this.lexer.state.inBlockquote=u,i[i.length-1]=s;let c=o.substring(s.raw.length).replace(/^\n/,``),l=c?c.split(`
`).length:0,f=l?e.slice(0,-l):e;if(f.length>0&&(n=`${n}
${f.join(`
`)}`),r=r.substring(0,r.length-t.text.length)+s.text,e=e.slice(f.length),e.length>0&&this.rules.other.blockquoteStart.test(e[0]))continue;break}if(d?.type===`list`){let t=d,a=t.raw+`
`+e.join(`
`),o=this.list(a);i[i.length-1]=o;let s=o.raw.length>t.raw.length?a.slice(t.raw.length+1,o.raw.length).split(`
`).length:0;if(s>0){let t=e.slice(0,s).join(`
`);n=`${n}
${t}`,r=`${r}
${t}`}if(e=e.slice(s),e.length>0&&!this.rules.other.blockquoteStart.test(e[0]))break}}return{type:`blockquote`,raw:n,tokens:i,text:r}}}list(e){let t=this.rules.block.list.exec(e);if(t){if(!this.options.pedantic&&this.lexer.state.lastToken?.type===`text`&&!this.rules.other.listInterruptsParagraph.test(e))return;let n=e,r=()=>n.length-e.length,i=t[1].trim(),a=i.length>1,o={type:`list`,raw:``,ordered:a,start:a?+i.slice(0,-1):``,loose:!1,items:[]};i=a?`\\d{1,9}\\${i.slice(-1)}`:`\\${i}`,this.options.pedantic&&(i=a?i:`[*+-]`);let s=this.rules.other.listItemRegex(i),c=!1;for(;e;){let i=!1,a=``;if(!(t=s.exec(e))||this.rules.block.hr.test(e))break;let l=r();e=e.substring(t[0].length);let u=t[2].split(`
`,1)[0],d=t[1].length,f=this.options.pedantic?gI(u,d):u.replace(this.rules.other.leadingSpaceTab,e=>gI(e,d)),p=e.split(`
`,1)[0],m=!f.trim(),h=0;if(this.options.pedantic?(h=2,a=f.trimStart()):m?h=d+1:(h=f.search(this.rules.other.nonSpaceChar),h=h>4?1:h,a=f.slice(h),h+=d),m&&this.rules.other.blankLine.test(p)&&(e=e.substring(p.length+1),i=!0),!i){let t=this.rules.other.nextBulletRegex(h),n=this.rules.other.hrRegex(h),r=this.rules.other.fencesBeginRegex(h),i=this.options.pedantic?this.rules.other.pedanticHeadingBeginRegex(h):this.rules.other.headingBeginRegex(h),o=this.rules.other.htmlBeginRegex(h),s=this.rules.other.blockquoteBeginRegex(h),c=!1;for(;e;){let l=e.split(`
`,1)[0],u;if(p=l,this.options.pedantic?(p=p.replace(this.rules.other.listReplaceNesting,`  `),u=p):u=p.replace(this.rules.other.leadingSpaceTab,e=>gI(e)),r.test(p)||i.test(p)||o.test(p)||s.test(p)||t.test(p)||n.test(p))break;if(u.search(this.rules.other.nonSpaceChar)>=h||!p.trim())a+=`
`+u.slice(h),c=!1;else{if(m)break;let e=f;if(!this.options.pedantic&&!a.includes(`
`)&&!f.includes(`	`)){let t;for(;!n.test(e)&&(t=this.rules.other.nestedBlockMarker.exec(e));)e=e.slice(t[0].length);if(!e.trim())break}if(e.replace(this.rules.other.tabCharGlobal,`    `).search(this.rules.other.nonSpaceChar)>=4||r.test(e)||i.test(e)||o.test(e)||n.test(e))break;if(!this.options.pedantic&&!c){let e=f.replace(this.rules.other.nestedContainerMarkers,``);if(this.rules.block.fences.test(e)||this.rules.block.heading.test(e)||this.rules.block.hr.test(e))break}let t=!this.options.pedantic&&/^ {0,3}(?:=+|-+) *$/.test(p)&&this.rules.block.lheading.test(`${f}
${p}`)?`    ${u.replace(/^ {0,3}/,``)}`:p;a+=`
`+t,c=!0}m=!p.trim(),e=e.substring(l.length+1),f=u.slice(h)}}let g=n.slice(l,r());o.loose||(c?o.loose=!0:this.rules.other.doubleBlankLine.test(g)&&(c=!0)),o.items.push({type:`list_item`,raw:g,task:!!this.options.gfm&&this.rules.other.listIsTask.test(a),loose:!1,text:a,tokens:[]})}let l=o.items.at(-1);if(l)l.raw=l.raw.trimEnd(),l.text=l.text.trimEnd();else return;o.raw=n.slice(0,r()).trimEnd();let u=[];for(let e of o.items)if(this.lexer.state.top=!1,u.push(this.lexer.inlineQueue.length),e.tokens=this.lexer.blockTokens(e.text,[]),!o.loose){let t=e.tokens.filter(e=>e.type===`space`);o.loose=t.length>0&&t.some(e=>this.rules.other.anyLine.test(e.raw))}for(let e=0;e<o.items.length;e++){let t=o.items[e],n=t.tokens[0];if(t.task&&(n?.type===`text`||n?.type===`paragraph`)){t.text=t.text.replace(this.rules.other.listReplaceTask,``),n.raw=n.raw.replace(this.rules.other.listReplaceTask,``),n.text=n.text.replace(this.rules.other.listReplaceTask,``);let r=this.lexer.inlineQueue;for(let t=u[e];t<r.length;t++)if(r[t].tokens===n.tokens){r[t].src=r[t].src.replace(this.rules.other.listReplaceTask,``);break}let i=this.rules.other.listTaskCheckbox.exec(t.raw);if(i){let e={type:`checkbox`,raw:i[0]+` `,checked:i[0]!==`[ ]`};t.checked=e.checked,o.loose?t.tokens[0]&&[`paragraph`,`text`].includes(t.tokens[0].type)&&`tokens`in t.tokens[0]&&t.tokens[0].tokens?(t.tokens[0].raw=e.raw+t.tokens[0].raw,t.tokens[0].text=e.raw+t.tokens[0].text,t.tokens[0].tokens.unshift(e)):t.tokens.unshift({type:`paragraph`,raw:e.raw,text:e.raw,tokens:[e]}):t.tokens.unshift(e)}}else t.task&&=!1}if(o.loose)for(let e of o.items){e.loose=!0;for(let t of e.tokens)t.type===`text`&&(t.type=`paragraph`)}return o}}html(e){let t=this.rules.block.html.exec(e);if(t){if(this.lexer.state.lastToken?.type===`paragraph`&&!this.rules.other.htmlBeginRegex(4).test(e))return;let n=sI(t[0]);return{type:`html`,block:!0,raw:n,pre:t[1]===`pre`||t[1]===`script`||t[1]===`style`,text:n}}}def(e){let t=this.rules.block.def.exec(e);if(t){if(!this.rules.other.startAngleBracket.test(t[2])&&lI(t[2],`()`)!==-1)return;let e=cI(t[1]),n=t[2]?t[2].replace(this.rules.other.hrefBrackets,`$1`).replace(this.rules.inline.anyPunctuation,`$1`):``,r=t[3]?t[3].substring(1,t[3].length-1).replace(this.rules.inline.anyPunctuation,`$1`):t[3];return{type:`def`,tag:e,raw:oI(t[0],`
`),href:n,title:r}}}table(e){let t,n;if(this.options.gfm&&!this.options.pedantic){let r=this.rules.other.tableHeader.exec(e);if(!r||!this.rules.other.tableDelimiter.test(r[2])||(t=aI(r[1]),n=r[2].replace(this.rules.other.tableAlignChars,``).split(`|`),t.length!==n.length))return}let r=this.rules.block.table.exec(e);if(!r||!this.rules.other.tableDelimiter.test(r[2]))return;t??=aI(r[1]),n??=r[2].replace(this.rules.other.tableAlignChars,``).split(`|`);let i=r[3]?.trim()?r[3].replace(this.rules.other.tableRowBlankLine,``).split(`
`):[],a={type:`table`,raw:oI(r[0],`
`),header:[],align:[],rows:[]};if(t.length===n.length){for(let e of n)this.rules.other.tableAlignRight.test(e)?a.align.push(`right`):this.rules.other.tableAlignCenter.test(e)?a.align.push(`center`):this.rules.other.tableAlignLeft.test(e)?a.align.push(`left`):a.align.push(null);for(let e=0;e<t.length;e++)a.header.push({text:t[e],tokens:this.lexer.inline(t[e]),header:!0,align:a.align[e]});for(let e of i)a.rows.push(aI(e,a.header.length).map((e,t)=>({text:e,tokens:this.lexer.inline(e),header:!1,align:a.align[t]})));return a}}lheading(e){let t=this.rules.block.lheading.exec(e);if(t){let e=t[1].trim();return{type:`heading`,raw:oI(t[0],`
`),depth:t[2].charAt(0)===`=`?1:2,text:e,tokens:this.lexer.inline(e)}}}paragraph(e){let t=this.rules.block.paragraph.exec(e);if(t){let e=t[1].charAt(t[1].length-1)===`
`?t[1].slice(0,-1):t[1];return{type:`paragraph`,raw:t[0],text:e,tokens:this.lexer.inline(e)}}}text(e){let t=this.rules.block.text.exec(e);if(t){let n=t[0],r=t[0],i=this.rules.other.textIndentedContinuation.exec(e.slice(n.length));return i&&(n+=i[0],r+=i[0].replace(this.rules.other.codeRemoveIndent,``)),{type:`text`,raw:n,text:r,tokens:this.lexer.inline(r)}}}escape(e){if(e.charCodeAt(0)!==92)return;let t=this.rules.inline.escape.exec(e);if(t)return{type:`escape`,raw:t[0],text:t[1]}}tag(e){if(e.charCodeAt(0)!==60)return;let t=this.rules.inline.tag.exec(e);if(t)return!this.lexer.state.inLink&&this.rules.other.startATag.test(t[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(t[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(t[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(t[0])&&(this.lexer.state.inRawBlock=!1),{type:`html`,raw:t[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:t[0]}}link(e){if(this.lexer.state.linkParenPossible===!1)return;let t=e.charCodeAt(0);if(t!==91&&t!==33)return;let n=this.rules.inline.link.exec(e);if(n){let t=n[0].charAt(0)===`!`?2:1;if(!this.options.pedantic&&CI(e,n[1],t,this.rules))return;let r=n[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(r)){if(!this.rules.other.endAngleBracket.test(r))return;let e=oI(r.slice(0,-1),`\\`);if((r.length-e.length)%2==0)return}else{let e=lI(n[2],`()`);if(e===-2)return;if(e>-1){let t=(n[0].indexOf(`!`)===0?5:4)+n[1].length+e;n[2]=n[2].substring(0,e),n[0]=n[0].substring(0,t).trim(),n[3]=``}}let i=oI(n[0].slice(0,-1),`\\`);if((n[0].length-i.length)%2==0)return;let a=n[2],o=``;if(this.options.pedantic){let e=this.rules.other.pedanticHrefTitle.exec(a);e&&(a=e[1],o=e[3])}else o=n[3]?n[3].slice(1,-1):``;return a=a.trim(),this.rules.other.startAngleBracket.test(a)&&(a=this.options.pedantic&&!this.rules.other.endAngleBracket.test(r)?a.slice(1):a.slice(1,-1)),xI(n,{href:a&&a.replace(this.rules.inline.anyPunctuation,`$1`),title:o&&o.replace(this.rules.inline.anyPunctuation,`$1`)},n[0],this.lexer,this.rules)}}reflink(e,t){let n=e.charCodeAt(0);if(n!==91&&n!==33)return;let r;if((r=this.rules.inline.reflink.exec(e))||(r=this.rules.inline.nolink.exec(e))){let n=r[0].charAt(0)===`!`?2:1;if(!this.options.pedantic&&CI(e,r[1],n,this.rules))return;let i=t[cI(r[2]||r[1])];if(!i){let e=r[0].charAt(0);return{type:`text`,raw:e,text:e}}return xI(r,i,r[0],this.lexer,this.rules)}}emStrong(e,t,n=``){let r=this.rules.inline.emStrongLDelim.exec(e);if(!r||!r[1]&&!r[2]&&!r[3]&&!r[4])return;let i=r[0][0],a=n===i,o=t.length-e.length,s=o;for(;!this.options.pedantic&&s>0&&t[s-1]===i;)s--;let c=[...t.slice(Math.max(0,s-2),s)].at(-1)??``,l=c===`*`||c===`_`||!!this.rules.inline.punctuation.exec(c);s<o&&(n=c);let u=s<o?l:n===`*`||n===`_`||!!this.rules.inline.punctuation.exec(n);if(r[4]&&n.match(this.rules.other.unicodeAlphaNumeric))return;let d=r[1]||r[3]||``;if(!d||!n||u){let n=[...r[0]].length-1,u,f,p=n,m=0,h=o-s+n,g=!this.options.pedantic&&!!c.trim()&&(!!d||i===`*`&&!l);if(i!==`*`&&i!==`_`)return;let _=i===`*`?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd,ee=mI(this,t,i),te=t.length-e.length+n;if(ee<te)return;t=t.slice(-1*e.length+n);let ne=ee-te;for(_.lastIndex=0;(r=_.exec(t))!==null&&!(r.index>ne);){if(u=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!u)continue;if(f=[...u].length,r[3]||r[4]){p+=f;continue}if((r[5]||r[6]||g)&&h%3&&!((h+f)%3)){if(a&&(r[5]||r[6]))break;m+=f;continue}if(p-=f,p>0)continue;f=Math.min(f,f+p+m);let t=[...r[0]][0].length,i=e.slice(0,n+r.index+t+f);if(Math.min(n,f)%2){let e=i.slice(1,-1);return{type:`em`,raw:i,text:e,tokens:this.lexer.inlineTokens(e)}}let o=i.slice(2,-2);return{type:`strong`,raw:i,text:o,tokens:this.lexer.inlineTokens(o)}}}}codespan(e){if(e.charCodeAt(0)!==96)return;let t=this.rules.inline.code.exec(e);if(t){let e=t[2].replace(this.rules.other.newLineCharGlobal,` `),n=this.rules.other.nonSpaceChar.test(e),r=this.rules.other.startingSpaceChar.test(e)&&this.rules.other.endingSpaceChar.test(e);return n&&r&&(e=e.substring(1,e.length-1)),{type:`codespan`,raw:t[0],text:e}}}br(e){let t=e.charCodeAt(0);if(t!==32&&t!==92&&t!==10)return;let n=this.rules.inline.br.exec(e);if(n)return{type:`br`,raw:n[0]}}del(e,t,n=``){if(e.charCodeAt(0)!==126)return;let r=this.rules.inline.delLDelim.exec(e);if(r&&(!r[1]||!n||this.rules.inline.punctuation.exec(n))){let n=[...r[0]].length-1,i,a,o=n,s=this.rules.inline.delRDelim,c=hI(this,t),l=t.length-e.length+n;if(c<l)return;t=t.slice(-1*e.length+n);let u=c-l;for(s.lastIndex=0;(r=s.exec(t))!==null&&!(r.index>u);){if(i=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!i||(a=[...i].length,a!==n))continue;if(r[3]||r[4]){o+=a;continue}if(o-=a,o>0)continue;a=Math.min(a,a+o);let t=[...r[0]][0].length,s=e.slice(0,n+r.index+t+a),c=s.slice(n,-n);return{type:`del`,raw:s,text:c,tokens:this.lexer.inlineTokens(c)}}}}autolink(e){if(e.charCodeAt(0)!==60)return;let t=this.rules.inline.autolink.exec(e);if(t){let e,n;return t[2]===`@`?(e=t[1],n=`mailto:`+e):(e=t[1],n=e),{type:`link`,raw:t[0],text:e,href:n,autolink:!0,tokens:[{type:`text`,raw:e,text:e}]}}}url(e){let t;if(t=this.rules.inline.url.exec(e)){let e,n;if(t[2]===`@`)e=t[0],n=`mailto:`+e;else{let r;do r=t[0],t[0]=this.rules.inline._backpedal.exec(t[0])?.[0]??``;while(r!==t[0]);e=t[0],n=t[1]===`www.`?`http://`+t[0]:t[0]}return{type:`link`,raw:t[0],text:e,href:n,autolink:!0,tokens:[{type:`text`,raw:e,text:e}]}}}inlineText(e){let t=this.rules.inline.text.exec(e);if(t){let e=this.lexer.state.inRawBlock;return{type:`text`,raw:t[0],text:e?t[0]:rI(t[0]),escaped:e}}}},TI=class e{tokens;options;state;inlineQueue;tokenizer;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||wP,this.options.tokenizer=this.options.tokenizer||new wI,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0,inBlockquote:!1};let t={other:AP,block:QF.normal,inline:$F.normal};this.options.pedantic?(t.block=QF.pedantic,t.inline=$F.pedantic):this.options.gfm&&(t.block=QF.gfm,t.inline=this.options.breaks?$F.breaks:$F.gfm),this.tokenizer.rules=t}static get rules(){return{block:QF,inline:$F}}static lex(t,n){return new e(n).lex(t)}static lexInline(t,n){return new e(n).inlineTokens(t)}lex(e){e=e.replace(AP.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let e=0;e<this.inlineQueue.length;e++){let t=this.inlineQueue[e];this.state.inRawBlock=!1,this.inlineTokens(t.src,t.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,t=[],n=!1){this.tokenizer.lexer=this;let r=this.state.lastToken;this.options.pedantic&&(e=e.replace(AP.tabCharGlobal,`    `).replace(AP.spaceLine,``));let i=1/0,a,o=this.options.gfm&&!this.options.pedantic&&this.tokenizer.paragraph===wI.prototype.paragraph;for(;e;){if(e.length<i)i=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}this.state.lastToken=t.at(-1);let r;if(this.options.extensions?.block?.some(n=>(r=n.call({lexer:this},e,t))?(e=e.substring(r.raw.length),t.push(r),!0):!1))continue;if(r=this.tokenizer.space(e)){e=e.substring(r.raw.length);let n=t.at(-1);r.raw.length===1&&n!==void 0?n.raw+=`
`:t.push(r);continue}if(r=this.tokenizer.code(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.text,this.inlineQueue.at(-1).src=n.text):t.push(r);continue}if((r=this.tokenizer.fences(e))||(r=this.tokenizer.heading(e))||(r=this.tokenizer.hr(e))||(r=this.tokenizer.blockquote(e))||(r=this.tokenizer.list(e))||(r=this.tokenizer.html(e))){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.def(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.raw,this.inlineQueue.at(-1).src=n.text):(this.tokens.links[r.tag]||(this.tokens.links[r.tag]={href:r.href,title:r.title}),t.push(r));continue}if((r=this.tokenizer.table(e))||(r=this.tokenizer.lheading(e))){e=e.substring(r.raw.length),t.push(r);continue}let s=e;if(this.options.extensions?.startBlock){let t=1/0,n=e.slice(1),r;this.options.extensions.startBlock.forEach(e=>{r=e.call({lexer:this},n),typeof r==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(s=e.substring(0,t+1))}if(this.state.top&&(r=this.tokenizer.paragraph(s))){let i=t.at(-1);(n||i===a&&o)&&i?.type===`paragraph`?(i.raw+=(i.raw.endsWith(`
`)?``:`
`)+r.raw,i.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=i.text,a=i):(t.push(r),a=r),n=s.length!==e.length,e=e.substring(r.raw.length)}else if(r=this.tokenizer.text(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=n.text):t.push(r)}else if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return this.state.top=!0,this.state.lastToken=r,t}inline(e,t=[]){return this.inlineQueue.push({src:e,tokens:t}),t}linkInText(e){if(!e.includes(`[`))return!1;let t=this.tokenizer.rules.inline.link;for(let n of e.matchAll(this.tokenizer.rules.inline.blockSkip))if(t.test(n[0])&&e.charAt(n.index-1)!==`!`)return!0;for(let t of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let e=t[0],n=e.lastIndexOf(`[`);if(e.charAt(0)!==`!`&&Object.hasOwn(this.tokens.links,cI(e.slice(n+1,-1)))&&!(n>1&&this.linkInText(e.slice(1,n-1))))return!0}return!1}inlineTokens(e,t=[]){this.tokenizer.lexer=this;let n=this.state.linkParenPossible;this.state.linkParenPossible=e.includes(`)`);try{return this.#e(e,t)}finally{this.state.linkParenPossible=n}}#e(e,t){let n=e.includes(`*`)||e.includes(`_`)||e.includes(`~`),r=n||this.options.hooks?.emStrongMask||this.tokenizer.emStrong!==wI.prototype.emStrong||this.tokenizer.del!==wI.prototype.del?this.#r(e):e;if(!n)return this.#t(e,r,t);fI(this.tokenizer,r);try{return this.#t(e,r,t)}finally{pI(this.tokenizer)}}#t(e,t,n){let r=!1,i=``,a=1/0;for(;e;){if(e.length<a)a=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}r||(i=``),r=!1;let o;if(this.options.extensions?.inline?.some(t=>(o=t.call({lexer:this},e,n))?(e=e.substring(o.raw.length),n.push(o),!0):!1))continue;if((o=this.tokenizer.escape(e))||(o=this.tokenizer.tag(e))||(o=this.tokenizer.link(e))){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(o.raw.length);let t=n.at(-1);o.type===`text`&&t?.type===`text`?(t.raw+=o.raw,t.text+=o.text):n.push(o);continue}let s=e[0];if(s===`*`||s===`_`){let a=t.length-e.length;if(mI(this.tokenizer,t,s)<=a){let t=1;for(;t<e.length&&e.charCodeAt(t)===s.charCodeAt(0);)t++;let a=e.substring(0,t),o=n.at(-1);o?.type===`text`&&!o.escaped?(o.raw+=a,o.text+=a):n.push({type:`text`,raw:a,text:a,escaped:!1}),e=e.substring(t),i=s,r=!0;continue}}else if(s===`~`){let a=t.length-e.length;if(hI(this.tokenizer,t)<=a){let t=1;for(;t<e.length&&e.charCodeAt(t)===126;)t++;let a=e.substring(0,t),o=n.at(-1);o?.type===`text`&&!o.escaped?(o.raw+=a,o.text+=a):n.push({type:`text`,raw:a,text:a,escaped:!1}),e=e.substring(t),i=s,r=!0;continue}}if((o=this.tokenizer.emStrong(e,t,i))||(o=this.tokenizer.codespan(e))||(o=this.tokenizer.br(e))||(o=this.tokenizer.del(e,t,i))||(o=this.tokenizer.autolink(e))||!this.state.inLink&&(o=this.tokenizer.url(e))){e=e.substring(o.raw.length),n.push(o);continue}let c=e;if(this.options.extensions?.startInline){let t=1/0,n=e.slice(1),r;this.options.extensions.startInline.forEach(e=>{r=e.call({lexer:this},n),typeof r==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(c=e.substring(0,t+1))}if(o=this.tokenizer.inlineText(c)){e=e.substring(o.raw.length),o.raw.slice(-1)!==`_`&&(i=o.raw.slice(-1)),r=!0;let t=n.at(-1);t?.type===`text`?(t.raw+=o.raw,t.text+=o.text):n.push(o)}else if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return n}#n(e){let{blockSkip:t,tag:n,autolink:r}=this.tokenizer.rules.inline,i=``,a=0,o;for(t.lastIndex=0;o=t.exec(e);){let s=o.index+(o[2]?o[2].length:0),c=o.index+o[0].length;if(e.charAt(s)===`<`){let i=e.slice(s),a=n.exec(i)||r.exec(i);if(!a){t.lastIndex=s+1;continue}c=s+a[0].length,t.lastIndex=c}i+=e.slice(a,s)+`[`+`a`.repeat(c-s-2)+`]`,a=c}return i+e.slice(a)}#r(e){let t=e;if(this.tokens.links&&e.includes(`[`)){let e=this.tokenizer.rules.inline.reflinkSearch,n=t=>{let r=t.lastIndexOf(`[`);if(!Object.hasOwn(this.tokens.links,cI(t.slice(r+1,-1))))return t;if(r>1&&t.charAt(0)!==`!`){let i=t.slice(1,r-1);if(this.linkInText(i))return`[`+i.replace(e,n)+`][`+`a`.repeat(t.length-r-2)+`]`}return`[`+`a`.repeat(t.length-2)+`]`};t=t.replace(e,n)}return t=t.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode,(e,t,n)=>n?`+`.repeat(e.length):t?t+e.slice(t.length,-t.length).replace(/`/g,`+`)+t:e),t=this.#n(t),t=this.options.hooks?.emStrongMask?.call({lexer:this},t)??t,t}infiniteLoopError(e){let t=`Infinite loop on byte: `+e;if(this.options.silent)console.error(t);else throw Error(t)}};function EI(e){return e.map(e=>e.type===`codespan`||e.type===`escape`?{...e,text:nI(e.text,!0)}:`tokens`in e&&e.tokens?{...e,tokens:EI(e.tokens)}:e)}var DI=class{options;parser;constructor(e){this.options=e||wP}space(e){return``}code({text:e,lang:t,escaped:n}){let r=(t||``).match(AP.notSpaceStart)?.[0],i=e?e.replace(AP.endingNewline,``)+`
`:``;return r?`<pre><code class="language-`+nI(r)+`">`+(n?i:nI(i,!0))+`</code></pre>
`:`<pre><code>`+(n?i:nI(i,!0))+`</code></pre>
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
`}strong({tokens:e}){return`<strong>${this.parser.parseInline(e)}</strong>`}em({tokens:e}){return`<em>${this.parser.parseInline(e)}</em>`}codespan({text:e}){return`<code>${nI(e,!0)}</code>`}br(e){return`<br>`}del({tokens:e}){return`<del>${this.parser.parseInline(e)}</del>`}link({href:e,title:t,text:n,tokens:r,autolink:i}){let a=i?nI(n,!0):this.parser.parseInline(r),o=iI(e);if(o===null)return a;e=nI(o,i);let s=`<a href="`+e+`"`;return t&&(s+=` title="`+nI(t)+`"`),s+=`>`+a+`</a>`,s}image({href:e,title:t,text:n,tokens:r}){r&&(n=this.parser.parseInline(EI(r),this.parser.textRenderer));let i=iI(e);if(i===null)return nI(n);e=i;let a=`<img src="${nI(e)}" alt="${nI(n)}"`;return t&&(a+=` title="${nI(t)}"`),a+=`>`,a}text(e){return`tokens`in e&&e.tokens?this.parser.parseInline(e.tokens):`escaped`in e&&e.escaped?e.text:nI(e.text)}},OI=class{parser;strong({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}em({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}codespan({text:e}){return e}del({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}html({text:e}){return e}text({text:e}){return e}link({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}image({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}br(){return`
`}checkbox({raw:e}){return e}},kI=class e{options;renderer;textRenderer;constructor(e){this.options=e||wP,this.options.renderer=this.options.renderer||new DI,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new OI,this.textRenderer.parser=this}static parse(t,n){return new e(n).parse(t)}static parseInline(t,n){return new e(n).parseInline(t)}parse(e){this.renderer.parser=this;let t=``;for(let n=0;n<e.length;n++){let r=e[n],i=this.options.extensions?.renderers;if(i&&Object.hasOwn(i,r.type)&&i[r.type]){let e=r,n=i[e.type].call({parser:this},e);if(n!==!1||![`space`,`hr`,`heading`,`code`,`table`,`blockquote`,`list`,`checkbox`,`html`,`def`,`paragraph`,`text`].includes(e.type)){t+=n===!1?``:n??``;continue}}let a=r;switch(a.type){case`space`:t+=this.renderer.space(a);break;case`hr`:t+=this.renderer.hr(a);break;case`heading`:t+=this.renderer.heading(a);break;case`code`:t+=this.renderer.code(a);break;case`table`:t+=this.renderer.table(a);break;case`blockquote`:t+=this.renderer.blockquote(a);break;case`list`:t+=this.renderer.list(a);break;case`checkbox`:t+=this.renderer.checkbox(a);break;case`html`:t+=this.renderer.html(a);break;case`def`:t+=this.renderer.def(a);break;case`paragraph`:t+=this.renderer.paragraph(a);break;case`text`:t+=this.renderer.text(a);break;default:{let e=`Token with "`+a.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return t}parseInline(e,t=this.renderer){this.renderer.parser=this;let n=``;for(let r=0;r<e.length;r++){let i=e[r],a=this.options.extensions?.renderers;if(a&&Object.hasOwn(a,i.type)&&a[i.type]){let e=a[i.type].call({parser:this},i);if(e!==!1||![`escape`,`html`,`link`,`image`,`checkbox`,`strong`,`em`,`codespan`,`br`,`del`,`text`].includes(i.type)){n+=e===!1?``:e??``;continue}}let o=i;switch(o.type){case`escape`:n+=t.text(o);break;case`html`:n+=t.html(o);break;case`link`:n+=t.link(o);break;case`image`:n+=t.image(o);break;case`checkbox`:n+=t.checkbox(o);break;case`strong`:n+=t.strong(o);break;case`em`:n+=t.em(o);break;case`codespan`:n+=t.codespan(o);break;case`br`:n+=t.br(o);break;case`del`:n+=t.del(o);break;case`text`:n+=t.text(o);break;default:{let e=`Token with "`+o.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return n}},AI=class{options;block;constructor(e){this.options=e||wP}static passThroughHooks=new Set([`preprocess`,`postprocess`,`processAllTokens`,`emStrongMask`]);static passThroughHooksRespectAsync=new Set([`preprocess`,`postprocess`,`processAllTokens`]);preprocess(e){return e}postprocess(e){return e}processAllTokens(e){return e}emStrongMask(e){return e}provideLexer(e=this.block){return e?TI.lex:TI.lexInline}provideParser(e=this.block){return e?kI.parse:kI.parseInline}};function jI(e,t){if(Array.isArray(t))for(let n=0;n<t.length;n++)e.push(t[n]);else e.push(t)}var MI=new class{defaults=CP();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=kI;Renderer=DI;TextRenderer=OI;Lexer=TI;Tokenizer=wI;Hooks=AI;constructor(...e){this.use(...e)}walkTokens(e,t){let n=[];for(let r of e)switch(jI(n,t.call(this,r)),r.type){case`table`:{let e=r;for(let r of e.header)jI(n,this.walkTokens(r.tokens,t));for(let r of e.rows)for(let e of r)jI(n,this.walkTokens(e.tokens,t));break}case`list`:{let e=r;jI(n,this.walkTokens(e.items,t));break}default:{let e=r;this.defaults.extensions?.childTokens?.[e.type]?this.defaults.extensions.childTokens[e.type].forEach(r=>{if(e[r]){let i=e[r].flat(1/0);jI(n,this.walkTokens(i,t))}}):e.tokens&&jI(n,this.walkTokens(e.tokens,t))}}return n}use(...e){let t=this.defaults.extensions||{renderers:Object.create(null),childTokens:Object.create(null)};return e.forEach(e=>{let n={...e};if(n.async=this.defaults.async||n.async||!1,e.extensions&&(e.extensions.forEach(e=>{if(!e.name)throw Error(`extension name required`);if(`renderer`in e){let n=t.renderers[e.name];n?t.renderers[e.name]=function(...t){let r=e.renderer.apply(this,t);return r===!1&&(r=n.apply(this,t)),r}:t.renderers[e.name]=e.renderer}if(`tokenizer`in e){if(!e.level||e.level!==`block`&&e.level!==`inline`)throw Error(`extension level must be 'block' or 'inline'`);let n=t[e.level];n?n.unshift(e.tokenizer):t[e.level]=[e.tokenizer],e.start&&(e.level===`block`?t.startBlock?t.startBlock.push(e.start):t.startBlock=[e.start]:e.level===`inline`&&(t.startInline?t.startInline.push(e.start):t.startInline=[e.start]))}`childTokens`in e&&e.childTokens&&(t.childTokens[e.name]=e.childTokens)}),n.extensions=t),e.renderer){let t=this.defaults.renderer||new DI(this.defaults);for(let n in e.renderer){if(!(n in t))throw Error(`renderer '${n}' does not exist`);if([`options`,`parser`].includes(n))continue;let r=n,i=e.renderer[r],a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n===!1?``:n??``}}n.renderer=t}if(e.tokenizer){let t=this.defaults.tokenizer||new wI(this.defaults);for(let n in e.tokenizer){if(!(n in t))throw Error(`tokenizer '${n}' does not exist`);if([`options`,`rules`,`lexer`].includes(n))continue;let r=n,i=e.tokenizer[r],a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.tokenizer=t}if(e.hooks){let t=this.defaults.hooks||new AI;for(let n in e.hooks){if(!(n in t))throw Error(`hook '${n}' does not exist`);if([`options`,`block`].includes(n))continue;let r=n,i=e.hooks[r],a=t[r];t[r]=AI.passThroughHooks.has(n)?e=>{if(t.options.async&&AI.passThroughHooksRespectAsync.has(n))return(async()=>{let n=await i.call(t,e);return a.call(t,n)})();let r=i.call(t,e);return a.call(t,r)}:(...e)=>{if(t.options.async)return(async()=>{let n=await i.apply(t,e);return n===!1&&(n=await a.apply(t,e)),n})();let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.hooks=t}if(e.walkTokens){let t=this.defaults.walkTokens,r=e.walkTokens;n.walkTokens=function(e){let n=[];return jI(n,r.call(this,e)),t&&jI(n,t.call(this,e)),n}}this.defaults={...this.defaults,...n}}),this}setOptions(e){return this.defaults={...this.defaults,...e},this}lexer(e,t){return TI.lex(e,t??this.defaults)}parser(e,t){return kI.parse(e,t??this.defaults)}parseMarkdown(e){return(t,n)=>{let r={...n},i={...this.defaults,...r},a=this.onError(!!i.silent,!!i.async);if(this.defaults.async===!0&&r.async===!1)return a(Error(`marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise.`));if(typeof t>`u`||t===null)return a(Error(`marked(): input parameter is undefined or null`));if(typeof t!=`string`)return a(Error(`marked(): input parameter is of type `+Object.prototype.toString.call(t)+`, string expected`));if(i.hooks&&(i.hooks.options=i,i.hooks.block=e),i.async)return(async()=>{let n=i.hooks?await i.hooks.preprocess(t):t,r=await(i.hooks?await i.hooks.provideLexer(e):e?TI.lex:TI.lexInline)(n,i),a=i.hooks?await i.hooks.processAllTokens(r):r;i.walkTokens&&await Promise.all(this.walkTokens(a,i.walkTokens));let o=await(i.hooks?await i.hooks.provideParser(e):e?kI.parse:kI.parseInline)(a,i);return i.hooks?await i.hooks.postprocess(o):o})().catch(a);try{i.hooks&&(t=i.hooks.preprocess(t));let n=(i.hooks?i.hooks.provideLexer(e):e?TI.lex:TI.lexInline)(t,i);i.hooks&&(n=i.hooks.processAllTokens(n)),i.walkTokens&&this.walkTokens(n,i.walkTokens);let r=(i.hooks?i.hooks.provideParser(e):e?kI.parse:kI.parseInline)(n,i);return i.hooks&&(r=i.hooks.postprocess(r)),r}catch(e){return a(e)}}}onError(e,t){return n=>{if(n.message+=`
Please report this to https://github.com/markedjs/marked.`,e){let e=`<p>An error occurred:</p><pre>`+nI(n.message+``,!0)+`</pre>`;return t?Promise.resolve(e):e}if(t)return Promise.reject(n);throw n}}};function NI(e,t){return MI.parse(e,t)}NI.options=NI.setOptions=function(e){return MI.setOptions(e),NI.defaults=MI.defaults,TP(NI.defaults),NI},NI.getDefaults=CP,NI.defaults=wP,NI.use=function(...e){return MI.use(...e),NI.defaults=MI.defaults,TP(NI.defaults),NI},NI.walkTokens=function(e,t){return MI.walkTokens(e,t)},NI.parseInline=MI.parseInline,NI.Parser=kI,NI.parser=kI.parse,NI.Renderer=DI,NI.TextRenderer=OI,NI.Lexer=TI,NI.lexer=TI.lex,NI.Tokenizer=wI,NI.Hooks=AI,NI.parse=NI,NI.options,NI.setOptions,NI.walkTokens,NI.parseInline,kI.parse,TI.lex;var PI=`structured-rendering-markdown-rendering-content-for-screenshot`,FI={accentColor:q[`vira-form-accent-primary-color`].value,bodySize:`14px`,h1Size:`22px`,h2Size:`18px`,h3Size:`16px`,h4Size:`15px`,h5Size:`14px`,h6Size:`14px`,bodyGap:`24px`,smallTextSize:`10px`,liSpacing:`4px`,bodyFont:`sans-serif`,codeFont:`monospace`,codeSize:`1em`,codeBackgroundColor:K.colors[`vira-grey-behind-fg-highest-contrast`].background.value,contentSelector:`.${PI}`,tableBorderColor:K.colors[`vira-grey-foreground-decoration`].foreground.value,tableBorderWidth:`1px`,tableHeaderBackgroundColor:K.colors[`vira-grey-behind-fg-highest-contrast`].background.value};function II(e){return Vl(Tl(FI,e),(e,t)=>A.isString(t)?j(t):t instanceof Lu?t:t.value)}var LI=RI();function RI(e){let t=II(e);return V`
        ${j(e?.contentSelector||FI.contentSelector)} {
            display: flex;
            flex-direction: column;
            gap: ${t.bodyGap};
            font-family: ${t.bodyFont};
            font-size: ${t.bodySize};
            align-items: flex-start;

            & * {
                font-family: inherit;
                font-size: inherit;
                ${jO}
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
    `}async function zI(e){let t=SP.sanitize(await NI.parse(e),{RETURN_DOM:!0});if(!A.instanceOf(t,HTMLElement))throw Error(`Failed to sanitize Markdown HTML.`);let n=[...t.querySelectorAll(`[id]`)].map(e=>e.id),r=[...t.querySelectorAll(`h1, h2, h3, h4, h5, h6`)];return r.forEach((e,t)=>{if(e.id)return;let i=(e.textContent||``).trim().toLowerCase().replace(/\s+/gu,`-`).replace(/[^\p{L}\p{N}_-]/gu,``),a=[...n,...r.slice(0,t).map(e=>e.id)];e.id=[i,...rl(a.length,e=>`${i}-${e+1}`)].find(e=>!a.includes(e))||i}),t.innerHTML}function BI({event:e,renderedElement:t}){let n=e.composedPath().find(e=>A.instanceOf(e,HTMLAnchorElement))?.getAttribute(`href`),r=n?.startsWith(`#`)&&n.length>1?t?.querySelector(`#${CSS.escape(n.slice(1))}`):void 0;r&&(e.preventDefault(),t?.querySelectorAll(`details`).forEach(e=>{e.contains(r)&&(e.open=!0)}),t&&VI({target:r,container:t}))}function VI({target:e,container:t}){let n={},r=new ResizeObserver(()=>{e.scrollIntoView({behavior:`smooth`,block:`start`}),clearTimeout(n.id),n.id=setTimeout(()=>{r.disconnect()},100)});r.observe(t)}var HI=BT()({tagName:`vir-markdown`,styles:V`
        :host {
            display: flex;
            flex-direction: column;
        }
    `,state(){return{renderedElement:void 0,uploadedMarkdownString:void 0,sanitizedHtml:UT({async updateCallback(e){return zI(e)}}),lastStyleString:``}},render({inputs:e,state:t,updateState:n,host:r}){let i=e.allowDevDebug&&t.uploadedMarkdownString!=null?t.uploadedMarkdownString:e.markdownString;t.sanitizedHtml.update(i);let a=String(e.renderStyles||LI);return OM({maintainFirstStylesheet:!0,newStyles:a,oldStyles:t.lastStyleString,shadowRoot:r.shadowRoot})&&n({lastStyleString:a}),U`
            ${e.allowDevDebug?U`
                      <input
                          accept=".md,.markdown,text/markdown"
                          aria-label="Upload Markdown file"
                          type="file"
                          ${H(`change`,async e=>{let t=SD(e,HTMLInputElement).files?.item(0);t!=null&&n({uploadedMarkdownString:await t.text()})})}
                      />
                  `:void 0}
            ${sE(t.sanitizedHtml,U`
                    <${Y.assign({icon:jA})}></${Y}>
                `,e=>U`
                        <div
                            class=${PI}
                            ${H(`click`,e=>{BI({event:e,renderedElement:t.renderedElement})})}
                            ${tE(e=>{e instanceof HTMLElement&&n({renderedElement:e})})}
                        >
                            ${Jw(e)}
                        </div>
                    `,e=>U`
                        <${JA}>
                            ${Fe(`Failed to parse markdown content.`,e)}
                        </${JA}>
                    `)}
        `}}),UI={icons:{},sourceString:`Source`,pluralSourcesString:`Sources`,hideSources:!1};({...UI});var WI={...UI,processingString:`Processing`,currentlyExpanded:{},tableSortStates:{},sourceIcon:zA,viewOnPageIcon:dk,processingIcon:jA,expandSourcesOnPrint:!1,hideViewOnPageButtons:!1,isPhoneSize:!1,useDrawerForSources:!1,markdownStyles:LI,devDebug:!1,createViewOnPageString(e){return`View on page ${e}`},expandAllCards:!1,blockCardExpansion:!1,expandFirstCard:!1,useCardStyles:!1,hideCardTitles:!1},GI=jC({x1:-1,y1:-1,x2:-1,y2:-1}),KI=jC({type:zC(`source`),pageNumbers:B([B(-1)]),fileName:B(``),fileBoundingBoxes:B([B(GI)]),quote:B(``)});function qI(e){return Wc.isLengthAtLeast(il(e).filter(JI),1)}function JI(e){return!!(e&&(e.quote?.trim()||e.fileName||e.pageNumbers?.filter(A.isDefined).length))}var YI=BT()({tagName:`vir-source`,hostClasses:{"vir-source-phone-size"({inputs:e}){return!!e.options?.isPhoneSize}},events:{viewOnPageClick:OT()},cssVars:{"vir-source-background-color":K.colors[aD].background.value,"vir-source-borer-radius":q[`vira-form-radius`].value,"vir-source-header-color":K.colors[`vira-grey-foreground-header`].foreground.value,"vir-source-font-size":`14px`,"vir-source-phone-font-size":`14px`},styles({hostClasses:e,cssVars:t}){return V`
            ${OA} {
                background: ${t[`vir-source-background-color`].value};
                border-radius: ${t[`vir-source-borer-radius`].value};
                padding: 24px;
                display: flex;
                flex-direction: column;
                gap: 20px;
            }

            p {
                ${jO}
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
        `},render({inputs:e,dispatch:t,events:n}){let r=qI(e.sources);if(!r)return M;let i=Tl(WI,e.options);return U`
            <${OA}>
                <p class="header">
                    <${Y.assign({icon:i.sourceIcon,fitContainer:!0})}></${Y}>
                    <span>${i.pluralSourcesString}</span>
                </p>
                <div class="entries">
                    ${r.map(e=>{let r=!i.hideViewOnPageButtons&&e.fileName&&e.pageNumbers?.length?U`
                                      <${EA.assign({text:i.createViewOnPageString(e.pageNumbers[0]??1),icon:i.viewOnPageIcon,buttonEmphasis:Ok.Subtle,buttonSize:Ek.Small,color:J.Brand})}
                                          title=${e.fileName}
                                          ${H(`click`,()=>{t(new n.viewOnPageClick({detail:e}))})}
                                      ></${EA}>
                                  `:void 0,a=e.quote?.trim()||``,o=a?U`
                                  <p class="source-text">"${a}"</p>
                              `:e.fileName?U`
                                    <p class="source-text">${e.fileName}</p>
                                `:void 0;return o||r?U`
                                <div class="entry">${o} ${r}</div>
                            `:M})}
                </div>
            </${OA}>
        `}});function XI(e){return jC({type:zC(`icon`),iconKey:e?RC(Vl(e,e=>e)):``,strokeColor:B(``),fillColor:B(``),strokeWidth:B(UC(``,-1))})}var ZI=XI();function QI(e,{icons:t}){let n=t[e.iconKey];if(n)return NA(n,{"vira-icon-fill-color":e.fillColor||void 0,"vira-icon-stroke-color":e.strokeColor||void 0,"vira-icon-stroke-width":A.isString(e.strokeWidth)?e.strokeWidth:A.isNumber(e.strokeWidth)?Dl({value:e.strokeWidth,suffix:`px`}):void 0})}function $I(e){return t=>jC({type:zC(e),sectionTitle:B(``),sources:B([B(KI)]),...t})}var eL=jC({type:zC(`empty`)}),tL=$I(`inlineCode`)({code:``}),nL=$I(`tag`)({text:GC(``),useBigTag:B(!1),color:B(UC({custom:WC({backgroundColor:B(``),foregroundColor:B(``)})},{variant:RC(J)}))}),rL=function(e){return e.Faint=`faint`,e.Small=`small`,e.Bold=`bold`,e}({});function iL(e){return $I(`text`)({text:B(GC()),style:B(RC(rL)),icon:B(e)})}iL(ZI);function aL(e){let t=UC(iL(e),nL,eL);return jC({content:B(UC(t,[B(t)])),icon:B(e),sources:B([B(KI)])})}aL(ZI);function oL(e){return $I(`list`)({items:[aL(e)]})}oL(ZI);var sL=$I(`markdown`)({markdown:``}),cL=jC({type:zC(`processing`)}),lL=function(e){return e.Left=`left`,e.Right=`right`,e}({}),uL=function(e){return e.Horizontal=`horizontal`,e.Vertical=`vertical`,e}({});function dL(e){let t=iL(e),n=UC(t,tL,sL,nL,oL(e),eL,cL);return $I(`table`)({direction:RC(uL),style:B(RC(rL)),headers:[{key:``,text:B(t),hidden:B(!1),sortKey:B(``),disableSort:B(!1)}],entries:[{data:ew({keys:``,values:UC(B(n),[B(n)])}),sources:B([B(KI)])}],footerRows:B([{alignment:B(RC(lL)),cells:UC(B(n),[B(n)])}])})}dL(ZI);function fL({direction:e,headers:t,entries:n,footerRows:r}){return{type:`table`,direction:e,headers:t,entries:n,footerRows:r}}var pL=$I(`codeBlock`)({syntax:B(``),code:``});function mL(e){return $I(`collapsible`)({header:GC(),content:[UC(sL,pL,eL,e,tL,oL(e),cL,dL(e),nL,iL(e))]})}mL(ZI);var hL=$I(`copyCard`)({text:``,header:B(GC()),disableCopy:B(!1)});function gL(e){return $I(`title`)({text:B(GC()),icon:B(e)})}gL(ZI);function _L(e){return[mL(e),sL,pL,hL,eL,gL(e),e,tL,oL(e),cL,KI,dL(e),nL,iL(e)]}var vL=_L(ZI);[...vL];var Z=nl(vL,e=>({key:e.default.type,value:e.default.type}),{useRequired:!0}),yL=eu()(`source-expansion`),bL=function(e){return e.Ascending=`ascending`,e.Descending=`descending`,e}({}),xL=eu()(`table-sort`);function SL(e,t){return DL(e,Tl(WI,t),[])}function CL(e){if(e==null)return;if(!A.isString(e))return String(e);let t=e.trim();if(!t)return;let n=t.split(`
`);return n.flatMap((e,t)=>U`
            ${e}${t<n.length-1?U`
                      <br />
                  `:``}
        `)}function wL(e){return e?e.type===Z.text?e.text==null?``:String(e.text):e.type===Z.inlineCode?e.code:e.type===Z.tag?e.text==null?``:String(e.text):``:``}function TL({section:e,currentSort:t}){if(!t||e.direction!==uL.Horizontal)return e.entries;let n=e.headers.find(e=>e.key===t.columnKey);if(n?.disableSort)return e.entries;let r=n?.sortKey||t.columnKey;return e.entries.toSorted((e,n)=>{let i=il(e.data[r]).filter(A.isTruthy),a=il(n.data[r]).filter(A.isTruthy),o=i.map(e=>wL(e)).join(` `),s=a.map(e=>wL(e)).join(` `),c=Number(o),l=Number(s),u=isNaN(c)||isNaN(l)?o.localeCompare(s):c-l;return t.direction===bL.Ascending?u:-u})}var EL={icon(e,t){let n=QI(e,t);return n?U`
            <${Y.assign({icon:n})}></${Y}>
        `:M},codeBlock(e){return U`
            <pre>${e.code}</pre>
        `},copyCard(e){let t=e.text==null?``:String(e.text),n=e.header==null?``:String(e.header);return!t&&!n?void 0:U`
            <div class="copy-card-wrapper">
                <div class="copy-card-top">${n?U`
                  <h3 class="copy-card-header">${n}</h3>
              `:M}${e.disableCopy?M:U`
                  <${kM.assign({text:t})}></${kM}>
              `}</div>
                <div class="copy-card-body">${CL(t)}</div>
            </div>
        `},collapsible(e,t,n){return U`
            <${WA.assign({rawCollapsible:!0})}>
                <span slot=${WA.slotNames[`vira-collapsible-card-header`]}>
                    ${String(e.header)}
                </span>
                ${DL(e.content,t,[...n,`collapsible`])}
            </${WA}>
        `},empty(){},inlineCode(e){return U`
            <code>${e.code}</code>
        `},list(e,t,n){let r=tl(e.items,(e,r)=>{if(!e.icon&&!e.content)return;let i=[...n,r],a=il(e.content).filter(A.isTruthy),o=a.map((e,n)=>DL(e,t,[...i,`content`,n])),s=o.length?a.length>1?U`
                              <div class="list-item-content-column">${o}</div>
                          `:o:void 0,c=U`
                    ${e.icon?DL(e.icon,t,[...i,`icon`]):M}${s}
                `;return U`
                    <li
                        class=${Ww({"list-item-with-icon":!!e.icon})}
                    >
                        ${IL({content:c,options:t,rawKeyChain:i,rawSources:e.sources})}
                    </li>
                `},A.isTruthy);if(r.length)return U`
            <ul>
                ${r}
            </ul>
        `},markdown(e,t){return U`
            <${HI.assign({allowDevDebug:t.devDebug,markdownString:e.markdown,renderStyles:t.markdownStyles})}></${HI}>
        `},tag(e){let t=e.color&&`custom`in e.color&&(e.color.custom.backgroundColor||e.color.custom.foregroundColor)?V`
                      ${e.color.custom.backgroundColor?V`
                                ${Lj.cssVars[`vira-tag-background-color`].name}: ${j(e.color.custom.backgroundColor)};
                            `:V``}
                      ${e.color.custom.foregroundColor?V`
                                ${Lj.cssVars[`vira-tag-text-color`].name}: ${j(e.color.custom.foregroundColor)};
                            `:V``}
                  `:void 0,n=e.color&&`variant`in e.color?e.color.variant:void 0;return U`
            <${Lj.assign({text:e.text,color:t?J.Custom:n,size:e.useBigTag?Ek.Medium:Ek.Small,emphasis:Ok.Subtle})}
                style=${Gw(t)}
            ></${Lj}>
        `},processing(e,t){return U`
            <${Y.assign({icon:t.processingIcon})}></${Y}>
            <span>${t.processingString}...</span>
        `},source(e,t){return t.hideSources?M:U`
            <${YI.assign({options:t,sources:e})}></${YI}>
        `},table(e,t,n){let r=e.style?`text-style-${e.style}`:void 0;if(t.isPhoneSize&&e.direction===uL.Horizontal){let i=tl(e.headers,(e,r)=>{if(!e.hidden)return{key:e.key,headerIndex:r,renderedContent:e.text?DL(e.text,t,[...n,`headers`,r]):e.key}},A.isTruthy),a=e.entries.map((e,r)=>{let a=[...n,r],o=tl(i,n=>{let r=il(e.data[n.key]).filter(A.isTruthy);if(!r.length)return;let i=Array.from(Kw(tl(r,(e,r)=>DL(e,t,[...a,n.key,r]),A.isTruthy),U`
                                    <br />
                                `));return U`
                            <tr>
                                <th>${n.renderedContent}</th>
                                <td>${i}</td>
                            </tr>
                        `},A.isTruthy),s=qI(e.sources);return U`
                    <${OA} class="phone-table-card">
                        <table class="vertical phone-card-table" cellspacing="0" cellpadding="0">
                            <tbody>${o}</tbody>
                        </table>
                        ${s?.length?IL({content:U``,options:t,rawKeyChain:a,rawSources:s}):M}
                    </${OA}>
                `});return U`
                <div
                    class=${[`phone-table-cards`,r].filter(A.isTruthy).join(` `)}
                >
                    ${a}
                </div>
            `}let i=n.join(`.`),a=t.tableSortStates[i],o=e.direction===uL.Horizontal,s=TL({section:e,currentSort:a}),c=e.direction===uL.Horizontal?Gk.Vertical:Gk.Horizontal,{headerRow:l,rows:u}=Kk({headers:tl(e.headers,(e,r)=>{if(!e.hidden)return{key:e.key,content:e.text?DL(e.text,t,[...n,`headers`,r]):e.key}},A.isTruthy),originalData:s,dataMap(r,i){return Vl(r.data,(r,a)=>{let o=il(a).filter(A.isTruthy);if(o.length)return Array.from(Kw(tl(o,(a,o)=>{let s=`sources`in a?{sources:e.direction===uL.Vertical?void 0:a.sources}:{};return DL({...a,...s},t,[...n,i,r,o])},A.isTruthy),U`
                                <br />
                            `))})},options:{orientation:c}}),d=t.hideSources?[]:u.map(t=>{let n=t.cells.at(-1);return qI([...il(e.direction===uL.Vertical&&n?il(n.data?.data[n.key]).filter(A.isTruthy).flatMap(e=>`sources`in e?il(e.sources):[]):void 0),...il(t.data?.sources)])}),f=d.some(e=>!!e?.length),p=u[0]?.cells.length||0;return U`
            <table
                cellspacing="0"
                cellpadding="0"
                class=${Ww({vertical:e.direction===uL.Vertical,horizontal:e.direction===uL.Horizontal,"wide-table":e.direction===uL.Horizontal&&l?l.length>5:e.direction===uL.Vertical&&(u[0]?.cells.length??0)>5,...r?{[r]:!0}:{}})}
            >
                ${l?U`
                          <thead>
                              <tr>
                                  ${l.map(t=>{let n=a?.columnKey===t.key?a.direction:void 0,r=o&&!e.headers.find(e=>e.key===t.key)?.disableSort,s=n===bL.Ascending?FA:n===bL.Descending?PA:IA,c=r?U`
                                                <span
                                                    class=${Ww({"sort-icon":!0,"sort-icon-active":!!n})}
                                                >
                                                    <${Y.assign({icon:s})}></${Y}>
                                                </span>
                                            `:M;return U`
                                          <th
                                              class=${Ww({sortable:r})}
                                              ${r?H(`click`,e=>{let r=n==null?bL.Ascending:n===bL.Ascending?bL.Descending:void 0;SD(e,HTMLElement).dispatchEvent(new xL({detail:{tableKey:i,sort:r?{columnKey:Lc.isString(t.key),direction:r}:void 0}}))}):M}
                                          >
                                              <span class="th-content">
                                                  ${t.content}${c}
                                              </span>
                                          </th>
                                      `})}
                                  ${f?U`
                                            <th class="source-cell"></th>
                                        `:M}
                              </tr>
                          </thead>
                      `:M}
                <tbody>
                    ${u.map((r,i)=>{let a=[...n,i],o=d[i],s=r.cells.map((n,i)=>{let s=i===r.cells.length-1,c=e.direction===uL.Vertical&&i===0?`th`:`td`,l=U`
                                <${c}>${n.content}</${c}>
                            `;return o?.length&&s?U`
                                    ${l}
                                    <td class="source-cell">
                                        ${PL({content:``,options:t,rawKeyChain:a,rawSources:o})}
                                    </td>
                                `:l}),c=o?.length?U`
                                  <tr class="source-row">
                                      <td colspan=${s.length}>
                                          ${FL({options:t,rawKeyChain:a,rawSources:o})}
                                      </td>
                                  </tr>
                              `:M;return U`
                            <tr>
                                ${s}
                                ${f?U`
                                          <td class="source-cell"></td>
                                      `:M}
                            </tr>
                            ${c}
                        `})}
                </tbody>
                ${e.footerRows?.length?U`
                          <tfoot>
                              ${e.footerRows.map((e,r)=>{let i=il(e.cells);if(!i.length)return M;let a=e.alignment===lL.Right?p-i.length+1:0;return U`
                                      <tr>${i.map((e,i)=>{let o=i?0:a,s=o<1?void 0:o,c=e?DL(e,t,[...n,`footers`,r,i]):M;return U`
                                          <td
                                              colspan=${Gw(s)}
                                              class=${Ww({"right-aligned-footer-cell":!!s})}
                                          >
                                              ${c}
                                          </td>
                                      `})}</tr>
                                  `})}
                          </tfoot>
                      `:M}
            </table>
        `},title(e,t,n){let r=CL(e.text);if(r)return U`
            ${DL(e.icon,t,[...n,`icon`])}
            <h1 class="title-section-text-content">${r}</h1>
        `},text(e,t,n){let r=CL(e.text),i=e.style?`text-style-${e.style}`:void 0;if(r)return U`
            ${DL(e.icon,t,[...n,`icon`])}
            <span
                class=${[i,`text-section-text-content`].join(` `)}
            >
                ${r}
            </span>
        `}};function DL(e,t,n){return AL({data:e,options:t,keyChain:n,isTopSection:!1}).filter(A.isTruthy)}var OL=wl(Z,e=>[e,`section`].join(`-`)),kL=`structured-render-section`;function AL({data:e,options:t,keyChain:n,isTopSection:r}){if(!e)return[];if(A.isArray(e))return e.flatMap((e,i)=>AL({data:e,options:t,keyChain:[...n,i],isTopSection:r}));if(`type`in e){let i=`sectionTitle`in e&&n.length>0&&!(r&&n.at(-1)===0)&&e.sectionTitle||void 0,a=EL[e.type](e,t,n),o=`sources`in e&&e.sources||void 0,s=U`
            <div
                class=${Ww({"section-wrapper":!0,"top-section-wrapper":r,[OL[e.type]]:!0})}
                ${fE(kL)}
                ${fE(OL[e.type])}
            >
                ${IL({content:a,options:t,rawKeyChain:n,rawSources:o})}
            </div>
        `;return[i?U`
                      <h3>${i}</h3>
                  `:void 0,s]}if(`sections`in e){let r=AL({data:e.sections,options:t,keyChain:[...n,`sections`],isTopSection:!0}),i=e.cardTitleIcon&&!t.hideCardTitles?DL(e.cardTitleIcon,t,[...n,`cardTitleIcon`]):M,a=t.hideCardTitles?M:U`
                  <h2
                      slot=${WA.slotNames[`vira-collapsible-card-header`]}
                      class="card-title ${Ww({"card-title-with-icon":!!e.cardTitleIcon})}"
                  >
                      ${i}${e.cardTitle}
                  </h2>
              `;return[U`
                <${WA.assign({expandOnPrint:!0,rawCollapsible:!t.useCardStyles,blockExpansion:t.blockCardExpansion,hideHeader:t.hideCardTitles||!e.cardTitle,startExpanded:t.expandAllCards||t.expandFirstCard&&n.at(-1)===0})}
                    class=${Ww({"raw-collapsible-card":!t.useCardStyles})}
                >
                    ${a} ${r}
                </${WA}>
            `]}throw Hc.tsType(e).equals(),Error(`Unexpected structured render type: ${y(e)}`)}function jL(e){let t={},n=new ResizeObserver(r=>{e.scrollIntoView({block:`nearest`}),clearTimeout(t.id),r.some(e=>e.contentRect.height>=100)?n.disconnect():t.id=setTimeout(()=>{n.disconnect()},100)});n.observe(e)}function ML({options:e,rawKeyChain:t,rawSources:n}){if(!qI(n))return M;let r=NL(t),i=!!e.currentlyExpanded[r];return U`
        <${EA.assign({icon:e.sourceIcon,color:J.Plain,buttonEmphasis:Ok.Subtle,buttonSize:Ek.Small})}
            class="source-icon-button"
            ${H(`click`,e=>{let t=SD(e,HTMLElement);t.dispatchEvent(new yL({detail:{expanded:!i,key:r}}));let n=t.getRootNode(),a=n instanceof Document||n instanceof ShadowRoot?n.querySelector(`.collapsible-source-wrapper[data-source-key="${r}"]`):void 0;!i&&a&&jL(a)})}
        ></${EA}>
    `}function NL(e){return LL([...e,`source-icon`])}function PL({content:e,...t}){return U`
        <div class="source-content-wrapper">${e}${qI(t.rawSources)?U`
              <div class="source-icon-wrapper">${ML(t)}</div>
          `:M}</div>
    `}function FL({options:e,rawKeyChain:t,rawSources:n}){let r=qI(n);if(!r)return;let i=NL(t),a=!!e.currentlyExpanded[i],o=U`
        <${YI.assign({options:e,sources:r})}></${YI}>
    `;return e.useDrawerForSources?U`
            <${qA.assign({open:a,drawerTitle:e.pluralSourcesString})}
                ${H(qA.events.drawerClose,e=>{SD(e,HTMLElement).dispatchEvent(new yL({detail:{expanded:!1,key:i}}))})}
            >
                ${o}
            </${qA}>
        `:U`
        <${UA.assign({expanded:a,expandOnPrint:e.expandSourcesOnPrint})}
            class="collapsible-source-wrapper ${Ww({"expanded-source":a})}"
            data-source-key=${i}
        >
            <span
                slot=${UA.slotNames[`vira-collapsible-wrapper-header`]}
            ></span>
            ${o}
        </${UA}>
    `}function IL({content:e,options:t,rawKeyChain:n,rawSources:r}){return t.hideSources?U`
            <div class="source-content-wrapper">${e}</div>
        `:U`
        ${PL({content:e,options:t,rawKeyChain:n,rawSources:r})}
        ${FL({options:t,rawKeyChain:n,rawSources:r})}
    `}function LL(e){return[`key`,...e].join(`;`).replaceAll(` `,`_`).replaceAll(/[^\w;]/g,``)}var RL=V`
    .source-content-wrapper {
        display: flex;

        & > *:not(table):has(+ .source-icon-wrapper) {
            flex-grow: 1;
        }
    }

    .collapsible-source-wrapper {
        border: none;

        &:not(.expanded-source) {
            ${Fk}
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
`,zL=V`4px`,Q=BT()({tagName:`vir-structured-render`,state(){return{currentlyExpanded:{},tableSortStates:{},lastStyleString:``}},cssVars:{"vir-structured-render-h1-font-size":`24px`,"vir-structured-render-h2-font-size":`18px`,"vir-structured-render-h3-font-size":`16px`,"vir-structured-render-small-font-size":`12px`},hostClasses:{"vir-structured-render-phone-size"({inputs:e}){return!!e.options.isPhoneSize},"vir-structured-render-tablet-size"({inputs:e}){return!!e.options.isTabletSize}},styles({cssVars:e,hostClasses:t}){return V`
            :host {
                ${eD(K.colors[aD])}
            }

            ${Y} {
                flex-shrink: 0;
            }

            :host,
            .${j(PI)}.${j(PI)}.${j(PI)} {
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

                & ${Lj} {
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

            .text-style-${j(rL.Faint)}.text-style-${j(rL.Faint)}.text-style-${j(rL.Faint)}.text-style-${j(rL.Faint)} {
                color: ${K.colors[`vira-grey-foreground-non-body`].foreground.value};
            }
            .text-style-${j(rL.Bold)}.text-style-${j(rL.Bold)}.text-style-${j(rL.Bold)}.text-style-${j(rL.Bold)} {
                font-weight: bold;
            }
            .text-style-${j(rL.Small)}.text-style-${j(rL.Small)}.text-style-${j(rL.Small)}.text-style-${j(rL.Small)} {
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

                ${WA.cssVars[`vira-collapsible-card-content-gap`].name}: 8px;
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

            ${RL}

            .${j(PI)}.${j(PI)}.${j(PI)}.${j(PI)} {
                ul {
                    ${jO}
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
                    margin-right: ${zL};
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
                margin-right: ${zL};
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

                    & ${kM} {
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
        `},render({inputs:e,state:t,updateState:n,host:r}){let i=String(e.options.markdownStyles||LI);OM({maintainFirstStylesheet:!0,newStyles:i,oldStyles:t.lastStyleString,shadowRoot:r.shadowRoot})&&n({lastStyleString:i});let a=SL(e.data,{...e.options,devDebug:e.options.devDebug,currentlyExpanded:{...e.options.currentlyExpanded,...t.currentlyExpanded},tableSortStates:{...e.options.tableSortStates,...t.tableSortStates}});return U`
            <div
                ${H(yL,e=>{n({currentlyExpanded:{...t.currentlyExpanded,[e.detail.key]:e.detail.expanded}})})}
                ${H(xL,e=>{n({tableSortStates:{...t.tableSortStates,[e.detail.tableKey]:e.detail.sort}})})}
                class=${PI}
            >
                ${a}
            </div>
        `}}),BL=BT()({tagName:`vir-expandable-source`,state(){return{currentlyExpanded:{}}},styles:V`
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

        ${RL}
    `,render({inputs:e,state:t,updateState:n}){let r=Tl(WI,{...e.options,currentlyExpanded:{...e.options?.currentlyExpanded,...t.currentlyExpanded}});return U`
            <div
                ${H(yL,e=>{n({currentlyExpanded:{...t.currentlyExpanded,[e.detail.key]:e.detail.expanded}})})}
            >
                ${IL({content:U`
                        <slot></slot>
                    `,options:r,rawKeyChain:[`expandable-source`],rawSources:e.sources})}
            </div>
        `}});function VL(e){return nl(Wl(e),e=>({key:e.name,value:e}),{useRequired:!0})}var HL=2.835,UL={width:210*HL,height:297*HL},WL={top:10*HL,bottom:10*HL,left:12*HL,right:12*HL},GL={body:8,h1:15,h2:12,h3:10,small:6,code:7,source:6},KL;async function qL(){if(!KL){let{rgb:e}=await hl(async()=>{let{rgb:e}=await import(`./es-CiWKfk2s.js`);return{rgb:e}},__vite__mapDeps([0,1,2]));KL={black:e(0,0,0),gray:e(.4,.4,.4),lightGray:e(.85,.85,.85),faintGray:e(.5,.5,.5),codeBackground:e(.95,.95,.95),blue:e(0,0,.8),white:e(1,1,1),headerBackground:e(.97,.97,.98),tableBorder:e(.8,.8,.8)}}return KL}var JL=1.3,YL=class e{pdfDoc;fonts;contentWidth;contentX;pageHeaderHeight;getPageHeaderRenderer;currentPage;currentPageHeaderHeight;cursorY;constructor(e,t,{pageHeaderHeight:n,getPageHeaderRenderer:r}){this.pdfDoc=e,this.fonts=t,this.contentWidth=UL.width-WL.left-WL.right,this.contentX=WL.left,this.pageHeaderHeight=n,this.getPageHeaderRenderer=r,this.currentPageHeaderHeight=0,this.currentPage=this.createNewPage(),this.cursorY=this.getContentStartY()}static async create({pageHeader:t}={}){let{PDFDocument:n,StandardFonts:r}=await hl(async()=>{let{PDFDocument:e,StandardFonts:t}=await import(`./es-CiWKfk2s.js`);return{PDFDocument:e,StandardFonts:t}},__vite__mapDeps([0,1,2])),i=await n.create();tR.set(i,i.embedStandardFont(r.Symbol));let[a,o,s,c,l,u]=await Promise.all([i.embedFont(r.Helvetica),i.embedFont(r.HelveticaBold),i.embedFont(r.HelveticaOblique),i.embedFont(r.HelveticaBoldOblique),i.embedFont(r.Courier),i.embedFont(r.CourierBold)]),d={regular:a,bold:o,italic:s,boldItalic:c,mono:l,monoBold:u};return new e(i,d,{pageHeaderHeight:t?.height??0,getPageHeaderRenderer:t?await t.create({pdfDocument:i,fonts:d}):void 0})}getCursorY(){return this.cursorY}getPage(){return this.currentPage}lineHeight(e){return e*JL}ensureSpace(e){this.cursorY-e<WL.bottom&&this.newPage()}newPage(){this.currentPage=this.createNewPage(),this.cursorY=this.getContentStartY()}advanceCursor(e){this.cursorY-=e}async drawTextLine(e,{font:t,size:n,color:r,x:i,y:a}){let o=await qL(),s=i??this.contentX;for(let i of nR(e,t)){if(s>=this.currentPage.getWidth())break;this.currentPage.drawText(i.text,{x:s,y:a??this.cursorY-n,size:n,font:i.font,color:r??o.black}),s+=i.font.widthOfTextAtSize(i.text,n)}}async drawWrappedText(e,{font:t,size:n,color:r,x:i,maxWidth:a}){let o=a??this.contentWidth,s=i??this.contentX,c=QL({text:e,font:t,fontSize:n,maxWidth:o}),l=this.lineHeight(n),u=c.length*l;u<=this.getContentStartY()-WL.bottom&&this.ensureSpace(u);let d=0;for(let e of c)this.ensureSpace(l),await this.drawTextLine(e,{font:t,size:n,color:r,x:s}),this.advanceCursor(l),d+=l;return d}measureWrappedTextHeight(e,{font:t,size:n,maxWidth:r}){return QL({text:e,font:t,fontSize:n,maxWidth:r??this.contentWidth}).length*this.lineHeight(n)}async drawLine({x1:e,y1:t,x2:n,y2:r,thickness:i,color:a}){let o=await qL();this.currentPage.drawLine({start:{x:e,y:t},end:{x:n,y:r},thickness:i??.5,color:a??o.tableBorder})}drawRect({x:e,y:t,width:n,height:r,fillColor:i,borderColor:a,borderWidth:o}){this.currentPage.drawRectangle({x:e,y:t,width:n,height:r,...i?{color:i}:{},...a?{borderColor:a,borderWidth:o??.5}:{}})}async save(){return await this.pdfDoc.save()}createNewPage(){let e=this.pdfDoc.addPage([UL.width,UL.height]),t=this.pdfDoc.getPageCount(),n=this.getPageHeaderRenderer?.({pageNumber:t});return this.currentPageHeaderHeight=n?this.pageHeaderHeight:0,n?.({page:e,pageNumber:t,headerBounds:{x:this.contentX,y:this.getContentStartY(),width:this.contentWidth,height:this.currentPageHeaderHeight}}),e}getContentStartY(){return UL.height-WL.top-this.currentPageHeaderHeight}};function XL({columns:e,availableWidth:t,cellPadding:n,fontSize:r}){let i=e.map(e=>e.reduce((e,t)=>({minWidth:t.text.split(/\s+/).reduce((e,i)=>Math.max(e,eR(i,t.font,r)+n*2),e.minWidth),preferredWidth:Math.max(e.preferredWidth,eR(t.text,t.font,r)+n*2)}),{minWidth:n*2,preferredWidth:n*2})),a=i.reduce((e,{preferredWidth:t})=>e+t,0);if(a<=t)return i.map(({preferredWidth:e})=>e/a*t);let o=i.reduce((e,{minWidth:t})=>e+t,0);return o>=t?i.map(({minWidth:e})=>e/o*t):i.map(({minWidth:e,preferredWidth:n})=>e+(n-e)/(a-o)*(t-o))}function ZL({word:e,font:t,fontSize:n,maxWidth:r}){if(eR(e,t,n)<=r)return[e];let i=[];return Array.from(e).forEach(e=>{let a=i.length-1,o=i[a];o!=null&&eR(o+e,t,n)<=r?i[a]=o+e:i.push(e)}),i}function QL({text:e,font:t,fontSize:n,maxWidth:r}){if(!e)return[``];let i=e.split(`
`),a=[];return i.forEach(e=>{if(!e.trim()){a.push(``);return}let i=e.split(/\s+/).filter(A.isTruthy).flatMap(e=>ZL({word:e,font:t,fontSize:n,maxWidth:r})),o=``;i.forEach(e=>{let i=o?`${o} ${e}`:e;eR(i,t,n)>r&&o?(a.push(o),o=e):o=i}),o&&a.push(o)}),a.length?a:[``]}async function $L({cells:e,columnWidths:t,builder:n,cellPadding:r,isHeader:i,boldFirstCell:a,styleConfig:o}){let s=o.size,c=n.lineHeight(s),l=e.map((e,c)=>{let l=t[c]??60,u=i||a&&c===0?n.fonts.bold:o.font,d=l-r*2;return QL({text:e,font:u,fontSize:s,maxWidth:d})}),u=Math.max(1,...l.map(e=>e.length))*c+r*2;n.ensureSpace(u);let d=n.getCursorY(),f=d-u,p=n.contentX;i&&n.drawRect({x:n.contentX,y:f,width:n.contentWidth,height:u,fillColor:(await qL()).headerBackground});for(let[e,u]of l.entries()){let l=t[e]??60,f=i||a&&e===0?n.fonts.bold:o.font;for(let[e,t]of u.entries())await n.drawTextLine(t,{font:f,size:s,color:o.color,x:p+r,y:d-r-s-e*c});p+=l}await n.drawLine({x1:n.contentX,y1:f,x2:n.contentX+n.contentWidth,y2:f,color:(await qL()).tableBorder}),n.advanceCursor(u)}function eR(e,t,n){return nR(e,t).reduce((e,t)=>e+t.font.widthOfTextAtSize(t.text,n),0)}var tR=new WeakMap;function nR(e,t){let n=tR.get(t.doc),r=Array.from(e).map(e=>iR(t,e)?{text:e,font:t}:n&&iR(n,e)?{text:e,font:n}:{text:`?`,font:t}),i=r.flatMap((e,t)=>r[t-1]?.font===e.font?[]:[{index:t,font:e.font}]);return i.map((e,t)=>({text:r.slice(e.index,i[t+1]?.index??r.length).map(e=>e.text).join(``),font:e.font}))}var rR=new WeakMap;function iR(e,t){let n=rR.get(e),r=n??new Set(e.getCharacterSet());return n||rR.set(e,r),r.has(t.codePointAt(0)??NaN)}async function aR(e,t){await oR(NI.lexer(e),t)}async function oR(e,t){for(let n of e)await sR(n,t)}async function sR(e,t){if(e.type===`heading`){let n=e,r=fR(n.depth),i=t.lineHeight(r);t.ensureSpace(i+6),t.advanceCursor(3),await uR({segments:await cR(n.tokens,t,{bold:!0}),builder:t,fontSize:r,maxWidth:t.contentWidth}),t.advanceCursor(3)}else if(e.type===`paragraph`){let n=await cR(e.tokens,t,{}),r=n.filter(e=>e.isImage);if(r.length>0){for(let e of r)e.imageUrl&&await mR({url:e.imageUrl,altText:e.text,builder:t});let e=n.filter(e=>!e.isImage);e.length>0&&await uR({segments:e,builder:t,fontSize:GL.body,maxWidth:t.contentWidth})}else await uR({segments:n,builder:t,fontSize:GL.body,maxWidth:t.contentWidth});t.advanceCursor(3)}else if(e.type===`code`){let n=e,r=t.measureWrappedTextHeight(n.text,{font:t.fonts.mono,size:GL.code,maxWidth:t.contentWidth-16})+16;t.ensureSpace(Math.min(r,t.lineHeight(GL.code)*3)),t.drawRect({x:t.contentX,y:t.getCursorY()-r,width:t.contentWidth,height:r,fillColor:(await qL()).codeBackground});let i=t.getCursorY();t.advanceCursor(8),await t.drawWrappedText(n.text,{font:t.fonts.mono,size:GL.code,x:t.contentX+8,maxWidth:t.contentWidth-16});let a=i-t.getCursorY();a<r&&t.advanceCursor(r-a),t.advanceCursor(3)}else if(e.type===`blockquote`){let n=e,r=t.contentX,i=t.contentWidth;t.contentX=r+20,t.contentWidth=i-20;let a=t.getCursorY();await oR(n.tokens,t);let o=t.getCursorY(),s=a-o;t.drawRect({x:r+4,y:o,width:3,height:s,fillColor:(await qL()).lightGray}),t.contentX=r,t.contentWidth=i,t.advanceCursor(3)}else if(e.type===`list`){let n=e;for(let[e,r]of n.items.entries()){let i=n.ordered?`${(n.start||1)+e}.`:`•`,a=t.lineHeight(GL.body);t.ensureSpace(a),await t.drawTextLine(i,{font:t.fonts.regular,size:GL.body}),await uR({segments:await lR(r.tokens,t),builder:t,fontSize:GL.body,maxWidth:t.contentWidth-15,startX:t.contentX+15})}t.advanceCursor(3)}else if(e.type===`hr`)t.ensureSpace(6),t.advanceCursor(3),await t.drawLine({x1:t.contentX,y1:t.getCursorY(),x2:t.contentX+t.contentWidth,y2:t.getCursorY(),color:(await qL()).lightGray,thickness:1}),t.advanceCursor(3);else if(e.type===`table`)await pR(e,t),t.advanceCursor(3);else if(e.type===`html`){let n=e.text.replace(/<[^<>]*>/g,``).trim();n&&await t.drawWrappedText(n,{font:t.fonts.regular,size:GL.small,color:(await qL()).gray})}else e.type===`space`?t.advanceCursor(2):`text`in e&&typeof e.text==`string`&&e.text.trim()&&await t.drawWrappedText(e.text,{font:t.fonts.regular,size:GL.body})}async function cR(e,t,n){let r=[],i=await qL();for(let a of e)if(a.type===`text`){let e=a;r.push({text:e.text,font:dR(t,n),color:n.color??i.black}),e.tokens&&r.push(...await cR(e.tokens,t,n))}else if(a.type===`strong`)r.push(...await cR(a.tokens,t,{...n,bold:!0}));else if(a.type===`em`)r.push(...await cR(a.tokens,t,{...n,italic:!0}));else if(a.type===`codespan`)r.push({text:a.text,font:t.fonts.mono,color:n.color??i.black});else if(a.type===`link`)r.push(...await cR(a.tokens,t,{...n,color:i.blue}));else if(a.type===`image`){let e=a;r.push({text:e.text||e.title||`[image]`,font:t.fonts.regular,color:i.black,isImage:!0,imageUrl:e.href})}else a.type===`br`?r.push({text:`
`,font:dR(t,n),color:n.color??i.black}):a.type===`del`?r.push(...await cR(a.tokens,t,{...n,color:i.gray})):`text`in a&&typeof a.text==`string`&&r.push({text:a.text,font:dR(t,n),color:n.color??i.black});return r}async function lR(e,t){let n=[];for(let r of e)if(r.type===`text`||r.type===`paragraph`){let e=r;e.tokens?n.push(...await cR(e.tokens,t,{})):n.push({text:e.text,font:t.fonts.regular,color:(await qL()).black})}else`text`in r&&typeof r.text==`string`&&n.push({text:r.text,font:t.fonts.regular,color:(await qL()).black});return n}async function uR({segments:e,builder:t,fontSize:n,maxWidth:r,startX:i}){let a=i??t.contentX,o=t.lineHeight(n),s=a,c=[];e.forEach(e=>{e.isImage||e.text.split(/(\s+)/).forEach(t=>{t&&ZL({word:t,font:e.font,fontSize:n,maxWidth:r}).forEach(t=>{c.push({text:t,font:e.font,color:e.color})})})});let l=[],u=0;async function d(){if(l.length!==0){t.ensureSpace(o);for(let e of l)await t.drawTextLine(e.text,{font:e.font,size:n,color:e.color,x:e.x});t.advanceCursor(o),l=[],u=0,s=a}}for(let e of c){if(e.text===`
`){await d();continue}let t=eR(e.text,e.font,n);u+t>r&&l.length>0&&e.text.trim()&&await d(),l.push({...e,x:s+u}),u+=t}await d()}function dR(e,t){return t.code?e.fonts.mono:t.bold&&t.italic?e.fonts.boldItalic:t.bold?e.fonts.bold:t.italic?e.fonts.italic:e.fonts.regular}function fR(e){return e===1?GL.h1:e===2?GL.h2:e===3?GL.h3:GL.body}async function pR(e,t){let n=XL({columns:e.header.map((n,r)=>[{text:n.text,font:t.fonts.bold},...e.rows.map(e=>({text:e[r]?.text||``,font:t.fonts.regular}))]),availableWidth:t.contentWidth,cellPadding:2,fontSize:GL.body}),r={font:t.fonts.regular,size:GL.body,color:(await qL()).black};await $L({cells:e.header.map(e=>e.text),columnWidths:n,builder:t,cellPadding:2,isHeader:!0,styleConfig:r});for(let i of e.rows)await $L({cells:i.map(e=>e.text),columnWidths:n,builder:t,cellPadding:2,isHeader:!1,styleConfig:r})}async function mR({url:e,altText:t,builder:n}){try{let r=await fetch(e);if(!r.ok){await n.drawWrappedText(`[${t}]`,{font:n.fonts.italic,size:GL.body,color:(await qL()).gray});return}let i=r.headers.get(`content-type`)||``,a=await r.arrayBuffer(),o=new Uint8Array(a),s;if(i.includes(`png`))s=await n.pdfDoc.embedPng(o);else if(i.includes(`jpeg`)||i.includes(`jpg`))s=await n.pdfDoc.embedJpg(o);else try{s=await n.pdfDoc.embedPng(o)}catch{s=await n.pdfDoc.embedJpg(o)}let c=n.contentWidth,l=Math.min(c/s.width,300/s.height,1),u=s.width*l,d=s.height*l;n.ensureSpace(d+6),n.getPage().drawImage(s,{x:n.contentX,y:n.getCursorY()-d,width:u,height:d}),n.advanceCursor(d+3)}catch{await n.drawWrappedText(`[${t}]`,{font:n.fonts.italic,size:GL.body,color:(await qL()).gray})}}var hR={...wk,[J.Neutral]:xk.grey};async function gR(e,t,n){await(0,CR[e.type])(e,t,n)}function _R(e,t){return e?e.type===Z.text?e.text==null?``:String(e.text):e.type===Z.inlineCode?e.code:e.type===Z.tag||e.type===Z.title?e.text==null?``:String(e.text):e.type===Z.markdown?e.markdown:e.type===Z.list?e.items.map(e=>il(e.content).map(e=>_R(e,t)).join(` `)).join(`, `):``:``}async function vR(e,t){if(!e||!QE.isValidColorString(e))return t;let n=new QE(e).rgb,{rgb:r}=await hl(async()=>{let{rgb:e}=await import(`./es-CiWKfk2s.js`);return{rgb:e}},__vite__mapDeps([0,1,2]));return r(n.r/255,n.g/255,n.b/255)}function yR(e){if(A.isString(e))return e;if(e!=null&&!A.isNumber(e)&&`default`in e)return e.default}async function bR(e){let t=await qL(),n={backgroundColor:t.lightGray,foregroundColor:t.black};if(!e)return n;if(`custom`in e){let[t,r]=await Promise.all([vR(e.custom.backgroundColor,n.backgroundColor),vR(e.custom.foregroundColor,n.foregroundColor)]);return{backgroundColor:t,foregroundColor:r}}let r=hR[e.variant];if(!r)return n;let i=Ck[r][`on-self`][W.BodyText],[a,o]=await Promise.all([vR(yR(i.init.background),n.backgroundColor),vR(yR(i.init.foreground),n.foregroundColor)]);return{backgroundColor:a,foregroundColor:o}}async function xR(e,t,n){if(!JI(e))return;let r=e.pageNumbers?.filter(A.isDefined),i=r?.length?`p. ${r.join(`, `)}`:``,a=[e.fileName,i].filter(A.isTruthy).join(`, `);if(!a)return;let o=`${n.sourceString}: ${a}`;await t.drawWrappedText(o,{font:t.fonts.regular,size:GL.source,color:(await qL()).gray})}async function SR(e,t,n){if(e&&!n.hideSources)for(let r of e)r&&JI(r)&&await xR(r,t,n)}var CR={async title(e,t,n){if(e.text==null)return;let r=String(e.text);if(!r)return;let i=ER(e.icon,t,n);await t.drawWrappedText(r,{font:t.fonts.bold,size:GL.h1,x:i?t.contentX+i+4:void 0,maxWidth:i?t.contentWidth-i-4:void 0})},async copyCard(e,t){let n=e.text==null?``:String(e.text),r=e.header==null?``:String(e.header);(n||r)&&(r&&(await t.drawWrappedText(r,{font:t.fonts.bold,size:GL.body}),t.advanceCursor(4)),n&&await t.drawWrappedText(n,{font:t.fonts.regular,size:GL.body}))},async text(e,t,n){if(e.text==null)return;let r=String(e.text);if(!r)return;let i=ER(e.icon,t,n),a=await wR(e.style,t);await t.drawWrappedText(r,{font:a.font,size:a.size,color:a.color,x:i?t.contentX+i+4:void 0,maxWidth:i?t.contentWidth-i-4:void 0})},async tag(e,t){if(e.text==null)return;let n=String(e.text);if(!n)return;let r=e.useBigTag?GL.body:GL.small,i=t.lineHeight(r),a=QL({text:n,font:t.fonts.regular,fontSize:r,maxWidth:t.contentWidth-8}),o=a.reduce((e,n)=>Math.max(e,eR(n,t.fonts.regular,r)),0)+8,s=a.length*i+4,c=await bR(e.color);t.ensureSpace(s),t.drawRect({x:t.contentX,y:t.getCursorY()-s,width:o,height:s,fillColor:c.backgroundColor});for(let[e,n]of a.entries())await t.drawTextLine(n,{font:t.fonts.regular,size:r,color:c.foregroundColor,x:t.contentX+4,y:t.getCursorY()-s+2+(a.length-1-e)*i});t.advanceCursor(s+2)},async codeBlock(e,t){if(!e.code)return;let n=t.measureWrappedTextHeight(e.code,{font:t.fonts.mono,size:GL.code,maxWidth:t.contentWidth-16})+16;t.ensureSpace(Math.min(n,t.lineHeight(GL.code)*3)),t.drawRect({x:t.contentX,y:t.getCursorY()-n,width:t.contentWidth,height:n,fillColor:(await qL()).codeBackground});let r=t.getCursorY();t.advanceCursor(8),await t.drawWrappedText(e.code,{font:t.fonts.mono,size:GL.code,x:t.contentX+8,maxWidth:t.contentWidth-16});let i=r-t.getCursorY();i<n&&t.advanceCursor(n-i)},async inlineCode(e,t){e.code&&await t.drawWrappedText(e.code,{font:t.fonts.mono,size:GL.code})},async list(e,t,n){for(let r of e.items){let e=il(r.content).filter(A.isTruthy).map(e=>_R(e,n)).filter(A.isTruthy).join(` `);if(!e)continue;let i=t.lineHeight(GL.body);t.ensureSpace(i),ER(r.icon,t,n)||await t.drawTextLine(`•`,{font:t.fonts.regular,size:GL.body}),await t.drawWrappedText(e,{font:t.fonts.regular,size:GL.body,x:t.contentX+15,maxWidth:t.contentWidth-15}),await SR(r.sources,t,n)}},async table(e,t,n){let r=e.headers.filter(e=>!e.hidden);if(r.length===0||e.entries.length===0)return;let i=await wR(e.style,t);e.direction===uL.Horizontal?await DR({section:e,visibleHeaders:r,builder:t,options:n,styleConfig:i}):await OR({section:e,visibleHeaders:r,builder:t,options:n,styleConfig:i})},async markdown(e,t){e.markdown&&await aR(e.markdown,t)},async source(e,t,n){n.hideSources||await xR(e,t,n)},icon(e,t,n){ER(e,t,n)&&t.advanceCursor(t.lineHeight(GL.body))},async collapsible(e,t,n){e.header&&(await t.drawWrappedText(String(e.header),{font:t.fonts.bold,size:GL.body}),t.advanceCursor(4));let r=il(e.content).filter(A.isTruthy);for(let e of r)await gR(e,t,n),t.advanceCursor(3)},processing(){},empty(){}};async function wR(e,t){return e===rL.Bold?{font:t.fonts.bold,size:GL.body,color:(await qL()).black}:e===rL.Faint?{font:t.fonts.regular,size:GL.body,color:(await qL()).faintGray}:e===rL.Small?{font:t.fonts.regular,size:GL.small,color:(await qL()).black}:{font:t.fonts.regular,size:GL.body,color:(await qL()).black}}var TR=10;function ER(e,t,n){if(!e||!e.iconKey)return 0;let r=QI(e,n);if(!r)return 0;let i=wE(r.svgTemplate),a={"--vira-icon-stroke-color":e.strokeColor||`currentColor`,"--vira-icon-fill-color":e.fillColor||`none`},o=i.replace(/var\(--([^,)]+),([^)]+)\)/g,(e,t,n)=>a[`--${t.trim()}`]||n.trim()),s=t.lineHeight(GL.body);t.ensureSpace(s);try{return t.getPage().drawSvg(o,{x:t.contentX,y:t.getCursorY(),width:TR,height:TR}),TR}catch{return 0}}async function DR({section:e,visibleHeaders:t,builder:n,options:r,styleConfig:i}){let a=t.map(e=>e.text?_R(e.text,r):e.key),o=e.entries.map(e=>({entry:e,cells:t.map(t=>il(e.data[t.key]).filter(A.isTruthy).map(e=>_R(e,r)).filter(A.isTruthy).join(` `))})),s=XL({columns:a.map((e,t)=>[{text:e,font:n.fonts.bold},...o.map(({cells:e})=>({text:e[t]||``,font:i.font}))]),availableWidth:n.contentWidth,cellPadding:3,fontSize:i.size});await $L({cells:a,columnWidths:s,builder:n,cellPadding:3,isHeader:!0,styleConfig:i});for(let{entry:e,cells:t}of o)await $L({cells:t,columnWidths:s,builder:n,cellPadding:3,isHeader:!1,styleConfig:i}),await SR(e.sources,n,r);if(e.footerRows)for(let t of e.footerRows){let e=il(t.cells).filter(A.isTruthy).map(e=>_R(e,r)).filter(A.isTruthy).join(` `);if(e){let t=n.lineHeight(i.size);n.ensureSpace(t),await n.drawWrappedText(e,{font:n.fonts.bold,size:i.size,color:i.color})}}}async function OR({section:e,visibleHeaders:t,builder:n,options:r,styleConfig:i}){let a=n.contentWidth/(e.entries.length+1),o=rl(e.entries.length+1,()=>a);for(let a of t)await $L({cells:[a.text?_R(a.text,r):a.key,...e.entries.map(e=>il(e.data[a.key]).filter(A.isTruthy).map(e=>_R(e,r)).filter(A.isTruthy).join(` `))],columnWidths:o,builder:n,cellPadding:3,isHeader:!1,boldFirstCell:!0,styleConfig:i})}async function kR(e,t,n={}){let r=Tl(UI,n),i=await YL.create({pageHeader:n.pageHeader});return t&&i.pdfDoc.setTitle(t),await AR(e,i,r),await i.save()}async function AR(e,t,n){if(e){if(A.isArray(e))for(let[r,i]of e.entries())i&&(r>0&&t.advanceCursor(10),await AR(i,t,n));else if(`type`in e)await MR({section:e,builder:t,options:n,isFirstCardSection:!1});else if(`sections`in e)await jR(e,t,n);else throw Hc.tsType(e).equals(),Error(`Unexpected structured render type: ${y(e)}`)}}async function jR(e,t,n){if(e.cardTitle){let n=t.lineHeight(GL.h2);t.ensureSpace(n+6),await t.drawWrappedText(e.cardTitle,{font:t.fonts.bold,size:GL.h2}),t.advanceCursor(3),await t.drawLine({x1:t.contentX,y1:t.getCursorY(),x2:t.contentX+t.contentWidth,y2:t.getCursorY(),color:(await qL()).lightGray,thickness:1}),t.advanceCursor(3)}for(let[r,i]of e.sections.entries())i&&(r>0&&t.advanceCursor(6),await MR({section:i,builder:t,options:n,isFirstCardSection:r===0}))}async function MR({section:e,builder:t,options:n,isFirstCardSection:r}){if(`sectionTitle`in e&&e.sectionTitle&&!r){let n=t.lineHeight(GL.h3);t.ensureSpace(n+3),t.advanceCursor(3),await t.drawWrappedText(e.sectionTitle,{font:t.fonts.bold,size:GL.h3}),t.advanceCursor(4)}if(await gR(e,t,n),!n.hideSources&&`sources`in e&&e.sources){let r=e.sources.filter(e=>!!e&&JI(e));for(let e of r){let r=e.pageNumbers?.filter(A.isDefined),i=r?.length?`p. ${r.join(`, `)}`:``,a=[e.fileName,i].filter(A.isTruthy).join(`, `);a&&await t.drawWrappedText(`${n.sourceString}: ${a}`,{font:t.fonts.regular,size:GL.source,color:(await qL()).gray})}}}function NR(e){return e.toLowerCase().endsWith(`.pdf`)?e:`${e}.pdf`}async function PR(e,t,n){if(!we(b.Web))throw Error(`${PR.name} cannot run outside of a browser.`);let r=NR(t),i=await kR(e,t,n),a=new Blob([new Uint8Array(i)],{type:`application/pdf`}),o=URL.createObjectURL(a),s=globalThis.document.createElement(`a`);s.href=o,s.download=r,s.style.display=`none`,globalThis.document.body.append(s),s.click(),s.remove(),URL.revokeObjectURL(o)}var $=VL({LucideCircleExclamationPointIcon:RA,LucideCircleCheckIcon:LA,LucideStarIcon:VA}),FR=[{sections:[{type:Z.title,text:`Here is my title`}]},{cardTitle:`Frontend Performance`,cardTitleIcon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`},sections:[{type:Z.text,sectionTitle:`Overview`,text:`Frontend performance metrics collected from the last 30 days of production monitoring.`,sources:[{type:`source`,fileName:`performance-report-2026-02.pdf`,pageNumbers:[1,2],quote:`Metrics aggregated from real user monitoring (RUM) data across all production traffic.`}]},{type:Z.table,sectionTitle:`Core Web Vitals`,direction:uL.Horizontal,sources:[{type:`source`,fileName:`lighthouse-audit.json`,pageNumbers:[3],quote:`Core Web Vitals thresholds based on Chrome UX Report field data.`},{type:`source`,fileName:`web-vitals-spec.md`,quote:`Targets align with Google recommended thresholds for good user experience.`}],headers:[{key:`metric`},{key:`p50`},{key:`p95`},{key:`target`},{key:`status`}],entries:[{data:{metric:{type:Z.text,text:`Largest Contentful Paint`,style:rL.Bold},p50:{type:Z.inlineCode,code:`1.2s`},p95:{type:Z.inlineCode,code:`2.8s`},target:{type:Z.text,text:`< 2.5s`},status:{type:Z.tag,text:`Pass`,color:{variant:J.Positive}}}},{data:{metric:{type:Z.text,text:`First Input Delay`,style:rL.Bold},p50:{type:Z.inlineCode,code:`12ms`},p95:{type:Z.inlineCode,code:`85ms`},target:{type:Z.text,text:`< 100ms`},status:{type:Z.tag,text:`Pass`,color:{variant:J.Positive}}}},{data:{metric:{type:Z.text,text:`Cumulative Layout Shift`,style:rL.Bold},p50:{type:Z.inlineCode,code:`0.18`},p95:{type:Z.inlineCode,code:`0.32`},target:{type:Z.text,text:`< 0.1`},status:{type:Z.tag,text:`Fail`,color:{variant:J.Danger}}},sources:[{type:`source`,fileName:`cls-regression-analysis.pdf`,pageNumbers:[7],quote:`CLS spike correlated with hero image carousel added in v3.12.0. CLS spike correlated with hero image carousel added in v3.12.0. CLS spike correlated with hero image carousel added in v3.12.0.`}]},{data:{metric:{type:Z.text,text:`Time to First Byte`,style:rL.Bold},p50:{type:Z.inlineCode,code:`210ms`},p95:{type:Z.inlineCode,code:`480ms`},target:{type:Z.text,text:`< 600ms`},status:{type:Z.tag,text:`Pass`,color:{variant:J.Positive}}}}]},{type:Z.list,sectionTitle:`Recommendations`,items:[{content:{type:Z.text,text:`Fix layout shifts caused by dynamically loaded images. Fix layout shifts caused by dynamically loaded images. Fix layout shifts caused by dynamically loaded images. Fix layout shifts caused by dynamically loaded images. Fix layout shifts caused by dynamically loaded images. Fix layout shifts caused by dynamically loaded images. Fix layout shifts caused by dynamically loaded images. Fix layout shifts caused by dynamically loaded images. Fix layout shifts caused by dynamically loaded images. Fix layout shifts caused by dynamically loaded images. Fix layout shifts caused by dynamically loaded images. Fix layout shifts caused by dynamically loaded images.`},icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`red`},sources:[{type:`source`,fileName:`frontend-performance-review-2026-q1.pdf`,pageNumbers:[4],quote:`Layout shifts primarily caused by images without explicit dimensions.`},{type:`source`,fileName:`web-vitals-optimization-guide.md`,quote:`Lazy loading below-the-fold content reduces initial page weight and improves LCP.`}]},{icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`red`},content:{type:Z.text,text:`Add explicit width and height attributes to all image elements.`,sources:[{type:`source`,fileName:`cls-regression-analysis.pdf`,pageNumbers:[8],quote:`Missing width/height attributes on images are the primary contributor to layout shift.`}]}},{content:{type:Z.text,text:`Consider lazy loading below-the-fold content.`},sources:[{type:`source`,fileName:`frontend-performance-review-2026-q1.pdf`,pageNumbers:[4],quote:`Layout shifts primarily caused by images without explicit dimensions.`},{type:`source`,fileName:`web-vitals-optimization-guide.md`,quote:`Lazy loading below-the-fold content reduces initial page weight and improves LCP.`}]},{content:[{type:Z.text,text:`Optimize font loading strategy:`},{type:Z.tag,text:`High Priority`,color:{variant:J.Danger}},{type:Z.text,text:`Switch to font-display: swap and preload critical font files to eliminate render-blocking behavior.`}],icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`orange`},sources:[{type:`source`,fileName:`web-vitals-optimization-guide.md`,quote:`Render-blocking fonts add 200-500ms to FCP on slow connections.`}]}]},{type:Z.list,sectionTitle:`Action Items`,items:[{content:{type:Z.text,text:`Audit all hero images for missing dimensions. Audit all hero images for missing dimensions. Audit all hero images for missing dimensions. Audit all hero images for missing dimensions. Audit all hero images for missing dimensions. Audit all hero images for missing dimensions. Audit all hero images for missing dimensions. Audit all hero images for missing dimensions. Audit all hero images for missing dimensions. Audit all hero images for missing dimensions. Audit all hero images for missing dimensions. Audit all hero images for missing dimensions.`},icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`orange`}},{content:{type:Z.text,text:`Enable native lazy loading on below-the-fold images.`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}},{content:{type:Z.text,text:`Defer non-critical third-party scripts.`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}}]},fL({direction:uL.Vertical,headers:[{key:`age`,text:{type:Z.text,text:`Age`}},{key:`dateOfBirth`,text:{type:Z.text,text:`DoB`}},{key:`bloodPressure`,text:{type:Z.text,text:`Blood Pressure`}},{key:`bmi`,text:{type:Z.text,text:`BMI`}},{key:`heartRate`,text:{type:Z.text,text:`Heart Rate`}},{key:`oxygenSaturation`,text:{type:Z.text,text:`Oxygen Saturation`}},{key:`pain`,text:{type:Z.text,text:`Pain`}},{key:`language`,text:{type:Z.text,text:`Language`}},{key:`respiratory`,text:{type:Z.text,text:`Respiratory Rate`}},{key:`sex`,text:{type:Z.text,text:`Sex`}},{key:`temperature`,text:{type:Z.text,text:`Temperature`}},{key:`weight`,text:{type:Z.text,text:`Weight`}},{key:`height`,text:{type:Z.text,text:`Height`}},{key:`zipCode`,text:{type:Z.text,text:`Zip Code`}}],entries:[{data:{age:{type:Z.text,text:`72`,sources:[{type:Z.source,fileName:`intake-form.pdf`,pageNumbers:[1],quote:`Age: 72`}]},dateOfBirth:{type:Z.text,text:`01/15/1954`,sources:[{type:Z.source,fileName:`intake-form.pdf`,pageNumbers:[1],quote:`DOB: 01/15/1954`}]},bloodPressure:{type:Z.text,text:`130 / 85`,sources:[{type:Z.source,fileName:`vitals-chart.pdf`,pageNumbers:[2],quote:`BP: 130/85 mmHg`}]},bmi:{type:Z.text,text:`27.3`,sources:[{type:Z.source,fileName:`vitals-chart.pdf`,pageNumbers:[2],quote:`BMI: 27.3`}]},heartRate:{type:Z.text,text:`78 bpm`,sources:[{type:Z.source,fileName:`vitals-chart.pdf`,pageNumbers:[2],quote:`HR: 78 bpm`}]},height:{type:Z.text,text:`170 cm`},oxygenSaturation:{type:Z.text,text:`96%, on room air`,sources:[{type:Z.source,fileName:`vitals-chart.pdf`,pageNumbers:[2],quote:`SpO2: 96% on RA`}]},pain:{type:Z.text,text:`4/10`,sources:[{type:Z.source,fileName:`nursing-notes.pdf`,pageNumbers:[3],quote:`Pain score: 4/10`}]},language:{type:Z.text,text:`English`},respiratory:{type:Z.text,text:`18 breaths/min`,sources:[{type:Z.source,fileName:`vitals-chart.pdf`,pageNumbers:[2],quote:`RR: 18 breaths/min`}]},sex:{type:Z.text,text:`Male`},temperature:{type:Z.text,text:`98.6 °F`,sources:[{type:Z.source,fileName:`vitals-chart.pdf`,pageNumbers:[2],quote:`Temp: 98.6°F`}]},weight:{type:Z.text,text:`185 lbs`,sources:[{type:Z.source,fileName:`vitals-chart.pdf`,pageNumbers:[2],quote:`Weight: 185 lbs`}]},zipCode:{type:Z.text,text:`90210`,sources:[{type:Z.source,fileName:`intake-form.pdf`,pageNumbers:[1],quote:`Zip: 90210`}]}}}]})]},{cardTitle:`Backend API Health`,sections:[{type:Z.markdown,sectionTitle:`Status Summary`,sources:[{type:`source`,fileName:`uptime-monitor-export.csv`,quote:`Uptime percentages calculated from 5-minute health check intervals.`}],markdown:`All **12 services** are operational. Average uptime over the past 30 days: **99.97%**.

| Service | Uptime |
|---------|--------|
| Auth | 99.99% |
| Users | 99.98% |
| Notifications | 99.91% |
| Billing | 100% |`},{type:Z.table,sectionTitle:`Endpoint Latency (ms)`,direction:uL.Vertical,headers:[{key:`endpoint`},{key:`getUsers`},{key:`createUser`},{key:`getReport`},{key:`sendNotification`}],entries:[{data:{endpoint:{type:Z.text,text:`p50`},getUsers:{type:Z.inlineCode,code:`45`},createUser:{type:Z.inlineCode,code:`120`},getReport:{type:Z.inlineCode,code:`890`},sendNotification:{type:Z.inlineCode,code:`65`}}},{data:{endpoint:{type:Z.text,text:`p99`},getUsers:{type:Z.inlineCode,code:`180`},createUser:{type:Z.inlineCode,code:`450`},getReport:{type:Z.inlineCode,code:`3200`},sendNotification:{type:Z.inlineCode,code:`210`}}}]},{type:Z.codeBlock,sectionTitle:`Slow Query Sample`,syntax:`sql`,code:`SELECT r.id, r.title, r.created_at,
       u.name AS author_name,
       COUNT(c.id) AS comment_count
FROM reports r
JOIN users u ON u.id = r.author_id
LEFT JOIN comments c ON c.report_id = r.id
WHERE r.created_at > NOW() - INTERVAL '30 days'
GROUP BY r.id, r.title, r.created_at, u.name
ORDER BY r.created_at DESC
LIMIT 100;`},{type:Z.copyCard,sectionTitle:`On-Call Summary`,header:`Summary`,text:`All twelve services are healthy with average uptime of 99.97% over the past thirty days. The getReport endpoint exhibits high p99 latency driven by the slow query shown above; reducing the time window or adding an index on the created_at column should bring p99 back under one second.`}]},{cardTitle:`Deployment Pipeline`,sections:[{type:Z.text,sectionTitle:`Current State`,text:`The CI/CD pipeline is fully automated with staging and production environments.`,icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}},{type:Z.table,sectionTitle:`Recent Deployments`,direction:uL.Horizontal,sources:[{type:`source`,fileName:`ci-pipeline-logs.txt`,pageNumbers:[12,15,18,22],quote:`Deployment records extracted from CI/CD pipeline execution logs.`}],headers:[{key:`version`},{key:`environment`},{key:`date`},{key:`duration`},{key:`status`}],entries:[{data:{version:{type:Z.inlineCode,code:`v3.14.2`},environment:{type:Z.tag,text:`Production`,color:{variant:J.Positive}},date:{type:Z.text,text:`2026-02-28`},duration:{type:Z.text,text:`4m 22s`},status:{type:Z.tag,text:`Success`,color:{variant:J.Positive}}}},{data:{version:{type:Z.inlineCode,code:`v3.14.1`},environment:{type:Z.tag,text:`Production`,color:{variant:J.Positive}},date:{type:Z.text,text:`2026-02-25`},duration:{type:Z.text,text:`3m 58s`},status:{type:Z.tag,text:`Success`,color:{variant:J.Positive}}}},{data:{version:{type:Z.inlineCode,code:`v3.14.0`},environment:{type:Z.tag,text:`Staging`,color:{variant:J.Warning}},date:{type:Z.text,text:`2026-02-24`},duration:{type:Z.text,text:`5m 01s`},status:{type:Z.tag,text:`Rolled Back`,color:{variant:J.Danger}}}},{data:{version:{type:Z.inlineCode,code:`v3.13.9`},environment:{type:Z.tag,text:`Production`,color:{variant:J.Positive}},date:{type:Z.text,text:`2026-02-20`},duration:{type:Z.text,text:`4m 10s`},status:{type:Z.tag,text:`Success`,color:{variant:J.Positive}}}}]},{type:Z.list,sectionTitle:`Pipeline Steps`,items:[{content:{type:Z.text,text:`Lint and type check.`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}},{content:{type:Z.text,text:`Unit and integration tests.`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}},{content:{type:Z.text,text:`Build production bundle.`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}},{content:{type:Z.text,text:`Deploy to staging.`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}},{content:{type:Z.text,text:`E2E smoke tests.`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}},{content:{type:Z.text,text:`Promote to production.`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}}]},{type:Z.codeBlock,sectionTitle:`Pipeline Config Snippet`,syntax:`yaml`,code:`stages:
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
notify --channel ops --message "Rollback initiated"`}]},{type:Z.collapsible,header:`Environment Variables`,content:[{type:Z.table,direction:uL.Horizontal,headers:[{key:`variable`},{key:`staging`},{key:`production`}],entries:[{data:{variable:{type:Z.inlineCode,code:`NODE_ENV`},staging:{type:Z.tag,text:`staging`,color:{variant:J.Warning}},production:{type:Z.tag,text:`production`,color:{variant:J.Positive}}}},{data:{variable:{type:Z.inlineCode,code:`LOG_LEVEL`},staging:{type:Z.text,text:`debug`},production:{type:Z.text,text:`warn`}}}]}]},{type:Z.collapsible,header:`Post-Deploy Checklist`,content:[{type:Z.list,items:[{content:{type:Z.text,text:`Verify health check endpoints return 200.`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}},{content:{type:Z.text,text:`Confirm error rate stays below 0.1% threshold.`},icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`orange`}},{content:{type:Z.text,text:`Monitor p99 latency for 15 minutes.`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}}]}]}]}],IR=Ou({title:`Multi Card`,parent:DM,descriptionParagraphs:[`Multiple cards rendered together to demonstrate complex multi-card layouts.`],defineExamples({defineExample:e}){e({title:`three cards`,styles:V`
                :host {
                    max-width: 900px;
                }
            `,render(){return U`
                    <${Q.assign({data:FR,options:{icons:$,useCardStyles:!0}})}></${Q}>
                `}}),e({title:`three cards phone size`,styles:V`
                :host {
                    max-width: 400px;
                }
            `,render(){return U`
                    <${Q.assign({data:FR,options:{icons:$,useCardStyles:!0,isPhoneSize:!0,useDrawerForSources:!0}})}></${Q}>
                `}})}}),LR=Ou({title:`Block Expansion`,parent:DM,descriptionParagraphs:[`Cards rendered with blockCardExpansion enabled, which forces all sections expanded and disables toggling.`],defineExamples({defineExample:e}){e({title:`all sections locked open`,styles:V`
                :host {
                    max-width: 900px;
                }
            `,render(){return U`
                    <${Q.assign({data:FR,options:{icons:$,useCardStyles:!0,blockCardExpansion:!0}})}></${Q}>
                `}})}}),RR=Ou({title:`Dense Data`,parent:DM,descriptionParagraphs:[`A single card packed with many sections, large tables, lists, code blocks, and markdown to stress-test rendering.`],defineExamples({defineExample:e}){e({title:`comprehensive product analysis`,styles:V`
                :host {
                    max-width: 900px;
                }
            `,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:[{cardTitle:`Comprehensive Product Analysis`,sections:[{type:Z.text,sectionTitle:`Executive Summary`,text:`This analysis covers product adoption, feature usage, customer feedback, technical debt, and roadmap progress across all three product lines.`,style:rL.Bold},{type:Z.markdown,sectionTitle:`Adoption Trends`,markdown:`### Monthly Active Users

Growth has been **steady** across all tiers:

- **Free tier**: 14,200 MAU (+8% MoM)
- **Pro tier**: 3,800 MAU (+12% MoM)
- **Enterprise tier**: 420 MAU (+3% MoM)

### Retention

Day-7 retention: **68%** | Day-30 retention: **41%** | Day-90 retention: **28%**

> The largest drop-off occurs between day 7 and day 14, suggesting onboarding improvements could have significant impact.`},{type:Z.table,sectionTitle:`Feature Usage Matrix`,direction:uL.Horizontal,headers:[{key:`feature`},{key:`freeTier`},{key:`proTier`},{key:`enterpriseTier`},{key:`satisfaction`},{key:`trend`}],entries:[{data:{feature:{type:Z.text,text:`Dashboard`,style:rL.Bold},freeTier:{type:Z.text,text:`92%`},proTier:{type:Z.text,text:`97%`},enterpriseTier:{type:Z.text,text:`99%`},satisfaction:{type:Z.tag,text:`4.5 / 5`,color:{variant:J.Positive}},trend:{type:Z.tag,text:`Stable`,color:{variant:J.Positive}}}},{data:{feature:{type:Z.text,text:`Export (PDF/Image)`,style:rL.Bold},freeTier:{type:Z.text,text:`34%`},proTier:{type:Z.text,text:`78%`},enterpriseTier:{type:Z.text,text:`91%`},satisfaction:{type:Z.tag,text:`3.8 / 5`,color:{variant:J.Warning}},trend:{type:Z.tag,text:`Growing`,color:{variant:J.Positive}}}},{data:{feature:{type:Z.text,text:`API Access`,style:rL.Bold},freeTier:{type:Z.text,text:`5%`},proTier:{type:Z.text,text:`42%`},enterpriseTier:{type:Z.text,text:`88%`},satisfaction:{type:Z.tag,text:`4.1 / 5`,color:{variant:J.Positive}},trend:{type:Z.tag,text:`Growing`,color:{variant:J.Positive}}}},{data:{feature:{type:Z.text,text:`Collaboration`,style:rL.Bold},freeTier:{type:Z.text,text:`18%`},proTier:{type:Z.text,text:`61%`},enterpriseTier:{type:Z.text,text:`95%`},satisfaction:{type:Z.tag,text:`4.3 / 5`,color:{variant:J.Positive}},trend:{type:Z.tag,text:`Stable`,color:{variant:J.Positive}}}},{data:{feature:{type:Z.text,text:`Custom Themes`,style:rL.Bold},freeTier:{type:Z.text,text:`0%`},proTier:{type:Z.text,text:`29%`},enterpriseTier:{type:Z.text,text:`67%`},satisfaction:{type:Z.tag,text:`3.2 / 5`,color:{variant:J.Warning}},trend:{type:Z.tag,text:`Declining`,color:{variant:J.Danger}}}},{data:{feature:{type:Z.text,text:`Webhooks`,style:rL.Bold},freeTier:{type:Z.text,text:`0%`},proTier:{type:Z.text,text:`15%`},enterpriseTier:{type:Z.text,text:`72%`},satisfaction:{type:Z.tag,text:`4.0 / 5`,color:{variant:J.Positive}},trend:{type:Z.tag,text:`Growing`,color:{variant:J.Positive}}}}]},{type:Z.list,sectionTitle:`Customer Feedback Themes`,items:[{content:{type:Z.text,text:`Export quality needs improvement (mentioned 47 times).`},icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`orange`}},{content:{type:Z.text,text:`Dashboard customization is highly valued (mentioned 82 times).`},icon:{type:Z.icon,iconKey:$.Star.name,strokeColor:`gold`}},{content:{type:Z.text,text:`API documentation could be more complete (mentioned 31 times).`},icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`orange`}},{content:{type:Z.text,text:`Real-time collaboration is a top-requested feature (mentioned 64 times).`},icon:{type:Z.icon,iconKey:$.Star.name,strokeColor:`gold`}},{content:{type:Z.text,text:`Mobile experience needs significant work (mentioned 28 times).`},icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`red`}}]},{type:Z.codeBlock,sectionTitle:`Top API Usage Pattern`,syntax:`typescript`,code:`import {createClient} from '@product/sdk';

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
});`},{type:Z.table,sectionTitle:`Technical Debt Inventory`,direction:uL.Horizontal,headers:[{key:`item`},{key:`severity`},{key:`age`},{key:`effort`},{key:`impact`}],entries:[{data:{item:{type:Z.text,text:`Legacy auth middleware.`},severity:{type:Z.tag,text:`High`,color:{variant:J.Danger}},age:{type:Z.text,text:`18 months`},effort:{type:Z.text,text:`3 sprints`},impact:{type:Z.text,text:`Blocks SSO integration.`}}},{data:{item:{type:Z.text,text:`Untyped API responses.`},severity:{type:Z.tag,text:`Medium`,color:{variant:J.Warning}},age:{type:Z.text,text:`12 months`},effort:{type:Z.text,text:`2 sprints`},impact:{type:Z.text,text:`Frequent runtime errors.`}}},{data:{item:{type:Z.text,text:`Duplicated validation logic.`},severity:{type:Z.tag,text:`Medium`,color:{variant:J.Warning}},age:{type:Z.text,text:`9 months`},effort:{type:Z.text,text:`1 sprint`},impact:{type:Z.text,text:`Inconsistent error messages.`}}},{data:{item:{type:Z.text,text:`Missing database indexes.`},severity:{type:Z.tag,text:`High`,color:{variant:J.Danger}},age:{type:Z.text,text:`6 months`},effort:{type:Z.text,text:`0.5 sprint`},impact:{type:Z.text,text:`Slow report generation.`}}},{data:{item:{type:Z.text,text:`Outdated test fixtures.`},severity:{type:Z.tag,text:`Low`,color:{custom:{backgroundColor:`#e0e0e0`,foregroundColor:`#333`}}},age:{type:Z.text,text:`4 months`},effort:{type:Z.text,text:`1 sprint`},impact:{type:Z.text,text:`Reduced test reliability.`}}}]},{type:Z.markdown,sectionTitle:`Roadmap Progress`,markdown:`### Q1 2026 Goals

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
- Internationalization (i18n) support.`},{type:Z.list,sectionTitle:`Key Risks`,items:[{content:{type:Z.text,text:`SSO integration depends on legacy auth refactor completing first.`,style:rL.Bold},icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`red`}},{content:{type:Z.text,text:`Mobile app timeline may slip due to design resource constraints.`},icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`orange`}},{content:{type:Z.text,text:`API v3 design needs broader stakeholder input before implementation.`}},{content:{type:Z.text,text:`Real-time collaboration requires WebSocket infrastructure not yet provisioned.`},icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`orange`}}]},{type:Z.text,sectionTitle:`Prepared By`,text:`Product & Engineering Team, March 2026.`,style:rL.Faint}]}]})}></${Q}>
                `}})}}),zR=Ou({title:`Expand All`,parent:DM,descriptionParagraphs:[`Cards rendered with expandAllCards enabled, which starts all sections expanded but still allows toggling.`],defineExamples({defineExample:e}){e({title:`all sections start expanded`,styles:V`
                :host {
                    max-width: 900px;
                }
            `,render(){return U`
                    <${Q.assign({data:FR,options:{icons:$,useCardStyles:!0,expandAllCards:!0}})}></${Q}>
                `}})}}),BR=Ou({title:`Full Card`,parent:DM,descriptionParagraphs:[`Demos of VirStructuredRender with full StructuredRenderData (card arrays).`],defineExamples({defineExample:e}){e({title:`single card with many sections`,styles:V`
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
3. Bundle size has grown 18% since the last review.`},{type:Z.table,sectionTitle:`Module Metrics`,direction:uL.Horizontal,headers:[{key:`module`},{key:`coverage`},{key:`buildTime`},{key:`status`}],entries:[{data:{module:{type:Z.text,text:`Core`},coverage:{type:Z.inlineCode,code:`94%`},buildTime:{type:Z.text,text:`42s`},status:{type:Z.tag,text:`Healthy`,color:{variant:J.Positive}}}},{data:{module:{type:Z.text,text:`Rendering`},coverage:{type:Z.inlineCode,code:`88%`},buildTime:{type:Z.text,text:`28s`},status:{type:Z.tag,text:`Healthy`,color:{variant:J.Positive}}}},{data:{module:{type:Z.text,text:`Data Layer`},coverage:{type:Z.inlineCode,code:`71%`},buildTime:{type:Z.text,text:`1m 14s`},status:{type:Z.tag,text:`Needs Attention`,color:{variant:J.Warning}}}},{data:{module:{type:Z.text,text:`CLI Tools`},coverage:{type:Z.inlineCode,code:`82%`},buildTime:{type:Z.text,text:`19s`},status:{type:Z.tag,text:`Healthy`,color:{variant:J.Positive}}}}]},{type:Z.codeBlock,sectionTitle:`Sample Config`,syntax:`json`,code:JSON.stringify({project:`structured-render`,coverageThreshold:80,maxBuildTimeSeconds:180,modules:[`core`,`rendering`,`data-layer`,`cli-tools`]},null,4)},{type:Z.list,sectionTitle:`Action Items`,items:[{content:{type:Z.text,text:`Increase data layer test coverage to 80%.`},icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`orange`}},{content:{type:Z.text,text:`Investigate and fix flaky integration tests.`},icon:{type:Z.icon,iconKey:$.CircleExclamationPoint.name,strokeColor:`orange`}},{content:{type:Z.text,text:`Audit bundle size and remove unused dependencies.`}},{content:{type:Z.text,text:`Add missing JSDoc to public API functions.`}},{content:{type:Z.text,text:`Schedule quarterly security review.`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}}]},{type:Z.text,sectionTitle:`Next Review`,text:`Scheduled for Q3 2026.`,style:rL.Faint}]}]})}></${Q}>
                `}})}}),VR=Ou({title:`No Card Styles`,parent:DM,descriptionParagraphs:[`Cards rendered without card wrapper styles. Cards stack flush with thin borders between them.`],defineExamples({defineExample:e}){e({title:`flat card list`,styles:V`
                :host {
                    max-width: 900px;
                }
            `,render(){return U`
                    <${Q.assign({options:{icons:$},data:FR})}></${Q}>
                `}})}}),HR=Ou({title:`Examples`,parent:void 0,descriptionParagraphs:[`Examples of specific functionality.`]}),UR=Ou({title:`Download`,parent:HR,descriptionParagraphs:[`Demonstrates downloading structured render data as a PDF.`],defineExamples({defineExample:e}){e({title:`download`,state(){return{isLoading:!1,isError:!1}},render({state:e,updateState:t}){return U`
                    <${EA.assign({text:`Download`,isDisabled:e.isLoading,icon:e.isError?gk(sk,24):e.isLoading?jA:void 0})}
                        ${H(`click`,async()=>{t({isLoading:!0});try{await PR(FR,`structured-render-download.pdf`,{icons:$})}catch(e){Pl.error(`Failed to download PDF`,e),t({isError:!0})}finally{t({isLoading:!1})}})}
                    ></${EA}>
                `}})}});VL({LucideCircleCheckIcon:LA,LucideStarIcon:VA});var WR=[{sections:[{type:Z.title,text:`Structured Render Demo`}]},{cardTitle:`Example Structured Render`,sections:[{type:Z.text,sectionTitle:`Overview`,text:`This is an example of structured render data with multiple section types.`},{type:Z.markdown,sectionTitle:`Features`,markdown:`## Highlights

- **Fast** rendering
- Supports multiple output formats
- Flexible section composition`},{type:Z.codeBlock,sectionTitle:`Code Example`,syntax:`typescript`,code:`import {renderToPdf} from "structured-render";

const pdfBytes = await renderToPdf(data);`},{type:Z.table,sectionTitle:`Comparison`,direction:uL.Horizontal,headers:[{key:`feature`},{key:`status`}],entries:[{data:{feature:{type:Z.text,text:`Image Export`},status:{type:Z.tag,text:`Supported`}}},{data:{feature:{type:Z.text,text:`PDF Export`},status:{type:Z.tag,text:`Supported`}}}]},{type:Z.list,sectionTitle:`Quick Notes`,items:[{content:{type:Z.text,text:`Runs in Node.js`},icon:{type:Z.icon,iconKey:LA.name,strokeColor:`green`}},{content:{type:Z.text,text:`Outputs PNG`,style:rL.Small}},{content:[{type:Z.text,text:`Multiple output formats:`},{type:Z.tag,text:`PDF`,color:{variant:J.Positive}},{type:Z.text,text:`Generates high-quality vector PDF documents suitable for printing.`}],icon:{type:Z.icon,iconKey:LA.name,strokeColor:`green`}}]},{type:Z.icon,iconKey:VA.name,strokeColor:`yellow`}]}],GR=Ou({title:`Example Card Comparison`,parent:HR,descriptionParagraphs:[`Renders exampleCard for visual comparison against the PDF screenshot test output.`],defineExamples({defineExample:e}){e({title:`exampleCard`,styles:V`
                :host {
                    max-width: 900px;
                }
            `,render(){return U`
                    <${Q.assign({options:{icons:$},data:WR})}></${Q}>
                `}})}}),KR=Ou({title:`Expandable Source`,parent:HR,descriptionParagraphs:[`Demonstrates VirExpandableSource, a self-contained element that renders a source icon button which expands to reveal source details.`],defineExamples({defineExample:e}){e({title:`single source`,styles:V`
                :host {
                    max-width: 400px;
                }
            `,render(){return U`
                    <${BL.assign({sources:{type:Z.source,fileName:`example.pdf`,pageNumbers:[3],fileBoundingBoxes:null,quote:`This is a quoted passage from the source document.`}})}>
                        <span>Some content with a source</span>
                    </${BL}>
                `}}),e({title:`multiple sources`,styles:V`
                :host {
                    max-width: 400px;
                }
            `,render(){return U`
                    <${BL.assign({sources:[{type:Z.source,fileName:`report.pdf`,pageNumbers:[1,2],fileBoundingBoxes:null,quote:`First source quote.`},{type:Z.source,fileName:`notes.pdf`,pageNumbers:[5],fileBoundingBoxes:null,quote:`Second source quote.`}]})}>
                        <span>Content with multiple sources</span>
                    </${BL}>
                `}}),e({title:`without quote`,styles:V`
                :host {
                    max-width: 400px;
                }
            `,render(){return U`
                    <${BL.assign({sources:{type:Z.source,fileName:`data.csv`,pageNumbers:null,fileBoundingBoxes:null,quote:null}})}>
                        <span>Content with a file-only source</span>
                    </${BL}>
                `}})}}),qR=Ou({title:`Sections`,parent:void 0,descriptionParagraphs:[`All structured render section types.`]}),JR=Ou({title:`Code Block`,parent:qR,defineExamples({defineExample:e}){e({title:`basic`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.codeBlock,sectionTitle:`Code Block Example`,code:`const hello = "world";
console.log(hello);`,syntax:`typescript`}})}></${Q}>
                `}}),e({title:`no syntax`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.codeBlock,code:`plain text code block
with multiple lines`,syntax:null}})}></${Q}>
                `}})}}),YR=`This is a longer block of text that demonstrates how the copy card renders multi-line content. The copy button on the top right writes the full text to the clipboard and briefly flips its label to confirm the copy succeeded. Provide an optional header above to label the contents of the card.`,XR=[JR,Ou({title:`Copy Card`,parent:qR,defineExamples({defineExample:e}){e({title:`with header`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.copyCard,header:`Example Header`,text:YR}})}></${Q}>
                `}}),e({title:`without header`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.copyCard,text:`A short snippet of copyable text without a heading.`}})}></${Q}>
                `}}),e({title:`copy disabled`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.copyCard,header:`Read-only Block`,text:`This card hides the copy button.`,disableCopy:!0}})}></${Q}>
                `}})}}),Ou({title:`Empty`,parent:qR,defineExamples({defineExample:e}){e({title:`empty`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.empty}})}></${Q}>
                `}})}}),Ou({title:`Icon`,parent:qR,defineExamples({defineExample:e}){e({title:`basic`,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:{type:Z.icon,iconKey:$.Star.name}})}></${Q}>
                `}}),e({title:`colored stroke`,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:{type:Z.icon,iconKey:$.Star.name,strokeColor:`gold`}})}></${Q}>
                `}}),e({title:`colored fill`,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:{type:Z.icon,iconKey:$.CircleCheck.name,fillColor:`lime`}})}></${Q}>
                `}})}}),Ou({title:`Inline Code`,parent:qR,defineExamples({defineExample:e}){e({title:`basic`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.inlineCode,sectionTitle:`Inline Code Example`,code:`const x = 42;`}})}></${Q}>
                `}})}}),Ou({title:`List`,parent:qR,defineExamples({defineExample:e}){e({title:`basic`,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:{type:Z.list,sectionTitle:`List Example`,items:[{content:{type:Z.text,text:`First item`}},{content:{type:Z.text,text:`Second item`}},{content:{type:Z.text,text:`Third item`}}]}})}></${Q}>
                `}}),e({title:`with icons`,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:{type:Z.list,sectionTitle:`List with Icons`,items:[{content:{type:Z.text,text:`Completed task`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}},{content:{type:Z.text,text:`Another completed task`},icon:{type:Z.icon,iconKey:$.CircleCheck.name,strokeColor:`green`}}]}})}></${Q}>
                `}}),e({title:`with tags`,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:{type:Z.list,sectionTitle:`List with Tags`,items:[{content:{type:Z.tag,text:`Important`,color:{variant:J.Warning}}},{content:{type:Z.tag,text:`Info`}}]}})}></${Q}>
                `}})}}),Ou({title:`Markdown`,parent:qR,defineExamples({defineExample:e}){e({title:`basic`,render(){return U`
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

${rl(60,e=>`### Source ${e+6}\n\n**survey.pdf**, page 2\n\n> Filler note.\n\n`).join(``)}
</details>`}})}></${Q}>
                `}}),e({title:`with Markdown file upload`,render(){return U`
                    <${Q.assign({data:{type:Z.markdown,sectionTitle:`Markdown File Upload`,markdown:`## Upload a Markdown file

Choose a local \`.md\` file to replace this content.`},options:{icons:{},devDebug:!0,useCardStyles:!0}})}></${Q}>
                `}})}}),Ou({title:`Processing`,parent:qR,defineExamples({defineExample:e}){e({title:`basic`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.processing}})}></${Q}>
                `}})}}),Ou({title:`Source`,parent:qR,defineExamples({defineExample:e}){e({title:`with file name`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.source,fileName:`example.ts`,pageNumbers:null,fileBoundingBoxes:null,quote:null}})}></${Q}>
                `}}),e({title:`with quote`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.source,fileName:`document.pdf`,pageNumbers:[1,2],fileBoundingBoxes:null,quote:`This is the relevant quote from the source document.`}})}></${Q}>
                `}}),e({title:`with page numbers`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.source,fileName:`report.pdf`,pageNumbers:[5,10,15],fileBoundingBoxes:null,quote:null}})}></${Q}>
                `}})}}),Ou({title:`Table`,parent:qR,defineExamples({defineExample:e}){e({title:`horizontal`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.table,sectionTitle:`Horizontal Table`,direction:uL.Horizontal,headers:[{key:`name`},{key:`value`}],entries:[{data:{name:{type:Z.text,text:`Alpha`},value:{type:Z.text,text:`100`}}},{data:{name:{type:Z.text,text:`Beta`},value:{type:Z.text,text:`200`}}}]}})}></${Q}>
                `}}),e({title:`vertical`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.table,sectionTitle:`Vertical Table`,direction:uL.Vertical,headers:[{key:`feature`},{key:`status`}],entries:[{data:{feature:{type:Z.text,text:`Image Export`},status:{type:Z.tag,text:`Supported`}}},{data:{feature:{type:Z.text,text:`PDF Export`},status:{type:Z.tag,text:`Beta`}}}]}})}></${Q}>
                `}}),e({title:`horizontal table with phone size`,render(){return U`
                    <div
                        style=${V`
                            width: 400px;
                        `}
                    >
                        <${Q.assign({data:{type:Z.table,sectionTitle:`Horizontal Table (Phone)`,direction:uL.Horizontal,headers:[{key:`name`},{key:`value`},{key:`status`}],entries:[{data:{name:{type:Z.text,text:`Alpha`},value:{type:Z.text,text:`100`},status:{type:Z.tag,text:`Active`,color:{variant:J.Positive}}}},{data:{name:{type:Z.text,text:`Beta`},value:{type:Z.text,text:`200`},status:{type:Z.tag,text:`Inactive`,color:{variant:J.Warning}}}}]},options:{icons:{},useCardStyles:!0,isPhoneSize:!0,useDrawerForSources:!0}})}></${Q}>
                    </div>
                `}}),e({title:`with mixed cell types`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.table,sectionTitle:`Mixed Cell Types`,direction:uL.Horizontal,headers:[{key:`label`},{key:`detail`}],entries:[{data:{label:{type:Z.text,text:`Status`},detail:{type:Z.tag,text:`Active`,color:{variant:J.Positive}}}},{data:{label:{type:Z.text,text:`Version`},detail:{type:Z.inlineCode,code:`v1.0.0`}}}]}})}></${Q}>
                `}})}}),Ou({title:`Tag`,parent:qR,defineExamples({defineExample:e}){e({title:`basic`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.tag,sectionTitle:`Tag Example`,text:`Default Tag`}})}></${Q}>
                `}}),e({title:`custom colors`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.tag,text:`Custom Colors`,color:{custom:{backgroundColor:`#e74c3c`,foregroundColor:`#ffffff`}}}})}></${Q}>
                `}}),e({title:`big tag`,render(){return U`
                    <${Q.assign({options:{icons:{},useCardStyles:!0},data:{type:Z.tag,text:`Big Tag`,useBigTag:!0}})}></${Q}>
                `}})}}),Ou({title:`Text`,parent:qR,defineExamples({defineExample:e}){e({title:`basic`,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:{type:Z.text,sectionTitle:`Text Example`,text:`This is a simple text section.`}})}></${Q}>
                `}}),e({title:`bold`,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:{type:Z.text,text:`Bold text section.`,style:rL.Bold}})}></${Q}>
                `}}),e({title:`small`,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:{type:Z.text,text:`Small text section.`,style:rL.Small}})}></${Q}>
                `}}),e({title:`faint`,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:{type:Z.text,text:`Faint text section.`,style:rL.Faint}})}></${Q}>
                `}}),e({title:`with icon`,render(){return U`
                    <${Q.assign({options:{icons:$,useCardStyles:!0},data:{type:Z.text,text:`Text with icon.`,icon:{type:Z.icon,iconKey:$.Star.name,strokeColor:`gold`}}})}></${Q}>
                `}})}}),BR,IR,RR,LR,zR,VR,UR,GR,KR,DM,HR,qR];BT()({tagName:`vir-app`,styles:V`
        :host {
            display: flex;
            flex-grow: 1;
        }

        ${EM} {
            flex-grow: 1;
        }

        p {
            ${jO}
            text-align: center;
            font-size: 32px;
            font-weight: bold;
            padding: 0 8px;
            padding-bottom: 8px;
        }
    `,render(){return U`
            <${EM.assign({pages:XR,internalRouterConfig:{useInternalRouter:!0,basePath:`structured-render/demo`}})}>
                <p slot=${EM.slotNames[`element-book-app-nav-header`]}>
                    Structured
                    <br />
                    Render
                </p>
            </${EM}>
        `}});