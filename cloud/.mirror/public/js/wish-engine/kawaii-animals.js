/* ===== kawaii-animals.js - 5 kawaii chibi animals (canvas renderer) from the supplied 5_cute_kawaii_animals.zip, wrapped so it does not pollute globals ===== */
(function () {
  'use strict';
  var W = window.W = window.W || {};
/**
 * High-Precision Vector Canvas Renderer for 5 Kawaii Chibi Animals
 * Matches the bold clean brown line-art (#43261d), cel-shaded soft colors,
 * chubby chibi proportions, and multi-pose states (peek, wave, back-walk, front-offer, plushie).
 */

var OUTLINE = '#43261d';

var ANIMAL_THEMES = {
    puppy: {
        name: 'Puppy',
        primary: '#e5a96c',      // Warm golden-tan fur
        secondary: '#fff9f0',    // Cream muzzle, belly, paws
        earColor: '#9c5a32',     // Rich chocolate floppy ears
        earInner: '#f4a4a4',
        noseColor: '#3d2219',
        cheekColor: '#ff9e9e',
        accent: '#e05353',       // Cute collar / tag accent
        plushieRibbon: '#ff6b6b'
    },
    panda: {
        name: 'Panda',
        primary: '#ffffff',      // Crisp white fur
        secondary: '#ffffff',
        earColor: '#332927',     // Charcoal-black ears, eye patches, arms, legs
        earInner: '#594a47',
        noseColor: '#332927',
        cheekColor: '#ff9eb5',
        accent: '#6cc070',       // Bamboo green accent
        plushieRibbon: '#6cc070'
    },
    bunny: {
        name: 'Bunny',
        primary: '#fff5f7',      // Soft snow-pink white fur
        secondary: '#ffffff',
        earColor: '#fff5f7',
        earInner: '#ffb7c5',     // Pastel sakura pink inner ears
        noseColor: '#ff758f',
        cheekColor: '#ff9ebb',
        accent: '#ff8fab',
        plushieRibbon: '#ff8fab'
    },
    bear: {
        name: 'Bear',
        primary: '#9e623c',      // Warm teddy brown
        secondary: '#f5dec9',    // Soft beige snout & belly patch
        earColor: '#9e623c',
        earInner: '#d49a73',
        noseColor: '#3b2116',
        cheekColor: '#f28b82',
        accent: '#f4a261',
        plushieRibbon: '#f4a261'
    },
    kitty: {
        name: 'Kitty',
        primary: '#ffbe6b',      // Warm ginger/calico cream-orange
        secondary: '#fffaf2',    // White muzzle & paws
        earColor: '#ffbe6b',
        earInner: '#ffa6b6',
        noseColor: '#ff758f',
        cheekColor: '#ff9aa2',
        accent: '#ff6b8b',
        plushieRibbon: '#ff6b8b'
    }
};

class AnimalRenderer {
    static drawCharacter(ctx, type, options = {}) {
        const {
            x = 0,
            y = 0,
            scale = 1,
            pose = 'front',      // 'peek', 'stand', 'walkBack', 'walkFrontLook', 'offer', 'love', 'plushie'
            walkPhase = 0,
            waveAngle = 0,
            blink = false,
            holdAngle = -0.35    // POV holding hand angle
        } = options;

        const theme = ANIMAL_THEMES[type] || ANIMAL_THEMES.puppy;

        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        if (pose === 'plushie') {
            this.drawPlushie(ctx, type, theme);
        } else if (pose === 'walkBack') {
            this.drawBackWalk(ctx, type, theme, walkPhase, holdAngle);
        } else if (pose === 'walkFrontLook') {
            this.drawFrontLookBack(ctx, type, theme, walkPhase, holdAngle);
        } else {
            this.drawFrontPose(ctx, type, theme, pose, walkPhase, waveAngle, blink);
        }

        ctx.restore();
    }

    // Helper for bold uniform cartoon outline + fill
    static strokeFill(ctx, fillStyle, lineWidth = 4.2) {
        if (fillStyle) {
            ctx.fillStyle = fillStyle;
            ctx.fill();
        }
        ctx.lineWidth = lineWidth;
        ctx.strokeStyle = OUTLINE;
        ctx.stroke();
    }

    // ==========================================
    // 1. FRONT / OFFER / PEEK / WAVE / LOVE POSE
    // ==========================================
    static drawFrontPose(ctx, type, theme, pose, walkPhase, waveAngle, blink) {
        const bounce = Math.abs(Math.sin(walkPhase)) * 5;
        ctx.translate(0, -bounce);

        // --- TAIL (Behind Body) ---
        this.drawTail(ctx, type, theme, walkPhase, false);

        // --- LEGS ---
        const leftLegY = pose === 'offer' ? 68 : 66 + Math.sin(walkPhase) * 3;
        const rightLegY = pose === 'offer' ? 68 : 66 - Math.sin(walkPhase) * 3;
        const legFill = type === 'panda' ? theme.earColor : theme.primary;

        // Left Foot
        ctx.beginPath();
        ctx.ellipse(-20, leftLegY, 15, 13, 0, 0, Math.PI * 2);
        this.strokeFill(ctx, legFill);

        // Right Foot
        ctx.beginPath();
        ctx.ellipse(20, rightLegY, 15, 13, 0, 0, Math.PI * 2);
        this.strokeFill(ctx, legFill);

        // --- CHUBBY CHIBI TORSO ---
        ctx.beginPath();
        ctx.moveTo(-34, 15);
        ctx.bezierCurveTo(-42, 42, -38, 68, 0, 68);
        ctx.bezierCurveTo(38, 68, 42, 42, 34, 15);
        ctx.closePath();
        this.strokeFill(ctx, theme.primary);

        // Belly Patch
        if (type === 'panda') {
            // Panda black chest/shoulder band
            ctx.beginPath();
            ctx.ellipse(0, 22, 33, 14, 0, 0, Math.PI);
            this.strokeFill(ctx, theme.earColor, 3.5);
        } else {
            ctx.beginPath();
            ctx.ellipse(0, 44, 21, 18, 0, 0, Math.PI * 2);
            ctx.fillStyle = theme.secondary;
            ctx.fill();
        }

        // --- ARMS ---
        const armFill = type === 'panda' ? theme.earColor : theme.primary;

        if (pose === 'peek') {
            // Cute paws gripping the edge of "HERE" text
            ctx.beginPath();
            ctx.ellipse(36, 18, 14, 10, 0.2, 0, Math.PI * 2);
            this.strokeFill(ctx, armFill);

            ctx.beginPath();
            ctx.ellipse(34, 44, 14, 10, -0.1, 0, Math.PI * 2);
            this.strokeFill(ctx, armFill);
        } else if (pose === 'wave') {
            // Left arm waving up near head
            ctx.save();
            ctx.translate(-34, 20);
            ctx.rotate(-2.3 + Math.sin(waveAngle) * 0.35);
            ctx.beginPath();
            ctx.ellipse(0, 16, 11, 18, 0, 0, Math.PI * 2);
            this.strokeFill(ctx, armFill);
            ctx.restore();

            // Right arm relaxed
            ctx.save();
            ctx.translate(34, 24);
            ctx.rotate(-0.35);
            ctx.beginPath();
            ctx.ellipse(0, 14, 11, 16, 0, 0, Math.PI * 2);
            this.strokeFill(ctx, armFill);
            ctx.restore();
        } else if (pose === 'offer') {
            // Left arm relaxed
            ctx.save();
            ctx.translate(-34, 24);
            ctx.rotate(0.35);
            ctx.beginPath();
            ctx.ellipse(0, 14, 11, 16, 0, 0, Math.PI * 2);
            this.strokeFill(ctx, armFill);
            ctx.restore();

            // Right arm extended toward the shop/item!
            ctx.save();
            ctx.translate(32, 24);
            ctx.rotate(-1.05);
            ctx.beginPath();
            ctx.ellipse(0, 18, 12, 20, 0, 0, Math.PI * 2);
            this.strokeFill(ctx, armFill);
            // Cute white paw tip for puppy/kitty
            if (type === 'puppy' || type === 'kitty') {
                ctx.beginPath();
                ctx.arc(0, 30, 9, 0, Math.PI * 2);
                ctx.fillStyle = theme.secondary;
                ctx.fill();
            }
            ctx.restore();
        } else if (pose === 'love') {
            // Left arm happy raise
            ctx.save();
            ctx.translate(-34, 22);
            ctx.rotate(0.75 + Math.sin(waveAngle) * 0.15);
            ctx.beginPath();
            ctx.ellipse(0, 15, 11, 17, 0, 0, Math.PI * 2);
            this.strokeFill(ctx, armFill);
            ctx.restore();

            // Right arm holding POV hand
            ctx.save();
            ctx.translate(33, 24);
            ctx.rotate(-0.7);
            ctx.beginPath();
            ctx.ellipse(0, 17, 12, 19, 0, 0, Math.PI * 2);
            this.strokeFill(ctx, armFill);
            ctx.restore();
        } else {
            // Standard idle arms
            ctx.save();
            ctx.translate(-34, 24);
            ctx.rotate(0.32);
            ctx.beginPath();
            ctx.ellipse(0, 14, 11, 16, 0, 0, Math.PI * 2);
            this.strokeFill(ctx, armFill);
            ctx.restore();

            ctx.save();
            ctx.translate(34, 24);
            ctx.rotate(-0.32);
            ctx.beginPath();
            ctx.ellipse(0, 14, 11, 16, 0, 0, Math.PI * 2);
            this.strokeFill(ctx, armFill);
            ctx.restore();
        }

        // --- HEAD & EARS ---
        this.drawHeadFront(ctx, type, theme, pose, blink);
    }

    static drawHeadFront(ctx, type, theme, pose, blink) {
        ctx.save();
        ctx.translate(0, -18);

        // 1. EARS (Behind Head)
        this.drawEars(ctx, type, theme, false);

        // 2. MAIN CHIBI HEAD SHAPE (Wide & squishy cheeks like the red panda in video)
        ctx.beginPath();
        ctx.moveTo(0, -44);
        ctx.bezierCurveTo(36, -44, 52, -24, 50, 2);
        ctx.bezierCurveTo(48, 24, 26, 32, 0, 32);
        ctx.bezierCurveTo(-26, 32, -48, 24, -50, 2);
        ctx.bezierCurveTo(-52, -24, -36, -44, 0, -44);
        ctx.closePath();
        this.strokeFill(ctx, theme.primary);

        // 3. SPECIES-SPECIFIC FACE MARKINGS
        if (type === 'puppy') {
            // Cute cream muzzle + eyebrow spots
            ctx.beginPath();
            ctx.ellipse(0, 14, 22, 15, 0, 0, Math.PI * 2);
            ctx.fillStyle = theme.secondary;
            ctx.fill();

            // Cute tan eyebrow dots
            ctx.fillStyle = theme.earColor;
            ctx.beginPath();
            ctx.ellipse(-18, -14, 5, 3.2, -0.2, 0, Math.PI * 2);
            ctx.ellipse(18, -14, 5, 3.2, 0.2, 0, Math.PI * 2);
            ctx.fill();
        } else if (type === 'panda') {
            // Iconic tilted kawaii black eye patches
            ctx.fillStyle = theme.earColor;
            ctx.beginPath();
            ctx.ellipse(-20, -1, 13, 10, -0.35, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(20, -1, 13, 10, 0.35, 0, Math.PI * 2);
            ctx.fill();
        } else if (type === 'bunny') {
            // Soft fluffy cheek tufts
            ctx.fillStyle = theme.secondary;
            ctx.beginPath();
            ctx.ellipse(0, 14, 20, 13, 0, 0, Math.PI * 2);
            ctx.fill();
        } else if (type === 'bear') {
            // Classic teddy snout patch
            ctx.beginPath();
            ctx.ellipse(0, 13, 21, 15, 0, 0, Math.PI * 2);
            ctx.fillStyle = theme.secondary;
            ctx.fill();
        } else if (type === 'kitty') {
            // Forehead ginger stripes + white muzzle
            ctx.fillStyle = theme.secondary;
            ctx.beginPath();
            ctx.ellipse(0, 14, 22, 14, 0, 0, Math.PI * 2);
            ctx.fill();

            // Forehead stripes
            ctx.strokeStyle = '#d97b29';
            ctx.lineWidth = 3.5;
            ctx.beginPath();
            ctx.moveTo(0, -41);
            ctx.lineTo(0, -29);
            ctx.moveTo(-11, -39);
            ctx.lineTo(-9, -30);
            ctx.moveTo(11, -39);
            ctx.lineTo(9, -30);
            ctx.stroke();

            // Whiskers
            ctx.strokeStyle = OUTLINE;
            ctx.lineWidth = 2.6;
            ctx.beginPath();
            ctx.moveTo(-36, 4); ctx.lineTo(-47, 1);
            ctx.moveTo(-36, 11); ctx.lineTo(-47, 12);
            ctx.moveTo(36, 4); ctx.lineTo(47, 1);
            ctx.moveTo(36, 11); ctx.lineTo(47, 12);
            ctx.stroke();
        }

        // 4. ROSY BLUSH CHEEKS
        ctx.fillStyle = theme.cheekColor;
        ctx.globalAlpha = 0.65;
        ctx.beginPath();
        ctx.ellipse(-28, 11, 7.5, 4.5, 0, 0, Math.PI * 2);
        ctx.ellipse(28, 11, 7.5, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        // 5. EYES (Expressive glossy kawaii eyes or happy arcs)
        if (pose === 'love') {
            // Happy closed curved eyes (^ ^) like the "LOVE U" frame
            ctx.strokeStyle = OUTLINE;
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(-19, 1, 7, Math.PI * 1.15, Math.PI * 1.85);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(19, 1, 7, Math.PI * 1.15, Math.PI * 1.85);
            ctx.stroke();
        } else if (blink) {
            ctx.strokeStyle = OUTLINE;
            ctx.lineWidth = 3.8;
            ctx.beginPath();
            ctx.moveTo(-25, 0); ctx.lineTo(-13, 0);
            ctx.moveTo(13, 0); ctx.lineTo(25, 0);
            ctx.stroke();
        } else {
            // Left Eye
            ctx.fillStyle = type === 'panda' ? '#1a1413' : OUTLINE;
            ctx.beginPath();
            ctx.arc(-19, -1, 6.2, 0, Math.PI * 2);
            ctx.fill();
            // White shine dot
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(-21, -3, 2.4, 0, Math.PI * 2);
            ctx.fill();

            // Right Eye
            ctx.fillStyle = type === 'panda' ? '#1a1413' : OUTLINE;
            ctx.beginPath();
            ctx.arc(19, -1, 6.2, 0, Math.PI * 2);
            ctx.fill();
            // White shine dot
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(17, -3, 2.4, 0, Math.PI * 2);
            ctx.fill();
        }

        // 6. NOSE & MOUTH
        ctx.fillStyle = theme.noseColor;
        ctx.beginPath();
        ctx.ellipse(0, 7, 5.2, 3.6, 0, 0, Math.PI * 2);
        ctx.fill();

        if (pose === 'offer' || pose === 'love' || pose === 'wave') {
            // Happy open 'D' kawaii smile with pink tongue!
            ctx.beginPath();
            ctx.moveTo(-9, 12);
            ctx.lineTo(9, 12);
            ctx.bezierCurveTo(9, 24, -9, 24, -9, 12);
            ctx.closePath();
            ctx.fillStyle = '#7a2828';
            ctx.fill();
            ctx.lineWidth = 3;
            ctx.strokeStyle = OUTLINE;
            ctx.stroke();

            // Tongue
            ctx.beginPath();
            ctx.ellipse(0, 18, 5, 3.2, 0, 0, Math.PI * 2);
            ctx.fillStyle = '#ff7b89';
            ctx.fill();
        } else {
            // Cute ':3' cat/puppy muzzle smile
            ctx.strokeStyle = OUTLINE;
            ctx.lineWidth = 3.2;
            ctx.beginPath();
            ctx.moveTo(0, 10);
            ctx.lineTo(0, 14);
            ctx.arc(-5, 14, 5, 0, Math.PI * 0.85);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(5, 14, 5, Math.PI * 0.15, Math.PI);
            ctx.stroke();
        }

        ctx.restore();
    }

    // ==========================================
    // 2. BACK WALKING POSE (Holding User's Hand!)
    // ==========================================
    static drawBackWalk(ctx, type, theme, walkPhase, holdAngle) {
        const bob = Math.abs(Math.sin(walkPhase)) * 6;
        const leftStep = Math.sin(walkPhase) * 6;
        const rightStep = -Math.sin(walkPhase) * 6;

        ctx.translate(0, -bob);

        const legFill = type === 'panda' ? theme.earColor : theme.primary;
        const armFill = type === 'panda' ? theme.earColor : theme.primary;

        // --- LEGS (Walking alternating bounce) ---
        ctx.beginPath();
        ctx.ellipse(-20, 68 + leftStep, 16, 14, 0, 0, Math.PI * 2);
        this.strokeFill(ctx, legFill);

        ctx.beginPath();
        ctx.ellipse(20, 68 + rightStep, 16, 14, 0, 0, Math.PI * 2);
        this.strokeFill(ctx, legFill);

        // --- LEFT ARM (Swinging freely while walking) ---
        ctx.save();
        ctx.translate(-35, 22);
        ctx.rotate(0.75 + Math.sin(walkPhase) * 0.25);
        ctx.beginPath();
        ctx.ellipse(0, 16, 12, 18, 0, 0, Math.PI * 2);
        this.strokeFill(ctx, armFill);
        ctx.restore();

        // --- CHUBBY BACK TORSO ---
        ctx.beginPath();
        ctx.moveTo(-36, 14);
        ctx.bezierCurveTo(-44, 44, -40, 70, 0, 70);
        ctx.bezierCurveTo(40, 70, 44, 44, 36, 14);
        ctx.closePath();
        this.strokeFill(ctx, theme.primary);

        // Panda back shoulder band
        if (type === 'panda') {
            ctx.beginPath();
            ctx.ellipse(0, 22, 35, 15, 0, 0, Math.PI);
            this.strokeFill(ctx, theme.earColor, 3.5);
        }

        // --- TAIL (In front of back torso, wagging!) ---
        this.drawTail(ctx, type, theme, walkPhase, true);

        // --- HEAD (Back View) ---
        ctx.save();
        ctx.translate(0, -18);
        this.drawEars(ctx, type, theme, true);

        ctx.beginPath();
        ctx.moveTo(0, -45);
        ctx.bezierCurveTo(38, -45, 54, -24, 52, 2);
        ctx.bezierCurveTo(50, 25, 28, 34, 0, 34);
        ctx.bezierCurveTo(-28, 34, -50, 25, -52, 2);
        ctx.bezierCurveTo(-54, -24, -38, -45, 0, -45);
        ctx.closePath();
        this.strokeFill(ctx, theme.primary);

        // Cute back-of-head stripes for Kitty
        if (type === 'kitty') {
            ctx.strokeStyle = '#d97b29';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(0, -42); ctx.lineTo(0, -24);
            ctx.moveTo(-14, -39); ctx.lineTo(-11, -26);
            ctx.moveTo(14, -39); ctx.lineTo(11, -26);
            ctx.stroke();
        }
        ctx.restore();

        // --- RIGHT ARM EXTENDED BACK TOWARD VIEWER ("Hold My Hand" POV!) ---
        this.drawPovHoldingArm(ctx, type, theme, holdAngle);
    }

    // ==========================================
    // 3. WALKING WHILE LOOKING BACK AT YOU (Frame 00:16-00:18)
    // ==========================================
    static drawFrontLookBack(ctx, type, theme, walkPhase, holdAngle) {
        const bob = Math.abs(Math.sin(walkPhase)) * 6;
        const leftStep = Math.sin(walkPhase) * 6;
        const rightStep = -Math.sin(walkPhase) * 6;

        ctx.translate(0, -bob);

        const legFill = type === 'panda' ? theme.earColor : theme.primary;
        const armFill = type === 'panda' ? theme.earColor : theme.primary;

        // Tail behind
        this.drawTail(ctx, type, theme, walkPhase, false);

        // Legs
        ctx.beginPath();
        ctx.ellipse(-20, 68 + leftStep, 16, 14, 0, 0, Math.PI * 2);
        this.strokeFill(ctx, legFill);

        ctx.beginPath();
        ctx.ellipse(20, 68 + rightStep, 16, 14, 0, 0, Math.PI * 2);
        this.strokeFill(ctx, legFill);

        // Left arm swinging
        ctx.save();
        ctx.translate(-35, 22);
        ctx.rotate(0.75 + Math.sin(walkPhase) * 0.25);
        ctx.beginPath();
        ctx.ellipse(0, 16, 12, 18, 0, 0, Math.PI * 2);
        this.strokeFill(ctx, armFill);
        ctx.restore();

        // Torso
        ctx.beginPath();
        ctx.moveTo(-36, 14);
        ctx.bezierCurveTo(-44, 44, -40, 70, 0, 70);
        ctx.bezierCurveTo(40, 70, 44, 44, 36, 14);
        ctx.closePath();
        this.strokeFill(ctx, theme.primary);

        if (type === 'panda') {
            ctx.beginPath();
            ctx.ellipse(0, 22, 35, 15, 0, 0, Math.PI);
            this.strokeFill(ctx, theme.earColor, 3.5);
        }

        // Smiling Front Head turned toward viewer
        this.drawHeadFront(ctx, type, theme, 'stand', false);

        // Right arm still holding user's hand!
        this.drawPovHoldingArm(ctx, type, theme, holdAngle);
    }

    // ==========================================
    // POV EXTENDED PAW (Matches iconic foreshortened sleeve/paw in video)
    // ==========================================
    static drawPovHoldingArm(ctx, type, theme, holdAngle) {
        ctx.save();
        ctx.translate(32, 22);
        ctx.rotate(holdAngle);

        const armFill = type === 'panda' ? theme.earColor :
                        type === 'puppy' ? theme.earColor :
                        type === 'bear' ? '#6e3f22' : theme.primary;

        // Foreshortened thick chubby paw reaching forward toward camera
        ctx.beginPath();
        ctx.moveTo(-6, -12);
        ctx.bezierCurveTo(22, -20, 56, -24, 62, 0);
        ctx.bezierCurveTo(66, 22, 26, 24, -4, 14);
        ctx.closePath();
        this.strokeFill(ctx, armFill, 4.5);

        // Soft paw pad highlight on tip
        if (type === 'bunny' || type === 'kitty' || type === 'puppy') {
            ctx.beginPath();
            ctx.ellipse(48, 0, 10, 14, 0, 0, Math.PI * 2);
            ctx.fillStyle = theme.secondary;
            ctx.fill();
        }
        ctx.restore();
    }

    // ==========================================
    // 4. MINI CHIBI PLUSHIE KEYCHAIN VERSION
    // ==========================================
    static drawPlushie(ctx, type, theme) {
        // Keychain metal ring on ear
        ctx.strokeStyle = '#6c757d';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(-38, -42, 9, 0, Math.PI * 2);
        ctx.stroke();

        // Draw cute slightly squished chibi version
        ctx.save();
        ctx.scale(1.05, 0.92);
        this.drawFrontPose(ctx, type, theme, 'stand', 0, 0, false);
        ctx.restore();

        // Cute plushie neck ribbon/bow
        ctx.fillStyle = theme.plushieRibbon;
        ctx.strokeStyle = OUTLINE;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 14);
        ctx.lineTo(-14, 7);
        ctx.lineTo(-14, 21);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, 14);
        ctx.lineTo(14, 7);
        ctx.lineTo(14, 21);
        ctx.closePath();
        ctx.fill(); ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 14, 5, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
    }

    // ==========================================
    // SPECIES-SPECIFIC EARS
    // ==========================================
    static drawEars(ctx, type, theme, isBack) {
        if (type === 'puppy') {
            // Adorable floppy puppy ears!
            ctx.save();
            ctx.translate(-42, -24);
            ctx.rotate(0.35);
            ctx.beginPath();
            ctx.ellipse(0, 16, 13, 24, 0, 0, Math.PI * 2);
            this.strokeFill(ctx, theme.earColor);
            ctx.restore();

            ctx.save();
            ctx.translate(42, -24);
            ctx.rotate(-0.35);
            ctx.beginPath();
            ctx.ellipse(0, 16, 13, 24, 0, 0, Math.PI * 2);
            this.strokeFill(ctx, theme.earColor);
            ctx.restore();
        } else if (type === 'panda' || type === 'bear') {
            // Round chubby bear/panda ears
            ctx.beginPath();
            ctx.arc(-34, -36, 15, 0, Math.PI * 2);
            this.strokeFill(ctx, theme.earColor);
            if (!isBack) {
                ctx.beginPath();
                ctx.arc(-34, -36, 7.5, 0, Math.PI * 2);
                ctx.fillStyle = theme.earInner;
                ctx.fill();
            }

            ctx.beginPath();
            ctx.arc(34, -36, 15, 0, Math.PI * 2);
            this.strokeFill(ctx, theme.earColor);
            if (!isBack) {
                ctx.beginPath();
                ctx.arc(34, -36, 7.5, 0, Math.PI * 2);
                ctx.fillStyle = theme.earInner;
                ctx.fill();
            }
        } else if (type === 'bunny') {
            // Tall cute upright bunny ears (slightly tilted)
            ctx.save();
            ctx.translate(-22, -40);
            ctx.rotate(-0.15);
            ctx.beginPath();
            ctx.ellipse(0, -24, 12, 30, 0, 0, Math.PI * 2);
            this.strokeFill(ctx, theme.earColor);
            if (!isBack) {
                ctx.beginPath();
                ctx.ellipse(0, -22, 6, 20, 0, 0, Math.PI * 2);
                ctx.fillStyle = theme.earInner;
                ctx.fill();
            }
            ctx.restore();

            ctx.save();
            ctx.translate(22, -40);
            ctx.rotate(0.18);
            ctx.beginPath();
            ctx.ellipse(0, -24, 12, 30, 0, 0, Math.PI * 2);
            this.strokeFill(ctx, theme.earColor);
            if (!isBack) {
                ctx.beginPath();
                ctx.ellipse(0, -22, 6, 20, 0, 0, Math.PI * 2);
                ctx.fillStyle = theme.earInner;
                ctx.fill();
            }
            ctx.restore();
        } else if (type === 'kitty') {
            // Triangular pointed kawaii cat ears
            // Left Ear
            ctx.beginPath();
            ctx.moveTo(-42, -16);
            ctx.lineTo(-44, -52);
            ctx.lineTo(-14, -38);
            ctx.closePath();
            this.strokeFill(ctx, theme.earColor);
            if (!isBack) {
                ctx.beginPath();
                ctx.moveTo(-37, -21);
                ctx.lineTo(-39, -43);
                ctx.lineTo(-20, -34);
                ctx.closePath();
                ctx.fillStyle = theme.earInner;
                ctx.fill();
            }

            // Right Ear
            ctx.beginPath();
            ctx.moveTo(42, -16);
            ctx.lineTo(44, -52);
            ctx.lineTo(14, -38);
            ctx.closePath();
            this.strokeFill(ctx, theme.earColor);
            if (!isBack) {
                ctx.beginPath();
                ctx.moveTo(37, -21);
                ctx.lineTo(39, -43);
                ctx.lineTo(20, -34);
                ctx.closePath();
                ctx.fillStyle = theme.earInner;
                ctx.fill();
            }
        }
    }

    // ==========================================
    // SPECIES-SPECIFIC TAILS
    // ==========================================
    static drawTail(ctx, type, theme, walkPhase, isBack) {
        const wag = Math.sin(walkPhase * 1.4) * 0.25;
        ctx.save();
        ctx.translate(isBack ? -12 : -28, 52);
        ctx.rotate(wag);

        if (type === 'puppy') {
            ctx.beginPath();
            ctx.ellipse(-12, -8, 14, 8, -0.5, 0, Math.PI * 2);
            this.strokeFill(ctx, theme.earColor);
        } else if (type === 'panda' || type === 'bear' || type === 'bunny') {
            // Fluffy pom-pom tail
            ctx.beginPath();
            ctx.arc(isBack ? 12 : -6, 2, 13, 0, Math.PI * 2);
            this.strokeFill(ctx, type === 'panda' ? '#332927' : theme.secondary);
        } else if (type === 'kitty') {
            // Curled striped kitty tail
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.bezierCurveTo(-24, -4, -32, -26, -16, -34);
            ctx.bezierCurveTo(-6, -38, -2, -24, -12, -20);
            ctx.bezierCurveTo(-18, -16, -12, -8, 2, -6);
            ctx.closePath();
            this.strokeFill(ctx, theme.primary);
        }
        ctx.restore();
    }
}

  W.kawaiiArt = { AnimalRenderer: AnimalRenderer, ANIMAL_THEMES: ANIMAL_THEMES };
})();
