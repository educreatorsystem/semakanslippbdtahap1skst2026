# Portal SEMAKAN PENTAKSIRAN MURID — SK Sungai Tiram

Pakej GitHub Pages + Google Apps Script. Reka bentuk mengikut rujukan: latar abstrak biru–ungu–merah beranimasi, tajuk emas berkilauan, lencana sekolah dan kad carian putih. Tiada pemasangan npm atau proses build diperlukan.

## Kandungan dan destinasi

| Fail | Letakkan di |
| --- | --- |
| `index.html` | Akar repository GitHub |
| `.nojekyll` | Akar repository GitHub (pilihan untuk halaman HTML ini) |
| `appscript/Code.gs` | Editor Google Apps Script, fail `Code.gs` |
| `appscript/Portal.html` | Editor Google Apps Script, fail HTML bernama `Portal` |
| `appscript/appsscript.json` | Manifest Google Apps Script |

Anda boleh menyimpan keseluruhan pakej dalam repository sebagai kod sumber. Menyimpan folder `appscript` di GitHub sahaja TIDAK memasang atau mengemas kini Apps Script. Jangan muat naik slip, senarai KP atau data murid ke repository.

## 1. Sediakan Google Drive

Folder telah dikonfigurasi: `17nI4BQdj0Zc5JPPjo6GopwiFssaUxXgU`.

- Letakkan slip terus di dalam folder ini; subfolder tidak dicari.
- Satu fail bagi setiap murid. Nama fail mestilah KP/ID sahaja, diikuti sambungan fail, contohnya `120101011234.pdf`, `120101-01-1234.pdf` atau `C8173810.pdf` (contoh format sahaja).
- PDF, PNG dan JPG/JPEG disokong. Had setiap fail: 8 MB.
- ID tidak terhad kepada 12 digit atau panjang tertentu (maksimum input 64 aksara). Huruf besar/kecil, ruang dan semua tanda baca diabaikan ketika memadankan ID. Contoh `C NO.0141377.pdf` sepadan dengan input `c no.0141377` atau `CNO0141377`; `146971XA.pdf` sepadan dengan `146971xa`. Huruf NO dikekalkan sebagai sebahagian ID. Carian memerlukan padanan penuh selepas normalisasi; ia tidak meneka nombor atau menggunakan padanan separa. Nama seperti `120101011234 - Ali.pdf` tidak dipadankan.
- Jika terdapat dua nama yang memadankan ID sama, sistem meminta pengguna menghubungi sekolah; ia tidak memilih slip secara rawak.
- Kekalkan perkongsian folder/fail pada Restricted. Akaun yang menerbitkan Apps Script mesti mempunyai akses membaca semua slip.

## 2. Pasang Apps Script

1. Buka projek Apps Script asal yang menghasilkan URL `/exec` anda. URL `/exec` bukan editor kod; cari projek asal melalui dashboard Apps Script.
2. Gantikan kandungan `Code.gs` dengan kandungan `appscript/Code.gs` dalam pakej ini.
3. Tekan **+ → HTML**, namakan `Portal`, kemudian tampal keseluruhan kandungan `appscript/Portal.html`. Nama mesti tepat `Portal`.
4. Di **Project Settings**, aktifkan paparan fail manifest `appsscript.json`. Gantikan manifest dengan fail yang disediakan untuk projek portal khusus ini. Jika projek asal turut menjalankan fungsi lain, gabungkan konfigurasi dan skop yang diperlukan; jangan padam konfigurasi fungsi lain.
5. Simpan semua fail.
6. Pilih **Deploy → Manage deployments → pilih deployment web app asal → Edit (ikon pensel)**.
7. Pilih **Version → New version**. Tetapkan **Execute as: Me** dan **Who has access: Anyone** jika akses tanpa log masuk diperlukan.
8. Klik **Deploy** dan selesaikan kebenaran Google dengan akaun pemilik. Jika domain sekolah menyekat akses awam, pentadbir domain perlu membenarkannya; kod tidak boleh memintas sekatan itu.
9. Dengan mengemas kini deployment asal, URL sedia ada kekal. Jika anda membuat deployment baharu dan URL berubah, kemas kini DUA URL di `index.html` (iframe dan pautan tab baharu).

URL yang sudah dimasukkan dalam `index.html`:

https://script.google.com/macros/s/AKfycbyHGJKIHcFB9_H6WvwTZhGJjgA9EJGPVtIEZuEpiF9oxsBgb53cPiqlFCr7JKAAMhul/exec

Kod lama pada URL tersebut tidak serasi secara automatik. Anda mesti memasang KEDUA-DUA `Code.gs` dan `Portal.html`, kemudian memilih New version. Menekan Save sahaja tidak mengemas kini deployment.

## 3. Terbitkan di GitHub Pages

1. Ekstrak ZIP pada komputer.
2. Cipta repository GitHub atau buka repository pilihan anda.
3. Pilih **Add file → Upload files**. Muat naik kandungan folder pakej, bukan fail ZIP. Pastikan `index.html` berada terus di akar repository.
4. Commit fail ke branch `main`.
5. Buka **Settings → Pages**. Pada **Build and deployment**, pilih **Deploy from a branch**, branch `main`, folder `/(root)`, kemudian Save.
6. Tunggu deployment GitHub Pages selesai. Buka URL yang diberikan GitHub, lazimnya `https://NAMA-PENGGUNA.github.io/NAMA-REPO/`.
7. Uji dalam tetingkap peribadi/Incognito. Jika iframe disekat peranti, gunakan pautan **Buka portal dalam tab baharu** di bawah halaman.

