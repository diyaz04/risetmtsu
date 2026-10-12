import type { JSONContent } from "@tiptap/react"

export type SubChapter = {
  id: string
  code: string // e.g. "A", "B", "C"...
  title: string
  description: string
  guidance: string
  /** Daftar poin konten yang wajib ada di sub-bab ini */
  requirements: string[]
}

export type ChapterDef = {
  number: number
  title: string
  description: string
  subchapters: SubChapter[]
}

export const STEP_DESCRIPTIONS: Record<string, { label: string; title: string; description: string }> = {
  judul: {
    label: "Judul",
    title: "Pengajuan Judul Riset",
    description: "Pengajuan ide topik, latar singkat, dan persetujuan judul riset oleh guru pembimbing.",
  },
  bab1: {
    label: "Bab 1",
    title: "Pendahuluan",
    description: "Latar Belakang, Rumusan Masalah, Tujuan Penelitian, dan Manfaat Penelitian.",
  },
  bab2: {
    label: "Bab 2",
    title: "Kajian Pustaka",
    description: "Kajian Teoretis, Penelitian Terdahulu, dan Kerangka Berpikir.",
  },
  bab3: {
    label: "Bab 3",
    title: "Metode Penelitian",
    description: "Jenis & Pendekatan, Waktu & Tempat, Sumber Data, Teknik Pengumpulan, dan Analisis Data.",
  },
  bab4: {
    label: "Bab 4",
    title: "Hasil dan Pembahasan",
    description: "Deskripsi Temuan Data Lapangan dan Pembahasan Kritis atas Hasil Riset.",
  },
  bab5: {
    label: "Bab 5",
    title: "Penutup",
    description: "Kesimpulan Jawaban Rumusan Masalah dan Saran Rekomendasi Tindak Lanjut.",
  },
}

