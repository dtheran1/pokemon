package domain

type Pokemon struct {
	ID     int      `json:"id"`
	Name   string   `json:"name"`
	Height int      `json:"height"`
	Weight int      `json:"weight"`
	Types  []string `json:"types"`
}
