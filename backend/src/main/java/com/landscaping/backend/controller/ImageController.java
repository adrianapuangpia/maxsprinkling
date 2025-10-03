package com.landscaping.backend.controller;


import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.beans.factory.annotation.Autowired;
import com.landscaping.backend.service.S3ImageService;
import java.util.List;

@RestController
public class ImageController {
    private final S3ImageService s3ImageService;

    @Autowired
    public ImageController(S3ImageService s3ImageService) {
        this.s3ImageService = s3ImageService;
    }

    @GetMapping("/api/images")
    public List<String> getImageUrls() {
        return s3ImageService.listImageUrls();
    }
}
