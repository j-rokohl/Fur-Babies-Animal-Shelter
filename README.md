# Fur-Babies Animal Shelter Starter Application

The Fur-Babies Animal Shelter Portal is a full-stack web application designed for people who
are interested in adopting a pet and want to browse available animals online. A homepage is available for the public to browse and search available pets, while admin features such as add, update, and delete buttons are visible to staff with login credentials. 

From a technical standpoint, this project is designed demonstrate backend concepts using Node.js. The project feature routing, models, controllers, middleware, authentication, validation, and API testing. The backend connects to MongoDB and stores data in two collections: pets and users. The frontend uses Angular and Bulma CSS.

## Description

### Cards & Detail Pages

On the homepage, there is a grid of cards displaying basic information such as species, breed, age, color, sex, intake date, fee, and location. At the bottom of each card is a button to a detail page, which display more information. 

### Filtering Options

Users can filter by all or any individual field available from a dropdown and search bar that work together to provide enhanced searching options. 

### Admin Interface

When an admin logs in, additional buttons appear allowing for crud operations from multiple locations. 

## Install, Setup, & Run Locally

### 1. Download Packages & Set Up Mongo DB

- Ensure that NodeJS and Node Package Manager are installed on your device. 
- Download the zip file here on Github.
- Create a MongoDG Database named pet_shelter.
- Go to the file under \frontend\src\app\pets\services\pet.service.ts and uncomment the local host address. Also, comment-out the render address.
- Go to the file under \frontend\src\app\auth\services\auth.service.ts and uncomment the local host address. Also, comment-out the render address.

### 2. Run the Backend Server

- Open a Terminal and cd to the backend folder.
- Submit the command "npm install" for the needed packages to download for the server. 
- Modify your .env file to include your cluser and password to connect. This .env file must contain NODE_ENV, PORT, MONGODB_URI, MONGO_DB, and ACCESS_TOKEN_SECRET. (Learn more about helper files below.)
- Type "npm start" to start the backend. 
- If no errors are shown open your browser and go to http://localhost:3000/ to see the Node landing page.

### 3. Run the Frontend

- Open another Terminal and cd to the frontend folder.
- Submit the command "npm install" for the needed packages to download for the client.
- Type "ng serve" to run the frontend.
- If no errors are shown open another browser tab and go to http://localhost:4200/pets to see the frontend.

## Helper Files

In the server folder, a env.example file is included. Rename this file to .env and include your connection string to the MongoDB database here. 

Additionally a sample mongobd.admin file will help you create at least one test admin in MongoDB. This is needed to sign in. Replace the entries with your own email and password in a collection called 'users' in MongoDB. To create an encoded password string to store in the database, use https://bcrypt-generator.com/. When you login, you can enter the plain text password. 

There is also some sample data (sample_data.json) to enter if you would like to test adding animals through the API.

## Deployed Frontend & API Links

The Frontend website is here:
https://fur-babies-animal-shelter-1.onrender.com/pets

The API access point is here:
https://fur-babies-animal-shelter.onrender.com/

## Endpoint List

#### API Endpoints

| Method | Endpoint     | Action                       | Access     |
| :-------- | :------- | :-------------------------------- | :------- |
| `GET`      | `/api/pets` | Return all pets | `Public` |
| `GET`      | `/api/pets/:id` | Return one pet by ID | `Public` |
| `POST`      | `/api/pets` | Create a new pet | `Admin` |
| `PATCH`      | `/api/pets/:id` |  Update a pet | `Admin` |
| `DELETE`      | `/api/pets/:id` |  Delete a pet | `Admin` |
| `POST`      | `/api/auth/login` | Log in and return a JWT token | `Admin` |

## Screenshots

#### User Dashboard
![User Screenshot](https://final-backend-2-fhsu.netlify.app/fur-babaies-public.png)

#### Admin Dashboard
![Admin Screenshot](https://final-backend-2-fhsu.netlify.app/fur-babies-admin.png)