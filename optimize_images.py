# Optimiza los recursos gráficos de Rule the Realm
# sin eliminar las imágenes originales.

from pathlib import Path
from PIL import Image, ImageChops

import argparse

parser = argparse.ArgumentParser()

parser.add_argument(
    "--all",
    action="store_true"
)

parser.add_argument(
    "--quality",
    type=int,
    default=90,
    choices=range(1, 101)
)

args = parser.parse_args()

assets = Path(__file__).resolve().parent / "public" / "assets"

# Recursos de prueba.
samples = [
    "backgrounds/background-morning.webp",
    "backgrounds/background-morning-circus.webp",
    "characters/royalty/king-throne-pose-1.webp",
    "items/rough-emerald.webp",
    "ui/golden-frame.webp",
]

# Recursos que deben conservarse sin pérdida.
lossless_images = {
    "astaria-emblem.png",
    "golden-frame.webp",
}

if args.all:
    images = sorted(assets.rglob("*.webp"))
else:
    images = [
        assets / sample
        for sample in samples
    ]

total_original = 0
total_optimized = 0

for source in images:
    destination = source.with_suffix(".webp")

    original_size = source.stat().st_size

    with Image.open(source) as image:
        if getattr(image, "is_animated", False):
            raise ValueError(
                f"Imagen animada no compatible: {source}"
            )

        converted = image.convert("RGBA")

        options = {
            "quality": args.quality,
            "method": 6,
            "alpha_quality": 100,
            "lossless": source.name in lossless_images,
        }

        if image.info.get("icc_profile"):
            options["icc_profile"] = image.info["icc_profile"]

        converted.save(
            destination,
            "WEBP",
            **options
        )

        # Comprobar dimensiones y transparencia.
        with Image.open(destination) as result:
            assert result.size == image.size

            difference = ImageChops.difference(
                converted.getchannel("A"),
                result.convert("RGBA").getchannel("A")
            )

            assert difference.getbbox() is None

    optimized_size = destination.stat().st_size

    total_original += original_size
    total_optimized += optimized_size

    reduction = (
        1 - optimized_size / original_size
    ) * 100

    print(f"\n{source.relative_to(assets)}")

    print(
        f"  Original:   {original_size / 1024:.2f} KB"
    )

    print(
        f"  Optimizada: {optimized_size / 1024:.2f} KB"
    )

    print(
        f"  Reduccion:  {reduction:.2f}%"
    )

print("\n====================================")
print("RESULTADO DE LA OPTIMIZACION")
print("====================================")

print(f"Imagenes convertidas: {len(images)}")

print(
    f"Peso original: {total_original / 1_000_000:.2f} MB"
)

print(
    f"Peso optimizado: {total_optimized / 1_000_000:.2f} MB"
)

if total_original > 0:
    print(
        f"Reduccion total: "
        f"{(1 - total_optimized / total_original) * 100:.2f}%"
    )