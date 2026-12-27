// Shop details: edit here.
var SHOP_EN='Nur Computer & Stationery';
var SHOP_BN='নূর কম্পিউটার এন্ড স্টেশনারী';
var SHOP_PROP_BN='মোঃ নাছির উদ্দীন';
var SHOP_PROP_EN='Md. Nasir Uddin';
var SHOP_ADDR_BN='চৌধুরী বাজার, দক্ষিণ চর মার্টিন, কমলনগর, লক্ষ্মীপুর';
var SHOP_ADDR_EN='Choudhury Bazar, Dakshin Char Martin, Kamalnagar, Lakshmipur';
var SHOP_TAGLINE_BN='ফটোকপি · ছবি · গ্রাফিক্স · অনলাইন আবেদন · কম্পিউটার কম্পোজ · প্রিন্ট · স্টেশনারী';
var SHOP_TAGLINE_EN='Photocopy · Photo · Graphics · Online Application · Composing · Print · Stationery';
var SHOP_PHONES='01765-420566, 01753-555695';
var SHOP_EMAIL='nurotraders@gmail.com';

var KEY='ncs-visiting-card';
var S={lang:'bn'};
try{S=Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch(e){return false}}
function $(id){return document.getElementById(id)}
function lb(en,bn){return S.lang==='bn'?bn:en}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})}
function toBnNum(n){return String(n).replace(/\d/g,function(d){return '০১২৩৪৫৬৭৮৯'[d]})}

// Android: the WebView cannot download files, so send them to the share sheet.
if(window.Capacitor&&window.Capacitor.isNativePlatform()){
  document.documentElement.className='android';
  var click=HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click=function(){
    if(!this.download||this.href.indexOf('blob:')!==0)return click.call(this);
    var name=this.download,P=window.Capacitor.Plugins;
    var text=fetch(this.href).then(function(r){return r.text()});
    text.then(function(t){return P.Filesystem.writeFile({path:name,data:t,directory:'CACHE',encoding:'utf8'})})
      .then(function(f){return P.Share.share({files:[f.uri]})})
      .catch(function(e){alert('ফাইল শেয়ার হয়নি: '+e.message)});
  };
}
