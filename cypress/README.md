
## QA Notes

### five things that could break the signin process in future

1. Backend changes JWT token expiration time or validation logic
2. Incorrect validation rules can prevent user login.
3. Third-party services like OAuth may fail.
4. Frontend code changes may stop the form from working.
5. Network/security updates could block login requests.


### Suggested Improvements
1. Display clear error messages for users.
2. Add Remember me functionality Checkbox to make users easily login.
3. Fix input field UI consistency when browser autofill is used
4. Set default country code to Nepal (+977) for phone login
5. The page shows a "Login with email" button even though we're already on the email login form.


# How to Run Cypress Tests

## Step-by-Step Instructions


### Step 2: Install Dependencies (First Time Only)

npm install


### Step 3: Verify Cypress Installation

npx cypress verify


### Step 4: Create Credentials File
Create a file named `cypress.env.json` in project root folder with:

{
  "validEmail": "sana986781@gmail.com",
  "validPassword": "Sadhana@77"
}


### Step 5: Run Tests


# npx cypress open

- Click "E2E Testing"
- Choose "Chrome" browser
- Click "Start E2E Testing in Chrome"
- Click "signin.cy.js" to run tests





# test Case report Link 

https://docs.google.com/spreadsheets/d/1Gp5sC6nTIjNYZlkXKMu9C3RoHjGyWW-Z8w2KxZAqgcQ/edit?gid=662893854#gid=662893854
