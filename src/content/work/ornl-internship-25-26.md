---
company: "Oak Ridge National Laboratory"
role: "Research Intern"
location: "Knoxville, TN, USA"
impact: "Made direct polygon extraction practical at high resolution — ~14× faster inference, ~10× lower memory."
tags: ["GeoAI", "remote sensing", "polygon extraction", "transformers"]
start: "2025-09"
end: "2026-03"
backgroundImage: "/images/ornl.png"
links:
  company: "https://ornl.gov"
  # repo: "https://github.com/"
---
Seven months with ORNL's GeoAI group on the engineering problem underneath
large-scale mapping: turning satellite imagery into clean building and road
polygons, across regions large enough to be useful.

Methods that predict polygons directly work well on small tiles with modest
vertex budgets, and break down past that. The bottleneck is vertex matching —
deciding which vertex connects to which is posed as a permutation over the full
vertex budget, so compute and memory grow quadratically. Covering more ground
means larger tiles, larger tiles mean denser scenes and more vertices, and the
cost grows with the square of that increase. In practice this forces production
pipelines to grind through many small, redundant tiles.

I redesigned that stage. Instead of matching over the full budget, the model
scores connectivity only across the vertices actually present in each batch, and
stops autoregressive decoding when the sequence ends rather than running to a
fixed length. The result is roughly 14× faster inference at the same
architecture while carrying nearly twice the vertex budget, with memory that
stays almost flat as the budget grows — making 512×512 tiles at up to 1200
vertices per image feasible on a single GPU, a setting where the prior approach
requires an estimated 278 GiB and simply does not run.

- Built and deployed an end-to-end pipeline for building and road footprint
  extraction from satellite imagery, running ~14× faster than the prior state of
  the art at matched architecture and a higher vertex budget
- Redesigned the polygon connectivity module to match over valid vertices per
  batch rather than a fixed budget, reducing permutation cost from O(N²) to
  O(K²ₘₐₓ)
- Cut inference memory by roughly an order of magnitude, making high-resolution
  tiles and dense scenes feasible where they previously were not
- Added a Fourier-feature coordinate embedding that improved boundary and
  topology accuracy at no additional matching cost
- Trained and evaluated across Orbital-Net, INRIA, SpaceNet-2, and Massachusetts
  Roads