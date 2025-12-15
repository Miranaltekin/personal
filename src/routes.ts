import { Router, Request, Response } from "express";

const router = Router();

router.get("/", (_req: Request, res: Response) => {
  res.send("Merhaba dünya 🌍");
});

router.post("/sumAllOfTheWorld", (req: Request, res: Response) => {
  const { first, second } = req.body;

  if (typeof first !== "number" || typeof second !== "number") {
    return res.status(400).json({
      error: "first ve second number olmalı"
    });
  }

  res.json({
    result: first + second
  });
});

export default router;
