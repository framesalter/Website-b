// Keep the anatomy artwork in images/ and set its relative path here.
const anatomyImage = {
  path: "images/mainbody.png",
  alt: "Illustration of the human nervous system."
};

// Edit these summaries and facts directly; coordinates are percentages of the image area.
// Add another object here to add a hotspot. Keep each id unique.
const centralNervousSystemAreas = [
  {
    id: "brain",
    name: "Brain",
    division: "CENTRAL NERVOUS SYSTEM",
    x: 50,
    y: 10,
    summary: "The brain receives and integrates information, then helps coordinate sensation, movement, thought, and many body functions.",
    keyFact: "Different brain regions have specialized roles and work together as a connected system."
  },
  {
    id: "spinal-cord",
    name: "Spinal cord",
    division: "CENTRAL NERVOUS SYSTEM",
    x: 50,
    y: 35,
    summary: "The spinal cord carries information between the brain and much of the body.",
    keyFact: "Some reflex responses can be coordinated by circuits in the spinal cord."
  }
];

// Edit these brain-region summaries and image coordinates to add or reposition hotspots.
const brainAreas = [
  {
    id: "cerebrum",
    name: "Cerebrum",
    division: "MAJOR BRAIN REGION",
    x: 48,
    y: 31,
    summary: "The largest part of the brain supports conscious thought, memory, language, perception, and voluntary movement.",
    keyFact: "Its folded outer layer, the cerebral cortex, contains much of the brain's higher-level processing."
  },
  {
    id: "frontal-lobe",
    name: "Frontal lobe",
    division: "CEREBRUM",
    x: 20,
    y: 37,
    summary: "The frontal lobe contributes to planning, decision-making, personality, speech production, and voluntary movement.",
    keyFact: "The primary motor cortex, which helps control voluntary movement, is in the frontal lobe."
  },
  {
    id: "parietal-lobe",
    name: "Parietal lobe",
    division: "CEREBRUM",
    x: 45,
    y: 15,
    summary: "The parietal lobe processes touch and other body sensations and helps with spatial awareness.",
    keyFact: "The primary somatosensory cortex maps incoming sensations from the body."
  },
  {
    id: "temporal-lobe",
    name: "Temporal lobe",
    division: "CEREBRUM",
    x: 47,
    y: 46,
    summary: "The temporal lobe is important for hearing, memory, and understanding language.",
    keyFact: "The hippocampus, which helps form new memories, lies in the medial temporal lobe."
  },
  {
    id: "occipital-lobe",
    name: "Occipital lobe",
    division: "CEREBRUM",
    x: 81,
    y: 31,
    summary: "The occipital lobe is the brain's main region for processing visual information.",
    keyFact: "The primary visual cortex is located in the occipital lobe."
  },
  {
    id: "diencephalon",
    name: "Diencephalon",
    division: "CENTRAL BRAIN STRUCTURE",
    x: 61,
    y: 53,
    summary: "The diencephalon includes the thalamus and hypothalamus, which help relay information and regulate internal body conditions.",
    keyFact: "The hypothalamus links the nervous and endocrine systems and helps maintain homeostasis."
  },
  {
    id: "cerebellum",
    name: "Cerebellum",
    division: "HINDBRAIN",
    x: 83,
    y: 67,
    summary: "The cerebellum helps coordinate balance, posture, timing, and precise movement.",
    keyFact: "It uses sensory feedback to fine-tune movements as they happen."
  },
  {
    id: "brainstem",
    name: "Brainstem",
    division: "CENTRAL NERVOUS SYSTEM",
    x: 58,
    y: 83,
    summary: "The brainstem connects the brain to the spinal cord and helps regulate breathing, heart rate, blood pressure, and alertness.",
    keyFact: "Its main parts are the midbrain, pons, and medulla oblongata."
  }
];

