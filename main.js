const STATUS_BAR_H = 24;
const LAUNCHER_H = 36;
const DESKTOP_CHROME_BOTTOM = STATUS_BAR_H + LAUNCHER_H;

const MIN_W = 220;
const MIN_H = 160;

/**
 * @typedef {{ src: string; alt?: string; fit?: 'contain' | 'cover' | 'wide'; position?: string }} ProjectImage
 * @typedef {{ heading?: string; body?: string; bullets?: string[] }} ProjectPanelBlock
 * @typedef {{
 *   heading: string;
 *   body?: string;
 *   bullets?: string[];
 *   image?: ProjectImage;
 *   variant?: 'divider' | 'panel';
 *   imageSide?: boolean;
 *   imageLeft?: boolean;
 *   imageHalf?: boolean;
 *   bulletsHeading?: string;
 *   imageFirst?: boolean;
 *   blocks?: ProjectPanelBlock[];
 *   panelHeadingStyle?: 'band';
 *   treeBlocks?: boolean;
 * }} ProjectSection
 * @typedef {{ title: string; sections: ProjectSection[]; images?: ProjectImage[]; noMedia?: boolean }} ProjectDetail
 */

/** Projects rendered with the terminal layout (wide panel, ls bands, tree rows). */
const TERMINAL_PROJECTS = new Set(["more-work"]);

/** @type {Record<string, ProjectDetail>} */
const PROJECTS = {
  "chip-design": {
    title: "TSMC_180NM_TAPEOUTS.TXT — NOTEPAD.EXE",
    images: [
      { src: "images/IMG_9642.JPG", alt: "Chip design photo 1" },
      { src: "images/IMG_9643.JPG", alt: "Chip design photo 2" },
      { src: "images/sar_adc_die.jpg", alt: "Packaged SAR ADC die with wire bonds, and close-up of the die", fit: "wide" },
    ],
    sections: [
      {
        heading: "",
        body: "I was on Cornell Custom Silicon Systems (C2S2), a student-run chip design team. I worked on the analog subteam, where we taped out a 4.44 MS/s 8-bit differential SAR ADC in TSMC 180 nm. No one was going to hand us the design files, so we figured it out ourselves, working through Cadence Virtuoso and a lot of shared notes. We were one of the only <a href='https://asicnetwork.net/'>undergraduate teams</a> in the country taping out our own chips, and the silicon came back working.",
      },
      {
        heading: "What we built",
        bullets: [
          "Binary-weighted CDAC with IMCS switching, which uses roughly half the capacitors and switching energy of a conventional SAR",
          "Bottom-plate sampling, so charge injection cancels as common mode in the differential design",
          "Double-tail comparator with kickback cancellation and zero static power",
        ],
      },
      {
        heading: "",
        body: "When the chips came back, the linearity was solid, and we digitized and reconstructed a real scrub jay call.",
      },
      {
        heading: "",
        body: "From there we explored two side projects: a novel adiabatic Flash ADC that hit ~80 µW total power (~30× lower than our SAR) using charge-recovery logic, and an asynchronous SAR ADC that self-timed between bit decisions instead of waiting on a clock.",
      },
      {
        heading: "Links",
        bullets: [
          "<a href='https://github.com/cornell-c2s2'>GitHub</a>",
          "<a href='https://www.c2s2.dev'>Team site</a>",
          "<a href='https://rcyaon.github.io/notebook/c2s2.html'>Post-silicon test summary</a>",
        ],
      },
    ],
  },
  drone: {
    title: "MOTION_STUDIO.TXT — NOTEPAD.EXE",
    images: [{ src: "images/DylanV2.jpg", alt: "Drone project", fit: "cover" }],
    sections: [
      {
        heading: "",
        body: "Designed a 4-layer mixed-signal PCB for a quadcopter flight controller (sensing, motor control, power delivery, the whole thing), then wrote the firmware to actually fly it. Spent an embarrassing amount of time on IMU noise characterization. It now flies stably in 6-DOF, which felt like magic the first time and still kind of does.",
      },
      {
        heading: "Links",
        bullets: [
          "<a href='https://github.com/cornellmotionstudio'>GitHub</a>",
          "<a href='https://rcyaon.github.io/notebook/teachingworkshops.html'>Lessons from running workshops</a>"
        ],
      },
    ],
  },

  "brokaw-bandgap-ptat": {
    title: "TINY_TAPEOUT.TXT — NOTEPAD.EXE",
    sections: [
      {
        imageSide: true,
        heading: "Brokaw Bandgap Voltage Reference",
        body:
          "A bandgap voltage reference on the SKY130 PDK, holding a stable ~1.2V across temperature, process, and supply variation. The Brokaw topology cancels a voltage that falls with temperature against a current that rises with it, then sums the two. Designed, simulated, and laid out in Cadence, xschem, and Magic VLSI.",
        bulletsHeading: "Links",
        bullets: [
          "<a href='https://github.com/rcyaon/brokaw-bandgap'>GitHub repository</a>",
          "<a href='https://rcyaon.github.io/brokaw-bandgap/'>GDS viewer</a>",
        ],
        image: {
          src: "images/chip.png",
          alt: "Brokaw bandgap reference GDS layout",
          position: "center bottom",
        },
      },
      { variant: "divider" },
      { heading: "All-digital Voltage Droop Monitor" },
      {
        imageFirst: true,
        image: {
          src: "images/droop_gds.png",
          alt: "Voltage droop monitor GDS layout",
          fit: "wide",
        },
        body:
          "When a chip suddenly draws a lot of current, the supply rail sags for a moment, and that droop is what makes timing fail before anything else does. It measures the supply indirectly through delay: logic runs slower on a drooping rail, so a tuned delay line clocked against a reference edge turns a voltage dip into a digital code.",
      },
      {
        heading: "Links",
        bullets: [
          "<a href='https://github.com/rcyaon/droop-detector'>GitHub repository</a>",
          "<a href='https://gds-viewer.tinytapeout.com/?pdk=sky130A&model=https%3A%2F%2Frcyaon.github.io%2Fdroop-detector%2F%2Ftinytapeout.oas'>GDS viewer</a>",
        ],
      },
    ],
  },

  chipalooza: {
    title: "CHIPALOOZA.TXT — NOTEPAD.EXE",
    sections: [
      {
        heading: "Bidirectional Level Shifter",
        imageSide: true,
        imageHalf: true,
        image: {
          src: "https://opencircuitdesign.com/chipalooza/images/MPC9639.jpg",
          alt: "Chipalooza bidirectional level shifter",
          fit: "contain",
        },
        body:
          "A 4-channel level shifter that passes signals back and forth between 1.2V and 3.3V, on the IHP SG13CMOS5L open-source PDK. Basically a TI SN74LVC8T245, except it lives inside the chip.\n" +
          "The tricky part of going both ways is making sure the two sides never fight over the same wire. So each driver lets go right away but waits about 2 ns before grabbing on. There's also a test mode that loops the whole thing into a ring oscillator, divided down by 16 so you can actually measure it. Drawn up in xschem and laid out in KLayout.",
        bulletsHeading: "Links",
        bullets: [
          "<a href='https://github.com/rcyaon/bidir-level-shifter'>GitHub repository</a>",
          "<a href='https://rcyaon.github.io/bidir-level-shifter/'>Layout viewer</a>",
          "<a href='https://opencircuitdesign.com/chipalooza/challenge-2.html'>Chipalooza challenge #2</a>",
        ],
      },
      { variant: "divider" },
      {
        heading: "Inductorless L-Band LNA",
        imageSide: true,
        imageLeft: true,
        image: {
          src: "https://opencircuitdesign.com/chipalooza/images/gf180mcu_ocd_chipalooza.png",
          alt: "Chipalooza GF180MCU chip layout",
          fit: "contain",
        },
        body:
          "An inductorless low-noise amplifier on GF180MCU, built entirely with open-source tools. It's a first step toward a full L-band downconverter.",
        bulletsHeading: "Links",
        bullets: [
          "<a href='https://github.com/sckzor/CMOS_LNA'>GitHub repository</a>",
          "<a href='https://rcyaon.github.io/cmos-lna/'>Layout viewer</a>",
          "<a href='https://opencircuitdesign.com/chipalooza/challenge-3.html'>Chipalooza challenge #3</a>",
        ],
      },
    ],
  },

  favorites: {
    title: "FAVORITES.TXT — NOTEPAD.EXE",
    noMedia: true,
    sections: [
      {
        isHtml: true,
        body: `<p><i>(In no order)</i></p>

<p>Alice Rohrwacher, La Chimera</p>
<img src="images/films/la-chimera.jpg" loading="lazy" width="300" style="border: 1px solid #6f6f6f;" alt="Still from La Chimera">
<br>

<p>Ken Loach, Kes</p>
<img src="images/films/kes.jpg" loading="lazy" width="300" style="border: 1px solid #6f6f6f;" alt="Still from Kes"> 
<br>

<p>Joseph Losey, Mr. Klein</p>
<img src="images/films/mr-klein.jpg" loading="lazy" width="300" style="border: 1px solid #6f6f6f;" alt="Still from Mr. Klein">
<br>

<p>Abbas Kiarostami, طعم گيلاس</p>
<img src="images/films/taste-of-cherry.jpg" loading="lazy" width="300" style="border: 1px solid #6f6f6f;" alt="Still from Taste of Cherry">
<br>

<p>Robert Bresson, Le Diable probablement</p>
<img src="images/films/le-diable-probablement.jpg" loading="lazy" width="300" style="border: 1px solid #6f6f6f;" alt="Still from Le Diable probablement">
<br>

<p>Matt Johnson, BlackBerry</p>
<img src="images/films/blackberry.jpg" loading="lazy" width="300" style="border: 1px solid #6f6f6f;" alt="Still from BlackBerry">
<br>

`,
      },
    ],
  },


  "more-work": {
    title: "MORE.TXT — NOTEPAD.EXE",
    noMedia: true,
    sections: [
      {
        // Dropdown with the jobs that used to be the "experience" folder.
        variant: "group",
        heading: "work experience",
        sections: [
          {
            variant: "panel",
            panelHeadingStyle: "band",
            treeBlocks: "flat",
            heading: "‎ GlobalFoundries",
            blocks: [
              {
                heading: "Device Engineering Intern (Summer 2026)",
                bullets: [
                  "Built test infrastructure for emerging memory (eNVM) on the 22FDX process: a test block that can send programmable write pulses or an analog bias to any bit line, word line or source line in the array, all through one configurable path.",
                  "Compared candidate access transistors for MRAM and RRAM cells on 12LP, running Id-Vd sweeps to trade off how much write current each could deliver against how much it leaked.",
                  "Wrote the handoff doc so the work could keep going after I left. The platform is now headed to tapeout and being extended to more memory technologies.",
                ],
              },
            ],
          },
          {
            variant: "panel",
            panelHeadingStyle: "band",
            treeBlocks: "flat",
            heading: "‎ Amazon",
            blocks: [
              {
                heading: "Software Engineering Intern (Summer 2025)",
                bullets: [
                  "Designed and built OfferAnalytics, an AWS service (Lambda, Kotlin, DynamoDB) that flags unusual behavior in cross-border offers. New metrics plug in without changing the core service.",
                  "Set up real-time pipelines from the data warehouse and DynamoDB into CloudWatch and S3, so problems now get caught in under 24 hours instead of 8 days.",
                  "Reworked how alerts escalate across regions, cutting the average time to resolve an incident from 7 days to 6 hours across distributed service teams.",
                ],
              },
            ],
          },
        ],
      },
      {
        // Dropdown listing clubs and projects at Olin.
        variant: "group",
        heading: "around olin",
        count: "(3)",
        sections: [
          {
            // Same tree lines as the work experience entries, without a heading.
            variant: "panel",
            treeBlocks: "flat",
            blocks: [
              {
                bullets: [
                  "Building <a href='https://buildingcmos.github.io'>CMOS</a> (Chips Made by Olin Students) so any Olin undergrad can make a chip by hand.",
                  "Helping lead <a href='https://olincatalyst.org/'>Olin Catalyst</a>, our entrepreneurship hub. I book our speakers and help run <a href='https://olincatalyst.org/track/'>Catalyst Track</a>, our $1k microgrant and mentorship program.",
                  "Getting more Olin students into semiconductors as an EDGE Consortium Fellow. We run the <a href='https://app.notion.com/p/Olin-EDGE-Scholar-Directory-40006a00232f80b69684dc0de1c93965?source=copy_link'>Olin EDGE Scholar Directory</a>, and I built a <a href='https://github.com/rcyaon/semiconductor-jobs'>scraper</a> that tracks semiconductor internships and new-grad roles.",
                ],
              },
            ],
          },
        ],
      },
      {
        // Dropdown with a short note in plain paragraphs.
        variant: "group",
        heading: "previously",
        count: "",
        sections: [
          {
            isHtml: true,
            body: `<div class="more-note">
<p>I got into electronics by taking things apart to see why they worked. That turned into wiring circuits, and later teaching PCB design, JavaScript, and CNC workshops to K-12 students with <a href="https://daysofservice.hackclub.com/" target="_blank" rel="noopener noreferrer">Hack Club<span class="visually-hidden"> (opens in a new tab)</span></a>.</p>
<p>In high school I built <a href="https://csr.samsung.com/en/story/inspiring-journeys/together-we-can-keep-our-school-safe" target="_blank" rel="noopener noreferrer">Pathfinder<span class="visually-hidden"> (opens in a new tab)</span></a>, a mesh of light- and sound-sensing devices that guides crowds to safety during emergencies. CNET covered it, and my team won Samsung Solve for Tomorrow nationally three times, the only school ever to win more than once, for over $300k in prizes. I also built an autonomous soccer robot at MIT MITES.</p>
<p>College took me down to the chip level. I built TinyRV1, a 5-stage pipelined RISC-V processor in Verilog, ran it on a Cyclone V FPGA, and added an accumulate accelerator that cut a benchmark from 126 cycles to 31.</p>
<img class="more-note__img" src="images/rv1.png" alt="TinyRV1 pipelined datapath diagram">
<p>Building chips made me curious about who gets funded in hardware, and why. I was 1&nbsp;of&nbsp;15 in Dorm Room Fund’s Blueprint investor track and externed for the CEO of upskill through Girls in VC. I’m most drawn to American Dynamism: companies rebuilding the chips, factories, and supply chains the country runs on.</p>
<p>Along the way I was an ASML Innovators Scholar (1&nbsp;of&nbsp;20), CrowdStrike NextGen Scholar (1&nbsp;of&nbsp;8), Google Generation Scholar (1&nbsp;of&nbsp;50 in North America), and Amazon Future Engineer.</p>
</div>`,
          },
        ],
      },
    ],
  },

};

