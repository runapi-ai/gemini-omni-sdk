# frozen_string_literal: true

require "spec_helper"

RSpec.describe RunApi::GeminiOmni::Resources::ExtendVideo do
  it "submits public continuation inputs and polls the full video result" do
    http = instance_double(RunApi::Core::HttpClient)
    client = RunApi::GeminiOmni::Client.new(api_key: "k", http_client: http)
    params = {
      model: "gemini-omni-flash-1-2", source_task_id: "source", prompt: "Continue the camera move",
      duration_seconds: 3, reference_image_urls: ["https://file.runapi.ai/reference.png"]
    }
    expect(http).to receive(:request).with(:post, "/api/v1/gemini_omni/extend_video", body: params)
      .and_return("id" => "continued", "status" => "processing")
    expect(http).to receive(:request).with(:get, "/api/v1/gemini_omni/extend_video/continued")
      .and_return("id" => "continued", "status" => "completed", "videos" => [{"url" => "https://file.runapi.ai/full.mp4"}])

    result = client.extend_video.run(**params)

    expect(result.videos.first.url).to eq("https://file.runapi.ai/full.mp4")
  end
end
