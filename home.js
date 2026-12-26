'use strict';
function buildSmsUrl({name,phone,type,message},userAgent){
 const body=`[부동산 문의]\n- 성함: ${name}\n- 연락처: ${phone}\n- 유형: ${type}\n- 내용: ${message}`;
 return 'sms:01053064642'+(/iPhone|iPad|iPod/i.test(userAgent)?'&':'?')+'body='+encodeURIComponent(body);
}
if(typeof document!=='undefined'){
 document.getElementById('current-year').textContent=new Date().getFullYear();
 document.querySelectorAll('[data-contact]').forEach(link=>link.addEventListener('click',()=>{document.getElementById('type').value=link.dataset.contact;}));
 document.querySelectorAll('[data-quick-sms]').forEach(link=>link.addEventListener('click',function(e){
  if(document.body.dataset.preview==='true'){
   e.preventDefault();
   document.getElementById('sms-status').textContent='미리보기에서는 실제 문자 앱을 열지 않습니다. 운영 홈페이지에서 휴대전화 문자 앱으로 바로 연결됩니다.';
  }
 }));
 document.getElementById('sms-form').addEventListener('submit',function(e){
  e.preventDefault();
  const fields=Object.fromEntries(new FormData(this));
  const url=buildSmsUrl(fields,navigator.userAgent);
  if(document.body.dataset.preview==='true'){
   document.getElementById('sms-status').textContent='문자 작성 기능 확인 완료. 미리보기에서는 실제 문자 앱을 열거나 발송하지 않습니다.';
   return;
  }
  location.href=url;
 });
}
if(typeof module!=='undefined')module.exports={buildSmsUrl};
