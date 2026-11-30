# EgoAfford project page

Static project page for **EgoAfford: A Dataset and Benchmark for Role-Structured Egocentric Affordance Grounding**.

## Preview locally

From this repository:

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

Open http://127.0.0.1:8765/. There is no build step. The page includes the release links directly; HTTP preview also loads the resource configuration.

The `main` branch contains the current project page. `archive/v1` and the `website-v1` tag retain the previous site; `website-v2` records the v2 development history.

## Update resources

Paper, code, Synthetic data and Sa2VA weights have active links. The HF data and model repositories were verified publicly on November 30, 2026. Keep the URLs in `index.html` and `release-state.json` in sync, including the static HTML fallback. The previous dataset links to the fixed `v1` tag; the current Synthetic release is under `main/v2/`. Additional real-data annotations remain planned as a separate release.

The overview video is embedded directly in `index.html`, with a matching `overview_youtube_id` in `release-state.json`: [Y4DxrAvh8Bw](https://youtu.be/Y4DxrAvh8Bw). Keep both in sync when replacing it. The privacy-enhanced embed loads lazily and includes a direct YouTube link. The three real-robot demos are served locally from `static/videos` and load only on user request.

arXiv v2 has been submitted by the authors; public announcement is still pending. Updating GitHub or Hugging Face does not publish the preprint.

## Manipulation studies

Simulation and real-robot studies remain separate vertical blocks. The simulation block contains the experimental summary and ACT-derived architecture figure; its demonstration-video slot has been removed. The three real-robot clips remain in their own block.

## Attribution

Adapted from the [Nerfies project page](https://github.com/nerfies/nerfies.github.io) under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Existing Simple Icons marks use CC0. Paper figures and videos are author-provided research assets; the template license does not determine the dataset, model, or third-party component licenses.