## 4. Ujian sebelum diedarkan kepada ibu bapa

- Uji nombor yang sepadan dengan satu slip sebenar: pastikan kandungan slip betul, pratonton muncul dan muat turun boleh dibuka.
- Uji nombor tidak wujud, input kosong atau tanda baca sahaja dan nombor dengan sengkang.
- Uji pada telefon. Sesetengah pelayar telefon tidak memaparkan PDF terbenam; gunakan Muat turun slip.
- Tutup slip menggunakan butang Tutup slip, terutama pada peranti berkongsi.
- Uji dari akaun yang bukan pemilik atau Incognito untuk mengesahkan tetapan Anyone.

## Cara sistem berfungsi

GitHub Pages memaparkan web app Apps Script dalam iframe. Antaramuka memanggil `searchSlip` menggunakan `google.script.run`. Apps Script mencari padanan tepat dalam folder, membaca fail, lalu menghantar kandungan base64 kepada pelayar. Pelayar membina Blob untuk pratonton dan muat turun. Kaedah ini tidak memerlukan JSONP, akses CORS terus dari GitHub, atau perkongsian fail Drive secara awam. Fail hanya dimuat turun apabila pengguna memilih butang muat turun.

Nombor KP tidak dihantar sebagai parameter URL, tidak disimpan dalam localStorage, dan tidak direkod oleh kod ini. Data slip berada dalam memori pelayar semasa dibuka; menutup slip melepaskan URL Blob. Ini bukan jaminan pemadaman salinan yang telah dimuat turun atau disimpan oleh pelayar.

## Batasan akses dan operasi

Carian KP sahaja bukan pengesahan identiti. Sesiapa yang mengetahui atau meneka KP/ID boleh mendapatkan slip melalui web app yang terbuka. Versi ini mengikut permintaan carian satu medan; ia tidak menyediakan log masuk, OTP atau perlindungan cubaan automatik. Untuk kawalan akses lebih ketat, tambah pengesahan penjaga/OTP sebelum penggunaan yang memerlukannya.

Folder kekal Restricted tetapi web app yang berjalan sebagai pemilik membekalkan slip kepada pencari. `ALLOWALL` membolehkan GitHub membenamkan portal, dan juga membolehkan laman lain membenamkannya. Jangan anggap tetapan Restricted sebagai sekatan akses bagi orang yang mengetahui KP.

Carian membaca fail dalam folder setiap kali (maksimum 10,000 fail / kira-kira 45 saat sebelum mesej had masa). Folder besar atau ramai pelawat boleh mencapai had Apps Script. Tiada jaminan kapasiti trafik tinggi. Elakkan nama berganda; sistem ini untuk satu set slip aktif, bukan pemilihan pelbagai peperiksaan.

Logo dimuatkan dari URL imej yang diberikan. Jika hos imej itu tidak boleh dicapai, logo mungkin tidak muncul. Antaramuka dan carian masih boleh berfungsi.

## Penyelesaian masalah

| Gejala | Semakan |
| --- | --- |
| Antaramuka lama muncul | Edit deployment asal, pilih New version dan Deploy. Muat semula halaman. |
| Diminta log masuk / tiada akses | Semak Execute as Me, Who has access Anyone dan polisi domain. |
| Slip tiada | Semak folder, nama fail, sambungan, dan pastikan tiada subfolder. |
| Slip tidak dapat dicapai | Pastikan akaun deployment boleh membaca folder; semak kebenaran dan kuota Apps Script. |
| Lebih daripada satu slip | Pindahkan slip lama keluar dari folder aktif atau betulkan nama yang berganda. |
| Pratonton PDF kosong | Cuba muat turun; sokongan pratonton bergantung pada pelayar. |
| Membuka Portal.html pada komputer | Hanya pratonton visual; `google.script.run` tersedia dalam Apps Script sahaja. |

## Status pengesahan pakej

Logik pelayan telah diuji secara setempat menggunakan Drive olok-olok untuk input tidak sah, padanan KP bersengkang, ID berhuruf, tiada padanan, nama berganda, padanan separa, saiz terlalu besar, jenis fail tidak disokong dan ralat Drive. Sintaks JavaScript antaramuka turut disemak. Ini bukan ujian terhadap data Drive sebenar. Deployment Apps Script dan GitHub belum dilakukan oleh penyedia pakej; uji pratonton serta muat turun sebenar selepas pemasangan.

Rujukan rasmi:
- https://developers.google.com/apps-script/guides/html/communication
- https://developers.google.com/apps-script/guides/web
- https://developers.google.com/apps-script/reference/html/html-output

## Kemas kini v1.2

Gantikan Code.gs DAN Portal.html dalam Apps Script, kemudian Deploy → Manage deployments → Edit → New version → Deploy. URL deployment kekal sama jika deployment asal dikemas kini. Fail GitHub index.html terus menggunakan URL yang sama. Animasi boleh dijeda dan menghormati tetapan reduced motion peranti.
