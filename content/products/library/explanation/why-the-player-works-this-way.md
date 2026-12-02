---
title: "Why the player works this way"
description: "The reasoning behind the one player for music, audiobooks, TV and movies: the shared bar, panels, bookmarks, phones, casting and the lock screen."
audience: user
category: explanation
product_area: playback
status: current
tags:
  - "player"
  - "bookmarks"
  - "accessibility"
---

# Why the player works this way

The player makes a few choices you cannot change. This page explains the reasons, so they feel like decisions rather than limits. For how to use the player, see [Play, listen, and read](../guides/playback-and-reading.md).

## One bar everywhere

Music, audiobooks, TV and movies share one bar: the title on the left, the playback buttons in the middle and the tools on the right. You learn it once, and only the tools change with what you are playing. Play is in the exact middle because it is what you reach for most, and the middle is where a thumb or cursor expects it. It stays there however long the title is or however many tools there are, so it never moves under your hand.

## Artwork in every bar

You should see what is playing without reading. Movies and TV episodes now show their artwork in the bar too, so the bar looks the same whatever you started.

## Each kind of media shows only what fits

A film has no episodes or chapters to jump between. An audiobook lives by its chapters. Music is about the queue. Showing only the tools that fit keeps the bar calm, and you never wonder what a button would do on a film. A button that cannot act right now is dimmed in place, and one that does not apply is left out, so the controls never shuffle and nothing is a dead button.

## Music skips songs, not seconds

Previous and Next are what every music app taught you, and songs are skipped whole, so music has no skip-by-seconds buttons. Previous restarts the song first and goes back a song only if you press it again or press it in the first 3 seconds, the way Spotify and Apple Music do. Audiobooks, TV and movies keep back 10 seconds and forward 30, because that is how people move through a story.

## Personal actions sit beside the song

Favorite and Like are about the song, not about the player, so they sit next to its name instead of among the tools on the right.

They are also two different things. Saving puts something on a list: a song's heart (Favorite) sends it to Favorites (a playlist inside Listen that you can put in your own order), and the plus on anything else sends it to My List (the plus becomes a tick once it is there). Like and Dislike say what you think of it, and that is what Library learns your taste from. Keeping them apart means saving a song you want to find again never tells Library you love it, and a song you like does not have to clutter your list. Shuffle and Repeat sit just outside the playback buttons.

## Panels that never clip and open one at a time

A menu that hides behind the page, or stacks on top of another menu, is a bug, not a feature. Every tool opens the same kind of panel: a fixed title with a close button, a scrolling middle and a fixed footer for actions. They open above the bar or inside the video, even in full screen, and only one is open at once. Escape, the close button, the tool's own button or a click elsewhere closes it, and your keyboard focus goes back to where you were. Closing a panel never touches playback.

## Pointing at a control shows its name

An icon on its own is hard to read for some people, and for anyone using the keyboard. Every control shows its name when you point at it or tab to it. Every control is a large target, so none is smaller or easier to miss than another, and a soft highlight tells you which one you are on. On a touch screen nothing depends on hovering, so you press and hold an icon to see its name.

## Audio and subtitles together

You choose the language you hear and the words you read together, so one **Audio & subtitles** button opens both at once, in two columns, each with a check on your choice. The look of the subtitles is a step away in **Subtitle appearance**, with a live preview, three presets (Default, Large text, High contrast) and a custom page for font, colors and opacity. Good subtitles depend on the screen, the room and the person watching, and your choices are saved on your profile so another person in the house keeps their own look. **Reset to default** puts everything back. Each of those choices can be kept for one show (**Use for this show**), so a series you watch in Japanese stays in Japanese on every device without changing the rest of your library. Skip lengths, speed, picture-in-picture and the file's technical facts have their own gear, **Playback settings**, so they do not crowd the language choices. When no subtitle source is switched on, Library says so rather than offering a search that cannot work.

## Speed has presets and a slider

Most people want one of a few speeds, and a few people want an exact one. The presets (0.75×, 1×, 1.25×, 1.5×, 2×) and the slider (0.5× to 3×) always agree, a preset is ticked only when the number matches it, and a custom number ticks none. The number on the bar always tells the truth about what is playing. For an audiobook that number is on the bar itself, because you reach for speed all the time.

## Chapters, not ticks

