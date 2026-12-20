
document.addEventListener("DOMContentLoaded", () => {

    // =================================
    // MODUL 01 - PETA NILAI PESANTREN
    // =================================

    const nilaiPesantren = {
        ikhlas: {
            nomor: "NILAI 01",
            judul: "Keikhlasan",
            definisi: "Keikhlasan merupakan sikap meluruskan niat dalam melakukan suatu tindakan, dengan mengutamakan ketulusan daripada pengakuan dan penghargaan manusia.",
            konteks: "Dalam kehidupan pesantren, keikhlasan menjadi salah satu landasan pembentukan karakter. Nilai ini berkaitan dengan kesungguhan dalam belajar, mengajar, mengabdi, dan menjalankan tanggung jawab.",
            modern: "Mengerjakan tanggung jawab dengan sungguh-sungguh tanpa selalu bergantung pada pujian, popularitas, atau pengakuan orang lain.",
            pertanyaan: "Apakah kita masih bersedia melakukan kebaikan ketika tidak ada seorang pun yang mengetahui apa yang telah kita lakukan?"
        },

        mandiri: {
            nomor: "NILAI 02",
            judul: "Kemandirian",
            definisi: "Kemandirian merupakan kemampuan seseorang untuk mengelola dirinya, mengambil keputusan, serta menjalankan tanggung jawab tanpa selalu bergantung pada orang lain.",
            konteks: "Kehidupan pesantren memberikan ruang bagi santri untuk belajar mengatur waktu, memenuhi kebutuhan sehari-hari, dan menyelesaikan berbagai tanggung jawab secara mandiri.",
            modern: "Memiliki inisiatif dalam belajar, mengelola waktu, menyelesaikan pekerjaan, dan bertanggung jawab terhadap keputusan yang diambil.",
            pertanyaan: "Apakah kita benar-benar mampu bertanggung jawab atas kehidupan sendiri, atau masih terlalu bergantung pada arahan orang lain?"
        },

        sederhana: {
            nomor: "NILAI 03",
            judul: "Kesederhanaan",
            definisi: "Kesederhanaan merupakan sikap hidup yang mengutamakan kebutuhan dan kebermanfaatan daripada kemewahan serta perilaku berlebihan.",
            konteks: "Dalam tradisi kehidupan pesantren, kesederhanaan dapat tercermin melalui pola hidup yang tidak berlebihan, sikap menghargai sesuatu, dan kemampuan membedakan kebutuhan dengan keinginan.",
            modern: "Menggunakan sumber daya secara bijaksana, tidak menjadikan kepemilikan materi sebagai ukuran utama harga diri, dan menghindari perilaku konsumtif.",
            pertanyaan: "Apakah kita mampu merasa cukup di tengah lingkungan yang terus mendorong kita untuk memiliki lebih banyak?"
        },

        ukhuwah: {
            nomor: "NILAI 04",
            judul: "Ukhuwah",
            definisi: "Ukhuwah merupakan nilai persaudaraan yang dibangun melalui kepedulian, penghormatan, kebersamaan, dan tanggung jawab sosial.",
            konteks: "Kehidupan kolektif di pesantren mempertemukan individu dengan latar belakang dan karakter yang berbeda. Kondisi tersebut menjadi ruang pembelajaran untuk membangun solidaritas dan kebersamaan.",
            modern: "Menghargai perbedaan pendapat, menjaga komunikasi, saling membantu, dan membangun lingkungan yang inklusif.",
            pertanyaan: "Bisakah kita tetap menghargai seseorang ketika pandangan dan kepentingannya berbeda dengan kita?"
        },

        adab: {
            nomor: "NILAI 05",
            judul: "Adab",
            definisi: "Adab merupakan tata sikap dan perilaku yang mencerminkan penghormatan, kepatutan, serta kesadaran seseorang dalam berhubungan dengan sesama dan lingkungannya.",
            konteks: "Dalam tradisi pendidikan pesantren, adab menjadi bagian penting dari proses pendidikan. Hubungan antara santri, guru, ilmu, dan lingkungan tidak hanya dibangun melalui penguasaan pengetahuan, tetapi juga melalui sikap.",
            modern: "Menyampaikan kritik dengan santun, menghormati orang lain, menjaga etika komunikasi digital, dan menggunakan pengetahuan secara bertanggung jawab.",
            pertanyaan: "Apakah semakin banyak pengetahuan yang kita miliki juga membuat kita semakin bijaksana dalam memperlakukan orang lain?"
        }
    };


    // =================================
    // MENGECEK HALAMAN YANG SEDANG DIBUKA
    // =================================

    const panel = document.querySelector(".value-detail");

    // Jika bukan halaman Peta Nilai,
    // hentikan kode khusus modul ini.
    if (!panel) {
        console.log("Halaman umum Ruang Pesantren aktif.");
        return;
    }


    // =================================
    // MENGAMBIL ELEMEN HTML
    // =================================

    const tombolNilai = document.querySelectorAll(".value-item");

    const nomor = document.getElementById("value-number");
    const judul = document.getElementById("value-title");
    const definisi = document.getElementById("value-definition");
    const konteks = document.getElementById("value-context");
    const modern = document.getElementById("value-modern");
    const pertanyaan = document.getElementById("value-question");

    const reflectionInput = document.getElementById("reflection-input");
    const saveButton = document.getElementById("save-reflection");
    const saveStatus = document.getElementById("save-status");


    // =================================
    // FUNGSI MENAMPILKAN NILAI
    // =================================
    let animasiNilai;
    function tampilkanNilai(kode) {

        const data = nilaiPesantren[kode];

        if (!data) return;

        panel.classList.add("is-changing");
        clearTimeout(animasiNilai);

animasiNilai = setTimeout(() => {
    // Isi kode yang sudah kamu miliki
}, 250);

        setTimeout(() => {

            nomor.textContent = data.nomor;
            judul.textContent = data.judul;
            definisi.textContent = data.definisi;
            konteks.textContent = data.konteks;
            modern.textContent = data.modern;
            pertanyaan.textContent = data.pertanyaan;

            // Mengambil refleksi sebelumnya
            if (reflectionInput) {
                reflectionInput.value =
                    localStorage.getItem("refleksi-" + kode) || "";
            }

            // Memperbarui tombol aktif
            tombolNilai.forEach((tombol) => {

                const aktif = tombol.dataset.value === kode;

                tombol.classList.toggle("active", aktif);
                tombol.setAttribute("aria-pressed", aktif);

            });

            panel.classList.remove("is-changing");

        }, 250);

    }


    // =================================
    // EVENT KLIK PILIHAN NILAI
    // =================================

    tombolNilai.forEach((tombol) => {

        tombol.addEventListener("click", () => {

            tampilkanNilai(tombol.dataset.value);

        });

    });


    // =================================
    // FITUR JURNAL REFLEKSI
    // =================================

    if (saveButton && reflectionInput && saveStatus) {

        saveButton.addEventListener("click", () => {

            const aktif = document.querySelector(
                ".value-item.active"
            );

            if (!aktif) return;

            const kode = aktif.dataset.value;
            const isiRefleksi = reflectionInput.value.trim();

            if (!isiRefleksi) {

                saveStatus.textContent =
                    "Tuliskan refleksimu terlebih dahulu.";

                return;
            }

            try {

                localStorage.setItem(
                    "refleksi-" + kode,
                    isiRefleksi
                );

                saveStatus.textContent =
                    "Refleksimu berhasil disimpan!";

            } catch (error) {

                saveStatus.textContent =
                    "Penyimpanan gagal. Periksa pengaturan browser.";

                console.error(error);

            }

        });

    }


    // =================================
    // MENAMPILKAN NILAI PERTAMA
    // =================================

    tampilkanNilai("ikhlas");

    console.log("Modul Peta Nilai berhasil dijalankan!");

});

