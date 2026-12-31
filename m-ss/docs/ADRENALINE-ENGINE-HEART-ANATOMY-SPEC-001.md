# Adrenaline Engine — Human Heart Anatomy Asset Specification

**Document ID:** MSS-ADRENALINE-HEART-ASSET-SPEC-001  
**Product:** M-S.S (adult Mohammad)  
**Status:** Reference specification; visual-development pathway documented; not yet converted to XML or integrated into runtime  
**Intended use:** Source of truth for generating a complete, anatomically plausible 3D human-heart asset and its later XML representation.

## 1. Purpose and scope

Define a single, complete, externally viewed human heart model for use as a visual/technical asset associated with the Adrenaline Engine documentation. This document specifies anatomy, proportions, topology expectations, materials, presentation, and validation constraints. It does not define gameplay behavior, medical simulation, physiological accuracy beyond visible gross anatomy, or an implementation API.

## 2. Coordinate system and orientation

- Use a right-handed coordinate system.
- Define anatomical left/right from the subject's perspective, not the viewer's.
- Superior is +Y, inferior is -Y; anterior is +Z, posterior is -Z.
- The model's long axis runs from the superior great-vessel region toward the inferior apex.
- Present the anterior surface as the default hero view. Keep the anatomical orientation consistent across all views.
- Apply transforms so the heart is centered at the origin, with normalized overall height of 1.0 unit. Preserve realistic proportions rather than forcing symmetry.

## 3. Overall form and proportions

- Model an intact adult human heart with a broad superior base and tapered inferior apex.
- The apex is formed predominantly by the left ventricle and points inferiorly and toward the subject's left.
- The right ventricle contributes substantially to the anterior surface.
- The left ventricle forms the left-sided contour and much of the posterior/inferior mass.
- Atria are smaller superior chambers; ventricles are larger inferior chambers.
- Avoid a perfectly symmetric, geometric, or stylized-valentine silhouette. Use natural anatomical asymmetry and smooth but credible transitions.

## 4. Required anatomical structures

### 4.1 Chambers and external landmarks

Represent the external morphology and visible boundaries of:
- Right atrium, including the superior and inferior vena cava entry regions.
- Left atrium, including pulmonary-vein entry regions where visible from the chosen view.
- Right ventricle and its anterior surface.
- Left ventricle and its stronger muscular contour.
- Interventricular groove/sulcus and atrioventricular (coronary) groove.

The chambers are represented as coherent anatomical masses. Do not expose internal chamber cavities in the default asset.

### 4.2 Great vessels

Include anatomically plausible external geometry for:
- Ascending aorta continuing into the aortic arch, with three major supra-aortic branch origins.
- Pulmonary trunk, bifurcating into right and left pulmonary arteries.
- Superior vena cava.
- Inferior vena cava entry at the inferior/posterior right atrial region.
- Pulmonary veins entering the left atrial region; use a conventional four-vein arrangement unless the art direction explicitly requests otherwise.

Vessels must have believable wall thickness, smooth junctions, and clear separation at branch origins. Avoid intersecting, floating, or abruptly capped vessels.

### 4.3 Coronary vessels

- Include right and left coronary artery origins near the aortic root.
- Show the left main coronary artery dividing into the anterior interventricular branch (LAD) and circumflex branch.
- Show the right coronary artery following the right atrioventricular groove.
- Add secondary branches at restrained, readable density; do not turn the surface into an excessively dense vascular mesh.
- Include major visible cardiac veins only where they improve anatomical readability, with the coronary sinus positioned in the posterior atrioventricular groove.
- Keep arteries and veins visually distinguishable through restrained material/value differences, not exaggerated colors.

## 5. Surface and topology requirements

- The myocardium must read as one continuous, intact organ surface with natural curvature and subtle anatomical relief.
- Use clean, deformation-friendly topology with no non-manifold edges, accidental holes, self-intersections, or disconnected visible fragments.
- Great-vessel junctions must blend cleanly into the base while preserving recognizable vessel boundaries.
- Coronary vessels should sit naturally on or slightly above the epicardial surface and should not visibly penetrate it.
- Avoid unnecessary microgeometry, noisy bumps, sharp spikes, or perfectly smooth plastic surfaces.
- If the asset is split into logical meshes, maintain watertight primary heart geometry and stable naming for each anatomical component.

## 6. Materials and visual treatment

- Myocardium: muted natural deep red / reddish-brown, with subtle roughness and restrained subsurface response.
- Arterial walls: slightly brighter muted red, not saturated neon red.
- Venous structures: subdued blue-violet or desaturated cool tone, kept medically legible without cartoon coloring.
- Surface finish: organic, moist-but-not-wet appearance; avoid mirror gloss.
- Use physically plausible roughness and restrained specular highlights.
- No labels, text, arrows, callouts, logos, blood spray, or surrounding props in the base asset.

