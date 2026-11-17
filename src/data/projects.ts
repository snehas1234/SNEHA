import type { Project } from '../types'

/**
 * Project links are intentionally left empty because no repository or live
 * demo URLs were provided. Add `githubUrl` / `liveUrl` when they are public.
 */
export const projects: Project[] = [
  {
    id: 'smart-fertilizer',
    title: 'Smart Fertilizer Recommendation System',
    description:
      'An IoT-based recommendation system built with ESP32 and a 7-in-1 NPK sensor. It combines sensor readings, data preprocessing, and machine learning to recommend fertilizer, with live monitoring through Blynk.',
    technologies: ['ESP32', 'IoT', 'NPK Sensor', 'Python', 'Machine Learning', 'Blynk'],
    visual: 'sensor',
  },
  {
    id: 'crop-disease',
    title: 'Crop-Aware Disease Classification',
    description:
      'A hierarchical, multi-stage deep learning framework for crop and disease classification, using image preprocessing and standard classification evaluation metrics.',
    technologies: ['Python', 'Deep Learning', 'Machine Learning', 'Image Processing'],
    visual: 'vision',
  },
  {
    id: 'book-recommendation',
    title: 'Book Recommendation System',
    description:
      'A web application with user registration, profile management, and personalised book recommendations based on genres and authors, alongside an admin dashboard.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    visual: 'books',
  },
  {
    id: 'blossom-care',
    title: 'Blossom Care — Baby Care Portal',
    description:
      'A multi-role baby care portal with dedicated modules for administrators, hospitals, doctors, and users, supported by a MySQL database for doctors and appointments.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
    visual: 'care',
  },
]
