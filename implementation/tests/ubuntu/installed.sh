#!/bin/sh
# Pasar el ejecutable anterior y su espacio (library en 0.9.0, folio en 0.10.x, shelves en 0.11.0, shelves-v2 en 0.12.0).
set -eu
package=$(realpath "$1")
if [ -n "${2:-}" ]; then
    set -- --env "UMF_FROM_SPACE=${3:-library}" --mount "type=bind,src=$(realpath "$2"),dst=/tmp/umf-previous,readonly"
else
    set --
fi
docker run --rm --pull=never --network none \
    "$@" \
    --mount "type=bind,src=$package,dst=/tmp/umf.deb,readonly" \
    --mount "type=bind,src=$(realpath tests/ubuntu/installed.py),dst=/tmp/installed.py,readonly" \
    umf-b00-runtime:local sh -ec '
        dpkg -i /tmp/umf.deb
        install -d -o nobody -m 700 /tmp/lab
        exec runuser -u nobody -- env HOME=/tmp/lab GDK_BACKEND=x11 GDK_SCALE=1 \
            WEBKIT_DISABLE_DMABUF_RENDERER=1 xvfb-run -a dbus-run-session -- python3 /tmp/installed.py
    '
