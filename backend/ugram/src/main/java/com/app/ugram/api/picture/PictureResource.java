package com.app.ugram.api.picture;

import com.app.ugram.api.picture.request.ProfilePictureRequest;
import com.app.ugram.domain.picture.PictureData;
import com.app.ugram.domain.exceptions.picture.PictureNotFoundException;
import com.app.ugram.domain.utils.Url;
import com.app.ugram.service.PictureService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.MalformedURLException;
import java.net.URI;
import java.net.URISyntaxException;
import java.nio.file.Path;
import java.nio.file.Paths;

@RestController
@RequestMapping("/pictures")
public class PictureResource {
    private static final String UPLOAD_DIR = "ugram/src/main/resources/static/pictures";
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

    @GetMapping("/{username}/{filename}")
    public ResponseEntity<Resource> getFile(@PathVariable String filename, @PathVariable String username) throws MalformedURLException {
        Path filePath = Paths.get(UPLOAD_DIR, username, filename).normalize();
        Resource resource = new UrlResource(((Path) filePath).toUri());

        if (!resource.exists()) {
            throw new PictureNotFoundException();
        }

        return ResponseEntity.ok()
            .contentType(MediaType.IMAGE_JPEG)
            .body(resource);
    }
}
