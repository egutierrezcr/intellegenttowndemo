# Nosara District · Digital Twin - public demo

An open-data, in-browser **3D digital twin** of the **Nosara district (Guanacaste, Costa Rica)**,
built to support the creation of a **Municipal District Council (CMD)** by the **ADC**.
Bilingual (English default · Spanish toggle). 100% static - runs on GitHub Pages.

*Demostración conceptual de datos abiertos del distrito de Nosara en 3D, en apoyo a la creación
de un Concejo Municipal de Distrito (CMD). Bilingüe EN/ES.*

## What's inside
- **`/`** - Landing: overview + KPIs + a particle **scalability globe** (replicable across LATAM).
- **`/red`** - *Territorial Network*: main communities interconnected over real relief, roads & rivers. Light/dark themes + CMD-hub view.
- **`/visor`** - *3D Terrain Viewer*: hypsometric relief, contour lines (SRTM), IGN boundary, roads, rivers, OSM buildings, toggleable layers, navy & dark themes, compass + elevation legend.
- **`/town`** - *NosaraTown*: a 25-block city model (Kenney CC0 assets) where every institution is **clickable** (opens a service card + link). Includes:
  - 🤖 **AI copilot** ("Ask the twin") - natural-language, client-side, moves the scene.
  - 📡 **Live data** - real weather (Open-Meteo) + clock + simulated IoT sensors.
  - ▦ **Intelligent-city view** - 3D data network with moving vehicle nodes.
  - 🎛️ **What-if simulator** - population growth & water demand sliders.
  - ▶ **Guided tour** (autoplay).

## Run locally
100% static:
```
python -m http.server 8000
# open http://localhost:8000/
```

## Publish (GitHub Pages)
Push to a GitHub repo → **Settings → Pages → Deploy from branch → `main` / root**.
`.nojekyll` is included so all folders are served as-is.

## Data & licenses
Open data only - **no census, no cadastre, no personal data**:
SRTM (public domain), IGN 1:5,000, OpenStreetMap (ODbL), Kenney.nl (CC0).
Code: MIT. See `ATRIBUCIONES.md`.

## Regenerate data (optional)
`prep_demo.py` builds `data/scene.json` from the sources. Not needed to publish -
`scene.json` is already included. (The script is git-ignored; it references a private path.)
