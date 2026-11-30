# Gemini Omni Go SDK for RunAPI

The Gemini Omni Go SDK is the language-specific package for Gemini Omni on RunAPI. Use this package for voice resources, character resources, and multimodal video generation workflows when your application needs request bodies, task status lookup, and consistent RunAPI errors in Go.

## Install

```bash
go get github.com/runapi-ai/gemini-omni-sdk/go@latest
```

## Quick start

```go
import (
  "context"
  "fmt"

  "github.com/runapi-ai/gemini-omni-sdk/go/geminiomni"
)

client, err := geminiomni.NewClient()
character, err := client.CreateCharacter.Run(context.Background(), geminiomni.CreateCharacterParams{
  Descriptions:          "A silver-haired cyberpunk guide",
  ReferenceImageURL:     "https://cdn.runapi.ai/public/samples/portrait.jpg",
  BodyReferenceImageURL: "https://cdn.runapi.ai/public/samples/image.jpg",
})
if err != nil {
  panic(err)
}

video, err := client.TextToVideo.Run(context.Background(), geminiomni.TextToVideoParams{
  Model:              geminiomni.ModelGeminiOmniFlash11,
  Prompt:             "A paper airplane travels from dawn into dusk.",
  DurationSeconds:    6,
  FirstFrameImageURL: "https://cdn.runapi.ai/public/samples/first-frame.jpg",
  LastFrameImageURL:  "https://cdn.runapi.ai/public/samples/last-frame.jpg",
  AspectRatio:        "16:9",
  OutputResolution:   "360p",
})
if err != nil {
  panic(err)
}
fmt.Println(character.Character.Images[0].URL, character.Character.Images[1].URL)
fmt.Println(video.Videos[0].URL)
```

Character images are ordered portrait first and optional full-body image second. For Flash 1.1 and the original text-to-video model, a character created with both references consumes two of the seven reference units.

For `gemini-omni-flash-1-1`, `FirstFrameImageURL` cannot be combined with reference images, audio IDs, video clips, or character IDs. `LastFrameImageURL` requires `FirstFrameImageURL`.

RunAPI-generated file URLs are temporary. Download and store generated images, videos, audio, or other files in your own durable storage within 7 days; do not treat returned URLs as long-term assets.

## Flash 1.2 generation and continuation

Flash 1.2 uses `model=gemini-omni-flash-1-2` and an integer `duration_seconds` from 3 through 15 for generation. Omit `duration_seconds` when editing with `reference_video_urls`; output duration follows the source video. When supplying both first and last frames, generation accepts 3 through 10 seconds. It accepts `reference_image_urls` with up to 6 images and `reference_video_urls` with up to 1 video. Images count as one reference slot and a video counts as two, with at most 7 slots total. Up to 2 account-owned `character_ids` consume no reference slots. Frame inputs cannot accompany reference inputs or characters. `aspect_ratio` also accepts `auto`, and `seed` is an integer from 10000 through 99999.

Continuation uses a completed Flash 1.2 generation or continuation task owned by your account. The source must be at most 15 seconds long at 360p or 720p. `duration_seconds` adds 3 through 10 seconds, and `reference_image_urls` accepts up to 3 images. The result contains the full original video plus the added segment. Retrieve its status with the continuation resource's `get` method.

```go
source, err := client.TextToVideo.Run(ctx, geminiomni.TextToVideoParams{
  Model: geminiomni.ModelGeminiOmniFlash12, Prompt: "A paper airplane glides across a studio",
  DurationSeconds: 7, OutputResolution: "720p",
})
if err != nil { log.Fatal(err) }
continued, err := client.ExtendVideo.Run(ctx, geminiomni.ExtendVideoParams{
  Model: geminiomni.ModelGeminiOmniFlash12, SourceTaskID: source.ID,
  Prompt: "Follow the airplane to the window", DurationSeconds: 3,
})
if err != nil { log.Fatal(err) }
fmt.Println(continued.Videos[0].URL)
```


## Links

- Model page: https://runapi.ai/models/gemini-omni
- SDK docs: https://runapi.ai/docs/resources/sdks
- Product docs: https://runapi.ai/docs/api/gemini-omni/text-to-video
- Flash 1.1 pricing and rate limits: https://runapi.ai/models/gemini-omni/flash-1-1
- Flash Preview pricing and rate limits: https://runapi.ai/models/gemini-omni/flash-preview
- Full catalog: https://runapi.ai/models

## License

Licensed under the Apache License, Version 2.0.
