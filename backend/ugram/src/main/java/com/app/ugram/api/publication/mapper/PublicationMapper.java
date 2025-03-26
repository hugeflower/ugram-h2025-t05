package com.app.ugram.api.publication.mapper;

import com.app.ugram.api.publication.response.CommentResponse;
import com.app.ugram.api.publication.response.MentionResponse;
import com.app.ugram.api.publication.response.PublicationResponse;
import com.app.ugram.api.publication.response.TagResponse;
import com.app.ugram.domain.publication.Publication;

import java.time.format.DateTimeFormatter;
import java.util.List;

public class PublicationMapper {
    public static PublicationResponse from(Publication publication) {
        List<MentionResponse> mentions = MentionMapper.from(publication.getMentions());
        List<TagResponse> tags = TagMapper.from(publication.getTags());
        List<CommentResponse> comments = CommentMapper.from(publication.getComments(), publication.getUserName());

        return new PublicationResponse(
            publication.getId().toString(),
            publication.getUserId().toString(),
            publication.getUserName().toString(),
            publication.getDescription().toString(),
            publication.getPictureUrl().toString(),
            tags,
            mentions,
            comments,
            publication.getCreationDate().toString(DateTimeFormatter.ISO_ZONED_DATE_TIME));
    }

    public static List<PublicationResponse> from(List<Publication> publications) {
        return publications.stream().map(PublicationMapper::from).toList();
    }
}
