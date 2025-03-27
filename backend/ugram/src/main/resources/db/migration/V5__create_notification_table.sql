CREATE TABLE notification
(
    id                 VARCHAR(255) NOT NULL,
    user_id            VARCHAR(255),
    publication_id     VARCHAR(255),
    from_user          VARCHAR(255),
    type               VARCHAR(255),
    creation_date_time VARCHAR(255),
    seen               BOOLEAN      NOT NULL,
    CONSTRAINT pk_notification PRIMARY KEY (id)
);

ALTER TABLE comment
ALTER
COLUMN content TYPE VARCHAR(255) USING (content::VARCHAR(255));