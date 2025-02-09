package com.app.ugram.api.picture;

import com.app.ugram.domain.picture.PictureFile;
import com.app.ugram.domain.utils.Url;
import com.app.ugram.service.PictureService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

@RestController
@RequestMapping("/pictures")
public class PictureResource {
    private final PictureService service;

    @Autowired
    public PictureResource(PictureService service) {
        this.service = service;
    }

    @PostMapping()
    public ResponseEntity<String> uploadProfilePicture(@RequestParam("file") MultipartFile file, @RequestParam("userId") String requestId) throws IOException {

        PictureFile picture = PictureBuilder.build(file.getBytes(), requestId, file.getOriginalFilename());
        Url profilePictureUrl = service.uploadProfilePicture(picture);

        return ResponseEntity.ok(profilePictureUrl.getValue());
    }
}
