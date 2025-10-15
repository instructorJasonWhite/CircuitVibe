/**
 * SVG Circuit Diagram Renderer
 * 
 * Draws simple circuit schematics for DC series and parallel configurations.
 */

const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 300;
const COMPONENT_WIDTH = 80;
const COMPONENT_HEIGHT = 40;
const WIRE_COLOR = "#1e293b";
const COMPONENT_COLOR = "#2563eb";
const TEXT_COLOR = "#1e293b";

/**
 * Create SVG namespace element.
 * @param {string} tag
 * @param {Object} attrs
 * @returns {SVGElement}
 */
function createSVG(tag, attrs = {}) {
  const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
  for (const [key, value] of Object.entries(attrs)) {
    el.setAttribute(key, value);
  }
  return el;
}

/**
 * Draw a wire (line).
 * @param {SVGElement} svg
 * @param {number} x1
 * @param {number} y1
 * @param {number} x2
 * @param {number} y2
 */
function drawWire(svg, x1, y1, x2, y2) {
  const line = createSVG("line", {
    x1,
    y1,
    x2,
    y2,
    stroke: WIRE_COLOR,
    "stroke-width": "2",
  });
  svg.appendChild(line);
}

/**
 * Draw a resistor symbol.
 * @param {SVGElement} svg
 * @param {number} x - center x
 * @param {number} y - center y
 * @param {string} label
 */
function drawResistor(svg, x, y, label) {
  // Zigzag resistor symbol
  const path = createSVG("path", {
    d: `M ${x - 30} ${y} L ${x - 20} ${y - 10} L ${x - 10} ${y + 10} L ${x} ${y - 10} L ${x + 10} ${y + 10} L ${x + 20} ${y - 10} L ${x + 30} ${y}`,
    stroke: COMPONENT_COLOR,
    "stroke-width": "3",
    fill: "none",
  });
  svg.appendChild(path);

  // Label
  const text = createSVG("text", {
    x,
    y: y + 25,
    "text-anchor": "middle",
    fill: TEXT_COLOR,
    "font-size": "14",
    "font-weight": "600",
  });
  text.textContent = label;
  svg.appendChild(text);
}

/**
 * Draw a junction dot (node indicator).
 * @param {SVGElement} svg
 * @param {number} x - center x
 * @param {number} y - center y
 */
function drawJunctionDot(svg, x, y) {
  const dot = createSVG("circle", {
    cx: x,
    cy: y,
    r: "4",
    fill: WIRE_COLOR,
  });
  svg.appendChild(dot);
}

/**
 * Draw a voltage source (battery).
 * @param {SVGElement} svg
 * @param {number} x
 * @param {number} y
 * @param {string} label
 */
function drawVoltageSource(svg, x, y, label) {
  // Battery symbol (two parallel lines)
  const line1 = createSVG("line", {
    x1: x - 15,
    y1: y - 20,
    x2: x - 15,
    y2: y + 20,
    stroke: COMPONENT_COLOR,
    "stroke-width": "4",
  });
  const line2 = createSVG("line", {
    x1: x + 15,
    y1: y - 10,
    x2: x + 15,
    y2: y + 10,
    stroke: COMPONENT_COLOR,
    "stroke-width": "4",
  });
  svg.appendChild(line1);
  svg.appendChild(line2);

  // Label
  const text = createSVG("text", {
    x,
    y: y + 40,
    "text-anchor": "middle",
    fill: TEXT_COLOR,
    "font-size": "14",
    "font-weight": "600",
  });
  text.textContent = label;
  svg.appendChild(text);
}

/**
 * Draw an AC voltage source (with sine wave).
 * @param {SVGElement} svg
 * @param {number} x
 * @param {number} y
 * @param {string} label
 */
function drawACSource(svg, x, y, label) {
  // Circle
  const circle = createSVG("circle", {
    cx: x,
    cy: y,
    r: "25",
    stroke: COMPONENT_COLOR,
    "stroke-width": "3",
    fill: "none",
  });
  svg.appendChild(circle);
  
  // Sine wave inside
  const sineWave = createSVG("path", {
    d: `M ${x - 15} ${y} Q ${x - 7.5} ${y - 10}, ${x} ${y} T ${x + 15} ${y}`,
    stroke: COMPONENT_COLOR,
    "stroke-width": "2",
    fill: "none",
  });
  svg.appendChild(sineWave);
  
  // Label
  const text = createSVG("text", {
    x,
    y: y + 45,
    "text-anchor": "middle",
    fill: TEXT_COLOR,
    "font-size": "12",
    "font-weight": "600",
  });
  text.textContent = label;
  svg.appendChild(text);
}

