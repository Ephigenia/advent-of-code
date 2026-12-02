DAY ?= 01
GO := $(shell which go)

init:
	@$(GO) version
	@$(GO) mod download
	@$(GO) mod tidy

# make run DAY=02 ARGS="input.txt"
run:
	@cd $(DAY) && $(GO) run main.go $(ARGS)

test:
	cd lib && $(GO) test -v ./... $(ARGS)
	cd $(DAY) && $(GO) test -v ./... $(ARGS)

test/watch:
	watch -n 2 $(MAKE) test
