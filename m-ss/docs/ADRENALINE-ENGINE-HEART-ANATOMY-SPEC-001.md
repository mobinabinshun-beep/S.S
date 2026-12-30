# Adrenaline Engine — Human Heart Anatomy Asset Specification

**Document ID:** MSS-ADRENALINE-HEART-ASSET-SPEC-001  
**Product:** M-S.S (adult Mohammad)  
**Status:** Reference specification; not yet converted to XML or integrated into runtime  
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

## 10. XML conversion contract

This Markdown document is the human-readable source specification. When converting it to XML:
- Preserve every required anatomical structure, exclusion, coordinate convention, and validation criterion.
- Use stable element identifiers and explicit units/coordinate metadata.
- Represent repeated vessel branches as collections rather than ambiguous free text.
- Distinguish required structures from optional presentation details.
- Keep visual/material settings separate from anatomical structure definitions.
- Do not invent gameplay hooks, engine APIs, asset paths, or runtime bindings that are not defined by an approved Adrenaline Engine contract.
- Validate the resulting XML for well-formedness and required-field completeness before integration.

## 11. Provenance and implementation status

This document records the requested heart-model specification for future Adrenaline Engine asset/XML work. It does not claim that a 3D model has been generated, that XML has been authored, or that the asset has been integrated or tested in M-S.S.
