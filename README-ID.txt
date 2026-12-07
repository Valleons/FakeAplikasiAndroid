FAKE APLIKASI - PROYEK ANDROID + BUILD APK DARI HP

Proyek ini berisi source Android WebView untuk membungkus prototipe HTML/CSS/JS Fake Aplikasi.
Ikon aplikasi hanya pajangan; tidak membuka aplikasi asli.

MEMBANGUN APK DENGAN HP MELALUI GITHUB ACTIONS:
1. Ekstrak ZIP ini di HP.
2. Buka github.com melalui browser dan masuk/buat akun.
3. Buat repository baru (misalnya fake-aplikasi), pilih Public atau Private.
4. Upload seluruh ISI folder FakeAplikasiAndroid ke repository, termasuk folder tersembunyi .github.
5. Buka tab Actions pada repository. Jika diminta, aktifkan Actions.
6. Pilih workflow "Build Fake Aplikasi APK".
7. Tekan "Run workflow".
8. Tunggu sampai proses selesai dengan tanda hijau.
9. Buka hasil run tersebut, cari bagian Artifacts, lalu download "Fake-Aplikasi-debug".
10. Ekstrak ZIP artifact; file app-debug.apk adalah APK untuk dicoba dipasang.

CATATAN:
- Build dilakukan di server GitHub, bukan langsung di HP.
- Jangan unggah token, password, atau data pribadi ke repository.
- APK debug untuk uji coba; bukan rilis Play Store.
- Jika workflow gagal, kirim screenshot bagian error agar bisa diperbaiki.