export const CHAPTER_STRUCTURE: Record<number, ChapterDef> = {
  1: {
    number: 1,
    title: "Pendahuluan",
    description: "Memuat latar belakang timbulnya masalah, pertanyaan penelitian, sasaran tujuan, serta manfaat riset.",
    subchapters: [
      {
        id: "latar-belakang",
        code: "A",
        title: "Latar Belakang Masalah",
        description: "Alasan mendasar dan fenomena mengapa topik penelitian ini penting dan menarik untuk diteliti.",
        guidance: "Uraikan fenomena atau permasalahan nyata yang kamu amati, kesenjangan antara harapan dan kenyataan di lingkungan sekitar, serta alasan mendesak mengapa masalah ini layak diteliti.",
        requirements: [
          "Gambaran kondisi/fenomena nyata yang melatarbelakangi penelitian (data atau fakta lapangan)",
          "Kesenjangan (gap) antara kondisi ideal yang diharapkan dengan kondisi nyata saat ini",
          "Pentingnya masalah tersebut untuk segera diteliti (urgensi penelitian)",
          "Alasan pemilihan topik ini secara spesifik oleh peneliti",
          "Kalimat penutup yang memperkenalkan judul/topik penelitian",
        ],
      },
      {
        id: "rumusan-masalah",
        code: "B",
        title: "Rumusan Masalah",
        description: "Pertanyaan-pertanyaan penelitian terfokus yang akan dicari jawabannya.",
        guidance: "Tuliskan dalam bentuk kalimat tanya yang jelas, terfokus, dan terarah (biasanya 2-3 butir pertanyaan penelitian menggunakan kata tanya seperti Bagaimana, Mengapa, atau Seberapa besar).",
        requirements: [
          "Minimal 2 pertanyaan penelitian yang ditulis dalam bentuk kalimat tanya",
          "Setiap pertanyaan menggunakan kata tanya (Bagaimana, Mengapa, Seberapa besar, Apa, dll.)",
          "Setiap pertanyaan fokus, spesifik, dan terukur (tidak terlalu luas)",
          "Seluruh pertanyaan selaras dengan topik yang dijelaskan di Latar Belakang",
        ],
      },
      {
        id: "tujuan-penelitian",
        code: "C",
        title: "Tujuan Penelitian",
        description: "Sasaran target yang ingin dicapai melalui kegiatan riset ini.",
        guidance: "Tuliskan tujuan secara runtut dan sinkron dengan butir-butir rumusan masalah sebelumnya (misal: 'Untuk mengetahui...', 'Untuk mendeskripsikan...').",
        requirements: [
          "Jumlah poin tujuan harus sama dengan jumlah rumusan masalah",
          "Setiap poin diawali dengan kata kerja tujuan: 'Untuk mengetahui...', 'Untuk mendeskripsikan...', 'Untuk menganalisis...'",
          "Tujuan berkorespondensi langsung (satu-satu) dengan tiap pertanyaan di Rumusan Masalah",
          "Ditulis dalam kalimat yang jelas, padat, dan terukur",
        ],
      },
      {
        id: "manfaat-penelitian",
        code: "D",
        title: "Manfaat Penelitian",
        description: "Kegunaan hasil penelitian bagi siswa, madrasah, masyarakat, dan ilmu pengetahuan.",
        guidance: "Jelaskan manfaat hasil penelitian baik secara teoretis (menambah wawasan ilmu) maupun praktis (bagi siswa, guru, madrasah, atau pembaca).",
        requirements: [
          "Manfaat Teoretis: kontribusi pada pengembangan ilmu pengetahuan atau wawasan akademik",
          "Manfaat Praktis bagi siswa: manfaat langsung yang dirasakan oleh siswa",
          "Manfaat Praktis bagi guru/madrasah: implikasi bagi tenaga pendidik atau lembaga",
          "Manfaat bagi masyarakat atau peneliti selanjutnya (jika relevan)",
        ],
      },
    ],
  },
  2: {
    number: 2,
    title: "Kajian Pustaka",
    description: "Memuat dasar-dasar teori pendukung, telaah riset terdahulu yang relevan, serta kerangka pemikiran.",
    subchapters: [
      {
        id: "kajian-teoretis",
        code: "A",
        title: "Kajian Teoretis",
        description: "Definisi, teori, dan konsep para ahli yang mendasari variabel topik penelitian.",
        guidance: "Uraikan pengertian, variabel, konsep, atau teori dari buku, jurnal, atau referensi terpercaya yang relevan dengan topik riset kamu. Cantumkan rujukan sumbernya.",
        requirements: [
          "Definisi/pengertian variabel utama penelitian menurut minimal 2 ahli/referensi berbeda",
          "Teori pendukung yang relevan dengan topik penelitian (bukan hanya definisi kamus)",
          "Penjelasan hubungan antar variabel berdasarkan teori yang ada",
          "Setiap kutipan teori disertai nama sumber/penulis dan tahun (contoh: menurut Sugiyono, 2019...)",
          "Penutup berupa sintesis/rangkuman dari berbagai teori yang dibahas",
        ],
      },
      {
        id: "penelitian-terdahulu",
        code: "B",
        title: "Penelitian Terdahulu",
        description: "Ulasan hasil karya atau penelitian sebelumnya yang sejenis sebagai bahan perbandingan.",
        guidance: "Tuliskan ringkasan 1-3 penelitian sejenis yang pernah dilakukan sebelumnya. Sebutkan nama peneliti, judul, temuan penting, serta perbedaannya dengan penelitian kamu saat ini.",
        requirements: [
          "Minimal 2 (dua) penelitian terdahulu yang relevan dengan topik penelitianmu",
          "Setiap penelitian mencantumkan: nama peneliti, tahun, dan judul penelitian",
          "Ringkasan temuan/hasil penting dari setiap penelitian tersebut",
          "Perbedaan penelitian terdahulu dengan penelitianmu saat ini (sebagai posisi penelitianmu)",
          "Relevansi penelitian terdahulu terhadap topik yang kamu teliti",
        ],
      },
      {
        id: "kerangka-berpikir",
        code: "C",
        title: "Kerangka Berpikir",
        description: "Alur penalaran logis yang menghubungkan masalah, landasan teori, dan fokus penelitian.",
        guidance: "Jelaskan secara naratif alur logis pemikiranmu: mulai dari identifikasi masalah, dikaji dengan teori pendukung, hingga hipotesis atau harapan jawaban yang akan diuji.",
        requirements: [
          "Pengantar yang merangkum inti masalah dari Bab 1 secara singkat",
          "Kaitan masalah dengan teori-teori yang telah dibahas di Kajian Teoretis",
          "Alur logis/narasi yang menghubungkan masalah → kajian teori → fokus penelitian",
          "Simpulan sementara (hipotesis) atau dugaan awal hasil penelitian yang akan dibuktikan",
          "Bagan/skema kerangka berpikir (opsional, sangat dianjurkan jika memungkinkan)",
        ],
      },
    ],
  },
  3: {
    number: 3,
    title: "Metode Penelitian",
    description: "Memuat tata cara ilmiah penelitian, tempat & waktu, subjek data, serta teknik pengumpulan dan analisis data.",
    subchapters: [
      {
        id: "metode-pendekatan",
        code: "A",
        title: "Jenis & Pendekatan Penelitian",
        description: "Rancangan dan jenis pendekatan metode ilmiah yang dipilih dalam penelitian.",
        guidance: "Jelaskan apakah riset kamu menggunakan pendekatan kualitatif (deskriptif), kuantitatif (angka/survei), eksperimen sederhana, atau studi pustaka, sertakan alasan pemilihannya.",
        requirements: [
          "Jenis penelitian yang digunakan (kualitatif / kuantitatif / campuran / studi pustaka)",
          "Pendekatan/desain spesifik yang dipilih (deskriptif, survei, eksperimen, studi kasus, dll.)",
          "Alasan pemilihan jenis dan pendekatan tersebut sesuai dengan tujuan penelitian",
          "Penjelasan singkat mengapa pendekatan ini paling tepat untuk menjawab Rumusan Masalah",
        ],
      },
      {
        id: "tempat-waktu",
        code: "B",
        title: "Waktu & Tempat Penelitian",
        description: "Lokasi pelaksanaan penelitian serta jadwal tahapan riset.",
        guidance: "Sebutkan tempat dilaksanakannya riset (misal: lingkungan MTs KH A Wahab Muhsin, kelas, perpustakaan, desa) beserta jadwal rentang waktu pengerjaan.",
        requirements: [
          "Nama tempat/lokasi penelitian secara spesifik (nama sekolah, kelas, ruangan, desa, dll.)",
          "Alasan pemilihan lokasi tersebut",
          "Rentang waktu pelaksanaan penelitian (bulan/tahun mulai hingga selesai)",
          "Tahapan kegiatan penelitian beserta jadwal waktunya (bisa dalam bentuk tabel atau narasi)",
        ],
      },
      {
        id: "sumber-data",
        code: "C",
        title: "Sumber Data / Subjek Penelitian",
        description: "Pihak narasumber, responden, sampel, atau dokumen yang menjadi sumber informasi.",
        guidance: "Jelaskan siapa yang menjadi subjek penelitian atau narasumber (misal: siswa kelas VII, guru, kepala perpustakaan) atau data dokumen yang diteliti.",
        requirements: [
          "Sumber data primer: siapa narasumber/responden/subjek utama penelitian (nama kelompok, jumlah, kelas)",
          "Sumber data sekunder: dokumen, buku, laporan, atau referensi pendukung (jika ada)",
          "Teknik penentuan sampel/informan (jika populasi besar): purposive, random, total sampling, dll.",
          "Jumlah subjek/responden yang dilibatkan dalam penelitian",
        ],
      },
      {
        id: "teknik-pengumpulan-data",
        code: "D",
        title: "Teknik Pengumpulan Data",
        description: "Instrumen dan cara yang digunakan untuk menghimpun data di lapangan.",
        guidance: "Jelaskan cara kamu memperoleh data (misalnya melalui kuesioner/angket, wawancara mendalam, observasi langsung, atau studi dokumentasi).",
        requirements: [
          "Teknik/metode pengumpulan data yang digunakan (angket, wawancara, observasi, dokumentasi)",
          "Penjelasan cara pelaksanaan setiap teknik pengumpulan data",
          "Instrumen yang digunakan (daftar pertanyaan wawancara, lembar angket, lembar observasi, dll.)",
          "Kisi-kisi atau indikator instrumen (jika menggunakan angket/kuesioner)",
          "Cara memastikan keabsahan/kevalidan data yang dikumpulkan",
        ],
      },
      {
        id: "teknik-analisis-data",
        code: "E",
        title: "Teknik Analisis Data",
        description: "Prosedur pengolahan dan interpretasi data yang telah dikumpulkan.",
        guidance: "Jelaskan tahapan pengolahan data setelah diperoleh (misalnya penyaringan data, perhitungan persentase sederhana, pengelompokan tema, dan penarikan kesimpulan).",
        requirements: [
          "Teknik analisis yang digunakan (analisis deskriptif, persentase, tematik, triangulasi, dll.)",
          "Tahapan pengolahan data: reduksi data → penyajian data → penarikan kesimpulan",
          "Cara mengecek keabsahan/kebenaran data (triangulasi sumber, member check, dll.)",
          "Rumus atau formula yang digunakan (jika analisis kuantitatif/persentase)",
          "Kriteria penilaian/interpretasi hasil analisis (skala kategori: tinggi, sedang, rendah, dll.)",
        ],
      },
    ],
  },
  4: {
    number: 4,
    title: "Hasil dan Pembahasan",
    description: "Memuat paparan temuan data lapangan serta analisis kritis untuk menjawab rumusan masalah.",
    subchapters: [
      {
        id: "hasil-penelitian",
        code: "A",
        title: "Hasil Penelitian / Deskripsi Data",
        description: "Sajian fakta, data mentah yang diolah, tabel, grafik, atau rangkuman temuan lapangan.",
        guidance: "Paparkan seluruh data temuan yang telah kamu kumpulkan secara jujur dan sistematis. Bisa dilengkapi tabel distribusi, diagram, kutipan wawancara, atau catatan observasi.",
        requirements: [
          "Deskripsi umum kondisi/gambaran tempat/subjek penelitian (profil singkat)",
          "Paparan data temuan untuk setiap butir Rumusan Masalah secara berurutan",
          "Penyajian data dalam bentuk tabel, diagram, grafik, atau kutipan wawancara (sesuai jenis data)",
          "Interpretasi angka/data secara deskriptif (bukan analisis mendalam — itu di sub B)",
          "Data disajikan secara objektif, apa adanya sesuai temuan lapangan",
        ],
      },
      {
        id: "pembahasan",
        code: "B",
        title: "Pembahasan Hasil Penelitian",
        description: "Analisis kritis dan interpretasi makna temuan dikaitkan dengan teori Bab 2 dan rumusan masalah.",
        guidance: "Uraikan mengapa hasil penelitian menunjukkan hal tersebut. Kaitkan temuan lapangan dengan teori para ahli dari Bab 2 dan jawab secara tuntas seluruh Rumusan Masalah dari Bab 1.",
        requirements: [
          "Analisis mendalam setiap temuan dikaitkan dengan teori dari Bab 2 (Kajian Teoretis)",
          "Menjawab secara tuntas setiap butir Rumusan Masalah berdasarkan data dari sub A",
          "Perbandingan temuan dengan hasil penelitian terdahulu (Bab 2 sub B)",
          "Penjelasan faktor penyebab atau alasan di balik temuan yang diperoleh",
          "Penarikan makna/implikasi dari hasil temuan bagi kehidupan nyata",
        ],
      },
    ],
  },
  5: {
    number: 5,
    title: "Penutup",
    description: "Memuat intisari kesimpulan akhir penelitian serta saran rekomendasi praktis.",
    subchapters: [
      {
        id: "kesimpulan",
        code: "A",
        title: "Kesimpulan",
        description: "Jawaban ringkas, padat, dan jelas atas seluruh rumusan masalah riset.",
        guidance: "Tuliskan poin-poin kesimpulan pokok yang menjawab secara tegas pertanyaan Rumusan Masalah Bab 1 berdasarkan hasil analisis yang diperoleh pada Bab 4.",
        requirements: [
          "Jumlah poin kesimpulan harus sama dengan jumlah Rumusan Masalah di Bab 1",
          "Setiap poin menjawab secara langsung dan tegas masing-masing pertanyaan penelitian",
          "Ditulis ringkas, padat, dan berbasis data temuan Bab 4 (bukan opini pribadi)",
          "Tidak boleh memunculkan fakta/data baru yang belum dibahas di Bab 4",
          "Penulisan menggunakan kalimat pernyataan yang tegas dan pasti",
        ],
      },
      {
        id: "saran",
        code: "B",
        title: "Saran",
        description: "Masukan nyata dan rekomendasi tindak lanjut bagi pihak-pihak terkait.",
        guidance: "Berikan saran yang membangun, realistis, dan dapat ditindaklanjuti bagi siswa, guru, madrasah, atau peneliti selanjutnya berdasarkan hasil temuan penelitian ini.",
        requirements: [
          "Saran bagi siswa: tindakan nyata yang bisa dilakukan siswa berdasarkan temuan",
          "Saran bagi guru/madrasah: rekomendasi kebijakan atau perubahan praktik pembelajaran",
          "Saran bagi peneliti selanjutnya: aspek yang belum terjawab dan bisa diteliti lebih lanjut",
          "Setiap saran harus realistis, spesifik, dan dapat ditindaklanjuti secara nyata",
          "Saran didasarkan pada temuan penelitian (bukan saran umum yang tidak terkait)",
        ],
      },
    ],
  },
}

