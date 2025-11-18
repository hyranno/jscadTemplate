FROM ubuntu:latest

ARG F3D_VERSION=3.3.0

RUN \
  apt-get update && \
  apt-get install -y -q \
    wget \
    libx11-dev \
    mesa-common-dev \
  && \
  (\
    cd /tmp && \
    wget -O /tmp/f3d.deb "https://github.com/f3d-app/f3d/releases/download/v${F3D_VERSION}/F3D-${F3D_VERSION}-Linux-x86_64.deb" && \
    apt-get install -y -q ./f3d.deb && \
    rm f3d.deb \
  ) &&\
  apt-get clean && \
  rm -rf /var/lib/apt/lists/*