// =================================
// MODUL 02 - SIMULASI DILEMA
// =================================

const choiceButtons = document.querySelectorAll(".choice-btn");
const feedbackPanel = document.querySelector("#feedback-panel");
const feedbackTitle = document.querySelector("#feedback-title");
const feedbackText = document.querySelector("#feedback-text");
const feedbackValue = document.querySelector("#feedback-value");
const resetButton = document.querySelector("#reset-choice");

if (
    choiceButtons.length > 0 &&
    feedbackPanel &&
    feedbackTitle &&
    feedbackText &&
    feedbackValue
) {
    // Letakkan feedbackData dan seluruh
    // interaksi Modul 02 di dalam sini.
}

const feedbackData = {
    A: {
        title: "Menegakkan aturan dengan cara yang kurang tepat.",
        text: "Menegur teman memang dapat menunjukkan kepedulian terhadap tanggung jawab bersama. Namun, melakukannya di depan orang lain berisiko mempermalukannya dan membuatnya semakin tertutup.",
        value: "Nilai yang perlu dipertimbangkan: adab, menjaga kehormatan, dan kebijaksanaan."
    },

    B: {
        title: "Menghindari persoalan bukan berarti menyelesaikannya.",
        text: "Mengabaikan masalah dapat membuat hubungan antarteman menjadi renggang. Kehidupan bersama membutuhkan kepedulian, meskipun setiap orang memiliki tanggung jawab masing-masing.",
        value: "Nilai yang perlu dipertimbangkan: ukhuwah dan tanggung jawab."
    },

    C: {
        title: "Memahami keadaan sebelum memberikan nasihat.",
        text: "Mengajak teman berbicara secara pribadi membuka ruang untuk memahami persoalannya tanpa menghilangkan pentingnya tanggung jawab. Setelah mendengarkan, kamu dapat mengajaknya mencari solusi bersama.",
        value: "Nilai yang perlu dipertimbangkan: empati, adab, dan ukhuwah."
    }
};

choiceButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedChoice = button.dataset.choice;
        const result = feedbackData[selectedChoice];

        feedbackTitle.textContent = result.title;
        feedbackText.textContent = result.text;
        feedbackValue.textContent = result.value;

        feedbackPanel.hidden = false;

        choiceButtons.forEach(function(item) {
            item.disabled = true;
        });

    });

});

if (resetButton) {
    resetButton.addEventListener("click", function() {

        feedbackPanel.hidden = true;

        choiceButtons.forEach(function(button) {
            button.disabled = false;
        });

    });
}

document.addEventListener("DOMContentLoaded", function() {

    // =================================
    // DATA SEJARAH PESANTREN
    // =================================

    const historyData = {

        awal: {
            label: "MASA AWAL",
            title: "Perkembangan Islam di Nusantara",
            description: "Pesantren tumbuh melalui proses penyebaran Islam dan tradisi pendidikan keagamaan di berbagai wilayah Nusantara. Hubungan antara guru, murid, masjid, dan komunitas menjadi bagian penting dalam pembentukan tradisi pembelajaran.",
            insight: "Pembelajaran berlangsung melalui hubungan langsung antara kiai dan santri serta pengkajian ilmu-ilmu keislaman."
        },

        kolonial: {
            label: "MASA KOLONIAL",
            title: "Pesantren dan Perubahan Sosial",
            description: "Pada masa kolonial, pesantren menjadi salah satu ruang pendidikan dan pembentukan kehidupan sosial masyarakat Muslim. Sejumlah pesantren juga berperan dalam menjaga tradisi keagamaan dan merespons perubahan akibat kolonialisme.",
            insight: "Pendidikan pesantren berkembang dalam hubungan erat dengan masyarakat dan dinamika sosial pada zamannya."
        },

        kemerdekaan: {
            label: "MASA KEMERDEKAAN",
            title: "Penguatan Pendidikan Pesantren",
            description: "Setelah kemerdekaan, pesantren terus berkembang sebagai bagian dari sistem pendidikan masyarakat Indonesia. Sebagian lembaga mulai memperluas kurikulum dan membangun hubungan dengan sistem pendidikan formal.",
            insight: "Pesantren menghadapi kebutuhan untuk mempertahankan tradisi keilmuan sekaligus memperluas akses pendidikan."
        },

        kontemporer: {
            label: "ERA KONTEMPORER",
            title: "Pesantren di Tengah Modernisasi",
            description: "Pesantren masa kini memiliki bentuk yang semakin beragam. Banyak lembaga mengembangkan pendidikan formal, keterampilan, penguasaan teknologi, dan program pemberdayaan masyarakat tanpa sepenuhnya meninggalkan tradisi keilmuan pesantren.",
            insight: "Tantangan utamanya adalah menjaga identitas dan nilai pesantren sambil merespons kebutuhan zaman."
        }

    };


    // =================================
    // DATA TIPOLOGI PESANTREN
    // =================================

    const typologyData = {

        salaf: {
            title: "Pesantren Salaf",
            description: "Pesantren yang menekankan tradisi pengkajian kitab-kitab klasik atau kitab kuning dengan metode pembelajaran yang diwariskan dalam tradisi keilmuan pesantren.",
            character: "Pengkajian kitab klasik dan kedalaman ilmu-ilmu keislaman.",
            method: "Sorogan, bandongan, dan halaqah.",
            orientation: "Penguatan tradisi keilmuan dan pemahaman agama secara mendalam."
        },

        modern: {
            title: "Pesantren Modern",
            description: "Pesantren yang mengembangkan sistem pendidikan lebih terstruktur dan memadukan pembelajaran keagamaan dengan pengetahuan umum serta keterampilan bahasa.",
            character: "Kurikulum terorganisasi, pembiasaan bahasa, dan pengembangan kemampuan akademik.",
            method: "Pembelajaran klasikal, diskusi, praktik bahasa, dan kegiatan terstruktur.",
            orientation: "Mempersiapkan santri agar memiliki kompetensi keagamaan dan pengetahuan umum."
        },

        terpadu: {
            title: "Pesantren Terpadu",
            description: "Pesantren yang mengintegrasikan tradisi pendidikan keagamaan dengan pendidikan formal atau pendekatan pembelajaran lainnya sesuai kebutuhan lembaga.",
            character: "Integrasi pendidikan agama, pengetahuan umum, dan pengembangan karakter.",
            method: "Kombinasi kajian kitab, pembelajaran klasikal, praktik, dan kegiatan pengembangan diri.",
            orientation: "Membangun keseimbangan antara pemahaman agama, kemampuan akademik, dan keterampilan."
        }

    };


    // =================================
    // INTERAKSI TIMELINE
    // =================================

    const timelineButtons = document.querySelectorAll(".timeline-item");

    timelineButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            const selectedPeriod = button.dataset.period;
            const data = historyData[selectedPeriod];

            document.querySelector("#period-label").textContent = data.label;
            document.querySelector("#period-title").textContent = data.title;
            document.querySelector("#period-description").textContent = data.description;
            document.querySelector("#period-insight").textContent = data.insight;

            timelineButtons.forEach(function(item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

        });

    });


    // =================================
    // INTERAKSI TIPOLOGI
    // =================================

    const typologyButtons = document.querySelectorAll(".typology-btn");

    typologyButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            const selectedType = button.dataset.type;
            const data = typologyData[selectedType];

            document.querySelector("#typology-title").textContent = data.title;
            document.querySelector("#typology-description").textContent = data.description;
            document.querySelector("#typology-character").textContent = data.character;
            document.querySelector("#typology-method").textContent = data.method;
            document.querySelector("#typology-orientation").textContent = data.orientation;

            typologyButtons.forEach(function(item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

        });

    });


    console.log("Modul Sejarah Pesantren berhasil dijalankan!");

});

