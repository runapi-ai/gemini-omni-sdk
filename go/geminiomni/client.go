// Package geminiomni provides the Gemini Omni API client.
package geminiomni

import (
	"context"

	"github.com/runapi-ai/core-sdk/go/base"
	"github.com/runapi-ai/core-sdk/go/core"
	"github.com/runapi-ai/core-sdk/go/option"
)

const createAudioPath = "/api/v1/gemini_omni/create_audio"
const createCharacterPath = "/api/v1/gemini_omni/create_character"
const extendVideoPath = "/api/v1/gemini_omni/extend_video"
const textToVideoPath = "/api/v1/gemini_omni/text_to_video"

// Client provides Gemini Omni multimodal generation: voice presets, character creation, and text-to-video.
type Client struct {
	base.Base
	CreateAudio     *CreateAudio
	CreateCharacter *CreateCharacter
	TextToVideo     *TextToVideo
	ExtendVideo     *ExtendVideo
}

// NewClient creates a Gemini Omni client with the given options.
func NewClient(opts ...option.ClientOption) (*Client, error) {
	resolved, err := option.ResolveClientOptions(opts...)
	if err != nil {
		return nil, err
	}
	httpClient, err := core.NewHTTPClient(resolved)
	if err != nil {
		return nil, err
	}
	return NewClientWithHTTP(httpClient), nil
}

// NewClientWithHTTP creates a Gemini Omni client with a pre-configured HTTP transport.
func NewClientWithHTTP(httpClient core.HTTPClient) *Client {
	return &Client{
		Base:            base.New(httpClient),
		CreateAudio:     &CreateAudio{http: httpClient},
		CreateCharacter: &CreateCharacter{http: httpClient},
		TextToVideo:     &TextToVideo{http: httpClient},
		ExtendVideo:     &ExtendVideo{http: httpClient},
	}
}

// CreateAudio registers a reusable voice preset from a built-in [AudioVoice] identity.
// This is synchronous -- only Run is available (no Create/Get polling).
type CreateAudio struct{ http core.HTTPClient }

// Run submits a Gemini Omni audio creation task and returns the result.
func (r *CreateAudio) Run(ctx context.Context, params CreateAudioParams, opts ...option.RequestOption) (*CreateAudioResponse, error) {
	requestOptions, _ := option.ResolveRequestOptions(opts...)
	body := core.CompactParams(params)
	return core.PostJSON[CreateAudioResponse](ctx, r.http, createAudioPath, body, requestOptions)
}

// CreateCharacter builds a reusable character from a reference image and description.
// Attach AudioIDs to give the character a specific voice. Run waits for the terminal result.
type CreateCharacter struct{ http core.HTTPClient }

// Run submits a Gemini Omni character creation task and returns the result.
func (r *CreateCharacter) Run(ctx context.Context, params CreateCharacterParams, opts ...option.RequestOption) (*CreateCharacterResponse, error) {
	requestOptions, pollingOptions := option.ResolveRequestOptions(opts...)
	body := core.CompactParams(params)
	return core.RunHybrid[CreateCharacterResponse](ctx, r.http, createCharacterPath, body, requestOptions, pollingOptions)
}

// TextToVideo generates video from a prompt with optional characters, audio voices, reference images, and video clips.
// This is async -- use Create+Get for manual polling, or Run for automatic polling.
type TextToVideo struct{ http core.HTTPClient }

// Create submits a Gemini Omni text-to-video task and returns immediately with a task id.
func (r *TextToVideo) Create(ctx context.Context, params TextToVideoParams, opts ...option.RequestOption) (*core.TaskCreateResponse, error) {
	requestOptions, _ := option.ResolveRequestOptions(opts...)
	body := core.CompactParams(params)

	return core.PostJSON[core.TaskCreateResponse](ctx, r.http, textToVideoPath, body, requestOptions)
}

// Get fetches the current status of a Gemini Omni text-to-video task by id.
func (r *TextToVideo) Get(ctx context.Context, id string, opts ...option.RequestOption) (*TextToVideoResponse, error) {
	requestOptions, _ := option.ResolveRequestOptions(opts...)
	return core.GetJSON[TextToVideoResponse](ctx, r.http, core.ResourcePath(textToVideoPath, id), requestOptions)
}

// Run submits a Gemini Omni text-to-video task and polls until it completes.
func (r *TextToVideo) Run(ctx context.Context, params TextToVideoParams, opts ...option.RequestOption) (*TextToVideoResponse, error) {
	_, pollingOptions := option.ResolveRequestOptions(opts...)
	return core.RunAsync(ctx, func(ctx context.Context) (*core.TaskCreateResponse, error) {
		return r.Create(ctx, params, opts...)
	}, func(ctx context.Context, id string) (*TextToVideoResponse, error) {
		return r.Get(ctx, id, opts...)
	}, pollingOptions)
}

// ExtendVideo continues a completed Flash 1.2 task and returns the full combined video.
// This is async -- use Create+Get for manual polling, or Run for automatic polling.
type ExtendVideo struct{ http core.HTTPClient }

// Create submits a Gemini Omni video continuation task and returns immediately with a task id.
func (r *ExtendVideo) Create(ctx context.Context, params ExtendVideoParams, opts ...option.RequestOption) (*core.TaskCreateResponse, error) {
	requestOptions, _ := option.ResolveRequestOptions(opts...)
	body := core.CompactParams(params)

	return core.PostJSON[core.TaskCreateResponse](ctx, r.http, extendVideoPath, body, requestOptions)
}

// Get fetches the current status of a Gemini Omni video continuation task by id.
func (r *ExtendVideo) Get(ctx context.Context, id string, opts ...option.RequestOption) (*TextToVideoResponse, error) {
	requestOptions, _ := option.ResolveRequestOptions(opts...)
	return core.GetJSON[TextToVideoResponse](ctx, r.http, core.ResourcePath(extendVideoPath, id), requestOptions)
}

// Run submits a Gemini Omni video continuation task and polls until it completes.
func (r *ExtendVideo) Run(ctx context.Context, params ExtendVideoParams, opts ...option.RequestOption) (*TextToVideoResponse, error) {
	_, pollingOptions := option.ResolveRequestOptions(opts...)
	return core.RunAsync(ctx, func(ctx context.Context) (*core.TaskCreateResponse, error) {
		return r.Create(ctx, params, opts...)
	}, func(ctx context.Context, id string) (*TextToVideoResponse, error) {
		return r.Get(ctx, id, opts...)
	}, pollingOptions)
}
