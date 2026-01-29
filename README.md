# Village Helper AI Chatbot

An AI-powered chatbot designed to help solve village problems and provide practical solutions for rural communities.

## Features

- **Smart Problem Detection**: Automatically categorizes issues into agriculture, water, health, education, infrastructure, and economic domains
- **Real-time Chat Interface**: Interactive web-based chat with Socket.IO
- **Contextual Solutions**: Provides relevant solutions based on problem categories
- **Mobile Responsive**: Works on all devices
- **Easy to Use**: Simple interface with suggested problem categories

## Problem Categories

### 🌾 Agriculture
- Crop diseases and pest control
- Irrigation and water management
- Soil health and fertilizers
- Harvest and storage issues

### 💧 Water Issues
- Water supply problems
- Well and pump maintenance
- Drought management
- Rainwater harvesting

### 🏥 Health
- Medical emergencies
- Healthcare access
- Preventive care
- Medicine availability

### 📚 Education
- School infrastructure
- Teacher availability
- Educational resources
- Digital learning

### 🛣️ Infrastructure
- Road maintenance
- Electricity issues
- Transportation
- Building repairs

### 💼 Economic
- Employment opportunities
- Business development
- Loans and financing
- Market access

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd village-helper-chatbot
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

4. Open your browser and go to:
```
http://localhost:3000
```

## Development

For development with auto-restart:
```bash
npm run dev
```

## Usage

1. Open the chatbot in your web browser
2. Type your village problem or issue in the chat
3. The AI will analyze your message and provide relevant solutions
4. You can also click on the category buttons for quick suggestions

## Example Queries

- "Our crops are being destroyed by pests"
- "We don't have clean drinking water"
- "Children need better school facilities"
- "Village road is damaged"
- "Need job opportunities for youth"

## Customization

### Adding New Problem Categories

Edit the `villageKnowledgeBase` object in `server.js`:

```javascript
const villageKnowledgeBase = {
  newCategory: {
    keywords: ['keyword1', 'keyword2'],
    solutions: [
      'Solution 1',
      'Solution 2'
    ]
  }
};
```

### Styling

Modify `public/style.css` to change the appearance of the chatbot.

### Adding External AI APIs

1. Add your API keys to the `.env` file
2. Install additional packages (axios is already included)
3. Modify the `generateResponse` function in `server.js`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for your community needs.

## Support

For support or questions, please create an issue in the repository or contact the development team.

---

**Made with ❤️ for rural communities**