## 7. Lighting and presentation

- Use a dark, uncluttered background and focused studio lighting.
- A soft key light should reveal the anterior relief; gentle fill and rim lighting should preserve silhouette separation.
- Avoid lighting that obscures coronary paths or merges vessel colors into the myocardium.
- Deliver a neutral anterior hero view plus optional left-oblique, right-oblique, and posterior inspection views.
- Camera perspective should be mild; avoid wide-angle distortion.

## 8. Explicit exclusions

- No cutaway, cross-section, dissection, exploded view, or exposed internal chambers in the default deliverable.
- No valves, chordae tendineae, papillary muscles, septal interior, or other internal structures visible through an opening.
- No detached heart halves or floating anatomy.
- No labels or educational overlay baked into the geometry or texture.
- Do not imply this is a patient-specific, diagnostic, surgical-planning, or clinically validated model.

## 9. Asset validation checklist

- [ ] Recognizable intact adult human heart silhouette with correct base-to-apex orientation.
- [ ] Anatomical left/right are not mirrored.
- [ ] Right ventricle contributes to the anterior surface; left ventricle forms the apex.
- [ ] Aorta, pulmonary trunk/branches, venae cavae, and pulmonary veins are present and sensibly connected.
- [ ] Coronary origins and major courses are recognizable and do not float or penetrate the myocardium.
- [ ] No visible holes, non-manifold surfaces, self-intersections, or accidental disconnected pieces.
- [ ] Materials remain anatomically restrained and distinguishable under the specified lighting.
- [ ] No forbidden cutaway, labels, or internal anatomy is exposed.
- [ ] Model is centered, consistently oriented, and normalized to the agreed unit scale.

## 10. Visual-development pathway: reference to final image

The target is a convincing anatomical visualization, not a symbolic heart icon or a diagram. Follow this sequence and do not skip directly from a rough SVG silhouette to decorative detail.

### 10.1 Reference and anatomy lock

1. Gather multiple trustworthy anatomical references: an anterior-view atlas/model, anterior-oblique and posterior views, and close references for the aortic root, pulmonary trunk, venae cavae, pulmonary veins, coronary origins, and epicardial grooves.
2. Establish one canonical anatomical orientation. Mark subject-left and subject-right explicitly so the model is not mirrored.
3. Resolve the large forms and vessel relationships against the references before choosing colors, textures, or dramatic lighting.
4. Treat references as anatomical constraints, not as images to trace blindly. Avoid mixing incompatible views or variant anatomies in one asset.

### 10.2 Large-form blockout

1. Start with the complete outer myocardial mass: broad superior base, asymmetrical ventricular body, and tapered inferior apex.
2. Establish the right ventricle as a substantial part of the anterior surface and the left ventricle as the dominant apical mass.
3. Place the atria and auricles as smaller superior structures with natural transitions into the ventricular mass.
4. Check the silhouette in flat clay shading and in grayscale. If the heart is not recognizable without color or vessels, revise the proportions before proceeding.
5. Keep the entire organ intact. Do not use a cutaway, open chamber, detached half, or exposed internal anatomy.

### 10.3 Anatomical construction

1. Build the aorta and arch, three supra-aortic branch origins, pulmonary trunk and bifurcation, venae cavae, and pulmonary veins as continuous, plausibly joined forms.
2. Give vessels credible diameters, wall thickness, curvature, branching angles, and attachment points. Avoid floating tubes, abrupt caps, implausible crossings, and decorative extra branches.
3. Add the right and left coronary origins at the aortic root. Route the right coronary artery through the right atrioventricular groove; route the left main into LAD and circumflex branches.
4. Place secondary coronary branches with restrained density, following the surface relief. Add visible cardiac veins only where anatomically useful.
5. Add epicardial fat selectively around coronary grooves; it must support the anatomy rather than obscure it.

### 10.4 Surface, material, and microdetail

1. Develop the myocardium as organic muscular tissue with broad anatomical planes, subtle fiber direction, and restrained relief. Avoid uniform rubber, plastic, stone, or wax appearance.
2. Use layered shading: broad form gradients first, then soft local color variation, then fine texture and small specular response.
3. Keep myocardium deep reddish-brown; use restrained red variation for arteries and subdued cool violet-blue for veins. Color must not be the only way anatomy is distinguished.
4. Add subtle epicardial membrane, connective tissue, and fat. Keep texture scale appropriate to the final image resolution; avoid coarse noise and repeated procedural patterns.
5. Use physically plausible roughness and subtle subsurface response. The surface may appear naturally moist, but must not look wet, mirror-polished, or coated in gloss.

