FROM ubuntu:24.04
ENV DEBIAN_FRONTEND=noninteractive
RUN apt-get update && apt-get install -y --no-install-recommends \
    libwebkit2gtk-4.1-0 libgtk-3-0t64 libxdo3 libayatana-appindicator3-1 librsvg2-2 \
    fonts-dejavu-core xvfb xauth xdotool dbus-x11 python3 imagemagick \
    && apt-get clean
