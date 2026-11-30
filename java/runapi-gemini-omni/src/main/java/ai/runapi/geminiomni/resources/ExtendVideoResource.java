package ai.runapi.geminiomni.resources;

import ai.runapi.core.ClientOptions;
import ai.runapi.core.RequestOptions;
import ai.runapi.core.http.HttpTransport;
import ai.runapi.core.polling.TaskCreateResponse;
import ai.runapi.geminiomni.types.CompletedTextToVideoResponse;
import ai.runapi.geminiomni.types.ExtendVideoParams;
import ai.runapi.geminiomni.types.TextToVideoResponse;

/** Flash 1.2 video continuation operations. */
public final class ExtendVideoResource extends GeminiomniResource {
  /** API endpoint path for video continuation operations. */
  public static final String ENDPOINT = "/api/v1/gemini_omni/extend_video";

  /** Creates a resource bound to the supplied transport and client options. */
  public ExtendVideoResource(HttpTransport transport, ClientOptions options) {
    super(transport, options, ENDPOINT);
  }

  /** Creates a video continuation task. */
  public TaskCreateResponse create(ExtendVideoParams params) {
    return create(params, RequestOptions.none());
  }

  /** Creates a video continuation task with per-request options. */
  public TaskCreateResponse create(ExtendVideoParams params, RequestOptions options) {
    return createTask(params.action(), params.toMap(), options);
  }

  /** Retrieves a video continuation task by ID. */
  public TextToVideoResponse get(String id) {
    return get(id, RequestOptions.none());
  }

  /** Retrieves a video continuation task by ID with per-request options. */
  public TextToVideoResponse get(String id, RequestOptions options) {
    return getTask(id, options, TextToVideoResponse.class);
  }

  /** Creates a video continuation task and polls until it completes. */
  public CompletedTextToVideoResponse run(ExtendVideoParams params) {
    return run(params, RequestOptions.none());
  }

  /** Creates a video continuation task with per-request options and polls until it completes. */
  public CompletedTextToVideoResponse run(ExtendVideoParams params, RequestOptions options) {
    return runTask(params.action(), params.toMap(), options, TextToVideoResponse.class, CompletedTextToVideoResponse.class);
  }
}
