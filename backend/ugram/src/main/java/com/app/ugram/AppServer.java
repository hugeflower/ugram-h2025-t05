package com.app.ugram;

import com.app.ugram.domain.mention.Mention;
import com.app.ugram.domain.publication.Description;
import com.app.ugram.domain.publication.Publication;
import com.app.ugram.domain.publication.PublicationRepository;
import com.app.ugram.domain.tag.Tag;
import com.app.ugram.domain.time.UTCDateTime;
import com.app.ugram.domain.user.User;
import com.app.ugram.domain.user.UserName;
import com.app.ugram.domain.user.UserRepository;
import com.app.ugram.domain.utils.Email;
import com.app.ugram.domain.utils.PhoneNumber;
import com.app.ugram.domain.utils.Url;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.ApplicationContext;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@SpringBootApplication
public class AppServer {
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private PublicationRepository publicationRepository;

    public static void main(String[] args) {
        ApplicationContext context = SpringApplication.run(AppServer.class, args);
        AppServer appServer = context.getBean(AppServer.class);
        appServer.injectInitialUsers();
        appServer.injectInitialPublications1();
        appServer.injectInitialPublications2();
    }

    private void injectInitialUsers() {
        User user1 = User.createWithId(
            UUID.fromString("e2894a7a-a125-4826-8902-0b3557c3326f"),
            new UserName("nyxthara.veilkeeper"),
            new Email("nyxthara@veilkeeper.com"),
            "veilkeeper",
            "Nyxthara",
            new PhoneNumber("666-666-6666"),
            new UTCDateTime(Instant.now()),
            new Url("ugram/src/main/resources/static/pictures/e2894a7a-a125-4826-8902-0b3557c3326f/profilePicture.jpg")
        );

        User user2 = User.createWithId(
            UUID.fromString("44902741-915a-4af0-a0e0-ffdd9b41a572"),
            new UserName("carl.sanford"),
            new Email("carl.sanford@silvertwilight.com"),
            "Sanford",
            "Carl",
            new PhoneNumber("555-555-5555"),
            new UTCDateTime(Instant.now()),
            new Url("ugram/src/main/resources/static/pictures/44902741-915a-4af0-a0e0-ffdd9b41a572/profilePicture.jpg")
        );

        userRepository.create(user1);
        userRepository.create(user2);
    }

    public void injectInitialPublications1() {
        UUID userId = UUID.fromString("e2894a7a-a125-4826-8902-0b3557c3326f");
        UUID mentionUserId = UUID.fromString("44902741-915a-4af0-a0e0-ffdd9b41a572");
        UserName mentionUserName = new UserName("nyxthara.veilkeeper");

        UUID publicationId1 = UUID.fromString("24dcea56-d529-4e82-8dbb-fcac568a65cd");
        Publication publication1 = Publication.createWithId(
            publicationId1,
            userId,
            new Description("Look at this cute creature !"),
            List.of(Tag.createNew("creature"), Tag.createNew("cute"), Tag.createNew("demonic")),
            new Url("ugram/src/main/resources/static/pictures/" + userId + "/" + publicationId1 + ".jpg"),
            List.of(Mention.createNew(mentionUserId, mentionUserName)),
            new UTCDateTime(Instant.now())
        );

        UUID publicationId2 = UUID.fromString("bd8884ed-34f4-49a6-9228-7b76843fe0ae");
        Publication publication2 = Publication.createWithId(
            publicationId2,
            userId,
            new Description("Look at this cute creature !"),
            List.of(Tag.createNew("creature"), Tag.createNew("cute"), Tag.createNew("demonic")),
            new Url("ugram/src/main/resources/static/pictures/" + userId + "/" + publicationId2 + ".jpg"),
            List.of(Mention.createNew(mentionUserId, mentionUserName)),
            new UTCDateTime(Instant.now())
        );

        UUID publicationId3 = UUID.fromString("47bde2fb-de3d-4056-85e0-e3109d4a1203");
        Publication publication3 = Publication.createWithId(
            publicationId3,
            userId,
            new Description("Look at this cute creature !"),
            List.of(Tag.createNew("creature"), Tag.createNew("cute"), Tag.createNew("demonic")),
            new Url("ugram/src/main/resources/static/pictures/" + userId + "/" + publicationId3 + ".jpg"),
            List.of(Mention.createNew(mentionUserId, mentionUserName)),
            new UTCDateTime(Instant.now())
        );

        UUID publicationId4 = UUID.fromString("bf128411-387d-44b5-810a-2e482d28f212");
        Publication publication4 = Publication.createWithId(
            publicationId4,
            userId,
            new Description("Look at this cute creature !"),
            List.of(Tag.createNew("creature"), Tag.createNew("cute"), Tag.createNew("demonic")),
            new Url("ugram/src/main/resources/static/pictures/" + userId + "/" + publicationId4 + ".jpg"),
            List.of(Mention.createNew(mentionUserId, mentionUserName)),
            new UTCDateTime(Instant.now())
        );

        publicationRepository.create(publication1);
        publicationRepository.create(publication2);
        publicationRepository.create(publication3);
        publicationRepository.create(publication4);
    }

