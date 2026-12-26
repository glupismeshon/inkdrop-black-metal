"""Create a manual install archive with a single Inkdrop package."""
import json
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

package = json.loads(Path("package.json").read_text())
files = ["package.json", "LICENSE", "README.md", "palette.json", package["main"]]
files.extend("styles/" + sheet for sheet in package["styleSheets"])
with ZipFile("black-metal-inkdrop.zip", "w", ZIP_DEFLATED) as archive:
    for file in files:
        archive.write(file, Path(package["name"]) / file)
