create table "mention" ("id" varchar(255) not null, "mentioned_user_id" varchar(255), "publication_id" varchar(255), "username" varchar(255), primary key ("id"));
create table "publication" ("creation_date" varchar(255), "description" varchar(255), "id" varchar(255) not null, "picture_url" varchar(255), "user_id" varchar(255), primary key ("id"));
create table "tag" ("id" varchar(255) not null, "name" varchar(255), "publication_id" varchar(255), primary key ("id"));
create table "user" ("email" varchar(255), "first_name" varchar(255), "id" varchar(255) not null, "last_name" varchar(255), "phone_number" varchar(255), "profile_picture_url" varchar(255), "registration_date" varchar(255), "user_name" varchar(255), primary key ("id"));
alter table if exists "mention" add constraint "FK3eb8o684wwl5adn0mlbf8lgr9" foreign key ("publication_id") references "publication";
alter table if exists "tag" add constraint "FKqsyymyic7h7qnbqqxm5ojdgsq" foreign key ("publication_id") references "publication";
