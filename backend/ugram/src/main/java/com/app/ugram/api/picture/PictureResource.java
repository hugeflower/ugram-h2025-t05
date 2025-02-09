package com.app.ugram.api.picture;

import com.app.ugram.api.picture.request.PictureRequest;
import com.app.ugram.domain.picture.PictureFile;
import com.app.ugram.domain.utils.Url;
import com.app.ugram.service.PictureService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.UUID;

@RestController
@RequestMapping("/pictures")
public class PictureResource {
    private final PictureService service;

    @Autowired
    public PictureResource(PictureService service) {
        this.service = service;
    }

    @PostMapping()
    public ResponseEntity<String> uploadProfilePicture(@RequestParam("file") MultipartFile file, @RequestBody PictureRequest request) throws IOException {

        PictureFile picture = PictureBuilder.build(file.getBytes(), request.userId(), file.getOriginalFilename());
        Url profilePictureUrl = service.uploadProfilePicture(picture);

        return ResponseEntity.ok(profilePictureUrl.getValue());
    }
}
