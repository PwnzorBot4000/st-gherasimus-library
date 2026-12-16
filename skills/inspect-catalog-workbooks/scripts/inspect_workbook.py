#!/usr/bin/env python3
"""Check XLSX integrity and summarize worksheets without exposing cell content."""

import argparse
import posixpath
import xml.etree.ElementTree as ET
import zipfile
import zlib
from pathlib import Path


def worksheet_parts(archive):
    workbook = ET.fromstring(archive.read("xl/workbook.xml"))
    relationships = ET.fromstring(archive.read("xl/_rels/workbook.xml.rels"))
    targets = {relation.attrib["Id"]: relation.attrib["Target"] for relation in relationships}

    for sheet in workbook.findall("./{*}sheets/{*}sheet"):
        relationship_id = next(
            (value for name, value in sheet.attrib.items() if name.endswith("}id")),
            None,
        )
        if relationship_id is None:
            raise ValueError("a sheet has no workbook relationship")
        target = targets[relationship_id]
        if target.startswith("/"):
            yield target.lstrip("/")
        else:
            yield posixpath.normpath(posixpath.join("xl", target))


def worksheet_summary(archive, part):
    dimension = "unknown"
    first_populated = None
    populated = 0
    with archive.open(part) as worksheet:
        for _, element in ET.iterparse(worksheet, events=("end",)):
            tag = element.tag.rsplit("}", 1)[-1]
            if tag == "dimension":
                dimension = element.get("ref", "unknown")
            if tag == "row":
                cells = element.findall("{*}c")
                has_values = any(
                    (cell.findtext("{*}v") or "").strip()
                    or any((node.text or "").strip() for node in cell.findall("{*}is//{*}t"))
                    for cell in cells
                )
                if has_values:
                    populated += 1
                    if first_populated is None:
                        first_populated = element.get("r", "unknown")
                element.clear()
    return dimension, populated, first_populated


def inspect_workbook(path):
    print(path)
    try:
        with zipfile.ZipFile(path) as archive:
            damaged_part = archive.testzip()
            if damaged_part is not None:
                raise zipfile.BadZipFile(f"integrity check failed for {damaged_part}")

            summaries = [worksheet_summary(archive, part) for part in worksheet_parts(archive)]
    except (OSError, zipfile.BadZipFile, zlib.error, ET.ParseError, KeyError, ValueError, RuntimeError) as error:
        print(f"  Unreadable workbook ({type(error).__name__}): {error}")
        return False

    for position, (dimension, populated, first) in enumerate(summaries, start=1):
        print(f"  Sheet {position}: range {dimension}, populated rows {populated}, first populated row {first or 'none'}")

    if not summaries or not summaries[0][1]:
        print("  No populated first worksheet")
        return False
    if summaries[0][2] != "1":
        print("  First worksheet has no populated header on row 1")
    return True


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("workbooks", nargs="+", type=Path)
    args = parser.parse_args()
    results = [inspect_workbook(path) for path in args.workbooks]
    return 0 if all(results) else 1


if __name__ == "__main__":
    raise SystemExit(main())
