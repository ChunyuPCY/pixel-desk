"""Shared Blender helpers for pixel-desk hardware models.

Run with:
  blender --background --python assets-src/blender/scripts/build_adept.py
"""

from __future__ import annotations

import math
import os
from typing import Iterable, Sequence

import bpy
import bmesh
from mathutils import Vector

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.abspath(os.path.join(SCRIPT_DIR, "..", "..", ".."))
BLENDER_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, ".."))
PUBLIC_MODELS = os.path.join(PROJECT_ROOT, "public", "models")
PUBLIC_RENDERS = os.path.join(PROJECT_ROOT, "public", "images", "renders")
RENDERS_DIR = os.path.join(BLENDER_DIR, "renders")


def srgb_to_linear(channel: float) -> float:
    if channel <= 0.04045:
        return channel / 12.92
    return ((channel + 0.055) / 1.055) ** 2.4


def hex_to_rgba(value: str, alpha: float = 1.0) -> tuple[float, float, float, float]:
    value = value.lstrip("#")
    r, g, b = (int(value[i : i + 2], 16) / 255.0 for i in (0, 2, 4))
    return (srgb_to_linear(r), srgb_to_linear(g), srgb_to_linear(b), alpha)


def srgb_to_display(value: str, alpha: float = 1.0) -> tuple[float, float, float, float]:
    """Viewport diffuse_color expects linear values too in Blender, but keep helper for clarity."""
    return hex_to_rgba(value, alpha)


def make_material(
    name: str,
    color: str,
    *,
    roughness: float = 0.7,
    metallic: float = 0.0,
    emission: str | None = None,
    emission_strength: float = 0.0,
    coat: float = 0.0,
):
    mat = bpy.data.materials.get(name)
    if mat is not None:
        return mat
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = srgb_to_display(color)
    mat.roughness = roughness
    mat.metallic = metallic
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf is not None:
        bsdf.inputs["Base Color"].default_value = hex_to_rgba(color)
        bsdf.inputs["Roughness"].default_value = roughness
        bsdf.inputs["Metallic"].default_value = metallic
        if coat > 0 and "Coat Weight" in bsdf.inputs:
            bsdf.inputs["Coat Weight"].default_value = coat
            if "Coat Roughness" in bsdf.inputs:
                bsdf.inputs["Coat Roughness"].default_value = 0.08
        if emission is not None:
            bsdf.inputs["Emission Color"].default_value = hex_to_rgba(emission)
            bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def reset_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for block in (bpy.data.meshes, bpy.data.materials, bpy.data.cameras, bpy.data.lights):
        for item in list(block):
            if item.users == 0:
                block.remove(item)


def _finish(obj, material=None):
    if material is not None:
        obj.data.materials.append(material)
    return obj


def _apply(obj, scale: bool = True, rotation: bool = True, location: bool = False):
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.context.view_layer.objects.active = obj
    bpy.ops.object.transform_apply(location=location, rotation=rotation, scale=scale)


def add_box(
    name: str,
    size: Sequence[float],
    location: Sequence[float],
    material=None,
    *,
    bevel: float = 0.0,
    bevel_segments: int = 2,
    rotation: Sequence[float] = (0.0, 0.0, 0.0),
):
    bpy.ops.mesh.primitive_cube_add(size=1, location=location, rotation=rotation)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = size
    _apply(obj)
    if bevel > 0:
        mod = obj.modifiers.new("Bevel", "BEVEL")
        mod.width = bevel
        mod.segments = bevel_segments
        mod.limit_method = "ANGLE"
        mod.angle_limit = math.radians(40)
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.modifier_apply(modifier=mod.name)
    return _finish(obj, material)


def add_cylinder(
    name: str,
    radius: float,
    depth: float,
    location: Sequence[float],
    material=None,
    *,
    vertices: int = 24,
    rotation: Sequence[float] = (0.0, 0.0, 0.0),
    scale_xy: Sequence[float] | None = None,
    bevel: float = 0.0,
):
    bpy.ops.mesh.primitive_cylinder_add(
        vertices=vertices,
        radius=radius,
        depth=depth,
        location=location,
        rotation=rotation,
    )
    obj = bpy.context.active_object
    obj.name = name
    if scale_xy is not None:
        obj.scale = (scale_xy[0], scale_xy[1], 1.0)
        _apply(obj)
    if bevel > 0:
        mod = obj.modifiers.new("Bevel", "BEVEL")
        mod.width = bevel
        mod.segments = 2
        mod.limit_method = "ANGLE"
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.modifier_apply(modifier=mod.name)
    return _finish(obj, material)


