(()=>{"use strict";const e={n:t=>{const s=t&&t.__esModule?()=>t.default:()=>t;return e.d(s,{a:s}),s},d:(t,s)=>{for(var n in s)e.o(s,n)&&!e.o(t,n)&&Object.defineProperty(t,n,{enumerable:!0,get:s[n]})},o:(e,t)=>Object.hasOwn(e,t)},t=window.wp.domReady;var s=e.n(t);let n=0;function o(e,t,s,n=""){const o=e.createElement(t);return Object.entries(s).forEach(([e,t])=>o.setAttribute(e,t)),n&&(o.textContent=n),o}function a(e,t,s,a,r,l=!1){const c=e.document||document,i="sugarcommerce-dialog-"+ ++n,d=c.activeElement,u=o(c,"dialog",{class:["sugarcommerce-dialog",e.className||""].join(" ").trim(),role:t.length?"dialog":"alertdialog","aria-labelledby":i+"-title"}),p=o(c,"form",{method:"dialog",class:"sugarcommerce-dialog__form"}),m=o(c,"div",{class:"sugarcommerce-dialog__actions"}),f=o(c,"button",{type:"button",class:"button sugarcommerce-dialog__cancel"},e.cancel||"Cancel"),g=o(c,"button",{type:"submit",class:"button sugarcommerce-dialog__accept "+(e.danger?"is-destructive":"button-primary")},e.accept||"OK");return p.append(o(c,"h2",{class:"sugarcommerce-dialog__title",id:i+"-title"},e.title||"")),e.text&&(p.append(o(c,"p",{class:"sugarcommerce-dialog__text",id:i+"-text"},e.text)),u.setAttribute("aria-describedby",i+"-text")),p.append(...t),l?m.append(g):m.append(f,g),p.append(m),u.append(p),c.body.append(u),new Promise(t=>{let n=!1;const o=e=>{n||(n=!0,u.open&&"function"==typeof u.close&&u.close(),u.remove(),d&&"function"==typeof d.focus&&d.isConnected&&d.focus(),t(e))};p.addEventListener("submit",e=>{e.preventDefault(),("function"!=typeof p.reportValidity||p.reportValidity())&&o(s())}),f.addEventListener("click",()=>o(a)),u.addEventListener("cancel",e=>{e.preventDefault(),o(a)}),u.addEventListener("keydown",e=>{"Escape"===e.key&&(e.preventDefault(),o(a))}),"function"==typeof u.showModal?u.showModal():u.setAttribute("open",""),(r||(e.danger&&!l?f:g)).focus()})}function r(e){return a(e,[],()=>!0,!1,null)}const l=window.wp.apiFetch;var c=e.n(l);const i="SugarCommerceStorageBrowser",d=(u=document.currentScript)&&u.id?u.id.replace(/-js$/,""):"";var u;function p(e=d){const t=window[i]=window[i]||{};return t[e]=t[e]||{}}function m(){return p().global||{}}function f(){return p().browser||{}}function g(e,t){const s=((f().i18n||{})[e]||{})[t];return"string"==typeof s?s:""}const h={connectionTest:{method:"GET",path:"/connection"},connectionCheck:{method:"GET",path:"/connection/check"},clearCache:{method:"DELETE",path:"/cache"},listBuckets:{method:"GET",path:"/buckets"},bucketDetails:{method:"GET",path:"/buckets/{bucket}"},browse:{method:"GET",path:"/buckets/{bucket}/browse"},listObjects:{method:"GET",path:"/buckets/{bucket}/objects"},deleteObject:{method:"DELETE",path:"/buckets/{bucket}/objects"},renameObject:{method:"PATCH",path:"/buckets/{bucket}/objects"},moveObject:{method:"POST",path:"/buckets/{bucket}/objects/move"},objectReferences:{method:"GET",path:"/buckets/{bucket}/objects/references"},downloadUrl:{method:"POST",path:"/buckets/{bucket}/objects/download-url"},uploadUrl:{method:"POST",path:"/buckets/{bucket}/objects/upload-url"},listFolders:{method:"GET",path:"/buckets/{bucket}/folders"},createFolder:{method:"POST",path:"/buckets/{bucket}/folders"},deleteFolder:{method:"DELETE",path:"/buckets/{bucket}/folders"},setupCors:{method:"PUT",path:"/buckets/{bucket}/cors"},deleteCors:{method:"DELETE",path:"/buckets/{bucket}/cors"},startUpload:{method:"POST",path:"/buckets/{bucket}/uploads"},uploadStatus:{method:"GET",path:"/buckets/{bucket}/uploads/{id}"},signParts:{method:"POST",path:"/buckets/{bucket}/uploads/{id}/parts"},completeUpload:{method:"POST",path:"/buckets/{bucket}/uploads/{id}/complete"},abortUpload:{method:"DELETE",path:"/buckets/{bucket}/uploads/{id}"}};function b(e,t={},s={}){const n=h[e];if(!n)return Promise.reject(new Error(`Unknown route: ${e}`));const o=m(),a=s.base||o.restUrl||"",r=s.nonce||o.restNonce||"",{method:l,path:i,body:d}=function(e,t={}){const s={...t};let n=e.path.replace(/\{(\w+)}/g,(e,t)=>{const n=s[t];return delete s[t],encodeURIComponent(n??"")});if("GET"===e.method||"DELETE"===e.method){const t=new URLSearchParams;Object.keys(s).forEach(e=>{void 0!==s[e]&&null!==s[e]&&t.append(e,String(s[e]))});const o=t.toString();return o&&(n+=(n.includes("?")?"&":"?")+o),{method:e.method,path:n,body:void 0}}return{method:e.method,path:n,body:s}}(n,t);return c()({url:a+i,method:l,data:d,headers:r?{"X-WP-Nonce":r}:{}}).then(e=>e||{},e=>Promise.reject(function(e){const t=e&&"object"==typeof e?e:{},s=new Error(t.message&&"fetch_error"!==t.code?t.message:g("upload","networkError")||"Network error occurred");return s.code=t.code||"",s.data=t.data||{},s.status="fetch_error"===t.code?0:Number(s.data.status||0),s}(e)))}const y=(e,t=document)=>t.querySelector(e),v=(e,t=document)=>Array.from(t.querySelectorAll(e));function k(e,t,s,n){const o=t=>{const o=t.target instanceof window.Element?t.target.closest(s):null;o&&e.contains(o)&&n(t,o)};return e.addEventListener(t,o),()=>e.removeEventListener(t,o)}class w{constructor(e){this.markup=String(e??"")}toString(){return this.markup}}const x=e=>new w(e);function _(e,...t){const s=e=>e instanceof w?e.markup:Array.isArray(e)?e.map(s).join(""):!1===e||null==e?"":function(e){return String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}(e);return new w(e.reduce((e,n,o)=>e+n+(o<t.length?s(t[o]):""),""))}function S(e){const t=document.createElement("template");return t.innerHTML=String(e).trim(),t.content.firstElementChild}function E(e){const t=f().icons||{};return x("string"==typeof t[e]?t[e]:"")}function $(e,t=300,s=!1){return new Promise(n=>{e?(e.style.transition=`opacity ${t}ms`,e.style.opacity="0",setTimeout(()=>{s?e.remove():(e.hidden=!0,e.style.opacity=""),n()},t)):n()})}function C(e,t=""){return!(!e||e.disabled||e.getAttribute("aria-busy")||(void 0===e.dataset.s3Label&&(e.dataset.s3Label=e.textContent),t&&(e.textContent=t),e.disabled=!0,e.classList.add("updating-message"),e.setAttribute("aria-busy","true"),0))}function L(e){e&&(void 0!==e.dataset.s3Label&&(e.textContent=e.dataset.s3Label,delete e.dataset.s3Label),e.disabled=!1,e.classList.remove("updating-message"),e.removeAttribute("aria-busy"))}function T(e){if(!e)return"0 Bytes";const t=["Bytes","KB","MB","GB","TB"],s=Math.min(t.length-1,Math.floor(Math.log(e)/Math.log(1024)));return`${parseFloat((e/Math.pow(1024,s)).toFixed(2))} ${t[s]}`}function A(e=1500){setTimeout(()=>window.location.reload(),e)}function M(e,t="info"){v(".s3-notification").forEach(e=>e.remove());const s=y(".s3-browser-container");if(!s)return;const n=document.createElement("div");n.className=`s3-notification s3-notification-${t}`,n.setAttribute("role","error"===t?"alert":"status"),n.textContent=e??"",s.prepend(n),n.scrollIntoView?.({block:"nearest",behavior:"smooth"}),setTimeout(()=>$(n,300,!0),5e3)}const D=window.wp.i18n,F='a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',q=new Map;function P(e){const t=q.get(e);return t?(q.delete(e),document.removeEventListener("keydown",t.onKey,!0),t.opener&&t.opener.isConnected&&t.opener.focus(),$(t.overlay,200,!0)):Promise.resolve()}function j({id:e,title:t,content:s,buttons:n=[]}){document.getElementById(e)?.remove();const o=`${e}-title`,a=S(_`
		<div id="${e}" class="s3-modal-overlay">
			<div
				class="s3-modal"
				role="dialog"
				aria-modal="true"
				aria-labelledby="${o}"
			>
				<div class="s3-modal-header">
					<h2 id="${o}">${t}</h2>
					<button
						type="button"
						class="s3-modal-close"
						aria-label="${(0,D.__)("Close","sugarcommerce")}"
					>
						${E("close").markup?E("close"):x("&times;")}
					</button>
				</div>
				<div class="s3-modal-body">
					<div class="s3-modal-error" role="alert" hidden></div>
					${s}
					<div class="s3-modal-loading" hidden>
						<span class="spinner is-active"></span
						><span class="loading-text"></span>
					</div>
				</div>
				<div class="s3-modal-footer">
					${n.map(e=>_`<button
								type="button"
								class="button ${e.classes||"button-secondary"}"
								data-action="${e.action}"
							>
								${e.text}
							</button>`)}
				</div>
			</div>
		</div>
	`),r=a.querySelector(".s3-modal");document.body.append(a);const l=a.ownerDocument.activeElement;a.addEventListener("click",t=>{if(t.target===a||t.target.closest(".s3-modal-close"))return void P(e);const s=t.target.closest("button[data-action]"),o=s&&n.find(e=>e.action===s.dataset.action);o&&o.callback&&!s.disabled&&o.callback(a)});const c=t=>{if(a.isConnected)return"Escape"===t.key?(t.preventDefault(),void P(e)):void function(e,t){const s=Array.from(t.querySelectorAll(F)).filter(e=>!e.hidden&&null!==e.offsetParent);if("Tab"!==e.key||!s.length)return;const n=s[0],o=s[s.length-1],a=t.ownerDocument.activeElement;!e.shiftKey||a!==n&&t.contains(a)?e.shiftKey||a!==o||(e.preventDefault(),n.focus()):(e.preventDefault(),o.focus())}(t,r)};document.addEventListener("keydown",c,!0),q.set(e,{overlay:a,onKey:c,opener:l});const i=r.querySelector(".s3-modal-body").querySelector(F)||r.querySelector(".s3-modal-footer button");return i?.focus(),a}function O(e,t,s=""){const n=document.getElementById(e);if(!n)return;const o=n.querySelector(".s3-modal-loading");o.querySelector(".loading-text").textContent=s||g("loading","loadingText"),o.hidden=!t,n.querySelectorAll(".s3-modal-footer button").forEach(e=>{e.disabled=t}),t&&(n.querySelector(".s3-modal-error").hidden=!0)}function U(e,t){const s=document.getElementById(e);if(!s)return;const n=s.querySelector(".s3-modal-error");n.textContent=t,n.hidden=!1,O(e,!1)}function B(e){I(!0),document.body.append(S(_`
			<div class="s3-progress-overlay" role="status" aria-live="polite">
				<div class="s3-progress-modal">
					<div class="s3-progress-content">
						<div class="spinner is-active"></div>
						<div class="s3-progress-message">${e}</div>
					</div>
				</div>
			</div>
		`))}function I(e=!1){document.querySelectorAll(".s3-progress-overlay").forEach(t=>{e?t.remove():$(t,200,!0)})}const z=()=>_`<span class="s3-status-success"
		>&#10003; ${(0,D.__)("Yes","sugarcommerce")}</span
	>`,R=()=>_`<span class="s3-status-error"
		>&#10007; ${(0,D.__)("No","sugarcommerce")}</span
	>`,N=(e,t)=>_`<tr>
		<td><strong>${e}</strong></td>
		<td>${t}</td>
	</tr>`,H=(e,t)=>_`<div class="s3-details-section">
		<h4>${e}</h4>
		<table class="s3-details-table">
			${t}
		</table>
	</div>`;function G(e){const t=e.basic||{},s=e.cors||null,n=s&&s.analysis?s.analysis:null,o=e.permissions||null,a=n&&n.recommendations||[],r=n&&n.security_warnings||[];return _`
		<div class="s3-bucket-details-content">
			${H((0,D.__)("Bucket Information","sugarcommerce"),[N((0,D.__)("Bucket Name","sugarcommerce"),_`<code>${e.bucket}</code>`),t.region&&N((0,D.__)("Region","sugarcommerce"),t.region),t.created&&N((0,D.__)("Created","sugarcommerce"),t.created),N((0,D.__)("Provider","sugarcommerce"),e.providerName)])}
			${s&&H((0,D.__)("Upload Capability","sugarcommerce"),[N((0,D.__)("Upload Ready","sugarcommerce"),s.upload_ready?z():R()),N((0,D.__)("Current Domain","sugarcommerce"),s.current_origin),s.details&&_`<tr>
							<td colspan="2">
								<small>${s.details}</small>
							</td>
						</tr>`])}
			${n&&H((0,D.__)("CORS Configuration","sugarcommerce"),[N((0,D.__)("Has CORS","sugarcommerce"),n.has_cors?(0,D.__)("Yes","sugarcommerce"):(0,D.__)("No","sugarcommerce")),n.has_cors&&N((0,D.__)("Rules","sugarcommerce"),n.rules_count||0),n.has_cors&&r.length>0&&N((0,D.__)("Security Warnings","sugarcommerce"),_`<span class="s3-status-warning"
								>${r.length}</span
							>`)])}
			${o&&H((0,D.__)("Permissions","sugarcommerce"),[N((0,D.__)("Read Access","sugarcommerce"),o.read?z():R()),N((0,D.__)("Write Access","sugarcommerce"),o.write?z():R()),N((0,D.__)("Delete Access","sugarcommerce"),o.delete?z():R())])}
			${a.length>0&&_`<div class="s3-details-section">
					<h4>${(0,D.__)("Recommendations","sugarcommerce")}</h4>
					<ul class="s3-recommendations-list">
						${a.map(e=>_`<li>${e}</li>`)}
					</ul>
				</div>`}
		</div>
	`}function W(e){return _`
		<div class="s3-details-content">
			${H((0,D.__)("Basic Information","sugarcommerce"),[N((0,D.__)("Filename","sugarcommerce"),e.filename),N((0,D.__)("Object Key","sugarcommerce"),_`<code>${e.key}</code>`),N((0,D.__)("Size","sugarcommerce"),e.sizeFormatted),N((0,D.__)("Last Modified","sugarcommerce"),e.modifiedFormatted),N((0,D.__)("MIME Type","sugarcommerce"),e.mimeType),N((0,D.__)("Category","sugarcommerce"),e.category)])}
			${H((0,D.__)("Storage Information","sugarcommerce"),[N((0,D.__)("Storage Class","sugarcommerce"),e.storageClass),N((0,D.__)("ETag","sugarcommerce"),_`<code>${e.etag}</code>`),N((0,D.__)("Upload Type","sugarcommerce"),e.isMultipart?_`${(0,D.__)("Multipart","sugarcommerce")}${e.partCount?` (${e.partCount})`:""}`:(0,D.__)("Single part","sugarcommerce"))])}
		</div>
	`}function K(e,t,s){const n=e=>g("buckets",e),o="s3BucketDetailsModal";B(n("loadingDetails")),b("bucketDetails",{bucket:e,provider:t||m().providerId,current_origin:window.location.origin}).then(t=>{I(!0);const a=t.cors||{},l=e=>()=>P(o).then(e),c=[{text:n("browseBucket"),action:"browse",classes:"button-primary",callback:l(()=>s(e))}];a.analysis&&a.analysis.has_cors&&c.push({text:n("revokeCorsRules"),action:"revoke_cors",classes:"button-secondary button-destructive",callback:l(()=>async function(e){const t=e=>g("buckets",e);await r({title:t("revokeTitle").replace("{bucket}",e),text:t("revokeText"),accept:t("revokeAccept"),cancel:g("ui","cancel"),danger:!0})&&(B(t("revokingCors")),b("deleteCors",{bucket:e}).then(()=>{I(),M(t("revokeSuccess").replace("{bucket}",e),"success"),A(2e3)}).catch(e=>{I(),M(t("revokeError").replace("{message}",e.message),"error")}))}(e))}),a.upload_ready||c.push({text:g("cors","corsSetup"),action:"setup_cors",classes:"button-primary",callback:l(()=>async function(e){const t=e=>g("buckets",e);await r({title:t("corsSetupTitle").replace("{bucket}",e),text:t("corsSetupText").replace("{origin}",window.location.origin),accept:t("corsSetupAccept"),cancel:g("ui","cancel")})&&(B(t("settingUpCors")),b("setupCors",{bucket:e,origin:window.location.origin}).then(s=>{I(),M(s.message||t("corsSetupSuccess").replace("{bucket}",e),"success"),A(2e3)}).catch(s=>{I(),M(t("corsSetupError").replace("{message}",s.message),"error"),setTimeout(()=>function(e,t){const s=e=>g("buckets",e),n=m(),o=function(e,t,s){const n=["Content-Type","Content-Length"],o=e=>JSON.stringify(e,null,2),a=e=>Object.prototype.hasOwnProperty.call(s,e)?s[e]:s.default||"";switch(e){case"aws":return{where:a("aws"),rule:o([{ID:"UploadFromBrowser",AllowedOrigins:[t],AllowedMethods:["PUT"],AllowedHeaders:n,ExposeHeaders:[],MaxAgeSeconds:3600}])};case"r2":return{where:a("r2"),rule:o([{AllowedOrigins:[t],AllowedMethods:["PUT"],AllowedHeaders:n,MaxAgeSeconds:3600}])};case"backblaze":return{where:a("backblaze"),rule:o([{corsRuleName:"uploadFromBrowser",allowedOrigins:[t],allowedOperations:["s3_put"],allowedHeaders:["content-type","content-length"],exposeHeaders:[],maxAgeSeconds:3600}])};case"gcs":return{where:a("gcs"),rule:o([{origin:[t],method:["PUT"],responseHeader:n,maxAgeSeconds:3600}])};case"digitalocean":return{where:a("digitalocean"),rule:[`Origin: ${t}`,"Allowed Methods: PUT",`Allowed Headers: ${n.join(", ")}`,"Access Control Max Age: 3600"].join("\n")};default:return{where:a("default"),rule:o({CORSRules:[{ID:"UploadFromBrowser",AllowedOrigins:[t],AllowedMethods:["PUT"],AllowedHeaders:n,MaxAgeSeconds:3600}]})}}}(n.providerType,window.location.origin,{aws:s("corsWhereAws"),r2:s("corsWhereR2"),backblaze:s("corsWhereBackblaze"),gcs:s("corsWhereGcs"),digitalocean:s("corsWhereDigitalocean"),default:s("corsWhereDefault")});j({id:"s3CORSManualSetupModal",title:s("manualCorsSetup"),content:_`
			<div class="s3-cors-setup-content">
				<p>
					<strong>${s("autoSetupFailed")}</strong> ${s("manualSetupInstruction").replace("{provider}",n.providerName||s("s3CompatibleProvider"))}
				</p>
				${t&&_`<p class="s3-cors-setup-reason"><code>${t}</code></p>`}
				<div class="s3-cors-setup-details">
					<h4>${s("requiredCorsConfig")}</h4>
					<p>${o.where.replace("{bucket}",e)}</p>
					<textarea
						readonly
						rows="10"
						class="s3-cors-config-textarea"
					>
${o.rule}</textarea>
				</div>
				<div class="s3-cors-setup-details">
					<h4>${s("whatRuleDoes")}</h4>
					<ul class="s3-cors-rule-list">
						<li>
							<strong>${s("putMethodOnly")}</strong>
							${s("putMethodDesc")}
						</li>
						<li>
							<strong>${s("minimalHeaders")}</strong>
							${s("minimalHeadersDesc")}
						</li>
						<li>
							<strong>${s("singleOrigin")}</strong>
							${s("singleOriginDesc")}
						</li>
						<li>
							<strong>${s("oneHourCache")}</strong>
							${s("oneHourCacheDesc")}
						</li>
					</ul>
				</div>
				<div class="s3-cors-setup-warning">
					<p>
						<strong>${s("note")}</strong>
						${s("configOptimized")}
					</p>
				</div>
			</div>
		`,buttons:[{text:g("ui","close"),action:"close",callback:()=>P("s3CORSManualSetupModal")},{text:s("refreshPage"),action:"refresh",classes:"button-primary",callback:()=>window.location.reload()}]})}(e,s.message),1e3)}))}(e))}),c.push({text:g("ui","close"),action:"close",callback:()=>P(o)}),j({id:o,title:n("detailsTitle").replace("{bucket}",e),content:G({...t,bucket:e,providerName:m().providerName||""}),buttons:c})}).catch(e=>{I(),M(n("loadDetailsError").replace("{message}",e.message),"error")})}function V(e){const t=String(e??"");if(window.navigator.clipboard&&window.isSecureContext)return window.navigator.clipboard.writeText(t).then(()=>!0,()=>!1);const s=document.createElement("textarea");let n=!1;s.value=t,s.setAttribute("readonly",""),s.style.position="fixed",s.style.opacity="0",document.body.append(s),s.select();try{n=document.execCommand("copy")}catch{n=!1}return s.remove(),Promise.resolve(n)}const X=(e,t,s=!1)=>_`
	<li
		class="s3-folder-node${s?" is-root":""}"
		data-prefix="${e}"
		role="none"
	>
		<div
			class="s3-folder-row"
			role="treeitem"
			tabindex="${s?0:-1}"
			aria-expanded="false"
			aria-selected="false"
		>
			<span class="s3-folder-toggle" aria-hidden="true"></span>
			${E(s?"bucket":"folder")}
			<span class="s3-folder-label">${t}</span>
		</div>
		<ul class="s3-folder-children" role="group" hidden></ul>
	</li>
`;const Y=e=>({filename:e.dataset.filename||"",bucket:e.dataset.bucket||"",key:e.dataset.key||"",prefix:e.dataset.prefix||""});function J(e){if(e.dataset.s3Fetching)return;e.dataset.s3Fetching="1";const t=window.open("","_blank");b("downloadUrl",{bucket:e.dataset.bucket,key:e.dataset.key}).then(e=>{t?t.location=e.url:window.location=e.url}).catch(e=>{t?.close(),M(e.message,"error")}).finally(()=>{delete e.dataset.s3Fetching})}function Z(e){const t=Y(e);b("objectReferences",{bucket:t.bucket,key:t.key}).then(e=>e.references||[],()=>[]).then(e=>r(function(e,t){const s=[g("files","deleteText")];return t.length&&s.unshift(((e,t,s,n)=>[(1===e.length?t:s).replace("%d",String(e.length)),n.replace("{products}",e.map(e=>e.label).join(", "))].join(" "))(t,g("files","deleteBreaksOne"),g("files","deleteBreaksMany"),g("files","deleteSoldIn"))),{title:g("files","deleteTitle").replace("{filename}",e.filename),text:s.join(" "),accept:g("files","deleteAccept"),cancel:g("ui","cancel"),danger:!0}}(t,e))).then(s=>{s&&(C(e,g("ui","deleting")),b("deleteObject",{bucket:t.bucket,key:t.key}).then(t=>{M(t.message||g("files","deleteSuccess"),"success"),$(e.closest("tr")).then(()=>A(500))}).catch(t=>{M(t.message,"error"),L(e)}))})}function Q(e){const t=e.closest("tr"),s=t?.querySelector("[data-size-bytes]")||t?.querySelector("[data-key]");if(!s)return void M("Could not find file data","error");const n=s.dataset,o=t.querySelector("[data-bucket]")?.dataset.bucket||m().defaultBucket||"",a={filename:n.filename,key:n.key,sizeBytes:n.sizeBytes,sizeFormatted:n.sizeFormatted,modified:n.modified,modifiedFormatted:n.modifiedFormatted,etag:n.etag,md5:n.md5,isMultipart:"true"===n.isMultipart,storageClass:n.storageClass,mimeType:n.mimeType,category:n.category,partCount:n.partCount||null};j({id:"s3DetailsModal",title:g("fileDetails","title"),content:W(a),buttons:[{text:g("ui","cancel"),action:"close",callback:()=>P("s3DetailsModal")},{text:g("copyLink","copyLink"),action:"copy_link",classes:"button-primary",callback:()=>P("s3DetailsModal").then(()=>ee({filename:a.filename,bucket:o,key:a.key}))}]})}function ee(e){const t="s3CopyLinkModal";j({id:t,title:g("copyLink","copyLink"),content:_`
			<div class="s3-modal-field">
				<label for="s3ExpiresInput"
					>${g("copyLink","linkDuration")}</label
				>
				<input
					type="number"
					id="s3ExpiresInput"
					min="1"
					max="10080"
					value="60"
				/>
				<p class="description">
					${g("copyLink","linkDurationHelp")}
				</p>
			</div>
			<div class="s3-modal-field">
				<label for="s3GeneratedUrl"
					>${g("copyLink","generatedLink")}</label
				>
				<textarea
					id="s3GeneratedUrl"
					rows="4"
					readonly
					placeholder="${g("copyLink","generateLinkFirst")}"
				></textarea>
				<p class="description s3-generated-note"></p>
			</div>
		`,buttons:[{text:g("ui","cancel"),action:"cancel",callback:()=>P(t)},{text:g("copyLink","generateLink"),action:"generate",classes:"button-primary",callback:()=>{const s=document.getElementById("s3ExpiresInput"),n=parseInt(s.value,10)||60;n<1||n>10080?U(t,g("copyLink","invalidDuration")):(O(t,!0,g("copyLink","generatingLink")),b("downloadUrl",{bucket:e.bucket,key:e.key,expires_minutes:n}).then(e=>{const s=document.getElementById("s3GeneratedUrl"),n=new Date(1e3*e.expires_at),o=document.querySelector(`#${t} .s3-generated-note`);s.value=e.url,s.focus(),s.select(),V(e.url).then(e=>e?M(g("copyLink","linkCopied"),"success"):M(g("copyLink","copyFailed"),"info")),O(t,!1),o.replaceChildren(S(_`<span
							><strong
								>${g("copyLink","linkGenerated")||"Link generated successfully!"}</strong
							><br />${(g("copyLink","linkExpiresAt")||"Link expires at {time}").replace("{time}",n.toLocaleString())}</span
						>`))}).catch(e=>U(t,e.message)))}}]}),document.getElementById("s3ExpiresInput")?.select()}function te(e,t,s){const n=e=>({valid:!1,message:g("files",e)});return e.length?t.length>255?n("filenameTooLong"):/[<>:"|?*\/\\]/.test(e)||/^[.\-_]/.test(e)||e.includes("..")?n("filenameInvalid"):t===s?n("filenameSame"):{valid:!0,message:""}:n("filenameRequired")}function se(e,t){const s=e.querySelector(".s3-object-references");b("objectReferences",{bucket:t.bucket,key:t.key}).then(e=>{const t=e.references||[];if(!t.length||!s)return;const n=(1===t.length?g("files","referencedByOne"):g("files","referencedByMany")).replace("%d",String(t.length));s.replaceChildren(S(_`
					<div class="notice notice-warning inline">
						<p><strong>${n}</strong></p>
						<ul>
							${t.map(e=>e.edit_url?_`<li>
											<a
												href="${e.edit_url}"
												target="_blank"
												rel="noopener"
												>${e.label}</a
											>
										</li>`:_`<li>${e.label}</li>`)}
						</ul>
						<p>${g("files","referencesUpdated")}</p>
					</div>
				`)),s.hidden=!1}).catch(()=>{})}function ne(e){const t="s3RenameModal",s=Y(e),{stem:n,extension:o}=function(e){const t=e.lastIndexOf(".");return t>0?{stem:e.slice(0,t),extension:e.slice(t+1)}:{stem:e,extension:""}}(s.filename),a=e=>e+(o?`.${o}`:""),r=()=>{const e=document.getElementById("s3RenameInput").value.trim(),n=te(e,a(e),s.filename);n.valid?(O(t,!0,g("files","renamingFile")),b("renameObject",{bucket:s.bucket,current_key:s.key,new_filename:a(e)}).then(e=>{M(e.message||g("files","renameSuccess"),"success"),P(t),A()}).catch(e=>U(t,e.message))):U(t,n.message)},l=j({id:t,title:g("files","renameFile"),content:_`
			<div class="s3-modal-field">
				<label for="s3RenameInput"
					>${g("files","filenameLabel")}</label
				>
				<input type="text" id="s3RenameInput" maxlength="255" />
				<p class="description">${g("files","filenameHelp")}</p>
			</div>
			<div class="s3-object-references" hidden></div>
		`,buttons:[{text:g("ui","cancel"),action:"cancel",callback:()=>P(t)},{text:g("files","renameFile"),action:"submit",classes:"button-primary",callback:r}]}),c=l.querySelector("#s3RenameInput"),i=l.querySelector('button[data-action="submit"]'),d=l.querySelector(".s3-modal-error");c.value=n,c.select(),i.disabled=!0,c.addEventListener("input",()=>{const e=c.value.trim(),t=te(e,a(e),s.filename);d.hidden=t.valid||!e,d.textContent=t.valid?"":t.message,i.disabled=!t.valid}),c.addEventListener("keydown",e=>{"Enter"===e.key&&(e.preventDefault(),i.disabled||r())}),se(l,s)}function oe(e){const t="s3MoveModal",s=Y(e);let n=null;const o=j({id:t,title:g("files","moveFile"),content:_`
			<p class="description">${g("files","moveTo")}</p>
			<div class="s3-folder-tree-slot"></div>
			<div class="s3-object-references" hidden></div>
		`,buttons:[{text:g("ui","cancel"),action:"cancel",callback:()=>P(t)},{text:g("files","moveHere"),action:"submit",classes:"button-primary",callback:()=>{O(t,!0,g("files","movingFile")),b("moveObject",{bucket:s.bucket,key:s.key,target_prefix:n??""}).then(e=>{P(t),M(e.message||g("files","moveSuccess"),"success"),A()}).catch(e=>U(t,e.message))}}]}),a=o.querySelector('button[data-action="submit"]');a.disabled=!0,o.querySelector(".s3-folder-tree-slot").replaceWith(function({bucket:e,rootLabel:t,onSelect:s}){const n=S(_`
		<div class="s3-folder-tree" data-selected="">
			<ul role="tree" aria-label="${t}">
				${X("",t,!0)}
			</ul>
		</div>
	`),o=t=>{const s=t.querySelector(":scope > .s3-folder-children"),n=t.querySelector(":scope > .s3-folder-row");if("1"===t.dataset.loaded)return s.hidden=!s.hidden,t.classList.toggle("is-open",!s.hidden),void n.setAttribute("aria-expanded",String(!s.hidden));"loading"!==t.dataset.loaded&&(t.dataset.loaded="loading",t.classList.add("is-open"),n.setAttribute("aria-expanded","true"),s.hidden=!1,s.replaceChildren(S(_`<li class="s3-folder-loading" role="none">
					${g("files","loadingFolders")}
				</li>`)),b("listFolders",{bucket:e,prefix:t.dataset.prefix||""}).then(e=>{const n=e.folders||[];if(t.dataset.loaded="1",!n.length)return t.classList.add("is-leaf"),void s.replaceChildren(S(_`<li class="s3-folder-empty" role="none">
								${g("files","noSubfolders")}
							</li>`));s.replaceChildren(...n.map(e=>S(X(e.prefix,e.name))))}).catch(e=>{t.dataset.loaded="",s.replaceChildren(S(_`<li class="s3-folder-empty" role="none">
							${e.message}
						</li>`))}))},a=e=>{n.querySelectorAll(".s3-folder-node").forEach(e=>{e.classList.remove("is-selected"),e.querySelector(":scope > .s3-folder-row").setAttribute("aria-selected","false")}),e.classList.add("is-selected"),e.querySelector(":scope > .s3-folder-row").setAttribute("aria-selected","true"),n.dataset.selected=e.dataset.prefix||"",s(e.dataset.prefix||"")},r=e=>{n.querySelectorAll(".s3-folder-row").forEach(e=>{e.tabIndex=-1}),e.tabIndex=0,e.focus()};return n.addEventListener("click",e=>{const t=e.target.closest(".s3-folder-node");t&&(e.preventDefault(),e.target.closest(".s3-folder-toggle")?o(t):a(t))}),n.addEventListener("keydown",e=>{const t=e.target.closest(".s3-folder-row");if(!t)return;const s=t.closest(".s3-folder-node"),l=Array.from(n.querySelectorAll(".s3-folder-row")).filter(e=>!e.closest("[hidden]")),c=l.indexOf(t);switch(e.key){case"Enter":case" ":e.preventDefault(),a(s);break;case"ArrowRight":e.preventDefault(),"true"!==t.getAttribute("aria-expanded")&&o(s);break;case"ArrowLeft":if(e.preventDefault(),"true"===t.getAttribute("aria-expanded"))o(s);else{const e=s.parentElement.closest(".s3-folder-node");e&&r(e.querySelector(":scope > .s3-folder-row"))}break;case"ArrowDown":e.preventDefault(),l[c+1]&&r(l[c+1]);break;case"ArrowUp":e.preventDefault(),l[c-1]&&r(l[c-1])}}),o(n.querySelector(".s3-folder-node.is-root")),n}({bucket:s.bucket,rootLabel:g("files","moveRoot"),onSelect:e=>{var t,o;n=e,a.disabled=(t=e,o=s.prefix,String(t).replace(/^\/+|\/+$/g,"")===String(o).replace(/^\/+|\/+$/g,""))}})),se(o,s)}function ae(e){return function(e){const t=e.document||document,{parts:s,box:r}=function(e,t,s){const n=o(e,"label",{class:"sugarcommerce-dialog__label",for:s},t.label||""),a=Array.isArray(t.options)?t.options:null;let r="input";a?r="select":t.multiline&&(r="textarea");const l=o(e,r,{class:"sugarcommerce-dialog__box",id:s});t.name&&l.setAttribute("name",t.name),a?a.forEach(t=>{const s=o(e,"option",{value:String(t.value??"")},String(t.label??t.value??""));l.append(s)}):t.multiline||(l.type=t.type||"text"),t.placeholder&&!a&&(l.placeholder=t.placeholder),t.min&&!a&&l.setAttribute("min",String(t.min)),l.required=Boolean(t.required),l.value=void 0===t.value||null===t.value?"":String(t.value);const c=[n,l];if(t.description){const n=o(e,"p",{class:"sugarcommerce-dialog__help",id:s+"-help"},t.description);l.setAttribute("aria-describedby",s+"-help"),c.push(n)}return{parts:c,box:l}}(t,{...e,description:void 0},"sugarcommerce-dialog-box-"+(n+1));return a(e,s,()=>r.value,null,r)}({title:g("files","insertUnavailableTitle"),text:g("files","insertUnavailable"),label:g("files","insertPathLabel"),value:e,accept:g("files","copyPath"),cancel:g("ui","close")}).then(e=>null!==e&&V(e))}const re={rows:[],loaded:0,loading:!1,timer:null};function le(e){const t=new URLSearchParams({...e,chromeless:1,post_id:f().postId||0,tab:m().tabId});f().host&&t.set("s3_host","1"),window.location.href=`${window.location.href.split("?")[0]}?${t}`}function ce(){re.rows=v(".wp-list-table tbody tr:not(.s3-no-results):not(.no-items)")}function ie(e){const t=y(".wp-list-table tbody");if(!t)return;const s=y(".s3-search-stats"),n=y(".tablenav.bottom");if(t.querySelectorAll(".s3-no-results").forEach(e=>e.remove()),!e)return re.rows.forEach(e=>{e.hidden=!1}),s&&(s.textContent=""),void(n&&(n.hidden=!1));const o=e.toLowerCase();let a=0;if(re.rows.forEach(e=>{const t=(e.querySelector(".column-name")?.textContent||"").toLowerCase();e.hidden=!t.includes(o),a+=e.hidden?0:1}),n&&(n.hidden=!0),0===a){const s=document.createElement("td"),n=document.createElement("tr");s.colSpan=v(".wp-list-table thead th").length||1,s.textContent=g("search","noFilesFound").replace("{term}",e),n.className="s3-no-results",n.append(s),t.append(n)}s&&(s.textContent=0===a?g("search","noMatchesFound"):g("search","itemsMatch").replace("{visible}",String(a)).replace("{total}",String(re.rows.length)))}function de(e){const t=y("#s3-total-count");if(!t)return;const s=1===re.loaded?g("display","singleItem"):g("display","multipleItems");t.textContent=`${re.loaded} ${s}${e?g("display","moreAvailable"):""}`}function ue(e){const t=e.dataset.token;t&&!re.loading&&(re.loading=!0,C(e,g("loading","loadingText")),b("listObjects",{bucket:e.dataset.bucket,prefix:e.dataset.prefix||"",continuation_token:t}).then(t=>{const s=y(".wp-list-table tbody"),n=document.createElement("template");n.innerHTML=t.html||"",s.append(n.content),re.loaded+=t.count||0,ce(),L(e),t.has_more&&t.continuation_token?(e.dataset.token=t.continuation_token,de(!0)):($(e.closest(".pagination-links")||e),de(!1)),ie(y("#s3-js-search")?.value||"")}).catch(t=>{!function(e){let t=y(".s3-ajax-error");var s;t||(t=S(_`<div class="notice notice-error s3-ajax-error" role="alert">
				<p></p>
			</div>`),y(".s3-load-more-wrapper")?.before(t)),t.querySelector("p").textContent=e,(s=t)&&(s.hidden=!1,s.style.display=""),setTimeout(()=>$(t),5e3)}(t.message),L(e)}).finally(()=>{re.loading=!1}))}function pe(){const e=v(".s3-select-file:checked").length,t=y(".s3-selection-bar");document.body.classList.toggle("s3-has-selection",e>0),t&&(t.hidden=0===e,e&&(t.querySelector(".count").textContent=1===e?g("files","oneSelected"):g("files","manySelected").replace("%d",String(e))))}function me(){v(".s3-select-file, .wp-list-table .check-column input").forEach(e=>{e.checked=!1}),pe()}function fe(e){(function(e){if(!e.length)return!1;const t=function(e=window){const t=[];try{e.parent&&e.parent!==e&&t.push(e.parent)}catch{}try{e.top&&e.top!==e&&!t.includes(e.top)&&t.push(e.top)}catch{}for(const e of t)try{if(e.document&&e.document.body)return e}catch{}return null}(),s=function(e){if(!e)return"unknown";try{if(e.S3BrowserHost&&"function"==typeof e.S3BrowserHost.insert)return"host";if(e.edd_fileurl&&e.edd_filename)return"edd";if(e.wc_target_input&&"product_file"===e.wc_media_frame_context)return"woocommerce_file";if(e.wp&&e.wp.media&&e.wp.media.editor)return"wp_editor"}catch{}return"unknown"}(t);if("wp_editor"===s){const s=`${e[0].bucket}/${e[0].key}`;try{if(t.wp.media.editor.activeEditor)t.wp.media.editor.insert(s);else{if(!t.wpActiveEditor)throw new Error("No active editor found");t.wp.media.editor.insert(s,t.wpActiveEditor)}t.wp.media.frame?.close()}catch(e){window.console.error("Editor insertion error:",e),ae(s)}return!0}return!("unknown"===s&&t||!function(e,t=window){const s=m();if(!s.adminOrigin||!s.insertToken)return!1;try{t.parent.postMessage({type:"s3-browser:insert",token:s.insertToken,files:e},s.adminOrigin)}catch{return!1}return!0}(e))||(function(e,t){window.console.warn(`S3 Browser: no insert target. ${function(e){const t=[];if(!e)return"no readable ancestor window";["edd_fileurl","edd_filename","wc_target_input","wc_media_frame_context"].forEach(s=>{try{t.push(`${s}: ${void 0===e[s]?"unset":"set"}`)}catch{t.push(`${s}: unreadable`)}});try{t.push("wp.media: "+(e.wp&&e.wp.media?"present":"absent"))}catch{t.push("wp.media: unreadable")}return t.join(" | ")}(t)}`),ae(`${e.bucket}/${e.key}`)}(e[0],t),!1)})(e)&&me()}function ge(e){const t=e=>({valid:!1,message:g("folders",e)});return e.length?e.length>63?t("folderNameTooLong"):/^[a-zA-Z0-9 ._-]+$/.test(e)?[".","-"].includes(e[0])||[".","-"].includes(e[e.length-1])?t("folderNameStartEnd"):e.includes("..")?t("folderNameConsecutiveDots"):{valid:!0,message:""}:t("folderNameInvalidChars"):t("folderNameRequired")}function he(){k(document,"click",".s3-open-folder",(e,t)=>{e.preventDefault(),C(t,g("folders","opening")),le({bucket:t.dataset.bucket,prefix:t.dataset.prefix})}),k(document,"click",".wp-list-table .row-actions a.s3-delete-folder",(e,t)=>{e.preventDefault(),async function(e){const t=e.dataset.folderName||"";await r({title:g("folders","deleteFolderTitle").replace("{foldername}",t),text:g("folders","deleteFolderText"),accept:g("folders","deleteFolderAccept"),cancel:g("ui","cancel"),danger:!0})&&(B(g("folders","deletingFolderProgress").replace("{name}",t)),b("deleteFolder",{bucket:e.dataset.bucket,folder_path:e.dataset.prefix,recursive:!0}).then(e=>{!function(e){const t=document.querySelector(".s3-progress-overlay .s3-progress-message");t&&(t.textContent=e)}(g("folders","folderDeletedSuccess")),setTimeout(()=>{I(),M(e.message||g("folders","deleteFolderSuccess"),"success"),A()},500)}).catch(e=>{I(),M(e.message,"error")}))}(t)}),k(document,"click","#s3-create-folder",(e,t)=>{e.preventDefault(),function(e,t){const s="s3FolderModal",n=()=>{const n=document.getElementById("s3FolderNameInput").value.trim(),o=ge(n);o.valid?(O(s,!0,g("folders","creatingFolder")),b("createFolder",{bucket:e,prefix:t,folder_name:n}).then(e=>{M(e.message||g("folders","createFolderSuccess").replace("{name}",n),"success"),P(s),A()}).catch(e=>U(s,e.message))):U(s,o.message)},o=j({id:s,title:g("folders","newFolder"),content:_`
			<div class="s3-modal-field">
				<label for="s3FolderNameInput"
					>${g("folders","folderName")}</label
				>
				<input
					type="text"
					id="s3FolderNameInput"
					maxlength="63"
					placeholder="${g("folders","folderNamePlaceholder")}"
				/>
				<p class="description">${g("folders","folderNameHelp")}</p>
			</div>
		`,buttons:[{text:g("ui","cancel"),action:"cancel",callback:()=>P(s)},{text:g("folders","createFolder"),action:"submit",classes:"button-primary",callback:n}]}),a=o.querySelector("#s3FolderNameInput"),r=o.querySelector('button[data-action="submit"]'),l=o.querySelector(".s3-modal-error");r.disabled=!0,a.addEventListener("input",()=>{const e=a.value.trim(),t=ge(e);l.hidden=t.valid||!e.length,l.textContent=t.message,r.disabled=!t.valid}),a.addEventListener("keydown",e=>{"Enter"===e.key&&(e.preventDefault(),n())})}(t.dataset.bucket,t.dataset.prefix||"")})}const be=[7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21],ye=new Int32Array(64);for(let e=0;e<64;e++)ye[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)));function ve(e,t,s){for(let n=0;n<16;n++){const o=t+4*n;s[n]=e[o]|e[o+1]<<8|e[o+2]<<16|e[o+3]<<24}}function ke(e,t){let[s,n,o,a]=e;for(let e=0;e<64;e++){let r,l;e<16?(r=n&o|~n&a,l=e):e<32?(r=a&n|~a&o,l=5*e+1&15):e<48?(r=n^o^a,l=3*e+5&15):(r=o^(n|~a),l=7*e&15);const c=a;a=o,o=n;const i=s+r+ye[e]+t[l]|0;n=n+(i<<be[e]|i>>>32-be[e])|0,s=c}e[0]=e[0]+s|0,e[1]=e[1]+n|0,e[2]=e[2]+o|0,e[3]=e[3]+a|0}function we(e){return btoa(String.fromCharCode(...function(e){const t=e instanceof Uint8Array?e:new Uint8Array(e),s=t.length,n=new Int32Array([1732584193,-271733879,-1732584194,271733878]),o=new Int32Array(16),a=s-s%64;for(let e=0;e<a;e+=64)ve(t,e,o),ke(n,o);const r=s-a,l=new Uint8Array(r<56?64:128),c=s%536870912*8,i=Math.floor(s/536870912),d=l.length-8;l.set(t.subarray(a)),l[r]=128;for(let e=0;e<4;e++)l[d+e]=c>>>8*e&255,l[d+4+e]=i>>>8*e&255;for(let e=0;e<l.length;e+=64)ve(l,e,o),ke(n,o);const u=new Uint8Array(16);for(let e=0;e<4;e++)u[4*e]=255&n[e],u[4*e+1]=n[e]>>>8&255,u[4*e+2]=n[e]>>>16&255,u[4*e+3]=n[e]>>>24&255;return u}(e)))}function xe(e={}){return{threshold:e.threshold||67108864,singlePutMax:e.singlePutMax||5368709120,maxSize:e.maxSize||5497558138880,concurrency:Math.max(1,e.concurrency||4),signBatch:Math.max(1,e.signBatch||20),retries:Math.max(1,e.retries||4)}}function _e(e,t,s){return Math.max(0,Math.min(t,e-(s-1)*t))}function Se(e,t){e.inFlight.delete(t),t<1||t>e.partCount||e.done.has(t)||(e.done.add(t),e.doneBytes+=_e(e.size,e.partSize,t))}function Ee(e){return[e.name,e.size,e.lastModified].join("|")}function $e(e,t){return e?(e.endsWith("/")?e:e+"/")+t:t}function Ce(e,t){e.classList.add(`s3-upload-${t}`),e.querySelector(".s3-upload-status").innerHTML=E({success:"done",error:"failed",cancelled:"cancel"}[t]).markup}function Le(e,t,{headers:s={},onProgress:n,strings:o={}}={}){const a=new window.XMLHttpRequest,r=(e,t)=>{const s=new Error(e);return s.status=t,s};return{promise:new Promise((l,c)=>{a.upload.addEventListener("progress",e=>{n&&n(e.loaded,e.lengthComputable?e.total:0)}),a.addEventListener("load",()=>{a.status>=200&&a.status<300?l():c(r(function(e){const t=/<Message>([^<]*)<\/Message>/.exec(e||"");return t?t[1]:""}(a.responseText)||`${o.uploadFailedStatus||"Upload failed with status"} ${a.status}`,a.status))}),a.addEventListener("error",()=>c(r(o.networkError||"Network error",0))),a.addEventListener("abort",()=>c(r(o.uploadCancelled||"Upload cancelled",-1))),a.open("PUT",e,!0),Object.keys(s).forEach(e=>a.setRequestHeader(e,s[e])),a.send(t)}),abort:()=>a.abort()}}const Te=new Map;function Ae(e){document.querySelectorAll(".s3-upload-notice").forEach(e=>e.remove());const t=S(_`<div class="s3-upload-notice" role="alert">${e}</div>`);y(".s3-upload-list")?.before(t),setTimeout(()=>$(t,500,!0),8e3)}function Me(e){const t=y("#s3-upload-container");t&&(t.hidden=!e,t.style.display=e?"":"none"),y("#s3-toggle-upload")?.classList.toggle("active",e),y("#s3-toggle-upload")?.setAttribute("aria-expanded",String(e))}s()(()=>{const e=p();var t;(function(e,t,s=document){return!(!e||e.started||!t)&&Array.from(s.querySelectorAll("[data-storage-browser]")).some(e=>e.dataset.storageBrowser===t)})(e,d)&&(e.started=!0,function(){const e=document;ce(),re.loaded=re.rows.length;const t=y("#s3-load-more");de(!!t&&!t.hidden),k(e,"click",".s3-insert-file",(e,t)=>{e.preventDefault(),fe([{fileName:t.dataset.filename,bucket:t.dataset.bucket,key:t.dataset.key}])}),k(e,"change",".s3-select-file, .wp-list-table thead .check-column input, .wp-list-table tfoot .check-column input",(e,t)=>{t.classList.contains("s3-select-file")||v(".s3-select-file").forEach(e=>{e.closest("tr")?.hidden||(e.checked=t.checked)}),pe()}),k(e,"click",".s3-clear-selection",e=>{e.preventDefault(),me()}),k(e,"click",".s3-insert-selected",e=>{e.preventDefault(),fe(v(".s3-select-file:checked").map(e=>({fileName:e.dataset.filename,bucket:e.dataset.bucket,key:e.dataset.key})))}),k(e,"click",".s3-browser-container a.bucket-name, .s3-browser-container a.browse-bucket-button, .s3-browser-container .browse-bucket-button",(e,t)=>{e.preventDefault(),e.stopPropagation(),t.dataset.bucket&&le({bucket:t.dataset.bucket,prefix:""})}),k(e,"click",".s3-browser-container a.s3-folder-link",(e,t)=>{e.preventDefault(),le({bucket:t.dataset.bucket||y("#s3-load-more")?.dataset.bucket||m().defaultBucket,prefix:t.dataset.prefix})});const s=y("#s3-js-search"),n=y("#s3-js-search-clear");s?.addEventListener("input",()=>{n&&(n.hidden=!s.value,n.style.display=s.value?"":"none"),clearTimeout(re.timer),re.timer=setTimeout(()=>ie(s.value),200)}),n?.addEventListener("click",()=>{s.value="",s.dispatchEvent(new Event("input")),s.focus()}),k(e,"click","#s3-load-more",(e,t)=>{e.preventDefault(),ue(t)}),k(e,"click",".s3-refresh-button",(e,t)=>{e.preventDefault(),function(e){C(e,g("ui","refreshing"))&&b("clearCache",{type:e.dataset.type,bucket:e.dataset.bucket||"",prefix:e.dataset.prefix||""}).then(e=>{M(e.message||g("cache","cacheRefreshed"),"success"),A()}).catch(t=>{M(t.message,"error"),L(e)})}(t)}),k(e,"mouseover",".s3-has-tooltip",(e,t)=>function(e){const t=e.getBoundingClientRect();e.removeAttribute("data-tooltip-position"),t.left+100>window.innerWidth-20?e.setAttribute("data-tooltip-position","right"):t.left-100<20&&e.setAttribute("data-tooltip-position","left")}(t)),f().autoLoad&&window.addEventListener("scroll",()=>{const e=y("#s3-load-more");!re.loading&&e&&null!==e.offsetParent&&e.getBoundingClientRect().top<window.innerHeight+200&&ue(e)},{passive:!0})}(),k(document,"click",".wp-list-table .row-actions a",(e,t)=>{const s={"s3-download-file":J,"s3-delete-file":Z,"s3-rename-file":ne,"s3-move-file":oe,"s3-copy-link":e=>ee(Y(e)),"s3-show-details":Q},n=Object.keys(s).find(e=>t.classList.contains(e));n&&(e.preventDefault(),s[n](t))}),he(),t=e=>le({bucket:e,prefix:""}),k(document,"click",".s3-bucket-details",(e,s)=>{e.preventDefault(),e.stopPropagation(),s.dataset.bucket&&K(s.dataset.bucket,s.dataset.provider,t)}),function(){const e=y(".s3-upload-zone");if(!e)return;const t=y(".s3-file-input"),s=function({request:e,put:t=Le,checksum:s,settings:n,strings:o={},wait:a=e=>new Promise(t=>setTimeout(t,e))}){const r=(e,t,s={})=>Object.keys(s).reduce((e,t)=>e.split(`{${t}}`).join(String(s[t])),o[e]||t),l=()=>{const e=new Error(r("uploadCancelled","Upload cancelled"));return e.cancelled=!0,e};return{upload:function(c,{bucket:i,key:d,onProgress:u=()=>{},onNote:p=()=>{}}){if(function(e,t){return e>=t.threshold||e>t.singlePutMax}(c.size,n))return function(c,i,d,u,p){const m={state:null,checksums:!0,cancelled:!1,halted:!1,puts:new Map,signing:null},f=()=>u(function(e){let t=0;e.inFlight.forEach(e=>{t+=e});const s=Math.min(e.size,e.doneBytes+t);return{loaded:s,total:e.size,percent:e.size?Math.floor(s/e.size*100):0}}(m.state)),g=()=>{m.puts.forEach(e=>e.abort()),m.puts.clear()},h=async(t,s)=>{const{state:o}=m;if(o.urls.has(t))return o.urls.get(t);if(m.signing)return await m.signing.catch(()=>{}),h(t,s);const a=function(e,t,s,n){return[e].concat(t.filter(t=>t!==e&&!s.has(t))).slice(0,n)}(t,s,o.urls,n.signBatch);m.signing=e("signParts",{bucket:i,id:o.id,parts:a}).then(e=>{Object.keys(e&&e.urls||{}).forEach(t=>o.urls.set(Number(t),e.urls[t]))});try{await m.signing}finally{m.signing=null}if(!o.urls.has(t))throw new Error(r("failedPresignedUrl","Could not get an upload URL."));return o.urls.get(t)},b=async(e,i,d)=>{const{state:u}=m;try{const n=await h(e,i),{start:a,end:r}=function(e,t,s){const n=(s-1)*t;return{start:n,end:n+_e(e,t,s)}}(u.size,u.partSize,e),d=await c.slice(a,r).arrayBuffer();if(m.cancelled||m.halted)throw l();const p=m.checksums?{"Content-MD5":s(d)}:{},g=t(n,d,{headers:p,strings:o,onProgress:t=>{u.inFlight.set(e,t),f()}});m.puts.set(e,g);try{await g.promise}finally{m.puts.delete(e)}Se(u,e),f()}catch(t){if(u.inFlight.delete(e),m.cancelled||m.halted||t.cancelled)throw l();if(403===t.status&&u.urls.delete(e),!(0===(g=t.status)||403===g||408===g||429===g||g>=500)||d>=n.retries)throw new Error(`${r("partFailed","Part {part} failed: {reason}",{part:e,reason:t.message})} ${r("resumeHint","")}`.trim());return p(r("retrying","Retrying part {part}…",{part:e})),await a(function(e){return 1e3*Math.pow(2,e-1)}(d)),b(e,i,d+1)}var g},y=async()=>{const e=function(e){const t=[];for(let s=1;s<=e.partCount;s++)e.done.has(s)||t.push(s);return t}(m.state);let t=0;m.halted=!1;const s=async()=>{for(;!m.halted&&t<e.length;){if(m.cancelled)throw l();const s=e[t++];await b(s,e.slice(t),1)}},o=[];for(let t=0;t<Math.min(n.concurrency,e.length);t++)o.push(s());try{await Promise.all(o)}catch(e){throw m.halted=!0,g(),e}},v=async t=>{p(r("assembling","Assembling…"));try{return await e("completeUpload",{bucket:i,id:m.state.id})}catch(e){const s=e.data&&e.data.missing;if(!t||"s3_upload_incomplete"!==e.code||!s)throw e;return function(e,t){t.forEach(t=>{e.done.delete(t)&&(e.doneBytes-=_e(e.size,e.partSize,t))})}(m.state,s),await y(),v(!1)}};return{promise:(async()=>{if(c.size>n.maxSize)throw new Error(r("tooLarge","{filename} is too large.",{filename:c.name}));const t=await e("startUpload",{bucket:i,key:d,size:c.size,mime_type:c.type||"application/octet-stream",fingerprint:Ee(c)});if(m.state=function(e,t){const s={id:e.id,size:t,partSize:e.part_size,partCount:e.part_count,done:new Set,doneBytes:0,inFlight:new Map,urls:new Map};return(e.done||[]).forEach(e=>Se(s,e)),s}(t,c.size),m.cancelled)throw e("abortUpload",{bucket:i,id:m.state.id}).catch(()=>{}),l();return!1===t.checksums&&(m.checksums=!1,p(r("noChecksums",""))),t.resumed&&m.state.done.size&&p(r("resuming","Resuming: {done} of {total} parts already sent.",{done:m.state.done.size,total:m.state.partCount})),f(),await y(),v(!0)})(),abort:()=>{m.cancelled=!0,g(),m.state&&e("abortUpload",{bucket:i,id:m.state.id}).catch(()=>{})}}}(c,i,d,u,p);let m=null,f=!1;return{promise:e("uploadUrl",{bucket:i,key:d}).then(e=>{if(f)throw l();if(!e||!e.url)throw new Error(e&&e.message||r("failedPresignedUrl","Could not get an upload URL."));return m=t(e.url,c,{headers:{"Content-Type":c.type||"application/octet-stream"},strings:o,onProgress:(e,t)=>{const s=t||c.size;u({loaded:e,total:s,percent:s?Math.round(e/s*100):0})}}),m.promise.then(()=>({key:d}),e=>{if(-1===e.status)throw l();if(0===e.status)throw new Error(r("corsError",e.message));throw e})}),abort:()=>{f=!0,m&&m.abort()}}}}}({request:b,checksum:we,settings:xe(m().multipart),strings:(f().i18n||{}).upload||{}}),n=t=>function(e,t,s,n){const o=m(),a=o.fileValidation||{allowedExtensions:o.allowedExtensions,allowedMimeTypes:o.allowedMimeTypes},r=[],l=[];if(Array.from(e).forEach(e=>{const t=function(e,t){const s=t.allowedExtensions||[],n=e.name.toLowerCase().split(".").pop();return s.length&&!s.includes(n)?{valid:!1,error:g("validation","invalidFileType").replace("{extension}",n)}:e.type&&t.allowedMimeTypes&&!Object.values(t.allowedMimeTypes).includes(e.type)?{valid:!1,error:g("validation","invalidMimeType").replace("{mimeType}",e.type)}:{valid:!0,error:""}}(e,a);t.valid?r.push(e):l.push({name:e.name,error:t.error})}),l.length&&Ae(_`
			<div class="s3-validation-errors">
				<h4>${g("validation","validationFailed")}</h4>
				<ul>
					${l.map(e=>_`<li><strong>${e.name}:</strong> ${e.error}</li>`)}
				</ul>
			</div>
		`),!r.length)return;l.length&&M(g("validation","someFilesRejected").replace("{accepted}",String(r.length)).replace("{rejected}",String(l.length)),"info");const c=y(".s3-upload-list");Me(!0);const i=r.map(e=>{const o=`upload_${Date.now()}_${Math.random().toString(36).slice(2,11)}`,a=function(e,t){const s=S(_`
		<div class="s3-upload-item" id="${t}">
			<div class="s3-upload-item-info">
				<span class="s3-filename">${e.name}</span>
				<span class="s3-filesize"
					>${T(e.size)}</span
				>
			</div>
			<div class="s3-progress-container">
				<div
					class="s3-progress-bar"
					role="progressbar"
					aria-valuemin="0"
					aria-valuemax="100"
					aria-valuenow="0"
					aria-label="${e.name}"
				>
					<div class="s3-progress" style="width: 0"></div>
				</div>
				<span class="s3-progress-text">0%</span>
				<span class="s3-transfer-data"></span>
			</div>
			<div class="s3-upload-status">
				<button
					type="button"
					class="s3-cancel-upload"
					data-upload-id="${t}"
					aria-label="${(0,D.__)("Cancel upload","sugarcommerce")}"
					title="${(0,D.__)("Cancel upload","sugarcommerce")}"
				>
					${E("cancel")}
				</button>
			</div>
		</div>
	`);return s.s3Speed={loaded:0,time:Date.now()},s}(e,o);c.append(a);const r=n.upload(e,{bucket:t,key:$e(s,e.name),onProgress:e=>function(e,{loaded:t,total:s,percent:n}){e.querySelector(".s3-progress").style.width=`${n}%`,e.querySelector(".s3-progress-bar").setAttribute("aria-valuenow",String(n)),e.querySelector(".s3-progress-text").textContent=`${n}%`;const o=Date.now(),a=(o-e.s3Speed.time)/1e3;if(a>.5){const n=Math.max(0,t-e.s3Speed.loaded)/a;e.querySelector(".s3-transfer-data").textContent=`${T(t)} / ${T(s)} • ${T(n)}/s`,e.s3Speed={loaded:t,time:o}}}(a,e),onNote:e=>function(e,t){let s=e.querySelector(".s3-upload-part-note");s||(s=document.createElement("div"),s.className="s3-upload-part-note",s.setAttribute("aria-live","polite"),e.querySelector(".s3-progress-container").after(s)),s.textContent=t}(a,e)});return Te.set(o,r),r.promise.then(()=>(Ce(a,"success"),!0)).catch(e=>{if(e.cancelled)return Ce(a,"cancelled"),setTimeout(()=>$(a,800,!0),3e3),!1;Ce(a,"error");const t=e.message||g("upload","uploadFailed");return/CORS|403|401/.test(t)?Ae(_`${g("upload","corsError")}`):Ae(_`${g("upload","uploadFailed")} ${t}`),!1}).finally(()=>Te.delete(o))});Promise.all(i).then(e=>{e.some(Boolean)&&setTimeout(()=>{M(g("upload","uploadComplete"),"success"),window.location.reload()},3e3)})}(t,e.dataset.bucket,e.dataset.prefix||"",s);["dragover","dragenter"].forEach(t=>e.addEventListener(t,t=>{t.preventDefault(),e.classList.add("s3-dragover")})),e.addEventListener("dragleave",t=>{t.preventDefault(),e.classList.remove("s3-dragover")}),e.addEventListener("drop",t=>{t.preventDefault(),e.classList.remove("s3-dragover"),t.dataTransfer?.files?.length&&n(t.dataTransfer.files)}),t?.addEventListener("change",()=>{t.files.length&&(n(t.files),t.value="")}),y(".s3-upload-list")?.addEventListener("click",async e=>{const t=e.target.closest(".s3-cancel-upload");if(!t)return;e.preventDefault();const s=t.dataset.uploadId,n=document.getElementById(s),o=n?.querySelector(".s3-filename")?.textContent||"";Te.has(s)&&await r({title:g("upload","cancelUploadTitle").replace("{filename}",o),accept:g("upload","cancelUploadAccept"),cancel:g("upload","keepUploading"),danger:!0})&&Te.has(s)&&Te.get(s).abort()}),y("#s3-toggle-upload")?.addEventListener("click",()=>{const e=y("#s3-upload-container"),t=e&&(e.hidden||"none"===e.style.display);Me(t),t||Te.size||y(".s3-upload-list")?.replaceChildren()}),y(".s3-close-upload")?.addEventListener("click",()=>{Te.size?M(g("ui","waitForUploads"),"info"):(Me(!1),y(".s3-upload-list")?.replaceChildren())}),window.addEventListener("beforeunload",e=>{Te.size&&e.preventDefault()})}(),function(e=M,t=window){t.addEventListener("message",s=>{const n=s.data,o=m().insertToken;n&&"s3-browser:notice"===n.type&&o&&n.token===o&&s.source===t.parent&&e(String(n.message||""),"error")})}())})})();