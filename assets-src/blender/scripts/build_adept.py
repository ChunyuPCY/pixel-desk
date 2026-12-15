"""Build the pixel-styled low-poly Ploopy Adept model.

Outputs:
  public/models/adept.glb
  assets-src/blender/adept/adept.blend
  assets-src/blender/renders/adept-assembled.png
  assets-src/blender/renders/adept-exploded.png

Run:
  blender --background --python assets-src/blender/scripts/build_adept.py
"""

from __future__ import annotations

import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import bpy

from blender_common import (  # noqa: E402
    BLENDER_DIR,
    PUBLIC_MODELS,
    PUBLIC_RENDERS,
    RENDERS_DIR,
    add_box,
    add_cylinder,
    add_sphere,
    add_torus,
    apply_explode,
    cleanup_unused,
    export_glb,
    join_objects,
    make_material,
    print_stats,
    render_poster,
    reset_scene,
)

PARTS_EXPLODE = {
    "ball": (0, 5.6, 0),
    "top_shell": (0, 3.2, 0),
    "buttons": (0, 4.5, 0.4),
    "switches": (0, 2.0, 0.2),
    "pcb": (0, 0.4, -1.0),
    "bearings": (0, 0.5, 0),
    "base": (0, -1.6, 0),
    "ble_mod": (2.6, 0.8, -1.6),
}