def add_sphere(
    name: str,
    radius: float,
    location: Sequence[float],
    material=None,
    *,
    segments: int = 32,
    rings: int = 16,
    scale: Sequence[float] | None = None,
    smooth: bool = True,
):
    bpy.ops.mesh.primitive_uv_sphere_add(
        segments=segments,
        ring_count=rings,
        radius=radius,
        location=location,
    )
    obj = bpy.context.active_object
    obj.name = name
    if scale is not None:
        obj.scale = scale
        _apply(obj)
    if smooth:
        for poly in obj.data.polygons:
            poly.use_smooth = True
    return _finish(obj, material)


def add_torus(
    name: str,
    major_radius: float,
    minor_radius: float,
    location: Sequence[float],
    material=None,
    *,
    major_segments: int = 32,
    minor_segments: int = 12,
    rotation: Sequence[float] = (0.0, 0.0, 0.0),
    smooth: bool = True,
):
    bpy.ops.mesh.primitive_torus_add(
        major_radius=major_radius,
        minor_radius=minor_radius,
        major_segments=major_segments,
        minor_segments=minor_segments,
        location=location,
        rotation=rotation,
    )
    obj = bpy.context.active_object
    obj.name = name
    if smooth:
        for poly in obj.data.polygons:
            poly.use_smooth = True
    return _finish(obj, material)


def add_cone(
    name: str,
    radius1: float,
    radius2: float,
    depth: float,
    location: Sequence[float],
    material=None,
    *,
    vertices: int = 24,
    rotation: Sequence[float] = (0.0, 0.0, 0.0),
):
    bpy.ops.mesh.primitive_cone_add(
        vertices=vertices,
        radius1=radius1,
        radius2=radius2,
        depth=depth,
        location=location,
        rotation=rotation,
    )
    obj = bpy.context.active_object
    obj.name = name
    return _finish(obj, material)


def join_objects(objects: Iterable, name: str, *, origin: str = "ACTIVE"):
    objects = [obj for obj in objects if obj is not None]
    assert objects, f"join_objects({name}) got no objects"
    bpy.ops.object.select_all(action="DESELECT")
    for obj in objects:
        obj.select_set(True)
    active = objects[0]
    bpy.context.view_layer.objects.active = active
    if len(objects) > 1:
        bpy.ops.object.join()
    active.name = name
    active.data.name = f"{name}_mesh"
    return active


def set_origin_to_bounds_center(obj, z_floor: bool = False):
    """Move object origin to the center (or bottom center in Z) of its bounds without moving geometry."""
    bpy.context.view_layer.update()
    world_corners = [obj.matrix_world @ Vector(corner) for corner in obj.bound_box]
    xs = [v.x for v in world_corners]
    ys = [v.y for v in world_corners]
    zs = [v.z for v in world_corners]
    center = Vector(
        (
            (min(xs) + max(xs)) / 2.0,
            (min(ys) + max(ys)) / 2.0,
            min(zs) if z_floor else (min(zs) + max(zs)) / 2.0,
        )
    )
    offset = center - obj.location
    obj.data.transform(__import__("mathutils").Matrix.Translation(-offset))
    obj.location = center
    return obj


def cleanup_unused():
    for _ in range(3):
        for block in (bpy.data.meshes, bpy.data.materials, bpy.data.cameras, bpy.data.lights):
            for item in list(block):
                if item.users == 0:
                    block.remove(item)


def export_glb(path: str):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    bpy.ops.object.select_all(action="SELECT")
    kwargs = dict(
        filepath=path,
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_yup=True,
        export_materials="EXPORT",
        export_cameras=False,
        export_lights=False,
        export_animations=False,
        export_extras=True,
    )
    try:
        bpy.ops.export_scene.gltf(**kwargs)
    except TypeError:
        bpy.ops.export_scene.gltf(
            filepath=path,
            export_format="GLB",
            use_selection=True,
            export_apply=True,
            export_yup=True,
            export_cameras=False,
            export_lights=False,
        )
    print(f"[pixel-desk] exported {path}")


def _setup_render_engine(scene):
    candidates = ["BLENDER_EEVEE_NEXT", "BLENDER_EEVEE", "BLENDER_WORKBENCH"]
    available = []
    for engine in candidates:
        try:
            scene.render.engine = engine
            available.append(engine)
            break
        except TypeError:
            continue
    print(f"[pixel-desk] render engine: {scene.render.engine}")
    return available[0] if available else scene.render.engine