/** Tipe data JSON dokumen untuk multi-bagian */
export type MultiSectionDoc = {
  type: "multisection"
  sections: Record<string, JSONContent | null>
}

/** Ekstrak seluruh sub-bab menjadi map [subChapterId]: JSONContent */
export function parseChapterContent(
  chapterNumber: number,
  raw: unknown
): Record<string, JSONContent | null> {
  const subchapters = CHAPTER_STRUCTURE[chapterNumber]?.subchapters ?? []
  const result: Record<string, JSONContent | null> = {}
  for (const s of subchapters) {
    result[s.id] = null
  }

  if (!raw || typeof raw !== "object") return result

  const obj = raw as Record<string, unknown>
  if (obj.type === "multisection" && obj.sections && typeof obj.sections === "object") {
    const sec = obj.sections as Record<string, JSONContent | null>
    for (const s of subchapters) {
      if (sec[s.id]) {
        result[s.id] = sec[s.id]
      }
    }
    return result
  }

  // Fallback untuk bab lama yang masih 1 dokumen utuh
  if (obj.type === "doc") {
    if (subchapters.length > 0) {
      result[subchapters[0].id] = obj as JSONContent
    }
  }

  return result
}

/** Menghitung panjang teks dari Tiptap Node */
function nodeTextLength(node: JSONContent | null | undefined): number {
  if (!node) return 0
  const self = typeof node.text === "string" ? node.text.length : 0
  const children = Array.isArray(node.content)
    ? node.content.reduce((sum, child) => sum + nodeTextLength(child), 0)
    : 0
  return self + children
}

