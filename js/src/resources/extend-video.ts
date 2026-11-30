import type { HttpClient, RequestOptions, PollingOptions } from '@runapi.ai/core';
import { compactParams } from '@runapi.ai/core';
import { pollUntilComplete } from '@runapi.ai/core/internal';
import type {
  CompletedTextToVideoResponse,
  TaskCreateResponse,
  ExtendVideoParams,
  TextToVideoResponse,
} from '../types';

const ENDPOINT = '/api/v1/gemini_omni/extend_video';

/**
 * Continues a completed Flash 1.2 video and returns the full combined video.
 * This is an async operation -- use `run()` for automatic polling or `create()`/`get()` for manual control.
 */
export class ExtendVideo {
  constructor(private readonly http: HttpClient) {}

  /**
   * Continue a video and wait until complete.
   * @param params Continuation parameters.
   * @param options Per-request and polling overrides.
   * @returns The completed video continuation result.
   */
  async run(params: ExtendVideoParams, options?: RequestOptions & PollingOptions): Promise<CompletedTextToVideoResponse> {
    const { id } = await this.create(params, options);
    const response = await pollUntilComplete<TextToVideoResponse>(() => this.get(id, options), {
      maxWaitMs: options?.maxWaitMs,
      pollIntervalMs: options?.pollIntervalMs,
    });
    return response as CompletedTextToVideoResponse;
  }

  /**
   * Create a video continuation task; returns immediately with a task id.
   * @param params Continuation parameters.
   * @param options Per-request overrides.
   * @returns The task creation result with id.
   */
  async create(params: ExtendVideoParams, options?: RequestOptions): Promise<TaskCreateResponse> {
    const body = compactParams(params);
    return this.http.request<TaskCreateResponse>('POST', ENDPOINT, {
      body,
      ...options,
    });
  }

  /**
   * Fetch the current status of a video continuation task.
   * @param id The task id.
   * @param options Per-request overrides.
   * @returns The current video continuation status.
   */
  async get(id: string, options?: RequestOptions): Promise<TextToVideoResponse> {
    return this.http.request<TextToVideoResponse>('GET', `${ENDPOINT}/${id}`, {
      ...options,
    });
  }
}