def render_poster(
    path: str,
    *,
    target: Sequence[float],
    camera_location: Sequence[float],
    ortho_scale: float,
    resolution: tuple[int, int] = (640, 400),
    background: str = "#e9e1cf",
    lights: Sequence[tuple[str, Sequence[float], float, float, str]] | None = None,
):
    """Render an orthographic studio shot with creamy background. Pixelation happens after."""
    os.makedirs(os.path.dirname(path), exist_ok=True)
    scene = bpy.context.scene
    engine = _setup_render_engine(scene)
    scene.render.resolution_x = resolution[0]
    scene.render.resolution_y = resolution[1]
    scene.render.resolution_percentage = 100
    scene.render.image_settings.file_format = "PNG"
    scene.render.film_transparent = False
    scene.render.filepath = path
    try:
        scene.view_settings.view_transform = "Standard"
        scene.view_settings.look = "None"
    except Exception:
        pass
    scene.render.image_settings.color_mode = "RGB"

    if scene.world is None:
        scene.world = bpy.data.worlds.new("PixelWorld")
    scene.world.use_nodes = True
    bg = scene.world.node_tree.nodes.get("Background")
    if bg is not None:
        bg.inputs[0].default_value = hex_to_rgba(background)
        bg.inputs[1].default_value = 1.0 if engine.startswith("BLENDER_EEVEE") else 0.9

    if engine.startswith("BLENDER_EEVEE"):
        try:
            scene.eevee.taa_render_samples = 16
        except Exception:
            pass
    if engine == "BLENDER_WORKBENCH":
        shading = scene.display.shading
        shading.light = "STUDIO"
        shading.color_type = "MATERIAL"
        shading.show_shadows = True
        shading.show_cavity = True
        shading.cavity_type = "BOTH"
        shading.show_object_outline = True
        shading.object_outline_color = (0.02, 0.02, 0.02)
        scene.display.render_aa = "FXAA"

    # Camera
    cam_data = bpy.data.cameras.new("PosterCamera")
    cam = bpy.data.objects.new("PosterCamera", cam_data)
    scene.collection.objects.link(cam)
    cam_data.type = "ORTHO"
    cam_data.ortho_scale = ortho_scale
    cam.location = Vector(camera_location)
    direction = Vector(target) - cam.location
    cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    scene.camera = cam

    created_lights = []
    if engine.startswith("BLENDER_EEVEE"):
        specs = lights or [
            ("Key", (7.0, -9.0, 14.0), 1400.0, 6.0, "#fff3df"),
            ("Fill", (-9.0, -5.0, 8.0), 650.0, 7.0, "#cfe8f5"),
            ("Rim", (0.0, 9.0, 11.0), 700.0, 5.0, "#ffe0e6"),
        ]
        for name, loc, energy, size, color in specs:
            ld = bpy.data.lights.new(f"Poster{name}", "AREA")
            ld.energy = energy
            ld.size = size
            ld.color = hex_to_rgba(color)[:3]
            lo = bpy.data.objects.new(f"Poster{name}", ld)
            scene.collection.objects.link(lo)
            lo.location = Vector(loc)
            lo.rotation_euler = (Vector(target) - lo.location).to_track_quat("-Z", "Y").to_euler()
            created_lights.append(lo)

    bpy.context.view_layer.update()
    bpy.ops.render.render(write_still=True)
    print(f"[pixel-desk] rendered {path}")

    # Remove poster-only helpers so they never leak into exports.
    for helper in [cam, *created_lights]:
        try:
            bpy.data.objects.remove(helper, do_unlink=True)
        except Exception:
            pass


def apply_explode(obj, vector_three: Sequence[float], amount: float = 0.85):
    """Shift an object for the static poster render. Three.js (x, y up, z) -> Blender (x, -z, y)."""
    ex, ey, ez = vector_three
    obj.location.x += ex * amount
    obj.location.z += ey * amount
    obj.location.y += -ez * amount


def print_stats():
    total_polys = 0
    for obj in bpy.context.scene.objects:
        if obj.type == "MESH":
            total_polys += len(obj.data.polygons)
            print(f"  - {obj.name:16s} verts={len(obj.data.vertices):5d} polys={len(obj.data.polygons):5d}")
    print(f"[pixel-desk] total polygons: {total_polys}")


def pixelize(src: str, dst: str, *, upscale: int = 2):
    """Kept as a Python helper for docs; ImageMagick does the actual pixelation in build.sh."""
    print(f"[pixel-desk] poster at {src} -> pixelize into {dst} (x{upscale})")