const windows = () =>
  Array.from(document.querySelectorAll(".desktop > .window"));

let maxZIndex = 100;

function workAreaSize() {
  return {
    w: window.innerWidth,
    h: Math.max(MIN_H, window.innerHeight - DESKTOP_CHROME_BOTTOM),
  };
}

function bringToFront(clickedWindow) {
  const visible = windows().filter(
    (w) =>
      !w.classList.contains("is-closed") &&
      !w.classList.contains("is-minimized"),
  );
  let highestZ = maxZIndex;
  visible.forEach((w) => {
    const z = parseInt(
      w.style.zIndex || getComputedStyle(w).zIndex || "10",
      10,
    );
    if (z > highestZ) highestZ = z;
  });
  clickedWindow.style.zIndex = String(highestZ + 1);
  maxZIndex = highestZ + 1;
  visible.forEach((w) => {
    if (w !== clickedWindow) {
      const baseZ = parseInt(getComputedStyle(w).zIndex || "10", 10);
      const currentZ = parseInt(w.style.zIndex || String(baseZ), 10);
      if (currentZ > baseZ) w.style.zIndex = String(baseZ);
    }
  });
}

function parsePx(val, fallback) {
  const n = parseFloat(val);
  return Number.isFinite(n) ? n : fallback;
}

function getWindowBox(win) {
  const rect = win.getBoundingClientRect();
  return {
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
  };
}

function getLayoutMobileMaxPx() {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue("--layout-mobile-max")
    .trim();
  const n = parseInt(raw, 10);
  return Number.isFinite(n) ? n : 768;
}

function layoutMobileMediaQuery() {
  return window.matchMedia(`(max-width: ${getLayoutMobileMaxPx()}px)`);
}

function useCssFluidWidth() {
  return layoutMobileMediaQuery().matches;
}

function useSingleWindowMobileMode() {
  return layoutMobileMediaQuery().matches;
}

function exitDesktopWindowLayout() {
  windows().forEach((win) => {
    if (
      win.classList.contains("is-closed") ||
      win.classList.contains("is-minimized")
    ) {
      return;
    }
    if (win.classList.contains("is-maximized")) {
      win.classList.remove("is-maximized");
      restoreBounds(win);
    }
    if (!win.style.width) {
      applyDefaultDimensions(win);
    }
    clampWindowToViewport(win);
  });
}