/**
 * Draw a capacitor symbol.
 * @param {SVGElement} svg
 * @param {number} x - center x
 * @param {number} y - center y
 * @param {string} label
 */
function drawCapacitor(svg, x, y, label) {
  // Two parallel plates
  const line1 = createSVG("line", {
    x1: x - 5,
    y1: y - 15,
    x2: x - 5,
    y2: y + 15,
    stroke: COMPONENT_COLOR,
    "stroke-width": "3",
  });
  const line2 = createSVG("line", {
    x1: x + 5,
    y1: y - 15,
    x2: x + 5,
    y2: y + 15,
    stroke: COMPONENT_COLOR,
    "stroke-width": "3",
  });
  svg.appendChild(line1);
  svg.appendChild(line2);
  
  // Connecting wires
  const wire1 = createSVG("line", {
    x1: x - 30,
    y1: y,
    x2: x - 5,
    y2: y,
    stroke: COMPONENT_COLOR,
    "stroke-width": "2",
  });
  const wire2 = createSVG("line", {
    x1: x + 5,
    y1: y,
    x2: x + 30,
    y2: y,
    stroke: COMPONENT_COLOR,
    "stroke-width": "2",
  });
  svg.appendChild(wire1);
  svg.appendChild(wire2);
  
  // Label
  const text = createSVG("text", {
    x,
    y: y + 30,
    "text-anchor": "middle",
    fill: TEXT_COLOR,
    "font-size": "14",
    "font-weight": "600",
  });
  text.textContent = label;
  svg.appendChild(text);
}

/**
 * Draw an inductor symbol (coil).
 * @param {SVGElement} svg
 * @param {number} x - center x
 * @param {number} y - center y
 * @param {string} label
 */
function drawInductor(svg, x, y, label) {
  // Draw coil as series of arcs (bumps)
  const numBumps = 4;
  const bumpWidth = 60 / numBumps;
  const bumpHeight = 10;
  
  let pathD = `M ${x - 30} ${y}`;
  for (let i = 0; i < numBumps; i++) {
    const x1 = x - 30 + i * bumpWidth;
    const x2 = x - 30 + (i + 0.5) * bumpWidth;
    const x3 = x - 30 + (i + 1) * bumpWidth;
    pathD += ` Q ${x2} ${y - bumpHeight}, ${x3} ${y}`;
  }
  
  const coil = createSVG("path", {
    d: pathD,
    stroke: COMPONENT_COLOR,
    "stroke-width": "3",
    fill: "none",
  });
  svg.appendChild(coil);
  
  // Label
  const text = createSVG("text", {
    x,
    y: y + 30,
    "text-anchor": "middle",
    fill: TEXT_COLOR,
    "font-size": "14",
    "font-weight": "600",
  });
  text.textContent = label;
  svg.appendChild(text);
}

/**
 * Draw a DC series circuit.
 * @param {Object[]} resistances - Array of {value, unit}
 * @param {Object} voltage - {value, unit} (optional)
 * @param {Object} current - {value, unit} (optional)
 * @returns {SVGElement}
 */
