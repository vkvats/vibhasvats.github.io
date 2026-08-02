---
company: "Oak Ridge National Laboratory"
role: "Research Intern"
location: "Knoxville, TN, USA"
impact: "Summer research that became a SIGSPATIAL '25 paper on diffusion-based land-cover forecasting."
start: "2024-05"
end: "2024-08"
backgroundImage: "/images/ornl.png"
tags: ["vision", "systems", "GeoAI"]
links:
  company: "https://ornl.gov"
  # repo: "https://github.com/"
---
Twelve weeks with ORNL's GeoAI group on a question sitting between generative
modeling and Earth science: can a diffusion model forecast how land cover
changes over decades?

Most land-use and land-cover forecasting treats the problem as pixel-wise
classification or simulation. We asked whether denoising diffusion --- normally
used to generate images --- could instead generate plausible futures, conditioned
on what a place looked like before and on auxiliary information about it. The
target was imperviousness: the paved, built-up fraction of the landscape, which
serves as a direct proxy for urban growth and feeds into flood risk, heat
exposure, and infrastructure planning.

The summer ended with a model trained across the continental United States on
the National Land Cover Database. The work became a SIGSPATIAL '25 paper.

- Developed a conditional denoising diffusion model to forecast decadal
  land-cover imperviousness change across the continental US
- Designed a multi-branch conditional normalization scheme, allowing the model
  to condition on historical land cover and auxiliary covariates simultaneously
- Trained at scale on distributed GPU clusters (8×A100) using the National Land
  Cover Database
- Collaborated with a multidisciplinary team spanning geography, urban science,
  and machine learning