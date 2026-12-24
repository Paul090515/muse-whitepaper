const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const font='Arial,PingFang SC,Microsoft YaHei,sans-serif';
function cover(){
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 376" role="img" aria-label="行程笔记上叠放一张河畔石桥的照片和一台蓝色相机，活动时间为九点至十点半">
 <defs>
 <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#86cffa"/><stop offset="1" stop-color="#fff8d9"/></linearGradient>
 <linearGradient id="ink" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#006cf3"/><stop offset="1" stop-color="#153678"/></linearGradient>
 <clipPath id="photo"><rect x="18" y="17" width="237" height="179" rx="4"/></clipPath>
 </defs>
 <ellipse cx="228" cy="335" rx="174" ry="17" fill="#113f80" opacity=".09"/>
 <circle cx="217" cy="181" r="165" fill="#dfedff"/><circle cx="217" cy="181" r="174" fill="none" stroke="#99bee9" stroke-width="1.8" stroke-dasharray="3 8"/>
 <g transform="translate(188 98) rotate(13 100 110)">
 <rect width="204" height="225" rx="12" fill="#aacdf6" stroke="#244a90" stroke-width="2"/>
 <rect width="200" height="219" rx="12" fill="#fff" stroke="#244a90" stroke-width="2"/>
 <g stroke="#a4bde7" stroke-width="3"><path d="M20 55h160m-160 32h160M20 119h160M20 151h160M20 183h160"/></g>
 <g fill="none" stroke="#117968" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="m155 34 6 6 13-16m-19 43 6 6 13-16m-19 43 6 6 13-16"/></g></g>
 <g transform="translate(50 49) rotate(-10 133 110)">
 <rect x="3" y="8" width="273" height="245" rx="10" fill="#aacbf7" stroke="#174c91" stroke-width="2"/>
 <rect width="273" height="245" rx="10" fill="white" stroke="#174c91" stroke-width="2.5"/>
 <g clip-path="url(#photo)"><rect x="18" y="17" width="237" height="179" fill="url(#haze)"/>
 <circle cx="184" cy="71" r="27" fill="#ffbe48"/><path d="M-1 115Q48 69 87 95T157 99T267 78V177H0Z" fill="#78baa8"/>
 <path d="M-5 117Q52 88 96 111T168 120T267 99V157H-1Z" fill="#277e75"/>
 <path d="M0 136H273V210H0Z" fill="#51aae8"/>
 <path d="M18 151H-5V124H45Q126 66 215 124H269V151H201Q128 86 55 151Z" fill="#f5f5ef" stroke="#1a4886" stroke-width="3"/>
 <path d="M13 118H42Q126 58 218 118H265" fill="none" stroke="#214677" stroke-width="4"/>
 <g fill="none" stroke="#d2f2ff" stroke-linecap="round" stroke-width="3"><path d="M73 155h44m10 11h53m-88 9h36m-76 9h29m70 4h48"/></g>
 <path d="M15 135Q54 135 62 153L15 168ZM268 136Q232 130 201 160L268 170Z" fill="#246f68"/>
 <g fill="none" stroke="#24518f" stroke-width="2" stroke-linecap="round"><path d="M75 52q6 0 9 6 4-7 10-7M100 44q4 0 6 4 3-5 7-5"/></g>
 </g><text font-family="Arial,sans-serif" x="20" y="225" font-size="17" font-weight="bold" letter-spacing="1.3" fill="#16447f">09:00 — 10:30</text></g>
 <g transform="translate(229 200) rotate(7 85 60)">
 <rect x="16" y="9" width="30" height="18" fill="#ffc268" stroke="#133c74" stroke-width="3" rx="5"/>
 <path d="M0 43Q0 24 19 24H53L65 4H112L126 24H152Q171 24 171 42V110Q171 126 155 126H16Q0 126 0 110Z" fill="url(#ink)" stroke="#153974" stroke-width="3" stroke-linejoin="round"/>
 <rect x="12" y="41" width="22" height="69" fill="#103f90" rx="7"/><circle cx="146" cy="41" r="6" fill="#ffc45b"/>
 <g stroke="#14376c" stroke-width="3"><circle cx="90" cy="75" r="46" fill="#ecf8ff"/><circle cx="90" cy="75" r="36" fill="#73d3f5"/><circle cx="90" cy="75" r="28" fill="#164690"/></g>
 <circle cx="90" cy="75" r="18" fill="#0b2e63"/><circle cx="79" cy="63" r="8" fill="#edf9ff"/><circle cx="106" cy="88" r="4" fill="#6ee3df"/></g>
 <g fill="#ffb343"><path d="M361 43q0 20 20 21-20 1-20 21-1-20-21-21 20-1 21-21Z"/><circle cx="390" cy="87" r="5"/><circle cx="42" cy="271" r="5"/></g></svg>`;
}
function figure({id,fig,steps}){
 const tuple=steps.map(([a,b])=>a+'，'+b).join('。');
 const cells=steps.map(([head,detail],i)=>{
  const dark=i===2,x=17+i*222;
  const size=detail.replace(/[ -~]/g,'.').length>10?16:18;
  return `<g transform="translate(${x} 49)"><rect width="198" height="104" rx="10" fill="${dark?'#124b99':'#fff'}" stroke="${dark?'#124b99':'#bacdf5'}"/>
  <circle cx="24" cy="28" r="12" fill="${dark?'#ffd08a':'#e3ecff'}"/><text x="24" y="33" text-anchor="middle" font-size="14" font-weight="bold" fill="#213d80">${i+1}</text>
  <text x="45" y="34" font-size="16" fill="${dark?'#dfecff':'#3159a7'}">${esc(head)}</text>
  <text x="14" y="78" font-size="${size}" font-weight="600" fill="${dark?'#f9fbff':'#182e54'}">${esc(detail)}</text></g>`;
 }).join('');
 return `<svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 676 170" aria-label="${esc(fig+'。'+tuple)}" font-family="${font}"><rect width="676" height="170" fill="#f1f5ff" rx="12"/><text x="17" y="31" font-weight="600" font-size="16" fill="#3c63a7">图 ${id}</text><text x="83" y="32" font-size="19" font-weight="bold" fill="#182e54">${esc(fig)}</text>${cells}<path fill="none" d="M221 100h12m-5-5 5 5-5 5M443 100h12m-5-5 5 5-5 5" stroke="#627fba" stroke-width="2.5"/></svg>`;
}
module.exports={cover,figure,esc};