export function drawDCSeries(resistances, voltage = null, current = null) {
  const svg = createSVG("svg", {
    width: CANVAS_WIDTH,
    height: CANVAS_HEIGHT,
    viewBox: `0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`,
  });

  const topY = 80;
  const bottomY = 220;
  const startX = 80;
  const availableWidth = CANVAS_WIDTH - 160;
  const spacing = availableWidth / resistances.length;

  // Draw voltage source on left (vertical)
  const batteryX = startX;
  const batteryY = (topY + bottomY) / 2;
  
  // Battery symbol (longer line is positive, closer terminals)
  const batteryGap = 20; // Reduced gap between terminals
  const line1 = createSVG("line", {
    x1: batteryX - 20,
    y1: batteryY - batteryGap / 2,
    x2: batteryX + 20,
    y2: batteryY - batteryGap / 2,
    stroke: COMPONENT_COLOR,
    "stroke-width": "4",
  });
  const line2 = createSVG("line", {
    x1: batteryX - 10,
    y1: batteryY + batteryGap / 2,
    x2: batteryX + 10,
    y2: batteryY + batteryGap / 2,
    stroke: COMPONENT_COLOR,
    "stroke-width": "4",
  });
  svg.appendChild(line1);
  svg.appendChild(line2);
  
  // + and - labels
  const plusText = createSVG("text", {
    x: batteryX + 35,
    y: batteryY - batteryGap / 2 + 5,
    fill: TEXT_COLOR,
    "font-size": "18",
    "font-weight": "bold",
  });
  plusText.textContent = "+";
  svg.appendChild(plusText);
  
  const minusText = createSVG("text", {
    x: batteryX + 35,
    y: batteryY + batteryGap / 2 + 5,
    fill: TEXT_COLOR,
    "font-size": "18",
    "font-weight": "bold",
  });
  minusText.textContent = "−";
  svg.appendChild(minusText);
  
  // Voltage or Current label (or V? if unknown)
  const labelText = createSVG("text", {
    x: batteryX - 50,
    y: batteryY + 5,
    fill: TEXT_COLOR,
    "font-size": "14",
    "font-weight": "600",
    "text-anchor": "middle",
  });
  if (voltage) {
    labelText.textContent = `${voltage.value} ${voltage.unit}`;
  } else {
    labelText.textContent = "V?";
  }
  svg.appendChild(labelText);

  // Wire from battery top up and across to first resistor position
  const firstResistorX = startX + 30 + spacing / 2;
  drawWire(svg, batteryX, batteryY - 10, batteryX, topY);
  drawWire(svg, batteryX, topY, firstResistorX - 30, topY);

  // Draw resistors in series along the top with continuous wiring
  resistances.forEach((r, i) => {
    const resistorX = startX + 30 + spacing * i + spacing / 2;
    
    // Resistor
    drawResistor(svg, resistorX, topY, `R${i + 1}: ${r.value} ${r.unit}`);
    
    // Wire AFTER this resistor to next component (or to corner if last)
    if (i < resistances.length - 1) {
      const nextResistorX = startX + 30 + spacing * (i + 1) + spacing / 2;
      drawWire(svg, resistorX + 30, topY, nextResistorX - 30, topY);
    }
  });

  // Wire from last resistor to right corner
  const lastResistorX = startX + 30 + spacing * (resistances.length - 1) + spacing / 2;
  const rightX = CANVAS_WIDTH - 80;
  drawWire(svg, lastResistorX + 30, topY, rightX, topY);

  // Down wire on right
  drawWire(svg, rightX, topY, rightX, bottomY);

  // Bottom wire back to battery
  drawWire(svg, rightX, bottomY, batteryX, bottomY);
  drawWire(svg, batteryX, bottomY, batteryX, batteryY + 10);

  // Add current indicator if current is given
  if (current) {
    const currentLabelX = CANVAS_WIDTH / 2;
    const currentLabelY = topY - 20;
    
    // Arrow showing current direction
    const arrowSize = 8;
    const arrowX = currentLabelX - 40;
    const arrow = createSVG("path", {
      d: `M ${arrowX - 20} ${currentLabelY} L ${arrowX} ${currentLabelY} L ${arrowX - 5} ${currentLabelY - arrowSize} M ${arrowX} ${currentLabelY} L ${arrowX - 5} ${currentLabelY + arrowSize}`,
      stroke: "#dc2626",
      "stroke-width": "2",
      fill: "none",
    });
    svg.appendChild(arrow);
    
    // Current label
    const currentText = createSVG("text", {
      x: currentLabelX,
      y: currentLabelY + 5,
      "text-anchor": "middle",
      fill: "#dc2626",
      "font-size": "14",
      "font-weight": "600",
    });
    currentText.textContent = `I = ${current.value} ${current.unit}`;
    svg.appendChild(currentText);
  }

  return svg;
}

/**
 * Draw a DC parallel circuit.
 * Resistors are drawn VERTICALLY between top and bottom rails.
 * @param {Object[]} resistances - Array of {value, unit}
 * @param {Object} voltage - {value, unit}
 * @returns {SVGElement}
 */
