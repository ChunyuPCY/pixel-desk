"""Build the pixel-styled low-poly KEYPOINT split keyboard model.

Outputs:
  public/models/keypoint.glb
  assets-src/blender/keypoint/keypoint.blend
  assets-src/blender/renders/keypoint-assembled.png
  assets-src/blender/renders/keypoint-exploded.png

Run:
  blender --background --python assets-src/blender/scripts/build_keypoint.py
"""

from __future__ import annotations

import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import bpy

from blender_common import (  # noqa: E402
    BLENDER_DIR,
    PUBLIC_MODELS,
    RENDERS_DIR,
    add_box,
    add_cylinder,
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
    "keycaps": (0, 5.0, 0),
    "switches": (0, 3.2, 0),
    "modules": (0, 3.0, 1.4),
    "top_case": (0, 1.8, 0),
    "pcb": (0, 0.5, 0),
    "battery": (0, -0.5, 0),
    "bottom_case": (0, -2.0, 0),
}

HALF_WIDTH = 8.0
HALF_DEPTH = 6.4
CX = 5.4

# lx is the distance from the half center toward the inner edge (facing the other half).
MAIN_COLS = [-3.2, -2.1, -1.0, 0.1, 1.2]
STAGGER = [-0.25, 0.0, 0.22, 0.12, -0.12]
ROW_Y = [2.35, 1.2, 0.05]
KEY_COLOR_ROWS = [
    ["butter", "cream", "cream", "cream", "lilac"],
    ["pink", "cream", "cream", "cream", "cream"],
    ["sky", "cream", "cream", "cream", "mint"],
]
THUMB_KEYS = [
    # lx, y, rotation (deg), color, shape
    (-2.55, -1.35, 9.0, "pink", "box"),
    (-1.4, -1.98, 4.0, "mint", "box"),
    (-0.2, -2.35, 0.0, "red", "round"),
    (0.98, -2.3, -6.0, "butter", "box"),
    (2.08, -1.92, -12.0, "pink", "box"),
]


def wx(side: int, lx: float) -> float:
    """World X from the per-half 'towards inner edge' coordinate."""
    return side * CX - side * lx


