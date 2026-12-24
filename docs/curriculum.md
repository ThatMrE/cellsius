# Cellsius Synbio Curriculum Design

*Project-based synthetic biology learning path for Biopunk Lab's "Cellsius" community-biolab education brand.*

This document synthesizes **HTGAA** (MIT "How To Grow Almost Anything"), **iGEM**, **BioBuilder**, **The ODIN**, **Genspace**, and the **CSHL DNA Learning Center** into a tiered, project-based curriculum. It is written to map directly onto the Cellsius skill tree and shop (module cards → kits). A companion document, [`stocking-plan.md`](stocking-plan.md), covers the equipment/reagent bill of materials.

---

## Part 1 — What the leading programs actually do

### 1.1 HTGAA — "How To Grow (Almost) Anything" (MIT Media Lab / academany.org)
HTGAA is the synbio sibling of "How To Make Almost Anything." It is a ~14-week graduate-level course (MAS.885) run through MIT with global "nodes" that run recitations locally, and a non-credit "Committed Listener" track with a Certificate of Completion. **Weekly rhythm:** Tuesday lecture → Wednesday recitation → Thursday/Friday wet lab. **Grading (credit):** ~33% attendance/participation, ~33% weekly assignments, ~34% final project.

**Actual Spring 2026 week-by-week (from the official syllabus):**

| Wk | Lecture topic | Hands-on lab |
|----|--------------|--------------|
| 1 | Principles & Practices (ethics, safety) | Pipetting & dilutions |
| 2 | DNA Read, Write & Edit | DNA "gel art" — restriction digests + gel electrophoresis — Benchling + Twist DNA-synthesis intro |
| 3 | Lab automation | "Opentrons art" — write Python to drive a liquid-handling robot |
| 4 | Protein Design I | Protein folding — ML tools (ESM2, ESMFold, ProteinMPNN) |
| 5 | Protein Design II | Peptide binder design (PepMLM, AlphaFold3) — phage therapy recitation |
| 6 | Genetic Circuits I: Assembly | PCR + **Gibson Assembly** |
| 7 | Genetic Circuits II: Neuromorphic circuits | Neuromorphic circuits / biomaterials |
| 9 | Cell-Free Systems | Cell-free expression |
| 10 | Advanced Imaging & Measurement | Mass spectrometry |
| 11 | Bioproduction & Cloud Labs | Cloud lab run |
| 12 | Building Genomes | Bioproduction |
| 13 | AI, SynBio & Scaling Health | Final project |
| 14 | Bio Design & Bio Fabrication | Final project |

**Key structural lessons for Cellsius:** (a) it opens with ethics/safety + pipetting *before* any molecular work — (b) it is organized into three macro-modules — **synbio bootcamp → biofabrication/imaging → genome engineering** — (c) it threads one running assignment (DNA design → order → build) across weeks — (d) students submit a final-project idea by Week 3 and build it across the whole term. HTGAA is too advanced/compute-heavy to copy wholesale for absolute beginners, but its *arc* (safety → read/write DNA → assemble circuits → design → independent build) is the right spine.

### 1.2 iGEM — the Design-Build-Test project model + a parts registry
iGEM is a team competition where students **design, build, and test** biological systems from standardized, reusable parts (promoters, RBSs, terminators, reporters, backbones) drawn from the **Registry of Standard Biological Parts** (20,000+ parts). The "Get and Give" ethos: receive existing parts, characterize and contribute new ones. Teams pick a project under a yearly **track**, model in-silico to de-risk the wet-lab build, and deliver a wiki + poster + presentation + new registry parts. Medals reward **Human Practices** (ethics/engagement), **Measurement**, and documentation — not just the science.

**Lessons for Cellsius:** the **DBT cycle + standardized parts + public documentation + ethics** is the ideal capstone format. A "Cellsius parts shelf" (a curated local mini-registry of vetted plasmids/parts students reuse) is a cheap, powerful idea borrowed directly from here.

