/* Numerical generators: twenty templates per difficulty. */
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
};
const add=(d,fn)=>groups[d].push(()=>{const a=R(2,20),b=R(2,9),c=R(2,12);const [text,answer,explain]=fn(a,b,c);return make(text,answer,explain,[answer-1,answer+1,answer+2])});
[
(a,b)=>[`${a*10} − ${b}`,a*10-b,'Kurangkan bilangan.'],
(a,b)=>[`${a+20} × ${b}`,(a+20)*b,'Gunakan distributif.'],
a=>[`√${a*a}`,a,'Akar adalah kebalikan kuadrat.'],
a=>[`${a}³`,a**3,'Kalikan tiga faktor yang sama.'],
a=>[`10% dari ${a*10}`,a,'Bagi 10.'],
a=>[`25% dari ${a*4}`,a,'Bagi 4.'],
a=>[`75% dari ${a*4}`,3*a,'Ambil tiga perempat.'],
(a,b)=>[`(${a} + ${b}) × 2`,2*(a+b),'Kerjakan kurung dahulu.'],
(a,b)=>[`${a} × ${b} − ${a}`,a*(b-1),'Faktorkan bilangan pertama.'],
a=>[`${a} jam = ... menit`,60*a,'Satu jam 60 menit.'],
a=>[`${a} kg = ... gram`,1000*a,'Satu kg 1000 gram.'],
(a,b)=>[`Keliling persegi panjang ${a} × ${b} cm?`,2*(a+b),'Keliling = 2(p+l).'],
a=>[`Luas persegi sisi ${a} cm?`,a*a,'Luas = sisi kuadrat.'],
(a,b)=>[`Sisa pembagian ${a*b+1} oleh ${b}?`,1,'Kelipatan pembagi ditambah satu.'],
a=>[`Bulatkan ${10*a+7} ke puluhan terdekat.`,10*(a+1),'Satuan 7 dibulatkan naik.']
].forEach(fn=>add(800,fn));
[
(a,b)=>[`(${a}/${b} + ${a}/${b}) × ${b}`,2*a,'Jumlahkan pembilang.'],
a=>[`0,25 × ${4*a}`,a,'0,25 = 1/4.'],
a=>[`Harga Rp${1000*a} naik 15%. Harga baru?`,1150*a,'Kalikan 1,15.'],
a=>[`Harga setelah diskon 20% Rp${800*a}. Harga awal?`,1000*a,'Bagi dengan 0,8.'],
(a,b)=>[`Jarak ${a*b} km dalam ${b} jam. Kecepatan (km/jam)?`,a,'Jarak dibagi waktu.'],
(a,b)=>[`Jarak ${a*b} km, laju ${a} km/jam. Waktu (jam)?`,b,'Jarak dibagi laju.'],
(a,b)=>[`Luas segitiga alas ${2*a} cm, tinggi ${b} cm?`,a*b,'Setengah alas kali tinggi.'],
(a,b,c)=>[`Volume balok ${a} × ${b} × ${c} cm?`,a*b*c,'Panjang × lebar × tinggi.'],
a=>[`Median: ${[a+5,a,a+2,a+9,a+3].join(', ')}?`,a+3,'Urutkan, ambil nilai tengah.'],
a=>[`Modus: ${[a,a+1,a+2,a,a+3].join(', ')}?`,a,'Nilai paling sering.'],
(a,b)=>[`${b} buku seharga Rp${a*b*1000}. Harga satu?`,a*1000,'Bagi harga total.'],
a=>[`Usia A ${a} tahun, B dua kali A. Jumlah?`,3*a,'A + 2A.'],
a=>[`Untung Rp${200*a} dari modal Rp${1000*a}. Persen untung?`,20,'Untung / modal × 100%.'],
a=>[`Skala 1:1000, jarak peta ${a} cm. Jarak nyata (m)?`,10*a,'Kalikan 1000 lalu bagi 100.'],
a=>[`Debit ${a} L/menit selama 15 menit. Volume (L)?`,15*a,'Debit × waktu.']
].forEach(fn=>add(1200,fn));