    public void injectInitialPublications2() {
        UUID userId = UUID.fromString("44902741-915a-4af0-a0e0-ffdd9b41a572");
        UUID mentionUserId = UUID.fromString("e2894a7a-a125-4826-8902-0b3557c3326f");
        UserName mentionUserName = new UserName("carl.sanford");

        UUID publicationId1 = UUID.fromString("de8defaf-36f5-4df6-80a1-53d82f12540d");
        Publication publication1 = Publication.createWithId(
            publicationId1,
            userId,
            new Description("Look at this cute creature !"),
            List.of(Tag.createNew("creature"), Tag.createNew("cute"), Tag.createNew("demonic")),
            new Url("ugram/src/main/resources/static/pictures/" + userId + "/" + publicationId1 + ".jpg"),
            List.of(Mention.createNew(mentionUserId, mentionUserName)),
            new UTCDateTime(Instant.now())
        );

        UUID publicationId2 = UUID.fromString("7ffa8d2d-d512-49c1-b5d3-4e31f8c0d691");
        Publication publication2 = Publication.createWithId(
            publicationId2,
            userId,
            new Description("Look at this cute creature !"),
            List.of(Tag.createNew("creature"), Tag.createNew("cute"), Tag.createNew("demonic")),
            new Url("ugram/src/main/resources/static/pictures/" + userId + "/" + publicationId2 + ".jpg"),
            List.of(Mention.createNew(mentionUserId, mentionUserName)),
            new UTCDateTime(Instant.now())
        );

        UUID publicationId3 = UUID.fromString("9aa64f48-64b5-432d-aa8d-443a7a9bc1c7");
        Publication publication3 = Publication.createWithId(
            publicationId3,
            userId,
            new Description("Look at this cute creature !"),
            List.of(Tag.createNew("creature"), Tag.createNew("cute"), Tag.createNew("demonic")),
            new Url("ugram/src/main/resources/static/pictures/" + userId + "/" + publicationId3 + ".jpg"),
            List.of(Mention.createNew(mentionUserId, mentionUserName)),
            new UTCDateTime(Instant.now())
        );

        UUID publicationId4 = UUID.fromString("63d0e4a3-1dfc-4c51-9130-54ed14aa9033");
        Publication publication4 = Publication.createWithId(
            publicationId4,
            userId,
            new Description("Look at this cute creature !"),
            List.of(Tag.createNew("creature"), Tag.createNew("cute"), Tag.createNew("demonic")),
            new Url("ugram/src/main/resources/static/pictures/" + userId + "/" + publicationId4 + ".jpg"),
            List.of(Mention.createNew(mentionUserId, mentionUserName)),
            new UTCDateTime(Instant.now())
        );

        publicationRepository.create(publication1);
        publicationRepository.create(publication2);
        publicationRepository.create(publication3);
        publicationRepository.create(publication4);
    }
}
