package com.app.ugram.api.publication;

import com.app.ugram.api.publication.builder.PublicationBuilder;
import com.app.ugram.api.publication.request.PublicationRequest;
import com.app.ugram.domain.publication.Publication;
import com.app.ugram.service.PublicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.net.URI;

@RestController
@RequestMapping("/publications")
public class PublicationResource {
    private final PublicationService service;

    @Autowired
    public PublicationResource(PublicationService service) {
        this.service = service;
    }

    @PostMapping()
    public ResponseEntity<String> create(@RequestBody PublicationRequest request) {
        Publication publication = PublicationBuilder.build(request);
        service.create(publication);
        URI location = URI.create(String.format("/publications/%s", publication.getId().toString()));

        return ResponseEntity.created(location).build();
    }
}
