var yN=Object.defineProperty,_N=Object.defineProperties;var wN=Object.getOwnPropertyDescriptors;var $l=Object.getOwnPropertySymbols;var Ov=Object.prototype.hasOwnProperty,Fv=Object.prototype.propertyIsEnumerable;var Rv=(t,n,e)=>n in t?yN(t,n,{enumerable:!0,configurable:!0,writable:!0,value:e}):t[n]=e,g=(t,n)=>{for(var e in n||={})Ov.call(n,e)&&Rv(t,e,n[e]);if($l)for(var e of $l(n))Fv.call(n,e)&&Rv(t,e,n[e]);return t},G=(t,n)=>_N(t,wN(n));var Zm=(t,n)=>{var e={};for(var i in t)Ov.call(t,i)&&n.indexOf(i)<0&&(e[i]=t[i]);if(t!=null&&$l)for(var i of $l(t))n.indexOf(i)<0&&Fv.call(t,i)&&(e[i]=t[i]);return e};var De=(t,n,e)=>new Promise((i,r)=>{var o=l=>{try{s(e.next(l))}catch(c){r(c)}},a=l=>{try{s(e.throw(l))}catch(c){r(c)}},s=l=>l.done?i(l.value):Promise.resolve(l.value).then(o,a);s((e=e.apply(t,n)).next())});var Ua=[null],Gl=[!1],Tr=1,xN=null,ot=Symbol("SIGNAL");function R(t){let n=Ua[0];return Ua[0]=t,n}function Wl(){return Ua[0]}var Wi={version:0,lastCleanEpoch:0,dirty:!1,producers:void 0,producersTail:void 0,consumers:void 0,consumersTail:void 0,recomputing:!1,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:"unknown",producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function ai(t){if(Gl[0])throw new Error("");let n=Ua[0];if(n===null)return;n.consumerOnSignalRead(t);let e=n.producersTail;if(e!==void 0&&e.producer===t)return;let i,r=n.recomputing;if(r&&(i=e!==void 0?e.nextProducer:n.producers,i!==void 0&&i.producer===t)){n.producersTail=i,i.lastReadVersion=t.version,i.knownValidAtEpoch=Tr;return}let o=t.consumersTail;if(o!==void 0&&o.consumer===n&&(!r||o.knownValidAtEpoch===Tr))return;let a=Io(n),s={producer:t,consumer:n,nextProducer:i,prevConsumer:void 0,knownValidAtEpoch:Tr,lastReadVersion:t.version,nextConsumer:void 0};n.producersTail=s,e!==void 0?e.nextProducer=s:n.producers=s,a&&jv(t,s)}function Pv(){Tr++}function qi(t){if(!(Io(t)&&!t.dirty)&&!(!t.dirty&&t.lastCleanEpoch===Tr)){if(!t.producerMustRecompute(t)&&!No(t)){Do(t);return}t.producerRecomputeValue(t),Do(t)}}function Xm(t){if(t.consumers===void 0)return;let n=Gl[0];Gl[0]=!0;try{for(let e=t.consumers;e!==void 0;e=e.nextConsumer){let i=e.consumer;i.dirty||SN(i)}}finally{Gl[0]=n}}function Jm(){return Ua[0]?.consumerAllowSignalWrites!==!1}function SN(t){t.dirty=!0,Xm(t),t.consumerMarkedDirty?.(t)}function Do(t){t.dirty=!1,t.lastCleanEpoch=Tr}function si(t){return t&&Lv(t),R(t)}function Lv(t){if(t.producersTail?.knownValidAtEpoch===Tr){let n=t.producers;for(;n!==void 0;)n.knownValidAtEpoch=null,n=n.nextProducer}t.producersTail=void 0,t.recomputing=!0}function Ki(t,n){R(n),t&&Vv(t)}function Vv(t){t.recomputing=!1;let n=t.producersTail,e=n!==void 0?n.nextProducer:t.producers;if(e!==void 0){if(Io(t))do e=ef(e);while(e!==void 0);n!==void 0?n.nextProducer=void 0:t.producers=void 0}}function No(t){for(let n=t.producers;n!==void 0;n=n.nextProducer){let e=n.producer,i=n.lastReadVersion;if(i!==e.version||(qi(e),i!==e.version))return!0}return!1}function Qi(t){if(Io(t)){let n=t.producers;for(;n!==void 0;)n=ef(n)}t.producers=void 0,t.producersTail=void 0,t.consumers=void 0,t.consumersTail=void 0}function jv(t,n){let e=t.consumersTail,i=Io(t);if(e!==void 0?(n.nextConsumer=e.nextConsumer,e.nextConsumer=n):(n.nextConsumer=void 0,t.consumers=n),n.prevConsumer=e,t.consumersTail=n,!i)for(let r=t.producers;r!==void 0;r=r.nextProducer)jv(r.producer,r)}function ef(t){let n=t.producer,e=t.nextProducer,i=t.nextConsumer,r=t.prevConsumer;if(t.nextConsumer=void 0,t.prevConsumer=void 0,i!==void 0?i.prevConsumer=r:n.consumersTail=r,r!==void 0)r.nextConsumer=i;else if(n.consumers=i,!Io(n)){let o=n.producers;for(;o!==void 0;)o=ef(o)}return e}function Io(t){return t.consumerIsAlwaysLive||t.consumers!==void 0}function Ha(t){xN?.(t)}function $a(t,n){return Object.is(t,n)}function Ga(t,n){let e=Object.create(CN);e.computation=t,n!==void 0&&(e.equal=n);let i=()=>{if(qi(e),ai(e),e.value===fn)throw e.error;return e.value};return i[ot]=e,Ha(e),i}var Ar=Symbol("UNSET"),Rr=Symbol("COMPUTING"),fn=Symbol("ERRORED"),CN=G(g({},Wi),{value:Ar,dirty:!0,error:null,equal:$a,kind:"computed",producerMustRecompute(t){return t.value===Ar||t.value===Rr},producerRecomputeValue(t){if(t.value===Rr)throw new Error("");let n=t.value;t.value=Rr;let e=si(t),i,r=!1;try{i=t.computation(),R(null),r=n!==Ar&&n!==fn&&i!==fn&&t.equal(n,i),t.error=null}catch(o){i=fn,t.error=o}finally{Ki(t,e)}if(r){t.value=n;return}t.value=i,t.version++}});function EN(){throw new Error}var Bv=EN;function zv(t){Bv(t)}function tf(t){Bv=t}var DN=null;function nf(t,n){let e=Object.create(ko);e.value=t,n!==void 0&&(e.equal=n);let i=()=>Uv(e);return i[ot]=e,Ha(e),[i,a=>Yi(e,a),a=>ql(e,a)]}function Uv(t){return ai(t),t.value}function Yi(t,n){Jm()||zv(t),t.equal(t.value,n)||(t.value=n,NN(t))}function ql(t,n){Jm()||zv(t),Yi(t,n(t.value))}var ko=G(g({},Wi),{equal:$a,value:void 0,kind:"signal"});function NN(t){t.version++,Pv(),Xm(t),DN?.(t)}var rf=G(g({},Wi),{consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,dirty:!0,kind:"effect"});function of(t){if(t.dirty=!1,t.version>0&&!No(t))return;t.version++;let n=si(t);try{t.cleanup(),t.fn()}finally{Ki(t,n)}}var af=[void 0];function Kl(){return af[0]}function Hn(t){let n=af[0];return af[0]=t,n}var Hv=Symbol("NotFound");function Mo(t){return t===Hv||t?.name==="\u0275NotFound"}function sf(t,n,e){let i=Object.create(IN);i.source=t,i.computation=n,e!=null&&(i.equal=e);let o=()=>{if(qi(i),ai(i),i.value===fn)throw i.error;return i.value};return o[ot]=i,Ha(i),o}function lf(t,n){qi(t),Yi(t,n),Do(t),t.error=null}function $v(t,n){if(qi(t),t.value===fn)throw t.error;ql(t,n),Do(t)}var IN=G(g({},Wi),{value:Ar,dirty:!0,error:null,equal:$a,kind:"linkedSignal",producerMustRecompute(t){return t.value===Ar||t.value===Rr},producerRecomputeValue(t){if(t.value===Rr)throw new Error("");let n=t.value;t.value=Rr;let e=si(t),i,r=!1;try{let o=t.source(),a=n!==Ar&&n!==fn,s=a?{source:t.sourceValue,value:n}:void 0;i=t.computation(o,s),t.sourceValue=o,R(null),r=a&&i!==fn&&t.equal(n,i),t.error=null}catch(o){i=fn,t.error=o}finally{Ki(t,e)}if(r){t.value=n;return}t.value=i,t.version++}});function Gv(t){let n=R(null);try{return t()}finally{R(n)}}function oe(t){return typeof t=="function"}function To(t){let e=t(i=>{Error.call(i),i.stack=new Error().stack});return e.prototype=Object.create(Error.prototype),e.prototype.constructor=e,e}var Ql=To(t=>function(e){t(this),this.message=e?`${e.length} errors occurred during unsubscription:
${e.map((i,r)=>`${r+1}) ${i.toString()}`).join(`
  `)}`:"",this.name="UnsubscriptionError",this.errors=e});function Or(t,n){if(t){let e=t.indexOf(n);0<=e&&t.splice(e,1)}}var ke=class t{constructor(n){this.initialTeardown=n,this.closed=!1,this._parentage=null,this._finalizers=null}unsubscribe(){let n;if(!this.closed){this.closed=!0;let{_parentage:e}=this;if(e)if(this._parentage=null,Array.isArray(e))for(let o of e)o.remove(this);else e.remove(this);let{initialTeardown:i}=this;if(oe(i))try{i()}catch(o){n=o instanceof Ql?o.errors:[o]}let{_finalizers:r}=this;if(r){this._finalizers=null;for(let o of r)try{Wv(o)}catch(a){n=n??[],a instanceof Ql?n=[...n,...a.errors]:n.push(a)}}if(n)throw new Ql(n)}}add(n){var e;if(n&&n!==this)if(this.closed)Wv(n);else{if(n instanceof t){if(n.closed||n._hasParent(this))return;n._addParent(this)}(this._finalizers=(e=this._finalizers)!==null&&e!==void 0?e:[]).push(n)}}_hasParent(n){let{_parentage:e}=this;return e===n||Array.isArray(e)&&e.includes(n)}_addParent(n){let{_parentage:e}=this;this._parentage=Array.isArray(e)?(e.push(n),e):e?[e,n]:n}_removeParent(n){let{_parentage:e}=this;e===n?this._parentage=null:Array.isArray(e)&&Or(e,n)}remove(n){let{_finalizers:e}=this;e&&Or(e,n),n instanceof t&&n._removeParent(this)}};ke.EMPTY=(()=>{let t=new ke;return t.closed=!0,t})();var cf=ke.EMPTY;function Yl(t){return t instanceof ke||t&&"closed"in t&&oe(t.remove)&&oe(t.add)&&oe(t.unsubscribe)}function Wv(t){oe(t)?t():t.unsubscribe()}var Sn={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var Ao={setTimeout(t,n,...e){let{delegate:i}=Ao;return i?.setTimeout?i.setTimeout(t,n,...e):setTimeout(t,n,...e)},clearTimeout(t){let{delegate:n}=Ao;return(n?.clearTimeout||clearTimeout)(t)},delegate:void 0};function Zl(t){Ao.setTimeout(()=>{let{onUnhandledError:n}=Sn;if(n)n(t);else throw t})}function li(){}var qv=df("C",void 0,void 0);function Kv(t){return df("E",void 0,t)}function Qv(t){return df("N",t,void 0)}function df(t,n,e){return{kind:t,value:n,error:e}}var Fr=null;function Ro(t){if(Sn.useDeprecatedSynchronousErrorHandling){let n=!Fr;if(n&&(Fr={errorThrown:!1,error:null}),t(),n){let{errorThrown:e,error:i}=Fr;if(Fr=null,e)throw i}}else t()}function Yv(t){Sn.useDeprecatedSynchronousErrorHandling&&Fr&&(Fr.errorThrown=!0,Fr.error=t)}var Pr=class extends ke{constructor(n){super(),this.isStopped=!1,n?(this.destination=n,Yl(n)&&n.add(this)):this.destination=TN}static create(n,e,i){return new ci(n,e,i)}next(n){this.isStopped?mf(Qv(n),this):this._next(n)}error(n){this.isStopped?mf(Kv(n),this):(this.isStopped=!0,this._error(n))}complete(){this.isStopped?mf(qv,this):(this.isStopped=!0,this._complete())}unsubscribe(){this.closed||(this.isStopped=!0,super.unsubscribe(),this.destination=null)}_next(n){this.destination.next(n)}_error(n){try{this.destination.error(n)}finally{this.unsubscribe()}}_complete(){try{this.destination.complete()}finally{this.unsubscribe()}}},kN=Function.prototype.bind;function uf(t,n){return kN.call(t,n)}var ff=class{constructor(n){this.partialObserver=n}next(n){let{partialObserver:e}=this;if(e.next)try{e.next(n)}catch(i){Xl(i)}}error(n){let{partialObserver:e}=this;if(e.error)try{e.error(n)}catch(i){Xl(i)}else Xl(n)}complete(){let{partialObserver:n}=this;if(n.complete)try{n.complete()}catch(e){Xl(e)}}},ci=class extends Pr{constructor(n,e,i){super();let r;if(oe(n)||!n)r={next:n??void 0,error:e??void 0,complete:i??void 0};else{let o;this&&Sn.useDeprecatedNextContext?(o=Object.create(n),o.unsubscribe=()=>this.unsubscribe(),r={next:n.next&&uf(n.next,o),error:n.error&&uf(n.error,o),complete:n.complete&&uf(n.complete,o)}):r=n}this.destination=new ff(r)}};function Xl(t){Sn.useDeprecatedSynchronousErrorHandling?Yv(t):Zl(t)}function MN(t){throw t}function mf(t,n){let{onStoppedNotification:e}=Sn;e&&Ao.setTimeout(()=>e(t,n))}var TN={closed:!0,next:li,error:MN,complete:li};var Oo=typeof Symbol=="function"&&Symbol.observable||"@@observable";function nn(t){return t}function Jl(...t){return pf(t)}function pf(t){return t.length===0?nn:t.length===1?t[0]:function(e){return t.reduce((i,r)=>r(i),e)}}var V=class t{constructor(n){n&&(this._subscribe=n)}lift(n){let e=new t;return e.source=this,e.operator=n,e}subscribe(n,e,i){let r=RN(n)?n:new ci(n,e,i);return Ro(()=>{let{operator:o,source:a}=this;r.add(o?o.call(r,a):a?this._subscribe(r):this._trySubscribe(r))}),r}_trySubscribe(n){try{return this._subscribe(n)}catch(e){n.error(e)}}forEach(n,e){return e=Zv(e),new e((i,r)=>{let o=new ci({next:a=>{try{n(a)}catch(s){r(s),o.unsubscribe()}},error:r,complete:i});this.subscribe(o)})}_subscribe(n){var e;return(e=this.source)===null||e===void 0?void 0:e.subscribe(n)}[Oo](){return this}pipe(...n){return pf(n)(this)}toPromise(n){return n=Zv(n),new n((e,i)=>{let r;this.subscribe(o=>r=o,o=>i(o),()=>e(r))})}};V.create=t=>new V(t);function Zv(t){var n;return(n=t??Sn.Promise)!==null&&n!==void 0?n:Promise}function AN(t){return t&&oe(t.next)&&oe(t.error)&&oe(t.complete)}function RN(t){return t&&t instanceof Pr||AN(t)&&Yl(t)}function ON(t){return oe(t?.lift)}function le(t){return n=>{if(ON(n))return n.lift(function(e){try{return t(e,this)}catch(i){this.error(i)}});throw new TypeError("Unable to lift unknown Observable type")}}function de(t,n,e,i,r){return new hf(t,n,e,i,r)}var hf=class extends Pr{constructor(n,e,i,r,o,a){super(n),this.onFinalize=o,this.shouldUnsubscribe=a,this._next=e?function(s){try{e(s)}catch(l){n.error(l)}}:super._next,this._error=r?function(s){try{r(s)}catch(l){n.error(l)}finally{this.unsubscribe()}}:super._error,this._complete=i?function(){try{i()}catch(s){n.error(s)}finally{this.unsubscribe()}}:super._complete}unsubscribe(){var n;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:e}=this;super.unsubscribe(),!e&&((n=this.onFinalize)===null||n===void 0||n.call(this))}}};var Xv=To(t=>function(){t(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"});var k=class extends V{constructor(){super(),this.closed=!1,this.currentObservers=null,this.observers=[],this.isStopped=!1,this.hasError=!1,this.thrownError=null}lift(n){let e=new ec(this,this);return e.operator=n,e}_throwIfClosed(){if(this.closed)throw new Xv}next(n){Ro(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let e of this.currentObservers)e.next(n)}})}error(n){Ro(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=!0,this.thrownError=n;let{observers:e}=this;for(;e.length;)e.shift().error(n)}})}complete(){Ro(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=!0;let{observers:n}=this;for(;n.length;)n.shift().complete()}})}unsubscribe(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null}get observed(){var n;return((n=this.observers)===null||n===void 0?void 0:n.length)>0}_trySubscribe(n){return this._throwIfClosed(),super._trySubscribe(n)}_subscribe(n){return this._throwIfClosed(),this._checkFinalizedStatuses(n),this._innerSubscribe(n)}_innerSubscribe(n){let{hasError:e,isStopped:i,observers:r}=this;return e||i?cf:(this.currentObservers=null,r.push(n),new ke(()=>{this.currentObservers=null,Or(r,n)}))}_checkFinalizedStatuses(n){let{hasError:e,thrownError:i,isStopped:r}=this;e?n.error(i):r&&n.complete()}asObservable(){let n=new V;return n.source=this,n}};k.create=(t,n)=>new ec(t,n);var ec=class extends k{constructor(n,e){super(),this.destination=n,this.source=e}next(n){var e,i;(i=(e=this.destination)===null||e===void 0?void 0:e.next)===null||i===void 0||i.call(e,n)}error(n){var e,i;(i=(e=this.destination)===null||e===void 0?void 0:e.error)===null||i===void 0||i.call(e,n)}complete(){var n,e;(e=(n=this.destination)===null||n===void 0?void 0:n.complete)===null||e===void 0||e.call(n)}_subscribe(n){var e,i;return(i=(e=this.source)===null||e===void 0?void 0:e.subscribe(n))!==null&&i!==void 0?i:cf}};var We=class extends k{constructor(n){super(),this._value=n}get value(){return this.getValue()}_subscribe(n){let e=super._subscribe(n);return!e.closed&&n.next(this._value),e}getValue(){let{hasError:n,thrownError:e,_value:i}=this;if(n)throw e;return this._throwIfClosed(),i}next(n){super.next(this._value=n)}};var Wa={now(){return(Wa.delegate||Date).now()},delegate:void 0};var tc=class extends k{constructor(n=1/0,e=1/0,i=Wa){super(),this._bufferSize=n,this._windowTime=e,this._timestampProvider=i,this._buffer=[],this._infiniteTimeWindow=!0,this._infiniteTimeWindow=e===1/0,this._bufferSize=Math.max(1,n),this._windowTime=Math.max(1,e)}next(n){let{isStopped:e,_buffer:i,_infiniteTimeWindow:r,_timestampProvider:o,_windowTime:a}=this;e||(i.push(n),!r&&i.push(o.now()+a)),this._trimBuffer(),super.next(n)}_subscribe(n){this._throwIfClosed(),this._trimBuffer();let e=this._innerSubscribe(n),{_infiniteTimeWindow:i,_buffer:r}=this,o=r.slice();for(let a=0;a<o.length&&!n.closed;a+=i?1:2)n.next(o[a]);return this._checkFinalizedStatuses(n),e}_trimBuffer(){let{_bufferSize:n,_timestampProvider:e,_buffer:i,_infiniteTimeWindow:r}=this,o=(r?1:2)*n;if(n<1/0&&o<i.length&&i.splice(0,i.length-o),!r){let a=e.now(),s=0;for(let l=1;l<i.length&&i[l]<=a;l+=2)s=l;s&&i.splice(0,s+1)}}};var nc=class extends ke{constructor(n,e){super()}schedule(n,e=0){return this}};var qa={setInterval(t,n,...e){let{delegate:i}=qa;return i?.setInterval?i.setInterval(t,n,...e):setInterval(t,n,...e)},clearInterval(t){let{delegate:n}=qa;return(n?.clearInterval||clearInterval)(t)},delegate:void 0};var ic=class extends nc{constructor(n,e){super(n,e),this.scheduler=n,this.work=e,this.pending=!1}schedule(n,e=0){var i;if(this.closed)return this;this.state=n;let r=this.id,o=this.scheduler;return r!=null&&(this.id=this.recycleAsyncId(o,r,e)),this.pending=!0,this.delay=e,this.id=(i=this.id)!==null&&i!==void 0?i:this.requestAsyncId(o,this.id,e),this}requestAsyncId(n,e,i=0){return qa.setInterval(n.flush.bind(n,this),i)}recycleAsyncId(n,e,i=0){if(i!=null&&this.delay===i&&this.pending===!1)return e;e!=null&&qa.clearInterval(e)}execute(n,e){if(this.closed)return new Error("executing a cancelled action");this.pending=!1;let i=this._execute(n,e);if(i)return i;this.pending===!1&&this.id!=null&&(this.id=this.recycleAsyncId(this.scheduler,this.id,null))}_execute(n,e){let i=!1,r;try{this.work(n)}catch(o){i=!0,r=o||new Error("Scheduled action threw falsy error")}if(i)return this.unsubscribe(),r}unsubscribe(){if(!this.closed){let{id:n,scheduler:e}=this,{actions:i}=e;this.work=this.state=this.scheduler=null,this.pending=!1,Or(i,this),n!=null&&(this.id=this.recycleAsyncId(e,n,null)),this.delay=null,super.unsubscribe()}}};var Fo=class t{constructor(n,e=t.now){this.schedulerActionCtor=n,this.now=e}schedule(n,e=0,i){return new this.schedulerActionCtor(this,n).schedule(i,e)}};Fo.now=Wa.now;var rc=class extends Fo{constructor(n,e=Fo.now){super(n,e),this.actions=[],this._active=!1}flush(n){let{actions:e}=this;if(this._active){e.push(n);return}let i;this._active=!0;do if(i=n.execute(n.state,n.delay))break;while(n=e.shift());if(this._active=!1,i){for(;n=e.shift();)n.unsubscribe();throw i}}};var di=new rc(ic),Jv=di;var at=new V(t=>t.complete());function oc(t){return t&&oe(t.schedule)}function gf(t){return t[t.length-1]}function ac(t){return oe(gf(t))?t.pop():void 0}function $n(t){return oc(gf(t))?t.pop():void 0}function ey(t,n){return typeof gf(t)=="number"?t.pop():n}function ny(t,n,e,i){function r(o){return o instanceof e?o:new e(function(a){a(o)})}return new(e||(e=Promise))(function(o,a){function s(d){try{c(i.next(d))}catch(u){a(u)}}function l(d){try{c(i.throw(d))}catch(u){a(u)}}function c(d){d.done?o(d.value):r(d.value).then(s,l)}c((i=i.apply(t,n||[])).next())})}function ty(t){var n=typeof Symbol=="function"&&Symbol.iterator,e=n&&t[n],i=0;if(e)return e.call(t);if(t&&typeof t.length=="number")return{next:function(){return t&&i>=t.length&&(t=void 0),{value:t&&t[i++],done:!t}}};throw new TypeError(n?"Object is not iterable.":"Symbol.iterator is not defined.")}function Lr(t){return this instanceof Lr?(this.v=t,this):new Lr(t)}function iy(t,n,e){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var i=e.apply(t,n||[]),r,o=[];return r=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),s("next"),s("throw"),s("return",a),r[Symbol.asyncIterator]=function(){return this},r;function a(f){return function(h){return Promise.resolve(h).then(f,u)}}function s(f,h){i[f]&&(r[f]=function(v){return new Promise(function(w,C){o.push([f,v,w,C])>1||l(f,v)})},h&&(r[f]=h(r[f])))}function l(f,h){try{c(i[f](h))}catch(v){p(o[0][3],v)}}function c(f){f.value instanceof Lr?Promise.resolve(f.value.v).then(d,u):p(o[0][2],f)}function d(f){l("next",f)}function u(f){l("throw",f)}function p(f,h){f(h),o.shift(),o.length&&l(o[0][0],o[0][1])}}function ry(t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var n=t[Symbol.asyncIterator],e;return n?n.call(t):(t=typeof ty=="function"?ty(t):t[Symbol.iterator](),e={},i("next"),i("throw"),i("return"),e[Symbol.asyncIterator]=function(){return this},e);function i(o){e[o]=t[o]&&function(a){return new Promise(function(s,l){a=t[o](a),r(s,l,a.done,a.value)})}}function r(o,a,s,l){Promise.resolve(l).then(function(c){o({value:c,done:s})},a)}}var sc=(t=>t&&typeof t.length=="number"&&typeof t!="function");function lc(t){return oe(t?.then)}function cc(t){return oe(t[Oo])}function dc(t){return Symbol.asyncIterator&&oe(t?.[Symbol.asyncIterator])}function uc(t){return new TypeError(`You provided ${t!==null&&typeof t=="object"?"an invalid object":`'${t}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`)}function FN(){return typeof Symbol!="function"||!Symbol.iterator?"@@iterator":Symbol.iterator}var mc=FN();function fc(t){return oe(t?.[mc])}function pc(t){return iy(this,arguments,function*(){let e=t.getReader();try{for(;;){let{value:i,done:r}=yield Lr(e.read());if(r)return yield Lr(void 0);yield yield Lr(i)}}finally{e.releaseLock()}})}function hc(t){return oe(t?.getReader)}function Pe(t){if(t instanceof V)return t;if(t!=null){if(cc(t))return PN(t);if(sc(t))return LN(t);if(lc(t))return VN(t);if(dc(t))return oy(t);if(fc(t))return jN(t);if(hc(t))return BN(t)}throw uc(t)}function PN(t){return new V(n=>{let e=t[Oo]();if(oe(e.subscribe))return e.subscribe(n);throw new TypeError("Provided object does not correctly implement Symbol.observable")})}function LN(t){return new V(n=>{for(let e=0;e<t.length&&!n.closed;e++)n.next(t[e]);n.complete()})}function VN(t){return new V(n=>{t.then(e=>{n.closed||(n.next(e),n.complete())},e=>n.error(e)).then(null,Zl)})}function jN(t){return new V(n=>{for(let e of t)if(n.next(e),n.closed)return;n.complete()})}function oy(t){return new V(n=>{zN(t,n).catch(e=>n.error(e))})}function BN(t){return oy(pc(t))}function zN(t,n){var e,i,r,o;return ny(this,void 0,void 0,function*(){try{for(e=ry(t);i=yield e.next(),!i.done;){let a=i.value;if(n.next(a),n.closed)return}}catch(a){r={error:a}}finally{try{i&&!i.done&&(o=e.return)&&(yield o.call(e))}finally{if(r)throw r.error}}n.complete()})}function Ht(t,n,e,i=0,r=!1){let o=n.schedule(function(){e(),r?t.add(this.schedule(null,i)):this.unsubscribe()},i);if(t.add(o),!r)return o}function gc(t,n=0){return le((e,i)=>{e.subscribe(de(i,r=>Ht(i,t,()=>i.next(r),n),()=>Ht(i,t,()=>i.complete(),n),r=>Ht(i,t,()=>i.error(r),n)))})}function bc(t,n=0){return le((e,i)=>{i.add(t.schedule(()=>e.subscribe(i),n))})}function ay(t,n){return Pe(t).pipe(bc(n),gc(n))}function sy(t,n){return Pe(t).pipe(bc(n),gc(n))}function ly(t,n){return new V(e=>{let i=0;return n.schedule(function(){i===t.length?e.complete():(e.next(t[i++]),e.closed||this.schedule())})})}function cy(t,n){return new V(e=>{let i;return Ht(e,n,()=>{i=t[mc](),Ht(e,n,()=>{let r,o;try{({value:r,done:o}=i.next())}catch(a){e.error(a);return}o?e.complete():e.next(r)},0,!0)}),()=>oe(i?.return)&&i.return()})}function vc(t,n){if(!t)throw new Error("Iterable cannot be null");return new V(e=>{Ht(e,n,()=>{let i=t[Symbol.asyncIterator]();Ht(e,n,()=>{i.next().then(r=>{r.done?e.complete():e.next(r.value)})},0,!0)})})}function dy(t,n){return vc(pc(t),n)}function uy(t,n){if(t!=null){if(cc(t))return ay(t,n);if(sc(t))return ly(t,n);if(lc(t))return sy(t,n);if(dc(t))return vc(t,n);if(fc(t))return cy(t,n);if(hc(t))return dy(t,n)}throw uc(t)}function Be(t,n){return n?uy(t,n):Pe(t)}function T(...t){let n=$n(t);return Be(t,n)}function Ka(t,n){let e=oe(t)?t:()=>t,i=r=>r.error(e());return new V(n?r=>n.schedule(i,0,r):i)}function yc(t){return!!t&&(t instanceof V||oe(t.lift)&&oe(t.subscribe))}var Vr=To(t=>function(){t(this),this.name="EmptyError",this.message="no elements in sequence"});function my(t){return t instanceof Date&&!isNaN(t)}function j(t,n){return le((e,i)=>{let r=0;e.subscribe(de(i,o=>{i.next(t.call(n,o,r++))}))})}var{isArray:UN}=Array;function HN(t,n){return UN(n)?t(...n):t(n)}function _c(t){return j(n=>HN(t,n))}var{isArray:$N}=Array,{getPrototypeOf:GN,prototype:WN,keys:qN}=Object;function wc(t){if(t.length===1){let n=t[0];if($N(n))return{args:n,keys:null};if(KN(n)){let e=qN(n);return{args:e.map(i=>n[i]),keys:e}}}return{args:t,keys:null}}function KN(t){return t&&typeof t=="object"&&GN(t)===WN}function xc(t,n){return t.reduce((e,i,r)=>(e[i]=n[r],e),{})}function jr(...t){let n=$n(t),e=ac(t),{args:i,keys:r}=wc(t);if(i.length===0)return Be([],n);let o=new V(QN(i,n,r?a=>xc(r,a):nn));return e?o.pipe(_c(e)):o}function QN(t,n,e=nn){return i=>{fy(n,()=>{let{length:r}=t,o=new Array(r),a=r,s=r;for(let l=0;l<r;l++)fy(n,()=>{let c=Be(t[l],n),d=!1;c.subscribe(de(i,u=>{o[l]=u,d||(d=!0,s--),s||i.next(e(o.slice()))},()=>{--a||i.complete()}))},i)},i)}}function fy(t,n,e){t?Ht(e,t,n):n()}function py(t,n,e,i,r,o,a,s){let l=[],c=0,d=0,u=!1,p=()=>{u&&!l.length&&!c&&n.complete()},f=v=>c<i?h(v):l.push(v),h=v=>{o&&n.next(v),c++;let w=!1;Pe(e(v,d++)).subscribe(de(n,C=>{r?.(C),o?f(C):n.next(C)},()=>{w=!0},void 0,()=>{if(w)try{for(c--;l.length&&c<i;){let C=l.shift();a?Ht(n,a,()=>h(C)):h(C)}p()}catch(C){n.error(C)}}))};return t.subscribe(de(n,f,()=>{u=!0,p()})),()=>{s?.()}}function mt(t,n,e=1/0){return oe(n)?mt((i,r)=>j((o,a)=>n(i,o,r,a))(Pe(t(i,r))),e):(typeof n=="number"&&(e=n),le((i,r)=>py(i,r,t,e)))}function Zi(t=1/0){return mt(nn,t)}function hy(){return Zi(1)}function Xi(...t){return hy()(Be(t,$n(t)))}function Qa(t){return new V(n=>{Pe(t()).subscribe(n)})}function Ya(...t){let n=ac(t),{args:e,keys:i}=wc(t),r=new V(o=>{let{length:a}=e;if(!a){o.complete();return}let s=new Array(a),l=a,c=a;for(let d=0;d<a;d++){let u=!1;Pe(e[d]).subscribe(de(o,p=>{u||(u=!0,c--),s[d]=p},()=>l--,void 0,()=>{(!l||!u)&&(c||o.next(i?xc(i,s):s),o.complete())}))}});return n?r.pipe(_c(n)):r}function ui(t=0,n,e=Jv){let i=-1;return n!=null&&(oc(n)?e=n:i=n),new V(r=>{let o=my(t)?+t-e.now():t;o<0&&(o=0);let a=0;return e.schedule(function(){r.closed||(r.next(a++),0<=i?this.schedule(void 0,i):r.complete())},o)})}function Za(t=0,n=di){return t<0&&(t=0),ui(t,t,n)}function Br(...t){let n=$n(t),e=ey(t,1/0),i=t;return i.length?i.length===1?Pe(i[0]):Zi(e)(Be(i,n)):at}var mi=new V(li);function xe(t,n){return le((e,i)=>{let r=0;e.subscribe(de(i,o=>t.call(n,o,r++)&&i.next(o)))})}function gy(t){return le((n,e)=>{let i=!1,r=null,o=null,a=!1,s=()=>{if(o?.unsubscribe(),o=null,i){i=!1;let c=r;r=null,e.next(c)}a&&e.complete()},l=()=>{o=null,a&&e.complete()};n.subscribe(de(e,c=>{i=!0,r=c,o||Pe(t(c)).subscribe(o=de(e,s,l))},()=>{a=!0,(!i||!o||o.closed)&&e.complete()}))})}function Sc(t,n=di){return gy(()=>ui(t,n))}function fi(t){return le((n,e)=>{let i=null,r=!1,o;i=n.subscribe(de(e,void 0,void 0,a=>{o=Pe(t(a,fi(t)(n))),i?(i.unsubscribe(),i=null,o.subscribe(e)):r=!0})),r&&(i.unsubscribe(),i=null,o.subscribe(e))})}function Ji(t,n){return oe(n)?mt(t,n,1):mt(t,1)}function Xa(t,n=di){return le((e,i)=>{let r=null,o=null,a=null,s=()=>{if(r){r.unsubscribe(),r=null;let c=o;o=null,i.next(c)}};function l(){let c=a+t,d=n.now();if(d<c){r=this.schedule(void 0,c-d),i.add(r);return}s()}e.subscribe(de(i,c=>{o=c,a=n.now(),r||(r=n.schedule(l,t),i.add(r))},()=>{s(),i.complete()},void 0,()=>{o=r=null}))})}function by(t){return le((n,e)=>{let i=!1;n.subscribe(de(e,r=>{i=!0,e.next(r)},()=>{i||e.next(t),e.complete()}))})}function et(t){return t<=0?()=>at:le((n,e)=>{let i=0;n.subscribe(de(e,r=>{++i<=t&&(e.next(r),t<=i&&e.complete())}))})}function vy(){return le((t,n)=>{t.subscribe(de(n,li))})}function pi(t){return j(()=>t)}function Po(t,n){return n?e=>Xi(n.pipe(et(1),vy()),e.pipe(Po(t))):mt((e,i)=>Pe(t(e,i)).pipe(et(1),pi(e)))}function bf(t,n=di){let e=ui(t,n);return Po(()=>e)}function zr(t,n=nn){return t=t??YN,le((e,i)=>{let r,o=!0;e.subscribe(de(i,a=>{let s=n(a);(o||!t(r,s))&&(o=!1,r=s,i.next(a))}))})}function YN(t,n){return t===n}function yy(t=ZN){return le((n,e)=>{let i=!1;n.subscribe(de(e,r=>{i=!0,e.next(r)},()=>i?e.complete():e.error(t())))})}function ZN(){return new Vr}function Ur(t){return le((n,e)=>{try{n.subscribe(e)}finally{e.add(t)}})}function hi(t,n){let e=arguments.length>=2;return i=>i.pipe(t?xe((r,o)=>t(r,o,i)):nn,et(1),e?by(n):yy(()=>new Vr))}function Cc(t){return t<=0?()=>at:le((n,e)=>{let i=[];n.subscribe(de(e,r=>{i.push(r),t<i.length&&i.shift()},()=>{for(let r of i)e.next(r);e.complete()},void 0,()=>{i=null}))})}function vf(){return le((t,n)=>{let e,i=!1;t.subscribe(de(n,r=>{let o=e;e=r,i&&n.next([o,r]),i=!0}))})}function Ja(t={}){let{connector:n=()=>new k,resetOnError:e=!0,resetOnComplete:i=!0,resetOnRefCountZero:r=!0}=t;return o=>{let a,s,l,c=0,d=!1,u=!1,p=()=>{s?.unsubscribe(),s=void 0},f=()=>{p(),a=l=void 0,d=u=!1},h=()=>{let v=a;f(),v?.unsubscribe()};return le((v,w)=>{c++,!u&&!d&&p();let C=l=l??n();w.add(()=>{c--,c===0&&!u&&!d&&(s=yf(h,r))}),C.subscribe(w),!a&&c>0&&(a=new ci({next:N=>C.next(N),error:N=>{u=!0,p(),s=yf(f,e,N),C.error(N)},complete:()=>{d=!0,p(),s=yf(f,i),C.complete()}}),Pe(v).subscribe(a))})(o)}}function yf(t,n,...e){if(n===!0){t();return}if(n===!1)return;let i=new ci({next:()=>{i.unsubscribe(),t()}});return Pe(n(...e)).subscribe(i)}function _f(t,n,e){let i,r=!1;return t&&typeof t=="object"?{bufferSize:i=1/0,windowTime:n=1/0,refCount:r=!1,scheduler:e}=t:i=t??1/0,Ja({connector:()=>new tc(i,n,e),resetOnError:!0,resetOnComplete:!1,resetOnRefCountZero:r})}function wf(t){return xe((n,e)=>t<=e)}function gi(...t){let n=$n(t);return le((e,i)=>{(n?Xi(t,e,n):Xi(t,e)).subscribe(i)})}function Ue(t,n){return le((e,i)=>{let r=null,o=0,a=!1,s=()=>a&&!r&&i.complete();e.subscribe(de(i,l=>{r?.unsubscribe();let c=0,d=o++;Pe(t(l,d)).subscribe(r=de(i,u=>i.next(n?n(l,u,d,c++):u),()=>{r=null,s()}))},()=>{a=!0,s()}))})}function He(t){return le((n,e)=>{Pe(t).subscribe(de(e,()=>e.complete(),li)),!e.closed&&n.subscribe(e)})}function At(t,n,e){let i=oe(t)||n||e?{next:t,error:n,complete:e}:t;return i?le((r,o)=>{var a;(a=i.subscribe)===null||a===void 0||a.call(i);let s=!0;r.subscribe(de(o,l=>{var c;(c=i.next)===null||c===void 0||c.call(i,l),o.next(l)},()=>{var l;s=!1,(l=i.complete)===null||l===void 0||l.call(i),o.complete()},l=>{var c;s=!1,(c=i.error)===null||c===void 0||c.call(i,l),o.error(l)},()=>{var l,c;s&&((l=i.unsubscribe)===null||l===void 0||l.call(i)),(c=i.finalize)===null||c===void 0||c.call(i)}))}):nn}var Lf="https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss",b=class extends Error{code;constructor(n,e){super($t(n,e)),this.code=n}};function XN(t){return`NG0${Math.abs(t)}`}function $t(t,n){return`${XN(t)}${n?": "+n:""}`}function Te(t){for(let n in t)if(t[n]===Te)return n;throw Error("")}function Ey(t,n){for(let e in n)Object.hasOwn(n,e)&&!Object.hasOwn(t,e)&&(t[e]=n[e])}function os(t){if(typeof t=="string")return t;if(Array.isArray(t))return`[${t.map(os).join(", ")}]`;if(t==null)return""+t;let n=t.overriddenName||t.name;if(n)return`${n}`;let e=t.toString();if(e==null)return""+e;let i=e.indexOf(`
`);return i>=0?e.slice(0,i):e}function Tc(t,n){return t?n?`${t} ${n}`:t:n||""}var JN=Te({__forward_ref__:Te});function ft(t){return t.__forward_ref__=ft,t}function Dt(t){return Vf(t)?t():t}function Vf(t){return typeof t=="function"&&Object.hasOwn(t,JN)&&t.__forward_ref__===ft}function O(t){return{token:t.token,providedIn:t.providedIn||null,factory:t.factory,value:void 0}}function ee(t){return{providers:t.providers||[],imports:t.imports||[]}}function as(t){return eI(t,Ac)}function jf(t){return as(t)!==null}function eI(t,n){return Object.hasOwn(t,n)&&t[n]||null}function tI(t){let n=t?.[Ac]??null;return n||null}function Sf(t){return t&&Object.hasOwn(t,Dc)?t[Dc]:null}var Ac=Te({\u0275prov:Te}),Dc=Te({\u0275inj:Te}),y=class{_desc;ngMetadataName="InjectionToken";\u0275prov;constructor(n,e){this._desc=n,this.\u0275prov=void 0,typeof e=="number"?this.__NG_ELEMENT_ID__=e:e!==void 0&&(this.\u0275prov=O({token:this,providedIn:e.providedIn||"root",factory:e.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function Bf(t){return t&&!!t.\u0275providers}var ss=Te({\u0275cmp:Te}),ls=Te({\u0275dir:Te}),zf=Te({\u0275pipe:Te}),Uf=Te({\u0275mod:Te}),ns=Te({\u0275fac:Te}),qr=Te({__NG_ELEMENT_ID__:Te}),_y=Te({__NG_ENV_ID__:Te});function Dy(t){return Oc(t,"@NgModule"),t[Uf]||null}function _i(t){return Oc(t,"@Component"),t[ss]||null}function Rc(t){return Oc(t,"@Directive"),t[ls]||null}function Ny(t){return Oc(t,"@Pipe"),t[zf]||null}function Oc(t,n){if(t==null)throw new b(-919,!1)}function jo(t){return typeof t=="string"?t:t==null?"":String(t)}var Iy=Te({ngErrorCode:Te}),nI=Te({ngErrorMessage:Te}),iI=Te({ngTokenPath:Te});function Hf(t,n){return ky("",-200,n)}function Fc(t,n){throw new b(-201,!1)}function ky(t,n,e){let i=new b(n,t);return i[Iy]=n,i[nI]=t,e&&(i[iI]=e),i}function rI(t){return t[Iy]}var Cf;function My(){return Cf}function Ft(t){let n=Cf;return Cf=t,n}function $f(t,n,e){let i=as(t);if(i&&i.providedIn=="root")return i.value===void 0?i.value=i.factory():i.value;if(e&8)return null;if(n!==void 0)return n;Fc(t,"")}var Lt=globalThis;var oI={},Hr=oI,aI="__NG_DI_FLAG__",Ef=class{injector;constructor(n){this.injector=n}retrieve(n,e){let i=$r(e)||0;try{return this.injector.get(n,i&8?null:Hr,i)}catch(r){if(Mo(r))return r;throw r}}};function sI(t,n=0){let e=Kl();if(e===void 0)throw new b(-203,!1);if(e===null)return $f(t,void 0,n);{let i=lI(n),r=e.retrieve(t,i);if(Mo(r)){if(i.optional)return null;throw r}return r}}function E(t,n=0){return(My()||sI)(Dt(t),n)}function m(t,n){return E(t,$r(n))}function $r(t){return typeof t>"u"||typeof t=="number"?t:0|(t.optional&&8)|(t.host&&1)|(t.self&&2)|(t.skipSelf&&4)}function lI(t){return{optional:!!(t&8),host:!!(t&1),self:!!(t&2),skipSelf:!!(t&4)}}function Df(t){let n=[];for(let e=0;e<t.length;e++){let i=Dt(t[e]);if(Array.isArray(i)){if(i.length===0)throw new b(900,!1);let r,o=0;for(let a=0;a<i.length;a++){let s=i[a],l=cI(s);typeof l=="number"?l===-1?r=s.token:o|=l:r=s}n.push(E(r,o))}else n.push(E(i))}return n}function cI(t){return t[aI]}function tr(t,n){let e=Object.hasOwn(t,ns);return e?t[ns]:null}function Ty(t,n,e){if(t.length!==n.length)return!1;for(let i=0;i<t.length;i++){let r=t[i],o=n[i];if(e&&(r=e(r),o=e(o)),o!==r)return!1}return!0}function Ay(t){return t.flat(Number.POSITIVE_INFINITY)}function Pc(t,n){t.forEach(e=>Array.isArray(e)?Pc(e,n):n(e))}function Gf(t,n,e){n>=t.length?t.push(e):t.splice(n,0,e)}function cs(t,n){return n>=t.length-1?t.pop():t.splice(n,1)[0]}function Ry(t,n){let e=[];for(let i=0;i<t;i++)e.push(n);return e}function Oy(t,n,e,i){let r=t.length;if(r==n)t.push(e,i);else if(r===1)t.push(i,t[0]),t[0]=e;else{for(r--,t.push(t[r-1],t[r]);r>n;){let o=r-2;t[r]=t[o],r--}t[n]=e,t[n+1]=i}}function Lc(t,n,e){let i=Bo(t,n);return i>=0?t[i|1]=e:(i=~i,Oy(t,i,n,e)),i}function Vc(t,n){let e=Bo(t,n);if(e>=0)return t[e|1]}function Bo(t,n){return dI(t,n,1)}function dI(t,n,e){let i=0,r=t.length>>e;for(;r!==i;){let o=i+(r-i>>1),a=t[o<<e];if(n===a)return o<<e;a>n?r=o:i=o+1}return~(r<<e)}var ir={},Rt=[],rr=new y(""),Wf=new y("",-1),qf=new y(""),Vo=class{get(n,e=Hr){if(e===Hr){let r=ky("",-201);throw r.name="\u0275NotFound",r}return e}};function En(t){return{\u0275providers:t}}function jc(...t){return{\u0275providers:Kf(!0,t),\u0275fromNgModule:!0}}function Kf(t,...n){let e=[],i=new Set,r,o=a=>{e.push(a)};return Pc(n,a=>{let s=a;Nc(s,o,[],i)&&(r||=[],r.push(s))}),r!==void 0&&Fy(r,o),e}function Fy(t,n){for(let e=0;e<t.length;e++){let{ngModule:i,providers:r}=t[e];Qf(r,o=>{n(o,i)})}}function Nc(t,n,e,i){if(t=Dt(t),!t)return!1;let r=null,o=Sf(t),a=!o&&_i(t);if(!o&&!a){let l=t.ngModule;if(o=Sf(l),o)r=l;else return!1}else{if(a&&!a.standalone)return!1;r=t}let s=i.has(r);if(a){if(s)return!1;if(i.add(r),a.dependencies){let l=typeof a.dependencies=="function"?a.dependencies():a.dependencies;for(let c of l)Nc(c,n,e,i)}}else if(o){if(o.imports!=null&&!s){i.add(r);let c;Pc(o.imports,d=>{Nc(d,n,e,i)&&(c||=[],c.push(d))}),c!==void 0&&Fy(c,n)}if(!s){let c=tr(r)||(()=>new r);n({provide:r,useFactory:c,deps:Rt},r),n({provide:qf,useValue:r,multi:!0},r),n({provide:rr,useValue:()=>E(r),multi:!0},r)}let l=o.providers;if(l!=null&&!s){let c=t;Qf(l,d=>{n(d,c)})}}else return!1;return r!==t&&t.providers!==void 0}function Qf(t,n){for(let e of t)Bf(e)&&(e=e.\u0275providers),Array.isArray(e)?Qf(e,n):n(e)}var uI=Te({provide:String,useValue:Te});function Py(t){return t!==null&&typeof t=="object"&&uI in t}function mI(t){return!!(t&&t.useExisting)}function fI(t){return!!(t&&t.useFactory)}function Gr(t){return typeof t=="function"}function Ly(t){return!!t.useClass}var ds=new y(""),Ec={},wy={},xf;function zo(){return xf===void 0&&(xf=new Vo),xf}var Xe=class{},Wr=class extends Xe{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(n,e,i,r){super(),this.parent=e,this.source=i,this.scopes=r,If(n,a=>this.processProvider(a)),this.records.set(Wf,Lo(void 0,this)),r.has("environment")&&this.records.set(Xe,Lo(void 0,this));let o=this.records.get(ds);o!=null&&typeof o.value=="string"&&this.scopes.add(o.value),this.injectorDefTypes=new Set(this.get(qf,Rt,{self:!0}))}retrieve(n,e){let i=$r(e)||0;try{return this.get(n,Hr,i)}catch(r){if(Mo(r))return r;throw r}}destroy(){es(this),this._destroyed=!0;let n=R(null);try{for(let i of this._ngOnDestroyHooks)i.ngOnDestroy();let e=this._onDestroyHooks;this._onDestroyHooks=[];for(let i of e)i()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),R(n)}}onDestroy(n){return es(this),this._onDestroyHooks.push(n),()=>this.removeOnDestroy(n)}runInContext(n){es(this);let e=Hn(this),i=Ft(void 0),r;try{return n()}finally{Hn(e),Ft(i)}}get(n,e=Hr,i){if(es(this),Object.hasOwn(n,_y))return n[_y](this);let r=$r(i),o,a=Hn(this),s=Ft(void 0);try{if(!(r&4)){let c=this.records.get(n);if(c===void 0){let d=vI(n)&&as(n);d&&this.injectableDefInScope(d)?c=Lo(Nf(n),Ec):c=null,this.records.set(n,c)}if(c!=null)return this.hydrate(n,c,r)}let l=r&2?zo():this.parent;return e=r&8&&e===Hr?null:e,l.get(n,e)}catch(l){let c=rI(l);throw c===-200||c===-201?new b(c,null):l}finally{Ft(s),Hn(a)}}resolveInjectorInitializers(){let n=R(null),e=Hn(this),i=Ft(void 0),r;try{let o=this.get(rr,Rt,{self:!0});for(let a of o)a()}finally{Hn(e),Ft(i),R(n)}}toString(){return"R3Injector[...]"}processProvider(n){n=Dt(n);let e=Gr(n)?n:Dt(n&&n.provide),i=hI(n);if(!Gr(n)&&n.multi===!0){let r=this.records.get(e);r||(r=Lo(void 0,Ec,!0),r.factory=()=>Df(r.multi),this.records.set(e,r)),e=n,r.multi.push(n)}this.records.set(e,i)}hydrate(n,e,i){let r=R(null);try{if(e.value===wy)throw Hf("");return e.value===Ec&&(e.value=wy,e.value=e.factory(void 0,i)),typeof e.value=="object"&&e.value&&bI(e.value)&&this._ngOnDestroyHooks.add(e.value),e.value}finally{R(r)}}injectableDefInScope(n){if(!n.providedIn)return!1;let e=Dt(n.providedIn);return typeof e=="string"?e==="any"||this.scopes.has(e):this.injectorDefTypes.has(e)}removeOnDestroy(n){let e=this._onDestroyHooks.indexOf(n);e!==-1&&this._onDestroyHooks.splice(e,1)}};function Nf(t){let n=as(t),e=n!==null?n.factory:tr(t);if(e!==null)return e;if(t instanceof y)throw new b(-204,!1);if(t instanceof Function)return pI(t);throw new b(-204,!1)}function pI(t){if(t.length>0)throw new b(-204,!1);let e=tI(t);return e!==null?()=>e.factory(t):()=>new t}function hI(t){if(Py(t))return Lo(void 0,t.useValue);{let n=Yf(t);return Lo(n,Ec)}}function Yf(t,n,e){let i;if(Gr(t)){let r=Dt(t);return tr(r)||Nf(r)}else if(Py(t))i=()=>Dt(t.useValue);else if(fI(t))i=()=>t.useFactory(...Df(t.deps||[]));else if(mI(t))i=(r,o)=>E(Dt(t.useExisting),o!==void 0&&o&8?8:void 0);else{let r=Dt(t&&(t.useClass||t.provide));if(gI(t))i=()=>new r(...Df(t.deps));else return tr(r)||Nf(r)}return i}function es(t){if(t.destroyed)throw new b(-205,!1)}function Lo(t,n,e=!1){return{factory:t,value:n,multi:e?[]:void 0}}function gI(t){return!!t.deps}function bI(t){return t!==null&&typeof t=="object"&&typeof t.ngOnDestroy=="function"}function vI(t){return typeof t=="function"||typeof t=="object"&&t.ngMetadataName==="InjectionToken"}function If(t,n){for(let e of t)Array.isArray(e)?If(e,n):e&&Bf(e)?If(e.\u0275providers,n):n(e)}function ct(t,n){let e;t instanceof Wr?(es(t),e=t):e=new Ef(t);let i,r=Hn(e),o=Ft(void 0);try{return n()}finally{Hn(r),Ft(o)}}function Zf(){return My()!==void 0||Kl()!=null}var Dn=0,U=1,Y=2,tt=3,pn=4,xt=5,or=6,Uo=7,nt=8,Gn=9,Nn=10,je=11,Ho=12,Xf=13,Kr=14,Nt=15,wi=16,Qr=17,Wn=18,us=19,Jf=20,bi=21,Bc=22,vi=23,rn=24,Yr=25,Vy=26,$o=27,Je=28,jy=1,ep=6,ar=7,ms=8,Zr=9,it=10;function xi(t){return Array.isArray(t)&&typeof t[jy]=="object"}function hn(t){return Array.isArray(t)&&t[jy]===!0}function tp(t){return(t.flags&4)!==0}function Si(t){return t.componentOffset>-1}function fs(t){return(t.flags&1)===1}function Ci(t){return!!t.template}function Go(t){return(t[Y]&512)!==0}function Xr(t){return(t[Y]&256)===256}var Me=(function(t){return t[t.NONE=0]="NONE",t[t.HTML=1]="HTML",t[t.STYLE=2]="STYLE",t[t.SCRIPT=3]="SCRIPT",t[t.URL=4]="URL",t[t.RESOURCE_URL=5]="RESOURCE_URL",t[t.ATTRIBUTE_NO_BINDING=6]="ATTRIBUTE_NO_BINDING",t})(Me||{}),ts,nr="svg",zc="math",kf="",xy="*",Mf=()=>Object.create(null);function yI(){return ts||(ts=Mf(),er(Me.HTML,void 0,[["iframe",["srcdoc"]],["*",["innerHTML","outerHTML"]]]),er(Me.STYLE,void 0,[["*",["style"]]]),er(Me.URL,void 0,[["*",["formAction"]],["area",["href"]],["a",["href","xlink:href"]],["form",["action"]]]),er(Me.URL,zc,[["*",["href","xlink:href"]]]),er(Me.RESOURCE_URL,void 0,[["base",["href"]],["embed",["src"]],["frame",["src"]],["iframe",["src"]],["link",["href"]],["object",["codebase","data"]]]),er(Me.URL,nr,[["a",["href","xlink:href"]]]),er(Me.ATTRIBUTE_NO_BINDING,nr,[["animate",["attributeName","values","to","from"]],["set",["to","attributeName"]],["animateMotion",["attributeName"]],["animateTransform",["attributeName"]]]),er(Me.ATTRIBUTE_NO_BINDING,void 0,[["unknown",["attributeName","values","to","from","sandbox","allow","allowFullscreen","referrerPolicy","csp","fetchPriority","credentialless"]],["iframe",["sandbox","allow","allowFullscreen","referrerPolicy","csp","fetchPriority","credentialless"]]]),ts)}function er(t,n,e){let i=n??kf;for(let[r,o]of e){let a=r.toLowerCase();for(let s of o){let l=s.toLowerCase(),c=ts[l]??=Mf(),d=c[i]??=Mf();d[a]=t}}}function By(t,n,e){let i=yI(),r=n.replace(/^:+/,"").toLowerCase(),o=i[r];if(!o)return Me.NONE;let a=t.toLowerCase(),s;if(e){let l=o[e];l&&(s=l[a]??l[xy])}if(s===void 0){let l=o[kf];l&&(s=l[a]??l[xy])}if(s===void 0&&(!e||e===kf)){let l=o[nr];l&&(s=l[a])}return s??Me.NONE}function It(t){for(;Array.isArray(t);)t=t[Dn];return t}function np(t,n){return It(n[t])}function Gt(t,n){return It(n[t.index])}function Uc(t,n){return t.data[n]}function ip(t,n){return t[n]}function rp(t,n,e,i){e>=t.data.length&&(t.data[e]=null,t.blueprint[e]=null),n[e]=i}function gn(t,n){let e=n[t];return xi(e)?e:e[Dn]}function zy(t){return(t[Y]&4)===4}function Hc(t){return(t[Y]&128)===128}function Uy(t){return hn(t[tt])}function bn(t,n){return n==null?null:t[n]}function op(t){t[Qr]=0}function ap(t){t[Y]&1024||(t[Y]|=1024,Hc(t)&&Jr(t))}function Hy(t,n){for(;t>0;)n=n[Kr],t--;return n}function ps(t){return!!(t[Y]&5120||t[rn]?.dirty)}function $c(t){t[Nn].changeDetectionScheduler?.notify(8),t[Y]&64&&(t[Y]|=1024),ps(t)&&Jr(t)}function Jr(t){t[Nn].changeDetectionScheduler?.notify(0);let n=yi(t);for(;n!==null&&!(n[Y]&4096||(n[Y]|=4096,!Hc(n)));)n=yi(n)}function Gc(t,n){if(Xr(t))throw new b(911,!1);t[bi]===null&&(t[bi]=[]),t[bi].push(n)}function $y(t,n){if(t[bi]===null)return;let e=t[bi].indexOf(n);e!==-1&&t[bi].splice(e,1)}function yi(t){let n=t[tt];return hn(n)?n[tt]:n}function sp(t){return t[Uo]??=[]}function lp(t){return t.cleanup??=[]}function Gy(t,n,e,i){let r=sp(n);r.push(e),t.firstCreatePass&&lp(t).push(i,r.length-1)}var ue={lFrame:r_(null),bindingsEnabled:!0,skipHydrationRootTNode:null};var Tf=!1;function Wy(){return ue.lFrame.elementDepthCount}function qy(){ue.lFrame.elementDepthCount++}function cp(){ue.lFrame.elementDepthCount--}function dp(){return ue.bindingsEnabled}function up(){return ue.skipHydrationRootTNode!==null}function mp(t){return ue.skipHydrationRootTNode===t}function fp(){ue.skipHydrationRootTNode=null}function W(){return ue.lFrame.lView}function $e(){return ue.lFrame.tView}function Wt(t){return ue.lFrame.contextLView=t,t[nt]}function qt(t){return ue.lFrame.contextLView=null,t}function pt(){let t=pp();for(;t!==null&&t.type===64;)t=t.parent;return t}function pp(){return ue.lFrame.currentTNode}function Ky(){let t=ue.lFrame,n=t.currentTNode;return t.isParent?n:n.parent}function Wo(t,n){let e=ue.lFrame;e.currentTNode=t,e.isParent=n}function hp(){return ue.lFrame.isParent}function gp(){ue.lFrame.isParent=!1}function Qy(){return ue.lFrame.contextLView}function bp(){return Tf}function is(t){let n=Tf;return Tf=t,n}function Yy(){let t=ue.lFrame,n=t.bindingRootIndex;return n===-1&&(n=t.bindingRootIndex=t.tView.bindingStartIndex),n}function Zy(){return ue.lFrame.bindingIndex}function Xy(t){return ue.lFrame.bindingIndex=t}function sr(){return ue.lFrame.bindingIndex++}function Wc(t){let n=ue.lFrame,e=n.bindingIndex;return n.bindingIndex=n.bindingIndex+t,e}function Jy(){return ue.lFrame.inI18n}function e_(t,n){let e=ue.lFrame;e.bindingIndex=e.bindingRootIndex=t,qc(n)}function t_(){return ue.lFrame.currentDirectiveIndex}function qc(t){ue.lFrame.currentDirectiveIndex=t}function n_(t){let n=ue.lFrame.currentDirectiveIndex;return n===-1?null:t[n]}function Kc(){return ue.lFrame.currentQueryIndex}function hs(t){ue.lFrame.currentQueryIndex=t}function _I(t){let n=t[U];return n.type===2?n.declTNode:n.type===1?t[xt]:null}function vp(t,n,e){if(e&4){let r=n,o=t;for(;r=r.parent,r===null&&!(e&1);)if(r=_I(o),r===null||(o=o[Kr],r.type&10))break;if(r===null)return!1;n=r,t=o}let i=ue.lFrame=i_();return i.currentTNode=n,i.lView=t,!0}function Qc(t){let n=i_(),e=t[U];ue.lFrame=n,n.currentTNode=e.firstChild,n.lView=t,n.tView=e,n.contextLView=t,n.bindingIndex=e.bindingStartIndex,n.inI18n=!1}function i_(){let t=ue.lFrame,n=t===null?null:t.child;return n===null?r_(t):n}function r_(t){let n={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:t,child:null,inI18n:!1};return t!==null&&(t.child=n),n}function o_(){let t=ue.lFrame;return ue.lFrame=t.parent,t.currentTNode=null,t.lView=null,t}var yp=o_;function Yc(){let t=o_();t.isParent=!0,t.tView=null,t.selectedIndex=-1,t.contextLView=null,t.elementDepthCount=0,t.currentDirectiveIndex=-1,t.currentNamespace=null,t.bindingRootIndex=-1,t.bindingIndex=-1,t.currentQueryIndex=0}function a_(t){return(ue.lFrame.contextLView=Hy(t,ue.lFrame.contextLView))[nt]}function In(){return ue.lFrame.selectedIndex}function lr(t){ue.lFrame.selectedIndex=t}function eo(){let t=ue.lFrame;return Uc(t.tView,t.selectedIndex)}function gs(){ue.lFrame.currentNamespace=nr}function _p(){return ue.lFrame.currentNamespace}var s_=!0;function Zc(){return s_}function Xc(t){s_=t}function Af(t,n=null,e=null,i){let r=wp(t,n,e,i);return r.resolveInjectorInitializers(),r}function wp(t,n=null,e=null,i,r=new Set){let o=[e||Rt,jc(t)],a;return new Wr(o,n||zo(),a||null,r)}var fe=class t{static THROW_IF_NOT_FOUND=Hr;static NULL=new Vo;static create(n,e){if(Array.isArray(n))return Af({name:""},e,n,"");{let i=n.name??"";return Af({name:i},n.parent,n.providers,i)}}static \u0275prov=O({token:t,providedIn:"any",factory:()=>E(Wf)});static __NG_ELEMENT_ID__=-1},Z=new y(""),qe=class{static __NG_ELEMENT_ID__=wI;static __NG_ENV_ID__=n=>n},Ic=class extends qe{_lView;constructor(n){super(),this._lView=n}get destroyed(){return Xr(this._lView)}onDestroy(n){let e=this._lView;return Gc(e,n),()=>$y(e,n)}};function wI(){return new Ic(W())}var xp=!1,l_=new y(""),kn=(()=>{class t{taskId=0;pendingTasks=new Set;destroyed=!1;pendingTask=new We(!1);debugTaskTracker=m(l_,{optional:!0});get hasPendingTasks(){return this.destroyed?!1:this.pendingTask.value}get hasPendingTasksObservable(){return this.destroyed?new V(e=>{e.next(!1),e.complete()}):this.pendingTask}add(){!this.hasPendingTasks&&!this.destroyed&&this.pendingTask.next(!0);let e=this.taskId++;return this.pendingTasks.add(e),this.debugTaskTracker?.add(e),e}has(e){return this.pendingTasks.has(e)}remove(e){this.pendingTasks.delete(e),this.debugTaskTracker?.remove(e),this.pendingTasks.size===0&&this.hasPendingTasks&&this.pendingTask.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this.hasPendingTasks&&this.pendingTask.next(!1),this.destroyed=!0,this.pendingTask.unsubscribe()}static \u0275prov=O({token:t,providedIn:"root",factory:()=>new t})}return t})(),Rf=class extends k{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(n=!1){super(),this.__isAsync=n,Zf()&&(this.destroyRef=m(qe,{optional:!0})??void 0,this.pendingTasks=m(kn,{optional:!0})??void 0)}emit(n){let e=R(null);try{super.next(n)}finally{R(e)}}subscribe(n,e,i){let r=n,o=e||(()=>null),a=i;if(n&&typeof n=="object"){let l=n;r=l.next?.bind(l),o=l.error?.bind(l),a=l.complete?.bind(l)}this.__isAsync&&(o=this.wrapInTimeout(o),r&&(r=this.wrapInTimeout(r)),a&&(a=this.wrapInTimeout(a)));let s=super.subscribe({next:r,error:o,complete:a});return n instanceof ke&&n.add(s),s}wrapInTimeout(n){return e=>{let i=this.pendingTasks?.add();setTimeout(()=>{try{n(e)}finally{i!==void 0&&this.pendingTasks?.remove(i)}})}}},ae=Rf;function kc(...t){}function Sp(t){let n,e;function i(){t=kc;try{e!==void 0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e),n!==void 0&&clearTimeout(n)}catch(r){}}return n=setTimeout(()=>{t(),i()}),typeof requestAnimationFrame=="function"&&(e=requestAnimationFrame(()=>{t(),i()})),()=>i()}function c_(t){return queueMicrotask(()=>t()),()=>{t=kc}}var d_="isAngularZone",I=class t{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new ae(!1);onMicrotaskEmpty=new ae(!1);onStable=new ae(!1);onError=new ae(!1);constructor(n){let{enableLongStackTrace:e=!1,shouldCoalesceEventChangeDetection:i=!1,shouldCoalesceRunChangeDetection:r=!1,scheduleInRootZone:o=xp}=n;if(typeof Zone>"u")throw new b(908,!1);Zone.assertZonePatched();let a=this;a._nesting=0,a._outer=a._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(a._inner=a._inner.fork(new Zone.TaskTrackingZoneSpec)),e&&Zone.longStackTraceZoneSpec&&(a._inner=a._inner.fork(Zone.longStackTraceZoneSpec)),a.shouldCoalesceEventChangeDetection=!r&&i,a.shouldCoalesceRunChangeDetection=r,a.callbackScheduled=!1,a.scheduleInRootZone=o,CI(a)}static isInAngularZone(){return typeof Zone<"u"&&Zone.current.get(d_)===!0}static assertInAngularZone(){if(!t.isInAngularZone())throw new b(909,!1)}static assertNotInAngularZone(){if(t.isInAngularZone())throw new b(909,!1)}run(n,e,i){return this._inner.run(n,e,i)}runTask(n,e,i,r){let o=this._inner,a=o.scheduleEventTask("NgZoneEvent: "+r,n,xI,kc,kc);try{return o.runTask(a,e,i)}finally{o.cancelTask(a)}}runGuarded(n,e,i){return this._inner.runGuarded(n,e,i)}runOutsideAngular(n){return this._outer.run(n)}},xI={};function Cp(t){if(t._nesting==0&&!t.hasPendingMicrotasks&&!t.isStable)try{t._nesting++,t.onMicrotaskEmpty.emit(null)}finally{if(t._nesting--,!t.hasPendingMicrotasks)try{t.runOutsideAngular(()=>t.onStable.emit(null))}finally{t.isStable=!0}}}function SI(t){if(t.isCheckStableRunning||t.callbackScheduled)return;t.callbackScheduled=!0;function n(){Sp(()=>{t.callbackScheduled=!1,Of(t),t.isCheckStableRunning=!0,Cp(t),t.isCheckStableRunning=!1})}t.scheduleInRootZone?Zone.root.run(()=>{n()}):t._outer.run(()=>{n()}),Of(t)}function CI(t){let n=()=>{SI(t)};t._inner=t._inner.fork({name:"angular",properties:{[d_]:!0},onInvokeTask:(e,i,r,o,a,s)=>{if(EI(s))return e.invokeTask(r,o,a,s);try{return Sy(t),e.invokeTask(r,o,a,s)}finally{(t.shouldCoalesceEventChangeDetection&&o.type==="eventTask"||t.shouldCoalesceRunChangeDetection)&&n(),Cy(t)}},onInvoke:(e,i,r,o,a,s,l)=>{try{return Sy(t),e.invoke(r,o,a,s,l)}finally{t.shouldCoalesceRunChangeDetection&&!t.callbackScheduled&&!DI(s)&&n(),Cy(t)}},onHasTask:(e,i,r,o)=>{e.hasTask(r,o),i===r&&(o.change=="microTask"?(t._hasPendingMicrotasks=o.microTask,Of(t),Cp(t)):o.change=="macroTask"&&(t.hasPendingMacrotasks=o.macroTask))},onHandleError:(e,i,r,o)=>(e.handleError(r,o),t.runOutsideAngular(()=>t.onError.emit(o)),!1)})}function Of(t){t._hasPendingMicrotasks||(t.shouldCoalesceEventChangeDetection||t.shouldCoalesceRunChangeDetection)&&t.callbackScheduled===!0?t.hasPendingMicrotasks=!0:t.hasPendingMicrotasks=!1}function Sy(t){t._nesting++,t.isStable&&(t.isStable=!1,t.onUnstable.emit(null))}function Cy(t){t._nesting--,Cp(t)}var rs=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new ae;onMicrotaskEmpty=new ae;onStable=new ae;onError=new ae;run(n,e,i){return n.apply(e,i)}runGuarded(n,e,i){return n.apply(e,i)}runOutsideAngular(n){return n()}runTask(n,e,i,r){return n.apply(e,i)}};function EI(t){return u_(t,"__ignore_ng_zone__")}function DI(t){return u_(t,"__scheduler_tick__")}function u_(t,n){return!Array.isArray(t)||t.length!==1?!1:t[0]?.data?.[n]===!0}var Pt=class{_console=console;handleError(n){this._console.error("ERROR",n)}};function m_(t){return f_(t)?t:new Ff(t)}function f_(t){return t instanceof Error||typeof t=="object"&&t!==null&&typeof t.name=="string"&&typeof t.message=="string"}var Ff=class extends Error{constructor(n){super(String(n),{cause:n}),this.name="ErrorBoundaryWrappedError"}},Kt=new y("",{factory:()=>{let t=m(I),n=m(Xe),e=!1,i;return r=>{t.runOutsideAngular(()=>{n.destroyed&&!i?e?console.error("ERROR",r):setTimeout(()=>{throw r}):(i??=n.get(Pt),i.handleError(r))})}}}),p_={provide:rr,useValue:()=>{let t=m(Pt,{optional:!0})},multi:!0};function re(t,n){let[e,i,r]=nf(t,n?.equal),o=e,a=o[ot];return o.set=i,o.update=r,o.asReadonly=Jc.bind(o),o}function Jc(){let t=this[ot];if(t.readonlyFn===void 0){let n=()=>this();n[ot]=t,t.readonlyFn=n}return t.readonlyFn}var to=new y("",{factory:()=>NI}),NI="ng";var ed=new y(""),no=new y("",{providedIn:"platform",factory:()=>"unknown"}),qo=new y(""),cr=new y("",{factory:()=>m(Z).body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce")||null});var Ko=(()=>{class t{view;node;constructor(e,i){this.view=e,this.node=i}static __NG_ELEMENT_ID__=II}return t})();function II(){return new Ko(W(),pt())}var Cn=class{},Qo=new y("",{factory:()=>!0});var td=new y(""),nd=(()=>{class t{static \u0275prov=O({token:t,providedIn:"root",factory:()=>new Pf})}return t})(),Pf=class{dirtyEffectCount=0;queues=new Map;add(n){this.enqueue(n),this.schedule(n)}schedule(n){n.dirty&&this.dirtyEffectCount++}remove(n){let e=n.zone,i=this.queues.get(e);i.has(n)&&(i.delete(n),n.dirty&&this.dirtyEffectCount--)}enqueue(n){let e=n.zone;this.queues.has(e)||this.queues.set(e,new Set);let i=this.queues.get(e);i.has(n)||i.add(n)}flush(){for(;this.dirtyEffectCount>0;){let n=!1;for(let[e,i]of this.queues)e===null?n||=this.flushQueue(i):n||=e.run(()=>this.flushQueue(i));n||(this.dirtyEffectCount=0)}}flushQueue(n){let e=!1;for(let i of n)i.dirty&&(this.dirtyEffectCount--,e=!0,i.run());return e}},Mc=class{constructor(n){this[ot]=n}destroy(){this[ot].destroy()}};function Mn(t,n){let e=n?.injector??m(fe),i=n?.manualCleanup!==!0?e.get(qe):null,r,o=e.get(Ko,null,{optional:!0}),a=e.get(Cn);return o!==null?(r=g_(o.view,a,t),i instanceof Ic&&i._lView===o.view&&(i=null)):r=TI(t,e.get(nd),a),r.injector=e,i!==null&&(r.onDestroyFns=[i.onDestroy(()=>r.destroy())]),new Mc(r)}var h_=G(g({},rf),{cleanupFns:void 0,zone:null,onDestroyFns:null,run(){let t=is(!1);try{of(this)}finally{is(t)}},cleanup(){if(!this.cleanupFns?.length)return;let t=R(null);try{for(;this.cleanupFns.length;)this.cleanupFns.pop()()}finally{this.cleanupFns=[],R(t)}}}),kI=G(g({},h_),{consumerMarkedDirty(){this.scheduler.schedule(this),this.notifier.notify(12)},destroy(){if(Qi(this),this.onDestroyFns!==null)for(let t of this.onDestroyFns)t();this.cleanup(),this.scheduler.remove(this)}}),MI=G(g({},h_),{consumerMarkedDirty(){this.view[Y]|=4096,Jr(this.view),this.notifier.notify(13)},destroy(){if(Qi(this),this.onDestroyFns!==null)for(let t of this.onDestroyFns)t();this.cleanup(),this.view[vi]?.delete(this)}});function g_(t,n,e){let i=Object.create(MI);return i.view=t,i.zone=typeof Zone<"u"?Zone.current:null,i.notifier=n,i.userFn=e,i.fn=b_(i,e),t[vi]??=new Set,t[vi].add(i),i.consumerMarkedDirty(i),i}function TI(t,n,e){let i=Object.create(kI);return i.userFn=t,i.fn=b_(i,t),i.scheduler=n,i.notifier=e,i.zone=typeof Zone<"u"?Zone.current:null,i.scheduler.add(i),i.notifier.notify(12),i}function b_(t,n){return()=>{n(e=>(t.cleanupFns??=[]).push(e))}}function Tn(t){return typeof t=="function"&&t[ot]!==void 0}function id(t){return Tn(t)&&typeof t.set=="function"}var bs=(()=>{class t{internalPendingTasks=m(kn);scheduler=m(Cn);errorHandler=m(Kt);destroyRef=m(qe);add(){let e=this.internalPendingTasks.add();return()=>{this.internalPendingTasks.has(e)&&(this.scheduler.notify(11),this.internalPendingTasks.remove(e))}}run(e){let i=this.add();try{e().catch(r=>{this.destroyRef.destroyed||this.errorHandler(r)}).finally(i)}catch(r){this.destroyRef.destroyed||this.errorHandler(r),i()}}static \u0275prov=O({token:t,providedIn:"root",factory:()=>new t})}return t})();var kd=Symbol("InputSignalNode#UNSET"),ow=G(g({},ko),{transformFn:void 0,applyValueToInputSignal(t,n){Yi(t,n)}});function Ns(t){return{toString:t}.toString()}var Ee=(function(t){return t[t.TemplateCreateStart=0]="TemplateCreateStart",t[t.TemplateCreateEnd=1]="TemplateCreateEnd",t[t.TemplateUpdateStart=2]="TemplateUpdateStart",t[t.TemplateUpdateEnd=3]="TemplateUpdateEnd",t[t.LifecycleHookStart=4]="LifecycleHookStart",t[t.LifecycleHookEnd=5]="LifecycleHookEnd",t[t.OutputStart=6]="OutputStart",t[t.OutputEnd=7]="OutputEnd",t[t.BootstrapApplicationStart=8]="BootstrapApplicationStart",t[t.BootstrapApplicationEnd=9]="BootstrapApplicationEnd",t[t.BootstrapComponentStart=10]="BootstrapComponentStart",t[t.BootstrapComponentEnd=11]="BootstrapComponentEnd",t[t.ChangeDetectionStart=12]="ChangeDetectionStart",t[t.ChangeDetectionEnd=13]="ChangeDetectionEnd",t[t.ChangeDetectionSyncStart=14]="ChangeDetectionSyncStart",t[t.ChangeDetectionSyncEnd=15]="ChangeDetectionSyncEnd",t[t.AfterRenderHooksStart=16]="AfterRenderHooksStart",t[t.AfterRenderHooksEnd=17]="AfterRenderHooksEnd",t[t.ComponentStart=18]="ComponentStart",t[t.ComponentEnd=19]="ComponentEnd",t[t.DeferBlockStateStart=20]="DeferBlockStateStart",t[t.DeferBlockStateEnd=21]="DeferBlockStateEnd",t[t.DynamicComponentStart=22]="DynamicComponentStart",t[t.DynamicComponentEnd=23]="DynamicComponentEnd",t[t.HostBindingsUpdateStart=24]="HostBindingsUpdateStart",t[t.HostBindingsUpdateEnd=25]="HostBindingsUpdateEnd",t})(Ee||{}),md=class{previousValue;currentValue;firstChange;constructor(n,e,i){this.previousValue=n,this.currentValue=e,this.firstChange=i}isFirstChange(){return this.firstChange}};function aw(t,n,e,i){n!==null?n.applyValueToInputSignal(n,i):t[e]=i}var sw=null,rt=(()=>{sw=v_;let t=()=>v_;return t.ngInherit=!0,t})();function BI(){return sw}function v_(t){return t.type.prototype.ngOnChanges&&(t.setInput=UI),zI}function zI(){let t=lw(this),n=t?.current;if(n){let e=t.previous;if(e===ir)t.previous=n;else for(let i in n)e[i]=n[i];t.current=null,this.ngOnChanges(n)}}function UI(t,n,e,i,r){let o=this.declaredInputs[i],a=lw(t)||HI(t,{previous:ir,current:null}),s=a.current||(a.current={}),l=a.previous,c=l[o];s[o]=new md(c&&c.currentValue,e,l===ir),aw(t,n,r,e)}var Lp="__ngSimpleChanges__";function lw(t){return Object.hasOwn(t,Lp)&&t[Lp]||null}function HI(t,n){return t[Lp]=n}var y_=[];var Ae=function(t,n=null,e){for(let i=0;i<y_.length;i++){let r=y_[i];r(t,n,e)}};function $I(t,n,e){let{ngOnChanges:i,ngOnInit:r,ngDoCheck:o}=n.type.prototype;if(i){let a=BI()(n);(e.preOrderHooks??=[]).push(t,a),(e.preOrderCheckHooks??=[]).push(t,a)}r&&(e.preOrderHooks??=[]).push(0-t,r),o&&((e.preOrderHooks??=[]).push(t,o),(e.preOrderCheckHooks??=[]).push(t,o))}function cw(t,n){for(let e=n.directiveStart,i=n.directiveEnd;e<i;e++){let o=t.data[e].type.prototype,{ngAfterContentInit:a,ngAfterContentChecked:s,ngAfterViewInit:l,ngAfterViewChecked:c,ngOnDestroy:d}=o;a&&(t.contentHooks??=[]).push(-e,a),s&&((t.contentHooks??=[]).push(e,s),(t.contentCheckHooks??=[]).push(e,s)),l&&(t.viewHooks??=[]).push(-e,l),c&&((t.viewHooks??=[]).push(e,c),(t.viewCheckHooks??=[]).push(e,c)),d!=null&&(t.destroyHooks??=[]).push(e,d)}}function ld(t,n,e){dw(t,n,3,e)}function cd(t,n,e,i){(t[Y]&3)===e&&dw(t,n,e,i)}function Ep(t,n){let e=t[Y];(e&3)===n&&(e&=8191,e+=1,t[Y]=e)}function dw(t,n,e,i){let r=i!==void 0?t[Qr]&65535:0,o=i??-1,a=n.length-1,s=0;for(let l=r;l<a;l++)if(typeof n[l+1]=="number"){if(s=n[l],i!=null&&s>=i)break}else n[l]<0&&(t[Qr]+=65536),(s<o||o==-1)&&(GI(t,e,n,l),t[Qr]=(t[Qr]&4294901760)+l+2),l++}function __(t,n){Ae(Ee.LifecycleHookStart,t,n);let e=R(null);try{n.call(t)}finally{R(e),Ae(Ee.LifecycleHookEnd,t,n)}}function GI(t,n,e,i){let r=e[i]<0,o=e[i+1],a=r?-e[i]:e[i],s=t[a];r?t[Y]>>13<t[Qr]>>16&&(t[Y]&3)===n&&(t[Y]+=8192,__(s,o)):__(s,o)}var Zo=-1,ro=class{factory;name;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(n,e,i,r){this.factory=n,this.name=r,this.canSeeViewProviders=e,this.injectImpl=i}};function WI(t){return(t.flags&8)!==0}function qI(t){return(t.flags&16)!==0}function KI(t,n,e){let i=0;for(;i<e.length;){let r=e[i];if(typeof r=="number"){if(r!==0)break;i++;let o=e[i++],a=e[i++],s=e[i++];t.setAttribute(n,a,s,o)}else{let o=r,a=e[++i];QI(o)?t.setProperty(n,o,a):t.setAttribute(n,o,a),i++}}return i}function uw(t){return t===3||t===4||t===6}function QI(t){return t.charCodeAt(0)===64}function Jo(t,n){if(!(n===null||n.length===0))if(t===null||t.length===0)t=n.slice();else{let e=-1;for(let i=0;i<n.length;i++){let r=n[i];typeof r=="number"?e=r:e===0||(e===-1||e===2?w_(t,e,r,null,n[++i]):w_(t,e,r,null,null))}}return t}function w_(t,n,e,i,r){let o=0,a=t.length;if(n===-1)a=-1;else for(;o<t.length;){let s=t[o++];if(typeof s=="number"){if(s===n){a=-1;break}else if(s>n){a=o-1;break}}}for(;o<t.length;){let s=t[o];if(typeof s=="number")break;if(s===e){r!==null&&(t[o+1]=r);return}o++,r!==null&&o++}a!==-1&&(t.splice(a,0,n),o=a+1),t.splice(o++,0,e),r!==null&&t.splice(o++,0,r)}function mw(t){return t!==Zo}function fd(t){return t&1048575}function YI(t){return t>>20}function pd(t,n){let e=YI(t),i=n;for(;e>0;)i=i[Kr],e--;return i}var Vp=!0;function hd(t){let n=Vp;return Vp=t,n}var ZI=256,fw=ZI-1,pw=5,XI=0,qn={};function JI(t,n,e){let i;typeof e=="string"?i=e.charCodeAt(0)||0:Object.hasOwn(e,qr)&&(i=e[qr]),i==null&&(i=e[qr]=XI++);let r=i&fw,o=1<<r;n.data[t+(r>>pw)]|=o}function gd(t,n){let e=hw(t,n);if(e!==-1)return e;let i=n[U];i.firstCreatePass&&(t.injectorIndex=n.length,Dp(i.data,t),Dp(n,null),Dp(i.blueprint,null));let r=vh(t,n),o=t.injectorIndex;if(mw(r)){let a=fd(r),s=pd(r,n),l=s[U].data;for(let c=0;c<8;c++)n[o+c]=s[a+c]|l[a+c]}return n[o+8]=r,o}function Dp(t,n){t.push(0,0,0,0,0,0,0,0,n)}function hw(t,n){return t.injectorIndex===-1||t.parent&&t.parent.injectorIndex===t.injectorIndex||n[t.injectorIndex+8]===null?-1:t.injectorIndex}function vh(t,n){if(t.parent&&t.parent.injectorIndex!==-1)return t.parent.injectorIndex;let e=0,i=null,r=n;for(;r!==null;){if(i=_w(r),i===null)return Zo;if(e++,r=r[Kr],i.injectorIndex!==-1)return i.injectorIndex|e<<20}return Zo}function jp(t,n,e){JI(t,n,e)}function ek(t,n){if(n==="class")return t.classes;if(n==="style")return t.styles;let e=t.attrs;if(e){let i=e.length,r=0;for(;r<i;){let o=e[r];if(uw(o))break;if(o===0)r=r+2;else if(typeof o=="number")for(r++;r<i&&typeof e[r]=="string";)r++;else{if(o===n)return e[r+1];r=r+2}}}return null}function gw(t,n,e){if(e&8||t!==void 0)return t;Fc(n,"NodeInjector")}function bw(t,n,e,i){if(e&8&&i===void 0&&(i=null),(e&3)===0){let r=t[Gn],o=Ft(void 0);try{return r?r.get(n,i,e&8):$f(n,i,e&8)}finally{Ft(o)}}return gw(i,n,e)}function vw(t,n,e,i=0,r){if(t!==null){if(n[Y]&2048&&!(i&2)){let a=rk(t,n,e,i,qn);if(a!==qn)return a}let o=yw(t,n,e,i,qn);if(o!==qn)return o}return bw(n,e,i,r)}function yw(t,n,e,i,r){let o=nk(e);if(typeof o=="function"){if(!vp(n,t,i))return i&1?gw(r,e,i):bw(n,e,i,r);try{let a;if(a=o(i),a==null&&!(i&8))Fc(e);else return a}finally{yp()}}else if(typeof o=="number"){let a=null,s=hw(t,n),l=Zo,c=i&1?n[Nt][xt]:null;for((s===-1||i&4)&&(l=s===-1?vh(t,n):n[s+8],l===Zo||!S_(i,!1)?s=-1:(a=n[U],s=fd(l),n=pd(l,n)));s!==-1;){let d=n[U];if(x_(o,s,d.data)){let u=tk(s,n,e,a,i,c);if(u!==qn)return u}l=n[s+8],l!==Zo&&S_(i,n[U].data[s+8]===c)&&x_(o,s,n)?(a=d,s=fd(l),n=pd(l,n)):s=-1}}return r}function tk(t,n,e,i,r,o){let a=n[U],s=a.data[t+8],l=i==null?Si(s)&&Vp:i!=a&&(s.type&3)!==0,c=r&1&&o===s,d=dd(s,a,e,l,c);return d!==null?_s(n,a,d,s,r):qn}function dd(t,n,e,i,r){let o=t.providerIndexes,a=n.data,s=o&1048575,l=t.directiveStart,c=t.directiveEnd,d=o>>20,u=i?s:s+d,p=r?s+d:c;for(let f=u;f<p;f++){let h=a[f];if(f<l&&e===h||f>=l&&h.type===e)return f}if(r){let f=a[l];if(f&&Ci(f)&&f.type===e)return l}return null}function _s(t,n,e,i,r){let o=t[e],a=n.data;if(o instanceof ro){let s=o;if(s.resolving)throw Hf("");let l=hd(s.canSeeViewProviders);s.resolving=!0;let c=a[e].type||a[e],d,u=s.injectImpl?Ft(s.injectImpl):null,p=vp(t,i,0),f=R(null);try{o=t[e]=s.factory(void 0,r,a,t,i),n.firstCreatePass&&e>=i.directiveStart&&$I(e,a[e],n)}finally{R(f),u!==null&&Ft(u),hd(l),s.resolving=!1,yp()}}return o}function nk(t){if(typeof t=="string")return t.charCodeAt(0)||0;let n=Object.hasOwn(t,qr)?t[qr]:void 0;return typeof n=="number"?n>=0?n&fw:ik:n}function x_(t,n,e){let i=1<<t;return!!(e[n+(t>>pw)]&i)}function S_(t,n){return!(t&2)&&!(t&1&&n)}var Ei=class{_tNode;_lView;constructor(n,e){this._tNode=n,this._lView=e}get(n,e,i){return vw(this._tNode,this._lView,n,$r(i),e)}};function ik(){return new Ei(pt(),W())}function st(t){return Ns(()=>{let n=t.prototype.constructor,e=n[ns]||Bp(n),i=Object.prototype,r=Object.getPrototypeOf(t.prototype).constructor;for(;r&&r!==i;){let o=r[ns]||Bp(r);if(o&&o!==e)return o;r=Object.getPrototypeOf(r)}return o=>new o})}function Bp(t){return Vf(t)?()=>{let n=Bp(Dt(t));return n&&n()}:tr(t)}function rk(t,n,e,i,r){let o=t,a=n,s=i&1?n[Nt][xt]:null;for(;o!==null&&a!==null&&a[Y]&2048&&!Go(a);){let l=yw(o,a,e,i|2,qn);if(l!==qn)return l;if(i&=-5,i&1&&o===s)return r;let c=o.parent;if(!c){let d=a[Jf];if(d){let u=d.get(e,qn,i);if(u!==qn)return u}c=_w(a),a=a[Kr]}o=c}return r}function _w(t){let n=t[U],e=n.type;return e===2?n.declTNode:e===1?t[xt]:null}function Is(t){return ek(pt(),t)}function P(t){return{token:t.token,providedIn:t.autoProvided===!1?null:"root",factory:t.factory,value:void 0}}function ok(){return oa(pt(),W())}function oa(t,n){return new K(Gt(t,n))}var K=(()=>{class t{nativeElement;constructor(e){this.nativeElement=e}static __NG_ELEMENT_ID__=ok}return t})();function ww(t){return t instanceof K?t.nativeElement:t}function ak(){return this._results[Symbol.iterator]()}var ea=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new k}constructor(n=!1){this._emitDistinctChangesOnly=n}get(n){return this._results[n]}map(n){return this._results.map(n)}filter(n){return this._results.filter(n)}find(n){return this._results.find(n)}reduce(n,e){return this._results.reduce(n,e)}forEach(n){this._results.forEach(n)}some(n){return this._results.some(n)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(n,e){this.dirty=!1;let i=Ay(n);(this._changesDetected=!Ty(this._results,i,e))&&(this._results=i,this.length=i.length,this.last=i[this.length-1],this.first=i[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(n){this._onDirty=n}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=ak};function xw(t){let n=t.nextSibling;if(n&&t!==n.previousSibling)throw Sw(n);return n}function sk(t){let n=t.firstChild;if(n&&(n.parentNode!==t||n.previousSibling!==null))throw Sw(n);return n}function C_(t){let n=t.nodeName;return typeof n=="string"?n:"FORM"}function Sw(t){return new Error(`Action failed because the element is clobbered: ${t.outerHTML}`)}function Cw(t){return(t.flags&128)===128}var yh=(function(t){return t[t.OnPush=0]="OnPush",t[t.Eager=1]="Eager",t[t.Default=1]="Default",t})(yh||{}),Ew=new Map,lk=0;function ck(){return lk++}function dk(t){Ew.set(t[us],t)}function zp(t){Ew.delete(t[us])}var E_="__ngContext__";function ta(t,n){xi(n)?(t[E_]=n[us],dk(n)):t[E_]=n}function Dw(t){return Iw(t[Ho])}function Nw(t){return Iw(t[pn])}function Iw(t){for(;t!==null&&!hn(t);)t=t[pn];return t}var Up;function _h(t){Up=t}function kw(){if(Up!==void 0)return Up;if(typeof document<"u")return document;throw new b(210,!1)}var Mw="r";var Tw="di";var wh=new y(""),Aw=!1,Rw=new y("",{factory:()=>Aw});var Md=new y("");var D_=new WeakMap;function uk(t,n){if(t==null||typeof t!="object")return;let e=D_.get(t);e||(e=new WeakSet,D_.set(t,e)),e.add(n)}var mk=(t,n,e,i)=>{};function fk(t,n,e,i){mk(t,n,e,i)}function Td(t){return(t.flags&32)===32}var pk=()=>null;function Hp(t,n,e=!1){return pk(t,n,e)}function Ow(t,n){let e=t.contentQueries;if(e!==null){let i=R(null);try{for(let r=0;r<e.length;r+=2){let o=e[r],a=e[r+1];if(a!==-1){let s=t.data[a];hs(o),s.contentQueries(2,n[a],a)}}}finally{R(i)}}}function $p(t,n,e){hs(0);let i=R(null);try{n(t,e)}finally{R(i)}}function Fw(t,n,e){if(tp(n)){let i=R(null);try{let r=n.directiveStart,o=n.directiveEnd;for(let a=r;a<o;a++){let s=t.data[a];if(s.contentQueries){let l=e[a];s.contentQueries(1,l,a)}}}finally{R(i)}}}var On=(function(t){return t[t.Emulated=0]="Emulated",t[t.None=2]="None",t[t.ShadowDom=3]="ShadowDom",t[t.ExperimentalIsolatedShadowDom=4]="ExperimentalIsolatedShadowDom",t})(On||{}),Di=class{changingThisBreaksApplicationSecurity;constructor(n){this.changingThisBreaksApplicationSecurity=n}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity}`}},Gp=class extends Di{getTypeName(){return"HTML"}},Wp=class extends Di{getTypeName(){return"Style"}},qp=class extends Di{getTypeName(){return"Script"}},Kp=class extends Di{getTypeName(){return"URL"}},Qp=class extends Di{getTypeName(){return"ResourceURL"}};function Qt(t){return t instanceof Di?t.changingThisBreaksApplicationSecurity:t}function Ni(t,n){let e=Pw(t);if(e!=null&&e!==n){if(e==="ResourceURL"&&n==="URL")return!0;throw new Error(`Required a safe ${n}, got a ${e} (see ${Lf})`)}return e===n}function Pw(t){return t instanceof Di&&t.getTypeName()||null}function xh(t){return new Gp(t)}function Sh(t){return new Wp(t)}function Ch(t){return new qp(t)}function Eh(t){return new Kp(t)}function Dh(t){return new Qp(t)}var Lw={"http://www.w3.org/2000/svg":nr,"http://www.w3.org/1998/Math/MathML":zc},rd;function hk(){if(rd===void 0&&(rd=null,Lt.trustedTypes))try{rd=Lt.trustedTypes.createPolicy("angular",{createHTML:t=>t,createScript:t=>t,createScriptURL:t=>t})}catch(t){}return rd}function Ad(t){return hk()?.createHTML(t)||t}var od;function gk(){if(od===void 0&&(od=null,Lt.trustedTypes))try{od=Lt.trustedTypes.createPolicy("angular#unsafe-bypass",{createHTML:t=>t,createScript:t=>t,createScriptURL:t=>t})}catch(t){}return od}function Np(t){return gk()?.createScriptURL(t)||t}function bk(t){let n=new Zp(t);return vk()?new Yp(n):n}var Yp=class{inertDocumentHelper;constructor(n){this.inertDocumentHelper=n}getInertBodyElement(n){n="<body><remove></remove>"+n;try{let e=new window.DOMParser().parseFromString(Ad(n),"text/html").body;return e===null?this.inertDocumentHelper.getInertBodyElement(n):(e.firstChild?.remove(),e)}catch(e){return null}}},Zp=class{inertDocument;constructor(n){this.inertDocument=n.implementation.createHTMLDocument("sanitization-inert")}getInertBodyElement(n){let e=this.inertDocument.createElement("template");return e.innerHTML=Ad(n),e}};function vk(){try{return!!new window.DOMParser().parseFromString(Ad(""),"text/html")}catch(t){return!1}}var yk=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;function ks(t){return t=String(t),t.match(yk)?t:"unsafe:"+t}function Ii(t){let n=Object.create(null);for(let e of t.split(","))n[e]=!0;return n}function Ms(...t){let n=Object.create(null);for(let e of t)for(let i in e)Object.hasOwn(e,i)&&(n[i]=!0);return n}var Vw=Ii("area,br,col,hr,img,wbr"),jw=Ii("colgroup,dd,dt,li,p,tbody,td,tfoot,th,thead,tr"),Bw=Ii("rp,rt"),_k=Ms(Bw,jw),wk=Ms(jw,Ii("address,article,aside,blockquote,caption,center,del,details,dialog,dir,div,dl,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,hgroup,hr,ins,main,map,menu,nav,ol,pre,section,summary,table,ul")),xk=Ms(Bw,Ii("a,abbr,acronym,audio,b,bdi,bdo,big,br,cite,code,del,dfn,em,font,i,img,ins,kbd,label,map,mark,picture,q,ruby,rp,rt,s,samp,small,source,span,strike,strong,sub,sup,time,track,tt,u,var,video")),N_=Ms(Vw,wk,xk,_k),zw=Ii("background,cite,href,itemtype,longdesc,poster,src,xlink:href"),Sk=Ii("abbr,accesskey,align,alt,autoplay,axis,bgcolor,border,cellpadding,cellspacing,class,clear,color,cols,colspan,compact,controls,coords,datetime,default,dir,download,face,headers,height,hidden,hreflang,hspace,ismap,itemscope,itemprop,kind,label,lang,language,loop,media,muted,nohref,nowrap,open,preload,rel,rev,role,rows,rowspan,rules,scope,scrolling,shape,size,sizes,span,srclang,srcset,start,summary,tabindex,target,title,translate,type,usemap,valign,value,vspace,width"),Ck=Ii("aria-activedescendant,aria-atomic,aria-autocomplete,aria-busy,aria-checked,aria-colcount,aria-colindex,aria-colspan,aria-controls,aria-current,aria-describedby,aria-details,aria-disabled,aria-dropeffect,aria-errormessage,aria-expanded,aria-flowto,aria-grabbed,aria-haspopup,aria-hidden,aria-invalid,aria-keyshortcuts,aria-label,aria-labelledby,aria-level,aria-live,aria-modal,aria-multiline,aria-multiselectable,aria-orientation,aria-owns,aria-placeholder,aria-posinset,aria-pressed,aria-readonly,aria-relevant,aria-required,aria-roledescription,aria-rowcount,aria-rowindex,aria-rowspan,aria-selected,aria-setsize,aria-sort,aria-valuemax,aria-valuemin,aria-valuenow,aria-valuetext"),Ek=Ms(zw,Sk,Ck),Dk=Ii("script,style,template"),Nk=/^_(?:blank|self|parent|top)$/i,I_=/(?:^|[\t\n\f\r ])opener(?:$|[\t\n\f\r ])/i,Ik=/(?:^|[\t\n\f\r ])no(?:opener|referrer)(?:$|[\t\n\f\r ])/i,kk=/[\t\n\f\r ]+/,Xp=class{sanitizedSomething=!1;buf=[];sanitizeChildren(n){let e=n.firstChild,i=!0,r=[];for(;e;){if(e.nodeType===Node.ELEMENT_NODE?i=this.startElement(e):e.nodeType===Node.TEXT_NODE?this.chars(e.nodeValue):this.sanitizedSomething=!0,i&&e.firstChild){r.push(e),e=sk(e);continue}for(;e;){e.nodeType===Node.ELEMENT_NODE&&this.endElement(e);let o=xw(e);if(o){e=o;break}e=r.pop()}}return this.buf.join("")}startElement(n){let e=C_(n).toLowerCase();if(!Object.hasOwn(N_,e))return this.sanitizedSomething=!0,!Object.hasOwn(Dk,e);this.buf.push("<"),this.buf.push(e);let i=!1;if(e==="a"||e==="area"){let o=n.getAttribute("target");o&&!Nk.test(o)&&(i=!0)}let r=n.attributes;for(let o=0;o<r.length;o++){let a=r.item(o),s=a.name,l=s.toLowerCase();if(!Object.hasOwn(Ek,l)){this.sanitizedSomething=!0;continue}let c=a.value;if(zw[l]&&(c=ks(c)),l==="rel"){let d=this.sanitizeRel(c,i);if(i=!1,d===null)continue;c=d}this.buf.push(" ",s,'="',k_(c),'"')}return i&&this.buf.push(' rel="noopener"'),this.buf.push(">"),!0}sanitizeRel(n,e){let i=I_.test(n),r=e&&!Ik.test(n);if(!i&&!r)return n;i&&(this.sanitizedSomething=!0);let o=n.split(kk).filter(a=>a&&!I_.test(a));return r&&o.push("noopener"),o.length===0?null:o.join(" ")}endElement(n){let e=C_(n).toLowerCase();Object.hasOwn(N_,e)&&!Object.hasOwn(Vw,e)&&(this.buf.push("</"),this.buf.push(e),this.buf.push(">"))}chars(n){this.buf.push(k_(n))}},Mk=/[\uD800-\uDBFF][\uDC00-\uDFFF]/g,Tk=/([^\#-~ |!])/g;function k_(t){return t.replace(/&/g,"&amp;").replace(Mk,function(n){let e=n.charCodeAt(0),i=n.charCodeAt(1);return"&#"+((e-55296)*1024+(i-56320)+65536)+";"}).replace(Tk,function(n){return"&#"+n.charCodeAt(0)+";"}).replace(/</g,"&lt;").replace(/>/g,"&gt;")}var ad;function Nh(t,n){let e=null;try{ad=ad||bk(t);let i=n?String(n):"";e=ad.getInertBodyElement(i);let r=5,o=i;do{if(r===0)throw new Error("Failed to sanitize html because the input is unstable");r--,i=o,o=e.innerHTML,M_(e),e=null,e=ad.getInertBodyElement(i)}while(i!==o);let s=new Xp().sanitizeChildren(Uw(e)||e);return Ad(s)}finally{e&&M_(e)}}function M_(t){let n=Uw(t)||t;for(;n.firstChild;)n.firstChild.remove()}function Uw(t){return"content"in t&&Ak(t)?t.content:null}function Ak(t){return t.nodeType===Node.ELEMENT_NODE&&t.nodeName==="TEMPLATE"}function Rk(t,n){return t.createText(n)}function Ok(t,n,e){t.setValue(n,e)}function Hw(t,n,e){return t.createElement(n,e)}function io(t,n,e,i,r){t.insertBefore(n,e,i,r)}function $w(t,n,e){t.appendChild(n,e)}function T_(t,n,e,i,r){i!==null?io(t,n,e,i,r):$w(t,n,e)}function Gw(t,n,e,i){t.removeChild(null,n,e,i)}function Fk(t,n,e,i,r,o,a){if(o==null)a?.(o,i||"",r),t.removeAttribute(n,r,e);else{let s=a==null?jo(o):a(o,i||"",r);t.setAttribute(n,r,s,e)}}function Pk(t,n,e){t.setAttribute(n,"style",e)}function Lk(t,n,e){e===""?t.removeAttribute(n,"class"):t.setAttribute(n,"class",e)}function Ww(t,n,e){let{mergedAttrs:i,classes:r,styles:o}=e;i!==null&&KI(t,n,i),r!==null&&Lk(t,n,r),o!==null&&Pk(t,n,o)}function Vk(t,n=!0){if(t[0]!=":")return[null,t];let e=t.indexOf(":",1);if(e===-1||e===1){if(n)throw new Error(`Unsupported format "${t}" expecting ":namespace:name"`);return[null,t]}return[t.slice(1,e),t.slice(e+1)]}function qw(t){let n=Qw();return n?n.sanitize(Me.URL,t)||"":Ni(t,"URL")?Qt(t):ks(jo(t))}function Kw(t){let n=Qw();if(n)return Np(n.sanitize(Me.RESOURCE_URL,t)||"");if(t==null)return Np("");if(Ni(t,"ResourceURL"))return Np(Qt(t));throw new b(-904,!1)}function jk(t,n){switch(Bk(t,n)){case Me.RESOURCE_URL:return Kw;case Me.URL:return qw;default:return null}}function Ih(t,n,e){return jk(n,e)?.(t)??t}function Qw(){let t=W();return t&&t[Nn].sanitizer}function Bk(t,n){let[e,i]=zk(t);return By(i,n,e)}function zk(t){t=t.toLowerCase();let n=Vk(t,!1);if(n[0])return n;let i=In()===-1?null:eo(),r=i?.namespace;if(t==="#host"&&i?.type===2){let o=Gt(i,W());if(o.tagName&&(t=o.tagName.toLowerCase()),r==null){let a=o.namespaceURI;r=a&&Lw[a]}}return[r,t]}function Uk(t){return t instanceof Function?t():t}function Hk(t,n,e){let i=t.length;for(;;){let r=t.indexOf(n,e);if(r===-1)return r;if(r===0||t.charCodeAt(r-1)<=32){let o=n.length;if(r+o===i||t.charCodeAt(r+o)<=32)return r}e=r+1}}var Yw="ng-template";function $k(t,n,e,i){let r=0;if(i){for(;r<n.length&&typeof n[r]=="string";r+=2)if(n[r]==="class"&&Hk(n[r+1].toLowerCase(),e,0)!==-1)return!0}else if(kh(t))return!1;if(r=n.indexOf(1,r),r>-1){let o;for(;++r<n.length&&typeof(o=n[r])=="string";)if(o.toLowerCase()===e)return!0}return!1}function kh(t){return t.type===4&&t.value!==Yw}function Gk(t,n,e){let i=t.type===4&&!e?Yw:t.value;return n===i}function Wk(t,n,e){let i=4,r=t.attrs,o=r!==null?Qk(r):0,a=!1;for(let s=0;s<n.length;s++){let l=n[s];if(typeof l=="number"){if(!a&&!An(i)&&!An(l))return!1;if(a&&An(l))continue;a=!1,i=l|i&1;continue}if(!a)if(i&4){if(i=2|i&1,l!==""&&!Gk(t,l,e)||l===""&&n.length===1){if(An(i))return!1;a=!0}}else if(i&8){if(r===null||!$k(t,r,l,e)){if(An(i))return!1;a=!0}}else{let c=n[++s],d=qk(l,r,kh(t),e);if(d===-1){if(An(i))return!1;a=!0;continue}if(c!==""){let u;if(d>o?u="":u=r[d+1].toLowerCase(),i&2&&c!==u){if(An(i))return!1;a=!0}}}}return An(i)||a}function An(t){return(t&1)===0}function qk(t,n,e,i){if(n===null)return-1;let r=0;if(i||!e){let o=!1;for(;r<n.length;){let a=n[r];if(a===t)return r;if(a===3||a===6)o=!0;else if(a===1||a===2){let s=n[++r];for(;typeof s=="string";)s=n[++r];continue}else{if(a===4)break;if(a===0){r+=4;continue}}r+=o?1:2}return-1}else return Yk(n,t)}function Zw(t,n,e=!1){for(let i=0;i<n.length;i++)if(Wk(t,n[i],e))return!0;return!1}function Kk(t){let n=t.attrs;if(n!=null){let e=n.indexOf(5);if((e&1)===0)return n[e+1]}return null}function Qk(t){for(let n=0;n<t.length;n++){let e=t[n];if(uw(e))return n}return t.length}function Yk(t,n){let e=t.indexOf(4);if(e>-1)for(e++;e<t.length;){let i=t[e];if(typeof i=="number")return-1;if(i===n)return e;e++}return-1}function Zk(t,n){e:for(let e=0;e<n.length;e++){let i=n[e];if(t.length===i.length){for(let r=0;r<t.length;r++)if(t[r]!==i[r])continue e;return!0}}return!1}function A_(t,n){return t?":not("+n.trim()+")":n}function Xk(t){let n=t[0],e=1,i=2,r="",o=!1;for(;e<t.length;){let a=t[e];if(typeof a=="string")if(i&2){let s=t[++e];r+="["+a+(s.length>0?'="'+s+'"':"")+"]"}else i&8?r+="."+a:i&4&&(r+=" "+a);else r!==""&&!An(a)&&(n+=A_(o,r),r=""),i=a,o=o||!An(i);e++}return r!==""&&(n+=A_(o,r)),n}function Xw(t){return t.map(Xk).join(",")}function Jk(t){let n=[],e=[],i=1,r=2;for(;i<t.length;){let o=t[i];if(typeof o=="string")r===2?o!==""&&n.push(o,t[++i]):r===8&&e.push(o);else{if(!An(r))break;r=o}i++}return e.length&&n.push(1,...e),n}var Yt={},Kn=(function(t){return t[t.Important=1]="Important",t[t.DashCase=2]="DashCase",t})(Kn||{}),eM;function Mh(t,n){return eM(t,n)}var Th=new Set;var v$=typeof document<"u"&&typeof document?.documentElement?.getAnimations=="function";var Rd=(function(t){return t[t.CHANGE_DETECTION=0]="CHANGE_DETECTION",t[t.AFTER_NEXT_RENDER=1]="AFTER_NEXT_RENDER",t})(Rd||{}),Qn=new y(""),R_=new Set;function on(t){R_.has(t)||(R_.add(t),performance?.mark?.("mark_feature_usage",{detail:{feature:t}}))}var Od=(()=>{class t{impl=null;execute(){this.impl?.execute()}static \u0275prov=O({token:t,providedIn:"root",factory:()=>new t})}return t})(),Ah=[0,1,2,3],Rh=(()=>{class t{ngZone=m(I);scheduler=m(Cn);errorHandler=m(Pt,{optional:!0});sequences=new Set;deferredRegistrations=new Set;executing=!1;constructor(){m(Qn,{optional:!0})}execute(){let e=this.sequences.size>0;e&&Ae(Ee.AfterRenderHooksStart),this.executing=!0;for(let i of Ah)for(let r of this.sequences)if(!(r.erroredOrDestroyed||!r.hooks[i]))try{r.pipelinedValue=this.ngZone.runOutsideAngular(()=>this.maybeTrace(()=>{let o=r.hooks[i];return o(r.pipelinedValue)},r.snapshot))}catch(o){r.erroredOrDestroyed=!0,this.errorHandler?.handleError(o)}this.executing=!1;for(let i of this.sequences)i.afterRun(),i.once&&(this.sequences.delete(i),i.destroy());for(let i of this.deferredRegistrations)this.sequences.add(i);this.deferredRegistrations.size>0&&this.scheduler.notify(7),this.deferredRegistrations.clear(),e&&Ae(Ee.AfterRenderHooksEnd)}register(e){let{view:i}=e;i!==void 0?((i[Yr]??=[]).push(e),Jr(i),i[Y]|=4096):this.addSequence(e)}addSequence(e){this.executing?this.deferredRegistrations.add(e):this.sequences.add(e),this.scheduler.notify(7)}unregister(e){this.executing&&this.sequences.has(e)?(e.erroredOrDestroyed=!0,e.pipelinedValue=void 0,e.once=!0):(this.sequences.delete(e),this.deferredRegistrations.delete(e))}maybeTrace(e,i){return i?i.run(Rd.AFTER_NEXT_RENDER,e):e()}static \u0275prov=O({token:t,providedIn:"root",factory:()=>new t})}return t})(),ws=class{impl;hooks;view;once;snapshot;erroredOrDestroyed=!1;pipelinedValue=void 0;unregisterOnDestroy;constructor(n,e,i,r,o,a=null){this.impl=n,this.hooks=e,this.view=i,this.once=r,this.snapshot=a,this.unregisterOnDestroy=o?.onDestroy(()=>this.destroy())}afterRun(){this.erroredOrDestroyed=!1,this.pipelinedValue=void 0,this.snapshot?.dispose(),this.snapshot=null}destroy(){this.impl.unregister(this),this.unregisterOnDestroy?.();let n=this.view?.[Yr];n&&(this.view[Yr]=n.filter(e=>e!==this))}};function Fn(t,n){let e=n?.injector??m(fe);return on("NgAfterNextRender"),nM(t,e,n,!0)}function tM(t){return t instanceof Function?[void 0,void 0,t,void 0]:[t.earlyRead,t.write,t.mixedReadWrite,t.read]}function nM(t,n,e,i){let r=n.get(Od);r.impl??=n.get(Rh);let o=n.get(Qn,null,{optional:!0}),a=e?.manualCleanup!==!0?n.get(qe):null,s=n.get(Ko,null,{optional:!0}),l=new ws(r.impl,tM(t),s?.view,i,a,o?.snapshot(null));return r.impl.register(l),l}var dr=null,Jw=null;function O_(t,n,e,i){dr?.maybeQueueEnterAnimation(t,n,e,i)}function F_(t,n,e,i){dr===null?i(!1):dr.runLeaveAnimationsWithCallback(t,n,e,i)}function iM(t,n,e){dr?.cancelLeavingNodes(t,n,e)}function rM(t,n,e){dr?.trackLeavingNodes(t,n,e)}function P_(t){return dr!==null&&dr.reusedNodes.has(t)}function Ip(t){dr?.reusedNodes.delete(t)}function oM(t){Jw?.initViewDetachAnimations(t)}function aM(t){Jw?.clearViewDetachAnimations(t)}function Yo(t,n,e,i,r,o,a,s){if(r!=null){let l,c=!1;hn(r)?l=r:xi(r)&&(c=!0,r=r[Dn]);let d=It(r);t===0&&i!==null?(O_(s,i,o,e),a==null?$w(n,i,d):io(n,i,d,a||null,!0)):t===1&&i!==null?(io(n,i,d,a||null,!0),iM(o,d,s),P_(d)||O_(s,i,o,e)):t===2?(s?.[Vy]?.leave?.has(o.index)&&rM(o,d,s),Ip(d),F_(s,o,e,u=>{if(P_(d)){Ip(d);return}Gw(n,d,c,u)})):t===3&&(Ip(d),F_(s,o,e,()=>{n.destroyNode(d)})),l!=null&&bM(n,t,e,l,o,i,a)}}function sM(t,n){ex(t,n),n[Dn]=null,n[xt]=null}function lM(t,n,e,i,r,o){i[Dn]=r,i[xt]=n,Pd(t,i,e,1,r,o)}function ex(t,n){n[Nn].changeDetectionScheduler?.notify(9),Pd(t,n,n[je],2,null,null)}function cM(t){let n=t[Ho];if(!n)return kp(t[U],t);for(;n;){let e=null;if(xi(n))e=n[Ho];else{let i=n[it];i&&(e=i)}if(!e){for(;n&&!n[pn]&&n!==t;)xi(n)&&kp(n[U],n),n=n[tt];n===null&&(n=t),xi(n)&&kp(n[U],n),e=n&&n[pn]}n=e}}function Oh(t,n){let e=t[Zr],i=e.indexOf(n);e.splice(i,1)}function Fd(t,n){if(Xr(n))return;let e=n[je];e.destroyNode&&Pd(t,n,e,3,null,null),cM(n)}function kp(t,n){if(Xr(n))return;let e=R(null);try{n[Y]&=-129,n[Y]|=256,n[rn]&&Qi(n[rn]),uM(t,n),dM(t,n),n[U].type===1&&n[je].destroy();let i=n[wi];if(i!==null&&hn(n[tt])){i!==n[tt]&&Oh(i,n);let r=n[Wn];r!==null&&r.detachView(t)}zp(n)}finally{R(e)}}function dM(t,n){let e=t.cleanup,i=n[Uo];if(e!==null)for(let a=0;a<e.length-1;a+=2)if(typeof e[a]=="string"){let s=e[a+3];s>=0?i[s]():i[-s].unsubscribe(),a+=2}else{let s=i[e[a+1]];e[a].call(s)}i!==null&&(n[Uo]=null);let r=n[bi];if(r!==null){n[bi]=null;for(let a=0;a<r.length;a++){let s=r[a];s()}}let o=n[vi];if(o!==null){n[vi]=null;for(let a of o)a.destroy()}}function uM(t,n){let e;if(t!=null&&(e=t.destroyHooks)!=null)for(let i=0;i<e.length;i+=2){let r=n[e[i]];if(!(r instanceof ro)){let o=e[i+1];if(Array.isArray(o))for(let a=0;a<o.length;a+=2){let s=r[o[a]],l=o[a+1];Ae(Ee.LifecycleHookStart,s,l);try{l.call(s)}finally{Ae(Ee.LifecycleHookEnd,s,l)}}else{Ae(Ee.LifecycleHookStart,r,o);try{o.call(r)}finally{Ae(Ee.LifecycleHookEnd,r,o)}}}}}function tx(t,n,e){if(n===null)throw new b(510,!1);return mM(t,n.parent,e)}function mM(t,n,e){let i=n;for(;i!==null&&i.type&168;)n=i,i=n.parent;if(i===null)return e[Dn];if(Si(i)){let{encapsulation:r}=t.data[i.directiveStart+i.componentOffset];if(r===On.None||r===On.Emulated)return null}return Gt(i,e)}function nx(t,n,e){return pM(t,n,e)}function fM(t,n,e){return t.type&40?Gt(t,e):null}var pM=fM,L_;function Fh(t,n,e,i){let r=tx(t,i,n),o=n[je],a=i.parent||n[xt],s=nx(a,i,n);if(r!=null)if(Array.isArray(e))for(let l=0;l<e.length;l++)T_(o,r,e[l],s,!1);else T_(o,r,e,s,!1);L_!==void 0&&L_(o,i,n,e,r)}function vs(t,n){if(n!==null){let e=n.type;if(e&3)return Gt(n,t);if(e&4)return Jp(-1,t[n.index]);if(e&8){let i=n.child;if(i!==null)return vs(t,i);{let r=t[n.index];return hn(r)?Jp(-1,r):It(r)}}else{if(e&128)return vs(t,n.next);if(e&32)return Mh(n,t)()||It(t[n.index]);{let i=ix(t,n);if(i!==null){if(Array.isArray(i))return i[0];let r=yi(t[Nt]);return vs(r,i)}else return vs(t,n.next)}}}return null}function ix(t,n){if(n!==null){let i=t[Nt][xt],r=n.projection;return i.projection[r]}return null}function Jp(t,n){let e=it+t+1;if(e<n.length){let i=n[e],r=i[U].firstChild;if(r!==null)return vs(i,r)}return n[ar]}function Ph(t,n,e,i,r,o,a){for(;e!=null;){let s=i[Gn];if(e.type===128){e=e.next;continue}let l=i[e.index],c=e.type;if(a&&n===0&&(l&&ta(It(l),i),e.flags|=2),!Td(e))if(c&8)Ph(t,n,e.child,i,r,o,!1),Yo(n,t,s,r,l,e,o,i);else if(c&32){let d=Mh(e,i),u;for(;u=d();)Yo(n,t,s,r,u,e,o,i);Yo(n,t,s,r,l,e,o,i)}else c&16?rx(t,n,i,e,r,o):Yo(n,t,s,r,l,e,o,i);e=a?e.projectionNext:e.next}}function Pd(t,n,e,i,r,o){t.type===3?hM(e,i,n,r,o):Ph(e,i,t.firstChild,n,r,o,!1)}function hM(t,n,e,i,r){let a=e[U].firstChild,s=a.next,l=It(e[a.index]),c=It(e[s.index]),d=s.index+1,u=e[d];if(n===1||n===0)i!==null&&(u&&u.hasChildNodes()?io(t,i,u,r,!0):(io(t,i,l,r,!0),io(t,i,c,r,!0)));else if(n===2){if(u||(u=document.createDocumentFragment(),e[d]=u),l&&l.parentNode===u)return;let p=l;for(;p!==null;){let f=p.nextSibling;if(u.appendChild(p),p===c)break;p=f}}}function gM(t,n,e){let i=n[je],r=tx(t,e,n),o=e.parent||n[xt],a=nx(o,e,n);rx(i,0,n,e,r,a)}function rx(t,n,e,i,r,o){let a=e[Nt],l=a[xt].projection[i.projection];if(Array.isArray(l))for(let c=0;c<l.length;c++){let d=l[c];Yo(n,t,e[Gn],r,d,i,o,e)}else{let c=l,d=a[tt];Cw(i)&&(c.flags|=128),Ph(t,n,c,d,r,o,!0)}}function bM(t,n,e,i,r,o,a){let s=i[ar],l=It(i);if(s!==l&&Yo(n,t,e,o,s,r,a),(i[Y]&4)===0)for(let c=it;c<i.length;c++){let d=i[c];Pd(d[U],d,t,n,o,s)}}function vM(t,n,e,i,r){if(n)r?t.addClass(e,i):t.removeClass(e,i);else{let o=i.indexOf("-")===-1?void 0:Kn.DashCase;r==null?t.removeStyle(e,i,o):(typeof r=="string"&&r.endsWith("!important")&&(r=r.slice(0,-10),o|=Kn.Important),t.setStyle(e,i,r,o))}}function Lh(t,n,e,i,r,o,a,s,l,c,d){let u=Je+i,p=u+r,f=yM(u,p),h=typeof c=="function"?c():c;return f[U]={type:t,blueprint:f,template:e,queries:null,viewQuery:s,declTNode:n,data:f.slice().fill(null,u),bindingStartIndex:u,expandoStartIndex:p,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof o=="function"?o():o,pipeRegistry:typeof a=="function"?a():a,firstChild:null,schemas:l,consts:h,incompleteFirstPass:!1,ssrId:d}}function yM(t,n){let e=[];for(let i=0;i<n;i++)e.push(i<t?null:Yt);return e}function _M(t){let n=t.tView;return n===null||n.incompleteFirstPass?t.tView=Lh(1,null,t.template,t.decls,t.vars,t.directiveDefs,t.pipeDefs,t.viewQuery,t.schemas,t.consts,t.id):n}function Vh(t,n,e,i,r,o,a,s,l,c,d){let u=n.blueprint.slice();return u[Dn]=r,u[Y]=i|4|128|8|64|1024,(c!==null||t&&t[Y]&2048)&&(u[Y]|=2048),op(u),u[tt]=u[Kr]=t,u[nt]=e,u[Nn]=a||t&&t[Nn],u[je]=s||t&&t[je],u[Gn]=l||t&&t[Gn]||null,u[xt]=o,u[us]=ck(),u[or]=d,u[Jf]=c,u[Nt]=n.type==2?t[Nt]:u,u}function wM(t,n,e){let i=Gt(n,t),r=_M(e),o=t[Nn].rendererFactory,a=jh(t,Vh(t,r,null,ox(e),i,n,null,o.createRenderer(i,e),null,null,null));return t[n.index]=a}function ox(t){let n=16;return t.onPush&&(n=64),n}function ax(t,n,e,i){if(e===0)return-1;let r=n.length;for(let o=0;o<e;o++)n.push(i),t.blueprint.push(i),t.data.push(null);return r}function jh(t,n){return t[Ho]?t[Xf][pn]=n:t[Ho]=n,t[Xf]=n,n}function D(t=1){sx($e(),W(),In()+t,!1)}function sx(t,n,e,i){if(!i)if((n[Y]&3)===3){let o=t.preOrderCheckHooks;o!==null&&ld(n,o,e)}else{let o=t.preOrderHooks;o!==null&&cd(n,o,0,e)}lr(e)}var Ts=(function(t){return t[t.None=0]="None",t[t.SignalBased=1]="SignalBased",t[t.HasDecoratorInputTransform=2]="HasDecoratorInputTransform",t})(Ts||{});function oo(t,n,e,i){let r=R(null);try{let[o,a,s]=t.inputs[e],l=null;(a&Ts.SignalBased)!==0&&(l=n[o][ot]),l!==null&&l.transformFn!==void 0?i=l.transformFn(i):s!==null&&(i=s.call(n,i)),t.setInput!==null?t.setInput(n,l,i,e,o):aw(n,l,o,i)}finally{R(r)}}function lx(t,n,e,i,r){let o=In(),a=i&2;try{lr(-1),a&&n.length>Je&&sx(t,n,Je,!1);let s=a?Ee.TemplateUpdateStart:Ee.TemplateCreateStart;Ae(s,r,e),e(i,r)}finally{lr(o);let s=a?Ee.TemplateUpdateEnd:Ee.TemplateCreateEnd;Ae(s,r,e)}}function cx(t,n,e){fx(t,n,e),(e.flags&64)===64&&px(t,n,e)}function Ld(t,n,e=Gt){let i=n.localNames;if(i!==null){let r=n.index+1;for(let o=0;o<i.length;o+=2){let a=i[o+1],s=a===-1?e(n,t):t[a];t[r++]=s}}}function xM(t,n,e,i){let o=i.get(Rw,Aw)||e===On.ShadowDom||e===On.ExperimentalIsolatedShadowDom,a=t.selectRootElement(n,o);return SM(a),a}function SM(t){CM(t)}var CM=()=>null;function EM(t){return t==="class"?"className":t==="for"?"htmlFor":t==="formaction"?"formAction":t==="innerHtml"?"innerHTML":t==="readonly"?"readOnly":t==="tabindex"?"tabIndex":t}function dx(t,n,e,i,r,o){let a=n[U];if(Bh(t,a,n,e,i)){Si(t)&&DM(n,t.index);return}t.type&3&&(e=EM(e)),ux(t,n,e,i,r,o)}function ux(t,n,e,i,r,o){if(t.type&3){let a=Gt(t,n);i=o!=null?o(i,t.value||"",e):i,i=mx(e,a,i),r.setProperty(a,e,i)}else t.type&12}function mx(t,n,e,i=!1){return t==="src"&&(n.tagName==="IMG"||n.tagName==="VIDEO")?e==null?i?e:"":Qt(e):e}function DM(t,n){let e=gn(n,t);e[Y]&16||(e[Y]|=64)}function fx(t,n,e){let i=e.directiveStart,r=e.directiveEnd;Si(e)&&wM(n,e,t.data[i+e.componentOffset]),t.firstCreatePass||gd(e,n);let o=e.initialInputs;for(let a=i;a<r;a++){let s=t.data[a],l=_s(n,t,a,e);if(ta(l,n),o!==null&&kM(n,a-i,l,s,e,o),Ci(s)){let c=gn(e.index,n);c[nt]=_s(n,t,a,e)}}}function px(t,n,e){let i=e.directiveStart,r=e.directiveEnd,o=e.index,a=t_();try{lr(o);for(let s=i;s<r;s++){let l=t.data[s],c=n[s];qc(s),(l.hostBindings!==null||l.hostVars!==0||l.hostAttrs!==null)&&NM(l,c)}}finally{lr(-1),qc(a)}}function NM(t,n){t.hostBindings!==null&&t.hostBindings(1,n)}function hx(t,n){let e=t.directiveRegistry,i=null;if(e)for(let r=0;r<e.length;r++){let o=e[r];Zw(n,o.selectors,!1)&&(i??=[],Ci(o)?i.unshift(o):i.push(o))}return i}function IM(t,n,e,i,r,o){let a=Gt(t,n);i=mx(e,a,i,!0),Fk(n[je],a,o,t.value,e,i,r)}function kM(t,n,e,i,r,o){let a=o[n];if(a!==null)for(let s=0;s<a.length;s+=2){let l=a[s],c=a[s+1];oo(i,e,l,c)}}function gx(t,n,e,i,r){let o=Je+e,a=n[U],s=r(a,n,t,i,e);n[o]=s,Wo(t,!0);let l=t.type===2;return l?(Ww(n[je],s,t),(Wy()===0||fs(t))&&ta(s,n),qy()):ta(s,n),Zc()&&(!l||!Td(t))&&Fh(a,n,s,t),t}function bx(t){let n=t;return hp()?gp():(n=n.parent,Wo(n,!1)),n}function MM(t,n){let e=t[Gn];if(!e)return;let i;try{i=e.get(Kt,null)}catch(r){i=null}i?.(n)}function Bh(t,n,e,i,r){let o=t.inputs?.[i],a=t.hostDirectiveInputs?.[i],s=!1;if(a)for(let l=0;l<a.length;l+=2){let c=a[l],d=a[l+1],u=n.data[c];oo(u,e[c],d,r),s=!0}if(o)for(let l of o){let c=e[l],d=n.data[l];oo(d,c,i,r),s=!0}return s}function TM(t,n,e,i,r,o){let a=null,s=null,l=null,c=!1,d=t.directiveToIndex.get(i.type);if(typeof d=="number"?a=d:[a,s,l]=d,s!==null&&l!==null&&t.hostDirectiveInputs&&Object.hasOwn(t.hostDirectiveInputs,r)){let u=t.hostDirectiveInputs[r];for(let p=0;p<u.length;p+=2){let f=u[p];if(f>=s&&f<=l){let h=n.data[f],v=u[p+1];oo(h,e[f],v,o),c=!0}else if(f>l)break}}return a!==null&&Object.hasOwn(i.inputs,r)&&(oo(i,e[a],r,o),c=!0),c}function AM(t,n){let e=gn(n,t),i=e[U];RM(i,e);let r=e[Dn];r!==null&&e[or]===null&&(e[or]=Hp(r,e[Gn])),Ae(Ee.ComponentStart);try{zh(i,e,e[nt])}finally{Ae(Ee.ComponentEnd,e[nt])}}function RM(t,n){for(let e=n.length;e<t.blueprint.length;e++)n.push(t.blueprint[e])}function zh(t,n,e){Qc(n);try{let i=t.viewQuery;i!==null&&$p(1,i,e);let r=t.template;r!==null&&lx(t,n,r,1,e),t.firstCreatePass&&(t.firstCreatePass=!1),n[Wn]?.finishViewCreation(t),t.staticContentQueries&&Ow(t,n),t.staticViewQueries&&$p(2,t.viewQuery,e);let o=t.components;o!==null&&OM(n,o)}catch(i){throw t.firstCreatePass&&(t.incompleteFirstPass=!0,t.firstCreatePass=!1),i}finally{n[Y]&=-5,Yc()}}function OM(t,n){for(let e=0;e<n.length;e++)AM(t,n[e])}function As(t,n,e,i){let r=R(null);try{let o=n.tView,a=Vh(t,o,e,16,null,n,null,null,i?.injector??null,i?.embeddedViewInjector??null,i?.dehydratedView??null),s=t[n.index];a[wi]=s;let l=t[Wn];return l!==null&&(a[Wn]=l.createEmbeddedView(o)),zh(o,a,e),a}finally{R(r)}}function na(t,n){return!n||n.firstChild===null||Cw(t)}function xs(t,n,e,i,r=!1){if(t.type===3){let o=t.firstChild,a=o.next,s=It(n[o.index]),l=It(n[a.index]),c=s;for(;c!==null&&(i.push(c),c!==l);)c=c.nextSibling;return i}for(;e!==null;){if(e.type===128){e=r?e.projectionNext:e.next;continue}let o=n[e.index];if(o!==null)if(hn(o)){let s=o[ar];s!==o[Dn]&&i.push(It(o)),o[Y]&4||vx(o,i),i.push(s)}else i.push(It(o));let a=e.type;if(a&8)xs(t,n,e.child,i);else if(a&32){let s=Mh(e,n),l;for(;l=s();)i.push(l)}else if(a&16){let s=ix(n,e);if(Array.isArray(s))i.push(...s);else{let l=yi(n[Nt]);xs(l[U],l,s,i,!0)}}e=r?e.projectionNext:e.next}return i}function vx(t,n){for(let e=it;e<t.length;e++){let i=t[e],r=i[U].firstChild;r!==null&&xs(i[U],i,r,n)}}function yx(t){if(t[Yr]!==null){for(let n of t[Yr])n.impl.addSequence(n);t[Yr].length=0}}var _x=[];function FM(t){return t[rn]??PM(t)}function PM(t){let n=_x.pop()??Object.create(VM);return n.lView=t,n}function LM(t){t.lView[rn]!==t&&(t.lView=null,_x.push(t))}var VM=G(g({},Wi),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:t=>{Jr(t.lView)},consumerOnSignalRead(){this.lView[rn]=this}});function jM(t){let n=t[rn]??Object.create(BM);return n.lView=t,n}var BM=G(g({},Wi),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:t=>{let n=yi(t.lView);for(;n&&!wx(n[U]);)n=yi(n);n&&ap(n)},consumerOnSignalRead(){this.lView[rn]=this}});function wx(t){return t.type!==2}function xx(t){if(t[vi]===null)return;let n=!0;for(;n;){let e=!1;for(let i of t[vi])if(i.dirty&&(e=!0,i.zone===null||Zone.current===i.zone?i.run():i.zone.run(()=>i.run()),t[vi]===null))return;n=e&&!!(t[Y]&4096)}}var zM=100;function Sx(t,n=0){let i=t[Nn].rendererFactory,r=!1;r||i.begin?.();try{UM(t,n)}finally{r||i.end?.()}}function UM(t,n){let e=bp();try{is(!0),eh(t,n);let i=0;for(;ps(t);){if(i===zM)throw new b(103,!1);i++,eh(t,1)}}finally{is(e)}}function HM(t,n,e,i){if(Xr(n))return;let r=n[Y],o=!1,a=!1;Qc(n);let s=!0,l=null,c=null;o||(wx(t)?(c=FM(n),l=si(c)):Wl()===null?(s=!1,c=jM(n),l=si(c)):n[rn]&&(Qi(n[rn]),n[rn]=null));try{op(n),Xy(t.bindingStartIndex),e!==null&&lx(t,n,e,2,i);let d=(r&3)===3;if(!o)if(d){let f=t.preOrderCheckHooks;f!==null&&ld(n,f,null)}else{let f=t.preOrderHooks;f!==null&&cd(n,f,0,null),Ep(n,0)}if(a||$M(n),xx(n),Ex(n,0),t.contentQueries!==null&&Ow(t,n),!o)if(d){let f=t.contentCheckHooks;f!==null&&ld(n,f)}else{let f=t.contentHooks;f!==null&&cd(n,f,1),Ep(n,1)}WM(t,n);let u=t.components;u!==null&&Nx(n,u,0);let p=t.viewQuery;if(p!==null&&$p(2,p,i),!o)if(d){let f=t.viewCheckHooks;f!==null&&ld(n,f)}else{let f=t.viewHooks;f!==null&&cd(n,f,2),Ep(n,2)}if(t.firstUpdatePass===!0&&(t.firstUpdatePass=!1),n[Bc]){for(let f of n[Bc])f();n[Bc]=null}o||(yx(n),n[Y]&=-73)}catch(d){Cx(n,d,!o)}finally{c!==null&&(Ki(c,l),s&&LM(c)),Yc()}}function Cx(t,n,e=!1){let i=!1,r=n,o=t,a=R(null);try{for(;o!==null;){if(hn(o)){o=o[tt];continue}let s=o[$o];if(s)try{let l=t[Nt][nt],c=l?.constructor,d={declarationInstance:l,declarationType:c,caughtBy:s},u=R(null);try{s(m_(r),d)}finally{R(u)}i=!0;break}catch(l){r=l}o=o[tt]}}finally{R(a)}if(!i)throw e&&Jr(t),r}function Ex(t,n){for(let e=Dw(t);e!==null;e=Nw(e))for(let i=it;i<e.length;i++){let r=e[i];Dx(r,n)}}function $M(t){for(let n=Dw(t);n!==null;n=Nw(n)){if(!(n[Y]&2))continue;let e=n[Zr];for(let i=0;i<e.length;i++){let r=e[i];ap(r)}}}function GM(t,n,e){Ae(Ee.ComponentStart);let i=gn(n,t);try{Dx(i,e)}finally{Ae(Ee.ComponentEnd,i[nt])}}function Dx(t,n){Hc(t)&&eh(t,n)}function eh(t,n){let i=t[U],r=t[Y],o=t[rn],a=!!(n===0&&r&16);if(a||=!!(r&64&&n===0),a||=!!(r&1024),a||=!!(o?.dirty&&No(o)),a||=!1,o&&(o.dirty=!1),t[Y]&=-5121,a)HM(i,t,i.template,t[nt]);else if(r&4096){let s=R(null);try{try{xx(t)}catch(c){Cx(t,c,!0)}Ex(t,1);let l=i.components;l!==null&&Nx(t,l,1),yx(t)}finally{R(s)}}}function Nx(t,n,e){for(let i=0;i<n.length;i++)GM(t,n[i],e)}function WM(t,n){let e=t.hostBindingOpCodes;if(e!==null)try{for(let i=0;i<e.length;i++){let r=e[i];if(r<0)lr(~r);else{let o=r,a=e[++i],s=e[++i];e_(a,o);let l=n[o];Ae(Ee.HostBindingsUpdateStart,l);try{s(2,l)}finally{Ae(Ee.HostBindingsUpdateEnd,l)}}}}finally{lr(-1)}}function Uh(t,n){let e=bp()?64:1088;for(t[Nn].changeDetectionScheduler?.notify(n);t;){t[Y]|=e;let i=yi(t);if(Go(t)&&!i)return t;t=i}return null}function Ix(t,n,e,i){return[t,!0,0,n,null,i,null,e,null,null]}function kx(t,n){let e=it+n;if(e<t.length)return t[e]}function Rs(t,n,e,i=!0){let r=n[U];if(qM(r,n,t,e),i){let a=Jp(e,t),s=n[je],l=s.parentNode(t[ar]);l!==null&&lM(r,t[xt],s,n,l,a)}let o=n[or];o!==null&&o.firstChild!==null&&(o.firstChild=null)}function Mx(t,n){let e=Ss(t,n);return e!==void 0&&Fd(e[U],e),e}function Ss(t,n){if(t.length<=it)return;let e=it+n,i=t[e];if(i){let r=i[wi];r!==null&&r!==t&&Oh(r,i),n>0&&(t[e-1][pn]=i[pn]);let o=cs(t,it+n);sM(i[U],i);let a=o[Wn];a!==null&&a.detachView(o[U]),i[tt]=null,i[pn]=null,i[Y]&=-129}return i}function qM(t,n,e,i){let r=it+i,o=e.length;i>0&&(e[r-1][pn]=n),i<o-it?(n[pn]=e[r],Gf(e,it+i,n)):(e.push(n),n[pn]=null),n[tt]=e;let a=n[wi];a!==null&&e!==a&&Tx(a,n);let s=n[Wn];s!==null&&s.insertView(t),$c(n),n[Y]|=128}function Tx(t,n){let e=t[Zr],i=n[tt];if(xi(i))t[Y]|=2;else{let r=i[tt][Nt];n[Nt]!==r&&(t[Y]|=2)}e===null?t[Zr]=[n]:e.push(n)}var ur=class{_lView;_cdRefInjectingView;_appRef=null;_attachedToViewContainer=!1;exhaustive;get rootNodes(){let n=this._lView,e=n[U];return xs(e,n,e.firstChild,[])}constructor(n,e){this._lView=n,this._cdRefInjectingView=e}get context(){return this._lView[nt]}set context(n){this._lView[nt]=n}get destroyed(){return Xr(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let n=this._lView[tt];if(hn(n)){let e=n[ms],i=e?e.indexOf(this):-1;i>-1&&(Ss(n,i),cs(e,i))}this._attachedToViewContainer=!1}Fd(this._lView[U],this._lView)}onDestroy(n){Gc(this._lView,n)}markForCheck(){Uh(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[Y]&=-129}reattach(){$c(this._lView),this._lView[Y]|=128}detectChanges(){this._lView[Y]|=1024,Sx(this._lView)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new b(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let n=Go(this._lView),e=this._lView[wi];e!==null&&!n&&Oh(e,this._lView),ex(this._lView[U],this._lView)}attachToAppRef(n){if(this._attachedToViewContainer)throw new b(902,!1);this._appRef=n;let e=Go(this._lView),i=this._lView[wi];i!==null&&!e&&Tx(i,this._lView),$c(this._lView)}};var ia=(()=>{class t{_declarationLView;_declarationTContainer;elementRef;static __NG_ELEMENT_ID__=KM;constructor(e,i,r){this._declarationLView=e,this._declarationTContainer=i,this.elementRef=r}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(e,i){return this.createEmbeddedViewImpl(e,i)}createEmbeddedViewImpl(e,i,r){let o=As(this._declarationLView,this._declarationTContainer,e,{embeddedViewInjector:i,dehydratedView:r});return new ur(o)}}return t})();function KM(){return Vd(pt(),W())}function Vd(t,n){return t.type&4?new ia(n,t,oa(t,n)):null}function aa(t,n,e,i,r){let o=t.data[n];if(o===null)o=QM(t,n,e,i,r),Jy()&&(o.flags|=32);else if(o.type&64){o.type=e,o.value=i,o.attrs=r;let a=Ky();o.injectorIndex=a===null?-1:a.injectorIndex}return Wo(o,!0),o}function QM(t,n,e,i,r){let o=pp(),a=hp(),s=a?o:o&&o.parent,l=t.data[n]=ZM(t,s,e,n,i,r);return YM(t,l,o,a),l}function YM(t,n,e,i){t.firstChild===null&&(t.firstChild=n),e!==null&&(i?e.child==null&&n.parent!==null&&(e.child=n):e.next===null&&(e.next=n,n.prev=e))}function ZM(t,n,e,i,r,o){let a=n?n.injectorIndex:-1,s=0;return up()&&(s|=128),{type:e,index:i,insertBeforeIndex:null,injectorIndex:a,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,controlDirectiveIndex:-1,customControlIndex:-1,propertyBindings:null,flags:s,providerIndexes:0,value:r,namespace:_p(),attrs:o,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:n,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}function XM(t){let n=t[ep]??[],i=t[tt][je],r=[];for(let o of n)o.data[Tw]!==void 0?r.push(o):JM(o,i);t[ep]=r}function JM(t,n){let e=0,i=t.firstChild;if(i){let r=t.data[Mw];for(;e<r;){let o=xw(i);Gw(n,i,!1),i=o,e++}}}var eT=()=>null,tT=()=>null;function bd(t,n){return eT(t,n)}function Ax(t,n,e){return tT(t,n,e)}var Rx=class{},St=class{},Ke=class{destroyNode=null;static __NG_ELEMENT_ID__=()=>nT()};function nT(){let t=W(),n=pt(),e=gn(n.index,t);return(xi(e)?e:t)[je]}var Ox=(()=>{class t{static \u0275prov=O({token:t,providedIn:"root",factory:()=>null})}return t})();function Fx(t){return t.debugInfo?.className||t.type.name||null}var ud={},vd=class{injector;parentInjector;constructor(n,e){this.injector=n,this.parentInjector=e}get(n,e,i){let r=this.injector.get(n,ud,i);return r!==ud||e===ud?r:this.parentInjector.get(n,e,i)}};function iT(t,n,e){return t[n]=e}function vn(t,n,e){if(e===Yt)return!1;let i=t[n];return Object.is(i,e)?!1:(t[n]=e,!0)}function rT(t,n,e,i){let r=vn(t,n,e);return vn(t,n+1,i)||r}function Xo(t,n,e){return function i(r){let o=i.__ngNativeEl__;o!==void 0&&uk(r,o);let a=Si(t)?gn(t.index,n):n;Uh(a,5);let s=n[nt],l=V_(n,s,e,r),c=i.__ngNextListenerFn__;for(;c;)l=V_(n,s,c,r)&&l,c=c.__ngNextListenerFn__;return l}}function V_(t,n,e,i){let r=R(null);try{return Ae(Ee.OutputStart,n,e),e(i)!==!1}catch(o){return MM(t,o),!1}finally{Ae(Ee.OutputEnd,n,e),R(r)}}function Px(t,n,e,i,r,o,a,s){let l=fs(t),c=!1,d=null;if(!i&&l&&(d=aT(n,e,o,t.index)),d!==null){let u=d.__ngLastListenerFn__||d;u.__ngNextListenerFn__=a,d.__ngLastListenerFn__=a,c=!0}else{let u=Gt(t,e),p=i?i(u):u;fk(e,p,o,s),i||(s.__ngNativeEl__=u);let f=r.listen(p,o,s);if(!oT(o)){let h=i?v=>i(It(v[t.index])):t.index;Lx(h,n,e,o,s,f,!1)}}return c}function oT(t){return t.startsWith("animation")||t.startsWith("transition")}function aT(t,n,e,i){let r=t.cleanup;if(r!=null)for(let o=0;o<r.length-1;o+=2){let a=r[o];if(a===e&&r[o+1]===i){let s=n[Uo],l=r[o+2];return s&&s.length>l?s[l]:null}typeof a=="string"&&(o+=2)}return null}function Lx(t,n,e,i,r,o,a){let s=n.firstCreatePass?lp(n):null,l=sp(e),c=l.length;l.push(r,o),s&&s.push(i,t,c,(c+1)*(a?-1:1))}function j_(t,n,e,i,r){let o=null,a=null,s=null,l=!1,c=t.directiveToIndex.get(e.type);if(typeof c=="number"?o=c:[o,a,s]=c,a!==null&&s!==null&&t.hostDirectiveOutputs&&Object.hasOwn(t.hostDirectiveOutputs,i)){let d=t.hostDirectiveOutputs[i];for(let u=0;u<d.length;u+=2){let p=d[u];if(p>=a&&p<=s)l=!0,yd(t,n,p,d[u+1],i,r);else if(p>s)break}}return Object.hasOwn(e.outputs,i)&&(l=!0,yd(t,n,o,i,i,r)),l}function yd(t,n,e,i,r,o){let a=n[e],s=n[U],c=s.data[e].outputs[i],u=a[c].subscribe(o);Lx(t.index,s,n,r,o,u,!0)}function jd(){sT()}function sT(){let t=W(),n=$e(),e=pt();if(n.firstCreatePass&&cT(n,e),e.controlDirectiveIndex===-1)return;on("NgSignalForms");let i=t[e.controlDirectiveIndex];n.data[e.controlDirectiveIndex].controlDef.create(i,new _d(t,n,e))}function Bd(){lT()}function lT(){let t=W(),n=$e(),e=eo();if(e.controlDirectiveIndex===-1)return;let i=n.data[e.controlDirectiveIndex].controlDef,r=t[e.controlDirectiveIndex];i.update(r,new _d(t,n,e))}var _d=class{lView;tView;tNode;hasPassThrough;constructor(n,e,i){this.lView=n,this.tView=e,this.tNode=i,this.hasPassThrough=!!(i.flags&4096)}get customControl(){return this.tNode.customControlIndex!==-1?this.lView[this.tNode.customControlIndex]:void 0}get nativeElement(){return Gt(this.tNode,this.lView)}get descriptor(){return`<${this.tNode.value}>`}listenToCustomControlOutput(n,e){let i=this.tView.data[this.tNode.customControlIndex];j_(this.tNode,this.lView,i,n,Xo(this.tNode,this.lView,e))}listenToCustomControlModel(n){let e=this.tNode.flags&1024?"valueChange":"checkedChange",i=this.tView.data[this.tNode.customControlIndex];j_(this.tNode,this.lView,i,e,Xo(this.tNode,this.lView,n))}setInputOnDirectives(n,e,i){let r=this.tNode.inputs?.[n],o=this.tNode.hostDirectiveInputs?.[n];if(!r&&!o)return!1;let a=!1;if(r)for(let s of r){if(s===this.tNode.controlDirectiveIndex)continue;let l=this.lView[s],c=this.tView.data[s];(!i||i(z_(l,c,n),l))&&(oo(c,l,n,e),a=!0)}if(o)for(let s=0;s<o.length;s+=2){let l=o[s];if(l===this.tNode.controlDirectiveIndex)continue;let c=this.lView[l],d=o[s+1],u=this.tView.data[l];(!i||i(z_(c,u,n),c))&&(oo(u,c,d,e),a=!0)}return a}setCustomControlModelInput(n){let e=this.tView.data[this.tNode.customControlIndex],i=this.tNode.flags&1024?"value":"checked";TM(this.tNode,this.tView,this.lView,e,i,n)}customControlHasInput(n){if(this.tNode.customControlIndex===-1)return!1;let e=this.tView.data[this.tNode.customControlIndex];return(e.signalFormsInputPresence??=this._buildCustomControlInputCache(e))[n]===!0}_buildCustomControlInputCache(n){let e={};for(let i in n.inputs)e[i]=!0;if(n.hostDirectives!==null){let i=[...n.hostDirectives];for(;i.length>0;){let r=i.shift();if(typeof r!="function"){for(let a in r.inputs)e[r.inputs[a]]=!0;let o=B_(r.directive);o!==null&&i.push(...o);continue}for(let o of r()){if(typeof o=="function")continue;if(o.inputs)for(let s=0;s<o.inputs.length;s+=2){let l=o.inputs[s+1]||o.inputs[s];e[l]=!0}let a=B_(o.directive);a!==null&&i.push(...a)}}}return e}};function B_(t){return typeof t=="function"&&"\u0275dir"in t?t.\u0275dir.hostDirectives??null:null}function z_(t,n,e){if(!n.inputs||!Object.hasOwn(n.inputs,e))return;let[i,r]=n.inputs[e];if((r&Ts.SignalBased)!==0){let a=t[i][ot];return a.value===kd?void 0:a.value}return t[i]}function cT(t,n,e){for(let r=n.directiveStart;r<n.directiveEnd;r++)if(t.data[r].controlDef){n.controlDirectiveIndex=r;break}if(n.controlDirectiveIndex===-1)return;let i=t.data[n.controlDirectiveIndex].controlDef;if(i.passThroughInput&&(n.inputs?.[i.passThroughInput]?.length??0)>1){n.flags|=4096;return}dT(t,n)}function dT(t,n){for(let e=n.directiveStart;e<n.directiveEnd;e++){let i=t.data[e];if(!(n.directiveToIndex&&!n.directiveToIndex.has(i.type))){if(U_(i,"value")){n.flags|=1024,n.customControlIndex=e;return}if(U_(i,"checked")){n.flags|=2048,n.customControlIndex=e;return}}}if(n.hostDirectiveInputs!==null&&n.hostDirectiveOutputs!==null&&n.directiveToIndex!==null){let e=(i,r)=>{let o=n.hostDirectiveInputs[i],a=n.hostDirectiveOutputs[i+"Change"];if(!o||!a)return!1;for(let s=0;s<o.length;s+=2){let l=o[s];for(let c=0;c<a.length;c+=2){let d=a[c];if(l===d)for(let u of n.directiveToIndex.values()){if(!Array.isArray(u))continue;let[p,f,h]=u;if(l>=f&&l<=h)return n.flags|=r,n.customControlIndex=p,!0}}}return!1};if(e("value",1024)||e("checked",2048))return}}function U_(t,n){return uT(t,n)&&mT(t,n+"Change")}function uT(t,n){return n in t.inputs}function mT(t,n){return n in t.outputs}var th=Symbol("BINDING");var co=new y("");function wd(t,n,e){let i=e?t.styles:null,r=e?t.classes:null,o=0;if(n!==null)for(let a=0;a<n.length;a++){let s=n[a];if(typeof s=="number")o=s;else if(o==1)r=Tc(r,s);else if(o==2){let l=s,c=n[++a];i=Tc(i,l+": "+c+";")}}e?t.styles=i:t.stylesWithoutHost=i,e?t.classes=r:t.classesWithoutHost=r}function ye(t,n=0){let e=W();if(e===null)return E(t,n);let i=pt();return vw(i,e,Dt(t),n)}function Os(){let t="invalid";throw new Error(t)}function Vx(t,n,e,i,r){let o=i===null?null:{"":-1},a=r(t,e);if(a!==null){let s=a,l=null,c=null;for(let d of a)if(d.resolveHostDirectives!==null){[s,l,c]=d.resolveHostDirectives(a);break}hT(t,n,e,s,o,l,c)}o!==null&&i!==null&&fT(e,i,o)}function fT(t,n,e){let i=t.localNames=[];for(let r=0;r<n.length;r+=2){let o=e[n[r+1]];if(o==null)throw new b(-301,!1);i.push(n[r],o)}}function pT(t,n,e){n.componentOffset=e,(t.components??=[]).push(n.index)}function hT(t,n,e,i,r,o,a){let s=i.length,l=null;for(let p=0;p<s;p++){let f=i[p];l===null&&Ci(f)&&(l=f,pT(t,e,p)),jp(gd(e,n),t,f.type)}wT(e,t.data.length,s),l?.viewProvidersResolver&&l.viewProvidersResolver(l);for(let p=0;p<s;p++){let f=i[p];f.providersResolver&&f.providersResolver(f)}let c=!1,d=!1,u=ax(t,n,s,null);s>0&&(e.directiveToIndex=new Map);for(let p=0;p<s;p++){let f=i[p];if(e.mergedAttrs=Jo(e.mergedAttrs,f.hostAttrs),bT(t,e,n,u,f),_T(u,f,r),a!==null&&a.has(f)){let[v,w]=a.get(f);e.directiveToIndex.set(f.type,[u,v+e.directiveStart,w+e.directiveStart])}else(o===null||!o.has(f))&&e.directiveToIndex.set(f.type,u);f.contentQueries!==null&&(e.flags|=4),(f.hostBindings!==null||f.hostAttrs!==null||f.hostVars!==0)&&(e.flags|=64);let h=f.type.prototype;!c&&(h.ngOnChanges||h.ngOnInit||h.ngDoCheck)&&((t.preOrderHooks??=[]).push(e.index),c=!0),!d&&(h.ngOnChanges||h.ngDoCheck)&&((t.preOrderCheckHooks??=[]).push(e.index),d=!0),u++}gT(t,e,o)}function gT(t,n,e){for(let i=n.directiveStart;i<n.directiveEnd;i++){let r=t.data[i];if(e===null||!e.has(r))H_(0,n,r,i),H_(1,n,r,i),G_(n,i,!1);else{let o=e.get(r);$_(0,n,o,i),$_(1,n,o,i),G_(n,i,!0)}}}function H_(t,n,e,i){let r=t===0?e.inputs:e.outputs;for(let o in r)if(Object.hasOwn(r,o)){let a;t===0?(a=n.inputs??={},jx(n,o)):a=n.outputs??={},a[o]??=[],a[o].push(i)}}function $_(t,n,e,i){let r=t===0?e.inputs:e.outputs;for(let o in r)if(Object.hasOwn(r,o)){let a=r[o],s;t===0?(s=n.hostDirectiveInputs??={},jx(n,a)):s=n.hostDirectiveOutputs??={},s[a]??=[],s[a].push(i,o)}}function jx(t,n){n==="class"?t.flags|=8:n==="style"&&(t.flags|=16)}function G_(t,n,e){let{attrs:i,inputs:r,hostDirectiveInputs:o}=t;if(i===null||!e&&r===null||e&&o===null||kh(t)){t.initialInputs??=[],t.initialInputs.push(null);return}let a=null,s=0;for(;s<i.length;){let l=i[s];if(l===0){s+=4;continue}else if(l===5){s+=2;continue}else if(typeof l=="number")break;if(!e&&Object.hasOwn(r,l)){let c=r[l];for(let d of c)if(d===n){a??=[],a.push(l,i[s+1]);break}}else if(e&&Object.hasOwn(o,l)){let c=o[l];for(let d=0;d<c.length;d+=2)if(c[d]===n){a??=[],a.push(c[d+1],i[s+1]);break}}s+=2}t.initialInputs??=[],t.initialInputs.push(a)}function bT(t,n,e,i,r){t.data[i]=r;let o=r.factory||(r.factory=tr(r.type,!0)),a=new ro(o,Ci(r),ye,null);t.blueprint[i]=a,e[i]=a,vT(t,n,i,ax(t,e,r.hostVars,Yt),r)}function vT(t,n,e,i,r){let o=r.hostBindings;if(o){let a=t.hostBindingOpCodes;a===null&&(a=t.hostBindingOpCodes=[]);let s=~n.index;yT(a)!=s&&a.push(s),a.push(e,i,o)}}function yT(t){let n=t.length;for(;n>0;){let e=t[--n];if(typeof e=="number"&&e<0)return e}return 0}function _T(t,n,e){if(e){if(n.exportAs)for(let i=0;i<n.exportAs.length;i++)e[n.exportAs[i]]=t;Ci(n)&&(e[""]=t)}}function wT(t,n,e){t.flags|=1,t.directiveStart=n,t.directiveEnd=n+e,t.providerIndexes=n}function Bx(t,n,e,i,r,o,a,s){let l=n[U],c=l.consts,d=bn(c,a),u=aa(l,t,e,i,d);return o&&Vx(l,n,u,bn(c,s),r),u.mergedAttrs=Jo(u.mergedAttrs,u.attrs),u.attrs!==null&&wd(u,u.attrs,!1),u.mergedAttrs!==null&&wd(u,u.mergedAttrs,!0),l.queries!==null&&l.queries.elementStart(l,u),u}function zx(t,n){cw(t,n),tp(n)&&t.queries.elementEnd(n)}function xT(t,n,e,i,r,o){let a=n.consts,s=bn(a,r),l=aa(n,t,e,i,s);if(l.mergedAttrs=Jo(l.mergedAttrs,l.attrs),o!=null){let c=bn(a,o);l.localNames=[];for(let d=0;d<c.length;d+=2)l.localNames.push(c[d],-1)}return l.attrs!==null&&wd(l,l.attrs,!1),l.mergedAttrs!==null&&wd(l,l.mergedAttrs,!0),n.queries!==null&&n.queries.elementStart(n,l),l}var Hh="en-US";function ST(){return typeof $localize<"u"&&$localize.locale||Hh}var zd=new y("",{factory:()=>m(zd,{optional:!0,skipSelf:!0})||ST()});var Ux=typeof ShadowRoot<"u",CT=typeof Document<"u";function ET(t){return Object.keys(t).map(n=>{let[e,i,r]=t[n],o={propName:e,templateName:n,isSignal:(i&Ts.SignalBased)!==0};return r&&(o.transform=r),o})}function DT(t){return Object.keys(t).map(n=>({propName:t[n],templateName:n}))}function NT(t,n,e){let i=n instanceof Xe?n:n?.injector;return i&&t.getStandaloneInjector!==null&&(i=t.getStandaloneInjector(i)||i),i?new vd(e,i):e}function IT(t){let n=t.get(St,null);if(n===null)throw new b(407,!1);let e=t.get(Ox,null),i=t.get(Cn,null),r=t.get(Qn,null,{optional:!0});return{rendererFactory:n,sanitizer:e,changeDetectionScheduler:i,ngReflect:!1,tracingService:r,locale:t.get(zd,Hh)}}function kT(t,n,e){let i=Hx(t);return Hw(n,i,i==="svg"?nr:i==="math"?zc:e)}function MT(t){if((t&&"localName"in t&&typeof t.localName=="string"?t.localName:t?.tagName)?.toLowerCase()==="script")throw new b(905,!1)}function Hx(t){return(t.selectors[0][0]||"div").toLowerCase()}var ao=class{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=ET(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=DT(this.componentDef.outputs),this.cachedOutputs}constructor(n,e){this.componentDef=n,this.ngModule=e,this.componentType=n.type,this.selector=Xw(n.selectors),this.ngContentSelectors=n.ngContentSelectors??[],this.isBoundToModule=!!e}create(n,e,i,r,o,a,s,l){Ae(Ee.DynamicComponentStart);let c=R(null);try{let d=this.componentDef,u=NT(d,r||this.ngModule,n),p=IT(u),f=p.tracingService;return f&&f.componentCreate?f.componentCreate(Fx(d),()=>this.createComponentRef(p,u,e,i,o,a,s,l),d.type):this.createComponentRef(p,u,e,i,o,a,s,l)}finally{R(c)}}createComponentRef(n,e,i,r,o,a,s,l){let c=this.componentDef,d=TT(r,c,a,o,l),u=n.rendererFactory.createRenderer(null,c),p=r?xM(u,r,c.encapsulation,e):kT(c,u,s??null);MT(p);let f=e.get(co,null),h=AT(p,()=>e.get(Z,null)??kw());f&&f.addHost(h);let v=a?.some(W_)||o?.some(N=>typeof N!="function"&&N.bindings.some(W_)),w=Vh(null,d,null,512|ox(c),null,null,n,u,e,null,Hp(p,e,!0));f&&Ux&&h instanceof ShadowRoot&&Gc(w,()=>{f.removeHost(h)}),w[Je]=p,Qc(w);let C=null;try{let N=Bx(Je,w,2,"#host",()=>d.directiveRegistry,!0,0);Ww(u,p,N),ta(p,w),fx(d,w,N),C=gn(N.index,w),r&&(C[or]=Hp(p,C[Gn])),(N.flags&64)===64&&px(d,w,N),Fw(d,N,w),zx(d,N),i!==void 0&&OT(N,this.ngContentSelectors,i),w[nt]=C[nt],zh(d,w,null)}catch(N){throw C!==null&&zp(C),zp(w),N}finally{Ae(Ee.DynamicComponentEnd),Yc()}return new xd(this.componentType,w,!!v)}};function TT(t,n,e,i,r){let o=t?["ng-version","22.3.4"]:Jk(n.selectors[0]),a=null,s=null,l=0;if(e)for(let u of e)l+=u[th].requiredVars,u.create&&(u.targetIdx=0,(a??=[]).push(u)),u.update&&(u.targetIdx=0,(s??=[]).push(u));if(i)for(let u=0;u<i.length;u++){let p=i[u];if(typeof p!="function")for(let f of p.bindings){l+=f[th].requiredVars;let h=u+1;f.create&&(f.targetIdx=h,(a??=[]).push(f)),f.update&&(f.targetIdx=h,(s??=[]).push(f))}}let c=[n];if(i)for(let u of i){let p=typeof u=="function"?u:u.type,f=Rc(p);c.push(f)}return Lh(0,null,RT(a,s),1,l,c,null,null,null,[o],null)}function AT(t,n){let e=t.getRootNode?.();return CT&&e instanceof Document?e.head:e&&Ux&&e instanceof ShadowRoot?e:n().head}function RT(t,n){return!t&&!n?null:e=>{if(e&1&&t)for(let i of t)i.create();if(e&2&&n)for(let i of n)i.update()}}function W_(t){let n=t[th].kind;return n==="input"||n==="twoWay"}var xd=class extends Rx{_rootLView;_hasInputBindings;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(n,e,i){super(),this._rootLView=e,this._hasInputBindings=i,this._tNode=Uc(e[U],Je),this.location=oa(this._tNode,e),this.instance=gn(this._tNode.index,e)[nt],this.hostView=this.changeDetectorRef=new ur(e,void 0),this.componentType=n}setInput(n,e){this._hasInputBindings;let i=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(n)&&Object.is(this.previousInputValues.get(n),e))return;let r=this._rootLView,o=Bh(i,r[U],r,n,e);this.previousInputValues.set(n,e);let a=gn(i.index,r);Uh(a,1)}get injector(){return new Ei(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(n){this.hostView.onDestroy(n)}};function OT(t,n,e){let i=t.projection=[];for(let r=0;r<n.length;r++){let o=e[r];i.push(o!=null&&o.length?Array.from(o):null)}}var mr=(()=>{class t{static __NG_ELEMENT_ID__=FT}return t})();function FT(){let t=pt();return $x(t,W())}var nh=class t extends mr{_lContainer;_hostTNode;_hostLView;constructor(n,e,i){super(),this._lContainer=n,this._hostTNode=e,this._hostLView=i}get element(){return oa(this._hostTNode,this._hostLView)}get injector(){return new Ei(this._hostTNode,this._hostLView)}get parentInjector(){let n=vh(this._hostTNode,this._hostLView);if(mw(n)){let e=pd(n,this._hostLView),i=fd(n),r=e[U].data[i+8];return new Ei(r,e)}else return new Ei(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(n){let e=q_(this._lContainer);return e!==null&&e[n]||null}get length(){return this._lContainer.length-it}createEmbeddedView(n,e,i){let r,o,a;typeof i=="number"?r=i:i!=null&&(r=i.index,o=i.injector,a=i.onError);let s=bd(this._lContainer,n.ssrId),l=n.createEmbeddedViewImpl(e||{},o,s);return a&&(l._lView[$o]=a),this.insertImpl(l,r,na(this._hostTNode,s)),l}createComponent(n,e,i,r,o,a,s){let l,c,d=e||{};l=d.index,i=d.injector,r=d.projectableNodes,o=d.environmentInjector||d.ngModuleRef,a=d.directives,s=d.bindings,c=d.onError;let u=new ao(_i(n)),p=i||this.parentInjector;if(!o&&u.ngModule==null){let N=this.parentInjector.get(Xe,null);N&&(o=N)}let f=_i(u.componentType??{}),h=bd(this._lContainer,f?.id??null),v=h?.firstChild??null,w=u.create(p,r,v,o,a,s,this._getHostElementNamespace());return c&&(w.hostView._lView[$o]=c),this.insertImpl(w.hostView,l,na(this._hostTNode,h)),w}_getHostElementNamespace(){let n=Gx(this._lContainer);if(!n||n.namespaceURI==null)return null;let e=Lw[n.namespaceURI]??null;return e===nr&&n.tagName?.toLowerCase()==="foreignobject"?null:e}insert(n,e){return this.insertImpl(n,e,!0)}insertImpl(n,e,i){let r=n._lView;if(Uy(r)){let s=this.indexOf(n);if(s!==-1)this.detach(s);else{let l=r[tt],c=new t(l,l[xt],l[tt]);c.detach(c.indexOf(n))}}let o=this._adjustIndex(e),a=this._lContainer;return Rs(a,r,o,i),n.attachToViewContainerRef(),Gf(Mp(a),o,n),n}move(n,e){return this.insert(n,e)}indexOf(n){let e=q_(this._lContainer);return e!==null?e.indexOf(n):-1}remove(n){let e=this._adjustIndex(n,-1),i=Ss(this._lContainer,e);i&&(cs(Mp(this._lContainer),e),Fd(i[U],i))}detach(n){let e=this._adjustIndex(n,-1),i=Ss(this._lContainer,e);return i&&cs(Mp(this._lContainer),e)!=null?new ur(i):null}_adjustIndex(n,e=0){return n??this.length+e}};function q_(t){return t[ms]}function Mp(t){return t[ms]||(t[ms]=[])}function $x(t,n){let e,i=n[t.index];return hn(i)?e=i:(e=Ix(i,n,null,t),n[t.index]=e,jh(n,e)),LT(e,n,t,i),new nh(e,t,n)}function PT(t,n){let e=t[je],i=e.createComment(""),r=Gt(n,t),o=e.parentNode(r);return io(e,o,i,e.nextSibling(r),!1),i}function Gx(t){let n=t[tt],e=n[je].parentNode(t[ar]);if(e)return e;let i=t[xt].parent;for(;i!==null&&!(i.type&2);)i=i.parent;if(i!==null)return Gt(i,n);let r=n[wi];return r===null?null:Gx(r)}var LT=BT,VT=()=>!1;function jT(t,n,e){return VT(t,n,e)}function BT(t,n,e,i){if(t[ar])return;let r;e.type&8?r=It(i):r=PT(n,e),t[ar]=r}var ih=class t{queryList;matches=null;constructor(n){this.queryList=n}clone(){return new t(this.queryList)}setDirty(){this.queryList.setDirty()}},rh=class t{queries;constructor(n=[]){this.queries=n}createEmbeddedView(n){let e=n.queries;if(e!==null){let i=n.contentQueries!==null?n.contentQueries[0]:e.length,r=[];for(let o=0;o<i;o++){let a=e.getByIndex(o),s=this.queries[a.indexInDeclarationView];r.push(s.clone())}return new t(r)}return null}insertView(n){this.dirtyQueriesWithMatches(n)}detachView(n){this.dirtyQueriesWithMatches(n)}finishViewCreation(n){this.dirtyQueriesWithMatches(n)}dirtyQueriesWithMatches(n){for(let e=0;e<this.queries.length;e++)Gh(n,e).matches!==null&&this.queries[e].setDirty()}},Sd=class{flags;read;predicate;constructor(n,e,i=null){this.flags=e,this.read=i,typeof n=="string"?this.predicate=GT(n):this.predicate=n}},oh=class t{queries;constructor(n=[]){this.queries=n}elementStart(n,e){for(let i=0;i<this.queries.length;i++)this.queries[i].elementStart(n,e)}elementEnd(n){for(let e=0;e<this.queries.length;e++)this.queries[e].elementEnd(n)}embeddedTView(n){let e=null;for(let i=0;i<this.length;i++){let r=e!==null?e.length:0,o=this.getByIndex(i).embeddedTView(n,r);o&&(o.indexInDeclarationView=i,e!==null?e.push(o):e=[o])}return e!==null?new t(e):null}template(n,e){for(let i=0;i<this.queries.length;i++)this.queries[i].template(n,e)}getByIndex(n){return this.queries[n]}get length(){return this.queries.length}track(n){this.queries.push(n)}},ah=class t{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(n,e=-1){this.metadata=n,this._declarationNodeIndex=e}elementStart(n,e){this.isApplyingToNode(e)&&this.matchTNode(n,e)}elementEnd(n){this._declarationNodeIndex===n.index&&(this._appliesToNextNode=!1)}template(n,e){this.elementStart(n,e)}embeddedTView(n,e){return this.isApplyingToNode(n)?(this.crossesNgTemplate=!0,this.addMatch(-n.index,e),new t(this.metadata)):null}isApplyingToNode(n){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let e=this._declarationNodeIndex,i=n.parent;for(;i!==null&&i.type&8&&i.index!==e;)i=i.parent;return e===(i!==null?i.index:-1)}return this._appliesToNextNode}matchTNode(n,e){let i=this.metadata.predicate;if(Array.isArray(i))for(let r=0;r<i.length;r++){let o=i[r];this.matchTNodeWithReadOption(n,e,zT(e,o)),this.matchTNodeWithReadOption(n,e,dd(e,n,o,!1,!1))}else i===ia?e.type&4&&this.matchTNodeWithReadOption(n,e,-1):this.matchTNodeWithReadOption(n,e,dd(e,n,i,!1,!1))}matchTNodeWithReadOption(n,e,i){if(i!==null){let r=this.metadata.read;if(r!==null)if(r===K||r===mr||r===fe||r===ia&&e.type&4)this.addMatch(e.index,-2);else{let o=dd(e,n,r,!1,!1);o!==null&&this.addMatch(e.index,o)}else this.addMatch(e.index,i)}}addMatch(n,e){this.matches===null?this.matches=[n,e]:this.matches.push(n,e)}};function zT(t,n){let e=t.localNames;if(e!==null){for(let i=0;i<e.length;i+=2)if(e[i]===n)return e[i+1]}return null}function UT(t,n){return t.type&11?oa(t,n):t.type&4?Vd(t,n):null}function HT(t,n,e,i){return e===-1?UT(n,t):e===-2?$T(t,n,i):_s(t,t[U],e,n)}function $T(t,n,e){if(e===K)return oa(n,t);if(e===ia)return Vd(n,t);if(e===mr)return $x(n,t);if(e===fe)return new Ei(n,t)}function Wx(t,n,e,i){let r=n[Wn].queries[i];if(r.matches===null){let o=t.data,a=e.matches,s=[];for(let l=0;a!==null&&l<a.length;l+=2){let c=a[l];if(c<0)s.push(null);else{let d=o[c];s.push(HT(n,d,a[l+1],e.metadata.read))}}r.matches=s}return r.matches}function sh(t,n,e,i){let r=t.queries.getByIndex(e),o=r.matches;if(o!==null){let a=Wx(t,n,r,e);for(let s=0;s<o.length;s+=2){let l=o[s];if(l>0)i.push(a[s/2]);else{let c=o[s+1],d=n[-l];for(let u=it;u<d.length;u++){let p=d[u];p[wi]===p[tt]&&sh(p[U],p,c,i)}if(d[Zr]!==null){let u=d[Zr];for(let p=0;p<u.length;p++){let f=u[p];sh(f[U],f,c,i)}}}}}return i}function $h(t,n){return t[Wn].queries[n].queryList}function qx(t,n,e){let i=new ea((e&4)===4);return Gy(t,n,i,i.destroy),(n[Wn]??=new rh).queries.push(new ih(i))-1}function Kx(t,n,e){let i=$e();return i.firstCreatePass&&(Yx(i,new Sd(t,n,e),-1),(n&2)===2&&(i.staticViewQueries=!0)),qx(i,W(),n)}function Qx(t,n,e,i){let r=$e();if(r.firstCreatePass){let o=pt();Yx(r,new Sd(n,e,i),o.index),WT(r,t),(e&2)===2&&(r.staticContentQueries=!0)}return qx(r,W(),e)}function GT(t){return t.split(",").map(n=>n.trim())}function Yx(t,n,e){t.queries===null&&(t.queries=new oh),t.queries.track(new ah(n,e))}function WT(t,n){let e=t.contentQueries||(t.contentQueries=[]),i=e.length?e[e.length-1]:-1;n!==i&&e.push(t.queries.length-1,n)}function Gh(t,n){return t.queries.getByIndex(n)}function Zx(t,n){let e=t[U],i=Gh(e,n);return i.crossesNgTemplate?sh(e,t,n,[]):Wx(e,t,i,n)}function Xx(t,n,e){let i,r=Ga(()=>{i._dirtyCounter();let o=qT(i,t);if(n&&o===void 0)throw new b(-951,!1);return o});return i=r[ot],i._dirtyCounter=re(0),i._flatValue=void 0,r}function Wh(t){return Xx(!0,!1,t)}function qh(t){return Xx(!0,!0,t)}function Jx(t,n){let e=t[ot];e._lView=W(),e._queryIndex=n,e._queryList=$h(e._lView,n),e._queryList.onDirty(()=>e._dirtyCounter.update(i=>i+1))}function qT(t,n){let e=t._lView,i=t._queryIndex;if(e===void 0||i===void 0||e[Y]&4)return n?void 0:Rt;let r=$h(e,i),o=Zx(e,i);return r.reset(o,ww),n?r.first:r._changesDetected||t._flatValue===void 0?t._flatValue=r.toArray():t._flatValue}function Yn(t){return!!t&&typeof t.then=="function"}function Ud(t){return!!t&&typeof t.subscribe=="function"}var so=class{},Hd=class{};var Cd=class extends so{ngModuleType;_parent;_bootstrapComponents=[];_r3Injector;instance;destroyCbs=[];constructor(n,e,i,r=!0){super(),this.ngModuleType=n,this._parent=e;let o=Dy(n);this._bootstrapComponents=Uk(o.bootstrap),this._r3Injector=wp(n,e,[{provide:so,useValue:this},...i],os(n),new Set(["environment"])),r&&this.resolveInjectorInitializers()}resolveInjectorInitializers(){this._r3Injector.resolveInjectorInitializers(),this.instance=this._r3Injector.get(this.ngModuleType)}get injector(){return this._r3Injector}destroy(){let n=this._r3Injector;!n.destroyed&&n.destroy(),this.destroyCbs.forEach(e=>e()),this.destroyCbs=null}onDestroy(n){this.destroyCbs.push(n)}},Ed=class extends Hd{moduleType;constructor(n){super(),this.moduleType=n}create(n){return new Cd(this.moduleType,n,[])}};var Cs=class extends so{injector;instance=null;constructor(n){super();let e=new Wr([...n.providers,{provide:so,useValue:this}],n.parent||zo(),n.debugName,new Set(["environment"]));this.injector=e,n.runEnvironmentInitializers&&e.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(n){this.injector.onDestroy(n)}};function sa(t,n,e=null){return new Cs({providers:t,parent:n,debugName:e,runEnvironmentInitializers:!0}).injector}var KT=(()=>{class t{_injector;cachedInjectors=new Map;constructor(e){this._injector=e}getOrCreateStandaloneInjector(e){if(!e.standalone)return null;if(!this.cachedInjectors.has(e)){let i=Kf(!1,e.type),r=i.length>0?sa([i],this._injector,""):null;this.cachedInjectors.set(e,r)}return this.cachedInjectors.get(e)}ngOnDestroy(){try{for(let e of this.cachedInjectors.values())e!==null&&e.destroy()}finally{this.cachedInjectors.clear()}}static \u0275prov=O({token:t,providedIn:"environment",factory:()=>new t(E(Xe))})}return t})();function F(t){return Ns(()=>{let n=e0(t),e=G(g({},n),{decls:t.decls,vars:t.vars,template:t.template,consts:t.consts||null,ngContentSelectors:t.ngContentSelectors,onPush:t.changeDetection!==yh.Eager,directiveDefs:null,pipeDefs:null,dependencies:n.standalone&&t.dependencies||null,getStandaloneInjector:n.standalone?r=>r.get(KT).getOrCreateStandaloneInjector(e):null,getExternalStyles:null,data:t.data||{},encapsulation:t.encapsulation||On.Emulated,styles:t.styles||Rt,_:null,schemas:t.schemas||null,tView:null,id:""});n.standalone&&on("NgStandalone"),t0(e);let i=t.dependencies;return e.directiveDefs=K_(i,QT),e.pipeDefs=K_(i,Ny),e.id=XT(e),e})}function QT(t){return _i(t)||Rc(t)}function te(t){return Ns(()=>({type:t.type,bootstrap:t.bootstrap||Rt,declarations:t.declarations||Rt,imports:t.imports||Rt,exports:t.exports||Rt,transitiveCompileScopes:null,schemas:t.schemas||null,id:t.id||null}))}function YT(t,n){if(t==null)return ir;let e={};for(let i in t)if(Object.hasOwn(t,i)){let r=t[i],o,a,s,l;Array.isArray(r)?(s=r[0],o=r[1],a=r[2]??o,l=r[3]||null):(o=r,a=r,s=Ts.None,l=null),e[o]=[i,s,l],n[o]=a}return e}function ZT(t){if(t==null)return ir;let n={};for(let e in t)Object.hasOwn(t,e)&&(n[t[e]]=e);return n}function L(t){return Ns(()=>{let n=e0(t);return t0(n),n})}function Kh(t){return{type:t.type,name:t.name,factory:null,pure:t.pure!==!1,standalone:t.standalone??!0,onDestroy:t.type.prototype.ngOnDestroy||null}}function e0(t){let n={};return{type:t.type,providersResolver:null,viewProvidersResolver:null,factory:null,hostBindings:t.hostBindings||null,hostVars:t.hostVars||0,hostAttrs:t.hostAttrs||null,contentQueries:t.contentQueries||null,declaredInputs:n,inputConfig:t.inputs||ir,exportAs:t.exportAs||null,standalone:t.standalone??!0,selectors:t.selectors||Rt,viewQuery:t.viewQuery||null,features:t.features||null,setInput:null,resolveHostDirectives:null,hostDirectives:null,controlDef:null,signalFormsInputPresence:null,inputs:YT(t.inputs,n),outputs:ZT(t.outputs),debugInfo:null}}function t0(t){t.features?.forEach(n=>n(t))}function K_(t,n){return t?()=>{let e=typeof t=="function"?t():t,i=[];for(let r of e){let o=n(r);o!==null&&i.push(o)}return i}:null}function XT(t){let n=0,e=typeof t.consts=="function"?"":t.consts,i=[t.selectors,t.ngContentSelectors,t.hostVars,t.hostAttrs,e,t.vars,t.decls,t.encapsulation,t.standalone,t.exportAs,JSON.stringify(t.inputs),JSON.stringify(t.outputs),Object.getOwnPropertyNames(t.type.prototype),!!t.contentQueries,!!t.viewQuery];for(let o of i.join("|"))n=Math.imul(31,n)+o.charCodeAt(0)<<0;return n+=2147483648,"c"+n}var Qh=new y("");function la(t){return En([{provide:Qh,multi:!0,useValue:t}])}var Yh=(()=>{class t{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((e,i)=>{this.resolve=e,this.reject=i});appInits=m(Qh,{optional:!0})??[];injector=m(fe);destroyRef=m(qe);constructor(){}runInitializers(){if(this.initialized)return;let e=[];for(let r of this.appInits){if(this.destroyRef.destroyed)break;let o=ct(this.injector,r);if(Yn(o))e.push(o);else if(Ud(o)){let a=new Promise((s,l)=>{let c=!1,d,u=()=>{c=!0,d?.(),d=void 0},p=o.subscribe({complete:()=>{u(),s()},error:f=>{u(),l(f)}});c||(this.destroyRef.destroyed?(p?.unsubscribe?.(),u(),s()):d=this.destroyRef.onDestroy(()=>{p?.unsubscribe?.(),u(),s()}))});e.push(a)}}let i=()=>{this.done=!0,this.resolve()};if(this.destroyRef.destroyed)e.length>0&&Promise.all(e).catch(()=>{}),this.resolve();else if(e.length===0)i();else{let r=this.destroyRef.onDestroy(()=>{this.resolve()});Promise.all(e).then(()=>{r(),this.destroyRef.destroyed||i()}).catch(o=>{r(),this.destroyRef.destroyed||this.reject(o)})}this.initialized=!0}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();function Zh(t){return n=>{n.controlDef={create:(e,i)=>{e?.\u0275ngControlCreate(i)},update:(e,i)=>{e?.\u0275ngControlUpdate?.(i)},passThroughInput:t}}}function JT(t){return Object.getPrototypeOf(t.prototype).constructor}function _e(t){let n=JT(t.type),e=!0,i=[t];for(;n&&n!==Function.prototype&&n!==Object.prototype;){let r,o=Object.hasOwn(n,ss)?n[ss]:void 0,a=Object.hasOwn(n,ls)?n[ls]:void 0;if(Ci(t))r=o??a;else{if(o&&t.selectors&&t.selectors.length>0)throw new b(903,!1);r=o??a}if(r){if(e){i.push(r);let l=t;l.inputs=Tp(t.inputs),l.declaredInputs=Tp(t.declaredInputs),l.outputs=Tp(t.outputs);let c=r.hostBindings;c&&rA(t,c);let d=r.viewQuery,u=r.contentQueries;d&&nA(t,d),u&&iA(t,u),eA(t,r),Ey(t.outputs,r.outputs);let p=r.data?.animation;if(p){let f=t.data??={};f.animation=(f.animation||[]).concat(p)}}let s=r.features;if(s)for(let l=0;l<s.length;l++){let c=s[l];c&&c.ngInherit&&c(t),c===_e&&(e=!1)}}n=Object.getPrototypeOf(n)}tA(i)}function eA(t,n){for(let e in n.inputs){if(!Object.hasOwn(n.inputs,e)||Object.hasOwn(t.inputs,e))continue;let i=n.inputs[e];i!==void 0&&(t.inputs[e]=i,t.declaredInputs[e]=n.declaredInputs[e])}}function tA(t){let n=0,e=null;for(let i=t.length-1;i>=0;i--){let r=t[i];r.hostVars=n+=r.hostVars,r.hostAttrs=Jo(r.hostAttrs,e=Jo(e,r.hostAttrs))}}function Tp(t){return t===ir?{}:t===Rt?[]:t}function nA(t,n){let e=t.viewQuery;e?t.viewQuery=(i,r)=>{n(i,r),e(i,r)}:t.viewQuery=n}function iA(t,n){let e=t.contentQueries;e?t.contentQueries=(i,r,o)=>{n(i,r,o),e(i,r,o)}:t.contentQueries=n}function rA(t,n){let e=t.hostBindings;e?t.hostBindings=(i,r)=>{n(i,r),e(i,r)}:t.hostBindings=n}function n0(t,n,e,i,r,o,a,s){if(e.firstCreatePass){t.mergedAttrs=Jo(t.mergedAttrs,t.attrs);let d=t.tView=Lh(2,t,r,o,a,e.directiveRegistry,e.pipeRegistry,null,e.schemas,e.consts,null);e.queries!==null&&(e.queries.template(e,t),d.queries=e.queries.embeddedTView(t))}s&&(t.flags|=s),Wo(t,!1);let l=aA(e,n,t,i);Zc()&&Fh(e,n,l,t),ta(l,n);let c=Ix(l,n,l,t);n[i+Je]=c,jh(n,c),jT(c,t,n)}function oA(t,n,e,i,r,o,a,s,l,c,d){let u=e+Je,p;return n.firstCreatePass?(p=aa(n,u,4,a||null,s||null),dp()&&Vx(n,t,p,bn(n.consts,c),hx),cw(n,p)):p=n.data[u],n0(p,t,n,e,i,r,o,l),fs(p)&&cx(n,t,p),c!=null&&Ld(t,p,d),p}function Es(t,n,e,i,r,o,a,s,l,c,d){let u=e+Je,p;if(n.firstCreatePass){if(p=aa(n,u,4,a||null,s||null),c!=null){let f=bn(n.consts,c);p.localNames=[];for(let h=0;h<f.length;h+=2)p.localNames.push(f[h],-1)}}else p=n.data[u];return n0(p,t,n,e,i,r,o,l),c!=null&&Ld(t,p,d),p}function uo(t,n,e,i,r,o,a,s){let l=W(),c=$e(),d=bn(c.consts,o);return oA(l,c,t,n,e,i,r,d,void 0,a,s),uo}var aA=sA;function sA(t,n,e,i){return Xc(!0),n[je].createComment("")}var $d=(()=>{class t{log(e){console.log(e)}warn(e){console.warn(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac,providedIn:"platform"})}return t})();var Gd=new y(""),ca=new y(""),Xh=new y("USE_PENDING_TASKS",{providedIn:"root",factory:()=>typeof Zone>"u"}),Fs=(()=>{class t{_ngZone;registry;_isZoneStable=!0;_callbacks=[];_taskTrackingZone=null;_destroyRef;pendingTasksInternal=m(kn);_usePendingTasks=m(Xh);constructor(e,i,r){this._ngZone=e,this.registry=i,Zf()&&(this._destroyRef=m(qe,{optional:!0})??void 0),Jh||(i0(r),r.addToWindow(i)),this._watchAngularEvents(),e.run(()=>{this._taskTrackingZone=typeof Zone>"u"?null:Zone.current.get("TaskTrackingZone")})}_watchAngularEvents(){let e=this._ngZone.onUnstable.subscribe({next:()=>{this._isZoneStable=!1}}),i,r;this._ngZone.runOutsideAngular(()=>{this._usePendingTasks&&(i=this.pendingTasksInternal.hasPendingTasksObservable.subscribe(()=>{this.isStable()&&this._ngZone.runOutsideAngular(()=>{this._runCallbacksIfReady()})})),r=this._ngZone.onStable.subscribe({next:()=>{I.assertNotInAngularZone(),queueMicrotask(()=>{this._isZoneStable=!0,this._runCallbacksIfReady()})}})}),this._destroyRef?.onDestroy(()=>{e.unsubscribe(),i?.unsubscribe(),r.unsubscribe()})}isStable(){return this._isZoneStable&&!this._ngZone.hasPendingMacrotasks&&(!this._usePendingTasks||!this.pendingTasksInternal.hasPendingTasks)}_runCallbacksIfReady(){if(this.isStable())queueMicrotask(()=>{for(;this._callbacks.length!==0;){let e=this._callbacks.pop();clearTimeout(e.timeoutId),e.doneCb()}});else{let e=this.getPendingTasks();this._callbacks=this._callbacks.filter(i=>i.updateCb&&i.updateCb(e)?(clearTimeout(i.timeoutId),!1):!0)}}getPendingTasks(){return this._taskTrackingZone?this._taskTrackingZone.macroTasks.map(e=>({source:e.source,creationLocation:e.creationLocation,data:e.data})):[]}addCallback(e,i,r){let o=-1;i&&i>0&&(o=setTimeout(()=>{this._callbacks=this._callbacks.filter(a=>a.timeoutId!==o),e()},i)),this._callbacks.push({doneCb:e,timeoutId:o,updateCb:r})}whenStable(e,i,r){if(r&&!this._taskTrackingZone)throw new Error('Task tracking zone is required when passing an update callback to whenStable(). Is "zone.js/plugins/task-tracking" loaded?');this.addCallback(e,i,r),this._runCallbacksIfReady()}registerApplication(e){this.registry.registerApplication(e,this)}unregisterApplication(e){this.registry.unregisterApplication(e)}findProviders(e,i,r){return[]}static \u0275fac=function(i){return new(i||t)(E(I),E(Ps),E(ca))};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),Ps=(()=>{class t{_applications=new Map;registerApplication(e,i){this._applications.set(e,i)}unregisterApplication(e){this._applications.delete(e)}unregisterAllApplications(){this._applications.clear()}getTestability(e){return this._applications.get(e)||null}getAllTestabilities(){return Array.from(this._applications.values())}getAllRootElements(){return Array.from(this._applications.keys())}findTestabilityInTree(e,i=!0){return Jh?.findTestabilityInTree(this,e,i)??null}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac,providedIn:"platform"})}return t})();function i0(t){Jh=t}var Jh,Ls=new y("");function r0(){tf(t=>{let n="";throw new b(-600,n)})}var lA=10;var kt=(()=>{class t{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=m(Kt);afterRenderManager=m(Od);zonelessEnabled=m(Qo);rootEffectScheduler=m(nd);dirtyFlags=0;tracingSnapshot=null;allTestViews=new Set;autoDetectTestViews=new Set;includeAllTestViews=!1;afterTick=new k;get allViews(){return[...(this.includeAllTestViews?this.allTestViews:this.autoDetectTestViews).keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];internalPendingTask=m(kn);get isStable(){return this.internalPendingTask.hasPendingTasksObservable.pipe(j(e=>!e))}constructor(){m(Qn,{optional:!0})}whenStable(){let e;return new Promise(i=>{e=this.isStable.subscribe({next:r=>{r&&i()}})}).finally(()=>{e.unsubscribe()})}_injector=m(Xe);_rendererFactory=null;get injector(){return this._injector}bootstrap(e,i){return this.bootstrapImpl(e,i)}bootstrapImpl(e,i,r=fe.NULL){return this._injector.get(I).run(()=>{if(Ae(Ee.BootstrapComponentStart),!this._injector.get(Yh).done){let C="";throw new b(405,C)}let s=_i(e),l=this._injector.get(so),c=new ao(s,l);this.componentTypes.push(e);let{hostElement:d,directives:u,bindings:p}=cA(i),f=d||c.selector,h=c.create(r,[],f,l.injector,u,p),v=h.location.nativeElement,w=h.injector.get(Gd,null);return w?.registerApplication(v),h.onDestroy(()=>{this.detachView(h.hostView),ys(this.components,h),w?.unregisterApplication(v)}),this._loadComponent(h),Ae(Ee.BootstrapComponentEnd,h),h})}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){Ae(Ee.ChangeDetectionStart),this.tracingSnapshot!==null?this.tracingSnapshot.run(Rd.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw Ae(Ee.ChangeDetectionEnd),new b(101,!1);let e=R(null);try{this._runningTick=!0,this.synchronize()}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,R(e),this.afterTick.next(),Ae(Ee.ChangeDetectionEnd)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(St,null,{optional:!0}));let e=0;for(;this.dirtyFlags!==0&&e++<lA;){Ae(Ee.ChangeDetectionSyncStart);try{this.synchronizeOnce()}finally{Ae(Ee.ChangeDetectionSyncEnd)}}}synchronizeOnce(){this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush());let e=!1;if(this.dirtyFlags&7){let i=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:r}of this.allViews){if(!i&&!ps(r))continue;let o=i&&!this.zonelessEnabled?0:1;Sx(r,o),e=!0}if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}e||(this._rendererFactory?.begin?.(),this._rendererFactory?.end?.()),this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:e})=>ps(e))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(e){let i=e;this._views.push(i),i.attachToAppRef(this)}detachView(e){let i=e;ys(this._views,i),i.detachFromAppRef()}_loadComponent(e){this.attachView(e.hostView);try{this.tick()}catch(r){this.internalErrorHandler(r)}this.components.push(e),this._injector.get(Ls,[]).forEach(r=>r(e))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(e=>e()),this._views.slice().forEach(e=>e.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[],this.tracingSnapshot?.dispose(),this.tracingSnapshot=null}}onDestroy(e){return this._destroyListeners.push(e),()=>ys(this._destroyListeners,e)}destroy(){if(this._destroyed)throw new b(406,!1);let e=this._injector;e.destroy&&!e.destroyed&&e.destroy()}get viewCount(){return this._views.length}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();function cA(t){return t===void 0||typeof t=="string"||t instanceof Element?{hostElement:t}:t}function ys(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1)}function Se(t,n,e,i){let r=W(),o=sr();if(vn(r,o,n)){let a=$e(),s=eo();IM(s,r,t,n,e,i)}return Se}var lh=class{destroy(n){}updateValue(n,e){}swap(n,e){let i=Math.min(n,e),r=Math.max(n,e),o=this.detach(r);if(r-i>1){let a=this.detach(i);this.attach(i,o),this.attach(r,a)}else this.attach(i,o)}move(n,e){this.attach(e,this.detach(n))}};function Ap(t,n,e,i,r){return t===e&&Object.is(n,i)?1:Object.is(r(t,n),r(e,i))?-1:0}function dA(t,n,e,i){let r,o,a=0,s=t.length-1,l=void 0;if(Array.isArray(n)){R(i);let c=n.length-1;for(R(null);a<=s&&a<=c;){let d=t.at(a),u=n[a],p=Ap(a,d,a,u,e);if(p!==0){p<0&&t.updateValue(a,u),a++;continue}let f=t.at(s),h=n[c],v=Ap(s,f,c,h,e);if(v!==0){v<0&&t.updateValue(s,h),s--,c--;continue}let w=e(a,d),C=e(s,f),N=e(a,u);if(Object.is(N,C)){let me=e(c,h);Object.is(me,w)?(t.swap(a,s),t.updateValue(s,h),c--,s--):t.move(s,a),t.updateValue(a,u),a++;continue}if(r??=new Dd,o??=Y_(t,a,s,e),ch(t,r,a,N))t.updateValue(a,u),a++,s++;else if(o.has(N))r.set(w,t.detach(a)),s--;else{let me=t.create(a,n[a]);t.attach(a,me),a++,s++}}for(;a<=c;)Q_(t,r,e,a,n[a]),a++}else if(n!=null){R(i);let c=n[Symbol.iterator],d=typeof c=="function"?c.call(n):null;if(R(null),d===null)throw new b(-957,!1);let u=d.next();for(;!u.done&&a<=s;){let p=t.at(a),f=u.value,h=Ap(a,p,a,f,e);if(h!==0)h<0&&t.updateValue(a,f),a++,u=d.next();else{r??=new Dd,o??=Y_(t,a,s,e);let v=e(a,f);if(ch(t,r,a,v))t.updateValue(a,f),a++,s++,u=d.next();else if(!o.has(v))t.attach(a,t.create(a,f)),a++,s++,u=d.next();else{let w=e(a,p);r.set(w,t.detach(a)),s--}}}for(;!u.done;)Q_(t,r,e,t.length,u.value),u=d.next()}for(;a<=s;)t.destroy(t.detach(s--));r?.forEach(c=>{t.destroy(c)})}function ch(t,n,e,i){return n!==void 0&&n.has(i)?(t.attach(e,n.get(i)),n.delete(i),!0):!1}function Q_(t,n,e,i,r){if(ch(t,n,i,e(i,r)))t.updateValue(i,r);else{let o=t.create(i,r);t.attach(i,o)}}function Y_(t,n,e,i){let r=new Set;for(let o=n;o<=e;o++)r.add(i(o,t.at(o)));return r}var Dd=class{kvMap=new Map;_vMap=void 0;has(n){return this.kvMap.has(n)}delete(n){if(!this.has(n))return!1;let e=this.kvMap.get(n);return this._vMap!==void 0&&this._vMap.has(e)?(this.kvMap.set(n,this._vMap.get(e)),this._vMap.delete(e)):this.kvMap.delete(n),!0}get(n){return this.kvMap.get(n)}set(n,e){if(this.kvMap.has(n)){let i=this.kvMap.get(n);this._vMap===void 0&&(this._vMap=new Map);let r=this._vMap;for(;r.has(i);)i=r.get(i);r.set(i,e)}else this.kvMap.set(n,e)}forEach(n){for(let[e,i]of this.kvMap)if(n(i,e),this._vMap!==void 0){let r=this._vMap;for(;r.has(i);)i=r.get(i),n(i,e)}}};function he(t,n,e,i,r,o,a,s){on("NgControlFlow");let l=W(),c=$e(),d=bn(c.consts,o);return Es(l,c,t,n,e,i,r,d,256,a,s),eg}function eg(t,n,e,i,r,o,a,s){return on("NgControlFlow"),uA(t,n,e,i,r,o,a,s),eg}function uA(t,n,e,i,r,o,a,s){let l=W(),c=$e(),d=bn(c.consts,o);Es(l,c,t,n,e,i,r,d,512,a,s)}function ge(t,n){on("NgControlFlow");let e=W(),i=sr(),r=e[i]!==Yt?e[i]:-1,o=r!==-1?Nd(e,Je+r):void 0,a=0;if(vn(e,i,t)){let s=R(null);try{if(o!==void 0&&Mx(o,a),t!==-1){let l=Je+t,c=Nd(e,l),d=fh(e[U],l),u=Ax(c,d,e),p=As(e,d,n,{dehydratedView:u});Rs(c,p,a,na(d,u))}}finally{R(s)}}else if(o!==void 0){let s=kx(o,a);s!==void 0&&(s[nt]=n)}}var dh=class{lContainer;$implicit;$index;constructor(n,e,i){this.lContainer=n,this.$implicit=e,this.$index=i}get $count(){return this.lContainer.length-it}};function fr(t,n){return n}var uh=class{hasEmptyBlock;trackByFn;liveCollection;constructor(n,e,i){this.hasEmptyBlock=n,this.trackByFn=e,this.liveCollection=i}};function pr(t,n,e,i,r,o,a,s,l,c,d,u,p){on("NgControlFlow");let f=W(),h=$e(),v=l!==void 0,w=W(),C=s?a.bind(w[Nt][nt]):a,N=new uh(v,C);w[Je+t]=N,Es(f,h,t+1,n,e,i,r,bn(h.consts,o),256),v&&Es(f,h,t+2,l,c,d,u,bn(h.consts,p),512)}var mh=class extends lh{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=!1;constructor(n,e,i){super(),this.lContainer=n,this.hostLView=e,this.templateTNode=i}get length(){return this.lContainer.length-it}at(n){return this.getLView(n)[nt].$implicit}attach(n,e){let i=e[or];this.needsIndexUpdate||=n!==this.length,Rs(this.lContainer,e,n,na(this.templateTNode,i)),mA(this.lContainer,n)}detach(n){return this.needsIndexUpdate||=n!==this.length-1,fA(this.lContainer,n),pA(this.lContainer,n)}create(n,e){let i=bd(this.lContainer,this.templateTNode.tView.ssrId);return As(this.hostLView,this.templateTNode,new dh(this.lContainer,e,n),{dehydratedView:i})}destroy(n){Fd(n[U],n)}updateValue(n,e){this.getLView(n)[nt].$implicit=e}reset(){this.needsIndexUpdate=!1}updateIndexes(){if(this.needsIndexUpdate)for(let n=0;n<this.length;n++)this.getLView(n)[nt].$index=n}getLView(n){return hA(this.lContainer,n)}};function hr(t){let n=R(null),e=In();try{let i=W(),r=i[U],o=i[e],a=e+1,s=Nd(i,a);if(o.liveCollection===void 0){let c=fh(r,a);o.liveCollection=new mh(s,i,c)}else o.liveCollection.reset();let l=o.liveCollection;if(dA(l,t,o.trackByFn,n),l.updateIndexes(),o.hasEmptyBlock){let c=sr(),d=l.length===0;if(vn(i,c,d)){let u=e+2,p=Nd(i,u);if(d){let f=fh(r,u),h=Ax(p,f,i),v=As(i,f,void 0,{dehydratedView:h});Rs(p,v,0,na(f,h))}else r.firstUpdatePass&&XM(p),Mx(p,0)}}}finally{R(n)}}function Nd(t,n){return t[n]}function mA(t,n){if(t.length<=it)return;let e=it+n,i=t[e];i&&aM(i)}function fA(t,n){if(t.length<=it)return;let e=it+n,i=t[e];i&&oM(i)}function pA(t,n){return Ss(t,n)}function hA(t,n){return kx(t,n)}function fh(t,n){return Uc(t,n)}function Ne(t,n,e){let i=W(),r=sr();if(vn(i,r,n)){let o=$e(),a=eo();dx(a,i,t,n,i[je],e)}return Ne}function ph(t,n,e,i,r){Bh(n,t,e,r?"class":"style",i)}function x(t,n,e,i){let r=W(),o=r[U],a=t+Je,s=o.firstCreatePass?Bx(a,r,2,n,hx,dp(),e,i):o.data[a];if(Si(s)){let l=r[Nn].tracingService;if(l&&l.componentCreate){let c=o.data[s.directiveStart+s.componentOffset];return l.componentCreate(Fx(c),()=>(Z_(t,n,r,s,i),x),c.type)}}return Z_(t,n,r,s,i),x}function Z_(t,n,e,i,r){if(gx(i,e,t,n,o0),fs(i)){let o=e[U];cx(o,e,i),Fw(o,i,e)}r!=null&&Ld(e,i)}function S(){let t=$e(),n=pt(),e=bx(n);return t.firstCreatePass&&zx(t,e),mp(e)&&fp(),cp(),e.classesWithoutHost!=null&&WI(e)&&ph(t,e,W(),e.classesWithoutHost,!0),e.stylesWithoutHost!=null&&qI(e)&&ph(t,e,W(),e.stylesWithoutHost,!1),S}function Le(t,n,e,i){return x(t,n,e,i),S(),Le}function ht(t,n,e,i){let r=W(),o=r[U],a=t+Je,s=o.firstCreatePass?xT(a,o,2,n,e,i):o.data[a];return gx(s,r,t,n,o0),i!=null&&Ld(r,s),ht}function gt(){let t=pt(),n=bx(t);return mp(n)&&fp(),cp(),gt}function Vt(t,n,e,i){return ht(t,n,e,i),gt(),Vt}var o0=(t,n,e,i,r)=>(Xc(!0),Hw(n[je],i,_p()));function an(){return W()}function gr(t,n,e){let i=W(),r=sr();if(vn(i,r,n)){let o=$e(),a=eo();ux(a,i,t,n,i[je],e)}return gr}function se(t,n,e){let i=W(),r=$e(),o=pt();return a0(r,i,i[je],o,t,n,e),se}function Vs(t,n,e){let i=W(),r=$e(),o=pt();return(o.type&3||e)&&Px(o,r,i,e,i[je],t,n,Xo(o,i,n)),Vs}function a0(t,n,e,i,r,o,a){let s=!0,l=null;if((i.type&3||a)&&(l??=Xo(i,n,o),Px(i,t,n,a,e,r,o,l)&&(s=!1)),s){let c=i.outputs?.[r],d=i.hostDirectiveOutputs?.[r];if(d&&d.length)for(let u=0;u<d.length;u+=2){let p=d[u],f=d[u+1];l??=Xo(i,n,o),yd(i,n,p,f,r,l)}if(c&&c.length)for(let u of c)l??=Xo(i,n,o),yd(i,n,u,r,r,l)}}function Re(t=1){return a_(t)}function gA(t,n){let e=null,i=Kk(t);for(let r=0;r<n.length;r++){let o=n[r];if(o==="*"){e=r;continue}if(i===null?Zw(t,o,!0):Zk(i,o))return r}return e}function Oe(t){let n=W()[Nt][xt];if(!n.projection){let e=t?t.length:1,i=n.projection=Ry(e,null),r=i.slice(),o=n.child;for(;o!==null;){if(o.type!==128){let a=t?gA(o,t):0;a!==null&&(r[a]?r[a].projectionNext=o:i[a]=o,r[a]=o)}o=o.next}}}function H(t,n=0,e,i,r,o){let a=W(),s=$e(),l=i?t+1:null;l!==null&&Es(a,s,l,i,r,o,null,e);let c=aa(s,Je+t,16,null,e||null);c.projection===null&&(c.projection=n),gp();let u=!a[or]||up();a[Nt][xt].projection[c.projection]===null&&l!==null?bA(a,s,l):u&&!Td(c)&&gM(s,a,c)}function bA(t,n,e){let i=Je+e,r=n.data[i],o=t[i],a=bd(o,r.tView.ssrId),s=As(t,r,void 0,{dehydratedView:a});Rs(o,s,0,na(r,a))}function jt(t,n,e,i){return Qx(t,n,e,i),jt}function lt(t,n,e){return Kx(t,n,e),lt}function X(t){let n=W(),e=$e(),i=Kc();hs(i+1);let r=Gh(e,i);if(t.dirty&&zy(n)===((r.metadata.flags&2)===2)){if(r.matches===null)t.reset([]);else{let o=Zx(n,i);t.reset(o,ww),t.notifyOnChanges()}return!0}return!1}function J(){return $h(W(),Kc())}function Wd(t,n,e,i,r){return Jx(n,Qx(t,e,i,r)),Wd}function qd(t,n,e,i){return Jx(t,Kx(n,e,i)),qd}function Kd(t=1){hs(Kc()+t)}function sn(t){let n=Qy();return ip(n,Je+t)}function sd(t,n){return t<<17|n<<2}function lo(t){return t>>17&32767}function vA(t){return(t&2)==2}function yA(t,n){return t&131071|n<<17}function hh(t){return t|2}function ra(t){return(t&131068)>>2}function Rp(t,n){return t&-131069|n<<2}function _A(t){return(t&1)===1}function gh(t){return t|1}function wA(t,n,e,i,r,o){let a=o?n.classBindings:n.styleBindings,s=lo(a),l=ra(a);t[i]=e;let c=!1,d;if(Array.isArray(e)){let u=e;d=u[1],(d===null||Bo(u,d)>0)&&(c=!0)}else d=e;if(r)if(l!==0){let p=lo(t[s+1]);t[i+1]=sd(p,s),p!==0&&(t[p+1]=Rp(t[p+1],i)),t[s+1]=yA(t[s+1],i)}else t[i+1]=sd(s,0),s!==0&&(t[s+1]=Rp(t[s+1],i)),s=i;else t[i+1]=sd(l,0),s===0?s=i:t[l+1]=Rp(t[l+1],i),l=i;c&&(t[i+1]=hh(t[i+1])),X_(t,d,i,!0),X_(t,d,i,!1),xA(n,d,t,i,o),a=sd(s,l),o?n.classBindings=a:n.styleBindings=a}function xA(t,n,e,i,r){let o=r?t.residualClasses:t.residualStyles;o!=null&&typeof n=="string"&&Bo(o,n)>=0&&(e[i+1]=gh(e[i+1]))}function X_(t,n,e,i){let r=t[e+1],o=n===null,a=i?lo(r):ra(r),s=!1;for(;a!==0&&(s===!1||o);){let l=t[a],c=t[a+1];SA(l,n)&&(s=!0,t[a+1]=i?gh(c):hh(c)),a=i?lo(c):ra(c)}s&&(t[e+1]=i?hh(r):gh(r))}function SA(t,n){return t===null||n==null||(Array.isArray(t)?t[1]:t)===n?!0:Array.isArray(t)&&typeof n=="string"?Bo(t,n)>=0:!1}var Rn={textEnd:0,key:0,keyEnd:0,value:0,valueEnd:0};function CA(t){return t.substring(Rn.key,Rn.keyEnd)}function EA(t){return DA(t),s0(t,l0(t,0,Rn.textEnd))}function s0(t,n){let e=Rn.textEnd;return e===n?-1:(n=Rn.keyEnd=NA(t,Rn.key=n,e),l0(t,n,e))}function DA(t){Rn.key=0,Rn.keyEnd=0,Rn.value=0,Rn.valueEnd=0,Rn.textEnd=t.length}function l0(t,n,e){for(;n<e&&t.charCodeAt(n)<=32;)n++;return n}function NA(t,n,e){for(;n<e&&t.charCodeAt(n)>32;)n++;return n}function ki(t,n,e){return c0(t,n,e,!1),ki}function z(t,n){return c0(t,n,null,!0),z}function Mi(t){kA(FA,IA,t,!0)}function IA(t,n){for(let e=EA(n);e>=0;e=s0(n,e))Lc(t,CA(n),!0)}function c0(t,n,e,i){let r=W(),o=$e(),a=Wc(2);if(o.firstUpdatePass&&u0(o,t,a,i),n!==Yt&&vn(r,a,n)){let s=o.data[In()];m0(o,s,r,r[je],t,r[a+1]=LA(n,e),i,a)}}function kA(t,n,e,i){let r=$e(),o=Wc(2);r.firstUpdatePass&&u0(r,null,o,i);let a=W();if(e!==Yt&&vn(a,o,e)){let s=r.data[In()];if(f0(s,i)&&!d0(r,o)){let l=i?s.classesWithoutHost:s.stylesWithoutHost;l!==null&&(e=Tc(l,e||"")),ph(r,s,a,e,i)}else PA(r,s,a,a[je],a[o+1],a[o+1]=OA(t,n,e),i,o)}}function d0(t,n){return n>=t.expandoStartIndex}function u0(t,n,e,i){let r=t.data;if(r[e+1]===null){let o=r[In()],a=d0(t,e);f0(o,i)&&n===null&&!a&&(n=!1),n=MA(r,o,n,i),wA(r,o,n,e,a,i)}}function MA(t,n,e,i){let r=n_(t),o=i?n.residualClasses:n.residualStyles;if(r===null)(i?n.classBindings:n.styleBindings)===0&&(e=Op(null,t,n,e,i),e=Ds(e,n.attrs,i),o=null);else{let a=n.directiveStylingLast;if(a===-1||t[a]!==r)if(e=Op(r,t,n,e,i),o===null){let l=TA(t,n,i);l!==void 0&&Array.isArray(l)&&(l=Op(null,t,n,l[1],i),l=Ds(l,n.attrs,i),AA(t,n,i,l))}else o=RA(t,n,i)}return o!==void 0&&(i?n.residualClasses=o:n.residualStyles=o),e}function TA(t,n,e){let i=e?n.classBindings:n.styleBindings;if(ra(i)!==0)return t[lo(i)]}function AA(t,n,e,i){let r=e?n.classBindings:n.styleBindings;t[lo(r)]=i}function RA(t,n,e){let i,r=n.directiveEnd;for(let o=1+n.directiveStylingLast;o<r;o++){let a=t[o].hostAttrs;i=Ds(i,a,e)}return Ds(i,n.attrs,e)}function Op(t,n,e,i,r){let o=null,a=e.directiveEnd,s=e.directiveStylingLast;for(s===-1?s=e.directiveStart:s++;s<a&&(o=n[s],i=Ds(i,o.hostAttrs,r),o!==t);)s++;return t!==null&&(e.directiveStylingLast=s),i}function Ds(t,n,e){let i=e?1:2,r=-1;if(n!==null)for(let o=0;o<n.length;o++){let a=n[o];typeof a=="number"?r=a:r===i&&(Array.isArray(t)||(t=t===void 0?[]:["",t]),Lc(t,a,e?!0:n[++o]))}return t===void 0?null:t}function OA(t,n,e){if(e==null||e==="")return Rt;let i=[],r=Qt(e);if(Array.isArray(r))for(let o=0;o<r.length;o++)t(i,r[o],!0);else if(r instanceof Set)for(let o of r)t(i,o,!0);else if(typeof r=="object")for(let o in r)Object.hasOwn(r,o)&&t(i,o,r[o]);else typeof r=="string"&&n(i,r);return i}function FA(t,n,e){let i=String(n);i!==""&&!i.includes(" ")&&Lc(t,i,e)}function PA(t,n,e,i,r,o,a,s){r===Yt&&(r=Rt);let l=0,c=0,d=0<r.length?r[0]:null,u=0<o.length?o[0]:null;for(;d!==null||u!==null;){let p=l<r.length?r[l+1]:void 0,f=c<o.length?o[c+1]:void 0,h=null,v;d===u?(l+=2,c+=2,p!==f&&(h=u,v=f)):u===null||d!==null&&d<u?(l+=2,h=d):(c+=2,h=u,v=f),h!==null&&m0(t,n,e,i,h,v,a,s),d=l<r.length?r[l]:null,u=c<o.length?o[c]:null}}function m0(t,n,e,i,r,o,a,s){if(!(n.type&3))return;let l=t.data,c=l[s+1],d=_A(c)?J_(l,n,e,r,ra(c),a):void 0;if(!Id(d)){Id(o)||vA(c)&&(o=J_(l,null,e,r,s,a));let u=np(In(),e);vM(i,a,u,r,o)}}function J_(t,n,e,i,r,o){let a=n===null,s;for(;r>0;){let l=t[r],c=Array.isArray(l),d=c?l[1]:l,u=d===null,p=e[r+1];p===Yt&&(p=u?Rt:void 0);let f=u?Vc(p,i):d===i?p:void 0;if(c&&!Id(f)&&(f=Vc(l,i)),Id(f)&&(s=f,a))return s;let h=t[r+1];r=a?lo(h):ra(h)}if(n!==null){let l=o?n.residualClasses:n.residualStyles;l!=null&&(s=Vc(l,i))}return s}function Id(t){return t!==void 0}function LA(t,n){return t==null||t===""||(typeof n=="string"?t=Qt(t)+n:typeof t=="object"&&(t=os(Qt(t)))),t}function f0(t,n){return(t.flags&(n?8:16))!==0}function be(t,n=""){let e=W(),i=$e(),r=t+Je,o=i.firstCreatePass?aa(i,r,1,n,null):i.data[r],a=VA(i,e,o,n);e[r]=a,Zc()&&Fh(i,e,a,o),Wo(o,!1)}var VA=(t,n,e,i)=>(Xc(!0),Rk(n[je],i));function jA(t,n,e,i=""){return vn(t,sr(),e)?n+jo(e)+i:Yt}function BA(t,n,e,i,r,o=""){let a=Zy(),s=rT(t,a,e,r);return Wc(2),s?n+jo(e)+i+jo(r)+o:Yt}function Zt(t){return js("",t),Zt}function js(t,n,e){let i=W(),r=jA(i,t,n,e);return r!==Yt&&p0(i,In(),r),js}function da(t,n,e,i,r){let o=W(),a=BA(o,t,n,e,i,r);return a!==Yt&&p0(o,In(),a),da}function p0(t,n,e){let i=np(n,t);Ok(t[je],i,e)}function Qd(t,n,e){id(n)&&(n=n());let i=W(),r=sr();if(vn(i,r,n)){let o=$e(),a=eo();dx(a,i,t,n,i[je],e)}return Qd}function tg(t,n){let e=id(t);return e&&t.set(n),e}function Yd(t,n){let e=W(),i=$e(),r=pt();return a0(i,e,e[je],r,t,n),Yd}function ew(t,n,e){let i=$e();i.firstCreatePass&&h0(n,i.data,i.blueprint,Ci(t),e)}function h0(t,n,e,i,r){if(t=Dt(t),Array.isArray(t))for(let o=0;o<t.length;o++)h0(t[o],n,e,i,r);else{let o=$e(),a=W(),s=pt(),l=Gr(t)?t:Dt(t.provide),c=Yf(t),d=s.providerIndexes&1048575,u=s.directiveStart,p=s.providerIndexes>>20;if(Gr(t)||!t.multi){let f=new ro(c,r,ye,null),h=Pp(l,n,r?d:d+p,u);h===-1?(jp(gd(s,a),o,l),Fp(o,t,n.length),n.push(l),s.directiveStart++,s.directiveEnd++,r&&(s.providerIndexes+=1048576),e.push(f),a.push(f)):(e[h]=f,a[h]=f)}else{let f=Pp(l,n,d+p,u),h=Pp(l,n,d,d+p),v=f>=0&&e[f],w=h>=0&&e[h];if(r&&!w||!r&&!v){jp(gd(s,a),o,l);let C=HA(r?UA:zA,e.length,r,i,c,t);!r&&w&&(e[h].providerFactory=C),Fp(o,t,n.length,0),n.push(l),s.directiveStart++,s.directiveEnd++,r&&(s.providerIndexes+=1048576),e.push(C),a.push(C)}else{let C=g0(e[r?h:f],c,!r&&i);Fp(o,t,f>-1?f:h,C)}!r&&i&&w&&e[h].componentProviders++}}}function Fp(t,n,e,i){let r=Gr(n),o=Ly(n);if(r||o){let l=(o?Dt(n.useClass):n).prototype.ngOnDestroy;if(l){let c=t.destroyHooks||(t.destroyHooks=[]);if(!r&&n.multi){let d=c.indexOf(e);d===-1?c.push(e,[i,l]):c[d+1].push(i,l)}else c.push(e,l)}}}function g0(t,n,e){return e&&t.componentProviders++,t.multi.push(n)-1}function Pp(t,n,e,i){for(let r=e;r<i;r++)if(n[r]===t)return r;return-1}function zA(t,n,e,i,r){return bh(this.multi,[])}function UA(t,n,e,i,r){let o=this.multi,a;if(this.providerFactory){let s=this.providerFactory.componentProviders,l=_s(i,i[U],this.providerFactory.index,r);a=l.slice(0,s),bh(o,a);for(let c=s;c<l.length;c++)a.push(l[c])}else a=[],bh(o,a);return a}function bh(t,n){for(let e=0;e<t.length;e++){let i=t[e];n.push(i())}return n}function HA(t,n,e,i,r,o){let a=new ro(t,e,ye,null);return a.multi=[],a.index=n,a.componentProviders=0,g0(a,r,i&&!e),a}function Fe(t,n){return e=>{e.providersResolver=(i,r)=>ew(i,r?r(t):t,!1),n&&(e.viewProvidersResolver=(i,r)=>ew(i,r?r(n):n,!0))}}function $A(t,n){let e=t[n];return e===Yt?void 0:e}function GA(t,n,e,i,r,o){let a=n+e;return vn(t,a,r)?iT(t,a+1,o?i.call(o,r):i(r)):$A(t,a+1)}function Ti(t,n){let e=$e(),i,r=t+Je;e.firstCreatePass?(i=WA(n,e.pipeRegistry),e.data[r]=i,i.onDestroy&&(e.destroyHooks??=[]).push(r,i.onDestroy)):i=e.data[r];let o=i.factory||(i.factory=tr(i.type,!0)),a,s=Ft(ye);try{let l=hd(!1),c=o();return hd(l),rp(e,W(),r,c),c}finally{Ft(s)}}function WA(t,n){if(n)for(let e=n.length-1;e>=0;e--){let i=n[e];if(t===i.name)return i}}function Ai(t,n,e){let i=t+Je,r=W(),o=ip(r,i);return qA(r,i)?GA(r,Yy(),n,o.transform,e,o):o.transform(e)}function qA(t,n){return t[U].data[n].pure}function Zd(t,n){return Vd(t,n)}var b0=(()=>{class t{applicationErrorHandler=m(Kt);appRef=m(kt);taskService=m(kn);ngZone=m(I);zonelessEnabled=m(Qo);tracing=m(Qn,{optional:!0});zoneIsDefined=typeof Zone<"u"&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new ke;innerNgZone=this.zoneIsDefined?this.ngZone._inner??null:null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(m(td,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{let e=this.taskService.add();if(!this.runningTick&&(this.cleanup(),!this.zonelessEnabled||this.appRef.includeAllTestViews)){this.taskService.remove(e);return}this.switchToMicrotaskScheduler(),this.taskService.remove(e)})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()}))}switchToMicrotaskScheduler(){this.ngZone.runOutsideAngular(()=>{let e=this.taskService.add();this.useMicrotaskScheduler=!0,queueMicrotask(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(e)})})}notify(e){if(!this.zonelessEnabled&&e===5)return;switch(e){case 0:case 2:{this.appRef.dirtyFlags|=2;break}case 3:case 4:case 5:case 1:{this.appRef.dirtyFlags|=4;break}case 6:{this.appRef.dirtyFlags|=2;break}case 12:{this.appRef.dirtyFlags|=16;break}case 13:{this.appRef.dirtyFlags|=2;break}case 11:break;default:this.appRef.dirtyFlags|=8}if(this.appRef.dirtyFlags!==0&&!this.appRef.destroyed&&(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null),!this.shouldScheduleTick())return;let i=this.useMicrotaskScheduler?c_:Sp;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>i(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>i(()=>this.tick()))}shouldScheduleTick(){return!(this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.innerNgZone!==null&&this.isInNgZone())}isInNgZone(){let e=Zone.current;for(;e;){if(e===this.innerNgZone)return!0;e=e.parent}return!1}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.appRef.tracingSnapshot?.dispose(),this.appRef.tracingSnapshot=null,this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let e=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(i){this.applicationErrorHandler(i)}finally{this.taskService.remove(e),this.cleanup()}}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let e=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(e)}}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();function v0(){return[{provide:Cn,useExisting:b0},{provide:I,useClass:rs},{provide:Qo,useValue:!0}]}var ng=(()=>{class t{compileModuleSync(e){return new Ed(e)}compileModuleAsync(e){return Promise.resolve(this.compileModuleSync(e))}clearCache(){}clearCacheFor(e){}getModuleId(e){}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();function Ot(t,n){return Ga(t,n?.equal)}function ne(t){return Gv(t)}var KA=t=>t;function Xd(t,n){if(typeof t=="function"){let e=sf(t,KA,n?.equal);return y0(e,void 0,n?.set)}else{let e=sf(t.source,t.computation,t.equal);return y0(e,void 0,t.set)}}function y0(t,n,e){let i=t[ot],r=t;if(e!==void 0){let o=a=>lf(i,a);r.set=a=>e(a,o),r.update=a=>e(a(ne(t)),o)}else r.set=o=>lf(i,o),r.update=o=>$v(i,o);return r.asReadonly=Jc.bind(t),r}function C0(t,n){let e=Object.create(ow);e.value=t,e.transformFn=n?.transform;function i(){if(ai(e),e.value===kd){let r=null;throw new b(-950,r)}return e.value}return i[ot]=e,i}var Zn=class{attributeName;constructor(n){this.attributeName=n}__NG_ELEMENT_ID__=()=>Is(this.attributeName);toString(){return`HostAttributeToken ${this.attributeName}`}};function lg(t){return sR(t)?t.default:t}function sR(t){return t&&typeof t=="object"&&"default"in t}function _0(t,n){return C0(t,n)}function lR(t){return C0(kd,t)}var br=(_0.required=lR,_0);function w0(t,n){return Wh(n)}function cR(t,n){return qh(n)}var Bs=(w0.required=cR,w0);function x0(t,n){return Wh(n)}function dR(t,n){return qh(n)}var E0=(x0.required=dR,x0);var D0=(()=>{class t{constructor(e){}static \u0275fac=function(i){return new(i||t)(E(kt))};static \u0275mod=te({type:t});static \u0275inj=ee({})}return t})();var uR=1e4;var kq=uR-1e3;var Ge=(()=>{class t{static __NG_ELEMENT_ID__=mR}return t})();function mR(t){return fR(pt(),W(),(t&16)===16)}function fR(t,n,e){if(Si(t)&&!e){let i=gn(t.index,n);return new ur(i,i)}else if(t.type&175){let i=n[Nt];return new ur(i,n)}return null}var pR=(()=>{class t{zone=m(I);changeDetectionScheduler=m(Cn);applicationRef=m(kt);applicationErrorHandler=m(Kt);_onMicrotaskEmptySubscription;initialize(){this._onMicrotaskEmptySubscription||(this._onMicrotaskEmptySubscription=this.zone.onMicrotaskEmpty.subscribe({next:()=>{this.changeDetectionScheduler.runningTick||this.applicationRef._runningTick||this.zone.run(()=>{try{this.applicationRef.dirtyFlags|=1,this.applicationRef._tick()}catch(e){this.applicationErrorHandler(e)}})}}))}ngOnDestroy(){this._onMicrotaskEmptySubscription?.unsubscribe()}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),hR=new y("",{factory:()=>!1});function gR({ngZoneFactory:t,scheduleInRootZone:n}){return t??=()=>new I(G(g({},I0()),{scheduleInRootZone:n})),[{provide:Qo,useValue:!1},{provide:I,useFactory:t},{provide:rr,multi:!0,useFactory:()=>{let e=m(pR,{optional:!0});return()=>e.initialize()}},{provide:rr,multi:!0,useFactory:()=>{let e=m(bR);return()=>{e.initialize()}}},{provide:td,useValue:n??xp}]}function N0(t){let n=t?.scheduleInRootZone,e=gR({ngZoneFactory:()=>{let i=I0(t);return i.scheduleInRootZone=n,i.shouldCoalesceEventChangeDetection&&on("NgZone_CoalesceEvent"),new I(i)},scheduleInRootZone:n});return En([{provide:hR,useValue:!0},e])}function I0(t){return{enableLongStackTrace:!1,shouldCoalesceEventChangeDetection:t?.eventCoalescing??!1,shouldCoalesceRunChangeDetection:t?.runCoalescing??!1}}var bR=(()=>{class t{subscription=new ke;initialized=!1;zone=m(I);pendingTasks=m(kn);initialize(){if(this.initialized)return;this.initialized=!0;let e=null;!this.zone.isStable&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(e=this.pendingTasks.add()),this.zone.runOutsideAngular(()=>{this.subscription.add(this.zone.onStable.subscribe(()=>{I.assertNotInAngularZone(),queueMicrotask(()=>{e!==null&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(this.pendingTasks.remove(e),e=null)})}))}),this.subscription.add(this.zone.onUnstable.subscribe(()=>{I.assertInAngularZone(),e??=this.pendingTasks.add()}))}ngOnDestroy(){this.subscription.unsubscribe()}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var rg=new y(""),vR=new y("");function Jd(t){return!t.moduleRef}function yR(t){let n=Jd(t)?t.r3Injector:t.moduleRef.injector,e=n.get(I);return e.run(()=>{Jd(t)?t.r3Injector.resolveInjectorInitializers():t.moduleRef.resolveInjectorInitializers();let i=n.get(Kt),r;if(e.runOutsideAngular(()=>{r=e.onError.subscribe({next:i})}),Jd(t)){let a=()=>n.destroy(),s=t.platformInjector.get(rg);s.add(a),n.onDestroy(()=>{r.unsubscribe(),s.delete(a)})}else{let a=()=>t.moduleRef.destroy(),s=t.platformInjector.get(rg);s.add(a),t.moduleRef.onDestroy(()=>{ys(t.allPlatformModules,t.moduleRef),r.unsubscribe(),s.delete(a)})}let o=(a,s)=>{if(!n.destroyed){if(!n.get(vR,!0)){s?.();return}a()}};return wR(i,e,n,()=>{let a=n.get(kn),s=a.add(),l=n.get(Yh);if(Jd(t)){let c=n.get(kt);return l.runInitializers(),l.donePromise.then(()=>(o(()=>{t.rootComponent!==void 0&&c.bootstrap(t.rootComponent)}),c)).finally(()=>{a.remove(s)})}return l.runInitializers(),l.donePromise.then(()=>(o(()=>_R?.(t.moduleRef,t.allPlatformModules),()=>t.allPlatformModules.push(t.moduleRef)),t.moduleRef)).finally(()=>{a.remove(s)})})})}var _R;function wR(t,n,e,i){try{let r=i();return Yn(r)?r.catch(o=>{throw e.destroyed||n.runOutsideAngular(()=>t(o)),o}):r}catch(r){throw e.destroyed||n.runOutsideAngular(()=>t(r)),r}}var eu=null;function xR(t=[],n){return fe.create({name:n,providers:[{provide:ds,useValue:"platform"},{provide:rg,useValue:new Set([()=>eu=null])},...t]})}function SR(t=[]){if(eu)return eu;let n=xR(t);return eu=n,r0(),CR(n),n}function CR(t){let n=t.get(ed,null);ct(t,()=>{n?.forEach(e=>e())})}function k0(t){let{rootComponent:n,appProviders:e,platformProviders:i,platformRef:r}=t;Ae(Ee.BootstrapApplicationStart);try{let o=r?.injector??SR(i),a=[v0(),p_,...e||[]],s=new Cs({providers:a,parent:o,debugName:"",runEnvironmentInitializers:!1});if(r?.destroyed){let l=s.injector.get(kt);return s.injector.destroy(),Promise.resolve(l)}return yR({r3Injector:s.injector,platformInjector:o,rootComponent:n})}catch(o){return Promise.reject(o)}finally{Ae(Ee.BootstrapApplicationEnd)}}function ce(t){return typeof t=="boolean"?t:t!=null&&t!=="false"}function zs(t,n=NaN){return!isNaN(parseFloat(t))&&!isNaN(Number(t))?Number(t):n}var ig=Symbol("NOT_SET"),M0=new Set,ER=G(g({},ko),{kind:"afterRenderEffectPhase",consumerIsAlwaysLive:!0,consumerAllowSignalWrites:!0,value:ig,cleanup:null,consumerMarkedDirty(){if(this.sequence.impl.executing){if(this.sequence.lastPhase===null||this.sequence.lastPhase<this.phase)return;this.sequence.erroredOrDestroyed=!0}this.sequence.scheduler.notify(7)},phaseFn(t){if(this.sequence.lastPhase=this.phase,!this.dirty)return this.signal;if(this.dirty=!1,this.value!==ig&&!No(this))return this.signal;try{for(let r of this.cleanup??M0)r()}finally{this.cleanup?.clear()}let n=[];t!==void 0&&n.push(t),n.push(this.registerCleanupFn);let e=si(this),i;try{i=this.userFn.apply(null,n)}finally{Ki(this,e)}return(this.value===ig||!this.equal(this.value,i))&&(this.value=i,this.version++),this.signal}}),og=class extends ws{scheduler;lastPhase=null;nodes=[void 0,void 0,void 0,void 0];onDestroyFns=null;constructor(n,e,i,r,o,a=null,s){super(n,[void 0,void 0,void 0,void 0],i,!1,o.get(qe),a),this.scheduler=r;for(let l of Ah){let c=e[l];if(c===void 0)continue;let d=Object.create(ER);d.sequence=this,d.phase=l,d.userFn=c,d.dirty=!0,d.signal=()=>(ai(d),d.value),d.signal[ot]=d,d.registerCleanupFn=u=>(d.cleanup??=new Set).add(u),this.nodes[l]=d,this.hooks[l]=u=>d.phaseFn(u)}}afterRun(){super.afterRun(),this.lastPhase=null}destroy(){if(this.onDestroyFns!==null)for(let n of this.onDestroyFns)n();super.destroy();for(let n of this.nodes)if(n)try{for(let e of n.cleanup??M0)e()}finally{Qi(n)}}};function cg(t,n){let e=n?.injector??m(fe),i=e.get(Cn),r=e.get(Od),o=e.get(Qn,null,{optional:!0});r.impl??=e.get(Rh);let a=t;typeof a=="function"&&(a={mixedReadWrite:t});let s=e.get(Ko,null,{optional:!0}),l=new og(r.impl,[a.earlyRead,a.write,a.mixedReadWrite,a.read],s?.view,i,e,o?.snapshot(null),void 0);return r.impl.register(l),l}function T0(t,n){let e=_i(t),i=n.elementInjector||zo(),o=new ao(e).create(i,n.projectableNodes,n.hostElement,n.environmentInjector,n.directives,n.bindings);return n.onError&&(o.hostView._lView[$o]=n.onError),o}function dg(t){let n=_i(t);if(!n)return null;let e=new ao(n);return{get selector(){return e.selector},get type(){return e.componentType},get inputs(){return e.inputs},get outputs(){return e.outputs},get ngContentSelectors(){return e.ngContentSelectors},get isStandalone(){return n.standalone}}}var tu={production:!0,baseHref:"/math-boxes/"};var A0=null;function ln(){return A0}function ug(t){A0??=t}var Us=class{},Ri=(()=>{class t{historyGo(e){throw new Error("")}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:()=>m(R0),providedIn:"platform"})}return t})(),mg=new y(""),R0=(()=>{class t extends Ri{_location;_history;_doc=m(Z);constructor(){super(),this._location=window.location,this._history=window.history}getBaseHrefFromDOM(){return ln().getBaseHref(this._doc)}onPopState(e){let i=ln().getGlobalEventTarget(this._doc,"window");return i.addEventListener("popstate",e,!1),()=>i.removeEventListener("popstate",e)}onHashChange(e){let i=ln().getGlobalEventTarget(this._doc,"window");return i.addEventListener("hashchange",e,!1),()=>i.removeEventListener("hashchange",e)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(e){this._location.pathname=e}pushState(e,i,r){this._history.pushState(e,i,r)}replaceState(e,i,r){(r===""?this.href:new URL(r,this._doc.baseURI).href)===this.href?this._history.replaceState(e,i):this._history.replaceState(e,i,r)}forward(){this._history.forward()}back(){this._history.back()}historyGo(e=0){this._history.go(e)}getState(){return this._history.state}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:()=>new t,providedIn:"platform"})}return t})();function nu(t,n){return t?n?t.endsWith("/")?n.startsWith("/")?t+n.slice(1):t+n:n.startsWith("/")?t+n:`${t}/${n}`:t:n}function O0(t){let n=t.search(/#|\?|$/);return t[n-1]==="/"?t.slice(0,n-1)+t.slice(n):t}function Pn(t){return t&&t[0]!=="?"?`?${t}`:t}var Xn=(()=>{class t{historyGo(e){throw new Error("")}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:()=>m(iu),providedIn:"root"})}return t})(),ua=new y(""),iu=(()=>{class t extends Xn{_platformLocation;_baseHref;_removeListenerFns=[];constructor(e,i){super(),this._platformLocation=e,this._baseHref=i??this._platformLocation.getBaseHrefFromDOM()??m(Z).location?.origin??""}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}prepareExternalUrl(e){return nu(this._baseHref,e)}path(e=!1){let i=this._platformLocation.pathname+Pn(this._platformLocation.search),r=this._platformLocation.hash;return r&&e?`${i}${r}`:i}pushState(e,i,r,o){let a=this.prepareExternalUrl(r+Pn(o));this._platformLocation.pushState(e,i,a)}replaceState(e,i,r,o){let a=this.prepareExternalUrl(r+Pn(o));this._platformLocation.replaceState(e,i,a)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static \u0275fac=function(i){return new(i||t)(E(Ri),E(ua,8))};static \u0275prov=O({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var vr=(()=>{class t{_subject=new k;_basePath;_locationStrategy;_urlChangeListeners=[];_urlChangeSubscription=null;constructor(e){this._locationStrategy=e;let i=this._locationStrategy.getBaseHref();this._basePath=IR(O0(F0(i))),this._locationStrategy.onPopState(r=>{let o={url:this.path(!0),pop:!0,state:r.state,type:r.type};r.hasUAVisualTransition&&(o.hasUAVisualTransition=!0),this._subject.next(o)})}ngOnDestroy(){this._urlChangeSubscription?.unsubscribe(),this._urlChangeListeners=[]}path(e=!1){return this.normalize(this._locationStrategy.path(e))}getState(){return this._locationStrategy.getState()}isCurrentPathEqualTo(e,i=""){return this.path()==this.normalize(e+Pn(i))}normalize(e){return t.stripTrailingSlash(NR(this._basePath,F0(e)))}prepareExternalUrl(e){return e&&e[0]!=="/"&&(e="/"+e),this._locationStrategy.prepareExternalUrl(e)}go(e,i="",r=null){this._locationStrategy.pushState(r,"",e,i),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+Pn(i)),r)}replaceState(e,i="",r=null){this._locationStrategy.replaceState(r,"",e,i),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+Pn(i)),r)}forward(){this._locationStrategy.forward()}back(){this._locationStrategy.back()}historyGo(e=0){this._locationStrategy.historyGo?.(e)}onUrlChange(e){return this._urlChangeListeners.push(e),this._urlChangeSubscription??=this.subscribe(i=>{this._notifyUrlChangeListeners(i.url,i.state)}),()=>{let i=this._urlChangeListeners.indexOf(e);i>-1&&this._urlChangeListeners.splice(i,1),this._urlChangeListeners.length===0&&(this._urlChangeSubscription?.unsubscribe(),this._urlChangeSubscription=null)}}_notifyUrlChangeListeners(e="",i){this._urlChangeListeners.forEach(r=>r(e,i))}subscribe(e,i,r){return this._subject.subscribe({next:e,error:i??void 0,complete:r??void 0})}static normalizeQueryParams=Pn;static joinWithSlash=nu;static stripTrailingSlash=O0;static \u0275fac=function(i){return new(i||t)(E(Xn))};static \u0275prov=O({token:t,factory:()=>DR(),providedIn:"root"})}return t})();function DR(){return new vr(E(Xn))}function NR(t,n){if(!t||!n.startsWith(t))return n;let e=n.substring(t.length);return e===""||["/",";","?","#"].includes(e[0])?e:n}function F0(t){return t.replace(/\/index\.html$/,"")}function IR(t){if(new RegExp("^(https?:)?//").test(t)){let[,e]=t.split(/\/\/[^\/]+/);return e}return t}var hg=(()=>{class t extends Xn{_platformLocation;_baseHref="";_removeListenerFns=[];constructor(e,i){super(),this._platformLocation=e,i!=null&&(this._baseHref=i)}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()()}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e))}getBaseHref(){return this._baseHref}path(e=!1){let i=this._platformLocation.hash??"#";return i.length>0?i.substring(1):i}prepareExternalUrl(e){let i=nu(this._baseHref,e);return i.length>0?"#"+i:i}pushState(e,i,r,o){let a=this.prepareExternalUrl(r+Pn(o))||this._platformLocation.pathname;this._platformLocation.pushState(e,i,a)}replaceState(e,i,r,o){let a=this.prepareExternalUrl(r+Pn(o))||this._platformLocation.pathname;this._platformLocation.replaceState(e,i,a)}forward(){this._platformLocation.forward()}back(){this._platformLocation.back()}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e)}static \u0275fac=function(i){return new(i||t)(E(Ri),E(ua,8))};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();var gg=(()=>{class t{_viewContainerRef;_viewRef=null;ngTemplateOutletContext=null;ngTemplateOutlet=null;ngTemplateOutletInjector=null;injector=m(fe);constructor(e){this._viewContainerRef=e}ngOnChanges(e){if(this._shouldRecreateView(e)){let i=this._viewContainerRef;if(this._viewRef&&i.remove(i.indexOf(this._viewRef)),!this.ngTemplateOutlet){this._viewRef=null;return}let r=this._createContextForwardProxy();this._viewRef=i.createEmbeddedView(this.ngTemplateOutlet,r,{injector:this._getInjector()})}}_getInjector(){return this.ngTemplateOutletInjector==="outlet"?this.injector:this.ngTemplateOutletInjector??void 0}_shouldRecreateView(e){return!!e.ngTemplateOutlet||!!e.ngTemplateOutletInjector}_createContextForwardProxy(){return new Proxy({},{set:(e,i,r)=>this.ngTemplateOutletContext?Reflect.set(this.ngTemplateOutletContext,i,r):!1,get:(e,i,r)=>{if(this.ngTemplateOutletContext)return Reflect.get(this.ngTemplateOutletContext,i,r)}})}static \u0275fac=function(i){return new(i||t)(ye(mr))};static \u0275dir=L({type:t,selectors:[["","ngTemplateOutlet",""]],inputs:{ngTemplateOutletContext:"ngTemplateOutletContext",ngTemplateOutlet:"ngTemplateOutlet",ngTemplateOutletInjector:"ngTemplateOutletInjector"},features:[rt]})}return t})();function kR(t,n){return new b(2100,!1)}var fg=class{createSubscription(n,e,i){return ne(()=>n.subscribe({next:e,error:i}))}dispose(n){ne(()=>n.unsubscribe())}},pg=class{createSubscription(n,e,i){return n.then(r=>e?.(r),r=>i?.(r)),{unsubscribe:()=>{e=null,i=null}}}dispose(n){n.unsubscribe()}},MR=new pg,TR=new fg,Hs=(()=>{class t{_ref;_latestValue=null;markForCheckOnValueUpdate=!0;_subscription=null;_obj=null;_strategy=null;applicationErrorHandler=m(Kt);constructor(e){this._ref=e}ngOnDestroy(){this._subscription&&this._dispose(),this._ref=null}transform(e){if(!this._obj){if(e)try{this.markForCheckOnValueUpdate=!1,this._subscribe(e)}finally{this.markForCheckOnValueUpdate=!0}return this._latestValue}return e!==this._obj?(this._dispose(),this.transform(e)):this._latestValue}_subscribe(e){this._obj=e,this._strategy=this._selectStrategy(e),this._subscription=this._strategy.createSubscription(e,i=>this._updateLatestValue(e,i),i=>this.applicationErrorHandler(i))}_selectStrategy(e){if(Yn(e))return MR;if(Ud(e))return TR;throw kR(t,e)}_dispose(){this._strategy.dispose(this._subscription),this._latestValue=null,this._subscription=null,this._obj=null}_updateLatestValue(e,i){e===this._obj&&(this._latestValue=i,this.markForCheckOnValueUpdate&&this._ref?.markForCheck())}static \u0275fac=function(i){return new(i||t)(ye(Ge,16))};static \u0275pipe=Kh({name:"async",type:t,pure:!1})}return t})();var bg=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=te({type:t});static \u0275inj=ee({})}return t})();function $s(t,n){n=encodeURIComponent(n);for(let e of t.split(";")){let i=e.indexOf("="),[r,o]=i==-1?[e,""]:[e.slice(0,i),e.slice(i+1)];if(r.trim()!==n)continue;let a=o;try{a=decodeURIComponent(o)}catch(s){}return a.length>1&&a[0]==='"'&&a[a.length-1]==='"'&&(a=a.slice(1,-1)),a}return null}var yg="browser";function P0(t){return t===yg}var _g=(()=>{class t{static \u0275prov=O({token:t,providedIn:"root",factory:()=>new vg(m(Z),window)})}return t})(),vg=class{document;window;offset=()=>[0,0];constructor(n,e){this.document=n,this.window=e}setOffset(n){Array.isArray(n)?this.offset=()=>n:this.offset=n}getScrollPosition(){return[this.window.scrollX,this.window.scrollY]}scrollToPosition(n,e){this.window.scrollTo(G(g({},e),{left:n[0],top:n[1]}))}scrollToAnchor(n,e){let i=OR(this.document,n);i&&(this.scrollToElement(i,e),i.focus({preventScroll:!0}))}setHistoryScrollRestoration(n){try{this.window.history.scrollRestoration=n}catch(e){console.warn($t(2400,!1))}}scrollToElement(n,e){let i=n.getBoundingClientRect(),r=i.left+this.window.pageXOffset,o=i.top+this.window.pageYOffset,a=this.offset();this.window.scrollTo(G(g({},e),{left:r-a[0],top:o-a[1]}))}};function OR(t,n){let e=t.getElementById(n)||t.getElementsByName(n)[0];if(e)return e;if(typeof t.createTreeWalker=="function"&&t.body&&typeof t.body.attachShadow=="function"){let i=t.createTreeWalker(t.body,NodeFilter.SHOW_ELEMENT),r=i.currentNode;for(;r;){let o=r.shadowRoot;if(o){let a=o.getElementById(n)||o.querySelector(`[name="${CSS.escape(n)}"]`);if(a)return a}r=i.nextNode()}}return null}var Gs=class{_doc;constructor(n){this._doc=n}manager},ru=(()=>{class t extends Gs{constructor(e){super(e)}supports(e){return!0}addEventListener(e,i,r,o){return e.addEventListener(i,r,o),()=>this.removeEventListener(e,i,r,o)}removeEventListener(e,i,r,o){return e.removeEventListener(i,r,o)}static \u0275fac=function(i){return new(i||t)(E(Z))};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),su=new y(""),Cg=(()=>{class t{_zone;_plugins;_eventNameToPlugin=new Map;constructor(e,i){this._zone=i,e.forEach(a=>{a.manager=this});let r=e.filter(a=>!(a instanceof ru));this._plugins=r.slice().reverse();let o=e.find(a=>a instanceof ru);o&&this._plugins.push(o)}addEventListener(e,i,r,o){return this._findPluginFor(i).addEventListener(e,i,r,o)}getZone(){return this._zone}_findPluginFor(e){let i=this._eventNameToPlugin.get(e);if(i)return i;if(i=this._plugins.find(o=>o.supports(e)),!i)throw new b(-5101,!1);return this._eventNameToPlugin.set(e,i),i}static \u0275fac=function(i){return new(i||t)(E(su),E(I))};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),wg="ng-app-id";function L0(t){for(let n of t)n.remove()}function V0(t,n){let e=n.createElement("style");return e.textContent=t,e}function FR(t,n,e,i){let r=t.head?.querySelectorAll(`style[${wg}="${n}"],link[${wg}="${n}"]`);if(!r||r.length===0)return!1;for(let o of r)o.removeAttribute(wg),o instanceof HTMLLinkElement?i.set(o.href.slice(o.href.lastIndexOf("/")+1),{usage:0,elements:[o]}):o.textContent&&e.set(o.textContent,{usage:0,elements:[o]});return!0}function Sg(t,n){let e=n.createElement("link");return e.setAttribute("rel","stylesheet"),e.setAttribute("href",t),e}var Eg=(()=>{class t{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;constructor(e,i,r,o={}){this.doc=e,this.appId=i,this.nonce=r,FR(e,i,this.inline,this.external)&&this.hosts.add(e.head)}addStyles(e,i){for(let r of e)this.addUsage(r,this.inline,V0);i?.forEach(r=>this.addUsage(r,this.external,Sg))}removeStyles(e,i){for(let r of e)this.removeUsage(r,this.inline);i?.forEach(r=>this.removeUsage(r,this.external))}addUsage(e,i,r){let o=i.get(e);o?o.usage++:i.set(e,{usage:1,elements:[...this.hosts].map(a=>this.addElement(a,r(e,this.doc)))})}removeUsage(e,i){let r=i.get(e);r&&(r.usage--,r.usage<=0&&(L0(r.elements),i.delete(e)))}ngOnDestroy(){for(let[,{elements:e}]of[...this.inline,...this.external])L0(e);this.hosts.clear()}addHost(e){if(!this.hosts.has(e)){this.hosts.add(e);for(let[i,{elements:r}]of this.inline)r.push(this.addElement(e,V0(i,this.doc)));for(let[i,{elements:r}]of this.external)r.push(this.addElement(e,Sg(i,this.doc)))}}removeHost(e){this.hosts.delete(e);for(let i of[...this.inline.values(),...this.external.values()]){let r=[];for(let o of i.elements)o.parentNode===e?o.remove():r.push(o);i.elements=r}}addElement(e,i){return this.nonce&&i.setAttribute("nonce",this.nonce),e.appendChild(i)}static \u0275fac=function(i){return new(i||t)(E(Z),E(to),E(cr,8),E(no))};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),xg={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},Dg=/%COMP%/g;var B0="%COMP%",PR=`_nghost-${B0}`,LR=`_ngcontent-${B0}`,VR=!0,jR=new y("",{factory:()=>VR}),BR=new y("");function zR(t){return LR.replace(Dg,t)}function UR(t){return PR.replace(Dg,t)}function z0(t,n){return n.map(e=>e.replace(Dg,t))}var Ks=(()=>{class t{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;cssVarNamespace;constructor(e,i,r,o,a,s,l=null,c=null,d=null){this.eventManager=e,this.sharedStylesHost=i,this.appId=r,this.removeStylesOnCompDestroy=o,this.doc=a,this.ngZone=s,this.nonce=l,this.tracingService=c,this.cssVarNamespace=d??"",this.defaultRenderer=new Ws(e,a,s,this.tracingService,this.cssVarNamespace)}createRenderer(e,i){if(!e||!i)return this.defaultRenderer;let r=this.getOrCreateRenderer(e,i);return r instanceof au?r.applyToHost(e):r instanceof qs&&r.applyStyles(),r}getOrCreateRenderer(e,i){let r=this.rendererByCompId,o=r.get(i.id);if(!o){let a=this.doc,s=this.ngZone,l=this.eventManager,c=this.sharedStylesHost,d=this.removeStylesOnCompDestroy,u=this.tracingService;switch(i.encapsulation){case On.Emulated:o=new au(l,c,i,this.appId,d,a,s,u,this.cssVarNamespace);break;case On.ShadowDom:return new ou(l,e,i,a,s,this.nonce,u,this.cssVarNamespace,c);case On.ExperimentalIsolatedShadowDom:return new ou(l,e,i,a,s,this.nonce,u,this.cssVarNamespace);default:o=new qs(l,c,i,d,a,s,u,this.cssVarNamespace);break}r.set(i.id,o)}return o}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(e){this.rendererByCompId.delete(e)}static \u0275fac=function(i){return new(i||t)(E(Cg),E(co),E(to),E(jR),E(Z),E(I),E(cr),E(Qn,8),E(BR,8))};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),Ws=class{eventManager;doc;ngZone;tracingService;cssVarNamespace;data=Object.create(null);throwOnSyntheticProps=!0;constructor(n,e,i,r,o=""){this.eventManager=n,this.doc=e,this.ngZone=i,this.tracingService=r,this.cssVarNamespace=o}destroy(){}destroyNode=null;createElement(n,e){return e?this.doc.createElementNS(xg[e]||e,n):this.doc.createElement(n)}createComment(n){return this.doc.createComment(n)}createText(n){return this.doc.createTextNode(n)}appendChild(n,e){(j0(n)?n.content:n).appendChild(e)}insertBefore(n,e,i){if(n){let r=j0(n)?n.content:n;try{r.insertBefore(e,i)}catch(o){throw i!=null&&i.parentNode!==r?new b(-5106,!1):o}}}removeChild(n,e){e.remove()}selectRootElement(n,e){let i=typeof n=="string"?this.doc.querySelector(n):n;if(!i)throw new b(-5104,!1);return e||(i.textContent=""),i}parentNode(n){return n.parentNode}nextSibling(n){return n.nextSibling}setAttribute(n,e,i,r){if(r){e=r+":"+e;let o=xg[r];o?n.setAttributeNS(o,e,i):n.setAttribute(e,i)}else n.setAttribute(e,i)}removeAttribute(n,e,i){if(i){let r=xg[i];r?n.removeAttributeNS(r,e):n.removeAttribute(`${i}:${e}`)}else n.removeAttribute(e)}addClass(n,e){n.classList.add(e)}removeClass(n,e){n.classList.remove(e)}setStyle(n,e,i,r){let o=e.startsWith("--");o&&(e=e.replace("%NS%",this.cssVarNamespace)),o||r&(Kn.DashCase|Kn.Important)?n.style.setProperty(e,i,r&Kn.Important?"important":""):n.style[e]=i}removeStyle(n,e,i){let r=e.startsWith("--");r&&(e=e.replace("%NS%",this.cssVarNamespace)),r||i&Kn.DashCase?n.style.removeProperty(e):n.style[e]=""}setProperty(n,e,i){n!=null&&(n[e]=i)}setValue(n,e){n.nodeValue=e}listen(n,e,i,r){if(typeof n=="string"&&(n=ln().getGlobalEventTarget(this.doc,n),!n))throw new b(-5102,!1);let o=this.decoratePreventDefault(i);return this.tracingService?.wrapEventListener&&(o=this.tracingService.wrapEventListener(n,e,o)),this.eventManager.addEventListener(n,e,o,r)}decoratePreventDefault(n){return e=>{if(e==="__ngUnwrap__")return n;n(e)===!1&&e.preventDefault()}}};function j0(t){return t.tagName==="TEMPLATE"&&t.content!==void 0}var ou=class extends Ws{hostEl;sharedStylesHost;shadowRoot;constructor(n,e,i,r,o,a,s,l,c){super(n,r,o,s,l),this.hostEl=e,this.sharedStylesHost=c,this.shadowRoot=e.attachShadow({mode:"open"}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let d=i.styles;d=z0(i.id,d).map(p=>p.replace(/%NS%/g,l));for(let p of d){let f=document.createElement("style");a&&f.setAttribute("nonce",a),f.textContent=p,this.shadowRoot.appendChild(f)}let u=i.getExternalStyles?.();if(u)for(let p of u){let f=Sg(p,r);a&&f.setAttribute("nonce",a),this.shadowRoot.appendChild(f)}}nodeOrShadowRoot(n){return n===this.hostEl?this.shadowRoot:n}appendChild(n,e){return super.appendChild(this.nodeOrShadowRoot(n),e)}insertBefore(n,e,i){return super.insertBefore(this.nodeOrShadowRoot(n),e,i)}removeChild(n,e){return super.removeChild(null,e)}parentNode(n){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(n)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot)}},qs=class extends Ws{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(n,e,i,r,o,a,s,l,c){super(n,o,a,s,l),this.sharedStylesHost=e,this.removeStylesOnCompDestroy=r;let d=i.styles,u=c?z0(c,d):d;this.styles=u.map(p=>p.replace(/%NS%/g,l)),this.styleUrls=i.getExternalStyles?.(c)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&Th.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},au=class extends qs{contentAttr;hostAttr;constructor(n,e,i,r,o,a,s,l,c){let d=r+"-"+i.id;super(n,e,i,o,a,s,l,c,d),this.contentAttr=zR(d),this.hostAttr=UR(d)}applyToHost(n){this.applyStyles(),this.setAttribute(n,this.hostAttr,"")}createElement(n,e){let i=super.createElement(n,e);return super.setAttribute(i,this.contentAttr,""),i}};var lu=class t extends Us{supportsDOMEvents=!0;static makeCurrent(){ug(new t)}onAndCancel(n,e,i,r){return n.addEventListener(e,i,r),()=>{n.removeEventListener(e,i,r)}}dispatchEvent(n,e){n.dispatchEvent(e)}remove(n){n.remove()}createElement(n,e){return e=e||this.getDefaultDocument(),e.createElement(n)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(n){return n.nodeType===Node.ELEMENT_NODE}isShadowRoot(n){return n instanceof DocumentFragment}getGlobalEventTarget(n,e){return e==="window"?window:e==="document"?n:e==="body"?n.body:null}getBaseHref(n){let e=HR();return e==null?null:$R(e)}resetBaseElement(){Qs=null}getUserAgent(){return window.navigator.userAgent}getCookie(n){return $s(document.cookie,n)}},Qs=null;function HR(){return Qs=Qs||document.head.querySelector("base"),Qs?Qs.getAttribute("href"):null}function $R(t){return new URL(t,document.baseURI).pathname}var cu=class{addToWindow(n){Lt.getAngularTestability=(i,r=!0)=>{let o=n.findTestabilityInTree(i,r);if(o==null)throw new b(5103,!1);return o},Lt.getAllAngularTestabilities=()=>n.getAllTestabilities(),Lt.getAllAngularRootElements=()=>n.getAllRootElements();let e=i=>{let r=Lt.getAllAngularTestabilities(),o=r.length,a=function(){o--,o==0&&i()};r.forEach(s=>{s.whenStable(a)})};Lt.frameworkStabilizers||(Lt.frameworkStabilizers=[]),Lt.frameworkStabilizers.push(e)}findTestabilityInTree(n,e,i){if(e==null)return null;let r=n.getTestability(e);return r??(i?ln().isShadowRoot(e)?this.findTestabilityInTree(n,e.host,!0):this.findTestabilityInTree(n,e.parentElement,!0):null)}},U0=["alt","control","meta","shift"],GR={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},WR={alt:t=>t.altKey,control:t=>t.ctrlKey,meta:t=>t.metaKey,shift:t=>t.shiftKey},H0=(()=>{class t extends Gs{constructor(e){super(e)}supports(e){return t.parseEventName(e)!=null}addEventListener(e,i,r,o){let a=t.parseEventName(i),s=t.eventCallback(a.fullKey,r,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>ln().onAndCancel(e,a.domEventName,s,o))}static parseEventName(e){let i=e.toLowerCase().split("."),r=i.shift();if(i.length===0||!(r==="keydown"||r==="keyup"))return null;let o=t._normalizeKey(i.pop()),a="",s=i.indexOf("code");if(s>-1&&(i.splice(s,1),a="code."),U0.forEach(c=>{let d=i.indexOf(c);d>-1&&(i.splice(d,1),a+=c+".")}),a+=o,i.length!=0||o.length===0)return null;let l={};return l.domEventName=r,l.fullKey=a,l}static matchEventFullKeyCode(e,i){let r=GR[e.key]||e.key,o="";return i.indexOf("code.")>-1&&(r=e.code,o="code."),r==null||!r?!1:(r=r.toLowerCase(),r===" "?r="space":r==="."&&(r="dot"),U0.forEach(a=>{if(a!==r){let s=WR[a];s(e)&&(o+=a+".")}}),o+=r,o===i)}static eventCallback(e,i,r){return o=>{t.matchEventFullKeyCode(o,e)&&r.runGuarded(()=>i(o))}}static _normalizeKey(e){return e==="esc"?"escape":e}static \u0275fac=function(i){return new(i||t)(E(Z))};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();function Ng(t,n,e){return De(this,null,function*(){let i=g({rootComponent:t},qR(n,e));return k0(i)})}function qR(t,n){return{platformRef:n?.platformRef,appProviders:[...$0,...t?.providers??[]],platformProviders:ZR}}function KR(){lu.makeCurrent()}function QR(){return new Pt}function YR(){return _h(document),document}var ZR=[{provide:no,useValue:yg},{provide:ed,useValue:KR,multi:!0},{provide:Z,useFactory:YR}];var XR=[{provide:ca,useClass:cu},{provide:Gd,useClass:Fs,deps:[I,Ps,ca]},{provide:Fs,useClass:Fs,deps:[I,Ps,ca]}],$0=[{provide:ds,useValue:"root"},{provide:Pt,useFactory:QR},{provide:su,useClass:ru,multi:!0},{provide:su,useClass:H0,multi:!0},Ks,{provide:co,useClass:Eg},{provide:Eg,useExisting:co},Cg,{provide:St,useExisting:Ks},[]],Ys=(()=>{class t{constructor(){}static \u0275fac=function(i){return new(i||t)};static \u0275mod=te({type:t});static \u0275inj=ee({providers:[...$0,...XR],imports:[bg,D0]})}return t})();var Fi=class t{headers;normalizedNames=new Map;lazyInit;lazyUpdate=null;constructor(n){n?typeof n=="string"?this.lazyInit=()=>{this.headers=new Map,n.split(`
`).forEach(e=>{let i=e.indexOf(":");if(i>0){let r=e.slice(0,i),o=e.slice(i+1).trim();this.addHeaderEntry(r,o)}})}:typeof Headers<"u"&&n instanceof Headers?(this.headers=new Map,n.forEach((e,i)=>{this.addHeaderEntry(i,e)})):this.lazyInit=()=>{this.headers=new Map,Object.entries(n).forEach(([e,i])=>{this.setHeaderEntries(e,i)})}:this.headers=new Map}has(n){return this.init(),this.headers.has(n.toLowerCase())}get(n){this.init();let e=this.headers.get(n.toLowerCase());return e&&e.length>0?e[0]:null}keys(){return this.init(),Array.from(this.normalizedNames.values())}getAll(n){return this.init(),this.headers.get(n.toLowerCase())||null}append(n,e){return this.clone({name:n,value:e,op:"a"})}set(n,e){return this.clone({name:n,value:e,op:"s"})}delete(n,e){return this.clone({name:n,value:e,op:"d"})}maybeSetNormalizedName(n,e){this.normalizedNames.has(e)||this.normalizedNames.set(e,n)}init(){this.lazyInit&&(this.lazyInit instanceof t?this.copyFrom(this.lazyInit):this.lazyInit(),this.lazyInit=null,this.lazyUpdate&&(this.lazyUpdate.forEach(n=>this.applyUpdate(n)),this.lazyUpdate=null))}copyFrom(n){n.init();for(let[e,i]of n.headers.entries())this.headers.set(e,i),this.normalizedNames.set(e,n.normalizedNames.get(e))}clone(n){let e=new t;return e.lazyInit=this.lazyInit&&this.lazyInit instanceof t?this.lazyInit:this,e.lazyUpdate=(this.lazyUpdate||[]).concat([n]),e}applyUpdate(n){let e=n.name.toLowerCase();switch(n.op){case"a":case"s":let i=n.value;if(typeof i=="string"&&(i=[i]),i.length===0)return;this.maybeSetNormalizedName(n.name,e);let r=n.op==="a"?(this.headers.get(e)||[]).slice():[];r.push(...i),this.headers.set(e,r);break;case"d":let o=n.value;if(o===void 0)this.headers.delete(e),this.normalizedNames.delete(e);else{let a=Array.isArray(o)?o:[o],s=this.headers.get(e);if(!s)return;s=s.filter(l=>a.indexOf(l)===-1),s.length===0?(this.headers.delete(e),this.normalizedNames.delete(e)):this.headers.set(e,s)}break}}addHeaderEntry(n,e){let i=n.toLowerCase();this.maybeSetNormalizedName(n,i),this.headers.has(i)?this.headers.get(i).push(e):this.headers.set(i,[e])}setHeaderEntries(n,e){let i=(Array.isArray(e)?e:[e]).map(o=>o.toString()),r=n.toLowerCase();this.headers.set(r,i),this.maybeSetNormalizedName(n,r)}forEach(n){this.init(),Array.from(this.normalizedNames.keys()).forEach(e=>n(this.normalizedNames.get(e),this.headers.get(e)))}};var kg=class{map=new Map;set(n,e){return this.map.set(n,e),this}get(n){return this.map.has(n)||this.map.set(n,n.defaultValue()),this.map.get(n)}delete(n){return this.map.delete(n),this}has(n){return this.map.has(n)}keys(){return this.map.keys()}},Mg=class{encodeKey(n){return G0(n)}encodeValue(n){return G0(n)}decodeKey(n){return decodeURIComponent(n)}decodeValue(n){return decodeURIComponent(n)}};function JR(t,n){let e=new Map;return t.length>0&&t.replace(/^\?/,"").split("&").forEach(r=>{let o=r.indexOf("="),[a,s]=o==-1?[n.decodeKey(r),""]:[n.decodeKey(r.slice(0,o)),n.decodeValue(r.slice(o+1))],l=e.get(a)||[];l.push(s),e.set(a,l)}),e}var e1=/[&+#]/g;function G0(t){return encodeURI(t).replace(e1,encodeURIComponent)}function du(t){return`${t}`}var Oi=class t{map;encoder;updates=null;cloneFrom=null;constructor(n={}){if(this.encoder=n.encoder||new Mg,n.fromString){if(n.fromObject)throw new b(2805,!1);this.map=JR(n.fromString,this.encoder)}else n.fromObject?(this.map=new Map,Object.keys(n.fromObject).forEach(e=>{let i=n.fromObject[e],r=Array.isArray(i)?i.map(du):[du(i)];r.length>0&&this.map.set(e,r)})):this.map=null}has(n){return this.init(),this.map.has(n)}get(n){this.init();let e=this.map.get(n);return e?e[0]:null}getAll(n){return this.init(),this.map.get(n)||null}keys(){return this.init(),Array.from(this.map.keys())}append(n,e){return this.clone({param:n,value:e,op:"a"})}appendAll(n){let e=[];return Object.keys(n).forEach(i=>{let r=n[i];Array.isArray(r)?r.forEach(o=>{e.push({param:i,value:o,op:"a"})}):e.push({param:i,value:r,op:"a"})}),this.clone(e)}set(n,e){return this.clone({param:n,value:e,op:"s"})}delete(n,e){return this.clone({param:n,value:e,op:"d"})}toString(){return this.init(),this.keys().map(n=>{let e=this.encoder.encodeKey(n);return this.map.get(n).map(i=>e+"="+this.encoder.encodeValue(i)).join("&")}).filter(n=>n!=="").join("&")}clone(n){let e=new t({encoder:this.encoder});return e.cloneFrom=this.cloneFrom||this,e.updates=(this.updates||[]).concat(n),e}init(){if(this.map===null&&(this.map=new Map),this.cloneFrom!==null){this.cloneFrom.init();for(let[n,e]of this.cloneFrom.map.entries())this.map.set(n,e);this.updates.forEach(n=>{switch(n.op){case"a":case"s":let e=n.op==="a"?(this.map.get(n.param)||[]).slice():[];e.push(du(n.value)),this.map.set(n.param,e);break;case"d":if(n.value!==void 0){let i=(this.map.get(n.param)||[]).slice(),r=i.indexOf(du(n.value));r!==-1&&i.splice(r,1),i.length>0?this.map.set(n.param,i):this.map.delete(n.param)}else{this.map.delete(n.param);break}}}),this.cloneFrom=this.updates=null}}};function t1(t){switch(t){case"DELETE":case"GET":case"HEAD":case"OPTIONS":case"JSONP":return!1;default:return!0}}function W0(t){return typeof ArrayBuffer<"u"&&t instanceof ArrayBuffer}function q0(t){return typeof Blob<"u"&&t instanceof Blob}function K0(t){return typeof FormData<"u"&&t instanceof FormData}function n1(t){return typeof URLSearchParams<"u"&&t instanceof URLSearchParams}var Ig="Content-Type",Q0="Accept",X0="text/plain",J0="application/json",i1=`${J0}, ${X0}, */*`,ma=class t{url;body=null;headers;context;reportProgress=!1;reportUploadProgress=!1;reportDownloadProgress=!1;withCredentials=!1;credentials;keepalive=!1;cache;priority;mode;redirect;referrer;integrity;referrerPolicy;responseType="json";method;params;urlWithParams;transferCache;timeout;constructor(n,e,i,r){this.url=e,this.method=n.toUpperCase();let o;if(t1(this.method)||r?(this.body=i!==void 0?i:null,o=r):o=i,o){if(this.reportProgress=!!o.reportProgress,this.reportUploadProgress=!!o.reportUploadProgress,this.reportDownloadProgress=!!o.reportDownloadProgress,this.withCredentials=!!o.withCredentials,this.keepalive=!!o.keepalive,o.responseType&&(this.responseType=o.responseType),o.headers&&(this.headers=o.headers),o.context&&(this.context=o.context),o.params&&(this.params=o.params),o.priority&&(this.priority=o.priority),o.cache&&(this.cache=o.cache),o.credentials&&(this.credentials=o.credentials),typeof o.timeout=="number"){if(o.timeout<1||!Number.isInteger(o.timeout))throw new b(2822,"");this.timeout=o.timeout}o.mode&&(this.mode=o.mode),o.redirect&&(this.redirect=o.redirect),o.integrity&&(this.integrity=o.integrity),o.referrer!==void 0&&(this.referrer=o.referrer),o.referrerPolicy&&(this.referrerPolicy=o.referrerPolicy),this.transferCache=o.transferCache}if(this.headers??=new Fi,this.context??=new kg,!this.params)this.params=new Oi,this.urlWithParams=e;else{let a=this.params.toString();if(a.length===0)this.urlWithParams=e;else{let s=e,l="",c=e.indexOf("#");c!==-1&&(l=e.substring(c),s=e.substring(0,c));let d=s.indexOf("?"),u=d===-1?"?":d<s.length-1?"&":"";this.urlWithParams=s+u+a+l}}}serializeBody(){return this.body===null?null:typeof this.body=="string"||W0(this.body)||q0(this.body)||K0(this.body)||n1(this.body)?this.body:this.body instanceof Oi?this.body.toString():typeof this.body=="object"||typeof this.body=="boolean"||Array.isArray(this.body)?JSON.stringify(this.body):this.body.toString()}detectContentTypeHeader(){return this.body===null||K0(this.body)?null:q0(this.body)?this.body.type||null:W0(this.body)?null:typeof this.body=="string"?X0:this.body instanceof Oi?"application/x-www-form-urlencoded;charset=UTF-8":typeof this.body=="object"||typeof this.body=="number"||typeof this.body=="boolean"?J0:null}clone(n={}){let e=n.method||this.method,i=n.url||this.url,r=n.responseType||this.responseType,o=n.keepalive??this.keepalive,a=n.priority||this.priority,s=n.cache||this.cache,l=n.mode||this.mode,c=n.redirect||this.redirect,d=n.credentials||this.credentials,u=n.referrer??this.referrer,p=n.integrity||this.integrity,f=n.referrerPolicy||this.referrerPolicy,h=n.transferCache??this.transferCache,v=n.timeout??this.timeout,w=n.body!==void 0?n.body:this.body,C=n.withCredentials??this.withCredentials,N=n.reportProgress??this.reportProgress,me=n.reportUploadProgress??this.reportUploadProgress,ze=n.reportDownloadProgress??this.reportDownloadProgress,Et=n.headers||this.headers,yt=n.params||this.params,Qe=n.context??this.context;return n.setHeaders!==void 0&&(Et=Object.keys(n.setHeaders).reduce((Ye,ut)=>Ye.set(ut,n.setHeaders[ut]),Et)),n.setParams&&(yt=Object.keys(n.setParams).reduce((Ye,ut)=>Ye.set(ut,n.setParams[ut]),yt)),new t(e,i,w,{params:yt,headers:Et,context:Qe,reportProgress:N,reportUploadProgress:me,reportDownloadProgress:ze,responseType:r,withCredentials:C,transferCache:h,keepalive:o,cache:s,priority:a,timeout:v,mode:l,redirect:c,credentials:d,referrer:u,integrity:p,referrerPolicy:f})}},fo=(function(t){return t[t.Sent=0]="Sent",t[t.UploadProgress=1]="UploadProgress",t[t.ResponseHeader=2]="ResponseHeader",t[t.DownloadProgress=3]="DownloadProgress",t[t.Response=4]="Response",t[t.User=5]="User",t})(fo||{}),Zs=class{headers;status;statusText;url;ok;type;redirected;responseType;constructor(n,e=200,i="OK"){this.headers=n.headers||new Fi,this.status=n.status!==void 0?n.status:e,this.statusText=n.statusText||i,this.url=n.url||null,this.redirected=n.redirected,this.responseType=n.responseType,this.ok=this.status>=200&&this.status<300}},Tg=class t extends Zs{constructor(n={}){super(n)}type=fo.ResponseHeader;clone(n={}){return new t({headers:n.headers||this.headers,status:n.status!==void 0?n.status:this.status,statusText:n.statusText||this.statusText,url:n.url||this.url||void 0})}},Xs=class t extends Zs{body;constructor(n={}){super(n),this.body=n.body!==void 0?n.body:null}type=fo.Response;clone(n={}){return new t({body:n.body!==void 0?n.body:this.body,headers:n.headers||this.headers,status:n.status!==void 0?n.status:this.status,statusText:n.statusText||this.statusText,url:n.url||this.url||void 0,redirected:n.redirected??this.redirected,responseType:n.responseType??this.responseType})}},mo=class extends Zs{name="HttpErrorResponse";message;error;ok=!1;constructor(n){super(n,0,"Unknown Error"),this.status>=200&&this.status<300?this.message=`Http failure during parsing for ${n.url||"(unknown url)"}`:this.message=`Http failure response for ${n.url||"(unknown url)"}: ${n.status} ${n.statusText}`,this.error=n.error||null}},r1=200;var o1=/^\)\]\}',?\n/,aK=1024*1024,a1=new y("",{factory:()=>null}),s1=(()=>{class t{fetchImpl=m(Ag,{optional:!0})?.fetch??((...e)=>globalThis.fetch(...e));ngZone=m(I);destroyRef=m(qe);maxResponseSize=m(a1);handle(e){return new V(i=>{if(this.destroyRef.destroyed){i.unsubscribe();return}let r=new AbortController,o=!1,a={next:c=>{this.destroyRef.destroyed||(c.type===fo.Response&&(o=!0),i.next(c))},error:c=>{this.destroyRef.destroyed||(o=!0,i.error(c))},complete:()=>{this.destroyRef.destroyed||(o=!0,i.complete())}},s=this.destroyRef.onDestroy(()=>{i.unsubscribe()});this.doRequest(e,r.signal,a).then(Rg,c=>a.error(new mo({error:c})));let l;return e.timeout&&(l=this.ngZone.runOutsideAngular(()=>setTimeout(()=>{r.signal.aborted||r.abort(new DOMException("signal timed out","TimeoutError"))},e.timeout))),()=>{s(),l!==void 0&&clearTimeout(l),!o&&!r.signal.aborted&&r.abort()}})}doRequest(e,i,r){return De(this,null,function*(){let o=this.createRequestInit(e),a;try{let w=this.ngZone.runOutsideAngular(()=>this.fetchImpl(e.urlWithParams,g({signal:i},o)));l1(w),r.next({type:fo.Sent}),a=yield w}catch(w){r.error(new mo({error:w,status:w.status??0,statusText:w.statusText,url:e.urlWithParams,headers:w.headers}));return}if(this.destroyRef.destroyed){yield a.body?.cancel();return}let s=new Fi(a.headers),l=a.statusText,c=a.url||e.urlWithParams,d=a.status,u=null,p=e.reportProgress||e.reportDownloadProgress;if(p&&r.next(new Tg({headers:s,status:d,statusText:l,url:c})),a.body){let w=a.headers.get(Ig)??"",C=a.headers.get("content-length"),N=C!==null?Number(C):NaN;this.maxResponseSize!==null&&Number.isFinite(N)&&N>this.maxResponseSize&&(yield a.body.cancel(),Y0(this.maxResponseSize));let me=[],ze=a.body.getReader(),Et=0,yt,Qe,Ye=typeof Zone<"u"&&Zone.current,ut=!1;if(yield this.ngZone.runOutsideAngular(()=>De(this,null,function*(){for(;;){if(this.destroyRef.destroyed){yield ze.cancel(),ut=!0;break}let{done:ve,value:_}=yield ze.read();if(this.destroyRef.destroyed){ve||(yield ze.cancel()),ut=!0;break}if(ve)break;if(me.push(_),Et+=_.length,this.maxResponseSize!==null&&Et>this.maxResponseSize&&(yield ze.cancel(),Y0(this.maxResponseSize)),p){Qe=e.responseType==="text"?(Qe??"")+(yt??=Z0(w)).decode(_,{stream:!0}):void 0;let we=()=>r.next({type:fo.DownloadProgress,total:Number.isFinite(N)?N:void 0,loaded:Et,partialText:Qe});Ye?Ye.run(we):we()}}})),ut)return;let $=this.concatChunks(me,Et);try{u=this.parseBody(e,$,w,d)}catch(ve){r.error(new mo({error:ve,headers:new Fi(a.headers),status:a.status,statusText:a.statusText,url:a.url||e.urlWithParams}));return}}d===0&&(d=u?r1:0);let f=d>=200&&d<300,h=a.redirected,v=a.type;f?(r.next(new Xs({body:u,headers:s,status:d,statusText:l,url:c,redirected:h,responseType:v})),r.complete()):r.error(new mo({error:u,headers:s,status:d,statusText:l,url:c,redirected:h,responseType:v}))})}parseBody(e,i,r,o){switch(e.responseType){case"json":let a=new TextDecoder().decode(i).replace(o1,"");if(a==="")return null;try{return JSON.parse(a)}catch(s){if(o<200||o>=300)return a;throw s}case"text":return Z0(r).decode(i);case"blob":return new Blob([i],{type:r});case"arraybuffer":return i.buffer}}createRequestInit(e){if(e.reportUploadProgress)throw new b(2824,!1);let i={},r;if(r=e.credentials,e.withCredentials&&(r="include"),e.headers.forEach((o,a)=>i[o]=a.join(",")),e.headers.has(Q0)||(i[Q0]=i1),!e.headers.has(Ig)){let o=e.detectContentTypeHeader();o!==null&&(i[Ig]=o)}return{body:e.serializeBody(),method:e.method,headers:i,credentials:r,keepalive:e.keepalive,cache:e.cache,priority:e.priority,mode:e.mode,redirect:e.redirect,referrer:e.referrer,integrity:e.integrity,referrerPolicy:e.referrerPolicy}}concatChunks(e,i){let r=new Uint8Array(i),o=0;for(let a of e)r.set(a,o),o+=a.length;return r}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),Ag=class{};function Rg(){}function l1(t){t.then(Rg,Rg)}function Y0(t){throw new b(-2825,!1)}var c1=/charset=\s*["']?([^;"'\s]+)["']?/i;function Z0(t){let n=t.match(c1);if(n!==null)try{return new TextDecoder(n[1])}catch(e){}return new TextDecoder}var d1=new y("",{factory:()=>!0}),u1="XSRF-TOKEN",m1=new y("",{factory:()=>u1}),f1="X-XSRF-TOKEN",p1=new y("",{factory:()=>f1}),h1=(()=>{class t{cookieName=m(m1);doc=m(Z);lastCookieString="";lastToken=null;parseCount=0;getToken(){let e=this.doc.cookie||"";return e!==this.lastCookieString&&(this.parseCount++,this.lastToken=$s(e,this.cookieName),this.lastCookieString=e),this.lastToken}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),g1=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:function(i){let r=null;return i?r=new(i||t):r=E(h1),r},providedIn:"root"})}return t})();function b1(t,n){if(!m(d1)||t.method==="GET"||t.method==="HEAD"||t.method==="QUERY")return n(t);try{let r=m(Ri).href,{origin:o}=new URL(r),{origin:a}=new URL(t.url,o);if(o!==a)return n(t)}catch(r){return n(t)}let e=m(g1).getToken(),i=m(p1);return e!=null&&!t.headers.has(i)&&(t=t.clone({headers:t.headers.set(i,e)})),n(t)}function v1(t,n){return n(t)}function y1(t,n,e){return(i,r)=>ct(e,()=>n(i,o=>t(o,r)))}var _1=new y("",{factory:()=>[b1]}),eS=new y(""),w1=new y("",{factory:()=>!0});var x1=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:function(i){let r=null;return i?r=new(i||t):r=E(s1),r},providedIn:"root"})}return t})();var S1=(()=>{class t{backend;injector;chain=null;pendingTasks=m(bs);contributeToStability=m(w1);destroyRef=m(qe);constructor(e,i){this.backend=e,this.injector=i}handle(e){if(this.chain===null){let r=this.injector.get(tS,null,{skipSelf:!0}),o=r!==null&&this.backend===r,a=this.injector.get(eS,[],o?{self:!0}:void 0),s=Array.from(new Set([...this.injector.get(_1),...a]));this.chain=s.reduceRight((l,c)=>y1(l,c,this.injector),v1)}let i=this.chain;if(this.contributeToStability&&!this.destroyRef.destroyed){let r=this.pendingTasks.add(),o=this.destroyRef.onDestroy(r),a=()=>{o(),r()};try{return ne(()=>i(e,s=>this.backend.handle(s))).pipe(Ur(a))}catch(s){throw a(),s}}else return ne(()=>i(e,r=>this.backend.handle(r)))}static \u0275fac=function(i){return new(i||t)(E(x1),E(Xe))};static \u0275prov=O({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),tS=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:function(i){let r=null;return i?r=new(i||t):r=E(S1),r},providedIn:"root"})}return t})();function uu(t,n){return g({body:n},t)}var Og=(()=>{class t{handler;constructor(e){this.handler=e}request(e,i,r={}){let o;if(e instanceof ma)o=e;else{let l;r.headers instanceof Fi?l=r.headers:l=new Fi(r.headers);let c;r.params&&(r.params instanceof Oi?c=r.params:c=new Oi({fromObject:r.params})),o=new ma(e,i,r.body!==void 0?r.body:null,{headers:l,context:r.context,params:c,reportProgress:r.reportProgress,reportUploadProgress:r.reportUploadProgress,reportDownloadProgress:r.reportDownloadProgress,responseType:r.responseType||"json",withCredentials:r.withCredentials,transferCache:r.transferCache,keepalive:r.keepalive,priority:r.priority,cache:r.cache,mode:r.mode,redirect:r.redirect,credentials:r.credentials,referrer:r.referrer,referrerPolicy:r.referrerPolicy,integrity:r.integrity,timeout:r.timeout})}let a=T(o).pipe(Ji(l=>this.handler.handle(l)));if(e instanceof ma||r.observe==="events")return a;let s=a.pipe(xe(l=>l instanceof Xs));switch(r.observe||"body"){case"body":switch(o.responseType){case"arraybuffer":return s.pipe(j(l=>{if(l.body!==null&&!(l.body instanceof ArrayBuffer))throw new b(2806,!1);return l.body}));case"blob":return s.pipe(j(l=>{if(l.body!==null&&!(l.body instanceof Blob))throw new b(2807,!1);return l.body}));case"text":return s.pipe(j(l=>{if(l.body!==null&&typeof l.body!="string")throw new b(2808,!1);return l.body}));default:return s.pipe(j(l=>l.body))}case"response":return s;default:throw new b(2809,!1)}}delete(e,i={}){return this.request("DELETE",e,i)}get(e,i={}){return this.request("GET",e,i)}head(e,i={}){return this.request("HEAD",e,i)}jsonp(e,i){return this.request("JSONP",e,{params:new Oi().append(i,"JSONP_CALLBACK"),observe:"body",responseType:"json"})}options(e,i={}){return this.request("OPTIONS",e,i)}patch(e,i,r={}){return this.request("PATCH",e,uu(r,i))}post(e,i,r={}){return this.request("POST",e,uu(r,i))}query(e,i,r={}){return this.request("QUERY",e,uu(r,i))}put(e,i,r={}){return this.request("PUT",e,uu(r,i))}static \u0275fac=function(i){return new(i||t)(E(tS))};static \u0275prov=O({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var nS=(()=>{class t{_doc;constructor(e){this._doc=e}getTitle(){return this._doc.title}setTitle(e){this._doc.title=e||""}static \u0275fac=function(i){return new(i||t)(E(Z))};static \u0275prov=O({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var Fg=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:function(i){let r=null;return i?r=new(i||t):r=E(C1),r},providedIn:"root"})}return t})(),C1=(()=>{class t extends Fg{_doc=m(Z);sanitize(e,i){if(i==null)return null;switch(e){case Me.NONE:return i;case Me.HTML:return Ni(i,"HTML")?Qt(i):Nh(this._doc,String(i)).toString();case Me.STYLE:return Ni(i,"Style")?Qt(i):i;case Me.SCRIPT:if(Ni(i,"Script"))return Qt(i);throw new b(5200,!1);case Me.URL:return Ni(i,"URL")?Qt(i):ks(String(i));case Me.RESOURCE_URL:if(Ni(i,"ResourceURL"))return Qt(i);throw new b(-5201,!1);default:throw new b(5202,!1)}}bypassSecurityTrustHtml(e){return xh(e)}bypassSecurityTrustStyle(e){return Sh(e)}bypassSecurityTrustScript(e){return Ch(e)}bypassSecurityTrustUrl(e){return Eh(e)}bypassSecurityTrustResourceUrl(e){return Dh(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var ie="primary",cl=Symbol("RouteTitle"),zg=class{params;constructor(n){this.params=n||{}}has(n){return Object.hasOwn(this.params,n)}get(n){if(this.has(n)){let e=this.params[n];return Array.isArray(e)?e[0]:e}return null}getAll(n){if(this.has(n)){let e=this.params[n];return Array.isArray(e)?e:[e]}return[]}get keys(){return Object.keys(this.params)}};function ho(t){return new zg(t)}function Pg(t,n,e){for(let i=0;i<t.length;i++){let r=t[i],o=n[i];if(r[0]===":")e[r.substring(1)]=o;else if(r!==o.path)return!1}return!0}function dS(t,n,e){let i=e.path.split("/"),r=i.indexOf("**");if(r===-1){if(i.length>t.length||e.pathMatch==="full"&&(n.hasChildren()||i.length<t.length))return null;let l={},c=t.slice(0,i.length);return Pg(i,c,l)?{consumed:c,posParams:l}:null}if(r!==i.lastIndexOf("**"))return null;let o=i.slice(0,r),a=i.slice(r+1);if(o.length+a.length>t.length||e.pathMatch==="full"&&n.hasChildren()&&e.path!=="**")return null;let s={};return!Pg(o,t.slice(0,o.length),s)||!Pg(a,t.slice(t.length-a.length),s)?null:{consumed:t,posParams:s}}function bu(t){return new Promise((n,e)=>{t.pipe(hi()).subscribe({next:i=>n(i),error:i=>e(i)})})}function E1(t,n){if(t.length!==n.length)return!1;for(let e=0;e<t.length;++e)if(!ei(t[e],n[e]))return!1;return!0}function ei(t,n){let e=t?Ug(t):void 0,i=n?Ug(n):void 0;if(!e||!i||e.length!=i.length)return!1;let r;for(let o=0;o<e.length;o++)if(r=e[o],!uS(t[r],n[r]))return!1;return!0}function Ug(t){return[...Object.keys(t),...Object.getOwnPropertySymbols(t)]}function uS(t,n){if(Array.isArray(t)&&Array.isArray(n)){if(t.length!==n.length)return!1;let e=[...t].sort(),i=[...n].sort();return e.every((r,o)=>i[o]===r)}else return t===n}function D1(t){return t.length>0?t[t.length-1]:null}function dl(t){return yc(t)?t:Yn(t)?Be(Promise.resolve(t)):T(t)}function mS(t){return yc(t)?bu(t):Promise.resolve(t)}var N1={exact:hS,subset:gS},fS={exact:I1,subset:k1,ignored:()=>!0},pS={paths:"exact",fragment:"ignored",matrixParams:"ignored",queryParams:"exact"},vu={paths:"subset",fragment:"ignored",matrixParams:"ignored",queryParams:"subset"};function Hg(t,n,e){let i=g(g({},vu),e||{});return N1[i.paths](t.root,n.root,i.matrixParams)&&fS[i.queryParams](t.queryParams,n.queryParams)&&!(i.fragment==="exact"&&t.fragment!==n.fragment)}function I1(t,n){return ei(t,n)}function hS(t,n,e){if(!po(t.segments,n.segments)||!pu(t.segments,n.segments,e)||t.numberOfChildren!==n.numberOfChildren)return!1;for(let i in n.children)if(!t.children[i]||!hS(t.children[i],n.children[i],e))return!1;return!0}function k1(t,n){return Object.keys(n).length<=Object.keys(t).length&&Object.keys(n).every(e=>uS(t[e],n[e]))}function gS(t,n,e){return bS(t,n,n.segments,e)}function bS(t,n,e,i){if(t.segments.length>e.length){let r=t.segments.slice(0,e.length);return!(!po(r,e)||n.hasChildren()||!pu(r,e,i))}else if(t.segments.length===e.length){if(!po(t.segments,e)||!pu(t.segments,e,i))return!1;for(let r in n.children)if(!t.children[r]||!gS(t.children[r],n.children[r],i))return!1;return!0}else{let r=e.slice(0,t.segments.length),o=e.slice(t.segments.length);return!po(t.segments,r)||!pu(t.segments,r,i)||!t.children[ie]?!1:bS(t.children[ie],n,o,i)}}function pu(t,n,e){return n.every((i,r)=>fS[e](t[r].parameters,i.parameters))}var cn=class{root;queryParams;fragment;_queryParamMap;constructor(n=new Ie([],{}),e={},i=null){this.root=n,this.queryParams=e,this.fragment=i}get queryParamMap(){return this._queryParamMap??=ho(this.queryParams),this._queryParamMap}toString(){return R1.serialize(this)}},Ie=class{segments;children;parent=null;constructor(n,e){this.segments=n,this.children=e,Object.values(e).forEach(i=>i.parent=this)}hasChildren(){return this.numberOfChildren>0}get numberOfChildren(){return Object.keys(this.children).length}toString(){return hu(this)}},yr=class{path;parameters;_parameterMap;constructor(n,e){this.path=n,this.parameters=e}get parameterMap(){return this._parameterMap??=ho(this.parameters),this._parameterMap}toString(){return yS(this)}};function M1(t,n){return po(t,n)&&t.every((e,i)=>ei(e.parameters,n[i].parameters))}function po(t,n){return t.length!==n.length?!1:t.every((e,i)=>e.path===n[i].path)}function T1(t,n){let e=[];return Object.entries(t.children).forEach(([i,r])=>{i===ie&&(e=e.concat(n(r,i)))}),Object.entries(t.children).forEach(([i,r])=>{i!==ie&&(e=e.concat(n(r,i)))}),e}var xr=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:()=>new Pi})}return t})(),Pi=class{parse(n){let e=new Gg(n);return new cn(e.parseRootSegment(),e.parseQueryParams(),e.parseFragment())}serialize(n){let e=`/${fa(n.root,!0)}`;A1(e)&&(e="/");let i=L1(n.queryParams),r=typeof n.fragment=="string"?`#${F1(n.fragment)}`:"";return`${e}${i}${r}`}},iS="http://fake";function A1(t){try{let n=new URL(t,iS);return n.origin!==iS||n.pathname.startsWith("//")}catch(n){return!0}}var R1=new Pi;function hu(t){return t.segments.map(n=>yS(n)).join("/")}function fa(t,n){if(!t.hasChildren())return hu(t);if(n){let e=t.children[ie]?fa(t.children[ie],!1):"",i=[];return Object.entries(t.children).forEach(([r,o])=>{r!==ie&&i.push(`${r}:${fa(o,!1)}`)}),i.length>0?`${e}(${i.join("//")})`:e}else{if(Object.keys(t.children).length===1&&t.children[ie]!=null)return`${hu(t)}/${fa(t.children[ie],!1)}`;let e=T1(t,(i,r)=>r===ie?[O1(fa(t.children[ie],!1))]:[`${r}:${fa(i,!1)}`]);return`${hu(t)}/(${e.join("//")})`}}function O1(t){return t.replace(_S,n=>n.replace(/:/g,"%3A"))}function vS(t){return encodeURIComponent(t).replace(/%40/g,"@").replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",")}function mu(t){return vS(t).replace(/%3B/gi,";")}function F1(t){return encodeURI(t)}function $g(t){return vS(t).replace(/\(/g,"%28").replace(/\)/g,"%29").replace(/%26/gi,"&")}function gu(t){return decodeURIComponent(t)}function rS(t){return gu(t.replace(/\+/g,"%20"))}function yS(t){return`${$g(t.path)}${P1(t.parameters)}`}function P1(t){return Object.entries(t).map(([n,e])=>`;${$g(n)}=${$g(e)}`).join("")}function L1(t){let n=Object.entries(t).map(([e,i])=>Array.isArray(i)?i.map(r=>`${mu(e)}=${mu(r)}`).join("&"):`${mu(e)}=${mu(i)}`).filter(e=>e);return n.length?`?${n.join("&")}`:""}var Lg=1073741824;function yu(t,n,e){Number(n)>=32&&!Object.hasOwn(t,Lg)&&(t[Lg]=e,delete t[Lg]),t[n]=e}var _S=/^[^\/()?;#]+/;function Vg(t){let n=t.match(_S);return n?n[0]:""}var V1=/^[^\/()?;=#]+/;function j1(t){let n=t.match(V1);return n?n[0]:""}var B1=/^[^=?&#]+/;function z1(t){let n=t.match(B1);return n?n[0]:""}var U1=/^[^&#]+/;function H1(t){let n=t.match(U1);return n?n[0]:""}var Gg=class{url;remaining;constructor(n){this.url=n,this.remaining=n}parseRootSegment(){for(;this.consumeOptional("/"););return this.remaining===""||this.peekStartsWith("?")||this.peekStartsWith("#")?new Ie([],{}):new Ie([],this.parseChildren())}parseQueryParams(){let n={};if(this.consumeOptional("?"))do this.parseQueryParam(n);while(this.consumeOptional("&"));return n}parseFragment(){return this.consumeOptional("#")?decodeURIComponent(this.remaining):null}parseChildren(n=0){if(n>50)throw new b(4010,!1);if(this.remaining==="")return{};this.consumeOptional("/");let e=[];for(this.peekStartsWith("(")||e.push(this.parseSegment());this.peekStartsWith("/")&&!this.peekStartsWith("//")&&!this.peekStartsWith("/(");)this.capture("/"),e.push(this.parseSegment());let i={};this.peekStartsWith("/(")&&(this.capture("/"),i=this.parseParens(!0,n));let r={};return this.peekStartsWith("(")&&(r=this.parseParens(!1,n)),(e.length>0||Object.keys(i).length>0)&&(r[ie]=new Ie(e,i)),r}parseSegment(){let n=Vg(this.remaining);if(n===""&&this.peekStartsWith(";"))throw new b(4009,!1);return this.capture(n),new yr(gu(n),this.parseMatrixParams())}parseMatrixParams(){let n={};for(;this.consumeOptional(";");)this.parseParam(n);return n}parseParam(n){let e=j1(this.remaining);if(!e)return;this.capture(e);let i="";if(this.consumeOptional("=")){let r=Vg(this.remaining);r&&(i=r,this.capture(i))}yu(n,gu(e),gu(i))}parseQueryParam(n){let e=z1(this.remaining);if(!e)return;this.capture(e);let i="";if(this.consumeOptional("=")){let a=H1(this.remaining);a&&(i=a,this.capture(i))}let r=rS(e),o=rS(i);if(Object.hasOwn(n,r)){let a=n[r];Array.isArray(a)||(a=[a],n[r]=a),a.push(o)}else n[r]=o}parseParens(n,e){let i=Object.create(null);for(this.capture("(");!this.consumeOptional(")")&&this.remaining.length>0;){let r=Vg(this.remaining),o=this.remaining[r.length];if(o!=="/"&&o!==")"&&o!==";")throw new b(4010,!1);let a;r.indexOf(":")>-1?(a=r.slice(0,r.indexOf(":")),this.capture(a),this.capture(":")):n&&(a=ie);let s=this.parseChildren(e+1),l=Object.keys(s).length===1&&s[ie]?s[ie]:new Ie([],s);yu(i,a??ie,l),this.consumeOptional("//")}return i}peekStartsWith(n){return this.remaining.startsWith(n)}consumeOptional(n){return this.peekStartsWith(n)?(this.remaining=this.remaining.substring(n.length),!0):!1}capture(n){if(!this.consumeOptional(n))throw new b(4011,!1)}};function wS(t){return t.segments.length>0?new Ie([],{[ie]:t}):t}function xS(t){let n=Object.create(null);for(let[i,r]of Object.entries(t.children)){let o=xS(r);if(i===ie&&o.segments.length===0&&o.hasChildren())for(let[a,s]of Object.entries(o.children))yu(n,a,s);else(o.segments.length>0||o.hasChildren())&&yu(n,i,o)}let e=new Ie(t.segments,n);return $1(e)}function $1(t){if(t.numberOfChildren===1&&t.children[ie]){let n=t.children[ie];return new Ie(t.segments.concat(n.segments),n.children)}return t}function ti(t){return t instanceof cn}function SS(t,n,e=null,i=null,r=new Pi){let o=CS(t);return ES(o,n,e,i,r)}function CS(t){let n;function e(o){let a={};for(let l of o.children){let c=e(l);a[l.outlet]=c}let s=new Ie(o.url,a);return o===t&&(n=s),s}let i=e(t.root),r=wS(i);return n??r}function ES(t,n,e,i,r){let o=t;for(;o.parent;)o=o.parent;if(n.length===0)return jg(o,o,o,e,i,r);let a=G1(n);if(a.toRoot())return jg(o,o,new Ie([],{}),e,i,r);let s=W1(a,o,t),l=s.processChildren?el(s.segmentGroup,s.index,a.commands):NS(s.segmentGroup,s.index,a.commands);return jg(o,s.segmentGroup,l,e,i,r)}function _u(t){return typeof t=="object"&&t!=null&&!t.outlets&&!t.segmentPath}function il(t){return typeof t=="object"&&t!=null&&t.outlets}function oS(t,n,e){t||="\u0275";let i=new cn;return i.queryParams={[t]:n},e.parse(e.serialize(i)).queryParams[t]}function jg(t,n,e,i,r,o){let a={};for(let[c,d]of Object.entries(i??{}))d!=null&&(a[c]=Array.isArray(d)?d.map(u=>oS(c,u,o)):oS(c,d,o));let s;t===n?s=e:s=DS(t,n,e);let l=wS(xS(s));return new cn(l,a,r)}function DS(t,n,e){let i=Object.create(null);return Object.entries(t.children).forEach(([r,o])=>{o===n?i[r]=e:i[r]=DS(o,n,e)}),new Ie(t.segments,i)}var wu=class{isAbsolute;numberOfDoubleDots;commands;constructor(n,e,i){if(this.isAbsolute=n,this.numberOfDoubleDots=e,this.commands=i,n&&i.length>0&&_u(i[0]))throw new b(4003,!1);let r=i.find(il);if(r&&r!==D1(i))throw new b(4004,!1)}toRoot(){return this.isAbsolute&&this.commands.length===1&&this.commands[0]=="/"}};function G1(t){if(typeof t[0]=="string"&&t.length===1&&t[0]==="/")return new wu(!0,0,t);let n=0,e=!1,i=t.reduce((r,o,a)=>{if(typeof o=="object"&&o!=null){if(o.outlets){let s={};return Object.entries(o.outlets).forEach(([l,c])=>{s[l]=typeof c=="string"?c.split("/"):c}),[...r,{outlets:s}]}if(o.segmentPath)return[...r,o.segmentPath]}return typeof o!="string"?[...r,o]:a===0?(o.split("/").forEach((s,l)=>{l==0&&s==="."||(l==0&&s===""?e=!0:s===".."?n++:s!=""&&r.push(s))}),r):[...r,o]},[]);return new wu(e,n,i)}var ha=class{segmentGroup;processChildren;index;constructor(n,e,i){this.segmentGroup=n,this.processChildren=e,this.index=i}};function W1(t,n,e){if(t.isAbsolute)return new ha(n,!0,0);if(!e)return new ha(n,!1,NaN);if(e.parent===null)return new ha(e,!0,0);let i=_u(t.commands[0])?0:1,r=e.segments.length-1+i;return q1(e,r,t.numberOfDoubleDots)}function q1(t,n,e){let i=t,r=n,o=e;for(;o>r;){if(o-=r,i=i.parent,!i)throw new b(4005,!1);r=i.segments.length}return new ha(i,!1,r-o)}function K1(t){return il(t[0])?t[0].outlets:{[ie]:t}}function NS(t,n,e){if(t??=new Ie([],{}),t.segments.length===0&&t.hasChildren())return el(t,n,e);let i=Q1(t,n,e),r=e.slice(i.commandIndex);if(i.match&&i.pathIndex<t.segments.length){let o=new Ie(t.segments.slice(0,i.pathIndex),{});return o.children[ie]=new Ie(t.segments.slice(i.pathIndex),t.children),el(o,0,r)}else return i.match&&r.length===0?new Ie(t.segments,{}):i.match&&!t.hasChildren()?Wg(t,n,e):i.match?el(t,0,r):Wg(t,n,e)}function el(t,n,e){if(e.length===0)return new Ie(t.segments,{});{let i=K1(e),r=Object.create(null);if(Object.keys(i).some(o=>o!==ie)&&t.children[ie]&&t.numberOfChildren===1&&t.children[ie].segments.length===0){let o=el(t.children[ie],n,e);return new Ie(t.segments,o.children)}return Object.entries(i).forEach(([o,a])=>{typeof a=="string"&&(a=[a]),a!==null&&(r[o]=NS(t.children[o],n,a))}),Object.entries(t.children).forEach(([o,a])=>{i[o]===void 0&&(r[o]=a)}),new Ie(t.segments,r)}}function Q1(t,n,e){let i=0,r=n,o={match:!1,pathIndex:0,commandIndex:0};for(;r<t.segments.length;){if(i>=e.length)return o;let a=t.segments[r],s=e[i];if(il(s))break;let l=`${s}`,c=i<e.length-1?e[i+1]:null;if(r>0&&l===void 0)break;if(l&&c&&typeof c=="object"&&c.outlets===void 0){if(!sS(l,c,a))return o;i+=2}else{if(!sS(l,{},a))return o;i++}r++}return{match:!0,pathIndex:r,commandIndex:i}}function Wg(t,n,e){let i=t.segments.slice(0,n),r=0;for(;r<e.length;){let o=e[r];if(il(o)){let l=Y1(o.outlets);return new Ie(i,l)}if(r===0&&_u(e[0])){let l=t.segments[n];i.push(new yr(l.path,aS(e[0]))),r++;continue}let a=il(o)?o.outlets[ie]:`${o}`,s=r<e.length-1?e[r+1]:null;a&&s&&_u(s)?(i.push(new yr(a,aS(s))),r+=2):(i.push(new yr(a,{})),r++)}return new Ie(i,{})}function Y1(t){let n={};return Object.entries(t).forEach(([e,i])=>{typeof i=="string"&&(i=[i]),i!==null&&(n[e]=Wg(new Ie([],{}),0,i))}),n}function aS(t){let n={};return Object.entries(t).forEach(([e,i])=>n[e]=`${i}`),n}function sS(t,n,e){return t==e.path&&ei(n,e.parameters)}var IS=new y(""),xu=class{rootInjector;outlet=null;route=null;children;attachRef=null;get injector(){return this.route?.snapshot._environmentInjector??this.rootInjector}constructor(n){this.rootInjector=n,this.children=new _r(this.rootInjector)}resetChildren(){this.children=new _r(this.rootInjector)}},_r=(()=>{class t{rootInjector;contexts=new Map;constructor(e){this.rootInjector=e}onChildOutletCreated(e,i){let r=this.getOrCreateContext(e);r.outlet=i,this.contexts.set(e,r)}onChildOutletDestroyed(e){let i=this.getContext(e);i&&(i.outlet=null,i.attachRef=null)}onOutletDeactivated(){let e=this.contexts;return this.contexts=new Map,e}onOutletReAttached(e){this.contexts=e}getOrCreateContext(e){let i=this.getContext(e);return i||(i=new xu(this.rootInjector),this.contexts.set(e,i)),i}getContext(e){return this.contexts.get(e)||null}static \u0275fac=function(i){return new(i||t)(E(Xe))};static \u0275prov=O({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),Su=class{_root;constructor(n){this._root=n}get root(){return this._root.value}parent(n){let e=this.pathFromRoot(n);return e.length>1?e[e.length-2]:null}children(n){let e=qg(n,this._root);return e?e.children.map(i=>i.value):[]}firstChild(n){let e=qg(n,this._root);return e&&e.children.length>0?e.children[0].value:null}siblings(n){let e=Kg(n,this._root);return e.length<2?[]:e[e.length-2].children.map(r=>r.value).filter(r=>r!==n)}pathFromRoot(n){return Kg(n,this._root).map(e=>e.value)}};function qg(t,n){if(t===n.value)return n;for(let e of n.children){let i=qg(t,e);if(i)return i}return null}function Kg(t,n){if(t===n.value)return[n];for(let e of n.children){let i=Kg(t,e);if(i.length)return i.unshift(n),i}return[]}var Bt=class{value;children;constructor(n,e){this.value=n,this.children=e}toString(){return`TreeNode(${this.value})`}};function pa(t){let n={};return t&&t.children.forEach(e=>n[e.value.outlet]=e),n}var rl=class extends Su{snapshot;constructor(n,e){super(n),this.snapshot=e}toString(){return this.snapshot.toString()}};function kS(t,n){let e=Z1(t,n),i=new We([new yr("",{})]),r=new We({}),o=new We({}),a=new We({}),s=new We(""),l=new Li(i,r,a,s,o,ie,t,e.root);l.snapshot=e.root;let c=new Bt(l,[]),d=new rl(c,e);return Pu(d,c),d}function Z1(t,n){let e={},i={},r={},a=new va([],e,r,"",i,ie,t,null,{},n);return new ol("",new Bt(a,[]))}var Li=class{urlSubject;paramsSubject;queryParamsSubject;fragmentSubject;dataSubject;outlet;component;snapshot;_futureSnapshot;_routerState;_paramMap;_queryParamMap;title;url;params;queryParams;fragment;data;_ownResources;_ownRawResourcesSignal;_resourceContextSignal;resources;_localInjector;pending;paramsSignal;queryParamsSignal;paramMapSignal;queryParamMapSignal;fragmentSignal;dataSignal;constructor(n,e,i,r,o,a,s,l){this.urlSubject=n,this.paramsSubject=e,this.queryParamsSubject=i,this.fragmentSubject=r,this.dataSubject=o,this.outlet=a,this.component=s,this._futureSnapshot=l,this.title=this.dataSubject?.pipe(j(c=>c[cl]))??T(void 0),this.url=n,this.params=e,this.queryParams=i,this.fragment=r,this.data=o}get routeConfig(){return this._futureSnapshot.routeConfig}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=this.params.pipe(j(n=>ho(n))),this._paramMap}get queryParamMap(){return this._queryParamMap??=this.queryParams.pipe(j(n=>ho(n))),this._queryParamMap}toString(){return this.snapshot?this.snapshot.toString():`Future(${this._futureSnapshot})`}_setPending(n){this._futureSnapshot=n,this.pending?.set(!0)}},X1="always";function nb(t,n,e){let i,{routeConfig:r}=t;return n!==null&&(e==="always"||r?.path===""||!n.component&&!n.routeConfig?.loadComponent)?i={params:Object.keys(t.params).length===0?n.params:Object.freeze(g(g({},n.params),t.params)),data:Object.freeze(g(g({},n.data),t.data)),resolve:g(g(g(g({},t.data),n.data),r?.data),t._resolvedData)}:i={params:Object.freeze(g({},t.params)),data:Object.freeze(g({},t.data)),resolve:g(g({},t.data),t._resolvedData??{})},r&&TS(r)&&(i.resolve[cl]=r.title),i}var va=class{url;params;queryParams;fragment;data;outlet;component;routeConfig;_resolve;_resolvedData;_routerState;_paramMap;_queryParamMap;_environmentInjector;resources;get title(){return this.data?.[cl]}constructor(n,e,i,r,o,a,s,l,c,d){this.url=n,this.params=e,this.queryParams=i,this.fragment=r,this.data=o,this.outlet=a,this.component=s,this.routeConfig=l,this._resolve=c,this._environmentInjector=d}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=ho(this.params),this._paramMap}get queryParamMap(){return this._queryParamMap??=ho(this.queryParams),this._queryParamMap}toString(){let n=this.url.map(i=>i.toString()).join("/"),e=this.routeConfig?this.routeConfig.path:"";return`Route(url:'${n}', path:'${e}')`}},ol=class extends Su{url;constructor(n,e){super(e),this.url=n,Pu(this,e)}toString(){return MS(this._root)}};function Pu(t,n){n.value._routerState=t,n.children.forEach(e=>Pu(t,e))}function MS(t){let n=t.children.length>0?` { ${t.children.map(MS).join(", ")} } `:"";return`${t.value}${n}`}function Bg(t){if(t.snapshot){let n=t.snapshot,e=t._futureSnapshot;t.snapshot=e,ei(n.queryParams,e.queryParams)||t.queryParamsSubject.next(e.queryParams),n.fragment!==e.fragment&&t.fragmentSubject.next(e.fragment),ei(n.params,e.params)||t.paramsSubject.next(e.params),E1(n.url,e.url)||t.urlSubject.next(e.url),ei(n.data,e.data)||t.dataSubject.next(e.data)}else t.snapshot=t._futureSnapshot,t.dataSubject.next(t._futureSnapshot.data)}function Qg(t,n){let e=ei(t.params,n.params)&&M1(t.url,n.url),i=!t.parent!=!n.parent;return e&&!i&&(!t.parent||Qg(t.parent,n.parent))}function TS(t){return typeof t.title=="string"||t.title===null}var AS=new y(""),ul=(()=>{class t{activated=null;get activatedComponentRef(){return this.activated}_activatedRoute=null;isErrorComponentActive=!1;name=ie;activateEvents=new ae;deactivateEvents=new ae;attachEvents=new ae;detachEvents=new ae;routerOutletData=br();parentContexts=m(_r);location=m(mr);changeDetector=m(Ge);inputBinder=m(ml,{optional:!0});errorBoundaryHandler=m(IS,{optional:!0});supportsBindingToComponentInputs=!0;ngOnChanges(e){if(e.name){let{firstChange:i,previousValue:r}=e.name;if(i)return;this.isTrackedInParentContexts(r)&&(this.deactivate(),this.parentContexts.onChildOutletDestroyed(r)),this.initializeOutletWithName()}}ngOnDestroy(){this.isTrackedInParentContexts(this.name)&&this.parentContexts.onChildOutletDestroyed(this.name),this.inputBinder?.unsubscribeFromRouteData(this)}isTrackedInParentContexts(e){return this.parentContexts.getContext(e)?.outlet===this}ngOnInit(){this.initializeOutletWithName()}initializeOutletWithName(){if(this.parentContexts.onChildOutletCreated(this.name,this),this.activated)return;let e=this.parentContexts.getContext(this.name);e?.route&&(e.attachRef?this.attach(e.attachRef,e.route):this.activateWith(e.route,e.injector))}get isActivated(){return!!this.activated}get component(){if(!this.activated)throw new b(4012,!1);return this.activated.instance}get activatedRoute(){if(!this.activated)throw new b(4012,!1);return this._activatedRoute}get activatedRouteData(){return this._activatedRoute?this._activatedRoute.snapshot.data:{}}detach(){if(!this.activated)throw new b(4012,!1);this.isErrorComponentActive=!1,this.location.detach();let e=this.activated;return this.activated=null,this._activatedRoute=null,this.detachEvents.emit(e.instance),e}attach(e,i){this.activated=e,this._activatedRoute=i,this.isErrorComponentActive=!1,this.location.insert(e.hostView),this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),this.attachEvents.emit(e.instance)}deactivate(){this._activatedRoute=null,this.destroyActivatedComponent()}activateWith(e,i){if(this.isActivated)throw new b(4013,!1);this._activatedRoute=e,this.isErrorComponentActive=!1;let o=e.snapshot.component,a=this.parentContexts.getOrCreateContext(this.name).children,s=this.errorBoundaryHandler,l=s?(d,u)=>{s.handleError(d,u,this,e,i,a)}:void 0,c;try{c=this.activateComponent(o,e,i,a,l)}catch(d){if(!s)throw d;s.handleActivationError(d,this.location,this,e,i,a),this.activated||(this._activatedRoute=null);return}this.changeDetector.markForCheck(),this.activateEvents.emit(c.instance)}destroyActivatedComponent(){if(!this.activated)return;let e=this.component,i=this.isErrorComponentActive;this.inputBinder?.unsubscribeFromRouteData(this),this.activated.destroy(),this.activated=null,this.isErrorComponentActive=!1,i||this.deactivateEvents.emit(e)}activateComponent(e,i,r,o,a){let s=this.location.createComponent(e,{index:this.location.length,injector:new Yg(i,o,this.location.injector,this.routerOutletData),environmentInjector:r,onError:a});return this.activated=s,this.inputBinder?.bindActivatedRouteToOutletComponent(this,this.location.injector),s}static \u0275fac=function(i){return new(i||t)};static \u0275dir=L({type:t,selectors:[["router-outlet"]],inputs:{name:"name",routerOutletData:[1,"routerOutletData"]},outputs:{activateEvents:"activate",deactivateEvents:"deactivate",attachEvents:"attach",detachEvents:"detach"},exportAs:["outlet"],features:[rt]})}return t})(),Yg=class{route;childContexts;parent;outletData;constructor(n,e,i,r){this.route=n,this.childContexts=e,this.parent=i,this.outletData=r}get(n,e){return n===Li?this.route:n===_r?this.childContexts:n===AS?this.outletData:this.parent.get(n,e)}},ml=new y(""),RS=(()=>{class t{options;feature;outletDataSubscriptions=new Map;outletSeenKeys=new Map;outletEffects=new Map;constructor(e,i=null){this.options=e,this.feature=i,this.options.queryParams??=!0}bindActivatedRouteToOutletComponent(e,i){this.unsubscribeFromRouteData(e),this.subscribeToRouteData(e,i)}unsubscribeFromRouteData(e){this.outletDataSubscriptions.get(e)?.unsubscribe(),this.outletDataSubscriptions.delete(e),this.outletSeenKeys.delete(e),this.outletEffects.get(e)?.forEach(i=>i.destroy()),this.outletEffects.delete(e)}subscribeToRouteData(e,i){let{activatedRoute:r}=e,o=[],a=[];if(this.feature?.createResourceOutletBindingEffects&&e.activatedComponentRef){let{handledKeys:l,createdEffects:c}=this.feature.createResourceOutletBindingEffects(e.activatedComponentRef,r,e.isErrorComponentActive);o.push(...c),a=l}o.length>0&&this.outletEffects.set(e,o);let s=jr([this.options.queryParams?r.queryParams:T({}),r.params,r.data]).pipe(Ue(([l,c,d],u)=>(d=g(g(g(g({},l),c),d),r.resources),u===0?T(d):Promise.resolve(d)))).subscribe(l=>{if(!e.isActivated||!e.activatedComponentRef||e.activatedRoute!==r){this.unsubscribeFromRouteData(e);return}let c=e.activatedComponentRef.componentType,d=dg(c);if(!d){this.unsubscribeFromRouteData(e);return}let u=this.outletSeenKeys.get(e);u||(u=new Set,this.outletSeenKeys.set(e,u));for(let f of Object.keys(l))u.add(f);let p=this.options.unmatchedInputBehavior??"alwaysUndefined";for(let{templateName:f}of d.inputs){if(a.includes(f)||e.isErrorComponentActive&&f==="error")continue;let h=l[f];(h!==void 0||p==="alwaysUndefined"||u.has(f))&&e.activatedComponentRef.setInput(f,h)}});this.outletDataSubscriptions.set(e,s)}static \u0275fac=function(i){Os()};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),ib=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=F({type:t,selectors:[["ng-component"]],exportAs:["emptyRouterOutlet"],decls:1,vars:0,template:function(i,r){i&1&&Le(0,"router-outlet")},dependencies:[ul],encapsulation:2,changeDetection:1})}return t})();function rb(t){let n=t.children&&t.children.map(rb),e=n?G(g({},t),{children:n}):g({},t);return!e.component&&!e.loadComponent&&(n||e.loadChildren)&&e.outlet&&e.outlet!==ie&&(e.component=ib),e}var ga="imperative",bt=(function(t){return t[t.NavigationStart=0]="NavigationStart",t[t.NavigationEnd=1]="NavigationEnd",t[t.NavigationCancel=2]="NavigationCancel",t[t.NavigationError=3]="NavigationError",t[t.RoutesRecognized=4]="RoutesRecognized",t[t.ResolveStart=5]="ResolveStart",t[t.ResolveEnd=6]="ResolveEnd",t[t.GuardsCheckStart=7]="GuardsCheckStart",t[t.GuardsCheckEnd=8]="GuardsCheckEnd",t[t.RouteConfigLoadStart=9]="RouteConfigLoadStart",t[t.RouteConfigLoadEnd=10]="RouteConfigLoadEnd",t[t.ChildActivationStart=11]="ChildActivationStart",t[t.ChildActivationEnd=12]="ChildActivationEnd",t[t.ActivationStart=13]="ActivationStart",t[t.ActivationEnd=14]="ActivationEnd",t[t.Scroll=15]="Scroll",t[t.NavigationSkipped=16]="NavigationSkipped",t})(bt||{}),dn=class{id;url;constructor(n,e){this.id=n,this.url=e}},wr=class extends dn{type=bt.NavigationStart;navigationTrigger;restoredState;constructor(n,e,i="imperative",r=null){super(n,e),this.navigationTrigger=i,this.restoredState=r}toString(){return`NavigationStart(id: ${this.id}, url: '${this.url}')`}},_n=class extends dn{urlAfterRedirects;type=bt.NavigationEnd;constructor(n,e,i){super(n,e),this.urlAfterRedirects=i}toString(){return`NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`}},Mt=(function(t){return t[t.Redirect=0]="Redirect",t[t.SupersededByNewNavigation=1]="SupersededByNewNavigation",t[t.NoDataFromResolver=2]="NoDataFromResolver",t[t.GuardRejected=3]="GuardRejected",t[t.Aborted=4]="Aborted",t})(Mt||{}),ya=(function(t){return t[t.IgnoredSameUrlNavigation=0]="IgnoredSameUrlNavigation",t[t.IgnoredByUrlHandlingStrategy=1]="IgnoredByUrlHandlingStrategy",t})(ya||{}),yn=class extends dn{reason;code;type=bt.NavigationCancel;constructor(n,e,i,r){super(n,e),this.reason=i,this.code=r}toString(){return`NavigationCancel(id: ${this.id}, url: '${this.url}')`}};function OS(t){return t instanceof yn&&(t.code===Mt.Redirect||t.code===Mt.SupersededByNewNavigation)}var ii=class extends dn{reason;code;type=bt.NavigationSkipped;constructor(n,e,i,r){super(n,e),this.reason=i,this.code=r}},go=class extends dn{error;target;type=bt.NavigationError;constructor(n,e,i,r){super(n,e),this.error=i,this.target=r}toString(){return`NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`}},al=class extends dn{urlAfterRedirects;state;type=bt.RoutesRecognized;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r}toString(){return`RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},Cu=class extends dn{urlAfterRedirects;state;type=bt.GuardsCheckStart;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r}toString(){return`GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},Eu=class extends dn{urlAfterRedirects;state;shouldActivate;type=bt.GuardsCheckEnd;constructor(n,e,i,r,o){super(n,e),this.urlAfterRedirects=i,this.state=r,this.shouldActivate=o}toString(){return`GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`}},Du=class extends dn{urlAfterRedirects;state;type=bt.ResolveStart;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r}toString(){return`ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},Nu=class extends dn{urlAfterRedirects;state;type=bt.ResolveEnd;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r}toString(){return`ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},Iu=class{route;type=bt.RouteConfigLoadStart;constructor(n){this.route=n}toString(){return`RouteConfigLoadStart(path: ${this.route.path})`}},ku=class{route;type=bt.RouteConfigLoadEnd;constructor(n){this.route=n}toString(){return`RouteConfigLoadEnd(path: ${this.route.path})`}},Mu=class{snapshot;type=bt.ChildActivationStart;constructor(n){this.snapshot=n}toString(){return`ChildActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},Tu=class{snapshot;type=bt.ChildActivationEnd;constructor(n){this.snapshot=n}toString(){return`ChildActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},Au=class{snapshot;type=bt.ActivationStart;constructor(n){this.snapshot=n}toString(){return`ActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},Ru=class{snapshot;type=bt.ActivationEnd;constructor(n){this.snapshot=n}toString(){return`ActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},_a=class{routerEvent;position;anchor;scrollBehavior;type=bt.Scroll;constructor(n,e,i,r){this.routerEvent=n,this.position=e,this.anchor=i,this.scrollBehavior=r}toString(){let n=this.position?`${this.position[0]}, ${this.position[1]}`:null;return`Scroll(anchor: '${this.anchor}', position: '${n}')`}},wa=class{},sl=class{},xa=class{url;navigationBehaviorOptions;constructor(n,e){this.url=n,this.navigationBehaviorOptions=e}};function J1(t){return!(t instanceof wa)&&!(t instanceof xa)&&!(t instanceof sl)}function eO(t,n,e){let i=new Set,r=ll(t,n._root,e?e._root:void 0,i);return{newlyCreatedRoutes:i,state:new rl(r,n)}}function ll(t,n,e,i){if(e&&t.shouldReuseRoute(n.value,e.value.snapshot)){let r=e.value;r._setPending(n.value);let o=tO(t,n,e,i);return new Bt(r,o)}else{if(t.shouldAttach(n.value)){let a=t.retrieve(n.value);if(a!==null){let s=a.route;return s.value._setPending(n.value),s.children=n.children.map(l=>ll(t,l,void 0,i)),s}}let r=nO(n.value);r._setPending(n.value),i.add(r);let o=n.children.map(a=>ll(t,a,void 0,i));return new Bt(r,o)}}function tO(t,n,e,i){return n.children.map(r=>{for(let o of e.children)if(t.shouldReuseRoute(r.value,o.value.snapshot))return ll(t,r,o,i);return ll(t,r,void 0,i)})}function nO(t){return new Li(new We(t.url),new We(t.params),new We(t.queryParams),new We(t.fragment),new We(t.data),t.outlet,t.component,t)}var Vi=class t extends Error{redirectTo;navigationBehaviorOptions;constructor(n,e){super(),this.redirectTo=n,this.navigationBehaviorOptions=e,Object.setPrototypeOf(this,t.prototype)}},FS="ngNavigationCancelingError";function tl(t,n){let e=ti(n)?n:n.redirectTo,i=ti(e)?e:t.parse(e),r=PS(!1,Mt.Redirect);return r.url=i,r.navigationBehaviorOptions=ti(n)?void 0:n.navigationBehaviorOptions,r}function PS(t,n){let e=new Error(`NavigationCancelingError: ${t||""}`);return e[FS]=!0,e.cancellationCode=n,e}function iO(t){return LS(t)&&ti(t.url)}function LS(t){return!!t&&t[FS]}var Zg=class{routeReuseStrategy;futureState;currState;forwardEvent;inputBindingEnabled;constructor(n,e,i,r,o){this.routeReuseStrategy=n,this.futureState=e,this.currState=i,this.forwardEvent=r,this.inputBindingEnabled=o}activate(n){Pu(this.futureState,this.futureState._root);let e=this.futureState._root,i=this.currState?this.currState._root:null;this.deactivateChildRoutes(e,i,n),Bg(this.futureState.root),this.activateChildRoutes(e,i,n)}deactivateChildRoutes(n,e,i){let r=pa(e);n.children.forEach(o=>{let a=o.value.outlet;this.deactivateRoutes(o,r[a],i),delete r[a]}),Object.values(r).forEach(o=>{this.deactivateRouteAndItsChildren(o,i)})}deactivateRoutes(n,e,i){let r=n.value,o=e?e.value:null;if(r===o)if(r.component){let a=i.getContext(r.outlet);a&&this.deactivateChildRoutes(n,e,a.children)}else this.deactivateChildRoutes(n,e,i);else o&&this.deactivateRouteAndItsChildren(e,i)}deactivateRouteAndItsChildren(n,e){!e.getContext(n.value.outlet)?.outlet?.isErrorComponentActive&&n.value.component&&this.routeReuseStrategy.shouldDetach(n.value.snapshot)?this.detachAndStoreRouteSubtree(n,e):this.deactivateRouteAndOutlet(n,e)}detachAndStoreRouteSubtree(n,e){let i=e.getContext(n.value.outlet),r=i&&n.value.component?i.children:e,o=pa(n);for(let a of Object.values(o))this.deactivateRouteAndItsChildren(a,r);if(i&&i.outlet){let a=i.outlet.detach(),s=i.children.contexts;i.resetChildren(),this.routeReuseStrategy.store(n.value.snapshot,{componentRef:a,route:n,contexts:s})}}deactivateRouteAndOutlet(n,e){let i=e.getContext(n.value.outlet),r=i&&n.value.component?i.children:e,o=pa(n);for(let a of Object.values(o))this.deactivateRouteAndItsChildren(a,r);i&&(i.outlet&&(i.outlet.deactivate(),i.children.onOutletDeactivated()),i.attachRef=null,i.route=null),n.value._localInjector?.destroy()}activateChildRoutes(n,e,i){let r=pa(e);n.children.forEach(o=>{this.activateRoutes(o,r[o.value.outlet],i),this.forwardEvent(new Ru(o.value.snapshot))}),n.children.length&&this.forwardEvent(new Tu(n.value.snapshot))}activateRoutes(n,e,i){let r=n.value,o=e?e.value:null;if(Bg(r),r===o)if(r.component){let a=i.getOrCreateContext(r.outlet);a.outlet?.isErrorComponentActive&&(a.outlet.deactivate(),a.outlet.activateWith(r,a.injector)),this.activateChildRoutes(n,e,a.children)}else this.activateChildRoutes(n,e,i);else if(r.component){let a=i.getOrCreateContext(r.outlet);if(this.routeReuseStrategy.shouldAttach(r.snapshot)){let s=this.routeReuseStrategy.retrieve(r.snapshot);this.routeReuseStrategy.store(r.snapshot,null),a.children.onOutletReAttached(s.contexts),a.attachRef=s.componentRef,a.route=s.route.value,a.outlet&&a.outlet.attach(s.componentRef,s.route.value),Bg(s.route.value),this.activateChildRoutes(n,null,a.children)}else a.attachRef=null,a.route=r,a.outlet&&a.outlet.activateWith(r,a.injector),this.activateChildRoutes(n,null,a.children)}else this.activateChildRoutes(n,null,i)}},Ou=class{path;route;constructor(n){this.path=n,this.route=this.path[this.path.length-1]}},ba=class{component;route;constructor(n,e){this.component=n,this.route=e}};function rO(t,n,e){let i=t._root,r=n?n._root:null;return Js(i,r,e,[i.value])}function oO(t){let n=t.routeConfig?t.routeConfig.canActivateChild:null;return!n||n.length===0?null:{node:t,guards:n}}function Ca(t,n){let e=Symbol(),i=n.get(t,e);return i===e?typeof t=="function"&&!jf(t)?t:n.get(t):i}function Js(t,n,e,i,r={canDeactivateChecks:[],canActivateChecks:[]}){let o=pa(n);return t.children.forEach(a=>{aO(a,o[a.value.outlet],e,i.concat([a.value]),r),delete o[a.value.outlet]}),Object.entries(o).forEach(([a,s])=>nl(s,e.getContext(a),e,r)),r}function aO(t,n,e,i,r={canDeactivateChecks:[],canActivateChecks:[]}){let o=t.value,a=n?n.value:null,s=e?e.getContext(t.value.outlet):null;if(a&&o.routeConfig===a.routeConfig){let l=sO(a,o,o.routeConfig.runGuardsAndResolvers);l?r.canActivateChecks.push(new Ou(i)):(o.data=a.data,o._resolvedData=a._resolvedData),o.component?Js(t,n,s?s.children:null,i,r):Js(t,n,e,i,r),l&&s&&s.outlet&&s.outlet.isActivated&&r.canDeactivateChecks.push(new ba(s.outlet.component,a))}else a&&nl(n,s,e,r),r.canActivateChecks.push(new Ou(i)),o.component?Js(t,null,s?s.children:null,i,r):Js(t,null,e,i,r);return r}function sO(t,n,e){if(typeof e=="function")return ct(n._environmentInjector,()=>e(t,n));switch(e){case"pathParamsChange":return!po(t.url,n.url);case"pathParamsOrQueryParamsChange":return!po(t.url,n.url)||!ei(t.queryParams,n.queryParams);case"always":return!0;case"paramsOrQueryParamsChange":return!Qg(t,n)||!ei(t.queryParams,n.queryParams);default:return!Qg(t,n)}}function nl(t,n,e,i){let r=pa(t),o=t.value;Object.entries(r).forEach(([a,s])=>{o.component?n?nl(s,n.children.getContext(a),n.children,i):nl(s,null,null,i):nl(s,e?e.getContext(a):null,e,i)}),o.component?n&&n.outlet&&n.outlet.isActivated?i.canDeactivateChecks.push(new ba(n.outlet.component,o)):i.canDeactivateChecks.push(new ba(null,o)):i.canDeactivateChecks.push(new ba(null,o))}function fl(t){return typeof t=="function"}function lO(t){return typeof t=="boolean"}function cO(t){return t&&fl(t.canLoad)}function dO(t){return t&&fl(t.canActivate)}function uO(t){return t&&fl(t.canActivateChild)}function mO(t){return t&&fl(t.canDeactivate)}function fO(t){return t&&fl(t.canMatch)}function VS(t){return t instanceof Vr||t?.name==="EmptyError"}var fu=Symbol("INITIAL_VALUE");function Sa(){return Ue(t=>jr(t.map(n=>n.pipe(et(1),fi(e=>{if(e instanceof Vi)return T(e);throw e}),gi(fu)))).pipe(j(n=>{for(let e of n)if(e!==!0){if(e===fu)return fu;if(e===!1||pO(e))return e}return!0}),xe(n=>n!==fu),et(1)))}function pO(t){return ti(t)||t instanceof Vi}function jS(t){return new V(n=>{if(t.aborted){n.next(),n.complete();return}let e=()=>{n.next(),n.complete()};return t.addEventListener("abort",e),()=>t.removeEventListener("abort",e)})}function BS(t){return He(jS(t))}function hO(t){return mt(n=>{let{targetSnapshot:e,currentSnapshot:i,guards:{canActivateChecks:r,canDeactivateChecks:o}}=n;return o.length===0&&r.length===0?T(G(g({},n),{guardsResult:!0})):gO(o,e,i).pipe(mt(a=>a&&lO(a)?bO(e,r,t):T(a)),j(a=>G(g({},n),{guardsResult:a})))})}function gO(t,n,e){return Be(t).pipe(mt(i=>xO(i.component,i.route,e,n)),hi(i=>i!==!0,!0))}function bO(t,n,e){return Be(n).pipe(Ji(i=>Xi(yO(i.route.parent,e),vO(i.route,e),wO(t,i.path),_O(t,i.route))),hi(i=>i!==!0,!0))}function vO(t,n){return t!==null&&n&&n(new Au(t)),T(!0)}function yO(t,n){return t!==null&&n&&n(new Mu(t)),T(!0)}function _O(t,n){let e=n.routeConfig?n.routeConfig.canActivate:null;if(!e||e.length===0)return T(!0);let i=e.map(r=>Qa(()=>{let o=n._environmentInjector,a=Ca(r,o),s=dO(a)?a.canActivate(n,t):ct(o,()=>a(n,t));return dl(s).pipe(hi())}));return T(i).pipe(Sa())}function wO(t,n){let e=n[n.length-1],r=n.slice(0,n.length-1).reverse().map(o=>oO(o)).filter(o=>o!==null).map(o=>Qa(()=>{let a=o.guards.map(s=>{let l=o.node._environmentInjector,c=Ca(s,l),d=uO(c)?c.canActivateChild(e,t):ct(l,()=>c(e,t));return dl(d).pipe(hi())});return T(a).pipe(Sa())}));return T(r).pipe(Sa())}function xO(t,n,e,i){let r=n&&n.routeConfig?n.routeConfig.canDeactivate:null;if(!r||r.length===0)return T(!0);let o=r.map(a=>{let s=n._environmentInjector,l=Ca(a,s);return ob(()=>mO(l)?l.canDeactivate(t,n,e,i):ct(s,()=>l(t,n,e,i))).pipe(hi())});return T(o).pipe(Sa())}function SO(t,n,e,i,r){let o=n.canLoad;if(o===void 0||o.length===0)return T(!0);let a=o.map(s=>{let l=Ca(s,t),c=ob(()=>cO(l)?l.canLoad(n,e):ct(t,()=>l(n,e)));return r?c.pipe(BS(r)):c});return T(a).pipe(Sa(),zS(i))}function ob(t){try{return dl(t())}catch(n){return new V(e=>e.error(n))}}function zS(t){return Jl(At(n=>{if(typeof n!="boolean")throw tl(t,n)}),j(n=>n===!0))}function CO(t,n,e,i,r,o){let a=n.canMatch;if(!a||a.length===0)return T(!0);let s=a.map(l=>{let c=Ca(l,t);return ob(()=>fO(c)?c.canMatch(n,e,r):ct(t,()=>c(n,e,r))).pipe(BS(o))});return T(s).pipe(Sa(),zS(i))}function EO(t){return Ue(n=>{let e=US(n.targetRouterState._root,t);return e.length===0?T(n):Be(Promise.all(e).then(()=>n))})}function US(t,n){let e=[],i=t.value,r=i._futureSnapshot;if(r.routeConfig?._loadedComponent)r.component=r.routeConfig._loadedComponent,i.component=r.routeConfig._loadedComponent;else if(r.routeConfig?.loadComponent){let o=r._environmentInjector;e.push(n.loadComponent(o,r.routeConfig).then(a=>{r.component=a,i.component=a}))}for(let o of t.children)e.push(...US(o,n));return e}var Jn=class{urlTree;constructor(n){this.urlTree=n}};function DO(t){throw new b(4e3,!1)}function NO(t){throw PS(!1,Mt.GuardRejected)}var Xg=class{urlSerializer;urlTree;constructor(n,e){this.urlSerializer=n,this.urlTree=e}lineralizeSegments(n,e){return De(this,null,function*(){let i=[],r=e.root;for(;;){if(i=i.concat(r.segments),r.numberOfChildren===0)return i;if(r.numberOfChildren>1||!r.children[ie])throw DO(`${n.redirectTo}`);r=r.children[ie]}})}applyRedirectCommands(n,e,i,r,o){return De(this,null,function*(){let a=yield IO(e,r,o);if(a instanceof cn)return new Jn(a);let s=this.applyRedirectCreateUrlTree(a,this.urlSerializer.parse(a),n,i);return a[0]==="/"?new Jn(s):s})}applyRedirectCreateUrlTree(n,e,i,r){let o=this.createSegmentGroup(n,e.root,i,r);return new cn(o,this.createQueryParams(e.queryParams,this.urlTree.queryParams),e.fragment)}createQueryParams(n,e){let i={};return Object.entries(n).forEach(([r,o])=>{if(typeof o=="string"&&o[0]===":"){let s=o.substring(1);i[r]=e[s]}else i[r]=o}),i}createSegmentGroup(n,e,i,r){let o=this.createSegments(n,e.segments,i,r),a=Object.create(null);return Object.entries(e.children).forEach(([s,l])=>{a[s]=this.createSegmentGroup(n,l,i,r)}),new Ie(o,a)}createSegments(n,e,i,r){return e.map(o=>o.path[0]===":"?this.findPosParam(n,o,r):this.findOrReturn(o,i))}findPosParam(n,e,i){let r=i[e.path.substring(1)];if(!r)throw new b(4001,!1);return r}findOrReturn(n,e){let i=0;for(let r of e){if(r.path===n.path)return e.splice(i),r;i++}return n}};function IO(t,n,e){if(typeof t=="string")return Promise.resolve(t);let i=t;return bu(dl(ct(e,()=>i(n))))}function HS(t,n){return t.providers&&!t._injector&&(t._injector=sa(t.providers,n,`Route: ${t.path}`)),t._injector??n}function ni(t){return t.outlet||ie}function kO(t,n){let e=t.filter(i=>ni(i)===n);return e.push(...t.filter(i=>ni(i)!==n)),e}var Jg={matched:!1,consumedSegments:[],remainingSegments:[],parameters:{},positionalParamSegments:{}};function $S(t){return{routeConfig:t.routeConfig,url:t.url,params:t.params,queryParams:t.queryParams,fragment:t.fragment,data:t.data,outlet:t.outlet,title:t.title,paramMap:t.paramMap,queryParamMap:t.queryParamMap}}function MO(t,n,e,i,r,o,a){let s=GS(t,n,e);if(!s.matched)return T(s);let l=$S(o(s));return i=HS(n,i),CO(i,n,e,r,l,a).pipe(j(c=>c===!0?s:g({},Jg)))}function GS(t,n,e){if(n.path==="")return n.pathMatch==="full"&&(t.hasChildren()||e.length>0)?g({},Jg):{matched:!0,consumedSegments:[],remainingSegments:e,parameters:{},positionalParamSegments:{}};let r=(n.matcher||dS)(e,t,n);if(!r)return g({},Jg);let o={};Object.entries(r.posParams??{}).forEach(([s,l])=>{o[s]=l.path});let a=r.consumed.length>0?g(g({},o),r.consumed[r.consumed.length-1].parameters):o;return{matched:!0,consumedSegments:r.consumed,remainingSegments:e.slice(r.consumed.length),parameters:a,positionalParamSegments:r.posParams??{}}}function lS(t,n,e,i){return e.length>0&&RO(t,e,i)?{segmentGroup:new Ie(n,AO(i,new Ie(e,t.children))),slicedSegments:[]}:e.length===0&&OO(t,e,i)?{segmentGroup:new Ie(t.segments,TO(t,e,i,t.children)),slicedSegments:e}:{segmentGroup:new Ie(t.segments,t.children),slicedSegments:e}}function TO(t,n,e,i){let r={};for(let o of e)if(Lu(t,n,o)&&!i[ni(o)]){let a=new Ie([],{});r[ni(o)]=a}return g(g({},i),r)}function AO(t,n){let e={};e[ie]=n;for(let i of t)if(i.path===""&&ni(i)!==ie){let r=new Ie([],{});e[ni(i)]=r}return e}function RO(t,n,e){return e.some(i=>Lu(t,n,i)&&ni(i)!==ie)}function OO(t,n,e){return e.some(i=>Lu(t,n,i))}function Lu(t,n,e){return(t.hasChildren()||n.length>0)&&e.pathMatch==="full"?!1:e.path===""}function FO(t,n,e){return n.length===0&&!t.hasChildren()}var eb=class{},Xt=class{segmentGroup;constructor(n=null){this.segmentGroup=n}};function PO(t,n,e,i,r,o,a,s){return De(this,null,function*(){return new tb(t,n,e,i,r,a,o,s).recognize()})}var LO=31,tb=class{injector;configLoader;rootComponentType;config;urlTree;paramsInheritanceStrategy;urlSerializer;abortSignal;applyRedirects;absoluteRedirectCount=0;allowRedirects=!0;queryParams;constructor(n,e,i,r,o,a,s,l){this.injector=n,this.configLoader=e,this.rootComponentType=i,this.config=r,this.urlTree=o,this.paramsInheritanceStrategy=a,this.urlSerializer=s,this.abortSignal=l,this.applyRedirects=new Xg(this.urlSerializer,this.urlTree),this.queryParams=Object.freeze(g({},this.urlTree.queryParams))}noMatchError(n){return new b(4002,`'${n.segmentGroup}'`)}recognize(){return De(this,null,function*(){let n=lS(this.urlTree.root,[],[],this.config).segmentGroup,{children:e,rootSnapshot:i}=yield this.match(n),r=new Bt(i,e),o=new ol("",r),a=SS(i,[],this.urlTree.queryParams,this.urlTree.fragment);return a.queryParams=this.urlTree.queryParams,o.url=this.urlSerializer.serialize(a),{state:o,tree:a}})}match(n){return De(this,null,function*(){let e=new va([],Object.freeze({}),this.queryParams,this.urlTree.fragment,Object.freeze({}),ie,this.rootComponentType,null,{},this.injector),i=yield this.processSegmentGroup(this.injector,this.config,n,ie,e);if(i instanceof Jn)return this.absoluteRedirectCount++,this.absoluteRedirectCount>LO&&(this.allowRedirects=!1),this.urlTree=i.urlTree,this.queryParams=Object.freeze(g({},this.urlTree.queryParams)),this.match(i.urlTree.root);if(i instanceof Xt)throw this.noMatchError(i);return{children:i,rootSnapshot:e}})}processSegmentGroup(n,e,i,r,o){return De(this,null,function*(){if(i.segments.length===0&&i.hasChildren())return this.processChildren(n,e,i,o);let a=yield this.processSegment(n,e,i,i.segments,r,!0,o);return a instanceof Xt||a instanceof Jn?a:a instanceof Bt?[a]:[]})}processChildren(n,e,i,r){return De(this,null,function*(){let o=[];for(let l of Object.keys(i.children))l==="primary"?o.unshift(l):o.push(l);let a=[];for(let l of o){let c=i.children[l],d=kO(e,l),u=yield this.processSegment(n,d,c,c.segments,l,!0,r);if(u instanceof Xt||u instanceof Jn)return u;u instanceof Bt&&a.push(u)}let s=WS(a);return VO(s),s})}processSegment(n,e,i,r,o,a,s){return De(this,null,function*(){for(let l of e)try{let c=yield this.processSegmentAgainstRoute(l._injector??n,e,l,i,r,o,a,s);if(c instanceof Xt)continue;return c}catch(c){if(VS(c))continue;throw c}return FO(i,r)?new eb:new Xt(i)})}processSegmentAgainstRoute(n,e,i,r,o,a,s,l){return De(this,null,function*(){return ni(i)!==a&&(a===ie||!Lu(r,o,i)||!i.children?.length&&!i.loadChildren||o.length===0&&!r.hasChildren())?new Xt:i.redirectTo===void 0?this.matchSegmentAgainstRoute(n,r,i,o,a,l):this.allowRedirects&&s?this.expandSegmentAgainstRouteUsingRedirect(n,r,e,i,o,a,l):new Xt})}expandSegmentAgainstRouteUsingRedirect(n,e,i,r,o,a,s){return De(this,null,function*(){let{matched:l,parameters:c,consumedSegments:d,positionalParamSegments:u,remainingSegments:p}=GS(e,r,o);if(!l)return new Xt;let f=this.createSnapshot(n,r,o,c,s);if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let h=yield this.applyRedirects.applyRedirectCommands(d,r.redirectTo,u,$S(f),n);if(h instanceof Jn)return h;let v=yield this.applyRedirects.lineralizeSegments(r,h);return this.processSegment(n,i,e,v.concat(p),a,!1,s)})}createSnapshot(n,e,i,r,o){let a=new va(i,r,this.queryParams,this.urlTree.fragment,zO(e),ni(e),e.component??e._loadedComponent??null,e,UO(e),n),s=nb(a,o,this.paramsInheritanceStrategy);return a.params=s.params,a.data=s.data,a}matchSegmentAgainstRoute(n,e,i,r,o,a){return De(this,null,function*(){if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let s=me=>this.createSnapshot(n,i,me.consumedSegments,me.parameters,a),l=yield bu(MO(e,i,r,n,this.urlSerializer,s,this.abortSignal));if(i.path==="**"&&(e.children={}),!l?.matched)return new Xt;n=HS(i,n);let{routes:c}=yield this.getChildConfig(n,i,r),d=i._loadedInjector??n,{parameters:u,consumedSegments:p,remainingSegments:f}=l,h=this.createSnapshot(n,i,p,u,a),v=ni(i)===o,{segmentGroup:w,slicedSegments:C}=v?lS(e,p,f,c):{segmentGroup:e,slicedSegments:f};if(v&&C.length===0&&w.hasChildren()){let me=yield this.processChildren(d,c,w,h);return me instanceof Xt||me instanceof Jn?me:new Bt(h,me)}if(v&&c.length===0&&C.length===0)return new Bt(h,[]);let N=yield this.processSegment(d,c,w,C,v?ie:o,!0,h);return N instanceof Xt||N instanceof Jn?N:!v&&!(N instanceof Bt)?new Xt:new Bt(h,N instanceof Bt?[N]:[])})}getChildConfig(n,e,i){return De(this,null,function*(){if(e.children)return{routes:e.children,injector:n};if(e.loadChildren){if(e._loadedRoutes!==void 0){let o=e._loadedNgModuleFactory;return o&&!e._loadedInjector&&(e._loadedInjector=o.create(n).injector),{routes:e._loadedRoutes,injector:e._loadedInjector}}if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);if(yield bu(SO(n,e,i,this.urlSerializer,this.abortSignal))){let o=yield this.configLoader.loadChildren(n,e);return e._loadedRoutes=o.routes,e._loadedInjector=o.injector,e._loadedNgModuleFactory=o.factory,o}throw NO(e)}return{routes:[],injector:n}})}};function VO(t){t.sort((n,e)=>n.value.outlet===ie?-1:e.value.outlet===ie?1:n.value.outlet.localeCompare(e.value.outlet))}function jO(t){let n=t.value.routeConfig;return n&&n.path===""}function WS(t){let n=[],e=new Set;for(let r of t){if(!jO(r)){n.push(r);continue}let o=n.find(a=>r.value.routeConfig===a.value.routeConfig);o!==void 0?(o.children.push(...r.children),e.add(o)):n.push(r)}for(let r of e){let o=WS(r.children);n.push(new Bt(r.value,o))}let i=n.filter(r=>!e.has(r));return BO(i),i}function BO(t){let n=Object.create(null);t.forEach(e=>{let i=n[e.value.outlet];if(i){let r=i.url.map(a=>a.toString()).join("/"),o=e.value.url.map(a=>a.toString()).join("/");throw new b(4006,!1)}n[e.value.outlet]=e.value})}function zO(t){return t.data||{}}function UO(t){return t.resolve||{}}function HO(t,n,e,i,r,o,a){return mt(s=>De(null,null,function*(){let{state:l,tree:c}=yield PO(t,n,e,i,s.extractedUrl,r,o,a);return G(g({},s),{targetSnapshot:l,urlAfterRedirects:c})}))}function $O(t){return mt(n=>{let{targetSnapshot:e,guards:{canActivateChecks:i}}=n;if(!i.length)return T(n);let r=new Set(i.map(s=>s.route)),o=new Set;for(let s of r)if(!o.has(s))for(let l of qS(s))o.add(l);let a=0;return Be(o).pipe(Ji(s=>r.has(s)?GO(s,e,t):(s.data=nb(s,s.parent,t).resolve,T(void 0))),At(()=>a++),Cc(1),mt(s=>a===o.size?T(n):at))})}function qS(t){let n=t.children.map(e=>qS(e)).flat();return[t,...n]}function GO(t,n,e){let i=t.routeConfig,r=i?.title!==void 0&&!TS(i)?G(g({},t._resolve),{[cl]:i.title}):t._resolve;return Qa(()=>(t.data=nb(t,t.parent,e).resolve,WO(r,t,n).pipe(j(o=>(t._resolvedData=o,t.data=g(g({},t.data),o),null)))))}function WO(t,n,e){let i=Ug(t);if(i.length===0)return T({});let r={};return Be(i).pipe(mt(o=>qO(t[o],n,e).pipe(hi(),At(a=>{if(a instanceof Vi)throw tl(new Pi,a);r[o]=a}))),Cc(1),j(()=>r),fi(o=>VS(o)?at:Ka(o)))}function qO(t,n,e){let i=n._environmentInjector,r=Ca(t,i),o=r.resolve?r.resolve(n,e):ct(i,()=>r(n,e));return dl(o)}var ab=new y("");function KS(t){return Ue(n=>{let e=t(n);return e?Be(e).pipe(j(()=>n)):T(n)})}var sb=(()=>{class t{buildTitle(e){let i,r=e.root;for(;r!==void 0;)i=this.getResolvedTitleForRoute(r)??i,r=r.children.find(o=>o.outlet===ie);return i}getResolvedTitleForRoute(e){return e.data[cl]}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:()=>m(QS)})}return t})(),QS=(()=>{class t extends sb{title;constructor(e){super(),this.title=e}updateTitle(e){let i=this.buildTitle(e);i!==void 0&&this.title.setTitle(i)}static \u0275fac=function(i){return new(i||t)(E(nS))};static \u0275prov=O({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),Sr=new y("",{factory:()=>({})}),Ea=new y(""),Vu=(()=>{class t{componentLoaders=new WeakMap;childrenLoaders=new WeakMap;onLoadStartListener;onLoadEndListener;compiler=m(ng);loadComponent(e,i){return De(this,null,function*(){if(this.componentLoaders.get(i))return this.componentLoaders.get(i);if(i._loadedComponent)return Promise.resolve(i._loadedComponent);this.onLoadStartListener&&this.onLoadStartListener(i);let r=De(this,null,function*(){try{let o=yield mS(ct(e,()=>i.loadComponent())),a=yield ZS(lg(o));return this.onLoadEndListener&&this.onLoadEndListener(i),i._loadedComponent=a,a}finally{this.componentLoaders.delete(i)}});return this.componentLoaders.set(i,r),r})}loadChildren(e,i){if(this.childrenLoaders.get(i))return this.childrenLoaders.get(i);if(i._loadedRoutes)return Promise.resolve({routes:i._loadedRoutes,injector:i._loadedInjector});this.onLoadStartListener&&this.onLoadStartListener(i);let r=De(this,null,function*(){try{let o=yield YS(i,this.compiler,e,this.onLoadEndListener);return i._loadedRoutes=o.routes,i._loadedInjector=o.injector,i._loadedNgModuleFactory=o.factory,o}finally{this.childrenLoaders.delete(i)}});return this.childrenLoaders.set(i,r),r}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();function YS(t,n,e,i){return De(this,null,function*(){let r=yield mS(ct(e,()=>t.loadChildren())),o=yield ZS(lg(r)),a;o instanceof Hd||Array.isArray(o)?a=o:a=yield n.compileModuleAsync(o),i&&i(t);let s,l,c=!1,d;return Array.isArray(a)?(l=a,c=!0):(s=a.create(e).injector,d=a,l=s.get(Ea,[],{optional:!0,self:!0}).flat()),{routes:l.map(rb),injector:s,factory:d}})}function ZS(t){return De(this,null,function*(){return t})}var ju=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:()=>m(KO)})}return t})(),KO=(()=>{class t{shouldProcessUrl(e){return!0}extract(e){return e}merge(e,i){return e}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),lb=new y(""),cb=new y("");function XS(t,n,e,i){let r=t.get(cb),o=t.get(Z);if(i){r.skipNextTransition=!1;return}if(!o.startViewTransition||r.skipNextTransition)return r.skipNextTransition=!1,new Promise(d=>setTimeout(d));let a,s=new Promise(d=>{a=d}),l=o.startViewTransition(()=>(a(),QO(t)));l.updateCallbackDone.catch(d=>{}),l.ready.catch(d=>{}),l.finished.catch(d=>{});let{onViewTransitionCreated:c}=r;return c&&ct(t,()=>c({transition:l,from:n,to:e})),s}function QO(t){return new Promise(n=>{Fn({read:()=>setTimeout(n)},{injector:t})})}var YO=()=>{},db=new y(""),Bu=(()=>{class t{currentNavigation=re(null,{equal:()=>!1});currentTransition=null;lastSuccessfulNavigation=re(null);events=new k;transitionAbortWithErrorSubject=new k;configLoader=m(Vu);environmentInjector=m(Xe);destroyRef=m(qe);urlSerializer=m(xr);rootContexts=m(_r);location=m(vr);inputBindingEnabled=m(ml,{optional:!0})!==null;titleStrategy=m(sb);options=m(Sr,{optional:!0})||{};paramsInheritanceStrategy=this.options.paramsInheritanceStrategy||X1;urlHandlingStrategy=m(ju);createViewTransition=m(lb,{optional:!0});navigationErrorHandler=m(db,{optional:!0});routerResourcesFeature=m(ab,{optional:!0});navigationId=0;get hasRequestedNavigation(){return this.navigationId!==0}transitions;afterPreactivation=()=>T(void 0);rootComponentType=null;destroyed=!1;constructor(){let e=r=>this.events.next(new Iu(r)),i=r=>this.events.next(new ku(r));this.configLoader.onLoadEndListener=i,this.configLoader.onLoadStartListener=e,this.destroyRef.onDestroy(()=>{this.destroyed=!0})}complete(){this.destroyed=!0,this.transitions?.complete()}handleNavigationRequest(e){let i=++this.navigationId;ne(()=>{this.transitions?.next(G(g({},e),{extractedUrl:this.urlHandlingStrategy.extract(e.rawUrl),targetSnapshot:null,targetRouterState:null,guards:{canActivateChecks:[],canDeactivateChecks:[]},guardsResult:null,id:i,routesRecognizeHandler:{},beforeActivateHandler:{}}))})}setupNavigations(e){return this.transitions=new We(null),this.transitions.pipe(xe(i=>i!==null),Ue(i=>{let r=!0,o=!1,a=new AbortController,s=()=>!o&&this.currentTransition?.id===i.id;return T(i).pipe(Ue(l=>{if(this.navigationId>i.id)return this.cancelNavigationTransition(i,"",Mt.SupersededByNewNavigation),at;this.currentTransition=i;let c=this.lastSuccessfulNavigation();this.currentNavigation.set({id:l.id,initialUrl:l.rawUrl,extractedUrl:l.extractedUrl,targetBrowserUrl:typeof l.extras.browserUrl=="string"?this.urlSerializer.parse(l.extras.browserUrl):l.extras.browserUrl,trigger:l.source,extras:l.extras,previousNavigation:c?G(g({},c),{previousNavigation:null}):null,abort:()=>a.abort(),routesRecognizeHandler:l.routesRecognizeHandler,beforeActivateHandler:l.beforeActivateHandler});let d=!e.navigated||this.isUpdatingInternalState()||this.isUpdatedBrowserUrl(),u=l.extras.onSameUrlNavigation??e.onSameUrlNavigation;if(!d&&u!=="reload")return this.events.next(new ii(l.id,this.urlSerializer.serialize(l.rawUrl),"",ya.IgnoredSameUrlNavigation)),l.resolve(!1),at;if(this.urlHandlingStrategy.shouldProcessUrl(l.rawUrl))return T(l).pipe(Ue(p=>(this.events.next(new wr(p.id,this.urlSerializer.serialize(p.extractedUrl),p.source,p.restoredState)),p.id!==this.navigationId?at:Promise.resolve(p))),HO(this.environmentInjector,this.configLoader,this.rootComponentType,e.config,this.urlSerializer,this.paramsInheritanceStrategy,a.signal),At(p=>{i.targetSnapshot=p.targetSnapshot,i.urlAfterRedirects=p.urlAfterRedirects,this.currentNavigation.update(f=>(f.finalUrl=p.urlAfterRedirects,f)),this.events.next(new sl)}),Ue(p=>Be(i.routesRecognizeHandler.deferredHandle??T(void 0)).pipe(j(()=>p))),At(()=>{let p=new al(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);this.events.next(p)}));if(d&&this.urlHandlingStrategy.shouldProcessUrl(l.currentRawUrl)){let{id:p,extractedUrl:f,source:h,restoredState:v,extras:w}=l,C=new wr(p,this.urlSerializer.serialize(f),h,v);this.events.next(C);let N=kS(this.rootComponentType,this.environmentInjector).snapshot;return this.currentTransition=i=G(g({},l),{targetSnapshot:N,urlAfterRedirects:f,extras:G(g({},w),{skipLocationChange:!1,replaceUrl:!1})}),this.currentNavigation.update(me=>(me.finalUrl=f,me)),T(i)}else return this.events.next(new ii(l.id,this.urlSerializer.serialize(l.extractedUrl),"",ya.IgnoredByUrlHandlingStrategy)),l.resolve(!1),at}),j(l=>{let c=new Cu(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);return this.events.next(c),this.currentTransition=i=G(g({},l),{guards:rO(l.targetSnapshot,l.currentSnapshot,this.rootContexts)}),i}),hO(l=>this.events.next(l)),Ue(l=>{if(i.guardsResult=l.guardsResult,l.guardsResult&&typeof l.guardsResult!="boolean")throw tl(this.urlSerializer,l.guardsResult);let c=new Eu(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot,!!l.guardsResult);if(this.events.next(c),!s())return at;if(!l.guardsResult)return this.cancelNavigationTransition(l,"",Mt.GuardRejected),at;if(l.guards.canActivateChecks.length===0)return T(l);let d=new Du(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);if(this.events.next(d),!s())return at;let u=!1;return T(l).pipe($O(this.paramsInheritanceStrategy),At({next:()=>{u=!0;let p=new Nu(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects),l.targetSnapshot);this.events.next(p)},complete:()=>{u||this.cancelNavigationTransition(l,"",Mt.NoDataFromResolver)}}))}),Ue(l=>{let{newlyCreatedRoutes:c,state:d}=eO(e.routeReuseStrategy,l.targetSnapshot,l.currentRouterState);return this.currentTransition=i=l=G(g({},l),{targetRouterState:d,newlyCreatedRoutes:c}),this.currentNavigation.update(u=>(u.targetRouterState=d,u)),T(l)}),Ue(l=>{let c=T(l).pipe(EO(this.configLoader));if(!this.routerResourcesFeature)return c;let d=T(l).pipe(this.routerResourcesFeature.setupAndRunResources(a.signal));return jr([c,d]).pipe(j(()=>l))}),KS(()=>this.afterPreactivation()),Ue(()=>{let{currentSnapshot:l,targetSnapshot:c}=i,d=this.createViewTransition?.(this.environmentInjector,l.root,c.root,i.hasUAVisualTransition);return d?Be(d).pipe(j(()=>i)):T(i)}),et(1),Ue(l=>{r=!1,this.events.next(new wa);let c=i.beforeActivateHandler.deferredHandle;return c?Be(c.then(()=>l)):T(l)}),At(l=>{new Zg(e.routeReuseStrategy,i.targetRouterState,i.currentRouterState,c=>this.events.next(c),this.inputBindingEnabled).activate(this.rootContexts),l.newlyCreatedRoutes?.clear(),s()&&(JS(l.targetRouterState),o=!0,this.currentNavigation.update(c=>(c.abort=YO,c)),this.lastSuccessfulNavigation.set(ne(this.currentNavigation)),this.events.next(new _n(l.id,this.urlSerializer.serialize(l.extractedUrl),this.urlSerializer.serialize(l.urlAfterRedirects))),this.titleStrategy?.updateTitle(l.targetRouterState.snapshot),l.resolve(!0))}),He(jS(a.signal).pipe(xe(()=>!o&&r),At(()=>{this.cancelNavigationTransition(i,a.signal.reason+"",Mt.Aborted)}))),At({complete:()=>{o=!0}}),He(this.transitionAbortWithErrorSubject.pipe(At(l=>{throw l}))),Ur(()=>{a.abort(),o||this.cancelNavigationTransition(i,"",Mt.SupersededByNewNavigation),this.currentTransition?.id===i.id&&(this.currentNavigation.set(null),this.currentTransition=null)}),fi(l=>{if(o=!0,cS(i),this.destroyed||this.environmentInjector.destroyed)return i.resolve(!1),at;if(l instanceof Vi&&(l=tl(this.urlSerializer,l)),LS(l))this.events.next(new yn(i.id,this.urlSerializer.serialize(i.extractedUrl),l.message,l.cancellationCode)),iO(l)?this.events.next(new xa(l.url,l.navigationBehaviorOptions)):i.resolve(!1);else{let c=new go(i.id,this.urlSerializer.serialize(i.extractedUrl),l,i.targetSnapshot??void 0);try{let d=ct(this.environmentInjector,()=>this.navigationErrorHandler?.(c));if(d instanceof Vi){let{url:u,message:p,cancellationCode:f,navigationBehaviorOptions:h}=tl(this.urlSerializer,d);this.events.next(new yn(i.id,this.urlSerializer.serialize(i.extractedUrl),p,f)),this.events.next(new xa(u,h))}else throw this.events.next(c),l}catch(d){this.options.resolveNavigationPromiseOnError?i.resolve(!1):i.reject(d)}}return at}))}))}cancelNavigationTransition(e,i,r){if(cS(e),!this.destroyed&&!this.environmentInjector.destroyed){let o=new yn(e.id,this.urlSerializer.serialize(e.extractedUrl),i,r);this.events.next(o)}e.resolve(!1)}isUpdatingInternalState(){return this.currentTransition?.extractedUrl.toString()!==this.currentTransition?.currentUrlTree.toString()}isUpdatedBrowserUrl(){let e=this.urlHandlingStrategy.extract(this.urlSerializer.parse(this.location.path(!0))),i=ne(this.currentNavigation),r=i?.targetBrowserUrl??i?.extractedUrl;return e.toString()!==r?.toString()&&!i?.extras.skipLocationChange}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();function ZO(t){return t!==ga}function cS(t){for(let n of t.newlyCreatedRoutes??[])n._localInjector?.destroy(),n._localInjector=void 0;JS(t.targetRouterState)}function JS(t){if(!t)return;let n=e=>{e.value.pending?.set(!1),e.children.forEach(n)};n(t._root)}var eC=new y("");var tC=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:()=>m(XO)})}return t})(),Fu=class{shouldDetach(n){return!1}store(n,e){}shouldAttach(n){return!1}retrieve(n){return null}shouldReuseRoute(n,e){return n.routeConfig===e.routeConfig}shouldDestroyInjector(n){return!0}},XO=(()=>{class t extends Fu{static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),zu=(()=>{class t{urlSerializer=m(xr);options=m(Sr,{optional:!0})||{};canceledNavigationResolution=this.options.canceledNavigationResolution||"replace";location=m(vr);urlHandlingStrategy=m(ju);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";currentUrlTree=new cn;getCurrentUrlTree(){return this.currentUrlTree}rawUrlTree=this.currentUrlTree;getRawUrlTree(){return this.rawUrlTree}createBrowserPath({finalUrl:e,initialUrl:i,targetBrowserUrl:r}){let o=e!==void 0?this.urlHandlingStrategy.merge(e,i):i,a=r??o;return a instanceof cn?this.urlSerializer.serialize(a):a}routerUrlState(e){return e?.targetBrowserUrl===void 0||e?.finalUrl===void 0?{}:{\u0275routerUrl:this.urlSerializer.serialize(e.finalUrl)}}commitTransition({targetRouterState:e,finalUrl:i,initialUrl:r}){i&&e?(this.currentUrlTree=i,this.rawUrlTree=this.urlHandlingStrategy.merge(i,r),this.routerState=e):this.rawUrlTree=r}routerState=kS(null,m(Xe));getRouterState(){return this.routerState}_stateMemento=this.createStateMemento();get stateMemento(){return this._stateMemento}updateStateMemento(){this._stateMemento=this.createStateMemento()}createStateMemento(){return{rawUrlTree:this.rawUrlTree,currentUrlTree:this.currentUrlTree,routerState:this.routerState}}restoredState(){return this.location.getState()}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:()=>m(JO)})}return t})(),JO=(()=>{class t extends zu{currentPageId=0;lastSuccessfulId=-1;get browserPageId(){return this.canceledNavigationResolution!=="computed"?this.currentPageId:this.restoredState()?.\u0275routerPageId??this.currentPageId}registerNonRouterCurrentEntryChangeListener(e){return this.location.subscribe(i=>{i.type==="popstate"&&setTimeout(()=>{e(i.url,i.state,"popstate",{replaceUrl:!0},i.hasUAVisualTransition)})})}handleRouterEvent(e,i){e instanceof wr?this.updateStateMemento():e instanceof ii?this.commitTransition(i):e instanceof al?this.urlUpdateStrategy==="eager"&&(i.extras.skipLocationChange||this.setBrowserUrl(this.createBrowserPath(i),i)):e instanceof wa?(this.commitTransition(i),this.urlUpdateStrategy==="deferred"&&!i.extras.skipLocationChange&&this.setBrowserUrl(this.createBrowserPath(i),i)):e instanceof yn?OS(e)?e.code===Mt.Redirect&&this.routerState===i.targetRouterState&&this.resetInternalState(i):this.restoreHistory(i):e instanceof go?this.restoreHistory(i,!0):e instanceof _n&&(this.lastSuccessfulId=e.id,this.currentPageId=this.browserPageId)}setBrowserUrl(e,i){let{extras:r,id:o}=i,{replaceUrl:a,state:s}=r;if(this.location.isCurrentPathEqualTo(e)||a){let l=this.browserPageId,c=g(g({},s),this.generateNgRouterState(o,l,i));this.location.replaceState(e,"",c)}else{let l=g(g({},s),this.generateNgRouterState(o,this.browserPageId+1,i));this.location.go(e,"",l)}}restoreHistory(e,i=!1){if(this.canceledNavigationResolution==="computed"){let r=this.browserPageId,o=this.currentPageId-r;o!==0&&this.lastSuccessfulId!==-1?this.location.historyGo(o):this.getCurrentUrlTree()===e.finalUrl&&o===0&&(this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}else this.canceledNavigationResolution==="replace"&&(i&&this.resetInternalState(e),this.resetUrlToCurrentUrlTree())}resetInternalState({finalUrl:e}){this.routerState=this.stateMemento.routerState,this.currentUrlTree=this.stateMemento.currentUrlTree,this.rawUrlTree=this.urlHandlingStrategy.merge(this.currentUrlTree,e??this.rawUrlTree)}resetUrlToCurrentUrlTree(){this.location.replaceState(this.urlSerializer.serialize(this.getRawUrlTree()),"",this.generateNgRouterState(this.lastSuccessfulId,this.currentPageId))}generateNgRouterState(e,i,r){return this.canceledNavigationResolution==="computed"?g({navigationId:e,\u0275routerPageId:i},this.routerUrlState(r)):g({navigationId:e},this.routerUrlState(r))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();function Uu(t,n){t.events.pipe(xe(e=>e instanceof _n||e instanceof yn||e instanceof go||e instanceof ii),j(e=>e instanceof _n||e instanceof ii?0:(e instanceof yn?e.code===Mt.Redirect||e.code===Mt.SupersededByNewNavigation:!1)?2:1),xe(e=>e!==2),et(1)).subscribe(()=>{n()})}var ri=(()=>{class t{get currentUrlTree(){return this.stateManager.getCurrentUrlTree()}get rawUrlTree(){return this.stateManager.getRawUrlTree()}disposed=!1;nonRouterCurrentEntryChangeSubscription;console=m($d);stateManager=m(zu);options=m(Sr,{optional:!0})||{};pendingTasks=m(kn);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";navigationTransitions=m(Bu);urlSerializer=m(xr);location=m(vr);urlHandlingStrategy=m(ju);injector=m(Xe);_events=new k;get events(){return this._events}get routerState(){return this.stateManager.getRouterState()}navigated=!1;routeReuseStrategy=m(tC);injectorCleanup=m(eC,{optional:!0});onSameUrlNavigation=this.options.onSameUrlNavigation||"ignore";config=m(Ea,{optional:!0})?.flat()??[];componentInputBindingEnabled=!!m(ml,{optional:!0});currentNavigation=this.navigationTransitions.currentNavigation.asReadonly();constructor(){this.resetConfig(this.config),this.subscribeToNavigationEvents(),this.eventsSubscription.add(this.navigationTransitions.setupNavigations(this).subscribe({error:()=>{}}))}eventsSubscription=new ke;subscribeToNavigationEvents(){let e=this.navigationTransitions.events.subscribe(i=>{try{let r=this.navigationTransitions.currentTransition,o=ne(this.navigationTransitions.currentNavigation);if(r!==null&&o!==null){if(this.stateManager.handleRouterEvent(i,o),i instanceof yn&&i.code!==Mt.Redirect&&i.code!==Mt.SupersededByNewNavigation)this.navigated=!0;else if(i instanceof _n)this.navigated=!0,this.injectorCleanup?.(this.routeReuseStrategy,this.routerState,this.config);else if(i instanceof xa){let a=i.navigationBehaviorOptions,s=this.urlHandlingStrategy.merge(i.url,r.currentRawUrl),l=g({scroll:r.extras.scroll,focusReset:r.extras.focusReset,browserUrl:r.extras.browserUrl,info:r.extras.info,skipLocationChange:r.extras.skipLocationChange,replaceUrl:r.extras.replaceUrl||this.urlUpdateStrategy==="eager"||ZO(r.source)},a);this.scheduleNavigation(s,ga,null,l,r.hasUAVisualTransition,{resolve:r.resolve,reject:r.reject,promise:r.promise})}}J1(i)&&this._events.next(i)}catch(r){this.navigationTransitions.transitionAbortWithErrorSubject.next(r)}});this.eventsSubscription.add(e)}resetRootComponentType(e){this.routerState.root.component=e,this.navigationTransitions.rootComponentType=e}initialNavigation(){this.setUpLocationChangeListener(),this.navigationTransitions.hasRequestedNavigation||this.navigateToSyncWithBrowser(this.location.path(!0),ga,this.stateManager.restoredState(),{replaceUrl:!0})}setUpLocationChangeListener(){this.nonRouterCurrentEntryChangeSubscription??=this.stateManager.registerNonRouterCurrentEntryChangeListener((e,i,r,o,a)=>{this.navigateToSyncWithBrowser(e,r,i,o,a)})}navigateToSyncWithBrowser(e,i,r,o,a){let s=r?.navigationId?r:null,l=r?.\u0275routerUrl??e;if(r?.\u0275routerUrl&&(o=G(g({},o),{browserUrl:e})),r){let d=g({},r);delete d.navigationId,delete d.\u0275routerPageId,delete d.\u0275routerUrl,Object.keys(d).length!==0&&(o.state=d)}let c=this.parseUrl(l);this.scheduleNavigation(c,i,s,o,a).catch(d=>{this.disposed||this.injector.get(Kt)(d)})}get url(){return this.serializeUrl(this.currentUrlTree)}getCurrentNavigation(){return ne(this.navigationTransitions.currentNavigation)}get lastSuccessfulNavigation(){return this.navigationTransitions.lastSuccessfulNavigation}resetConfig(e){this.config=e.map(rb),this.navigated=!1}ngOnDestroy(){this.dispose()}dispose(){this._events.unsubscribe(),this.navigationTransitions.complete(),this.nonRouterCurrentEntryChangeSubscription?.unsubscribe(),this.nonRouterCurrentEntryChangeSubscription=void 0,this.disposed=!0,this.eventsSubscription.unsubscribe()}createUrlTree(e,i={}){let{relativeTo:r,queryParams:o,fragment:a,queryParamsHandling:s,preserveFragment:l}=i,c=l?this.currentUrlTree.fragment:a,d=null;switch(s??this.options.defaultQueryParamsHandling){case"merge":d=g(g({},this.currentUrlTree.queryParams),o);break;case"preserve":d=this.currentUrlTree.queryParams;break;default:d=o||null}let u;try{let p=r?r.snapshot:this.routerState.snapshot.root;u=CS(p)}catch(p){(typeof e[0]!="string"||e[0][0]!=="/")&&(e=[]),u=this.currentUrlTree.root}return ES(u,e,d,c??null,this.urlSerializer)}navigateByUrl(e,i={skipLocationChange:!1}){let r=ti(e)?e:this.parseUrl(e),o=this.urlHandlingStrategy.merge(r,this.rawUrlTree);return this.scheduleNavigation(o,ga,null,i)}navigate(e,i={skipLocationChange:!1}){return eF(e),this.navigateByUrl(this.createUrlTree(e,i),i)}serializeUrl(e){return this.urlSerializer.serialize(e)}parseUrl(e){try{return this.urlSerializer.parse(e)}catch(i){return this.console.warn($t(4018,!1)),this.urlSerializer.parse("/")}}isActive(e,i){let r;if(i===!0?r=g({},pS):i===!1?r=g({},vu):r=g(g({},vu),i),ti(e))return Hg(this.currentUrlTree,e,r);let o=this.parseUrl(e);return Hg(this.currentUrlTree,o,r)}scheduleNavigation(e,i,r,o,a,s){if(this.disposed)return Promise.resolve(!1);let l,c,d;s?(l=s.resolve,c=s.reject,d=s.promise):d=new Promise((p,f)=>{l=p,c=f});let u=this.pendingTasks.add();return Uu(this,()=>{queueMicrotask(()=>this.pendingTasks.remove(u))}),this.navigationTransitions.handleNavigationRequest({source:i,restoredState:r,currentUrlTree:this.currentUrlTree,currentRawUrl:this.currentUrlTree,rawUrl:e,extras:o,hasUAVisualTransition:a,resolve:l,reject:c,promise:d,currentSnapshot:this.routerState.snapshot,currentRouterState:this.routerState}),d.catch(Promise.reject.bind(Promise))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();function eF(t){for(let n=0;n<t.length;n++)if(t[n]==null)throw new b(4008,!1)}var nF=(()=>{class t{router=m(ri);stateManager=m(zu);fragment=re("");queryParams=re({});path=re("");serializer=m(xr);constructor(){this.updateState(),this.router.events?.subscribe(e=>{e instanceof _n&&this.updateState()})}updateState(){let{fragment:e,root:i,queryParams:r}=this.stateManager.getCurrentUrlTree();this.fragment.set(e),this.queryParams.set(r),this.path.set(this.serializer.serialize(new cn(i)))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),Hu=(()=>{class t{router;route;tabIndexAttribute;renderer;el;locationStrategy;hrefAttributeValue=m(new Zn("href"),{optional:!0});reactiveHref=Xd(()=>{if(!this.isAnchorElement)return this.hrefAttributeValue;this.reactiveRouterState.path(),this._preserveFragment()&&this.reactiveRouterState.fragment();let e=i=>i==="preserve"||i==="merge";return(e(this._queryParamsHandling())||e(this.options?.defaultQueryParamsHandling))&&this.reactiveRouterState.queryParams(),this.computeHref(this.createUrlTree())});get href(){return ne(this.reactiveHref)}set href(e){this.reactiveHref.set(e)}set target(e){this._target.set(e)}get target(){return ne(this._target)}_target=re(void 0);set queryParams(e){this._queryParams.set(e)}get queryParams(){return ne(this._queryParams)}_queryParams=re(void 0,{equal:()=>!1});set fragment(e){this._fragment.set(e)}get fragment(){return ne(this._fragment)}_fragment=re(void 0);set queryParamsHandling(e){this._queryParamsHandling.set(e)}get queryParamsHandling(){return ne(this._queryParamsHandling)}_queryParamsHandling=re(void 0);set state(e){this._state.set(e)}get state(){return ne(this._state)}_state=re(void 0,{equal:()=>!1});set info(e){this._info.set(e)}get info(){return ne(this._info)}_info=re(void 0,{equal:()=>!1});set relativeTo(e){this._relativeTo.set(e)}get relativeTo(){return ne(this._relativeTo)}_relativeTo=re(void 0);set preserveFragment(e){this._preserveFragment.set(e)}get preserveFragment(){return ne(this._preserveFragment)}_preserveFragment=re(!1);set skipLocationChange(e){this._skipLocationChange.set(e)}get skipLocationChange(){return ne(this._skipLocationChange)}_skipLocationChange=re(!1);set replaceUrl(e){this._replaceUrl.set(e)}get replaceUrl(){return ne(this._replaceUrl)}_replaceUrl=re(!1);browserUrl=br(void 0);scroll=br(void 0);isAnchorElement;onChanges=new k;applicationErrorHandler=m(Kt);options=m(Sr,{optional:!0});reactiveRouterState=m(nF);constructor(e,i,r,o,a,s){this.router=e,this.route=i,this.tabIndexAttribute=r,this.renderer=o,this.el=a,this.locationStrategy=s;let l=a.nativeElement.tagName?.toLowerCase();this.isAnchorElement=l==="a"||l==="area"||!!(typeof customElements=="object"&&customElements.get(l)?.observedAttributes?.includes?.("href"))}setTabIndexIfNotOnNativeEl(e){this.tabIndexAttribute!=null||this.isAnchorElement||this.applyAttributeValue("tabindex",e)}ngOnChanges(e){this.onChanges.next(this)}routerLinkInput=re(null);set routerLink(e){e==null?(this.routerLinkInput.set(null),this.setTabIndexIfNotOnNativeEl(null)):(ti(e)?this.routerLinkInput.set(e):this.routerLinkInput.set(Array.isArray(e)?e:[e]),this.setTabIndexIfNotOnNativeEl("0"))}onClick(e,i,r,o,a){let s=this.urlTree;if(s===null||this.isAnchorElement&&(e!==0||i||r||o||a||typeof this.target=="string"&&this.target!="_self"))return!0;let l=this.browserUrl(),c=this.scroll(),d=g(g({skipLocationChange:this.skipLocationChange,replaceUrl:this.replaceUrl,state:this.state,info:this.info},l!==void 0&&{browserUrl:l}),c!==void 0&&{scroll:c});return this.router.navigateByUrl(s,d)?.catch(u=>{this.applicationErrorHandler(u)}),!this.isAnchorElement}ngOnDestroy(){}applyAttributeValue(e,i){let r=this.renderer,o=this.el.nativeElement;i!==null?r.setAttribute(o,e,i):r.removeAttribute(o,e)}createUrlTree(){let e=this.routerLinkInput();return e===null||!this.router.createUrlTree?null:ti(e)?e:this.router.createUrlTree(e,{relativeTo:this._relativeTo()!==void 0?this._relativeTo():this.route,queryParams:this._queryParams(),fragment:this._fragment(),queryParamsHandling:this._queryParamsHandling(),preserveFragment:this._preserveFragment()})}get urlTree(){return ne(()=>this.createUrlTree())}computeHref(e){return e!==null&&this.locationStrategy?this.locationStrategy?.prepareExternalUrl(this.router.serializeUrl(e))??"":null}static \u0275fac=function(i){return new(i||t)(ye(ri),ye(Li),Is("tabindex"),ye(Ke),ye(K),ye(Xn))};static \u0275dir=L({type:t,selectors:[["","routerLink",""]],hostVars:2,hostBindings:function(i,r){i&1&&se("click",function(a){return r.onClick(a.button,a.ctrlKey,a.shiftKey,a.altKey,a.metaKey)}),i&2&&Se("href",r.reactiveHref(),Ih)("target",r._target())},inputs:{target:"target",queryParams:"queryParams",fragment:"fragment",queryParamsHandling:"queryParamsHandling",state:"state",info:"info",relativeTo:"relativeTo",preserveFragment:[2,"preserveFragment","preserveFragment",ce],skipLocationChange:[2,"skipLocationChange","skipLocationChange",ce],replaceUrl:[2,"replaceUrl","replaceUrl",ce],browserUrl:[1,"browserUrl"],scroll:[1,"scroll"],routerLink:"routerLink"},features:[rt]})}return t})();var pl=class{};var nC=(()=>{class t{router;injector;preloadingStrategy;loader;subscription;constructor(e,i,r,o){this.router=e,this.injector=i,this.preloadingStrategy=r,this.loader=o}setUpPreloading(){this.subscription=this.router.events.pipe(xe(e=>e instanceof _n),Ji(()=>this.preload())).subscribe(()=>{})}preload(){return this.processRoutes(this.injector,this.router.config)}ngOnDestroy(){this.subscription?.unsubscribe()}processRoutes(e,i){let r=[];for(let o of i){o.providers&&!o._injector&&(o._injector=sa(o.providers,e,""));let a=o._injector??e;o._loadedNgModuleFactory&&!o._loadedInjector&&(o._loadedInjector=o._loadedNgModuleFactory.create(a).injector);let s=o._loadedInjector??a;(o.loadChildren&&!o._loadedRoutes&&o.canLoad===void 0||o.loadComponent&&!o._loadedComponent)&&r.push(this.preloadConfig(a,o)),(o.children||o._loadedRoutes)&&r.push(this.processRoutes(s,o.children??o._loadedRoutes))}return Be(r).pipe(Zi())}preloadConfig(e,i){return this.preloadingStrategy.preload(i,()=>{if(e.destroyed)return T(null);let r;i.loadChildren&&i.canLoad===void 0?r=Be(this.loader.loadChildren(e,i)):r=T(null);let o=r.pipe(mt(a=>a===null?T(void 0):(i._loadedRoutes=a.routes,i._loadedInjector=a.injector,i._loadedNgModuleFactory=a.factory,this.processRoutes(a.injector??e,a.routes))));if(i.loadComponent&&!i._loadedComponent){let a=this.loader.loadComponent(e,i);return Be([o,a]).pipe(Zi())}else return o})}static \u0275fac=function(i){return new(i||t)(E(ri),E(Xe),E(pl),E(Vu))};static \u0275prov=O({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),iC=new y(""),iF=(()=>{class t{options;routerEventsSubscription;scrollEventsSubscription;lastId=0;lastSource=ga;restoredId=0;store={};isHydrating=m(wh,{optional:!0})??!1;urlSerializer=m(xr);zone=m(I);viewportScroller=m(_g);transitions=m(Bu);constructor(e){this.options=e,this.options.scrollPositionRestoration||="disabled",this.options.anchorScrolling||="disabled",this.isHydrating&&m(kt).whenStable().then(()=>{this.isHydrating=!1})}init(){this.options.scrollPositionRestoration!=="disabled"&&this.viewportScroller.setHistoryScrollRestoration("manual"),this.routerEventsSubscription=this.createScrollEvents(),this.scrollEventsSubscription=this.consumeScrollEvents()}createScrollEvents(){return this.transitions.events.subscribe(e=>{e instanceof wr?(this.store[this.lastId]=this.viewportScroller.getScrollPosition(),this.lastSource=e.navigationTrigger,this.restoredId=e.restoredState?e.restoredState.navigationId:0):e instanceof _n?(this.lastId=e.id,this.scheduleScrollEvent(e,this.urlSerializer.parse(e.urlAfterRedirects).fragment)):e instanceof ii&&e.code===ya.IgnoredSameUrlNavigation&&(this.lastSource=void 0,this.restoredId=0,this.scheduleScrollEvent(e,this.urlSerializer.parse(e.url).fragment))})}consumeScrollEvents(){return this.transitions.events.subscribe(e=>{if(!(e instanceof _a)||e.scrollBehavior==="manual")return;let i={behavior:"instant"};e.position?this.options.scrollPositionRestoration==="top"?this.viewportScroller.scrollToPosition([0,0],i):this.options.scrollPositionRestoration==="enabled"&&this.viewportScroller.scrollToPosition(e.position,i):e.anchor&&this.options.anchorScrolling==="enabled"?this.viewportScroller.scrollToAnchor(e.anchor):this.options.scrollPositionRestoration!=="disabled"&&this.viewportScroller.scrollToPosition([0,0])})}scheduleScrollEvent(e,i){if(this.isHydrating)return;let r=ne(this.transitions.currentNavigation)?.extras.scroll;this.zone.runOutsideAngular(()=>De(this,null,function*(){yield new Promise(o=>{setTimeout(o),typeof requestAnimationFrame<"u"&&requestAnimationFrame(o)}),this.zone.run(()=>{this.transitions.events.next(new _a(e,this.lastSource==="popstate"?this.store[this.restoredId]:null,i,r))})}))}ngOnDestroy(){this.routerEventsSubscription?.unsubscribe(),this.scrollEventsSubscription?.unsubscribe()}static \u0275fac=function(i){Os()};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();function rF(){return m(ri).routerState.root}function hl(t,n){return{\u0275kind:t,\u0275providers:n}}function oF(){let t=m(fe);return n=>{let e=t.get(kt);if(n!==e.components[0])return;let i=t.get(ri),r=t.get(rC);t.get(mb)===1&&i.initialNavigation(),t.get(sC,null,{optional:!0})?.setUpPreloading(),t.get(iC,null,{optional:!0})?.init(),i.resetRootComponentType(e.componentTypes[0]),r.closed||(r.next(),r.complete(),r.unsubscribe())}}var rC=new y("",{factory:()=>new k}),mb=new y("",{factory:()=>1});function oC(){let t=[{provide:Md,useValue:!0},{provide:mb,useValue:0},la(()=>{let n=m(Xe);return n.get(mg,Promise.resolve()).then(()=>{if(!n.destroyed)return new Promise(i=>{let r=n.get(ri),o=n.get(rC);Uu(r,()=>{i(!0)}),n.get(Bu).afterPreactivation=()=>(i(!0),o.closed?T(void 0):o),r.initialNavigation()})})})];return hl(2,t)}function aC(){let t=[la(()=>{m(ri).setUpLocationChangeListener()}),{provide:mb,useValue:2}];return hl(3,t)}var sC=new y("");function lC(t){return hl(0,[{provide:sC,useExisting:nC},{provide:pl,useExisting:t}])}function cC(t={}){return hl(8,[{provide:ml,useFactory:()=>new RS(t,m(ab,{optional:!0}))}])}function dC(t){on("NgRouterViewTransitions");let n=[{provide:lb,useValue:XS},{provide:cb,useValue:g({skipNextTransition:!!t?.skipInitialTransition},t)}];return hl(9,n)}var uC=[vr,{provide:xr,useClass:Pi},ri,_r,{provide:Li,useFactory:rF},Vu],$u=(()=>{class t{constructor(){}static forRoot(e,i){return{ngModule:t,providers:[uC,[],{provide:Ea,multi:!0,useValue:e},[],i?.errorHandler?{provide:db,useValue:i.errorHandler}:[],{provide:Sr,useValue:i||{}},i?.useHash?sF():lF(),aF(),i?.preloadingStrategy?lC(i.preloadingStrategy).\u0275providers:[],i?.initialNavigation?cF(i):[],i?.bindToComponentInputs?cC(typeof i.bindToComponentInputs=="object"?i.bindToComponentInputs:{}).\u0275providers:[],i?.enableViewTransitions?dC().\u0275providers:[],dF()]}}static forChild(e){return{ngModule:t,providers:[{provide:Ea,multi:!0,useValue:e}]}}static \u0275fac=function(i){return new(i||t)};static \u0275mod=te({type:t});static \u0275inj=ee({})}return t})();function aF(){return{provide:iC,useFactory:()=>{let t=m(_g),n=m(Sr);return n.scrollOffset&&t.setOffset(n.scrollOffset),new iF(n)}}}function sF(){return{provide:Xn,useClass:hg}}function lF(){return{provide:Xn,useClass:iu}}function cF(t){return[t.initialNavigation==="disabled"?aC().\u0275providers:[],t.initialNavigation==="enabledBlocking"?oC().\u0275providers:[]]}var ub=new y("");function dF(){return[{provide:ub,useFactory:oF},{provide:Ls,multi:!0,useExisting:ub}]}var _C=(()=>{class t{_renderer;_elementRef;onChange=e=>{};onTouched=()=>{};constructor(e,i){this._renderer=e,this._elementRef=i}setProperty(e,i){this._renderer.setProperty(this._elementRef.nativeElement,e,i)}registerOnTouched(e){this.onTouched=e}registerOnChange(e){this.onChange=e}setDisabledState(e){this.setProperty("disabled",e)}static \u0275fac=function(i){return new(i||t)(ye(Ke),ye(K))};static \u0275dir=L({type:t})}return t})(),wC=(()=>{class t extends _C{static \u0275fac=(()=>{let e;return function(r){return(e||(e=st(t)))(r||t)}})();static \u0275dir=L({type:t,features:[_e]})}return t})(),vo=new y("");var uF={provide:vo,useExisting:ft(()=>tm),multi:!0};function mF(){let t=ln()?ln().getUserAgent():"";return/android (\d+)/.test(t.toLowerCase())}var fF=new y(""),tm=(()=>{class t extends _C{_compositionMode;_composing=!1;constructor(e,i,r){super(e,i),this._compositionMode=r,this._compositionMode==null&&(this._compositionMode=!mF())}writeValue(e){let i=e??"";this.setProperty("value",i)}_handleInput(e){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(e)}_compositionStart(){this._composing=!0}_compositionEnd(e){this._composing=!1,this._compositionMode&&this.onChange(e)}static \u0275fac=function(i){return new(i||t)(ye(Ke),ye(K),ye(fF,8))};static \u0275dir=L({type:t,selectors:[["input","formControlName","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControlName","",3,"ngNoCva",""],["input","formControl","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControl","",3,"ngNoCva",""],["input","ngModel","",3,"type","checkbox",3,"ngNoCva",""],["textarea","ngModel","",3,"ngNoCva",""],["","ngDefaultControl",""]],hostBindings:function(i,r){i&1&&se("input",function(a){return r._handleInput(a.target.value)})("blur",function(){return r.onTouched()})("compositionstart",function(){return r._compositionStart()})("compositionend",function(a){return r._compositionEnd(a.target.value)})},standalone:!1,features:[Fe([uF]),_e]})}return t})();function gb(t){return t==null||bb(t)===0}function bb(t){return t==null?null:Array.isArray(t)||typeof t=="string"?t.length:t instanceof Set?t.size:null}var Dr=new y(""),vb=new y(""),pF=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,wl=class{static min(n){return xC(n)}static max(n){return SC(n)}static required(n){return CC(n)}static requiredTrue(n){return hF(n)}static email(n){return gF(n)}static minLength(n){return bF(n)}static maxLength(n){return vF(n)}static pattern(n){return yF(n)}static nullValidator(n){return Wu()}static compose(n){return MC(n)}static composeAsync(n){return TC(n)}};function xC(t){return n=>{if(n.value==null||t==null)return null;let e=parseFloat(n.value);return!isNaN(e)&&e<t?{min:{min:t,actual:n.value}}:null}}function SC(t){return n=>{if(n.value==null||t==null)return null;let e=parseFloat(n.value);return!isNaN(e)&&e>t?{max:{max:t,actual:n.value}}:null}}function CC(t){return gb(t.value)?{required:!0}:null}function hF(t){return t.value===!0?null:{required:!0}}function gF(t){return gb(t.value)||pF.test(t.value)?null:{email:!0}}function bF(t){return n=>{let e=n.value?.length??bb(n.value);return e===null||e===0?null:e<t?{minlength:{requiredLength:t,actualLength:e}}:null}}function vF(t){return n=>{let e=n.value?.length??bb(n.value);return e!==null&&e>t?{maxlength:{requiredLength:t,actualLength:e}}:null}}function yF(t){if(!t)return Wu;let n,e;return typeof t=="string"?(e="",t.charAt(0)!=="^"&&(e+="^"),e+=t,t.charAt(t.length-1)!=="$"&&(e+="$"),n=new RegExp(e)):(e=t.toString(),n=t),i=>{if(gb(i.value))return null;let r=i.value;return n.test(r)?null:{pattern:{requiredPattern:e,actualValue:r}}}}function Wu(t){return null}function EC(t){return t!=null}function DC(t){return Yn(t)?Be(t):t}function NC(t){let n={};return t.forEach(e=>{n=e!=null?g(g({},n),e):n}),Object.keys(n).length===0?null:n}function IC(t,n){return n.map(e=>e(t))}function _F(t){return!t.validate}function kC(t){return t.map(n=>_F(n)?n:e=>n.validate(e))}function MC(t){if(!t)return null;let n=t.filter(EC);return n.length==0?null:function(e){return NC(IC(e,n))}}function yb(t){return t!=null?MC(kC(t)):null}function TC(t){if(!t)return null;let n=t.filter(EC);return n.length==0?null:function(e){let i=IC(e,n).map(DC);return Ya(i).pipe(j(NC))}}function _b(t){return t!=null?TC(kC(t)):null}function mC(t,n){return t===null?[n]:Array.isArray(t)?[...t,n]:[t,n]}function AC(t){return t._rawValidators}function RC(t){return t._rawAsyncValidators}function fb(t){return t?Array.isArray(t)?t:[t]:[]}function qu(t,n){return Array.isArray(t)?t.includes(n):t===n}function fC(t,n){let e=fb(n);return fb(t).forEach(r=>{qu(e,r)||e.push(r)}),e}function pC(t,n){return fb(n).filter(e=>!qu(t,e))}var Ku=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(n){this._rawValidators=n||[],this._composedValidatorFn=yb(this._rawValidators)}_setAsyncValidators(n){this._rawAsyncValidators=n||[],this._composedAsyncValidatorFn=_b(this._rawAsyncValidators)}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(n){this._onDestroyCallbacks.push(n)}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(n=>n()),this._onDestroyCallbacks=[]}reset(n=void 0){this.control?.reset(n)}hasError(n,e){return this.control?this.control.hasError(n,e):!1}getError(n,e){return this.control?this.control.getError(n,e):null}},bo=class extends Ku{name;get formDirective(){return null}get path(){return null}};var gl="VALID",Gu="INVALID",Da="PENDING",bl="DISABLED",Cr=class{},Qu=class extends Cr{value;source;constructor(n,e){super(),this.value=n,this.source=e}},yl=class extends Cr{pristine;source;constructor(n,e){super(),this.pristine=n,this.source=e}},_l=class extends Cr{touched;source;constructor(n,e){super(),this.touched=n,this.source=e}},Na=class extends Cr{status;source;constructor(n,e){super(),this.status=n,this.source=e}},Yu=class extends Cr{source;constructor(n){super(),this.source=n}},xl=class extends Cr{source;constructor(n){super(),this.source=n}};function OC(t){return(nm(t)?t.validators:t)||null}function wF(t){return Array.isArray(t)?yb(t):t||null}function FC(t,n){return(nm(n)?n.asyncValidators:t)||null}function xF(t){return Array.isArray(t)?_b(t):t||null}function nm(t){return t!=null&&!Array.isArray(t)&&typeof t=="object"}function SF(t,n,e){let i=t.controls;if(!(n?Object.keys(i):i).length)throw new b(1e3,"");if(!PC(i,e))throw new b(1001,"")}function CF(t,n,e){t._forEachChild((i,r)=>{if(e[r]===void 0)throw new b(-1002,"")})}var EF=Symbol();var Zu=class{_pendingDirty=!1;_hasOwnPendingAsyncValidator=null;_pendingTouched=!1;_onCollectionChange=()=>{};_updateOn;_hasRequired=re(!1);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(n,e){this[EF]=!0,this._assignValidators(n),this._assignAsyncValidators(e)}get validator(){return this._composedValidatorFn}set validator(n){this._rawValidators=this._composedValidatorFn=n,this._updateHasRequiredValidator()}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(n){this._rawAsyncValidators=this._composedAsyncValidatorFn=n}get parent(){return this._parent}get status(){return ne(this.statusReactive)}set status(n){ne(()=>this.statusReactive.set(n))}_status=Ot(()=>this.statusReactive());statusReactive=re(void 0);get valid(){return this.status===gl}get invalid(){return this.status===Gu}get pending(){return this.status===Da}get disabled(){return this.status===bl}get enabled(){return this.status!==bl}get errors(){return ne(this.errorsReactive)}set errors(n){ne(()=>this.errorsReactive.set(n))}_errors=Ot(()=>this.errorsReactive());errorsReactive=re(null);get pristine(){return ne(this.pristineReactive)}set pristine(n){ne(()=>this.pristineReactive.set(n))}_pristine=Ot(()=>this.pristineReactive());pristineReactive=re(!0);get dirty(){return!this.pristine}get touched(){return ne(this.touchedReactive)}set touched(n){ne(()=>this.touchedReactive.set(n))}_touched=Ot(()=>this.touchedReactive());touchedReactive=re(!1);get untouched(){return!this.touched}_events=new k;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:"change"}setValidators(n){this._assignValidators(n)}setAsyncValidators(n){this._assignAsyncValidators(n)}addValidators(n){this.setValidators(fC(n,this._rawValidators))}addAsyncValidators(n){this.setAsyncValidators(fC(n,this._rawAsyncValidators))}removeValidators(n){this.setValidators(pC(n,this._rawValidators))}removeAsyncValidators(n){this.setAsyncValidators(pC(n,this._rawAsyncValidators))}hasValidator(n){return qu(this._rawValidators,n)}hasAsyncValidator(n){return qu(this._rawAsyncValidators,n)}clearValidators(){this.validator=null}clearAsyncValidators(){this.asyncValidator=null}markAsTouched(n={}){let e=this.touched===!1;this.touched=!0;let i=n.sourceControl??this;n.onlySelf||this._parent?.markAsTouched(G(g({},n),{sourceControl:i})),e&&n.emitEvent!==!1&&this._events.next(new _l(!0,i))}markAllAsDirty(n={}){this.markAsDirty({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsDirty(n))}markAllAsTouched(n={}){this.markAsTouched({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsTouched(n))}markAsUntouched(n={}){let e=this.touched===!0;this.touched=!1,this._pendingTouched=!1;let i=n.sourceControl??this;this._forEachChild(r=>{r.markAsUntouched({onlySelf:!0,emitEvent:n.emitEvent,sourceControl:i})}),n.onlySelf||this._parent?._updateTouched(n,i),e&&n.emitEvent!==!1&&this._events.next(new _l(!1,i))}markAsDirty(n={}){let e=this.pristine===!0;this.pristine=!1;let i=n.sourceControl??this;n.onlySelf||this._parent?.markAsDirty(G(g({},n),{sourceControl:i})),e&&n.emitEvent!==!1&&this._events.next(new yl(!1,i))}markAsPristine(n={}){let e=this.pristine===!1;this.pristine=!0,this._pendingDirty=!1;let i=n.sourceControl??this;this._forEachChild(r=>{r.markAsPristine({onlySelf:!0,emitEvent:n.emitEvent})}),n.onlySelf||this._parent?._updatePristine(n,i),e&&n.emitEvent!==!1&&this._events.next(new yl(!0,i))}markAsPending(n={}){this.status=Da;let e=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new Na(this.status,e)),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.markAsPending(G(g({},n),{sourceControl:e}))}disable(n={}){let e=this._parentMarkedDirty(n.onlySelf);this.status=bl,this.errors=null,this._forEachChild(r=>{r.disable(G(g({},n),{onlySelf:!0}))}),this._updateValue();let i=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new Qu(this.value,i)),this._events.next(new Na(this.status,i)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(G(g({},n),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(r=>r(!0))}enable(n={}){let e=this._parentMarkedDirty(n.onlySelf);this.status=gl,this._forEachChild(i=>{i.enable(G(g({},n),{onlySelf:!0}))}),this.updateValueAndValidity({onlySelf:!0,emitEvent:n.emitEvent}),this._updateAncestors(G(g({},n),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(i=>i(!1))}_updateAncestors(n,e){n.onlySelf||(this._parent?.updateValueAndValidity(n),n.skipPristineCheck||this._parent?._updatePristine({},e),this._parent?._updateTouched({},e))}setParent(n){this._parent=n}getRawValue(){return this.value}updateValueAndValidity(n={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let i=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===gl||this.status===Da)&&this._runAsyncValidator(i,n.emitEvent)}let e=n.sourceControl??this;n.emitEvent!==!1&&(this._events.next(new Qu(this.value,e)),this._events.next(new Na(this.status,e)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.updateValueAndValidity(G(g({},n),{sourceControl:e}))}_updateTreeValidity(n={emitEvent:!0}){this._forEachChild(e=>e._updateTreeValidity(n)),this.updateValueAndValidity({onlySelf:!0,emitEvent:n.emitEvent})}_setInitialStatus(){this.status=this._allControlsDisabled()?bl:gl}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(n,e){if(this.asyncValidator){this.status=Da,this._hasOwnPendingAsyncValidator={emitEvent:e!==!1,shouldHaveEmitted:n!==!1};let i=DC(this.asyncValidator(this));this._asyncValidationSubscription=i.subscribe(r=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(r,{emitEvent:e,shouldHaveEmitted:n})})}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let n=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??!1;return this._hasOwnPendingAsyncValidator=null,n}return!1}setErrors(n,e={}){this.errors=n,this._updateControlsErrors(e.emitEvent!==!1,this,e.shouldHaveEmitted)}get(n){let e=n;return e==null||(Array.isArray(e)||(e=e.split(".")),e.length===0)?null:e.reduce((i,r)=>i&&i._find(r),this)}getError(n,e){let i=e?this.get(e):this;return i?.errors?i.errors[n]:null}hasError(n,e){return!!this.getError(n,e)}get root(){let n=this;for(;n._parent;)n=n._parent;return n}_updateControlsErrors(n,e,i){this.status=this._calculateStatus(),n&&this.statusChanges.emit(this.status),(n||i)&&this._events.next(new Na(this.status,e)),this._parent&&this._parent._updateControlsErrors(n,e,i)}_initObservables(){this.valueChanges=new ae,this.statusChanges=new ae}_calculateStatus(){return this._allControlsDisabled()?bl:this.errors?Gu:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(Da)?Da:this._anyControlsHaveStatus(Gu)?Gu:gl}_anyControlsHaveStatus(n){return this._anyControls(e=>e.status===n)}_anyControlsDirty(){return this._anyControls(n=>n.dirty)}_anyControlsTouched(){return this._anyControls(n=>n.touched)}_updatePristine(n,e){let i=!this._anyControlsDirty(),r=this.pristine!==i;this.pristine=i,n.onlySelf||this._parent?._updatePristine(n,e),r&&this._events.next(new yl(this.pristine,e))}_updateTouched(n={},e){this.touched=this._anyControlsTouched(),this._events.next(new _l(this.touched,e)),n.onlySelf||this._parent?._updateTouched(n,e)}_onDisabledChange=[];_registerOnCollectionChange(n){this._onCollectionChange=n}_setUpdateStrategy(n){nm(n)&&n.updateOn!=null&&(this._updateOn=n.updateOn)}_parentMarkedDirty(n){return!n&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(n){return null}_assignValidators(n){this._rawValidators=Array.isArray(n)?n.slice():n,this._composedValidatorFn=wF(this._rawValidators),this._updateHasRequiredValidator()}_assignAsyncValidators(n){this._rawAsyncValidators=Array.isArray(n)?n.slice():n,this._composedAsyncValidatorFn=xF(this._rawAsyncValidators)}_updateHasRequiredValidator(){ne(()=>this._hasRequired.set(this.hasValidator(wl.required)))}};function PC(t,n){return Object.hasOwn(t,n)}function DF(t){return t.tagName==="INPUT"||t.tagName==="SELECT"||t.tagName==="TEXTAREA"}function NF(t,n,e,i){switch(e){case"name":t.setAttribute(n,e,i);break;case"disabled":case"readonly":case"required":i?t.setAttribute(n,e,""):t.removeAttribute(n,e);break;case"max":case"min":case"minLength":case"maxLength":i!==void 0?t.setAttribute(n,e,i.toString()):t.removeAttribute(n,e);break}}var pb=class{kind;context;control;message;constructor({kind:n,context:e,control:i}){this.kind=n,this.context=e,this.control=i}},IF=new y(""),im=new y("",{factory:()=>wb}),wb="always";function kF(t,n){return[...n.path,t]}function hC(t,n,e=wb){rm(t,n),n.valueAccessor.writeValue(t.value),(t.disabled||e==="always")&&n.valueAccessor.setDisabledState?.(t.disabled),TF(t,n),RF(t,n),AF(t,n),MF(t,n)}function gC(t,n,e=!0){let i=()=>{};n?.valueAccessor?.registerOnChange(i),n?.valueAccessor?.registerOnTouched(i),Ju(t,n),t&&(n._invokeOnDestroyCallbacks(),t._registerOnCollectionChange(()=>{}))}function Xu(t,n){t.forEach(e=>{e.registerOnValidatorChange&&e.registerOnValidatorChange(n)})}function MF(t,n){if(n.valueAccessor.setDisabledState){let e=i=>{n.valueAccessor.setDisabledState(i)};t.registerOnDisabledChange(e),n._registerOnDestroy(()=>{t._unregisterOnDisabledChange(e)})}}function rm(t,n){let e=AC(t);n.validator!==null?t.setValidators(mC(e,n.validator)):typeof e=="function"&&t.setValidators([e]);let i=RC(t);n.asyncValidator!==null?t.setAsyncValidators(mC(i,n.asyncValidator)):typeof i=="function"&&t.setAsyncValidators([i]);let r=()=>t.updateValueAndValidity();Xu(n._rawValidators,r),Xu(n._rawAsyncValidators,r)}function Ju(t,n){let e=!1;if(t!==null){if(n.validator!==null){let r=AC(t);if(Array.isArray(r)&&r.length>0){let o=r.filter(a=>a!==n.validator);o.length!==r.length&&(e=!0,t.setValidators(o))}}if(n.asyncValidator!==null){let r=RC(t);if(Array.isArray(r)&&r.length>0){let o=r.filter(a=>a!==n.asyncValidator);o.length!==r.length&&(e=!0,t.setAsyncValidators(o))}}}let i=()=>{};return Xu(n._rawValidators,i),Xu(n._rawAsyncValidators,i),e}function TF(t,n){n.valueAccessor.registerOnChange(e=>{t._pendingValue=e,t._pendingChange=!0,t._pendingDirty=!0,t.updateOn==="change"&&LC(t,n)})}function AF(t,n){n.valueAccessor.registerOnTouched(()=>{t._pendingTouched=!0,t.updateOn==="blur"&&t._pendingChange&&LC(t,n),t.updateOn!=="submit"&&t.markAsTouched()})}function LC(t,n){t._pendingDirty&&t.markAsDirty(),t.setValue(t._pendingValue,{emitModelToViewChange:!1}),n.viewToModelUpdate(t._pendingValue),t._pendingChange=!1}function RF(t,n){let e=(i,r)=>{n.valueAccessor.writeValue(i),r&&n.viewToModelUpdate(i)};t.registerOnChange(e),n._registerOnDestroy(()=>{t._unregisterOnChange(e)})}function VC(t,n){t==null,rm(t,n)}function OF(t,n){return Ju(t,n)}function FF(t,n){if(!Object.hasOwn(t,"model"))return!1;let e=t.model;return e.isFirstChange()?!0:!Object.is(n,e.currentValue)}function PF(t){return Object.getPrototypeOf(t.constructor)===wC}function jC(t,n){t._syncPendingControls(),n.forEach(e=>{let i=e.control;i.updateOn==="submit"&&i._pendingChange&&(e.viewToModelUpdate(i._pendingValue),i._pendingChange=!1)})}function LF(t,n){if(!n)return null;Array.isArray(n);let e,i,r;return n.forEach(o=>{o.constructor===tm?e=o:PF(o)?i=o:r=o}),r||i||e||null}function VF(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1)}function BC(t){return typeof t=="number"?t:parseFloat(t)}var xb=(()=>{class t{_validator=Wu;_onChange;get _enabled(){return this.enabledReactive()}enabledReactive=re(void 0);ngOnChanges(e){if(this.inputName in e){let i=this.normalizeInput(e[this.inputName].currentValue),r=this.enabled(i);this.enabledReactive.set(r),this._validator=r?this.createValidator(i):Wu,this._onChange?.()}}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._onChange=e}enabled(e){return e!=null}static \u0275fac=function(i){return new(i||t)};static \u0275dir=L({type:t,features:[rt]})}return t})(),jF={provide:Dr,useExisting:ft(()=>Sb),multi:!0},Sb=(()=>{class t extends xb{max;inputName="max";normalizeInput=e=>BC(e);createValidator=e=>SC(e);static \u0275fac=(()=>{let e;return function(r){return(e||(e=st(t)))(r||t)}})();static \u0275dir=L({type:t,selectors:[["input","type","number","max","","formControlName",""],["input","type","number","max","","formControl",""],["input","type","number","max","","ngModel",""]],hostVars:1,hostBindings:function(i,r){i&2&&Se("max",r._enabled?r.max:null)},inputs:{max:"max"},standalone:!1,features:[Fe([jF]),_e]})}return t})(),BF={provide:Dr,useExisting:ft(()=>Cb),multi:!0},Cb=(()=>{class t extends xb{min;inputName="min";normalizeInput=e=>BC(e);createValidator=e=>xC(e);static \u0275fac=(()=>{let e;return function(r){return(e||(e=st(t)))(r||t)}})();static \u0275dir=L({type:t,selectors:[["input","type","number","min","","formControlName",""],["input","type","number","min","","formControl",""],["input","type","number","min","","ngModel",""]],hostVars:1,hostBindings:function(i,r){i&2&&Se("min",r._enabled?r.min:null)},inputs:{min:"min"},standalone:!1,features:[Fe([BF]),_e]})}return t})(),zF={provide:Dr,useExisting:ft(()=>zC),multi:!0};var zC=(()=>{class t extends xb{required;inputName="required";normalizeInput=ce;createValidator=e=>CC;enabled(e){return e}static \u0275fac=(()=>{let e;return function(r){return(e||(e=st(t)))(r||t)}})();static \u0275dir=L({type:t,selectors:[["","required","","formControlName","",3,"type","checkbox"],["","required","","formControl","",3,"type","checkbox"],["","required","","ngModel","",3,"type","checkbox"]],hostVars:1,hostBindings:function(i,r){i&2&&Se("required",r._enabled?"":null)},inputs:{required:"required"},standalone:!1,features:[Fe([zF]),_e]})}return t})();var UF={provide:IF,useFactory:()=>{let t=m(Er,{self:!0});return{setParseErrors:n=>{t.setParseErrorSource(n)},set onReset(n){t.onReset=n}}}},Er=class extends Ku{_parent=null;name=null;valueAccessor=null;isCustomControlBased=!1;customControlHost;userOnReset;resetSubscription;set onReset(n){this.userOnReset=n,this.subscribeToReset(this.control)}subscribeToReset(n){this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,n&&this.userOnReset&&(this.resetSubscription=n.events.subscribe(e=>{if(!(e instanceof xl)||this.control!==n)return;let i=n.value;this.customControlBindings&&this.customControlHost&&(this.discardPendingCustomValue(n),this.customControlBindings.value=i,this.customControlHost.setCustomControlModelInput(i)),this.userOnReset?.(i)}),this.subscription?.add(this.resetSubscription))}isNativeFormElement=!1;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this.isCustomControlBased?null:this._selectedValueAccessor??=LF(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;pendingCustomValue=void 0;hasPendingCustomValue=!1;constructor(n,e,i){if(super(),this.injector=n,this.renderer=e,this.rawValueAccessors=i,i?.length)try{this.valueAccessor=this.selectedValueAccessor}catch(r){}this.injector?.get(qe)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe()})}setupCustomControl(){this.subscription?.unsubscribe();let n=this.control,e=this.injector?.get(Ge);if(!n||!e)return;rm(n,this);let i=e.markForCheck.bind(e);if(this.subscription=new ke,this.subscription.add(()=>this.discardPendingCustomValue(n)),typeof n.registerOnChange=="function"){let r=(o,a)=>{this.discardPendingCustomValue(n),a&&this.viewToModelUpdate(o),i()};n.registerOnChange(r),this.subscription.add(()=>n._unregisterOnChange(r))}this.subscription.add(n.valueChanges.subscribe(i)),this.subscription.add(n.statusChanges.subscribe(i)),this.subscribeToReset(n),this.parseErrorsValidator&&n.addValidators(this.parseErrorsValidator)}ngControlCreate(n){!n.nativeElement.hasAttribute?.("ngNoCva")&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!n.customControl||(this.isCustomControlBased=!0,this.customControlHost=n,this.valueAccessor=null,this._selectedValueAccessor=null,n.listenToCustomControlModel(r=>{let o=this.control;o&&(o._pendingValue=r,o._pendingChange=!0,o._pendingDirty=!0,this.pendingCustomValue=r,this.hasPendingCustomValue=!0,o.updateOn==="change"&&this.updateControlFromCustom(o))}),n.listenToCustomControlOutput("touch",()=>{let r=this.control;r&&(r._pendingTouched=!0,r.updateOn==="blur"&&r._pendingChange&&this.updateControlFromCustom(r),r.updateOn!=="submit"&&r.markAsTouched())}),this.customControlBindings={},this.isNativeFormElement=DF(n.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(r=>r instanceof zC))}updateControlFromCustom(n){let e=n._pendingValue;n._pendingChange=!1,this.clearPendingCustomValue(),this.customControlBindings&&(this.customControlBindings.value=e),n._pendingDirty&&n.markAsDirty(),n.setValue(e,{emitModelToViewChange:!1}),this.viewToModelUpdate(n.value)}discardPendingCustomValue(n){this.hasPendingCustomValue&&(this.customControlBindings&&(this.customControlBindings.value=this.pendingCustomValue),this.clearPendingCustomValue(),n._pendingValue=n.value,n._pendingChange=!1,n._pendingDirty=!1)}clearPendingCustomValue(){this.pendingCustomValue=void 0,this.hasPendingCustomValue=!1}ngControlUpdate(n){if(!this.isCustomControlBased)return;let e=this.control,i=this.customControlBindings;if(!e||!i)return;this.hasPendingCustomValue&&!e._pendingChange&&(i.value=this.pendingCustomValue,this.clearPendingCustomValue()),e._status(),e._errors(),Object.is(i.value,e.value)||(this.discardPendingCustomValue(e),i.value=e.value,n.setCustomControlModelInput(e.value)),this.bindControlProperty(n,i,"touched",e.touched),this.bindControlProperty(n,i,"dirty",e.dirty),this.bindControlProperty(n,i,"valid",e.valid),this.bindControlProperty(n,i,"invalid",e.invalid),this.bindControlProperty(n,i,"pending",e.pending),this.bindControlProperty(n,i,"disabled",e.disabled);let r=this.requiredValidatorViaDi;if(r){let a=this.isRequired;n.setInputOnDirectives("required",a,(s,l)=>l!==r&&s!==a)}else this.bindControlProperty(n,i,"required",this.isRequired);let o=e.errors;if(i.errors!==o){i.errors=o;let a=this._convertErrors(o);n.setInputOnDirectives("errors",a)}}get isRequired(){return(this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??!1}bindControlProperty(n,e,i,r){if(e[i]===r)return;e[i]=r;let o=n.setInputOnDirectives(i,r);this.isNativeFormElement&&!o&&(i==="disabled"||i==="required")&&this.renderer&&NF(this.renderer,n.nativeElement,i,r)}_convertErrors(n){if(n===null)return[];let e=this.control;return Object.entries(n).map(([i,r])=>new pb({context:r,kind:i,control:e}))}setParseErrorSource(n){if(n===void 0)return;let e=null,i=Ot(()=>{let r=n();return r.length===0?null:r.reduce((o,a)=>(o[a.kind]=a,o),{})});this.parseErrorsValidator=()=>(e=ne(i),e),Mn(()=>{let r=i();r!==e&&(e=r,this.control?.updateValueAndValidity({emitEvent:!1}),this.injector?.get(Ge)?.markForCheck())},{injector:this.injector})}removeParseErrorsValidator(n){this.parseErrorsValidator&&(n?.removeValidators(this.parseErrorsValidator),n?.updateValueAndValidity({emitEvent:!1}))}},hb=class{_cd;constructor(n){this._cd=n}get isTouched(){return this._cd?.control?._touched?.(),!!this._cd?.control?.touched}get isUntouched(){return!!this._cd?.control?.untouched}get isPristine(){return this._cd?.control?._pristine?.(),!!this._cd?.control?.pristine}get isDirty(){return!!this._cd?.control?.dirty}get isValid(){return this._cd?.control?._status?.(),!!this._cd?.control?.valid}get isInvalid(){return!!this._cd?.control?.invalid}get isPending(){return!!this._cd?.control?.pending}get isSubmitted(){return this._cd?._submitted?.(),!!this._cd?.submitted}};var UC=(()=>{class t extends hb{constructor(e){super(e)}static \u0275fac=function(i){return new(i||t)(ye(Er,2))};static \u0275dir=L({type:t,selectors:[["","formControlName",""],["","ngModel",""],["","formControl",""]],hostVars:14,hostBindings:function(i,r){i&2&&z("ng-untouched",r.isUntouched)("ng-touched",r.isTouched)("ng-pristine",r.isPristine)("ng-dirty",r.isDirty)("ng-valid",r.isValid)("ng-invalid",r.isInvalid)("ng-pending",r.isPending)},standalone:!1,features:[_e]})}return t})();var em=class extends Zu{constructor(n,e,i){super(OC(e),FC(i,e)),this.controls=n,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator})}controls;registerControl(n,e){let i=this._find(n);return i||(this.controls[n]=e,e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange),e)}addControl(n,e,i={}){this.registerControl(n,e),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange()}removeControl(n,e={}){let i=this._find(n);i&&i._registerOnCollectionChange(()=>{}),delete this.controls[n],this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange()}setControl(n,e,i={}){let r=this._find(n);r&&r._registerOnCollectionChange(()=>{}),delete this.controls[n],e&&this.registerControl(n,e),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange()}contains(n){return this._find(n)?.enabled===!0}setValue(n,e={}){ne(()=>{CF(this,!0,n),Object.keys(n).forEach(i=>{SF(this,!0,i),this.controls[i].setValue(n[i],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e)})}patchValue(n,e={}){n!=null&&(Object.keys(n).forEach(i=>{let r=this._find(i);r&&r.patchValue(n[i],{onlySelf:!0,emitEvent:e.emitEvent})}),this.updateValueAndValidity(e))}reset(n={},e={}){this._forEachChild((i,r)=>{i.reset(n?n[r]:null,G(g({},e),{onlySelf:!0}))}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==!1&&this._events.next(new xl(this))}getRawValue(){return this._reduceChildren({},(n,e,i)=>(n[i]=e.getRawValue(),n))}_syncPendingControls(){let n=this._reduceChildren(!1,(e,i)=>i._syncPendingControls()?!0:e);return n&&this.updateValueAndValidity({onlySelf:!0}),n}_forEachChild(n){Object.keys(this.controls).forEach(e=>{let i=this.controls[e];i&&n(i,e)})}_setUpControls(){this._forEachChild(n=>{n.setParent(this),n._registerOnCollectionChange(this._onCollectionChange)})}_updateValue(){this.value=this._reduceValue()}_anyControls(n){for(let[e,i]of Object.entries(this.controls))if(this.contains(e)&&n(i))return!0;return!1}_reduceValue(){let n={};return this._reduceChildren(n,(e,i,r)=>((i.enabled||this.disabled)&&(e[r]=i.value),e))}_reduceChildren(n,e){let i=n;return this._forEachChild((r,o)=>{i=e(i,r,o)}),i}_allControlsDisabled(){for(let n of Object.keys(this.controls))if(this.controls[n].enabled)return!1;return Object.keys(this.controls).length>0||this.disabled}_find(n){return PC(this.controls,n)?this.controls[n]:null}};var HF={provide:bo,useExisting:ft(()=>Eb)},vl=Promise.resolve(),Eb=(()=>{class t extends bo{callSetDisabledState;get submitted(){return ne(this.submittedReactive)}_submitted=Ot(()=>this.submittedReactive());submittedReactive=re(!1);_directives=new Set;form;ngSubmit=new ae;options;constructor(e,i,r){super(),this.callSetDisabledState=r,this.form=new em({},yb(e),_b(i))}ngAfterViewInit(){this._setUpdateStrategy()}get formDirective(){return this}get control(){return this.form}get path(){return[]}get controls(){return this.form.controls}addControl(e){vl.then(()=>{let i=this._findContainer(e.path);e.control=i.registerControl(e.name,e.control),e._setupWithForm(this.callSetDisabledState),e.control.updateValueAndValidity({emitEvent:!1}),this._directives.add(e)})}getControl(e){return this.form.get(e.path)}removeControl(e){vl.then(()=>{this._findContainer(e.path)?.removeControl(e.name),this._directives.delete(e)})}addFormGroup(e){vl.then(()=>{let i=this._findContainer(e.path),r=new em({});VC(r,e),i.registerControl(e.name,r),r.updateValueAndValidity({emitEvent:!1})})}removeFormGroup(e){vl.then(()=>{this._findContainer(e.path)?.removeControl?.(e.name)})}getFormGroup(e){return this.form.get(e.path)}updateModel(e,i){vl.then(()=>{this.form.get(e.path).setValue(i)})}setValue(e){this.control.setValue(e)}onSubmit(e){return this.submittedReactive.set(!0),jC(this.form,this._directives),this.ngSubmit.emit(e),this.form._events.next(new Yu(this.control)),e?.target?.method==="dialog"}onReset(){this.resetForm()}resetForm(e=void 0){this.form.reset(e),this.submittedReactive.set(!1)}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn)}_findContainer(e){return e.pop(),e.length?this.form.get(e):this.form}static \u0275fac=function(i){return new(i||t)(ye(Dr,10),ye(vb,10),ye(im,8))};static \u0275dir=L({type:t,selectors:[["form",3,"ngNoForm","",3,"formGroup","",3,"formArray",""],["ng-form"],["","ngForm",""]],hostBindings:function(i,r){i&1&&se("submit",function(a){return r.onSubmit(a)})("reset",function(){return r.onReset()})},inputs:{options:[0,"ngFormOptions","options"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[Fe([HF]),_e]})}return t})();function bC(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1)}function vC(t){return typeof t=="object"&&t!==null&&Object.keys(t).length===2&&"value"in t&&"disabled"in t}var HC=class extends Zu{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=!1;constructor(n=null,e,i){super(OC(e),FC(i,e)),this._applyFormState(n),this._setUpdateStrategy(e),this._initObservables(),this.updateValueAndValidity({onlySelf:!0,emitEvent:!!this.asyncValidator}),nm(e)&&(e.nonNullable||e.initialValueIsDefault)&&(vC(n)?this.defaultValue=n.value:this.defaultValue=n)}setValue(n,e={}){ne(()=>{this.value=this._pendingValue=n,this._onChange.length&&e.emitModelToViewChange!==!1&&this._onChange.forEach(i=>i(this.value,e.emitViewToModelChange!==!1)),this.updateValueAndValidity(e)})}patchValue(n,e={}){this.setValue(n,e)}reset(n=this.defaultValue,e={}){this._applyFormState(n),this.markAsPristine(e),this.markAsUntouched(e),this.setValue(this.value,e),e.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=!1,e?.emitEvent!==!1&&this._events.next(new xl(this))}_updateValue(){}_anyControls(n){return!1}_allControlsDisabled(){return this.disabled}registerOnChange(n){this._onChange.push(n)}_unregisterOnChange(n){bC(this._onChange,n)}registerOnDisabledChange(n){this._onDisabledChange.push(n)}_unregisterOnDisabledChange(n){bC(this._onDisabledChange,n)}_forEachChild(n){}_syncPendingControls(){return this.updateOn==="submit"&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:!0,emitModelToViewChange:!1}),!0):!1}_applyFormState(n){vC(n)?(this.value=this._pendingValue=n.value,n.disabled?this.disable({onlySelf:!0,emitEvent:!1}):this.enable({onlySelf:!0,emitEvent:!1})):this.value=this._pendingValue=n}};var $F=t=>t instanceof HC;var GF=(()=>{class t extends bo{callSetDisabledState;get submitted(){return ne(this._submittedReactive)}set submitted(e){this._submittedReactive.set(e)}_submitted=Ot(()=>this._submittedReactive());_submittedReactive=re(!1);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(e,i,r){super(),this.callSetDisabledState=r,this._setValidators(e),this._setAsyncValidators(i)}ngOnChanges(e){this.onChanges(e)}ngOnDestroy(){this.onDestroy()}onChanges(e){if(!this.form)throw new b(1052,!1);Object.hasOwn(e,"form")&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form)}onDestroy(){this.form&&(Ju(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}))}get formDirective(){return this}get path(){return[]}addControl(e){let i=this.form.get(e.path);if(!i)throw new b(-1055,!1);return e._setupWithForm(i,this.callSetDisabledState),i.updateValueAndValidity({emitEvent:!1}),this.directives.push(e),i}getControl(e){return this.form.get(e.path)}removeControl(e){gC(e.control||null,e,!1),VF(this.directives,e)}addFormGroup(e){this._setUpFormContainer(e)}removeFormGroup(e){this._cleanUpFormContainer(e)}getFormGroup(e){return this.form.get(e.path)}getFormArray(e){return this.form.get(e.path)}addFormArray(e){this._setUpFormContainer(e)}removeFormArray(e){this._cleanUpFormContainer(e)}updateModel(e,i){this.form.get(e.path).setValue(i)}onReset(){this.resetForm()}resetForm(e=void 0,i={}){this.form.reset(e,i),this._submittedReactive.set(!1)}onSubmit(e){return this.submitted=!0,jC(this.form,this.directives),this.ngSubmit.emit(e),this.form._events.next(new Yu(this.control)),e?.target?.method==="dialog"}_updateDomValue(){this.directives.forEach(e=>{let i=e.control,r=this.form.get(e.path);i!==r&&(gC(i||null,e),$F(r)&&e._setupWithForm(r,this.callSetDisabledState))}),this.form._updateTreeValidity({emitEvent:!1})}_setUpFormContainer(e){let i=this.form.get(e.path);VC(i,e),i.updateValueAndValidity({emitEvent:!1})}_cleanUpFormContainer(e){let i=this.form?.get(e.path);i&&OF(i,e)&&i.updateValueAndValidity({emitEvent:!1})}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{})}_updateValidators(){rm(this.form,this),this._oldForm&&Ju(this._oldForm,this)}static \u0275fac=function(i){return new(i||t)(ye(Dr,10),ye(vb,10),ye(im,8))};static \u0275dir=L({type:t,features:[_e,rt]})}return t})(),WF={provide:bo,useExisting:ft(()=>Db)},Db=(()=>{class t extends GF{form=null;ngSubmit=new ae;get control(){return this.form}static \u0275fac=(()=>{let e;return function(r){return(e||(e=st(t)))(r||t)}})();static \u0275dir=L({type:t,selectors:[["","formGroup",""]],hostBindings:function(i,r){i&1&&se("submit",function(a){return r.onSubmit(a)})("reset",function(){return r.onReset()})},inputs:{form:[0,"formGroup","form"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:!1,features:[Fe([WF]),_e]})}return t})(),qF={provide:Er,useExisting:ft(()=>Nb)},yC=Promise.resolve(),Nb=(()=>{class t extends Er{_changeDetectorRef;callSetDisabledState;control=new HC;static ngAcceptInputType_isDisabled;_registered=!1;_ngModelInjector;viewModel;name="";isDisabled;model;options;update=new ae;constructor(e,i,r,o,a,s,l,c){super(l,c,o),this._changeDetectorRef=a,this.callSetDisabledState=s,this._parent=e,this._setValidators(i),this._setAsyncValidators(r)}ngOnChanges(e){if(this._registered,this._checkForErrors(),!this._registered||"name"in e){if(this._registered&&(this._checkName(),this.formDirective)){let i=e.name.previousValue;this.formDirective.removeControl({name:i,path:this._getPath(i)})}this._setUpControl()}"isDisabled"in e&&this._updateDisabled(e),FF(e,this.viewModel)&&(this._updateValue(this.model),this.viewModel=this.model)}ngOnDestroy(){this.formDirective?.removeControl(this)}\u0275ngControlCreate(e){super.ngControlCreate(e)}\u0275ngControlUpdate(e){super.ngControlUpdate(e)}get path(){return this._getPath(this.name)}get formDirective(){return this._parent?this._parent.formDirective:null}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e)}_setUpControl(){this._setUpdateStrategy(),this._isStandalone()?this._setUpStandalone():this.formDirective.addControl(this),this._registered=!0}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.control._updateOn=this.options.updateOn)}_isStandalone(){return!this._parent||!!(this.options&&this.options.standalone)}_setUpStandalone(){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,hC(this.control,this,this.callSetDisabledState)),this.control.updateValueAndValidity({emitEvent:!1})}_setupWithForm(e){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,hC(this.control,this,e))}_checkForErrors(){this._checkName()}_checkName(){this.options&&this.options.name&&(this.name=this.options.name),!this._isStandalone()&&this.name}_updateValue(e){yC.then(()=>{this.control.setValue(e,{emitViewToModelChange:!1}),this._changeDetectorRef?.markForCheck()})}_updateDisabled(e){let i=e.isDisabled.currentValue,r=i!==0&&ce(i);yC.then(()=>{r&&!this.control.disabled?this.control.disable():!r&&this.control.disabled&&this.control.enable(),this._changeDetectorRef?.markForCheck()})}_getPath(e){return this._parent?kF(e,this._parent):[e]}static \u0275fac=function(i){return new(i||t)(ye(bo,9),ye(Dr,10),ye(vb,10),ye(vo,10),ye(Ge,8),ye(im,8),ye(fe,8),ye(Ke,8))};static \u0275dir=L({type:t,selectors:[["","ngModel","",3,"formControlName","",3,"formControl",""]],inputs:{name:"name",isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"],options:[0,"ngModelOptions","options"]},outputs:{update:"ngModelChange"},exportAs:["ngModel"],standalone:!1,features:[Fe([qF,UF]),_e,rt,Zh(null)]})}return t})();var KF={provide:vo,useExisting:ft(()=>Ib),multi:!0},Ib=(()=>{class t extends wC{writeValue(e){let i=e??"";this.setProperty("value",i)}registerOnChange(e){this.onChange=i=>{e(i==""?null:parseFloat(i))}}static \u0275fac=(()=>{let e;return function(r){return(e||(e=st(t)))(r||t)}})();static \u0275dir=L({type:t,selectors:[["input","type","number","formControlName","",3,"ngNoCva",""],["input","type","number","formControl","",3,"ngNoCva",""],["input","type","number","ngModel","",3,"ngNoCva",""]],hostBindings:function(i,r){i&1&&se("input",function(a){return r.onChange(a.target.value)})("blur",function(){return r.onTouched()})},standalone:!1,features:[Fe([KF]),_e]})}return t})();var QF=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=te({type:t});static \u0275inj=ee({})}return t})();var om=(()=>{class t{static withConfig(e){return{ngModule:t,providers:[{provide:im,useValue:e.callSetDisabledState??wb}]}}static \u0275fac=function(i){return new(i||t)};static \u0275mod=te({type:t});static \u0275inj=ee({imports:[QF]})}return t})();function Sl(t){return t.buttons===0||t.detail===0}function Cl(t){let n=t.touches&&t.touches[0]||t.changedTouches&&t.changedTouches[0];return!!n&&n.identifier===-1&&(n.radiusX==null||n.radiusX===1)&&(n.radiusY==null||n.radiusY===1)}var kb;function $C(){if(kb==null){let t=typeof document<"u"?document.head:null;kb=!!(t&&(t.createShadowRoot||t.attachShadow))}return kb}function Mb(t){if($C()){let n=t.getRootNode?t.getRootNode():null;if(typeof ShadowRoot<"u"&&ShadowRoot&&n instanceof ShadowRoot)return n}return null}function Ln(t){if(t.composedPath)try{return t.composedPath()[0]}catch(n){}return t.target}var Tb;try{Tb=typeof Intl<"u"&&Intl.v8BreakIterator}catch(t){Tb=!1}var Ve=(()=>{class t{_platformId=m(no);isBrowser=this._platformId?P0(this._platformId):typeof document=="object"&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||Tb)&&typeof CSS<"u"&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!("MSStream"in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var El;function GC(){if(El==null&&typeof window<"u")try{window.addEventListener("test",null,Object.defineProperty({},"passive",{get:()=>El=!0}))}finally{El=El||!1}return El}function Ia(t){return GC()?t:!!t.capture}function zt(t){return t instanceof K?t.nativeElement:t}var WC=new y("cdk-input-modality-detector-options"),qC={ignoreKeys:[18,17,224,91,16]},KC=650,Ab={passive:!0,capture:!0},QC=(()=>{class t{_platform=m(Ve);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new We(null);_options;_lastTouchMs=0;_onKeydown=e=>{this._options?.ignoreKeys?.some(i=>i===e.keyCode)||(this._modality.next("keyboard"),this._mostRecentTarget=Ln(e))};_onMousedown=e=>{Date.now()-this._lastTouchMs<KC||(this._modality.next(Sl(e)?"keyboard":"mouse"),this._mostRecentTarget=Ln(e))};_onTouchstart=e=>{if(Cl(e)){this._modality.next("keyboard");return}this._lastTouchMs=Date.now(),this._modality.next("touch"),this._mostRecentTarget=Ln(e)};constructor(){let e=m(I),i=m(Z),r=m(WC,{optional:!0});if(this._options=g(g({},qC),r),this.modalityDetected=this._modality.pipe(wf(1)),this.modalityChanged=this.modalityDetected.pipe(zr()),this._platform.isBrowser){let o=m(St).createRenderer(null,null);this._listenerCleanups=e.runOutsideAngular(()=>[o.listen(i,"keydown",this._onKeydown,Ab),o.listen(i,"mousedown",this._onMousedown,Ab),o.listen(i,"touchstart",this._onTouchstart,Ab)])}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(e=>e())}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),Dl=(function(t){return t[t.IMMEDIATE=0]="IMMEDIATE",t[t.EVENTUAL=1]="EVENTUAL",t})(Dl||{}),YC=new y("cdk-focus-monitor-default-options"),am=Ia({passive:!0,capture:!0}),ji=(()=>{class t{_ngZone=m(I);_platform=m(Ve);_inputModalityDetector=m(QC);_origin=null;_lastFocusOrigin=null;_windowFocused=!1;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=!1;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=!0,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=!1)};_document=m(Z);_stopInputModalityDetector=new k;constructor(){let e=m(YC,{optional:!0});this._detectionMode=e?.detectionMode||Dl.IMMEDIATE}_rootNodeFocusAndBlurListener=e=>{let i=Ln(e);for(let r=i;r;r=r.parentElement)e.type==="focus"?this._onFocus(e,r):this._onBlur(e,r)};monitor(e,i=!1){let r=zt(e);if(!this._platform.isBrowser||r.nodeType!==1)return T();let o=Mb(r)||this._document,a=this._elementInfo.get(r);if(a)return i&&(a.checkChildren=!0),a.subject;let s={checkChildren:i,subject:new k,rootNode:o};return this._elementInfo.set(r,s),this._registerGlobalListeners(s),s.subject}stopMonitoring(e){let i=zt(e),r=this._elementInfo.get(i);r&&(r.subject.complete(),this._setClasses(i),this._elementInfo.delete(i),this._removeGlobalListeners(r))}focusVia(e,i,r){let o=zt(e),a=this._document.activeElement;o===a?this._getClosestElementsInfo(o).forEach(([s,l])=>this._originChanged(s,i,l)):(this._setOrigin(i),typeof o.focus=="function"&&o.focus(r))}ngOnDestroy(){this._elementInfo.forEach((e,i)=>this.stopMonitoring(i))}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(e){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(e)?"touch":"program":this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:e&&this._isLastInteractionFromInputLabel(e)?"mouse":"program"}_shouldBeAttributedToTouch(e){return this._detectionMode===Dl.EVENTUAL||!!e?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(e,i){e.classList.toggle("cdk-focused",!!i),e.classList.toggle("cdk-touch-focused",i==="touch"),e.classList.toggle("cdk-keyboard-focused",i==="keyboard"),e.classList.toggle("cdk-mouse-focused",i==="mouse"),e.classList.toggle("cdk-program-focused",i==="program")}_setOrigin(e,i=!1){this._ngZone.runOutsideAngular(()=>{if(this._origin=e,this._originFromTouchInteraction=e==="touch"&&i,this._detectionMode===Dl.IMMEDIATE){clearTimeout(this._originTimeoutId);let r=this._originFromTouchInteraction?KC:1;this._originTimeoutId=setTimeout(()=>this._origin=null,r)}})}_onFocus(e,i){let r=this._elementInfo.get(i),o=Ln(e);!r||!r.checkChildren&&i!==o||this._originChanged(i,this._getFocusOrigin(o),r)}_onBlur(e,i){let r=this._elementInfo.get(i);!r||r.checkChildren&&e.relatedTarget instanceof Node&&i.contains(e.relatedTarget)||(this._setClasses(i),this._emitOrigin(r,null))}_emitOrigin(e,i){e.subject.observers.length&&this._ngZone.run(()=>e.subject.next(i))}_registerGlobalListeners(e){if(!this._platform.isBrowser)return;let i=e.rootNode,r=this._rootNodeFocusListenerCount.get(i)||0;r||this._ngZone.runOutsideAngular(()=>{i.addEventListener("focus",this._rootNodeFocusAndBlurListener,am),i.addEventListener("blur",this._rootNodeFocusAndBlurListener,am)}),this._rootNodeFocusListenerCount.set(i,r+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener("focus",this._windowFocusListener)}),this._inputModalityDetector.modalityDetected.pipe(He(this._stopInputModalityDetector)).subscribe(o=>{this._setOrigin(o,!0)}))}_removeGlobalListeners(e){let i=e.rootNode;if(this._rootNodeFocusListenerCount.has(i)){let r=this._rootNodeFocusListenerCount.get(i);r>1?this._rootNodeFocusListenerCount.set(i,r-1):(i.removeEventListener("focus",this._rootNodeFocusAndBlurListener,am),i.removeEventListener("blur",this._rootNodeFocusAndBlurListener,am),this._rootNodeFocusListenerCount.delete(i))}--this._monitoredElementCount||(this._getWindow().removeEventListener("focus",this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId))}_originChanged(e,i,r){this._setClasses(e,i),this._emitOrigin(r,i),this._lastFocusOrigin=i}_getClosestElementsInfo(e){let i=[];return this._elementInfo.forEach((r,o)=>{(o===e||r.checkChildren&&o.contains(e))&&i.push([o,r])}),i}_isLastInteractionFromInputLabel(e){let{_mostRecentTarget:i,mostRecentModality:r}=this._inputModalityDetector;if(r!=="mouse"||!i||i===e||e.nodeName!=="INPUT"&&e.nodeName!=="TEXTAREA"||e.disabled)return!1;let o=e.labels;if(o){for(let a=0;a<o.length;a++)if(o[a].contains(i))return!0}return!1}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var sm=new WeakMap,Ut=(()=>{class t{_appRef;_injector=m(fe);_environmentInjector=m(Xe);load(e){let i=this._appRef=this._appRef||this._injector.get(kt),r=sm.get(i);r||(r={loaders:new Set,refs:[]},sm.set(i,r),i.onDestroy(()=>{sm.get(i)?.refs.forEach(o=>o.destroy()),sm.delete(i)})),r.loaders.has(e)||(r.loaders.add(e),r.refs.push(T0(e,{environmentInjector:this._environmentInjector})))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var ZC=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=F({type:t,selectors:[["ng-component"]],exportAs:["cdkVisuallyHidden"],decls:0,vars:0,template:function(i,r){},styles:[`.cdk-visually-hidden {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
  white-space: nowrap;
  outline: 0;
  -webkit-appearance: none;
  -moz-appearance: none;
  left: 0;
}
[dir=rtl] .cdk-visually-hidden {
  left: auto;
  right: 0;
}
`],encapsulation:2})}return t})();var cm=(()=>{class t{_platform=m(Ve);isDisabled(e){return e.hasAttribute("disabled")}isVisible(e){return XF(e)&&getComputedStyle(e).visibility==="visible"}isTabbable(e){if(!this._platform.isBrowser)return!1;let i=ZF(aP(e));if(i&&(XC(i)===-1||!this.isVisible(i)))return!1;let r=e.nodeName.toLowerCase(),o=XC(e);return e.hasAttribute("contenteditable")?o!==-1:r==="iframe"||r==="object"||this._platform.WEBKIT&&this._platform.IOS&&!rP(e)?!1:r==="audio"?e.hasAttribute("controls")?o!==-1:!1:r==="video"?o===-1?!1:o!==null?!0:this._platform.FIREFOX||e.hasAttribute("controls"):e.tabIndex>=0}isFocusable(e,i){return oP(e)&&!this.isDisabled(e)&&(i?.ignoreInert||!e.closest?.("[inert]"))&&(i?.ignoreVisibility||this.isVisible(e))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();function ZF(t){try{return t.frameElement}catch(n){return null}}function XF(t){return!!(t.offsetWidth||t.offsetHeight||typeof t.getClientRects=="function"&&t.getClientRects().length)}function JF(t){let n=t.nodeName.toLowerCase();return n==="input"||n==="select"||n==="button"||n==="textarea"}function eP(t){return nP(t)&&t.type=="hidden"}function tP(t){return iP(t)&&t.hasAttribute("href")}function nP(t){return t.nodeName.toLowerCase()=="input"}function iP(t){return t.nodeName.toLowerCase()=="a"}function JC(t){if(!t.hasAttribute("tabindex")||t.tabIndex===void 0)return!1;let n=t.getAttribute("tabindex");return!!(n&&!isNaN(parseInt(n,10)))}function XC(t){if(!JC(t))return null;let n=parseInt(t.getAttribute("tabindex")||"",10);return isNaN(n)?-1:n}function rP(t){let n=t.nodeName.toLowerCase(),e=n==="input"&&t.type;return e==="text"||e==="password"||n==="select"||n==="textarea"}function oP(t){return eP(t)?!1:JF(t)||tP(t)||t.hasAttribute("contenteditable")||JC(t)}function aP(t){return t.ownerDocument&&t.ownerDocument.defaultView||window}var lm=class{_element;_checker;_ngZone;_document;_injector;_startAnchor=null;_endAnchor=null;_hasAttached=!1;startAnchorListener=()=>{!this.focusLastTabbableElement()&&this._checker.isFocusable(this._element)&&this._element.focus()};endAnchorListener=()=>{!this.focusFirstTabbableElement()&&this._checker.isFocusable(this._element)&&this._element.focus()};get enabled(){return this._enabled}set enabled(n){this._enabled=n,this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(n,this._startAnchor),this._toggleAnchorTabIndex(n,this._endAnchor))}_enabled=!0;constructor(n,e,i,r,o=!1,a){this._element=n,this._checker=e,this._ngZone=i,this._document=r,this._injector=a,o||this.attachAnchors()}destroy(){let n=this._startAnchor,e=this._endAnchor;n&&(n.removeEventListener("focus",this.startAnchorListener),n.remove()),e&&(e.removeEventListener("focus",this.endAnchorListener),e.remove()),this._startAnchor=this._endAnchor=null,this._hasAttached=!1}attachAnchors(){return this._hasAttached?!0:(this._ngZone.runOutsideAngular(()=>{this._startAnchor||(this._startAnchor=this._createAnchor(),this._startAnchor.addEventListener("focus",this.startAnchorListener)),this._endAnchor||(this._endAnchor=this._createAnchor(),this._endAnchor.addEventListener("focus",this.endAnchorListener))}),this._element.parentNode&&(this._element.parentNode.insertBefore(this._startAnchor,this._element),this._element.parentNode.insertBefore(this._endAnchor,this._element.nextSibling),this._hasAttached=!0),this._hasAttached)}focusInitialElementWhenReady(n){return new Promise(e=>{this._executeOnStable(()=>e(this.focusInitialElement(n)))})}focusFirstTabbableElementWhenReady(n){return new Promise(e=>{this._executeOnStable(()=>e(this.focusFirstTabbableElement(n)))})}focusLastTabbableElementWhenReady(n){return new Promise(e=>{this._executeOnStable(()=>e(this.focusLastTabbableElement(n)))})}_getRegionBoundary(n){let e=this._element.querySelectorAll(`[cdk-focus-region-${n}], [cdkFocusRegion${n}], [cdk-focus-${n}]`);return n=="start"?e.length?e[0]:this._getFirstTabbableElement(this._element):e.length?e[e.length-1]:this._getLastTabbableElement(this._element)}focusInitialElement(n){let e=this._element.querySelector("[cdk-focus-initial], [cdkFocusInitial]");if(e){if(!this._checker.isFocusable(e)){let i=this._getFirstTabbableElement(e);return i?.focus(n),!!i}return e.focus(n),!0}return this.focusFirstTabbableElement(n)}focusFirstTabbableElement(n){let e=this._getRegionBoundary("start");return e&&e.focus(n),!!e}focusLastTabbableElement(n){let e=this._getRegionBoundary("end");return e&&e.focus(n),!!e}hasAttached(){return this._hasAttached}_getFirstTabbableElement(n){if(this._checker.isFocusable(n)&&this._checker.isTabbable(n))return n;let e=n.children;for(let i=0;i<e.length;i++){let r=e[i].nodeType===this._document.ELEMENT_NODE?this._getFirstTabbableElement(e[i]):null;if(r)return r}return null}_getLastTabbableElement(n){if(this._checker.isFocusable(n)&&this._checker.isTabbable(n))return n;let e=n.children;for(let i=e.length-1;i>=0;i--){let r=e[i].nodeType===this._document.ELEMENT_NODE?this._getLastTabbableElement(e[i]):null;if(r)return r}return null}_createAnchor(){let n=this._document.createElement("div");return this._toggleAnchorTabIndex(this._enabled,n),n.classList.add("cdk-visually-hidden"),n.classList.add("cdk-focus-trap-anchor"),n.setAttribute("aria-hidden","true"),n}_toggleAnchorTabIndex(n,e){n?e.setAttribute("tabindex","0"):e.removeAttribute("tabindex")}toggleAnchors(n){this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(n,this._startAnchor),this._toggleAnchorTabIndex(n,this._endAnchor))}_executeOnStable(n){Fn(n,{injector:this._injector})}},Rb=(()=>{class t{_checker=m(cm);_ngZone=m(I);_document=m(Z);_injector=m(fe);constructor(){m(Ut).load(ZC)}create(e,i=!1){return new lm(e,this._checker,this._ngZone,this._document,i,this._injector)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var eE=new Set,yo,Nl=(()=>{class t{_platform=m(Ve);_nonce=m(cr,{optional:!0});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):lP}matchMedia(e){return(this._platform.WEBKIT||this._platform.BLINK)&&sP(e,this._nonce),this._matchMedia(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();function sP(t,n){if(!eE.has(t))try{yo||(yo=document.createElement("style"),n&&yo.setAttribute("nonce",n),yo.setAttribute("type","text/css"),document.head.appendChild(yo)),yo.sheet&&(yo.sheet.insertRule(`@media ${t.replace(/[{}]/g,"")} {body{ }}`,0),eE.add(t))}catch(e){console.error(e)}}function lP(t){return{matches:t==="all"||t==="",media:t,addListener:()=>{},removeListener:()=>{}}}function Nr(t,n=0){return tE(t)?Number(t):arguments.length===2?n:0}function tE(t){return!isNaN(parseFloat(t))&&!isNaN(Number(t))}function cP(t){if(t.type==="characterData"&&t.target instanceof Comment)return!0;if(t.type==="childList"){for(let n=0;n<t.addedNodes.length;n++)if(!(t.addedNodes[n]instanceof Comment))return!1;for(let n=0;n<t.removedNodes.length;n++)if(!(t.removedNodes[n]instanceof Comment))return!1;return!0}return!1}var dP=(()=>{class t{create(e){return typeof MutationObserver>"u"?null:new MutationObserver(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),uP=(()=>{class t{_mutationObserverFactory=m(dP);_observedElements=new Map;_ngZone=m(I);ngOnDestroy(){this._observedElements.forEach((e,i)=>this._cleanupObserver(i))}observe(e){let i=zt(e);return new V(r=>{let a=this._observeElement(i).pipe(j(s=>s.filter(l=>!cP(l))),xe(s=>!!s.length)).subscribe(s=>{this._ngZone.run(()=>{r.next(s)})});return()=>{a.unsubscribe(),this._unobserveElement(i)}})}_observeElement(e){return this._ngZone.runOutsideAngular(()=>{if(this._observedElements.has(e))this._observedElements.get(e).count++;else{let i=new k,r=this._mutationObserverFactory.create(o=>i.next(o));r&&r.observe(e,{characterData:!0,childList:!0,subtree:!0}),this._observedElements.set(e,{observer:r,stream:i,count:1})}return this._observedElements.get(e).stream})}_unobserveElement(e){this._observedElements.has(e)&&(this._observedElements.get(e).count--,this._observedElements.get(e).count||this._cleanupObserver(e))}_cleanupObserver(e){if(this._observedElements.has(e)){let{observer:i,stream:r}=this._observedElements.get(e);i&&i.disconnect(),r.complete(),this._observedElements.delete(e)}}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),nE=(()=>{class t{_contentObserver=m(uP);_elementRef=m(K);event=new ae;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._disabled?this._unsubscribe():this._subscribe()}_disabled=!1;get debounce(){return this._debounce}set debounce(e){this._debounce=Nr(e),this._subscribe()}_debounce;_currentSubscription=null;ngAfterContentInit(){!this._currentSubscription&&!this.disabled&&this._subscribe()}ngOnDestroy(){this._unsubscribe()}_subscribe(){this._unsubscribe();let e=this._contentObserver.observe(this._elementRef);this._currentSubscription=(this.debounce?e.pipe(Xa(this.debounce)):e).subscribe(this.event)}_unsubscribe(){this._currentSubscription?.unsubscribe()}static \u0275fac=function(i){return new(i||t)};static \u0275dir=L({type:t,selectors:[["","cdkObserveContent",""]],inputs:{disabled:[2,"cdkObserveContentDisabled","disabled",ce],debounce:"debounce"},outputs:{event:"cdkObserveContent"},exportAs:["cdkObserveContent"]})}return t})();var dm;function mP(){if(dm===void 0&&(dm=null,typeof window<"u")){let t=window;if(t.trustedTypes!==void 0)try{dm=t.trustedTypes.createPolicy("angular#components",{createHTML:n=>n})}catch(n){console.error(n)}}return dm}function ka(t){return mP()?.createHTML(t)||t}function um(t,...n){return n.length?n.some(e=>t[e]):t.altKey||t.shiftKey||t.ctrlKey||t.metaKey}var iE=new Map,un=class t{_appId=m(to);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(n,e=!1){this._appId!=="ng"&&(n+=this._appId);let i=iE.get(n);return i===void 0?i=0:i++,iE.set(n,i),`${n}${e?t._infix+"-":""}${i}`}static \u0275fac=function(e){return new(e||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})};var oE=Symbol("FIELD_TREE");var aE=Symbol("IS_ASYNC_VALIDATION_RESOURCE"),rE=class{reducer;create;brand;[aE];constructor(n,e){this.reducer=n,this.create=e}};function Il(t){return typeof t=="function"&&t[oE]===!0}var mm=new y("");var sE=(()=>{class t{labelPosition="after";static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){return F({type:t,selectors:[["","mat-internal-form-field",""]],hostAttrs:[1,"mdc-form-field","mat-internal-form-field"],hostVars:2,hostBindings:function(r,o){r&2&&z("mdc-form-field--align-end",o.labelPosition==="before")},inputs:{labelPosition:"labelPosition"},ngContentSelectors:["*"],decls:1,vars:0,template:function(r,o){r&1&&(Oe(),H(0))},styles:[`.mat-internal-form-field {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
}
.mat-internal-form-field > label, .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
  order: 0;
}
[dir=rtl] .mat-internal-form-field > label, [dir=rtl] .mat-internal-form-field > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
}

.mdc-form-field--align-end > label, .mdc-form-field--align-end > .mat-internal-form-field-label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
  order: -1;
}
[dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end label, [dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end .mat-internal-form-field-label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
}
`],encapsulation:2})})()}return t})();var fP=new y("MATERIAL_ANIMATIONS"),lE=null;function pP(){return m(fP,{optional:!0})?.animationsDisabled||m(qo,{optional:!0})==="NoopAnimations"?"di-disabled":(lE??=m(Nl).matchMedia("(prefers-reduced-motion)").matches,lE?"reduced-motion":"enabled")}function Ct(){return pP()!=="enabled"}var Ir=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=F({type:t,selectors:[["structural-styles"]],decls:0,vars:0,template:function(i,r){},styles:[`.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--%NS%mat-focus-indicator-display, none);
  border-width: var(--%NS%mat-focus-indicator-border-width, 3px);
  border-style: var(--%NS%mat-focus-indicator-border-style, solid);
  border-color: var(--%NS%mat-focus-indicator-border-color, transparent);
  border-radius: var(--%NS%mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --%NS%mat-focus-indicator-display: block;
    --%NS%mat-focus-indicator-fallback-border-style: none;
  }
}
`],encapsulation:2})}return t})();var Vn=(function(t){return t[t.NORMAL=0]="NORMAL",t[t.NEGATED=1]="NEGATED",t[t.INVERTED=2]="INVERTED",t})(Vn||{}),fm,_o;function cE(){if(_o==null){if(typeof document!="object"||!document||typeof Element!="function"||!Element)return _o=!1,_o;if(document.documentElement?.style&&"scrollBehavior"in document.documentElement.style)_o=!0;else{let t=Element.prototype.scrollTo;t?_o=!/\{\s*\[native code\]\s*\}/.test(t.toString()):_o=!1}}return _o}function Ma(){if(typeof document!="object"||!document)return Vn.NORMAL;if(fm==null){let t=document.createElement("div"),n=t.style;t.dir="rtl",n.width="1px",n.overflow="auto",n.visibility="hidden",n.pointerEvents="none",n.position="absolute";let e=document.createElement("div"),i=e.style;i.width="2px",i.height="1px",t.appendChild(e),document.body.appendChild(t),fm=Vn.NORMAL,t.scrollLeft===0&&(t.scrollLeft=1,fm=t.scrollLeft===0?Vn.NEGATED:Vn.INVERTED),t.remove()}return fm}var Ta,dE=["color","button","checkbox","date","datetime-local","email","file","hidden","image","month","number","password","radio","range","reset","search","submit","tel","text","time","url","week"];function Ob(){if(Ta)return Ta;if(typeof document!="object"||!document)return Ta=new Set(dE),Ta;let t=document.createElement("input");return Ta=new Set(dE.filter(n=>(t.setAttribute("type",n),t.type===n))),Ta}function vt(t){return t!=null&&`${t}`!="false"}var wn=(function(t){return t[t.FADING_IN=0]="FADING_IN",t[t.VISIBLE=1]="VISIBLE",t[t.FADING_OUT=2]="FADING_OUT",t[t.HIDDEN=3]="HIDDEN",t})(wn||{}),Fb=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=wn.HIDDEN;constructor(n,e,i,r=!1){this._renderer=n,this.element=e,this.config=i,this._animationForciblyDisabledThroughCss=r}fadeOut(){this._renderer.fadeOutRipple(this)}},uE=Ia({passive:!0,capture:!0}),Pb=class{_events=new Map;addHandler(n,e,i,r){let o=this._events.get(e);if(o){let a=o.get(i);a?a.add(r):o.set(i,new Set([r]))}else this._events.set(e,new Map([[i,new Set([r])]])),n.runOutsideAngular(()=>{document.addEventListener(e,this._delegateEventHandler,uE)})}removeHandler(n,e,i){let r=this._events.get(n);if(!r)return;let o=r.get(e);o&&(o.delete(i),o.size===0&&r.delete(e),r.size===0&&(this._events.delete(n),document.removeEventListener(n,this._delegateEventHandler,uE)))}_delegateEventHandler=n=>{let e=Ln(n);e&&this._events.get(n.type)?.forEach((i,r)=>{(r===e||r.contains(e))&&i.forEach(o=>o.handleEvent(n))})}},kl={enterDuration:225,exitDuration:150},gP=800,mE=Ia({passive:!0,capture:!0}),fE=["mousedown","touchstart"],pE=["mouseup","mouseleave","touchend","touchcancel"],bP=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=F({type:t,selectors:[["ng-component"]],hostAttrs:["mat-ripple-style-loader",""],decls:0,vars:0,template:function(i,r){},styles:[`.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--%NS%mat-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
`],encapsulation:2})}return t})(),wo=class t{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=!1;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=!1;_containerRect=null;static _eventManager=new Pb;constructor(n,e,i,r,o){this._target=n,this._ngZone=e,this._platform=r,r.isBrowser&&(this._containerElement=zt(i)),o&&o.get(Ut).load(bP)}fadeInRipple(n,e,i={}){let r=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),o=g(g({},kl),i.animation);i.centered&&(n=r.left+r.width/2,e=r.top+r.height/2);let a=i.radius||vP(n,e,r),s=n-r.left,l=e-r.top,c=o.enterDuration,d=document.createElement("div");d.classList.add("mat-ripple-element"),d.style.left=`${s-a}px`,d.style.top=`${l-a}px`,d.style.height=`${a*2}px`,d.style.width=`${a*2}px`,i.color!=null&&(d.style.backgroundColor=i.color),d.style.transitionDuration=`${c}ms`,this._containerElement.appendChild(d);let u=window.getComputedStyle(d),p=u.transitionProperty,f=u.transitionDuration,h=p==="none"||f==="0s"||f==="0s, 0s"||r.width===0&&r.height===0,v=new Fb(this,d,i,h);d.style.transform="scale3d(1, 1, 1)",v.state=wn.FADING_IN,i.persistent||(this._mostRecentTransientRipple=v);let w=null;return!h&&(c||o.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let C=()=>{w&&(w.fallbackTimer=null),clearTimeout(me),this._finishRippleTransition(v)},N=()=>this._destroyRipple(v),me=setTimeout(N,c+100);d.addEventListener("transitionend",C),d.addEventListener("transitioncancel",N),w={onTransitionEnd:C,onTransitionCancel:N,fallbackTimer:me}}),this._activeRipples.set(v,w),(h||!c)&&this._finishRippleTransition(v),v}fadeOutRipple(n){if(n.state===wn.FADING_OUT||n.state===wn.HIDDEN)return;let e=n.element,i=g(g({},kl),n.config.animation);e.style.transitionDuration=`${i.exitDuration}ms`,e.style.opacity="0",n.state=wn.FADING_OUT,(n._animationForciblyDisabledThroughCss||!i.exitDuration)&&this._finishRippleTransition(n)}fadeOutAll(){this._getActiveRipples().forEach(n=>n.fadeOut())}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(n=>{n.config.persistent||n.fadeOut()})}setupTriggerEvents(n){let e=zt(n);!this._platform.isBrowser||!e||e===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=e,fE.forEach(i=>{t._eventManager.addHandler(this._ngZone,i,e,this)}))}handleEvent(n){n.type==="mousedown"?this._onMousedown(n):n.type==="touchstart"?this._onTouchStart(n):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{pE.forEach(e=>{this._triggerElement.addEventListener(e,this,mE)})}),this._pointerUpEventsRegistered=!0)}_finishRippleTransition(n){n.state===wn.FADING_IN?this._startFadeOutTransition(n):n.state===wn.FADING_OUT&&this._destroyRipple(n)}_startFadeOutTransition(n){let e=n===this._mostRecentTransientRipple,{persistent:i}=n.config;n.state=wn.VISIBLE,!i&&(!e||!this._isPointerDown)&&n.fadeOut()}_destroyRipple(n){let e=this._activeRipples.get(n)??null;this._activeRipples.delete(n),this._activeRipples.size||(this._containerRect=null),n===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),n.state=wn.HIDDEN,e!==null&&(n.element.removeEventListener("transitionend",e.onTransitionEnd),n.element.removeEventListener("transitioncancel",e.onTransitionCancel),e.fallbackTimer!==null&&clearTimeout(e.fallbackTimer)),n.element.remove()}_onMousedown(n){let e=Sl(n),i=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+gP;!this._target.rippleDisabled&&!e&&!i&&(this._isPointerDown=!0,this.fadeInRipple(n.clientX,n.clientY,this._target.rippleConfig))}_onTouchStart(n){if(!this._target.rippleDisabled&&!Cl(n)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=!0;let e=n.changedTouches;if(e)for(let i=0;i<e.length;i++)this.fadeInRipple(e[i].clientX,e[i].clientY,this._target.rippleConfig)}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=!1,this._getActiveRipples().forEach(n=>{let e=n.state===wn.VISIBLE||n.config.terminateOnPointerUp&&n.state===wn.FADING_IN;!n.config.persistent&&e&&n.fadeOut()}))}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let n=this._triggerElement;n&&(fE.forEach(e=>t._eventManager.removeHandler(e,n,this)),this._pointerUpEventsRegistered&&(pE.forEach(e=>n.removeEventListener(e,this,mE)),this._pointerUpEventsRegistered=!1))}};function vP(t,n,e){let i=Math.max(Math.abs(t-e.left),Math.abs(t-e.right)),r=Math.max(Math.abs(n-e.top),Math.abs(n-e.bottom));return Math.sqrt(i*i+r*r)}var Ml=new y("mat-ripple-global-options"),pm=(()=>{class t{_elementRef=m(K);_animationsDisabled=Ct();color;unbounded=!1;centered=!1;radius=0;animation;get disabled(){return this._disabled}set disabled(e){e&&this.fadeOutAllNonPersistent(),this._disabled=e,this._setupTriggerEventsIfEnabled()}_disabled=!1;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(e){this._trigger=e,this._setupTriggerEventsIfEnabled()}_trigger;_rippleRenderer;_globalOptions;_isInitialized=!1;constructor(){let e=m(I),i=m(Ve),r=m(Ml,{optional:!0}),o=m(fe);this._globalOptions=r||{},this._rippleRenderer=new wo(this,e,this._elementRef,i,o)}ngOnInit(){this._isInitialized=!0,this._setupTriggerEventsIfEnabled()}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents()}fadeOutAll(){this._rippleRenderer.fadeOutAll()}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent()}get rippleConfig(){return{centered:this.centered,radius:this.radius,color:this.color,animation:g(g(g({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger)}launch(e,i=0,r){return typeof e=="number"?this._rippleRenderer.fadeInRipple(e,i,g(g({},this.rippleConfig),r)):this._rippleRenderer.fadeInRipple(0,0,g(g({},this.rippleConfig),e))}static \u0275fac=function(i){return new(i||t)};static \u0275dir=L({type:t,selectors:[["","mat-ripple",""],["","matRipple",""]],hostAttrs:[1,"mat-ripple"],hostVars:2,hostBindings:function(i,r){i&2&&z("mat-ripple-unbounded",r.unbounded)},inputs:{color:[0,"matRippleColor","color"],unbounded:[0,"matRippleUnbounded","unbounded"],centered:[0,"matRippleCentered","centered"],radius:[0,"matRippleRadius","radius"],animation:[0,"matRippleAnimation","animation"],disabled:[0,"matRippleDisabled","disabled"],trigger:[0,"matRippleTrigger","trigger"]},exportAs:["matRipple"]})}return t})();var yP=new y("cdk-dir-doc",{providedIn:"root",factory:()=>m(Z)}),_P=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function hE(t){let n=t?.toLowerCase()||"";return n==="auto"&&typeof navigator<"u"&&navigator?.language?_P.test(navigator.language)?"rtl":"ltr":n==="rtl"?"rtl":"ltr"}var Bi=(()=>{class t{get value(){return this.valueSignal()}valueSignal=re("ltr");change=new ae;constructor(){let e=m(yP,{optional:!0});if(e){let i=e.body?e.body.dir:null,r=e.documentElement?e.documentElement.dir:null;this.valueSignal.set(hE(i||r||"ltr"))}}ngOnDestroy(){this.change.complete()}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var dt=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=te({type:t});static \u0275inj=ee({})}return t})();var wP=new y("mat-slide-toggle-default-options",{providedIn:"root",factory:()=>({disableToggleValue:!1,hideIcon:!1,disabledInteractive:!1})}),hm=class{source;checked;constructor(n,e){this.source=n,this.checked=e}},Lb=(()=>{class t{_elementRef=m(K);_focusMonitor=m(ji);_changeDetectorRef=m(Ge);defaults=m(wP);_injector=m(fe);_signalFormField=null;_onChange=e=>{};_onTouched=()=>{};_validatorOnChange=()=>{};_uniqueId;_checked=!1;_createChangeEvent(e){return new hm(this,e)}_labelId;get buttonId(){return`${this.id||this._uniqueId}-button`}_switchElement;focus(){this._switchElement.nativeElement.focus()}_noopAnimations=Ct();_focused=!1;name=null;id;labelPosition="after";ariaLabel=null;ariaLabelledby=null;ariaDescribedby;required=!1;color;disabled=!1;fullWidth=!1;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked=e,this._changeDetectorRef.markForCheck()}hideIcon;disabledInteractive;change=new ae;toggleChange=new ae;get inputId(){return`${this.id||this._uniqueId}-input`}constructor(){m(Ut).load(Ir);let e=m(new Zn("tabindex"),{optional:!0}),i=this.defaults;this.tabIndex=e==null?0:parseInt(e)||0,this.color=i.color||"accent",this.id=this._uniqueId=m(un).getId("mat-mdc-slide-toggle-"),this.hideIcon=i.hideIcon??!1,this.disabledInteractive=i.disabledInteractive??!1,this._labelId=this._uniqueId+"-label"}ngOnInit(){this._signalFormField=this._injector.get(mm,void 0,{optional:!0,self:!0})}ngAfterContentInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{e==="keyboard"||e==="program"?(this._focused=!0,this._changeDetectorRef.markForCheck()):e||Promise.resolve().then(()=>{this._focused=!1,this._onTouched(),this._changeDetectorRef.markForCheck()})})}ngOnChanges(e){e.required&&this._validatorOnChange()}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef)}writeValue(e){this.checked=!!e}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}validate(e){return this.required&&e.value!==!0&&!this._signalFormField?{required:!0}:null}registerOnValidatorChange(e){this._validatorOnChange=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck()}toggle(){this.checked=!this.checked,this._onChange(this.checked)}_emitChangeEvent(){this._onChange(this.checked),this.change.emit(this._createChangeEvent(this.checked))}_handleClick(){this.disabled||(this.toggleChange.emit(),this.defaults.disableToggleValue||(this.checked=!this.checked,this._onChange(this.checked),this.change.emit(new hm(this,this.checked))))}_getAriaLabelledBy(){return this.ariaLabelledby?this.ariaLabelledby:this.ariaLabel?null:this._labelId}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["switch"],i=["*"];function r(o,a){o&1&&(x(0,"span",11),gs(),x(1,"svg",13),Le(2,"path",14),S(),x(3,"svg",15),Le(4,"path",16),S()())}return F({type:t,selectors:[["mat-slide-toggle"]],viewQuery:function(a,s){if(a&1&&lt(e,5),a&2){let l;X(l=J())&&(s._switchElement=l.first)}},hostAttrs:[1,"mat-mdc-slide-toggle"],hostVars:15,hostBindings:function(a,s){a&2&&(gr("id",s.id),Se("tabindex",null)("aria-label",null)("name",null)("aria-labelledby",null),Mi(s.color?"mat-"+s.color:""),z("mat-mdc-slide-toggle-focused",s._focused)("mat-mdc-slide-toggle-checked",s.checked)("mat-slide-toggle-full-width",s.fullWidth)("_mat-animation-noopable",s._noopAnimations))},inputs:{name:"name",id:"id",labelPosition:"labelPosition",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],required:[2,"required","required",ce],color:"color",disabled:[2,"disabled","disabled",ce],fullWidth:[2,"fullWidth","fullWidth",ce],disableRipple:[2,"disableRipple","disableRipple",ce],tabIndex:[2,"tabIndex","tabIndex",o=>o==null?0:zs(o)],checked:[2,"checked","checked",ce],hideIcon:[2,"hideIcon","hideIcon",ce],disabledInteractive:[2,"disabledInteractive","disabledInteractive",ce]},outputs:{change:"change",toggleChange:"toggleChange"},exportAs:["matSlideToggle"],features:[Fe([{provide:vo,useExisting:ft(()=>t),multi:!0},{provide:Dr,useExisting:t,multi:!0}]),rt],ngContentSelectors:i,decls:14,vars:27,consts:[["switch",""],["mat-internal-form-field","",3,"labelPosition"],["role","switch","type","button",1,"mdc-switch",3,"click","tabIndex","disabled"],[1,"mat-mdc-slide-toggle-touch-target"],[1,"mdc-switch__track"],[1,"mdc-switch__handle-track"],[1,"mdc-switch__handle"],[1,"mdc-switch__shadow"],[1,"mdc-elevation-overlay"],[1,"mdc-switch__ripple"],["mat-ripple","",1,"mat-mdc-slide-toggle-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled","matRippleCentered"],[1,"mdc-switch__icons"],[1,"mdc-label",3,"click","for"],["viewBox","0 0 24 24","aria-hidden","true",1,"mdc-switch__icon","mdc-switch__icon--on"],["d","M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z"],["viewBox","0 0 24 24","aria-hidden","true",1,"mdc-switch__icon","mdc-switch__icon--off"],["d","M20 13H4v-2h16v2z"]],template:function(a,s){if(a&1&&(Oe(),x(0,"div",1)(1,"button",2,0),se("click",function(){return s._handleClick()}),Le(3,"div",3)(4,"span",4),x(5,"span",5)(6,"span",6)(7,"span",7),Le(8,"span",8),S(),x(9,"span",9),Le(10,"span",10),S(),he(11,r,5,0,"span",11),S()()(),x(12,"label",12),se("click",function(c){return c.stopPropagation()}),H(13),S()()),a&2){let l=sn(2);Ne("labelPosition",s.labelPosition),D(),z("mdc-switch--selected",s.checked)("mdc-switch--unselected",!s.checked)("mdc-switch--checked",s.checked)("mdc-switch--disabled",s.disabled)("mat-mdc-slide-toggle-disabled-interactive",s.disabledInteractive),Ne("tabIndex",s.disabled&&!s.disabledInteractive?-1:s.tabIndex)("disabled",s.disabled&&!s.disabledInteractive),Se("id",s.buttonId)("name",s.name)("aria-label",s.ariaLabel)("aria-labelledby",s._getAriaLabelledBy())("aria-describedby",s.ariaDescribedby)("aria-required",s.required||null)("aria-checked",s.checked)("aria-disabled",s.disabled&&s.disabledInteractive?"true":null),D(9),Ne("matRippleTrigger",l)("matRippleDisabled",s.disableRipple||s.disabled)("matRippleCentered",!0),D(),ge(s.hideIcon?-1:11),D(),Ne("for",s.buttonId),Se("id",s._labelId)}},dependencies:[pm,sE],styles:[`.mdc-switch {
  align-items: center;
  background: none;
  border: none;
  cursor: pointer;
  display: inline-flex;
  flex-shrink: 0;
  margin: 0;
  outline: none;
  overflow: visible;
  padding: 0;
  position: relative;
  width: var(--%NS%mat-slide-toggle-track-width, 52px);
}
.mdc-switch.mdc-switch--disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-switch.mat-mdc-slide-toggle-disabled-interactive {
  pointer-events: auto;
}

.mdc-switch__track {
  overflow: hidden;
  position: relative;
  width: 100%;
  height: var(--%NS%mat-slide-toggle-track-height, 32px);
  border-radius: var(--%NS%mat-slide-toggle-track-shape, var(--%NS%mat-sys-corner-full));
}
.mdc-switch--disabled.mdc-switch .mdc-switch__track {
  opacity: var(--%NS%mat-slide-toggle-disabled-track-opacity, 0.12);
}
.mdc-switch__track::before, .mdc-switch__track::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  width: 100%;
  border-width: var(--%NS%mat-slide-toggle-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-track-outline-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--selected .mdc-switch__track::before, .mdc-switch--selected .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-selected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-selected-track-outline-color, transparent);
}
.mdc-switch--disabled .mdc-switch__track::before, .mdc-switch--disabled .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-color, var(--%NS%mat-sys-on-surface));
}
@media (forced-colors: active) {
  .mdc-switch__track {
    border-color: currentColor;
  }
}
.mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: translateX(0);
  background: var(--%NS%mat-slide-toggle-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch--selected .mdc-switch__track::before {
  transform: translateX(-100%);
}
.mdc-switch--selected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-hover-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-focus-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:active .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-track-color, var(--%NS%mat-sys-surface-variant));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::before, .mdc-switch.mdc-switch--disabled .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch__track::after {
  transform: translateX(-100%);
  background: var(--%NS%mat-slide-toggle-selected-track-color, var(--%NS%mat-sys-primary));
}
[dir=rtl] .mdc-switch__track::after {
  transform: translateX(100%);
}
.mdc-switch--selected .mdc-switch__track::after {
  transform: translateX(0);
}
.mdc-switch--selected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:active .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-track-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::after, .mdc-switch.mdc-switch--disabled .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-track-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch__handle-track {
  height: 100%;
  pointer-events: none;
  position: absolute;
  top: 0;
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  left: 0;
  right: auto;
  transform: translateX(0);
  width: calc(100% - var(--%NS%mat-slide-toggle-handle-width));
}
[dir=rtl] .mdc-switch__handle-track {
  left: auto;
  right: 0;
}
.mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(-100%);
}

.mdc-switch__handle {
  display: flex;
  pointer-events: auto;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 0;
  right: auto;
  transition: width 75ms cubic-bezier(0.4, 0, 0.2, 1), height 75ms cubic-bezier(0.4, 0, 0.2, 1), margin 75ms cubic-bezier(0.4, 0, 0.2, 1);
  width: var(--%NS%mat-slide-toggle-handle-width);
  height: var(--%NS%mat-slide-toggle-handle-height);
  border-radius: var(--%NS%mat-slide-toggle-handle-shape, var(--%NS%mat-sys-corner-full));
}
[dir=rtl] .mdc-switch__handle {
  left: auto;
  right: 0;
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  margin: var(--%NS%mat-slide-toggle-unselected-handle-horizontal-margin, 0 8px);
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-unselected-with-icon-handle-horizontal-margin, 0 4px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  margin: var(--%NS%mat-slide-toggle-selected-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-selected-with-icon-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch__handle:has(.mdc-switch__icons) {
  width: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
}
.mat-mdc-slide-toggle .mdc-switch:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
  height: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%selected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-selected-pressed-handle-horizontal-margin, 0 22px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%unselected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-unselected-pressed-handle-horizontal-margin, 0 2px);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-handle-opacity, 1);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-handle-opacity, 0.38);
}
.mdc-switch__handle::before, .mdc-switch__handle::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  width: 100%;
  height: 100%;
  left: 0;
  position: absolute;
  top: 0;
  transition: background-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1), border-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  z-index: -1;
}
@media (forced-colors: active) {
  .mdc-switch__handle::before, .mdc-switch__handle::after {
    border-color: currentColor;
  }
}
.mdc-switch--%NS%selected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-handle-color, var(--%NS%mat-sys-on-primary));
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-handle-color, var(--%NS%mat-sys-primary-container));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:hover:not(:focus):not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:focus:not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:active .mdc-switch__handle::after, .mdc-switch--selected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-handle-color, var(--%NS%mat-sys-surface));
}
.mdc-switch--%NS%unselected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-handle-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--%NS%unselected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-handle-color, var(--%NS%mat-sys-on-surface));
}
.mdc-switch__handle::before {
  background: var(--%NS%mat-slide-toggle-handle-surface-color);
}

.mdc-switch__shadow {
  border-radius: inherit;
  bottom: 0;
  left: 0;
  position: absolute;
  right: 0;
  top: 0;
}
.mdc-switch:enabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-handle-elevation-shadow);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__shadow, .mdc-switch.mdc-switch--disabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-disabled-handle-elevation-shadow);
}

.mdc-switch__ripple {
  left: 50%;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: -1;
  width: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
  height: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
}
.mdc-switch__ripple::after {
  content: "";
  opacity: 0;
}
.mdc-switch--disabled .mdc-switch__ripple::after {
  display: none;
}
.mat-mdc-slide-toggle-disabled-interactive .mdc-switch__ripple::after {
  display: block;
}
.mdc-switch:hover .mdc-switch__ripple::after {
  transition: 75ms opacity cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:focus .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:active .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:hover:not(:focus) .mdc-switch__ripple::after, .mdc-switch--%NS%unselected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}

.mdc-switch__icons {
  position: relative;
  height: 100%;
  width: 100%;
  z-index: 1;
  transform: translateZ(0);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-icon-opacity, 0.38);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-icon-opacity, 0.38);
}

.mdc-switch__icon {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  opacity: 0;
  transition: opacity 30ms 0ms cubic-bezier(0.4, 0, 1, 1);
}
.mdc-switch--unselected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-selected-icon-color, var(--%NS%mat-sys-on-primary-container));
}
.mdc-switch--selected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch--selected .mdc-switch__icon--on,
.mdc-switch--unselected .mdc-switch__icon--off {
  opacity: 1;
  transition: opacity 45ms 30ms cubic-bezier(0, 0, 0.2, 1);
}

.mat-mdc-slide-toggle {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  -webkit-tap-highlight-color: transparent;
  outline: 0;
}
.mat-mdc-slide-toggle .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple,
.mat-mdc-slide-toggle .mdc-switch__ripple::after {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple:not(:empty),
.mat-mdc-slide-toggle .mdc-switch__ripple::after:not(:empty) {
  transform: translateZ(0);
}
.mat-mdc-slide-toggle.mat-mdc-slide-toggle-focused .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-slide-toggle .mat-internal-form-field {
  color: var(--%NS%mat-slide-toggle-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-slide-toggle-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-slide-toggle-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-slide-toggle-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-slide-toggle-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-slide-toggle-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}
.mat-mdc-slide-toggle .mat-ripple-element {
  opacity: 0.12;
}
.mat-mdc-slide-toggle .mat-focus-indicator::before {
  border-radius: 50%;
}
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle-track,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__icon,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::after,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::after {
  transition: none;
}
.mat-mdc-slide-toggle .mdc-switch:enabled + .mdc-label {
  cursor: pointer;
}
.mat-mdc-slide-toggle .mdc-switch--disabled + label {
  color: var(--%NS%mat-slide-toggle-disabled-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-slide-toggle label:empty {
  display: none;
}

.mat-slide-toggle-full-width {
  width: 100%;
}
.mat-slide-toggle-full-width .mat-internal-form-field {
  width: 100%;
  justify-content: space-between;
}
.mat-slide-toggle-full-width .mat-internal-form-field label {
  margin: 0;
  flex-grow: 1;
  text-align: end;
}
.mat-slide-toggle-full-width .mdc-form-field--align-end label {
  text-align: start;
}

.mat-mdc-slide-toggle-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-slide-toggle-touch-target-size, 48px);
  width: 100%;
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-slide-toggle-touch-target-display, block);
}
[dir=rtl] .mat-mdc-slide-toggle-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})})()}return t})(),gE=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=te({type:t});static \u0275inj=ee({imports:[Lb,dt]})}return t})();function xP(t,n){if(t&1){let e=an();ht(0,"td",2),Vs("click",function(){let r=Wt(e).$implicit,o=Re();return qt(o.onClick(r))}),be(1),gt()}if(t&2){let e=n.$implicit,i=Re();z("highlight",i.isHighlighted(e)),D(),Zt(i.values[e]||"\xA0")}}function SP(t,n){if(t&1){let e=an();ht(0,"td",2),Vs("click",function(){let r=Wt(e).$implicit,o=Re();return qt(o.onClick(r))}),be(1),gt()}if(t&2){let e=n.$implicit,i=Re();z("highlight",i.isHighlighted(e)),D(),Zt(i.values[e]||"\xA0")}}var gm=(()=>{class t{get highlightIndex(){return this.highlightIndices.length>0?this.highlightIndex[0]:null}set highlightIndex(e){this.highlightIndices=e!=null?[e]:[]}constructor(){this.values=[],this.highlightIndices=[],this.indexClick=new ae,this.firstHalfIndices=[0,1,2,3,4],this.secondHalfIndices=[5,6,7,8,9]}ngOnChanges(e){this.firstHalfIndices=[...this.getFirstHalfIndices()],this.secondHalfIndices=[...this.getSecondHalfIndices()]}onClick(e){this.indexClick.emit(e)}isHighlighted(e){return this.highlightIndices.includes(e)}*getFirstHalfIndices(){let e=this.getHalfSize();for(let i=0;i<e;i++)yield i}*getSecondHalfIndices(){let e=this.getHalfSize();for(let i=0;i<e;i++)yield i+e}getHalfSize(){return Math.max(5,Math.ceil(this.values.length/2))}static{this.\u0275fac=function(i){return new(i||t)}}static{this.\u0275cmp=F({type:t,selectors:[["app-decimal-grid"]],inputs:{values:"values",highlightIndices:"highlightIndices",highlightIndex:"highlightIndex"},outputs:{indexClick:"indexClick"},features:[rt],decls:7,vars:0,consts:[[1,"decimal-grid"],[3,"highlight"],[3,"click"]],template:function(i,r){i&1&&(ht(0,"table",0)(1,"tr"),pr(2,xP,2,3,"td",1,fr),gt(),ht(4,"tr"),pr(5,SP,2,3,"td",1,fr),gt()()),i&2&&(D(2),hr(r.firstHalfIndices),D(3),hr(r.secondHalfIndices))},styles:[".decimal-grid[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{border:1px solid #9c27b0}.decimal-grid[_ngcontent-%COMP%]   td.highlight[_ngcontent-%COMP%]{background-color:#4caf50}.decimal-grid[_ngcontent-%COMP%]{border-collapse:collapse}.decimal-grid[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{font-size:1.8rem;width:1.6em;height:1.6em;padding:.2em;text-align:center;vertical-align:middle;cursor:pointer;-webkit-user-select:none;user-select:none}"],changeDetection:1})}}return t})();var CP=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=F({type:t,selectors:[["ng-component"]],hostAttrs:["cdk-text-field-style-loader",""],decls:0,vars:0,template:function(i,r){},styles:[`textarea.cdk-textarea-autosize {
  resize: none;
}

textarea.cdk-textarea-autosize-measuring {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: auto !important;
  overflow: hidden !important;
}

textarea.cdk-textarea-autosize-measuring-firefox {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: 0 !important;
}

@keyframes cdk-text-field-autofill-start { /*!*/ }
@keyframes cdk-text-field-autofill-end { /*!*/ }
.cdk-text-field-autofill-monitored:-webkit-autofill {
  animation: cdk-text-field-autofill-start 0s 1ms;
}

.cdk-text-field-autofill-monitored:not(:-webkit-autofill) {
  animation: cdk-text-field-autofill-end 0s 1ms;
}
`],encapsulation:2})}return t})(),EP={passive:!0},bE=(()=>{class t{_platform=m(Ve);_ngZone=m(I);_renderer=m(St).createRenderer(null,null);_styleLoader=m(Ut);_monitoredElements=new Map;monitor(e){if(!this._platform.isBrowser)return at;this._styleLoader.load(CP);let i=zt(e),r=this._monitoredElements.get(i);if(r)return r.subject;let o=new k,a="cdk-text-field-autofilled",s=c=>{c.animationName==="cdk-text-field-autofill-start"&&!i.classList.contains(a)?(i.classList.add(a),this._ngZone.run(()=>o.next({target:c.target,isAutofilled:!0}))):c.animationName==="cdk-text-field-autofill-end"&&i.classList.contains(a)&&(i.classList.remove(a),this._ngZone.run(()=>o.next({target:c.target,isAutofilled:!1})))},l=this._ngZone.runOutsideAngular(()=>(i.classList.add("cdk-text-field-autofill-monitored"),this._renderer.listen(i,"animationstart",s,EP)));return this._monitoredElements.set(i,{subject:o,unlisten:l}),o}stopMonitoring(e){let i=zt(e),r=this._monitoredElements.get(i);r&&(r.unlisten(),r.subject.complete(),i.classList.remove("cdk-text-field-autofill-monitored"),i.classList.remove("cdk-text-field-autofilled"),this._monitoredElements.delete(i))}ngOnDestroy(){this._monitoredElements.forEach((e,i)=>this.stopMonitoring(i))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var vE=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=te({type:t});static \u0275inj=ee({})}return t})();var yE=new y("MAT_INPUT_VALUE_ACCESSOR");var Vb=class{_box;_destroyed=new k;_resizeSubject=new k;_resizeObserver;_elementObservables=new Map;constructor(n){this._box=n,typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)))}observe(n){return this._elementObservables.has(n)||this._elementObservables.set(n,new V(e=>{let i=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(n,{box:this._box}),()=>{this._resizeObserver?.unobserve(n),i.unsubscribe(),this._elementObservables.delete(n)}}).pipe(j(e=>e.filter(i=>i.target===n)),xe(e=>e.length>0),_f({bufferSize:1,refCount:!0}),He(this._destroyed))),this._elementObservables.get(n)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear()}},_E=(()=>{class t{_cleanupErrorListener;_observers=new Map;_ngZone=m(I);constructor(){typeof ResizeObserver<"u"}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.()}observe(e,i){let r=i?.box||"content-box";return this._observers.has(r)||this._observers.set(r,new Vb(r)),this._observers.get(r).observe(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var Aa=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=L({type:t,selectors:[["mat-label"]]})}return t})(),DP=new y("MatError");var vm=(()=>{class t{align="start";id=m(un).getId("mat-mdc-hint-");static \u0275fac=function(i){return new(i||t)};static \u0275dir=L({type:t,selectors:[["mat-hint"]],hostAttrs:[1,"mat-mdc-form-field-hint","mat-mdc-form-field-bottom-align"],hostVars:4,hostBindings:function(i,r){i&2&&(gr("id",r.id),Se("align",null),z("mat-mdc-form-field-hint-end",r.align==="end"))},inputs:{align:"align",id:"id"}})}return t})(),NP=new y("MatPrefix");var NE=new y("MatSuffix"),ym=(()=>{class t{set _isTextSelector(e){this._isText=!0}_isText=!1;static \u0275fac=function(i){return new(i||t)};static \u0275dir=L({type:t,selectors:[["","matSuffix",""],["","matIconSuffix",""],["","matTextSuffix",""]],inputs:{_isTextSelector:[0,"matTextSuffix","_isTextSelector"]},features:[Fe([{provide:NE,useExisting:t}])]})}return t})(),IE=new y("FloatingLabelParent"),wE=(()=>{class t{_elementRef=m(K);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize()}_floating=!1;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe()}_monitorResize=!1;_resizeObserver=m(_E);_ngZone=m(I);_parent=m(IE);_resizeSubscription=new ke;ngOnDestroy(){this._resizeSubscription.unsubscribe()}getWidth(){return IP(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized())}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:"border-box"}).subscribe(()=>this._handleResize())})}static \u0275fac=function(i){return new(i||t)};static \u0275dir=L({type:t,selectors:[["label","matFormFieldFloatingLabel",""]],hostAttrs:[1,"mdc-floating-label","mat-mdc-floating-label"],hostVars:2,hostBindings:function(i,r){i&2&&z("mdc-floating-label--float-above",r.floating)},inputs:{floating:"floating",monitorResize:"monitorResize"}})}return t})();function IP(t){let n=t;if(n.offsetParent!==null)return n.scrollWidth;let e=n.cloneNode(!0);e.style.setProperty("position","absolute"),e.style.setProperty("transform","translate(-9999px, -9999px)"),document.documentElement.appendChild(e);let i=e.scrollWidth;return e.remove(),i}var xE="mdc-line-ripple--active",bm="mdc-line-ripple--deactivating",SE=(()=>{class t{_elementRef=m(K);_cleanupTransitionEnd;constructor(){let e=m(I),i=m(Ke);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=i.listen(this._elementRef.nativeElement,"transitionend",this._handleTransitionEnd)})}activate(){let e=this._elementRef.nativeElement.classList;e.remove(bm),e.add(xE)}deactivate(){this._elementRef.nativeElement.classList.add(bm)}_handleTransitionEnd=e=>{let i=this._elementRef.nativeElement.classList,r=i.contains(bm);e.propertyName==="opacity"&&r&&i.remove(xE,bm)};ngOnDestroy(){this._cleanupTransitionEnd()}static \u0275fac=function(i){return new(i||t)};static \u0275dir=L({type:t,selectors:[["div","matFormFieldLineRipple",""]],hostAttrs:[1,"mdc-line-ripple"]})}return t})(),CE=(()=>{class t{_elementRef=m(K);_ngZone=m(I);open=!1;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,i=e.querySelector(".mdc-floating-label");i?(e.classList.add("mdc-notched-outline--upgraded"),typeof requestAnimationFrame=="function"&&(i.style.transitionDuration="0s",this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>i.style.transitionDuration="")}))):e.classList.add("mdc-notched-outline--no-label")}_setNotchWidth(e){let i=this._notch.nativeElement;!this.open||!e?i.style.width="":i.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`}_setMaxWidth(e){this._notch.nativeElement.style.setProperty("--mat-form-field-notch-max-width",`calc(100% - ${e}px)`)}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["notch"];return F({type:t,selectors:[["div","matFormFieldNotchedOutline",""]],viewQuery:function(o,a){if(o&1&&lt(e,5),o&2){let s;X(s=J())&&(a._notch=s.first)}},hostAttrs:[1,"mdc-notched-outline"],hostVars:2,hostBindings:function(o,a){o&2&&z("mdc-notched-outline--notched",a.open)},inputs:{open:[0,"matFormFieldNotchedOutlineOpen","open"]},ngContentSelectors:["*"],decls:5,vars:0,consts:[["notch",""],[1,"mat-mdc-notch-piece","mdc-notched-outline__leading"],[1,"mat-mdc-notch-piece","mdc-notched-outline__notch"],[1,"mat-mdc-notch-piece","mdc-notched-outline__trailing"]],template:function(o,a){o&1&&(Oe(),Vt(0,"div",1),ht(1,"div",2,0),H(3),gt(),Vt(4,"div",3))},encapsulation:2})})()}return t})(),jb=(()=>{class t{id;ngField=null;ngControl=null;focused=!1;empty=!1;shouldLabelFloat=!1;required=!1;disabled=!1;errorState=!1;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;stateChanges=null;value;static \u0275fac=function(i){return new(i||t)};static \u0275dir=L({type:t})}return t})();var Bb=new y("MatFormField"),kP=new y("MAT_FORM_FIELD_DEFAULT_OPTIONS"),EE="fill",MP="auto",DE="fixed",TP="translateY(-50%)",zi=(()=>{class t{_elementRef=m(K);_changeDetectorRef=m(Ge);_platform=m(Ve);_idGenerator=m(un);_ngZone=m(I);_defaults=m(kP,{optional:!0});_currentDirection;_unwrapMaybeSignal(e){return Tn(e)?e():e}_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=Bs("iconPrefixContainer");_textPrefixContainerSignal=Bs("textPrefixContainer");_iconSuffixContainerSignal=Bs("iconSuffixContainer");_textSuffixContainerSignal=Bs("textSuffixContainer");_prefixSuffixContainers=Ot(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=E0(Aa);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=vt(e)}_hideRequiredMarker=!1;color="primary";get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||MP}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck())}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let i=e||this._defaults?.appearance||EE;this._appearanceSignal.set(i)}_appearanceSignal=re(EE);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||DE}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||DE}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints()}_hintLabel="";_hasIconPrefix=!1;_hasTextPrefix=!1;_hasIconSuffix=!1;_hasTextSuffix=!1;_labelId=this._idGenerator.getId("mat-mdc-form-field-label-");_hintLabelId=this._idGenerator.getId("mat-mdc-hint-");_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e}_destroyed=new k;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=Ct();constructor(){let e=this._defaults,i=m(Bi);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),Mn(()=>this._currentDirection=i.valueSignal()),this._syncOutlineLabelOffset()}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-form-field-animations-enabled")},300)}),this._changeDetectorRef.detectChanges()}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix()}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=Il(this._control.ngField)?null:this._control.ngControl.control.validator),this._previousControl=this._control,this._changeDetectorRef.markForCheck()),this._control.ngControl&&this._control.ngControl.control&&!Il(this._control.ngField)&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck()}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete()}getLabelId=Ot(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel="always")}_initializeControl(e){let i=this._control,r="mat-mdc-form-field-type-";e&&this._elementRef.nativeElement.classList.remove(r+e.controlType),i.controlType&&this._elementRef.nativeElement.classList.add(r+i.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=i.stateChanges?.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck()}),this._describedByChanges?.unsubscribe(),this._describedByChanges=i.stateChanges?.pipe(gi([void 0,void 0]),j(()=>[this._unwrapMaybeSignal(i.errorState),i.userAriaDescribedBy]),vf(),xe(([[o,a],[s,l]])=>o!==s||a!==l)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),i.ngControl&&i.ngControl.valueChanges&&!Il(i.ngField)&&(this._valueChanges=i.ngControl.valueChanges.pipe(He(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()))}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText)}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),Br(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck()})}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck()}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck()}),this._validateHints(),this._syncDescribedByIds()}_assertFormFieldControl(){this._control}_updateFocusState(){let e=this._unwrapMaybeSignal(this._control.focused);e&&!this._isFocused?(this._isFocused=!0,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=!1,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle("mat-focused",e),this._textField?.nativeElement.classList.toggle("mdc-text-field--focused",e)}_syncOutlineLabelOffset(){cg({earlyRead:()=>{if(this._appearanceSignal()!=="outline")return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset())});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:"border-box"})}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())})}_shouldAlwaysFloat(){return this.floatLabel==="always"}_hasOutline(){return this.appearance==="outline"}_forceDisplayInfixLabel(){return!this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=Ot(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._shouldAlwaysFloat()||this._unwrapMaybeSignal(this._control.shouldLabelFloat):!1}_shouldForward(e){let i=this._control?.ngField||this._control?.ngControl;if(!i)return!1;if(Il(i)){let r=i();return e==="valid"?r.valid():e==="dirty"?r.dirty():e==="touched"?r.touched():e==="pending"?r.pending():e==="untouched"?!r.touched():e==="pristine"?!r.dirty():e==="invalid"?!r.valid():!1}else{let r=i;return e==="valid"?r.valid:e==="dirty"?r.dirty:e==="touched"?r.touched:e==="pending"?r.pending:e==="untouched"?r.untouched:e==="pristine"?r.pristine:e==="invalid"?r.invalid:!1}}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._unwrapMaybeSignal(this._control.errorState)?"error":"hint"}_handleLabelResized(){this._refreshOutlineNotchWidth()}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth())}_processHints(){this._validateHints(),this._syncDescribedByIds()}_validateHints(){this._hintChildren}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy=="string"&&e.push(...this._control.userAriaDescribedBy.split(" ")),this._getSubscriptMessageType()==="hint"){let o=this._hintChildren?this._hintChildren.find(s=>s.align==="start"):null,a=this._hintChildren?this._hintChildren.find(s=>s.align==="end"):null;o?e.push(o.id):this._hintLabel&&e.push(this._hintLabelId),a&&e.push(a.id)}else this._errorChildren&&e.push(...this._errorChildren.map(o=>o.id));let i=this._control.describedByIds,r;if(i){let o=this._describedByIds||e;r=e.concat(i.filter(a=>a&&!o.includes(a)))}else r=e;this._control.setDescribedByIds(r),this._describedByIds=e}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return["",null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,i=this._textPrefixContainer?.nativeElement,r=this._iconSuffixContainer?.nativeElement,o=this._textSuffixContainer?.nativeElement,a=e?.getBoundingClientRect().width??0,s=i?.getBoundingClientRect().width??0,l=r?.getBoundingClientRect().width??0,c=o?.getBoundingClientRect().width??0,d=this._currentDirection==="rtl"?"-1":"1",u=`${a+s}px`,f=`calc(${d} * (${u} + var(--mat-mdc-form-field-label-offset-x, 0px)))`,h=`var(--mat-mdc-form-field-label-transform, ${TP} translateX(${f}))`,v=a+s+l+c;return[h,v]}_writeOutlinedLabelStyles(e){if(e!==null){let[i,r]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=i),r!==null&&this._notchedOutline?._setMaxWidth(r)}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let i=e.getRootNode();return i&&i!==e}return document.documentElement.contains(e)}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["iconPrefixContainer"],i=["textPrefixContainer"],r=["iconSuffixContainer"],o=["textSuffixContainer"],a=["textField"],s=["*",[["mat-label"]],[["","matPrefix",""],["","matIconPrefix",""]],[["","matTextPrefix",""]],[["","matTextSuffix",""]],[["","matSuffix",""],["","matIconSuffix",""]],[["mat-error"],["","matError",""]],[["mat-hint",3,"align","end"]],[["mat-hint","align","end"]]],l=["*","mat-label","[matPrefix], [matIconPrefix]","[matTextPrefix]","[matTextSuffix]","[matSuffix], [matIconSuffix]","mat-error, [matError]","mat-hint:not([align='end'])","mat-hint[align='end']"];function c($,ve){$&1&&Le(0,"span",21)}function d($,ve){if($&1&&(x(0,"label",20),H(1,1),he(2,c,1,0,"span",21),S()),$&2){let _=Re(2);Ne("floating",_._shouldLabelFloat())("monitorResize",_._hasOutline())("id",_._labelId),Se("for",_._control.disableAutomaticLabeling?null:_._control.id),D(2),ge(!_.hideRequiredMarker&&_._unwrapMaybeSignal(_._control.required)?2:-1)}}function u($,ve){if($&1&&he(0,d,3,5,"label",20),$&2){let _=Re();ge(_._hasFloatingLabel()?0:-1)}}function p($,ve){$&1&&Le(0,"div",7)}function f($,ve){}function h($,ve){if($&1&&uo(0,f,0,0,"ng-template",13),$&2){Re(2);let _=sn(1);Ne("ngTemplateOutlet",_)}}function v($,ve){if($&1&&(x(0,"div",9),he(1,h,1,1,null,13),S()),$&2){let _=Re();Ne("matFormFieldNotchedOutlineOpen",_._shouldLabelFloat()),D(),ge(_._forceDisplayInfixLabel()?-1:1)}}function w($,ve){$&1&&(x(0,"div",10,2),H(2,2),S())}function C($,ve){$&1&&(x(0,"div",11,3),H(2,3),S())}function N($,ve){}function me($,ve){if($&1&&uo(0,N,0,0,"ng-template",13),$&2){Re();let _=sn(1);Ne("ngTemplateOutlet",_)}}function ze($,ve){$&1&&(x(0,"div",14,4),H(2,4),S())}function Et($,ve){$&1&&(x(0,"div",15,5),H(2,5),S())}function yt($,ve){$&1&&Le(0,"div",16)}function Qe($,ve){$&1&&(x(0,"div",18),H(1,6),S())}function Ye($,ve){if($&1&&(x(0,"mat-hint",22),be(1),S()),$&2){let _=Re(2);Ne("id",_._hintLabelId),D(),Zt(_.hintLabel)}}function ut($,ve){if($&1&&(x(0,"div",19),he(1,Ye,2,2,"mat-hint",22),H(2,7),Le(3,"div",23),H(4,8),S()),$&2){let _=Re();D(),ge(_.hintLabel?1:-1)}}return F({type:t,selectors:[["mat-form-field"]],contentQueries:function(ve,_,we){if(ve&1&&(Wd(we,_._labelChild,Aa,5),jt(we,jb,5)(we,NP,5)(we,NE,5)(we,DP,5)(we,vm,5)),ve&2){Kd();let _t;X(_t=J())&&(_._formFieldControl=_t.first),X(_t=J())&&(_._prefixChildren=_t),X(_t=J())&&(_._suffixChildren=_t),X(_t=J())&&(_._errorChildren=_t),X(_t=J())&&(_._hintChildren=_t)}},viewQuery:function(ve,_){if(ve&1&&(qd(_._iconPrefixContainerSignal,e,5)(_._textPrefixContainerSignal,i,5)(_._iconSuffixContainerSignal,r,5)(_._textSuffixContainerSignal,o,5),lt(a,5)(e,5)(i,5)(r,5)(o,5)(wE,5)(CE,5)(SE,5)),ve&2){Kd(4);let we;X(we=J())&&(_._textField=we.first),X(we=J())&&(_._iconPrefixContainer=we.first),X(we=J())&&(_._textPrefixContainer=we.first),X(we=J())&&(_._iconSuffixContainer=we.first),X(we=J())&&(_._textSuffixContainer=we.first),X(we=J())&&(_._floatingLabel=we.first),X(we=J())&&(_._notchedOutline=we.first),X(we=J())&&(_._lineRipple=we.first)}},hostAttrs:[1,"mat-mdc-form-field"],hostVars:38,hostBindings:function(ve,_){ve&2&&z("mat-mdc-form-field-label-always-float",_._shouldAlwaysFloat())("mat-mdc-form-field-has-icon-prefix",_._hasIconPrefix)("mat-mdc-form-field-has-icon-suffix",_._hasIconSuffix)("mat-form-field-invalid",_._unwrapMaybeSignal(_._control.errorState))("mat-form-field-disabled",_._unwrapMaybeSignal(_._control.disabled))("mat-form-field-autofilled",_._unwrapMaybeSignal(_._control.autofilled))("mat-form-field-appearance-fill",_.appearance=="fill")("mat-form-field-appearance-outline",_.appearance=="outline")("mat-form-field-hide-placeholder",_._hasFloatingLabel()&&!_._shouldLabelFloat())("mat-primary",_.color!=="accent"&&_.color!=="warn")("mat-accent",_.color==="accent")("mat-warn",_.color==="warn")("ng-untouched",_._shouldForward("untouched"))("ng-touched",_._shouldForward("touched"))("ng-pristine",_._shouldForward("pristine"))("ng-dirty",_._shouldForward("dirty"))("ng-valid",_._shouldForward("valid"))("ng-invalid",_._shouldForward("invalid"))("ng-pending",_._shouldForward("pending"))},inputs:{hideRequiredMarker:"hideRequiredMarker",color:"color",floatLabel:"floatLabel",appearance:"appearance",subscriptSizing:"subscriptSizing",hintLabel:"hintLabel"},exportAs:["matFormField"],features:[Fe([{provide:Bb,useExisting:t},{provide:IE,useExisting:t}])],ngContentSelectors:l,decls:18,vars:21,consts:[["labelTemplate",""],["textField",""],["iconPrefixContainer",""],["textPrefixContainer",""],["textSuffixContainer",""],["iconSuffixContainer",""],[1,"mat-mdc-text-field-wrapper","mdc-text-field",3,"click"],[1,"mat-mdc-form-field-focus-overlay"],[1,"mat-mdc-form-field-flex"],["matFormFieldNotchedOutline","",3,"matFormFieldNotchedOutlineOpen"],[1,"mat-mdc-form-field-icon-prefix"],[1,"mat-mdc-form-field-text-prefix"],[1,"mat-mdc-form-field-infix"],[3,"ngTemplateOutlet"],[1,"mat-mdc-form-field-text-suffix"],[1,"mat-mdc-form-field-icon-suffix"],["matFormFieldLineRipple",""],["aria-atomic","true","aria-live","polite",1,"mat-mdc-form-field-subscript-wrapper","mat-mdc-form-field-bottom-align"],[1,"mat-mdc-form-field-error-wrapper"],[1,"mat-mdc-form-field-hint-wrapper"],["matFormFieldFloatingLabel","",3,"floating","monitorResize","id"],["aria-hidden","true",1,"mat-mdc-form-field-required-marker","mdc-floating-label--required"],[3,"id"],[1,"mat-mdc-form-field-hint-spacer"]],template:function(ve,_){if(ve&1&&(Oe(s),uo(0,u,1,1,"ng-template",null,0,Zd),x(2,"div",6,1),se("click",function(_t){return _._control.onContainerClick(_t)}),he(4,p,1,0,"div",7),x(5,"div",8),he(6,v,2,2,"div",9),he(7,w,3,0,"div",10),he(8,C,3,0,"div",11),x(9,"div",12),he(10,me,1,1,null,13),H(11),S(),he(12,ze,3,0,"div",14),he(13,Et,3,0,"div",15),S(),he(14,yt,1,0,"div",16),S(),x(15,"div",17),he(16,Qe,2,0,"div",18)(17,ut,5,1,"div",19),S()),ve&2){let we,_t=_._unwrapMaybeSignal(_._control.disabled);D(2),z("mdc-text-field--filled",!_._hasOutline())("mdc-text-field--outlined",_._hasOutline())("mdc-text-field--no-label",!_._hasFloatingLabel())("mdc-text-field--disabled",_t)("mdc-text-field--invalid",_._unwrapMaybeSignal(_._control.errorState)),D(2),ge(!_._hasOutline()&&!_t?4:-1),D(2),ge(_._hasOutline()?6:-1),D(),ge(_._hasIconPrefix?7:-1),D(),ge(_._hasTextPrefix?8:-1),D(2),ge(!_._hasOutline()||_._forceDisplayInfixLabel()?10:-1),D(2),ge(_._hasTextSuffix?12:-1),D(),ge(_._hasIconSuffix?13:-1),D(),ge(_._hasOutline()?-1:14),D(),z("mat-mdc-form-field-subscript-dynamic-size",_.subscriptSizing==="dynamic");let Ul=_._getSubscriptMessageType();D(),ge((we=Ul)==="error"?16:we==="hint"?17:-1)}},dependencies:[wE,CE,gg,SE,vm],styles:[`.mdc-text-field {
  display: inline-flex;
  align-items: baseline;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  will-change: opacity, transform, color;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.mdc-text-field__input {
  width: 100%;
  min-width: 0;
  border: none;
  border-radius: 0;
  background: none;
  padding: 0;
  -moz-appearance: none;
  -webkit-appearance: none;
  height: 28px;
}
.mdc-text-field__input::-webkit-calendar-picker-indicator, .mdc-text-field__input::-webkit-search-cancel-button {
  display: none;
}
.mdc-text-field__input::-ms-clear {
  display: none;
}
.mdc-text-field__input:focus {
  outline: none;
}
.mdc-text-field__input:invalid {
  box-shadow: none;
}
.mdc-text-field__input::placeholder {
  opacity: 0;
}
.mdc-text-field__input::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field__input::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field__input:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mdc-text-field--focused .mdc-text-field__input::placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  opacity: 1;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field--%NS%disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--outlined .mdc-text-field__input, .mdc-text-field--filled.mdc-text-field--no-label .mdc-text-field__input {
  height: 100%;
}
.mdc-text-field--outlined .mdc-text-field__input {
  display: flex;
  border: none !important;
  background-color: transparent;
}
.mdc-text-field--disabled .mdc-text-field__input {
  pointer-events: auto;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-filled-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-filled-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-input-text-color, var(--%NS%mat-sys-on-surface));
  caret-color: var(--%NS%mat-form-field-outlined-caret-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-outlined-input-text-placeholder-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-filled-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--outlined.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--%NS%mat-form-field-outlined-error-caret-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-filled-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--%NS%mat-form-field-outlined-disabled-input-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-text-field__input {
    background-color: Window;
  }
}

.mdc-text-field--filled {
  height: 56px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-top-right-radius: var(--%NS%mat-form-field-filled-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) {
  background-color: var(--%NS%mat-form-field-filled-container-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled {
  background-color: var(--%NS%mat-form-field-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 4%, transparent));
}

.mdc-text-field--outlined {
  height: 56px;
  overflow: visible;
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
}
[dir=rtl] .mdc-text-field--outlined {
  padding-right: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)) + 4px);
  padding-left: max(16px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}

.mdc-floating-label {
  position: absolute;
  left: 0;
  transform-origin: left top;
  line-height: 1.15rem;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
  overflow: hidden;
  will-change: transform;
}
[dir=rtl] .mdc-floating-label {
  right: 0;
  left: auto;
  transform-origin: right top;
  text-align: right;
}
.mdc-text-field .mdc-floating-label {
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}
.mdc-notched-outline .mdc-floating-label {
  display: inline-block;
  position: relative;
  max-width: 100%;
}
.mdc-text-field--outlined .mdc-floating-label {
  left: 4px;
  right: auto;
}
[dir=rtl] .mdc-text-field--outlined .mdc-floating-label {
  left: auto;
  right: 4px;
}
.mdc-text-field--filled .mdc-floating-label {
  left: 16px;
  right: auto;
}
[dir=rtl] .mdc-text-field--filled .mdc-floating-label {
  left: auto;
  right: 16px;
}
.mdc-text-field--disabled .mdc-floating-label {
  cursor: default;
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-floating-label {
    z-index: 1;
  }
}
.mdc-text-field--filled.mdc-text-field--no-label .mdc-floating-label {
  display: none;
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-hover-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-filled-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--filled .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-filled-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-filled-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-filled-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-filled-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-label-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-focus-label-text-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-focus-label-text-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--%NS%mat-form-field-outlined-error-hover-label-text-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--outlined .mdc-floating-label {
  font-family: var(--%NS%mat-form-field-outlined-label-text-font, var(--%NS%mat-sys-body-large-font));
  font-size: var(--%NS%mat-form-field-outlined-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-form-field-outlined-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-form-field-outlined-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}

.mdc-floating-label--float-above {
  cursor: auto;
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--filled .mdc-floating-label--float-above {
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--outlined .mdc-floating-label--float-above {
  transform: translateY(-37.25px) scale(1);
  font-size: 0.75rem;
}
.mdc-notched-outline .mdc-floating-label--float-above {
  text-overflow: clip;
}
.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: 133.3333333333%;
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  transform: translateY(-34.75px) scale(0.75);
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: 1rem;
}

.mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 1px;
  margin-right: 0;
  content: "*";
}
[dir=rtl] .mdc-floating-label--%NS%required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 0;
  margin-right: 1px;
}

.mdc-notched-outline {
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  height: 100%;
  text-align: left;
  pointer-events: none;
}
[dir=rtl] .mdc-notched-outline {
  text-align: right;
}
.mdc-text-field--outlined .mdc-notched-outline {
  z-index: 1;
}

.mat-mdc-notch-piece {
  box-sizing: border-box;
  height: 100%;
  pointer-events: none;
  border: none;
  border-top: 1px solid;
  border-bottom: 1px solid;
}
.mdc-text-field--focused .mat-mdc-notch-piece {
  border-width: 2px;
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled) .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-outline-color, var(--%NS%mat-sys-outline));
  border-width: var(--%NS%mat-form-field-outlined-outline-width, 1px);
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-hover-outline-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-focus-outline-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-notched-outline .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-hover-outline-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--%NS%mat-form-field-outlined-error-focus-outline-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-notched-outline .mat-mdc-notch-piece {
  border-width: var(--%NS%mat-form-field-outlined-focus-outline-width, 2px);
}

.mdc-notched-outline__leading {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__leading {
  width: max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small)));
}
[dir=rtl] .mdc-notched-outline__leading {
  border-left: none;
  border-right: 1px solid;
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__trailing {
  flex-grow: 1;
  border-left: none;
  border-right: 1px solid;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}
[dir=rtl] .mdc-notched-outline__trailing {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small));
}

.mdc-notched-outline__notch {
  flex: 0 0 auto;
  width: auto;
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__notch {
  max-width: min(var(--%NS%mat-form-field-notch-max-width, 100%), calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  max-width: min(100%, calc(100% - max(12px, var(--%NS%mat-form-field-outlined-container-shape, var(--%NS%mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 1px;
}
.mdc-text-field--focused.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 2px;
}
.mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 0;
  padding-right: 8px;
  border-top: none;
}
[dir=rtl] .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 8px;
  padding-right: 0;
}
.mdc-notched-outline--no-label .mdc-notched-outline__notch {
  display: none;
}

.mdc-line-ripple::before, .mdc-line-ripple::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  border-bottom-style: solid;
  content: "";
}
.mdc-line-ripple::before {
  z-index: 1;
  border-bottom-width: var(--%NS%mat-form-field-filled-active-indicator-height, 1px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-active-indicator-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-hover-active-indicator-color, var(--%NS%mat-sys-on-surface));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-disabled-active-indicator-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-active-indicator-color, var(--%NS%mat-sys-error));
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled).mdc-text-field--%NS%invalid:not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-hover-active-indicator-color, var(--%NS%mat-sys-on-error-container));
}
.mdc-line-ripple::after {
  transform: scaleX(0);
  opacity: 0;
  z-index: 2;
}
.mdc-text-field--filled .mdc-line-ripple::after {
  border-bottom-width: var(--%NS%mat-form-field-filled-focus-active-indicator-height, 2px);
}
.mdc-text-field--%NS%filled:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-focus-active-indicator-color, var(--%NS%mat-sys-primary));
}
.mdc-text-field--filled.mdc-text-field--%NS%invalid:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--%NS%mat-form-field-filled-error-focus-active-indicator-color, var(--%NS%mat-sys-error));
}

.mdc-line-ripple--%NS%active::after {
  transform: scaleX(1);
  opacity: 1;
}

.mdc-line-ripple--%NS%deactivating::after {
  opacity: 0;
}

.mdc-text-field--disabled {
  pointer-events: none;
}

.mat-mdc-form-field-textarea-control {
  vertical-align: middle;
  resize: vertical;
  box-sizing: border-box;
  height: auto;
  margin: 0;
  padding: 0;
  border: none;
  overflow: auto;
}

.mat-mdc-form-field-input-control.mat-mdc-form-field-input-control {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font: inherit;
  letter-spacing: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  border: none;
}

.mat-mdc-form-field .mat-mdc-floating-label.mdc-floating-label {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  line-height: normal;
  pointer-events: all;
  will-change: auto;
}

.mat-mdc-form-field:not(.mat-form-field-disabled) .mat-mdc-floating-label.mdc-floating-label {
  cursor: inherit;
}

.mdc-text-field--%NS%no-label:not(.mdc-text-field--textarea) .mat-mdc-form-field-input-control.mdc-text-field__input,
.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control {
  height: auto;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control.mdc-text-field__input[type=color] {
  height: 23px;
}

.mat-mdc-text-field-wrapper {
  height: auto;
  flex: auto;
  will-change: auto;
}

.mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-left: 0;
  --%NS%mat-mdc-form-field-label-offset-x: -16px;
}

.mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

[dir=rtl] .mat-mdc-text-field-wrapper {
  padding-left: 16px;
  padding-right: 16px;
}
[dir=rtl] .mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-left: 0;
}
[dir=rtl] .mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

.mat-form-field-disabled .mdc-text-field__input::placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-moz-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input:-ms-input-placeholder {
  color: var(--%NS%mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-label-always-float .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
  opacity: 1;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-infix .mat-mdc-floating-label {
  left: auto;
  right: auto;
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-text-field__input {
  display: inline-block;
}

.mat-mdc-form-field .mat-mdc-text-field-wrapper.mdc-text-field .mdc-notched-outline__notch {
  padding-top: 0;
}

.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: 1px solid transparent;
}

[dir=rtl] .mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: none;
  border-right: 1px solid transparent;
}

.mat-mdc-form-field-infix {
  min-height: var(--%NS%mat-form-field-container-height, 56px);
  padding-top: var(--%NS%mat-form-field-filled-with-label-container-padding-top, 24px);
  padding-bottom: var(--%NS%mat-form-field-filled-with-label-container-padding-bottom, 8px);
}
.mdc-text-field--outlined .mat-mdc-form-field-infix, .mdc-text-field--no-label .mat-mdc-form-field-infix {
  padding-top: var(--%NS%mat-form-field-container-vertical-padding, 16px);
  padding-bottom: var(--%NS%mat-form-field-container-vertical-padding, 16px);
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-floating-label {
  top: calc(var(--%NS%mat-form-field-container-height, 56px) / 2);
}

.mdc-text-field--filled .mat-mdc-floating-label {
  display: var(--%NS%mat-form-field-filled-label-display, block);
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  --%NS%mat-mdc-form-field-label-transform: translateY(calc(calc(6.75px + var(--%NS%mat-form-field-container-height, 56px) / 2) * -1))
    scale(var(--%NS%mat-mdc-form-field-floating-label-scale, 0.75));
  transform: var(--%NS%mat-mdc-form-field-label-transform);
}

@keyframes _mat-form-field-subscript-animation {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.mat-mdc-form-field-subscript-wrapper {
  box-sizing: border-box;
  width: 100%;
  position: relative;
}

.mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-error-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 0 16px;
  opacity: 1;
  transform: translateY(0);
  animation: _mat-form-field-subscript-animation 0ms cubic-bezier(0.55, 0, 0.55, 0.2);
}

.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-error-wrapper {
  position: static;
}

.mat-mdc-form-field-bottom-align::before {
  content: "";
  display: inline-block;
  height: 16px;
}

.mat-mdc-form-field-bottom-align.mat-mdc-form-field-subscript-dynamic-size::before {
  content: unset;
}

.mat-mdc-form-field-hint-end {
  order: 1;
}

.mat-mdc-form-field-hint-wrapper {
  display: flex;
}

.mat-mdc-form-field-hint-spacer {
  flex: 1 0 1em;
}

.mat-mdc-form-field-error {
  display: block;
  color: var(--%NS%mat-form-field-error-text-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-subscript-wrapper,
.mat-mdc-form-field-bottom-align::before {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-subscript-text-font, var(--%NS%mat-sys-body-small-font));
  line-height: var(--%NS%mat-form-field-subscript-text-line-height, var(--%NS%mat-sys-body-small-line-height));
  font-size: var(--%NS%mat-form-field-subscript-text-size, var(--%NS%mat-sys-body-small-size));
  letter-spacing: var(--%NS%mat-form-field-subscript-text-tracking, var(--%NS%mat-sys-body-small-tracking));
  font-weight: var(--%NS%mat-form-field-subscript-text-weight, var(--%NS%mat-sys-body-small-weight));
}

.mat-mdc-form-field-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  opacity: 0;
  pointer-events: none;
  background-color: var(--%NS%mat-form-field-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-form-field.mat-focused .mat-mdc-form-field-focus-overlay {
  opacity: var(--%NS%mat-form-field-focus-state-layer-opacity, 0);
}

select.mat-mdc-form-field-input-control {
  -moz-appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  display: inline-flex;
  box-sizing: border-box;
}
select.mat-mdc-form-field-input-control:not(:disabled) {
  cursor: pointer;
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option {
  color: var(--%NS%mat-form-field-select-option-text-color, var(--%NS%mat-sys-neutral10));
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option:disabled {
  color: var(--%NS%mat-form-field-select-disabled-option-text-color, color-mix(in srgb, var(--%NS%mat-sys-neutral10) 38%, transparent));
}

.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  content: "";
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid;
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -2.5px;
  pointer-events: none;
  color: var(--%NS%mat-form-field-enabled-select-arrow-color, var(--%NS%mat-sys-on-surface-variant));
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  right: auto;
  left: 0;
}
.mat-mdc-form-field-type-mat-native-select.mat-focused .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-focus-select-arrow-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-form-field-type-mat-native-select.mat-form-field-disabled .mat-mdc-form-field-infix::after {
  color: var(--%NS%mat-form-field-disabled-select-arrow-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 15px;
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 0;
  padding-left: 15px;
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill .mat-mdc-text-field-wrapper {
    outline: solid 1px;
  }
}
@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-form-field-disabled .mat-mdc-text-field-wrapper {
    outline-color: GrayText;
  }
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper {
    outline: dashed 3px;
  }
}

@media (forced-colors: active) {
  .mat-mdc-form-field.mat-focused .mdc-notched-outline {
    border: dashed 3px;
  }
}

.mat-mdc-form-field-input-control[type=date], .mat-mdc-form-field-input-control[type=datetime], .mat-mdc-form-field-input-control[type=datetime-local], .mat-mdc-form-field-input-control[type=month], .mat-mdc-form-field-input-control[type=week], .mat-mdc-form-field-input-control[type=time] {
  line-height: 1;
}
.mat-mdc-form-field-input-control::-webkit-datetime-edit {
  line-height: 1;
  padding: 0;
  margin-bottom: -2px;
}

.mat-mdc-form-field {
  --%NS%mat-mdc-form-field-floating-label-scale: 0.75;
  display: inline-flex;
  flex-direction: column;
  min-width: 0;
  text-align: left;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--%NS%mat-form-field-container-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-form-field-container-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-form-field-container-text-size, var(--%NS%mat-sys-body-large-size));
  letter-spacing: var(--%NS%mat-form-field-container-text-tracking, var(--%NS%mat-sys-body-large-tracking));
  font-weight: var(--%NS%mat-form-field-container-text-weight, var(--%NS%mat-sys-body-large-weight));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-floating-label--float-above {
  font-size: calc(var(--%NS%mat-form-field-outlined-label-text-populated-size) * var(--%NS%mat-mdc-form-field-floating-label-scale));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: var(--%NS%mat-form-field-outlined-label-text-populated-size);
}
[dir=rtl] .mat-mdc-form-field {
  text-align: right;
}

.mat-mdc-form-field-flex {
  display: inline-flex;
  align-items: baseline;
  box-sizing: border-box;
  width: 100%;
}

.mat-mdc-text-field-wrapper {
  width: 100%;
  z-index: 0;
}

.mat-mdc-form-field-icon-prefix,
.mat-mdc-form-field-icon-suffix {
  align-self: center;
  line-height: 0;
  pointer-events: auto;
  position: relative;
  z-index: 1;
}
.mat-mdc-form-field-icon-prefix > .mat-icon,
.mat-mdc-form-field-icon-suffix > .mat-icon {
  padding: 0 12px;
  box-sizing: content-box;
}

.mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-prefix {
  color: var(--%NS%mat-form-field-disabled-leading-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-disabled-trailing-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-invalid .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-trailing-icon-color, var(--%NS%mat-sys-error));
}
.mat-form-field-invalid:not(.mat-focused):not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-hover-trailing-icon-color, var(--%NS%mat-sys-on-error-container));
}
.mat-form-field-invalid.mat-focused .mat-mdc-text-field-wrapper .mat-mdc-form-field-icon-suffix {
  color: var(--%NS%mat-form-field-error-focus-trailing-icon-color, var(--%NS%mat-sys-error));
}

.mat-mdc-form-field-icon-prefix,
[dir=rtl] .mat-mdc-form-field-icon-suffix {
  padding: 0 4px 0 0;
}

.mat-mdc-form-field-icon-suffix,
[dir=rtl] .mat-mdc-form-field-icon-prefix {
  padding: 0 0 0 4px;
}

.mat-mdc-form-field-subscript-wrapper .mat-icon,
.mat-mdc-form-field label .mat-icon {
  width: 1em;
  height: 1em;
  font-size: inherit;
}

.mat-mdc-form-field-infix {
  flex: auto;
  min-width: 0;
  width: 180px;
  position: relative;
  box-sizing: border-box;
}
.mat-mdc-form-field-infix:has(textarea[cols]) {
  width: auto;
}

.mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: -1px;
  -webkit-clip-path: inset(-9em -999em -9em 1px);
  clip-path: inset(-9em -999em -9em 1px);
}
[dir=rtl] .mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: 0;
  margin-right: -1px;
  -webkit-clip-path: inset(-9em 1px -9em -999em);
  clip-path: inset(-9em 1px -9em -999em);
}

.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-floating-label {
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), color 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input {
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-moz-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-webkit-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input:-ms-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field--%NS%filled:not(.mdc-ripple-upgraded):focus .mdc-text-field__ripple::before {
  transition-duration: 75ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-line-ripple::after {
  transition: transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-error-wrapper {
  animation-duration: 300ms;
}

.mdc-notched-outline .mdc-floating-label {
  max-width: calc(100% + 1px);
}

.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: calc(133.3333333333% + 1px);
}
`],encapsulation:2})})()}return t})();var kE=(()=>{class t{isErrorState(e,i){return!!(e&&e.invalid&&(e.touched||i&&i.submitted))}isSignalErrorState(e){if(!e)return!1;let i=e().invalid(),r=e().touched();return i&&r}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var _m=class{_defaultMatcher;_parentFormGroup;_parentForm;_stateChanges;errorState=!1;matcher;ngControl;formField;constructor(n,e,i,r,o){this._defaultMatcher=n,this._parentFormGroup=i,this._parentForm=r,this._stateChanges=o,e?Tn(e.field)&&!e.updateValueAndValidity?(this.formField=e,this.ngControl=null):(this.formField=null,this.ngControl=e):this.ngControl=this.formField=null}updateErrorState(){let n=this.errorState,e=this._getCurrentErrorState(this.matcher||this._defaultMatcher);e!==n&&(this.errorState=e,this._stateChanges.next())}_getCurrentErrorState(n){if(this.formField&&n?.isSignalErrorState)return n.isSignalErrorState(this.formField.field())??!1;let e=this._parentFormGroup||this._parentForm,i=this.ngControl?this.ngControl.control:null;return n?.isErrorState(i,e)??!1}};var zb=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=te({type:t});static \u0275inj=ee({imports:[zi,dt]})}return t})();var OP=["button","checkbox","file","hidden","image","radio","range","reset","submit"],FP=new y("MAT_INPUT_CONFIG"),Ra=(()=>{class t{_elementRef=m(K);_platform=m(Ve);ngControl=m(Er,{optional:!0,self:!0});_autofillMonitor=m(bE);_ngZone=m(I);_formField=m(Bb,{optional:!0});_renderer=m(Ke);_uid=m(un).getId("mat-input-");_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=m(FP,{optional:!0});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=!1;_isNativeSelect=!1;_isTextarea=!1;_isInFormField=!1;focused=!1;stateChanges=new k;controlType="mat-input";autofilled=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=vt(e),this.focused&&(this.focused=!1,this.stateChanges.next())}_disabled=!1;get id(){return this._id}set id(e){this._id=e||this._uid}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(wl.required)??!1}set required(e){this._required=vt(e)}_required;get type(){return this._type}set type(e){this._type=e||"text",this._validateType(),!this._isTextarea&&Ob().has(this._type)&&(this._elementRef.nativeElement.type=this._type)}_type="text";get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(e){e!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(e):this._inputValueAccessor.value=e,this.stateChanges.next())}get readonly(){return this._readonly}set readonly(e){this._readonly=vt(e)}_readonly=!1;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e}_neverEmptyInputTypes=["date","datetime","datetime-local","month","time","week"].filter(e=>Ob().has(e));constructor(){let e=m(Eb,{optional:!0}),i=m(Db,{optional:!0}),r=m(kE),o=m(yE,{optional:!0,self:!0}),a=m(mm,{optional:!0,self:!0}),s=this._elementRef.nativeElement,l=s.nodeName.toLowerCase();o?Tn(o.value)?this._signalBasedValueAccessor=o:this._inputValueAccessor=o:this._inputValueAccessor=s,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(s,"keyup",this._iOSKeyupListener)}),this._errorStateTracker=new _m(r,a||this.ngControl,i,e,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=l==="select",this._isTextarea=l==="textarea",this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||!1,this._isNativeSelect&&(this.controlType=s.multiple?"mat-native-select-multiple":"mat-native-select"),this._signalBasedValueAccessor&&Mn(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next()})}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(e=>{this.autofilled=e.isAutofilled,this.stateChanges.next()})}ngOnChanges(){this.stateChanges.next()}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.()}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder()}focus(e){this._elementRef.nativeElement.focus(e)}updateErrorState(){this._errorStateTracker.updateErrorState()}_focusChanged(e){if(e!==this.focused){if(!this._isNativeSelect&&e&&this.disabled&&this.disabledInteractive){let i=this._elementRef.nativeElement;i.type==="number"?(i.type="text",i.setSelectionRange(0,0),i.type="number"):i.setSelectionRange(0,0)}this.focused=e,this.stateChanges.next()}}_onInput(){}_dirtyCheckNativeValue(){let e=this._elementRef.nativeElement.value;this._previousNativeValue!==e&&(this._previousNativeValue=e,this.stateChanges.next())}_dirtyCheckPlaceholder(){let e=this._getPlaceholder();if(e!==this._previousPlaceholder){let i=this._elementRef.nativeElement;this._previousPlaceholder=e,e?i.setAttribute("placeholder",e):i.removeAttribute("placeholder")}}_getPlaceholder(){return this.placeholder||null}_validateType(){OP.indexOf(this._type)>-1}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let e=this._elementRef.nativeElement.validity;return e&&e.badInput}get empty(){return!this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let e=this._elementRef.nativeElement,i=e.options[0];return this.focused||e.multiple||!this.empty||!!(e.selectedIndex>-1&&i&&i.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(e){let i=this._elementRef.nativeElement;e.length?i.setAttribute("aria-describedby",e.join(" ")):i.removeAttribute("aria-describedby")}onContainerClick(){this.focused||this.focus()}_isInlineSelect(){let e=this._elementRef.nativeElement;return this._isNativeSelect&&(e.multiple||e.size>1)}_iOSKeyupListener=e=>{let i=e.target;!i.value&&i.selectionStart===0&&i.selectionEnd===0&&(i.setSelectionRange(1,1),i.setSelectionRange(0,0))};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?"true":null}static \u0275fac=function(i){return new(i||t)};static \u0275dir=L({type:t,selectors:[["input","matInput",""],["textarea","matInput",""],["select","matNativeControl",""],["input","matNativeControl",""],["textarea","matNativeControl",""]],hostAttrs:[1,"mat-mdc-input-element"],hostVars:21,hostBindings:function(i,r){i&1&&se("focus",function(){return r._focusChanged(!0)})("blur",function(){return r._focusChanged(!1)})("input",function(){return r._onInput()}),i&2&&(gr("id",r.id)("disabled",r.disabled&&!r.disabledInteractive)("required",r.required),Se("name",r.name||null)("readonly",r._getReadonlyAttribute())("aria-disabled",r.disabled&&r.disabledInteractive?"true":null)("aria-invalid",r.empty&&r.required?null:r.errorState)("aria-required",r.required)("id",r.id),z("mat-input-server",r._isServer)("mat-mdc-form-field-textarea-control",r._isInFormField&&r._isTextarea)("mat-mdc-form-field-input-control",r._isInFormField)("mat-mdc-input-disabled-interactive",r.disabledInteractive)("mdc-text-field__input",r._isInFormField)("mat-mdc-native-select-inline",r._isInlineSelect()))},inputs:{disabled:"disabled",id:"id",placeholder:"placeholder",name:"name",required:"required",type:"type",errorStateMatcher:"errorStateMatcher",userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],value:"value",readonly:"readonly",disabledInteractive:[2,"disabledInteractive","disabledInteractive",ce]},exportAs:["matInput"],features:[Fe([{provide:jb,useExisting:t}]),rt]})}return t})(),ME=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=te({type:t});static \u0275inj=ee({imports:[zb,zb,vE,dt]})}return t})();var PP={capture:!0},LP=["focus","mousedown","mouseenter","touchstart"],Ub="mat-ripple-loader-uninitialized",Hb="mat-ripple-loader-class-name",TE="mat-ripple-loader-centered",wm="mat-ripple-loader-disabled",AE=(()=>{class t{_document=m(Z);_animationsDisabled=Ct();_globalRippleOptions=m(Ml,{optional:!0});_platform=m(Ve);_ngZone=m(I);_injector=m(fe);_eventCleanups;_hosts=new Map;constructor(){let e=m(St).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>LP.map(i=>e.listen(this._document,i,this._onInteraction,PP)))}ngOnDestroy(){let e=this._hosts.keys();for(let i of e)this.destroyRipple(i);this._eventCleanups.forEach(i=>i())}configureRipple(e,i){e.setAttribute(Ub,this._globalRippleOptions?.namespace??""),(i.className||!e.hasAttribute(Hb))&&e.setAttribute(Hb,i.className||""),i.centered&&e.setAttribute(TE,""),i.disabled&&e.setAttribute(wm,"")}setDisabled(e,i){let r=this._hosts.get(e);if(r){let o=i||this._isGloballyDisabled();r.target.rippleDisabled=o,!o&&!r.hasSetUpEvents&&(r.hasSetUpEvents=!0,r.renderer.setupTriggerEvents(e))}else i?e.setAttribute(wm,""):e.removeAttribute(wm)}_onInteraction=e=>{let i=Ln(e);if(i instanceof HTMLElement){let r=i.closest(`[${Ub}="${this._globalRippleOptions?.namespace??""}"]`);r&&this._createRipple(r)}};_createRipple(e){if(!this._document||this._hosts.has(e))return;e.querySelector(".mat-ripple")?.remove();let i=this._document.createElement("span");i.classList.add("mat-ripple",e.getAttribute(Hb)),e.append(i);let r=this._globalRippleOptions,o=this._animationsDisabled?0:r?.animation?.enterDuration??kl.enterDuration,a=this._animationsDisabled?0:r?.animation?.exitDuration??kl.exitDuration,s={rippleDisabled:this._isGloballyDisabled()||e.hasAttribute(wm),rippleConfig:{centered:e.hasAttribute(TE),terminateOnPointerUp:r?.terminateOnPointerUp,animation:{enterDuration:o,exitDuration:a}}},l=new wo(s,this._ngZone,i,this._platform,this._injector),c=!s.rippleDisabled;c&&l.setupTriggerEvents(e),this._hosts.set(e,{target:s,renderer:l,hasSetUpEvents:c}),e.removeAttribute(Ub)}_isGloballyDisabled(){return this._animationsDisabled||!!this._globalRippleOptions?.disabled}destroyRipple(e){let i=this._hosts.get(e);i&&(i.renderer._removeTriggerEvents(),this._hosts.delete(e))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var VP=new y("MAT_BUTTON_CONFIG");function RE(t){return t==null?void 0:zs(t)}var xm=(()=>{class t{_elementRef=m(K);_ngZone=m(I);_animationsDisabled=Ct();_config=m(VP,{optional:!0});_focusMonitor=m(ji);_cleanupClick;_renderer=m(Ke);_rippleLoader=m(AE);_isAnchor;_isFab=!1;color;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=e,this._updateRippleDisabled()}_disableRipple=!1;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._updateRippleDisabled()}_disabled=!1;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(e){this.tabIndex=e}showProgress=br(!1,{transform:ce});constructor(){m(Ut).load(Ir);let e=this._elementRef.nativeElement;this._isAnchor=e.tagName==="A",this.disabledInteractive=this._config?.disabledInteractive??!1,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(e,{className:"mat-mdc-button-ripple"})}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,!0),this._isAnchor&&this._setupAsAnchor()}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement)}focus(e="program",i){e?this._focusMonitor.focusVia(this._elementRef.nativeElement,e,i):this._elementRef.nativeElement.focus(i)}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?!0:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:!0}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled)}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"click",e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())}))}static \u0275fac=function(i){return new(i||t)};static \u0275dir=L({type:t,hostAttrs:[1,"mat-mdc-button-base"],hostVars:15,hostBindings:function(i,r){i&2&&(Se("disabled",r._getDisabledAttribute())("aria-disabled",r._getAriaDisabled())("tabindex",r._getTabIndex()),Mi(r.color?"mat-"+r.color:""),z("mat-mdc-button-progress-indicator-shown",r.showProgress())("mat-mdc-button-disabled",r.disabled)("mat-mdc-button-disabled-interactive",r.disabledInteractive)("mat-unthemed",!r.color)("_mat-animation-noopable",r._animationsDisabled))},inputs:{color:"color",disableRipple:[2,"disableRipple","disableRipple",ce],disabled:[2,"disabled","disabled",ce],ariaDisabled:[2,"aria-disabled","ariaDisabled",ce],disabledInteractive:[2,"disabledInteractive","disabledInteractive",ce],tabIndex:[2,"tabIndex","tabIndex",RE],_tabindex:[2,"tabindex","_tabindex",RE],showProgress:[1,"showProgress"]}})}return t})();var OE=new Map([["text",["mat-mdc-button"]],["filled",["mdc-button--unelevated","mat-mdc-unelevated-button"]],["elevated",["mdc-button--raised","mat-mdc-raised-button"]],["outlined",["mdc-button--outlined","mat-mdc-outlined-button"]],["tonal",["mat-tonal-button"]]]),xo=(()=>{class t extends xm{get appearance(){return this._appearance}set appearance(e){this.setAppearance(e||this._config?.defaultAppearance||"text")}_appearance=null;constructor(){super();let e=jP(this._elementRef.nativeElement);e&&this.setAppearance(e)}setAppearance(e){if(e===this._appearance)return;let i=this._elementRef.nativeElement.classList,r=this._appearance?OE.get(this._appearance):null,o=OE.get(e);r&&i.remove(...r),i.add(...o),this._appearance=e}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""],["",8,"material-symbols-outlined",3,"iconPositionEnd",""],["",8,"material-symbols-rounded",3,"iconPositionEnd",""],["",8,"material-symbols-sharp",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""],["","iconPositionEnd","",8,"material-symbols-outlined"],["","iconPositionEnd","",8,"material-symbols-rounded"],["","iconPositionEnd","",8,"material-symbols-sharp"]],[["","progressIndicator",""]]],i=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd]), .material-symbols-outlined:not([iconPositionEnd]), .material-symbols-rounded:not([iconPositionEnd]), .material-symbols-sharp:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd], .material-symbols-outlined[iconPositionEnd], .material-symbols-rounded[iconPositionEnd], .material-symbols-sharp[iconPositionEnd]","[progressIndicator]"];function r(o,a){o&1&&(ht(0,"div",2),H(1,3),gt())}return F({type:t,selectors:[["button","matButton",""],["a","matButton",""],["button","mat-button",""],["button","mat-raised-button",""],["button","mat-flat-button",""],["button","mat-stroked-button",""],["a","mat-button",""],["a","mat-raised-button",""],["a","mat-flat-button",""],["a","mat-stroked-button",""]],hostAttrs:[1,"mdc-button"],inputs:{appearance:[0,"matButton","appearance"]},exportAs:["matButton","matAnchor"],features:[_e],ngContentSelectors:i,decls:8,vars:5,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-mdc-button-progress-indicator-container"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(a,s){a&1&&(Oe(e),Vt(0,"span",0),H(1),ht(2,"span",1),H(3,1),gt(),H(4,2),he(5,r,2,0,"div",2),Vt(6,"span",3)(7,"span",4)),a&2&&(z("mdc-button__ripple",!s._isFab)("mdc-fab__ripple",s._isFab),D(5),ge(s.showProgress()?5:-1))},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--%NS%mat-button-text-horizontal-padding, 12px);
  height: var(--%NS%mat-button-text-container-height, 40px);
  font-family: var(--%NS%mat-button-text-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-text-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-text-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-text-label-text-transform);
  font-weight: var(--%NS%mat-button-text-label-text-weight, var(--%NS%mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-text-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--%NS%mat-button-text-label-text-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, .material-symbols-outlined, .material-symbols-rounded,
.material-symbols-sharp, mat-icon, [matButtonIcon]) {
  padding: 0 var(--%NS%mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-offset, -4px);
  margin-left: var(--%NS%mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-text-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-text-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-text-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-text-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-text-touch-target-size, 48px);
  display: var(--%NS%mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-filled-container-height, 40px);
  font-family: var(--%NS%mat-button-filled-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-filled-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-filled-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-filled-label-text-transform);
  font-weight: var(--%NS%mat-button-filled-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-filled-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-filled-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-state-layer-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-filled-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-filled-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-filled-touch-target-size, 48px);
  display: var(--%NS%mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--%NS%mat-button-filled-label-text-color, var(--%NS%mat-sys-on-primary));
  background-color: var(--%NS%mat-button-filled-container-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-filled-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-unelevated-button .mat-mdc-button-progress-indicator-container {
  --%NS%mat-progress-spinner-active-indicator-color: var(--%NS%mat-button-filled-progress-active-indicator-color, var(--%NS%mat-sys-on-primary));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-filled-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--%NS%mat-button-protected-container-elevation-shadow, var(--%NS%mat-sys-level1));
  height: var(--%NS%mat-button-protected-container-height, 40px);
  font-family: var(--%NS%mat-button-protected-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-protected-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-protected-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-protected-label-text-transform);
  font-weight: var(--%NS%mat-button-protected-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-protected-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-protected-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-protected-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-protected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-protected-touch-target-size, 48px);
  display: var(--%NS%mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--%NS%mat-button-protected-label-text-color, var(--%NS%mat-sys-primary));
  background-color: var(--%NS%mat-button-protected-container-color, var(--%NS%mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-protected-container-shape, var(--%NS%mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--%NS%mat-button-protected-hover-container-elevation-shadow, var(--%NS%mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--%NS%mat-button-protected-focus-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--%NS%mat-button-protected-pressed-container-elevation-shadow, var(--%NS%mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-protected-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--%NS%mat-button-protected-disabled-container-elevation-shadow, var(--%NS%mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-outlined-container-height, 40px);
  font-family: var(--%NS%mat-button-outlined-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-outlined-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-outlined-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-outlined-label-text-transform);
  font-weight: var(--%NS%mat-button-outlined-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  border-radius: var(--%NS%mat-button-outlined-container-shape, var(--%NS%mat-sys-corner-full));
  border-width: var(--%NS%mat-button-outlined-outline-width, 1px);
  padding: 0 var(--%NS%mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-outlined-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-primary) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-state-layer-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-outlined-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-outlined-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-outlined-touch-target-size, 48px);
  display: var(--%NS%mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--%NS%mat-button-outlined-label-text-color, var(--%NS%mat-sys-primary));
  border-color: var(--%NS%mat-button-outlined-outline-color, var(--%NS%mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  border-color: var(--%NS%mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--%NS%mat-button-tonal-container-height, 40px);
  font-family: var(--%NS%mat-button-tonal-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-tonal-label-text-size, var(--%NS%mat-sys-label-large-size));
  letter-spacing: var(--%NS%mat-button-tonal-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
  text-transform: var(--%NS%mat-button-tonal-label-text-transform);
  font-weight: var(--%NS%mat-button-tonal-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  padding: 0 var(--%NS%mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--%NS%mat-button-tonal-label-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-tonal-container-color, var(--%NS%mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--%NS%mat-button-tonal-container-shape, var(--%NS%mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-offset, -8px);
  margin-left: var(--%NS%mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--%NS%mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--%NS%mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--%NS%mat-button-tonal-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-secondary-container) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-state-layer-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-button-tonal-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-button-tonal-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-button-tonal-touch-target-size, 48px);
  display: var(--%NS%mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--%NS%mat-focus-indicator-border-width, 3px) + 3px) * -1);
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon,
.mat-mdc-button-progress-indicator-shown [matButtonIcon],
.mat-mdc-button-progress-indicator-shown .mdc-button__label {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})})()}return t})();function jP(t){return t.hasAttribute("mat-raised-button")?"elevated":t.hasAttribute("mat-stroked-button")?"outlined":t.hasAttribute("mat-flat-button")?"filled":t.hasAttribute("mat-button")?"text":null}var $b=(()=>{class t extends xm{constructor(){super(),this._rippleLoader.configureRipple(this._elementRef.nativeElement,{centered:!0})}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["*",[["","progressIndicator",""]]],i=["*","[progressIndicator]"];function r(o,a){o&1&&(ht(0,"div",1),H(1,1),gt())}return F({type:t,selectors:[["button","mat-icon-button",""],["a","mat-icon-button",""],["button","matIconButton",""],["a","matIconButton",""]],hostAttrs:[1,"mdc-icon-button","mat-mdc-icon-button"],exportAs:["matButton","matAnchor"],features:[_e],ngContentSelectors:i,decls:5,vars:1,consts:[[1,"mat-mdc-button-persistent-ripple","mdc-icon-button__ripple"],[1,"mat-mdc-button-progress-indicator-container"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(a,s){a&1&&(Oe(e),Vt(0,"span",0),H(1),he(2,r,2,0,"div",1),Vt(3,"span",2)(4,"span",3)),a&2&&(D(2),ge(s.showProgress()?2:-1))},styles:[`.mat-mdc-icon-button {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  border: none;
  outline: none;
  background-color: transparent;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  z-index: 0;
  overflow: visible;
  border-radius: var(--%NS%mat-icon-button-container-shape, var(--%NS%mat-sys-corner-full, 50%));
  flex-shrink: 0;
  text-align: center;
  width: var(--%NS%mat-icon-button-state-layer-size, 40px);
  height: var(--%NS%mat-icon-button-state-layer-size, 40px);
  padding: calc(calc(var(--%NS%mat-icon-button-state-layer-size, 40px) - var(--%NS%mat-icon-button-icon-size, 24px)) / 2);
  font-size: var(--%NS%mat-icon-button-icon-size, 24px);
  color: var(--%NS%mat-icon-button-icon-color, var(--%NS%mat-sys-on-surface-variant));
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-icon-button .mat-mdc-button-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-icon-button .mdc-button__label,
.mat-mdc-icon-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-icon-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-icon-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-ripple-element {
  background-color: var(--%NS%mat-icon-button-ripple-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface-variant) calc(var(--%NS%mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-icon-button-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-icon-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--%NS%mat-icon-button-disabled-state-layer-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-icon-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-mdc-icon-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mat-mdc-icon-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--%NS%mat-icon-button-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-icon-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--%NS%mat-icon-button-touch-target-size, 48px);
  display: var(--%NS%mat-icon-button-touch-target-display, block);
  left: 50%;
  width: var(--%NS%mat-icon-button-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-icon-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-icon-button[disabled], .mat-mdc-icon-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--%NS%mat-icon-button-disabled-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-icon-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-icon-button img,
.mat-mdc-icon-button svg {
  width: var(--%NS%mat-icon-button-icon-size, 24px);
  height: var(--%NS%mat-icon-button-icon-size, 24px);
  vertical-align: baseline;
}
.mat-mdc-icon-button .mat-mdc-button-progress-indicator-container .mdc-circular-progress__determinate-circle-graphic {
  width: inherit;
  height: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-progress-indicator-container .mdc-circular-progress__indeterminate-circle-graphic {
  height: 100%;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple {
  border-radius: var(--%NS%mat-icon-button-container-shape, var(--%NS%mat-sys-corner-full, 50%));
}
.mat-mdc-icon-button[hidden] {
  display: none;
}
.mat-mdc-icon-button.mat-unthemed:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-primary:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-accent:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-warn:not(.mdc-ripple-upgraded):focus::before {
  background: transparent;
  opacity: 1;
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})})()}return t})();var FE=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=te({type:t});static \u0275inj=ee({imports:[dt]})}return t})();function BP(t,n){if(t&1&&(x(0,"span",8),be(1),S()),t&2){let e=Re(2);D(),Zt(e.product)}}function zP(t,n){if(t&1&&(x(0,"div",7),be(1),he(2,BP,2,1,"span",8),S()),t&2){let e=Re();D(),da(" ",e.factor1," \xD7 ",e.factor2," = "),D(),ge(e.productVisible?2:-1)}}var PE=(()=>{class t{get product(){return this.factor1*this.factor2}constructor(){this.firstFactorValues=["1","2","3","4","5","6","7","8","9","10","11","12"],this.running=new We(!1),this.speed=new We(8),this.mixAndMatch=!1,this.factors=[1],this.factor1=1,this.factor2=1,this.productVisible=!1,this.disposed=new k}ngOnInit(){jr([this.speed,this.running]).pipe(Ue(([e,i])=>{let r=(11-e)*1e3;return i?ui(r,r).pipe(pi(i)):T(!1)}),He(this.disposed),xe(e=>e)).subscribe(()=>{this.productVisible&&this.chooseFactors(),this.productVisible=!this.productVisible}),this.running.pipe(zr(),He(this.disposed)).subscribe(e=>{e&&(this.productVisible=!1,this.chooseFactors())})}ngOnDestroy(){this.disposed.next()}factorSelected(e){let i=parseInt(this.firstFactorValues[e]);this.mixAndMatch?this.factors.includes(i)?this.factors=this.factors.filter(r=>r!==i):this.factors.push(i):this.factors=[i]}getHighlightIndices(){return this.factors.map(e=>this.firstFactorValues.indexOf(e.toFixed(0)))}toggleRunning(){this.running.next(!this.running.value)}chooseFactors(){this.factor1=this.factors[Math.floor(Math.random()*this.factors.length)];let e=0;do e=Math.floor(Math.random()*12);while(e===this.factor2);this.factor2=e}static{this.\u0275fac=function(i){return new(i||t)}}static{this.\u0275cmp=F({type:t,selectors:[["app-multiplication-facts"]],decls:24,vars:15,consts:[[1,"math-problem"],[1,"settings"],[1,"factor"],[3,"ngModelChange","ngModel"],[3,"indexClick","values","highlightIndices"],["matInput","","type","number","min","1","max","10",3,"ngModelChange","ngModel","disabled"],["matSuffix","","mat-raised-button","","color","primary",1,"start-button",3,"click"],[1,"problem-text"],[1,"answer"]],template:function(i,r){i&1&&(x(0,"div",0)(1,"h2"),be(2,"Multiplication Facts"),S(),x(3,"p"),be(4," Presents multiplication facts and their answers quickly. Try to get the right answer before it appears! "),S(),x(5,"div",1)(6,"div",2)(7,"h3"),be(8,"Select a Factor:"),S(),x(9,"p")(10,"mat-slide-toggle",3),jd(),Yd("ngModelChange",function(a){return tg(r.mixAndMatch,a)||(r.mixAndMatch=a),a}),S(),be(11," Mix & Match \u{1F92A}"),S(),x(12,"app-decimal-grid",4),se("indexClick",function(a){return r.factorSelected(a)}),S()(),x(13,"mat-form-field")(14,"mat-label"),be(15,"Speed (1-10)"),S(),x(16,"input",5),Ti(17,"async"),Ti(18,"async"),jd(),se("ngModelChange",function(a){return r.speed.next(a)}),S()(),x(19,"button",6),se("click",function(){return r.toggleRunning()}),be(20),Ti(21,"async"),S()(),he(22,zP,3,3,"div",7),Ti(23,"async"),S()),i&2&&(D(10),Qd("ngModel",r.mixAndMatch),Bd(),D(2),Ne("values",r.firstFactorValues)("highlightIndices",r.getHighlightIndices()),D(4),Ne("ngModel",Ai(17,7,r.speed))("disabled",Ai(18,9,r.running)),Bd(),D(4),Zt(Ai(21,11,r.running)?"Stop":"Start"),D(2),ge(Ai(23,13,r.running)?22:-1))},dependencies:[Lb,om,tm,Ib,UC,Cb,Sb,Nb,gm,zi,Aa,Ra,xo,ym,Hs],styles:[".factor[_ngcontent-%COMP%]{margin-bottom:2rem}.problem-text[_ngcontent-%COMP%]{font-size:2.4rem;border-radius:.2rem;padding:.5rem;margin-top:2rem;margin-right:2rem}.answer[_ngcontent-%COMP%]{text-decoration:underline}.start-button[_ngcontent-%COMP%]{margin-left:.6em}"],changeDetection:1})}}return t})();function UP(t,n){if(t&1){let e=an();x(0,"div",1)(1,"app-decimal-grid",2),se("indexClick",function(r){let o=Wt(e).$implicit,a=Re();return qt(a.onClick(r+o*10))}),S()()}if(t&2){let e=n.$implicit,i=Re();D(),Ne("values",i.values.slice(e*10,(e+1)*10))}}var LE=(()=>{class t{constructor(){this.count=2,this.currentValue="\u{1F601}",this.values=[],this.indexes=[]}ngOnChanges(e){let i=this.count*10;this.values.length<i?this.values.fill(null,this.values.length,i-1):this.values.length>i&&(this.values=this.values.slice(0,i-1)),e.count&&(this.indexes=Array.from(new Array(this.count).keys()))}onClick(e){this.values[e]=this.values[e]===this.currentValue?null:this.currentValue}clear(){this.values.fill(null,0,this.values.length)}static{this.\u0275fac=function(i){return new(i||t)}}static{this.\u0275cmp=F({type:t,selectors:[["app-decimal-grid-set"]],inputs:{count:"count",currentValue:"currentValue"},features:[rt],decls:3,vars:0,consts:[[1,"decimal-grid-set"],[1,"decimal-grid"],[3,"indexClick","values"]],template:function(i,r){i&1&&(x(0,"div",0),pr(1,UP,2,1,"div",1,fr),S()),i&2&&(D(),hr(r.indexes))},dependencies:[gm],styles:[".decimal-grid[_ngcontent-%COMP%]{margin-bottom:1em;margin-right:1em;display:inline-block}"],changeDetection:1})}}return t})();var HP=["decimalGridSet"],Sm=(()=>{class t{constructor(){this.currentEmoji="\u{1F601}",this.pyroVisible=!1}onEmojiChange(e){this.currentEmoji=e}showPyro(){this.pyroVisible=!0,setTimeout(()=>this.pyroVisible=!1,3e3)}static{this.\u0275fac=function(i){return new(i||t)}}static{this.\u0275dir=L({type:t,viewQuery:function(i,r){if(i&1&&lt(HP,5),i&2){let o;X(o=J())&&(r.decimalGridSet=o.first)}}})}}return t})();var Tl=class{_multiple;_emitChanges;compareWith;_selection=new Set;_deselectedToEmit=[];_selectedToEmit=[];_selected=null;get selected(){return this._selected||(this._selected=Array.from(this._selection.values())),this._selected}changed=new k;bulk={select:n=>this._select(n),deselect:n=>this._deselect(n),setSelection:n=>this._setSelection(n)};constructor(n=!1,e,i=!0,r){this._multiple=n,this._emitChanges=i,this.compareWith=r,e&&e.length&&(n?e.forEach(o=>this._markSelected(o)):this._markSelected(e[0]),this._selectedToEmit.length=0)}select(...n){return this._select(n)}deselect(...n){return this._deselect(n)}setSelection(...n){return this._setSelection(n)}toggle(n){return this.isSelected(n)?this.deselect(n):this.select(n)}clear(n=!0){this._unmarkAll();let e=this._hasQueuedChanges();return n&&this._emitChangeEvent(),e}isSelected(n){return this._selection.has(this._getConcreteValue(n))}isEmpty(){return this._selection.size===0}hasValue(){return!this.isEmpty()}sort(n){this._multiple&&this.selected&&this._selected.sort(n)}isMultipleSelection(){return this._multiple}_select(n){this._verifyValueAssignment(n),n.forEach(i=>this._markSelected(i));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_deselect(n){this._verifyValueAssignment(n),n.forEach(i=>this._unmarkSelected(i));let e=this._hasQueuedChanges();return this._emitChangeEvent(),e}_setSelection(n){this._verifyValueAssignment(n);let e=this.selected,i=new Set(n.map(o=>this._getConcreteValue(o)));n.forEach(o=>this._markSelected(o)),e.filter(o=>!i.has(this._getConcreteValue(o,i))).forEach(o=>this._unmarkSelected(o));let r=this._hasQueuedChanges();return this._emitChangeEvent(),r}_emitChangeEvent(){this._selected=null,(this._selectedToEmit.length||this._deselectedToEmit.length)&&(this.changed.next({source:this,added:this._selectedToEmit,removed:this._deselectedToEmit}),this._deselectedToEmit=[],this._selectedToEmit=[])}_markSelected(n){n=this._getConcreteValue(n),this.isSelected(n)||(this._multiple||this._unmarkAll(),this.isSelected(n)||this._selection.add(n),this._emitChanges&&this._selectedToEmit.push(n))}_unmarkSelected(n){n=this._getConcreteValue(n),this.isSelected(n)&&(this._selection.delete(n),this._emitChanges&&this._deselectedToEmit.push(n))}_unmarkAll(){this.isEmpty()||this._selection.forEach(n=>this._unmarkSelected(n))}_verifyValueAssignment(n){n.length>1&&this._multiple}_hasQueuedChanges(){return!!(this._deselectedToEmit.length||this._selectedToEmit.length)}_getConcreteValue(n,e){if(this.compareWith){e=e??this._selection;for(let i of e)if(this.compareWith(n,i))return i;return n}else return n}};var VE=(()=>{class t{_animationsDisabled=Ct();state="unchecked";disabled=!1;appearance="full";static \u0275fac=function(i){return new(i||t)};static \u0275cmp=F({type:t,selectors:[["mat-pseudo-checkbox"]],hostAttrs:[1,"mat-pseudo-checkbox"],hostVars:12,hostBindings:function(i,r){i&2&&z("mat-pseudo-checkbox-indeterminate",r.state==="indeterminate")("mat-pseudo-checkbox-checked",r.state==="checked")("mat-pseudo-checkbox-disabled",r.disabled)("mat-pseudo-checkbox-minimal",r.appearance==="minimal")("mat-pseudo-checkbox-full",r.appearance==="full")("_mat-animation-noopable",r._animationsDisabled)},inputs:{state:"state",disabled:"disabled",appearance:"appearance"},decls:0,vars:0,template:function(i,r){},styles:[`.mat-pseudo-checkbox {
  border-radius: 2px;
  cursor: pointer;
  display: inline-block;
  vertical-align: middle;
  box-sizing: border-box;
  position: relative;
  flex-shrink: 0;
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 0.1), background-color 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox::after {
  position: absolute;
  opacity: 0;
  content: "";
  border-bottom: 2px solid currentColor;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 0.1);
}
.mat-pseudo-checkbox._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-pseudo-checkbox._mat-animation-noopable::after {
  transition: none;
}

.mat-pseudo-checkbox-disabled {
  cursor: default;
}

.mat-pseudo-checkbox-indeterminate::after {
  left: 1px;
  opacity: 1;
  border-radius: 2px;
}

.mat-pseudo-checkbox-checked::after {
  left: 1px;
  border-left: 2px solid currentColor;
  transform: rotate(-45deg);
  opacity: 1;
  box-sizing: content-box;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color, var(--%NS%mat-sys-primary));
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}

.mat-pseudo-checkbox-full {
  border-color: var(--%NS%mat-pseudo-checkbox-full-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
  border-width: 2px;
  border-style: solid;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-disabled {
  border-color: var(--%NS%mat-pseudo-checkbox-full-disabled-unselected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate {
  background-color: var(--%NS%mat-pseudo-checkbox-full-selected-icon-color, var(--%NS%mat-sys-primary));
  border-color: transparent;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  color: var(--%NS%mat-pseudo-checkbox-full-selected-checkmark-color, var(--%NS%mat-sys-on-primary));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled {
  background-color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-icon-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked.mat-pseudo-checkbox-disabled::after, .mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate.mat-pseudo-checkbox-disabled::after {
  color: var(--%NS%mat-pseudo-checkbox-full-disabled-selected-checkmark-color, var(--%NS%mat-sys-surface));
}

.mat-pseudo-checkbox {
  width: 18px;
  height: 18px;
}

.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-checked::after {
  width: 14px;
  height: 6px;
  transform-origin: center;
  top: -4.2426406871px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-minimal.mat-pseudo-checkbox-indeterminate::after {
  top: 8px;
  width: 16px;
}

.mat-pseudo-checkbox-full.mat-pseudo-checkbox-checked::after {
  width: 10px;
  height: 4px;
  transform-origin: center;
  top: -2.8284271247px;
  left: 0;
  bottom: 0;
  right: 0;
  margin: auto;
}
.mat-pseudo-checkbox-full.mat-pseudo-checkbox-indeterminate::after {
  top: 6px;
  width: 12px;
}
`],encapsulation:2})}return t})();var jE=new y("MAT_BUTTON_TOGGLE_DEFAULT_OPTIONS",{providedIn:"root",factory:()=>({hideSingleSelectionIndicator:!1,hideMultipleSelectionIndicator:!1,disabledInteractive:!1})}),BE=new y("MatButtonToggleGroup"),YP={provide:vo,useExisting:ft(()=>Gb),multi:!0},Cm=class{source;value;constructor(n,e){this.source=n,this.value=e}},Gb=(()=>{class t{_changeDetector=m(Ge);_dir=m(Bi,{optional:!0});_multiple=!1;_disabled=!1;_disabledInteractive=!1;_selectionModel;_rawValue;_controlValueAccessorChangeFn=()=>{};_onTouched=()=>{};_buttonToggles;appearance;get name(){return this._name}set name(e){this._name=e,this._markButtonsForCheck()}_name=m(un).getId("mat-button-toggle-group-");vertical=!1;get value(){let e=this._selectionModel?this._selectionModel.selected:[];return this.multiple?e.map(i=>i.value):e[0]?e[0].value:void 0}set value(e){this._setSelectionByValue(e),this.valueChange.emit(this.value)}valueChange=new ae;get selected(){let e=this._selectionModel?this._selectionModel.selected:[];return this.multiple?e:e[0]||null}get multiple(){return this._multiple}set multiple(e){this._multiple=e,this._markButtonsForCheck()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markButtonsForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markButtonsForCheck()}get dir(){return this._dir&&this._dir.value==="rtl"?"rtl":"ltr"}change=new ae;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._markButtonsForCheck()}_hideSingleSelectionIndicator;get hideMultipleSelectionIndicator(){return this._hideMultipleSelectionIndicator}set hideMultipleSelectionIndicator(e){this._hideMultipleSelectionIndicator=e,this._markButtonsForCheck()}_hideMultipleSelectionIndicator;constructor(){let e=m(jE,{optional:!0});this.appearance=e&&e.appearance?e.appearance:"standard",this._hideSingleSelectionIndicator=e?.hideSingleSelectionIndicator??!1,this._hideMultipleSelectionIndicator=e?.hideMultipleSelectionIndicator??!1}ngOnInit(){this._selectionModel=new Tl(this.multiple,void 0,!1)}ngAfterContentInit(){this._selectionModel.select(...this._buttonToggles.filter(e=>e.checked)),this.multiple||this._initializeTabIndex()}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this._onTouched=e}setDisabledState(e){this.disabled=e}_keydown(e){if(this.multiple||this.disabled||um(e))return;let r=e.target.id,o=this._buttonToggles.toArray().findIndex(s=>s.buttonId===r),a=null;switch(e.keyCode){case 32:case 13:a=this._buttonToggles.get(o)||null;break;case 38:a=this._getNextButton(o,-1);break;case 37:a=this._getNextButton(o,this.dir==="ltr"?-1:1);break;case 40:a=this._getNextButton(o,1);break;case 39:a=this._getNextButton(o,this.dir==="ltr"?1:-1);break;default:return}a&&(e.preventDefault(),a._onButtonClick(),a.focus())}_emitChangeEvent(e){let i=new Cm(e,this.value);this._rawValue=i.value,this._controlValueAccessorChangeFn(i.value),this.change.emit(i)}_syncButtonToggle(e,i,r=!1,o=!1){!this.multiple&&this.selected&&!e.checked&&(this.selected.checked=!1),this._selectionModel?i?this._selectionModel.select(e):this._selectionModel.deselect(e):o=!0,o?Promise.resolve().then(()=>this._updateModelValue(e,r)):this._updateModelValue(e,r)}_isSelected(e){return this._selectionModel&&this._selectionModel.isSelected(e)}_isPrechecked(e){return typeof this._rawValue>"u"?!1:this.multiple&&Array.isArray(this._rawValue)?this._rawValue.some(i=>e.value!=null&&i===e.value):e.value===this._rawValue}_initializeTabIndex(){if(this._buttonToggles.forEach(e=>{e.tabIndex=-1}),this.selected)this.selected.tabIndex=0;else for(let e=0;e<this._buttonToggles.length;e++){let i=this._buttonToggles.get(e);if(!i.disabled){i.tabIndex=0;break}}}_getNextButton(e,i){let r=this._buttonToggles;for(let o=1;o<=r.length;o++){let a=(e+i*o+r.length)%r.length,s=r.get(a);if(s&&!s.disabled)return s}return null}_setSelectionByValue(e){if(this._rawValue=e,!this._buttonToggles)return;let i=this._buttonToggles.toArray();if(this.multiple&&e?(Array.isArray(e),this._clearSelection(),e.forEach(r=>this._selectValue(r,i))):(this._clearSelection(),this._selectValue(e,i)),!this.multiple&&i.every(r=>r.tabIndex===-1)){for(let r of i)if(!r.disabled){r.tabIndex=0;break}}}_clearSelection(){this._selectionModel.clear(),this._buttonToggles.forEach(e=>{e.checked=!1,this.multiple||(e.tabIndex=-1)})}_selectValue(e,i){for(let r of i)if(r.value===e){r.checked=!0,this._selectionModel.select(r),this.multiple||(r.tabIndex=0);break}}_updateModelValue(e,i){i&&this._emitChangeEvent(e),this.valueChange.emit(this.value)}_markButtonsForCheck(){this._buttonToggles?.forEach(e=>e._markForCheck())}static \u0275fac=function(i){return new(i||t)};static \u0275dir=L({type:t,selectors:[["mat-button-toggle-group"]],contentQueries:function(i,r,o){if(i&1&&jt(o,Em,5),i&2){let a;X(a=J())&&(r._buttonToggles=a)}},hostAttrs:[1,"mat-button-toggle-group"],hostVars:6,hostBindings:function(i,r){i&1&&se("keydown",function(a){return r._keydown(a)}),i&2&&(Se("role",r.multiple?"group":"radiogroup")("aria-disabled",r.disabled),z("mat-button-toggle-vertical",r.vertical)("mat-button-toggle-group-appearance-standard",r.appearance==="standard"))},inputs:{appearance:"appearance",name:"name",vertical:[2,"vertical","vertical",ce],value:"value",multiple:[2,"multiple","multiple",ce],disabled:[2,"disabled","disabled",ce],disabledInteractive:[2,"disabledInteractive","disabledInteractive",ce],hideSingleSelectionIndicator:[2,"hideSingleSelectionIndicator","hideSingleSelectionIndicator",ce],hideMultipleSelectionIndicator:[2,"hideMultipleSelectionIndicator","hideMultipleSelectionIndicator",ce]},outputs:{valueChange:"valueChange",change:"change"},exportAs:["matButtonToggleGroup"],features:[Fe([YP,{provide:BE,useExisting:t}])]})}return t})(),Em=(()=>{class t{_changeDetectorRef=m(Ge);_elementRef=m(K);_focusMonitor=m(ji);_idGenerator=m(un);_animationDisabled=Ct();_checked=!1;ariaLabel;ariaLabelledby=null;_buttonElement;buttonToggleGroup;get buttonId(){return`${this.id}-button`}id;name;value;get tabIndex(){return this._tabIndex()}set tabIndex(e){this._tabIndex.set(e)}_tabIndex;disableRipple=!1;get appearance(){return this.buttonToggleGroup?this.buttonToggleGroup.appearance:this._appearance}set appearance(e){this._appearance=e}_appearance;get checked(){return this.buttonToggleGroup?this.buttonToggleGroup._isSelected(this):this._checked}set checked(e){e!==this._checked&&(this._checked=e,this.buttonToggleGroup&&this.buttonToggleGroup._syncButtonToggle(this,this._checked),this._changeDetectorRef.markForCheck())}get disabled(){return this._disabled||this.buttonToggleGroup&&this.buttonToggleGroup.disabled}set disabled(e){this._disabled=e}_disabled=!1;get disabledInteractive(){return this._disabledInteractive||this.buttonToggleGroup!==null&&this.buttonToggleGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new ae;constructor(){m(Ut).load(Ir);let e=m(BE,{optional:!0}),i=m(new Zn("tabindex"),{optional:!0})||"",r=m(jE,{optional:!0});this._tabIndex=re(parseInt(i)||0),this.buttonToggleGroup=e,this._appearance=r&&r.appearance?r.appearance:"standard",this._disabledInteractive=r?.disabledInteractive??!1}ngOnInit(){let e=this.buttonToggleGroup;this.id=this.id||this._idGenerator.getId("mat-button-toggle-"),e&&(e._isPrechecked(this)?this.checked=!0:e._isSelected(this)!==this._checked&&e._syncButtonToggle(this,this._checked))}ngAfterViewInit(){this._animationDisabled||this._elementRef.nativeElement.classList.add("mat-button-toggle-animations-enabled"),this._focusMonitor.monitor(this._elementRef,!0)}ngOnDestroy(){let e=this.buttonToggleGroup;this._focusMonitor.stopMonitoring(this._elementRef),e&&e._isSelected(this)&&e._syncButtonToggle(this,!1,!1,!0)}focus(e){this._buttonElement.nativeElement.focus(e)}_onButtonClick(){if(this.disabled)return;let e=this.isSingleSelector()?!0:!this._checked;if(e!==this._checked&&(this._checked=e,this.buttonToggleGroup&&(this.buttonToggleGroup._syncButtonToggle(this,this._checked,!0),this.buttonToggleGroup._onTouched())),this.isSingleSelector()){let i=this.buttonToggleGroup._buttonToggles.find(r=>r.tabIndex===0);i&&(i.tabIndex=-1),this.tabIndex=0}this.change.emit(new Cm(this,this.value))}_markForCheck(){this._changeDetectorRef.markForCheck()}_getButtonName(){return this.isSingleSelector()?this.buttonToggleGroup.name:this.name||null}isSingleSelector(){return this.buttonToggleGroup&&!this.buttonToggleGroup.multiple}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["button"],i=["*"];function r(o,a){if(o&1&&(x(0,"div",2),Le(1,"mat-pseudo-checkbox",6),S()),o&2){let s=Re();D(),Ne("disabled",s.disabled)}}return F({type:t,selectors:[["mat-button-toggle"]],viewQuery:function(a,s){if(a&1&&lt(e,5),a&2){let l;X(l=J())&&(s._buttonElement=l.first)}},hostAttrs:["role","presentation",1,"mat-button-toggle"],hostVars:14,hostBindings:function(a,s){a&1&&se("focus",function(){return s.focus()}),a&2&&(Se("aria-label",null)("aria-labelledby",null)("id",s.id)("name",null),z("mat-button-toggle-standalone",!s.buttonToggleGroup)("mat-button-toggle-checked",s.checked)("mat-button-toggle-disabled",s.disabled)("mat-button-toggle-disabled-interactive",s.disabledInteractive)("mat-button-toggle-appearance-standard",s.appearance==="standard"))},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],id:"id",name:"name",value:"value",tabIndex:"tabIndex",disableRipple:[2,"disableRipple","disableRipple",ce],appearance:"appearance",checked:[2,"checked","checked",ce],disabled:[2,"disabled","disabled",ce],disabledInteractive:[2,"disabledInteractive","disabledInteractive",ce]},outputs:{change:"change"},exportAs:["matButtonToggle"],ngContentSelectors:i,decls:7,vars:13,consts:[["button",""],["type","button",1,"mat-button-toggle-button","mat-focus-indicator",3,"click","id","disabled"],[1,"mat-button-toggle-checkbox-wrapper"],[1,"mat-button-toggle-label-content"],[1,"mat-button-toggle-focus-overlay"],["matRipple","",1,"mat-button-toggle-ripple",3,"matRippleTrigger","matRippleDisabled"],["state","checked","aria-hidden","true","appearance","minimal",3,"disabled"]],template:function(a,s){if(a&1&&(Oe(),x(0,"button",1,0),se("click",function(){return s._onButtonClick()}),he(2,r,2,1,"div",2),x(3,"span",3),H(4),S()(),Le(5,"span",4)(6,"span",5)),a&2){let l=sn(1);Ne("id",s.buttonId)("disabled",s.disabled&&!s.disabledInteractive||null),Se("role",s.isSingleSelector()?"radio":"button")("tabindex",s.disabled&&!s.disabledInteractive?-1:s.tabIndex)("aria-pressed",s.isSingleSelector()?null:s.checked)("aria-checked",s.isSingleSelector()?s.checked:null)("name",s._getButtonName())("aria-label",s.ariaLabel)("aria-labelledby",s.ariaLabelledby)("aria-disabled",s.disabled&&s.disabledInteractive?"true":null),D(2),ge(s.buttonToggleGroup&&(!s.buttonToggleGroup.multiple&&!s.buttonToggleGroup.hideSingleSelectionIndicator||s.buttonToggleGroup.multiple&&!s.buttonToggleGroup.hideMultipleSelectionIndicator)?2:-1),D(4),Ne("matRippleTrigger",l)("matRippleDisabled",s.disableRipple||s.disabled)}},dependencies:[pm,VE],styles:[`.mat-button-toggle-standalone,
.mat-button-toggle-group {
  position: relative;
  display: inline-flex;
  flex-direction: row;
  white-space: nowrap;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
  border-radius: var(--%NS%mat-button-toggle-legacy-shape);
  transform: translateZ(0);
}
.mat-button-toggle-standalone:not([class*=mat-elevation-z]),
.mat-button-toggle-group:not([class*=mat-elevation-z]) {
  box-shadow: 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12);
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone,
  .mat-button-toggle-group {
    outline: solid 1px;
  }
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
.mat-button-toggle-group-appearance-standard {
  border-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard .mat-pseudo-checkbox,
.mat-button-toggle-group-appearance-standard .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-button-toggle-selected-state-text-color, var(--%NS%mat-sys-on-secondary-container));
}
.mat-button-toggle-standalone.mat-button-toggle-appearance-standard:not([class*=mat-elevation-z]),
.mat-button-toggle-group-appearance-standard:not([class*=mat-elevation-z]) {
  box-shadow: none;
}
@media (forced-colors: active) {
  .mat-button-toggle-standalone.mat-button-toggle-appearance-standard,
  .mat-button-toggle-group-appearance-standard {
    outline: 0;
  }
}

.mat-button-toggle-vertical {
  flex-direction: column;
}
.mat-button-toggle-vertical .mat-button-toggle-label-content {
  display: block;
}

.mat-button-toggle {
  white-space: nowrap;
  position: relative;
  color: var(--%NS%mat-button-toggle-legacy-text-color);
  font-family: var(--%NS%mat-button-toggle-legacy-label-text-font);
  font-size: var(--%NS%mat-button-toggle-legacy-label-text-size);
  line-height: var(--%NS%mat-button-toggle-legacy-label-text-line-height);
  font-weight: var(--%NS%mat-button-toggle-legacy-label-text-weight);
  letter-spacing: var(--%NS%mat-button-toggle-legacy-label-text-tracking);
  --%NS%mat-pseudo-checkbox-minimal-selected-checkmark-color: var(--%NS%mat-button-toggle-legacy-selected-state-text-color);
}
.mat-button-toggle.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-legacy-focus-state-layer-opacity);
}
.mat-button-toggle .mat-icon svg {
  vertical-align: top;
}

.mat-button-toggle-checkbox-wrapper {
  display: inline-block;
  justify-content: flex-start;
  align-items: center;
  width: 0;
  height: 18px;
  line-height: 18px;
  overflow: hidden;
  box-sizing: border-box;
  position: absolute;
  top: 50%;
  left: 16px;
  transform: translate3d(0, -50%, 0);
}
[dir=rtl] .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 16px;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: 12px;
}
[dir=rtl] .mat-button-toggle-appearance-standard .mat-button-toggle-checkbox-wrapper {
  left: auto;
  right: 12px;
}
.mat-button-toggle-checked .mat-button-toggle-checkbox-wrapper {
  width: 18px;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-checkbox-wrapper {
  transition: width 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-checkbox-wrapper {
  transition: none;
}

.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-legacy-selected-state-text-color);
  background-color: var(--%NS%mat-button-toggle-legacy-selected-state-background-color);
}

.mat-button-toggle-disabled {
  pointer-events: none;
  color: var(--%NS%mat-button-toggle-legacy-disabled-state-text-color);
  background-color: var(--%NS%mat-button-toggle-legacy-disabled-state-background-color);
  --%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--%NS%mat-button-toggle-legacy-disabled-state-text-color);
}
.mat-button-toggle-disabled.mat-button-toggle-checked {
  background-color: var(--%NS%mat-button-toggle-legacy-disabled-selected-state-background-color);
}

.mat-button-toggle-disabled-interactive {
  pointer-events: auto;
}

.mat-button-toggle-appearance-standard {
  color: var(--%NS%mat-button-toggle-text-color, var(--%NS%mat-sys-on-surface));
  background-color: var(--%NS%mat-button-toggle-background-color, transparent);
  font-family: var(--%NS%mat-button-toggle-label-text-font, var(--%NS%mat-sys-label-large-font));
  font-size: var(--%NS%mat-button-toggle-label-text-size, var(--%NS%mat-sys-label-large-size));
  line-height: var(--%NS%mat-button-toggle-label-text-line-height, var(--%NS%mat-sys-label-large-line-height));
  font-weight: var(--%NS%mat-button-toggle-label-text-weight, var(--%NS%mat-sys-label-large-weight));
  letter-spacing: var(--%NS%mat-button-toggle-label-text-tracking, var(--%NS%mat-sys-label-large-tracking));
}
.mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
[dir=rtl] .mat-button-toggle-group-appearance-standard .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle-appearance-standard + .mat-button-toggle-appearance-standard {
  border-left: none;
  border-right: none;
  border-top: solid 1px var(--%NS%mat-button-toggle-divider-color, var(--%NS%mat-sys-outline));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-selected-state-text-color, var(--%NS%mat-sys-on-secondary-container));
  background-color: var(--%NS%mat-button-toggle-selected-state-background-color, var(--%NS%mat-sys-secondary-container));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled {
  color: var(--%NS%mat-button-toggle-disabled-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-toggle-disabled-state-background-color, transparent);
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled .mat-pseudo-checkbox {
  --%NS%mat-pseudo-checkbox-minimal-disabled-selected-checkmark-color: var(--%NS%mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-button-toggle-appearance-standard.mat-button-toggle-disabled.mat-button-toggle-checked {
  color: var(--%NS%mat-button-toggle-disabled-selected-state-text-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
  background-color: var(--%NS%mat-button-toggle-disabled-selected-state-background-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 12%, transparent));
}
.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
  background-color: var(--%NS%mat-button-toggle-state-layer-color, var(--%NS%mat-sys-on-surface));
}
.mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mat-button-toggle-appearance-standard.cdk-keyboard-focused .mat-button-toggle-focus-overlay {
  opacity: var(--%NS%mat-button-toggle-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
@media (hover: none) {
  .mat-button-toggle-appearance-standard:hover .mat-button-toggle-focus-overlay {
    display: none;
  }
}

.mat-button-toggle-label-content {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  padding: 0 16px;
  line-height: var(--%NS%mat-button-toggle-legacy-height);
  position: relative;
}
.mat-button-toggle-appearance-standard .mat-button-toggle-label-content {
  padding: 0 12px;
  line-height: var(--%NS%mat-button-toggle-height, 40px);
}

.mat-button-toggle-label-content > * {
  vertical-align: middle;
}

.mat-button-toggle-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  background-color: var(--%NS%mat-button-toggle-legacy-state-layer-color);
}

@media (forced-colors: active) {
  .mat-button-toggle-checked .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
    opacity: 0.5;
    height: 0;
  }
  .mat-button-toggle-checked:hover .mat-button-toggle-focus-overlay {
    opacity: 0.6;
  }
  .mat-button-toggle-checked.mat-button-toggle-appearance-standard .mat-button-toggle-focus-overlay {
    border-bottom: solid 500px;
  }
}
.mat-button-toggle .mat-button-toggle-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}

.mat-button-toggle-button {
  border: 0;
  background: none;
  color: inherit;
  padding: 0;
  margin: 0;
  font: inherit;
  outline: none;
  width: 100%;
  cursor: pointer;
}
.mat-button-toggle-animations-enabled .mat-button-toggle-button {
  transition: padding 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-button-toggle-vertical .mat-button-toggle-button {
  transition: none;
}
.mat-button-toggle-disabled .mat-button-toggle-button {
  cursor: default;
}
.mat-button-toggle-button::-moz-focus-inner {
  border: 0;
}
.mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 30px;
}
[dir=rtl] .mat-button-toggle-checked .mat-button-toggle-button:has(.mat-button-toggle-checkbox-wrapper) {
  padding-left: 0;
  padding-right: 30px;
}

.mat-button-toggle-standalone.mat-button-toggle-appearance-standard {
  --%NS%mat-focus-indicator-border-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard:not(.mat-button-toggle-vertical) .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}

.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:last-of-type .mat-button-toggle-button::before {
  border-bottom-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-bottom-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
.mat-button-toggle-group-appearance-standard.mat-button-toggle-vertical .mat-button-toggle:first-of-type .mat-button-toggle-button::before {
  border-top-right-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
  border-top-left-radius: var(--%NS%mat-button-toggle-shape, var(--%NS%mat-sys-corner-extra-large));
}
`],encapsulation:2})})()}return t})(),zE=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=te({type:t});static \u0275inj=ee({imports:[Em,dt]})}return t})();function ZP(t,n){if(t&1&&(x(0,"mat-button-toggle",1),be(1),S()),t&2){let e=n.$implicit;Ne("value",e),D(),js(" ",e," ")}}var UE=(()=>{class t{constructor(){this.options=["\u{1F601}","\u{1F47B}","\u{1F47D}","\u{1F916}","\u{1F63A}","\u{1F46E}\u200D\u2640\uFE0F","\u{1F469}\u200D\u{1F680}","\u{1F451}","\u{1F476}\u{1F3FD}","\u{1F430}","\u{1F34F}","\u26BD\uFE0F","\u{1F68C}","\u{1F680}","\u2764\uFE0F"],this.currentValue="\u{1F601}",this.currentValueChange=new ae}static{this.\u0275fac=function(i){return new(i||t)}}static{this.\u0275cmp=F({type:t,selectors:[["app-emoji-selector"]],inputs:{currentValue:"currentValue"},outputs:{currentValueChange:"currentValueChange"},decls:5,vars:1,consts:[[1,"emojis",3,"valueChange","value"],[3,"value"]],template:function(i,r){i&1&&(x(0,"p"),be(1,` Pick an emoji!
`),S(),x(2,"mat-button-toggle-group",0),se("valueChange",function(a){return r.currentValueChange.emit(a)}),pr(3,ZP,2,2,"mat-button-toggle",1,fr),S()),i&2&&(D(2),Ne("value",r.currentValue),D(),hr(r.options))},dependencies:[Gb,Em],styles:[".mat-button-toggle-appearance-standard.mat-button-toggle[_ngcontent-%COMP%]{background-color:#9c27b0;color:#fff}.mat-button-toggle-appearance-standard.mat-button-toggle-checked[_ngcontent-%COMP%]{background-color:#4caf50;color:#000000de}.emojis[_ngcontent-%COMP%]{margin-bottom:2em}"],changeDetection:1})}}return t})();var Dm=(()=>{class t{constructor(){}static{this.\u0275fac=function(i){return new(i||t)}}static{this.\u0275cmp=F({type:t,selectors:[["app-pyro"]],decls:3,vars:0,consts:[[1,"pyro"],[1,"before"],[1,"after"]],template:function(i,r){i&1&&(ht(0,"div",0),Vt(1,"div",1)(2,"div",2),gt())},styles:[".pyro[_ngcontent-%COMP%]{margin:0;padding:0;background:#000;overflow:hidden;position:absolute;left:0;top:0;height:100%;width:100%}.pyro[_ngcontent-%COMP%] > .before[_ngcontent-%COMP%], .pyro[_ngcontent-%COMP%] > .after[_ngcontent-%COMP%]{position:absolute;width:5px;height:5px;border-radius:50%;box-shadow:0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff,0 0 #fff;-moz-animation:1s bang ease-out infinite backwards,1s gravity ease-in infinite backwards,5s position linear infinite backwards;-webkit-animation:1s _ngcontent-%COMP%_bang ease-out infinite backwards,1s _ngcontent-%COMP%_gravity ease-in infinite backwards,5s _ngcontent-%COMP%_position linear infinite backwards;-o-animation:1s bang ease-out infinite backwards,1s gravity ease-in infinite backwards,5s position linear infinite backwards;-ms-animation:1s bang ease-out infinite backwards,1s gravity ease-in infinite backwards,5s position linear infinite backwards;animation:1s _ngcontent-%COMP%_bang ease-out infinite backwards,1s _ngcontent-%COMP%_gravity ease-in infinite backwards,5s _ngcontent-%COMP%_position linear infinite backwards}.pyro[_ngcontent-%COMP%] > .after[_ngcontent-%COMP%]{-moz-animation-delay:1.25s,1.25s,1.25s;-webkit-animation-delay:1.25s,1.25s,1.25s;-o-animation-delay:1.25s,1.25s,1.25s;-ms-animation-delay:1.25s,1.25s,1.25s;animation-delay:1.25s,1.25s,1.25s;-moz-animation-duration:1.25s,1.25s,6.25s;-webkit-animation-duration:1.25s,1.25s,6.25s;-o-animation-duration:1.25s,1.25s,6.25s;-ms-animation-duration:1.25s,1.25s,6.25s;animation-duration:1.25s,1.25s,6.25s}@-webkit-keyframes _ngcontent-%COMP%_bang{to{box-shadow:-119.5px -256.6666666667px #0015ff,-38.5px -318.3333333333px #f09,-116.5px -324.1666666667px #03f,-19px -172.5px #f0f,-56.5px -135.8333333333px #00c3ff,-137.5px -170.8333333333px #ff2f00,-200px -285px #ff0037,-229.5px -21.6666666667px #c300ff,-174.5px -301.6666666667px #05f,-17.5px -218.3333333333px #e6ff00,-44.5px -103.3333333333px #f0e,-64.5px -371.6666666667px #ff7b00,-209.5px -393.3333333333px #00ff2f,-159.5px -288.3333333333px #006fff,-22.5px -62.5px #ff006a,-26px -60px #2600ff,-198.5px -241.6666666667px #00c3ff,-219px -186.6666666667px #fb00ff,-155.5px -403.3333333333px #ff5100,-33px -204.1666666667px #62ff00,-246.5px -204.1666666667px #e1ff00,-167px -194.1666666667px #4cff00,-5.5px -269.1666666667px #e6ff00,-18px -295.8333333333px #e0f,-246px -280.8333333333px #4000ff,-132.5px -265px #006fff,-2px -150px #eaff00,-117px -132.5px #d9ff00,-64.5px -378.3333333333px #00e5ff,-69px -304.1666666667px #ff0015,-202.5px -135.8333333333px #ffc300,-62px -105px #ff009d,-159px -121.6666666667px #0048ff,-201px -262.5px #ff0400,-40px -233.3333333333px #ff0037,-55px -215px #ffc300,-9.5px -280px #00ff48,-199px -345.8333333333px #ff006a,-49px -398.3333333333px #62ff00,-90px -215px #ff0073,-214px -45.8333333333px #00ffd9,-47.5px -241.6666666667px #00ff4d,-158px -395.8333333333px #00ff6a,-122px -140px #8400ff,-246px -337.5px #05f,-47.5px -119.1666666667px #f90,-161.5px -99.1666666667px #00ffd0,-234.5px -336.6666666667px #00ff40,-245px -7.5px #40ff00,-179.5px -279.1666666667px #0f9,-59px -95px #ff00c8}}@-moz-keyframes bang{to{box-shadow:-119.5px -256.6666666667px #0015ff,-38.5px -318.3333333333px #f09,-116.5px -324.1666666667px #03f,-19px -172.5px #f0f,-56.5px -135.8333333333px #00c3ff,-137.5px -170.8333333333px #ff2f00,-200px -285px #ff0037,-229.5px -21.6666666667px #c300ff,-174.5px -301.6666666667px #05f,-17.5px -218.3333333333px #e6ff00,-44.5px -103.3333333333px #f0e,-64.5px -371.6666666667px #ff7b00,-209.5px -393.3333333333px #00ff2f,-159.5px -288.3333333333px #006fff,-22.5px -62.5px #ff006a,-26px -60px #2600ff,-198.5px -241.6666666667px #00c3ff,-219px -186.6666666667px #fb00ff,-155.5px -403.3333333333px #ff5100,-33px -204.1666666667px #62ff00,-246.5px -204.1666666667px #e1ff00,-167px -194.1666666667px #4cff00,-5.5px -269.1666666667px #e6ff00,-18px -295.8333333333px #e0f,-246px -280.8333333333px #4000ff,-132.5px -265px #006fff,-2px -150px #eaff00,-117px -132.5px #d9ff00,-64.5px -378.3333333333px #00e5ff,-69px -304.1666666667px #ff0015,-202.5px -135.8333333333px #ffc300,-62px -105px #ff009d,-159px -121.6666666667px #0048ff,-201px -262.5px #ff0400,-40px -233.3333333333px #ff0037,-55px -215px #ffc300,-9.5px -280px #00ff48,-199px -345.8333333333px #ff006a,-49px -398.3333333333px #62ff00,-90px -215px #ff0073,-214px -45.8333333333px #00ffd9,-47.5px -241.6666666667px #00ff4d,-158px -395.8333333333px #00ff6a,-122px -140px #8400ff,-246px -337.5px #05f,-47.5px -119.1666666667px #f90,-161.5px -99.1666666667px #00ffd0,-234.5px -336.6666666667px #00ff40,-245px -7.5px #40ff00,-179.5px -279.1666666667px #0f9,-59px -95px #ff00c8}}@-o-keyframes bang{to{box-shadow:-119.5px -256.6666666667px #0015ff,-38.5px -318.3333333333px #f09,-116.5px -324.1666666667px #03f,-19px -172.5px #f0f,-56.5px -135.8333333333px #00c3ff,-137.5px -170.8333333333px #ff2f00,-200px -285px #ff0037,-229.5px -21.6666666667px #c300ff,-174.5px -301.6666666667px #05f,-17.5px -218.3333333333px #e6ff00,-44.5px -103.3333333333px #f0e,-64.5px -371.6666666667px #ff7b00,-209.5px -393.3333333333px #00ff2f,-159.5px -288.3333333333px #006fff,-22.5px -62.5px #ff006a,-26px -60px #2600ff,-198.5px -241.6666666667px #00c3ff,-219px -186.6666666667px #fb00ff,-155.5px -403.3333333333px #ff5100,-33px -204.1666666667px #62ff00,-246.5px -204.1666666667px #e1ff00,-167px -194.1666666667px #4cff00,-5.5px -269.1666666667px #e6ff00,-18px -295.8333333333px #e0f,-246px -280.8333333333px #4000ff,-132.5px -265px #006fff,-2px -150px #eaff00,-117px -132.5px #d9ff00,-64.5px -378.3333333333px #00e5ff,-69px -304.1666666667px #ff0015,-202.5px -135.8333333333px #ffc300,-62px -105px #ff009d,-159px -121.6666666667px #0048ff,-201px -262.5px #ff0400,-40px -233.3333333333px #ff0037,-55px -215px #ffc300,-9.5px -280px #00ff48,-199px -345.8333333333px #ff006a,-49px -398.3333333333px #62ff00,-90px -215px #ff0073,-214px -45.8333333333px #00ffd9,-47.5px -241.6666666667px #00ff4d,-158px -395.8333333333px #00ff6a,-122px -140px #8400ff,-246px -337.5px #05f,-47.5px -119.1666666667px #f90,-161.5px -99.1666666667px #00ffd0,-234.5px -336.6666666667px #00ff40,-245px -7.5px #40ff00,-179.5px -279.1666666667px #0f9,-59px -95px #ff00c8}}@-ms-keyframes bang{to{box-shadow:-119.5px -256.6666666667px #0015ff,-38.5px -318.3333333333px #f09,-116.5px -324.1666666667px #03f,-19px -172.5px #f0f,-56.5px -135.8333333333px #00c3ff,-137.5px -170.8333333333px #ff2f00,-200px -285px #ff0037,-229.5px -21.6666666667px #c300ff,-174.5px -301.6666666667px #05f,-17.5px -218.3333333333px #e6ff00,-44.5px -103.3333333333px #f0e,-64.5px -371.6666666667px #ff7b00,-209.5px -393.3333333333px #00ff2f,-159.5px -288.3333333333px #006fff,-22.5px -62.5px #ff006a,-26px -60px #2600ff,-198.5px -241.6666666667px #00c3ff,-219px -186.6666666667px #fb00ff,-155.5px -403.3333333333px #ff5100,-33px -204.1666666667px #62ff00,-246.5px -204.1666666667px #e1ff00,-167px -194.1666666667px #4cff00,-5.5px -269.1666666667px #e6ff00,-18px -295.8333333333px #e0f,-246px -280.8333333333px #4000ff,-132.5px -265px #006fff,-2px -150px #eaff00,-117px -132.5px #d9ff00,-64.5px -378.3333333333px #00e5ff,-69px -304.1666666667px #ff0015,-202.5px -135.8333333333px #ffc300,-62px -105px #ff009d,-159px -121.6666666667px #0048ff,-201px -262.5px #ff0400,-40px -233.3333333333px #ff0037,-55px -215px #ffc300,-9.5px -280px #00ff48,-199px -345.8333333333px #ff006a,-49px -398.3333333333px #62ff00,-90px -215px #ff0073,-214px -45.8333333333px #00ffd9,-47.5px -241.6666666667px #00ff4d,-158px -395.8333333333px #00ff6a,-122px -140px #8400ff,-246px -337.5px #05f,-47.5px -119.1666666667px #f90,-161.5px -99.1666666667px #00ffd0,-234.5px -336.6666666667px #00ff40,-245px -7.5px #40ff00,-179.5px -279.1666666667px #0f9,-59px -95px #ff00c8}}@keyframes _ngcontent-%COMP%_bang{to{box-shadow:-119.5px -256.6666666667px #0015ff,-38.5px -318.3333333333px #f09,-116.5px -324.1666666667px #03f,-19px -172.5px #f0f,-56.5px -135.8333333333px #00c3ff,-137.5px -170.8333333333px #ff2f00,-200px -285px #ff0037,-229.5px -21.6666666667px #c300ff,-174.5px -301.6666666667px #05f,-17.5px -218.3333333333px #e6ff00,-44.5px -103.3333333333px #f0e,-64.5px -371.6666666667px #ff7b00,-209.5px -393.3333333333px #00ff2f,-159.5px -288.3333333333px #006fff,-22.5px -62.5px #ff006a,-26px -60px #2600ff,-198.5px -241.6666666667px #00c3ff,-219px -186.6666666667px #fb00ff,-155.5px -403.3333333333px #ff5100,-33px -204.1666666667px #62ff00,-246.5px -204.1666666667px #e1ff00,-167px -194.1666666667px #4cff00,-5.5px -269.1666666667px #e6ff00,-18px -295.8333333333px #e0f,-246px -280.8333333333px #4000ff,-132.5px -265px #006fff,-2px -150px #eaff00,-117px -132.5px #d9ff00,-64.5px -378.3333333333px #00e5ff,-69px -304.1666666667px #ff0015,-202.5px -135.8333333333px #ffc300,-62px -105px #ff009d,-159px -121.6666666667px #0048ff,-201px -262.5px #ff0400,-40px -233.3333333333px #ff0037,-55px -215px #ffc300,-9.5px -280px #00ff48,-199px -345.8333333333px #ff006a,-49px -398.3333333333px #62ff00,-90px -215px #ff0073,-214px -45.8333333333px #00ffd9,-47.5px -241.6666666667px #00ff4d,-158px -395.8333333333px #00ff6a,-122px -140px #8400ff,-246px -337.5px #05f,-47.5px -119.1666666667px #f90,-161.5px -99.1666666667px #00ffd0,-234.5px -336.6666666667px #00ff40,-245px -7.5px #40ff00,-179.5px -279.1666666667px #0f9,-59px -95px #ff00c8}}@-webkit-keyframes _ngcontent-%COMP%_gravity{to{transform:translateY(200px);-moz-transform:translateY(200px);-webkit-transform:translateY(200px);-o-transform:translateY(200px);-ms-transform:translateY(200px);opacity:0}}@-moz-keyframes gravity{to{transform:translateY(200px);-moz-transform:translateY(200px);-webkit-transform:translateY(200px);-o-transform:translateY(200px);-ms-transform:translateY(200px);opacity:0}}@-o-keyframes gravity{to{transform:translateY(200px);-moz-transform:translateY(200px);-webkit-transform:translateY(200px);-o-transform:translateY(200px);-ms-transform:translateY(200px);opacity:0}}@-ms-keyframes gravity{to{transform:translateY(200px);-moz-transform:translateY(200px);-webkit-transform:translateY(200px);-o-transform:translateY(200px);-ms-transform:translateY(200px);opacity:0}}@keyframes _ngcontent-%COMP%_gravity{to{transform:translateY(200px);-moz-transform:translateY(200px);-webkit-transform:translateY(200px);-o-transform:translateY(200px);-ms-transform:translateY(200px);opacity:0}}@-webkit-keyframes _ngcontent-%COMP%_position{0%,19.9%{margin-top:10%;margin-left:40%}20%,39.9%{margin-top:40%;margin-left:30%}40%,59.9%{margin-top:20%;margin-left:70%}60%,79.9%{margin-top:30%;margin-left:20%}80%,99.9%{margin-top:30%;margin-left:80%}}@-moz-keyframes position{0%,19.9%{margin-top:10%;margin-left:40%}20%,39.9%{margin-top:40%;margin-left:30%}40%,59.9%{margin-top:20%;margin-left:70%}60%,79.9%{margin-top:30%;margin-left:20%}80%,99.9%{margin-top:30%;margin-left:80%}}@-o-keyframes position{0%,19.9%{margin-top:10%;margin-left:40%}20%,39.9%{margin-top:40%;margin-left:30%}40%,59.9%{margin-top:20%;margin-left:70%}60%,79.9%{margin-top:30%;margin-left:20%}80%,99.9%{margin-top:30%;margin-left:80%}}@-ms-keyframes position{0%,19.9%{margin-top:10%;margin-left:40%}20%,39.9%{margin-top:40%;margin-left:30%}40%,59.9%{margin-top:20%;margin-left:70%}60%,79.9%{margin-top:30%;margin-left:20%}80%,99.9%{margin-top:30%;margin-left:80%}}@keyframes _ngcontent-%COMP%_position{0%,19.9%{margin-top:10%;margin-left:40%}20%,39.9%{margin-top:40%;margin-left:30%}40%,59.9%{margin-top:20%;margin-left:70%}60%,79.9%{margin-top:30%;margin-left:20%}80%,99.9%{margin-top:30%;margin-left:80%}}"],changeDetection:1})}}return t})();var XP=["answer"],JP=["grid"];function eL(t,n){t&1&&Le(0,"app-pyro")}var HE=(()=>{class t extends Sm{constructor(){super()}ngOnInit(){this.randomProblem()}randomProblem(){this.operand1=Math.floor(Math.random()*9+1),this.operand2=Math.floor(Math.random()*19/this.operand1+1),this.answer.nativeElement.value=""}check(){try{let e=parseInt(this.answer.nativeElement.value,10),i=this.operand1*this.operand2;console.log({answer:e,operand1:this.operand1,operand2:this.operand2,expected:i,compare:e===i}),e===i?this.right():this.wrong()}catch(e){this.wrong()}}right(){this.showPyro(),this.randomProblem(),this.grid.clear()}wrong(){console.log("wrong")}static{this.\u0275fac=function(i){return new(i||t)}}static{this.\u0275cmp=F({type:t,selectors:[["app-multiplication"]],viewQuery:function(i,r){if(i&1&&lt(XP,7)(JP,7),i&2){let o;X(o=J())&&(r.answer=o.first),X(o=J())&&(r.grid=o.first)}},features:[_e],decls:17,vars:6,consts:[["answer",""],["grid",""],[1,"math-problem"],[1,"problem-text"],[1,"problem-answer"],["matInput","","type","number","value","","placeholder","answer here","min","0"],[3,"currentValueChange","currentValue"],[3,"count","currentValue"],[1,"buttons"],["mat-raised-button","","color","primary",3,"click"]],template:function(i,r){if(i&1){let o=an();x(0,"div",2)(1,"h2"),be(2,"Multiplication"),S(),x(3,"div",3),be(4),x(5,"mat-form-field",4),Le(6,"input",5,0),S()(),x(8,"app-emoji-selector",6),se("currentValueChange",function(s){return r.onEmojiChange(s)}),S(),Le(9,"app-decimal-grid-set",7,1),x(11,"p",8)(12,"button",9),se("click",function(){return r.check()}),be(13,"Check My Answer!"),S(),x(14,"button",9),se("click",function(){Wt(o);let s=sn(10);return qt(s.clear())}),be(15,"Clear"),S()()(),he(16,eL,1,0,"app-pyro")}i&2&&(D(4),da(" ",r.operand1," \xD7 ",r.operand2," = "),D(4),Ne("currentValue",r.currentEmoji),D(),Ne("count",2)("currentValue",r.currentEmoji),D(7),ge(r.pyroVisible?16:-1))},dependencies:[zi,Ra,UE,LE,xo,Dm],styles:[".problem-text[_ngcontent-%COMP%]{display:inline-block;font-size:1.8rem;border-radius:.2rem;padding:.5rem;margin-right:2rem;border:1px solid #4caf50}.buttons[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{margin-right:1rem}"],changeDetection:1})}}return t})();var Wb=(t,n)=>Math.floor(Math.random()*(n-t+1)+t);var tL=["answer"];function nL(t,n){if(t&1&&(x(0,"span"),be(1),Ti(2,"async"),S()),t&2){let e=Re();D(),Zt(Ai(2,1,e.wrongMessage))}}function iL(t,n){t&1&&Le(0,"app-pyro")}var $E=(()=>{class t extends Sm{constructor(){super(),this.wrongMessage=new We(""),this.isWrong=this.wrongMessage.pipe(Ue(e=>e?T(!0,!1).pipe(Po(i=>Za(i?0:3e3))):T(!1)))}ngOnInit(){this.randomProblem()}randomProblem(){this.operand1=Wb(100,999),this.operand2=Wb(0,this.operand1),this.answer.nativeElement.value=""}check(){try{let e=parseInt(this.answer.nativeElement.value,10),i=this.operand1-this.operand2;e===i?this.right():this.wrong(isNaN(e)?"blank":e.toFixed(0))}catch(e){this.wrong("?")}}right(){this.showPyro(),this.randomProblem()}wrong(e){this.wrongMessage.next(`\u2639\uFE0F Sorry, ${e} isn't correct. Try again!`)}static{this.\u0275fac=function(i){return new(i||t)}}static{this.\u0275cmp=F({type:t,selectors:[["app-three-digit-subtraction"]],viewQuery:function(i,r){if(i&1&&lt(tL,7),i&2){let o;X(o=J())&&(r.answer=o.first)}},features:[_e],decls:23,vars:6,consts:[["answer",""],[1,"math-problem"],[1,"problem-text"],[1,"operand-line"],[1,"operand","operand1"],[1,"operator"],[1,"operand","operand2"],[1,"problem-answer"],["matInput","","type","number","value","","placeholder","answer here","min","0"],[1,"buttons"],["mat-raised-button","","color","primary",3,"click"],["mat-raised-button","","color","secondary",3,"click"]],template:function(i,r){i&1&&(x(0,"div",1)(1,"h2"),be(2,"Three Digit Subtraction"),S(),x(3,"div",2)(4,"div",3)(5,"span",4),be(6),S()(),x(7,"div",3)(8,"span",5),be(9,"-"),S(),x(10,"span",6),be(11),S()(),x(12,"mat-form-field",7),Le(13,"input",8,0),S()(),x(15,"p",9)(16,"button",10),se("click",function(){return r.check()}),be(17,"Check My Answer!"),S(),x(18,"button",11),se("click",function(){return r.randomProblem()}),be(19,"Too hard, new problem"),S(),he(20,nL,3,3,"span"),Ti(21,"async"),S()(),he(22,iL,1,0,"app-pyro")),i&2&&(D(6),Zt(r.operand1),D(5),Zt(r.operand2),D(9),ge(Ai(21,4,r.isWrong)?20:-1),D(2),ge(r.pyroVisible?22:-1))},dependencies:[zi,Ra,xo,Dm,Hs],styles:[".problem-text[_ngcontent-%COMP%]{display:inline-block;font-size:1.8rem;border-radius:.2rem;padding:.5rem;margin-right:2rem;border:1px solid #4caf50}.operand[_ngcontent-%COMP%]{display:inline-block;width:4rem;text-align:right}.operand1[_ngcontent-%COMP%]{margin-left:1rem}.operand2[_ngcontent-%COMP%]{border-bottom:1px solid}.operator[_ngcontent-%COMP%]{display:inline-block;width:1rem;text-align:left}.problem-answer[_ngcontent-%COMP%]{margin-top:2em}.buttons[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{margin-right:1rem}"],changeDetection:1})}}return t})();var rL=[{path:"multiplication",component:HE},{path:"multiplication-facts",component:PE},{path:"three-digit-subtraction",component:$E},{path:"",redirectTo:"/multiplication",pathMatch:"full"},{path:"**",redirectTo:"/multiplication",pathMatch:"full"}],GE=(()=>{class t{static{this.\u0275fac=function(i){return new(i||t)}}static{this.\u0275mod=te({type:t})}static{this.\u0275inj=ee({imports:[$u.forRoot(rL,{}),$u]})}}return t})();var pe=(function(t){return t[t.State=0]="State",t[t.Transition=1]="Transition",t[t.Sequence=2]="Sequence",t[t.Group=3]="Group",t[t.Animate=4]="Animate",t[t.Keyframes=5]="Keyframes",t[t.Style=6]="Style",t[t.Trigger=7]="Trigger",t[t.Reference=8]="Reference",t[t.AnimateChild=9]="AnimateChild",t[t.AnimateRef=10]="AnimateRef",t[t.Query=11]="Query",t[t.Stagger=12]="Stagger",t})(pe||{}),jn="*";function WE(t,n=null){return{type:pe.Sequence,steps:t,options:n}}function qb(t){return{type:pe.Style,styles:t,offset:null}}var Ui=class{_onDoneFns=[];_onStartFns=[];_onDestroyFns=[];_originalOnDoneFns=[];_originalOnStartFns=[];_started=!1;_destroyed=!1;_finished=!1;_position=0;parentPlayer=null;totalTime;constructor(n=0,e=0){this.totalTime=n+e}_onFinish(){this._finished||(this._finished=!0,this._onDoneFns.forEach(n=>n()),this._onDoneFns=[])}onStart(n){this._originalOnStartFns.push(n),this._onStartFns.push(n)}onDone(n){this._originalOnDoneFns.push(n),this._onDoneFns.push(n)}onDestroy(n){this._onDestroyFns.push(n)}hasStarted(){return this._started}init(){}play(){this.hasStarted()||(this._onStart(),this.triggerMicrotask()),this._started=!0}triggerMicrotask(){queueMicrotask(()=>this._onFinish())}_onStart(){this._onStartFns.forEach(n=>n()),this._onStartFns=[]}pause(){}restart(){}finish(){this._onFinish()}destroy(){this._destroyed||(this._destroyed=!0,this.hasStarted()||this._onStart(),this.finish(),this._onDestroyFns.forEach(n=>n()),this._onDestroyFns=[])}reset(){this._started=!1,this._finished=!1,this._onStartFns=this._originalOnStartFns,this._onDoneFns=this._originalOnDoneFns}setPosition(n){this._position=this.totalTime?n*this.totalTime:1}getPosition(){return this.totalTime?this._position/this.totalTime:1}triggerCallback(n){let e=n=="start"?this._onStartFns:this._onDoneFns;e.forEach(i=>i()),e.length=0}},Oa=class{_onDoneFns=[];_onStartFns=[];_finished=!1;_started=!1;_destroyed=!1;_onDestroyFns=[];parentPlayer=null;totalTime=0;players;constructor(n){this.players=n;let e=0,i=0,r=0,o=this.players.length;o==0?queueMicrotask(()=>this._onFinish()):this.players.forEach(a=>{a.onDone(()=>{++e==o&&this._onFinish()}),a.onDestroy(()=>{++i==o&&this._onDestroy()}),a.onStart(()=>{++r==o&&this._onStart()})}),this.totalTime=this.players.reduce((a,s)=>Math.max(a,s.totalTime),0)}_onFinish(){this._finished||(this._finished=!0,this._onDoneFns.forEach(n=>n()),this._onDoneFns=[])}init(){this.players.forEach(n=>n.init())}onStart(n){this._onStartFns.push(n)}_onStart(){this.hasStarted()||(this._started=!0,this._onStartFns.forEach(n=>n()),this._onStartFns=[])}onDone(n){this._onDoneFns.push(n)}onDestroy(n){this._onDestroyFns.push(n)}hasStarted(){return this._started}play(){this.parentPlayer||this.init(),this._onStart(),this.players.forEach(n=>n.play())}pause(){this.players.forEach(n=>n.pause())}restart(){this.players.forEach(n=>n.restart())}finish(){this._onFinish(),this.players.forEach(n=>n.finish())}destroy(){this._onDestroy()}_onDestroy(){this._destroyed||(this._destroyed=!0,this._onFinish(),this.players.forEach(n=>n.destroy()),this._onDestroyFns.forEach(n=>n()),this._onDestroyFns=[])}reset(){this.players.forEach(n=>n.reset()),this._destroyed=!1,this._finished=!1,this._started=!1}setPosition(n){let e=n*this.totalTime;this.players.forEach(i=>{let r=i.totalTime?Math.min(1,e/i.totalTime):1;i.setPosition(r)})}getPosition(){let n=this.players.reduce((e,i)=>e===null||i.totalTime>e.totalTime?i:e,null);return n!=null?n.getPosition():0}beforeDestroy(){this.players.forEach(n=>{n.beforeDestroy&&n.beforeDestroy()})}triggerCallback(n){let e=n=="start"?this._onStartFns:this._onDoneFns;e.forEach(i=>i()),e.length=0}},Al="!";function qE(t){return new b(3e3,!1)}function oL(){return new b(3100,!1)}function aL(){return new b(3101,!1)}function sL(t){return new b(3001,!1)}function lL(t){return new b(3003,!1)}function cL(t){return new b(3004,!1)}function QE(t,n){return new b(3005,!1)}function YE(){return new b(3006,!1)}function ZE(){return new b(3007,!1)}function XE(t,n){return new b(3008,!1)}function JE(t){return new b(3002,!1)}function eD(t,n,e,i,r){return new b(3010,!1)}function tD(){return new b(3011,!1)}function nD(){return new b(3012,!1)}function iD(){return new b(3200,!1)}function rD(){return new b(3202,!1)}function oD(){return new b(3013,!1)}function aD(t){return new b(3014,!1)}function sD(t){return new b(3015,!1)}function lD(t){return new b(3016,!1)}function cD(t,n){return new b(3404,!1)}function dL(t){return new b(3502,!1)}function dD(t){return new b(3503,!1)}function uD(){return new b(3300,!1)}function mD(t){return new b(3504,!1)}function fD(t){return new b(3301,!1)}function pD(t,n){return new b(3302,!1)}function hD(t){return new b(3303,!1)}function gD(t,n){return new b(3400,!1)}function bD(t){return new b(3401,!1)}function vD(t){return new b(3402,!1)}function yD(t,n){return new b(3505,!1)}function Hi(t){switch(t.length){case 0:return new Ui;case 1:return t[0];default:return new Oa(t)}}function Zb(t,n,e=new Map,i=new Map){let r=[],o=[],a=-1,s=null;if(n.forEach(l=>{let c=l.get("offset"),d=c==a,u=d&&s||new Map;l.forEach((p,f)=>{let h=f,v=p;if(f!=="offset")switch(h=t.normalizePropertyName(h,r),v){case Al:v=e.get(f);break;case jn:v=i.get(f);break;default:v=t.normalizeStyleValue(f,h,v,r);break}u.set(h,v)}),d||o.push(u),s=u,a=c}),r.length)throw dL(r);return o}function Nm(t,n,e,i){switch(n){case"start":t.onStart(()=>i(e&&Kb(e,"start",t)));break;case"done":t.onDone(()=>i(e&&Kb(e,"done",t)));break;case"destroy":t.onDestroy(()=>i(e&&Kb(e,"destroy",t)));break}}function Kb(t,n,e){let i=e.totalTime,r=!!e.disabled,o=Im(t.element,t.triggerName,t.fromState,t.toState,n||t.phaseName,i??t.totalTime,r),a=t._data;return a!=null&&(o._data=a),o}function Im(t,n,e,i,r="",o=0,a){return{element:t,triggerName:n,fromState:e,toState:i,phaseName:r,totalTime:o,disabled:!!a}}function Jt(t,n,e){let i=t.get(n);return i||t.set(n,i=e),i}function Xb(t){let n=t.indexOf(":"),e=t.substring(1,n),i=t.slice(n+1);return[e,i]}var uL=typeof document>"u"?null:document.documentElement;function km(t){let n=t.parentNode||t.host||null;return n===uL?null:n}function mL(t){return t.substring(1,6)=="ebkit"}var So=null,KE=!1;function _D(t){So||(So=fL()||{},KE=So.style?"WebkitAppearance"in So.style:!1);let n=!0;return So.style&&!mL(t)&&(n=t in So.style,!n&&KE&&(n="Webkit"+t.charAt(0).toUpperCase()+t.slice(1)in So.style)),n}function fL(){return typeof document<"u"?document.body:null}function Jb(t,n){for(;n;){if(n===t)return!0;n=km(n)}return!1}function ev(t,n,e){if(e)return Array.from(t.querySelectorAll(n));let i=t.querySelector(n);return i?[i]:[]}var pL=1e3,tv="{{",hL="}}",nv="ng-enter",Mm="ng-leave",Rl="ng-trigger",Ol=".ng-trigger",iv="ng-animating",Tm=".ng-animating";function oi(t){if(typeof t=="number")return t;let n=t.match(/^(-?[\.\d]+)(m?s)/);return!n||n.length<2?0:Qb(parseFloat(n[1]),n[2])}function Qb(t,n){return n==="s"?t*pL:t}function Fl(t,n,e){return typeof t=="object"&&t!==null&&Object.hasOwn(t,"duration")?t:bL(t,n,e)}var gL=/^(-?[\.\d]+)(m?s)(?:\s+(-?[\.\d]+)(m?s))?(?:\s+([-a-z]+(?:\(.+?\))?))?$/i;function bL(t,n,e){let i,r=0,o="";if(typeof t=="string"){let a=t.match(gL);if(a===null)return n.push(qE(t)),{duration:0,delay:0,easing:""};i=Qb(parseFloat(a[1]),a[2]);let s=a[3];s!=null&&(r=Qb(parseFloat(s),a[4]));let l=a[5];l&&(o=l)}else i=t;if(!e){let a=!1,s=n.length;i<0&&(n.push(oL()),a=!0),r<0&&(n.push(aL()),a=!0),a&&n.splice(s,0,qE(t))}return{duration:i,delay:r,easing:o}}function wD(t){return t.length?t[0]instanceof Map?t:t.map(n=>new Map(Object.entries(n))):[]}function Bn(t,n,e){n.forEach((i,r)=>{let o=Am(r);e&&!e.has(r)&&e.set(r,t.style[o]),t.style[o]=i})}function kr(t,n){n.forEach((e,i)=>{let r=Am(i);t.style[r]=""})}function Fa(t){return Array.isArray(t)?t.length==1?t[0]:WE(t):t}function xD(t,n,e){let i=n.params||{},r=rv(t);r.length&&r.forEach(o=>{Object.hasOwn(i,o)||e.push(sL(o))})}var Yb=new RegExp(`${tv}\\s*(.+?)\\s*${hL}`,"g");function rv(t){let n=[];if(typeof t=="string"){let e;for(;e=Yb.exec(t);)n.push(e[1]);Yb.lastIndex=0}return n}function Pa(t,n,e){let i=`${t}`,r=i.replace(Yb,(o,a)=>{let s=n[a];return s==null&&(e.push(lL(a)),s=""),s.toString()});return r==i?t:r}var vL=/-+([a-z0-9])/g;function Am(t){return t.replace(vL,(...n)=>n[1].toUpperCase())}function SD(t,n){return t===0||n===0}function CD(t,n,e){if(e.size&&n.length){let i=n[0],r=[];if(e.forEach((o,a)=>{i.has(a)||r.push(a),i.set(a,o)}),r.length)for(let o=1;o<n.length;o++){let a=n[o];r.forEach(s=>a.set(s,Rm(t,s)))}}return n}function en(t,n,e){switch(n.type){case pe.Trigger:return t.visitTrigger(n,e);case pe.State:return t.visitState(n,e);case pe.Transition:return t.visitTransition(n,e);case pe.Sequence:return t.visitSequence(n,e);case pe.Group:return t.visitGroup(n,e);case pe.Animate:return t.visitAnimate(n,e);case pe.Keyframes:return t.visitKeyframes(n,e);case pe.Style:return t.visitStyle(n,e);case pe.Reference:return t.visitReference(n,e);case pe.AnimateChild:return t.visitAnimateChild(n,e);case pe.AnimateRef:return t.visitAnimateRef(n,e);case pe.Query:return t.visitQuery(n,e);case pe.Stagger:return t.visitStagger(n,e);default:throw cL(n.type)}}function Rm(t,n){return window.getComputedStyle(t)[n]}var wv=(()=>{class t{validateStyleProperty(e){return _D(e)}containsElement(e,i){return Jb(e,i)}getParentElement(e){return km(e)}query(e,i,r){return ev(e,i,r)}computeStyle(e,i,r){return r||""}animate(e,i,r,o,a,s=[],l){return new Ui(r,o)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),Va=class{static NOOP=new wv},ja=class{};var yL=new Set(["width","height","minWidth","minHeight","maxWidth","maxHeight","left","top","bottom","right","fontSize","outlineWidth","outlineOffset","paddingTop","paddingLeft","paddingBottom","paddingRight","marginTop","marginLeft","marginBottom","marginRight","borderRadius","borderWidth","borderTopWidth","borderLeftWidth","borderRightWidth","borderBottomWidth","textIndent","perspective"]),Vm=class extends ja{normalizePropertyName(n,e){return Am(n)}normalizeStyleValue(n,e,i,r){let o="",a=i.toString().trim();if(yL.has(e)&&i!==0&&i!=="0")if(typeof i=="number")o="px";else{let s=i.match(/^[+-]?[\d\.]+([a-z]*)$/);s&&s[1].length==0&&r.push(QE(n,i))}return a+o}};var jm="*";function _L(t,n){let e=[];return typeof t=="string"?t.split(/\s*,\s*/).forEach(i=>wL(i,e,n)):e.push(t),e}function wL(t,n,e){if(t[0]==":"){let l=xL(t,e);if(typeof l=="function"){n.push(l);return}t=l}let i=t.match(/^(\*|[-\w]+)\s*(<?[=-]>)\s*(\*|[-\w]+)$/);if(i==null||i.length<4)return e.push(sD(t)),n;let r=i[1],o=i[2],a=i[3];n.push(ED(r,a));let s=r==jm&&a==jm;o[0]=="<"&&!s&&n.push(ED(a,r))}function xL(t,n){switch(t){case":enter":return"void => *";case":leave":return"* => void";case":increment":return(e,i)=>parseFloat(i)>parseFloat(e);case":decrement":return(e,i)=>parseFloat(i)<parseFloat(e);default:return n.push(lD(t)),"* => *"}}var Om=new Set(["true","1"]),Fm=new Set(["false","0"]);function ED(t,n){let e=Om.has(t)||Fm.has(t),i=Om.has(n)||Fm.has(n);return(r,o)=>{let a=t==jm||t==r,s=n==jm||n==o;return!a&&e&&typeof r=="boolean"&&(a=r?Om.has(t):Fm.has(t)),!s&&i&&typeof o=="boolean"&&(s=o?Om.has(n):Fm.has(n)),a&&s}}var FD=":self",SL=new RegExp(`s*${FD}s*,?`,"g");function PD(t,n,e,i){return new dv(t).build(n,e,i)}var DD="",dv=class{_driver;constructor(n){this._driver=n}build(n,e,i){let r=new uv(e);return this._resetContextStyleTimingState(r),en(this,Fa(n),r)}_resetContextStyleTimingState(n){n.currentQuerySelector=DD,n.collectedStyles=new Map,n.collectedStyles.set(DD,new Map),n.currentTime=0}visitTrigger(n,e){let i=e.queryCount=0,r=e.depCount=0,o=[],a=[];return n.name.charAt(0)=="@"&&e.errors.push(YE()),n.definitions.forEach(s=>{if(this._resetContextStyleTimingState(e),s.type==pe.State){let l=s,c=l.name;c.toString().split(/\s*,\s*/).forEach(d=>{l.name=d,o.push(this.visitState(l,e))}),l.name=c}else if(s.type==pe.Transition){let l=this.visitTransition(s,e);i+=l.queryCount,r+=l.depCount,a.push(l)}else e.errors.push(ZE())}),{type:pe.Trigger,name:n.name,states:o,transitions:a,queryCount:i,depCount:r,options:null}}visitState(n,e){let i=this.visitStyle(n.styles,e),r=n.options&&n.options.params||null;if(i.containsDynamicStyles){let o=new Set,a=r||{};i.styles.forEach(s=>{s instanceof Map&&s.forEach(l=>{rv(l).forEach(c=>{Object.hasOwn(a,c)||o.add(c)})})}),o.size&&e.errors.push(XE(n.name,[...o.values()]))}return{type:pe.State,name:n.name,style:i,options:r?{params:r}:null}}visitTransition(n,e){e.queryCount=0,e.depCount=0;let i=en(this,Fa(n.animation),e),r=_L(n.expr,e.errors);return{type:pe.Transition,matchers:r,animation:i,queryCount:e.queryCount,depCount:e.depCount,options:Co(n.options)}}visitSequence(n,e){return{type:pe.Sequence,steps:n.steps.map(i=>en(this,i,e)),options:Co(n.options)}}visitGroup(n,e){let i=e.currentTime,r=0,o=n.steps.map(a=>{e.currentTime=i;let s=en(this,a,e);return r=Math.max(r,e.currentTime),s});return e.currentTime=r,{type:pe.Group,steps:o,options:Co(n.options)}}visitAnimate(n,e){let i=NL(n.timings,e.errors);e.currentAnimateTimings=i;let r,o=n.styles?n.styles:qb({});if(o.type==pe.Keyframes)r=this.visitKeyframes(o,e);else{let a=n.styles,s=!1;if(!a){s=!0;let c={};i.easing&&(c.easing=i.easing),a=qb(c)}e.currentTime+=i.duration+i.delay;let l=this.visitStyle(a,e);l.isEmptyStep=s,r=l}return e.currentAnimateTimings=null,{type:pe.Animate,timings:i,style:r,options:null}}visitStyle(n,e){let i=this._makeStyleAst(n,e);return this._validateStyleAst(i,e),i}_makeStyleAst(n,e){let i=[],r=Array.isArray(n.styles)?n.styles:[n.styles];for(let s of r)typeof s=="string"?s===jn?i.push(s):e.errors.push(JE(s)):i.push(new Map(Object.entries(s)));let o=!1,a=null;return i.forEach(s=>{if(s instanceof Map&&(s.has("easing")&&(a=s.get("easing"),s.delete("easing")),!o)){for(let l of s.values())if(l.toString().indexOf(tv)>=0){o=!0;break}}}),{type:pe.Style,styles:i,easing:a,offset:n.offset,containsDynamicStyles:o,options:null}}_validateStyleAst(n,e){let i=e.currentAnimateTimings,r=e.currentTime,o=e.currentTime;i&&o>0&&(o-=i.duration+i.delay),n.styles.forEach(a=>{typeof a!="string"&&a.forEach((s,l)=>{let c=e.collectedStyles.get(e.currentQuerySelector),d=c.get(l),u=!0;d&&(o!=r&&o>=d.startTime&&r<=d.endTime&&(e.errors.push(eD(l,d.startTime,d.endTime,o,r)),u=!1),o=d.startTime),u&&c.set(l,{startTime:o,endTime:r}),e.options&&xD(s,e.options,e.errors)})})}visitKeyframes(n,e){let i={type:pe.Keyframes,styles:[],options:null};if(!e.currentAnimateTimings)return e.errors.push(tD()),i;let r=1,o=0,a=[],s=!1,l=!1,c=0,d=n.steps.map(C=>{let N=this._makeStyleAst(C,e),me=N.offset!=null?N.offset:DL(N.styles),ze=0;return me!=null&&(o++,ze=N.offset=me),l=l||ze<0||ze>1,s=s||ze<c,c=ze,a.push(ze),N});l&&e.errors.push(nD()),s&&e.errors.push(iD());let u=n.steps.length,p=0;o>0&&o<u?e.errors.push(rD()):o==0&&(p=r/(u-1));let f=u-1,h=e.currentTime,v=e.currentAnimateTimings,w=v.duration;return d.forEach((C,N)=>{let me=p>0?N==f?1:p*N:a[N],ze=me*w;e.currentTime=h+v.delay+ze,v.duration=ze,this._validateStyleAst(C,e),C.offset=me,i.styles.push(C)}),i}visitReference(n,e){return{type:pe.Reference,animation:en(this,Fa(n.animation),e),options:Co(n.options)}}visitAnimateChild(n,e){return e.depCount++,{type:pe.AnimateChild,options:Co(n.options)}}visitAnimateRef(n,e){return{type:pe.AnimateRef,animation:this.visitReference(n.animation,e),options:Co(n.options)}}visitQuery(n,e){let i=e.currentQuerySelector,r=n.options||{};e.queryCount++,e.currentQuery=n;let[o,a]=CL(n.selector);e.currentQuerySelector=i.length?i+" "+o:o,Jt(e.collectedStyles,e.currentQuerySelector,new Map);let s=en(this,Fa(n.animation),e);return e.currentQuery=null,e.currentQuerySelector=i,{type:pe.Query,selector:o,limit:r.limit||0,optional:!!r.optional,includeSelf:a,animation:s,originalSelector:n.selector,options:Co(n.options)}}visitStagger(n,e){e.currentQuery||e.errors.push(oD());let i=n.timings==="full"?{duration:0,delay:0,easing:"full"}:Fl(n.timings,e.errors,!0);return{type:pe.Stagger,animation:en(this,Fa(n.animation),e),timings:i,options:null}}};function CL(t){let n=!!t.split(/\s*,\s*/).find(e=>e==FD);return n&&(t=t.replace(SL,"")),t=t.replace(/@\*/g,Ol).replace(/@\w+/g,e=>Ol+"-"+e.slice(1)).replace(/:animating/g,Tm),[t,n]}function EL(t){return t?g({},t):null}var uv=class{errors;queryCount=0;depCount=0;currentTransition=null;currentQuery=null;currentQuerySelector=null;currentAnimateTimings=null;currentTime=0;collectedStyles=new Map;options=null;unsupportedCSSPropertiesFound=new Set;constructor(n){this.errors=n}};function DL(t){if(typeof t=="string")return null;let n=null;if(Array.isArray(t))t.forEach(e=>{if(e instanceof Map&&e.has("offset")){let i=e;n=parseFloat(i.get("offset")),i.delete("offset")}});else if(t instanceof Map&&t.has("offset")){let e=t;n=parseFloat(e.get("offset")),e.delete("offset")}return n}function NL(t,n){if(typeof t=="object"&&t!==null&&Object.hasOwn(t,"duration"))return t;if(typeof t=="number"){let o=Fl(t,n).duration;return ov(o,0,"")}let e=t;if(e.split(/\s+/).some(o=>o.charAt(0)=="{"&&o.charAt(1)=="{")){let o=ov(0,0,"");return o.dynamic=!0,o.strValue=e,o}let r=Fl(e,n);return ov(r.duration,r.delay,r.easing)}function Co(t){return t?(t=g({},t),t.params&&(t.params=EL(t.params))):t={},t}function ov(t,n,e){return{duration:t,delay:n,easing:e}}function xv(t,n,e,i,r,o,a=null,s=!1){return{type:1,element:t,keyframes:n,preStyleProps:e,postStyleProps:i,duration:r,delay:o,totalTime:r+o,easing:a,subTimeline:s}}var Ll=class{_map=new Map;get(n){return this._map.get(n)||[]}append(n,e){let i=this._map.get(n);i||this._map.set(n,i=[]),i.push(...e)}has(n){return this._map.has(n)}clear(){this._map.clear()}},IL=1,kL=":enter",ML=new RegExp(kL,"g"),TL=":leave",AL=new RegExp(TL,"g");function LD(t,n,e,i,r,o=new Map,a=new Map,s,l,c=[]){return new mv().buildKeyframes(t,n,e,i,r,o,a,s,l,c)}var mv=class{buildKeyframes(n,e,i,r,o,a,s,l,c,d=[]){c=c||new Ll;let u=new fv(n,e,c,r,o,d,[]);u.options=l;let p=l.delay?oi(l.delay):0;u.currentTimeline.delayNextStep(p),u.currentTimeline.setStyles([a],null,u.errors,l),en(this,i,u);let f=u.timelines.filter(h=>h.containsAnimation());if(f.length&&s.size){let h;for(let v=f.length-1;v>=0;v--){let w=f[v];if(w.element===e){h=w;break}}h&&!h.allowOnlyTimelineStyles()&&h.setStyles([s],null,u.errors,l)}return f.length?f.map(h=>h.buildKeyframes()):[xv(e,[],[],[],0,p,"",!1)]}visitTrigger(n,e){}visitState(n,e){}visitTransition(n,e){}visitAnimateChild(n,e){let i=e.subInstructions.get(e.element);if(i){let r=e.createSubContext(n.options),o=e.currentTimeline.currentTime,a=this._visitSubInstructions(i,r,r.options);o!=a&&e.transformIntoNewTimeline(a)}e.previousNode=n}visitAnimateRef(n,e){let i=e.createSubContext(n.options);i.transformIntoNewTimeline(),this._applyAnimationRefDelays([n.options,n.animation.options],e,i),this.visitReference(n.animation,i),e.transformIntoNewTimeline(i.currentTimeline.currentTime),e.previousNode=n}_applyAnimationRefDelays(n,e,i){for(let r of n){let o=r?.delay;if(o){let a=typeof o=="number"?o:oi(Pa(o,r?.params??{},e.errors));i.delayNextStep(a)}}}_visitSubInstructions(n,e,i){let o=e.currentTimeline.currentTime,a=i.duration!=null?oi(i.duration):null,s=i.delay!=null?oi(i.delay):null;return a!==0&&n.forEach(l=>{let c=e.appendInstructionToTimeline(l,a,s);o=Math.max(o,c.duration+c.delay)}),o}visitReference(n,e){e.updateOptions(n.options,!0),en(this,n.animation,e),e.previousNode=n}visitSequence(n,e){let i=e.subContextCount,r=e,o=n.options;if(o&&(o.params||o.delay)&&(r=e.createSubContext(o),r.transformIntoNewTimeline(),o.delay!=null)){r.previousNode.type==pe.Style&&(r.currentTimeline.snapshotCurrentStyles(),r.previousNode=Bm);let a=oi(o.delay);r.delayNextStep(a)}n.steps.length&&(n.steps.forEach(a=>en(this,a,r)),r.currentTimeline.applyStylesToKeyframe(),r.subContextCount>i&&r.transformIntoNewTimeline()),e.previousNode=n}visitGroup(n,e){let i=[],r=e.currentTimeline.currentTime,o=n.options&&n.options.delay?oi(n.options.delay):0;n.steps.forEach(a=>{let s=e.createSubContext(n.options);o&&s.delayNextStep(o),en(this,a,s),r=Math.max(r,s.currentTimeline.currentTime),i.push(s.currentTimeline)}),i.forEach(a=>e.currentTimeline.mergeTimelineCollectedStyles(a)),e.transformIntoNewTimeline(r),e.previousNode=n}_visitTiming(n,e){if(n.dynamic){let i=n.strValue,r=e.params?Pa(i,e.params,e.errors):i;return Fl(r,e.errors)}else return{duration:n.duration,delay:n.delay,easing:n.easing}}visitAnimate(n,e){let i=e.currentAnimateTimings=this._visitTiming(n.timings,e),r=e.currentTimeline;i.delay&&(e.incrementTime(i.delay),r.snapshotCurrentStyles());let o=n.style;o.type==pe.Keyframes?this.visitKeyframes(o,e):(e.incrementTime(i.duration),this.visitStyle(o,e),r.applyStylesToKeyframe()),e.currentAnimateTimings=null,e.previousNode=n}visitStyle(n,e){let i=e.currentTimeline,r=e.currentAnimateTimings;!r&&i.hasCurrentStyleProperties()&&i.forwardFrame();let o=r&&r.easing||n.easing;n.isEmptyStep?i.applyEmptyStep(o):i.setStyles(n.styles,o,e.errors,e.options),e.previousNode=n}visitKeyframes(n,e){let i=e.currentAnimateTimings,r=e.currentTimeline.duration,o=i.duration,s=e.createSubContext().currentTimeline;s.easing=i.easing,n.styles.forEach(l=>{let c=l.offset||0;s.forwardTime(c*o),s.setStyles(l.styles,l.easing,e.errors,e.options),s.applyStylesToKeyframe()}),e.currentTimeline.mergeTimelineCollectedStyles(s),e.transformIntoNewTimeline(r+o),e.previousNode=n}visitQuery(n,e){let i=e.currentTimeline.currentTime,r=n.options||{},o=r.delay?oi(r.delay):0;o&&(e.previousNode.type===pe.Style||i==0&&e.currentTimeline.hasCurrentStyleProperties())&&(e.currentTimeline.snapshotCurrentStyles(),e.previousNode=Bm);let a=i,s=e.invokeQuery(n.selector,n.originalSelector,n.limit,n.includeSelf,!!r.optional,e.errors);e.currentQueryTotal=s.length;let l=null;s.forEach((c,d)=>{e.currentQueryIndex=d;let u=e.createSubContext(n.options,c);o&&u.delayNextStep(o),c===e.element&&(l=u.currentTimeline),en(this,n.animation,u),u.currentTimeline.applyStylesToKeyframe();let p=u.currentTimeline.currentTime;a=Math.max(a,p)}),e.currentQueryIndex=0,e.currentQueryTotal=0,e.transformIntoNewTimeline(a),l&&(e.currentTimeline.mergeTimelineCollectedStyles(l),e.currentTimeline.snapshotCurrentStyles()),e.previousNode=n}visitStagger(n,e){let i=e.parentContext,r=e.currentTimeline,o=n.timings,a=Math.abs(o.duration),s=a*(e.currentQueryTotal-1),l=a*e.currentQueryIndex;switch(o.duration<0?"reverse":o.easing){case"reverse":l=s-l;break;case"full":l=i.currentStaggerTime;break}let d=e.currentTimeline;l&&d.delayNextStep(l);let u=d.currentTime;en(this,n.animation,e),e.previousNode=n,i.currentStaggerTime=r.currentTime-u+(r.startTime-i.currentTimeline.startTime)}},Bm={},fv=class t{_driver;element;subInstructions;_enterClassName;_leaveClassName;errors;timelines;parentContext=null;currentTimeline;currentAnimateTimings=null;previousNode=Bm;subContextCount=0;options={};currentQueryIndex=0;currentQueryTotal=0;currentStaggerTime=0;constructor(n,e,i,r,o,a,s,l){this._driver=n,this.element=e,this.subInstructions=i,this._enterClassName=r,this._leaveClassName=o,this.errors=a,this.timelines=s,this.currentTimeline=l||new zm(this._driver,e,0),s.push(this.currentTimeline)}get params(){return this.options.params}updateOptions(n,e){if(!n)return;let i=n,r=this.options;i.duration!=null&&(r.duration=oi(i.duration)),i.delay!=null&&(r.delay=oi(i.delay));let o=i.params;if(o){let a=r.params;a||(a=this.options.params={}),Object.keys(o).forEach(s=>{(!e||!Object.hasOwn(a,s))&&(a[s]=Pa(o[s],a,this.errors))})}}_copyOptions(){let n={};if(this.options){let e=this.options.params;if(e){let i=n.params={};Object.keys(e).forEach(r=>{i[r]=e[r]})}}return n}createSubContext(n=null,e,i){let r=e||this.element,o=new t(this._driver,r,this.subInstructions,this._enterClassName,this._leaveClassName,this.errors,this.timelines,this.currentTimeline.fork(r,i||0));return o.previousNode=this.previousNode,o.currentAnimateTimings=this.currentAnimateTimings,o.options=this._copyOptions(),o.updateOptions(n),o.currentQueryIndex=this.currentQueryIndex,o.currentQueryTotal=this.currentQueryTotal,o.parentContext=this,this.subContextCount++,o}transformIntoNewTimeline(n){return this.previousNode=Bm,this.currentTimeline=this.currentTimeline.fork(this.element,n),this.timelines.push(this.currentTimeline),this.currentTimeline}appendInstructionToTimeline(n,e,i){let r={duration:e??n.duration,delay:this.currentTimeline.currentTime+(i??0)+n.delay,easing:""},o=new pv(this._driver,n.element,n.keyframes,n.preStyleProps,n.postStyleProps,r,n.stretchStartingKeyframe);return this.timelines.push(o),r}incrementTime(n){this.currentTimeline.forwardTime(this.currentTimeline.duration+n)}delayNextStep(n){n>0&&this.currentTimeline.delayNextStep(n)}invokeQuery(n,e,i,r,o,a){let s=[];if(r&&s.push(this.element),n.length>0){n=n.replace(ML,"."+this._enterClassName),n=n.replace(AL,"."+this._leaveClassName);let l=i!=1,c=this._driver.query(this.element,n,l);i!==0&&(c=i<0?c.slice(c.length+i,c.length):c.slice(0,i)),s.push(...c)}return!o&&s.length==0&&a.push(aD(e)),s}},zm=class t{_driver;element;startTime;_elementTimelineStylesLookup;duration=0;easing=null;_previousKeyframe=new Map;_currentKeyframe=new Map;_keyframes=new Map;_styleSummary=new Map;_localTimelineStyles=new Map;_globalTimelineStyles;_pendingStyles=new Map;_backFill=new Map;_currentEmptyStepKeyframe=null;constructor(n,e,i,r){this._driver=n,this.element=e,this.startTime=i,this._elementTimelineStylesLookup=r,this._elementTimelineStylesLookup||(this._elementTimelineStylesLookup=new Map),this._globalTimelineStyles=this._elementTimelineStylesLookup.get(e),this._globalTimelineStyles||(this._globalTimelineStyles=this._localTimelineStyles,this._elementTimelineStylesLookup.set(e,this._localTimelineStyles)),this._loadKeyframe()}containsAnimation(){switch(this._keyframes.size){case 0:return!1;case 1:return this.hasCurrentStyleProperties();default:return!0}}hasCurrentStyleProperties(){return this._currentKeyframe.size>0}get currentTime(){return this.startTime+this.duration}delayNextStep(n){let e=this._keyframes.size===1&&this._pendingStyles.size;this.duration||e?(this.forwardTime(this.currentTime+n),e&&this.snapshotCurrentStyles()):this.startTime+=n}fork(n,e){return this.applyStylesToKeyframe(),new t(this._driver,n,e||this.currentTime,this._elementTimelineStylesLookup)}_loadKeyframe(){this._currentKeyframe&&(this._previousKeyframe=this._currentKeyframe),this._currentKeyframe=this._keyframes.get(this.duration),this._currentKeyframe||(this._currentKeyframe=new Map,this._keyframes.set(this.duration,this._currentKeyframe))}forwardFrame(){this.duration+=IL,this._loadKeyframe()}forwardTime(n){this.applyStylesToKeyframe(),this.duration=n,this._loadKeyframe()}_updateStyle(n,e){this._localTimelineStyles.set(n,e),this._globalTimelineStyles.set(n,e),this._styleSummary.set(n,{time:this.currentTime,value:e})}allowOnlyTimelineStyles(){return this._currentEmptyStepKeyframe!==this._currentKeyframe}applyEmptyStep(n){n&&this._previousKeyframe.set("easing",n);for(let[e,i]of this._globalTimelineStyles)this._backFill.set(e,i||jn),this._currentKeyframe.set(e,jn);this._currentEmptyStepKeyframe=this._currentKeyframe}setStyles(n,e,i,r){e&&this._previousKeyframe.set("easing",e);let o=r&&r.params||{},a=RL(n,this._globalTimelineStyles);for(let[s,l]of a){let c=Pa(l,o,i);this._pendingStyles.set(s,c),this._localTimelineStyles.has(s)||this._backFill.set(s,this._globalTimelineStyles.get(s)??jn),this._updateStyle(s,c)}}applyStylesToKeyframe(){this._pendingStyles.size!=0&&(this._pendingStyles.forEach((n,e)=>{this._currentKeyframe.set(e,n)}),this._pendingStyles.clear(),this._localTimelineStyles.forEach((n,e)=>{this._currentKeyframe.has(e)||this._currentKeyframe.set(e,n)}))}snapshotCurrentStyles(){for(let[n,e]of this._localTimelineStyles)this._pendingStyles.set(n,e),this._updateStyle(n,e)}getFinalKeyframe(){return this._keyframes.get(this.duration)}get properties(){let n=[];for(let e in this._currentKeyframe)n.push(e);return n}mergeTimelineCollectedStyles(n){n._styleSummary.forEach((e,i)=>{let r=this._styleSummary.get(i);(!r||e.time>r.time)&&this._updateStyle(i,e.value)})}buildKeyframes(){this.applyStylesToKeyframe();let n=new Set,e=new Set,i=this._keyframes.size===1&&this.duration===0,r=[];this._keyframes.forEach((s,l)=>{let c=new Map([...this._backFill,...s]);c.forEach((d,u)=>{d===Al?n.add(u):d===jn&&e.add(u)}),i||c.set("offset",l/this.duration),r.push(c)});let o=[...n.values()],a=[...e.values()];if(i){let s=r[0],l=new Map(s);s.set("offset",0),l.set("offset",1),r=[s,l]}return xv(this.element,r,o,a,this.duration,this.startTime,this.easing,!1)}},pv=class extends zm{keyframes;preStyleProps;postStyleProps;_stretchStartingKeyframe;timings;constructor(n,e,i,r,o,a,s=!1){super(n,e,a.delay),this.keyframes=i,this.preStyleProps=r,this.postStyleProps=o,this._stretchStartingKeyframe=s,this.timings={duration:a.duration,delay:a.delay,easing:a.easing}}containsAnimation(){return this.keyframes.length>1}buildKeyframes(){let n=this.keyframes,{delay:e,duration:i,easing:r}=this.timings;if(this._stretchStartingKeyframe&&e){let o=[],a=i+e,s=e/a,l=new Map(n[0]);l.set("offset",0),o.push(l);let c=new Map(n[0]);c.set("offset",ND(s)),o.push(c);let d=n.length-1;for(let u=1;u<=d;u++){let p=new Map(n[u]),f=p.get("offset"),h=e+f*i;p.set("offset",ND(h/a)),o.push(p)}i=a,e=0,r="",n=o}return xv(this.element,n,this.preStyleProps,this.postStyleProps,i,e,r,!0)}};function ND(t,n=3){let e=Math.pow(10,n-1);return Math.round(t*e)/e}function RL(t,n){let e=new Map,i;return t.forEach(r=>{if(r==="*"){i??=n.keys();for(let o of i)e.set(o,jn)}else for(let[o,a]of r)e.set(o,a)}),e}function ID(t,n,e,i,r,o,a,s,l,c,d,u,p){return{type:0,element:t,triggerName:n,isRemovalTransition:r,fromState:e,fromStyles:o,toState:i,toStyles:a,timelines:s,queriedElements:l,preStyleProps:c,postStyleProps:d,totalTime:u,errors:p}}var av={},Um=class{_triggerName;ast;_stateStyles;constructor(n,e,i){this._triggerName=n,this.ast=e,this._stateStyles=i}match(n,e,i,r){return OL(this.ast.matchers,n,e,i,r)}buildStyles(n,e,i){let r=this._stateStyles.get("*");return n!==void 0&&(r=this._stateStyles.get(n?.toString())||r),r?r.buildStyles(e,i):new Map}build(n,e,i,r,o,a,s,l,c,d){let u=[],p=this.ast.options&&this.ast.options.params||av,f=s&&s.params||av,h=this.buildStyles(i,f,u),v=l&&l.params||av,w=this.buildStyles(r,v,u),C=new Set,N=new Map,me=new Map,ze=r==="void",Et={params:VD(v,p),delay:this.ast.options?.delay},yt=d?[]:LD(n,e,this.ast.animation,o,a,h,w,Et,c,u),Qe=0;return yt.forEach(Ye=>{Qe=Math.max(Ye.duration+Ye.delay,Qe)}),u.length?ID(e,this._triggerName,i,r,ze,h,w,[],[],N,me,Qe,u):(yt.forEach(Ye=>{let ut=Ye.element,$=Jt(N,ut,new Set);Ye.preStyleProps.forEach(_=>$.add(_));let ve=Jt(me,ut,new Set);Ye.postStyleProps.forEach(_=>ve.add(_)),ut!==e&&C.add(ut)}),ID(e,this._triggerName,i,r,ze,h,w,yt,[...C.values()],N,me,Qe))}};function OL(t,n,e,i,r){return t.some(o=>o(n,e,i,r))}function VD(t,n){let e=g({},n);return Object.entries(t).forEach(([i,r])=>{r!=null&&(e[i]=r)}),e}var hv=class{styles;defaultParams;normalizer;constructor(n,e,i){this.styles=n,this.defaultParams=e,this.normalizer=i}buildStyles(n,e){let i=new Map,r=VD(n,this.defaultParams);return this.styles.styles.forEach(o=>{typeof o!="string"&&o.forEach((a,s)=>{a&&(a=Pa(a,r,e));let l=this.normalizer.normalizePropertyName(s,e);a=this.normalizer.normalizeStyleValue(s,l,a,e),i.set(s,a)})}),i}};function FL(t,n,e){return new gv(t,n,e)}var gv=class{name;ast;_normalizer;transitionFactories=[];fallbackTransition;states=new Map;constructor(n,e,i){this.name=n,this.ast=e,this._normalizer=i,e.states.forEach(r=>{let o=r.options&&r.options.params||{};this.states.set(r.name,new hv(r.style,o,i))}),kD(this.states,"true","1"),kD(this.states,"false","0"),e.transitions.forEach(r=>{this.transitionFactories.push(new Um(n,r,this.states))}),this.fallbackTransition=PL(n,this.states)}get containsQueries(){return this.ast.queryCount>0}matchTransition(n,e,i,r){return this.transitionFactories.find(a=>a.match(n,e,i,r))||null}matchStyles(n,e,i){return this.fallbackTransition.buildStyles(n,e,i)}};function PL(t,n,e){let i=[(a,s)=>!0],r={type:pe.Sequence,steps:[],options:null},o={type:pe.Transition,animation:r,matchers:i,options:null,queryCount:0,depCount:0};return new Um(t,o,n)}function kD(t,n,e){t.has(n)?t.has(e)||t.set(e,t.get(n)):t.has(e)&&t.set(n,t.get(e))}var LL=new Ll,bv=class{bodyNode;_driver;_normalizer;_animations=new Map;_playersById=new Map;players=[];constructor(n,e,i){this.bodyNode=n,this._driver=e,this._normalizer=i}register(n,e){let i=[],r=[],o=PD(this._driver,e,i,r);if(i.length)throw dD(i);this._animations.set(n,o)}_buildPlayer(n,e,i){let r=n.element,o=Zb(this._normalizer,n.keyframes,e,i);return this._driver.animate(r,o,n.duration,n.delay,n.easing,[],!0)}create(n,e,i={}){let r=[],o=this._animations.get(n),a,s=new Map;if(o?(a=LD(this._driver,e,o,nv,Mm,new Map,new Map,i,LL,r),a.forEach(d=>{let u=Jt(s,d.element,new Map);d.postStyleProps.forEach(p=>u.set(p,null))})):(r.push(uD()),a=[]),r.length)throw mD(r);s.forEach((d,u)=>{d.forEach((p,f)=>{d.set(f,this._driver.computeStyle(u,f,jn))})});let l=a.map(d=>{let u=s.get(d.element);return this._buildPlayer(d,new Map,u)}),c=Hi(l);return this._playersById.set(n,c),c.onDestroy(()=>this.destroy(n)),this.players.push(c),c}destroy(n){let e=this._getPlayer(n);e.destroy(),this._playersById.delete(n);let i=this.players.indexOf(e);i>=0&&this.players.splice(i,1)}_getPlayer(n){let e=this._playersById.get(n);if(!e)throw fD(n);return e}listen(n,e,i,r){let o=Im(e,"","","");return Nm(this._getPlayer(n),i,o,r),()=>{}}command(n,e,i,r){if(i=="register"){this.register(n,r[0]);return}if(i=="create"){let a=r[0]||{};this.create(n,e,a);return}let o=this._getPlayer(n);switch(i){case"play":o.play();break;case"pause":o.pause();break;case"reset":o.reset();break;case"restart":o.restart();break;case"finish":o.finish();break;case"init":o.init();break;case"setPosition":o.setPosition(parseFloat(r[0]));break;case"destroy":this.destroy(n);break}}},MD="ng-animate-queued",VL=".ng-animate-queued",sv="ng-animate-disabled",jL=".ng-animate-disabled",BL="ng-star-inserted",zL=".ng-star-inserted",UL=[],jD={namespaceId:"",setForRemoval:!1,setForMove:!1,hasAnimation:!1,removedBeforeQueried:!1},HL={namespaceId:"",setForMove:!1,setForRemoval:!1,hasAnimation:!1,removedBeforeQueried:!0},zn="__ng_removed",Vl=class{namespaceId;value;options;get params(){return this.options.params}constructor(n,e=""){this.namespaceId=e;let i=n&&Object.hasOwn(n,"value"),r=i?n.value:n;if(this.value=GL(r),i){let o=n,{value:a}=o,s=Zm(o,["value"]);this.options=s}else this.options={};this.options.params||(this.options.params={})}absorbOptions(n){let e=n.params;if(e){let i=this.options.params;Object.keys(e).forEach(r=>{i[r]==null&&(i[r]=e[r])})}}},Pl="void",lv=new Vl(Pl),vv=class{id;hostElement;_engine;players=[];_triggers=new Map;_queue=[];_elementListeners=new Map;_hostClassName;constructor(n,e,i){this.id=n,this.hostElement=e,this._engine=i,this._hostClassName="ng-tns-"+n,xn(e,this._hostClassName)}listen(n,e,i,r){if(!this._triggers.has(e))throw pD(i,e);if(i==null||i.length==0)throw hD(e);if(!WL(i))throw gD(i,e);let o=Jt(this._elementListeners,n,[]),a={name:e,phase:i,callback:r};o.push(a);let s=Jt(this._engine.statesByElement,n,new Map);return s.has(e)||(xn(n,Rl),xn(n,Rl+"-"+e),s.set(e,lv)),()=>{this._engine.afterFlush(()=>{let l=o.indexOf(a);l>=0&&o.splice(l,1),this._triggers.has(e)||s.delete(e)})}}register(n,e){return this._triggers.has(n)?!1:(this._triggers.set(n,e),!0)}_getTrigger(n){let e=this._triggers.get(n);if(!e)throw bD(n);return e}trigger(n,e,i,r=!0){let o=this._getTrigger(e),a=new jl(this.id,e,n),s=this._engine.statesByElement.get(n);s||(xn(n,Rl),xn(n,Rl+"-"+e),this._engine.statesByElement.set(n,s=new Map));let l=s.get(e),c=new Vl(i,this.id);if(!(i&&Object.hasOwn(i,"value"))&&l&&c.absorbOptions(l.options),s.set(e,c),l||(l=lv),!(c.value===Pl)&&l.value===c.value){if(!QL(l.params,c.params)){let v=[],w=o.matchStyles(l.value,l.params,v),C=o.matchStyles(c.value,c.params,v);v.length?this._engine.reportError(v):this._engine.afterFlush(()=>{kr(n,w),Bn(n,C)})}return}let p=Jt(this._engine.playersByElement,n,[]);p.forEach(v=>{v.namespaceId==this.id&&v.triggerName==e&&v.queued&&v.destroy()});let f=o.matchTransition(l.value,c.value,n,c.params),h=!1;if(!f){if(!r)return;f=o.fallbackTransition,h=!0}return this._engine.totalQueuedPlayers++,this._queue.push({element:n,triggerName:e,transition:f,fromState:l,toState:c,player:a,isFallbackTransition:h}),h||(xn(n,MD),a.onStart(()=>{La(n,MD)})),a.onDone(()=>{let v=this.players.indexOf(a);v>=0&&this.players.splice(v,1);let w=this._engine.playersByElement.get(n);if(w){let C=w.indexOf(a);C>=0&&w.splice(C,1)}}),this.players.push(a),p.push(a),a}deregister(n){this._triggers.delete(n),this._engine.statesByElement.forEach(e=>e.delete(n)),this._elementListeners.forEach((e,i)=>{this._elementListeners.set(i,e.filter(r=>r.name!=n))})}clearElementCache(n){this._engine.statesByElement.delete(n),this._elementListeners.delete(n);let e=this._engine.playersByElement.get(n);e&&(e.forEach(i=>i.destroy()),this._engine.playersByElement.delete(n))}_signalRemovalForInnerTriggers(n,e){let i=this._engine.driver.query(n,Ol,!0);i.forEach(r=>{if(r[zn])return;let o=this._engine.fetchNamespacesByElement(r);o.size?o.forEach(a=>a.triggerLeaveAnimation(r,e,!1,!0)):this.clearElementCache(r)}),this._engine.afterFlushAnimationsDone(()=>i.forEach(r=>this.clearElementCache(r)))}triggerLeaveAnimation(n,e,i,r){let o=this._engine.statesByElement.get(n),a=new Map;if(o){let s=[];if(o.forEach((l,c)=>{if(a.set(c,l.value),this._triggers.has(c)){let d=this.trigger(n,c,Pl,r);d&&s.push(d)}}),s.length)return this._engine.markElementAsRemoved(this.id,n,!0,e,a),i&&Hi(s).onDone(()=>this._engine.processLeaveNode(n)),!0}return!1}prepareLeaveAnimationListeners(n){let e=this._elementListeners.get(n),i=this._engine.statesByElement.get(n);if(e&&i){let r=new Set;e.forEach(o=>{let a=o.name;if(r.has(a))return;r.add(a);let l=this._triggers.get(a).fallbackTransition,c=i.get(a)||lv,d=new Vl(Pl),u=new jl(this.id,a,n);this._engine.totalQueuedPlayers++,this._queue.push({element:n,triggerName:a,transition:l,fromState:c,toState:d,player:u,isFallbackTransition:!0})})}}removeNode(n,e){let i=this._engine;if(n.childElementCount&&this._signalRemovalForInnerTriggers(n,e),this.triggerLeaveAnimation(n,e,!0))return;let r=!1;if(i.totalAnimations){let o=i.players.length?i.playersByQueriedElement.get(n):[];if(o&&o.length)r=!0;else{let a=n;for(;a=a.parentNode;)if(i.statesByElement.get(a)){r=!0;break}}}if(this.prepareLeaveAnimationListeners(n),r)i.markElementAsRemoved(this.id,n,!1,e);else{let o=n[zn];(!o||o===jD)&&(i.afterFlush(()=>this.clearElementCache(n)),i.destroyInnerAnimations(n),i._onRemovalComplete(n,e))}}insertNode(n,e){xn(n,this._hostClassName)}drainQueuedTransitions(n){let e=[];return this._queue.forEach(i=>{let r=i.player;if(r.destroyed)return;let o=i.element,a=this._elementListeners.get(o);a&&a.forEach(s=>{if(s.name==i.triggerName){let l=Im(o,i.triggerName,i.fromState.value,i.toState.value);l._data=n,Nm(i.player,s.phase,l,s.callback)}}),r.markedForDestroy?this._engine.afterFlush(()=>{r.destroy()}):e.push(i)}),this._queue=[],e.sort((i,r)=>{let o=i.transition.ast.depCount,a=r.transition.ast.depCount;return o==0||a==0?o-a:this._engine.driver.containsElement(i.element,r.element)?1:-1})}destroy(n){this.players.forEach(e=>e.destroy()),this._signalRemovalForInnerTriggers(this.hostElement,n)}},yv=class{bodyNode;driver;_normalizer;players=[];newHostElements=new Map;playersByElement=new Map;playersByQueriedElement=new Map;statesByElement=new Map;disabledNodes=new Set;totalAnimations=0;totalQueuedPlayers=0;_namespaceLookup={};_namespaceList=[];_flushFns=[];_whenQuietFns=[];namespacesByHostElement=new Map;collectedEnterElements=[];collectedLeaveElements=[];onRemovalComplete=(n,e)=>{};_onRemovalComplete(n,e){this.onRemovalComplete(n,e)}constructor(n,e,i){this.bodyNode=n,this.driver=e,this._normalizer=i}get queuedPlayers(){let n=[];return this._namespaceList.forEach(e=>{e.players.forEach(i=>{i.queued&&n.push(i)})}),n}createNamespace(n,e){let i=new vv(n,e,this);return this.bodyNode&&this.driver.containsElement(this.bodyNode,e)?this._balanceNamespaceList(i,e):(this.newHostElements.set(e,i),this.collectEnterElement(e)),this._namespaceLookup[n]=i}_balanceNamespaceList(n,e){let i=this._namespaceList,r=this.namespacesByHostElement;if(i.length-1>=0){let a=!1,s=this.driver.getParentElement(e);for(;s;){let l=r.get(s);if(l){let c=i.indexOf(l);i.splice(c+1,0,n),a=!0;break}s=this.driver.getParentElement(s)}a||i.unshift(n)}else i.push(n);return r.set(e,n),n}register(n,e){let i=this._namespaceLookup[n];return i||(i=this.createNamespace(n,e)),i}registerTrigger(n,e,i){let r=this._namespaceLookup[n];r&&r.register(e,i)&&this.totalAnimations++}destroy(n,e){n&&(this.afterFlush(()=>{}),this.afterFlushAnimationsDone(()=>{let i=this._fetchNamespace(n);this.namespacesByHostElement.delete(i.hostElement);let r=this._namespaceList.indexOf(i);r>=0&&this._namespaceList.splice(r,1),i.destroy(e),delete this._namespaceLookup[n]}))}_fetchNamespace(n){return this._namespaceLookup[n]}fetchNamespacesByElement(n){let e=new Set,i=this.statesByElement.get(n);if(i){for(let r of i.values())if(r.namespaceId){let o=this._fetchNamespace(r.namespaceId);o&&e.add(o)}}return e}trigger(n,e,i,r){if(Pm(e)){let o=this._fetchNamespace(n);if(o)return o.trigger(e,i,r),!0}return!1}insertNode(n,e,i,r){if(!Pm(e))return;let o=e[zn];if(o&&o.setForRemoval){o.setForRemoval=!1,o.setForMove=!0;let a=this.collectedLeaveElements.indexOf(e);a>=0&&this.collectedLeaveElements.splice(a,1)}if(n){let a=this._fetchNamespace(n);a&&a.insertNode(e,i)}r&&this.collectEnterElement(e)}collectEnterElement(n){this.collectedEnterElements.push(n)}markElementAsDisabled(n,e){e?this.disabledNodes.has(n)||(this.disabledNodes.add(n),xn(n,sv)):this.disabledNodes.has(n)&&(this.disabledNodes.delete(n),La(n,sv))}removeNode(n,e,i){if(Pm(e)){let r=n?this._fetchNamespace(n):null;r?r.removeNode(e,i):this.markElementAsRemoved(n,e,!1,i);let o=this.namespacesByHostElement.get(e);o&&o.id!==n&&o.removeNode(e,i)}else this._onRemovalComplete(e,i)}markElementAsRemoved(n,e,i,r,o){this.collectedLeaveElements.push(e),e[zn]={namespaceId:n,setForRemoval:r,hasAnimation:i,removedBeforeQueried:!1,previousTriggersValues:o}}listen(n,e,i,r,o){return Pm(e)?this._fetchNamespace(n).listen(e,i,r,o):()=>{}}_buildInstruction(n,e,i,r,o){return n.transition.build(this.driver,n.element,n.fromState.value,n.toState.value,i,r,n.fromState.options,n.toState.options,e,o)}destroyInnerAnimations(n){let e=this.driver.query(n,Ol,!0);e.forEach(i=>this.destroyActiveAnimationsForElement(i)),this.playersByQueriedElement.size!=0&&(e=this.driver.query(n,Tm,!0),e.forEach(i=>this.finishActiveQueriedAnimationOnElement(i)))}destroyActiveAnimationsForElement(n){let e=this.playersByElement.get(n);e&&e.forEach(i=>{i.queued?i.markedForDestroy=!0:i.destroy()})}finishActiveQueriedAnimationOnElement(n){let e=this.playersByQueriedElement.get(n);e&&e.forEach(i=>i.finish())}whenRenderingDone(){return new Promise(n=>{if(this.players.length)return Hi(this.players).onDone(()=>n());n()})}processLeaveNode(n){let e=n[zn];if(e&&e.setForRemoval){if(n[zn]=jD,e.namespaceId){this.destroyInnerAnimations(n);let i=this._fetchNamespace(e.namespaceId);i&&i.clearElementCache(n)}this._onRemovalComplete(n,e.setForRemoval)}n.classList?.contains(sv)&&this.markElementAsDisabled(n,!1),this.driver.query(n,jL,!0).forEach(i=>{this.markElementAsDisabled(i,!1)})}flush(n=-1){let e=[];if(this.newHostElements.size&&(this.newHostElements.forEach((i,r)=>this._balanceNamespaceList(i,r)),this.newHostElements.clear()),this.totalAnimations&&this.collectedEnterElements.length)for(let i=0;i<this.collectedEnterElements.length;i++){let r=this.collectedEnterElements[i];xn(r,BL)}if(this._namespaceList.length&&(this.totalQueuedPlayers||this.collectedLeaveElements.length)){let i=[];try{e=this._flushAnimations(i,n)}finally{for(let r=0;r<i.length;r++)i[r]()}}else for(let i=0;i<this.collectedLeaveElements.length;i++){let r=this.collectedLeaveElements[i];this.processLeaveNode(r)}if(this.totalQueuedPlayers=0,this.collectedEnterElements.length=0,this.collectedLeaveElements.length=0,this._flushFns.forEach(i=>i()),this._flushFns=[],this._whenQuietFns.length){let i=this._whenQuietFns;this._whenQuietFns=[],e.length?Hi(e).onDone(()=>{i.forEach(r=>r())}):i.forEach(r=>r())}}reportError(n){throw vD(n)}_flushAnimations(n,e){let i=new Ll,r=[],o=new Map,a=[],s=new Map,l=new Map,c=new Map,d=new Set;this.disabledNodes.forEach(M=>{d.add(M);let B=this.driver.query(M,VL,!0);for(let q=0;q<B.length;q++)d.add(B[q])});let u=this.bodyNode,p=Array.from(this.statesByElement.keys()),f=RD(p,this.collectedEnterElements),h=new Map,v=0;f.forEach((M,B)=>{let q=nv+v++;h.set(B,q),M.forEach(Ce=>xn(Ce,q))});let w=[],C=new Set,N=new Set;for(let M=0;M<this.collectedLeaveElements.length;M++){let B=this.collectedLeaveElements[M],q=B[zn];q&&q.setForRemoval&&(w.push(B),C.add(B),q.hasAnimation?this.driver.query(B,zL,!0).forEach(Ce=>C.add(Ce)):N.add(B))}let me=new Map,ze=RD(p,Array.from(C));ze.forEach((M,B)=>{let q=Mm+v++;me.set(B,q),M.forEach(Ce=>xn(Ce,q))}),n.push(()=>{f.forEach((M,B)=>{let q=h.get(B);M.forEach(Ce=>La(Ce,q))}),ze.forEach((M,B)=>{let q=me.get(B);M.forEach(Ce=>La(Ce,q))}),w.forEach(M=>{this.processLeaveNode(M)})});let Et=[],yt=[];for(let M=this._namespaceList.length-1;M>=0;M--)this._namespaceList[M].drainQueuedTransitions(e).forEach(q=>{let Ce=q.player,wt=q.element;if(Et.push(Ce),this.collectedEnterElements.length){let Tt=wt[zn];if(Tt&&Tt.setForMove){if(Tt.previousTriggersValues&&Tt.previousTriggersValues.has(q.triggerName)){let Mr=Tt.previousTriggersValues.get(q.triggerName),mn=this.statesByElement.get(q.element);if(mn&&mn.has(q.triggerName)){let Hl=mn.get(q.triggerName);Hl.value=Mr,mn.set(q.triggerName,Hl)}}Ce.destroy();return}}let Un=!u||!this.driver.containsElement(u,wt),tn=me.get(wt),Gi=h.get(wt),Ze=this._buildInstruction(q,i,Gi,tn,Un);if(Ze.errors&&Ze.errors.length){yt.push(Ze);return}if(Un){Ce.onStart(()=>kr(wt,Ze.fromStyles)),Ce.onDestroy(()=>Bn(wt,Ze.toStyles)),r.push(Ce);return}if(q.isFallbackTransition){Ce.onStart(()=>kr(wt,Ze.fromStyles)),Ce.onDestroy(()=>Bn(wt,Ze.toStyles)),r.push(Ce);return}let Av=[];Ze.timelines.forEach(Tt=>{Tt.stretchStartingKeyframe=!0,this.disabledNodes.has(Tt.element)||Av.push(Tt)}),Ze.timelines=Av,i.append(wt,Ze.timelines);let vN={instruction:Ze,player:Ce,element:wt};a.push(vN),Ze.queriedElements.forEach(Tt=>Jt(s,Tt,[]).push(Ce)),Ze.preStyleProps.forEach((Tt,Mr)=>{if(Tt.size){let mn=l.get(Mr);mn||l.set(Mr,mn=new Set),Tt.forEach((Hl,Ym)=>mn.add(Ym))}}),Ze.postStyleProps.forEach((Tt,Mr)=>{let mn=c.get(Mr);mn||c.set(Mr,mn=new Set),Tt.forEach((Hl,Ym)=>mn.add(Ym))})});if(yt.length){let M=[];yt.forEach(B=>{M.push(yD(B.triggerName,B.errors))}),Et.forEach(B=>B.destroy()),this.reportError(M)}let Qe=new Map,Ye=new Map;a.forEach(M=>{let B=M.element;i.has(B)&&(Ye.set(B,B),this._beforeAnimationBuild(M.player.namespaceId,M.instruction,Qe))}),r.forEach(M=>{let B=M.element;this._getPreviousPlayers(B,!1,M.namespaceId,M.triggerName,null).forEach(Ce=>{Jt(Qe,B,[]).push(Ce),Ce.destroy()})});let ut=w.filter(M=>OD(M,l,c)),$=new Map;AD($,this.driver,N,c,jn).forEach(M=>{OD(M,l,c)&&ut.push(M)});let _=new Map;f.forEach((M,B)=>{AD(_,this.driver,new Set(M),l,Al)}),ut.forEach(M=>{let B=$.get(M),q=_.get(M);$.set(M,new Map([...B?.entries()??[],...q?.entries()??[]]))});let we=[],_t=[],Ul={};a.forEach(M=>{let{element:B,player:q,instruction:Ce}=M;if(i.has(B)){if(d.has(B)){q.onDestroy(()=>Bn(B,Ce.toStyles)),q.disabled=!0,q.overrideTotalTime(Ce.totalTime),r.push(q);return}let wt=Ul;if(Ye.size>1){let tn=B,Gi=[];for(;tn=tn.parentNode;){let Ze=Ye.get(tn);if(Ze){wt=Ze;break}Gi.push(tn)}Gi.forEach(Ze=>Ye.set(Ze,wt))}let Un=this._buildAnimation(q.namespaceId,Ce,Qe,o,_,$);if(q.setRealPlayer(Un),wt===Ul)we.push(q);else{let tn=this.playersByElement.get(wt);tn&&tn.length&&(q.parentPlayer=Hi(tn)),r.push(q)}}else kr(B,Ce.fromStyles),q.onDestroy(()=>Bn(B,Ce.toStyles)),_t.push(q),d.has(B)&&r.push(q)}),_t.forEach(M=>{let B=o.get(M.element);if(B&&B.length){let q=Hi(B);M.setRealPlayer(q)}}),r.forEach(M=>{M.parentPlayer?M.syncPlayerEvents(M.parentPlayer):M.destroy()});for(let M=0;M<w.length;M++){let B=w[M],q=B[zn];if(La(B,Mm),q&&q.hasAnimation)continue;let Ce=[];if(s.size){let Un=s.get(B);Un&&Un.length&&Ce.push(...Un);let tn=this.driver.query(B,Tm,!0);for(let Gi=0;Gi<tn.length;Gi++){let Ze=s.get(tn[Gi]);Ze&&Ze.length&&Ce.push(...Ze)}}let wt=Ce.filter(Un=>!Un.destroyed);wt.length?qL(this,B,wt):this.processLeaveNode(B)}return w.length=0,we.forEach(M=>{this.players.push(M),M.onDone(()=>{M.destroy();let B=this.players.indexOf(M);this.players.splice(B,1)}),M.play()}),we}afterFlush(n){this._flushFns.push(n)}afterFlushAnimationsDone(n){this._whenQuietFns.push(n)}_getPreviousPlayers(n,e,i,r,o){let a=[];if(e){let s=this.playersByQueriedElement.get(n);s&&(a=s)}else{let s=this.playersByElement.get(n);if(s){let l=!o||o==Pl;s.forEach(c=>{c.queued||!l&&c.triggerName!=r||a.push(c)})}}return(i||r)&&(a=a.filter(s=>!(i&&i!=s.namespaceId||r&&r!=s.triggerName))),a}_beforeAnimationBuild(n,e,i){let r=e.triggerName,o=e.element,a=e.isRemovalTransition?void 0:n,s=e.isRemovalTransition?void 0:r;for(let l of e.timelines){let c=l.element,d=c!==o,u=Jt(i,c,[]);this._getPreviousPlayers(c,d,a,s,e.toState).forEach(f=>{let h=f.getRealPlayer();h.beforeDestroy&&h.beforeDestroy(),f.destroy(),u.push(f)})}kr(o,e.fromStyles)}_buildAnimation(n,e,i,r,o,a){let s=e.triggerName,l=e.element,c=[],d=new Set,u=new Set,p=e.timelines.map(h=>{let v=h.element;d.add(v);let w=v[zn];if(w&&w.removedBeforeQueried)return new Ui(h.duration,h.delay);let C=v!==l,N=KL((i.get(v)||UL).map(Qe=>Qe.getRealPlayer())).filter(Qe=>{let Ye=Qe;return Ye.element?Ye.element===v:!1}),me=o.get(v),ze=a.get(v),Et=Zb(this._normalizer,h.keyframes,me,ze),yt=this._buildPlayer(h,Et,N);if(h.subTimeline&&r&&u.add(v),C){let Qe=new jl(n,s,v);Qe.setRealPlayer(yt),c.push(Qe)}return yt});c.forEach(h=>{Jt(this.playersByQueriedElement,h.element,[]).push(h),h.onDone(()=>$L(this.playersByQueriedElement,h.element,h))}),d.forEach(h=>xn(h,iv));let f=Hi(p);return f.onDestroy(()=>{d.forEach(h=>La(h,iv)),Bn(l,e.toStyles)}),u.forEach(h=>{Jt(r,h,[]).push(f)}),f}_buildPlayer(n,e,i){return e.length>0?this.driver.animate(n.element,e,n.duration,n.delay,n.easing,i):new Ui(n.duration,n.delay)}},jl=class{namespaceId;triggerName;element;_player=new Ui;_containsRealPlayer=!1;_queuedCallbacks=new Map;destroyed=!1;parentPlayer=null;markedForDestroy=!1;disabled=!1;queued=!0;totalTime=0;constructor(n,e,i){this.namespaceId=n,this.triggerName=e,this.element=i}setRealPlayer(n){this._containsRealPlayer||(this._player=n,this._queuedCallbacks.forEach((e,i)=>{e.forEach(r=>Nm(n,i,void 0,r))}),this._queuedCallbacks.clear(),this._containsRealPlayer=!0,this.overrideTotalTime(n.totalTime),this.queued=!1)}getRealPlayer(){return this._player}overrideTotalTime(n){this.totalTime=n}syncPlayerEvents(n){let e=this._player;e.triggerCallback&&n.onStart(()=>e.triggerCallback("start")),n.onDone(()=>this.finish()),n.onDestroy(()=>this.destroy())}_queueEvent(n,e){Jt(this._queuedCallbacks,n,[]).push(e)}onDone(n){this.queued&&this._queueEvent("done",n),this._player.onDone(n)}onStart(n){this.queued&&this._queueEvent("start",n),this._player.onStart(n)}onDestroy(n){this.queued&&this._queueEvent("destroy",n),this._player.onDestroy(n)}init(){this._player.init()}hasStarted(){return this.queued?!1:this._player.hasStarted()}play(){!this.queued&&this._player.play()}pause(){!this.queued&&this._player.pause()}restart(){!this.queued&&this._player.restart()}finish(){this._player.finish()}destroy(){this.destroyed=!0,this._player.destroy()}reset(){!this.queued&&this._player.reset()}setPosition(n){this.queued||this._player.setPosition(n)}getPosition(){return this.queued?0:this._player.getPosition()}triggerCallback(n){let e=this._player;e.triggerCallback&&e.triggerCallback(n)}};function $L(t,n,e){let i=t.get(n);if(i){if(i.length){let r=i.indexOf(e);i.splice(r,1)}i.length==0&&t.delete(n)}return i}function GL(t){return t??null}function Pm(t){return t&&t.nodeType===1}function WL(t){return t=="start"||t=="done"}function TD(t,n){let e=t.style.display;return t.style.display=n??"none",e}function AD(t,n,e,i,r){let o=[];e.forEach(l=>o.push(TD(l)));let a=[];i.forEach((l,c)=>{let d=new Map;l.forEach(u=>{let p=n.computeStyle(c,u,r);d.set(u,p),(!p||p.length==0)&&(c[zn]=HL,a.push(c))}),t.set(c,d)});let s=0;return e.forEach(l=>TD(l,o[s++])),a}function RD(t,n){let e=new Map;if(t.forEach(s=>e.set(s,[])),n.length==0)return e;let i=1,r=new Set(n),o=new Map;function a(s){if(!s)return i;let l=o.get(s);if(l)return l;let c=s.parentNode;return e.has(c)?l=c:r.has(c)?l=i:l=a(c),o.set(s,l),l}return n.forEach(s=>{let l=a(s);l!==i&&e.get(l).push(s)}),e}function xn(t,n){t.classList?.add(n)}function La(t,n){t.classList?.remove(n)}function qL(t,n,e){Hi(e).onDone(()=>t.processLeaveNode(n))}function KL(t){let n=[];return BD(t,n),n}function BD(t,n){for(let e=0;e<t.length;e++){let i=t[e];i instanceof Oa?BD(i.players,n):n.push(i)}}function QL(t,n){let e=Object.keys(t),i=Object.keys(n);if(e.length!=i.length)return!1;for(let r=0;r<e.length;r++){let o=e[r];if(!Object.hasOwn(n,o)||t[o]!==n[o])return!1}return!0}function OD(t,n,e){let i=e.get(t);if(!i)return!1;let r=n.get(t);return r?i.forEach(o=>r.add(o)):n.set(t,i),e.delete(t),!0}var Ba=class{_driver;_normalizer;_transitionEngine;_timelineEngine;_triggerCache={};onRemovalComplete=(n,e)=>{};constructor(n,e,i){this._driver=e,this._normalizer=i,this._transitionEngine=new yv(n.body,e,i),this._timelineEngine=new bv(n.body,e,i),this._transitionEngine.onRemovalComplete=(r,o)=>this.onRemovalComplete(r,o)}registerTrigger(n,e,i,r,o){let a=n+"-"+r,s=this._triggerCache[a];if(!s){let l=[],c=[],d=PD(this._driver,o,l,c);if(l.length)throw cD(r,l);s=FL(r,d,this._normalizer),this._triggerCache[a]=s}this._transitionEngine.registerTrigger(e,r,s)}register(n,e){this._transitionEngine.register(n,e)}destroy(n,e){this._transitionEngine.destroy(n,e)}onInsert(n,e,i,r){this._transitionEngine.insertNode(n,e,i,r)}onRemove(n,e,i){this._transitionEngine.removeNode(n,e,i)}disableAnimations(n,e){this._transitionEngine.markElementAsDisabled(n,e)}process(n,e,i,r){if(i.charAt(0)=="@"){let[o,a]=Xb(i),s=r;this._timelineEngine.command(o,e,a,s)}else this._transitionEngine.trigger(n,e,i,r)}listen(n,e,i,r,o){if(i.charAt(0)=="@"){let[a,s]=Xb(i);return this._timelineEngine.listen(a,e,s,o)}return this._transitionEngine.listen(n,e,i,r,o)}flush(n=-1){this._transitionEngine.flush(n)}get players(){return[...this._transitionEngine.players,...this._timelineEngine.players]}whenRenderingDone(){return this._transitionEngine.whenRenderingDone()}afterFlushAnimationsDone(n){this._transitionEngine.afterFlushAnimationsDone(n)}};function YL(t,n){let e=null,i=null;return Array.isArray(n)&&n.length?(e=cv(n[0]),n.length>1&&(i=cv(n[n.length-1]))):n instanceof Map&&(e=cv(n)),e||i?new ZL(t,e,i):null}var ZL=(()=>{class t{_element;_startStyles;_endStyles;static initialStylesByElement=new WeakMap;_state=0;_initialStyles;constructor(e,i,r){this._element=e,this._startStyles=i,this._endStyles=r;let o=t.initialStylesByElement.get(e);o||t.initialStylesByElement.set(e,o=new Map),this._initialStyles=o}start(){this._state<1&&(this._startStyles&&Bn(this._element,this._startStyles,this._initialStyles),this._state=1)}finish(){this.start(),this._state<2&&(Bn(this._element,this._initialStyles),this._endStyles&&(Bn(this._element,this._endStyles),this._endStyles=null),this._state=1)}destroy(){this.finish(),this._state<3&&(t.initialStylesByElement.delete(this._element),this._startStyles&&(kr(this._element,this._startStyles),this._endStyles=null),this._endStyles&&(kr(this._element,this._endStyles),this._endStyles=null),Bn(this._element,this._initialStyles),this._state=3)}}return t})();function cv(t){let n=null;return t.forEach((e,i)=>{XL(i)&&(n=n||new Map,n.set(i,e))}),n}function XL(t){return t==="display"||t==="position"}var Hm=class{element;keyframes;options;_specialStyles;_onDoneFns=[];_onStartFns=[];_onDestroyFns=[];_duration;_delay;_initialized=!1;_finished=!1;_started=!1;_destroyed=!1;_finalKeyframe;_originalOnDoneFns=[];_originalOnStartFns=[];domPlayer=null;time=0;parentPlayer=null;currentSnapshot=new Map;constructor(n,e,i,r){this.element=n,this.keyframes=e,this.options=i,this._specialStyles=r,this._duration=i.duration,this._delay=i.delay||0,this.time=this._duration+this._delay}_onFinish(){this._finished||(this._finished=!0,this._onDoneFns.forEach(n=>n()),this._onDoneFns=[])}init(){this._buildPlayer()&&this._preparePlayerBeforeStart()}_buildPlayer(){if(this._initialized)return this.domPlayer;this._initialized=!0;let n=this.keyframes,e=this._triggerWebAnimation(this.element,n,this.options);if(!e)return this._onFinish(),null;this.domPlayer=e,this._finalKeyframe=n.length?n[n.length-1]:new Map;let i=()=>this._onFinish();return e.addEventListener("finish",i),this.onDestroy(()=>{e.removeEventListener("finish",i)}),e}_preparePlayerBeforeStart(){this._delay?this._resetDomPlayerState():this.domPlayer?.pause()}_convertKeyframesToObject(n){let e=[];return n.forEach(i=>{e.push(Object.fromEntries(i))}),e}_triggerWebAnimation(n,e,i){let r=this._convertKeyframesToObject(e);try{return n.animate(r,i)}catch(o){return null}}onStart(n){this._originalOnStartFns.push(n),this._onStartFns.push(n)}onDone(n){this._originalOnDoneFns.push(n),this._onDoneFns.push(n)}onDestroy(n){this._onDestroyFns.push(n)}play(){let n=this._buildPlayer();n&&(this.hasStarted()||(this._onStartFns.forEach(e=>e()),this._onStartFns=[],this._started=!0,this._specialStyles&&this._specialStyles.start()),n.play())}pause(){this.init(),this.domPlayer?.pause()}finish(){this.init(),this.domPlayer&&(this._specialStyles&&this._specialStyles.finish(),this._onFinish(),this.domPlayer.finish())}reset(){this._resetDomPlayerState(),this._destroyed=!1,this._finished=!1,this._started=!1,this._onStartFns=this._originalOnStartFns,this._onDoneFns=this._originalOnDoneFns}_resetDomPlayerState(){this.domPlayer?.cancel()}restart(){this.reset(),this.play()}hasStarted(){return this._started}destroy(){this._destroyed||(this._destroyed=!0,this._resetDomPlayerState(),this._onFinish(),this._specialStyles&&this._specialStyles.destroy(),this._onDestroyFns.forEach(n=>n()),this._onDestroyFns=[])}setPosition(n){this.domPlayer||this.init(),this.domPlayer&&(this.domPlayer.currentTime=n*this.time)}getPosition(){return this.domPlayer?+(this.domPlayer.currentTime??0)/this.time:this._initialized?1:0}get totalTime(){return this._delay+this._duration}beforeDestroy(){let n=new Map;this.hasStarted()&&this._finalKeyframe.forEach((i,r)=>{r!=="offset"&&n.set(r,this._finished?i:Rm(this.element,r))}),this.currentSnapshot=n}triggerCallback(n){let e=n==="start"?this._onStartFns:this._onDoneFns;e.forEach(i=>i()),e.length=0}},$m=class{validateStyleProperty(n){return!0}validateAnimatableStyleProperty(n){return!0}containsElement(n,e){return Jb(n,e)}getParentElement(n){return km(n)}query(n,e,i){return ev(n,e,i)}computeStyle(n,e,i){return Rm(n,e)}animate(n,e,i,r,o,a=[]){let s=r==0?"both":"forwards",l={duration:i,delay:r,fill:s};o&&(l.easing=o);let c=new Map,d=a.filter(f=>f instanceof Hm);SD(i,r)&&d.forEach(f=>{f.currentSnapshot.forEach((h,v)=>c.set(v,h))});let u=wD(e).map(f=>new Map(f));u=CD(n,u,c);let p=YL(n,u);return new Hm(n,u,l,p)}};var Lm="@",zD="@.disabled",Gm=class{namespaceId;delegate;engine;_onDestroy;\u0275type=0;constructor(n,e,i,r){this.namespaceId=n,this.delegate=e,this.engine=i,this._onDestroy=r}get data(){return this.delegate.data}destroyNode(n){this.delegate.destroyNode?.(n)}destroy(){this.engine.destroy(this.namespaceId,this.delegate),this.engine.afterFlushAnimationsDone(()=>{queueMicrotask(()=>{this.delegate.destroy()})}),this._onDestroy?.()}createElement(n,e){return this.delegate.createElement(n,e)}createComment(n){return this.delegate.createComment(n)}createText(n){return this.delegate.createText(n)}appendChild(n,e){this.delegate.appendChild(n,e),this.engine.onInsert(this.namespaceId,e,n,!1)}insertBefore(n,e,i,r=!0){this.delegate.insertBefore(n,e,i),this.engine.onInsert(this.namespaceId,e,n,r)}removeChild(n,e,i,r){if(r){this.delegate.removeChild(n,e,i,r);return}this.parentNode(e)&&this.engine.onRemove(this.namespaceId,e,this.delegate)}selectRootElement(n,e){return this.delegate.selectRootElement(n,e)}parentNode(n){return this.delegate.parentNode(n)}nextSibling(n){return this.delegate.nextSibling(n)}setAttribute(n,e,i,r){this.delegate.setAttribute(n,e,i,r)}removeAttribute(n,e,i){this.delegate.removeAttribute(n,e,i)}addClass(n,e){this.delegate.addClass(n,e)}removeClass(n,e){this.delegate.removeClass(n,e)}setStyle(n,e,i,r){this.delegate.setStyle(n,e,i,r)}removeStyle(n,e,i){this.delegate.removeStyle(n,e,i)}setProperty(n,e,i){e.charAt(0)==Lm&&e==zD?this.disableAnimations(n,!!i):this.delegate.setProperty(n,e,i)}setValue(n,e){this.delegate.setValue(n,e)}listen(n,e,i,r){return this.delegate.listen(n,e,i,r)}disableAnimations(n,e){this.engine.disableAnimations(n,e)}},_v=class extends Gm{factory;constructor(n,e,i,r,o){super(e,i,r,o),this.factory=n,this.namespaceId=e}setProperty(n,e,i){e.charAt(0)==Lm?e.charAt(1)=="."&&e==zD?(i=i===void 0?!0:!!i,this.disableAnimations(n,i)):this.engine.process(this.namespaceId,n,e.slice(1),i):this.delegate.setProperty(n,e,i)}listen(n,e,i,r){if(e.charAt(0)==Lm){let o=JL(n),a=e.slice(1),s="";return a.charAt(0)!=Lm&&([a,s]=e2(a)),this.engine.listen(this.namespaceId,o,a,s,l=>{let c=l._data||-1;this.factory.scheduleListenerCallback(c,i,l)})}return this.delegate.listen(n,e,i,r)}};function JL(t){switch(t){case"body":return document.body;case"document":return document;case"window":return window;default:return t}}function e2(t){let n=t.indexOf("."),e=t.substring(0,n),i=t.slice(n+1);return[e,i]}var Wm=class{delegate;engine;_zone;_currentId=0;_microtaskId=1;_animationCallbacksBuffer=[];_rendererCache=new Map;_cdRecurDepth=0;constructor(n,e,i){this.delegate=n,this.engine=e,this._zone=i,e.onRemovalComplete=(r,o)=>{o?.removeChild(null,r)}}createRenderer(n,e){let i=this.delegate.createRenderer(n,e);if(!n||!e?.data?.animation)return t2(i,this.engine,this._rendererCache);let r=e.id,o=e.id+"-"+this._currentId;this._currentId++,this.engine.register(o,n);let a=e.data.animation;return UD(this.engine,r,o,n,a),new _v(this,o,i,this.engine)}begin(){this._cdRecurDepth++,this.delegate.begin&&this.delegate.begin()}_scheduleCountTask(){queueMicrotask(()=>{this._microtaskId++})}scheduleListenerCallback(n,e,i){if(n>=0&&n<this._microtaskId){this._zone.run(()=>e(i));return}let r=this._animationCallbacksBuffer;r.length==0&&queueMicrotask(()=>{this._zone.run(()=>{r.forEach(o=>{let[a,s]=o;a(s)}),this._animationCallbacksBuffer=[]})}),r.push([e,i])}end(){this._cdRecurDepth--,this._cdRecurDepth==0&&this._zone.runOutsideAngular(()=>{this._scheduleCountTask(),this.engine.flush(this._microtaskId)}),this.delegate.end&&this.delegate.end()}whenRenderingDone(){return this.engine.whenRenderingDone()}componentReplaced(n){this.engine.flush(),this.delegate.componentReplaced?.(n)}};function UD(t,n,e,i,r){for(let o of r)Array.isArray(o)?UD(t,n,e,i,o):t.registerTrigger(n,e,i,o.name,o)}function t2(t,n,e){let i=e.get(t);if(!i){let r=()=>e.delete(t);i=new Gm("",t,n,r),e.set(t,i)}return i}var n2=(()=>{class t extends Ba{constructor(e,i,r){super(e,i,r)}ngOnDestroy(){this.flush()}static \u0275fac=function(i){return new(i||t)(E(Z),E(Va),E(ja))};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})();function i2(){return new Vm}function r2(){return new Wm(m(Ks),m(Ba),m(I))}var $D=[{provide:ja,useFactory:i2},{provide:Ba,useClass:n2},{provide:St,useFactory:r2}],o2=[{provide:Va,useClass:wv},{provide:qo,useValue:"NoopAnimations"},...$D],HD=[{provide:Va,useFactory:()=>new $m},{provide:qo,useFactory:()=>"BrowserAnimations"},...$D],GD=(()=>{class t{static withConfig(e){return{ngModule:t,providers:e.disableAnimations?o2:HD}}static \u0275fac=function(i){return new(i||t)};static \u0275mod=te({type:t});static \u0275inj=ee({providers:HD,imports:[Ys]})}return t})();function WD(t){return Error(`Unable to find icon with the name "${t}"`)}function a2(){return Error("Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.")}function qD(t){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${t}".`)}function KD(t){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${t}".`)}var $i=class{url;svgText;options;svgElement=null;constructor(n,e,i){this.url=n,this.svgText=e,this.options=i}},YD=(()=>{class t{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=new Map;_iconSetConfigs=new Map;_cachedIconsByUrl=new Map;_inProgressUrlFetches=new Map;_fontCssClassesByAlias=new Map;_resolvers=[];_defaultFontSetClass;constructor(e,i,r,o){this._httpClient=e,this._sanitizer=i,this._errorHandler=o,this._document=r}addSvgIcon(e,i,r){return this.addSvgIconInNamespace("",e,i,r)}addSvgIconLiteral(e,i,r){return this.addSvgIconLiteralInNamespace("",e,i,r)}addSvgIconInNamespace(e,i,r,o){return this._addSvgIconConfig(e,i,new $i(r,null,o))}addSvgIconResolver(e){return this._resolvers.push(e),this}addSvgIconLiteralInNamespace(e,i,r,o){let a=this._sanitizer.sanitize(Me.HTML,r);if(!a)throw KD(r);let s=ka(a);return this._addSvgIconConfig(e,i,new $i("",s,o))}addSvgIconSet(e,i){return this.addSvgIconSetInNamespace("",e,i)}addSvgIconSetLiteral(e,i){return this.addSvgIconSetLiteralInNamespace("",e,i)}addSvgIconSetInNamespace(e,i,r){return this._addSvgIconSetConfig(e,new $i(i,null,r))}addSvgIconSetLiteralInNamespace(e,i,r){let o=this._sanitizer.sanitize(Me.HTML,i);if(!o)throw KD(i);let a=ka(o);return this._addSvgIconSetConfig(e,new $i("",a,r))}registerFontClassAlias(e,i=e){return this._fontCssClassesByAlias.set(e,i),this}classNameForFontAlias(e){return this._fontCssClassesByAlias.get(e)||e}setDefaultFontSetClass(...e){return this._defaultFontSetClass=e,this}getDefaultFontSetClass(){return this._defaultFontSetClass??=l2(this._document),this._defaultFontSetClass}getSvgIconFromUrl(e){let i=this._sanitizer.sanitize(Me.RESOURCE_URL,e);if(!i)throw qD(e);let r=this._cachedIconsByUrl.get(i);return r?T(qm(r)):this._loadSvgIconFromConfig(new $i(e,null)).pipe(At(o=>this._cachedIconsByUrl.set(i,o)),j(o=>qm(o)))}getNamedSvgIcon(e,i=""){let r=QD(i,e),o=this._svgIconConfigs.get(r);if(o)return this._getSvgFromConfig(o);if(o=this._getIconConfigFromResolvers(i,e),o)return this._svgIconConfigs.set(r,o),this._getSvgFromConfig(o);let a=this._iconSetConfigs.get(i);return a?this._getSvgFromIconSetConfigs(e,a):Ka(WD(r))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear()}_getSvgFromConfig(e){return e.svgText?T(qm(this._svgElementFromConfig(e))):this._loadSvgIconFromConfig(e).pipe(j(i=>qm(i)))}_getSvgFromIconSetConfigs(e,i){let r=this._extractIconWithNameFromAnySet(e,i);if(r)return T(r);let o=i.filter(a=>!a.svgText).map(a=>this._loadSvgIconSetFromConfig(a).pipe(fi(s=>{let c=`Loading icon set URL: ${this._sanitizer.sanitize(Me.RESOURCE_URL,a.url)} failed: ${s.message}`;return this._errorHandler.handleError(new Error(c)),T(null)})));return Ya(o).pipe(j(()=>{let a=this._extractIconWithNameFromAnySet(e,i);if(!a)throw WD(e);return a}))}_extractIconWithNameFromAnySet(e,i){for(let r=i.length-1;r>=0;r--){let o=i[r];if(o.svgText&&o.svgText.toString().indexOf(e)>-1){let a=this._svgElementFromConfig(o),s=this._extractSvgIconFromSet(a,e,o.options);if(s)return s}}return null}_loadSvgIconFromConfig(e){return this._fetchIcon(e).pipe(At(i=>e.svgText=i),j(()=>this._svgElementFromConfig(e)))}_loadSvgIconSetFromConfig(e){return e.svgText?T(null):this._fetchIcon(e).pipe(At(i=>e.svgText=i))}_extractSvgIconFromSet(e,i,r){let o=e.querySelector(`[id="${i}"]`);if(!o)return null;let a=o.cloneNode(!0);if(a.removeAttribute("id"),a.nodeName.toLowerCase()==="svg")return this._setSvgAttributes(a,r);if(a.nodeName.toLowerCase()==="symbol")return this._setSvgAttributes(this._toSvgElement(a),r);let s=this._svgElementFromString(ka("<svg></svg>"));return s.appendChild(a),this._setSvgAttributes(s,r)}_svgElementFromString(e){let i=this._document.createElement("DIV");i.innerHTML=e;let r=i.querySelector("svg");if(!r)throw Error("<svg> tag not found");return r}_toSvgElement(e){let i=this._svgElementFromString(ka("<svg></svg>")),r=e.attributes;for(let o=0;o<r.length;o++){let{name:a,value:s}=r[o],l=a.toLowerCase();l!=="id"&&!l.startsWith("on")&&i.setAttribute(a,s)}for(let o=0;o<e.childNodes.length;o++)e.childNodes[o].nodeType===this._document.ELEMENT_NODE&&i.appendChild(e.childNodes[o].cloneNode(!0));return i}_setSvgAttributes(e,i){return e.setAttribute("fit",""),e.setAttribute("height","100%"),e.setAttribute("width","100%"),e.setAttribute("preserveAspectRatio","xMidYMid meet"),e.setAttribute("focusable","false"),i&&i.viewBox&&e.setAttribute("viewBox",i.viewBox),e}_fetchIcon(e){let{url:i,options:r}=e,o=r?.withCredentials??!1;if(!this._httpClient)throw a2();if(i==null)throw Error(`Cannot fetch icon from URL "${i}".`);let a=this._sanitizer.sanitize(Me.RESOURCE_URL,i);if(!a)throw qD(i);let s=this._inProgressUrlFetches.get(a);if(s)return s;let l=this._httpClient.get(a,{responseType:"text",withCredentials:o}).pipe(j(c=>ka(c)),Ur(()=>this._inProgressUrlFetches.delete(a)),Ja());return this._inProgressUrlFetches.set(a,l),l}_addSvgIconConfig(e,i,r){return this._svgIconConfigs.set(QD(e,i),r),this}_addSvgIconSetConfig(e,i){let r=this._iconSetConfigs.get(e);return r?r.push(i):this._iconSetConfigs.set(e,[i]),this}_svgElementFromConfig(e){if(!e.svgElement){let i=this._svgElementFromString(e.svgText);this._setSvgAttributes(i,e.options),e.svgElement=i}return e.svgElement}_getIconConfigFromResolvers(e,i){for(let r=0;r<this._resolvers.length;r++){let o=this._resolvers[r](i,e);if(o)return s2(o)?new $i(o.url,null,o.options):new $i(o,null)}}static \u0275fac=function(i){return new(i||t)(E(Og,8),E(Fg),E(Z,8),E(Pt))};static \u0275prov=O({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();function qm(t){return t.cloneNode(!0)}function QD(t,n){return t+":"+n}function s2(t){return!!(t.url&&t.options)}function l2(t){let n=null,e=!1;return t.fonts&&typeof t.fonts.forEach=="function"&&t.fonts.forEach(i=>{let r=i.family.replace(/['"]/g,"").trim().toLowerCase();(r==="material icons"||r.startsWith("material icons "))&&(e=!0),r.startsWith("material symbols rounded")?n="rounded":r.startsWith("material symbols sharp")?n="sharp":r.startsWith("material symbols")&&(n="outlined")}),[n&&!e?`material-symbols-${n}`:"material-icons","mat-ligature-font"]}var c2=new y("MAT_ICON_DEFAULT_OPTIONS"),d2=new y("mat-icon-location",{providedIn:"root",factory:()=>{let t=m(Z),n=t?t.location:null;return{getPathname:()=>n?n.pathname+n.search:""}}}),XD=["clip-path","color-profile","src","cursor","fill","filter","marker","marker-start","marker-mid","marker-end","mask","stroke"],u2=XD.map(t=>`[${t}]`).join(", "),m2=/^url\(['"]?#(.*?)['"]?\)$/;function ZD(t){return t.replace(/[\\']/g,"\\$&")}var Sv=(()=>{class t{_elementRef=m(K);_iconRegistry=m(YD);_location=m(d2);_errorHandler=m(Pt);_defaultColor;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;inline=!1;get svgIcon(){return this._svgIcon}set svgIcon(e){e!==this._svgIcon&&(e?this._updateSvgIcon(e):this._svgIcon&&this._clearSvgElement(),this._svgIcon=e)}_svgIcon;get fontSet(){return this._fontSet}set fontSet(e){let i=this._cleanupFontValue(e);i!==this._fontSet&&(this._fontSet=i,this._updateFontIconClasses())}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(e){let i=this._cleanupFontValue(e);i!==this._fontIcon&&(this._fontIcon=i,this._updateFontIconClasses())}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=ke.EMPTY;constructor(){let e=m(new Zn("aria-hidden"),{optional:!0}),i=m(c2,{optional:!0});i&&(i.color&&(this.color=this._defaultColor=i.color),i.fontSet&&(this.fontSet=i.fontSet)),e||this._elementRef.nativeElement.setAttribute("aria-hidden","true")}_splitIconName(e){if(!e)return["",""];let i=e.split(":");switch(i.length){case 1:return["",i[0]];case 2:return i;default:throw Error(`Invalid icon name: "${e}"`)}}ngOnInit(){this._updateFontIconClasses()}ngAfterViewChecked(){let e=this._elementsWithExternalReferences;if(e&&e.size){let i=this._location.getPathname();i!==this._previousPath&&(this._previousPath=i,this._prependPathToReferences(i))}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear()}_usingFontIcon(){return!this.svgIcon}_setSvgElement(e){this._clearSvgElement();let i=this._location.getPathname();this._previousPath=i,this._cacheChildrenWithExternalReferences(e),this._prependPathToReferences(i),this._elementRef.nativeElement.appendChild(e)}_clearSvgElement(){let e=this._elementRef.nativeElement,i=e.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();i--;){let r=e.childNodes[i];(r.nodeType!==1||r.nodeName.toLowerCase()==="svg")&&r.remove()}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let e=this._elementRef.nativeElement,i=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(r=>r.length>0);this._previousFontSetClass.forEach(r=>e.classList.remove(r)),i.forEach(r=>e.classList.add(r)),this._previousFontSetClass=i,this.fontIcon!==this._previousFontIconClass&&!i.includes("mat-ligature-font")&&(this._previousFontIconClass&&e.classList.remove(this._previousFontIconClass),this.fontIcon&&e.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon)}_cleanupFontValue(e){return typeof e=="string"?e.trim().split(" ")[0]:e}_prependPathToReferences(e){let i=this._elementsWithExternalReferences,r=e.startsWith("//")?`/.${e}`:e,o=ZD(r);i&&i.forEach((a,s)=>{a.forEach(l=>{let c=ZD(l.value);s.setAttribute(l.name,`url('${o}#${c}')`)})})}_cacheChildrenWithExternalReferences(e){let i=e.querySelectorAll(u2),r=this._elementsWithExternalReferences=this._elementsWithExternalReferences||new Map;for(let o=0;o<i.length;o++)XD.forEach(a=>{let s=i[o],l=s.getAttribute(a),c=l?l.match(m2):null;if(c){let d=r.get(s);d||(d=[],r.set(s,d)),d.push({name:a,value:c[1]})}})}_updateSvgIcon(e){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),e){let[i,r]=this._splitIconName(e);i&&(this._svgNamespace=i),r&&(this._svgName=r),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(r,i).pipe(et(1)).subscribe(o=>this._setSvgElement(o),o=>{let a=`Error retrieving icon ${i}:${r}! ${o.message}`;this._errorHandler.handleError(new Error(a))})}}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){return F({type:t,selectors:[["mat-icon"]],hostAttrs:["role","img",1,"mat-icon","notranslate"],hostVars:10,hostBindings:function(r,o){r&2&&(Se("data-mat-icon-type",o._usingFontIcon()?"font":"svg")("data-mat-icon-name",o._svgName||o.fontIcon)("data-mat-icon-namespace",o._svgNamespace||o.fontSet)("fontIcon",o._usingFontIcon()?o.fontIcon:null),Mi(o.color?"mat-"+o.color:""),z("mat-icon-inline",o.inline)("mat-icon-no-color",o.color!=="primary"&&o.color!=="accent"&&o.color!=="warn"))},inputs:{color:"color",inline:[2,"inline","inline",ce],svgIcon:"svgIcon",fontSet:"fontSet",fontIcon:"fontIcon"},exportAs:["matIcon"],ngContentSelectors:["*"],decls:1,vars:0,template:function(r,o){r&1&&(Oe(),H(0))},styles:[`mat-icon, mat-icon.mat-primary, mat-icon.mat-accent, mat-icon.mat-warn {
  color: var(--%NS%mat-icon-color, inherit);
}

.mat-icon {
  -webkit-user-select: none;
  user-select: none;
  background-repeat: no-repeat;
  display: inline-block;
  fill: currentColor;
  height: 24px;
  width: 24px;
  overflow: hidden;
}
.mat-icon.mat-icon-inline {
  font-size: inherit;
  height: inherit;
  line-height: inherit;
  width: inherit;
}
.mat-icon.mat-ligature-font[fontIcon]::before {
  content: attr(fontIcon);
}

[dir=rtl] .mat-icon-rtl-mirror {
  transform: scale(-1, 1);
}

.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon {
  display: block;
}
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon-button .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon-button .mat-icon {
  margin: auto;
}
`],encapsulation:2})})()}return t})();var JD=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=te({type:t});static \u0275inj=ee({imports:[dt]})}return t})();var eN=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=te({type:t});static \u0275inj=ee({imports:[dt]})}return t})();var f2=new y("ListOption"),p2=(()=>{class t{_elementRef=m(K);static \u0275fac=function(i){return new(i||t)};static \u0275dir=L({type:t,selectors:[["","matListItemTitle",""]],hostAttrs:[1,"mat-mdc-list-item-title","mdc-list-item__primary-text"]})}return t})(),h2=(()=>{class t{_elementRef=m(K);static \u0275fac=function(i){return new(i||t)};static \u0275dir=L({type:t,selectors:[["","matListItemLine",""]],hostAttrs:[1,"mat-mdc-list-item-line","mdc-list-item__secondary-text"]})}return t})(),g2=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=L({type:t,selectors:[["","matListItemMeta",""]],hostAttrs:[1,"mat-mdc-list-item-meta","mdc-list-item__end"]})}return t})(),tN=(()=>{class t{_listOption=m(f2,{optional:!0});_isAlignedAtStart(){return!this._listOption||this._listOption?._getTogglePosition()==="after"}static \u0275fac=function(i){return new(i||t)};static \u0275dir=L({type:t,hostVars:4,hostBindings:function(i,r){i&2&&z("mdc-list-item__start",r._isAlignedAtStart())("mdc-list-item__end",!r._isAlignedAtStart())}})}return t})(),b2=(()=>{class t extends tN{static \u0275fac=(()=>{let e;return function(r){return(e||(e=st(t)))(r||t)}})();static \u0275dir=L({type:t,selectors:[["","matListItemAvatar",""]],hostAttrs:[1,"mat-mdc-list-item-avatar"],features:[_e]})}return t})(),v2=(()=>{class t extends tN{static \u0275fac=(()=>{let e;return function(r){return(e||(e=st(t)))(r||t)}})();static \u0275dir=L({type:t,selectors:[["","matListItemIcon",""]],hostAttrs:[1,"mat-mdc-list-item-icon"],features:[_e]})}return t})(),y2=new y("MAT_LIST_CONFIG"),Cv=(()=>{class t{_isNonInteractive=!0;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=vt(e)}_disableRipple=!1;get disabled(){return this._disabled()}set disabled(e){this._disabled.set(vt(e))}_disabled=re(!1);_defaultOptions=m(y2,{optional:!0});static \u0275fac=function(i){return new(i||t)};static \u0275dir=L({type:t,hostVars:1,hostBindings:function(i,r){i&2&&Se("aria-disabled",r.disabled)},inputs:{disableRipple:"disableRipple",disabled:"disabled"}})}return t})(),_2=(()=>{class t{_elementRef=m(K);_ngZone=m(I);_listBase=m(Cv,{optional:!0});_platform=m(Ve);_hostElement;_isButtonElement;_noopAnimations=Ct();_avatars;_icons;set lines(e){this._explicitLines=Nr(e,null),this._updateItemLines(!1)}_explicitLines=null;get disableRipple(){return this.disabled||this._disableRipple||this._noopAnimations||!!this._listBase?.disableRipple}set disableRipple(e){this._disableRipple=vt(e)}_disableRipple=!1;get disabled(){return this._disabled()||!!this._listBase?.disabled}set disabled(e){this._disabled.set(vt(e))}_disabled=re(!1);_subscriptions=new ke;_rippleRenderer=null;_hasUnscopedTextContent=!1;rippleConfig;get rippleDisabled(){return this.disableRipple||!!this.rippleConfig.disabled}constructor(){m(Ut).load(Ir);let e=m(Ml,{optional:!0});this.rippleConfig=e||{},this._hostElement=this._elementRef.nativeElement,this._isButtonElement=this._hostElement.nodeName.toLowerCase()==="button",this._listBase&&!this._listBase._isNonInteractive&&this._initInteractiveListItem(),this._isButtonElement&&!this._hostElement.hasAttribute("type")&&this._hostElement.setAttribute("type","button")}ngAfterViewInit(){this._monitorProjectedLinesAndTitle(),this._updateItemLines(!0)}ngOnDestroy(){this._subscriptions.unsubscribe(),this._rippleRenderer!==null&&this._rippleRenderer._removeTriggerEvents()}_hasIconOrAvatar(){return!!(this._avatars.length||this._icons.length)}_initInteractiveListItem(){this._hostElement.classList.add("mat-mdc-list-item-interactive"),this._rippleRenderer=new wo(this,this._ngZone,this._hostElement,this._platform,m(fe)),this._rippleRenderer.setupTriggerEvents(this._hostElement)}_monitorProjectedLinesAndTitle(){this._ngZone.runOutsideAngular(()=>{this._subscriptions.add(Br(this._lines.changes,this._titles.changes).subscribe(()=>this._updateItemLines(!1)))})}_updateItemLines(e){if(!this._lines||!this._titles||!this._unscopedContent)return;e&&this._checkDomForUnscopedTextContent();let i=this._explicitLines??this._inferLinesFromContent(),r=this._unscopedContent.nativeElement;if(this._hostElement.classList.toggle("mat-mdc-list-item-single-line",i<=1),this._hostElement.classList.toggle("mdc-list-item--with-one-line",i<=1),this._hostElement.classList.toggle("mdc-list-item--with-two-lines",i===2),this._hostElement.classList.toggle("mdc-list-item--with-three-lines",i===3),this._hasUnscopedTextContent){let o=this._titles.length===0&&i===1;r.classList.toggle("mdc-list-item__primary-text",o),r.classList.toggle("mdc-list-item__secondary-text",!o)}else r.classList.remove("mdc-list-item__primary-text"),r.classList.remove("mdc-list-item__secondary-text")}_inferLinesFromContent(){let e=this._titles.length+this._lines.length;return this._hasUnscopedTextContent&&(e+=1),e}_checkDomForUnscopedTextContent(){this._hasUnscopedTextContent=Array.from(this._unscopedContent.nativeElement.childNodes).filter(e=>e.nodeType!==e.COMMENT_NODE).some(e=>!!(e.textContent&&e.textContent.trim()))}static \u0275fac=function(i){return new(i||t)};static \u0275dir=L({type:t,contentQueries:function(i,r,o){if(i&1&&jt(o,b2,4)(o,v2,4),i&2){let a;X(a=J())&&(r._avatars=a),X(a=J())&&(r._icons=a)}},hostVars:4,hostBindings:function(i,r){i&2&&(Se("aria-disabled",r.disabled)("disabled",r._isButtonElement&&r.disabled||null),z("mdc-list-item--disabled",r.disabled))},inputs:{lines:"lines",disableRipple:"disableRipple",disabled:"disabled"}})}return t})();var nN=(()=>{class t extends _2{_lines;_titles;_meta;_unscopedContent;_itemText;get activated(){return this._activated}set activated(e){this._activated=vt(e)}_activated=!1;_getAriaCurrent(){return this._hostElement.nodeName==="A"&&this._activated?"page":null}_hasBothLeadingAndTrailing(){return this._meta.length!==0&&(this._avatars.length!==0||this._icons.length!==0)}static \u0275fac=(()=>{let e;return function(r){return(e||(e=st(t)))(r||t)}})();static \u0275cmp=(function(){let e=["unscopedContent"],i=["text"],r=[[["","matListItemAvatar",""],["","matListItemIcon",""]],[["","matListItemTitle",""]],[["","matListItemLine",""]],"*",[["","matListItemMeta",""]],[["mat-divider"]]];return F({type:t,selectors:[["mat-list-item"],["a","mat-list-item",""],["button","mat-list-item",""]],contentQueries:function(s,l,c){if(s&1&&jt(c,h2,5)(c,p2,5)(c,g2,5),s&2){let d;X(d=J())&&(l._lines=d),X(d=J())&&(l._titles=d),X(d=J())&&(l._meta=d)}},viewQuery:function(s,l){if(s&1&&lt(e,5)(i,5),s&2){let c;X(c=J())&&(l._unscopedContent=c.first),X(c=J())&&(l._itemText=c.first)}},hostAttrs:[1,"mat-mdc-list-item","mdc-list-item"],hostVars:13,hostBindings:function(s,l){s&2&&(Se("aria-current",l._getAriaCurrent()),z("mdc-list-item--activated",l.activated)("mdc-list-item--with-leading-avatar",l._avatars.length!==0)("mdc-list-item--with-leading-icon",l._icons.length!==0)("mdc-list-item--with-trailing-meta",l._meta.length!==0)("mat-mdc-list-item-both-leading-and-trailing",l._hasBothLeadingAndTrailing())("_mat-animation-noopable",l._noopAnimations))},inputs:{activated:"activated"},exportAs:["matListItem"],features:[_e],ngContentSelectors:["[matListItemAvatar],[matListItemIcon]","[matListItemTitle]","[matListItemLine]","*","[matListItemMeta]","mat-divider"],decls:10,vars:0,consts:[["unscopedContent",""],[1,"mdc-list-item__content"],[1,"mat-mdc-list-item-unscoped-content",3,"cdkObserveContent"],[1,"mat-focus-indicator"]],template:function(s,l){s&1&&(Oe(r),H(0),x(1,"span",1),H(2,1),H(3,2),x(4,"span",2,0),se("cdkObserveContent",function(){return l._updateItemLines(!0)}),H(6,3),S()(),H(7,4),H(8,5),Le(9,"div",3))},dependencies:[nE],encapsulation:2})})()}return t})();var iN=(()=>{class t extends Cv{_isNonInteractive=!1;static \u0275fac=(()=>{let e;return function(r){return(e||(e=st(t)))(r||t)}})();static \u0275cmp=(function(){let e=["*"];return F({type:t,selectors:[["mat-nav-list"]],hostAttrs:["role","navigation",1,"mat-mdc-nav-list","mat-mdc-list-base","mdc-list"],exportAs:["matNavList"],features:[Fe([{provide:Cv,useExisting:t}]),_e],ngContentSelectors:e,decls:1,vars:0,template:function(r,o){r&1&&(Oe(),H(0))},styles:[`.mdc-list {
  margin: 0;
  padding: 8px 0;
  list-style-type: none;
}
.mdc-list:focus {
  outline: none;
}

.mdc-list-item {
  display: flex;
  position: relative;
  justify-content: flex-start;
  overflow: hidden;
  padding: 0;
  align-items: stretch;
  cursor: pointer;
  padding-left: 16px;
  padding-right: 16px;
  background-color: var(--%NS%mat-list-list-item-container-color, transparent);
  border-radius: var(--%NS%mat-list-list-item-container-shape, var(--%NS%mat-sys-corner-none));
}
.mdc-list-item.mdc-list-item--selected {
  background-color: var(--%NS%mat-list-list-item-selected-container-color);
}
.mdc-list-item:focus {
  outline: 0;
}
.mdc-list-item.mdc-list-item--disabled {
  cursor: auto;
}
.mdc-list-item.mdc-list-item--with-one-line {
  height: var(--%NS%mat-list-list-item-one-line-container-height, 48px);
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__start {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-one-line .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-two-lines {
  height: var(--%NS%mat-list-list-item-two-line-container-height, 64px);
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-two-lines .mdc-list-item__end {
  align-self: center;
  margin-top: 0;
}
.mdc-list-item.mdc-list-item--with-three-lines {
  height: var(--%NS%mat-list-list-item-three-line-container-height, 88px);
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 16px;
}
.mdc-list-item.mdc-list-item--%NS%selected::before, .mdc-list-item.mdc-list-item--%NS%selected:focus::before, .mdc-list-item:not(.mdc-list-item--selected):focus::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  content: "";
  pointer-events: none;
}

a.mdc-list-item {
  color: inherit;
  text-decoration: none;
}

.mdc-list-item__start {
  fill: currentColor;
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-leading-icon-color, var(--%NS%mat-sys-on-surface-variant));
  width: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
  height: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
  margin-left: 16px;
  margin-right: 32px;
}
[dir=rtl] .mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-left: 32px;
  margin-right: 16px;
}
.mdc-list-item--%NS%with-leading-icon:hover .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-hover-leading-icon-color);
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start {
  width: var(--%NS%mat-list-list-item-leading-avatar-size, 40px);
  height: var(--%NS%mat-list-list-item-leading-avatar-size, 40px);
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}
.mdc-list-item--with-leading-avatar .mdc-list-item__start, [dir=rtl] .mdc-list-item--with-leading-avatar .mdc-list-item__start {
  margin-left: 16px;
  margin-right: 16px;
  border-radius: 50%;
}

.mdc-list-item__end {
  flex-shrink: 0;
  pointer-events: none;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  font-family: var(--%NS%mat-list-list-item-trailing-supporting-text-font, var(--%NS%mat-sys-label-small-font));
  line-height: var(--%NS%mat-list-list-item-trailing-supporting-text-line-height, var(--%NS%mat-sys-label-small-line-height));
  font-size: var(--%NS%mat-list-list-item-trailing-supporting-text-size, var(--%NS%mat-sys-label-small-size));
  font-weight: var(--%NS%mat-list-list-item-trailing-supporting-text-weight, var(--%NS%mat-sys-label-small-weight));
  letter-spacing: var(--%NS%mat-list-list-item-trailing-supporting-text-tracking, var(--%NS%mat-sys-label-small-tracking));
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-trailing-icon-color, var(--%NS%mat-sys-on-surface-variant));
  width: var(--%NS%mat-list-list-item-trailing-icon-size, 24px);
  height: var(--%NS%mat-list-list-item-trailing-icon-size, 24px);
}
.mdc-list-item--%NS%with-trailing-icon:hover .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-hover-trailing-icon-color);
}
.mdc-list-item.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-trailing-supporting-text-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-list-item--selected.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-selected-trailing-icon-color, var(--%NS%mat-sys-primary));
}

.mdc-list-item__content {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  align-self: center;
  flex: 1;
  pointer-events: none;
}
.mdc-list-item--with-two-lines .mdc-list-item__content, .mdc-list-item--with-three-lines .mdc-list-item__content {
  align-self: stretch;
}

.mdc-list-item__primary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  color: var(--%NS%mat-list-list-item-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-list-list-item-label-text-font, var(--%NS%mat-sys-body-large-font));
  line-height: var(--%NS%mat-list-list-item-label-text-line-height, var(--%NS%mat-sys-body-large-line-height));
  font-size: var(--%NS%mat-list-list-item-label-text-size, var(--%NS%mat-sys-body-large-size));
  font-weight: var(--%NS%mat-list-list-item-label-text-weight, var(--%NS%mat-sys-body-large-weight));
  letter-spacing: var(--%NS%mat-list-list-item-label-text-tracking, var(--%NS%mat-sys-body-large-tracking));
}
.mdc-list-item:hover .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-hover-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-list-item:focus .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-focus-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text, .mdc-list-item--with-three-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after, .mdc-list-item--with-three-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}

.mdc-list-item__secondary-text {
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
  display: block;
  margin-top: 0;
  color: var(--%NS%mat-list-list-item-supporting-text-color, var(--%NS%mat-sys-on-surface-variant));
  font-family: var(--%NS%mat-list-list-item-supporting-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-list-list-item-supporting-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-list-list-item-supporting-text-size, var(--%NS%mat-sys-body-medium-size));
  font-weight: var(--%NS%mat-list-list-item-supporting-text-weight, var(--%NS%mat-sys-body-medium-weight));
  letter-spacing: var(--%NS%mat-list-list-item-supporting-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
}
.mdc-list-item__secondary-text::before {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-three-lines .mdc-list-item__secondary-text {
  white-space: normal;
  line-height: 20px;
}
.mdc-list-item--with-overline .mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: auto;
}

.mdc-list-item--with-leading-radio.mdc-list-item,
.mdc-list-item--with-leading-checkbox.mdc-list-item,
.mdc-list-item--with-leading-icon.mdc-list-item,
.mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
[dir=rtl] .mdc-list-item--with-leading-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-checkbox.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-icon.mdc-list-item,
[dir=rtl] .mdc-list-item--with-leading-avatar.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text {
  display: block;
  margin-top: 0;
  line-height: normal;
  margin-bottom: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines .mdc-list-item__primary-text::after {
  display: inline-block;
  width: 0;
  height: 20px;
  content: "";
  vertical-align: -20px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  display: block;
  margin-top: 0;
  line-height: normal;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-icon.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before,
.mdc-list-item--with-leading-avatar.mdc-list-item--with-two-lines.mdc-list-item--with-trailing-meta .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 32px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-trailing-icon.mdc-list-item, [dir=rtl] .mdc-list-item--with-trailing-icon.mdc-list-item {
  padding-left: 0;
  padding-right: 0;
}
.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 16px;
}

.mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-meta.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-meta .mdc-list-item__end {
  -webkit-user-select: none;
  user-select: none;
  margin-left: 28px;
  margin-right: 16px;
}
[dir=rtl] .mdc-list-item--with-trailing-meta .mdc-list-item__end {
  margin-left: 16px;
  margin-right: 28px;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end {
  display: block;
  line-height: normal;
  align-self: flex-start;
  margin-top: 0;
}
.mdc-list-item--with-trailing-meta.mdc-list-item--with-three-lines .mdc-list-item__end::before, .mdc-list-item--with-trailing-meta.mdc-list-item--with-two-lines .mdc-list-item__end::before {
  display: inline-block;
  width: 0;
  height: 28px;
  content: "";
  vertical-align: 0;
}

.mdc-list-item--with-leading-radio .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 8px;
  margin-right: 24px;
}
[dir=rtl] .mdc-list-item--with-leading-radio .mdc-list-item__start,
[dir=rtl] .mdc-list-item--with-leading-checkbox .mdc-list-item__start {
  margin-left: 24px;
  margin-right: 8px;
}
.mdc-list-item--with-leading-radio.mdc-list-item--with-two-lines .mdc-list-item__start,
.mdc-list-item--with-leading-checkbox.mdc-list-item--with-two-lines .mdc-list-item__start {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-item--with-trailing-radio.mdc-list-item,
.mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 16px;
  padding-right: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item {
  padding-left: 0;
  padding-right: 16px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-left: 0;
}
[dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-icon, [dir=rtl] .mdc-list-item--with-trailing-radio.mdc-list-item--with-leading-avatar,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-icon,
[dir=rtl] .mdc-list-item--with-trailing-checkbox.mdc-list-item--with-leading-avatar {
  padding-right: 0;
}
.mdc-list-item--with-trailing-radio .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 24px;
  margin-right: 8px;
}
[dir=rtl] .mdc-list-item--with-trailing-radio .mdc-list-item__end,
[dir=rtl] .mdc-list-item--with-trailing-checkbox .mdc-list-item__end {
  margin-left: 8px;
  margin-right: 24px;
}
.mdc-list-item--with-trailing-radio.mdc-list-item--with-three-lines .mdc-list-item__end,
.mdc-list-item--with-trailing-checkbox.mdc-list-item--with-three-lines .mdc-list-item__end {
  align-self: flex-start;
  margin-top: 8px;
}

.mdc-list-group__subheader {
  margin: 0.75rem 16px;
}

.mdc-list-item--disabled .mdc-list-item__start,
.mdc-list-item--disabled .mdc-list-item__content,
.mdc-list-item--disabled .mdc-list-item__end {
  opacity: 1;
}
.mdc-list-item--disabled .mdc-list-item__primary-text,
.mdc-list-item--disabled .mdc-list-item__secondary-text {
  opacity: var(--%NS%mat-list-list-item-disabled-label-text-opacity, 0.3);
}
.mdc-list-item--disabled.mdc-list-item--with-leading-icon .mdc-list-item__start {
  color: var(--%NS%mat-list-list-item-disabled-leading-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-leading-icon-opacity, 0.38);
}
.mdc-list-item--disabled.mdc-list-item--with-trailing-icon .mdc-list-item__end {
  color: var(--%NS%mat-list-list-item-disabled-trailing-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-trailing-icon-opacity, 0.38);
}

.mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing, [dir=rtl] .mat-mdc-list-item.mat-mdc-list-item-both-leading-and-trailing {
  padding-left: 0;
  padding-right: 0;
}

.mdc-list-item.mdc-list-item--disabled .mdc-list-item__primary-text {
  color: var(--%NS%mat-list-list-item-disabled-label-text-color, var(--%NS%mat-sys-on-surface));
}

.mdc-list-item:hover::before {
  background-color: var(--%NS%mat-list-list-item-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}

.mdc-list-item.mdc-list-item--%NS%disabled::before {
  background-color: var(--%NS%mat-list-list-item-disabled-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-disabled-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-list-item:focus::before {
  background-color: var(--%NS%mat-list-list-item-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-list-list-item-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}

.mdc-list-item--disabled .mdc-radio,
.mdc-list-item--disabled .mdc-checkbox {
  opacity: var(--%NS%mat-list-list-item-disabled-label-text-opacity, 0.3);
}

.mdc-list-item--with-leading-avatar .mat-mdc-list-item-avatar {
  border-radius: var(--%NS%mat-list-list-item-leading-avatar-shape, var(--%NS%mat-sys-corner-full));
  background-color: var(--%NS%mat-list-list-item-leading-avatar-color, var(--%NS%mat-sys-primary-container));
}

.mat-mdc-list-item-icon {
  font-size: var(--%NS%mat-list-list-item-leading-icon-size, 24px);
}

@media (forced-colors: active) {
  a.mdc-list-item--%NS%activated::after {
    content: "";
    position: absolute;
    top: 50%;
    right: 16px;
    transform: translateY(-50%);
    width: 10px;
    height: 0;
    border-bottom: solid 10px;
    border-radius: 10px;
  }
  a.mdc-list-item--activated [dir=rtl]::after {
    right: auto;
    left: 16px;
  }
}

.mat-mdc-list-base {
  display: block;
}
.mat-mdc-list-base .mdc-list-item__start,
.mat-mdc-list-base .mdc-list-item__end,
.mat-mdc-list-base .mdc-list-item__content {
  pointer-events: auto;
}

.mat-mdc-list-item,
.mat-mdc-list-option {
  width: 100%;
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-list-item:not(.mat-mdc-list-item-interactive),
.mat-mdc-list-option:not(.mat-mdc-list-item-interactive) {
  cursor: default;
}
.mat-mdc-list-item .mat-divider-inset,
.mat-mdc-list-option .mat-divider-inset {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
}
.mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
.mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-left: 72px;
}
[dir=rtl] .mat-mdc-list-item .mat-mdc-list-item-avatar ~ .mat-divider-inset,
[dir=rtl] .mat-mdc-list-option .mat-mdc-list-item-avatar ~ .mat-divider-inset {
  margin-right: 72px;
}

.mat-mdc-list-item-interactive::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  content: "";
  opacity: 0;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-list-item > .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
}
.mat-mdc-list-item:focus-visible > .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-line.mdc-list-item__secondary-text {
  white-space: nowrap;
  line-height: normal;
}
.mat-mdc-list-item.mdc-list-item--with-three-lines .mat-mdc-list-item-unscoped-content.mdc-list-item__secondary-text {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

mat-action-list button {
  background: none;
  color: inherit;
  border: none;
  font: inherit;
  outline: inherit;
  -webkit-tap-highlight-color: transparent;
  text-align: start;
}
mat-action-list button::-moz-focus-inner {
  border: 0;
}

.mdc-list-item--with-leading-icon .mdc-list-item__start {
  margin-inline-start: var(--%NS%mat-list-list-item-leading-icon-start-space, 16px);
  margin-inline-end: var(--%NS%mat-list-list-item-leading-icon-end-space, 16px);
}

.mat-mdc-nav-list .mat-mdc-list-item {
  border-radius: var(--%NS%mat-list-active-indicator-shape, var(--%NS%mat-sys-corner-full));
  --%NS%mat-focus-indicator-border-radius: var(--%NS%mat-list-active-indicator-shape, var(--%NS%mat-sys-corner-full));
}
.mat-mdc-nav-list .mat-mdc-list-item.mdc-list-item--activated {
  background-color: var(--%NS%mat-list-active-indicator-color, var(--%NS%mat-sys-secondary-container));
}
`],encapsulation:2})})()}return t})();var rN=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=te({type:t});static \u0275inj=ee({imports:[dt,eN]})}return t})();var oN=20,aN=(()=>{class t{_ngZone=m(I);_platform=m(Ve);_renderer=m(St).createRenderer(null,null);_cleanupGlobalListener;_scrolled=new k;_scrolledCount=0;scrollContainers=new Map;register(e){this.scrollContainers.has(e)||this.scrollContainers.set(e,e.elementScrolled().subscribe(()=>this._scrolled.next(e)))}deregister(e){let i=this.scrollContainers.get(e);i&&(i.unsubscribe(),this.scrollContainers.delete(e))}scrolled(e=oN){return this._platform.isBrowser?new V(i=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen("document","scroll",()=>this._scrolled.next())));let r=e>0?this._scrolled.pipe(Sc(e)).subscribe(i):this._scrolled.subscribe(i);return this._scrolledCount++,()=>{r.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0)}}):T()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((e,i)=>this.deregister(i)),this._scrolled.complete()}ancestorScrolled(e,i){let r=this.getAncestorScrollContainers(e);return this.scrolled(i).pipe(xe(o=>!o||r.indexOf(o)>-1))}getAncestorScrollContainers(e){let i=[];return this.scrollContainers.forEach((r,o)=>{this._targetContainsElement(o,e)&&i.push(o)}),i}_targetContainsElement(e,i){let r=zt(i),o=e.getElementRef().nativeElement;do if(r==o)return!0;while(r=r.parentElement);return!1}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})(),Eo=(()=>{class t{elementRef=m(K);scrollDispatcher=m(aN);ngZone=m(I);dir=m(Bi,{optional:!0});_scrollElement=this.elementRef.nativeElement;_destroyed=new k;_renderer=m(Ke);_cleanupScroll;_elementScrolled=new k;ngOnInit(){this._cleanupScroll=this.ngZone.runOutsideAngular(()=>this._renderer.listen(this._scrollElement,"scroll",e=>this._elementScrolled.next(e))),this.scrollDispatcher.register(this)}ngOnDestroy(){this._cleanupScroll?.(),this._elementScrolled.complete(),this.scrollDispatcher.deregister(this),this._destroyed.next(),this._destroyed.complete()}elementScrolled(){return this._elementScrolled}getElementRef(){return this.elementRef}scrollTo(e){let i=this.elementRef.nativeElement,r=this.dir&&this.dir.value=="rtl";e.left==null&&(e.left=r?e.end:e.start),e.right==null&&(e.right=r?e.start:e.end),e.bottom!=null&&(e.top=i.scrollHeight-i.clientHeight-e.bottom),r&&Ma()!=Vn.NORMAL?(e.left!=null&&(e.right=i.scrollWidth-i.clientWidth-e.left),Ma()==Vn.INVERTED?e.left=e.right:Ma()==Vn.NEGATED&&(e.left=e.right?-e.right:e.right)):e.right!=null&&(e.left=i.scrollWidth-i.clientWidth-e.right),this._applyScrollToOptions(e)}_applyScrollToOptions(e){let i=this.elementRef.nativeElement;cE()?i.scrollTo(e):(e.top!=null&&(i.scrollTop=e.top),e.left!=null&&(i.scrollLeft=e.left))}measureScrollOffset(e){let i="left",r="right",o=this.elementRef.nativeElement;if(e=="top")return o.scrollTop;if(e=="bottom")return o.scrollHeight-o.clientHeight-o.scrollTop;let a=this.dir&&this.dir.value=="rtl";return e=="start"?e=a?r:i:e=="end"&&(e=a?i:r),a&&Ma()==Vn.INVERTED?e==i?o.scrollWidth-o.clientWidth-o.scrollLeft:o.scrollLeft:a&&Ma()==Vn.NEGATED?e==i?o.scrollLeft+o.scrollWidth-o.clientWidth:-o.scrollLeft:e==i?o.scrollLeft:o.scrollWidth-o.clientWidth-o.scrollLeft}static \u0275fac=function(i){return new(i||t)};static \u0275dir=L({type:t,selectors:[["","cdk-scrollable",""],["","cdkScrollable",""]]})}return t})(),sN=20,Ev=(()=>{class t{_platform=m(Ve);_listeners;_viewportSize=null;_change=new k;_document=m(Z);constructor(){let e=m(I),i=m(St).createRenderer(null,null);e.runOutsideAngular(()=>{if(this._platform.isBrowser){let r=o=>this._change.next(o);this._listeners=[i.listen("window","resize",r),i.listen("window","orientationchange",r)]}this.change().subscribe(()=>this._viewportSize=null)})}ngOnDestroy(){this._listeners?.forEach(e=>e()),this._change.complete()}getViewportSize(){this._viewportSize||this._updateViewportSize();let e={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),e}getViewportRect(){let e=this.getViewportScrollPosition(),{width:i,height:r}=this.getViewportSize();return{top:e.top,left:e.left,bottom:e.top+r,right:e.left+i,height:r,width:i}}getViewportScrollPosition(){if(!this._platform.isBrowser)return{top:0,left:0};let e=this._document,i=this._getWindow(),r=e.documentElement,o=r.getBoundingClientRect(),a=-o.top||e.body?.scrollTop||i.scrollY||r.scrollTop||0,s=-o.left||e.body?.scrollLeft||i.scrollX||r.scrollLeft||0;return{top:a,left:s}}change(e=sN){return e>0?this._change.pipe(Sc(e)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let e=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:e.innerWidth,height:e.innerHeight}:{width:0,height:0}}static \u0275fac=function(i){return new(i||t)};static \u0275prov=P({token:t,factory:t.\u0275fac})}return t})();var Dv=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=te({type:t});static \u0275inj=ee({})}return t})();var x2=new y("MAT_DRAWER_DEFAULT_AUTOSIZE",{providedIn:"root",factory:()=>!1}),kv=new y("MAT_DRAWER_CONTAINER"),Bl=(()=>{class t extends Eo{_platform=m(Ve);_changeDetectorRef=m(Ge);_element=m(K);_ngZone=m(I);_isInert=!1;_container=m(Iv);ngAfterContentInit(){this._container._contentMarginChanges.subscribe(()=>this._changeDetectorRef.markForCheck())}_drawerToggled(e){e.opened?this._ngZone.runOutsideAngular(()=>{e._animationEnd.pipe(bf(50),et(1)).subscribe(()=>this._updateInert())}):this._updateInert()}_drawerModeChanged(){this._updateInert()}_updateInert(){let e=this._container._isShowingBackdrop();if(e!==this._isInert){let i=this._element.nativeElement;this._isInert=e,e?i.setAttribute("inert","true"):i.removeAttribute("inert")}}_shouldBeHidden(){if(this._platform.isBrowser)return!1;let{start:e,end:i}=this._container;return e!=null&&e.mode!=="over"&&e.opened||i!=null&&i.mode!=="over"&&i.opened}static \u0275fac=(()=>{let e;return function(r){return(e||(e=st(t)))(r||t)}})();static \u0275cmp=(function(){let e=["*"];return F({type:t,selectors:[["mat-drawer-content"]],hostAttrs:[1,"mat-drawer-content"],hostVars:6,hostBindings:function(r,o){r&2&&(ki("margin-left",o._container._contentMargins.left,"px")("margin-right",o._container._contentMargins.right,"px"),z("mat-drawer-content-hidden",o._shouldBeHidden()))},features:[Fe([{provide:Eo,useExisting:t}]),_e],ngContentSelectors:e,decls:1,vars:0,template:function(r,o){r&1&&(Oe(),H(0))},encapsulation:2})})()}return t})(),Nv=(()=>{class t{_elementRef=m(K);_focusTrapFactory=m(Rb);_focusMonitor=m(ji);_platform=m(Ve);_ngZone=m(I);_renderer=m(Ke);_interactivityChecker=m(cm);_doc=m(Z);_isAnimating=!1;_container=m(kv,{optional:!0});_focusTrap=null;_elementFocusedBeforeDrawerWasOpened=null;_eventCleanups;_isAttached=!1;_anchor=null;get position(){return this._position}set position(e){e=e==="end"?"end":"start",e!==this._position&&(this._isAttached&&this._updatePositionInParent(e),this._position=e,this.onPositionChanged.emit())}_position="start";get mode(){return this._mode}set mode(e){this._mode=e,this._updateFocusTrapState(),this._modeChanged.next(),this._getContent()?._drawerModeChanged()}_mode="over";get disableClose(){return this._disableClose}set disableClose(e){this._disableClose=vt(e)}_disableClose=!1;get autoFocus(){let e=this._autoFocus;return e??(this.mode==="side"?"dialog":"first-tabbable")}set autoFocus(e){(e==="true"||e==="false"||e==null)&&(e=vt(e)),this._autoFocus=e}_autoFocus;get opened(){return this._opened()}set opened(e){this.toggle(vt(e))}_opened=re(!1);_openedVia=null;_animationStarted=new k;_animationEnd=new k;openedChange=new ae(!0);_openedStream=this.openedChange.pipe(xe(e=>e),j(()=>{}));openedStart=this._animationStarted.pipe(xe(()=>this.opened),pi(void 0));_closedStream=this.openedChange.pipe(xe(e=>!e),j(()=>{}));closedStart=this._animationStarted.pipe(xe(()=>!this.opened),pi(void 0));_destroyed=new k;onPositionChanged=new ae;_content;_modeChanged=new k;_injector=m(fe);_changeDetectorRef=m(Ge);constructor(){this.openedChange.pipe(He(this._destroyed)).subscribe(e=>{e?(this._elementFocusedBeforeDrawerWasOpened=this._doc.activeElement,this._takeFocus()):this._isFocusWithinDrawer()&&this._restoreFocus(this._openedVia||"program")}),this._eventCleanups=this._ngZone.runOutsideAngular(()=>{let e=this._renderer,i=this._elementRef.nativeElement;return[e.listen(i,"keydown",r=>{r.keyCode===27&&!this.disableClose&&!um(r)&&this._ngZone.run(()=>{this.close(),r.stopPropagation(),r.preventDefault()})}),e.listen(i,"transitionend",this._handleTransitionEvent),e.listen(i,"transitioncancel",this._handleTransitionEvent)]}),this._animationEnd.subscribe(()=>{this.openedChange.emit(this.opened)})}_focusByCssSelector(e,i){let r=this._elementRef.nativeElement.querySelector(e);r&&(this._interactivityChecker.isFocusable(r)||(r.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let o=()=>{a(),s(),r.removeAttribute("tabindex")},a=this._renderer.listen(r,"blur",o),s=this._renderer.listen(r,"mousedown",o)})),r.focus(i))}_takeFocus(){if(!this._focusTrap)return;let e=this._elementRef.nativeElement;switch(this.autoFocus){case!1:case"dialog":return;case!0:case"first-tabbable":Fn(()=>{let i=this._isAnimating?{preventScroll:!0}:void 0;!this._focusTrap.focusInitialElement(i)&&typeof e.focus=="function"&&e.focus(i)},{injector:this._injector});break;case"first-heading":this._focusByCssSelector('h1, h2, h3, h4, h5, h6, [role="heading"]');break;default:this._focusByCssSelector(this.autoFocus);break}}_restoreFocus(e){this.autoFocus!=="dialog"&&(this._elementFocusedBeforeDrawerWasOpened?this._focusMonitor.focusVia(this._elementFocusedBeforeDrawerWasOpened,e):this._elementRef.nativeElement.blur(),this._elementFocusedBeforeDrawerWasOpened=null)}_isFocusWithinDrawer(){let e=this._doc.activeElement;return!!e&&this._elementRef.nativeElement.contains(e)}ngAfterViewInit(){this._isAttached=!0,this._position==="end"&&this._updatePositionInParent("end"),this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._updateFocusTrapState())}ngOnDestroy(){this._eventCleanups.forEach(e=>e()),this._focusTrap?.destroy(),this._anchor?.remove(),this._anchor=null,this._animationStarted.complete(),this._animationEnd.complete(),this._modeChanged.complete(),this._destroyed.next(),this._destroyed.complete()}open(e){return this.toggle(!0,e)}close(){return this.toggle(!1)}_closeViaBackdropClick(){return this._setOpen(!1,!0,"mouse")}toggle(e=!this.opened,i){e&&i&&(this._openedVia=i);let r=this._setOpen(e,!e&&this._isFocusWithinDrawer(),this._openedVia||"program");return e||(this._openedVia=null),r}_setOpen(e,i,r){return e===this.opened?Promise.resolve(e?"open":"close"):(this._opened.set(e),this._getContent()?._drawerToggled(this),this._container?._transitionsEnabled?this._isAnimating?(this._setIsAnimating(!1),this._simulateAnimation()):(this._setIsAnimating(!0),setTimeout(()=>this._animationStarted.next())):this._simulateAnimation(),this._elementRef.nativeElement.classList.toggle("mat-drawer-opened",e),!e&&i&&this._restoreFocus(r),this._changeDetectorRef.markForCheck(),this._updateFocusTrapState(),new Promise(o=>{this.openedChange.pipe(et(1)).subscribe(a=>o(a?"open":"close"))}))}_getContent(){return this._container?._content||this._container?._userContent}_setIsAnimating(e){e!==this._isAnimating&&(this._isAnimating=e,this._elementRef.nativeElement.classList.toggle("mat-drawer-animating",e))}_simulateAnimation(){setTimeout(()=>{this._animationStarted.next(),this._animationEnd.next()})}_getWidth(){return this._elementRef.nativeElement.offsetWidth||0}_updateFocusTrapState(){this._focusTrap&&(this._focusTrap.enabled=this.opened&&!!this._container?._isShowingBackdrop())}_updatePositionInParent(e){if(!this._platform.isBrowser)return;let i=this._elementRef.nativeElement,r=i.parentNode;e==="end"?(this._anchor||(this._anchor=this._doc.createComment("mat-drawer-anchor"),r.insertBefore(this._anchor,i)),r.appendChild(i)):this._anchor&&this._anchor.parentNode.insertBefore(i,this._anchor)}_handleTransitionEvent=e=>{let i=this._elementRef.nativeElement;e.target===i&&this._ngZone.run(()=>{e.type==="transitionend"&&this._setIsAnimating(!1),this._animationEnd.next(e)})};static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["content"];return F({type:t,selectors:[["mat-drawer"]],viewQuery:function(o,a){if(o&1&&lt(e,5),o&2){let s;X(s=J())&&(a._content=s.first)}},hostAttrs:[1,"mat-drawer"],hostVars:12,hostBindings:function(o,a){o&2&&(Se("align",null)("tabIndex",a.mode!=="side"?"-1":null),ki("visibility",!a._container&&!a.opened?"hidden":null),z("mat-drawer-end",a.position==="end")("mat-drawer-over",a.mode==="over")("mat-drawer-push",a.mode==="push")("mat-drawer-side",a.mode==="side"))},inputs:{position:"position",mode:"mode",disableClose:"disableClose",autoFocus:"autoFocus",opened:"opened"},outputs:{openedChange:"openedChange",_openedStream:"opened",openedStart:"openedStart",_closedStream:"closed",closedStart:"closedStart",onPositionChanged:"positionChanged"},exportAs:["matDrawer"],ngContentSelectors:["*"],decls:3,vars:0,consts:[["content",""],["cdkScrollable","",1,"mat-drawer-inner-container"]],template:function(o,a){o&1&&(Oe(),x(0,"div",1,0),H(2),S())},dependencies:[Eo],encapsulation:2})})()}return t})(),Iv=(()=>{class t{_dir=m(Bi,{optional:!0});_element=m(K);_ngZone=m(I);_changeDetectorRef=m(Ge);_animationDisabled=Ct();_transitionsEnabled=!1;_allDrawers;_drawers=new ea;_content;_userContent;get start(){return this._start}get end(){return this._end}get autosize(){return this._autosize}set autosize(e){this._autosize=vt(e)}_autosize=m(x2);get hasBackdrop(){return this._drawerHasBackdrop(this._start)||this._drawerHasBackdrop(this._end)}set hasBackdrop(e){this._backdropOverride=e==null?null:vt(e)}_backdropOverride=null;backdropClick=new ae;_start=null;_end=null;_left=null;_right=null;_destroyed=new k;_doCheckSubject=new k;_contentMargins={left:null,right:null};_contentMarginChanges=new k;get scrollable(){return this._userContent||this._content}_injector=m(fe);constructor(){let e=m(Ve),i=m(Ev);this._dir?.change.pipe(He(this._destroyed)).subscribe(()=>{this._validateDrawers(),this.updateContentMargins()}),i.change().pipe(He(this._destroyed)).subscribe(()=>this.updateContentMargins()),!this._animationDisabled&&e.isBrowser&&this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._element.nativeElement.classList.add("mat-drawer-transition"),this._transitionsEnabled=!0},200)})}ngAfterContentInit(){this._allDrawers.changes.pipe(gi(this._allDrawers),He(this._destroyed)).subscribe(e=>{this._drawers.reset(e.filter(i=>!i._container||i._container===this)),this._drawers.notifyOnChanges()}),this._drawers.changes.pipe(gi(null)).subscribe(()=>{this._validateDrawers(),this._drawers.forEach(e=>{this._watchDrawerToggle(e),this._watchDrawerPosition(e),this._watchDrawerMode(e)}),(!this._drawers.length||this._isDrawerOpen(this._start)||this._isDrawerOpen(this._end))&&this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),this._ngZone.runOutsideAngular(()=>{this._doCheckSubject.pipe(Xa(10),He(this._destroyed)).subscribe(()=>this.updateContentMargins())})}ngOnDestroy(){this._contentMarginChanges.complete(),this._doCheckSubject.complete(),this._drawers.destroy(),this._destroyed.next(),this._destroyed.complete()}open(){this._drawers.forEach(e=>e.open())}close(){this._drawers.forEach(e=>e.close())}updateContentMargins(){let e=0,i=0;if(this._left&&this._left.opened){if(this._left.mode=="side")e+=this._left._getWidth();else if(this._left.mode=="push"){let r=this._left._getWidth();e+=r,i-=r}}if(this._right&&this._right.opened){if(this._right.mode=="side")i+=this._right._getWidth();else if(this._right.mode=="push"){let r=this._right._getWidth();i+=r,e-=r}}e=e||null,i=i||null,(e!==this._contentMargins.left||i!==this._contentMargins.right)&&(this._contentMargins={left:e,right:i},this._ngZone.run(()=>this._contentMarginChanges.next(this._contentMargins)))}ngDoCheck(){this._autosize&&this._isPushed()&&this._ngZone.runOutsideAngular(()=>this._doCheckSubject.next())}_watchDrawerToggle(e){e._animationStarted.pipe(He(this._drawers.changes)).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()}),e.mode!=="side"&&e.openedChange.pipe(He(this._drawers.changes)).subscribe(()=>this._setContainerClass(e.opened))}_watchDrawerPosition(e){e.onPositionChanged.pipe(He(this._drawers.changes)).subscribe(()=>{Fn({read:()=>this._validateDrawers()},{injector:this._injector})})}_watchDrawerMode(e){e._modeChanged.pipe(He(Br(this._drawers.changes,this._destroyed))).subscribe(()=>{this.updateContentMargins(),this._changeDetectorRef.markForCheck()})}_setContainerClass(e){let i=this._element.nativeElement.classList,r="mat-drawer-container-has-open";e?i.add(r):i.remove(r)}_validateDrawers(){this._start=this._end=null,this._drawers.forEach(e=>{e.position=="end"?(this._end!=null,this._end=e):(this._start!=null,this._start=e)}),this._right=this._left=null,this._dir&&this._dir.value==="rtl"?(this._left=this._end,this._right=this._start):(this._left=this._start,this._right=this._end)}_isPushed(){return this._isDrawerOpen(this._start)&&this._start.mode!="over"||this._isDrawerOpen(this._end)&&this._end.mode!="over"}_onBackdropClicked(){this.backdropClick.emit(),this._closeModalDrawersViaBackdrop()}_closeModalDrawersViaBackdrop(){[this._start,this._end].filter(e=>e&&!e.disableClose&&this._drawerHasBackdrop(e)).forEach(e=>e._closeViaBackdropClick())}_isShowingBackdrop(){return this._isDrawerOpen(this._start)&&this._drawerHasBackdrop(this._start)||this._isDrawerOpen(this._end)&&this._drawerHasBackdrop(this._end)}_isDrawerOpen(e){return e!=null&&e.opened}_drawerHasBackdrop(e){return this._backdropOverride==null?!!e&&e.mode!=="side":this._backdropOverride}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=[[["mat-drawer"],["mat-sidenav"]],[["mat-drawer-content"],["mat-sidenav-content"]],"*"],i=["mat-drawer, mat-sidenav","mat-drawer-content, mat-sidenav-content","*"];function r(a,s){if(a&1){let l=an();x(0,"div",1),se("click",function(){Wt(l);let d=Re();return qt(d._onBackdropClicked())}),S()}if(a&2){let l=Re();z("mat-drawer-shown",l._isShowingBackdrop())}}function o(a,s){a&1&&(x(0,"mat-drawer-content"),H(1,2),S())}return F({type:t,selectors:[["mat-drawer-container"]],contentQueries:function(s,l,c){if(s&1&&jt(c,Bl,5)(c,Nv,5),s&2){let d;X(d=J())&&(l._content=d.first),X(d=J())&&(l._allDrawers=d)}},viewQuery:function(s,l){if(s&1&&lt(Bl,5),s&2){let c;X(c=J())&&(l._userContent=c.first)}},hostAttrs:[1,"mat-drawer-container"],hostVars:2,hostBindings:function(s,l){s&2&&z("mat-drawer-container-explicit-backdrop",l._backdropOverride)},inputs:{autosize:"autosize",hasBackdrop:"hasBackdrop"},outputs:{backdropClick:"backdropClick"},exportAs:["matDrawerContainer"],features:[Fe([{provide:kv,useExisting:t}])],ngContentSelectors:i,decls:4,vars:2,consts:[[1,"mat-drawer-backdrop",3,"mat-drawer-shown"],[1,"mat-drawer-backdrop",3,"click"]],template:function(s,l){s&1&&(Oe(e),he(0,r,1,2,"div",0),H(1),H(2,1),he(3,o,2,0,"mat-drawer-content")),s&2&&(ge(l.hasBackdrop?0:-1),D(3),ge(l._content?-1:3))},dependencies:[Bl],styles:[`.mat-drawer-container {
  position: relative;
  z-index: 1;
  color: var(--%NS%mat-sidenav-content-text-color, var(--%NS%mat-sys-on-background));
  background-color: var(--%NS%mat-sidenav-content-background-color, var(--%NS%mat-sys-background));
  box-sizing: border-box;
  display: block;
  overflow: hidden;
}
.mat-drawer-container[fullscreen] {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-drawer-container[fullscreen].mat-drawer-container-has-open {
  overflow: hidden;
}
.mat-drawer-container.mat-drawer-container-explicit-backdrop .mat-drawer-side {
  z-index: 3;
}
.mat-drawer-container.ng-animate-disabled .mat-drawer-backdrop,
.mat-drawer-container.ng-animate-disabled .mat-drawer-content, .ng-animate-disabled .mat-drawer-container .mat-drawer-backdrop,
.ng-animate-disabled .mat-drawer-container .mat-drawer-content {
  transition: none;
}

.mat-drawer-backdrop {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  z-index: 3;
  visibility: hidden;
}
.mat-drawer-backdrop.mat-drawer-shown {
  visibility: visible;
  background-color: var(--%NS%mat-sidenav-scrim-color, color-mix(in srgb, var(--%NS%mat-sys-neutral-variant20) 40%, transparent));
}
.mat-drawer-transition .mat-drawer-backdrop {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: background-color, visibility;
}
@media (forced-colors: active) {
  .mat-drawer-backdrop {
    opacity: 0.5;
  }
}

.mat-drawer-content {
  position: relative;
  z-index: 1;
  display: block;
  height: 100%;
  overflow: auto;
}
.mat-drawer-content.mat-drawer-content-hidden {
  opacity: 0;
}
.mat-drawer-transition .mat-drawer-content {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: transform, margin-left, margin-right;
}

.mat-drawer {
  position: relative;
  z-index: 4;
  color: var(--%NS%mat-sidenav-container-text-color, var(--%NS%mat-sys-on-surface-variant));
  box-shadow: var(--%NS%mat-sidenav-container-elevation-shadow, none);
  background-color: var(--%NS%mat-sidenav-container-background-color, var(--%NS%mat-sys-surface));
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  width: var(--%NS%mat-sidenav-container-width, 360px);
  display: block;
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 3;
  outline: 0;
  box-sizing: border-box;
  overflow-y: auto;
  transform: translate3d(-100%, 0, 0);
}
@media (forced-colors: active) {
  .mat-drawer, [dir=rtl] .mat-drawer.mat-drawer-end {
    border-right: solid 1px currentColor;
  }
}
@media (forced-colors: active) {
  [dir=rtl] .mat-drawer, .mat-drawer.mat-drawer-end {
    border-left: solid 1px currentColor;
    border-right: none;
  }
}
.mat-drawer.mat-drawer-side {
  z-index: 2;
}
.mat-drawer.mat-drawer-end {
  right: 0;
  transform: translate3d(100%, 0, 0);
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
[dir=rtl] .mat-drawer {
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  transform: translate3d(100%, 0, 0);
}
[dir=rtl] .mat-drawer.mat-drawer-end {
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  left: 0;
  right: auto;
  transform: translate3d(-100%, 0, 0);
}
.mat-drawer-transition .mat-drawer {
  transition: transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) {
  visibility: hidden;
  box-shadow: none;
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) .mat-drawer-inner-container {
  display: none;
}
.mat-drawer.mat-drawer-opened.mat-drawer-opened {
  transform: none;
}

.mat-drawer-side {
  box-shadow: none;
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
}
.mat-drawer-side.mat-drawer-end {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side.mat-drawer-end {
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
  border-left: none;
}

.mat-drawer-inner-container {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.mat-sidenav-fixed {
  position: fixed;
}
`],encapsulation:2})})()}return t})(),Km=(()=>{class t extends Bl{static \u0275fac=(()=>{let e;return function(r){return(e||(e=st(t)))(r||t)}})();static \u0275cmp=(function(){let e=["*"];return F({type:t,selectors:[["mat-sidenav-content"]],hostAttrs:[1,"mat-drawer-content","mat-sidenav-content"],features:[Fe([{provide:Eo,useExisting:t},{provide:Bl,useExisting:t}]),_e],ngContentSelectors:e,decls:1,vars:0,template:function(r,o){r&1&&(Oe(),H(0))},encapsulation:2})})()}return t})(),Mv=(()=>{class t extends Nv{get fixedInViewport(){return this._fixedInViewport}set fixedInViewport(e){this._fixedInViewport=vt(e)}_fixedInViewport=!1;get fixedTopGap(){return this._fixedTopGap}set fixedTopGap(e){this._fixedTopGap=Nr(e)}_fixedTopGap=0;get fixedBottomGap(){return this._fixedBottomGap}set fixedBottomGap(e){this._fixedBottomGap=Nr(e)}_fixedBottomGap=0;static \u0275fac=(()=>{let e;return function(r){return(e||(e=st(t)))(r||t)}})();static \u0275cmp=(function(){let e=["*"];return F({type:t,selectors:[["mat-sidenav"]],hostAttrs:[1,"mat-drawer","mat-sidenav"],hostVars:16,hostBindings:function(r,o){r&2&&(Se("tabIndex",o.mode!=="side"?"-1":null)("align",null),ki("top",o.fixedInViewport?o.fixedTopGap:null,"px")("bottom",o.fixedInViewport?o.fixedBottomGap:null,"px"),z("mat-drawer-end",o.position==="end")("mat-drawer-over",o.mode==="over")("mat-drawer-push",o.mode==="push")("mat-drawer-side",o.mode==="side")("mat-sidenav-fixed",o.fixedInViewport))},inputs:{fixedInViewport:"fixedInViewport",fixedTopGap:"fixedTopGap",fixedBottomGap:"fixedBottomGap"},exportAs:["matSidenav"],features:[Fe([{provide:Nv,useExisting:t}]),_e],ngContentSelectors:e,decls:3,vars:0,consts:[["content",""],["cdkScrollable","",1,"mat-drawer-inner-container"]],template:function(r,o){r&1&&(Oe(),x(0,"div",1,0),H(2),S())},dependencies:[Eo],encapsulation:2})})()}return t})(),lN=(()=>{class t extends Iv{_allDrawers=void 0;_content=void 0;static \u0275fac=(()=>{let e;return function(r){return(e||(e=st(t)))(r||t)}})();static \u0275cmp=(function(){let e=[[["mat-drawer"],["mat-sidenav"]],[["mat-drawer-content"],["mat-sidenav-content"]],"*"],i=["mat-drawer, mat-sidenav","mat-drawer-content, mat-sidenav-content","*"];function r(a,s){if(a&1){let l=an();x(0,"div",1),se("click",function(){Wt(l);let d=Re();return qt(d._onBackdropClicked())}),S()}if(a&2){let l=Re();z("mat-drawer-shown",l._isShowingBackdrop())}}function o(a,s){a&1&&(x(0,"mat-sidenav-content"),H(1,2),S())}return F({type:t,selectors:[["mat-sidenav-container"]],contentQueries:function(s,l,c){if(s&1&&jt(c,Km,5)(c,Mv,5),s&2){let d;X(d=J())&&(l._content=d.first),X(d=J())&&(l._allDrawers=d)}},hostAttrs:[1,"mat-drawer-container","mat-sidenav-container"],hostVars:2,hostBindings:function(s,l){s&2&&z("mat-drawer-container-explicit-backdrop",l._backdropOverride)},exportAs:["matSidenavContainer"],features:[Fe([{provide:kv,useExisting:t},{provide:Iv,useExisting:t}]),_e],ngContentSelectors:i,decls:4,vars:2,consts:[[1,"mat-drawer-backdrop",3,"mat-drawer-shown"],[1,"mat-drawer-backdrop",3,"click"]],template:function(s,l){s&1&&(Oe(e),he(0,r,1,2,"div",0),H(1),H(2,1),he(3,o,2,0,"mat-sidenav-content")),s&2&&(ge(l.hasBackdrop?0:-1),D(3),ge(l._content?-1:3))},dependencies:[Km],styles:[`.mat-drawer-container {
  position: relative;
  z-index: 1;
  color: var(--%NS%mat-sidenav-content-text-color, var(--%NS%mat-sys-on-background));
  background-color: var(--%NS%mat-sidenav-content-background-color, var(--%NS%mat-sys-background));
  box-sizing: border-box;
  display: block;
  overflow: hidden;
}
.mat-drawer-container[fullscreen] {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
}
.mat-drawer-container[fullscreen].mat-drawer-container-has-open {
  overflow: hidden;
}
.mat-drawer-container.mat-drawer-container-explicit-backdrop .mat-drawer-side {
  z-index: 3;
}
.mat-drawer-container.ng-animate-disabled .mat-drawer-backdrop,
.mat-drawer-container.ng-animate-disabled .mat-drawer-content, .ng-animate-disabled .mat-drawer-container .mat-drawer-backdrop,
.ng-animate-disabled .mat-drawer-container .mat-drawer-content {
  transition: none;
}

.mat-drawer-backdrop {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  display: block;
  z-index: 3;
  visibility: hidden;
}
.mat-drawer-backdrop.mat-drawer-shown {
  visibility: visible;
  background-color: var(--%NS%mat-sidenav-scrim-color, color-mix(in srgb, var(--%NS%mat-sys-neutral-variant20) 40%, transparent));
}
.mat-drawer-transition .mat-drawer-backdrop {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: background-color, visibility;
}
@media (forced-colors: active) {
  .mat-drawer-backdrop {
    opacity: 0.5;
  }
}

.mat-drawer-content {
  position: relative;
  z-index: 1;
  display: block;
  height: 100%;
  overflow: auto;
}
.mat-drawer-content.mat-drawer-content-hidden {
  opacity: 0;
}
.mat-drawer-transition .mat-drawer-content {
  transition-duration: 400ms;
  transition-timing-function: cubic-bezier(0.25, 0.8, 0.25, 1);
  transition-property: transform, margin-left, margin-right;
}

.mat-drawer {
  position: relative;
  z-index: 4;
  color: var(--%NS%mat-sidenav-container-text-color, var(--%NS%mat-sys-on-surface-variant));
  box-shadow: var(--%NS%mat-sidenav-container-elevation-shadow, none);
  background-color: var(--%NS%mat-sidenav-container-background-color, var(--%NS%mat-sys-surface));
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  width: var(--%NS%mat-sidenav-container-width, 360px);
  display: block;
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 3;
  outline: 0;
  box-sizing: border-box;
  overflow-y: auto;
  transform: translate3d(-100%, 0, 0);
}
@media (forced-colors: active) {
  .mat-drawer, [dir=rtl] .mat-drawer.mat-drawer-end {
    border-right: solid 1px currentColor;
  }
}
@media (forced-colors: active) {
  [dir=rtl] .mat-drawer, .mat-drawer.mat-drawer-end {
    border-left: solid 1px currentColor;
    border-right: none;
  }
}
.mat-drawer.mat-drawer-side {
  z-index: 2;
}
.mat-drawer.mat-drawer-end {
  right: 0;
  transform: translate3d(100%, 0, 0);
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}
[dir=rtl] .mat-drawer {
  border-top-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-left-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  transform: translate3d(100%, 0, 0);
}
[dir=rtl] .mat-drawer.mat-drawer-end {
  border-top-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-bottom-right-radius: var(--%NS%mat-sidenav-container-shape, var(--%NS%mat-sys-corner-large));
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  left: 0;
  right: auto;
  transform: translate3d(-100%, 0, 0);
}
.mat-drawer-transition .mat-drawer {
  transition: transform 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) {
  visibility: hidden;
  box-shadow: none;
}
.mat-drawer:not(.mat-drawer-opened):not(.mat-drawer-animating) .mat-drawer-inner-container {
  display: none;
}
.mat-drawer.mat-drawer-opened.mat-drawer-opened {
  transform: none;
}

.mat-drawer-side {
  box-shadow: none;
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
}
.mat-drawer-side.mat-drawer-end {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side {
  border-left-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-left-width: 1px;
  border-left-style: solid;
  border-right: none;
}
[dir=rtl] .mat-drawer-side.mat-drawer-end {
  border-right-color: var(--%NS%mat-sidenav-container-divider-color, transparent);
  border-right-width: 1px;
  border-right-style: solid;
  border-left: none;
}

.mat-drawer-inner-container {
  width: 100%;
  height: 100%;
  overflow: auto;
}

.mat-sidenav-fixed {
  position: fixed;
}
`],encapsulation:2})})()}return t})(),cN=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=te({type:t});static \u0275inj=ee({imports:[Dv,dt,Dv]})}return t})();var S2=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=L({type:t,selectors:[["mat-toolbar-row"]],hostAttrs:[1,"mat-toolbar-row"],exportAs:["matToolbarRow"]})}return t})(),dN=(()=>{class t{_elementRef=m(K);_platform=m(Ve);_document=m(Z);color;_toolbarRows;ngAfterViewInit(){this._platform.isBrowser&&(this._checkToolbarMixedModes(),this._toolbarRows.changes.subscribe(()=>this._checkToolbarMixedModes()))}_checkToolbarMixedModes(){this._toolbarRows.length}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=(function(){let e=["*",[["mat-toolbar-row"]]];return F({type:t,selectors:[["mat-toolbar"]],contentQueries:function(o,a,s){if(o&1&&jt(s,S2,5),o&2){let l;X(l=J())&&(a._toolbarRows=l)}},hostAttrs:[1,"mat-toolbar"],hostVars:6,hostBindings:function(o,a){o&2&&(Mi(a.color?"mat-"+a.color:""),z("mat-toolbar-multiple-rows",a._toolbarRows.length>0)("mat-toolbar-single-row",a._toolbarRows.length===0))},inputs:{color:"color"},exportAs:["matToolbar"],ngContentSelectors:["*","mat-toolbar-row"],decls:2,vars:0,template:function(o,a){o&1&&(Oe(e),H(0),H(1,1))},styles:[`.mat-toolbar {
  background: var(--%NS%mat-toolbar-container-background-color, var(--%NS%mat-sys-surface));
  color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-toolbar, .mat-toolbar h1, .mat-toolbar h2, .mat-toolbar h3, .mat-toolbar h4, .mat-toolbar h5, .mat-toolbar h6 {
  font-family: var(--%NS%mat-toolbar-title-text-font, var(--%NS%mat-sys-title-large-font));
  font-size: var(--%NS%mat-toolbar-title-text-size, var(--%NS%mat-sys-title-large-size));
  line-height: var(--%NS%mat-toolbar-title-text-line-height, var(--%NS%mat-sys-title-large-line-height));
  font-weight: var(--%NS%mat-toolbar-title-text-weight, var(--%NS%mat-sys-title-large-weight));
  letter-spacing: var(--%NS%mat-toolbar-title-text-tracking, var(--%NS%mat-sys-title-large-tracking));
  margin: 0;
}
@media (forced-colors: active) {
  .mat-toolbar {
    outline: solid 1px;
  }
}
.mat-toolbar .mat-form-field-underline,
.mat-toolbar .mat-form-field-ripple,
.mat-toolbar .mat-focused .mat-form-field-ripple {
  background-color: currentColor;
}
.mat-toolbar .mat-form-field-label,
.mat-toolbar .mat-focused .mat-form-field-label,
.mat-toolbar .mat-select-value,
.mat-toolbar .mat-select-arrow,
.mat-toolbar .mat-form-field.mat-focused .mat-select-arrow {
  color: inherit;
}
.mat-toolbar .mat-input-element {
  caret-color: currentColor;
}
.mat-toolbar .mat-mdc-button-base.mat-mdc-button-base.mat-unthemed {
  --%NS%mat-button-text-label-text-color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
  --%NS%mat-button-outlined-label-text-color: var(--%NS%mat-toolbar-container-text-color, var(--%NS%mat-sys-on-surface));
}

.mat-toolbar-row, .mat-toolbar-single-row {
  display: flex;
  box-sizing: border-box;
  padding: 0 16px;
  width: 100%;
  flex-direction: row;
  align-items: center;
  white-space: nowrap;
  height: var(--%NS%mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-row, .mat-toolbar-single-row {
    height: var(--%NS%mat-toolbar-mobile-height, 56px);
  }
}

.mat-toolbar-multiple-rows {
  display: flex;
  box-sizing: border-box;
  flex-direction: column;
  width: 100%;
  min-height: var(--%NS%mat-toolbar-standard-height, 64px);
}
@media (max-width: 599px) {
  .mat-toolbar-multiple-rows {
    min-height: var(--%NS%mat-toolbar-mobile-height, 56px);
  }
}
`],encapsulation:2})})()}return t})();var uN=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=te({type:t});static \u0275inj=ee({imports:[dt]})}return t})();var Tv="Service workers are disabled or not supported by this browser",za=class{serviceWorker;worker;registration;events;constructor(n,e){if(this.serviceWorker=n,!n)this.worker=this.events=this.registration=new V(i=>i.error(new b(5601,!1)));else{let i=null,r=new k;this.worker=new V(c=>(i!==null&&c.next(i),r.subscribe(d=>c.next(d))));let o=()=>{let{controller:c}=n;c!==null&&(i=c,r.next(i))};n.addEventListener("controllerchange",o),o(),this.registration=this.worker.pipe(Ue(()=>n.getRegistration().then(c=>{if(!c)throw new b(5601,!1);return c})));let a=new k;this.events=a.asObservable();let s=c=>{let{data:d}=c;d?.type&&a.next(d)};n.addEventListener("message",s),e?.get(kt,null,{optional:!0})?.onDestroy(()=>{n.removeEventListener("controllerchange",o),n.removeEventListener("message",s)})}}postMessage(n,e){return new Promise(i=>{this.worker.pipe(et(1)).subscribe(r=>{r.postMessage(g({action:n},e)),i()})})}postMessageWithOperation(n,e,i){let r=this.waitForOperationCompleted(i),o=this.postMessage(n,e);return Promise.all([o,r]).then(([,a])=>a)}generateNonce(){return Math.round(Math.random()*1e7)}eventsOfType(n){let e;return typeof n=="string"?e=i=>i.type===n:e=i=>n.includes(i.type),this.events.pipe(xe(e))}nextEventOfType(n){return this.eventsOfType(n).pipe(et(1))}waitForOperationCompleted(n){return new Promise((e,i)=>{this.eventsOfType("OPERATION_COMPLETED").pipe(xe(r=>r.nonce===n),et(1),j(r=>{if(r.result!==void 0)return r.result;throw new Error(r.error)})).subscribe({next:e,error:i})})}get isEnabled(){return!!this.serviceWorker}},fN=(()=>{class t{sw;messages;notificationClicks;notificationCloses;pushSubscriptionChanges;subscription;get isEnabled(){return this.sw.isEnabled}pushManager=null;subscriptionChanges=new k;constructor(e){if(this.sw=e,!e.isEnabled){this.messages=mi,this.notificationClicks=mi,this.notificationCloses=mi,this.pushSubscriptionChanges=mi,this.subscription=mi;return}this.messages=this.sw.eventsOfType("PUSH").pipe(j(r=>r.data)),this.notificationClicks=this.sw.eventsOfType("NOTIFICATION_CLICK").pipe(j(r=>r.data)),this.notificationCloses=this.sw.eventsOfType("NOTIFICATION_CLOSE").pipe(j(r=>r.data)),this.pushSubscriptionChanges=this.sw.eventsOfType("PUSH_SUBSCRIPTION_CHANGE").pipe(j(r=>r.data)),this.pushManager=this.sw.registration.pipe(j(r=>r.pushManager));let i=this.pushManager.pipe(Ue(r=>r.getSubscription()));this.subscription=new V(r=>{let o=i.subscribe(r),a=this.subscriptionChanges.subscribe(r);return()=>{o.unsubscribe(),a.unsubscribe()}})}requestSubscription(e){if(!this.sw.isEnabled||this.pushManager===null)return Promise.reject(new Error(Tv));let i={userVisibleOnly:!0},r=this.decodeBase64(e.serverPublicKey.replace(/_/g,"/").replace(/-/g,"+")),o=new Uint8Array(new ArrayBuffer(r.length));for(let a=0;a<r.length;a++)o[a]=r.charCodeAt(a);return i.applicationServerKey=o,new Promise((a,s)=>{this.pushManager.pipe(Ue(l=>l.subscribe(i)),et(1)).subscribe({next:l=>{this.subscriptionChanges.next(l),a(l)},error:s})})}unsubscribe(){if(!this.sw.isEnabled)return Promise.reject(new Error(Tv));let e=i=>{if(i===null)throw new b(5602,!1);return i.unsubscribe().then(r=>{if(!r)throw new b(5603,!1);this.subscriptionChanges.next(null)})};return new Promise((i,r)=>{this.subscription.pipe(et(1),Ue(e)).subscribe({next:i,error:r})})}decodeBase64(e){return atob(e)}static \u0275fac=function(i){return new(i||t)(E(za))};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),Qm=(()=>{class t{sw;versionUpdates;unrecoverable;get isEnabled(){return this.sw.isEnabled}ongoingCheckForUpdate=null;constructor(e){if(this.sw=e,!e.isEnabled){this.versionUpdates=mi,this.unrecoverable=mi;return}this.versionUpdates=this.sw.eventsOfType(["VERSION_DETECTED","VERSION_INSTALLATION_FAILED","VERSION_READY","NO_NEW_VERSION_DETECTED"]),this.unrecoverable=this.sw.eventsOfType("UNRECOVERABLE_STATE")}checkForUpdate(){if(!this.sw.isEnabled)return Promise.reject(new Error(Tv));if(this.ongoingCheckForUpdate)return this.ongoingCheckForUpdate;let e=this.sw.generateNonce();return this.ongoingCheckForUpdate=this.sw.postMessageWithOperation("CHECK_FOR_UPDATES",{nonce:e},e).finally(()=>{this.ongoingCheckForUpdate=null}),this.ongoingCheckForUpdate}activateUpdate(){if(!this.sw.isEnabled)return Promise.reject(new b(5601,!1));let e=this.sw.generateNonce();return this.sw.postMessageWithOperation("ACTIVATE_UPDATE",{nonce:e},e)}static \u0275fac=function(i){return new(i||t)(E(za))};static \u0275prov=O({token:t,factory:t.\u0275fac})}return t})(),pN=new y("");function C2(){let t=m(zl);if(!("serviceWorker"in navigator&&t.enabled!==!1))return;let n=m(pN),e=m(I),i=m(kt);e.runOutsideAngular(()=>{let r=navigator.serviceWorker,o=()=>r.controller?.postMessage({action:"INITIALIZE"});r.addEventListener("controllerchange",o),i.onDestroy(()=>{r.removeEventListener("controllerchange",o)})}),e.runOutsideAngular(()=>{let r,{registrationStrategy:o}=t;if(typeof o=="function")r=new Promise(a=>o().subscribe(()=>a()));else{let[a,...s]=(o||"registerWhenStable:30000").split(":");switch(a){case"registerImmediately":r=Promise.resolve();break;case"registerWithDelay":r=mN(+s[0]||0);break;case"registerWhenStable":r=Promise.race([i.whenStable(),mN(+s[0])]);break;default:throw new b(5600,!1)}}r.then(()=>{i.destroyed||navigator.serviceWorker.register(n,{scope:t.scope,updateViaCache:t.updateViaCache,type:t.type}).catch(a=>console.error($t(5604,!1)))})})}function mN(t){return new Promise(n=>setTimeout(n,t))}function E2(){let t=m(zl),n=m(fe),e=!0;return new za(e&&t.enabled!==!1?navigator.serviceWorker:void 0,n)}var zl=class{enabled;updateViaCache;type;scope;registrationStrategy};function D2(t,n={}){return En([fN,Qm,{provide:pN,useValue:t},{provide:zl,useValue:n},{provide:za,useFactory:E2},la(C2)])}var hN=(()=>{class t{static register(e,i={}){return{ngModule:t,providers:[D2(e,i)]}}static \u0275fac=function(i){return new(i||t)};static \u0275mod=te({type:t});static \u0275inj=ee({providers:[fN,Qm]})}return t})();var gN=(()=>{class t{constructor(){this.updates=m(Qm)}checkForUpdates(){this.updates.isEnabled&&(this.updateSubscription=Za(360*60).subscribe(()=>this.updates.checkForUpdate()),this.availableSubscription=this.updates.versionUpdates.subscribe(()=>{this.updates.activateUpdate().then(()=>document.location.reload())}))}ngOnDestroy(){this.updateSubscription?.unsubscribe(),this.updateSubscription=null,this.availableSubscription?.unsubscribe(),this.availableSubscription=null}static{this.\u0275fac=function(i){return new(i||t)}}static{this.\u0275prov=O({token:t,factory:t.\u0275fac,providedIn:"root"})}}return t})();var bN=(()=>{class t{constructor(){this.serviceWorker=m(gN);let e=m(Ge),i=m(Nl);this.mobileQuery=i.matchMedia("(max-width: 600px)"),this.mobileQueryListener=()=>e.detectChanges(),this.mobileQuery.addListener(this.mobileQueryListener),this.serviceWorker.checkForUpdates()}ngOnDestroy(){this.mobileQuery.removeListener(this.mobileQueryListener),this.serviceWorker.ngOnDestroy()}static{this.\u0275fac=function(i){return new(i||t)}}static{this.\u0275cmp=F({type:t,selectors:[["app-root"]],decls:19,vars:6,consts:[["snav",""],[1,"app-container"],["color","primary",1,"toolbar"],["mat-icon-button","",3,"click"],[1,"app-name"],[1,"sidenav-container"],["opened","true","fixedTopGap","56",3,"mode","fixedInViewport"],["mat-list-item","","routerLink","multiplication"],["mat-list-item","","routerLink","multiplication-facts"],["mat-list-item","","routerLink","three-digit-subtraction"]],template:function(i,r){if(i&1){let o=an();x(0,"div",1)(1,"mat-toolbar",2)(2,"button",3),se("click",function(){Wt(o);let s=sn(9);return qt(s.toggle())}),x(3,"mat-icon"),be(4,"menu"),S()(),x(5,"h1",4),be(6,"Math Boxes"),S()(),x(7,"mat-sidenav-container",5)(8,"mat-sidenav",6,0)(10,"mat-nav-list")(11,"a",7),be(12,"Multiplication"),S(),x(13,"a",8),be(14,"Multiplication Facts"),S(),x(15,"a",9),be(16,"Three Digit Subtraction"),S()()(),x(17,"mat-sidenav-content"),Le(18,"router-outlet"),S()()()}i&2&&(z("is-mobile",r.mobileQuery.matches),D(7),ki("margin-top",r.mobileQuery.matches?56:0,"px"),D(),Ne("mode",r.mobileQuery.matches?"over":"side")("fixedInViewport",r.mobileQuery.matches))},dependencies:[dN,$b,Sv,lN,Mv,iN,nN,Hu,Km,ul],styles:[`.app-container{display:flex;flex-direction:column;position:absolute;inset:0}.is-mobile .toolbar{position:fixed;z-index:2}h1.app-name{margin-left:8px}.sidenav-container{flex:1}.is-mobile .sidenav-container{flex:1 0 auto}.math-problem{margin:1em}
`],encapsulation:2,changeDetection:1})}}return t})();tu.production&&void 0;Ng(bN,{providers:[N0(),jc(Ys,GE,GD,om,FE,zE,JD,ME,rN,cN,gE,uN,hN.register("ngsw-worker.js",{enabled:tu.production,registrationStrategy:"registerWhenStable:30000"})),{provide:ua,useValue:tu.baseHref}]}).catch(t=>console.error(t));