/** Cek apakah suatu dokumen atau map sub-bab memiliki isi */
export function hasSubChapterContent(doc: JSONContent | null | undefined): boolean {
  if (!doc) return false
  return nodeTextLength(doc) > 0
}

/** Cek apakah bab secara keseluruhan memiliki isi */
export function hasChapterContent(raw: unknown): boolean {
  if (!raw || typeof raw !== "object") return false
  const obj = raw as Record<string, unknown>
  if (obj.type === "doc") {
    return Array.isArray(obj.content) && obj.content.length > 0
  }
  if (obj.type === "multisection" && obj.sections && typeof obj.sections === "object") {
    const sec = obj.sections as Record<string, JSONContent | null>
    return Object.values(sec).some((val) => hasSubChapterContent(val))
  }
  return false
}

/** Menghitung total kata dari Tiptap JSON */
export function countWordsInDoc(node: JSONContent | null | undefined): number {
  if (!node) return 0
  function extractText(n: JSONContent): string {
    const text = n.text || ""
    const childText = Array.isArray(n.content) ? n.content.map(extractText).join(" ") : ""
    return `${text} ${childText}`.trim()
  }
  const text = extractText(node).trim()
  return text ? text.split(/\s+/).length : 0
}

/** Menghitung total kata dari seluruh sub-bab */
export function countTotalWords(sections: Record<string, JSONContent | null>): number {
  return Object.values(sections).reduce((sum, doc) => sum + countWordsInDoc(doc), 0)
}