A chapter is a place you jump to, so it gets a list. The audiobook timeline shows the chapter you are in ("Chapter 8 · 12:08 · −18:32") or the whole book ("Book · 32% · 6h 12m left"), and says which, because a 12-hour bar with 24 ticks tells you nothing at a glance. You switch between the two at the bottom of the Chapters panel, and your choice is remembered. Ticks on the bar are for your own marks, and you choose whether to see them.

## A sleep timer for audiobooks

The sleep timer is built for audiobooks, where "stop at the end of this chapter" is the choice that matters, so that is where it lives and what it offers. The timer is part of your listening session rather than the page, so it keeps counting when you open Now playing, switch pages or reload. Music does not have a sleep timer yet.

## Lyrics follow you, and you can scroll away

Lyrics highlight the line that is playing. Reading ahead is normal, so scrolling by hand stops the following, and **Resume following** brings it back instead of fighting your scroll.

The panel is also honest about waiting. A lookup for lyrics can take a moment, and the first one runs on its own after a song is added, so while one is waiting or running the panel says "Looking for lyrics…" instead of "No lyrics found". Saying "none" too early would make you give up on a song that was about to get its lyrics. Titles are matched forgivingly, because the same song is written many ways ("Hey Jude (Remastered 2015)", "Hey Jude feat. …"), but the song's length is checked too, so being relaxed about the name never means showing the lyrics of a different recording. When the lyrics source cannot be reached, Library says so and offers **Try again**; it retries by itself only three times (after 15 minutes, then 2 hours) so it does not keep calling a source that is down, and then waits for you to press **Find lyrics**. Lyrics come from files first, so your own files always win, then from LRCLIB.

## The bar is always in front, and always the same size

The player is the one thing you must always be able to reach. A title's details window covers the page behind it, and that used to include the bar, so pressing Play on an album could leave you with music and no controls. Now the bar sits in front of the window and works beside it, and the window ends above the bar. Music, audiobooks and video use the same 100 px bar on a desktop and tablet, so the bar does not change size when you change what you are playing; a phone keeps its small strip so it never covers your library.

## Songs go to playlists, columns follow your hand

A playlist is a list of songs in an order you choose, and a collection groups titles, so ticked songs offer **Add to playlist** and not Add to collection. The same choice is there from the keyboard and the phone (**Add to playlist**), and on a desktop you can drag ticked songs straight onto a playlist. Playlists that fill themselves from rules do not accept songs, because the rules decide what is in them. Favorites is a playlist you do not create: hearting a song puts it at the top, and you can reorder it like any other, with the order saved on your profile so it is the same on every device. Song columns resize by dragging their edge (double-click puts one back) and the widths are saved once, when you let go, on your profile.

## Pause shows what you are watching

A pause is a good moment to remind you what you are watching, so the show, the episode and a short description appear at the bottom left, on a soft gradient behind the text. The rest of the picture stays clear, so you are not left looking at a dimmed film, and the details hide when you open a panel. The rating card, which shows the title's content rating such as "Rated TV-MA", also shows for the first few seconds of a title and then gets out of the way. It shows the content rating only, never an audience score.

## Now playing is one tap away

