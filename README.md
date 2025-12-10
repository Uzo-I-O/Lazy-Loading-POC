# Lazy Loading POC

A demonstration project showcasing React Lazy Loading (Dynamic Imports) where components are loaded only when referenced in a JSON configuration file.

## Features

- 🔄 Dynamic component loading using React's `lazy()` and `Suspense`
- 📋 JSON-based layout configuration
- ⚡ Components load on-demand (check Network tab!)
- 🎨 Modern, clean UI

## Project Structure

```
lazyloadingPOC/
├── src/
│   ├── components/
│   │   ├── LazyComponent.jsx    # Dynamic loader component
│   │   ├── ReportChart.jsx      # Example component 1
│   │   └── UserGoals.jsx        # Example component 2
│   ├── layout.json              # Layout configuration
│   ├── App.jsx                  # Main app component
│   ├── App.css                  # Styles
│   └── main.jsx                 # Entry point
├── index.html
├── vite.config.js
└── package.json
```

## Key Components

### LazyComponent

The dynamic loader that uses React's `lazy()` to load components on-demand:

```jsx
const LazyComponent = ({ component, props }) => {
  const Comp = lazy(() => import(`./${component}.jsx`));
  return (
    <Suspense fallback={<div>Loading…</div>}>
      <Comp {...props} />
    </Suspense>
  );
};
```

### Layout JSON

Configuration file that defines which components to load:

```json
{
  "layout": [
    { "component": "ReportChart" },
    { "component": "UserGoals" }
  ]
}
```

### Renderer

The App component reads the JSON and renders components dynamically:

```jsx
{layout.layout.map((item, index) => (
  <LazyComponent 
    key={index}
    component={item.component} 
    props={item.props || {}}
  />
))}
```

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

4. Open DevTools Network tab to see components loading on-demand!

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## How It Works

1. The `App` component loads `layout.json` which defines which components to render
2. For each item in the layout, `LazyComponent` is used
3. `LazyComponent` uses React's `lazy()` to dynamically import the component only when needed
4. `Suspense` shows a loading fallback while the component is being loaded
5. Once loaded, the component renders with any props specified in the JSON

## Adding New Components

1. Create a new component in `src/components/YourComponent.jsx`
2. Add it to `layout.json`:
```json
{
  "layout": [
    { "component": "ReportChart" },
    { "component": "UserGoals" },
    { "component": "YourComponent", "props": { "customProp": "value" } }
  ]
}
```

That's it! The component will be lazy loaded automatically.

