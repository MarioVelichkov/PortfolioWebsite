export type Project = {
    title: string;
    summary: string;
    bullets: string[];
    stack: string[];
    links: { github?: string; demo?: string };
  };
  
  export const PROJECTS: Project[] = [
    {
      title: "Root Segmentation & Robotics (NPEC)",
      summary: "Computer vision pipeline to segment plant roots and control a simulated robot pipette to inoculate root tips.",
      bullets: [
        "Built U-Net segmentation; measured lengths and extracted tip coordinates",
        "Mapped image coordinates to simulation frame; created PID + RL controllers",
        "End-to-end demo: detection → transform → motion planning",
      ],
      stack: ["Python", "PyTorch", "OpenCV", "Gymnasium", "PyBullet"],
      links: { github: "https://github.com/your/repo-root-robotics" },
    },
    {
      title: "Emotion Classification for TV Subtitles (NLP)",
      summary: "Production-ready NLP app with transcription, translation, and emotion classification using transformers.",
      bullets: [
        "Built CLI + FastAPI; packaged with Docker; deployed to Azure ML",
        "Automated retraining via Airflow; tracked metrics (macro-F1)",
        "Exposed inference endpoint; added batch inference workflow",
      ],
      stack: ["Python", "Transformers", "FastAPI", "Docker", "Azure ML"],
      links: { github: "https://github.com/your/repo-nlp-emotions" },
    },
    {
      title: "Tire Groove Depth Measurement (MAHA)",
      summary: "3D/2D tire scan analytics: groove depth extraction and manual-style measurements at scale.",
      bullets: [
        "Processed raw scans into height maps; lane medians/aggregates",
        "Evaluation and visualization matching manual measurement process",
        "Prepared dataset for future ML-based QA automation",
      ],
      stack: ["Python", "NumPy", "Pandas", "Matplotlib", "Point Cloud Tools"],
      links: { github: "https://github.com/your/repo-tire-depth" },
    },
  ];
  