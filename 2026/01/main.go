package main

import (
	"cmp"
	"maps"
	"os"
	"slices"
	"strconv"
	"strings"

	"github.com/Ephigenia/advent-of-code/2026/lib"
	"github.com/davecgh/go-spew/spew"
	"github.com/samber/lo"
)

func main() {
	rawInput, err := lib.ReadInputFileFromArgs(os.Args)
	if err != nil {
		lib.ExitWithError(err, 1)
	}

	result := processInputPartOne(rawInput)
	spew.Dump(result)
	resultTwo := processInputPartTwo(rawInput)
	spew.Dump(resultTwo)
}

func processInputPartOne(input string) int {
	counters := make(map[int]int)
	for _, v := range parseInput(input) {
		counters[v]++
	}
	sortedEntries := slices.Collect(maps.Keys(counters))
	slices.SortStableFunc(sortedEntries, func(i, j int) int {
		return cmp.Compare(counters[j], counters[i])
	})
	return lo.Reduce(sortedEntries, func(agg int, item int, index int) int {
		if index < 3 {
			return agg * item
		}
		return agg
	}, 1)
}

func processInputPartTwo(input string) int {
	counters := make(map[int]int)
	for _, v := range parseInput(input) {
		counters[v]++
	}
	sortedEntries := slices.Collect(maps.Keys(counters))
	slices.SortStableFunc(sortedEntries, func(i, j int) int {
		return cmp.Compare(counters[i], counters[j])
	})
	product := lo.Reduce(sortedEntries, func(agg int, item int, index int) int {
		if index < 3 {
			return agg * item
		}
		return agg
	}, 1)
	return product
}

func parseInput(input string) []int {
	lines := strings.Split(input, "\n")
	return lo.FilterMap(lines[:len(lines)-1], func(x string, index int) (int, bool) {
		if x == "" {
			return 0, false
		}
		i, err := strconv.Atoi(x)
		if err != nil {
			panic(err)
		}
		return i, true
	})
}
