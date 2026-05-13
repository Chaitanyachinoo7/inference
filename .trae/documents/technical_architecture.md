# Technical Architecture - AI Inference Visualizer

## 1. Architecture Design
The application is a single-page application (SPA) built with modern frontend technologies to ensure smooth animations and high interactivity.

```mermaid
graph TD
    "User Browser" -- "Interacts" --> "React UI (Vite)"
    "React UI (Vite)" -- "State Management" --> "Zustand"
    "React UI (Vite)" -- "Animations" --> "Framer Motion"
    "React UI (Vite)" -- "Styling" --> "Tailwind CSS"
```

## 2. Technology Description
- **Frontend Framework**: React 19 (as per package.json)
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 4.0
- **Animations**: Framer Motion (motion)
- **State Management**: Zustand
- **Icons**: Lucide React
- **Typography**: Google Fonts (Outfit & Inter)

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Main landing page containing all sections (Metaphors, Playground, Breakdown) |

## 4. Key Components
- **`MetaphorCard`**: Reusable component for displaying AI concept metaphors with hover animations.
- **`PlaygroundCanvas`**: Main interactive area for parameter experimentation.
- **`StepVisualizer`**: Multi-stage component for the image classification walkthrough.
- **`ParameterSlider`**: Custom-styled slider for Temperature and Top-K controls.

## 5. State Model (Zustand)
```typescript
interface PlaygroundState {
  model: string;
  temperature: number;
  topK: number;
  input: string;
  isProcessing: boolean;
  setModel: (model: string) => void;
  setParams: (temp: number, topK: number) => void;
}
```

## 6. Implementation Strategy
- **Phase 1**: Layout and Typography setup.
- **Phase 2**: Metaphor Gallery implementation with Framer Motion.
- **Phase 3**: Interactive Playground logic and visualization.
- **Phase 4**: Step-by-step breakdown animation sequence.
- **Phase 5**: Final polish and responsiveness checks.
