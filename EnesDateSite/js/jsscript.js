// Yıldızlar
for(let i=0;i<100;i++){
    let star=document.createElement('div');
    star.classList.add('star');
    star.style.width=star.style.height=Math.random()*3+1+'px';
    star.style.top=Math.random()*100+'%';
    star.style.left=Math.random()*100+'%';
    star.style.animationDuration=(Math.random()*3+1)+'s';
    document.getElementById('stars')?.appendChild(star);
}

// Form Gönderimi
const form=document.getElementById('dateForm');
const submissionList=document.getElementById('submissionList');
form?.addEventListener('submit', function(e){
    e.preventDefault();
    const formData=new FormData(form);
    const data=Object.fromEntries(formData.entries());
    const item=document.createElement('div');
    item.classList.add('submission-item');
    item.innerHTML=`
        <strong>Ad:</strong> ${data.ad}<br>
        <strong>Saç Rengi:</strong> ${data.sac_rengi}<br>
        <strong>Boy:</strong> ${data.boy}<br>
        <strong>Şehir:</strong> ${data.sehir}<br>
        <strong>İstek:</strong> ${data.istek}<br>
        <strong>Saat Aralığı:</strong> ${data.baslangic_saat} - ${data.bitis_saat}<br>
        <strong>Hesabı Kim Ödeyecek:</strong> ${data.hesap}
    `;
    submissionList.appendChild(item);
    form.reset();
});

// Admin Girişi
function loginAdmin(){
    const pass=document.getElementById('adminPass')?.value;
    if(pass==='enes2007'){
        document.getElementById('adminPanel').style.display='block';
        alert('Admin paneline giriş yapıldı!');
        document.getElementById('adminPass').value='';
    }else{
        alert('Şifre yanlış!');
        document.getElementById('adminPass').value='';
    }
}

// Fotoğraf ekleme ve render
function addPhoto(){
    const url=document.getElementById('photoURL')?.value;
    if(url){
        const photos=JSON.parse(localStorage.getItem('photos')||'[]');
        photos.push(url);
        localStorage.setItem('photos', JSON.stringify(photos));
        document.getElementById('photoURL').value='';
        renderPhotos();
    }
}

function renderPhotos(){
    const gallery=document.getElementById('gallery');
    if(!gallery) return;
    gallery.innerHTML='';
    const photos=JSON.parse(localStorage.getItem('photos')||'[]');
    photos.forEach(url=>{
        const img=document.createElement('img');
        img.src=url;
        gallery.appendChild(img);
    });
}
renderPhotos();

// Galeri otomatik kaydırma
setInterval(()=>{
    const gallery=document.getElementById('gallery');
    if(!gallery) return;
    gallery.scrollLeft+=1;
    if(gallery.scrollLeft>=gallery.scrollWidth-gallery.clientWidth){
        gallery.scrollLeft=0;
    }
}, 20);
