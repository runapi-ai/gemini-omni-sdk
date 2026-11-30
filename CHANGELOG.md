# Changelog

## [python/v0.6.1](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/python%2Fv0.6.1) - 2026-11-30

### Fixed
- Require runapi-core~=0.12.0 so the package installs cleanly alongside current RunAPI Python SDKs.


## [python/v0.6.0](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/python%2Fv0.6.0) - 2026-11-30

### Breaking
- Require Python 3.10 or newer.
  Migration: Upgrade the Python runtime to 3.10 or newer before installing or upgrading this package.

### Added
- Support Flash 1.2 generation, reference video editing, reusable characters, and continuation of completed videos with task polling.

## [js/v0.5.0](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/js%2Fv0.5.0), [ruby/v0.5.0](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/ruby%2Fv0.5.0), [go/v0.5.0](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/go%2Fv0.5.0), [java/v0.4.0](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/java%2Fv0.4.0) - 2026-11-30

### Added
- Support Flash 1.2 generation, reference video editing, reusable characters, and continuation of completed videos with task polling.


## [python/v0.5.0](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/python%2Fv0.5.0) - 2026-11-04

### Breaking
- Require Python 3.10 or newer.
  Migration: Upgrade the Python runtime to 3.10 or newer before installing or upgrading this package.


## [js/v0.4.1](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/js%2Fv0.4.1) - 2026-10-28

### Changed
- Update development test tooling to Vitest 3 with Vite 6.
- Update development test tooling to Vitest 4.1.11 with Vite 6.4.4.


## [js/v0.4.0](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/js%2Fv0.4.0), [ruby/v0.4.0](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/ruby%2Fv0.4.0), [go/v0.4.0](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/go%2Fv0.4.0), [python/v0.4.0](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/python%2Fv0.4.0), [java/v0.3.0](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/java%2Fv0.3.0) - 2026-09-30

### Changed
- Send request parameters to the service without local validation. Model ids and parameter values the service supports work without an SDK upgrade; static types and enum constants remain for completion.
  Migration: Invalid parameters now fail with the validation error built from the service's 400 response, including its status and message, instead of a validation error raised locally before the request. The error type is unchanged: `ValidationError` in JavaScript, Python, and Ruby, `ValidationException` in Java and PHP, and `ErrValidation` in Go.


## [js/v0.3.5](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/js%2Fv0.3.5), [go/v0.3.5](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/go%2Fv0.3.5), [java/v0.2.4](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/java%2Fv0.2.4) - 2026-09-28

### Added
- Return usage.cost as a float USD amount on completed async Task query and webhook envelopes.

### Removed
- Remove the public Task billing object from Task envelopes.
  Migration: Read usage.cost on completed Task envelopes. Create, processing, and failed envelopes omit usage.


## [js/v0.3.4](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/js%2Fv0.3.4), [ruby/v0.3.6](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/ruby%2Fv0.3.6), [go/v0.3.4](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/go%2Fv0.3.4), [python/v0.3.2](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/python%2Fv0.3.2), [java/v0.2.3](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/java%2Fv0.2.3) - 2026-09-07

### Added
- Add the gemini-omni-flash-1-1 model with 360p through 4K video generation.
- Add first-frame and last-frame controls with model-specific request validation.
- Add an optional full-body reference image when creating a character and preserve both ordered character images.

### Changed
- Document that dual-image characters consume two video reference units.

### Fixed
- Follow accepted character Tasks through Task Result before returning the created character.


## [ruby/v0.3.5](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/ruby%2Fv0.3.5) - 2026-09-04

### Changed
- Update the `runapi-core` dependency range so this package remains installable with other current RunAPI Ruby SDKs.


## [ruby/v0.3.4](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/ruby%2Fv0.3.4) - 2026-08-18

### Changed
- Allow Ruby clients to install the core SDK release that adds persistent Files and multipart Uploads alongside this model SDK.


## [js/v0.3.3](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/js%2Fv0.3.3), [ruby/v0.3.3](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/ruby%2Fv0.3.3), [go/v0.3.3](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/go%2Fv0.3.3), [python/v0.3.1](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/python%2Fv0.3.1), [java/v0.2.2](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/java%2Fv0.2.2) - 2026-07-28

### Changed
- Describe verified mixed-media fields, required inputs, and documented collection and length limits, including video trim validation precedence.


## [java/v0.2.1](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/java%2Fv0.2.1) - 2026-07-28

### Added
- Decode typed Task Billing Facts on synchronous audio and character responses.

## [go/v0.3.2](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/go%2Fv0.3.2) - 2026-07-28

### Added
- Expose persisted billing facts on task responses.

## [js/v0.3.2](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/js%2Fv0.3.2), [ruby/v0.3.2](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/ruby%2Fv0.3.2) - 2026-07-28

### Added
- Type task billing facts on task-backed responses.


## [python/v0.3.0](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/python%2Fv0.3.0) - 2026-07-24

### Added
- Expose shared Files, Account, and Pricing resources plus typed Task Billing Facts through the Provider Client.


## [js/v0.3.1](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/js%2Fv0.3.1), [ruby/v0.3.1](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/ruby%2Fv0.3.1), [go/v0.3.1](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/go%2Fv0.3.1), [python/v0.2.1](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/python%2Fv0.2.1) - 2026-07-20

### Changed
- Validate generated limits for reference images, audio IDs, video items, and character IDs.


## [js/v0.3.0](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/js%2Fv0.3.0), [ruby/v0.3.0](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/ruby%2Fv0.3.0), [go/v0.3.0](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/go%2Fv0.3.0), [python/v0.2.0](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/python%2Fv0.2.0), [java/v0.2.0](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/java%2Fv0.2.0) - 2026-07-20

### Added
- Add prompt-only Gemini Omni Flash Preview text-to-video requests with model-specific validation.


## [js/v0.2.8](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/js%2Fv0.2.8), [go/v0.2.8](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/go%2Fv0.2.8) - 2026-07-17

### Fixed
- Align JavaScript and Go with the current RunAPI core parameter validation APIs.

## [java/v0.1.1](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/java%2Fv0.1.1) - 2026-06-25

### Fixed
- Fixed Java retry handling for Retry-After response headers.
- Fixed Java contract validation for action-level conditional rules.
- Refreshed Java SDK metadata for v0.1.1.

## [java/v0.1.0](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/java%2Fv0.1.0) - 2026-06-24

### Added
- Publish `ai.runapi:runapi-gemini-omni` for Java SDK consumers.
- Include typed Java builders, synchronous client resources, sources, and Javadocs.

## [js/v0.2.7](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/js%2Fv0.2.7), [ruby/v0.2.7](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/ruby%2Fv0.2.7), [go/v0.2.7](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/go%2Fv0.2.7), [python/v0.1.0](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/python%2Fv0.1.0) - 2026-06-18

### Changed
- Per-method documentation for all resource methods

## [js/v0.2.6](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/js%2Fv0.2.6), [ruby/v0.2.6](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/ruby%2Fv0.2.6), [go/v0.2.6](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/go%2Fv0.2.6) - 2026-06-01

### Changed
- Align SDK with upstream Input Contract and public API vocabulary changes
- Update endpoint definitions and field constraints

## [js/v0.2.5](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/js%2Fv0.2.5), [ruby/v0.2.5](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/ruby%2Fv0.2.5), [go/v0.2.5](https://github.com/runapi-ai/gemini-omni-sdk/releases/tag/go%2Fv0.2.5) - 2026-05-30

### Added
- Publish the initial Gemini Omni SDK for JavaScript, Ruby, and Go.
- Include language README files, package metadata, and RunAPI catalog links.
