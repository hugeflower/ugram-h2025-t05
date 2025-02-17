# ugram-h2025
- Charlie Brassard 536 874 757
- Sandrine Comeau 111 156 006
- Hugo Lafleur 909 199 969
- Alexis Leduc 536 784 932


## Start app
***
From the root of the project (This file is in this directory):
```sh 
docker compose up -d
```
Once the application is running, open your browser and navigate to: [http://localhost:3000](http://localhost:3000)


#  Overview
***
## Technologies
- Docker
- AWS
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

## Pipeline CI/CD
- CI: Github action 
- CD: To be determined


## Documentation
***
### Default User Information
Upon initialization, the database is automatically populated with default users to showcase the application's features. 
You are logged in as  **Nyxthara Veilkeeper**, the default user account. Registration, authentification and account 
management will be implemented in the near future.

### Navigation 
To access the various pages of the application, use the navigation button located at the bottom right of the interface 
(Hamburger icon). This button opens a menu containing links to the main sections of the application. 
Below is a list of the available pages:

- **Home** (House icon): `/`
- **User list** (Group icon): `/users`
- **User profile** (Human icon): `/profile`

### Home
On the `/` route.
Home feed display all posts from all users in reverse chronological order.

### User list
On the `/users` route.
Users can view all other registered members of the application. By clicking on a specific user, they can access that individual's profile.
Search function will be implemented soon.

### User profile 
On the `/profile` route. 

- In the `post` tab : A user can acces all their posts, displayed in reverse chronological order. 
- In the `informations` tab: A user can see their personal details and modify them 
by clicking on the pencil icon at the top. A user can only modify their own profile.



### Publication system 
This applies to publications on both the home feed `/` and user profile `/profile`.

- To add a pulication, users can access an interface by clicking on the "plus" button at the bottom left. 
- Editing or deleting publications: To modify or remove a publication, click on the pencil or the trashcan located at 
the top right corner of the post. A user can only modify or delete one of their posts. 
- Tags and mentions needs to be added with the button "Add" on the right of the creation or update modal and then published with the image. 
- Mentions needs to follow the format name.othername
- Viewing one publication in a dedicated view: Clicking on a publication will open it in full-screen mode, allowing for an immersive viewing experience.
