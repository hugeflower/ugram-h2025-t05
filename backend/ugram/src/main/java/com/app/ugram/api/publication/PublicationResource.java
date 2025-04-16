package com.app.ugram.api.publication;

import com.app.ugram.api.publication.builder.CommentBuilder;
import com.app.ugram.api.publication.builder.PublicationBuilder;
import com.app.ugram.api.publication.builder.ReactionBuilder;
import com.app.ugram.api.publication.mapper.PublicationMapper;
import com.app.ugram.api.publication.mapper.SuggestionMapper;
import com.app.ugram.api.publication.mapper.TagMapper;
import com.app.ugram.api.publication.request.CommentRequest;
import com.app.ugram.api.publication.request.PublicationRequest;
import com.app.ugram.api.publication.request.ReactionRequest;
import com.app.ugram.api.publication.response.PublicationResponse;
import com.app.ugram.api.publication.response.SuggestionResponse;
import com.app.ugram.api.publication.response.TagResponse;
import com.app.ugram.domain.comment.Comment;
import com.app.ugram.domain.publication.Publication;
import com.app.ugram.domain.reaction.Reaction;
import com.app.ugram.domain.tag.Tag;
import com.app.ugram.domain.user.User;
import com.app.ugram.service.PublicationService;
import com.app.ugram.service.TagService;
import com.app.ugram.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.URI;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/publications")
public class PublicationResource {
    private final PublicationService service;
    private final TagService tagService;
    private final UserService userService;

    @Autowired
    public PublicationResource(PublicationService service, TagService tagService, UserService userService) {
        this.service = service;
        this.tagService = tagService;
        this.userService = userService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<PublicationResponse> getPublicationById(@PathVariable UUID id) {
        Publication publication = service.getPublicationById(id);
        PublicationResponse response = PublicationMapper.from(publication);

        return ResponseEntity.ok(response);
    }

    @GetMapping()
    public ResponseEntity<List<PublicationResponse>> getPublicationsByUserId(
        @RequestParam(value = "userId") UUID userId,
        @RequestParam(value = "page", defaultValue = "0") int page,
        @RequestParam(value = "limit", defaultValue = "20") int limit
    ) {
        List<Publication> publications = service.getPublicationsByUserId(userId, page, limit);
        List<PublicationResponse> response = PublicationMapper.from(publications);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/description")
    public ResponseEntity<List<PublicationResponse>> getPublicationsByDescription(
        @RequestParam(value = "description") String description,
        @RequestParam(value = "page", defaultValue = "0") int page,
        @RequestParam(value = "limit", defaultValue = "20") int limit
    ) {
        List<Publication> publications = service.getPublicationsByDescription(description, page, limit);
        List<PublicationResponse> response = PublicationMapper.from(publications);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/tag")
    public ResponseEntity<List<PublicationResponse>> getPublicationsByTag(
        @RequestParam(value = "tagname") String tagname,
        @RequestParam(value = "page", defaultValue = "0") int page,
        @RequestParam(value = "limit", defaultValue = "20") int limit
    ) {
        List<Publication> publications = service.getPublicationsByTag(tagname, page, limit);
        List<PublicationResponse> response = PublicationMapper.from(publications);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/tag/popular")
    public ResponseEntity<List<TagResponse>> getPopularTags(
        @RequestParam(value = "limit", defaultValue = "10") int limit
    ) {
        List<Tag> tags = tagService.getTagsByPopularity(limit);
        List<TagResponse> response = TagMapper.from(tags);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/feed")
    public ResponseEntity<List<PublicationResponse>> getPublicationFeed(
        @RequestParam(value = "page", defaultValue = "0") int page,
        @RequestParam(value = "limit", defaultValue = "20") int limit
    ) {
        List<Publication> publications = service.getPublicationFeed(page, limit);
        List<PublicationResponse> response = PublicationMapper.from(publications);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/description/suggestion")
    public ResponseEntity<List<SuggestionResponse>> getDescriptionSuggestion(
        @RequestParam(value = "description") String description,
        @RequestParam(value = "limit", defaultValue = "3") int limit
    ) {
        List<String> suggestions = service.getDescriptionSuggestionByDesc(description, limit);
        List<SuggestionResponse> response = SuggestionMapper.from(suggestions);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/tag/suggestion")
    public ResponseEntity<List<SuggestionResponse>> getTagSuggestion(
        @RequestParam(value = "tag") String description,
        @RequestParam(value = "limit", defaultValue = "3") int limit
    ) {
        List<String> suggestions = tagService.getTagSuggestionByName(description, limit);
        List<SuggestionResponse> response = SuggestionMapper.from(suggestions);

        return ResponseEntity.ok(response);
    }

    @PostMapping()
    public ResponseEntity<String> createPublication(@RequestPart(name = "publicationPicture") MultipartFile publicationPicture,
                                                    @RequestPart PublicationRequest request) throws IOException {
        User currentUser = userService.getCurrentUser();
        Publication publication = PublicationBuilder.build(request, currentUser.getId(), currentUser.getUserName());
        service.create(publication, publicationPicture);
        URI location = URI.create(String.format("/publications/%s", publication.getId().toString()));

        return ResponseEntity.created(location).build();
    }

    @PostMapping("/comments")
    public ResponseEntity<String> addCommentToPublication(@RequestBody CommentRequest request) {
        User currentUser = userService.getCurrentUser();
        Comment comment = CommentBuilder.build(request, currentUser.getUserName());
        UUID publicationId = UUID.fromString(request.publicationId());

        service.addComment(comment, publicationId);
        URI location = URI.create(String.format("/publications/comments/%s", comment.getId().toString()));

        return ResponseEntity.created(location).build();
    }

    @PostMapping("/reactions")
    public ResponseEntity<String> addReactionToPublication(@RequestBody ReactionRequest request) {
        User currentUser = userService.getCurrentUser();
        Reaction reaction = ReactionBuilder.build(currentUser.getId(), currentUser.getUserName());
        UUID publicationId = UUID.fromString(request.publicationId());

        service.addReaction(reaction, publicationId, currentUser.getId());
        URI location = URI.create(String.format("/publications/reactions/%s", reaction.getId().toString()));

        return ResponseEntity.created(location).build();
    }

    @PutMapping("/{id}")
    public ResponseEntity<Void> updatePublication(@PathVariable UUID id, @RequestBody PublicationRequest request) {
        Publication publication = service.getPublicationById(id);
        PublicationBuilder.updateFields(publication, request);
        service.updatePublication(publication);

        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePublicationById(@PathVariable UUID id) throws IOException {
        service.deletePublicationById(id);

        return ResponseEntity.noContent().build();
    }

    @DeleteMapping()
    public ResponseEntity<Void> deletePublicationsOfCurrentUser() {
        User currentUser = userService.getCurrentUser();
        service.deletePublicationsByUserId(currentUser.getId());

        return ResponseEntity.noContent().build();
    }
}
