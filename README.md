# Notifyi Digital Twin

An interactive 3D digital twin of **Notifyi**, a six-joint desk robot built from four ROBOTIS DYNAMIXEL 2XL430-W250-T modules, with a display face and a hidden webcam. It runs in the browser with three.js; no server is needed.

**One model: mech_M12_kit (2026-12-08).** Since 2026-12-08 the site shows only the current build, so the 3D model, the print files and the assembly guide all describe the same parts. Older builds (M9 to M11e, RC3, the character skins, the bookworms) are no longer on the site; they remain in this repository's history.

**mech_M12_kit:** the robot built only from a delivered Devicemart kit plus parts already owned (four 2XL430 with their X3P cables, an OpenCR, a Raspberry Pi 3 B+, a Waveshare 1.9" display, an OV9726 USB camera, an LB-012 11.1 V battery, a 12 V adapter). No glue, solder, tape, cable ties or bought standoffs:
- screws cut their own thread in printed pilot holes (M2 1.4, M2.5 1.9, M3 2.4 mm, provisional until a printed pilot gauge is tried with the kit's screws); every one of the 44 self-tapping screws has at least 3 mm of plastic and does not bottom out (computed on the CAD);
- printed Pi posts, a printed face plate with a lens tube, one-piece antennas held by one screw, snap clips and velcro pieces replace what is not owned;
- twist-on caps cover the six servo hubs;
- the assembly order plugs every cable while its socket is still open (20 of 20 plugs reachable in a coarse corridor test).

**What you can do:** orbit the model (right-drag or the arrow keys move it on the screen, Shift + arrows turn it), move each joint, jump to poses from the CAD, play the motions that passed the mesh-collision and joint-limit check on this model, and watch the live face (the eyes follow the pointer; click the head to poke it, double-click to wink).

**Tabs:** `3D 모델` (the viewer), `출력 도면` (print.html: the ten Cubicon Single Plus plates to print, each with its .hfb saved from Cubicreator4, its settings read back from the file, Cubicreator's time and weight, and its pieces on the 240 x 190 bed in their paint colours; then the parts kept from the earlier prints, each checked to be the same solid as M12's part), `조립 설명서` (assembly.html: a LEGO-book style guide in 32 steps on the same CAD assembly, screws named as on the Devicemart receipt), `연구 · 논문` (research.html: the research direction, with the live twin playing the context motions; the earlier P1 draft at research_p1.html) and `기준 부품 · 전원 안내` (the parts the model is built around, power, and what is still unverified).

**Status:** a CAD model, not a built robot. Nothing has been printed, assembled, wired or powered; the checks are computed on nominal CAD geometry. Saving and exporting from the local tool are switched off in this copy.

**Contents:** `index.html` and `src/` (the viewer), `motions/` (the motions checked on M12), `assets/mech_M12_kit/` (joint configuration and the CAD assembly as base64 JSON chunks of a slimmed glTF), `assets/mech_M12_kit/print/` (plate STL / 3MF / .hfb, each piece as laid out, per-part STL and a zip, the print table), `assets/assembly/` (the guide's steps). three.js 0.186.1 loads from jsDelivr.

**Third-party geometry:** the actuator meshes are tessellated from the 2XL430 STEP model published by ROBOTIS, and the OpenCR board from ROBOTIS' OpenCR STEP; they remain ROBOTIS's designs.

Generated from the Notifyi project with `scripts/build_static_viewer.py` (2026-12-08).
