package com.app.ugram.api.publication;

import com.app.ugram.api.publication.builder.PublicationBuilder;
import com.app.ugram.api.publication.mapper.PublicationMapper;
import com.app.ugram.api.publication.request.PublicationRequest;
import com.app.ugram.api.publication.response.PublicationResponse;
import com.app.ugram.domain.picture.PictureUploadClient;
import com.app.ugram.domain.publication.Publication;
import com.app.ugram.service.PublicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.URI;
import java.util.UUID;

@RestController
@RequestMapping("/publications")
public class PublicationResource {
    private final PublicationService service;
    private final PictureUploadClient pictureUploadClient;

    @Autowired
    public PublicationResource(PublicationService service, PictureUploadClient pictureUploadClient) {
        this.service = service;
        this.pictureUploadClient = pictureUploadClient;
    }

    @GetMapping("/{id}")
    public ResponseEntity<PublicationResponse> getPublicationById(@PathVariable UUID id) {
        Publication publication = service.getPublicationById(id);
        PublicationResponse response = PublicationMapper.from(publication);

        return ResponseEntity.ok(response);
    }

    @PostMapping()
    public ResponseEntity<String> createPublication(@RequestPart(value = "publicationPicture") MultipartFile publicationPicture,
                                                    @RequestPart PublicationRequest request) throws IOException {
        Publication publication = PublicationBuilder.build(request, publicationPicture);
        service.create(publication);
        URI location = URI.create(String.format("/publications/%s", publication.getId().toString()));

        return ResponseEntity.created(location).build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<String> updatePublication(@PathVariable UUID id, @RequestBody PublicationRequest request) {
        Publication publication = service.getPublicationById(id);
        PublicationBuilder.updateFields(publication, request);

        service.updatePublication(publication);
        URI location = URI.create(String.format("/publications/%s", publication.getId().toString()));

        return ResponseEntity.created(location).build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePublicationById(@PathVariable UUID id) {
        service.deletePublicationById(id);

        return ResponseEntity.noContent().build();
    }
}
