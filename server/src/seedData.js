// Starter content for the three flagship projects. Edit these from the admin panel after seeding.
export const PROJECTS = [
  {
    "slug": "heart-sync",
    "title": "Heart Sync",
    "tagline": "Continuous cardiac monitoring that turns every beat into actionable health insight.",
    "category": "HealthTech",
    "status": "Prototype",
    "accent": "#ff5d73",
    "visual": "heart",
    "order": 1,
    "year": "2025",
    "description": "Heart Sync pairs a wearable sensor with a mobile app and cloud dashboard. It captures ECG and heart-rate data in real time, flags irregular rhythms, and shares clear reports with doctors and families.",
    "features": [
      "Real-time ECG and heart-rate streaming",
      "Irregular-rhythm alerts",
      "Doctor and family sharing",
      "History and trend reports"
    ],
    "stats": [
      {
        "label": "Signals",
        "value": "ECG · HR · HRV"
      },
      {
        "label": "Ecosystem",
        "value": "Wearable Hardware + Companion App"
      },
      {
        "label": "Alerts",
        "value": "Real-time"
      }
    ],
    "tech": [
      "Embedded C",
      "BLE",
      "React Native",
      "Node.js",
      "Python ML"
    ],
    "mediaUrl": "",
    "mediaType": "",
    "gallery": []
  },
  {
    "slug": "neuro-sync",
    "title": "Neuro Sync",
    "tagline": "Non-invasive brain-signal sensing built to advance focus, cognitive wellbeing and neurological research.",
    "category": "NeuroTech",
    "status": "Research",
    "accent": "#9b7bff",
    "visual": "neuro",
    "order": 2,
    "year": "2025",
    "description": "Neuro Sync reads EEG brain activity through a lightweight headset and uses machine learning to recognise focus, relaxation and fatigue states, giving researchers and users a live view of the mind at work.",
    "features": [
      "Live EEG capture and visualisation",
      "ML-based focus and fatigue detection",
      "Session recording for research",
      "Open data export"
    ],
    "stats": [
      {
        "label": "Signals",
        "value": "EEG"
      },
      {
        "label": "Architecture",
        "value": "Edge (On-Device) + Cloud AI Models"
      },
      {
        "label": "Stage",
        "value": "Lab research"
      }
    ],
    "tech": [
      "Signal processing",
      "TensorFlow",
      "Python",
      "WebSockets",
      "React"
    ],
    "mediaUrl": "",
    "mediaType": "",
    "gallery": []
  },
  {
    "slug": "egg-incubator",
    "title": "Smart Egg Incubator",
    "tagline": "Precision automated incubation combining remote telemetry with hands-free environmental stability.",
    "category": "AgriTech · IoT",
    "status": "Live",
    "accent": "#ffb547",
    "visual": "egg",
    "order": 3,
    "year": "2024",
    "description": "A connected incubator that holds temperature and humidity steady, turns eggs automatically and sends alerts to the farmer's phone. Built to raise hatch rates while cutting manual work.",
    "features": [
      "Closed-loop temperature and humidity control",
      "Automatic egg turning",
      "Phone alerts and remote dashboard",
      "Power-failure protection"
    ],
    "stats": [
      {
        "label": "Target temp",
        "value": "37.5 °C"
      },
      {
        "label": "Turning",
        "value": "Automatic"
      },
      {
        "label": "Monitoring",
        "value": "Remote app"
      }
    ],
    "tech": [
      "ESP32",
      "IoT sensors",
      "MQTT",
      "Firebase",
      "Flutter"
    ],
    "mediaUrl": "",
    "mediaType": "",
    "gallery": []
  }
];