/** Toggle mobile tab layout vs free-floating resizable windows. */
function syncDesktopLayoutMode(preferredWindow = null) {
  const desktop = document.getElementById("desktop");
  const mobile = useSingleWindowMobileMode();
  if (desktop) {
    desktop.classList.toggle("desktop--mobile", mobile);
  }
  if (mobile) {
    enforceSingleOpenWindowOnMobile(preferredWindow);
  } else {
    exitDesktopWindowLayout();
  }
}

function enforceSingleOpenWindowOnMobile(preferredWindow = null) {
  if (!useSingleWindowMobileMode()) return;

  const visible = windows().filter(
    (w) =>
      !w.classList.contains("is-closed") &&
      !w.classList.contains("is-minimized"),
  );
  if (visible.length <= 1 && !preferredWindow) return;

  const target =
    (preferredWindow &&
    !preferredWindow.classList.contains("is-closed") &&
    !preferredWindow.classList.contains("is-minimized")
      ? preferredWindow
      : visible[visible.length - 1]) || null;
  if (!target) return;

  windows().forEach((win) => {
    if (win === target) return;
    if (
      !win.classList.contains("is-closed") &&
      !win.classList.contains("is-minimized")
    ) {
      win.classList.remove("is-maximized");
      win.classList.add("is-minimized");
    }
  });

  target.classList.add("is-maximized");
  target.style.top = "0px";
  target.style.left = "0px";
  target.style.right = "auto";
  target.style.bottom = "auto";
}

function clampWindowToViewport(win) {
  if (
    win.classList.contains("is-closed") ||
    win.classList.contains("is-minimized")
  )
    return;
  if (win.classList.contains("is-maximized")) return;

  const { w: vw, h: vh } = workAreaSize();
  const rect = win.getBoundingClientRect();
  let left = parsePx(win.style.left, rect.left);
  let top = parsePx(win.style.top, rect.top);
  let width = parsePx(win.style.width, rect.width) || MIN_W;
  let height = parsePx(win.style.height, rect.height) || MIN_H;

  const fluid = useCssFluidWidth();
  if (!fluid) {
    width = Math.min(Math.max(width, MIN_W), vw);
  }
  height = Math.min(Math.max(height, MIN_H), vh);
  const effW = fluid ? rect.width : width;
  const effH = fluid ? rect.height : height;
  left = Math.max(0, Math.min(left, vw - Math.min(effW, vw)));
  top = Math.max(0, Math.min(top, vh - Math.min(effH, vh)));

  win.style.left = `${left}px`;
  win.style.top = `${top}px`;
  if (!fluid) {
    win.style.right = "auto";
    win.style.bottom = "auto";
    win.style.width = `${width}px`;
    win.style.height = `${height}px`;
  } else {
    win.style.width = "";
    win.style.height = "";
  }
}

function saveBounds(win) {
  const b = getWindowBox(win);
  win.dataset.boundsLeft = String(Math.round(b.left));
  win.dataset.boundsTop = String(Math.round(b.top));
  win.dataset.boundsWidth = String(Math.round(b.width));
  win.dataset.boundsHeight = String(Math.round(b.height));
}

function restoreBounds(win) {
  const l = win.dataset.boundsLeft;
  const t = win.dataset.boundsTop;
  const wi = win.dataset.boundsWidth;
  const h = win.dataset.boundsHeight;
  if (l) win.style.left = `${l}px`;
  if (t) win.style.top = `${t}px`;
  if (wi) win.style.width = `${wi}px`;
  if (h) win.style.height = `${h}px`;
}

function closeWindow(win) {
  win.classList.remove("is-minimized");
  win.classList.remove("is-maximized");
  win.classList.add("is-closed");
  updateLauncherState();
}

function minimizeWindow(win) {
  if (useSingleWindowMobileMode()) {
    // Mobile keeps one tab active at all times.
    restoreWindow(win);
    return;
  }
  win.classList.remove("is-closed");
  win.classList.remove("is-maximized");
  win.classList.add("is-minimized");
  updateLauncherState();
}

function restoreWindow(win) {
  win.classList.remove("is-closed", "is-minimized");
  syncDesktopLayoutMode(win);
  if (win.classList.contains("is-maximized")) {
    /* keep maximized */
  } else {
    clampWindowToViewport(win);
  }
  bringToFront(win);
  updateLauncherState();
}

function toggleMaximize(win) {
  if (useSingleWindowMobileMode()) {
    win.classList.add("is-maximized");
    updateLauncherState();
    return;
  }
  if (win.classList.contains("is-maximized")) {
    win.classList.remove("is-maximized");
    restoreBounds(win);
    clampWindowToViewport(win);
  } else {
    saveBounds(win);
    win.classList.add("is-maximized");
    win.style.right = "auto";
    win.style.bottom = "auto";
  }
  updateLauncherState();
}

function wireWindowControls(win) {
  const controls = win.querySelectorAll(".window-control[data-action]");
  controls.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const action = btn.getAttribute("data-action");
      if (action === "close") closeWindow(win);
      else if (action === "minimize") minimizeWindow(win);
      else if (action === "maximize") toggleMaximize(win);
    });
  });
}

function wireResize(win) {
  const handles = win.querySelectorAll(".resize-handle[data-dir]");
  handles.forEach((handle) => {
    handle.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      if (win.classList.contains("is-maximized")) return;
      e.preventDefault();
      e.stopPropagation();
      bringToFront(win);

      const dir = handle.getAttribute("data-dir") || "";
      const startX = e.clientX;
      const startY = e.clientY;
      const box = getWindowBox(win);
      const startLeft = box.left;
      const startTop = box.top;
      const startW = box.width;
      const startH = box.height;
      const { w: vw, h: vh } = workAreaSize();

      function onMove(ev) {
        let left = startLeft;
        let top = startTop;
        let width = startW;
        let height = startH;
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;

        if (dir.includes("e")) width = startW + dx;
        if (dir.includes("s")) height = startH + dy;
        if (dir.includes("w")) {
          width = startW - dx;
          left = startLeft + dx;
        }
        if (dir.includes("n")) {
          height = startH - dy;
          top = startTop + dy;
        }

        width = Math.max(MIN_W, width);
        height = Math.max(MIN_H, height);

        if (dir.includes("w")) {
          const maxLeft = startLeft + startW - MIN_W;
          left = Math.min(Math.max(0, left), maxLeft);
          width = Math.min(width, startLeft + startW - left);
        }
        if (dir.includes("n")) {
          const maxTop = startTop + startH - MIN_H;
          top = Math.min(Math.max(0, top), maxTop);
          height = Math.min(height, startTop + startH - top);
        }

        if (left + width > vw) width = vw - left;
        if (top + height > vh) height = vh - top;
        if (width < MIN_W) {
          width = MIN_W;
          if (dir.includes("w")) left = startLeft + startW - MIN_W;
        }
        if (height < MIN_H) {
          height = MIN_H;
          if (dir.includes("n")) top = startTop + startH - MIN_H;
        }

        win.style.left = `${Math.round(left)}px`;
        win.style.top = `${Math.round(top)}px`;
        win.style.width = `${Math.round(width)}px`;
        win.style.height = `${Math.round(height)}px`;
        win.style.right = "auto";
        win.style.bottom = "auto";
      }

      function onUp() {
        document.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseup", onUp);
      }

      document.addEventListener("mousemove", onMove);
      document.addEventListener("mouseup", onUp);
    });
  });
}