// Edit these spinal-cord structure summaries and image coordinates to reposition hotspots.
const spinalCordAreas = [
  {
    id: "spinal-gray-matter",
    name: "Gray matter",
    division: "SPINAL CORD",
    x: 50,
    y: 38,
    summary: "The butterfly-shaped center contains neuron cell bodies and circuits that process sensory input and help produce motor output.",
    keyFact: "Its dorsal and ventral horns have different roles, and the central canal runs through its center."
  },
  {
    id: "spinal-white-matter",
    name: "White matter",
    division: "SPINAL CORD",
    x: 34,
    y: 42,
    summary: "White matter surrounds the gray matter and contains bundles of nerve fibers that carry signals along the cord.",
    keyFact: "Ascending pathways carry sensory information toward the brain; descending pathways carry commands from it."
  },
  {
    id: "dorsal-root",
    name: "Dorsal root",
    division: "SENSORY PATHWAY",
    x: 82,
    y: 36,
    summary: "The dorsal root carries sensory signals from the body into the spinal cord.",
    keyFact: "Sensory neuron cell bodies are grouped in the dorsal root ganglion."
  },
  {
    id: "dorsal-root-ganglion",
    name: "Dorsal root ganglion",
    division: "SENSORY PATHWAY",
    x: 25,
    y: 32,
    summary: "This swelling on the dorsal root contains the cell bodies of sensory neurons.",
    keyFact: "Its sensory neurons carry information such as touch, pain, and temperature toward the CNS."
  },
  {
    id: "ventral-root",
    name: "Ventral root",
    division: "MOTOR PATHWAY",
    x: 82,
    y: 60,
    summary: "The ventral root carries motor signals away from the spinal cord to muscles and other targets.",
    keyFact: "It joins the dorsal root to form a spinal nerve."
  },
  {
    id: "spinal-nerve",
    name: "Spinal nerve",
    division: "MIXED NERVE",
    x: 9,
    y: 55,
    summary: "A spinal nerve connects the spinal cord with the body and carries both sensory and motor fibers.",
    keyFact: "It forms where the sensory dorsal root and motor ventral root join."
  }
];

const panel = document.querySelector("#infographic-panel");
const artwork = document.querySelector("#anatomy-artwork");
const hotspotLayer = document.querySelector("#hotspot-layer");
const brainHotspotLayer = document.querySelector("#brain-hotspot-layer");
const spinalHotspotLayer = document.querySelector("#spinal-hotspot-layer");
const anatomyStage = document.querySelector("#anatomy-stage");
const popover = document.querySelector("#area-popover");
const brainFocus = document.querySelector("#brain-focus");
const brainFocusDetails = document.querySelector("#brain-focus-details");
const brainFocusBack = document.querySelector("#brain-focus-back");
const spinalFocus = document.querySelector("#spinal-focus");
const spinalFocusDetails = document.querySelector("#spinal-focus-details");
const spinalFocusBack = document.querySelector("#spinal-focus-back");
const panelTitle = document.querySelector("#panel-title");
const focusViews = [
  {
    entryAreaId: "brain",
    container: brainFocus,
    details: brainFocusDetails,
    hotspotLayer: brainHotspotLayer,
    backButton: brainFocusBack,
    stageClass: "is-brain-focused",
    stageLabel: "Focused illustration of the brain",
    heading: "The brain",
    summaryId: "brain-focus-summary",
    factId: "brain-focus-fact"
  },
  {
    entryAreaId: "spinal-cord",
    container: spinalFocus,
    details: spinalFocusDetails,
    hotspotLayer: spinalHotspotLayer,
    backButton: spinalFocusBack,
    stageClass: "is-spinal-focused",
    stageLabel: "Focused cross-section of the spinal cord",
    heading: "Spinal cord cross-section",
    summaryId: "spinal-focus-summary",
    factId: "spinal-focus-fact"
  }
];
let activeArea = null;
let activeTrigger = null;
let activeFocusView = null;
let focusEntryTrigger = null;

// Create the image placeholder used before artwork is supplied.
function makeArtworkPlaceholder(label, hint, description) {
  const placeholder = document.createElement("div");
  placeholder.className = "artwork-placeholder";
  placeholder.setAttribute("role", "img");
  placeholder.setAttribute("aria-label", description);

  const cross = document.createElement("span");
  cross.className = "placeholder-cross";
  cross.setAttribute("aria-hidden", "true");
  const title = document.createElement("span");
  title.className = "placeholder-label";
  title.textContent = label;
  const note = document.createElement("span");
  note.className = "placeholder-hint";
  note.textContent = hint;
  placeholder.append(cross, title, note);
  return placeholder;
}

// Show the chosen anatomy image or an editable placeholder.
function renderAnatomyImage() {
  if (!anatomyImage.path) {
    artwork.append(makeArtworkPlaceholder(
      "ANATOMY IMAGE PLACEHOLDER",
      "Set anatomyImage.path in main functions.js",
      "Placeholder for the nervous system illustration"
    ));
    return;
  }

  const image = document.createElement("img");
  image.className = "anatomy-image";
  image.alt = anatomyImage.alt;
  image.src = anatomyImage.path;
  image.addEventListener("error", () => {
    artwork.replaceChildren(makeArtworkPlaceholder(
      "IMAGE NOT FOUND",
      "Check anatomyImage.path in main functions.js",
      "The nervous system illustration could not be loaded"
    ));
  }, { once: true });
  artwork.append(image);
}

