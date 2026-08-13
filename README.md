# library-management-system
    
      This Is a library management API Backend for the management of users and the books

# Routes and the Endpoints

## /users
GET: Get all the list of users in the system
POSt: Create/Register a new User

## /users/{id}
GET: Get a user by their ID
PUT: Updating a user by their ID
DELETE: Deleting a user by their ID(check if the user still has an issued book) && {is there any fine/penalty to be collected}

## /users/subscription-details/{Id}
GET: Get a user subscription details by their ID
     >> Date of Subscription
     >> Valid Till ?
     >> Fine if Any ?

## /books
GET:Get all the books in the system
POST: Add a new book to the system

## /books/{id}
GET: Get a book by its ID
PUT: Update a book by its ID
DELETE: Delete a book by its ID

## /books/issued
GET: Get all the issued books

## /books/issued/withFine
GET: Get all issued books with their fine amount

### Subscription Types
    >> Basic (3 months)
    >> Standard (6 months)
    >> Premium (12 months)

  >> if a user the renewal date, then user should be colllected with $100
  >> if a user missed his subscription, then user is expected to pay $100
  >> If a user Misses both renewal & subscription, then the collected amount should be $200


## Commands:
npm init 
npm i express
npm i nodemon  --save-dev

npm run dev

Thanks for the command