function wireDrag(win) {
  const titleBar = win.querySelector(".title-bar");
  if (!titleBar) return;

  let isDragging = false;
  let initialX = 0;
  let initialY = 0;

  const windowControls = win.querySelector(".window-controls");
  if (windowControls) {
    windowControls.addEventListener("mousedown", (e) => e.stopPropagation());
  }

  titleBar.addEventListener("mousedown", dragStart);

  function dragStart(e) {
    if (e.target.closest(".window-controls")) return;
    if (e.button !== 0) return;
    if (useSingleWindowMobileMode()) return;
    bringToFront(win);
    setActiveLauncher(win);
    if (win.classList.contains("is-maximized")) return;

    const rect = win.getBoundingClientRect();
    if (!useCssFluidWidth()) {
      win.style.right = "auto";
      win.style.bottom = "auto";
      win.style.width = `${rect.width}px`;
      win.style.height = `${rect.height}px`;
    }
    win.style.left = `${rect.left}px`;
    win.style.top = `${rect.top}px`;

    initialX = e.clientX - rect.left;
    initialY = e.clientY - rect.top;
    isDragging = true;
    win.classList.add("active");
    document.addEventListener("mousemove", drag);
    document.addEventListener("mouseup", dragEnd);
    e.preventDefault();
  }

  function drag(e) {
    if (!isDragging) return;
    e.preventDefault();
    const { w: vw, h: vh } = workAreaSize();
    const winRect = win.getBoundingClientRect();
    let currentX = e.clientX - initialX;
    let currentY = e.clientY - initialY;
    const winWidth = winRect.width;
    const winHeight = winRect.height;
    const maxX = vw - winWidth;
    const maxY = vh - winHeight;
    currentX = Math.max(0, Math.min(currentX, maxX));
    currentY = Math.max(0, Math.min(currentY, maxY));
    win.style.left = `${currentX}px`;
    win.style.top = `${currentY}px`;
  }

  function dragEnd() {
    if (!isDragging) return;
    isDragging = false;
    document.removeEventListener("mousemove", drag);
    document.removeEventListener("mouseup", dragEnd);
  }
}

function updateLauncherState() {
  const buttons = document.querySelectorAll(".launcher-btn[data-launch]");
  buttons.forEach((btn) => {
    const id = btn.getAttribute("data-launch");
    const win = document.getElementById(id);
    if (!win) return;
    const hidden =
      win.classList.contains("is-closed") ||
      win.classList.contains("is-minimized");
    btn.classList.toggle("is-window-hidden", hidden);
    btn.setAttribute("aria-expanded", String(!hidden));
    if (hidden) btn.classList.remove("is-window-active");
  });
}

function setActiveLauncher(win) {
  document
    .querySelectorAll(".launcher-btn")
    .forEach((b) => b.classList.remove("is-window-active"));
  const btn = document.querySelector(`.launcher-btn[data-launch="${win.id}"]`);
  if (btn) btn.classList.add("is-window-active");
}

function wireLauncher() {
  document.querySelectorAll(".launcher-btn[data-launch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-launch");
      const win = document.getElementById(id);
      if (!win) return;
      restoreWindow(win);
      setActiveLauncher(win);
      requestAnimationFrame(layoutProjectIconCluster);
    });
  });
}

function wireWindowFocus() {
  windows().forEach((win) => {
    win.addEventListener("mousedown", (e) => {
      if (e.target.closest(".title-bar")) return;
      if (
        win.classList.contains("is-closed") ||
        win.classList.contains("is-minimized")
      )
        return;
      syncDesktopLayoutMode(win);
      bringToFront(win);
      setActiveLauncher(win);
    });
  });
}

function applyDefaultDimensions(win) {
  const dw = win.getAttribute("data-default-width");
  const dh = win.getAttribute("data-default-height");
  if (!win.style.width && dw) win.style.width = `${dw}px`;
  if (!win.style.height && dh) win.style.height = `${dh}px`;
}

/** Grow a window so its content shows without scrolling (clamping still caps it to the viewport). */
function fitWindowToContent(win) {
  const content = win?.querySelector(".window-content");
  if (!content || useCssFluidWidth()) return;
  const overflow = content.scrollHeight - content.clientHeight;
  if (overflow > 0) {
    win.style.height = `${win.offsetHeight + overflow}px`;
    clampWindowToViewport(win);
  }
}

const SCATTER_MARGIN = 14;
const SCATTER_GAP = 18;
/** Windows whose left or top edges are this close read as lined up. */
const SCATTER_MIN_OFFSET = 36;
const SCATTER_SCALES = [1, 0.94, 0.88, 0.82, 0.76, 0.7, 0.64, 0.58];

/** Set once the visitor drags or resizes, so we never move their windows. */
let windowsArrangedByUser = false;

function scatterableWindows() {
  return windows()
    .filter(
      (w) =>
        !w.classList.contains("is-closed") &&
        !w.classList.contains("is-minimized") &&
        !w.classList.contains("is-maximized"),
    )
    .sort(
      (a, b) =>
        b.offsetWidth * b.offsetHeight - a.offsetWidth * a.offsetHeight,
    );
}

function boxesTouch(a, b, gap) {
  return (
    a.left < b.left + b.width + gap &&
    b.left < a.left + a.width + gap &&
    a.top < b.top + b.height + gap &&
    b.top < a.top + a.height + gap
  );
}

/** The cat drawing on the desktop, as a box the windows keep clear of (null when hidden). */
function desktopArtBox() {
  const art = document.querySelector(".desktop-art");
  if (!art) return null;
  const r = art.getBoundingClientRect();
  if (!r.width || !r.height) return null;
  return { left: r.left, top: r.top, width: r.width, height: r.height };
}

function visibleWindowsOverlap() {
  const boxes = scatterableWindows().map((w) => ({
    left: w.offsetLeft,
    top: w.offsetTop,
    width: w.offsetWidth,
    height: w.offsetHeight,
  }));
  const art = desktopArtBox();
  const { w: vw, h: vh } = workAreaSize();
  const artOffScreen =
    art && (art.left < 0 || art.top < 0 || art.left + art.width > vw || art.top + art.height > vh);
  return artOffScreen || boxes.some(
    (a, i) =>
      (art && boxesTouch(a, art, 0)) ||
      boxes.slice(i + 1).some((b) => boxesTouch(a, b, 0)),
  );
}

/** Try random spots, largest window first, clear of any obstacles. Returns null if they can't all fit. */
function findScatter(sizes, vw, vh, minOffset, obstacles = []) {
  const randomIn = (max) =>
    SCATTER_MARGIN + Math.random() * Math.max(0, max - SCATTER_MARGIN * 2);

  for (let attempt = 0; attempt < 120; attempt++) {
    const placed = [];
    for (const size of sizes) {
      if (size.width + SCATTER_MARGIN * 2 > vw) break;
      if (size.height + SCATTER_MARGIN * 2 > vh) break;
      for (let tries = 0; tries < 40; tries++) {
        const box = {
          ...size,
          left: Math.round(randomIn(vw - size.width)),
          top: Math.round(randomIn(vh - size.height)),
        };
        const fits =
          obstacles.every((o) => !boxesTouch(box, o, SCATTER_GAP)) &&
          placed.every(
            (other) =>
              !boxesTouch(box, other, SCATTER_GAP) &&
              Math.abs(box.left - other.left) >= minOffset &&
              Math.abs(box.top - other.top) >= minOffset,
          );
        if (fits) {
          placed.push(box);
          break;
        }
      }
    }
    if (placed.length === sizes.length) return placed;
  }
  return null;
}

/** Sizes to try for the art, largest first; windows never shrink for it, it is hidden instead. */
const ART_SCALES = [1, 0.85, 0.7, 0.55, 0.4];
/** The art always sits in the bottom-right corner of the free space. */
const ART_ANCHORS = [[1, 1]];
const ART_MARGIN_Y = 24;

/** Put the art at an anchor in the work area (same side margin as the windows). */
function placeDesktopArt([fx, fy]) {
  const art = document.querySelector(".desktop-art");
  if (!art) return;
  const { w: vw, h: vh } = workAreaSize();
  const mx = Math.max(24, (vw - 1400) / 2);
  const left = mx + fx * Math.max(0, vw - mx * 2 - art.offsetWidth);
  const top = ART_MARGIN_Y + fy * Math.max(0, vh - ART_MARGIN_Y * 2 - art.offsetHeight);
  art.style.left = `${Math.round(left)}px`;
  art.style.top = `${Math.round(top)}px`;
  art.style.right = "auto";
  art.style.bottom = "auto";
}

/**
 * The desktop art as a field of square dots (8×8 Bayer screen over the drawing's ink).
 * On load it prints in, spiralling out from the middle; the pointer darkens the dots it
 * passes, and they fade back in four steps. Redrawn whenever scatterWindows resizes it.
 */
