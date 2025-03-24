CREATE TABLE comment (
                         id VARCHAR(255) PRIMARY KEY,
                         publication_id VARCHAR(255),
                         owner_id VARCHAR(255),
                         content TEXT,
                         creation_date_time VARCHAR(255),
                         CONSTRAINT fk_publication
                             FOREIGN KEY "publication_id"
                                 REFERENCES "publication"
);

