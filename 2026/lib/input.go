package lib

import (
	"errors"
	"os"
	"path"
	"strings"

	"github.com/Ephigenia/advent-of-code/2026/lib"
)

func ReadInputFile(filename string) (string, error) {
	dat, err := os.ReadFile(filename)
	if err != nil {
		return "", err
	}
	return string(dat), nil
}

func ReadTrimmedInputFile(filename string) (string, error) {
	raw, err := ReadInputFile(filename)
	if err != nil {
		return "", err
	}
	return strings.TrimRight(raw, "\n"), nil
}

func ReadInputFileFromArgs(args []string) (string, error) {
	inputFilename, err := GetInputFileFromArgs(args)
	if err != nil {
		return "", err
	}
	return ReadInputFile(inputFilename)
}

func GetInputFileFromArgs(args []string) (string, error) {
	if len(args) < 2 {
		lib.ExitWithError(errors.New("please provide a filename"))
	}
	pwd, err := os.Getwd()
	if err != nil {
		return "", err
	}
	inputFilename := path.Join(pwd, args[1])
	return inputFilename, nil
}
