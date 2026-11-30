# Portofolio — Revananda Islami Pasha

Portofolio pribadi bergaya **Swiss Typographic** dengan tema gelap, dibangun dengan SvelteKit, Svelte 5 (runes), TypeScript, dan Tailwind CSS 4.

## Menjalankan proyek

```sh
npm install
npm run dev
```

Script lain:

```sh
npm run check    # svelte-check + sinkronisasi tipe
npm run lint     # prettier --check .
npm run format   # prettier --write .
npm run build    # build produksi
npm run preview  # preview build produksi
```

Proyek ini awalnya dibuat dengan:

```sh
pnpm dlx sv@1.7.1 create --template minimal --types ts --add prettier tailwindcss="plugins:typography" --install pnpm portofolio
```

## Struktur direktori

```
src/
  routes/
    +layout.svelte              # shell: Sidebar + {@render children()}
    +page.svelte                # home: Hero → Project → Contact → Footer
    about/+page.svelte          # halaman About (head + About + Footer)
    work/[slug]/
      +page.ts                  # load project & nextProject
      +page.svelte              # detail proyek
    layout.css
  lib/
    components/
      Sidebar.svelte            # navigasi (adapter desktop & mobile)
      Footer.svelte
      landing/
        Hero.svelte
        Project.svelte
        Contact.svelte
        About.svelte            # dipakai halaman /about, bukan landing
    data/
      config.ts                 # aboutMe: identitas, kontak, tech stack, sosial
      projects.ts               # daftar proyek + getProjectBySlug
    lang/
      en.ts, id.ts              # masih kosong (rencana i18n)
```

## Model alur & navigasi

Alur yang dipakai adalah **hybrid yang disengaja**:

| Bagian | Bentuk | Tujuan |
| --- | --- | --- |
| Home (`/`) | one-pager dengan anchor `#home`, `#work`, `#contact` | First impression → lihat karya → kontak |
| About (`/about`) | halaman tersendiri | Pendalaman identitas, pengalaman, tech stack |
| Work (`/work/[slug]`) | halaman dinamis dari `projects.ts` | Detail tiap proyek + link ke proyek berikutnya |

### Kenapa About tetap menjadi halaman sendiri

- Konten About terlalu panjang untuk dijadikan section home (foto, bio, focus, experience, grid tech stack).
- Home tetap fokus pada alur konversi: pitch singkat → project → contact.
- About punya URL yang bisa dibagikan dan metadata sendiri (`<title>About Me — …</title>`).
- Konsisten dengan halaman detail Work yang juga berupa route tersendiri.

Jadi jika suatu hari ingin navigasi lebih seragam, arahnya adalah **menjadikan semua menu sebagai route** (termasuk Contact), **bukan** menarik About kembali ke home. Itu baru perlu dilakukan jika konten berkembang (blog, resume, sertifikat, dll).

## Alur data

- `lib/data/config.ts` → sumber identitas. Dipakai `Sidebar`, `Footer`, `Contact`, dan `About`.
- `lib/data/projects.ts` → sumber proyek. Dipakai `Project.svelte` dan `load` pada `work/[slug]`.
- Komponen mengimpor data langsung dari `lib/data`. Ini sah untuk portofolio statis. Jika konten nanti datang dari CMS/API atau butuh i18n, data sebaiknya dikirim lewat `+page.ts` / `+layout.ts`.

## Rencana perbaikan (belum dikerjakan)

Prioritas dari yang paling berdampak:

- [ ] **Footer ke layout** — pindahkan ke `+layout.svelte` setelah `{@render children()}`, hapus import manual di home & about, dan pastikan halaman Work juga mendapat footer. Beri kontainer sendiri karena halaman Work memakai `max-w-4xl`.
- [ ] **SEO konsisten** — judul halaman Work masih memakai placeholder `— Nama Anda`; ganti dengan `aboutMe.name`. Pilih satu pola untuk `<svelte:head>` (misal komponen `Seo` atau title/description dari `load`).
- [ ] **Link lintas halaman ke anchor** — pastikan `/#work` dan `/#contact` dari About serta halaman Work benar-benar scroll ke section saat navigasi client-side.
- [ ] **Ringkas Hero** — biarkan sebagai pitch singkat; identitas sebaiknya bersumber dari `aboutMe` agar tidak dobel dengan About. Hapus `<script lang="ts"></script>` yang kosong.
- [ ] **Rapikan folder** — pindahkan `About.svelte` keluar dari `landing/` (misal `components/about/`). Opsi lain: kumpulkan `Sidebar`/`Footer` di `components/layout/`.
- [x] **Menu Resume** — dihapus sementara karena `href`-nya menduplikasi Home (`/`). Bisa ditambahkan lagi setelah ada tujuan nyata (halaman atau file di `static/`).
- [ ] **Bahasa** — Hero/About berbahasa Inggris, Project/Contact/Footer berbahasa Indonesia. Putuskan satu bahasa atau isi `lang/en.ts` & `lang/id.ts`; jika tidak dipakai, hapus keduanya.
- [x] **`activeSection` di Sidebar** — active state sekarang satu sumber: `/work/*` → Project, `/about` → About Me, home → section hasil hash/scroll. Tampilan active disamakan antara desktop dan mobile (teks + dot aksen) via snippet yang sama.

### Perilaku navigasi sidebar

| Item | Arah | Active saat |
| --- | --- | --- |
| Home | `/#home` | Di home dan section `home` terlihat / menjadi target hash |
| Project | `/#work` | Di `/work/*` atau section `work` di home |
| About Me | `/about` | Di pathname `/about` |
| Contact | `/#contact` | Di home dan section `contact` terlihat / menjadi target hash |

Klik item anchor langsung mengubah active state (tidak menunggu `IntersectionObserver`), jadi perpindahan ke `/about` maupun ke `/#work` tidak menimbulkan jeda highlight.

## Catatan deployment

Build menghasilkan output statis/default via `adapter-auto`. Untuk target hosting tertentu, pasang adapter yang sesuai (misal `@sveltejs/adapter-static` atau adapter platform) sebelum deploy.
