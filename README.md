# Full-Stack MERN Development

A structured learning repository documenting my journey through modern full-stack web development, from web fundamentals and JavaScript to building and deploying applications with the **MERN stack**.

> **MERN = MongoDB + Express.js + React.js + Node.js**

The learning path is based on the topics in *The Complete Web Development Bootcamp* syllabus by Dr. Angela Yu (The App Brewery), with the material organised into a practical, progressive roadmap. This repository is intended for learning notes, exercises, experiments and projects.

---

## Table of Contents

- [About This Repository](#about-this-repository)
- [Learning Goals](#learning-goals)
- [Technology Stack](#technology-stack)
- [How the MERN Stack Works](#how-the-mern-stack-works)
- [Learning Roadmap](#learning-roadmap)
  - [1. Web Development Fundamentals](#1-web-development-fundamentals)
  - [2. HTML5](#2-html5)
  - [3. CSS3 and Responsive Design](#3-css3-and-responsive-design)
  - [4. Flexbox, Grid and Bootstrap](#4-flexbox-grid-and-bootstrap)
  - [5. Web Design and UI/UX Fundamentals](#5-web-design-and-uiux-fundamentals)
  - [6. JavaScript ES6+](#6-javascript-es6)
  - [7. DOM and Browser JavaScript](#7-dom-and-browser-javascript)
  - [8. Command Line, Git and GitHub](#8-command-line-git-and-github)
  - [9. React.js](#9-reactjs)
  - [10. Node.js](#10-nodejs)
  - [11. Express.js](#11-expressjs)
  - [12. HTTP and APIs](#12-http-and-apis)
  - [13. EJS Templating](#13-ejs-templating)
  - [14. Database Fundamentals](#14-database-fundamentals)
  - [15. MongoDB](#15-mongodb)
  - [16. SQL and PostgreSQL — Additional Database Track](#16-sql-and-postgresql--additional-database-track)
  - [17. RESTful API Development](#17-restful-api-development)
  - [18. Authentication and Security](#18-authentication-and-security)
  - [19. Deployment](#19-deployment)
  - [20. Optional Web3 and Blockchain Track](#20-optional-web3-and-blockchain-track)
- [Practice Projects](#practice-projects)
- [Suggested Repository Structure](#suggested-repository-structure)
- [Development Setup](#development-setup)
- [Learning Progress](#learning-progress)
- [Official Documentation](#official-documentation)
- [Curriculum Reference](#curriculum-reference)

---

## About This Repository

This repository brings together the concepts, practical exercises and projects involved in learning full-stack web development.

The main focus is the **MERN stack**:

- **MongoDB** — document-oriented database
- **Express.js** — backend web framework
- **React.js** — frontend UI library
- **Node.js** — JavaScript runtime for the backend

The roadmap also covers the web technologies and development practices needed to use this stack effectively, including HTML, CSS, JavaScript, Git, HTTP, REST APIs, authentication, security and deployment.

The supplied bootcamp syllabus also contains PostgreSQL, EJS and Web3/blockchain topics. These are retained as additional learning tracks and are not described as core MERN technologies.

## Learning Goals

By working through this repository, I aim to:

- Understand how websites and web applications work.
- Build accessible, responsive and well-structured user interfaces.
- Write maintainable JavaScript using modern language features.
- Develop reusable frontend components with React.
- Build backend applications and REST APIs with Node.js and Express.js.
- Store, query and manage application data with MongoDB.
- Understand relational database concepts and work with PostgreSQL as an additional database skill.
- Implement authentication and apply secure development practices.
- Use Git and GitHub to manage source code and changes.
- Test, debug and deploy full-stack applications.

## Technology Stack

| Area | Technology | Purpose |
|---|---|---|
| Structure | HTML5 | Page content and semantic structure |
| Styling | CSS3 | Layout, styling and responsive design |
| CSS framework | Bootstrap | Ready-to-use responsive layout and UI components |
| Programming language | JavaScript (ES6+) | Application logic on the frontend and backend |
| Frontend | React.js | Component-based user interfaces |
| Runtime | Node.js | Run JavaScript on the server |
| Backend framework | Express.js | Routing, middleware and API development |
| Main MERN database | MongoDB | Store application data as documents |
| Version control | Git and GitHub | Source control and collaboration |
| API communication | HTTP and REST | Communication between frontend and backend |
| Authentication | Sessions, cookies, Passport and OAuth concepts | User authentication and access control |
| Additional database | PostgreSQL | Learn relational databases and SQL |
| Additional templating | EJS | Server-side HTML templating |

## How the MERN Stack Works

A typical MERN application follows this request-and-response flow:

```mermaid
flowchart TD
    U[User] --> R[React Frontend]
    R -->|HTTP Request / REST API| E[Express.js Server]
    E --> N[Node.js Runtime]
    N -->|Read / Write Data| M[(MongoDB Database)]
    M --> N
    N --> E
    E -->|HTTP Response / JSON| R
    R --> U
```

1. The user interacts with the React frontend.
2. React sends an HTTP request to an Express API endpoint.
3. Express handles the request using Node.js, routes and middleware.
4. The backend reads or updates data in MongoDB.
5. The server returns a response, commonly in JSON format.
6. React updates the interface using the response data.

---

## Learning Roadmap

The following roadmap organises the syllabus from foundational knowledge to complete full-stack application development.

### 1. Web Development Fundamentals

- [ ] Understand how websites and web applications work.
- [ ] Understand the roles of HTML, CSS and JavaScript.
- [ ] Understand the basics of the internet and how websites are served.
- [ ] Learn browser developer tools.
- [ ] Develop troubleshooting and debugging habits.
- [ ] Understand the purpose of version control.

### 2. HTML5

- [ ] HTML syntax and document structure
- [ ] HTML boilerplate and DOCTYPE
- [ ] Elements, tags and attributes
- [ ] Headings and paragraphs
- [ ] Ordered and unordered lists
- [ ] Links and images
- [ ] Tables
- [ ] Forms and form controls
- [ ] Semantic HTML
- [ ] Nested elements and indentation
- [ ] Multi-page websites
- [ ] HTML best practices

### 3. CSS3 and Responsive Design

- [ ] CSS syntax, selectors and properties
- [ ] Inline, internal and external CSS
- [ ] Specificity and inheritance
- [ ] CSS Box Model
- [ ] Display and positioning
- [ ] Typography and web-safe fonts
- [ ] Colours, backgrounds and borders
- [ ] Pseudo-classes and pseudo-elements
- [ ] CSS selector combinations
- [ ] Float and clear
- [ ] Media queries
- [ ] Responsive layout principles
- [ ] Browser developer tools for CSS debugging

### 4. Flexbox, Grid and Bootstrap

**CSS Flexbox**

- [ ] Flex containers and flex items
- [ ] `flex-direction`
- [ ] `justify-content` and `align-items`
- [ ] Wrapping, gaps and alignment
- [ ] Flex sizing and the `flex` shorthand

**CSS Grid**

- [ ] Grid containers and grid items
- [ ] Rows and columns
- [ ] Grid sizing and placement
- [ ] Gaps and alignment
- [ ] Combining Grid and Flexbox

**Bootstrap**

- [ ] Bootstrap installation and setup
- [ ] Responsive grid system
- [ ] Containers, rows and columns
- [ ] Buttons, cards and navigation bars
- [ ] Carousels and common components
- [ ] Bootstrap icons
- [ ] Using documentation and component examples

### 5. Web Design and UI/UX Fundamentals

- [ ] Web design principles
- [ ] User Interface (UI) fundamentals
- [ ] User Experience (UX) fundamentals
- [ ] Colour theory and colour palettes
- [ ] Typography and font selection
- [ ] Visual hierarchy
- [ ] Layout, spacing and consistency
- [ ] Designing user-friendly and responsive pages

### 6. JavaScript ES6+

**Fundamentals**

- [ ] JavaScript introduction, syntax and use cases
- [ ] Variables: `let`, `const` and `var`
- [ ] Data types: string, number, boolean, null, undefined, symbol and BigInt
- [ ] Primitive and reference values
- [ ] Type conversion and type coercion
- [ ] Operators and expressions
- [ ] Conditional statements: `if`, `else` and `switch`
- [ ] Loops: `for`, `while`, `do...while`, `for...of` and `for...in`

**Functions and scope**

- [ ] Function declarations and expressions
- [ ] Parameters, arguments and return values
- [ ] Arrow functions
- [ ] Function scope and block scope
- [ ] Lexical scope and scope chain
- [ ] Hoisting and the Temporal Dead Zone
- [ ] Closures
- [ ] Callback functions
- [ ] Higher-order functions

**Arrays and objects**

- [ ] Creating, reading and updating arrays
- [ ] Adding and removing array elements
- [ ] Common array methods: `slice`, `splice`, `concat`, `indexOf` and `lastIndexOf`
- [ ] Array iteration with `forEach`
- [ ] Array transformation with `map`, `filter` and `reduce`
- [ ] Object literals, properties and methods
- [ ] Nested objects and arrays of objects
- [ ] `Object.keys()`, `Object.values()` and `Object.entries()`
- [ ] `Object.assign()` and object copying
- [ ] Spread and rest syntax
- [ ] Array and object destructuring

**Object-oriented and modern JavaScript**

- [ ] Constructor functions and the `new` keyword
- [ ] Prototypes and prototype inheritance
- [ ] Classes and constructors
- [ ] The `this` and `super` keywords
- [ ] Inheritance, encapsulation and polymorphism concepts
- [ ] Template literals and default parameters
- [ ] Optional chaining and nullish coalescing
- [ ] JavaScript modules: `import` and `export`
- [ ] Error handling with `try`, `catch`, `finally` and `throw`

**Asynchronous JavaScript**

- [ ] Synchronous and asynchronous execution
- [ ] Timers: `setTimeout()` and `setInterval()`
- [ ] Callbacks and callback-based asynchronous code
- [ ] Promises and Promise states
- [ ] `then()`, `catch()` and `finally()`
- [ ] Promise chaining and Promise utility methods
- [ ] `async` and `await`
- [ ] Event loop, call stack and task queues
- [ ] JSON and asynchronous data handling

### 7. DOM and Browser JavaScript

- [ ] DOM tree and document structure
- [ ] Selecting elements with DOM methods
- [ ] Reading and changing text and HTML content
- [ ] Changing styles and CSS classes
- [ ] Creating, inserting and removing elements
- [ ] DOM traversal: parents, children and siblings
- [ ] Event listeners and event objects
- [ ] Click, input, change, submit and keyboard events
- [ ] Event bubbling, capturing and delegation
- [ ] `preventDefault()` and `stopPropagation()`
- [ ] Window and browser objects
- [ ] Local Storage and Session Storage
- [ ] JSON parsing and serialization
- [ ] Fetch API and HTTP request basics
- [ ] Handling API responses and errors

### 8. Command Line, Git and GitHub

**Command line**

- [ ] Terminal and shell fundamentals
- [ ] Navigate directories
- [ ] Create, copy, move and remove files and folders
- [ ] Run development tools from the command line
- [ ] Install software and packages through the terminal

**Git and GitHub**

- [ ] Understand version control and repositories
- [ ] Initialise and clone repositories
- [ ] Check repository status
- [ ] Stage and commit changes
- [ ] View commit history
- [ ] Work with branches
- [ ] Merge branches and resolve conflicts
- [ ] Connect local and remote repositories
- [ ] Push and pull changes
- [ ] Fork repositories and create pull requests
- [ ] Revert or roll back changes

### 9. React.js

- [ ] Introduction to React and component-based development
- [ ] Create and organise a React project
- [ ] JSX syntax and expressions
- [ ] Functional components
- [ ] Component composition and reuse
- [ ] Props and passing data between components
- [ ] State and state updates
- [ ] React event handling
- [ ] Conditional rendering
- [ ] Rendering lists and using keys
- [ ] Forms and controlled inputs
- [ ] React Hooks
- [ ] `useState`
- [ ] `useEffect`
- [ ] `useContext`
- [ ] `useRef`
- [ ] Custom Hooks
- [ ] React DOM and rendering concepts
- [ ] Integrating React with APIs

### 10. Node.js

- [ ] Introduction to server-side JavaScript
- [ ] Node.js runtime and architecture fundamentals
- [ ] Run JavaScript through the command line
- [ ] Node.js REPL
- [ ] npm and package management
- [ ] `package.json` and dependencies
- [ ] Node.js modules
- [ ] CommonJS and ES Modules
- [ ] Built-in modules
- [ ] File System module
- [ ] Path module
- [ ] Events and Event Emitters
- [ ] Event loop and asynchronous work
- [ ] Native Node.js HTTP module
- [ ] Environment variables
- [ ] JavaScript build processes

### 11. Express.js

- [ ] Introduction to Express.js
- [ ] Install and configure Express
- [ ] Create a Node.js and Express server
- [ ] Request and response objects
- [ ] Routing and route parameters
- [ ] Query parameters and request bodies
- [ ] Express Router
- [ ] Middleware fundamentals
- [ ] Built-in and third-party middleware
- [ ] Custom middleware
- [ ] Error-handling middleware
- [ ] RESTful routing with Express

### 12. HTTP and APIs

- [ ] Understand what an API is
- [ ] Client-server architecture
- [ ] HTTP request and response cycle
- [ ] HTTP methods and status codes
- [ ] Headers, request bodies and query parameters
- [ ] JSON and XML fundamentals
- [ ] Calling external APIs
- [ ] Reading API documentation
- [ ] Basic API authentication concepts
- [ ] Server-to-server communication
- [ ] CORS fundamentals

### 13. EJS Templating

EJS is included in the supplied bootcamp syllabus as a server-side templating topic. It is an additional technique rather than a required component of the MERN stack.

- [ ] Introduction to EJS
- [ ] Configure EJS with Node.js and Express
- [ ] Render EJS templates
- [ ] Run expressions and control flow in templates
- [ ] Pass data between routes and templates
- [ ] Create layouts and partials

### 14. Database Fundamentals

- [ ] Database concepts and terminology
- [ ] Relational and non-relational databases
- [ ] Tables, rows, columns, documents and collections
- [ ] Data relationships
- [ ] One-to-one relationships
- [ ] One-to-many relationships
- [ ] Many-to-many relationships
- [ ] Database schema and data modelling
- [ ] Entity Relationship Modelling (ERM)
- [ ] Object Relational Mapping (ORM) concepts
- [ ] CRUD: Create, Read, Update and Delete

### 15. MongoDB

MongoDB is the database used in the MERN stack.

- [ ] Introduction to NoSQL and MongoDB
- [ ] Databases, collections and documents
- [ ] BSON and document structure
- [ ] MongoDB CRUD operations
- [ ] Querying and filtering documents
- [ ] Updating and deleting documents
- [ ] Data relationships and references
- [ ] MongoDB tools and GUI usage
- [ ] MongoDB Atlas
- [ ] Connect MongoDB to a Node.js application
- [ ] Use MongoDB from Express API routes

**Recommended MERN extension:** Learn a MongoDB ODM such as Mongoose after understanding MongoDB fundamentals. This is an additional topic, not explicitly listed in the supplied syllabus.

### 16. SQL and PostgreSQL — Additional Database Track

The supplied syllabus includes a separate relational database and PostgreSQL section. This is valuable database knowledge, but PostgreSQL is not the database represented by the letter **M** in MERN.

- [ ] SQL fundamentals and queries
- [ ] Create and manage database schemas
- [ ] Create, read, update and delete records
- [ ] Filtering and sorting data
- [ ] Database joins
- [ ] Relational database design
- [ ] Primary and foreign keys
- [ ] One-to-one, one-to-many and many-to-many relationships
- [ ] Install and configure PostgreSQL
- [ ] PostgreSQL queries and best practices
- [ ] Connect PostgreSQL to Node.js using the `pg` package

### 17. RESTful API Development

- [ ] REST architecture and design principles
- [ ] Design resource-based API endpoints
- [ ] Implement GET requests
- [ ] Implement POST requests
- [ ] Implement PUT requests
- [ ] Implement PATCH requests
- [ ] Implement DELETE requests
- [ ] Build CRUD functionality
- [ ] Use Express route handlers
- [ ] Use chained route handlers
- [ ] Connect API routes to the database
- [ ] Validate incoming data
- [ ] Return suitable HTTP status codes and JSON responses
- [ ] Handle API errors
- [ ] Test API endpoints

### 18. Authentication and Security

- [ ] Authentication vs authorisation
- [ ] User registration and login concepts
- [ ] Encryption fundamentals
- [ ] Password hashing and salting
- [ ] bcrypt
- [ ] Cookies and sessions
- [ ] Local authentication
- [ ] Passport.js fundamentals
- [ ] Protect routes and user-specific resources
- [ ] Environment variables
- [ ] Keep credentials and secret keys out of source control
- [ ] OAuth 2.0 concepts
- [ ] Third-party login concepts, including Google sign-in
- [ ] Input validation and secure error handling
- [ ] Basic web application security practices

### 19. Deployment

- [ ] Understand development and production environments
- [ ] Prepare frontend production builds
- [ ] Configure backend applications for production
- [ ] Configure environment variables on the hosting platform
- [ ] Deploy static websites
- [ ] Deploy server-based applications
- [ ] Deploy and connect a hosted database
- [ ] Configure frontend-to-backend communication
- [ ] Verify production routes and database connectivity
- [ ] Inspect deployment logs and troubleshoot issues

The syllabus names GitHub Pages, Heroku and MongoDB Atlas as deployment-related platforms. Platform choices can change, so the deployment concepts should be learned independently of any single provider.

### 20. Optional Web3 and Blockchain Track

This is a separate specialisation from traditional MERN development. It is included in the supplied bootcamp syllabus, but it is **not required to build MERN applications**.

- [ ] Web3 and blockchain fundamentals
- [ ] Internet Computer and canisters
- [ ] Motoko actors
- [ ] Deploy a static CV website to the Internet Computer
- [ ] Understand cycles and canister resource usage
- [ ] Connect a React frontend to a blockchain backend
- [ ] Build CRUD-style notes functionality with a canister
- [ ] Understand Candid interfaces
- [ ] Create a token modelled on ERC-20 concepts
- [ ] Understand principal IDs and token transfers
- [ ] Explore NFTs modelled on ERC-721 concepts
- [ ] Explore NFT minting and marketplace functionality

---

## Practice Projects

The following are suggested practice milestones for applying the topics. They are learning targets, not claims that the projects have already been completed.

| # | Project milestone | Concepts to practise |
|---|---|---|
| 1 | Multi-page responsive website | HTML, CSS, Flexbox, Grid and Bootstrap |
| 2 | Interactive browser application | JavaScript, DOM, events and browser storage |
| 3 | React frontend application | Components, props, state, Hooks and forms |
| 4 | REST API | Node.js, Express.js, routing and HTTP methods |
| 5 | Database-backed API | Express, MongoDB and CRUD operations |
| 6 | Full-stack MERN application | React, Express, Node.js and MongoDB |
| 7 | Authentication-enabled application | Registration, login, sessions or token-based authentication and protected routes |
| 8 | Deployed full-stack application | Production configuration, hosting and database deployment |

For each project, aim to document its purpose, features, technology choices, setup instructions, screenshots and lessons learned.

## Suggested Repository Structure

As notes and projects are added, the repository can be organised like this:

```text
full-stack-mern-development/
│
├── 01-web-fundamentals/
├── 02-html-css/
├── 03-javascript/
├── 04-dom-and-browser-apis/
├── 05-git-and-github/
├── 06-react/
├── 07-nodejs/
├── 08-expressjs-and-apis/
├── 09-databases/
│   ├── mongodb/
│   └── postgresql/
├── 10-authentication-and-security/
├── 11-full-stack-projects/
├── 12-deployment/
├── 13-web3-optional/
└── README.md
```

This is a suggested organisation. The actual folders may differ as the repository develops.

## Development Setup

### Tools to install

- [ ] A code editor (for example, Visual Studio Code)
- [ ] A modern web browser with developer tools
- [ ] Node.js and npm
- [ ] Git
- [ ] A GitHub account
- [ ] MongoDB Community Server or a MongoDB Atlas account when database work begins
- [ ] API testing tool when working on backend APIs

### Check the installed tools

Run these commands in a terminal to check the installations:

```bash
node --version
npm --version
git --version
```

### Running an individual project

Each project may have its own setup instructions. For a Node.js project that contains a `package.json` file, the usual starting steps are:

```bash
cd path-to-project
npm install
```

Then use the scripts defined in that project's `package.json` (for example, `npm run dev` or `npm start`, when those scripts are available).

### Environment variables and secrets

Backend projects may need environment variables for database connection strings, session secrets or third-party API credentials. Keep real secrets in a local `.env` file and do not commit that file to GitHub. Provide a `.env.example` containing placeholder variable names instead.

Example placeholder only:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
SESSION_SECRET=replace_with_a_local_secret
```

Never publish real passwords, tokens, connection strings or private keys in this repository.

## Learning Progress

Update the boxes as each area is studied and practised.

- [ ] Web development fundamentals
- [ ] HTML5
- [ ] CSS3 and responsive design
- [ ] Flexbox, Grid and Bootstrap
- [ ] Web design and UI/UX fundamentals
- [ ] JavaScript ES6+
- [ ] DOM and browser JavaScript
- [ ] Command line, Git and GitHub
- [ ] React.js
- [ ] Node.js
- [ ] Express.js
- [ ] HTTP and APIs
- [ ] EJS templating
- [ ] Database fundamentals
- [ ] MongoDB
- [ ] SQL and PostgreSQL
- [ ] RESTful API development
- [ ] Authentication and security
- [ ] Deployment
- [ ] Optional Web3 and blockchain track
- [ ] Build and document a complete MERN application

## Official Documentation

Use official documentation as the primary reference when learning concepts and checking current APIs.

| Technology / Topic | Documentation |
|---|---|
| HTML, CSS and JavaScript | [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Learn_web_development) |
| JavaScript Guide | [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) |
| React.js | [React – Learn](https://react.dev/learn) |
| Node.js | [Node.js Learn](https://nodejs.org/en/learn) |
| Express.js | [Express Guide](https://expressjs.com/en/guide/routing.html) |
| MongoDB | [MongoDB Documentation](https://www.mongodb.com/docs/) |
| Git | [Pro Git Book](https://git-scm.com/book/en/v2) |
| GitHub | [GitHub Docs](https://docs.github.com/) |
| PostgreSQL | [PostgreSQL Documentation](https://www.postgresql.org/docs/) |
| Bootstrap | [Bootstrap Documentation](https://getbootstrap.com/docs/) |
| Web security | [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) |

---

## Curriculum Reference

The learning topics in this repository are organised using the supplied *The Complete Web Development Bootcamp* syllabus from The App Brewery, taught by Dr. Angela Yu.

The syllabus covers web fundamentals, HTML5, CSS3, Flexbox, Grid, Bootstrap, web design, DOM, JavaScript ES6, React.js, Unix command line, Git and GitHub, Node.js, Express.js, APIs, EJS, database fundamentals, SQL, PostgreSQL, deployment, RESTful APIs, authentication and security, and an additional Web3/blockchain section.

**Scope note:** The bootcamp syllabus is a broad web development curriculum, not a MERN-only syllabus. This README identifies MongoDB + Express.js + React.js + Node.js as the core MERN stack and keeps PostgreSQL, EJS and Web3 as separate supporting or optional topics.

---

*This repository is a learning resource and personal development log. Topics and progress will be updated as notes, exercises and projects are added.*
