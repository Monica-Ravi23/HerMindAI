# Datasets for HerMindAI

This folder is intended for Kaggle or other public datasets used to train or prototype AI models.

## Suggested datasets (Kaggle / public)

- **Mood / sentiment**: Emotion detection, sentiment analysis text datasets.
- **Women's health**: Menstrual cycle patterns, wellness surveys (anonymized).
- **Diet / nutrition**: Food recommendations, nutrient data.
- **Exercise**: Activity types, duration, intensity.
- **Mental wellness**: Stress, sleep, mental health indicators.

## Structure

- Place raw or downloaded data under `datasets/raw/`.
- Preprocessing scripts: `backend/ai_models/preprocessing/`.
- Training scripts: `backend/ai_models/training/`.
- Saved models can be stored in `backend/ai_models/weights/` or S3 for production.

## Usage

The app uses fallback rule-based and lightweight logic when no trained model is present. To use trained models:

1. Add preprocessing and training pipelines under `backend/ai_models/`.
2. Load saved weights in the corresponding `*_model.py` modules.
3. Point config to the model path or S3 artifact.