// Create keyboard-accessible hotspots from a hand-authored area list.
function renderHotspots(areas, layer) {
  areas.forEach((area) => {
    const button = document.createElement("button");
    button.className = "hotspot";
    button.type = "button";
    button.dataset.areaId = area.id;
    button.style.left = `${area.x}%`;
    button.style.top = `${area.y}%`;
    button.setAttribute("aria-label", `Learn about ${area.name}`);
    const focusView = focusViews.find((view) => view.entryAreaId === area.id && layer === hotspotLayer);
    button.setAttribute("aria-controls", focusView ? `${focusView.container.id} ${focusView.details.id}` : "area-popover");
    button.setAttribute("aria-expanded", "false");

    const marker = document.createElement("span");
    marker.className = "hotspot-marker";
    marker.setAttribute("aria-hidden", "true");
    button.append(marker);
    button.addEventListener("click", () => toggleArea(area, button));
    layer.append(button);
  });
}

// Fill and position the single reusable detail popover.
function toggleArea(area, trigger) {
  const isFocusRegion = activeFocusView?.container.contains(trigger) === true;
  if (activeFocusView && !isFocusRegion) closeFocusView(false);

  if (activeArea?.id === area.id && !popover.hidden) {
    closePopover(false);
    return;
  }

  const focusView = focusViews.find((view) => view.entryAreaId === area.id);
  if (focusView && !isFocusRegion) {
    openFocusView(focusView, area, trigger);
    return;
  }

  activeArea = area;
  activeTrigger = trigger;
  document.querySelector("#popover-kicker").textContent = area.division;
  document.querySelector("#popover-title").textContent = area.name;
  document.querySelector("#popover-summary").textContent = area.summary;
  document.querySelector("#popover-fact").textContent = area.keyFact;
  popover.hidden = false;
  document.querySelectorAll("[data-area-id]").forEach((button) => {
    button.setAttribute("aria-expanded", String(button === trigger));
  });
  const activeHotspotLayer = activeFocusView ? activeFocusView.hotspotLayer : hotspotLayer;
  activeHotspotLayer.querySelectorAll(".hotspot").forEach((button) => {
    button.hidden = button !== trigger;
  });
  requestAnimationFrame(positionPopover);
}

// Replace the body map with the selected focused illustration and details.
function openFocusView(view, area, trigger) {
  if (!popover.hidden) closePopover(false);

  activeArea = area;
  activeTrigger = trigger;
  activeFocusView = view;
  focusEntryTrigger = trigger;
  document.querySelector(`#${view.summaryId}`).textContent = area.summary;
  document.querySelector(`#${view.factId}`).textContent = area.keyFact;
  focusViews.forEach((item) => {
    item.container.hidden = item !== view;
    item.details.hidden = item !== view;
    item.hotspotLayer.querySelectorAll(".hotspot").forEach((button) => {
      button.hidden = false;
    });
  });
  document.querySelectorAll("[data-area-id]").forEach((button) => {
    button.setAttribute("aria-expanded", String(button === trigger));
  });
  artwork.hidden = true;
  hotspotLayer.hidden = true;
  focusViews.forEach((item) => anatomyStage.classList.remove(item.stageClass));
  anatomyStage.classList.add(view.stageClass);
  anatomyStage.setAttribute("aria-label", view.stageLabel);
  panelTitle.textContent = view.heading;
  view.backButton.focus();
}

// Return to the full nervous system map from a focused illustration.
function closeFocusView(restoreFocus) {
  if (!activeFocusView) return;

  const trigger = focusEntryTrigger || activeTrigger;
  popover.hidden = true;
  activeFocusView = null;
  focusEntryTrigger = null;
  activeArea = null;
  activeTrigger = null;
  artwork.hidden = false;
  hotspotLayer.hidden = false;
  hotspotLayer.querySelectorAll(".hotspot").forEach((button) => {
    button.hidden = false;
    button.setAttribute("aria-expanded", "false");
  });
  focusViews.forEach((view) => {
    view.container.hidden = true;
    view.details.hidden = true;
    view.hotspotLayer.querySelectorAll(".hotspot").forEach((button) => {
      button.hidden = false;
      button.setAttribute("aria-expanded", "false");
    });
    anatomyStage.classList.remove(view.stageClass);
  });
  document.querySelectorAll("[data-area-id]").forEach((button) => {
    button.setAttribute("aria-expanded", "false");
  });
  anatomyStage.setAttribute("aria-label", "Nervous system illustration with selectable brain and spinal cord regions");
  panelTitle.textContent = "The body's control center";
  if (restoreFocus && trigger) trigger.focus();
}

