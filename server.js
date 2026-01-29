const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Village problem categories and solutions database
const villageKnowledgeBase = {
  agriculture: {
    keywords: ['crop', 'farming', 'irrigation', 'pest', 'fertilizer', 'harvest', 'soil'],
    solutions: [
      'Consider crop rotation to improve soil health',
      'Use organic pesticides like neem oil for pest control',
      'Implement drip irrigation to conserve water',
      'Test soil pH and add lime if too acidic',
      'Plant cover crops during off-season'
    ]
  },
  water: {
    keywords: ['water', 'well', 'pump', 'drought', 'rain', 'irrigation'],
    solutions: [
      'Install rainwater harvesting systems',
      'Dig bore wells in suitable locations',
      'Create community water storage tanks',
      'Implement water conservation techniques',
      'Check and maintain existing water infrastructure'
    ]
  },
  health: {
    keywords: ['health', 'medical', 'doctor', 'medicine', 'clinic', 'disease'],
    solutions: [
      'Contact nearest primary health center',
      'Organize health camps with mobile medical units',
      'Maintain first aid supplies in village',
      'Educate about preventive healthcare',
      'Connect with telemedicine services'
    ]
  },
  education: {
    keywords: ['school', 'education', 'children', 'teacher', 'books', 'learning'],
    solutions: [
      'Contact district education officer',
      'Organize community teaching volunteers',
      'Set up digital learning centers',
      'Apply for government education schemes',
      'Create village library with donated books'
    ]
  },
  infrastructure: {
    keywords: ['road', 'electricity', 'transport', 'bridge', 'building'],
    solutions: [
      'Submit applications to local panchayat',
      'Contact MLA/MP offices for major projects',
      'Organize community labor for small repairs',
      'Apply for rural development schemes',
      'Document issues with photos for authorities'
    ]
  },
  economic: {
    keywords: ['job', 'income', 'business', 'loan', 'market', 'money'],
    solutions: [
      'Explore self-help group (SHG) opportunities',
      'Apply for microfinance loans',
      'Start cooperative farming ventures',
      'Learn about government skill development programs',
      'Create village-level enterprises'
    ]
  }
};

// AI-powered response generator
function generateResponse(userMessage) {
  const message = userMessage.toLowerCase();
  let bestMatch = null;
  let maxMatches = 0;

  // Handle common greetings and self-introduction
  if (message.includes('hi') || message.includes('hello') || message.includes('hey')) {
    return {
      category: 'greeting',
      response: "Hello! Welcome to Village Helper AI. I'm here to help solve problems in your village. What issue can I assist you with today?",
      additionalHelp: "I can help with agriculture, water supply, health, education, infrastructure, and economic issues."
    };
  }

  if (message.includes('about yourself') || message.includes('who are you') || message.includes('what are you')) {
    return {
      category: 'introduction',
      response: "I'm Village Helper AI, your digital assistant for solving rural community problems. I can help you find practical solutions for various village issues including farming problems, water supply, healthcare access, education needs, infrastructure repairs, and economic opportunities.",
      additionalHelp: "Just describe your village problem and I'll provide relevant solutions and guidance on who to contact for help."
    };
  }

  // Find the category with most keyword matches
  for (const [category, data] of Object.entries(villageKnowledgeBase)) {
    const matches = data.keywords.filter(keyword => message.includes(keyword)).length;
    if (matches > maxMatches) {
      maxMatches = matches;
      bestMatch = category;
    }
  }

  if (bestMatch && maxMatches > 0) {
    const categoryData = villageKnowledgeBase[bestMatch];
    const randomSolution = categoryData.solutions[Math.floor(Math.random() * categoryData.solutions.length)];
    
    return {
      category: bestMatch,
      response: `I understand you're facing a ${bestMatch}-related issue. Here's a practical solution: ${randomSolution}`,
      additionalHelp: `For more help with ${bestMatch} issues, you can also contact your local panchayat or relevant government department.`
    };
  }

  // Default response for unmatched queries
  return {
    category: 'general',
    response: "I'm here to help with village problems! Could you please provide more details about your specific issue? I can assist with agriculture, water supply, health, education, infrastructure, or economic matters.",
    additionalHelp: "Try mentioning specific keywords like 'crop problems', 'water shortage', 'health clinic', 'road repair', etc."
  };
}

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  // Send welcome message immediately
  socket.emit('bot-message', {
    message: "Hello! I'm your Village Helper AI. I'm here to help solve problems and provide solutions for your village. What issue can I help you with today?",
    category: 'welcome',
    timestamp: new Date().toISOString()
  });

  socket.on('user-message', (data) => {
    console.log('Received message:', data.message);
    
    // Generate AI response
    const aiResponse = generateResponse(data.message);
    console.log('Generated response:', aiResponse);
    
    // Send response back to user with a small delay
    setTimeout(() => {
      socket.emit('bot-message', {
        message: aiResponse.response,
        category: aiResponse.category,
        additionalHelp: aiResponse.additionalHelp,
        timestamp: new Date().toISOString()
      });
      console.log('Response sent to user:', socket.id);
    }, 800); // Reduced delay for faster response
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// API endpoints
app.get('/api/categories', (req, res) => {
  const categories = Object.keys(villageKnowledgeBase);
  res.json({ categories });
});

app.post('/api/chat', (req, res) => {
  const { message } = req.body;
  const response = generateResponse(message);
  res.json(response);
});

// Serve the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Village Helper Chatbot server running on port ${PORT}`);
  console.log(`Open http://localhost:${PORT} to access the chatbot`);
});