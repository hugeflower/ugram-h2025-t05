CREATE TABLE reaction
(
    id                 VARCHAR(255) NOT NULL,
    owner_id           VARCHAR(255),
    owner_username     VARCHAR(255),
    creation_date_time VARCHAR(255),
    publication_id     VARCHAR(255),
    CONSTRAINT pk_reaction PRIMARY KEY (id)
);

ALTER TABLE reaction
    ADD CONSTRAINT FK_REACTION_ON_PUBLICATION FOREIGN KEY (publication_id) REFERENCES publication (id);