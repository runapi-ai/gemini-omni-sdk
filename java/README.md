# Gemini Omni Java SDK for RunAPI

[![Maven Central](https://img.shields.io/maven-central/v/ai.runapi/runapi-gemini-omni)](https://central.sonatype.com/artifact/ai.runapi/runapi-gemini-omni)

The Gemini Omni Java SDK is the language-specific package for Gemini Omni on RunAPI. Use it when your Java application needs typed builders, server-side request validation, task status lookup, local polling helpers, file uploads, account helpers, and consistent RunAPI errors for Gemini Omni workflows.

This README is the Java package guide inside the public `gemini-omni-sdk` repository. For the repository overview, start at `../README.md`; for model details, use https://runapi.ai/models/gemini-omni; for API reference, use https://runapi.ai/docs/api/gemini-omni/text-to-video; for SDK docs, use https://runapi.ai/docs/resources/sdks.

## Requirements

The Java SDK targets Java 8 bytecode and is tested on Java 8, 11, 17, and 21.

## Install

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

Use the BOM when multiple RunAPI Java modules are installed:

```kotlin
dependencies {
  implementation(platform("ai.runapi:runapi-bom:0.12.0"))
  implementation("ai.runapi:runapi-gemini-omni")
}
```

Maven BOM:

```xml
<dependencyManagement>
  <dependencies>
    <dependency>
      <groupId>ai.runapi</groupId>
      <artifactId>runapi-bom</artifactId>
      <version>0.12.0</version>
      <type>pom</type>
      <scope>import</scope>
    </dependency>
  </dependencies>
</dependencyManagement>
```

## Quick Start

```java
import ai.runapi.geminiomni.GeminiOmniClient;
import ai.runapi.geminiomni.types.CreateCharacterParams;
import ai.runapi.geminiomni.types.TextToVideoParams;
import ai.runapi.geminiomni.types.CompletedTextToVideoResponse;
import ai.runapi.geminiomni.types.TextToVideoModel;

GeminiOmniClient client = GeminiOmniClient.builder()
    .apiKey(System.getenv("RUNAPI_API_KEY"))
    .build();

client.createCharacter().run(
    CreateCharacterParams.builder()
        .descriptions("A silver-haired cyberpunk guide")
        .referenceImageUrl("https://cdn.runapi.ai/public/samples/portrait.jpg")
        .bodyReferenceImageUrl("https://cdn.runapi.ai/public/samples/image.jpg")
        .build()
);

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

The response `character.images` list is ordered portrait first and optional full-body image second. For Flash 1.1 and the original text-to-video model, a character created with both references consumes two of the seven reference units.

For `gemini-omni-flash-1-1`, `firstFrameImageUrl` cannot be combined with reference images, audio IDs, video clips, or character IDs. `lastFrameImageUrl` requires `firstFrameImageUrl`.

The client builder reads `RUNAPI_API_KEY` when `.apiKey(...)` is omitted. Set `RUNAPI_BASE_URL` or `.baseUrl(...)` only when using a non-default RunAPI endpoint.

## Task Lifecycle

Most media endpoints are asynchronous. `create(params)` submits a task and returns its id, `get(id)` fetches the latest task state, and `run(params)` creates the task and polls until it reaches a terminal state. Synchronous resources expose `run(params)` only.

```java
import ai.runapi.core.polling.TaskCreateResponse;
import ai.runapi.geminiomni.GeminiOmniClient;
import ai.runapi.geminiomni.types.TextToVideoParams;
import ai.runapi.geminiomni.types.TextToVideoResponse;
import ai.runapi.geminiomni.types.TextToVideoModel;

GeminiOmniClient client = GeminiOmniClient.builder()
    .apiKey(System.getenv("RUNAPI_API_KEY"))
    .build();

TextToVideoParams params = TextToVideoParams.builder()
    .model(TextToVideoModel.GEMINI_OMNI_FLASH_1_1)
    .prompt("A tiny paper boat travels from dawn into dusk")
    .durationSeconds(6)
    .firstFrameImageUrl("https://cdn.runapi.ai/public/samples/first-frame.jpg")
    .lastFrameImageUrl("https://cdn.runapi.ai/public/samples/last-frame.jpg")
    .aspectRatio("16:9")
    .outputResolution("360p")
    .build();

TaskCreateResponse task = client.textToVideo().create(params);
TextToVideoResponse status = client.textToVideo().get(task.getId());
```

## Files

Each model package depends transitively on `ai.runapi:runapi-core`, so you can upload files through any model client.

```java
import ai.runapi.core.files.FileCreateParams;
import ai.runapi.core.files.FileUploadResponse;
import java.nio.file.Paths;

FileUploadResponse uploaded = client.files().create(
    FileCreateParams.fromPath(Paths.get("input.png"))
        .fileName("input.png")
        .build()
);
```

URL and base64 sources use the same entry point:

```java
FileUploadResponse fromUrl = client.files().create(
    FileCreateParams.fromUrl("https://cdn.runapi.ai/public/samples/input.png")
        .fileName("input.png")
        .build()
);

FileUploadResponse fromBase64 = client.files().create(
    FileCreateParams.fromBase64("iVBORw0KGgo...")
        .fileName("input.png")
        .build()
);
```

RunAPI-generated file URLs are temporary. Download and store generated images, videos, audio, or other files in your own durable storage within 7 days; do not treat returned URLs as long-term assets.

## Request Options

```java
import ai.runapi.core.RequestOptions;
import java.time.Duration;

RequestOptions options = RequestOptions.builder()
    .pollingInterval(Duration.ofSeconds(3))
    .pollingMaxWait(Duration.ofMinutes(20))
    .maxRetries(0)
    .build();
```

Per-request options can override timeout, retries, headers, and polling behavior.

## Error Handling

All SDK errors extend `RunApiException`.

```java
import ai.runapi.core.errors.RateLimitException;
import ai.runapi.core.errors.RunApiException;

try {
  client.textToVideo().run(params);
} catch (RateLimitException error) {
  System.err.println(error.getRetryAfter());
} catch (RunApiException error) {
  System.err.println(error.getCode() + " " + error.getStatusCode());
}
```

## Flash 1.2 generation and continuation

Flash 1.2 uses `model=gemini-omni-flash-1-2` and an integer `duration_seconds` from 3 through 15 for generation. Omit `duration_seconds` when editing with `reference_video_urls`; output duration follows the source video. When supplying both first and last frames, generation accepts 3 through 10 seconds. It accepts `reference_image_urls` with up to 6 images and `reference_video_urls` with up to 1 video. Images count as one reference slot and a video counts as two, with at most 7 slots total. Up to 2 account-owned `character_ids` consume no reference slots. Frame inputs cannot accompany reference inputs or characters. `aspect_ratio` also accepts `auto`, and `seed` is an integer from 10000 through 99999.

Continuation uses a completed Flash 1.2 generation or continuation task owned by your account. The source must be at most 15 seconds long at 360p or 720p. `duration_seconds` adds 3 through 10 seconds, and `reference_image_urls` accepts up to 3 images. The result contains the full original video plus the added segment. Retrieve its status with the continuation resource's `get` method.

```java
import ai.runapi.geminiomni.types.ExtendVideoParams;

CompletedTextToVideoResponse source = client.textToVideo().run(TextToVideoParams.builder()
    .model(TextToVideoModel.GEMINI_OMNI_FLASH_1_2)
    .prompt("A paper airplane glides across a studio")
    .durationSeconds(7).outputResolution("720p").build());
CompletedTextToVideoResponse continued = client.extendVideo().run(ExtendVideoParams.builder()
    .model(TextToVideoModel.GEMINI_OMNI_FLASH_1_2).sourceTaskId(source.getId())
    .prompt("Follow the airplane to the window").durationSeconds(3).build());
```


## Links

- Model page: https://runapi.ai/models/gemini-omni
- SDK docs: https://runapi.ai/docs/resources/sdks
- Product docs: https://runapi.ai/docs/api/gemini-omni/text-to-video
- Flash 1.1 pricing and rate limits: https://runapi.ai/models/gemini-omni/flash-1-1
- Flash Preview pricing and rate limits: https://runapi.ai/models/gemini-omni/flash-preview
- Full catalog: https://runapi.ai/models
- Repository: https://github.com/runapi-ai/gemini-omni-sdk

## License

Licensed under the Apache License, Version 2.0.
