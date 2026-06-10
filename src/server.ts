import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import compression from 'compression';
import helmet from 'helmet';

interface ContactBody {
  name: string;
  email: string;
  phone?: string;
  message: string;
  service: string;
}

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com", "https://cdnjs.cloudflare.com"],
      scriptSrc: ["'self'", "'unsafe-inline'", "https://cdnjs.cloudflare.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com", "https://cdnjs.cloudflare.com"],
      imgSrc: ["'self'", "data:", "https:"],
    },
  },
}));

// Compression middleware
app.use(compression());

// Static files
app.use(express.static(path.join(__dirname, '..', 'public')));

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

// API routes for contact form
app.post('/api/contact', (req: Request<object, object, ContactBody>, res: Response) => {
  const { name, email, phone, message, service } = req.body;
  
  // Here you would typically:
  // 1. Validate the data
  // 2. Send an email notification
  // 3. Save to database
  // 4. Integrate with CRM
  
  console.log('Contact form submission:', { 
    name, 
    email, 
    phone, 
    message, 
    service,
    timestamp: new Date().toISOString()
  });
  
  // For now, we'll just return success
  res.json({ 
    success: true, 
    message: 'Mensagem enviada com sucesso! Entraremos em contato em breve.' 
  });
});

// Error handling middleware
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Ocorreu um erro no servidor. Por favor, tente novamente.' 
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
    🚀 Server is running!
    🌐 Local: http://localhost:${PORT}
    📁 Serving files from: ${path.join(__dirname, '..', 'public')}
  `);
});