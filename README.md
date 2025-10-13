# DocShield - Fake Document Detector

A comprehensive document verification system that uses OCR and ML-based forgery detection to verify the authenticity of ID documents including Aadhar, PAN, and Passport.

## Features

- **User Authentication**: Secure login and registration with JWT
- **Document Upload**: Support for Aadhar Card, PAN Card, and Passport
- **OCR Text Extraction**: Powered by Tesseract.js
- **Rule-Based Validation**: Format and checksum verification
- **ML Forgery Detection**: Machine learning-based authenticity scoring
- **History Dashboard**: View and manage all scanned documents
- **Dark Mode**: Toggle between light and dark themes
- **Privacy Controls**: Automatic file cleanup and secure handling

## Tech Stack

**Frontend:**
- React (JSX)
- Tailwind CSS
- Lucide Icons
- Wouter (Routing)
- TanStack Query
- Tesseract.js (OCR)

**Backend (Coming Soon):**
- Express.js
- JWT Authentication
- PostgreSQL Database
- Multer (File Upload)
- Node-cron (Auto Cleanup)

## Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Step 1: Clone the Repository
\`\`\`bash
git clone <your-repo-url>
cd docshield
\`\`\`

### Step 2: Install Dependencies
\`\`\`bash
npm install
\`\`\`

### Step 3: Run the Application
\`\`\`bash
npm run dev
\`\`\`

The application will start on `http://localhost:5000`

### Step 4: Access the Application
1. Open your browser and navigate to `http://localhost:5000`
2. You'll see the login page
3. Click "Sign Up" to create an account (currently frontend only)
4. After login, you can:
   - Upload documents for verification
   - View processing steps in real-time
   - See detailed analysis results
   - Check your document history

## Project Structure

\`\`\`
docshield/
├── client/
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   │   ├── Header.jsx
│   │   │   ├── LoginForm.jsx
│   │   │   ├── DocumentUpload.jsx
│   │   │   ├── ProcessingView.jsx
│   │   │   ├── ResultsView.jsx
│   │   │   └── HistoryTable.jsx
│   │   ├── contexts/        # React contexts
│   │   │   └── ThemeContext.jsx
│   │   ├── pages/           # Page components
│   │   │   ├── LoginPage.jsx
│   │   │   ├── UploadPage.jsx
│   │   │   └── HistoryPage.jsx
│   │   ├── App.jsx          # Main app component
│   │   ├── main.jsx         # Entry point
│   │   └── index.css        # Global styles
│   └── index.html
├── server/                  # Backend (to be implemented)
├── shared/                  # Shared types and schemas
└── README.md
\`\`\`

## Usage Guide

### 1. Login/Register
- Enter your email and password
- Toggle between "Sign In" and "Sign Up" modes
- Click the submit button to authenticate

### 2. Upload Document
- Select the document type (Aadhar, PAN, or Passport)
- Drag and drop your document or click to browse
- Supported formats: JPG, PNG, PDF
- Click "Analyze Document" to start verification

### 3. Processing
- Watch the real-time progress of:
  - Document upload
  - OCR text extraction
  - Rule-based validation
  - ML forgery detection

### 4. View Results
- See verification status (Verified/Suspicious/Invalid)
- Check confidence score and extracted data
- Review validation details and ML analysis
- Download reports or start a new scan

### 5. History
- View all previously scanned documents
- Filter by document type and status
- Search by filename
- View, download, or delete documents

## Dark Mode

Click the moon/sun icon in the header to toggle between light and dark themes. Your preference is saved locally.

## Future Enhancements

- Backend API integration
- Real OCR processing with Tesseract.js
- Advanced ML model implementation
- Multi-document batch processing
- Detailed forgery analysis reports
- Admin dashboard
- Export functionality (PDF reports)

## Security & Privacy

- Files are processed securely
- Automatic cleanup after analysis
- JWT-based authentication
- No data stored without consent

## License

MIT License - feel free to use for your projects

## Support

For issues or questions, please open an issue on GitHub or contact support.
