
npm run dev

npm install express mongoose dotenv cors
npm install bcryptjs jsonwebtoken
npm install express-validator multer
npm install helmet express-rate-limit
npm install -D nodemon

# Package	Purpose
express	Backend framework
mongoose	MongoDB interaction
dotenv	Environment variables
cors	Frontend-backend communication
bcryptjs	Password hashing
jsonwebtoken	Authentication
express-validator	Request validation
multer	File uploads
helmet	HTTP security headers
express-rate-limit	Rate limiting
nodemon	Automatic server restart 


# Why this structure?
- models: MongoDB schemas.
- controllers: Request handling.
- routes: API endpoints.
- middleware: Authentication and authorization.
- services: Business logic and AI integration.
- config: Database and external service configuration.
- utils: Reusable helper functions.


npm install mongoose dotenv jsonwebtoken
npm install bcryptjs



Method	Endpoint	Purpose
POST	/api/tickets	Create ticket
GET	/api/tickets	Get user's tickets
GET	/api/tickets/:id	Get one ticket
PUT	/api/tickets/:id	Update ticket
DELETE	/api/tickets/:id	Delete ticket