package com.app.ugram.infrastructure.publication;

import com.app.ugram.domain.comment.Comment;
import com.app.ugram.domain.mention.Mention;
import com.app.ugram.domain.publication.Description;
import com.app.ugram.domain.publication.Publication;
import com.app.ugram.domain.reaction.Reaction;
import com.app.ugram.domain.tag.Tag;
import com.app.ugram.domain.time.UTCDateTime;
import com.app.ugram.domain.user.UserName;
import com.app.ugram.domain.utils.Url;
import com.app.ugram.infrastructure.comment.CommentModel;
import com.app.ugram.infrastructure.comment.CommentModelMapper;
import com.app.ugram.infrastructure.mention.MentionModel;
import com.app.ugram.infrastructure.mention.MentionModelMapper;
import com.app.ugram.infrastructure.reaction.ReactionModel;
import com.app.ugram.infrastructure.reaction.ReactionModelMapper;
import com.app.ugram.infrastructure.tag.TagModel;
import com.app.ugram.infrastructure.tag.TagModelMapper;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

public class PublicationModelMapper {
    public static PublicationModel from(Publication publication) {
        PublicationModel publicationModel = new PublicationModel(
            publication.getId().toString(),
            publication.getUserId().toString(),
            publication.getUserName().toString(),
            publication.getDescription().toString(),
            publication.getPictureUrl().toString(),
            publication.getThumbnailUrl().toString(),
            publication.getCreationDate().toString(),
            null,
            null,
            null,
            null
        );

        List<TagModel> tagModels = publication.getTags().stream().map(TagModelMapper::from).toList();
        List<MentionModel> mentionModels = publication.getMentions().stream().map(MentionModelMapper::from).toList();
        List<CommentModel> commentModels = publication.getComments().stream().map(CommentModelMapper::from).toList();
        List<ReactionModel> reactionModels = publication.getReactions().stream().map(ReactionModelMapper::from).toList();

        // sets database relationships
        tagModels.forEach(tagModel -> tagModel.setPublication(publicationModel));
        mentionModels.forEach(mentionModel -> mentionModel.setPublication(publicationModel));
        commentModels.forEach(commentModel -> commentModel.setPublication(publicationModel));
        reactionModels.forEach(reactionModel -> reactionModel.setPublication(publicationModel));
        publicationModel.setTags(tagModels);
        publicationModel.setMentions(mentionModels);
        publicationModel.setComments(commentModels);
        publicationModel.setReactions(reactionModels);

        return publicationModel;
    }

    public static Publication from(PublicationModel model) {
        UUID id = UUID.fromString(model.getId());
        UUID userId = UUID.fromString(model.getUserId());
        UserName userName = new UserName(model.getUsername());
        Description description = new Description(model.getDescription());
        Url pictureUrl = new Url(model.getPictureUrl());
        Url thumbnailUrl = new Url(model.getThumbnailUrl());
        UTCDateTime creationDate = new UTCDateTime(Instant.parse(model.getCreationDate()));
        List<Tag> tags = model.getTags().stream().map(TagModelMapper::from).toList();
        List<Mention> mentions = model.getMentions().stream().map(MentionModelMapper::from).toList();
        List<Comment> comments = model.getComments().stream().map(CommentModelMapper::from).toList();
        List<Reaction> reactions = model.getReactions().stream().map(ReactionModelMapper::from).toList();

        return Publication.createWithId(
            id,
            userId,
            userName,
            description,
            tags,
            pictureUrl,
            thumbnailUrl,
            mentions,
            comments,
            reactions,
            creationDate
        );
    }

    public static List<Publication> from(List<PublicationModel> models) {
        return models.stream().map(PublicationModelMapper::from).toList();
    }
}
