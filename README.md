<p align="center">
  <a href="https://runapi.ai"><img src="https://runapi.ai/icon.svg" height="56" alt="RunAPI"></a>
</p>

<h3 align="center">
  <a href="https://github.com/runapi-ai/gemini-omni-sdk">Gemini Omni API SDK for RunAPI</a>
</h3>

<p align="center">
  Gemini Omni API SDKs for JavaScript, Python, Ruby, Go, Java, and PHP on RunAPI, covering audio, character, and video workflows.
</p>

<div align="center">

[![npm](https://img.shields.io/npm/v/@runapi.ai/gemini-omni)](https://www.npmjs.com/package/@runapi.ai/gemini-omni)
[![PyPI](https://img.shields.io/pypi/v/runapi-gemini-omni)](https://pypi.org/project/runapi-gemini-omni/)
[![RubyGems](https://img.shields.io/gem/v/runapi-gemini-omni)](https://rubygems.org/gems/runapi-gemini-omni)
[![Go Reference](https://pkg.go.dev/badge/github.com/runapi-ai/gemini-omni-sdk/go.svg)](https://pkg.go.dev/github.com/runapi-ai/gemini-omni-sdk/go)
[![Maven Central](https://img.shields.io/maven-central/v/ai.runapi/runapi-gemini-omni)](https://central.sonatype.com/artifact/ai.runapi/runapi-gemini-omni)
[![License](https://img.shields.io/github/license/runapi-ai/gemini-omni-sdk)](https://github.com/runapi-ai/gemini-omni-sdk/blob/main/LICENSE)

</div>
<br/>

The Gemini Omni API SDK packages JavaScript, Python, Ruby, Go, Java, and PHP clients for Gemini Omni on RunAPI. Use it for audio, character, and video workflows when your app needs typed request builders, predictable task polling, file upload helpers, account helpers, and consistent RunAPI errors.

Character creation accepts a required portrait and an optional full-body reference. The returned images preserve that order, and a dual-image character consumes two of the seven reference units in a multimodal video request.

Gemini Omni is listed in the RunAPI model catalog at https://runapi.ai/models/gemini-omni. Variant pages below carry pricing, rate-limit, and commercial-usage details. The public `gemini-omni-sdk` repository groups the non-PHP language packages, examples, CI, and release tags for this model. The PHP package is released from a split Composer repository.

## Install

```bash
npm install @runapi.ai/gemini-omni
pip install runapi-gemini-omni
gem install runapi-gemini-omni
go get github.com/runapi-ai/gemini-omni-sdk/go@latest
```

Gradle:

```kotlin
dependencies {
  implementation("ai.runapi:runapi-gemini-omni:0.4.0")
}
```

Maven:

```xml
<dependency>
  <groupId>ai.runapi</groupId>
  <artifactId>runapi-gemini-omni</artifactId>
  <version>0.4.0</version>
</dependency>
```

Use the Java BOM when installing multiple RunAPI Java modules:

```kotlin
dependencies {
  implementation(platform("ai.runapi:runapi-bom:0.10.0"))
  implementation("ai.runapi:runapi-gemini-omni")
}
```

The PHP package is published from the split Composer repository as `runapi-ai/gemini-omni`; see https://github.com/runapi-ai/gemini-omni-php for PHP install and examples.

## What you can build

- Build apps, agent workflows, batch jobs, and production services around Gemini Omni requests.
- Install only the language package your app needs while keeping one model-specific repository for docs and releases.
- Use `create` for submit-only jobs, `get` for status lookup, and `run` for submit-and-poll scripts.
- Upload local files, URL files, or base64 files through shared RunAPI file helpers.
- Handle validation, authentication, rate limits, insufficient credits, task failures, and polling timeouts through RunAPI SDK errors.

## Java quick start

```java
import ai.runapi.geminiomni.GeminiOmniClient;
import ai.runapi.geminiomni.types.TextToVideoParams;
import ai.runapi.geminiomni.types.CompletedTextToVideoResponse;
import ai.runapi.geminiomni.types.TextToVideoModel;

GeminiOmniClient client = GeminiOmniClient.builder()
    .apiKey(System.getenv("RUNAPI_API_KEY"))
    .build();

CompletedTextToVideoResponse result = client.textToVideo().run(
    TextToVideoParams.builder()
        .model(TextToVideoModel.GEMINI_OMNI_FLASH_1_1)
        .prompt("A tiny paper boat travels from dawn into dusk")
        .durationSeconds(6)
        .firstFrameImageUrl("https://cdn.runapi.ai/public/samples/first-frame.jpg")
        .lastFrameImageUrl("https://cdn.runapi.ai/public/samples/last-frame.jpg")
        .aspectRatio("16:9")
        .outputResolution("360p")
        .build()
);
```

For `gemini-omni-flash-1-1`, `first_frame_image_url` cannot be combined with reference images, audio IDs, video clips, or character IDs. `last_frame_image_url` requires `first_frame_image_url`.

Java packages target Java 8 bytecode and are tested on Java 8, 11, 17, and 21. Each model artifact depends on `ai.runapi:runapi-core`, so application code normally installs only `ai.runapi:runapi-gemini-omni`.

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


## Task lifecycle

Most media endpoints are asynchronous. `create()` submits a task and returns its id, `get(id)` fetches the latest task state, and `run(params)` creates the task and polls until it reaches a terminal state. In web request handlers, prefer `create()` plus webhook or later `get()` polling so the server does not hold a worker open.

## Repository layout

- `js/` publishes `@runapi.ai/gemini-omni`.
- `python/` publishes `runapi-gemini-omni`.
- `ruby/` publishes `runapi-gemini-omni`.
- `go/` publishes `github.com/runapi-ai/gemini-omni-sdk/go` and depends on `github.com/runapi-ai/core-sdk/go`.
- `java/` publishes `ai.runapi:runapi-gemini-omni` and depends on `ai.runapi:runapi-core`.

## Public links

- Model page: https://runapi.ai/models/gemini-omni
- SDK docs: https://runapi.ai/docs/resources/sdks
- Product docs: https://runapi.ai/docs/api/gemini-omni/text-to-video
- SDK repository: https://github.com/runapi-ai/gemini-omni-sdk
- PHP package repository: https://github.com/runapi-ai/gemini-omni-php
- Skill repository: https://github.com/runapi-ai/gemini-omni
- Full catalog: https://runapi.ai/models

## Pricing and variants

Use the most specific Gemini Omni variant page for pricing, rate limits, and commercial usage:
- [Audio](https://runapi.ai/models/gemini-omni)
- [Character](https://runapi.ai/models/gemini-omni/character)
- [Flash 1.1](https://runapi.ai/models/gemini-omni/flash-1-1)
- [Flash Preview](https://runapi.ai/models/gemini-omni/flash-preview)
- [Text to video](https://runapi.ai/models/gemini-omni/text-to-video)

Default pricing link for the Gemini Omni SDK: https://runapi.ai/models/gemini-omni

## File storage

RunAPI-generated file URLs are temporary. Download and store generated images, videos, audio, or other files in your own durable storage within 7 days; do not treat returned URLs as long-term assets.

## FAQ

### Which package should I install for Gemini Omni work?

Install the model package for your language: `@runapi.ai/gemini-omni` on npm, `runapi-gemini-omni` on PyPI, `runapi-gemini-omni` on RubyGems, `github.com/runapi-ai/gemini-omni-sdk/go`, `ai.runapi:runapi-gemini-omni` on Maven Central, or `runapi-ai/gemini-omni` on Packagist. Install core SDK packages only when you are building shared SDK infrastructure.

### Where should public links point?

Primary Gemini Omni links point to https://runapi.ai/models/gemini-omni. Pricing and usage-policy links point to the relevant variant page, including https://runapi.ai/models/gemini-omni/flash-1-1. Broad catalog browsing points to https://runapi.ai/models.

## License

Licensed under the Apache License, Version 2.0.