def build_half(side: int, mats: dict, buckets: dict):
    cx = side * CX
    mat_case = mats["case"]
    mat_case_top = mats["case_top"]
    mat_pcb = mats["pcb"]
    mat_chip = mats["chip"]
    mat_battery = mats["battery"]
    mat_switch = mats["switch"]
    mat_bearing = mats["bearing"]

    # --- bottom case ------------------------------------------------------
    tray = add_box(
        f"bottom_tray_{side}",
        (HALF_WIDTH, HALF_DEPTH, 0.55),
        (cx, 0, 0.48),
        mat_case,
        bevel=0.35,
        bevel_segments=2,
    )
    feet = [
        add_cylinder(f"foot_{side}_{i}", 0.3, 0.2, (cx + fx, fy, 0.12), mat_case, vertices=12)
        for i, (fx, fy) in enumerate([(-3.2, -2.5), (3.2, -2.5), (-3.2, 2.5), (3.2, 2.5)])
    ]
    buckets["bottom_case"].append(join_objects([tray, *feet], f"bottom_tray_joined_{side}"))

    # --- battery ----------------------------------------------------------
    battery = add_box(
        f"battery_{side}",
        (2.7, 2.1, 0.42),
        (cx - side * 1.25, 1.35, 1.0),
        mat_battery,
        bevel=0.12,
        bevel_segments=1,
    )
    sticker = add_box(
        f"battery_sticker_{side}",
        (1.5, 0.55, 0.05),
        (cx - side * 1.25, 1.35, 1.23),
        mats["cap_butter"],
        bevel=0.02,
        bevel_segments=1,
    )
    buckets["battery"].append(join_objects([battery, sticker], f"battery_joined_{side}"))

    # --- PCB --------------------------------------------------------------
    board = add_box(
        f"pcb_board_{side}",
        (7.3, 5.7, 0.18),
        (cx, 0, 1.42),
        mat_pcb,
        bevel=0.06,
        bevel_segments=1,
    )
    mcu = add_box(
        f"pcb_mcu_{side}",
        (0.95, 0.95, 0.2),
        (cx - side * 2.6, 2.15, 1.6),
        mat_chip,
        bevel=0.05,
        bevel_segments=1,
    )
    connector = add_box(
        f"pcb_usb_{side}",
        (0.9, 0.55, 0.34),
        (cx + side * 3.35, -0.4, 1.5),
        mats["metal"],
        bevel=0.1,
        bevel_segments=1,
    )
    for i, (dx, y) in enumerate([(-1.5, -2.2), (-0.4, -2.3), (0.8, -2.1)]):
        add_box(f"pcb_bearing_mount_{side}_{i}", (0.55, 0.55, 0.16), (cx + dx, y, 1.55), mat_bearing, bevel=0.04, bevel_segments=1)
        # keep mounts as separate temporary objects; joined below through scene lookup
    mounts = [obj for obj in bpy.context.scene.objects if obj.name.startswith(f"pcb_bearing_mount_{side}_")]
    buckets["pcb"].append(join_objects([board, mcu, connector, *mounts], f"pcb_joined_{side}"))

    # --- top case / plate -------------------------------------------------
    plate = add_box(
        f"top_plate_{side}",
        (HALF_WIDTH, HALF_DEPTH, 0.32),
        (cx, 0, 2.12),
        mat_case_top,
        bevel=0.28,
        bevel_segments=2,
    )
    # subtle lip on the outer edge
    lip = add_box(
        f"top_lip_{side}",
        (0.35, HALF_DEPTH - 0.5, 0.42),
        (cx - side * 3.85, 0, 2.25),
        mat_case_top,
        bevel=0.12,
        bevel_segments=1,
    )
    buckets["top_case"].append(join_objects([plate, lip], f"top_joined_{side}"))

    # --- switches ---------------------------------------------------------
    key_positions = []
    for row, y in enumerate(ROW_Y):
        for col, lx in enumerate(MAIN_COLS):
            key_positions.append(
                {
                    "lx": lx,
                    "y": y + STAGGER[col],
                    "rot": 0.0,
                    "color": KEY_COLOR_ROWS[row][col],
                    "shape": "box",
                    "mini": False,
                }
            )
    for lx, y, rot_deg, color, shape in THUMB_KEYS:
        key_positions.append(
            {
                "lx": lx,
                "y": y,
                "rot": math.radians(rot_deg) * (-side),
                "color": color,
                "shape": shape,
                "mini": False,
            }
        )

    for i, key in enumerate(key_positions):
        x = wx(side, key["lx"])
        buckets["switches"].append(
            add_box(
                f"switch_{side}_{i}",
                (0.78, 0.78, 0.52),
                (x, key["y"], 1.82),
                mat_switch,
                bevel=0.08,
                bevel_segments=1,
                rotation=(0, 0, key["rot"]),
            )
        )

    # --- keycaps ----------------------------------------------------------
    for i, key in enumerate(key_positions):
        x = wx(side, key["lx"])
        y = key["y"]
        rot = key["rot"]
        cap_mat = mats[f"cap_{key['color']}"]
        if key["shape"] == "round":
            lower = add_cylinder(
                f"cap_lower_{side}_{i}",
                0.46,
                0.26,
                (x, y, 2.44),
                cap_mat,
                vertices=20,
                rotation=(0, 0, rot),
                bevel=0.08,
            )
            upper = add_cylinder(
                f"cap_upper_{side}_{i}",
                0.36,
                0.24,
                (x, y, 2.67),
                cap_mat,
                vertices=20,
                rotation=(0, 0, rot),
                bevel=0.07,
            )
        else:
            lower = add_box(
                f"cap_lower_{side}_{i}",
                (0.93, 0.93, 0.26),
                (x, y, 2.43),
                cap_mat,
                bevel=0.14,
                bevel_segments=2,
                rotation=(0, 0, rot),
            )
            upper = add_box(
                f"cap_upper_{side}_{i}",
                (0.74, 0.74, 0.28),
                (x, y, 2.66),
                cap_mat,
                bevel=0.12,
                bevel_segments=2,
                rotation=(0, 0, rot),
            )
        buckets["keycaps"].append(lower)
        buckets["keycaps"].append(upper)

    # --- side module: LCD / encoder / mini keys ---------------------------
    module_base = add_box(
        f"module_base_{side}",
        (1.62, 4.1, 0.55),
        (wx(side, 3.12), 1.45, 2.32),
        mat_case_top,
        bevel=0.22,
        bevel_segments=2,
    )
    lcd_bezel = add_box(
        f"module_lcd_bezel_{side}",
        (1.18, 1.62, 0.1),
        (wx(side, 3.12), 2.62, 2.62),
        mat_chip,
        bevel=0.08,
        bevel_segments=1,
    )
    lcd = add_box(
        f"module_lcd_{side}",
        (0.9, 1.32, 0.08),
        (wx(side, 3.12), 2.62, 2.68),
        mats["lcd"],
        bevel=0.03,
        bevel_segments=1,
    )
    lcd_lines = [
        add_box(
            f"module_lcd_line_{side}_{i}",
            (w, 0.11, 0.03),
            (wx(side, 3.12) - 0.06 + (0.9 - w) / 2, 2.95 - i * 0.24, 2.74),
            mats["lcd_ink"],
            bevel=0.0,
        )
        for i, w in enumerate([0.62, 0.45, 0.55, 0.35])
    ]
    knob_base = add_cylinder(
        f"module_knob_base_{side}",
        0.4,
        0.16,
        (wx(side, 3.12), 1.38, 2.66),
        mat_chip,
        vertices=20,
    )
    knob = add_cylinder(
        f"module_knob_{side}",
        0.36,
        0.44,
        (wx(side, 3.12), 1.38, 2.9),
        mats["encoder"],
        vertices=20,
        bevel=0.08,
    )
    knob_cap = add_cylinder(
        f"module_knob_cap_{side}",
        0.2,
        0.06,
        (wx(side, 3.12), 1.38, 3.15),
        mats["chip"],
        vertices=16,
    )
    mini_objs = [
        add_box(
            f"module_mini_{side}_a",
            (0.58, 0.58, 0.34),
            (wx(side, 2.72), 0.38, 2.76),
            mats["cap_butter"],
            bevel=0.1,
            bevel_segments=1,
        ),
        add_box(
            f"module_mini_{side}_b",
            (0.58, 0.58, 0.34),
            (wx(side, 3.48), 0.38, 2.76),
            mats["cap_pink"],
            bevel=0.1,
            bevel_segments=1,
        ),
    ]
    buckets["modules"].append(
        join_objects(
            [module_base, lcd_bezel, lcd, *lcd_lines, knob_base, knob, knob_cap, *mini_objs],
            f"module_joined_{side}",
        )
    )


