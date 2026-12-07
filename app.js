const translations={en:{},zh:{},my:{},km:{},vi:{},id:{},th:{},es:{},fr:{},pt:{}};
const languageNames={en:'English',zh:'简体中文',my:'မြန်မာ',km:'ខ្មែរ',vi:'Tiếng Việt',id:'Bahasa Indonesia',th:'ไทย',es:'Español',fr:'Français',pt:'Português'};
const lang=document.getElementById('lang');if(lang){lang.value=localStorage.dwlang||'en';lang.addEventListener('change',()=>{localStorage.dwlang=lang.value;document.documentElement.lang=lang.value;});}
