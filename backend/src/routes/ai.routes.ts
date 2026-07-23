import { Router } from 'express';
import { runAcademicAgent } from '../services/ai/academicAgent';

const router = Router();

router.post('/academic', async (req, res) => {
  try {
    const { question, context } = req.body;
    
    if (!question) {
      return res.status(400).json({ error: "Question is required." });
    }

    const answer = await runAcademicAgent(question, context);
    
    res.json({ answer });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