def build():
    reset_scene()

    mat_case = make_material("Adept_Case", "#2c2d31", roughness=0.9)
    mat_case_top = make_material("Adept_TopShell", "#34363b", roughness=0.92)
    mat_button = make_material("Adept_Buttons", "#3f4249", roughness=0.78)
    mat_ball = make_material("Adept_Ball", "#17181c", roughness=0.12, coat=0.65)
    mat_pcb = make_material("Adept_PCB", "#2f6f60", roughness=0.62)
    mat_chip = make_material("Adept_Chip", "#1b1c20", roughness=0.5)
    mat_metal = make_material("Adept_Metal", "#a7abb2", roughness=0.32, metallic=0.8)
    mat_mod = make_material("Adept_BLE_Mod", "#3c9388", roughness=0.55)
    mat_gold = make_material("Adept_Gold", "#d9b25f", roughness=0.35, metallic=0.75)
    mat_switch = make_material("Adept_Switch", "#4a2b2b", roughness=0.65)
    mat_bearing = make_material("Adept_Bearing", "#c3c7cc", roughness=0.25, metallic=0.9)
    mat_pad = make_material("Adept_Pad", "#9c9182", roughness=0.95)
    mat_usb = make_material("Adept_USB", "#b9bdc4", roughness=0.3, metallic=0.85)

    # --- base -----------------------------------------------------------
    base = add_box("base", (12.0, 9.0, 1.5), (0, 0, 1.0), mat_case, bevel=0.45, bevel_segments=2)
    feet = [
        add_cylinder(f"foot_{i}", 0.42, 0.22, (x, y, 0.12), mat_case, vertices=16)
        for i, (x, y) in enumerate([(-4.9, -3.5), (4.9, -3.5), (-4.9, 3.5), (4.9, 3.5)])
    ]
    join_objects([base, *feet], "base")

    # --- PCB + electronics ---------------------------------------------
    board = add_box("pcb_board", (9.8, 7.3, 0.24), (0, 0, 1.98), mat_pcb, bevel=0.08, bevel_segments=1)
    sensor = add_box("pcb_sensor", (1.25, 1.15, 0.42), (0, 0, 2.3), mat_chip, bevel=0.06, bevel_segments=1)
    mcu = add_box("pcb_mcu", (1.2, 1.2, 0.22), (2.7, 2.15, 2.21), mat_chip, bevel=0.05, bevel_segments=1)
    usb = add_box("pcb_usb", (1.05, 0.65, 0.44), (0, 3.78, 2.04), mat_usb, bevel=0.12, bevel_segments=2)
    caps = [
        add_box("pcb_cap1", (0.6, 0.42, 0.26), (-2.9, 2.2, 2.2), mat_chip, bevel=0.04, bevel_segments=1),
        add_box("pcb_cap2", (0.45, 0.3, 0.2), (-2.1, 2.6, 2.17), mat_gold, bevel=0.03, bevel_segments=1),
        add_box("pcb_cap3", (0.5, 0.35, 0.22), (1.9, -2.5, 2.19), mat_metal, bevel=0.03, bevel_segments=1),
        add_box("pcb_cap4", (0.4, 0.3, 0.2), (-1.9, -2.4, 2.18), mat_chip, bevel=0.03, bevel_segments=1),
        add_box("pcb_header", (2.2, 0.28, 0.28), (-2.2, -3.05, 2.24), mat_gold, bevel=0.03, bevel_segments=1),
    ]
    join_objects([board, sensor, mcu, usb, *caps], "pcb")

    # --- BLE mod (user's 3-pin mod) ------------------------------------
    mod_board = add_box("mod_board", (2.0, 2.7, 0.2), (3.9, 1.35, 2.42), mat_mod, bevel=0.07, bevel_segments=1)
    mod_chip = add_box("mod_chip", (0.85, 0.85, 0.24), (3.9, 1.1, 2.6), mat_chip, bevel=0.05, bevel_segments=1)
    mod_antenna = add_box("mod_antenna", (0.28, 1.05, 0.14), (4.5, 2.15, 2.57), mat_gold, bevel=0.02, bevel_segments=1)
    mod_pins = [
        add_box(f"mod_pin_{i}", (0.12, 0.16, 0.42), (3.05 + i * 0.22, 0.35, 2.58), mat_gold, bevel=0.02, bevel_segments=1)
        for i in range(3)
    ]
    join_objects([mod_board, mod_chip, mod_antenna, *mod_pins], "ble_mod")

    # --- bearings + friction pads --------------------------------------
    import math

    ball_center_z = 4.65
    bearing_objs = []
    for i, angle_deg in enumerate((90, 210, 330)):
        angle = math.radians(angle_deg)
        b = add_torus(
            f"bearing_{i}",
            0.3,
            0.12,
            (math.cos(angle) * 1.55, math.sin(angle) * 1.55, 3.24),
            mat_bearing,
            major_segments=20,
            minor_segments=8,
        )
        bearing_objs.append(b)
    pads = [
        add_cylinder(f"pad_{i}", 0.34, 0.14, (x, y, 2.5), mat_pad, vertices=14)
        for i, (x, y) in enumerate([(2.2, 1.9), (-2.2, 1.9), (2.2, -1.9), (-2.2, -1.9)])
    ]
    join_objects([*bearing_objs, *pads], "bearings")

    # --- top shell frame -----------------------------------------------
    ring = add_torus("top_ring", 2.5, 0.55, (0, 0, 2.95), mat_case_top, major_segments=36, minor_segments=10)
    left = add_box("top_left", (2.0, 9.0, 1.0), (-5.0, 0, 2.72), mat_case_top, bevel=0.35)
    right = add_box("top_right", (2.0, 9.0, 1.0), (5.0, 0, 2.72), mat_case_top, bevel=0.35)
    back = add_box("top_back", (8.0, 1.5, 1.0), (0, 3.75, 2.72), mat_case_top, bevel=0.35)
    front = add_box("top_front", (8.0, 1.5, 1.0), (0, -3.75, 2.72), mat_case_top, bevel=0.35)
    join_objects([ring, left, right, back, front], "top_shell")

    # --- buttons (0-3 upper row, 4-5 lower clicks) ----------------------
    button_specs = [
        (-4.25, 2.35, 2.3, 1.55),
        (-1.75, 3.05, 2.2, 1.5),
        (1.75, 3.05, 2.2, 1.5),
        (4.25, 2.35, 2.3, 1.55),
        (-3.4, -3.0, 3.4, 1.9),
        (3.4, -3.0, 3.4, 1.9),
    ]
    button_objs = []
    switch_objs = []
    for i, (x, y, w, d) in enumerate(button_specs):
        button_objs.append(
            add_box(f"btn_{i}", (w, d, 0.5), (x, y, 3.5), mat_button, bevel=0.32, bevel_segments=2)
        )
        switch_objs.append(
            add_box(f"switch_{i}", (0.95, 0.85, 0.62), (x, y, 2.86), mat_switch, bevel=0.1, bevel_segments=1)
        )
    join_objects(button_objs, "buttons")
    join_objects(switch_objs, "switches")

    # --- trackball ------------------------------------------------------
    add_sphere("ball", 2.22, (0, 0, ball_center_z), mat_ball, segments=36, rings=20)

    cleanup_unused()
    print_stats()

    # Export before poster-only offsets.
    export_glb(os.path.join(PUBLIC_MODELS, "adept.glb"))
    os.makedirs(os.path.join(BLENDER_DIR, "adept"), exist_ok=True)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(BLENDER_DIR, "adept", "adept.blend"))

    # --- assemble poster -------------------------------------------------
    os.makedirs(RENDERS_DIR, exist_ok=True)
    render_poster(
        os.path.join(RENDERS_DIR, "adept-assembled.png"),
        target=(0, 0, 2.8),
        camera_location=(13.5, -16.5, 12.5),
        ortho_scale=14.8,
    )

    # --- exploded poster -------------------------------------------------
    for name, vector in PARTS_EXPLODE.items():
        obj = bpy.data.objects.get(name)
        if obj is not None:
            apply_explode(obj, vector, amount=0.85)
    bpy.context.view_layer.update()
    render_poster(
        os.path.join(RENDERS_DIR, "adept-exploded.png"),
        target=(0.2, 0.2, 4.9),
        camera_location=(17.0, -22.0, 19.0),
        ortho_scale=21.5,
    )


if __name__ == "__main__":
    build()
