/* Numerical generators: five templates per difficulty. */
window.UFAPuzzles=(()=>{const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const make=(text,answer,explain,wrong)=>({text,answer,explain,wrong});const groups={
800:[
()=>{let a=R(11,99),b=R(2,19),c=R(2,9);return make(a+' + '+b+' × '+c,a+b*c,'Perkalian dahulu: '+b*c+', lalu tambah '+a,[(a+b)*c,a+b+c,a*b+c])},
()=>{let a=R(2,30),b=R(2,9);return make(a*b+' ÷ '+b,a,'Pembagian adalah kebalikan perkalian.',[a*b,a+b,a-b])},
()=>{let a=R(2,15),b=R(2,15);return make('FPB dari '+a*6+' dan '+b*6,6*gcd(a,b),'Cari faktor persekutuan terbesar.',[6,a*b,6*a*b])},
()=>{let a=R(2,20),b=R(2,9);return make(a+'² − '+b+'²',a*a-b*b,'Hitung kedua kuadrat, lalu kurangkan.',[(a-b)**2,a*a+b*b,a-b])},
()=>{let a=R(2,9),b=R(3,20);return make('1/'+a+' dari '+a*b,b,'Bagi jumlah dengan '+a,[a,a*b,b*a*a])}],
1200:[
()=>{let p=R(2,9)*5,v=R(10,80)*20;return make(p+'% dari '+v,p*v/100,'Kalikan '+v+' dengan '+p+'/100.',[v-p,v*(100-p)/100,p*v])},
()=>{let a=R(2,9),b=R(2,9),k=R(3,20);return make('Rasio A:B = '+a+':'+b+'. Total '+(a+b)*k+'. Berapa A?',a*k,'Total dibagi '+(a+b)+', lalu kali '+a,[b*k,k,(a+b)*k])},
()=>{let a=R(10,40)*1000,p=R(1,5)*10;return make('Harga Rp'+a+' diskon '+p+'%. Harga akhir?',a*(100-p)/100,'Harga akhir = harga awal × '+(100-p)+'%.',[a*p/100,a*(100+p)/100,a-p])},
()=>{let a=R(10,50),b=R(2,9);return make('Rata-rata '+(a-b)+', '+a+', '+(a+b)+'?',a,'Jumlah ketiga angka dibagi tiga.',[a-b,a+b,3*a])},
()=>{let a=R(2,12),b=R(2,8);return make('Kecepatan '+a*10+' km/jam selama '+b+' jam. Jarak (km)?',a*10*b,'Jarak = kecepatan × waktu.',[a*10+b,a*b,a*10])}],
1600:[
()=>{let x=R(2,20),y=R(2,9),z=R(3,30);return make('Jika '+y+'x + '+z+' = '+(y*x+z)+', nilai x?',x,'Kurangi '+z+', lalu bagi '+y,[y*x,x+z,x*y+z])},
()=>{let a=R(2,12),b=R(2,8),c=R(2,8);return make('KPK dari '+a*b+' dan '+a*c,a*b*c/gcd(b,c),'KPK = hasil kali kedua bilangan / FPB.',[a,a*b*c,a*(b+c)])},
()=>{let a=R(2,9),b=R(2,9),k=R(2,10);return make('Jika x + y = '+(a+b)*k+' dan x − y = '+(a-b)*k+', nilai x?',a*k,'Jumlahkan persamaan, lalu bagi dua.',[b*k,(a+b)*k,(a-b)*k])},
()=>{let a=R(2,8),b=R(2,9);return make('Deret: '+[0,1,2,3].map(i=>a+b*i).join(', ')+', …',a+4*b,'Beda tetap '+b,[a+5*b,a+3*b,a+4+b])},
()=>{let a=R(2,9),b=R(2,6);return make('Deret: '+[0,1,2,3].map(i=>a*b**i).join(', ')+', …',a*b**4,'Rasio tetap '+b,[a*b**3+b,a*b**5,a*b**3])}],
2000:[
()=>{let x=R(2,12),k=R(2,7);return make([0,1,2,3,4].map(i=>x+k*i*(i+1)/2).join(', ')+', …',x+k*15,'Selisih naik '+k+' setiap langkah.',[x+k*14,x+k*10+k,x+k*21])},
()=>{let a=R(10,50)*1000;return make('Harga Rp'+a+' naik 20%, lalu turun 20%. Harga akhir?',a*96/100,'1,2 × 0,8 = 0,96 dari harga awal.',[a,a*80/100,a*104/100])},
()=>{let a=R(2,8),k=R(2,6);return make(a+' pekerja menyelesaikan tugas dalam '+k*6+' hari. Jika pekerja menjadi '+a*3+', berapa hari?',k*2,'Pekerja × hari konstan.',[k*6,k*18,k*3])},
()=>{let a=R(2,9),b=R(2,9),k=R(2,10);return make('Rata-rata 4 angka adalah '+(a+b)*k+'. Tiga angka pertama masing-masing '+a*k+'. Angka keempat?',(a+4*b)*k,'Total empat angka dikurangi jumlah tiga angka.',[(a+b)*k,b*k,4*(a+b)*k])},
()=>{let a=R(2,9),b=R(2,9);return make('Pola: '+[a,b,a+2,b+3,a+4,b+6,a+6].join(', ')+', …',b+9,'Posisi ganjil +2, posisi genap +3.',[a+8,b+6,b+12])}]
};function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function generate(d){const list=groups[d];const q=list[R(0,list.length-1)]();const opts=new Set([q.answer]);for(const v of q.wrong)if(Number.isSafeInteger(v))opts.add(v);for(let k=1;opts.size<4;k++)opts.add(q.answer+k);const choices=[...opts].slice(0,4);for(let i=3;i>0;i--){const j=R(0,i);[choices[i],choices[j]]=[choices[j],choices[i]]}return {...q,choices,d}}return {generate,groups}})();