<div align="center">

  <img src="https://raw.githubusercontent.com/mdtahseen7/Anivio/main/design/anivio-branding/anivio-icon-full.svg" alt="Anivio app icon" width="96" />

  <h1>Anivio Anime Providers</h1>

  <p>The official stream provider plugins for <a href="https://github.com/mdtahseen7/Anivio">Anivio</a>, the free anime player for Android and Windows.</p>

  [Anivio app](https://github.com/mdtahseen7/Anivio) · [Website](https://anivio.eu.cc/) · [Manga providers](https://github.com/mdtahseen7/Anivio-Manga-Providers)

</div>

This repository holds 52 providers. Each one is a single JavaScript file that Anivio runs in its built-in QuickJS runtime to find streams for an episode. The files here are the built, encrypted bundles; the readable sources stay private.

## Add the providers to Anivio

1. Install the **full** Android build of Anivio from [GitHub Releases](https://github.com/mdtahseen7/Anivio/releases). The bundles use Anivio's encrypted ANV1 format, which the full build can load.
2. Pick **Anivio Anime Providers** during first-run setup, or open **Settings → Content & Discovery → Plugins**.
3. To add it by hand, paste this address and tap **Install Plugin Repository**:
   ```
   https://anivio.eu.cc/plugins/v2/manifest.json
   ```
4. Turn on the providers you want and use **Test** on any of them to check that it returns streams.

When you install from the official address, Anivio hides the 18+ providers listed at the end of this page.

## Providers

### Anime (38)

| Provider | Format | Highlights |
|---|---|---|
| **Ani.pm** | HLS (m3u8) | High-speed Settlar bootstrap and session resolver supporting Sub & Dub playback |
| **AniBD** | HLS (m3u8) | Multi-server stream resolution and fallback support for anime series & movies |
| **AniChi** | HLS (m3u8) | Sub and Dub HLS streams via MegaPlay extraction and multi-language subtitles |
| **AniFam** | HLS (m3u8) | Direct 1080p AniFam CDN, HD-1 MegaPlay resolution, Sub & Dub audio, and multilingual subtitles |
| **AniGato** | HLS (m3u8) | AniGato multi-server Sub & Dub 1080p HLS streams with multilingual ASS & VTT subtitles |
| **Anikage** | HLS / MP4 | Sub and Dub HLS/MP4 streams, multi-quality variants, and subtitles |
| **Anikoto** | HLS (m3u8) | Multi-mirror fallback (`anikototv.bz`, `se`, `me`, `net`, `cz`), HD-1/Vidstream-2, SUB & DUB, subtitles |
| **AniLab** | HLS (m3u8) | AniLab catalog + KYOTO/anidb backend, Sub/Dub servers, multi-quality HLS, season-aware matching |
| **AnimeDunya** | HLS (m3u8) | Direct HLS streams and multi-language subtitles via AnimeDunya API |
| **AnimeGG** | HLS / MP4 | Sub and Dub multi-quality MP4/HLS streams via multi-server extraction |
| **AnimeHeaven** | MP4 | Direct standalone 1080p MP4 anime stream extraction from AnimeHeaven.me CDNs |
| **AnimeKai** | HLS (m3u8) | Multi-node high-speed HLS streams (Zuna, Yuki, Sora, Loli) via AnimeKai.ro / MegaVid with dual audio |
| **AnimeNoSub** | HLS (m3u8) | Direct Vidmoly 1080p HLS extraction and multi-server video embeds (FileMoon, Byse, Vtube) |
| **AnimeOnsen** | DASH (mpd) | Multi-audio DASH streams, 12+ language ASS subtitles, and intro/outro skip metadata |
| **AnimePahe** | HLS (m3u8) | Direct Kwik HLS stream extraction with Cloudflare challenge persistence |
| **AnimeParadise** | HLS (m3u8) | Direct HLS streams and subtitle tracks |
| **AnimeStream** | HLS (m3u8) | Direct Sub/Dub HLS streams and multi-language WebVTT subtitles via UniqueStream API |
| **AniNeko** | HLS (m3u8) | StreamHG & Earnvids server extraction with high-speed HLS playback |
| **AniWatch** | HLS (m3u8) | Standalone HLS master streams via ZokoAnime / AniWatch.lu with SUB/DUB & proxied subtitles |
| **AniWave** | HLS (m3u8) | Sub and Dub HLS streams via MegaPlay extraction and multi-language subtitles |
| **AniWaves** | HLS / MP4 | Vidplay, DatSaV, MyCloud server resolution with subtitle tracks |
| **Anixo** | HLS (m3u8) | Stream relay (MegaPlay/AniNeko/Zoko) with intro/outro skip markers and subtitles |
| **AniZone** | HLS (m3u8) | Dual-audio (Japanese & English), episode library, multi-language subtitles |
| **ANV** | HLS (m3u8) | Multi-server (Orange, Pear, Banana) Sub & Dub adaptive HLS streams with multilingual WebVTT subtitles |
| **BabaStream** | MP4 / HLS | Direct MP4 & HLS stream extraction via BabaStream.top with PoW resolution & dual audio |
| **HiAnime** | HLS (m3u8) | ZokoAnime 1080p HLS streams, Sub and Dub audio, WebVTT subtitles, and intro/outro skip metadata |
| **HinataTV** | HLS (m3u8) | HinataTV AnimePapa 1080p/720p direct HLS & MegaPlay streams, Sub & Dub audio, multilingual WebVTT subtitles |
| **KickAssAnime** | HLS / DASH | Ported from [Saikou's KAA provider](https://github.com/middlegear/Saikou/commit/9010ae6da96bb2f09bce2c625dd861219730edbf) (GPL-3.0): paginated episodes, SUB/DUB locales, Cat/Vid/Duck/Bird servers, validated manifests, and multilingual subtitles |
| **KissKH** | HLS / MP4 | Direct HD video sources and multi-language subtitles via KissKH API |
| **Kotokai** | HLS (m3u8) | AnimeKaiTV provider with automatic multi-mirror failover (`animekaitv.to`, `anikaitv.to`, `animekai.se`, `anikai.se`), Sub & Dub |
| **KotoTV** | HLS (m3u8) | Decrypted HLS streams via custom XOR obfuscation and dual-audio (Sub & Dub) |
| **MegaPlay** | HLS (m3u8) | High-speed SUB and DUB streams with multi-audio and subtitle tracks |
| **MKissa** | HLS / MP4 | Fast SUB & DUB streams via Anivexa API with configurable mirror URL |
| **MMani** | HLS (m3u8) | Anime BD streams via MMani.com (formerly AniBD) with 1080p/720p HLS & WebVTT subtitles |
| **Pahenime** | HLS (m3u8) | Multi-server, multi-audio (Japanese/English) 1080p HLS via pahenime.com. Image-disguised HLS is stripped by the Luna `/hls` proxy (no subtitles on source) |
| **ReAnime** | HLS (m3u8) | Decrypted FlixCloud HD-1 and HD-2 HLS streams, Sub and Dub audio, and embedded subtitles |
| **Senshi** | HLS (m3u8) | Decrypted 1080p HLS streams via Senshi.to with dual-audio and subtitle tracks |
| **Zanix** | HLS (m3u8) | Zanix Sub & Dub 1080p HLS streams via NovusCloud (R-Cloud) with multilingual WebVTT subtitles |

### Hindi and other Indian languages (5)

| Provider | Format | Highlights |
|---|---|---|
| **AniHub (Hindi Dub)** | HLS (m3u8) | Multi-Audio HLS (Hindi, Tamil, Telugu, English, Japanese) up to 1080p via Ravok extractor |
| **AnimeLok (Hindi Dub)** | HLS (m3u8) | Native Multi-Audio HLS (Hindi, Tamil, Telugu, English, Japanese) up to 1080p via direct JSON API |
| **AnimeWorld India** | HLS (m3u8) | WatchAnimeWorld India 1080p multi-audio HLS (Hindi, Tamil, Telugu, Malayalam, Bengali, Marathi, English, Japanese) with subtitles |
| **AniXo Hindi** | MP4 / HLS | Authentic 1080p Full HD Hindi Dubbed anime series & movies with pure JS XOR decryption |
| **MovieBox Hindi** | MP4 / DASH | MovieBox/AOneRoom Hindi Dubbed anime series & movies with signed CDN MP4 and multi-quality DASH streams |

### Torrents (3)

These return torrent streams that play over P2P, or through a debrid service you connect in Anivio.

| Provider | Format | Highlights |
|---|---|---|
| **Nyaa** | Torrent (P2P) | Direct torrent provider searching nyaa.si for high-seed anime releases |
| **SubsPlease** | Torrent (P2P / Debrid) | Official SubsPlease simulcast JSON releases (`1080p`/`720p`/`480p`) with file sizes and optional Debrid resolution |
| **Torrentio** | Torrent (P2P) | Saikou-style torrent engine, AniZip ID mapping, Nyaa/TokyoTosho trackers, infoHash, seeders (👤), sizes (💾), Real-Debrid support |

### 18+ (6)

Anivio hides these when the repository is installed from the official address.

| Provider | Format | Highlights |
|---|---|---|
| **HahoMoe** | MP4 | Multi-quality direct MP4 streams |
| **Hentaigasm** | MP4 | Direct high-speed JWPlayer video sources with range-request support |
| **HentaiMama** | MP4 / HLS | Multi-mirror AJAX player extraction delivering direct 1080p, 720p, and 480p MP4/HLS streams |
| **Hstream** | MP4 | Multi-CDN 720p direct MP4 streams with XSRF session handling and English ASS subtitles |
| **OppaiStream** | MP4 / WebM | Direct 4K, 1080p, 720p stream extraction bypassing Cloudflare watch challenges |
| **WatchHentai** | MP4 / HLS | Direct 1080p video streams with XOR video URL decryption |

## Repository layout

```
Anivio-providers/
├── manifest.json   # Lists every provider, its version, formats and icon
├── providers/      # One encrypted ANV1 bundle per provider
├── icons/          # Provider icons (PNG / ICO)
├── scripts/
│   ├── build.js    # Builds the ANV1 bundles from the private sources
│   ├── verify.js   # Decrypts, loads and smoke-tests every provider
│   └── deploy.js   # Build, verify, upload to anivio.eu.cc and purge the cache
└── package.json
```

## Writing a provider

Providers are plain JavaScript run by QuickJS inside Anivio:

- **One file per provider**, with no npm packages and no `import` or `export`.
- **Runtime:** `async`/`await`, `fetch()`, `URL`, `Map`, `Set`, `btoa`/`atob` and other common Web APIs.
- **`getStreams(tmdbId, mediaType, season, episode)`** returns an array of stream objects. This is the one required function.
- **`onSettings()`** optionally returns a settings schema that Anivio shows for the provider.
- **IDs** arrive as `anilist:<id>`, `mal:<id>` or a numeric TMDB ID. The **Test** button in the app sends `"603"`.

The Anivio app repository has a full [plugin guide](https://github.com/mdtahseen7/Anivio/blob/main/plugins/PLUGIN_GUIDE.md).

## Build and deploy (maintainers)

Readable sources (`src/providers/`), build output (`dist/`) and signing keys (`.anivio-keys.json`) stay local and are ignored by git.

```bash
npm run build             # Build ANV1 bundles into providers/, dist/v1 and dist/v2
npm run verify            # Decrypt, load and live-test every provider
npm run deploy            # Build, verify, upload to anivio.eu.cc and purge the Cloudflare cache
npm run deploy -- --push  # The same, then commit and push the updated bundles to main
```

## Credits

The KickAssAnime provider is ported from [Saikou's KAA provider](https://github.com/middlegear/Saikou/commit/9010ae6da96bb2f09bce2c625dd861219730edbf) (GPL-3.0).

Anivio and these providers host no video. Each provider reads streams from the third-party site it is named after.

