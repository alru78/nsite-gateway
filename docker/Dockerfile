# nsite-gateway (https://github.com/hzrd149/nsite-gateway), built from the tagged upstream release.
FROM denoland/deno:2.9.8
ARG NSITE_GATEWAY_VERSION=v3.9.0
WORKDIR /app
ADD https://github.com/hzrd149/nsite-gateway/archive/refs/tags/${NSITE_GATEWAY_VERSION}.tar.gz /tmp/src.tgz
RUN tar xzf /tmp/src.tgz --strip-components=1 -C /app \
 && rm /tmp/src.tgz \
 && deno cache --frozen --unstable-kv main.ts
ENV NSITE_PORT=3000
EXPOSE 3000
CMD ["run", "--frozen", "--cached-only", "--unstable-kv", "-P=gateway", "main.ts"]
