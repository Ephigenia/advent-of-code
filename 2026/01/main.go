package main

import (
	"os"

	"github.com/Ephigenia/advent-of-code/2026/lib"
	"github.com/davecgh/go-spew/spew"
)

func main() {
	rawInput, err := lib.ReadInputFileFromArgs(os.Args)
	if err != nil {
		lib.ExitWithError(err, 1)
	}

	spew.Dump(rawInput)
}
