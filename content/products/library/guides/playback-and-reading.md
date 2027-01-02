---
title: "Play, listen, and read"
description: "Start and resume books, music, audiobooks, movies, and owned TV episodes with the one player on a computer, tablet and phone."
audience: user
category: guide
product_area: playback
status: current
---

# Play, listen, and read

Start an item in Tuvima Library in a few steps. Use its reader or player to control your session. Your active [profile](../reference/glossary.md#profile) keeps its own progress and settings.

Music, audiobooks, TV episodes and movies all use the same player: a bar at the bottom of the page with the title on the left, the playback buttons in the middle and the tools on the right. Only the tools change with what you are playing, so once you know one you know them all. The books and comics reader is separate and is described first.

## Read a book or comic

1. Open **Read** and select a book or comic.
2. Choose **Read** or the resume action on its detail page.
3. Use the reader's page controls and other tools.
4. Return to the library when you finish the session.

The EPUB reader opens supported ebooks in the browser. Books, PDFs and comics share one reader frame: the same top line, the same tool order (Search, Contents, Pages, Bookmark this page, Bookmarks, Reading settings), the same side panels and **Close** at the top right. A reader leaves out a tool it does not have. On a phone only Bookmark this page and Close stay on the top line, and the other tools are in a "..." sheet. Use playback and reading settings to change the options offered.

Comics (CBZ, CBR, CB7) and PDFs open in the page reader. It keeps your place, shows the title under Continue, and offers the same Bookmarks as books. Turn pages with the arrow keys, Page Up and Down, the space bar, a click or tap on the left or right third of the page, or a swipe; Ctrl and the wheel, a pinch or a double tap zoom. The top line (title, Search and Contents for a PDF, Pages, Bookmark this page, Bookmarks, Reading settings, then Close) and the page slider fade after three seconds and return on a middle tap or any key that does not turn a page. Layout (Auto, One page, Two pages, Scrolling), Fit, Direction (comics) and Background are remembered on your profile, so they follow you to another device. On a TV remote, left and right turn pages, OK shows the top line, and Back closes a panel and then the reader.

## Switch between an EPUB and an audiobook

Reading & Listening Sync uses short passages that Library has matched in both copies. Your profile needs access to both. You can use saved matches with AI off, without an account with Tuvima or a subscription.

- **From the book**, open **Contents**. If a matched passage starts on this page, **Continue listening** shows the time within the audio file and the track name. Select it to start there. You might hear part of the page again. To choose a specific sentence, select a few words inside it. When Library has verified its timing, use the headphones button **Listen from this sentence**.
- **From the audiobook**, open **Chapters**. When Library has a match starting within the last minute, choose **Continue reading** to pause the recording and open the book. In **Contents**, choose **Open passage** to move to that spot. A verified sentence lights up briefly in supported browsers. To resume from the paused audio position, use **Continue listening** on that same page within one minute. Turning the page or choosing a sentence lets you start at a new match. Close the panel to keep your reading position instead. To undo the jump during this reading session, open **Contents** again and choose **Return to previous reading position**.

### Find a closer match

If **Earlier passage** appears, the match ends before your pause. Check the preview time to see how far back you’ll go. To look for a closer starting point, pause the audiobook, open **Chapters** and choose **Find a closer match**. If there’s no preview yet, look for **Find this passage in the ebook**.

In the EPUB, open **Contents** and choose **Find this page in the audiobook**, or select a few words and use the headphones button **Find this sentence in the audiobook**. Library offers these searches when it has enough matches on either side to narrow the search to one recording.

Searching leaves your place unchanged. Review the result before you switch. If a line is ambiguous or the recording includes material missing from the book, such as a publisher’s preview, you may only see an earlier passage or no match at all. You can still use chapters and bookmarks. Each format keeps its own progress.

### Set up new matches as an administrator

1. Open **Settings → Server → AI → Models and hardware**. Enable the **Local audiobook and subtitle tools** and let the models download. Library also needs FFmpeg.
2. In **Reading & listening sync**, turn on **Check audiobook samples with Parakeet v3**. Both the pack and speech matching start off. Library checks short audio samples on your server. It saves matched locations and a check of the printed words without keeping a transcript.
3. Leave **Prepare matches as you read or listen** on if you want Library to check nearby passages before you switch. It adjusts how far ahead it checks to suit your server. During maintenance, it can fill gaps near places you revisit. Turn this option off to keep manual searches and scheduled matching without those extra checks.
4. To limit all new speech checks to quiet hours, turn on **Only check speech during maintenance**. Set the hours under **Settings → Library → Playback → Advanced → Scheduling**. Library uses the server’s local time. Saved matches remain available at any time.

Parakeet v3 checks short samples for matches. Library can replace generic track labels in the player with chapter headings from a matched EPUB or a clear spoken opening. Your own titles and original files stay intact. An uncertain opening keeps its existing label. Lens uses timed character evidence as you listen. Library keeps generated labels, match locations and character evidence locally and discards the clips and transcript.

### Check subtitle timing

With the same pack enabled, preview a full subtitle download for a movie or episode. Silero VAD compares the cue times with speech in the video. The percentage describes timing overlap only. A high score cannot guarantee the right dialogue or translation. Library can correct a consistent delay on a new download. If the evidence is weak, it leaves timing alone. No video transcription is needed.

Video conversion has priority. Library can check passages alongside a single stable hardware conversion if there’s spare capacity. It waits during software conversion, multiple conversions or resource pressure. Advance checks as you read or listen wait until video conversion ends.

Open **[Library jobs](library-activity.md)** with all libraries selected to see progress and pause or resume work. The count measures short samples checked. It cannot tell you how much of the book will sync. A checked sample may contain credits or music and produce no match.

Pausing keeps existing matches. To start over for **everyone on this server**, pause sync under **Models and hardware**, wait for the worker to stop, then choose **Clear sync cache** and confirm. This removes all matches and pending samples. Your media, bookmarks and reading and listening positions stay intact. Choose **Resume sync** to prepare samples again. New matches still require local speech permission. Replacing either copy automatically invalidates its matches.

## How the player works

### The bar

When you start something, a bar appears at the bottom of every page. It has a thin timeline across the top, then one row in three parts:

- **Left:** the artwork (movies and TV episodes show theirs too) and the title with a second line, such as artist and album, author and chapter, or show and "S1 E1". Names are links to their pages. Music adds **Favorite**, **Like**, **Dislike** and a "..." menu beside the song. Audiobooks, TV and movies add Favorite where it applies, and the "..." menu.
- **Middle:** the playback buttons, with **Play** exactly in the center. They do not move, whatever the title or the tools.
- **Right:** the tools for this kind of media, in a fixed order. A tool you cannot use right now is dimmed where it is, and a tool this title does not support is simply not there, so nothing is a dead button.

Every control is a large button with a soft highlight under the pointer or keyboard focus. Point at one, or tab to it, to see its name.

On a desktop or tablet the bar is the same height (100 px) for music, audiobooks, TV and movies, with the same size of cover, so it does not change size when you move from a song to a video. A phone keeps the small mini-player strip (see below).

The bar stays in front of a title's details window and works beside it. Press **Play** on an album and the bar appears at once; **Pause**, **Next** and the tools all work while the album's window is still open, and the window ends above the bar rather than covering it. Press **Esc** to close the window; the music keeps playing.

| You are playing | Playback buttons, left to right | Tools on the right |
| --- | --- | --- |
| Music | Shuffle, Previous track, Play, Next track, Repeat | Lyrics, Queue, Bookmarks, Volume, Now playing, Close |
| An audiobook | Previous chapter, Skip back 10 s, Play, Skip forward 30 s, Next chapter | Chapters, Speed (shows the current speed, for example "1.25×"), Sleep timer, Bookmarks, Volume, Now playing, Close |
| A TV episode | Previous episode, Skip back 10 s, Play, Skip forward 30 s, Next episode | Episodes, Audio & subtitles, Bookmarks, Volume, Playback settings, Fullscreen, Close |
| A movie | Previous, Skip back 10 s, Play, Skip forward 30 s, Next | Audio & subtitles, Bookmarks, Volume, Playback settings, Fullscreen, Close |
| A folder video or lesson | Previous, Skip back 10 s, Play, Skip forward 30 s, Next | Lessons (when other videos follow), Audio & subtitles, Bookmarks, Volume, Playback settings, Fullscreen, Close |

Previous and Next mean a song, a chapter or an episode. A movie with nothing to go to shows both dimmed.

Music skips whole songs, not seconds, so it has no skip buttons. **Previous** restarts the song after it has played for 3 seconds; press it in the first 3 seconds, or twice in a row, to go to the previous song. At the start of the queue it restarts the song.

Skip back is 10 seconds and skip forward is 30 seconds everywhere. Change them in **Playback settings** or in **Settings > Profile > Playback > Skipping and skip lengths** (skip back 5, 10, 15 or 30 for video and 10, 15 or 30 for audio; skip forward 10, 15, 30 or 60 for video and 15, 30 or 60 for audio); the audio choices are also in **Settings > Listening**. Library saves them on your profile.

### Panels

Every tool opens the same kind of panel, in the same dark style, above the bar (or inside the video, including full screen). Only one panel is open at a time: opening another closes the first. A panel has a fixed title row with a close button, a scrolling middle and, when it has actions, a fixed footer. Press **Escape**, the close button, the tool's own button or anywhere outside the panel to close it; focus goes back to the button. Closing a panel never changes playback.

### Volume

Click the speaker to mute, and click again to bring back the level you had. Point at it, or tab to it, and a short upright slider opens just above it, so nothing else on the bar moves. On a tablet or other touch screen the speaker opens a small volume panel with mute inside it. A phone has no volume control in the player because its own volume buttons do the job.

### Close

**Close** is the only button that stops the player and removes the bar. On a computer it saves your position as paused first. Everything else, including opening Now playing, switching to full screen or collapsing on a phone, leaves playback exactly as it was.

## Play music

1. Open **Listen > Music**.
2. Select a song, or open an album and choose **Play** or **Shuffle**.
3. Use the bar at the bottom to play, pause, skip or seek.
4. Choose **Now playing** to open the full page (see below).

**Lyrics** follow the song and highlight the current line when the source has valid timing. Scroll by hand to read ahead and the highlight stops following; choose **Resume following** to catch up, or select a timed line to jump to it. A "Synced" or "Unsynced" tag says which kind you have, and untimed lyrics are plain text. The footer names where the lyrics came from (LRCLIB, or a file next to the song) and has a "..." menu with **Find another**, **Add a lyrics file** and **About lyrics sources**. **Find another** lists what the sources offer. Each result shows the source's own song name with its artist, album and length, whether it is Synced or Words only, and whether its length fits your song (or how many seconds longer or shorter it is); on a wide screen a pane beside the list shows the first six lines of the selected result, and on a phone the lines sit inside the row. Subtitles work the same way: the best match shows its first lines at once, and selecting another result reads just that one file.

Lyrics come from files first (a lyrics file next to the song, or one you add), then from LRCLIB. What the panel says depends on how the lookup is going:

| The panel says | What it means | What you can do |
| --- | --- | --- |
| "Looking for lyrics…" | A lookup is waiting or running. This includes the automatic first lookup after a song is added. | Wait a moment. The panel does not say there are none while a lookup is still on its way. |
| The lyrics, with "Synced" or "Unsynced" | A source had them. | Read along. |
| "No lyrics found" | The lookup finished and the source has nothing for this song. | **Find lyrics** to look again, or **Add a lyrics file** of your own. |
| "Lyrics could not be looked up right now" | The lyrics source could not be reached. | **Try again**. |

Titles are matched forgivingly, so "Hey Jude (Remastered 2015)" finds the lyrics for "Hey Jude" (capitals, accents, punctuation, bracketed extras and "feat." credits are ignored), but the length of the song is still checked so a different recording is not shown out of step. If the source cannot be reached, Library tries three times in all, after 15 minutes and then after 2 hours, and then leaves the song alone until you press **Find lyrics**. This keeps Library from calling a source that is down over and over. Anyone can use Find lyrics and Add a lyrics file. If a song keeps coming up empty, the Engine log has one line per lookup that names the reason.

**Queue** has two tabs. **Up next** lists the songs after this one; drag a song by the handle on its left, or use **Move up** and **Move down** in its "..." menu. **Clear** removes the upcoming songs and never stops the one playing. **History** lists what this session has already played and when. The footer says where the queue is playing from, such as an album.

The "..." menu beside the song has **Add to playlist…**, **Mark as listened** (or unlistened), **Listening history**, **Go to album**, **Go to artist** and **Playback settings**.

Music has no sleep timer yet.

### Check a recording match

In Media Editor, open **Review album tags**, choose **Review recording matches** and compare the fingerprint report with the track's credits and duration. A studio recording and a live performance can share a title. Check the album edition separately before copying a recording ID. Pasting a report leaves your tags unchanged.

The identification tool labels a result **strong candidate** when its similarity score reaches 0.98 and leads the next distinct recording by at least 0.10. With just one candidate, only the score applies. These scores measure similarity. A score of 0.98 does not mean a 98% chance of a correct match. A genuine recording can still need review after conversion to another format.

If you run the tool from the Library source directory, `python3 tools/audio_identity.py FILE` keeps the fingerprint local. Only use `--send-fingerprint-to-acoustid` if you agree to send the fingerprint, duration and your authorized application key to AcoustID. Set the key in `ACOUSTID_CLIENT_KEY`. Keep the key and the local fingerprint private. Paste only the returned candidate report into Media Editor.

## Listen to an audiobook

1. Open a book in **Listen > Audiobooks**.
2. Choose start or resume, or select a track on Overview.
3. Open **Chapters** to browse the book's chapters and jump to one. The panel shows "Chapter 8 of 24" and "Book · 32% complete", a check on chapters you finished, and "12:08 elapsed · 18:32 remaining" on the current one.
4. Change the speed or set a sleep timer when needed.

The timeline says what it shows: "Chapter 8 · 12:08 · −18:32" or "Book · 32% · 6h 12m left". Switch between **Chapter** and **Whole book** at the bottom of the Chapters panel; Library remembers your choice on your profile. The bar never draws chapter ticks unless you ask for them in **Settings > Playback**. Chapter titles come from the source unless you edit them. Chapter times and boundaries stay file facts.

**Speed.** Select the speed on the bar (for example "1.25×") to open the speed panel. It shows the current speed, presets of 0.75×, 1×, 1.25×, 1.5× and 2×, and a slider from 0.5× to 3× in steps of 0.05. A preset is ticked only when the speed matches it exactly, and **Reset to 1×** is in the footer.

**Sleep timer.** Choose **15 min**, **30 min**, **45 min** or **60 min**, **End of chapter** or **Custom duration…**. While it runs the panel says "Stopping in 14:32" and "Playback will pause automatically." An end-of-chapter timer says "Stopping at the end of chapter 8". **+5 minutes** adds five minutes to what is left, and **Cancel timer** ends it. End of chapter is offered when the book has chapters whose end the player can verify, and you can hide it under **Settings > Listening**. The timer belongs to the listening session, so Now playing, the bar and a page reload all show the same countdown.

The "..." menu has **Add to playlist…**, **Mark as finished** (or unfinished), **Listening history**, **Go to book**, **Go to author** and **Playback settings**.

## Now playing

**Now playing** is the full page for music and audiobooks.

- **On a computer or tablet,** choose the **Now playing** tool, click the cover art or title in the bar, or choose the sound-bars icon that appears in the top bar while audio is playing. The page (`/listen/now-playing`) shows a large cover and the facts on the left. For music the tabs are **Lyrics**, **Queue** and **History**. For an audiobook they are **Chapters** and **About** (the description and book facts). The same bar stays at the bottom. **Back to library** and **Close** at the top both return you to the page you came from and never stop playback. The layout follows the approved design at desktop, tablet and phone sizes.
- **On a phone,** tap the collapsed bar and it grows into Now playing (see below).

There is no separate player window to pop out. Starting an audiobook from its details page shows the player above that page, so it can never sit hidden underneath.

## Watch a movie or TV episode

1. Open **Watch** and select a movie or TV show.
2. Choose **Watch** or **Resume**. A show starts an in-progress episode or the first owned episode.
3. Use the bar at the bottom. It appears over the picture and fades after a few seconds of no input while the video plays. It stays while you point at it, while a control has keyboard focus and while a panel is open.
4. Choose **Close** to return to the movie or the episode's show details.

Drag the timeline to scrub. On a video Library has made previews for, a small picture of the target moment appears above the handle; otherwise you see the time only.

**Pause** shows what you are watching at the bottom left, above the bar, on a soft gradient (the picture is not dimmed): the show, the course or the film's title; a line such as "S1 E1 · The First Wish · 22 min" or "2019 · 1h 52m"; and a short description for episodes and lessons. The details hide while a panel is open. A title that has a content rating shows a small card at the top left, for example "Rated TV-MA", on pause and for the first few seconds of playback. It shows the content rating only, never an audience score, and a title with no rating shows no card.

**Audio & subtitles** opens one panel with Audio on the left and Subtitles on the right; a check marks your choice. Audio rows give the language and the file's facts, such as "Dolby Atmos · 7.1", with commentary and audio-description tracks last. Subtitles start with **Off**, then list each track with its label kept, such as "English · SDH" or "English · Forced". A long name stays on one line and ends in "…"; point at it to read it all. A track your browser cannot switch is listed as "Not switchable in this browser". If your browser cannot switch audio on a file it plays directly, Library asks the Engine for the same video with every audio track and carries on from the same second after a short "Switching audio…". Changing either keeps your place within a second. The footer has **Subtitle appearance** and **Find subtitles…** (hidden until a subtitle source is switched on).

**Find subtitles** searches your subtitle source and lists what it found, so you choose rather than hope. It searches in your profile's subtitle language (change it with **Subtitle language** at the top), and each result shows its name, whether it is for the hearing impaired, and **Same release** or **Different release** as a hint about timing. **Use this** downloads that one and shows it at once; your choice applies to everyone watching the title. **This one is wrong** removes a subtitle that does not fit. When nothing comes back, the panel says why in plain words, for example that no subtitles exist in that language, that the title has not been matched yet, that the source did not accept its key, or that it could not be reached, with **Try again** where that helps. Opening Audio & subtitles never searches online by itself; a search only runs when you open Find subtitles.

**On a television.** Audio & subtitles is a small panel on the right (on Roku, press the Options key), and **Find subtitles…** at its foot opens the same list full screen, built for a remote: the results on the left, the first lines of the highlighted result on the right, and no typing anywhere. Move with the arrow keys. The best match is read as soon as the list opens; any other result is read only after you rest on it for a second, so scrolling past ten results reads none of them. Press Select on a result to see more of it, then **Use this** to apply it and return to the video at the same second. **Language** shows a short list instead of a search box. The Android phone app shows the same list as a bottom sheet with **Cancel** and **Use this** pinned at the bottom. The entry is not shown to a profile that cannot change playback, or on a locked Vault item. The music Lyrics panel on a television has **Find lyrics…** in the same way.

**Subtitle appearance** has a live preview over a still from the video and three styles of the same size: **Default**, **Large text** and **High contrast**. The background (**None**, **Shadow**, **Box**) is a separate choice, so picking one never changes the other. Open **Custom appearance** for the exact text size, font, colors and opacity. Changes apply at once and are saved on your profile. **Reset to default** is in the footer.

**Choices that stay with you.** Under the Audio and Subtitles lists, **Use for this show** keeps the audio and subtitle language you are using now for every episode of the show, on every device you sign in on; another show is not affected, and switching it off puts the show back to your profile's own choice. The order is always this show's choice, then your profile's, then the file's own default. **Style** (in **Subtitle appearance**) can be switched to **This show only**, so a show can have its own size, colour, background and position without changing the others. **Timing** moves a late or early subtitle in 0.1 second steps ("0.3 seconds later"); the nudge is kept for that file and your profile, and the subtitle file is never changed. **Sync automatically** lines a subtitle up against a second one when they clearly agree, and says "Can't sync automatically, use the nudge" when they do not. **Rename a track** gives an audio or subtitle track your own name on that title; **Use original name** puts Library's words back, and the file is never changed.

**Plain track names.** Audio and subtitle tracks are named in plain words from the file, such as "English, 5.1, Commentary", "English, Forced" or "Japanese, Stereo, Separate file". An audio file with the video's name beside it (`Movie.en.ac3`, `Movie.commentary.en.flac`) appears as an extra audio track, the way an external subtitle does; the original files are only read. A file added after the film was first played may need the film's prepared copy cleared before it is offered.

**Skipping intros, credits and recaps.** In **Settings > Profile > Playback > Skipping and skip lengths**, each of Intros, Credits, Recaps and Commercials is **Off**, **Show a Skip button** (the default) or **Skip automatically**. Automatic skipping shows "Skipping intro" for two seconds with **Undo** before it jumps, and a part you undid is not skipped again in that playback. Library only uses the markers it already has; it does not detect new ones.

**Playback settings** (the gear) has **Playback speed**, **Skip back**, **Skip forward**, **Picture-in-picture** (when your browser allows it), **Playback information** and **Reset playback preferences**.

**Playback information** answers "what am I actually watching?" in five short sections: **File** (the file's name, type and size), **Video** (format, resolution, frame rate, color such as HDR10 or Dolby Vision, and bitrate), **Audio** (the track playing, its format and channels), **Subtitles** (the one shown and where it came from) and **Delivery** (played as it is or converted, and why, plus the connection). A fact the file does not carry is left out instead of shown blank. **Copy details** puts the whole list on your clipboard, which helps when you ask for help. It shows the file's name only, never the folder it lives in.

**Episodes** lists a show's episodes with a **Season** dropdown, the count ("20 episodes"), and each episode's still, number, title, length and a one-line synopsis. The current one reads "Playing · 2:23 of 22:41" (or "Paused") and the next has an **Up next** tag. Select an episode to play it, or resume it where you left it. The **Autoplay next episode** switch is at the bottom of this panel. Folder videos and courses call the same panel **Lessons**, and never say Episode or Season.

When an episode or lesson ends, a card shows above the bar: **Up next**, the next item with "Next episode" or "Next lesson", and **Cancel** and **Play now**. With autoplay on it counts down ("Starts in 10 seconds"); with autoplay off it waits for you. For a course, a **Homework for this lesson** block lists the lesson's own files and the files shown alongside it, each with **Open**; Open stops the countdown and opens the file, and the player shrinks to its bar. A TV episode's card has no homework. On the last lesson the card shows only when there is homework.

Episode lists and what plays next use episodes you own. A provider listing alone is not playable. Audio tracks, subtitles and quality depend on the file and server.

Video can play directly when the client supports the source. Other files may need browser-ready delivery first. That can delay playback.

## How Library starts a video

Library picks the lightest way to play each title and tells you which one it chose while you wait.

- **Plays as it is.** The file already works in your player, so it starts in about a second.
- **Getting this ready.** Only the file type is wrong (for example an MKV with H.264 video), or only the sound cannot be played (DTS, for example). Library copies the picture and, when needed, converts only the sound. This takes a few seconds and barely uses the processor.
- **Preparing picture.** The picture itself cannot be played, or your connection needs a smaller one. Library uses your graphics card when it works and the processor when it does not, and says why.

Settings > System > Tools names the graphics card Library found and has a **Test this computer** button (Settings > Playback > Streaming points there). If a test fails, the page gives the reason in plain words. Your files are never changed. Under **Video quality and devices** you can choose a quality for each person, a lower one for mobile data, and per-device limits such as a maximum resolution; everything is Automatic until you change it.

## HDR and surround sound

Library keeps the best picture and sound your screen and speakers can use, and changes only what it must.

- **HDR.** When a file is HDR (HDR10, HDR10+, HLG or Dolby Vision) and your screen can show that range, it plays with the colors untouched and Playback information names the range. When your screen cannot show it, such as a phone or a plain monitor, Library converts the colors for that screen so they look natural instead of washed out, and Playback information adds **Color converted** beside the range. A Dolby Vision file that carries an HDR10 layer uses that layer. Settings > Playback > **Video quality and devices** has **Allow HDR**, on by default; turning it off treats every HDR file as needing the conversion.
- **Where the conversion runs.** Converting colors is heavy work. Library uses your graphics card when it can. With no usable card it uses the processor, says so with a warning, and the title can take longer to start. An administrator sees the same information on **Playing now**.
- **Surround sound.** Library never drops surround when your device can play it. When it cannot play a format, such as DTS or Dolby TrueHD on some TVs and phones, only the sound is converted, to Dolby Digital Plus first and Dolby Digital next with the channels kept; plain stereo is used only when your device takes neither, or **Stereo only** is on. Playback information shows the sound's own name (Dolby Atmos, DTS:X, DTS-HD Master Audio, Dolby TrueHD or Dolby Digital Plus) and its layout, such as 5.1 or 7.1.
- **Limits today.** Library reads these facts when a file is scanned, so files scanned before this arrived show them after a rescan. Some Dolby Vision profiles may not look right on a screen that cannot show them, because Library does not convert Dolby Vision profiles yet. Matching your TV's frame rate and resolution is not built yet.

The fields apps read are in the [API reference](../reference/api-endpoints.md#hdr-and-surround-on-the-wire).

## On a tablet or phone

A tablet keeps the same bar with larger touch targets, and its panels open as sheets from the bottom (on touch screens up to 1024 px wide). Nothing depends on hovering: to see the name of an icon, press and hold it.

On a phone, the bar is a small collapsed strip, 56 px tall, at the bottom of every page. It never covers your content. It has the artwork, the title and second line, and only these buttons:

| Playing | Buttons on the collapsed bar |
| --- | --- |
| Music | Play, Next track |
| An audiobook | Play, Skip forward 30 s |
| Video | Play |

Tap the bar to expand it into Now playing for music and audiobooks. At the top are a collapse arrow, "Playing from …" and the "..." menu. Below are the large cover, the title with Favorite (and Like and Dislike for music), the timeline, the playback buttons with a large Play, and one short row of at most four tools:

| Playing | Tool row |
| --- | --- |
| Music | Shuffle, Lyrics, Queue, Repeat |
| An audiobook | Chapters, Speed, Sleep timer, Bookmarks |

An audiobook without chapters has no Chapters tool; nothing takes its place. Everything else, including a song's Bookmarks, Playback settings and the item actions, is in the "..." menu. Collapsing keeps audio playing.

Video on a phone keeps its picture with the same playback buttons and its own row of tools: Audio & subtitles, Episodes (or Lessons), Bookmarks and Fullscreen. Panels are bottom sheets.

## Music on your phone

In builds with the audio preview, choose a download quality before downloading an album. **Balanced** is the default. It uses about 43 MB per hour. **Small** uses about 29 MB per hour. Both use AAC. **Lossless FLAC** preserves decoded audio at a variable size. Converting a lossy source to FLAC cannot recover missing detail.

**Original** copies compatible files without re-encoding them. The Engine checks the file type and detected audio before copying. Start with mono or stereo MP3, FLAC, AAC, AAC in M4A or 16-bit PCM in WAV. If the Engine cannot confirm compatibility, choose Balanced or FLAC. Check that the entire album has finished before losing your connection. A file’s format tells you what was downloaded. Your phone, adapter or Bluetooth device can still change the output.

Use **Resume music** in Listen to return to the queue saved on this phone. To move a queue to another phone, save it to Library, then open **From Library** with the same profile on the other phone. Saving replaces the shared queue. If another player has changed it, check the current queue before trying again. Local music progress stays separate from audiobook progress.

## Play on another device

You can send what is playing to a TV or speaker that your browser can see. The row is **Play on another device…**:

- for music and audiobooks, in the "..." menu beside the title;
- for TV and movies, in **Playback settings**.

It is never a button on the bar. It opens your browser's own device picker, so Safari lists AirPlay devices and Chrome and Edge list Google Cast devices. Library does not scan your network or load any outside script; your browser already knows what is nearby.

While it plays elsewhere, the bar adds a line such as "Playing on Living room TV" (or "Playing on another device"), this device goes quiet, and **Volume** is hidden because the TV's remote owns volume. Play, seek, Previous, Next and your tools keep working from the bar. To bring it back, choose **Stop playing on …** in the same place, or close the bar.

The row is dimmed where it cannot work, and says why: "Not available in this browser" (Firefox and other browsers without the picker) or "Not available for Vault items". A Vault item never plays on another device.

To start it, the Dashboard asks the Engine for a short-lived secret link for that one title, which the TV uses to fetch the stream without signing in. The link works for at most 6 hours, for a signed-in session, for video and for audio. It is not limited to your home network: it works wherever your server can be reached, so treat it like a password and do not share it. Signing out, removing the profile, or lowering a Kids limit so the title is no longer allowed stops it. See [Security](../architecture/security.md) for how it is checked.

## Remember a moment with Lens

Open **Lens** while reading or playing a title. Start with **Quick view** and choose **Explore this moment** for more context. When available, select a passage or use the current caption to look up a name.

**Where have I seen this before?** shows the earliest and latest matches Lens can verify at your position. Browse earlier matches to see the source. A subtitle that mentions someone is different from a line that identifies the speaker or an event that places them in the scene. Select a position to return to it when the reader or player supports that jump.

**Catch me up** builds a timeline from earlier events, accessible bookmarks and eligible saved passages. Music can include listening history. You can dismiss a suggestion when you come back after a break. Opening a recap leaves your place alone. No generated summary is required.

Results depend on your profile, spoiler settings and the evidence for this file. Some titles will have few results. An edition change can make a previous position unsafe to use. A subject shared by several books does not establish that a character appeared.

### Look up a different position

Open **Choose a position for Lens**. Select **Use last confirmed device position** and check which device supplied it and how long ago. For a paper copy or an unsupported reader, enter a chapter, page or episode where available. You can also look up a title from Beacon. A lookup changes the context for your question. It leaves your saved progress alone.

### Compare versions

Where Library has verified a match, you can preview a passage beside narration, a reviewed scene or a corresponding point in another cut. A difference in start time can reflect a shifted scene. A missing match does not prove a scene was removed. Close the preview to keep both positions, or use the offered handoff to continue with a matched version.

## Read aloud and look up words

In an EPUB, open **Contents** to hear the visible page with an installed synthetic voice. Turn the page yourself to keep reading. If you have a matched audiobook, you can play the recording and highlight verified sentences instead. A gap in the match pauses highlighting. You can stop highlighting and keep listening.

In Lens, open **Word tools** for selected text, a caption or a matched transcript. Choose the language and word. The built-in English glossary covers a small set of media terms. You can enter a meaning or look it up in your own text file up to 2 MB, with one word and meaning per line separated by a tab. Save the word, meaning and source in the private **Vocabulary** collection in Notebook. Pronunciation and translation depend on voices and language models already installed on your device.

Expand **Estimated time remaining** when it appears. Reading estimates need a steady pace in this session. For audio and video, Library uses the known duration and playback speed. A chapter estimate also needs a known chapter boundary.

## Track a paper copy or review your year

In **My Activity**, open **Manual progress and year in review**. Choose a title, label your copy and record where you stopped or mark it finished. You can keep separate copies of the same title. These entries leave the player, ebook and temporary Lens position alone.

Turn on **Show private statistics, calendar and goals** to see your year and set goals. The review uses existing history for titles you can access. Lifetime reading totals stay separate from annual totals. Turning it off hides the review and stops recording new manual activity days. Your copy positions and existing history remain.

## Keep a private Notebook

Open **Notebook** from **My List** for all your titles. Open it inside a reader, player or Library Lens to start with that title. Notebook belongs to the current Library profile. It works without a Tuvima ID or a subscription.

Search for a phrase, a tag, a title or an identified person or topic. For example, tag a book passage and a scene in its movie adaptation with the same word. You can find both later without copying any media. Personal highlights and bookmarks appear alongside your other saves. Adding a private note, color or collection does not change who can see a bookmark.

Choose the source title before importing a single book’s supported KOReader, Readest or Kobo bridge JSON export. Review the result. An unfamiliar page reference stays unplaced so you can still read the note and attach it yourself. Two identical quotations can occur at different places.

If you change editions, keep the original reference. Library can check an equivalent passage in a supported EPUB when both files are available. If it cannot verify the match, add a correction yourself. A correction belongs to your profile.

Select individual entries or export the search results as Markdown, CSV or JSON. Excerpts are optional and limited to eligible highlights from an accessible, unchanged original. Keep the exported file private.

## Try a Kobo over USB

The experimental Kobo bridge uses the native reader. It requires a computer with Node.js 24 or newer and the command-line tools in the Library source checkout. Wireless Kobo sync and automatic return of notes are unavailable.

1. Create a [reader pairing](account-security.md) for your profile. Choose books or collections for its shelf. Use a dedicated reader because anyone holding it may see the downloaded files.
2. Connect the reader by USB. Run `tools/kobo-shelf.mjs` with Node, the HTTPS catalog address and the mounted reader folder. Supply the pairing password privately through `TUVIMA_READER_PASSWORD` for that process only. The tool copies selected EPUB and PDF files. It leaves existing books on the reader, even if the edition changes or you remove a title from the shelf.
3. If you have a single-book JSON file created with `tools/kobo-notebook.mjs`, import it in **Notebook** for notes and highlights. In **My Activity**, add or edit a manual copy to load the percentage separately. Check the title and completion flag before saving. A percentage alone cannot open the corresponding passage.

Keep device backups and exported notes private. Never upload the reader database to Library or replace it with an edited preview. The bridge supports testing on a separate copy. Device behavior still needs verification on physical readers.

## Bookmarks in books

In a book, PDF or comic, press the bookmark button on the top line, or open **Bookmarks** and choose **Bookmark this page**. A bookmark marks the page you are on; the button is filled when this page is bookmarked, and pressing it again removes your bookmark. The Bookmarks panel switches between **Mine** and **Everyone**, and a book lists its highlights beneath your bookmarks. A small **Global** tag marks a bookmark shared with everyone who can see the book. Which bookmarks everyone sees is chosen by an administrator in the editor (see [Bookmarks for everyone](#bookmarks-for-everyone)). Bookmarks you made before this arrived are still yours.

## Bookmarks in the player

Choose **Bookmarks** in the player: on the bar for audiobooks and video, and on a phone in the audiobook or video tool row. Music has no bookmarks. The panel opens above the bar.

- **Save a spot.** The wide **+ Bookmark at 34:12** button saves a bookmark at the moment you pressed it, at once, with no note. To add a note, type in **Add a note…** first. There is no keyboard shortcut for bookmarks, so a stray key press never adds one.
- **Mine or Global.** The panel opens on **Mine**, your own bookmarks, and shows nothing of anyone else's. You can **Edit** (rename and add a note) and **Delete** (it asks again in place) your own. If something fails, the panel says so in place ("Couldn't save" or "Couldn't delete"). On movies and TV only, once an administrator has made a Global set for the title, a **Mine | Global** choice appears. **Global** is the set the administrator chose for everyone, each row with its maker's name, and you see it only when you pick it. Global rows have no actions in the player. Books and audiobooks have no Global set, and music has no bookmarks at all.
- **Rows.** Each row shows the time, the name or note, and a picture: a frame from that moment for a video, the cover for audio. Select a row to jump there. A search box appears above eight rows. Empty lists say "No Global bookmarks on this title yet" (Global) or "No bookmarks of yours yet" (Mine).
- **On the timeline.** Your own bookmarks are small dots on the progress bar; if you switch the panel to Global, the dots follow that list. Point at a dot to see its name, time and picture, and click it to jump there; a bookmark you have just added pulses once so you can see where it landed. The **Show on timeline** switch at the bottom of the panel turns the dots off if you prefer a clean bar. Chapter ticks are a separate setting in **Settings > Playback**, off for video and on for audiobooks.

Who sees what is decided by the Engine, not the screen: you see a title's bookmarks if you may see the title. A Vault title has no Global set, and a Kids profile sees Global only for titles it may watch. The player only ever makes your own bookmarks: it has no copy, share, import or "add to Global" action; those belong to the editor.

Adding a bookmark works on a phone or tablet.

## Bookmarks for everyone

An administrator decides which bookmarks everyone sees in the editor: open a movie, episode or video, choose **Edit** in the "..." menu and open the **Bookmarks** tab. Books, audiobooks and music have no Global set, so they have no Bookmarks tab. The upper list is **Global**, exactly as the player shows it when someone picks Global. It starts empty: nothing from the profiles is added on its own. **Add to Global** puts a profile's bookmark in the set (its owner keeps it as their own), and **Rename**, **Change time** and **Remove from Global** edit the set. **Clear Global**, in the list's "..." menu, empties it again and leaves everyone's own bookmarks alone. The lower list, **From profiles**, shows every profile's own bookmarks. On a video each row starts with the frame at that moment.

**Export** saves a title's Global bookmarks as one bookmark file. **Import** reads a bookmark file and lines each bookmark up beside the nearest one in Global, as **Same spot**, **Close**, **Far** or **New**, with the sensible choice already ticked. What you import lands in Global. A show, season or album has an overview instead: one row per episode with Global's count, whether a set has been made, and the count from profiles, plus **Export the show** and **Import for the show**, which go episode by episode. Like every edit, nothing is saved until **Save changes**, and bookmarks at the same spot are merged then. The tab is not offered in the Vault or to a Kids profile.

## Lock screen and system controls

Your phone, computer or headset draws its own lock screen or media card; Library fills it in. It shows the same artwork, title and second line as the bar, with the buttons that fit: Previous, Play and Next for music, and back 10 and forward 30 seconds for audiobooks and video, plus a position bar you can drag. A TV episode with a next episode also offers Next. If you hide an episode's title with the Spoilers setting, it is not on the card. A Vault item sends nothing to the lock screen while the Vault is locked.

## Resume and save separately

Continue shelves and resume actions follow progress. Completed items show their completion state. Albums, tracks, and View items do not use long-form completion bars.

**My List** saves an item for later: on a movie, show, book or audiobook the plus adds it to My List and becomes a tick, in the players too. **Favorite** is the heart, kept for songs: a song's heart adds it to Favorites, a playlist inside Listen (see [Song lists](dashboard-tour.md#song-lists)). **Rate** means Like or Dislike, a separate choice that saving never changes. These choices do not start playback or replace progress.

<details>
<summary>Technical details</summary>

The Engine saves supported player and reader settings. Saved positions belong to the active profile and exact media item. Stream access expires and is resolved for the current session. A saved position is not a download link.

Prepared video may use HLS variants, alternate audio, and WebVTT captions. A film that must be converted while you watch shows its full length from the start; jumping (or resuming) past the part that is ready starts a second conversion at that point and drops the first, so you land within a couple of seconds of where you aimed after a short wait. See [playback architecture](../architecture/playback.md) for delivery, resume, bookmarks, and player ownership rules.

</details>

## Keyboard

Every control is reachable with Tab and shows a clear focus ring. Space plays and pauses, the arrow keys step the timeline and the volume, and Escape closes a panel or the player. These stay because they are basic accessibility, and Library never shows them as hints on screen. There are no bookmark shortcuts, so a stray key press can never add one. If your device asks for reduced motion, panels and the video controls use only simple fades and lyrics jump to the current line instead of scrolling smoothly.

## Next steps

- [Use For Me to find saved items and progress](for-me.md)
- [Correct an item or chapter title](editing-items.md)
- [Check playback availability](../product/status.md)
- [Why the player works this way](../explanation/why-the-player-works-this-way.md)