document.addEventListener("DOMContentLoaded", function() {

    // =================================
    // 1. DATA METODE PEMBELAJARAN
    // =================================

    const methodData = {

        sorogan: {
            title: "Sorogan",
            description: "Sorogan merupakan metode pembelajaran ketika santri membaca atau menyampaikan materi kitab secara langsung kepada kiai atau ustaz.",
            process: "Santri membaca teks kitab di hadapan guru, kemudian guru menyimak dan memberikan koreksi atau penjelasan.",
            character: "Bersifat individual dan memungkinkan bimbingan secara langsung.",
            value: "Ketelitian, kedisiplinan, dan kedekatan hubungan antara guru dengan santri."
        },

        bandongan: {
            title: "Bandongan",
            description: "Bandongan merupakan metode pembelajaran ketika guru membacakan dan menjelaskan isi kitab kepada sejumlah santri yang mengikuti kajian bersama.",
            process: "Guru membaca dan menerangkan teks kitab, sedangkan santri menyimak, mencatat, dan memberi makna pada teks yang dipelajari.",
            character: "Dilaksanakan secara berkelompok dengan guru sebagai pusat penyampaian materi.",
            value: "Kesungguhan menyimak, ketekunan, dan pengembangan pemahaman keilmuan."
        },

        halaqah: {
            title: "Halaqah",
            description: "Halaqah merupakan forum pembelajaran yang melibatkan sekelompok peserta dalam sebuah lingkaran atau kelompok kajian.",
            process: "Peserta berkumpul untuk mempelajari, mendiskusikan, dan mendalami suatu materi bersama pembimbing.",
            character: "Memberikan ruang untuk dialog, pertukaran pemikiran, dan pendalaman materi.",
            value: "Keterbukaan intelektual, kebersamaan, dan kemampuan berdiskusi."
        }

    };


    // =================================
    // 2. INTERAKSI METODE PEMBELAJARAN
    // =================================

    const methodButtons = document.querySelectorAll(".method-btn");

    methodButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            const selectedMethod = button.dataset.method;
            const data = methodData[selectedMethod];

            if (!data) return;

            document.querySelector("#method-title").textContent = data.title;
            document.querySelector("#method-description").textContent = data.description;
            document.querySelector("#method-process").textContent = data.process;
            document.querySelector("#method-character").textContent = data.character;
            document.querySelector("#method-value").textContent = data.value;

            methodButtons.forEach(function(item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

        });

    });


    // =================================
    // 3. PENCARIAN KAMUS ISTILAH
    // =================================

    const glossarySearch = document.querySelector("#glossary-search");
    const glossaryItems = document.querySelectorAll(".glossary-item");
    const searchMessage = document.querySelector("#search-message");

