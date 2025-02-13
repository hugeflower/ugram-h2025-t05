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
import java.net.URI;
import java.net.URISyntaxException;

@CrossOrigin(origins = "http://localhost:5173/", maxAge = 3600)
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
                                                       @RequestPart ProfilePictureRequest request) throws IOException, URISyntaxException {

        PictureData picture = PictureBuilder.build(file, request.userId());
        Url profilePictureUrl = service.uploadProfilePicture(picture);
        URI profilePictureURI = URI.create(profilePictureUrl.toString());

        return ResponseEntity.created(profilePictureURI).build();
    }
}
