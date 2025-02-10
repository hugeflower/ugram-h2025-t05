package com.app.ugram.api.picture;

import com.app.ugram.api.picture.request.ProfilePictureRequest;
import com.app.ugram.domain.picture.PictureData;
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
    public ResponseEntity<String> uploadProfilePicture(@RequestPart(value = "file") MultipartFile file,
                                                       @RequestPart ProfilePictureRequest request) throws IOException {

        PictureData picture = PictureBuilder.build(file.getBytes(), request.userId());
        Url profilePictureUrl = service.uploadProfilePicture(picture);

        return ResponseEntity.ok(profilePictureUrl.getValue());
    }
}
