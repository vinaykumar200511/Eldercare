# ElderCare AI

A responsive React and TypeScript research prototype for exploring personalized anomaly detection concepts in longitudinal wearable-style data. It includes a local synthetic-data dashboard, participant profiles, interactive demo controls, alert review, research context, and model metrics.

## Research integrity and data

This application uses **synthetic, anonymous demo records**. The RESILIENT dataset was studied through its published description, but raw recordings were not accessible for this experimental iteration. The experiment is simulation-based and uses injected, labeled deviations; this app does not load RESILIENT patient data or execute trained model inference. Model comparison values reproduce the supplied manuscript values exactly. Those simulation metrics are not clinical performance. This is not a diagnostic system, medical advice, or an emergency notification service.

## Requirements

- Node.js (current LTS recommended)
- npm

## Run locally

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. To create and preview a production build:

```sh
npm run build
npm run preview
```

## Application areas

- **Overview:** cohort summary, date/participant filters, heart-rate and activity charts, baseline comparison, and recent alerts.
- **Patient Profiles:** anonymous synthetic participant cards and detailed longitudinal views.
- **Live Monitoring:** start/pause simulation; observation values refresh at a controlled interval without wearable devices.
- **Health Analytics:** distribution, activity, coverage/missingness, and anomaly-frequency charts.
- **Anomaly Detection:** four method descriptions, illustrative scores, and clickable injected-deviation details.
- **Alerts Center:** filter alerts and mark them reviewed or resolved.
- **Model Comparison:** exact supplied precision, recall, F1, AUPRC, event recall, median delay, and false alarms per participant-week.
- **Research Insights:** methodology pipeline, dataset/simulation notes, evaluation context, limitations, and future work.
- **About the Research:** project, institution, team, and supervisors.
- **Settings:** local display preferences and confirmation-protected demo reset/clear controls.

## Architecture

- `src/App.tsx`: application shell, React Router routes, reusable UI and charts, and local interactions/state.
- `src/data.ts`: synthetic participant observations, demonstration alerts, supplied research metrics, and pipeline stages.
- `src/App.css` and `src/index.css`: responsive interface styling.

No backend or external API is configured. All data and state are local to the browser session; there are no credentials, connected devices, or patient records.
