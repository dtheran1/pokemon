package domain

type PokemonListItem struct {
	Name string `json:"name"`
	URL  string `json:"url"`
}

type PokemonList struct {
	Count   int               `json:"count"`
	Next    string            `json:"next"`
	Prev    string            `json:"prev"`
	Results []PokemonListItem `json:"results"`
}