### 10.5 Lighting, camera, and composition

1. Use a dark, quiet surgical-field-like environment only as a background treatment; the heart remains the sole subject.
2. Place a broad soft key light to reveal the anterior curvature and myocardial relief. Add restrained fill so dark regions retain form, and a subtle rim to separate the silhouette from the background.
3. Avoid flat frontal lighting, harsh clipping, excessive bloom, colored theatrical lights, and shadows that hide coronary paths.
4. Use a mild anterior-oblique camera as the hero view, with enough frontal visibility to read the anterior interventricular groove. Keep perspective natural and avoid wide-angle distortion.
5. Keep the complete heart and relevant great-vessel origins inside the frame. Do not crop the apex or vessel roots.
6. Remove all labels, UI controls, arrows, captions, explanatory graphics, extra organs, instruments, and unrelated props from the final image.

### 10.6 Rendering strategy and format choice

- Preferred route for photorealism: construct a true 3D asset with coherent primary geometry, separate anatomical vessel meshes, high-quality material shading, controlled lighting, and a physically based renderer.
- A 2D painting or raster render may be used for a fixed hero image, provided it follows the locked anatomy and retains convincing volume, tissue response, and vessel attachment.
- SVG is appropriate for scalable vector illustration, simplified overlays, or a deliberately stylized asset. It is not, by itself, a reliable route to photorealistic organic anatomy. Gradients, filters, and procedural noise must not be mistaken for real anatomical form or true 3D volume.
- If only SVG/HTML is available, treat the result as a vector approximation and disclose that limitation in development notes; do not label it photorealistic.
- Keep source geometry, materials, lighting/render settings, and final presentation as separate editable stages where the chosen toolchain allows.

### 10.7 Iteration and quality gates

Review the image in this order; fix the earliest failing stage before adding detail:
1. Silhouette and overall proportions.
2. Anatomical orientation and chamber mass relationships.
3. Great-vessel attachment, branching, and scale.
4. Coronary origins, courses, and surface integration.
5. Three-dimensional volume and lighting readability.
6. Tissue material, color variation, and microtexture.
7. Clean composition and removal of unwanted elements.

Final acceptance requires:
- [ ] It reads immediately as a complete adult human heart, not a heart symbol.
- [ ] Major anatomical masses and vessels agree with the canonical reference views.
- [ ] The myocardium has convincing volume and organic tissue character at both full-frame and close inspection.
- [ ] Coronary vessels follow plausible surface grooves and remain attached to the organ.
- [ ] No vessel is floating, abruptly capped, or implausibly intersecting another structure.
- [ ] The heart remains recognizable in grayscale and under neutral lighting.
- [ ] No labels, controls, props, cutaways, or unrelated structures remain.
- [ ] The chosen output medium is described honestly: vector illustration, 2D render, or 3D photorealistic render.

## 11. XML conversion contract

This Markdown document is the human-readable source specification. When converting it to XML:
- Preserve every required anatomical structure, exclusion, coordinate convention, and validation criterion.
- Use stable element identifiers and explicit units/coordinate metadata.
- Represent repeated vessel branches as collections rather than ambiguous free text.
- Distinguish required structures from optional presentation details.
- Keep visual/material settings separate from anatomical structure definitions.
- Do not invent gameplay hooks, engine APIs, asset paths, or runtime bindings that are not defined by an approved Adrenaline Engine contract.
- Validate the resulting XML for well-formedness and required-field completeness.

## 12. Provenance and implementation status

This document records the requested heart-model specification and the visual-development pathway for future Adrenaline Engine asset/XML work. It does not claim that a true 3D model has been generated, that XML has been authored, or that the asset has been integrated or tested in M-S.S.

## 12. Pixel-art Adrenaline display asset relationship

The supplied pixel-art heart and its red SVG turntable are a separate art-direction asset, not a replacement for the complete external-anatomy model specified above.

- Canonical pixel-art display: `assets/adrenaline-heart-pixel-red.svg`.
- Minimal preview: `assets/adrenaline-heart-120f.html`.
- 120-state animation plan: `m-ss/docs/ADRENALINE-HEART-120F-IMPLEMENTATION-PLAN-001.md`.
- Vector trace record: `m-ss/docs/ADRENALINE-HEART-PIXEL-TRACE-001.md`.

The pixel-art asset preserves the uploaded illustration's upright silhouette and block-color style. Its 2D yaw/mirroring technique is an animation illusion and must not be interpreted as complete posterior anatomy, chamber topology, or a medically accurate 3D heart. The anatomical model defined in this specification remains a distinct future asset and must be authored and validated independently.
