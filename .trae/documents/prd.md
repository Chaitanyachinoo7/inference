# Product Requirements Document (PRD) - AI Inference Visualizer

## 1. Product Overview
An interactive educational platform designed to demystify AI inference through playful metaphors, interactive playgrounds, and vivid step-by-step visualizations. The goal is to make complex neural network concepts accessible and engaging for learners.

## 2. Core Features

### 2.1 User Roles
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| Learner | None (Public Access) | Explore metaphors, use playground, view step-by-step guides |

### 2.2 Feature Modules
1. **Vivid Metaphors Gallery**: Interactive cards/sections explaining weights, biases, and activation functions using relatable analogies (Detective, Chef, Conductor).
2. **Inference Playground**: A sandbox where users can select models, adjust sampling parameters (Temperature, Top-K), and see live processing visualizations.
3. **Step-by-Step Walkthrough**: A guided journey through the inference process for image classification, from pixel input to final prediction.

### 2.3 Page Details
| Page Name | Module Name | Feature Description |
|-----------|-------------|---------------------|
| Home | Hero Section | Engaging introduction with an animated "Inference in a Nutshell" summary. |
| Home | Metaphors | Interactive section with 3D/hover effects for each AI concept metaphor. |
| Home | Playground | Real-time parameter control panel with dynamic visualization of probability distributions. |
| Home | Breakdown | A vertical or horizontal step-by-step visualizer for image classification. |

## 3. Core Process
1. **User enters the platform**: Greets with a playful animation.
2. **Exploration**: User scrolls through metaphors or clicks a direct link to the playground.
3. **Interaction**: User changes "Temperature" in the playground and observes how the "Model's confidence" (visualization) becomes more or less focused.
4. **Learning**: User follows the step-by-step guide to see how an image of a "Cat" is processed layer-by-layer.

```mermaid
graph TD
    "User Arrival" --> "Concept Metaphors"
    "User Arrival" --> "Interactive Playground"
    "Interactive Playground" --> "Adjust Parameters"
    "Adjust Parameters" --> "Visualize Result"
    "Concept Metaphors" --> "Deep Dive Breakdown"
```

## 4. User Interface Design

### 4.1 Design Style
- **Primary Colors**: Vibrant Indigo (#6366f1) and Electric Pink (#ec4899).
- **Secondary Colors**: Soft Zinc (#27272a) for dark mode elements.
- **Button Style**: Glassmorphism with subtle 3D hover lifting.
- **Font**: 'Outfit' for headings (playful/modern), 'Inter' for body.
- **Icon Style**: Lucide icons with custom gradients.

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Home | Hero | Large typography, staggered entrance animations, floating AI-themed shapes. |
| Home | Playground | Floating control cards, animated bar charts, real-time code/math snippets. |

### 4.3 Responsiveness
- Desktop-first with optimized touch targets for tablets.
- Collapsible sidebar for mobile playground controls.
