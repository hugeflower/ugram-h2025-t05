package com.app.ugram.service;

import com.app.ugram.domain.mention.MentionRepository;
import com.app.ugram.domain.publication.Publication;
import com.app.ugram.domain.publication.PublicationRepository;
import com.app.ugram.domain.tag.TagRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class PublicationService {
    private final PublicationRepository publicationRepository;
    private final MentionRepository mentionRepository;
    private final TagRepository tagRepository;

    @Autowired
    public PublicationService(PublicationRepository publicationRepository, MentionRepository mentionRepository, TagRepository tagRepository) {
        this.publicationRepository = publicationRepository;
        this.mentionRepository = mentionRepository;
        this.tagRepository = tagRepository;
    }

    public void create(Publication publication) {
        publicationRepository.create(publication);

        if (publication.getMentions() != null) {
            mentionRepository.createMany(publication.getMentions());
        }
        if (publication.getTags() != null) {
            tagRepository.createMany(publication.getTags());
        }
    }
}
