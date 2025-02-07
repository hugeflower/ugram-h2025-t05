package com.app.ugram.api.photo;

import com.app.ugram.domain.photo.PictureFile;
import com.app.ugram.service.PhotoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.URI;
import java.util.UUID;

@RestController
@RequestMapping("/photos")
public class PhotoResource {
    private final PhotoService service;

    @Autowired
    public PhotoResource(PhotoService service) { this.service = service;
    }

    @PostMapping()
    public ResponseEntity<String> uploadPhoto(@RequestParam("file") MultipartFile file) throws IOException {

        PictureFile picture = PictureBuilder.build(file.getBytes(), UUID.randomUUID());
        String string = service.uploadPicture(picture);
        //Url pictureUrl = service.uploadPicture(picture);

        return ResponseEntity.ok(string);
    }
}
