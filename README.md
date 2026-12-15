# Anivio Stream Providers

Official stream provider plugin repository for the [Anivio](https://github.com/mdtahseen7/Anivio) streaming application.

All plugins execute natively inside Anivio's embedded **QuickJS** runtime with zero compilation, zero bundling, and full `async`/`await` support.

---

## Installation in Anivio

1. Open the **Anivio** app.
2. Navigate to **Settings → Content & Discovery → Plugins** (or select **Anivio Anime Providers** during onboarding).
3. Tap **Add Repository** and enter:
   ```
   https://anivio.eu.cc/plugins/v2/manifest.json
   ```
   *(All bundles require an `ANV1`-capable build of Anivio.)*
4. Tap **Install / Refresh**. All available providers will appear with their icons and descriptions.
5. Enable your desired providers and tap **Test** to verify connectivity.

---

## Available Providers (52 Active)

| Provider | Content Type | Stream Format | Highlights & Features | Status |
|---|---|---|---|:---:|
| **HinataTV** | Anime | HLS (m3u8) | HinataTV AnimePapa 1080p/720p direct HLS & MegaPlay streams, Sub & Dub audio, multilingual WebVTT subtitles | ✅ Active |
| **AniGato** | Anime | HLS (m3u8) | AniGato multi-server Sub & Dub 1080p HLS streams with multilingual ASS & VTT subtitles | ✅ Active |
| **Zanix** | Anime | HLS (m3u8) | Zanix Sub & Dub 1080p HLS streams via NovusCloud (R-Cloud) with multilingual WebVTT subtitles | ✅ Active |
| **MovieBox Hindi** | Anime (Hindi Dub) | MP4 / DASH | MovieBox/AOneRoom Hindi Dubbed anime series & movies with signed CDN MP4 and multi-quality DASH streams | ✅ Active |
| **AnimeWorld India** | Anime (Multi-Audio) | HLS (m3u8) | WatchAnimeWorld India 1080p multi-audio HLS (Hindi, Tamil, Telugu, Malayalam, Bengali, Marathi, English, Japanese) with subtitles | ✅ Active |
| **AniXo Hindi** | Anime (Hindi Dub) | MP4 / HLS | Authentic 1080p Full HD Hindi Dubbed anime series & movies with pure JS XOR decryption | ✅ Active |
| **AnimeLok (Hindi Dub)** | Anime | HLS (m3u8) | Native Multi-Audio HLS (Hindi, Tamil, Telugu, English, Japanese) up to 1080p via direct JSON API | ✅ Active |
| **AniHub (Hindi Dub)** | Anime | HLS (m3u8) | Multi-Audio HLS (Hindi, Tamil, Telugu, English, Japanese) up to 1080p via Ravok extractor | ✅ Active |
| **ANV** | Anime | HLS (m3u8) | Multi-server (Orange, Pear, Banana) Sub & Dub adaptive HLS streams with multilingual WebVTT subtitles | ✅ Active |
| **AniFam** | Anime | HLS (m3u8) | Direct 1080p AniFam CDN, HD-1 MegaPlay resolution, Sub & Dub audio, and multilingual subtitles | ✅ Active |
| **Kotokai** | Anime | HLS (m3u8) | AnimeKaiTV provider with automatic multi-mirror failover (`animekaitv.to`, `anikaitv.to`, `animekai.se`, `anikai.se`), Sub & Dub | ✅ Active |
| **SubsPlease** | Anime | Torrent (P2P / Debrid) | Official SubsPlease simulcast JSON releases (`1080p`/`720p`/`480p`) with file sizes and optional Debrid resolution | ✅ Active |
| **ReAnime** | Anime | HLS (m3u8) | Decrypted FlixCloud HD-1 and HD-2 HLS streams, Sub and Dub audio, and embedded subtitles | ✅ Active |
| **Ani.pm** | Anime | HLS (m3u8) | High-speed Settlar bootstrap and session resolver supporting Sub & Dub playback | ✅ Active |
| **AnimeNoSub** | Anime | HLS (m3u8) | Direct Vidmoly 1080p HLS extraction and multi-server video embeds (FileMoon, Byse, Vtube) | ✅ Active |
| **AnimeDunya** | Anime | HLS (m3u8) | Direct HLS streams and multi-language subtitles via AnimeDunya API | ✅ Active |
| **MMani** | Anime | HLS (m3u8) | Anime BD streams via MMani.com (formerly AniBD) with 1080p/720p HLS & WebVTT subtitles | ✅ Active |
| **AniLab** | Anime | HLS (m3u8) | AniLab catalog + KYOTO/anidb backend, Sub/Dub servers, multi-quality HLS, season-aware matching | ✅ Active |
| **AniBD** | Anime | HLS (m3u8) | Multi-server stream resolution and fallback support for anime series & movies | ✅ Active |
| **MegaPlay** | Anime | HLS (m3u8) | High-speed SUB and DUB streams with multi-audio and subtitle tracks | ✅ Active |
| **Torrentio** | Anime / Movies | Torrent (P2P) | Saikou-style torrent engine, AniZip ID mapping, Nyaa/TokyoTosho trackers, infoHash, seeders (👤), sizes (💾), Real-Debrid support | ✅ Active |
| **KickAssAnime** | Anime | HLS / DASH | Ported from [Saikou's KAA provider](https://github.com/middlegear/Saikou/commit/9010ae6da96bb2f09bce2c625dd861219730edbf) (GPL-3.0): paginated episodes, SUB/DUB locales, Cat/Vid/Duck/Bird servers, validated manifests, and multilingual subtitles | ✅ Active |
| **HiAnime** | Anime | HLS (m3u8) | ZokoAnime 1080p HLS streams, Sub and Dub audio, WebVTT subtitles, and intro/outro skip metadata | ✅ Active |
| **KissKH** | Anime / Drama | HLS / MP4 | Direct HD video sources and multi-language subtitles via KissKH API | ✅ Active |
| **AnimePahe** | Anime | HLS (m3u8) | Direct Kwik HLS stream extraction with Cloudflare challenge persistence | ✅ Active |
| **MKissa** | Anime | HLS / MP4 | Fast SUB & DUB streams via Anivexa API with configurable mirror URL | ✅ Active |
| **Anikoto** | Anime | HLS (m3u8) | Multi-mirror fallback (`anikototv.bz`, `se`, `me`, `net`, `cz`), HD-1/Vidstream-2, SUB & DUB, subtitles | ✅ Active |
| **AniWaves** | Anime | HLS / MP4 | Vidplay, DatSaV, MyCloud server resolution with subtitle tracks | ✅ Active |
| **AniWave** | Anime | HLS (m3u8) | Sub and Dub HLS streams via MegaPlay extraction and multi-language subtitles | ✅ Active |
| **AniZone** | Anime | HLS (m3u8) | Dual-audio (Japanese & English), episode library, multi-language subtitles | ✅ Active |
| **AnimeOnsen** | Anime | DASH (mpd) | Multi-audio DASH streams, 12+ language ASS subtitles, and intro/outro skip metadata | ✅ Active |
| **AnimeGG** | Anime | HLS / MP4 | Sub and Dub multi-quality MP4/HLS streams via multi-server extraction | ✅ Active |
| **AnimeStream** | Anime | HLS (m3u8) | Direct Sub/Dub HLS streams and multi-language WebVTT subtitles via UniqueStream API | ✅ Active |
| **AniNeko** | Anime | HLS (m3u8) | StreamHG & Earnvids server extraction with high-speed HLS playback | ✅ Active |
| **AniChi** | Anime | HLS (m3u8) | Sub and Dub HLS streams via MegaPlay extraction and multi-language subtitles | ✅ Active |
| **Anikage** | Anime | HLS / MP4 | Sub and Dub HLS/MP4 streams, multi-quality variants, and subtitles | ✅ Active |
| **AnimeParadise** | Anime | HLS (m3u8) | Direct HLS streams and subtitle tracks | ✅ Active |
| **Anixo** | Anime | HLS (m3u8) | Stream relay (MegaPlay/AniNeko/Zoko) with intro/outro skip markers and subtitles | ✅ Active |
| **Senshi** | Anime | HLS (m3u8) | Decrypted 1080p HLS streams via Senshi.to with dual-audio and subtitle tracks | ✅ Active |
| **AnimeHeaven** | Anime | MP4 | Direct standalone 1080p MP4 anime stream extraction from AnimeHeaven.me CDNs | ✅ Active |
| **AniWatch** | Anime | HLS (m3u8) | Standalone HLS master streams via ZokoAnime / AniWatch.lu with SUB/DUB & proxied subtitles | ✅ Active |
| **AnimeKai** | Anime | HLS (m3u8) | Multi-node high-speed HLS streams (Zuna, Yuki, Sora, Loli) via AnimeKai.ro / MegaVid with dual audio | ✅ Active |
| **BabaStream** | Anime | MP4 / HLS | Direct MP4 & HLS stream extraction via BabaStream.top with PoW resolution & dual audio | ✅ Active |
| **KotoTV** | Anime | HLS (m3u8) | Decrypted HLS streams via custom XOR obfuscation and dual-audio (Sub & Dub) | ✅ Active |
| **Nyaa** | Anime | Torrent (P2P) | Direct torrent provider searching nyaa.si for high-seed anime releases | ✅ Active |
| **OppaiStream** | Adult / Hentai | MP4 / WebM | Direct 4K, 1080p, 720p stream extraction bypassing Cloudflare watch challenges | ✅ Active |
| **Hentaigasm** | Adult / Hentai | MP4 | Direct high-speed JWPlayer video sources with range-request support | ✅ Active |
| **WatchHentai** | Adult / Hentai | MP4 / HLS | Direct 1080p video streams with XOR video URL decryption | ✅ Active |
| **HahoMoe** | Adult / Hentai | MP4 | Multi-quality direct MP4 streams | ✅ Active |
| **HentaiMama** | Adult / Hentai | MP4 / HLS | Multi-mirror AJAX player extraction delivering direct 1080p, 720p, and 480p MP4/HLS streams | ✅ Active |
| **Hstream** | Adult / Hentai | MP4 | Multi-CDN 720p direct MP4 streams with XSRF session handling and English ASS subtitles | ✅ Active |
| **Pahenime** | Anime | HLS (m3u8) | Multi-server, multi-audio (Japanese/English) 1080p HLS via pahenime.com. Image-disguised HLS is stripped by the Luna `/hls` proxy (no subtitles on source) | ✅ Active |

---

## Repository Structure

```
Anivio-providers/
├── manifest.json            # Repository manifest listing all 52 available providers
├── package.json             # Build, verification, and VPS deploy scripts
├── icons/                   # Local provider icon assets (PNG / ICO)
├── scripts/
│   ├── build.js             # Builds ANV1 + __anivio_unseal encrypted bundles
│   ├── verify.js            # Runs 52/52 eval + anti-copy + live stream checks
│   └── deploy.js            # One-command build, verify, VPS upload, and Cloudflare purge
├── providers/               # Built ANV1-encrypted provider bundles
│   ├── anibd.js             # AniBD anime provider
│   ├── anichi.js            # AniChi provider
│   ├── anifam.js            # AniFam anime provider (Sub & Dub, HD-1)
│   ├── anigato.js           # AniGato multi-server Sub & Dub HLS provider
│   ├── anihub.js            # AniHub (Hindi Dub) provider
│   ├── anikage.js           # Anikage provider
│   ├── anikoto.js           # Anikoto anime provider (multi-mirror)
│   ├── anilab.js            # AniLab catalog + KYOTO/anidb provider
│   ├── animedunya.js        # AnimeDunya provider
│   ├── animegg.js           # AnimeGG provider
│   ├── animeheaven.js       # Standalone AnimeHeaven provider
│   ├── animekai.js          # Standalone AnimeKai provider
│   ├── animelok.js          # AnimeLok (Hindi Dub) provider
│   ├── animenosub.js        # AnimeNoSub provider
│   ├── animeonsen.js        # AnimeOnsen DASH provider
│   ├── animepahe.js         # AnimePahe Kwik provider
│   ├── animeparadise.js     # AnimeParadise provider
│   ├── animeworldindia.js   # WatchAnimeWorld India multi-audio HLS provider
│   ├── anineko.js           # AniNeko anime provider
│   ├── anipm.js             # Ani.pm Settlar provider
│   ├── aniwatch.js          # Standalone AniWatch provider
│   ├── aniwave.js           # AniWave provider
│   ├── aniwaves.js          # AniWaves anime provider
│   ├── anixo.js             # Anixo relay provider
│   ├── anixohindi.js        # AniXo Hindi 1080p MP4 provider (XOR decryptor)
│   ├── anizone.js           # AniZone anime provider
│   ├── anv.js               # ANV multi-server HLS provider (Sub & Dub)
│   ├── babastream.js        # Standalone BabaStream provider
│   ├── hahomoe.js           # HahoMoe provider
│   ├── hentaigasm.js        # Hentaigasm provider
│   ├── hentaimama.js        # HentaiMama 18+ provider
│   ├── hianime.js           # HiAnime provider
│   ├── hinatatv.js          # HinataTV (AnimePapa + MegaPlay) HLS provider
│   ├── hstream.js           # Hstream 18+ MP4 + ASS subtitle provider
│   ├── kickassanime.js      # KickAssAnime provider
│   ├── kisskh.js            # KissKH drama & anime provider
│   ├── kotokai.js           # Kotokai (AnimeKaiTV) multi-mirror provider
│   ├── kototv.js            # KotoTV XOR provider
│   ├── megaplay.js          # MegaPlay provider
│   ├── mkissa.js            # MKissa provider
│   ├── mmani.js             # Standalone MMani (Anime BD) provider
│   ├── moviebox.js          # MovieBox Hindi Dubs MP4/DASH provider
│   ├── nyaa.js              # Nyaa direct torrent provider
│   ├── oppaistream.js       # OppaiStream provider
│   ├── pahenime.js          # Pahenime multi-audio provider (Luna /hls strip proxy)
│   ├── reanime.js           # ReAnime FlixCloud provider
│   ├── senshi.js            # Senshi anime provider
│   ├── subsplease.js        # SubsPlease official torrent & debrid provider
│   ├── torrentio.js         # Torrentio (P2P / Stremio) provider
│   ├── uniquestream.js      # AnimeStream (UniqueStream) provider
│   ├── watchhentai.js       # WatchHentai provider
│   └── zanix.js             # Zanix (NovusCloud R-Cloud) Sub & Dub HLS provider
└── README.md
```

---

## Development & Plugin Contract

All plugins are written in JavaScript and executed by Anivio using embedded **QuickJS**.

- **Self-contained:** A single file per provider with no external npm packages or `import`/`export` syntax.
- **Runtime Features:** Native support for `async`/`await`, `fetch()`, `URL`, `Set`, `Map`, `btoa`/`atob`, and standard Web APIs.
- **Contract Functions:**
  - `getStreams(tmdbId, mediaType, season, episode)`: Primary stream resolver returning an array of stream objects.
  - `onSettings()`: Optional settings schema for custom user preferences in the Anivio UI.
- **Supported ID Formats:** `anilist:<id>`, `mal:<id>`, numeric TMDB ID, and `"603"` (built-in Anivio Test button).

### Build & Deploy Pipeline

Readable provider sources (`src/providers/`), encrypted release artifacts (`dist/`), and signing keys (`.anivio-keys.json`) stay local and gitignored:

```bash
npm run build            # Generates ANV1-encrypted bundles across providers/, dist/v1, and dist/v2
npm run verify           # Verifies all 52 providers (ANV1 decrypt, __anivio_unseal guard, live smoke tests)
npm run deploy           # build + verify + upload to anivio.eu.cc + purge Cloudflare cache
npm run deploy -- --push # Same as above, plus commits and pushes updated artifacts to main
```