def build():
    reset_scene()

    mats = {
        "case": make_material("KP_CaseBottom", "#1f2024", roughness=0.9),
        "case_top": make_material("KP_CaseTop", "#2b2c31", roughness=0.88),
        "pcb": make_material("KP_PCB", "#2f6f60", roughness=0.62),
        "chip": make_material("KP_Chip", "#18191d", roughness=0.5),
        "metal": make_material("KP_Metal", "#a7abb2", roughness=0.32, metallic=0.8),
        "bearing": make_material("KP_Mount", "#c3c7cc", roughness=0.3, metallic=0.85),
        "switch": make_material("KP_Switch", "#3f2b2b", roughness=0.65),
        "battery": make_material("KP_Battery", "#4d525c", roughness=0.7),
        "encoder": make_material("KP_Encoder", "#e4554d", roughness=0.5),
        "lcd": make_material("KP_LCD", "#153f3c", roughness=0.35, emission="#5fe0c0", emission_strength=1.6),
        "lcd_ink": make_material("KP_LCD_Ink", "#9ff5de", roughness=0.4, emission="#9ff5de", emission_strength=2.4),
        "cap_cream": make_material("KP_Cap_Cream", "#efe9da", roughness=0.65),
        "cap_pink": make_material("KP_Cap_Pink", "#f2b5c0", roughness=0.65),
        "cap_sky": make_material("KP_Cap_Sky", "#a9d3df", roughness=0.65),
        "cap_mint": make_material("KP_Cap_Mint", "#b8e2cf", roughness=0.65),
        "cap_butter": make_material("KP_Cap_Butter", "#e8cf9f", roughness=0.65),
        "cap_red": make_material("KP_Cap_Red", "#e4554d", roughness=0.55),
        "cap_lilac": make_material("KP_Cap_Lilac", "#d9c2e8", roughness=0.65),
    }

    buckets = {
        "keycaps": [],
        "switches": [],
        "modules": [],
        "top_case": [],
        "pcb": [],
        "battery": [],
        "bottom_case": [],
    }

    build_half(-1, mats, buckets)
    build_half(1, mats, buckets)

    for part, objects in buckets.items():
        merged = join_objects(objects, part)
        print(f"[pixel-desk] part {part}: {len(merged.data.polygons)} polys")

    cleanup_unused()
    print_stats()

    export_glb(os.path.join(PUBLIC_MODELS, "keypoint.glb"))
    os.makedirs(os.path.join(BLENDER_DIR, "keypoint"), exist_ok=True)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(BLENDER_DIR, "keypoint", "keypoint.blend"))

    os.makedirs(RENDERS_DIR, exist_ok=True)
    render_poster(
        os.path.join(RENDERS_DIR, "keypoint-assembled.png"),
        target=(0, 0, 1.7),
        camera_location=(13.0, -19.0, 14.5),
        ortho_scale=22.0,
    )

    for name, vector in PARTS_EXPLODE.items():
        obj = bpy.data.objects.get(name)
        if obj is not None:
            apply_explode(obj, vector, amount=0.85)
    bpy.context.view_layer.update()
    render_poster(
        os.path.join(RENDERS_DIR, "keypoint-exploded.png"),
        target=(0.1, -0.2, 3.75),
        camera_location=(14.5, -23.0, 20.5),
        ortho_scale=27.5,
    )


if __name__ == "__main__":
    build()
