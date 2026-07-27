#!/bin/bash

# change into current directory
cd "$(dirname "$(readlink -f "$0")")" || exit

# Package extension code. The files must be at the root of the zip, not inside a subfolder. 
# Mozilla's validator expects to find manifest.json at the top level.

mkdir -p build/firefox
rm -f build/firefox/hero-report-printer.zip

cd src/firefox
rm -f .DS_Store
zip -r ../../build/firefox/hero-report-printer.zip .

cd ../..

