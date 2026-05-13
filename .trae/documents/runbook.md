# Runbook: AI Inference Visualizer

This runbook provides instructions for setting up, running, and troubleshooting the AI Inference Visualizer application.

## 1. Project Overview
The AI Inference Visualizer is a React-based interactive educational platform designed to explain AI inference concepts (KV Caching, Sampling, Pre-fill vs. Decoding) through playful visualizations.

## 2. Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **Browser**: Modern evergreen browser (Chrome, Firefox, Safari, Edge)

## 3. Setup and Installation

### Step 1: Clone the Repository
```bash
git clone https://github.com/Chaitanyachinoo7/inference
cd inference
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start Development Server
```bash
npm run dev
```
The application will be available at `http://localhost:3000`.

## 4. Operational Steps

### Running Inference in the Playground
1. Scroll to the **Interactive Playground** section.
2. Adjust the **Sampling Parameters**:
   - **Temperature**: Higher values increase randomness/creativity.
   - **Top-K**: Limits vocabulary to the top K most likely tokens.
   - **Top-P (Nucleus)**: Dynamically selects tokens based on cumulative probability.
3. Click **Run Inference**.
4. Observe the **Phase Indicators**:
   - **Pre-fill**: High compute usage, processing the prompt.
   - **Decoding**: High memory bandwidth usage, generating tokens one by one.

### Exploring the Breakdown
1. Scroll to the **Mechanics of Modern Inference** section.
2. Click through the steps (1-5) to understand the technical pipeline:
   - Input Processing -> KV Caching -> Neural Layers -> Activation & Sampling -> Autoregressive Loop.

## 5. Common Issues & Troubleshooting

| Issue | Potential Cause | Solution |
|-------|----------------|----------|
| **Server fails to start** | Port 3000 is already in use. | Run `lsof -i :3000` to find the process and kill it, or change the port in `vite.config.ts`. |
| **Animations are laggy** | Low system resources or browser hardware acceleration disabled. | Ensure Hardware Acceleration is enabled in browser settings. Close background tabs. |
| **KV Cache visualization not updating** | State sync issue in Zustand store. | Refresh the page to reset the application state. |
| **Top-P slider has no effect** | Temperature is set to 0. | Increase Temperature slightly; sampling parameters have more visible effects when the distribution is not deterministic. |
| **Build fails** | Missing dependencies or Node version mismatch. | Delete `node_modules` and `package-lock.json`, then run `npm install` again. Ensure you are using Node 18+. |

## 6. Deployment
To create a production build:
```bash
npm run build
```
The optimized files will be generated in the `dist/` directory, which can be hosted on platforms like Vercel, Netlify, or GitHub Pages.

## 7. Maintenance
- **Updating Icons**: The project uses `lucide-react`. Add new icons in `src/components/` as needed.
- **Adjusting Themes**: Global styles and theme colors are managed in `src/index.css` via Tailwind `@layer base` and custom CSS variables.
