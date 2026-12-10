# Notifyi Digital Twin

An interactive 3D digital twin of **Notifyi**, a six-joint desk robot built from four ROBOTIS DYNAMIXEL 2XL430-W250-T modules, with a display face and a camera in the head. It runs in the browser with three.js; no server is needed.

**One model: mech_M14_pi5 (2026-12-10).** The site shows only the current build, so the 3D model, the print files and the assembly guide all describe the same parts. Older builds (M9 to M12, RC3, the character skins, the bookworms) are no longer on the site; they remain in this repository's history.

**mech_M14_pi5:** the M12 kit build (a delivered Devicemart kit plus parts already owned: four 2XL430 with their X3P cables, an OpenCR 1.0, a Waveshare 1.9" display, an LB-012 11.1 V battery, a 12 V adapter) with the newly delivered Raspberry Pi 5, Raspberry Pi AI HAT+ (13 TOPS) and Camera Module 3 Wide. The Raspberry Pi 3 B+, the OV9726 USB camera and the BT673 angled USB extension are no longer used. No glue, solder, tape, cable ties or bought standoffs:
- every hole a screw threads into is the screw's core diameter (M2 1.6, M2.5 2.05, M3 2.5 mm) with no lead-in: the screw tip goes in up to its first thread and the rest is driven in; all 35 such holes were measured again on the exported STL;
- the Pi 5 + AI HAT+ stack hangs under the servo deck on the HAT's own M2.5 x 16 mm spacers and two printed rails that key into a 1.5 mm groove under the deck; the board and connector positions come from the Raspberry Pi mechanical drawings;
- the camera sits on four printed posts in the head (M2 x 6), its lens tube located by the face plate; its ribbon runs from the Pi 5's camera connector through the joints;
- 73 screw joints were checked for thread bite, bottoming and tool access on the CAD (0 problems), and the assembly order plugs every cable while its socket is still open (19 of 19 plugs reachable in a coarse corridor test).

**What you can do:** orbit the model (right-drag or the arrow keys move it on the screen, Shift + arrows turn it), move each joint, jump to poses from the CAD, play the 20 motions that passed the mesh-collision and joint-limit check on this model, and watch the live face (the eyes follow the pointer; click the head to poke it, double-click to wink).

**Tabs:** `3D 모델` (the viewer), `출력 도면` (print.html: the eight Cubicon Single Plus plates to print, each with its .hfb saved from Cubicreator4, its settings read back from the file, Cubicreator's time and weight, and its pieces on the 240 x 190 bed in their paint colours; then the parts kept from the earlier prints, each checked to be the same solid as M14's part), `조립 설명서` (assembly.html: a LEGO-book style guide in 33 steps on the same CAD assembly, screws named as on the Devicemart receipt, ending with the shell closed over the wired robot), `연구 · 논문` (research.html: the research direction, with the live twin playing the context motions; the earlier P1 draft at research_p1.html) and `기준 부품 · 전원 안내` (the parts the model is built around, their sources, power, what still has to be bought, and what is unverified).

**Status:** a CAD model, not a built robot. Nothing of M14 has been printed, assembled, wired or powered; the checks are computed on nominal CAD geometry. Saving and exporting from the local tool are switched off in this copy.

**Contents:** `index.html` and `src/` (the viewer), `motions/` (the motions checked on M14), `assets/mech_M14_pi5/` (joint configuration and the CAD assembly as base64 JSON chunks of a slimmed glTF), `assets/mech_M14_pi5/print/` (plate STL / 3MF / .hfb, each piece as laid out, per-part STL and a zip, the print table, the kept parts), `assets/assembly/` (the guide's steps). three.js 0.186.1 loads from jsDelivr.

**Third-party geometry:** the actuator meshes are tessellated from the 2XL430 STEP model published by ROBOTIS, and the OpenCR board from ROBOTIS' OpenCR STEP; they remain ROBOTIS's designs. The Raspberry Pi 5, AI HAT+ and Camera Module 3 Wide are modelled from Raspberry Pi Ltd's published mechanical drawings.

Generated from the Notifyi project with `scripts/build_static_viewer.py` (2026-12-10).
