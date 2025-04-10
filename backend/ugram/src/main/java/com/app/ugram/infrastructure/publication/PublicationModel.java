package com.app.ugram.infrastructure.publication;

import com.app.ugram.infrastructure.comment.CommentModel;
import com.app.ugram.infrastructure.mention.MentionModel;
import com.app.ugram.infrastructure.reaction.ReactionModel;
import com.app.ugram.infrastructure.tag.TagModel;
import jakarta.persistence.*;

import java.util.List;

@Entity
@Table(name = "publication")
public class PublicationModel {
    @Id
    private String id;
    private String userId;
    private String username;
    private String description;
    private String pictureUrl;
    private String thumbnailUrl;
    private String creationDate;

    @OneToMany(mappedBy = "publication", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<MentionModel> mentions;
    @OneToMany(mappedBy = "publication", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<TagModel> tags;
    @OneToMany(mappedBy = "publication", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<CommentModel> comments;
    @OneToMany(mappedBy = "publication", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<ReactionModel> reactions;

    public PublicationModel(String id, String userId, String username, String description, String pictureUrl, String thumbnailUrl,
                            String creationDate, List<TagModel> tags,
                            List<MentionModel> mentions, List<CommentModel> comments, List<ReactionModel> reactions) {
        this.id = id;
        this.userId = userId;
        this.username = username;
        this.description = description;
        this.pictureUrl = pictureUrl;
        this.thumbnailUrl = thumbnailUrl;
        this.creationDate = creationDate;
        this.tags = tags;
        this.mentions = mentions;
        this.comments = comments;
        this.reactions = reactions;
    }

    public PublicationModel() {
    }

    public String getId() {
        return id;
    }

    public String getUserId() {
        return userId;
    }

    public String getUsername() {
        return username;
    }

    public String getDescription() {
        return description;
    }

    public String getPictureUrl() {
        return pictureUrl;
    }

    public String getThumbnailUrl() {
        return thumbnailUrl;
    }

    public String getCreationDate() {
        return creationDate;
    }

    public List<MentionModel> getMentions() {
        return mentions;
    }

    public void setMentions(List<MentionModel> mentions) {
        this.mentions = mentions;
    }

    public List<TagModel> getTags() {
        return tags;
    }

    public void setTags(List<TagModel> tags) {
        this.tags = tags;
    }

    public List<CommentModel> getComments() {
        return comments;
    }
    public void setComments(List<CommentModel> comments) {
        this.comments = comments;
    }

    public List<ReactionModel> getReactions() {
        return reactions;
    }

    public void setReactions(List<ReactionModel> reactions) {
        this.reactions = reactions;
    }
}