if (glossarySearch && searchMessage) {

    glossarySearch.addEventListener("input", function() {

        const keyword = glossarySearch.value.toLowerCase().trim();
        let visibleCount = 0;

        glossaryItems.forEach(function(item) {

            const content = item.textContent.toLowerCase();
            const isMatch = content.includes(keyword);

            item.style.display = isMatch ? "block" : "none";

            if (isMatch) {
                visibleCount++;
            }

        });

        searchMessage.textContent = visibleCount === 0
            ? "Istilah tidak ditemukan. Coba kata kunci lain."
            : "";

    });

}


    // =================================
    // 4. SIMPAN REFLEKSI
    // =================================

    const discussionAnswer = document.querySelector("#discussion-answer");
    const saveDiscussion = document.querySelector("#save-discussion");
    const discussionStatus = document.querySelector("#discussion-status");

    const storageKey = "refleksi-keilmuan";

    // Memuat refleksi yang pernah disimpan
    if (discussionAnswer) {

        const savedAnswer = localStorage.getItem(storageKey);

        if (savedAnswer) {
            discussionAnswer.value = savedAnswer;
        }

    }

    // Menyimpan refleksi ketika tombol diklik
    if (saveDiscussion && discussionAnswer && discussionStatus) {

        saveDiscussion.addEventListener("click", function() {

            const answer = discussionAnswer.value.trim();

            if (answer === "") {
                discussionStatus.textContent = "Tuliskan refleksimu terlebih dahulu.";
                return;
            }

            try {

                localStorage.setItem(storageKey, answer);

                discussionStatus.textContent = "Refleksimu berhasil disimpan.";

            } catch (error) {

                discussionStatus.textContent = "Penyimpanan gagal. Periksa pengaturan browser.";

            }

        });

    }


    console.log("Modul Keilmuan berhasil dijalankan!");

});