// Keep the popover near its trigger without letting it leave the map panel.
function positionPopover() {
  if (!activeTrigger || popover.hidden) return;

  const panelRect = panel.getBoundingClientRect();
  const triggerRect = activeTrigger.getBoundingClientRect();
  const popoverRect = popover.getBoundingClientRect();
  const gap = 14;
  const padding = 12;
  const anchor = {
    left: triggerRect.left - panelRect.left,
    right: triggerRect.right - panelRect.left,
    top: triggerRect.top - panelRect.top,
    bottom: triggerRect.bottom - panelRect.top
  };
  const maxLeft = Math.max(padding, panel.clientWidth - popoverRect.width - padding);
  const maxTop = Math.max(padding, panel.clientHeight - popoverRect.height - padding);
  const clamp = (value, max) => Math.max(padding, Math.min(value, max));
  const centeredLeft = (anchor.left + anchor.right - popoverRect.width) / 2;
  const centeredTop = (anchor.top + anchor.bottom - popoverRect.height) / 2;
  const candidates = [
    { left: centeredLeft, top: anchor.top - popoverRect.height - gap },
    { left: centeredLeft, top: anchor.bottom + gap },
    { left: anchor.left - popoverRect.width - gap, top: centeredTop },
    { left: anchor.right + gap, top: centeredTop }
  ].map((candidate) => ({
    left: clamp(candidate.left, maxLeft),
    top: clamp(candidate.top, maxTop)
  }));
  const triggers = Array.from(document.querySelectorAll("[data-area-id], #brain-focus-back, #spinal-focus-back"))
    .filter((button) => button.getClientRects().length > 0);
  const best = candidates.reduce((choice, candidate) => {
    const overlaps = triggers.reduce((area, button) => {
      const rect = button.getBoundingClientRect();
      const overlapWidth = Math.max(0, Math.min(panelRect.left + candidate.left + popoverRect.width, rect.right) - Math.max(panelRect.left + candidate.left, rect.left));
      const overlapHeight = Math.max(0, Math.min(panelRect.top + candidate.top + popoverRect.height, rect.bottom) - Math.max(panelRect.top + candidate.top, rect.top));
      return area + overlapWidth * overlapHeight;
    }, 0);
    const distance = Math.hypot(
      candidate.left + popoverRect.width / 2 - (anchor.left + anchor.right) / 2,
      candidate.top + popoverRect.height / 2 - (anchor.top + anchor.bottom) / 2
    );
    const score = overlaps * 10 + distance;
    return score < choice.score ? { ...candidate, score } : choice;
  }, { ...candidates[0], score: Infinity });

  popover.style.left = `${best.left}px`;
  popover.style.top = `${best.top}px`;
}

// Close the popover and reset the controls that opened it.
function closePopover(restoreFocus) {
  if (popover.hidden) return;
  popover.hidden = true;
  document.querySelectorAll("[data-area-id]").forEach((button) => {
    button.setAttribute("aria-expanded", "false");
  });
  const activeHotspotLayer = activeFocusView ? activeFocusView.hotspotLayer : hotspotLayer;
  activeHotspotLayer.querySelectorAll(".hotspot").forEach((button) => {
    button.hidden = false;
  });
  const trigger = activeTrigger;
  activeArea = null;
  activeTrigger = null;
  if (restoreFocus && trigger) trigger.focus();
}

document.querySelector("#popover-close").addEventListener("click", () => closePopover(true));
focusViews.forEach((view) => {
  view.backButton.addEventListener("click", () => closeFocusView(true));
});
document.addEventListener("click", (event) => {
  if (!event.target.closest("[data-area-id], #area-popover")) closePopover(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!popover.hidden) closePopover(true);
    else if (activeFocusView) closeFocusView(true);
  }
});
window.addEventListener("resize", positionPopover);

renderAnatomyImage();
renderHotspots(centralNervousSystemAreas, hotspotLayer);
renderHotspots(brainAreas, brainHotspotLayer);
renderHotspots(spinalCordAreas, spinalHotspotLayer);