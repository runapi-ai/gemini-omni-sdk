# Gemini Omni JavaScript SDK for RunAPI

The Gemini Omni JavaScript SDK is the language-specific package for Gemini Omni on RunAPI. Use this package for voice resources, character resources, and multimodal video generation workflows when your application needs request bodies, task status lookup, and consistent RunAPI errors in JavaScript.

## Install

```bash
npm install @runapi.ai/gemini-omni
```

## Quick start

```typescript
import { GeminiOmniClient } from '@runapi.ai/gemini-omni';

const client = new GeminiOmniClient();
const voice = await client.createAudio.run({
  audio_id: 'achernar',
  name: 'Acher Narrator',
});

const character = await client.createCharacter.run({
  descriptions: 'A silver-haired cyberpunk guide',
  reference_image_url: 'https://cdn.runapi.ai/public/samples/portrait.jpg',
  body_reference_image_url: 'https://cdn.runapi.ai/public/samples/image.jpg',
});

const video = await client.textToVideo.run({
  model: 'gemini-omni-flash-1-1',
  prompt: 'A paper airplane travels from dawn into dusk.',
  duration_seconds: 6,
  first_frame_image_url: 'https://cdn.runapi.ai/public/samples/first-frame.jpg',
  last_frame_image_url: 'https://cdn.runapi.ai/public/samples/last-frame.jpg',
  aspect_ratio: '16:9',
  output_resolution: '360p',
});
```

`character.images` returns the portrait first and the optional full-body image second. For Flash 1.1 and the original text-to-video model, a character created with both references consumes two of the seven reference units.

For `gemini-omni-flash-1-1`, `first_frame_image_url` cannot be combined with reference images, audio IDs, video clips, or character IDs. `last_frame_image_url` requires `first_frame_image_url`.

RunAPI-generated file URLs are temporary. Download and store generated images, videos, audio, or other files in your own durable storage within 7 days; do not treat returned URLs as long-term assets.

## Flash 1.2 generation and continuation

Flash 1.2 uses `model=gemini-omni-flash-1-2` and an integer `duration_seconds` from 3 through 15 for generation. Omit `duration_seconds` when editing with `reference_video_urls`; output duration follows the source video. When supplying both first and last frames, generation accepts 3 through 10 seconds. It accepts `reference_image_urls` with up to 6 images and `reference_video_urls` with up to 1 video. Images count as one reference slot and a video counts as two, with at most 7 slots total. Up to 2 account-owned `character_ids` consume no reference slots. Frame inputs cannot accompany reference inputs or characters. `aspect_ratio` also accepts `auto`, and `seed` is an integer from 10000 through 99999.

Continuation uses a completed Flash 1.2 generation or continuation task owned by your account. The source must be at most 15 seconds long at 360p or 720p. `duration_seconds` adds 3 through 10 seconds, and `reference_image_urls` accepts up to 3 images. The result contains the full original video plus the added segment. Retrieve its status with the continuation resource's `get` method.

```typescript
const source = await client.textToVideo.run({
  model: 'gemini-omni-flash-1-2', prompt: 'A paper airplane glides across a studio',
  duration_seconds: 7, output_resolution: '720p',
});
const continued = await client.extendVideo.run({
  model: 'gemini-omni-flash-1-2', source_task_id: source.id,
  prompt: 'Follow the airplane to the window', duration_seconds: 3,
});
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
