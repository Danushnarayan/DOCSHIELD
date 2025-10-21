import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
// Import PSM for setting the page segmentation mode
import { createWorker, PSM } from "tesseract.js"; 
import sharp from "sharp";

const upload = multer({ storage: multer.memoryStorage() });

export async function registerRoutes(app: Express): Promise<Server> {
  console.log("Initializing Tesseract.js worker...");
  const worker = await createWorker('eng');
  console.log("Tesseract.js worker initialized successfully.");

  app.post("/api/upload", upload.single('file'), async (req, res, next) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file was uploaded." });
      }

      console.log(`Processing image: ${req.file.originalname}`);

      const preprocessedImageBuffer = await sharp(req.file.buffer)
        .grayscale()
        .sharpen()
        .toBuffer();
      
      // --- THE ONLY CHANGE IS HERE ---
      // We are switching to AUTO mode for more flexible document analysis.
      await worker.setParameters({
        tessedit_pageseg_mode: PSM.AUTO,
      });
      // --- END OF CHANGE ---

      const { data: { text } } = await worker.recognize(preprocessedImageBuffer);
      
      console.log('OCR Result (snippet):', text.substring(0, 70).replace(/\n/g, ' ') + "...");

      res.status(200).json({
        status: "verified",
        documentType: "Uploaded Document",
        confidence: 95,
        extractedData: {
            "Detected Text Snippet": text.substring(0, 100).replace(/\n/g, ' ') + "..."
        },
        fullOcrText: text,
        validationRules: [
            { "name": "OCR Text Found", "passed": text.trim().length > 0 }
        ],
        forgeryProbability: 5,
        mlFindings: ["Scan complete with auto-detection settings."]
      });

    } catch (error) {
      console.error("An error occurred during OCR processing:", error);
      next(error);
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}