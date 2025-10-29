# Installs alpine distro
FROM alpine:3.20

# Installs curl
RUN apk add --no-cache curl

# Set's default command prefix to `curl`
ENTRYPOINT [ "curl" ]

# Command that can be replace when running `docker run <container_name> <custom_command>` 
# Ej: docker run example https://google.com -> curl https://google.com instead of curl --help if we don't specify anything.
CMD ["--help"]