### 1.3 BioBuilder — modular, problem-framed teaching labs
BioBuilder (Natalie Kuldell, from her MIT course) packages research questions as self-contained, narrative-framed lab modules, widely used in high schools and intro college. Canonical labs: **Eau That Smell** (make *E. coli* smell like bananas — generate a growth curve), **What a Colorful World** (pigment bacteria), **iTune Device** (how parts tune a device's output), **Golden Bread** (engineer yeast toward β-carotene — transformation + PCR), **Picture This / Guiding Light** (quantitative fluorescence). It explicitly teaches **biosafety, bioethics, and the GMO-food debate** alongside the bench work.

**Lessons for Cellsius:** every module should be framed as a *story/problem* ("make bacteria smell like bananas"), not a technique list — pair a "build" lab with a "measure" lab — teach parts-based *tuning* early so students see biology as engineerable.

### 1.4 The ODIN — kit-based, at-home progression
The ODIN sells a deliberately sequenced kit ladder: **Glowing bacteria (GFP into E. coli)** → **Bacterial CRISPR kit** (real Cas9 + gRNA edits *rpsL* so DH5α survive on streptomycin) → **Bioengineering 101 lab kit & course**, plus fluorescent-yeast kits. All use non-pathogenic strains and reusable hardware.

**Lessons for Cellsius:** GFP-transformation is the proven, high-delight "first win" — a *real* CRISPR edit on a selectable marker (streptomycin survival) is a concrete, safe, verifiable CRISPR project — kit-reusable hardware keeps per-student cost down.

### 1.5 Genspace — community-lab intensives with explicit prerequisites
Genspace (NYC community lab) structures its catalog as a **gateway course → intensives**: **Biohacker Boot Camp** (DNA purification, PCR, gel electrophoresis, bacterial transformation, plus building DIY lab equipment), then **Biotech Crash Course**, then intensives (CRISPR, Synthetic Biology, Microbiome). Advanced classes are gated behind the intro — a clean prerequisite model for a skill tree. DIY-equipment building is a beloved, on-brand ("biopunk") differentiator.

### 1.6 CSHL DNA Learning Center — "your own DNA" + barcoding
DNALC runs multi-session labs: **extract DNA** (plant tissue, foods, or your own cheek cells), **PCR-amplify** a region, **gel-confirm**, then **sequence + bioinformatics** to identify a species (**DNA barcoding**). "Run your own DNA on a gel" and "barcode a mystery sample" are two of the most engaging beginner→intermediate projects in all of biology education, teaching extraction → PCR → gel → sequence → bioinformatics as one connected arc.

**Cross-program consensus arc:** safety/sterile first → see & grow cells → read DNA (extract/PCR/gel) → write DNA (transform/plasmids/reporters) → assemble & tune (cloning/circuits) → edit (CRISPR) → apply (biosensors, yeast, plants) → independent Design-Build-Test capstone.

---

## Part 2 — The Cellsius curriculum (3 tiers, 12 modules)

Each module = one concrete project with a shippable outcome. Existing Cellsius skill-tree nodes are **bolded** where a module delivers them.

### TIER 1 — FOUNDATIONS *("Spore")* — absolute beginner, no prerequisites to enter
*Goal: be safe, sterile, and able to grow, see, and measure living cells.*

| # | Module | Hands-on project / outcome | Core skills | Prereqs | Key materials |
|---|--------|---------------------------|-------------|---------|---------------|
| 1 | **Sterile Technique & the Living Lab** | Pour agar plates, streak an environmental swab for single colonies, keep a contamination-free culture a week | **Sterile technique**, aseptic handling, media prep, **culturing microbes**, safety & bioethics intro | none (gateway) | LB/agar, plates, loops, bead sterilizer, incubator |
| 2 | **Seeing Cells: Microscopy** | Gram-stain and image bacteria from yogurt/pond water — produce an annotated micrograph | **Using a microscope**, wet mounts & staining, cell morphology, scale | 1 | compound scope, stains, slides |
| 3 | **Growing & Counting Microbes** | Build an OD₆₀₀ growth curve and a CFU count via serial dilutions — model doubling time | Quantitative culturing, micropipetting & dilutions, spectrophotometry, data plotting | 1 | pipettes, cuvettes/photometer |

### TIER 2 — MOLECULAR ENGINEERING *("Vector")* — core recombinant DNA
*Goal: read DNA, move genes into cells, and design/build simple constructs.*

| # | Module | Hands-on project / outcome | Core skills | Prereqs | Key materials |
|---|--------|---------------------------|-------------|---------|---------------|
| 4 | **Extract & Run Your Own DNA on a Gel** | Extract DNA (strawberry → your own cheek cells), run it on an agarose gel | DNA extraction, **gel electrophoresis**, intro **PCR**, DNA handling | 1, 3 | extraction buffers, gel rig, stain, mini-PCR |
| 5 | **Glow: Transformation & Fluorescent Proteins** | Transform *E. coli* with a **GFP plasmid**, plate on selection, confirm glow vs. a control | **Bacterial transformation**, **fluorescent proteins**, antibiotic selection, controls | 1, 3 | competent cells, GFP plasmid, antibiotic, blue light |
| 6 | **Plasmids & Cloning: Build a Construct** | Design a plasmid in Benchling, swap a reporter by restriction/ligation **or Gibson Assembly** — verify by colony PCR | **Working with plasmids**, restriction digest, ligation & **Gibson/Golden-Gate**, in-silico design, parts thinking | 4, 5 | restriction enzymes, ligase/Gibson mix, Benchling |
| 7 | **PCR & DNA Barcoding: ID a Mystery Sample** | Design primers, barcode an unknown sample, sequence it, identify the species via BLAST | Primer design, **PCR** optimization, DNA barcoding, intro bioinformatics | 4 | primers, PCR reagents, Sanger seq (send-out) |

### TIER 3 — APPLIED SYNBIO & INDEPENDENT WORK *("Chassis")* — edit, apply, create
*Goal: edit genomes, engineer behavior, work beyond E. coli, and run your own project.*

| # | Module | Hands-on project / outcome | Core skills | Prereqs | Key materials |
|---|--------|---------------------------|-------------|---------|---------------|
| 8 | **CRISPR Gene Editing** | A real Cas9 edit in *E. coli* (ODIN-style *rpsL* → streptomycin survival) — select and verify | **CRISPR**/Cas9, guide-RNA design, HDR template, selection, editing ethics | 5, 6 | Cas9 + gRNA, template oligo, strep plates |
| 9 | **Build a Biosensor / Genetic Circuit** | Engineer a cell that reports an input (inducible promoter + reporter) — characterize dose-response | Genetic circuits, promoter/RBS **part tuning**, inducible systems, quantitative characterization | 6 (8 helpful) | inducible-promoter parts, inducers, plate reader |
| 10 | **Beyond E. coli: Yeast & Protein Expression** | Transform yeast to produce pigment/fluorescence or a protein ("Golden Bread"–style) — optional ML protein-design taster | Yeast transformation, eukaryotic expression, intro protein design | 5, 6 | yeast strain, selectable plasmid, lithium-acetate kit |
| 11 | **Plant Engineering** | *Agrobacterium*-mediated transformation of a model plant, with sterile tissue culture | **Plant engineering**, tissue culture, *Agrobacterium* transformation, reporter assays | 5, 6 | Agrobacterium, plant explants, hormones, reporter |
| 12 | **Capstone: Design-Build-Test Independent Project** | iGEM-style project: proposal → design → build → test → document on a "Cellsius wiki" → showcase | Full DBT cycle, scoping, documentation, biosafety/Human-Practices, communication | Tier 2 + ≥1 of {8,9,10,11} | student-dependent — draws on "parts shelf" |

*Optional / elective nodes (non-gating):* **DIY Lab Hardware** (build an incubator/centrifuge/gel box — Genspace-style, very on-brand) — **Cell-Free Systems** (expression with no live cells, great for low-biosafety settings) — **Bioinformatics Deep-Dive** (sequence analysis, plasmid annotation).

---

## Part 3 — Skill-tree mapping

```
TIER 1 — FOUNDATIONS (Spore)
  [1 Sterile Technique]───┬──────────────┬───────────────┐
        │                 │              │               │
  [2 Microscope]    [3 Grow & Count]     │               │
                          │              │               │
TIER 2 — MOLECULAR (Vector)             │               │
        ┌─────────────────┴───┐         │               │
  [4 DNA on a Gel]        [5 Transform + GFP]            │
        │     │                │   │                     │
        │     └────┬───────────┘   │                     │
        │          ▼               │                     │
   [7 PCR &    [6 Plasmids &       │                     │
    Barcoding]  Cloning]           │                     │
                  │   │   │        │                     │
TIER 3 — APPLIED SYNBIO (Chassis)  │                     │
          ┌───────┼───┼────────────┤                     │
          ▼       ▼   ▼            ▼                      ▼
     [8 CRISPR][9 Bio-  [10 Yeast/  [11 Plant   (electives:
               sensor]   Protein]    Eng.]       DIY Hardware,
          │       │       │           │          Cell-Free,
          └───────┴───┬───┴───────────┘          Bioinformatics)
                      ▼
            [12 CAPSTONE: Design-Build-Test]
```

**Node coverage (existing Cellsius nodes):** sterile technique → M1 · culturing microbes → M1/M3 · microscope → M2 · PCR & gel → M4/M7 · bacterial transformation → M5 · fluorescent proteins → M5 · working with plasmids → M6 · CRISPR → M8 · plant engineering → M11. **Extensions added:** growth-curve/quantitation, DNA extraction, DNA barcoding + bioinformatics, Gibson/Golden-Gate & parts-based design, biosensors/circuits, yeast & eukaryotic expression, intro protein design, DIY hardware, cell-free systems, and a full DBT capstone with ethics/Human-Practices.

---

## Part 4 — Design principles baked in
1. **Safety & ethics first, then pipetting** (HTGAA Wk1, BioBuilder/Genspace intros): M1 is a mandatory gateway that unlocks the tree.
2. **Every module is a story/problem, not a technique** (BioBuilder framing).
3. **One high-delight first win** — GFP transformation (The ODIN, BioBuilder) as the Tier-2 hook.
4. **Pair "build" with "measure"** — growth curves and fluorescence quantitation.
5. **Standardized reusable parts + public documentation** — a local "Cellsius parts shelf" + student wiki (iGEM).
6. **Hard prerequisites gating advanced work** — Genspace's boot-camp-unlocks-intensives, expressed as the skill tree.
7. **Capstone = iGEM-style Design-Build-Test** with Human Practices/ethics graded, not an afterthought.
8. **Cost-aware & biopunk-authentic** — reusable hardware, optional DIY-equipment node, cell-free elective.

---

## Sources
- HTGAA Spring 2026 syllabus — pages.htgaa.org/2026a, 2026a.htgaa.org
- HTGAA archive — fab.cba.mit.edu, media.mit.edu/courses/mas-s63
- iGEM — old.igem.org/About, parts.igem.org
- BioBuilder — blog.addgene.org/a-deep-dive-into-biobuilder, news.mit.edu/2015, knowledge.carolina.com/our-brands/biobuilder
- The ODIN — the-odin.com (colorbacteria, bacterial-crispr, bioe101)
- Genspace — genspace.org/classes, genspace.org/frequently-asked-questions
- CSHL DNA Learning Center — dnalc.cshl.edu, dnalc.org, cshl.edu (DNA barcoding)

*Note: module details are drawn from the public vendor/educator pages cited and are safe to adapt — confirm exact kit contents against the live pages before publishing specifics.*