[
(a,b)=>[`Jika ${b}(x − 2) = ${b*a}, x?`,a+2,'Bagi koefisien lalu tambah 2.'],
(a,b)=>[`Jika x/${b} + 3 = ${a+3}, x?`,a*b,'Kurangi 3 lalu kalikan penyebut.'],
a=>[`Jumlah 5 bilangan bulat berurutan mulai ${a}?`,5*a+10,'Lima kali bilangan tengah.'],
a=>[`Jumlah 6 bilangan genap berurutan mulai ${2*a}?`,12*a+30,'Jumlah deret beda 2.'],
(a,b)=>[`Suku ke-12 deret aritmetika a=${a}, beda=${b}?`,a+11*b,'Un = a + (n−1)b.'],
a=>[`Jumlah 10 suku deret ${a}, ${a+2}, ${a+4}, ...?`,10*a+90,'Sn = n(a+Un)/2.'],
a=>[`Suku ke-6 deret ${a}, ${2*a}, ${4*a}, ...?`,32*a,'Kalikan suku awal dengan 2 pangkat 5.'],
a=>[`Rata-rata 5 angka ${a}. Ditambah angka ${a+6}. Rata-rata baru?`,a+1,'Total baru dibagi 6.'],
a=>[`Rata-rata 8 nilai ${a}. Nilai ${a+7} dihapus. Rata-rata baru?`,a-1,'Kurangi nilai dari total lalu bagi 7.'],
(a,b)=>[`Dua kendaraan saling mendekat, laju ${a} dan ${2*a} km/jam, jarak ${3*a*b} km. Bertemu setelah ... jam.`,b,'Jarak dibagi jumlah laju.'],
(a,b)=>[`A ${3*a} km/jam mengejar B ${2*a} km/jam. Selisih awal ${a*b} km. Waktu (jam)?`,b,'Jarak awal dibagi selisih laju.'],
a=>[`Modal Rp${1000*a} rugi 15%. Harga jual?`,850*a,'Harga jual = 85% modal.'],
(a,b)=>[`Rp${1000*a} bunga tunggal 10% per tahun selama ${b} tahun. Saldo?`,1000*a+100*a*b,'Modal + bunga per tahun × waktu.'],
(a,b)=>[`Persegi panjang luas ${a*b} cm², lebar ${a} cm. Keliling?`,2*(a+b),'Panjang = luas / lebar.'],
a=>[`Peluang mengambil merah dari ${a} merah dan ${3*a} biru (dalam %)?`,25,'Merah dibagi total × 100%.']
].forEach(fn=>add(1600,fn));
[
a=>[`Harga Rp${1000*a} diskon 10% lalu 20%. Harga akhir?`,720*a,'Kalikan 0,9 × 0,8.'],
a=>[`Modal Rp${10000*a} bunga majemuk 10% selama 2 tahun. Saldo?`,12100*a,'Modal × 1,1².'],
a=>[`A dan B masing-masing selesai dalam ${2*a} hari. Bersama (hari)?`,a,'Jumlahkan laju kerja.'],
a=>[`A selesai dalam ${3*a} hari, B ${6*a} hari. Bersama (hari)?`,2*a,'1/T = 1/(3a) + 1/(6a).'],
(a,b)=>[`Pipa mengisi ${3*a} L/menit, bocor ${a} L/menit. Isi ${2*a*b} L butuh ... menit.`,b,'Volume dibagi debit bersih.'],
(a,b)=>[`Campur ${a} L larutan ${2*b}% dengan ${a} L larutan ${6*b}%. Konsentrasi (%)?`,4*b,'Rata-rata dengan volume sama.'],
a=>[`Rata-rata ${a} siswa 70 dan ${2*a} siswa 85. Rata-rata gabungan?`,80,'Jumlah nilai dibagi jumlah siswa.'],
a=>[`Deret ${[1,2,3,4,5].map(i=>a*i*i).join(', ')}, ...`,36*a,'Pola a × n².'],
a=>[`Deret ${[1,2,3,4].map(i=>a*i**3).join(', ')}, ...`,125*a,'Pola a × n³.'],
(a,b)=>[`Deret ${[a,b,a+b,a+2*b,2*a+3*b].join(', ')}, ...`,3*a+5*b,'Jumlah dua suku sebelumnya.'],
a=>[`Ada ${a} peserta. Setiap pasangan berjabat tangan sekali. Total?`,a*(a-1)/2,'Kombinasi n pilih 2.'],
a=>[`Dari ${a} orang dipilih ketua dan wakil. Banyak susunan?`,a*(a-1),'Urutan jabatan berbeda.'],
a=>[`Pergi ${2*a} km/jam, pulang ${6*a} km/jam, jarak sama. Laju rata-rata?`,3*a,'Rata-rata harmonik = 2ab/(a+b).'],
(a,b)=>[`Usia A tiga kali B. Selisih ${2*a} tahun. Jumlah usia ${b} tahun lagi?`,4*a+2*b,'B=a, A=3a; tambah usia keduanya.'],
a=>[`Harga setelah kenaikan 25% Rp${1250*a}. Jika harga awal turun 10%, menjadi?`,900*a,'Bagi 1,25 lalu kali 0,9.']
].forEach(fn=>add(2000,fn));
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}function generate(d){const list=groups[d];const q=list[R(0,list.length-1)]();const opts=new Set([q.answer]);for(const v of q.wrong)if(Number.isSafeInteger(v))opts.add(v);for(let k=1;opts.size<4;k++)opts.add(q.answer+k);const choices=[...opts].slice(0,4);for(let i=3;i>0;i--){const j=R(0,i);[choices[i],choices[j]]=[choices[j],choices[i]]}return {...q,choices,d}}return {generate,groups}})();