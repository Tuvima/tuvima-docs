---
title: "Configure metadata providers"
description: "Find out which libraries need an account and how to resolve missing titles, artwork, lyrics or subtitles."
audience: "administrator"
category: "guide"
product_area: "providers"
status: current
---

# Configure metadata providers

Choose the folders you want to add. Tuvima reads the files and looks for details and pictures automatically. You can start with books, audiobooks and music without an account. If you already have a library that Tuvima reads in place, you can browse local details while a matching service is unavailable. Files awaiting a managed move can still need a verified identity before Tuvima moves them.

## What does my library need?

| What you add | What to expect | When to act |
| --- | --- | --- |
| Movies | TMDB supplies film details and posters. | Connect TMDB for movie matching. |
| TV shows and anime | Tuvima checks NFO hints, then TheTVDB or TMDB. It can fill missing pictures when both catalogues confirm the same show and episode. | Put the premiere year in the show folder to distinguish remakes. For a first episode in MP4 format, a matching show tag and release date can also help. Check the order for anime, specials and DVD releases. |
| Books | Tuvima uses book details and identifiers to look up editions with Apple. | Check the author and edition if two results look alike. |
| Audiobooks | Apple can supply book details. Your audio files carry the tracks. | Check the narrator and running time if there are several recordings. |
| Music | MusicBrainz and Apple help identify songs and albums. LRCLIB can supply lyrics without a login. | Choose another cover on the album if needed. |
| Comics and manga | Comic Vine can identify a run and its issues. Each issue keeps its own writers, illustrators and character appearances. | Connect Comic Vine for online matching. |
| YouTube | A saved video ID can supply basic details online. | A personal key is optional for [extra details](library-settings.md#add-your-own-youtube-key). |
| Other videos, other audio and other reading | Tuvima uses local file and folder information. | Choose the right library for the files. |
| Photos, personal videos and documents | View handles them locally. | Choose folders and who can open them. |
| Adult content | Vault has separate access and lookup settings. | Review the Vault settings before enabling any outside source. |

Online services can receive identifiers and search terms such as titles and authors. View personal media stays out of these catalogue lookups. Connecting a subtitle service does not identify movies or episodes.

## Check what needs credentials

| Provider | Use | Credentials |
| --- | --- | --- |
| Apple API | Books, audiobooks, and music metadata/artwork | No key |
| MusicBrainz | Music recording, release, and artist identity | No key |
| Wikidata and Wikipedia | Structured relationships and descriptions | No key |
| LRCLIB | Music lyrics and timed lyrics | No key |
| TMDB | Movies, TV fallback and images | Connect your own key if the installation lacks access. |
| TheTVDB | TV episode identity, order and pictures | Project access where supplied, otherwise administrator credentials |
| Comic Vine | Comic issue and series metadata | Your own API key |
| SubDL | Optional subtitle downloads | Your own API key |

Tuvima contacts sources directly. Available services depend on the build and server connections. Open **About → Credits** (`/about/credits`) to see providers and notices.

### List sources

For [collections](collections-and-lists.md#web-addresses), Open Library needs no key, MDBList uses a free key and Trakt uses the Client ID of a Trakt app for public lists and watchlists. TMDB and MusicBrainz reuse their existing connections. You can still import list files. Open Library also supports looking up a book in the item editor.

## Connect a provider

1. As the server administrator, open **Settings → Connections** (`/settings/connections`).
2. Choose **Connect** or **Manage** beside the service. Follow its instructions and verify the connection.
3. Check an item in that library. A successful connection can still leave a particular title unmatched.

If your installation includes a Fanart.tv project key, you can add your own personal key alongside it. Fanart.tv can supply missing backgrounds and logos for matched titles. See [Fanart.tv’s guide to project and personal keys](https://github.com/fanart-tv/fanart.tv-api#readme) for technical details. An installation without project access skips this source.

If a service is down or asks Tuvima to slow down, the server checks again automatically. If a key is rejected, check the saved connection. A successful connection alone cannot guarantee a match for a particular file.

Provider-specific help is available from [TMDB](https://www.themoviedb.org/settings/api), [TheTVDB](https://thetvdb.com/api-information), [Comic Vine](https://comicvine.gamespot.com/api/), and [SubDL](https://subdl.com/developers).

## Add optional subtitles

Start with embedded subtitles or a compatible subtitle file beside the video. For optional downloads, the server administrator connects SubDL once. Viewers can select available tracks during playback without creating accounts.

1. Generate an API key in your SubDL account.
2. Connect SubDL from its page under **Settings → Connections**.
3. Verify the key and check a matched movie or owned TV episode.

Tuvima uses TMDB identity for movie searches. TV searches require a verified TheTVDB-to-TMDB episode crosswalk. Missing or conflicting links leave automatic downloads pending rather than guessing.

An invalid key, quota limit, or outage does not remove stored subtitles. Keep a matching `.srt`, `.vtt` or `.ass` file next to a video, or a matching `.lrc` file next to a music track. For example, `Song.flac` and `Song.lrc` belong together. Tuvima checks for these files on import. LRCLIB can provide additional lyrics without an account.

## Understand the matching flow

Tuvima chooses the sources for each type of file. You can use a matched title while details about people and collections are still arriving.

- **One title looks wrong.** Open that item to correct it. Use [Needs Review](resolving-reviews.md) for items waiting for a decision.
- **Many titles are waiting on one service.** Check its connection in **Settings → Connections**. If a key is missing or rejected, connect it once on the server. If the service is temporarily down, let Tuvima retry.
- **A file cannot be read.** Check the file itself before changing any connection. A new key cannot repair a damaged archive.

### Find connections between items

Open a credited person to see other titles in your library that you can access. The same person can appear as an artist on an album and as an actor in a film. Missing information about a fictional universe does not prevent that connection.

If a character is missing from one issue, first check the series, year and issue number. A correct series match may still leave issue details unknown. A character associated with a series does not necessarily appear in every issue.

## Choose languages and artwork

Choose your preferred [metadata language](language-setup.md) for the server. Pictures that depend on a particular episode or edition require a match for that episode or edition.

### Keep a dependable cover

For a book, audiobook or album, keep a copy of the front cover with your files. Tuvima can read embedded pictures. If the files have no embedded picture, place a valid JPEG or PNG such as `cover.jpg` or `folder.png` in the folder for that one book or album. Use a separate folder for each edition. For a video in **Other videos**, a picture with the same base name as the video helps keep the right image with each file.

If an item has the wrong picture, open its editor to choose or upload the right one. A manual choice is protected from automatic replacement. For comics, use the cover for the specific issue. For TV, check the show and the episode separately. A show poster and a picture from one episode serve different purposes.

An online service can change its catalogue or stop responding. Keep your original files, tags and any pictures you supply in your own backup. The server stores managed images separately. A cover visible in the Dashboard may exist only on the server. Writing pictures beside your files depends on your storage settings.

## Keep credentials private

The server saves account credentials in its encrypted secrets store. A source definition in `config/providers/` describes a service. Keep keys out of those files. An approved project credential compiled into a distributed server is recoverable by an administrator with the binary.

A blank key in a base provider file can still have an effective secret overlay. Check both places before assuming a key was removed. Saved connection checks contain safe status text, not the key.

Store and back up secrets separately: normal recovery archives exclude them. Do not paste keys into issue reports or commit them to code history.

<details>
<summary>Technical details: lookup inputs, precedence, and refresh</summary>

## Retail lookup inputs by media type

Retail lookup establishes identity before Wikidata alignment. It searches the configured provider chain, then scores returned candidates against local file evidence. Books use Apple as their retail catalogue source. Music uses a bounded, configuration-driven chain: MusicBrainz tries identifiers and staged text searches first; Apple can supply fallback identity; and an accepted Apple fallback schedules one configured MusicBrainz reconciliation attempt using Apple-normalized hints.

| Media type | Active retail provider | Lookup inputs sent to provider | Candidate scoring metrics | Bridge IDs produced for Wikidata |
|---|---|---|---|---|
| Books | Apple API | ISBN exact lookup when `isbn` exists; Apple Books ID lookup when `apple_books_id` exists; otherwise ebook search using `title` plus `author` when available. | Title, author, year/date, media format, description/publisher/page-count cross-checks, and cover similarity when available. | `apple_books_id`; existing file ISBN/ASIN evidence can also be carried as bridge evidence. |
| Audiobooks | Apple API | Apple Books ID lookup when available; otherwise audiobook search using `title` plus `author` when available. | Title, author, year/date, narrator-in-description, duration when available, media format, and cover similarity. | `apple_books_id`; existing `isbn` or `asin` evidence can also be carried as bridge evidence. |
| Music | MusicBrainz, then Apple API, with configured MusicBrainz reconciliation | MusicBrainz uses an embedded recording ID first, then ISRC, title/artist/album, title/album, and high-confidence recording-only searches. The recording-only stage can retain recording identity when no suitable nested release exists. Apple supplies fallback identity when those attempts remain unresolved. An accepted Apple fallback passes configured normalized fields into one bounded MusicBrainz retry. | Track title, configured creator-list policy, album, year/date, track number, duration, media format, exact bridge identifiers, and cover similarity. | MusicBrainz recording/release/release-group IDs first; Apple Music track, collection, and artist IDs remain valid when MusicBrainz cannot corroborate the retail identity. |
| Movies | TMDB | Movie search using `title`; `year` is included when known; requests include the configured TMDB API key. | Title, year, director/writer/author evidence when present locally, media format, genre/description cross-checks, and poster similarity. | `tmdb_id` mapped as a movie identifier. |
| TV | TheTVDB, then TMDB where available | Show identifier, title, premiere year, season and episode. A selected episode order stays with its source. |
| Comics | Comic Vine | Issue search using `title`; volume search using `series`; requests include the configured Comic Vine API key. | Title, series, issue number or series position, writer/author/illustrator evidence, year, media format, and cover similarity. | `comic_vine_id`; existing ISBN/GCD evidence can also be carried as bridge evidence. |

Retail confidence uses the configured weights in `config/hydration.json`: title `0.45`, creator `0.35`, year `0.10`, and format `0.10`. A score of `0.90` or higher can auto-accept, `0.65` to below `0.90` goes to review, and lower scores are treated as no safe retail match.

---

## Wikidata inputs by media type

Wikidata alignment follows retail lookup. It is gated behind retail lookup: the Wikidata bridge worker only processes items that reached `RetailMatched` or `RetailMatchedNeedsReview`. Items with no safe retail match are not sent to Wikidata as a broad title-only fallback.

Wikidata alignment requires at least one real bridge ID. Title, creator, year, series, album, artist, and language hints help the resolver rank or roll up results, but they do not bypass the bridge-ID requirement.

Wikidata relationship targets are classified before they become shelves. Ordered series, album releases, TV shows/seasons, comic series, and manga series can become immediate lane shelves. Franchises and universes are broader relationship context, and Wikimedia list articles or publisher/production lists are diagnostics only. A fresh ingestion uses this classification immediately; existing persisted rows are not backfilled or repaired in place.

| Media type | Wikidata bridge IDs used | Hints sent with the bridge request | Wikidata media kind and filtering | Edition/rollup behavior |
|---|---|---|---|---|
| Books | `isbn`, `isbn_13`, `isbn_10`, `asin`, `apple_books_id`, `goodreads_id` when present. | Title, author, year, language. | Book/literary work classes; excludes people, films, TV, and music classes. | Edition-aware; returns the work and edition when available. |
| Audiobooks | `apple_books_id`, `isbn`, `asin`, MusicBrainz IDs when present. | Title, author, year, language. | Audiobook and written-work classes. | Edition-aware and prefers audiobook edition identity when available. |
| Music | MusicBrainz release group, MusicBrainz release or Apple Music collection ID. | Album and artist, with track context where available. | The normal Wikidata bridge targets the album. Recording and song credits have their own scope. | Tracks keep their recording identifiers. An album match does not identify each recording. |
| Movies | `tmdb_id`, `imdb_id`, Apple TV movie IDs when present. | Title, author/creator if canonicalized, year, language. | Movie/film classes; TMDB maps to the movie property. | Not edition-aware in the bridge worker; returns work identity. |
| TV | `tmdb_id`, `imdb_id`, `tvdb_id`, Apple TV show/episode IDs when present. | Show name or series as title, author/creator if canonicalized, year, language. | TV-series classes; TMDB maps to the TV-series property. | Not edition-aware in the bridge worker; resolves series/show identity. |
| Comics | Comic Vine issue ID where available. See the [identifier reference](../reference/wikidata-property-map.md) for GCD. | Series, issue, creator and year. | Issue or series where supported. | A series match gives context for the run. Issue appearances require separate evidence. |

When a bridge ID resolves, Wikidata supplies canonical identity, relationship facts, people, series/franchise data, and additional bridge identifiers. If retail succeeded but Wikidata cannot resolve a QID, the item keeps its retail metadata and is marked as a missing-QID outcome rather than being silently changed. It can still receive a Read, Watch, or Listen shelf from provider/local grouping metadata; it only becomes a top-level Collections rollup when trusted shared relationships connect multiple shelves.

---

## Reviewing provider order and roles

The Engine selects and orders the built-in metadata services. Administrators manage optional accounts under **Connections**. The Plugins screen is for other extensions. Changing a connection does not rewrite past matches.

For series with different broadcast and disc orders, a show-level `tvshow.nfo` can provide a `tvdb_season_type` such as `dvd` or a TMDB `episode_group_id`. An episode group must belong to the identified show. Conflicting episode evidence needs review.

</details>

## Next steps

- [Add media](adding-media.md).
- [Read the provider reference](../reference/providers.md).
- [Check configuration keys](../reference/configuration.md).
- [Troubleshoot failed lookups](troubleshooting.md).
