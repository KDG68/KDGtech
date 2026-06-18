/* ==========================================================================
   KDG 3D TECHNOLOGY SPHERE - NODE GENERATOR
   ========================================================================== */

(function() {
  const R = 80; // Radius of the 3D Sphere
  let functionalNodes = [];
  let nodeSprites = [];
  let coreMesh = null;
  let coreWireframe = null;
  let pointsObj = null;
  let sphereGroupRef = null;

  function init(sphereGroup, scene) {
    sphereGroupRef = sphereGroup;
    functionalNodes = [];
    nodeSprites = [];

    const isMobile = window.matchMedia("(max-width: 1023px)").matches;
    
    // 1. Get raw nodes data
    const rawObjects = window.UniverseData ? window.UniverseData.objects : [];
    const coreData = rawObjects.find(o => o.id === "sz-core");
    const surfaceNodes = rawObjects.filter(o => o.id !== "sz-core");

    // Filter nodes for mobile to show only Core, Sectors, and Utilities (12 nodes)
    let filteredSurfaceNodes = surfaceNodes;
    if (isMobile) {
      filteredSurfaceNodes = surfaceNodes.filter(o => o.type !== "satellite");
    }

    // Sort nodes by sector/type to group them latitudinally
    filteredSurfaceNodes.sort((a, b) => {
      const catA = a.sector || a.type;
      const catB = b.sector || b.type;
      return catA.localeCompare(catB);
    });

    // 2. Fibonacci sphere distribution
    const count = filteredSurfaceNodes.length;
    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2; // y goes from 1 to -1
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * radiusAtY * R;
      const z = Math.sin(theta) * radiusAtY * R;

      const node = filteredSurfaceNodes[i];
      node.position3D = new THREE.Vector3(x, y * R, z);
      functionalNodes.push(node);

      // Create sprite mesh
      createNodeSprite(node, sphereGroup);
    }

    // 3. Create KDG Core at (0, 0, 0)
    if (coreData) {
      createCore(coreData, sphereGroup);
    }

    // 4. Create minor network points (constellation particles)
    const netPointsCount = isMobile ? 40 : 120;
    createNetworkPoints(netPointsCount, sphereGroup);
  }

  function hexToRgb(hex) {
    const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
    hex = hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b);
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  }

  function createNodeSprite(node, sphereGroup) {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const texture = new THREE.CanvasTexture(canvas);

    const material = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
      depthTest: true
    });

    const sprite = new THREE.Sprite(material);
    sprite.position.copy(node.position3D);
    sprite.scale.set(24, 24, 1);

    // Attach custom data for raycast detection
    sprite.userData = {
      id: node.id,
      node: node,
      isFunctional: true,
      lastStateKey: ""
    };

    nodeSprites.push(sprite);
    sphereGroup.add(sprite);

    // Initial render texture
    updateNodeTexture(node, canvas, texture, false, false, true, false);
  }

  function updateNodeTexture(node, canvas, texture, isHovered, isSelected = false, showLabel = true, isBack = false) {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const color = node.color || "#22d3ee";
    const title = node.title || "";
    
    // Parse color to RGB for box-shadow/glow
    const rgb = hexToRgb(color) || { r: 34, g: 211, b: 238 };
    const colorRgb = `${rgb.r}, ${rgb.g}, ${rgb.b}`;

    const radius = 28;
    const cx = 64;
    const cy = 48;

    // 1. Draw backing surface with radial gradient (glassmorphic tech look)
    const grad = ctx.createRadialGradient(
      cx - radius * 0.3, cy - radius * 0.4, 0,
      cx, cy, radius
    );
    grad.addColorStop(0, "rgba(255, 255, 255, 0.22)"); // specular light
    grad.addColorStop(0.3, "rgba(255, 255, 255, 0.08)");
    grad.addColorStop(0.58, "rgba(12, 19, 38, 0.96)");
    grad.addColorStop(1, "rgba(8, 12, 28, 0.99)");

    // Draw shadow / glow
    ctx.shadowColor = `rgba(${colorRgb}, ${isSelected ? 0.38 : (isHovered ? 0.25 : 0.15)})`;
    ctx.shadowBlur = isSelected ? 22 : (isHovered ? 14 : 8);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0; // reset shadow for border

    // Draw border
    ctx.strokeStyle = color;
    ctx.lineWidth = isSelected ? 2.5 : (isHovered ? 2 : 1.2);
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();

    // If selected or hovered, draw an extra outer aura ring
    if (isSelected || isHovered) {
      ctx.strokeStyle = `rgba(${colorRgb}, ${isSelected ? 0.45 : 0.2})`;
      ctx.lineWidth = isSelected ? 3.5 : 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 4, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 2. Load SVG icon in center
    const iconName = node.icon || "circle-help";
    const path = (window.UniverseData && window.UniverseData.iconRegistry) ? 
      (window.UniverseData.iconRegistry[iconName] || window.UniverseData.iconRegistry["circle-help"]) : "";
    if (path) {
      const strokeColor = isSelected ? "#ffffff" : (isHovered ? "#ffffff" : color);
      const strokeWidth = "1.8";
      const svgString = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="${strokeColor}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
      const img = new Image();
      img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgString)));
      img.onload = () => {
        ctx.drawImage(img, cx - 14, cy - 14, 28, 28);
        texture.needsUpdate = true;
      };
    }

    // 3. Draw text label below node
    if (showLabel) {
      ctx.font = isSelected ? "bold 11px 'Outfit', 'Inter', sans-serif" : (isHovered ? "bold 11px 'Outfit', 'Inter', sans-serif" : "600 10px 'Outfit', 'Inter', sans-serif");
      ctx.fillStyle = isBack ? "rgba(238, 244, 255, 0.45)" : (isHovered || isSelected ? "#ffffff" : "rgba(238, 244, 255, 0.88)");
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      ctx.shadowColor = "rgba(0, 0, 0, 0.95)";
      ctx.shadowBlur = 6;
      ctx.fillText(title, cx, cy + 38);
      ctx.shadowBlur = 0; // reset
    }

    texture.needsUpdate = true;
  }

  function updateCoreTexture(canvas, texture, isHovered) {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const cx = 128;
    const cy = 128;
    const r = 90;

    // 1. Draw outer tech rings
    ctx.strokeStyle = isHovered ? "#7DDCFF" : "#8B5CF6";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, r + 10, 0, Math.PI * 2);
    ctx.stroke();

    // Draw dashed tech ring
    ctx.strokeStyle = isHovered ? "rgba(125, 220, 255, 0.6)" : "rgba(139, 92, 246, 0.4)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([8, 15]);
    ctx.beginPath();
    ctx.arc(cx, cy, r + 5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]); // reset

    // 2. Draw radial gradient backing
    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    grad.addColorStop(0, isHovered ? "rgba(125, 220, 255, 0.3)" : "rgba(139, 92, 246, 0.2)");
    grad.addColorStop(0.5, "rgba(12, 19, 38, 0.96)");
    grad.addColorStop(1, "rgba(8, 12, 28, 0.99)");
    
    ctx.fillStyle = grad;
    ctx.shadowColor = isHovered ? "#7DDCFF" : "#8B5CF6";
    ctx.shadowBlur = isHovered ? 25 : 15;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0; // reset

    // Draw solid inner border
    ctx.strokeStyle = isHovered ? "#7DDCFF" : "#8B5CF6";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    // 3. Draw KDG Monogram (3D Orbital Tech Sphere)
    const logoGrad = ctx.createLinearGradient(64, 64, 192, 192);
    logoGrad.addColorStop(0, "#7DDCFF");
    logoGrad.addColorStop(0.5, "#8B5CF6");
    logoGrad.addColorStop(1, "#d946ef");

    ctx.shadowColor = "rgba(125, 220, 255, 0.8)";
    ctx.shadowBlur = 12;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const dy = -16; // Shift monogram slightly up to make space for core label

    // Draw 3D Orbit ellipses on the canvas core
    ctx.shadowBlur = 0;
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = "rgba(139, 92, 246, 0.4)";
    ctx.beginPath();
    ctx.ellipse(128, 128 + dy, 116, 44, -15 * Math.PI / 180, 0, Math.PI * 2);
    ctx.stroke();

    ctx.lineWidth = 1.0;
    ctx.strokeStyle = "rgba(125, 220, 255, 0.3)";
    ctx.setLineDash([6, 12]);
    ctx.beginPath();
    ctx.ellipse(128, 128 + dy, 44, 116, 20 * Math.PI / 180, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]); // Reset
    ctx.shadowBlur = 12;

    // Letter K (curved stem + diagonals)
    ctx.strokeStyle = "#7DDCFF";
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    ctx.moveTo(80, 72 + dy);
    ctx.bezierCurveTo(76, 108 + dy, 76, 148 + dy, 80, 184 + dy);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(80, 128 + dy);
    ctx.bezierCurveTo(100, 112 + dy, 120, 92 + dy, 140, 80 + dy);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(80, 128 + dy);
    ctx.bezierCurveTo(100, 148 + dy, 120, 168 + dy, 140, 180 + dy);
    ctx.stroke();

    // Letter D (conforming to right hemisphere)
    ctx.strokeStyle = logoGrad;
    ctx.beginPath();
    ctx.moveTo(132, 56 + dy);
    ctx.lineTo(132, 200 + dy);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(132, 56 + dy);
    ctx.bezierCurveTo(180, 58 + dy, 204, 88 + dy, 204, 128 + dy);
    ctx.bezierCurveTo(204, 168 + dy, 180, 198 + dy, 132, 200 + dy);
    ctx.stroke();

    // Letter G (wrapping bottom orbit)
    ctx.strokeStyle = isHovered ? "#7DDCFF" : "#8B5CF6";
    ctx.beginPath();
    ctx.moveTo(200, 96 + dy);
    ctx.bezierCurveTo(196, 76 + dy, 168, 60 + dy, 128, 60 + dy);
    ctx.bezierCurveTo(84, 60 + dy, 60, 88 + dy, 60, 128 + dy);
    ctx.bezierCurveTo(60, 168 + dy, 84, 196 + dy, 128, 196 + dy);
    ctx.bezierCurveTo(168, 196 + dy, 196, 176 + dy, 196, 152 + dy);
    ctx.lineTo(148, 152 + dy);
    ctx.stroke();

    // Center Core Point & Satellite Nodes
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(128, 128 + dy, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#7DDCFF";
    ctx.beginPath();
    ctx.arc(140, 80 + dy, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(140, 180 + dy, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#8B5CF6";
    ctx.beginPath();
    ctx.arc(148, 152 + dy, 5, 0, Math.PI * 2);
    ctx.fill();

    // Draw "CORE SYSTEM" label below
    ctx.fillStyle = "#7DDCFF";
    ctx.font = "bold 14px 'Space Grotesk', 'Outfit', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("CORE SYSTEM", cx, cy + 45);
    
    // Draw horizontal tech split line
    ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - 50, cy + 30);
    ctx.lineTo(cx + 50, cy + 30);
    ctx.stroke();

    texture.needsUpdate = true;
  }

  function createCore(coreData, sphereGroup) {
    const coreGroup = new THREE.Group();
    coreGroup.position.set(0, 0, 0);

    // Create a high-res canvas for the KDG Core
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const texture = new THREE.CanvasTexture(canvas);

    const material = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
      depthTest: true
    });

    coreMesh = new THREE.Sprite(material);
    coreMesh.scale.set(36, 36, 1);
    coreMesh.userData = {
      id: coreData.id,
      node: coreData,
      isCore: true
    };
    coreGroup.add(coreMesh);

    // Initial render
    updateCoreTexture(canvas, texture, false);

    // Outer rotating wireframe structure
    const wireGeo = new THREE.IcosahedronGeometry(20, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x7DDCFF,
      wireframe: true,
      transparent: true,
      opacity: 0.2
    });
    coreWireframe = new THREE.Mesh(wireGeo, wireMat);
    coreGroup.add(coreWireframe);

    sphereGroup.add(coreGroup);
  }

  function createNetworkPoints(count, sphereGroup) {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const phi = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i + Math.random() * 0.15; // small random shift

      // Distributed in 3D space between 0.85R and 0.98R
      const r = R * (0.85 + Math.random() * 0.13);
      positions[i * 3] = Math.cos(theta) * radiusAtY * r;
      positions[i * 3 + 1] = y * r;
      positions[i * 3 + 2] = Math.sin(theta) * radiusAtY * r;
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

    // Particle texture
    const pCanvas = document.createElement("canvas");
    pCanvas.width = 16;
    pCanvas.height = 16;
    const pCtx = pCanvas.getContext("2d");
    pCtx.beginPath();
    pCtx.arc(8, 8, 4, 0, Math.PI * 2);
    pCtx.fillStyle = "rgba(125, 220, 255, 0.4)";
    pCtx.fill();

    const pTexture = new THREE.CanvasTexture(pCanvas);
    const material = new THREE.PointsMaterial({
      size: 4,
      map: pTexture,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    pointsObj = new THREE.Points(geometry, material);
    sphereGroup.add(pointsObj);
  }

  function update(hoveredSprite, activeSelectedNodeId, camera, sphereGroup) {
    // Spin core wireframe
    if (coreWireframe) {
      coreWireframe.rotation.y += 0.008;
      coreWireframe.rotation.x += 0.004;
    }

    if (!camera || !sphereGroup) return;

    const isMobile = window.matchMedia("(max-width: 1023px)").matches;

    // 1. First pass: compute world Z coordinates
    const spriteZInfo = [];
    nodeSprites.forEach(sprite => {
      const tempV = new THREE.Vector3();
      sprite.getWorldPosition(tempV);
      spriteZInfo.push({ sprite, z: tempV.z });
    });

    // Sort by Z descending
    spriteZInfo.sort((a, b) => b.z - a.z);

    // Identify top front nodes for labels (desktop only: max 7)
    const topZNodes = new Set();
    const topFrontCount = 7;
    for (let i = 0; i < Math.min(topFrontCount, spriteZInfo.length); i++) {
      if (spriteZInfo[i].z > 15) {
        topZNodes.add(spriteZInfo[i].sprite.userData.id);
      }
    }

    // 2. Second pass: update scales, opacities, and textures
    nodeSprites.forEach(sprite => {
      const node = sprite.userData.node;
      const isSelected = (node.id === activeSelectedNodeId);
      const isHovered = (hoveredSprite && hoveredSprite.userData.id === node.id);

      const zInfo = spriteZInfo.find(item => item.sprite === sprite);
      const z = zInfo ? zInfo.z : 0;

      let opacity = 1.0;
      let scale = 24;
      let depthGroup = "front";

      if (z < -25) {
        opacity = 0.35;
        scale = 20;
        depthGroup = "back";
      } else if (z < 25) {
        opacity = 0.75;
        scale = 22;
        depthGroup = "middle";
      } else {
        opacity = 1.0;
        scale = 24;
        depthGroup = "front";
      }

      // Hover & selection scale override
      if (isSelected) {
        scale = 28;
        opacity = 1.0;
      } else if (isHovered) {
        scale = 27;
        opacity = 1.0;
      }

      sprite.scale.set(scale, scale, 1);
      sprite.material.opacity = opacity;

      // Decide label visibility
      let showLabel = false;
      if (isSelected || isHovered) {
        showLabel = true;
      } else if (!isMobile) {
        if (topZNodes.has(node.id)) {
          showLabel = true;
        }
      }

      // Check state change cache
      const stateKey = `${isHovered}_${isSelected}_${showLabel}_${depthGroup}`;
      if (sprite.userData.lastStateKey !== stateKey) {
        sprite.userData.lastStateKey = stateKey;
        updateNodeTexture(node, sprite.material.map.image, sprite.material.map, isHovered, isSelected, showLabel, depthGroup === "back");
      }
    });
  }

  function setPerformanceMode(mode) {
    if (!pointsObj || !sphereGroupRef) return;
    
    const isMobile = window.matchMedia("(max-width: 1023px)").matches;
    
    if (mode === "lite") {
      pointsObj.visible = false;
    } else {
      pointsObj.visible = true;
      pointsObj.material.size = mode === "full" ? 5 : 4;
      
      // Recreate geometry with the appropriate count
      const ratio = mode === "full" ? 1.0 : 0.7;
      const count = Math.round((isMobile ? 40 : 120) * ratio);
      
      if (pointsObj.geometry) pointsObj.geometry.dispose();
      
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(count * 3);
      const phi = Math.PI * (3 - Math.sqrt(5));

      for (let i = 0; i < count; i++) {
        const y = 1 - (i / (count - 1)) * 2;
        const radiusAtY = Math.sqrt(1 - y * y);
        const theta = phi * i + Math.random() * 0.15;
        const r = R * (0.85 + Math.random() * 0.13);
        positions[i * 3] = Math.cos(theta) * radiusAtY * r;
        positions[i * 3 + 1] = y * r;
        positions[i * 3 + 2] = Math.sin(theta) * radiusAtY * r;
      }
      
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      pointsObj.geometry = geometry;
    }
  }

  function dispose() {
    functionalNodes = [];
    nodeSprites = [];
    coreMesh = null;
    coreWireframe = null;
    pointsObj = null;
  }

  // Expose
  window.SphereNodes = {
    init,
    update,
    updateNodeTexture,
    updateCoreTexture,
    setPerformanceMode,
    getFunctionalNodes: () => functionalNodes,
    getNodeSprites: () => nodeSprites,
    getCoreMesh: () => coreMesh,
    dispose
  };
})();