function initDesktopArt() {
  const c = document.getElementById("desktopArt");
  const ctx = c?.getContext("2d");
  if (!c || !ctx) return;

  const P = 2, DOT = 1.5, BLOCK = 8, SPIN = 1500, SHINE = 520, LIFE = 3000, RADIUS = 48;
  // Resting dots are mid-grey; touched ones go darker, strongest tone last.
  const INK = "#8c8c8c", TONES = ["#6e6e6e", "#4f4f4f", "#2e2e2e", "#111111"];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let plate = null, W = 0, H = 0, cols = 0, bcols = 0;
  let dots = new Int32Array(0), dotBlock = new Int32Array(0);
  let born = new Float32Array(0), lit = new Float32Array(0);
  let start = 0, maxBorn = 0, raf = 0, last = 0, lastPt = null;

  const bayer = (() => {
    let ranks = [[0]];
    for (let n = 1; n < 8; n *= 2)
      ranks = Array.from({ length: n * 2 }, (_, y) =>
        Array.from({ length: n * 2 }, (_, x) =>
          ranks[y % n][x % n] * 4 + [0, 2, 3, 1][2 * (y >= n) + (x >= n)]),
      );
    return Float32Array.from(ranks.flat(), (v) => (v + 0.5) / 64);
  })();
  const jitter = (b) => {
    let h = Math.imul(b, 73856093) ^ 0x9e3779b9;
    h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
    return ((h ^ (h >>> 13)) >>> 0) / 4294967296;
  };

  // Dark pixels of the drawing become ink coverage (alpha).
  const img = new Image();
  img.onload = () => {
    const t = document.createElement("canvas");
    t.width = img.naturalWidth;
    t.height = img.naturalHeight;
    const g = t.getContext("2d", { willReadFrequently: true });
    g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, t.width, t.height), px = d.data;
    for (let i = 0; i < px.length; i += 4) {
      const dark = 255 - (px[i] + px[i + 1] + px[i + 2]) / 3;
      px[i] = px[i + 1] = px[i + 2] = 0;
      px[i + 3] = dark > 40 ? dark : 0;
    }
    g.putImageData(d, 0, 0);
    plate = t;
    measure();
  };
  img.src = c.dataset.src;

  function build() {
    const t = document.createElement("canvas");
    t.width = W;
    t.height = H;
    const g = t.getContext("2d", { willReadFrequently: true });
    g.drawImage(plate, 0, 0, W, H);
    const px = g.getImageData(0, 0, W, H).data;
    cols = Math.ceil(W / P);
    const rows = Math.ceil(H / P);
    bcols = Math.ceil(W / BLOCK);
    // The glyph strokes thin out as the drawing shrinks, so boost their coverage to keep it legible.
    const gain = Math.max(1, plate.width / W);
    const on = [], blk = [];
    for (let r = 0; r < rows; r++)
      for (let q = 0; q < cols; q++) {
        let sum = 0, n = 0;
        for (let y = r * P; y < Math.min(H, r * P + P); y++)
          for (let x = q * P; x < Math.min(W, q * P + P); x++) {
            sum += px[(y * W + x) * 4 + 3];
            n++;
          }
        if (Math.min(1, (sum / n / 255) * gain) <= bayer[(r % 8) * 8 + (q % 8)] * 0.92 + 0.03) continue;
        on.push(r * cols + q);
        blk.push(Math.floor((r * P) / BLOCK) * bcols + Math.floor((q * P) / BLOCK));
      }
    dots = Int32Array.from(on);
    dotBlock = Int32Array.from(blk);

    // Print order per block: a spiral winding out from the middle.
    const cx = W / 2, cy = H / 2, far = Math.hypot(cx, cy) || 1;
    const nb = bcols * Math.ceil(H / BLOCK);
    born = new Float32Array(nb);
    lit = new Float32Array(nb);
    maxBorn = 0;
    for (let b = 0; b < nb; b++) {
      const dx = ((b % bcols) + 0.5) * BLOCK - cx, dy = (Math.floor(b / bcols) + 0.5) * BLOCK - cy;
      const turn = (Math.atan2(dy, dx) / Math.PI / 2 + 1) % 1;
      born[b] = ((turn + (1.6 * Math.hypot(dx, dy)) / far) / 2.6) * SPIN + jitter(b) * 90;
    }
    for (const b of dotBlock) maxBorn = Math.max(maxBorn, born[b]);
  }

  function measure() {
    if (!plate) return;
    const w = Math.round(c.clientWidth), h = Math.round(c.clientHeight);
    if (!w || !h) return;
    if (w === W && h === H) return;
    W = w;
    H = h;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = W * dpr;
    c.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    build();
    if (!start) start = reduceMotion ? -1e9 : performance.now() + 200;
    kick();
  }

  function draw(now) {
    ctx.clearRect(0, 0, W, H);
    const el = now - start;
    let busy = el < maxBorn + SHINE;
    const tones = [[], [], [], []];
    ctx.fillStyle = INK;
    ctx.beginPath();
    for (let i = 0; i < dots.length; i++) {
      const k = dots[i], b = dotBlock[i];
      if (el < born[b]) continue;
      const age = el - born[b], rem = lit[b] - now;
      const glow = Math.max(
        age < SHINE ? 1 - age / SHINE : 0,
        rem > 0 ? Math.ceil((4 * rem) / LIFE) / 4 : 0,
      );
      if (rem > 0) busy = true;
      if (glow > 0) {
        tones[Math.min(3, Math.ceil(glow * 4) - 1)].push(k);
        continue;
      }
      ctx.rect((k % cols) * P, Math.floor(k / cols) * P, DOT, DOT);
    }
    ctx.fill();
    tones.forEach((list, i) => {
      if (!list.length) return;
      ctx.fillStyle = TONES[i];
      ctx.beginPath();
      for (const k of list) ctx.rect((k % cols) * P, Math.floor(k / cols) * P, DOT, DOT);
      ctx.fill();
    });
    return busy;
  }

  function frame(now) {
    raf = 0;
    if (now - last < 1000 / 30) {
      raf = requestAnimationFrame(frame);
      return;
    }
    last = now;
    if (draw(now) && !reduceMotion) raf = requestAnimationFrame(frame);
  }
  function kick() {
    if (!raf) raf = requestAnimationFrame(frame);
  }

  function touch(x, y, now) {
    const q0 = Math.max(0, Math.floor((x - RADIUS) / BLOCK)), q1 = Math.min(bcols - 1, Math.floor((x + RADIUS) / BLOCK));
    const r0 = Math.max(0, Math.floor((y - RADIUS) / BLOCK)), r1 = Math.floor((y + RADIUS) / BLOCK);
    for (let r = r0; r <= r1; r++)
      for (let q = q0; q <= q1; q++) {
        const b = r * bcols + q;
        if (b >= lit.length || Math.hypot((q + 0.5) * BLOCK - x, (r + 0.5) * BLOCK - y) >= RADIUS) continue;
        lit[b] = now + LIFE;
      }
  }

  window.addEventListener(
    "pointermove",
    (e) => {
      if (reduceMotion || !dots.length || !c.offsetParent) return;
      const box = c.getBoundingClientRect();
      const x = e.clientX - box.left, y = e.clientY - box.top;
      if (x < -RADIUS || y < -RADIUS || x > box.width + RADIUS || y > box.height + RADIUS) {
        lastPt = null;
        return;
      }
      const now = performance.now();
      // Fill in between fast moves so the trail has no gaps.
      if (lastPt && now - lastPt.t < 130) {
        const n = Math.ceil(Math.hypot(lastPt.x - x, lastPt.y - y) / 16);
        for (let i = 1; i < n; i++)
          touch(lastPt.x + ((x - lastPt.x) * i) / n, lastPt.y + ((y - lastPt.y) * i) / n, now);
      }
      touch(x, y, now);
      lastPt = { x, y, t: now };
      kick();
    },
    { passive: true },
  );

  new ResizeObserver(measure).observe(c);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) kick();
  });
}

