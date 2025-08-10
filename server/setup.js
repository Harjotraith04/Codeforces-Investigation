const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

console.log('🚀 Student Progress System Setup');
console.log('================================\n');

// Check if .env file exists
const envPath = path.join(__dirname, '.env');
const envExists = fs.existsSync(envPath);

if (!envExists) {
  console.log('❌ .env file not found!');
  console.log('\n📝 Please create a .env file with the following content:');
  console.log(`
# MongoDB Atlas Configuration
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-name>.<cluster-id>.mongodb.net/<database-name>?retryWrites=true&w=majority

# Server Configuration
PORT=5000
NODE_ENV=development

# JWT Configuration (if using authentication)
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=30d

# Email Configuration (if using email notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Codeforces API Configuration
CODEFORCES_API_BASE_URL=https://codeforces.com/api

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
  `);
  
  console.log('\n🔗 Follow the MongoDB Atlas setup guide in MONGODB_SETUP.md');
  console.log('📖 Read MONGODB_SETUP.md for detailed instructions');
} else {
  console.log('✅ .env file found');
  
  // Read and validate .env file
  const envContent = fs.readFileSync(envPath, 'utf8');
  
  if (envContent.includes('MONGODB_URI=')) {
    console.log('✅ MONGODB_URI is configured');
  } else {
    console.log('❌ MONGODB_URI is missing from .env file');
  }
  
  if (envContent.includes('PORT=')) {
    console.log('✅ PORT is configured');
  } else {
    console.log('❌ PORT is missing from .env file');
  }
}

// Test UUID functionality
console.log('\n🔍 Testing UUID functionality...');
const testUuid = uuidv4();
console.log('✅ UUID generation working:', testUuid);
console.log('✅ UUID format valid:', /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(testUuid));

// Check package.json for required dependencies
console.log('\n📦 Checking dependencies...');
const packagePath = path.join(__dirname, 'package.json');
const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));

const requiredDeps = ['uuid', 'mongoose', 'express', 'dotenv'];
const missingDeps = [];

requiredDeps.forEach(dep => {
  if (packageJson.dependencies[dep]) {
    console.log(`✅ ${dep} is installed`);
  } else {
    console.log(`❌ ${dep} is missing`);
    missingDeps.push(dep);
  }
});

if (missingDeps.length > 0) {
  console.log(`\n📥 Install missing dependencies:`);
  console.log(`npm install ${missingDeps.join(' ')}`);
}

// Display API endpoints
console.log('\n🌐 Available API Endpoints:');
console.log('================================');
console.log('GET    /api/students                    - Get all students');
console.log('POST   /api/students                    - Create a new student');
console.log('GET    /api/students/:uuid              - Get student by UUID');
console.log('PUT    /api/students/:uuid              - Update student by UUID');
console.log('DELETE /api/students/:uuid              - Delete student by UUID');
console.log('PUT    /api/students/:uuid/toggle-emails - Toggle email notifications');
console.log('');
console.log('📚 Legacy endpoints (ObjectId-based):');
console.log('GET    /api/students/id/:id             - Get student by ObjectId');
console.log('PUT    /api/students/id/:id             - Update student by ObjectId');
console.log('DELETE /api/students/id/:id             - Delete student by ObjectId');

console.log('\n🚀 To start the server:');
console.log('npm run dev');

console.log('\n📖 For detailed setup instructions, see MONGODB_SETUP.md');
console.log('✨ Setup complete!'); 