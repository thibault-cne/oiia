FROM nginx:alpine

LABEL maintainer="Thibault C. <thibault.chene23@gmail.com>"
LABEL org.opencontainers.image.source=https://github.com/thibault-cne/oiia

WORKDIR /usr/share/nginx/html

COPY . .

CMD [ "nginx", "-g", "daemon off;" ]
