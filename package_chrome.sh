#!/bin/bash

# change into current directory
cd "$(dirname "$(readlink -f "$0")")" || exit

# Package extension code. The files must be at the root of the zip, not inside a subfolder. 
# Google's validator expects to find manifest.json at the top level.

mkdir -p build/chrome
rm -f build/chrome/hero-report-printer.zip

cd src/chrome
rm -f .DS_Store
zip -r ../../build/chrome/hero-report-printer.zip .

cd ../..

