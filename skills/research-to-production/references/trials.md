# Worked trials

## A character looks different after an engine migration

The character must remain convincing in cinematic close-ups in the target engine. Keep separate copies of the identity reference, the last accepted build, and an obvious failure. Compare camera position, framing, focal length, pose, exposure, color management, and sampling. Fit with the camera associated with the input mesh. Judge identity separately against the reference. Similar framing alone cannot establish a geometric cause.

Find the first stage that shows the problem. Consider what each stage can rule out, from the evaluated source mesh through export and reimport, engine clay render, basic shading, and final image. Start at the narrowest boundary the evidence supports. For a change in gaze, hold the head shape and lighting fixed and swap eye components and lid margins separately. If replacing only the visible projection reproduces the symptom, that appearance suffices to trigger it. The role of eyelid topology remains open.

After matching the front, check both oblique views, change lighting, or play real motion to reveal camera dependence. Judge likeness at normal viewing size and zoom in to locate defects. In animation, compare hair roots and tips in head-local coordinates. Inspect adjacent frames and a rigid control. Recheck existing error thresholds. A single view cannot establish the shape of the back.

Keep the appearance that preserved identity as a baseline. Test on a copy whether the native rig preserves the silhouette. If export is the first failure, fix it first. If the only fault is a material's lighting response, leave the facial sculpt alone.

## A teammate proposes a custom CSV parser

The input includes quoted commas, embedded newlines, and escaped double quotes. The expected output is a list of the original fields. Check the project's existing parser or the language standard library. Feed the same text to the current splitting logic and the candidate parser. Compare every field to expected values written in advance. Row counts alone miss field errors. Test a malformed quote and check whether the project requires rejection or recovery.

Reuse the standard library if it passes and the caller can consume its fields directly. If the caller splits multiline records before parsing, change how it supplies the input. Consider a custom parser only after confirming the dialect exceeds existing capabilities.
