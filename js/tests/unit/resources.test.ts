import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createHttpClient, type HttpClient } from '@runapi.ai/core';
import { CreateAudio } from '../../src/resources/create-audio';
import { CreateCharacter } from '../../src/resources/create-character';
import { TextToVideo } from '../../src/resources/text-to-video';
import { GeminiOmniClient } from '../../src/client';

describe('Gemini Omni resources', () => {
  const mockHttp: HttpClient = {
    request: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('creates audio voices with direct service params', async () => {
    vi.mocked(mockHttp.request).mockResolvedValueOnce({
      id: 'audio-runapi-123',
      audio: { id: 'audio-runapi-123', name: 'Acher Narrator' },
    });
    const createAudio = new CreateAudio(mockHttp);

    const result = await createAudio.run({
      audio_id: 'achernar',
      name: 'Acher Narrator',
      voice_description: 'A calm, clear voice',
      example_dialogue: 'Hello, I am achernar',
    });

    expect(mockHttp.request).toHaveBeenCalledWith('POST', '/api/v1/gemini_omni/create_audio', {
      body: {
        audio_id: 'achernar',
        name: 'Acher Narrator',
        voice_description: 'A calm, clear voice',
        example_dialogue: 'Hello, I am achernar',
      },
    });
    expect(result.id).toBe('audio-runapi-123');
    expect(result).not.toHaveProperty('billing');
    expect(result).not.toHaveProperty('usage');
  });

  it('creates characters with direct service params', async () => {
    vi.mocked(mockHttp.request).mockResolvedValueOnce({
      id: 'character-runapi-123',
      character: {
        id: 'character-runapi-123',
        name: 'Jenny',
        images: [
          { url: 'https://file.runapi.ai/gemini/jenny.png' },
          { url: 'https://file.runapi.ai/gemini/jenny-body.png' },
        ],
      },
    });
    const createCharacter = new CreateCharacter(mockHttp);

    const result = await createCharacter.run({
      descriptions: 'A silver-haired cyberpunk guide',
      reference_image_url: 'https://file.runapi.ai/demo/character.png',
      body_reference_image_url: 'https://file.runapi.ai/demo/character-body.png',
      audio_ids: ['audio-runapi-123'],
      character_name: 'Jenny',
    });

    expect(mockHttp.request).toHaveBeenCalledWith(
      'POST',
      '/api/v1/gemini_omni/create_character',
      expect.objectContaining({
        body: {
          descriptions: 'A silver-haired cyberpunk guide',
          reference_image_url: 'https://file.runapi.ai/demo/character.png',
          body_reference_image_url: 'https://file.runapi.ai/demo/character-body.png',
          audio_ids: ['audio-runapi-123'],
          character_name: 'Jenny',
        },
      }),
    );
    expect(result.id).toBe('character-runapi-123');
    expect(result.character?.images?.[0]?.url).toBe('https://file.runapi.ai/gemini/jenny.png');
    expect(result.character?.images?.[1]?.url).toBe('https://file.runapi.ai/gemini/jenny-body.png');
    expect(result).not.toHaveProperty('billing');
    expect(result).not.toHaveProperty('usage');
  });

  it('follows an accepted character task to its stored result', async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response(JSON.stringify({
        id: 'task-character-1',
        status: 'processing',
      }), {
        status: 202,
        headers: {
          'content-type': 'application/json',
          location: '/api/v1/tasks/task-character-1',
          'retry-after': '0',
        },
      }))
      .mockResolvedValueOnce(new Response(JSON.stringify({
        id: 'task-character-1',
        status: 'completed',
        response: {
          status: 200,
          content_type: 'application/json',
          headers: {},
          body: {
            id: 'character-runapi-123',
            character: { id: 'character-runapi-123', name: 'Jenny', images: [] },
          },
        },
      }), {
        headers: { 'content-type': 'application/json' },
      }));
    const createCharacter = new CreateCharacter(createHttpClient({
      apiKey: 'test-key',
      fetch: fetchMock as typeof fetch,
      maxRetries: 0,
    }));

    const result = await createCharacter.run(
      {
        descriptions: 'A silver-haired cyberpunk guide',
        reference_image_url: 'https://file.runapi.ai/demo/character.png',
        character_name: 'Jenny',
      },
      { headers: { Prefer: 'wait=0' }, pollIntervalMs: 0 },
    );

    expect(result.id).toBe('character-runapi-123');
    expect(result.character?.id).toBe('character-runapi-123');
    expect(fetchMock).toHaveBeenNthCalledWith(1, expect.stringContaining('/api/v1/gemini_omni/create_character'), expect.objectContaining({
      method: 'POST',
      headers: expect.objectContaining({
        'Idempotency-Key': expect.any(String),
        Prefer: 'wait=0',
      }),
    }));
    expect(fetchMock.mock.calls.slice(1).map(([url]) => url)).toEqual([
      'https://runapi.ai/api/v1/tasks/task-character-1',
    ]);
  });

  it('creates text-to-video tasks with direct service params', async () => {
    vi.mocked(mockHttp.request).mockResolvedValueOnce({
      id: 'task-local-123',
      status: 'processing',
    });
    const textToVideo = new TextToVideo(mockHttp);

    const result = await textToVideo.create({
      prompt: 'Create a neon city tracking shot',
      duration_seconds: 8,
      aspect_ratio: '16:9',
      output_resolution: '1080p',
      reference_image_urls: ['https://file.runapi.ai/demo/scene.png'],
      audio_ids: ['audio-runapi-123'],
      character_ids: ['character-runapi-123'],
    });

    expect(mockHttp.request).toHaveBeenCalledWith('POST', '/api/v1/gemini_omni/text_to_video', {
      body: {
        prompt: 'Create a neon city tracking shot',
        duration_seconds: 8,
        aspect_ratio: '16:9',
        output_resolution: '1080p',
        reference_image_urls: ['https://file.runapi.ai/demo/scene.png'],
        audio_ids: ['audio-runapi-123'],
        character_ids: ['character-runapi-123'],
      },
    });
    expect(result.id).toBe('task-local-123');
  });

  it('creates Flash Preview tasks with an explicit model and no duration', async () => {
    vi.mocked(mockHttp.request).mockResolvedValueOnce({
      id: 'task-flash-123',
      status: 'processing',
    });
    const textToVideo = new TextToVideo(mockHttp);

    await textToVideo.create({
      model: 'gemini-omni-flash-preview',
      prompt: 'A paper airplane flying through a sunlit studio',
      aspect_ratio: '9:16',
      output_resolution: '720p',
    });

    expect(mockHttp.request).toHaveBeenCalledWith('POST', '/api/v1/gemini_omni/text_to_video', {
      body: {
        model: 'gemini-omni-flash-preview',
        prompt: 'A paper airplane flying through a sunlit studio',
        aspect_ratio: '9:16',
        output_resolution: '720p',
      },
    });
  });

  it('creates Flash 1.1 tasks with first and last frames at 360p', async () => {
    vi.mocked(mockHttp.request).mockResolvedValueOnce({
      id: 'task-flash-1-1-123',
      status: 'processing',
    });
    const textToVideo = new TextToVideo(mockHttp);

    await textToVideo.create({
      model: 'gemini-omni-flash-1-1',
      prompt: 'A paper airplane crosses from dawn into dusk',
      duration_seconds: 6,
      first_frame_image_url: 'https://cdn.runapi.ai/public/samples/first-frame.jpg',
      last_frame_image_url: 'https://cdn.runapi.ai/public/samples/last-frame.jpg',
      aspect_ratio: '16:9',
      output_resolution: '360p',
    });

    expect(mockHttp.request).toHaveBeenCalledWith('POST', '/api/v1/gemini_omni/text_to_video', {
      body: {
        model: 'gemini-omni-flash-1-1',
        prompt: 'A paper airplane crosses from dawn into dusk',
        duration_seconds: 6,
        first_frame_image_url: 'https://cdn.runapi.ai/public/samples/first-frame.jpg',
        last_frame_image_url: 'https://cdn.runapi.ai/public/samples/last-frame.jpg',
        aspect_ratio: '16:9',
        output_resolution: '360p',
      },
    });
  });

  it('gets text-to-video task status', async () => {
    vi.mocked(mockHttp.request).mockResolvedValueOnce({
      id: 'task-local-123',
      status: 'completed',
      videos: [{ url: 'https://tempfile.runapi.ai/gemini/output.mp4' }],
    });
    const textToVideo = new TextToVideo(mockHttp);

    const result = await textToVideo.get('task-local-123');

    expect(mockHttp.request).toHaveBeenCalledWith('GET', '/api/v1/gemini_omni/text_to_video/task-local-123', {});
    expect(result.videos?.[0]?.url).toBe('https://tempfile.runapi.ai/gemini/output.mp4');
  });
  it('sends independent Flash 1.2 inputs and polls a continuation through the client', async () => {
    const responses = [
      { id: 'source', status: 'processing' },
      { id: 'continued', status: 'processing' },
      { id: 'continued', status: 'completed', videos: [{ url: 'https://file.runapi.ai/full.mp4' }] },
    ];
    const fetchMock = vi.fn().mockImplementation(async () => new Response(JSON.stringify(responses.shift()), {
      headers: { 'content-type': 'application/json' },
    }));
    const client = new GeminiOmniClient({ apiKey: 'test-key', fetch: fetchMock, maxRetries: 0 });
    await client.textToVideo.create({
      model: 'gemini-omni-flash-1-2', prompt: 'Edit the lighting',
      reference_video_urls: ['https://file.runapi.ai/source.mp4'], character_ids: ['character-1'],
      seed: 12345, aspect_ratio: 'auto',
    });
    const result = await client.extendVideo.run({
      model: 'gemini-omni-flash-1-2', source_task_id: 'source', prompt: 'Continue the camera move',
      duration_seconds: 3, reference_image_urls: ['https://file.runapi.ai/reference.png'],
    }, { pollIntervalMs: 0 });
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toMatchObject({
      model: 'gemini-omni-flash-1-2',
      reference_video_urls: ['https://file.runapi.ai/source.mp4'], character_ids: ['character-1'],
    });
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).not.toHaveProperty('duration_seconds');
    expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
      'https://runapi.ai/api/v1/gemini_omni/text_to_video',
      'https://runapi.ai/api/v1/gemini_omni/extend_video',
      'https://runapi.ai/api/v1/gemini_omni/extend_video/continued',
    ]);
    expect(JSON.parse(fetchMock.mock.calls[1][1].body)).toMatchObject({
      model: 'gemini-omni-flash-1-2', source_task_id: 'source', duration_seconds: 3,
    });
    expect(result.videos[0].url).toBe('https://file.runapi.ai/full.mp4');
  });

});
