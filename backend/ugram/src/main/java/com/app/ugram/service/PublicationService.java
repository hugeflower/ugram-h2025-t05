package com.app.ugram.service;

import com.app.ugram.domain.publication.Publication;
import com.app.ugram.domain.publication.PublicationRepository;

import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class PublicationService {
    private final PublicationRepository publicationRepository;

    @Autowired
    public PublicationService(PublicationRepository publicationRepository) {
        this.publicationRepository = publicationRepository;
    }

    public void create(Publication publication) {
        publicationRepository.create(publication);
    }

    public Publication getPublicationById(UUID id) {
        return publicationRepository.findById(id);
    }

    @Transactional
    public void updatePublication(Publication publication) {
        publicationRepository.update(publication);
    }
}
