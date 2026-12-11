'use strict';
/* مجالس الإقراء: الترجمة الإندونيسية (نسخة إندونيسيا quran-web-rd-idn).
   المفاتيح هي النصوص العربية كما تمر بـ T() في majalis.js، وتلميح المجالس في TIPS، وعنوان الزر.
   يُحمَّل بعد i18n.js وملف اللغة وقبل majalis.js، فيُضاف إلى LANG_DICT.
   المصطلحات: المقرئ = Ustaz، والمقرئة = Ustazah، والطالب = santri، والتسميع = setoran، والرقم السري = PIN. */
const MJ_ID = {
  // الأسماء العامة
  'مجالس الإقراء': 'Majelis Iqra’',
  'قسم الرجال': 'Bagian Laki-laki', 'قسم النساء': 'Bagian Perempuan',
  'المقرئ': 'Ustaz', 'المقرئة': 'Ustazah',
  'صاحب المشروع': 'Pemilik Proyek', 'اللجنة': 'Komite',
  '، ': ', ',
  'رجوع': 'Kembali', 'إغلاق': 'Tutup',
  // الروايات والمستويات والتقديرات
  'حفص عن عاصم': 'Hafs dari ‘Ashim', 'شعبة عن عاصم': 'Syu‘bah dari ‘Ashim', 'ورش عن نافع': 'Warsy dari Nafi‘',
  'قالون عن نافع': 'Qalun dari Nafi‘', 'الدوري عن أبي عمرو': 'Ad-Duri dari Abu ‘Amr', 'القراءات العشر': 'Qira’at Sepuluh',
  'تصحيح التلاوة': 'Perbaikan bacaan', 'مراجعة الحفظ': 'Muraja’ah hafalan', 'الختم للإجازة': 'Khatam untuk ijazah',
  'ممتاز': 'Istimewa', 'جيد جدًّا': 'Sangat baik', 'جيد': 'Baik', 'يحتاج إلى مراجعة': 'Perlu diulang',
  'لم يُقيَّم بعد': 'Belum dinilai',
  // البيانات التجريبية
  'الشيخ عبد الله بن سالم': 'Syekh Abdullah bin Salim', 'الشيخ محمد بن إبراهيم': 'Syekh Muhammad bin Ibrahim',
  'الشيخ خالد بن عمر': 'Syekh Khalid bin Umar', 'الأستاذة فاطمة بنت أحمد': 'Ustazah Fatimah binti Ahmad',
  'الأستاذة مريم بنت عبد العزيز': 'Ustazah Maryam binti Abdul Aziz',
  'إجازة في رواية حفص عن عاصم من طريق الشاطبية': 'Ijazah riwayat Hafs dari ‘Ashim melalui jalur Asy-Syathibiyyah',
  'إجازة في القراءات العشر من طريقي الشاطبية والدرة': 'Ijazah Qira’at Sepuluh melalui jalur Asy-Syathibiyyah dan Ad-Durrah',
  'إجازة في رواية ورش عن نافع من طريق الأزرق': 'Ijazah riwayat Warsy dari Nafi‘ melalui jalur Al-Azraq',
  'إجازة في روايتي حفص وشعبة عن عاصم': 'Ijazah riwayat Hafs dan Syu‘bah dari ‘Ashim',
  'يُعرض هنا سند الإجازة كما في صورتها، من المقرئ إلى النبي ﷺ.': 'Di sini ditampilkan sanad ijazah sebagaimana tertulis pada ijazahnya, dari sang guru hingga Nabi ﷺ.',
  'يُعرض هنا سند الإجازة كما في صورتها.': 'Di sini ditampilkan sanad ijazah sebagaimana tertulis pada ijazahnya.',
  'بعد الفجر، وبعد العشاء': 'Setelah Subuh dan setelah Isya', 'بعد العصر': 'Setelah Asar', 'بعد المغرب': 'Setelah Magrib',
  'الضحى، وبعد العصر': 'Waktu Duha dan setelah Asar',
  'صبور ودقيق في التصحيح، ويشرح سبب الخطأ.': 'Sabar dan teliti dalam mengoreksi, serta menjelaskan sebab kesalahan.',
  'ملاحظاته الصوتية واضحة.': 'Catatan suaranya jelas.', 'متقن، والمتابعة منتظمة.': 'Bacaannya mutqin dan pendampingannya teratur.',
  'أسلوب لطيف وتصحيح دقيق.': 'Cara mengajarnya lembut dan koreksinya teliti.',
  // التسجيل
  'لم يُسمح باستعمال الميكروفون': 'Izin mikrofon tidak diberikan', 'أعد التسجيل': 'Rekam ulang', 'إيقاف': 'Berhenti',
  'لا يوجد تسجيل': 'Tidak ada rekaman',
  'سورة {0}، الآية {1}': 'Surah {0}, ayat {1}', 'سورة {0}، الآيات {1}–{2}': 'Surah {0}, ayat {1}–{2}',
  // الرقم السري
  'الرقم السري': 'PIN', '(٤ إلى ٨ أرقام)': '(4–8 angka)', 'أعد كتابة الرقم السري': 'Ketik ulang PIN',
  'الرقم السري من ٤ إلى ٨ أرقام': 'PIN terdiri dari 4 sampai 8 angka', 'الرقمان السريان مختلفان': 'Kedua PIN tidak sama',
  // البوابة
  'قناة بين المقرئين المعتمدين والطلاب: تختار مقرئك، وتسمّع عليه من المصحف، فيصحح لك على الكلمات نفسها ويتابع مستواك. والقناة قسمان منفصلان: رجال ونساء.':
    'Saluran antara para ustaz/ustazah yang tersertifikasi dan para santri: Anda memilih guru, menyetorkan bacaan dari mushaf kepadanya, lalu ia mengoreksi langsung pada kata-katanya dan memantau tingkatan Anda. Saluran ini terbagi dua bagian terpisah: laki-laki dan perempuan.',
  'الدخول': 'Masuk', 'دخول الطالب': 'Masuk sebagai santri', 'دخول المقرئ': 'Masuk sebagai ustaz/ustazah',
  'دخول اللجنة': 'Masuk sebagai komite', 'دخول صاحب المشروع': 'Masuk sebagai pemilik proyek',
  'حساب جديد': 'Akun baru', 'سجّل طالبًا أو طالبة، واختر مقرئك': 'Daftar sebagai santri dan pilih guru Anda',
  'تقدّم مقرئًا أو مقرئة: اطلب الاعتماد من اللجنة': 'Daftar sebagai ustaz/ustazah: ajukan persetujuan kepada komite',
  'تصفّح المقرئين المعتمدين': 'Lihat para guru yang tersertifikasi',
  'نموذج تجريبي: البيانات على هذا الجهاز وحده. المقرئون الموجودون أسماء تجريبية، ورقمهم السري {0}، ويُدخل كلٌّ منهم برقم إقرائه.':
    'Versi uji coba: data hanya tersimpan di perangkat ini. Para guru yang tercantum adalah nama contoh; PIN mereka {0}, dan masing-masing masuk dengan nomor iqra’-nya.',
  // الدخول
  'رقم العضو في اللجنة': 'Nomor anggota komite', 'رقم الإقراء': 'Nomor iqra’', 'رقم الطالب': 'Nomor santri', 'دخول': 'Masuk',
  'للتجربة: رقم الإقراء {0} والرقم السري {1}.': 'Untuk mencoba: nomor iqra’ {0} dan PIN {1}.',
  'أعضاء اللجنة يضيفهم صاحب المشروع، ويعطي كل عضو رقمه ورقمه السري.': 'Anggota komite ditambahkan oleh pemilik proyek, yang memberi setiap anggota nomor dan PIN-nya.',
  'رقم الطالب يُعطى عند التسجيل، ويُفعَّل الدخول به بعد قبول المقرئ.': 'Nomor santri diberikan saat pendaftaran, dan dapat dipakai masuk setelah diterima oleh gurunya.',
  'الرقم السري غير صحيح': 'PIN salah', 'الرقم أو الرقم السري غير صحيح': 'Nomor atau PIN salah',
  'طلبك بانتظار اعتماد اللجنة': 'Pengajuan Anda menunggu persetujuan komite', 'تسجيلك بانتظار قبول {0}': 'Pendaftaran Anda menunggu diterima oleh {0}',
  'هذا الحساب غير مفعّل': 'Akun ini tidak aktif',
  'صاحب المشروع: الرقم السري': 'Pemilik proyek: PIN',
  'هذا أول دخول لصاحب المشروع على هذا الجهاز. اختر رقمك السري، وستدخل به من رابطك الخاص.': 'Ini pertama kalinya pemilik proyek masuk di perangkat ini. Pilih PIN Anda; Anda akan masuk dengannya melalui tautan khusus Anda.',
  'احفظ وادخل': 'Simpan dan masuk', 'حُفظ رقمك السري': 'PIN Anda tersimpan',
  // الحساب
  'خروج من الحساب': 'Keluar dari akun', 'رقم إقراء {0}': 'No. iqra’ {0}', 'لا تقييم بعد': 'Belum ada penilaian',
  'مقرئتي': 'Ustazah saya', 'مقرئي': 'Ustaz saya', 'بانتظار القبول': 'Menunggu diterima',
  // صاحب المشروع
  'نظرة عامة': 'Ringkasan', 'مقرئون معتمدون': 'Guru tersertifikasi', 'طلبات اعتماد': 'Pengajuan sertifikasi', 'طلاب': 'Santri',
  'تسميعات': 'Setoran', 'أعضاء اللجنة': 'Anggota komite', 'رقم {0}': 'No. {0}', 'موقوف': 'Dinonaktifkan', 'فعّل': 'Aktifkan', 'أوقف': 'Nonaktifkan',
  'لم يُضف أحد بعد.': 'Belum ada yang ditambahkan.', 'إضافة عضو في اللجنة': 'Tambah anggota komite', 'الاسم': 'Nama', 'القسم:': 'Bagian:',
  'رقمه السري': 'PIN-nya', 'أضف العضو': 'Tambahkan anggota', 'المقرئون': 'Para guru', 'معتمد': 'Tersertifikasi',
  'بانتظار اللجنة': 'Menunggu komite', 'تجريبي': 'contoh', 'خصائص صاحب المشروع': 'Fitur khusus pemilik proyek',
  'تُتفق لاحقًا، ولا يطّلع عليها غير صاحب المشروع.': 'Akan disepakati kemudian, dan hanya dapat dilihat oleh pemilik proyek.',
  'امسح بيانات التجربة كلها': 'Hapus semua data uji coba', 'اكتب اسم العضو': 'Tulis nama anggota',
  'أُضيف العضو، ورقمه {0}': 'Anggota ditambahkan, nomornya {0}',
  'تُمسح كل بيانات التجربة على هذا الجهاز (الحسابات والتسميعات والتقييمات)، ويبقى رقمك السري. أتابع؟': 'Semua data uji coba di perangkat ini (akun, setoran, dan penilaian) akan dihapus, sedangkan PIN Anda tetap. Lanjutkan?',
  'مُسحت بيانات التجربة': 'Data uji coba telah dihapus',
  // اللجنة
  'اعتُذر': 'Ditolak', 'جديد': 'Baru', 'الرواية': 'Riwayat', 'الإجازة': 'Ijazah', 'السند': 'Sanad', 'الأوقات': 'Waktu',
  'المستويات': 'Tingkatan', 'تاريخ الطلب': 'Tanggal pengajuan', 'صورة الإجازة': 'Foto ijazah', 'لم تُرفق صورة الإجازة.': 'Foto ijazah tidak dilampirkan.',
  'تلاوته:': 'Bacaannya:', 'لم يُرفق تسجيل.': 'Rekaman tidak dilampirkan.', 'اعتمد برقم الإقراء {0}': 'Setujui dengan nomor iqra’ {0}', 'اعتذر': 'Tolak',
  'لجنة الاعتماد · {0}': 'Komite sertifikasi · {0}',
  'تستمع اللجنة إلى تلاوة المتقدم، وتتحقق من الإجازة وسندها، ثم تعتمد أو تعتذر. ولا يدخل المقرئ ولا تظهر صفحته للطلاب إلا بعد الاعتماد.':
    'Komite mendengarkan bacaan pendaftar, memeriksa ijazah dan sanadnya, lalu menyetujui atau menolak. Guru tidak dapat masuk dan halamannya tidak tampil bagi santri kecuali setelah disetujui.',
  'طلبات الاعتماد': 'Pengajuan sertifikasi', 'لا طلبات في هذا القسم.': 'Tidak ada pengajuan di bagian ini.',
  'اعتُمد برقم الإقراء {0}': 'Disetujui dengan nomor iqra’ {0}',
  // المقرئ
  'لوحة المقرئ': 'Panel ustaz', 'لوحة المقرئة': 'Panel ustazah', 'طلبات الانضمام': 'Permintaan bergabung', 'اقبل': 'Terima',
  'لا طلبات جديدة.': 'Tidak ada permintaan baru.', 'تسميعات بانتظار التصحيح': 'Setoran menunggu koreksi', 'لا شيء الآن.': 'Belum ada.',
  'طلابي ومستوياتهم': 'Santri saya dan tingkatannya', 'طالباتي ومستوياتهن': 'Santriwati saya dan tingkatannya',
  '{0} تسميع، صُحِّح منها {1}': '{0} setoran, {1} sudah dikoreksi', 'لا طلاب بعد.': 'Belum ada santri.', 'ما يراه الطلاب': 'Yang dilihat santri',
  'قُبل، ويدخل الآن برقمه {0}': 'Diterima; kini ia dapat masuk dengan nomornya {0}',
  // الطالب
  'مجالس الإقراء · {0}': 'Majelis Iqra’ · {0}', 'تسميعاتي': 'Setoran saya', 'بانتظار {0}': 'Menunggu {0}',
  '{0} ملاحظة على الكلمات': '{0} catatan pada kata', 'مقرئاتي': 'Ustazah saya', 'مقرئيّ': 'Guru saya',
  'المقرئات المعتمدات': 'Ustazah tersertifikasi', 'المقرئون المعتمدون': 'Guru tersertifikasi', 'كل الروايات': 'Semua riwayat',
  'لتطلب الانضمام إلى المقرئ سجّل طالبًا أولًا.': 'Untuk bergabung dengan seorang ustaz, daftarlah sebagai santri terlebih dahulu.',
  'لتطلب الانضمام إلى المقرئة سجّل طالبةً أولًا.': 'Untuk bergabung dengan seorang ustazah, daftarlah sebagai santriwati terlebih dahulu.',
  'سجّل الآن': 'Daftar sekarang',
  // صفحة المقرئ
  '{0} من {1} تقييم': '{0} dari {1} penilaian', 'المقاعد': 'Kursi', 'تسميع جديد على {0}': 'Setoran baru kepada {0}',
  'طلب انضمامك بانتظار قبول {0}.': 'Permintaan bergabung Anda menunggu diterima oleh {0}.', 'اطلب الانضمام': 'Minta bergabung',
  'تقييمات الطلاب': 'Penilaian santri', 'لا تعليقات بعد.': 'Belum ada komentar.', 'قيّم مقرئك': 'Nilai ustaz Anda', 'قيّم مقرئتك': 'Nilai ustazah Anda',
  'تعليقك على تجربتك (يظهر للطلاب الجدد)': 'Komentar tentang pengalaman Anda (tampil bagi santri baru)', 'أرسل التقييم': 'Kirim penilaian',
  'أُرسل طلب الانضمام': 'Permintaan bergabung terkirim', 'اختر عدد النجوم': 'Pilih jumlah bintang', 'شكرًا، حُفظ تقييمك': 'Terima kasih, penilaian Anda tersimpan',
  // تسجيل طالب
  'تسجيل طالب أو طالبة': 'Pendaftaran santri',
  'سجّل واختر {0}، فتُعطى رقم الطالب، ويُفعَّل دخولك به مع رقمك السري بعد قبول {0}.': 'Daftarlah dan pilih guru ({0}); Anda akan mendapat nomor santri, dan dapat masuk dengannya beserta PIN Anda setelah diterima.',
  'تعريف قصير بك (اختياري)': 'Perkenalan singkat (opsional)', 'مثل: أحفظ عشرة أجزاء، وأريد تصحيح التلاوة': 'Misalnya: saya hafal sepuluh juz dan ingin memperbaiki bacaan',
  'سجّل وأرسل طلب الانضمام': 'Daftar dan kirim permintaan bergabung', 'اكتب الاسم': 'Tulis nama',
  'سُجّلت، ورقم الطالب: {0}': 'Anda terdaftar. Nomor santri Anda: {0}',
  'احفظه. ستدخل به مع رقمك السري بعد أن يقبلك المقرئ.': 'Simpanlah. Anda dapat masuk dengannya beserta PIN Anda setelah ustaz menerima Anda.',
  'احفظه. ستدخل به مع رقمك السري بعد أن تقبلك المقرئة.': 'Simpanlah. Anda dapat masuk dengannya beserta PIN Anda setelah ustazah menerima Anda.',
  'تم': 'Selesai', 'عودة': 'Kembali',
  // التسميع والتصحيح
  'تسميع جديد': 'Setoran baru', 'السورة': 'Surah', 'من الآية': 'Dari ayat', 'إلى الآية': 'Sampai ayat',
  'اقرأ هذا المقطع من حفظك أو من المصحف، ثم أرسله:': 'Bacalah bagian ini dari hafalan Anda atau dari mushaf, lalu kirimkan:',
  'أرسل التسميع': 'Kirim setoran', 'ابدأ التسجيل': 'Mulai merekam', 'سجّل تلاوتك أولًا': 'Rekam bacaan Anda terlebih dahulu',
  'أُرسل التسميع إلى {0}': 'Setoran terkirim kepada {0}', 'تسجيلك:': 'Rekaman Anda:', 'التقييم: {0}': 'Penilaian: {0}', '{0} ملاحظة': '{0} catatan',
  'ملاحظة صوتية:': 'Catatan suara:', 'الكلمات المظللة نبّه عليها {0}:': 'Kata-kata yang ditandai adalah koreksi dari {0}:',
  'بانتظار تصحيح {0}.': 'Menunggu koreksi dari {0}.', 'تصحيح: {0}': 'Koreksi: {0}', 'تسجيل {0}:': 'Rekaman {0}:',
  'استمع، وانقر على كل كلمة فيها خطأ فتُظلَّل (ونقرة ثانية تلغيها):': 'Dengarkan, lalu ketuk setiap kata yang salah agar ditandai (ketuk sekali lagi untuk membatalkan):',
  'تقدير المستوى': 'Penilaian tingkatan', 'ملاحظة مكتوبة (اختيارية)': 'Catatan tertulis (opsional)', 'ملاحظة صوتية (اختيارية):': 'Catatan suara (opsional):',
  'أرسل التصحيح': 'Kirim koreksi', 'سجّل ملاحظة': 'Rekam catatan', 'أُرسل التصحيح': 'Koreksi terkirim',
  // التقدّم للاعتماد
  'طلب اعتماد مقرئ': 'Pengajuan sertifikasi ustaz', 'طلب اعتماد مقرئة': 'Pengajuan sertifikasi ustazah',
  'يُراجع طلبك لجنةٌ من المقرئين. يُحجز لك الآن رقم إقراء، وتدخل به مع رقمك السري بعد الاعتماد، فتظهر صفحتك للطلاب.':
    'Pengajuan Anda ditinjau oleh komite para ustaz. Nomor iqra’ dipesan untuk Anda sekarang; Anda dapat masuk dengannya beserta PIN setelah disetujui, lalu halaman Anda tampil bagi santri.',
  'يُراجع طلبك لجنةٌ من المقرئات. يُحجز لك الآن رقم إقراء، وتدخل به مع رقمك السري بعد الاعتماد، فتظهر صفحتك للطلاب.':
    'Pengajuan Anda ditinjau oleh komite para ustazah. Nomor iqra’ dipesan untuk Anda sekarang; Anda dapat masuk dengannya beserta PIN setelah disetujui, lalu halaman Anda tampil bagi santriwati.',
  'الشيخ …': 'Syekh …', 'الأستاذة …': 'Ustazah …',
  'مثل: إجازة في رواية حفص عن عاصم من طريق الشاطبية': 'Misalnya: ijazah riwayat Hafs dari ‘Ashim melalui jalur Asy-Syathibiyyah',
  'سند الإجازة': 'Sanad ijazah', 'الأوقات المتاحة': 'Waktu yang tersedia', 'مثل: بعد الفجر، وبعد العشاء': 'Misalnya: setelah Subuh dan setelah Isya',
  'المستويات التي تستقبلها:': 'Tingkatan yang Anda terima:', 'عدد المقاعد': 'Jumlah kursi', 'تسجيل قصير لتلاوتك تسمعه اللجنة:': 'Rekaman singkat bacaan Anda untuk didengar komite:',
  'أرسل الطلب إلى اللجنة': 'Kirim pengajuan ke komite', 'سجّل تلاوة قصيرة': 'Rekam bacaan singkat', 'اكتب الاسم والإجازة': 'Tulis nama dan ijazah',
  'أُرسل طلبك إلى اللجنة. رقم الإقراء المحجوز لك: {0}': 'Pengajuan Anda terkirim ke komite. Nomor iqra’ yang dipesan untuk Anda: {0}',
  'احفظه، وتدخل به مع رقمك السري بعد اعتماد اللجنة.': 'Simpanlah; Anda dapat masuk dengannya beserta PIN setelah disetujui komite.',
  // الاتصال بالسيرفر
  'نموذج تجريبي: البيانات محفوظة على سيرفر «مثاني». المقرئون الموجودون الآن أسماء تجريبية، ورقمهم السري {0}، ويدخل كلٌّ منهم برقم إقرائه.':
    'Versi uji coba: data tersimpan di server Mathani. Para guru yang tercantum saat ini adalah nama contoh; PIN mereka {0}, dan masing-masing masuk dengan nomor iqra’-nya.',
  'جارٍ التحميل…': 'Memuat…', 'جارٍ الإرسال…': 'Mengirim…', 'أعد المحاولة': 'Coba lagi',
  'بانتظار الاعتماد': 'Menunggu persetujuan', 'تسجيلك بانتظار قبول المقرئ': 'Pendaftaran Anda menunggu diterima oleh guru',
  'محاولات كثيرة، حاول بعد ربع ساعة': 'Terlalu banyak percobaan, coba lagi 15 menit lagi',
  'لم يُضبط الرقم السري لصاحب المشروع على السيرفر بعد': 'PIN pemilik proyek belum diatur di server',
  'تحقق من البيانات المكتوبة': 'Periksa kembali data yang Anda tulis', 'التسجيل أو الصورة غير مقبولة': 'Rekaman atau foto tidak dapat diterima',
  'الملف كبير جدًّا': 'Berkas terlalu besar', 'سبق أن قيّمت': 'Anda sudah memberi penilaian', 'لا تملك هذه الصلاحية': 'Anda tidak memiliki izin ini',
  'غير موجود': 'Tidak ditemukan', 'انتهت الجلسة، ادخل من جديد': 'Sesi berakhir, silakan masuk kembali', 'خطأ في السيرفر': 'Terjadi kesalahan di server',
  'تعذّر الاتصال بالسيرفر': 'Tidak dapat terhubung ke server',
  // المشرف العام، وإشراف صاحب المشروع النظري
  'دخول المشرف': 'Masuk sebagai pengawas', 'رقم المشرف': 'Nomor pengawas', 'المشرف العام': 'Pengawas umum', 'القسمان': 'Kedua bagian',
  'أعضاء اللجنة يضيفهم المشرف العام، ويعطي كل عضو رقمه ورقمه السري.': 'Anggota komite ditambahkan oleh pengawas umum, yang memberi setiap anggota nomor dan PIN-nya.',
  'إشرافك هنا نظري: ترى كل شيء، والصلاحيات كلها للمشرف العام الذي تعيّنه.': 'Pengawasan Anda di sini bersifat pemantauan: Anda dapat melihat semuanya, sedangkan seluruh wewenang ada pada pengawas umum yang Anda tunjuk.',
  'لم تعيّن مشرفًا بعد.': 'Anda belum menunjuk pengawas.', 'تعيين مشرف عام': 'Tunjuk pengawas umum', 'عيّن المشرف': 'Tunjuk pengawas',
  'عُيّن المشرف، ورقمه {0}': 'Pengawas ditunjuk, nomornya {0}', 'الطلاب وتسميعاتهم': 'Santri dan setoran mereka',
  'لا تسميعات بعد.': 'Belum ada setoran.', 'تسجيل الطالب:': 'Rekaman santri:', 'لم يُصحَّح بعد.': 'Belum dikoreksi.',
  // شاشة البداية: تبويب المصحف كله، لا التلاوة الصوتية (وهي Murotal في قائمة الآية، فلا يُترجم «التلاوة» هنا)
  'تبويب التلاوة': 'Tilawah',
  'شاشة البداية: بعد شعار «مثاني» تظهر شاشة فيها تبويبان كبيران: «التلاوة» يدخلك المصحف بكامل وظائفه، و«مجالس الإقراء» يفتح المجالس مباشرة. وتبقى المجالس متاحة من زر الأشخاص الأخضر في الشريط العلوي.':
    'Layar pembuka: setelah logo Mathani tampil layar dengan dua tab besar: «Tilawah» membawa Anda ke mushaf dengan seluruh fiturnya, dan «Majelis Iqra’» langsung membuka majelis. Majelis tetap dapat dibuka dari tombol orang berwarna hijau di bilah atas.',
  // تغيير الرقم السري
  'تغيير الرقم السري': 'Ganti PIN', 'الرقم السري الحالي': 'PIN saat ini', 'الرقم السري الجديد': 'PIN baru', 'احفظ الرقم الجديد': 'Simpan PIN baru',
  'بعد التغيير يُخرَج حسابك من أجهزتك الأخرى احتياطًا، فتدخل فيها بالرقم الجديد.': 'Setelah diganti, akun Anda dikeluarkan dari perangkat lain demi keamanan; masuklah di sana dengan PIN baru.',
  'اكتب رقمك السري الحالي': 'Tulis PIN Anda saat ini', 'الرقم الجديد هو نفسه الحالي': 'PIN baru sama dengan PIN saat ini',
  'غُيّر رقمك السري': 'PIN Anda telah diganti', 'الرقم السري الحالي غير صحيح': 'PIN saat ini salah',
  'الرقم السري في مجالس الإقراء: تغيّره بنفسك من زر «تغيير الرقم السري» في أعلى صفحة حسابك: تكتب رقمك الحالي، ثم الجديد مرتين. ويُخرَج حسابك من أجهزتك الأخرى احتياطًا، فتدخل فيها بالرقم الجديد.':
    'PIN di Majelis Iqra’: Anda dapat menggantinya sendiri dari tombol «Ganti PIN» di bagian atas halaman akun Anda: tulis PIN saat ini, lalu PIN baru dua kali. Demi keamanan, akun Anda dikeluarkan dari perangkat lain; masuklah di sana dengan PIN baru.',
  // حذف الحسابات (صاحب المشروع)
  'حذف': 'Hapus', 'ولك حذف أي حساب نهائيًّا.': 'Anda juga dapat menghapus akun mana pun secara permanen.',
  'حذف «{0}» نهائيًّا مع كل ما يخصه من تسميعات وتسجيلات وتقييمات؟ لا يمكن التراجع عن هذا.': 'Hapus «{0}» secara permanen beserta seluruh setoran, rekaman, dan penilaiannya? Tindakan ini tidak dapat dibatalkan.',
  'حُذف «{0}»': '«{0}» telah dihapus',
  // تلميح المجالس في TIPS
  'مجالس الإقراء (تجريبي): زر الأشخاص الأخضر في الشريط العلوي يفتح المجالس. سجّل طالبًا واختر مقرئك المعتمد، فتُعطى رقم طالب تدخل به مع رقمك السري بعد قبوله، ثم سمّع عليه بتسجيل مقطع من المصحف، فيصحح لك على الكلمات نفسها ويقدّر مستواك، وتقيّمه أنت بعد ذلك.':
    'Majelis Iqra’ (uji coba): tombol orang berwarna hijau di bilah atas membuka majelis. Daftarlah sebagai santri dan pilih guru tersertifikasi; Anda akan mendapat nomor santri untuk masuk beserta PIN setelah diterima. Lalu setorkan bacaan dengan merekam satu bagian dari mushaf; guru akan mengoreksi langsung pada kata-katanya dan menilai tingkatan Anda, dan Anda dapat menilai guru tersebut.',
};
if (UL === 'id') Object.assign(LANG_DICT, MJ_ID);
