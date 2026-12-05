package com.tripsync.document.dto;

import jakarta.annotation.Resource;

public record DocumentDownload(
        Resource resource,
        String originalFilename,
        String contentType
) {
}
