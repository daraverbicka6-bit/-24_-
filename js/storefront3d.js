const section = document.getElementById("boutique");
const stage = document.getElementById("patisserieStage");
const canvas = document.getElementById("patisserieCanvas");
const loaderEl = document.getElementById("patisserieLoader");
const loaderText = document.getElementById("patisserieLoaderText");

if (section && stage && canvas) {
    let isVisible = false;
    let bootStarted = false;
    let resumeLoop = null;

    /** Dynamically load Three.js and boot the 3D showcase only when near the viewport. */
    async function bootScene() {
        if (bootStarted) return;
        bootStarted = true;

        try {
            const [THREE, { GLTFLoader }, { RoomEnvironment }, { MeshoptDecoder }] =
                await Promise.all([
                    import("three"),
                    import("three/addons/loaders/GLTFLoader.js"),
                    import("three/addons/environments/RoomEnvironment.js"),
                    import("three/addons/libs/meshopt_decoder.module.js"),
                ]);

            const renderer = new THREE.WebGLRenderer({
                canvas,
                antialias: true,
                alpha: true,
                powerPreference: "high-performance",
            });
            renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
            renderer.outputColorSpace = THREE.SRGBColorSpace;
            renderer.toneMapping = THREE.ACESFilmicToneMapping;
            renderer.toneMappingExposure = 1.12;
            renderer.shadowMap.enabled = true;
            renderer.shadowMap.type = THREE.PCFSoftShadowMap;

            const scene = new THREE.Scene();

            const pmremGenerator = new THREE.PMREMGenerator(renderer);
            scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
            scene.environmentIntensity = 0.28;
            pmremGenerator.dispose();

            const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
            camera.position.set(0, 0.08, 2.55);
            camera.lookAt(0, 0.02, 0);

            const hemiLight = new THREE.HemisphereLight(0xffe8d6, 0x1e1312, 0.42);
            scene.add(hemiLight);

            const sunLight = new THREE.DirectionalLight(0xffdfb0, 2.65);
            sunLight.position.set(-4.2, 4.8, 3.8);
            sunLight.castShadow = true;
            sunLight.shadow.mapSize.set(2048, 2048);
            sunLight.shadow.camera.left = -3.0;
            sunLight.shadow.camera.right = 3.0;
            sunLight.shadow.camera.top = 3.0;
            sunLight.shadow.camera.bottom = -3.0;
            sunLight.shadow.camera.near = 0.5;
            sunLight.shadow.camera.far = 16;
            sunLight.shadow.bias = -0.0004;
            sunLight.shadow.normalBias = 0.02;
            scene.add(sunLight);

            const rimLight = new THREE.DirectionalLight(0xb8c6db, 0.45);
            rimLight.position.set(4.5, 2.2, -2.5);
            scene.add(rimLight);

            const pivot = new THREE.Group();
            scene.add(pivot);

            const interiorGlow = new THREE.PointLight(0xffb86c, 1.5, 3.2, 2);
            interiorGlow.position.set(0.35, 0.1, 0.15);
            pivot.add(interiorGlow);

            let modelReady = false;
            let rafId = 0;
            let targetX = 0;
            let targetY = 0;
            let currentX = 0;
            let currentY = 0;
            let facadeCenterY = -0.55;

            const baseYaw = -1.24;
            const basePitch = 0.015;

            function getBaseOffsets() {
                const w = stage.clientWidth || window.innerWidth;
                if (w > 1024) {
                    return { x: 0.48, y: -facadeCenterY - 0.02, camZ: 2.55 };
                }
                return { x: 0.04, y: -facadeCenterY + 0.14, camZ: 3.45 };
            }

            function updateSize() {
                const width = stage.clientWidth || window.innerWidth;
                const height = stage.clientHeight || window.innerHeight;
                renderer.setSize(width, height, false);
                camera.aspect = width / Math.max(height, 1);
                camera.position.z = getBaseOffsets().camZ;
                camera.updateProjectionMatrix();
            }

            updateSize();
            window.addEventListener("resize", updateSize);
            if ("ResizeObserver" in window) {
                new ResizeObserver(updateSize).observe(stage);
            }

            const canParallax =
                window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
                !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

            if (canParallax) {
                section.addEventListener("mousemove", (e) => {
                    const rect = section.getBoundingClientRect();
                    if (!rect.width || !rect.height) return;
                    targetX = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
                    targetY = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
                });

                section.addEventListener("mouseleave", () => {
                    targetX = 0;
                    targetY = 0;
                });
            }

            const clock = new THREE.Clock();

            function animate() {
                if (!isVisible || !modelReady) {
                    rafId = 0;
                    return;
                }
                rafId = requestAnimationFrame(animate);

                const t = clock.getElapsedTime();
                const lerp = 0.055;
                currentX += (targetX - currentX) * lerp;
                currentY += (targetY - currentY) * lerp;

                const offsets = getBaseOffsets();
                const idleY = Math.sin(t * 0.65) * 0.015;
                const idleYaw = Math.sin(t * 0.4) * 0.015;

                pivot.rotation.y = baseYaw + idleYaw + currentX * 0.14;
                pivot.rotation.x = basePitch + currentY * 0.05;
                pivot.position.x = offsets.x - currentX * 0.12;
                pivot.position.y = offsets.y + idleY + currentY * 0.06;

                renderer.render(scene, camera);
            }

            resumeLoop = () => {
                if (isVisible && modelReady && !rafId) {
                    animate();
                }
            };

            const gltfLoader = new GLTFLoader();
            gltfLoader.setMeshoptDecoder(MeshoptDecoder);
            gltfLoader.load(
                "juste_desserts_patisserie.glb",
                (gltf) => {
                    const model = gltf.scene;
                    const box = new THREE.Box3().setFromObject(model);
                    const size = box.getSize(new THREE.Vector3());
                    const center = box.getCenter(new THREE.Vector3());

                    const maxDim = Math.max(size.x, size.y, size.z) || 1;
                    const targetScale = 4.2 / maxDim;

                    model.scale.setScalar(targetScale);
                    model.position.set(
                        -center.x * targetScale,
                        -center.y * targetScale,
                        -center.z * targetScale
                    );

                    model.traverse((child) => {
                        if (!child.isMesh) return;
                        const mat = Array.isArray(child.material) ? child.material[0] : child.material;
                        const isGlass = mat && (mat.transparent || mat.opacity < 0.98);
                        child.castShadow = !isGlass;
                        child.receiveShadow = true;
                    });

                    pivot.add(model);
                    model.updateMatrixWorld(true);

                    const leftWin = model.getObjectByName("Left_Window_Display");
                    const rightWin = model.getObjectByName("Right_Window_Display");
                    if (leftWin || rightWin) {
                        const winBox = new THREE.Box3();
                        if (leftWin) winBox.expandByObject(leftWin);
                        if (rightWin) winBox.expandByObject(rightWin);
                        if (!winBox.isEmpty()) {
                            const winCenter = winBox.getCenter(new THREE.Vector3());
                            facadeCenterY = winCenter.y;
                            interiorGlow.position.set(winCenter.x, winCenter.y + 0.05, winCenter.z);
                        }
                    }

                    modelReady = true;
                    if (loaderEl) {
                        loaderEl.classList.add("is-hidden");
                    }
                    resumeLoop();
                },
                (progress) => {
                    if (!loaderText) return;
                    if (progress.total > 0) {
                        const pct = Math.min(99, Math.round((progress.loaded / progress.total) * 100));
                        loaderText.textContent = `Loading 3D boutique… ${pct}%`;
                    } else {
                        const mb = (progress.loaded / (1024 * 1024)).toFixed(1);
                        loaderText.textContent = `Loading 3D boutique… ${mb} MB`;
                    }
                },
                () => {
                    if (loaderText) {
                        loaderText.textContent = "3D preview requires HTTP server (Live Server)";
                    }
                    const spinner = loaderEl ? loaderEl.querySelector(".storefront-spinner") : null;
                    if (spinner) spinner.style.display = "none";
                }
            );
        } catch {
            if (loaderText) {
                loaderText.textContent = "3D preview unavailable offline";
            }
            const spinner = loaderEl ? loaderEl.querySelector(".storefront-spinner") : null;
            if (spinner) spinner.style.display = "none";
        }
    }

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                isVisible = entries[0]?.isIntersecting ?? true;
                if (isVisible) {
                    bootScene();
                    if (resumeLoop) resumeLoop();
                }
            },
            { threshold: 0.01, rootMargin: "400px 0px" }
        );
        observer.observe(section);
    } else {
        isVisible = true;
        bootScene();
    }
}