export function drawDCParallel(resistances, voltage) {
  const svg = createSVG("svg", {
    width: CANVAS_WIDTH,
    height: CANVAS_HEIGHT,
    viewBox: `0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`,
  });

  const numBranches = resistances.length;
  const batteryX = 80;
  const topRailY = 60;
  const bottomRailY = 240;
  const railStartX = 150;
  const resistorSpacing = 120; // Fixed spacing between resistors
  const railEndX = railStartX + 40 + (numBranches - 1) * resistorSpacing + 40; // End just after last resistor
  
  // Draw battery on left (vertical)
  const batteryY = (topRailY + bottomRailY) / 2;
  const batteryGap = 20;
  
  // Battery symbol
  const line1 = createSVG("line", {
    x1: batteryX - 20,
    y1: batteryY - batteryGap / 2,
    x2: batteryX + 20,
    y2: batteryY - batteryGap / 2,
    stroke: COMPONENT_COLOR,
    "stroke-width": "4",
  });
  const line2 = createSVG("line", {
    x1: batteryX - 10,
    y1: batteryY + batteryGap / 2,
    x2: batteryX + 10,
    y2: batteryY + batteryGap / 2,
    stroke: COMPONENT_COLOR,
    "stroke-width": "4",
  });
  svg.appendChild(line1);
  svg.appendChild(line2);
  
  // + and - labels
  const plusText = createSVG("text", {
    x: batteryX + 35,
    y: batteryY - batteryGap / 2 + 5,
    fill: TEXT_COLOR,
    "font-size": "18",
    "font-weight": "bold",
  });
  plusText.textContent = "+";
  svg.appendChild(plusText);
  
  const minusText = createSVG("text", {
    x: batteryX + 35,
    y: batteryY + batteryGap / 2 + 5,
    fill: TEXT_COLOR,
    "font-size": "18",
    "font-weight": "bold",
  });
  minusText.textContent = "−";
  svg.appendChild(minusText);
  
  // Voltage label
  const voltageText = createSVG("text", {
    x: batteryX - 50,
    y: batteryY + 5,
    fill: TEXT_COLOR,
    "font-size": "14",
    "font-weight": "600",
    "text-anchor": "middle",
  });
  voltageText.textContent = `${voltage.value} ${voltage.unit}`;
  svg.appendChild(voltageText);

  // Wire from battery positive (+) up to top rail
  drawWire(svg, batteryX, batteryY - batteryGap / 2, batteryX, topRailY);
  drawWire(svg, batteryX, topRailY, railStartX, topRailY);
  
  // TOP RAIL (positive) - horizontal line across
  drawWire(svg, railStartX, topRailY, railEndX, topRailY);
  
  // BOTTOM RAIL (negative) - horizontal line across  
  drawWire(svg, railStartX, bottomRailY, railEndX, bottomRailY);
  
  // Draw VERTICAL resistors between the rails
  resistances.forEach((r, i) => {
    const resistorX = railStartX + 40 + i * resistorSpacing;
    const resistorY = (topRailY + bottomRailY) / 2;
    
    // Junction dot at top connection
    drawJunctionDot(svg, resistorX, topRailY);
    
    // Wire from top rail down to resistor top
    drawWire(svg, resistorX, topRailY, resistorX, resistorY - 30);
    
    // VERTICAL resistor (rotated 90 degrees)
    // Draw vertical zigzag
    const path = createSVG("path", {
      d: `M ${resistorX} ${resistorY - 30} L ${resistorX - 10} ${resistorY - 20} L ${resistorX + 10} ${resistorY - 10} L ${resistorX - 10} ${resistorY} L ${resistorX + 10} ${resistorY + 10} L ${resistorX - 10} ${resistorY + 20} L ${resistorX} ${resistorY + 30}`,
      stroke: COMPONENT_COLOR,
      "stroke-width": "3",
      fill: "none",
    });
    svg.appendChild(path);
    
    // Label to the right of resistor
    const text = createSVG("text", {
      x: resistorX + 25,
      y: resistorY + 5,
      "text-anchor": "start",
      fill: TEXT_COLOR,
      "font-size": "14",
      "font-weight": "600",
    });
    text.textContent = `R${i + 1}`;
    svg.appendChild(text);
    
    const valueText = createSVG("text", {
      x: resistorX + 25,
      y: resistorY + 20,
      "text-anchor": "start",
      fill: TEXT_COLOR,
      "font-size": "12",
    });
    valueText.textContent = `${r.value} ${r.unit}`;
    svg.appendChild(valueText);
    
    // Wire from resistor bottom to bottom rail
    drawWire(svg, resistorX, resistorY + 30, resistorX, bottomRailY);
    
    // Junction dot at bottom connection
    drawJunctionDot(svg, resistorX, bottomRailY);
  });
  
  // Wire from bottom rail back to battery negative (-)
  drawWire(svg, railStartX, bottomRailY, batteryX, bottomRailY);
  drawWire(svg, batteryX, bottomRailY, batteryX, batteryY + batteryGap / 2);

  return svg;
}

/**
 * Draw an AC series circuit with optional phasor diagram hint.
 * @param {Object[]} components - Array of {type, value, unit}
 * @param {Object} voltage - {value, phase, unit}
 * @param {Object} frequency - {value, unit}
 * @returns {SVGElement}
 */