/** Scatter the open windows without overlap or covering the art, shrinking only if the screen demands it. */
function scatterWindows() {
  if (useSingleWindowMobileMode()) return;
  const wins = scatterableWindows();
  if (!wins.length) return;

  const desktop = document.getElementById("desktop");
  desktop?.classList.remove("desktop--no-art");

  const { w: vw, h: vh } = workAreaSize();
  const base = wins.map((win) => ({
    win,
    width: win.offsetWidth,
    height: win.offsetHeight,
  }));

  // Shrink the art step by step before giving up on it.
  desktop?.style.removeProperty("--art-scale");
  const hasArt = Boolean(desktopArtBox());
  const passes = [
    ...(hasArt
      ? ART_SCALES.flatMap((artScale) =>
          ART_ANCHORS.map((anchor) => ({ artScale, anchor, scales: [1] })),
        )
      : []),
    { scales: SCATTER_SCALES, hideArt: hasArt },
  ];

  for (const { artScale, anchor, scales, hideArt } of passes) {
    if (artScale) {
      desktop?.style.setProperty("--art-scale", String(artScale));
      placeDesktopArt(anchor);
    }
    const art = artScale ? desktopArtBox() : null;
    const obstacles = art ? [art] : [];
    for (const minOffset of [SCATTER_MIN_OFFSET, 0]) {
      for (const scale of scales) {
        const sizes = base.map(({ win, width, height }) => {
          win.style.width = `${Math.max(MIN_W, Math.round(width * scale))}px`;
          win.style.height = `${Math.max(MIN_H, Math.round(height * scale))}px`;
          return { win, width: win.offsetWidth, height: win.offsetHeight };
        });
        const layout = findScatter(sizes, vw, vh, minOffset, obstacles);
        if (layout) {
          // No room beside the art: hide it rather than let a window sit on it.
          if (hideArt) desktop?.classList.add("desktop--no-art");
          layout.forEach(({ win, left, top }) => {
            win.style.left = `${left}px`;
            win.style.top = `${top}px`;
            win.style.right = "auto";
            win.style.bottom = "auto";
          });
          return;
        }
      }
    }
  }

  if (hasArt) desktop?.classList.add("desktop--no-art");

  // Too small to separate them: keep original sizes and stay on screen.
  base.forEach(({ win, width, height }) => {
    win.style.width = `${width}px`;
    win.style.height = `${height}px`;
    clampWindowToViewport(win);
  });
}

function openProjectModal(projectId) {
  const data = PROJECTS[projectId];
  const modal = document.getElementById("projectModal");
  const titleEl = document.getElementById("projectModalTitle");
  const bodyEl = document.getElementById("projectModalBody");
  if (!data || !modal || !titleEl || !bodyEl) return;

  const terminal = TERMINAL_PROJECTS.has(projectId);
  modal
    .querySelector(".project-modal__panel")
    ?.classList.toggle("project-modal__panel--more-work", terminal);

  titleEl.textContent = data.title;

  const sectionsHtml = data.sections
    .map((s) => renderBodySection(s, terminal))
    .join("");
  // Projects with per-section images show them inline; the rest get a media block at the end.
  const hasSectionImages = data.sections.some((s) => s.image);
  const mediaHtml =
    data.noMedia === true || hasSectionImages ? "" : renderProjectImageBlock(data);
  bodyEl.innerHTML = sectionsHtml + mediaHtml;

  bodyEl.classList.toggle("project-modal__body--more-work", terminal);
  bodyEl.dataset.project = projectId;

  bodyEl.scrollTop = 0;
  // Return focus to whatever opened the modal once it closes.
  modal._returnFocusTo =
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  setBackgroundInert(true);

  const closeBtn = modal.querySelector(".project-modal__close");
  closeBtn?.focus();
}

/** Hide the desktop behind the modal from keyboard and screen-reader users. */
function setBackgroundInert(inert) {
  const targets = [...windows(), document.getElementById("windowLauncher")];
  targets.forEach((el) => {
    if (!el) return;
    if (inert) el.setAttribute("inert", "");
    else el.removeAttribute("inert");
  });
}

const TREE_TEE = "\u251c\u2500\u2500 "; // "\u251c\u2500\u2500 ", an entry with siblings after it
const TREE_ELBOW = "\u2514\u2500\u2500 "; // "\u2514\u2500\u2500 ", the last entry at its level

/**
 * Branch glyph for one entry. Non-last entries also carry their bar down
 * through wrapped text (see the ::before rule in styles.css).
 */
function renderTreeBranch(isLast) {
  const cls = isLast
    ? "project-modal__tree-branch project-modal__tree-branch--end"
    : "project-modal__tree-branch";
  return `<span class="${cls}">${isLast ? TREE_ELBOW : TREE_TEE}</span>`;
}

/** Lines as one level of `tree` output, each with its ├── / └── branch. */
function renderTreeNodes(lines) {
  return lines
    .map(
      (line, i) =>
        `<div class="project-modal__tree-row">${renderTreeBranch(i === lines.length - 1)}<p>${linkifyText(line)}</p></div>`,
    )
    .join("");
}

/** One body section, with its image beside, above, or below the copy. */
function renderBodySection(s, splitSideImages) {
  if (s.variant === "group") return renderSectionGroup(s, splitSideImages);
  if (s.image && (splitSideImages || s.imageSide)) {
    return renderSectionWithSideImage(s);
  }
  // Image above its copy instead of below it.
  if (s.image && s.imageFirst) {
    return (
      `<div class="project-modal__section-stack">` +
      renderSectionImageBlock(s.image) +
      renderProjectSection(s) +
      `</div>`
    );
  }
  return (
    renderProjectSection(s) + (s.image ? renderSectionImageBlock(s.image) : "")
  );
}

/** Collapsible band that holds several full sections (e.g. Miscellaneous projects with images). */
function renderSectionGroup(s, splitSideImages) {
  const label = s.heading && String(s.heading).trim() ? s.heading : "";
  const inner = (s.sections || [])
    .map((child) => renderBodySection(child, splitSideImages))
    .join("");
  return renderCollapsiblePanel(
    "project-modal__panel-heading project-modal__panel-heading--band",
    label,
    `<div class="project-modal__group-body">${inner}</div>`,
    // `count: ""` hides the count; `open: true` starts the dropdown open.
    s.count ?? `(${(s.sections || []).length})`,
    s.open === true,
  );
}

/** Panel whose band heading is a toggle; its contents start hidden. */
/** `count` is shown in gray after the label, e.g. "(2)" or "5 file(s)". */
function renderCollapsiblePanel(headingClass, label, contentHtml, count, open = false) {
  const lead = label.match(/^[\s\u200e]*/)[0];
  const text = label.slice(lead.length);
  return (
    `<div class="project-modal__experience-panel project-modal__experience-panel--collapsible">` +
    `<details class="project-modal__panel-details"${open ? " open" : ""}>` +
    `<summary class="${headingClass} project-modal__panel-toggle">${escapeHtml(lead)}` +
    `<span class="project-modal__panel-toggle-text">${escapeHtml(text)}</span>` +
    (count ? `<span class="project-modal__panel-count">${escapeHtml(count)}</span>` : "") +
    `<svg class="project-modal__panel-toggle-icon" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" focusable="false">` +
    `<path fill="currentColor" d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>` +
    `</summary>` +
    `<div class="project-modal__panel-content">${contentHtml}</div>` +
    `</details>` +
    `</div>`
  );
}

function renderProjectPanel(s) {
  const label = s.heading && String(s.heading).trim() ? s.heading : "";
  if (!s.blocks || s.blocks.length === 0) return "";
  // No heading: just the tree of lines (e.g. "around olin").
  if (!label) {
    const lines = s.blocks
      .flatMap((b) => [b.body, ...(b.bullets || [])])
      .filter((x) => x && String(x).trim())
      .map((x) => String(x).trim());
    return (
      `<div class="project-modal__experience-panel">` +
      `<div class="project-modal__experience-panel-body project-modal__experience-panel-body--tree">${renderTreeNodes(lines)}</div>` +
      `</div>`
    );
  }
  const headingClass =
    s.panelHeadingStyle === "band"
      ? "project-modal__panel-heading project-modal__panel-heading--band"
      : "project-modal__panel-heading";
  // The first block's heading joins the band line
  // ("GlobalFoundries, Device Engineering Intern (Summer 2026)") and its bullets branch off it.
  const flat = s.blocks[0];
  // A trailing "(Summer 2026)" on the role becomes its own date, set apart.
  const role = flat.heading ? String(flat.heading).trim() : "";
  const dated = role.match(/\s*\(([^)]*\d{4}[^)]*)\)$/);
  const title =
    `<h3 class="${headingClass}">` +
    `<span class="project-modal__band-who">${escapeHtml(label.replace(/^[\s‎]+/, ""))}` +
    (role
      ? `<span class="project-modal__band-sub">, ${escapeHtml(dated ? role.slice(0, dated.index) : role)}</span>`
      : "") +
    `</span>` +
    (dated ? `<span class="project-modal__band-date">${escapeHtml(dated[1])}</span>` : "") +
    `</h3>`;
  const bodyInner = renderTreeNodes(
    [flat.body, ...(flat.bullets || [])]
      .filter((x) => x && String(x).trim())
      .map((x) => String(x).trim()),
  );
  const titleOnly = bodyInner.trim().length === 0;
  const wrapClass = titleOnly
    ? "project-modal__experience-panel project-modal__experience-panel--title-only"
    : "project-modal__experience-panel";
  const bodyClass =
    "project-modal__experience-panel-body project-modal__experience-panel-body--tree";
  return (
    `<div class="${wrapClass}">` +
    title +
    `<div class="${bodyClass}">${bodyInner}</div>` +
    `</div>`
  );
}


