---
name: yt-dlp
description: Download video, audio, subtitles/transcripts, or metadata from YouTube and thousands of other sites using yt-dlp. Use when asked to download a video or clip, pull just the audio, grab captions/a transcript from a video URL, or fetch a video's metadata (title, description, views, upload date) without downloading it — e.g. for content repurposing, competitor/ad research, or archiving owned content.
---

# yt-dlp

yt-dlp (https://github.com/yt-dlp/yt-dlp) is a command-line audio/video downloader with support
for YouTube and thousands of other sites. It's invoked via Bash — there is no API, only the CLI.

## Before first use

Check it's installed:

```bash
yt-dlp --version
```

If missing, install it (pip is the simplest path in a dev environment):

```bash
pip install -U yt-dlp
```

## Usage rules

- Only download content the user has rights to use: their own videos, content they're licensed
  to reuse, public-domain/Creative-Commons material, or clips for legitimate purposes like
  commentary, analysis, archiving, or internal research. Never use this to pirate or redistribute
  copyrighted media.
- Respect the source platform's Terms of Service and rate limits. Don't script mass/bulk
  downloads of an entire channel or catalog — use `--playlist-items` to cap scope whenever the
  user wants more than a single video.
- Downloaded media (video/audio files) are working files, not source material for the repo: save
  them to the scratchpad/temp directory, never commit them into git.
- Never pass a `--cookies` file or any credentials unless the user explicitly supplies them for
  content they're authorized to access (e.g. their own unlisted/private uploads).

## Common recipes

Basic download (best quality):
```bash
yt-dlp "<url>"
```

Audio only, as mp3 (soundbites, podcast clips):
```bash
yt-dlp -x --audio-format mp3 "<url>"
```

Transcript/captions only, no video — useful for repurposing a video's content into a blog post,
ad copy, or summary:
```bash
yt-dlp --write-subs --write-auto-subs --skip-download --sub-langs en "<url>"
```

Metadata only (title, description, duration, view count, upload date) — useful for competitor or
ad research without downloading anything:
```bash
yt-dlp --skip-download --dump-json "<url>"
```

Specific quality/format:
```bash
yt-dlp --list-formats "<url>"          # see what's available first
yt-dlp -f "best[ext=mp4]" "<url>"
```

Custom output filename:
```bash
yt-dlp -o "%(title)s-%(id)s.%(ext)s" "<url>"
```

Limit a playlist/channel to the first N items:
```bash
yt-dlp --playlist-items 1-5 "<playlist-or-channel-url>"
```
