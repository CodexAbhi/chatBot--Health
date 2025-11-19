# Healthcare Chatbot with Mistral AI

A professional healthcare chatbot application with a minimalistic dark UI, powered by Mistral AI and featuring persistent chat history.

## Features

- 🏥 **Healthcare-focused AI**: Specialized prompts for medical guidance and health information
- 🌙 **Dark minimalistic UI**: Professional medical-themed interface
- 💬 **Persistent chat history**: Multiple conversation sessions with local storage
- 🔐 **Secure API key management**: API keys stored in environment variables
- 📱 **Responsive design**: Works on desktop, tablet, and mobile devices
- ⚡ **Real-time communication**: Live server connection status and typing indicators
- 🔒 **Medical disclaimers**: Built-in safety warnings and professional consultation reminders

## Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager
- Mistral AI API key

## Setup Instructions

### 1. Clone or Download the Project

Create a new directory for your project and save the provided files:

```bash
mkdir healthcare-chatbot
cd healthcare-chatbot
```

### 2. Project Structure

Create the following directory structure:

```
healthcare-chatbot/
├── server.js           # Backend server
├── package.json        # Node.js dependencies
├── .env               # Environment variables (create this)
├── .env.example       # Environment variables template
├── README.md          # This file
└── public/
    └── index.html     # Frontend application
```

### 3. Install Dependencies

```bash
npm install
```

This will install:
- `express` - Web server framework
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment variable management
- `nodemon` - Development server with auto-reload

### 4. Get Mistral API Key

1. Go to [console.mistral.ai](https://console.mistral.ai)
2. Sign up or log in to your account
3. Navigate to "API Keys" section
4. Create a new API key
5. Copy the API key

### 5. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit the `.env` file and add your Mistral API key:

```env
MISTRAL_API_KEY=your_actual_mistral_api_key_here
PORT=3001
```

### 6. Create Public Directory

Create the `public` directory and move the `index.html` file there:

```bash
mkdir public
# Move the frontend HTML file to public/index.html
```

### 7. Start the Application

For development (with auto-reload):
```bash
npm run dev
```

For production:
```bash
npm start
```

The server will start on http://localhost:3001

### 8. Access the Application

Open your web browser and go to:
```
http://localhost:3001
```

## Usage

1. **Server Connection**: The app will automatically check server connection status
2. **Start Chatting**: Type your health questions in the input field
3. **View History**: Previous conversations are saved in the left sidebar
4. **New Conversations**: Click "New Conversation" to start fresh
5. **Session Management**: Click on any previous session to resume that conversation

## API Endpoints

- `GET /health` - Server health check and configuration status
- `POST /chat` - Send chat messages and receive AI responses
- `GET /` - Serve the frontend application

## Security Features

- API keys stored securely in environment variables
- No sensitive data exposed to the frontend
- CORS enabled for secure cross-origin requests
- Input validation and error handling

## Development

### File Structure Explanation

- **server.js**: Express.js backend server that handles API requests to Mistral
- **public/index.html**: Frontend React-like application with vanilla JavaScript
- **package.json**: Node.js dependencies and scripts
- **.env**: Environment variables (not committed to version control)

### Adding Features

To add new features:

1. **Backend**: Modify `server.js` to add new API endpoints
2. **Frontend**: Update `public/index.html` to add new UI components
3. **Environment**: Add new variables to `.env` as needed

## Troubleshooting

### Common Issues

1. **Server won't start**:
   - Check if Node.js is installed: `node --version`
   - Verify dependencies are installed: `npm install`
   - Check if port 3001 is available

2. **API key errors**:
   - Verify your Mistral API key is correct in `.env`
   - Check if you have sufficient credits in your Mistral account
   - Ensure the `.env` file is in the root directory

3. **Frontend connection issues**:
   - Make sure the server is running on port 3001
   - Check browser console for any errors
   - Verify CORS is properly configured

4. **Chat history not saving**:
   - Check if browser supports localStorage
   - Clear browser cache and try again

### Logs and Debugging

The server logs will show:
- Server startup status
- API key configuration status
- Request/response information
- Any errors that occur

## Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `MISTRAL_API_KEY` | Your Mistral AI API key | Yes | - |
| `PORT` | Server port number | No | 3001 |
| `NODE_ENV` | Environment mode | No | development |

## Medical Disclaimer

This application provides general health information and should not replace professional medical advice, diagnosis, or treatment. Always consult with qualified healthcare professionals for medical concerns. The AI assistant is designed to provide guidance and information, not medical diagnoses or treatment plans.

## License

This project is licensed under the MIT License - see the package.json file for details.

## Support

For issues and questions:
1. Check this README for common solutions
2. Review server logs for error messages
3. Verify your Mistral AI API key and account status
4. Check the browser console for frontend errors

## Contributing

Feel free to submit issues and enhancement requests!

---

**Note**: Keep your `.env` file secure and never commit it to version control. The `.env.example` file is provided as a template for other users.