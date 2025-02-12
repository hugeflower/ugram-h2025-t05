package com.app.ugram.service;

import com.app.ugram.domain.publication.Publication;
import com.app.ugram.domain.publication.PublicationRepository;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
public class PublicationService {
    private final PublicationRepository publicationRepository;

    @Autowired
    public PublicationService(PublicationRepository publicationRepository) {
        this.publicationRepository = publicationRepository;
    }

    @Transactional
    public void create(Publication publication) {
        publicationRepository.create(publication);
    }

    @Transactional
    public Publication getPublicationById(UUID id) {
        return publicationRepository.findById(id);
    }

    @Transactional

    public void updatePublication(Publication publication) {
        publicationRepository.update(publication);
    }

    public void deletePublicationById(UUID id) {
        publicationRepository.deleteById(id);
    }

    public List<Publication> getPublicationsByUserId(UUID userId, int page, int limit) {
        return publicationRepository.findByUserId(userId, page, limit);
    }

    public List<Publication> getPublicationFeed(int page, int limit) {
        return publicationRepository.findLatest(page, limit);
    }
}
