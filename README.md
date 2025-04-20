# ugram-h2025
- Charlie Brassard 536 874 757
- Hugo Lafleur 909 199 969
- Alexis Leduc 536 784 932

## uGram link
https://d2ot6lpz34r7nx.cloudfront.net/

## Swagger link
Open a web browser and navigate
to https://d36uu7gmhgzd7j.cloudfront.net/swagger-ui/index.html#/

#  Overview
***

## Advanced Features

- (5) L'usager doit pouvoir rechercher par mot clé ou description avec autocomplétion
- (5) L'usager doit pouvoir consulter les mots-clés les plus populaires
- (5) L'usager doit pouvoir appliquer des filtres sur ses photos lors du téléversement
- (5) L'usager doit pouvoir dessiner sur la photo lors du téléversement


## Technologies
- Docker
- AWS (CloudFront, RDS, Beanstalk, S3, SecretManager, CloudWatch)
- Database : PostgreSQL
- API REST

## Backend
### Technologies Backend
  - Java 21 (LTS)
  - Framework : Spring
  - Swagger

## Frontend
### Technologies Frontend
  - TypeScript
  - Framework : React 18 (LTS)
  - Component library : https://www.material-tailwind.com/
  - CSS library : Tailwind
  - Eslint-ts
  - Prettier
  - Zod (validation de forms)

## Authentication
 - Google OAuth
 - JJWT

## Pipeline CI/CD
- CI: Github actions
- CD: Github actions

## CloudWatch
### Config
![cwconfig.png](cwconfig.png)
### Groups
![cwgroups.png](cwgroups.png)
### Logs
![cwlogs.png](cwlogs.png)

## Google Analytics
### Dashboard
![ga-dashboard.png](ga-dashboard.png)
### Events view
![ga-event.png](ga-event.png)
### Realtime overview
![ga-realtime-overview.png](ga-realtime-overview.png)

## Documentation
***
### Navigation 
To access the various pages of the application, use the navigation button located at the bottom right of the interface 
(Hamburger icon). This button opens a menu containing links to the main sections of the application. 
Below is a list of the available pages:

- **Home** (House icon): `/`
- **User list** (Group icon): `/users`
- **User profile** (Human icon): `/profile`
- **Login** (not in the menu): `/login`

### Login
On the `/login` route.
The **continue with Google** button allows user to authenticate with Google OAuth. On a successful authenticaiton, 
the user is redirected to the Home page. If the user had no previous acocunt, it will be automatically created by the 
application. The user will be able to update his profile in the profile page.

### Home
On the `/` route.
Home feed display all posts from all users in reverse chronological order. A searchbar allows user to search by keyword
in description and hashtag. Simply add a # character before your keyword to active the search by tag feature (the tag
must be completely identical in the publication tag list)

### User list
On the `/users` route.
Users can view all other registered members of the application. By clicking on a specific user, they can access that individual's profile.
Search function will be implemented soon. A searchbar allows user to search user by username (use the @username to search a user)

### User profile 
On the `/profile` route. 

- In the `post` tab : A user can acces all their posts, displayed in reverse chronological order. 
- In the `informations` tab: A user can see their personal details and modify them 
by clicking on the pencil icon at the top. A user can only modify their own profile. The user can logout and delete his account.



### Publication system 
This applies to publications on both the home feed `/` and user profile `/profile`.

- To add a publication, users can access an interface by clicking on the "plus" button at the bottom left. 
- Editing or deleting publications: To modify or remove a publication, click on the pencil or the trashcan located at 
the top right corner of the post. A user can only modify or delete one of their posts. 
- Tags and mentions needs to be added with the button "Add" on the right of the creation or update modal and then published with the image. 
- Viewing one publication in a dedicated view: Clicking on a publication will open it in full-screen mode, allowing for an interactive viewing experience. 
This view allows users to comment and interact with the post.
- A reaction button allows user to like a post. This option is available in the home and publicaton views.
- When creating a publication, the user can edit the picture by adding some filters and drawing.

### Notification system
This applies to all reaction and comment action.

- A notification is sent to the owner of the publication when a user interacts with one of his publications.
- The owner can click on the notification to be redirected to the publication page or can clear the notification white the seen button.
- In the notification menu every notification is accompanied by a resized thumbnail of the picture of the publication.

## Start app (dev purpose only)
***
From the root of the project (This file is in this directory):
```sh 
docker compose up -d
```
Once the application is running, open your browser and navigate to: [http://localhost:3000](http://localhost:3000)
