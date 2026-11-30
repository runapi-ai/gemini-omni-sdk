"""Gemini Omni video continuation resource."""

from __future__ import annotations

from typing import Any, Optional

from runapi.core import Resource, RequestOptions

from ..types import (
    CompletedTextToVideoResponse,
    TextToVideoResponse,
)


class ExtendVideo(Resource):
    """Continue a completed Flash 1.2 task and return the full combined video."""

    ENDPOINT = "/api/v1/gemini_omni/extend_video"

    RESPONSE_CLASS = TextToVideoResponse
    COMPLETED_RESPONSE_CLASS = CompletedTextToVideoResponse

    def run(self, options: Optional[RequestOptions] = None, **params: Any) -> Any:
        """Create a video continuation task and poll until it completes.

        Args:
            **params: Continuation parameters (model, source_task_id, prompt, duration_seconds).

        Returns:
            The completed video continuation response.
        """
        task = self.create(options=options, **params)
        return self._poll_until_complete(lambda: self.get(task.id, options=options))

    def create(self, options: Optional[RequestOptions] = None, **params: Any) -> Any:
        """Create a video continuation task and return immediately with an id.

        Args:
            **params: Continuation parameters (model, source_task_id, prompt, duration_seconds).

        Returns:
            The task creation result with an id.
        """
        compacted = self._compact_params(params)
        return self._request("post", self.ENDPOINT, body=compacted, options=options)

    def get(self, id: str, options: Optional[RequestOptions] = None) -> Any:
        """Fetch the current status of a video continuation task.

        Args:
            id: Task id.

        Returns:
            The current video continuation status.
        """
        return self._request("get", f"{self.ENDPOINT}/{id}", options=options)
