package lib

import (
	"fmt"
	"os"
)

func ExitWithError(err error, exitCode int) {
	fmt.Fprintf(os.Stderr, "Error: %v\n", err)
	if exitCode == 0 {
		exitCode = 1
	}
	os.Exit(exitCode)
}