function renderProjectSection(s) {
  if (s.variant === "panel") {
    return renderProjectPanel(s);
  }
  if (s.variant === "divider") {
    const label = s.heading && String(s.heading).trim() ? s.heading : "";
    if (!label) {
      return (
        `<div class="project-modal__section-divider project-modal__section-divider--plain" role="presentation"></div>`
      );
    }
    return (
      `<div class="project-modal__section-divider" role="presentation">` +
      `<span class="project-modal__section-divider-text">${escapeHtml(label)}</span>` +
      `</div>`
    );
  }

  // A "Links" list becomes a dropdown: underlined label, link count, and star.
  if (isLinksLabel(s.heading) && s.bullets?.length && !(s.body && String(s.body).trim())) {
    return renderLinksToggle(s.heading, s.bullets);
  }

  let html = "";

  if (s.heading && String(s.heading).trim()) {
    html += `<h3>${escapeHtml(s.heading)}</h3>`;
  }
  if (s.body && String(s.body).trim()) {
    if (s.isHtml) {
      html += s.body;
    } else {
      html += s.body
        .split(/\n+/)
        .filter((p) => p.trim())
        .map((p) => `<p>${linkifyText(p)}</p>`)
        .join("");
    }
  }
  if (s.bullets && s.bullets.length > 0 && isLinksLabel(s.bulletsHeading)) {
    html += renderLinksToggle(s.bulletsHeading, s.bullets);
  } else if (s.bullets && s.bullets.length > 0) {
    if (s.bulletsHeading && String(s.bulletsHeading).trim()) {
      html += `<h3>${escapeHtml(s.bulletsHeading)}</h3>`;
    }
    html +=
      '<ul class="project-modal__bullet-list">' +
      s.bullets.map((item) => `<li>${linkifyText(item)}</li>`).join("") +
      "</ul>";
  }

  return html;
}

function isLinksLabel(label) {
  return /^\s*links\s*$/i.test(String(label || ""));
}

/** Collapsed "Links (n) ★" heading that opens to its list of links. */
function renderLinksToggle(label, bullets) {
  return (
    `<details class="project-modal__panel-details project-modal__links">` +
    `<summary class="project-modal__panel-toggle project-modal__links-toggle">` +
    `<span class="project-modal__panel-toggle-text">${escapeHtml(String(label).trim())}</span>` +
    `<span class="project-modal__panel-count">(${bullets.length})</span>` +
    `<svg class="project-modal__panel-toggle-icon" viewBox="0 0 24 24" width="12" height="12" aria-hidden="true" focusable="false">` +
    `<path fill="currentColor" d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>` +
    `</summary>` +
    '<div class="project-modal__panel-content"><ul class="project-modal__bullet-list">' +
    bullets.map((item) => `<li>${linkifyText(item)}</li>`).join("") +
    "</ul></div>" +
    `</details>`
  );
}

/** Section copy (heading, body, bullets) beside its image. */
function renderSectionWithSideImage(s) {
  const copyHtml = renderProjectSection(s);
  const mediaHtml = s.image ? renderSectionImageBlock(s.image) : "";
  // Uncropped images keep their own shape in a narrow column instead of stretching to the text.
  let mod = s.image?.fit === "contain" ? " project-modal__section-split--contain" : "";
  if (s.imageLeft) mod += " project-modal__section-split--left";
  if (s.imageHalf) mod += " project-modal__section-split--half";
  const copy = `<div class="project-modal__section-split-copy">${copyHtml}</div>`;
  const media = `<div class="project-modal__section-split-media">${mediaHtml}</div>`;
  return (
    `<div class="project-modal__section-split${mod}">` +
    (s.imageLeft ? media + copy : copy + media) +
    `</div>`
  );
}

function linkifyText(str) {
  // Let hand-written <a> tags through (sanitized); escape + auto-link the rest.
  const anchorRegex = /<a\s[^>]*>[\s\S]*?<\/a>/gi;
  let lastIndex = 0;
  let result = "";
  let match;

  while ((match = anchorRegex.exec(str)) !== null) {
    result += linkifyPlainText(str.slice(lastIndex, match.index));
    result += sanitizeAnchor(match[0]);
    lastIndex = match.index + match[0].length;
  }

  result += linkifyPlainText(str.slice(lastIndex));
  return result;
}

function sanitizeAnchor(tag) {
  const hrefMatch = tag.match(/href\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  const href = hrefMatch ? (hrefMatch[1] ?? hrefMatch[2] ?? "") : "";
  const text = tag.replace(/<\/?a\b[^>]*>/gi, "");
  if (!/^(https?:\/\/|mailto:|#|\/)/i.test(href)) return escapeHtml(text);
  const external = /^https?:\/\//i.test(href);
  return (
    `<a href="${escapeAttr(href)}"` +
    (external ? ` target="_blank" rel="noopener noreferrer"` : "") +
    `>${escapeHtml(text)}</a>`
  );
}

function linkifyPlainText(str) {
  const urlRegex = /(https?:\/\/[^\s<]+)/g;
  let lastIndex = 0;
  let result = "";
  let match;

  while ((match = urlRegex.exec(str)) !== null) {
    const url = match[0];
    const start = match.index;
    result += escapeHtml(str.slice(lastIndex, start));
    result += `<a href="${escapeAttr(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(url)}</a>`;
    lastIndex = start + url.length;
  }

  result += escapeHtml(str.slice(lastIndex));
  return result;
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;");
}

function renderProjectFigureHtmlFromImages(images) {
  if (!images || images.length === 0) return "";
  return images
    .map((img, i) => {
      const alt = img.alt || `Project image ${i + 1}`;
      let fitClass = "";
      if (img.fit === "cover") fitClass = " project-modal__image--cover";
      else if (img.fit === "wide") fitClass = " project-modal__image--wide";
      else if (img.fit === "contain") fitClass = " project-modal__image--contain";
      return (
        `<figure class="project-modal__figure">` +
        // position: which part stays in view when the image is cropped (CSS object-position).
        `<img class="project-modal__image${fitClass}" src="${escapeAttr(img.src)}" alt="${escapeHtml(alt)}" loading="lazy"` +
        (img.position ? ` style="object-position: ${escapeAttr(img.position)}"` : "") +
        `>` +
        `</figure>`
      );
    })
    .join("");
}

/**
 * @param {ProjectImage} image
 * @returns {string}
 */
function renderSectionImageBlock(image) {
  const figures = renderProjectFigureHtmlFromImages([image]);
  if (!figures) return "";
  return `<div class="project-modal__media project-modal__media--section">${figures}</div>`;
}

function renderProjectImageBlock(data) {
  const figuresHtml = renderProjectFigureHtmlFromImages(data.images);
  if (!figuresHtml) return "";
  const headingText = data.images.length > 1 ? "Project images" : "Project image";
  return (
    `<div class="project-modal__media">` +
    `<h3 class="project-modal__media-heading">${headingText}</h3>` +
    figuresHtml +
    `</div>`
  );
}

function closeProjectModal() {
  const modal = document.getElementById("projectModal");
  if (!modal) return;
  modal
    .querySelector(".project-modal__panel")
    ?.classList.remove("project-modal__panel--more-work");
  modal.hidden = true;
  document.body.classList.remove("modal-open");
  setBackgroundInert(false);
  const bodyEl = document.getElementById("projectModalBody");
  if (bodyEl) {
    bodyEl.innerHTML = "";
    bodyEl.classList.remove("project-modal__body--more-work");
  }
  const returnTo = modal._returnFocusTo;
  delete modal._returnFocusTo;
  if (returnTo && document.contains(returnTo)) returnTo.focus();
}

function layoutProjectIconCluster() {
  const surface = document.getElementById("projectIconsSurface");
  if (!surface) return;
  const explorer = document.getElementById("fileExplorer");
  if (
    explorer &&
    (explorer.classList.contains("is-closed") ||
      explorer.classList.contains("is-minimized"))
  ) {
    return;
  }

  const icons = [
    ...surface.querySelectorAll(".project-icon-btn[data-project-id]"),
  ];
  if (icons.length === 0) return;

  const gap = 10;
  const rowGap = 8;
  const surfW = surface.clientWidth;
  const surfH = surface.clientHeight;
  if (surfW < 48 || surfH < 48) return;

  const cellW = 112;
  let colsPerRow = 3;
  if (surfW < cellW * 3 + gap * 2 + 8) colsPerRow = 2;
  const rows = [];
  for (let i = 0; i < icons.length; i += colsPerRow) {
    rows.push(icons.slice(i, i + colsPerRow));
  }

  const rowHeights = rows.map((row) =>
    Math.max(...row.map((b) => b.offsetHeight)),
  );
  const totalClusterHeight =
    rowHeights.reduce((sum, h) => sum + h, 0) +
    rowGap * Math.max(0, rows.length - 1);
  const topPad = 4;
  const bottomPad = 8;
  // Icons are absolutely positioned, so reserve room below the last row when scrolling.
  surface.style.minHeight = `${topPad + totalClusterHeight + bottomPad}px`;
  let y = Math.max(topPad, Math.floor((surfH - totalClusterHeight) / 2));

  rows.forEach((row, rowIndex) => {
    let totalW = 0;
    row.forEach((btn, i) => {
      totalW += btn.offsetWidth;
      if (i < row.length - 1) totalW += gap;
    });
    // Pad a short last row so it starts at the left column instead of centering.
    totalW += (colsPerRow - row.length) * (cellW + gap);
    let left = Math.floor((surfW - totalW) / 2);
    const rowHeight = rowHeights[rowIndex];

    row.forEach((btn) => {
      btn.style.position = "absolute";
      btn.style.left = `${Math.max(0, left)}px`;
      btn.style.top = `${y}px`;
      left += btn.offsetWidth + gap;
    });

    y += rowHeight + rowGap;
  });
}

function wireProjectIcons() {
  const surface = document.getElementById("projectIconsSurface");
  if (!surface) return;

  layoutProjectIconCluster();

  surface
    .querySelectorAll(".project-icon-btn[data-project-id]")
    .forEach((btn) => {
      btn.addEventListener("mousedown", (e) => {
        if (e.button !== 0) return;
        let moveThresholdMet = false;
        const startX = e.clientX;
        const startY = e.clientY;
        const startLeft = btn.offsetLeft;
        const startTop = btn.offsetTop;

        function onMove(ev) {
          const dist = Math.hypot(ev.clientX - startX, ev.clientY - startY);
          if (dist > 4) moveThresholdMet = true;
          if (!moveThresholdMet) return;
          ev.preventDefault();
          const dx = ev.clientX - startX;
          const dy = ev.clientY - startY;
          let nl = startLeft + dx;
          let nt = startTop + dy;
          const maxL = Math.max(0, surface.clientWidth - btn.offsetWidth);
          const maxT = Math.max(0, surface.clientHeight - btn.offsetHeight);
          nl = Math.max(0, Math.min(nl, maxL));
          nt = Math.max(0, Math.min(nt, maxT));
          btn.style.left = `${Math.round(nl)}px`;
          btn.style.top = `${Math.round(nt)}px`;
        }

        function onUp() {
          document.removeEventListener("mousemove", onMove);
          document.removeEventListener("mouseup", onUp);
          if (!moveThresholdMet) {
            const id = btn.getAttribute("data-project-id");
            if (id) openProjectModal(id);
          }
        }

        document.addEventListener("mousemove", onMove);
        document.addEventListener("mouseup", onUp);
      });

      btn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const id = btn.getAttribute("data-project-id");
          if (id) openProjectModal(id);
        }
      });
    });
}