The cover art is the natural thing to click to see what is playing, so it opens the Now playing page with the big cover, the facts, and the lyrics, queue and history (or an audiobook's chapters and about). The sound-bars icon in the top bar shows audio is live and gets you back from any page. Opening and closing the page never interrupts playback, and **Close** on the bar is the only button that stops it. There is no separate pop-out window: the page and the bar are the same player, so there is never a second copy to keep in step.

## Phones reflow rather than shrink

Thumbs need room. On a phone the bar collapses to a thin strip with the artwork, the title and only the one or two buttons you reach for, so it never covers your library. Tap it and it opens into a full-screen Now playing with a large cover, the playback buttons and one short row of tools; everything else lives in the "..." menu. Panels become sheets from the bottom, with their own scrolling. There is no volume control because your phone's own buttons already do that job.

## Volume stays out of the way

The speaker mutes with one click and brings your level back when you unmute. A short upright slider opens just above it when you point at it or tab to it and closes again. It used to open sideways, which pushed the neighbouring buttons along the bar; opening upward means nothing you were about to click moves. On a touch screen the speaker opens a small panel, with mute inside it. The speaker only shows "muted" after you mute it or set the level to zero, so it never looks muted just because the player had not reported its level yet.

## The lock screen belongs to your device

Your phone, computer, headset or car stereo draws the lock screen and media card. Library fills in the cover, the names and the buttons that make sense for what is playing (Previous, Play and Next for music; back 10 and forward 30 for audiobooks and video), so it looks like everything else you play there and your headset's buttons just work. A Vault item sends nothing while the Vault is locked.

## Your TV is already a receiver

AirPlay and Google Cast are built into your browser, so Library asks the browser to show its own device list instead of scanning your network or installing anything on the TV. Library learns only that you started a session. The action is a row in a menu, not a button on the bar, because on a computer sending to another device is the exception, not the rule. It is switched off in browsers that have no device list, and for Vault items.

The TV fetches the picture itself, without your sign-in, so Library gives it a short-lived secret link for that one title. The link lasts at most 6 hours and is tied to your signed-in session, and it is checked again on every request: signing out, removing the profile or lowering a Kids limit stops it. It is not limited to your home network: Library does not decide by where a device is connected from. The protection is that the link is secret, expires, covers one title only and is checked every time, which is also why you should not share it.

## One contract for every screen

The TV apps and the car apps follow the Dashboard's order, names and defaults, written once in a shared player contract. Learning one player is learning them all: the same five playback buttons, the same names for the tools, and 10 seconds back and 30 forward on every remote. The TV and car parts are a first definition that each app refines.

## Bookmarks are Mine or Global

You bookmark for yourself. The player opens on **Mine**, and only yours are ever shown until you choose otherwise. On movies and TV, an administrator can make a **Global** set for a title in the editor's Bookmarks tab, by adding the best bookmarks, importing a file or renaming and removing, and then everyone can pick Global to see it. It starts empty on purpose: nobody sees notes they never chose to see. That work lives in the editor rather than the player because it is curation, not watching: it is staged and saved with **Save changes** like every other edit, so a stray click in the player can never change what everyone sees. Nobody loses a bookmark when it is added to Global; its owner keeps it as their own, and one within a few seconds of it is folded in so the same moment is never listed twice. Books and audiobooks stay personal, because a page or a spot in a story is yours alone, and music has no bookmarks. The tab is never offered in the Vault, because it shows what other people saved.

## No keyboard shortcut for bookmarks

A stray key press should never add something to your library. Bookmarks are added from the panel, where you can see exactly what is being saved and when. Space, the arrow keys and Escape still work, because they are basic accessibility, but the player never prints them on screen as hints.

## Bookmarks show on the timeline

A bookmark you cannot see is easy to forget, so each one is a small dot on the progress bar, and the dots follow whichever list you are looking at. They are small enough that a long set does not hide the bar, and **Show on timeline** in the Bookmarks panel turns them off if you want a clean bar. Chapter ticks are a separate choice in **Settings > Playback**.

## Books follow the same rules, measured in chapters

A book has no clock. Where a film says "12 minutes 40 seconds", a book says "this paragraph of this chapter", and that address only means something inside the file it came from: another edition (a new translation, a different publisher's file) breaks the text into different pieces, so the same sentence has a completely different address. Library therefore compares two places only when they come from the same file: the same paragraph is the same spot, the same chapter is close, and up to two chapters away is far. It never guesses across editions.

When a bookmark file was made on another edition, Library says so and offers **Align by chapter** instead: each bookmark moves to the start of the chapter with the same name. That is less exact than a paragraph, but it is honest, because chapter names are the one thing editions of a book tend to share, and landing at the top of the right chapter is better than landing somewhere wrong. When an administrator adds a book bookmark to Everyone's, personal bookmarks in the same paragraph are folded into it, just as bookmarks within a few seconds are for a film.

## Why importing a bookmark file shows two bookmarks side by side

A bookmark file from outside can be a few seconds off from yours: a different release, an extra logo at the start. Applying it blind would either pile up near-duplicates or overwrite what you already have. So the editor's Import shows each incoming bookmark beside the nearest one in Everyone's, says how far apart they are, and lets the administrator tick what to take. Nothing changes until **Save changes**, and the defaults are the ones most people would pick (take the incoming bookmark when it is the same spot, keep the existing one when it is merely close), so most files go in with no clicking at all.

Because the Engine alone decides how close two bookmarks are, every screen, and every kind of media, agrees on what "Same spot" means. The limits live in a plain config file rather than a Settings page: they are rarely changed, they are different for a second, a page and a place in a book, and a page full of sliders would make an easy feature look hard.

## Why packs are gone

Bookmark packs kept a separate read-only copy of someone else's bookmarks for each person, under the pack's name. That meant the same moment could be listed twice and an administrator's import helped nobody else. Now a file simply becomes bookmarks: part of Global if an administrator applied it, yours otherwise. One list, one set of rules, nothing extra to remove later.
