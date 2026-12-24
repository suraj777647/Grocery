import { useEffect, useRef } from "react";
import { assets } from "../assets/assets";

const GROCERY_SPRITES = [
  assets.apple_image,
  assets.orange_image,
  assets.banana_image_1,
  assets.tomato_image,
  assets.carrot_image,
  assets.amul_milk_image,
  assets.brown_bread_image,
  assets.cheese_image,
  assets.grapes_image_1,
  assets.mango_image_1,
  assets.spinach_image_1,
  assets.eggs_image,
];

const Grocery3DBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let animationId;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      mouse.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    window.addEventListener("resize", handleResize);
    canvas.addEventListener("mousemove", handleMouseMove);

    // Preload grocery item images
    const loadedImages = GROCERY_SPRITES.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });

    // 3D floating grocery items inside the store aisle
    const items = Array.from({ length: 18 }, (_, i) => ({
      x: (Math.random() - 0.5) * 1.9,
      y: (Math.random() - 0.5) * 1.1,
      z: Math.random() * 1.0,
      speed: 0.0018 + Math.random() * 0.0018,
      bobOffset: Math.random() * Math.PI * 2,
      tilt: (Math.random() - 0.5) * 0.25,
      imgIndex: i % loadedImages.length,
    }));

    let aisleOffset = 0;

    const draw = (time) => {
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Deep supermarket ambient background
      const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
      bgGrad.addColorStop(0, "#052e16");
      bgGrad.addColorStop(0.5, "#064e3b");
      bgGrad.addColorStop(1, "#022c22");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      const vpX = width * 0.52 + mouse.x * 35;
      const vpY = height * 0.46 + mouse.y * 20;

      // 3D Aisle perspective grid & shelves
      aisleOffset = (aisleOffset + 0.008) % 1;

      // Ceiling light glow
      const glow = ctx.createRadialGradient(vpX, vpY, 10, vpX, vpY, width * 0.65);
      glow.addColorStop(0, "rgba(52, 211, 153, 0.28)");
      glow.addColorStop(0.45, "rgba(16, 185, 129, 0.08)");
      glow.addColorStop(1, "rgba(2, 44, 34, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Perspective shelf & floor depth rings
      for (let i = 0; i < 10; i++) {
        const t = ((i + aisleOffset) / 10);
        const depth = Math.pow(t, 2.1);
        const boxW = width * (0.08 + depth * 1.15);
        const boxH = height * (0.06 + depth * 1.05);
        const x = vpX - boxW / 2;
        const y = vpY - boxH / 2;

        ctx.strokeStyle = `rgba(110, 231, 183, ${0.04 + depth * 0.14})`;
        ctx.lineWidth = 1 + depth * 1.5;
        ctx.strokeRect(x, y, boxW, boxH);

        // Shelf horizontal racks on left & right walls
        const shelfAlpha = 0.05 + depth * 0.12;
        ctx.strokeStyle = `rgba(167, 243, 208, ${shelfAlpha})`;
        ctx.beginPath();
        ctx.moveTo(0, y + boxH * 0.25);
        ctx.lineTo(x, y + boxH * 0.25);
        ctx.moveTo(x + boxW, y + boxH * 0.25);
        ctx.lineTo(width, y + boxH * 0.25);
        ctx.moveTo(0, y + boxH * 0.72);
        ctx.lineTo(x, y + boxH * 0.72);
        ctx.moveTo(x + boxW, y + boxH * 0.72);
        ctx.lineTo(width, y + boxH * 0.72);
        ctx.stroke();
      }

      // Vanishing perspective rays (aisle walls & floor)
      ctx.strokeStyle = "rgba(110, 231, 183, 0.12)";
      ctx.lineWidth = 1.2;
      const corners = [
        [0, 0],
        [width, 0],
        [0, height],
        [width, height],
        [0, height * 0.25],
        [width, height * 0.25],
        [0, height * 0.75],
        [width, height * 0.75],
      ];
      corners.forEach(([cx, cy]) => {
        ctx.beginPath();
        ctx.moveTo(vpX, vpY);
        ctx.lineTo(cx, cy);
        ctx.stroke();
      });

      // Sort items back-to-front for proper 3D painter's algorithm
      items.forEach((item) => {
        item.z -= item.speed;
        if (item.z <= 0.02) {
          item.z = 1.0;
          item.x = (Math.random() - 0.5) * 1.9;
          item.y = (Math.random() - 0.5) * 1.1;
        }
      });

      const sorted = [...items].sort((a, b) => b.z - a.z);

      sorted.forEach((item) => {
        const scale = 1 / (item.z * 2.2 + 0.15);
        const sx = vpX + item.x * width * 0.42 * scale;
        const bob = Math.sin(time * 0.002 + item.bobOffset) * 8 * scale;
        const sy = vpY + item.y * height * 0.38 * scale + bob;
        const size = Math.min(130, 26 * scale);
        const alpha = Math.min(0.95, Math.max(0.08, (1 - item.z) * 1.25));

        const img = loadedImages[item.imgIndex];
        if (img && img.complete && img.naturalWidth > 0) {
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.translate(sx, sy);
          ctx.rotate(Math.sin(time * 0.0012 + item.bobOffset) * item.tilt);

          // Soft 3D halo behind item
          const halo = ctx.createRadialGradient(0, 0, size * 0.1, 0, 0, size * 0.7);
          halo.addColorStop(0, "rgba(255, 255, 255, 0.22)");
          halo.addColorStop(1, "rgba(255, 255, 255, 0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(0, 0, size * 0.7, 0, Math.PI * 2);
          ctx.fill();

          ctx.drawImage(img, -size / 2, -size / 2, size, size);
          ctx.restore();
        }
      });

      animationId = requestAnimationFrame(draw);
    };

    animationId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full object-cover"
      aria-hidden="true"
    />
  );
};

export default Grocery3DBackground;
