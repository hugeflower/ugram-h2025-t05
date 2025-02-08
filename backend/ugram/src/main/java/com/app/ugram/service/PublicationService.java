package com.app.ugram.service;

import com.app.ugram.domain.mention.Mention;
import com.app.ugram.domain.mention.MentionRepository;
import com.app.ugram.domain.publication.Publication;
import com.app.ugram.domain.publication.PublicationRepository;
import com.app.ugram.domain.tag.Tag;
import com.app.ugram.domain.tag.TagRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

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

    public Publication getPublicationById(UUID id) {
        Publication publication = publicationRepository.findById(id);
        List<Mention> mentions = mentionRepository.findByPublicationId(id);
        List<Tag> tags = tagRepository.findByPublicationId(id);
        publication.setMentions(mentions);
        publication.setTags(tags);

        return publication;
    }
}