/** Menggabungkan seluruh sub-bab menjadi 1 dokumen Tiptap utuh (untuk Print & Export Word) */
export function getMergedChapterDoc(
  chapterNumber: number,
  raw: unknown
): JSONContent {
  if (!raw || typeof raw !== "object") {
    return { type: "doc", content: [] }
  }
  const obj = raw as Record<string, unknown>
  if (obj.type === "doc") {
    return obj as JSONContent
  }
  if (obj.type === "multisection" && obj.sections && typeof obj.sections === "object") {
    const subchapters = CHAPTER_STRUCTURE[chapterNumber]?.subchapters ?? []
    const sec = obj.sections as Record<string, JSONContent | null>
    const mergedContent: JSONContent[] = []

    for (const sub of subchapters) {
      const subDoc = sec[sub.id]
      // Tambahkan sub-heading otomatis sistem (Level 2 Heading)
      mergedContent.push({
        type: "heading",
        attrs: { level: 2 },
        content: [{ type: "text", text: `${sub.code}. ${sub.title}` }],
      })

      if (subDoc && Array.isArray(subDoc.content) && subDoc.content.length > 0) {
        // Deduplikasi: hapus baris pertama jika siswa mengetik sub-judul secara manual
        let contentNodes = subDoc.content
        const firstNode = contentNodes[0]
        if (firstNode) {
          const firstText = (firstNode.content ?? [])
            .map((n: JSONContent) => n.text ?? "")
            .join("")
            .trim()
            .toLowerCase()
          const autoHeading = `${sub.code}. ${sub.title}`.toLowerCase()
          const autoTitle = sub.title.toLowerCase()
          if (firstText === autoHeading || firstText === autoTitle) {
            contentNodes = contentNodes.slice(1)
          }
        }
        if (contentNodes.length > 0) {
          mergedContent.push(...contentNodes)
        } else {
          mergedContent.push({ type: "paragraph", content: [{ type: "text", text: "-" }] })
        }
      } else {
        mergedContent.push({
          type: "paragraph",
          content: [{ type: "text", text: "-" }],
        })
      }
    }

    return { type: "doc", content: mergedContent }
  }

  return { type: "doc", content: [] }
}
