import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source=readFileSync(new URL("../app/site-editor/SiteDesignRuntime.js",import.meta.url),"utf8");
const code=source.slice(source.indexOf("function applyCustomCode("),source.indexOf("function applyPageSettings("));

class Element {
  constructor(tag) { this.tag=tag; this.children=[]; this.dataset={}; this.innerHTML=""; this.textContent=""; this.parent=null; }
  appendChild(child) { this.children.push(child); child.parent=this; return child; }
  remove() { if(this.parent) this.parent.children=this.parent.children.filter(n=>n!==this); this.parent=null; }
  querySelector() { return this.children.find(n=>n.dataset.estibordoCustomHtml==="true")||null; }
}
function fixture() {
  const head=new Element("head"),main=new Element("main"),mount=new Element("div");
  const document={head,createElement:tag=>new Element(tag),getElementById:id=>head.children.find(n=>n.id===id),querySelector:()=>main,body:new Element("body")};
  // Isolate mount behavior from the existing HTML sanitizer (not under change).
  const apply=vm.runInNewContext(code+"\napplyCustomCode",{document,sanitizeHtml:value=>String(value)});
  return {head,main,mount,apply};
}
test("empty default design does not inject a foreign node",()=>{
  const {head,main,mount,apply}=fixture();
  apply({},mount); apply({html:"   "},mount);
  assert.equal(main.children.length,0);
  assert.equal(mount.children.length,0);
  assert.equal(head.children.length,0);
});
test("custom HTML stays in its dedicated host; repeated updates are idempotent",()=>{
  const {head,main,mount,apply}=fixture();
  apply({html:"<p>Example</p>",css:"p{color:red}"},mount);
  const root=mount.children[0],style=head.children[0];
  assert.equal(main.children.length,0);
  assert.equal(root.dataset.signature,"<p>Example</p>");
  assert.equal(root.innerHTML,"<p>Example</p>");
  apply({html:"<p>Example</p>",css:"p{color:red}"},mount);
  assert.equal(mount.children[0],root);
  assert.equal(head.children[0],style);
  assert.equal(mount.children.length,1);
  apply({html:"<p>New</p>"},mount);
  assert.equal(root.innerHTML,"<p>New</p>");
  assert.equal(head.children.length,0);
  apply({},mount);
  assert.equal(mount.children.length,0);
});
test("CSS-only design does not create an HTML node; CSS clears on navigation",()=>{
  const {head,main,mount,apply}=fixture();
  apply({css:"main{color:red}"},mount);
  assert.equal(head.children[0].textContent,"main{color:red}");
  assert.equal(mount.children.length,0);
  assert.equal(main.children.length,0);
  apply({},mount);
  assert.equal(head.children.length,0);
});
test("runtime returns a stable React-owned host and never targets main for custom HTML",()=>{
  assert.match(source,/const customHtmlMount=useRef\(null\)/);
  assert.match(source,/applyCustomCode\(page\.customCode\|\|\{\},customHtmlMount\.current\)/);
  assert.match(source,/return createElement\('div', \{ref:customHtmlMount,/);
  assert.doesNotMatch(code,/document\.querySelector\("main"\)/);
});