function wireProjectModal() {
  const modal = document.getElementById("projectModal");
  if (!modal) return;

  // Opening "Links" beside an image would stretch the image with the text; pin its size instead.
  const bodyEl = document.getElementById("projectModalBody");
  bodyEl?.addEventListener("click", (e) => {
    const summary = e.target.closest(".project-modal__panel-details > summary");
    if (!summary) return;
    const details = summary.parentElement;
    const list = details.querySelector(":scope > .project-modal__panel-content");
    const opening = !details.open;

    if (opening && details.classList.contains("project-modal__links")) {
      const media = summary
        .closest(".project-modal__section-split")
        ?.querySelector(".project-modal__section-split-media");
      if (media) {
        media.style.height = `${media.offsetHeight}px`;
        media.style.alignSelf = "start";
      }
    }

    // Slide the contents open/closed instead of popping them in.
    if (!list || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.preventDefault();
    list.getAnimations().forEach((a) => a.cancel());
    if (opening) {
      details.open = true;
      const h = list.offsetHeight;
      list.animate(
        [
          { height: "0px", opacity: 0, overflow: "hidden" },
          { height: `${h}px`, opacity: 1, overflow: "hidden" },
        ],
        { duration: 280, easing: "ease-out" },
      );
    } else {
      details.classList.add("is-closing");
      const anim = list.animate(
        [
          { height: `${list.offsetHeight}px`, opacity: 1, overflow: "hidden" },
          { height: "0px", opacity: 0, overflow: "hidden" },
        ],
        { duration: 220, easing: "ease-in" },
      );
      anim.onfinish = () => {
        details.classList.remove("is-closing");
        details.open = false;
      };
    }
  });
  bodyEl?.addEventListener(
    "toggle",
    (e) => {
      const details = e.target;
      if (!details.matches?.(".project-modal__links") || details.open) return;
      const media = details
        .closest(".project-modal__section-split")
        ?.querySelector(".project-modal__section-split-media");
      if (media) {
        media.style.height = "";
        media.style.alignSelf = "";
      }
    },
    true,
  );

  modal.querySelectorAll("[data-modal-dismiss]").forEach((el) => {
    el.addEventListener("click", () => closeProjectModal());
  });

  document.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      !document.getElementById("projectModal")?.hidden
    ) {
      closeProjectModal();
    }
  });

  // Keep Tab inside the dialog while it is open.
  modal.addEventListener("keydown", (e) => {
    if (e.key !== "Tab" || modal.hidden) return;
    const panel = modal.querySelector(".project-modal__panel");
    if (!panel) return;
    const focusable = [
      ...panel.querySelectorAll(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      ),
    ].filter((el) => el.offsetParent !== null || el === document.activeElement);
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}

/** Skip link jumps to the About window, restoring it if it was closed. */
function wireSkipLink() {
  const link = document.querySelector(".skip-link");
  const target = document.getElementById("notepad");
  if (!link || !target) return;
  link.addEventListener("click", (e) => {
    e.preventDefault();
    restoreWindow(target);
    setActiveLauncher(target);
    target.focus();
  });
}

/** In-page buttons (outside the file explorer) that open a project window. */
function wireProjectOpeners() {
  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-open-project");
      if (id) openProjectModal(id);
    });
  });
}

function initWindows() {
  windows().forEach((win) => {
    wireWindowControls(win);
    wireResize(win);
    wireDrag(win);
    clampWindowToViewport(win);
  });
}

window.addEventListener("resize", () => {
  syncDesktopLayoutMode();
  windows().forEach((win) => {
    if (!useCssFluidWidth() && !win.style.width) {
      applyDefaultDimensions(win);
    }
    clampWindowToViewport(win);
  });
  if (!windowsArrangedByUser && visibleWindowsOverlap()) scatterWindows();
  layoutProjectIconCluster();
});

document.addEventListener("DOMContentLoaded", () => {
  windows().forEach(applyDefaultDimensions);
  initDesktopArt();
  const notepadWin = document.getElementById("notepad");
  initWindows();
  wireLauncher();
  wireWindowFocus();
  wireProjectIcons();
  wireProjectModal();
  wireProjectOpeners();
  wireSkipLink();
  updateLauncherState();

  requestAnimationFrame(() => {
    requestAnimationFrame(layoutProjectIconCluster);
  });

  if (
    notepadWin &&
    !notepadWin.classList.contains("is-closed") &&
    !notepadWin.classList.contains("is-minimized")
  ) {
    bringToFront(notepadWin);
    setActiveLauncher(notepadWin);
  }
  syncDesktopLayoutMode(notepadWin);
  fitWindowToContent(notepadWin);
  scatterWindows();
  document.getElementById("desktop")?.addEventListener(
    "pointerdown",
    (e) => {
      if (e.target.closest(".title-bar, .resize-handle")) {
        windowsArrangedByUser = true;
      }
    },
    true,
  );
  // The web font changes line heights once it loads, so measure again.
  document.fonts?.ready.then(() => {
    fitWindowToContent(notepadWin);
    if (!windowsArrangedByUser && visibleWindowsOverlap()) scatterWindows();
  });
});
