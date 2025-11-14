#!/usr/bin/env bash

cd frontend || exit
bun run build
cd .. || exit

rm -rf ./src/main/resources/webapp/
mkdir -p ./src/main/resources/webapp/

mv ./frontend/dist/* ./src/main/resources/webapp/