export function drawACSeries(components, voltage, frequency) {
  const svg = createSVG("svg", {
    width: CANVAS_WIDTH,
    height: CANVAS_HEIGHT,
    viewBox: `0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`,
  });

  const topY = 80;
  const bottomY = 220;
  const startX = 80;
  const availableWidth = CANVAS_WIDTH - 160;
  const spacing = availableWidth / components.length;

  // Draw AC voltage source on left (vertical)
  const sourceX = startX;
  const sourceY = (topY + bottomY) / 2;
  
  // Build voltage label
  const voltageLabel = `${voltage.value} V∠${voltage.phase || 0}°`;
  drawACSource(svg, sourceX, sourceY, voltageLabel);
  
  // Frequency label
  const freqText = createSVG("text", {
    x: sourceX - 50,
    y: sourceY - 35,
    "text-anchor": "middle",
    fill: TEXT_COLOR,
    "font-size": "12",
    "font-weight": "600",
  });
  freqText.textContent = `f = ${frequency.value} ${frequency.unit}`;
  svg.appendChild(freqText);

  // Wire from source top to first component position
  const firstCompX = startX + 30 + spacing / 2;
  drawWire(svg, sourceX, sourceY - 25, sourceX, topY);
  drawWire(svg, sourceX, topY, firstCompX - 30, topY);

  // Draw components in series along the top
  components.forEach((comp, i) => {
    const compX = startX + 30 + spacing * i + spacing / 2;
    
    if (comp.type === "resistor") {
      drawResistor(svg, compX, topY, `R${i + 1}: ${comp.value} ${comp.unit}`);
    } else if (comp.type === "capacitor") {
      drawCapacitor(svg, compX, topY, `C${i + 1}: ${comp.value * 1e6} µF`);
    } else if (comp.type === "inductor") {
      drawInductor(svg, compX, topY, `L${i + 1}: ${comp.value * 1000} mH`);
    }
    
    // Wire AFTER this component to next component (or to corner if last)
    if (i < components.length - 1) {
      const nextCompX = startX + 30 + spacing * (i + 1) + spacing / 2;
      drawWire(svg, compX + 30, topY, nextCompX - 30, topY);
    }
  });

  // Wire from last component to right corner
  const lastCompX = startX + 30 + spacing * (components.length - 1) + spacing / 2;
  const rightX = CANVAS_WIDTH - 80;
  drawWire(svg, lastCompX + 30, topY, rightX, topY);

  // Down wire on right
  drawWire(svg, rightX, topY, rightX, bottomY);

  // Bottom wire back to source
  drawWire(svg, rightX, bottomY, sourceX, bottomY);
  drawWire(svg, sourceX, bottomY, sourceX, sourceY + 25);
  
  // Add note about phasor triangles for reactive circuits
  const hasReactive = components.some(c => c.type === "capacitor" || c.type === "inductor");
  if (hasReactive) {
    const noteText = createSVG("text", {
      x: CANVAS_WIDTH / 2,
      y: CANVAS_HEIGHT - 20,
      "text-anchor": "middle",
      fill: "#666",
      "font-size": "11",
      "font-style": "italic",
    });
    noteText.textContent = "Hint: Draw an impedance triangle (R horizontal, X vertical) to find |Z| and θ";
    svg.appendChild(noteText);
  }

  return svg;
}

/**
 * Render circuit diagram based on challenge data.
 * @param {Object} challenge
 * @returns {SVGElement | null}
 */
export function renderCircuitDiagram(challenge) {
  const { topic, given } = challenge;

  if (topic === "dc_series" && given.resistances) {
    // Can render with either V_total or I (current) or both
    return drawDCSeries(given.resistances, given.V_total || null, given.I || null);
  } else if (topic === "dc_parallel" && given.resistances && given.V) {
    return drawDCParallel(given.resistances, given.V);
  } else if ((topic === "ac_resistive" || topic === "ac_rc" || topic === "ac_rl" || topic === "ac_rlc") && given.components) {
    // AC series circuits (resistive, RC, RL, RLC)
    const voltage = {
      value: given.V_magnitude.value,
      phase: given.V_phase ? given.V_phase.value : 0,
      unit: given.V_magnitude.unit
    };
    return drawACSeries(given.components, voltage, given.frequency);
  }

  // Placeholder for other topics
  const svg = createSVG("svg", {
    width: CANVAS_WIDTH,
    height: 100,
    viewBox: `0 0 ${CANVAS_WIDTH} 100`,
  });
  const text = createSVG("text", {
    x: CANVAS_WIDTH / 2,
    y: 50,
    "text-anchor": "middle",
    fill: TEXT_COLOR,
    "font-size": "16",
  });
  text.textContent = `Circuit diagram for ${topic} (coming soon)`;
  svg.appendChild(text);
  return svg;
}

