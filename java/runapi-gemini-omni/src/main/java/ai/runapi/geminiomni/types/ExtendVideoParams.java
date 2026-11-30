package ai.runapi.geminiomni.types;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/** Continue a completed account-owned Flash 1.2 video of at most 15 seconds at 360p or 720p. */
public final class ExtendVideoParams {
  private final String model;
  private final String sourceTaskId;
  private final String prompt;
  private final Integer durationSeconds;
  private final List<String> referenceImageUrls;
  private final String callbackUrl;

  private ExtendVideoParams(Builder builder) {
    this.model = builder.model;
    this.sourceTaskId = builder.sourceTaskId;
    this.prompt = builder.prompt;
    this.durationSeconds = builder.durationSeconds;
    this.referenceImageUrls = GeminiomniParamUtils.strings(builder.referenceImageUrls);
    this.callbackUrl = builder.callbackUrl;
  }

  /** Creates a continuation parameter builder. */
  public static Builder builder() { return new Builder(); }

  /** Returns the public action key. */
  public String action() { return "gemini-omni/extend-video"; }

  /** Converts parameters to the public JSON request. */
  public Map<String, Object> toMap() {
    Map<String, Object> raw = new LinkedHashMap<String, Object>();
    raw.put("model", GeminiomniParamUtils.wireValue(model));
    raw.put("source_task_id", GeminiomniParamUtils.wireValue(sourceTaskId));
    raw.put("prompt", GeminiomniParamUtils.wireValue(prompt));
    raw.put("duration_seconds", GeminiomniParamUtils.wireValue(durationSeconds));
    raw.put("reference_image_urls", GeminiomniParamUtils.wireValue(referenceImageUrls));
    raw.put("callback_url", GeminiomniParamUtils.wireValue(callbackUrl));
    return GeminiomniParamUtils.compact(raw);
  }

  /** Builder for continuation inputs. */
  public static final class Builder {
    private String model;
    private String sourceTaskId;
    private String prompt;
    private Integer durationSeconds;
    private List<String> referenceImageUrls;
    private String callbackUrl;

    private Builder() {}

    /** Sets model. */
    public Builder model(String value) {
      this.model = value;
      return this;
    }

    /** Sets source_task_id. */
    public Builder sourceTaskId(String value) {
      this.sourceTaskId = value;
      return this;
    }

    /** Sets prompt. */
    public Builder prompt(String value) {
      this.prompt = value;
      return this;
    }

    /** Sets duration_seconds. */
    public Builder durationSeconds(int value) {
      this.durationSeconds = value;
      return this;
    }

    /** Sets reference_image_urls. */
    public Builder referenceImageUrls(List<String> value) {
      this.referenceImageUrls = value;
      return this;
    }

    /** Sets callback_url. */
    public Builder callbackUrl(String value) {
      this.callbackUrl = value;
      return this;
    }

    /** Sets the model with a typed value. */
    public Builder model(TextToVideoModel value) {
      this.model = java.util.Objects.requireNonNull(value, "model").value();
      return this;
    }

    /** Builds immutable continuation parameters. */
    public ExtendVideoParams build() { return new ExtendVideoParams(this); }
  }
}
