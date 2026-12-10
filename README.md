# Notifyi Digital Twin

An interactive 3D digital twin of **Notifyi**, a six-joint desk robot built from four ROBOTIS DYNAMIXEL 2XL430-W250-T modules, with a display face and a camera in the head. It runs in the browser with three.js; no server is needed.

**One build: mech_M17_dualcam (2026-12-11), in two camera fittings.** The site shows only the current build, so the 3D model, the print files and the assembly guide all describe the same parts. The model list offers `mech_M17_dualcam` (the OV9726 USB camera, fitted now) and `mech_M17_dualcam_csi` (the Camera Module 3 Wide on a 500 mm Pi 5 cable, for later); every printed part is the same in both except the camera carrier, and both carriers are in the print files. Older builds remain in this repository's history.

**mech_M17_dualcam:** the M12 kit build with the Raspberry Pi 5 and the AI HAT+ (13 TOPS) under the servo deck, as in M14. What changed:
- the face box and the face plate are one print: its 2.5 mm front wall is the mask (display window 43.32 x 23.30 mm, lens hole d 10), the display glass 0.5 mm behind it;
- the camera sits on a printed carrier held to the cradle by two M2 x 8 screws; swapping the OV9726 for the Camera Module 3 Wide means swapping the carrier and the cable, nothing else is reprinted;
- the OV9726's USB plug leaves the rear shell through a 21.6 x 19.5 mm window under a printed cap (two M2 x 8);
- every hole a screw threads into is round and the screw's core diameter (M2 1.6, M2.5 2.05, M3 2.5 mm); all 48 were measured again on the exported STL;
- every printed part but the face box prints without support (checked by an overhang analysis of each part as laid on the bed); the face box prints rear rim down with support inside it only;
- 80 screw joints were checked for thread bite, bottoming and tool access on the CAD (0 problems), and the assembly order plugs every cable while its socket is still open (20 of 20 plugs reachable in a coarse corridor test).

**What you can do:** orbit the model (right-drag or the arrow keys move it on the screen, Shift + arrows turn it), move each joint, jump to poses from the CAD, play the 20 motions that passed the mesh-collision and joint-limit check on this build, and watch the live face (the eyes follow the pointer; click the head to poke it, double-click to wink).

**Tabs:** `3D 모델` (the viewer), `출력 도면` (print.html: every printed part of the robot on seven Cubicon Single Plus plates, unchanged parts riding with their earlier settings, each plate with its .hfb saved from Cubicreator4, its settings read back from the file, Cubicreator's time and weight; supports only inside the face box, no brim), `조립 설명서` (assembly.html: a LEGO-book style guide in 36 steps on the same CAD assembly, screws named as on the Devicemart receipt, with a last step for the camera swap), `연구 · 논문` (research.html, the research direction with the live twin; the earlier P1 draft at research_p1.html) and `기준 부품 · 전원 안내` (the parts the model is built around and what is unverified).

**Status:** a CAD model, not a built robot. Nothing of M17 has been printed, assembled, wired or powered; the checks are computed on nominal CAD geometry. Saving and exporting from the local tool are switched off in this copy.

**Contents:** `index.html` and `src/` (the viewer), `motions/` (the motions checked on M17), `assets/mech_M17_dualcam/` and `assets/mech_M17_dualcam_csi/` (joint configuration and the CAD assembly as base64 JSON chunks of a slimmed glTF), `assets/mech_M17_dualcam/print/` (plate STL / 3MF / .hfb, each piece as laid out, per-part STL and a zip, the print table), `assets/assembly/` (the guide's steps). three.js 0.186.1 loads from jsDelivr.

**Third-party geometry:** the actuator meshes are tessellated from the 2XL430 STEP model published by ROBOTIS, and the OpenCR board from ROBOTIS' OpenCR STEP; they remain ROBOTIS's designs. The Raspberry Pi 5, AI HAT+ and Camera Module 3 Wide are modelled from Raspberry Pi Ltd's published mechanical drawings.

Generated from the Notifyi project with `scripts/build_static_viewer.py` (2026-12-11).
