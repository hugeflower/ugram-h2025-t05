package com.app.ugram.api.picture;

import com.app.ugram.domain.picture.PictureFile;
import com.app.ugram.domain.utils.Url;
import com.app.ugram.service.PictureService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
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
    public ResponseEntity<String> uploadProfilePicture(@RequestParam("file") MultipartFile file) throws IOException {

        PictureFile picture = PictureBuilder.build(file.getBytes(), UUID.randomUUID(), file.getOriginalFilename());
        Url profilePictureUrl = service.uploadProfilePicture(picture);

        return ResponseEntity.ok(profilePictureUrl.getValue());
    }
}
