# Health Hub Assistant

An intelligent health assistance platform built with modern web technologies, featuring multi-language support and AI-powered chat capabilities.

## Features

- **AI-Powered Health Assistant**: Interactive chatbot providing health-related guidance
- **Multi-language Support**: Available in English, Hindi, and Odia
- **Real-time Chat Interface**: Modern, responsive chat interface with message history
- **Health Information Hub**: Comprehensive resources for:
  - Vaccination Schedules
  - Hygiene Tips
  - Preventive Care
  - Emergency Services

## Technologies Used

### Frontend
- **React**: UI framework
- **TypeScript**: Type-safe JavaScript
- **Vite**: Build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: High-quality UI components
- **Lucide Icons**: Beautiful, consistent icons

### Backend Integration
- **n8n Webhook**: AI response handling
- **REST API**: JSON-based communication
- **Error Handling**: Graceful fallbacks and user feedback

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd health-hub-assistant
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Project Structure

```
src/
├── components/     # Reusable UI components
├── contexts/       # React context providers
├── hooks/         # Custom React hooks
├── lib/           # Utility functions
└── pages/         # Main application pages
```

## Chat Integration

The chat functionality is integrated with an n8n webhook for AI-powered responses:

- **Endpoint**: `https://rahul-sreenidhi.app.n8n.cloud/webhook/websiteflow`
- **Method**: POST
- **Request Format**:
```json
{
  "message": "user message",
  "language": "en|hi|or"
}
```
- **Response Format**:
```json
{
  "output": "AI response message"
}
```

## Development

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build locally

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
