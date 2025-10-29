# Docker Guide 
Written by: DaifMX

## Meanings:
`<id or alias>`                         Refers to the id that docker gives automatically to the container,
                                        alias is the optionally give name by the user with `docker run --name <alias>`.
                                        The full id doesn't have to be used, if docker assigns "aa8sd7f78gdf", you could just
                                        use "aa8" as the id.

`[params]`                              Refers to optional params/flags tha can be used on different commands.

## Help
`--help`                                Use after any command to get help for command.

## Create container
This will create the container for the first time. 
Don't use it to re-run the same container again.

`docker run [params] <id or alias>`

[params]
`-p <PC_LAN_PORT>:<CONTAINER_LAN_PORT> `  Map a port into the host computer.
`--name <alias>`                          Assign a custom alias to the container.
`--detach, -d `                           Start the server as background process.

`--interactive, -i `                      Start container with an open session to receive input.
`--tty, -t `                              Will allow to run the container as cli.
`-it `                                    Will run `--tty and -i`. 「Example: docker run -it -p 8080:80 httpd bash - Will start an apache server in interactive mode and using bash for CLI」                             

## Start container
This will re-start a container that has been previously created.
First use `docker run` to be able to re-start the container.

`docker start <id or alias>`

## Pull image 
### Pull an image from docker hub.

`docker pull <image_name:image_version{optional}>`

## Run command on container
In combination with -it and bash/sh will run the container and execute it on cli mode.
`docker exec <id or alias>`

## Stop container
`docker stop <id or alias>`

## Remove container
`docker rm <id or alias>`

## List containers 
`docker container ls [params]`,           
`docker ps [params]`

[params]
`-a`                                      Get all containers, even some that are off

## List images
`docker image ls`
`docker images`       

## Get logs from container
`docker logs [params] <id or alias>`

[params]
`--follow`                                Auto-update logs on cli

## Get details from container 
`docker inspect <id or alias>`

## Get telemetry stats from container
`docker stats <id or alias>`